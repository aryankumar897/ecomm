import dbConnect from "@/utils/dbConnect";
import { NextResponse } from "next/server";

import Cart from "@/models/Cart";

import "@/models/product";
import "@/models/ProductVariant";

import "@/models/Media";

export async function POST(req) {
    try {
       await  dbConnect()
    const body = await req.json();

    const { userId, productId, variantId, quantity, price, special_price } =
      body;

    let cart = await Cart.findOne({
      user: userId,
    });

    if (!cart) {
      cart = await Cart.create({
        user: userId,
        items: [],
      });
    }

    const existingItem = cart.items.find(
      (item) => item.variant.toString() === variantId,
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        product: productId,
        variant: variantId,
        quantity,
        price,
        special_price,
      });
    }

    await cart.save();

    return NextResponse.json({
      success: true,
      cart,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "server error",
      },
      { status: 500 },
    );
  }
}
