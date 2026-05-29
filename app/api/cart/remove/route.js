import dbConnect from "@/utils/dbConnect";
import { NextResponse } from "next/server";

import Cart from "@/models/Cart";

import "@/models/product";
import "@/models/ProductVariant";

import "@/models/Media";

export async function DELETE(req) {
  try {
    await dbConnect();

    const body = await req.json();

    const { userId, variantId } = body;
    const cart = await Cart.findOne({
      user: userId,
    });

    if (!cart) {
      return NextResponse.json({
        success: false,
      });
    }

    cart.items = cart.items.filter(
      (item) => item.variant.toString() !== variantId,
    );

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
    return NextResponse.json(
      {
        success: false,
      },
      { status: 500 },
    );
  }
}
