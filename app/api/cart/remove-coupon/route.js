import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Cart from "@/models/Cart";

import Coupon from "@/models/Coupon";

import "@/models/product";

import "@/models/ProductVariant";

import "@/models/Media";

export async function POST(req) {
  try {
    await dbConnect();

    const body = await req.json();

    const { userId } = body;

    // 🔥 FIND CART
    const cart = await Cart.findOne({
      user: userId,
    });

    // ❌ CART NOT FOUND
    if (!cart) {
      return NextResponse.json({
        success: false,

        message: "Cart not found",
      });
    }

    cart.coupon = {
      code: "",
      discount_amount: 0,
      final_total: 0,
    };

    await cart.save();

    const updatedCart = await Cart.findOne({
      user: userId,
    })
      .populate("items.product")
      .populate({
        path: "items.variant",

        populate: {
          path: "media",
        },
      })
      .lean();

    return NextResponse.json({
      success: true,

      cart: updatedCart,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,

        message: "Server Error",
      },
      { status: 500 },
    );
  }
}
