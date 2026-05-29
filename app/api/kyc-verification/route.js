import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

import dbConnect from "@/utils/dbConnect";
import Kyc from "@/models/Kyc"; // 
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/utils/authOptions";

// ✅ Cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(req) {
  try {
    await dbConnect();

    // ✅ Auth
    const session = await getServerSession(authOptions);

    if (!session?.user?._id) {
      return NextResponse.json(
        { message: "Not authenticated" },
        { status: 401 }
      );
    }

    const user_id = session.user._id;

    const formData = await req.formData();

    // ✅ Get fields (match frontend)
    const full_name = formData.get("full_name");
    const date_of_birth = formData.get("date_of_birth");
    const gender = formData.get("gender");
    const full_address = formData.get("full_address");
    const document_type = formData.get("document_type");
    const document_number = formData.get("document_number");

    const file = formData.get("document_scan_copy"); 

    // ✅ Validation
    if (
      !full_name ||
      !date_of_birth ||
      !gender ||
      !full_address ||
      !document_type ||
      !document_number ||
      !file
    ) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // ✅ Convert file to buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    // ✅ Upload to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "kyc_documents",
            resource_type: "auto",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        )
        .end(buffer);
    });

    // ✅ Save in DB (MATCH MODEL)
    const kyc = await Kyc.create({
      user_id,
      full_name,
      date_of_birth: new Date(date_of_birth),
      gender,
      full_address,
      document_type,
      document_number,
      document_scan_copy: uploadResult.secure_url, // ✅ IMPORTANT
      status: "pending",
    });

   console.log("kyc===>kyc"  , kyc)


    return NextResponse.json(
      { success: true, data: kyc },
      { status: 201 }
    );
  } catch (error) {
    console.error("KYC ERROR:", error);

    // 🔥 Handle duplicate document_number
    if (error.code === 11000) {
      return NextResponse.json(
        { message: "Document already used" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
}