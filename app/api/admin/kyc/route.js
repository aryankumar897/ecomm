import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Kyc from "@/models/Kyc";

export async function GET() {
  try {
    await dbConnect();

    const kycList = await Kyc.find()

      .sort({ createdAt: -1 })

      .populate("user_id", "name email");

    return NextResponse.json({
      success: true,
      data: kycList,
    });
  } catch (error) {
    console.log("get  kyc error", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 },
    );
  }
}
