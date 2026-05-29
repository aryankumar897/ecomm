import { NextResponse } from "next/server";

import mongoose from "mongoose";

import dbConnect from "@/utils/dbConnect";

import Product from "@/models/product";

// ✅ IMPORTANT: Register all referenced models
import "@/models/Brand";
import "@/models/Category";
import "@/models/Tag";
import "@/models/Attribute";
import "@/models/Media";


export async function GET(req, { params }) {
  try {
    await dbConnect();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "invalid product id" },
        {
          status: 400,
        },
      );
    }

    const product = await Product.findById(id)

      .populate("brand_id")
      .populate("tag_id")
      .populate("category")
      .populate("media")
      .populate("attributes");

    if (!product) {
      return NextResponse.json(
        {
          message: "product not found",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json(
      {
        message: "error fetching product",
        error: error.message,
      },
      { status: 500 },
    );
  }
}

export async function PUT(req, { params }) {
  try {
    await dbConnect();

    const { id } = await params;

    const body = await req.json();

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          message: "invalid product id",
        },
        { status: 400 },
      );
    }

    if (body.slug) {
      const existing = await Product.findOne({
        slug: body.slug,
        _id: { $ne: id },
      });

      if (existing) {
        return NextResponse.json(
          {
            message: "slug alredy  in use",
          },
          { status: 400 },
        );
      }
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, body, {
      new: true,
    });

    return NextResponse.json(updatedProduct);
  } catch (error) {
    return NextResponse.json(
      {
        message: "error updating product",
        error: error.message,
      },
      {
        status: 500,
      },
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          message: "invalid product id",
        },
        { status: 400 },
      );
    }

    await ProductVariant.deleteMany({ product: id });

    await Product.findByIdAndUpdate(id);

    return NextResponse.json({
      message: "product and its variants delete successfully",
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "error deleting product",
        error: error.message,
      },
      { status: 500 },
    );
  }
}
