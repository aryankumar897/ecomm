import { NextResponse } from "next/server";
import dbConnect from "@/utils/dbConnect";
import Address from "@/models/Address";

// ================= GET ALL ADDRESSES =================
export async function GET(req, { params }) {
  try {
    await dbConnect();

    const { userId } = await params;

    const addresses = await Address.find({ user_id: userId })

      .sort({
        is_default: -1,
        createdAt: -1,
      });

    return NextResponse.json({
      success: true,
      addresses,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 },
    );
  }
}
