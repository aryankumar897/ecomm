import { NextResponse } from "next/server";

import mongoose from "mongoose";

import dbConnect from "@/utils/dbConnect";

import Kyc from "@/models/Kyc";

export async function GET(req, { params }) {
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

    const kyc = await Kyc.findById(id)

      .populate("user_id", "email name");

    if (!kyc) {
      return NextResponse.json(
        {
          message: "kyc not found",
        },
        {
          status: 404,
        },
      );
      }
      

 

         return NextResponse.json(kyc)


  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        message: "server error",
      },
      { status: 500 },
    );
  }
}
