import { NextResponse } from "next/server";

import mongoose from "mongoose";

import dbConnect from "@/utils/dbConnect";

import Brand from "@/models/Brand";

export async function GET(req, { params }) {
  try {
    await dbConnect();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid brand id" },
        { status: 400 },
      );
    }

    const brand = await Brand.findById(id);

    if (!brand) {
      return NextResponse.json({ message: "Brand not found" }, { status: 404 });
    }

    return NextResponse.json(brand);
  } catch (error) {
    return NextResponse.json(
      { message: "error  fetching brand", error: error.message },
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
        { message: "invalid brand id" },
        { status: 400 },
      );
    }

    if (body.slug) {
      const existing = await Brand.findOne({
        slug: body.slug,
        _id: { $ne: id },
      });

      if (existing) {
        return NextResponse.json(
          { message: "slug alredy in use" },
          { status: 400 },
        );
      }
    }

    const updatedBrand = await Brand.findByIdAndUpdate(id, body, {
      new: true,
    });

    return NextResponse.json(updatedBrand);
  } catch (error) {
    return NextResponse.json(
      { message: "error up-dating brand", error: error.message },
      { status: 500 },
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    await dbConnect();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ message: "invalid brandid" }, { status: 400 });
    }

    await Brand.findByIdAndDelete(id);

    return NextResponse.json({
      message: "Brand deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "error deleting brand",
        error: error.message,
      },
      { status: 500 },
    );
  }
}
