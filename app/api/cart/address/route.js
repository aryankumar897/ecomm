import dbConnect from "@/utils/dbConnect";
import { NextResponse } from "next/server";

import Cart from "@/models/Cart";

import "@/models/product";
import "@/models/ProductVariant";

import "@/models/Media";

export async function PUT(req) {
  try {
    await dbConnect();

    const body = await req.json();

    const { userId, addressId } = body;

    const cart = await Cart.findOneAndUpdate(
      {
        user: userId,
      },
      {
        address: addressId,
      },
      {
        new: true,
      },
    );

    return NextResponse.json({
      success: true,
      cart,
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
