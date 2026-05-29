import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import { getServerSession } from "next-auth";

import { authOptions } from "@/utils/authOptions";

import Cart from "@/models/Cart";

import Order from "@/models/Order";

import ProductVariant from "@/models/ProductVariant";

import PaymentTransaction from "@/models/PaymentTransaction";

import Coupon from "@/models/Coupon";

import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export async function POST(req) {
  try {
    await dbConnect();

    const body = await req.json();

    const { razorpay_payment_id } = body;

    // 🔥 USER
    const session = await getServerSession(authOptions);

    if (!session?.user?._id) {
      return NextResponse.json(
        {
          success: false,

          error: "Unauthorized",
        },

        { status: 401 },
      );
    }

    const userId = session.user._id;

    const payment = await razorpay.payments.fetch(razorpay_payment_id);

    // 🔥 VERIFY PAYMENT
    if (payment.status !== "captured") {
      return NextResponse.json(
        {
          success: false,

          error: "Payment failed",
        },

        { status: 400 },
      );
    }

    // 🔥 FETCH CART AGAIN
    const cart = await Cart.findOne({
      user: userId,
    });

    if (!cart?.items?.length) {
      return NextResponse.json(
        {
          success: false,

          error: "Cart empty",
        },

        { status: 400 },
      );
    }

    // 🔥 RECALCULATE TOTALS
    let subtotal = 0;

    const orderItems = [];

    for (const item of cart.items) {
      const finalPrice =
        item.special_price > 0 ? item.special_price : item.price;

      subtotal += finalPrice * item.quantity;

      orderItems.push({
        product: item.product,

        variant: item.variant,

        quantity: item.quantity,

        price: item.price,

        special_price: item.special_price,

        total: finalPrice * item.quantity,
      });
    }

    // 🔥 DISCOUNT
    const discount = cart?.coupon?.discount_amount || 0;

    // 🔥 TAX
    const tax = 5;

    // 🔥 FINAL TOTAL
    const finalTotal = subtotal - discount + tax;

    // 🔥 CREATE ORDER
    const order = await Order.create({
      user: userId,

      // 🔥 ADDRESS
      address: cart.address,

      // 🔥 ITEMS
      items: orderItems,

      // 🔥 TOTALS
      subtotal,

      discount,

      tax,

      shipping_charge: 0,

      total_amount: finalTotal,

      // 🔥 COUPON
      coupon: cart?.coupon?.code
        ? cart.coupon
        : {
            code: "",

            discount_amount: 0,

            final_total: 0,
          },

      // 🔥 PAYMENT
      payment_method: "razorpay",

      payment_status: "paid",

      payment_id: razorpay_payment_id,

      transaction_id: payment.order_id,

      // 🔥 STATUS
      order_status: "processing",

      order_number: "ORD-" + Date.now(),
    });

    // 🔥 SAVE TRANSACTION
    await PaymentTransaction.create({
      user: userId,

      order: order._id,

      payment_gateway: "razorpay",

      transaction_id: payment.order_id,

      payment_id: razorpay_payment_id,

      amount: finalTotal,

      currency: payment.currency,

      gateway_response: payment,
    });

    // 🔥 UPDATE STOCK
    for (const item of cart.items) {
      await ProductVariant.findByIdAndUpdate(
        item.variant,

        {
          $inc: {
            stock: -item.quantity,
          },
        },
      );
    }

    // 🔥 UPDATE COUPON USAGE
    if (cart?.coupon?.code) {
      await Coupon.findOneAndUpdate(
        {
          code: cart.coupon.code,
        },

        {
          $inc: {
            used_count: 1,
          },
        },
      );
    }

    // 🔥 CLEAR CART
    await Cart.findOneAndUpdate(
      {
        user: userId,
      },

      {
        items: [],

        coupon: {
          code: "",

          discount_amount: 0,

          final_total: 0,
        },
      },
    );

    return NextResponse.json({
      success: true,

      order,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,

        error: error.message || "razorpay verification failed",
      },

      { status: 500 },
    );
  }
}
