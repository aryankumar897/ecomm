import Stripe from "stripe";

import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";

import Cart from "@/models/Cart";

import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export async function POST() {
  try {
    await dbConnect();

    const session = await getServerSession(authOptions);

    if (!session?.user?._id) {
      return NextResponse.json(
        {
          error: "unauthorised",
        },
        { status: 401 },
      );
    }

    const userId = session.user._id;

    const cart = await Cart.findOne({
      user: userId,
    });

    if (!cart?.items?.length) {
      return NextResponse.json(
        {
          error: "cart is empty",
        },
        { status: 401 },
      );
    }

    let serverTotal = 0;

    for (const item of cart.items) {
      const finalPrice =
        item.special_price > 0 ? item.special_price : item.price;

      serverTotal += finalPrice * item.quantity;
    }

    const tax = 5;

    const total = serverTotal + tax;

    const razorpayOrder = await razorpay.orders.create({
      amount: total * 100,
      currency: "INR",
      receipt: "receipt_" + Date.now(),
      notes: {
        userId: userId.toString(),
        total: total.toFixed(2),
      },
    });

    console.log(razorpayOrder);
    return NextResponse.json(razorpayOrder);
  } catch (error) {
    console.log("error==>", error);

    return NextResponse.json(
      {
        error: "razorpay  failed",
      },
      { status: 500 },
    );
  }
}
