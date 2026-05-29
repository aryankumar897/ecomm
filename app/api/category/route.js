import Category from "@/models/Category";
import dbConnect from "@/utils/dbConnect";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await dbConnect();

    const categories = await Category.find()

      .sort({ position: 1 })

     // .populate("filterAttributes");



    return NextResponse.json({
      success: true,
      data: categories,
    });
  } catch (error) {
      
       console.log(  "category  error",error)
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 },
    );
  }
}
