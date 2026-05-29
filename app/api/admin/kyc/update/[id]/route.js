import { NextResponse } from "next/server";

import mongoose from "mongoose";

import dbConnect from "@/utils/dbConnect";

import Kyc from "@/models/Kyc";

import User from "@/models/User";

 import MailSenderService from "@/services/MailSenderService"

import {
  kycApprovedTemplate,
  kycRejectedTemplate,
} from "@/emails/kycTemplates";

export async function PUT(req, { params }) {
  try {
    await dbConnect();

    const { id } = await params;

    const body = await req.json();

    const { status, rejected_reason } = body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid KYC id",
        },

        {
          status: 400,
        },
      );
    }

    const validStatus = ["pending", "approved", "rejected"];

    if (!validStatus.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "invalid status  value",
        },
        {
          status: 400,
        },
      );
    }

    const kyc = await Kyc.findById(id);

    if (!kyc) {
      return NextResponse.json(
        { success: false, message: "Kyc not  found" },
        {
          status: 404,
        },
      );
    }

    const previousStatus = kyc.status;

    kyc.status = status;

    if (status === "rejected") {
      if (!rejected_reason) {
        return NextResponse.json(
          {
            success: false,
            message: "Rejection  reason  is required",
          },
          {
            status: 400,
          },
        );
      }

      kyc.rejected_reason = rejected_reason;
      kyc.verified_at = null;
    }

    if (status === "approved") {
      kyc.rejected_reason = "";
      kyc.verified_at = new Date();
    }

    if (status === "pending") {
      kyc.rejected_reason = "";

      kyc.varified_at = null;
    }

    await kyc.save();

    const user = await User.findById(kyc.user_id);

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "user not  found",
        },
        {
          status: 404,
        },
      );
    }

    if (user.kyc_status !== status) {
      user.kyc_status = status;

      await user.save();
    }

    if (previousStatus !== status) {
      if (status === "approved") {
        await MailSenderService.sendMail({
          to: user.email,
          subject: "Kyc Approved",
          html: kycApprovedTemplate({
            name: user.name || "User",
          }),
        });
      }
    }

    if (status === "rejected") {
      await MailSenderService.sendMail({
        to: user.email,
        subject: "KYC rejected",
        html: kycRejectedTemplate({
          name: user.name || "User",
          reason: rejected_reason,
        }),
      });
    }

    return NextResponse.json({
      success: true,
      message: "KYC status updated  successfully",
      data: kyc,
    });
  } catch (error) {
    console.log("kyc updated error", error);

    return NextResponse.json(
      {
        success: false,
        message: "server error",
      },
      {
        status: 500,
      },
    );
  }
}
