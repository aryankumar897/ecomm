import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import User from "@/models/User";

import { getServerSession } from "next-auth/next";

import { authOptions } from "@/utils/authOptions";

export async function GET() {
  try {
    await dbConnect();

    const session = await getServerSession(authOptions);
    console.log("session", session);

    if (!session?.user?._id) {
      return NextResponse.json(
        {
          message: "unauthorized",
        },
        {
          status: 401,
        },
      );
    }

    const loggedInUserId = session.user._id.toString();

    const user = await User.findById(loggedInUserId).select("-password");

    if (!user) {
      return NextResponse.json(
        {
          message: "user not found",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(user);
  } catch (error) {
    console.log("get  profile error", err);

    return NextResponse.json(
      {
        message: "server  error",
      },
      {
        status: 500,
      },
    );
  }
}

export async function PUT(req) {
  try {
    await dbConnect();

    const session = await getServerSession(authOptions);

    console.log("session", session);

    if (!session?.user?._id) {
      return NextResponse.json(
        { message: "Unauthroized" },
        {
          status: 401,
        },
      );
    }

    const loggedInUserId = session.user._id.toString();

    const body = await req.json();

    //console.log("body-=->", body);

    const { name, email, phone, profile_image } = body;

    if (!name) {
      return NextResponse.json(
        { message: "name is  required" },
        { status: 400 },
      );
    }

    const user = await User.findById(loggedInUserId);

    if (!user) {
      return NextResponse.json(
        {
          message: "User not  found",
        },
        { status: 404 },
      );
    }

    const existing = await User.findOne({ email });

    if (existing && existing._id.toString() !== user._id.toString()) {
      return NextResponse.json(
        {
          message: "EMAIL ALREADY IN USE",
        },
        { status: 400 },
      );
    }

    user.name = name;

    user.phone = phone;
    user.profile_image = profile_image;

    await user.save();

    console.log("user updated", user);

    return NextResponse.json({
      success: true,
      message: "profile updated successfully",
      data: user,
    });
  } catch (error) {
    console.log("updated  profile errots", error);

    return NextResponse.json({ message: "server error" }, { status: 500 });
  }
}
