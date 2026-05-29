import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Store from "@/models/Store";

export async function GET() {
  try {
    await dbConnect();

    const stores = await Store.find({})

      .sort({ createdAt: -1 })

      .select("_id name");

    return NextResponse.json(stores);
  } catch (error) {
    console.log("store fetch  error", error);

    return NextResponse.json(
      {
        message: "error fetching stores",
        error: error.message,
      },
      { status: 500 },
    );
  }
}
