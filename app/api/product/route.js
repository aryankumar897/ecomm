import Product from "@/models/product";

import Category from "@/models/Category";

import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";
import "@/models/Brand";
import "@/models/Category";
import "@/models/Tag";
import "@/models/Attribute";
import "@/models/Media";
export async function GET(req) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);

    const page = parseInt(searchParams.get("page")) || 1;
    const limit = parseInt(searchParams.get("limit")) || 10;

    const slug = searchParams.get("category");
    const skip = (page - 1) * limit;

    let filter = {};

    if (slug) {
      const category = Category.findOne({ slug });

      if (category) {
        filter.category = {
          $in: [category._id],
        };
      }
    }

    const products = await Product.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)

      .select("-description -short_description")
      .populate("brand_id", "name logo")
      .populate("category", "name slug")
      .populate("tag_id", "name")
      .populate("attributes", "name values")
      .populate("media");

    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json(
      { message: "eror fetching products", error: error.message },
      { status: 500 },
    );
  }
}
