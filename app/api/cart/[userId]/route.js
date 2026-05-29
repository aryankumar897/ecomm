import dbConnect from "@/utils/dbConnect";
import { NextResponse } from "next/server";

import Cart from "@/models/Cart";

import "@/models/product";
import "@/models/ProductVariant";

import "@/models/Media";

export async function GET(req, { params }) {
  try {
    await dbConnect();

    const { userId } = await params;

    const cart = await Cart.findOne({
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
      cart,
    });
  } catch (error) {

     console.log("error fetching cart" , error)
    return NextResponse.json(
      {
        success: false,
      },
      { status: 500 },
    );
  }
}
