import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import User from "@/models/User";

import bcrypt, { hash } from "bcrypt";

import { getServerSession } from "next-auth/next";

import { authOptions } from "@/utils/authOptions";

export async function PUT(req) {
  try {
    await dbConnect();

    const session = await getServerSession(authOptions);

    //  console.log("session====>", session);

    if (!session?.user?._id) {
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        { status: 401 },
      );
    }

    const userId = session.user._id.toString();

    const body = await req.json();

    const { currentPassword, newPassword } = body;

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        {
          message: "All   fields are  required",
        },
        {
          status: 400,
        },
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        {
          message: "Password  must  be  at lest 6  characters",
        },
        { status: 400 },
      );
    }

    const user = await User.findById(userId);

    if (!user) {
      return NextResponse.json(
        {
          message: "user not found",
        },
        { status: 404 },
      );
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      return NextResponse.json(
        {
          message: "current password is incorrect",
        },
        { status: 400 },
      );
    }

    const isSamePassword = await bcrypt.compare(newPassword, user.password);

    if (isSamePassword) {
      return NextResponse.json(
        {
          message: "New Password  must  be diffrent",
        },
        {
          status: 400,
        },
      );
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;

    await user.save();

    return NextResponse.json({
      success: true,
      message: "Password updated successfully",
    });
  } catch (error) {
    console.log("change  password error", error);

    return NextResponse.json(
      {
        message: "server error",
      },
      { status: 500 },
    );
  }
}
