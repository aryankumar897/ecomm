import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Kyc from "@/models/Kyc";
import mongoose from "mongoose";

export async function DELETE(req, { params }) {
  try {
    await dbConnect();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          message: "Invalid KYC ID",
        },
        { status: 400 },
      );
    }

    const deletedKyc = await Kyc.findByIdAndDelete(id);

    if (!deletedKyc) {
      return NextResponse.json(
        {
          message: "kyc not found",
        },
        { status: 400 },
      );
    }

    return NextResponse.json({
      message: "kyc    deleted  successfully",
      deletedKyc,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "server error",
      }, 
      {
        status: 500,
      },
    );
  }
}
