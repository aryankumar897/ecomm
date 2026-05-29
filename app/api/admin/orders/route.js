import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Order from "@/models/Order";

import PaymentTransaction from "@/models/PaymentTransaction";

import "@/models/product";

import "@/models/ProductVariant";

import "@/models/Media";

export async function GET(req, { params }) {
  try {
    await dbConnect();

  

    // 🔥 FETCH ORDERS
    const orders = await Order.find()
      .populate({
        path: "items.product",

        populate: {
          path: "media",
        },
      })
      .populate({
        path: "items.variant",

        populate: {
          path: "media",
        },
      })
      .sort({
        createdAt: -1,
      })
      .lean();

    

    return NextResponse.json({
      success: true,

      orders
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
      },

      { status: 500 },
    );
  }
}
