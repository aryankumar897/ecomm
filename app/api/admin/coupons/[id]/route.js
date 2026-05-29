import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Coupon from "@/models/Coupon";
import mongoose from "mongoose";
export async function GET(req, { params }) {
  try {
    await dbConnect();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid  coupon id" },
        { status: 400 },
      );
    }

    const coupon = await Coupon.findById(id);

    if (!coupon) {
      return NextResponse.json(
        { message: " coupon not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(coupon);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    await dbConnect();

    const { id } = await params;

    const body = await req.json();

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "invalid  coupn id" },
        { status: 400 },
      );
    }

    const coupon = await Coupon.findByIdAndUpdate(id, body, { new: true });

    return NextResponse.json(coupon);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    await dbConnect();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "invalid  coupon id" },
        { status: 400 },
      );
    }

    await Coupon.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {

     console.log("error=>>" , error)
    return NextResponse.json(
      {
        message: "error deleting brand",
        error: error.message,
      },
      { status: 500 },
    );
  }
}
