import Product from "@/models/product";

import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import "@/models/Store";
import ProductVariant from "@/models/ProductVariant";

export async function GET(req, { params }) {
  try {
    await dbConnect();

    const { slug } = await params;
    console.log(
      "fetching product slug=======================================",
      slug,
    );
    const product = await Product.findOne({
      slug,
    })

      .populate("media")
      .populate("brand_id")
      .populate("category")
      .populate("store_id")
      .lean();

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          message: "product not found",
        },
        { status: 404 },
      );
    }

    const variants = await ProductVariant.find({
      product: product._id,
    })
      .populate("media")
      .populate("attributes.attribute")
      .lean();

    return NextResponse.json({
      success: true,
      product,
      variants,
    });
  } catch (error) {
    console.log("fetching product error", error);
    return NextResponse.json(
      {
        success: false,
        message: "server error",
      },
      { status: 500 },
    );
  }
}
