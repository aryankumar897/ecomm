import { NextResponse } from "next/server";

import bcrypt from "bcrypt";

import dbConnect from "@/utils/dbConnect";

import User from "@/models/User";

export async function POST(req) {
  try {
    await dbConnect();

    const body = await req.json();

    const { email, password } = body;

    const finalName = email
      .split("@")[0]
      .replace(/[0-9]/g, "")
      .split(/[._-]+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join("");

    if (!email || !password) {
      return NextResponse.json(
        {
          err: "All   fields are  required",
        },
        {
          status: 400,
        },
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        {
          err: "Password must be at least 6 characters",
        },
        { status: 400 },
      );
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        {
          err: "User already exists",
        },
        { status: 400 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: finalName,
      email,
      password: hashedPassword,

      user_type: "vendor",
    });

    console.log("user  vendor", user);

    return NextResponse.json(
      {
        msg: "User  registerd  successfully",
      },
      { status: 201 },
    );
  } catch (error) {
    console.log("Error occurred while registering user:", error);
    return NextResponse.json(
      {
        err: "An error occurred while registering the user",
      },
      { status: 500 },
    );
  }
}
