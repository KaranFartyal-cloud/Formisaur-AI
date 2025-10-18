import { NextRequest, NextResponse } from "next/server";
import sha256 from "crypto-js/sha256";
import axios from "axios";
import prisma from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({
        message: "user not found please log in first",
      });
    }
    const { id } = await req.json();
    const merchantId = process.env.NEXT_PUBLIC_MERCHANT_ID;
    const transactionId = id;
    const st =
      `/pg/v1/status/${merchantId}/${transactionId}` +
      process.env.NEXT_PUBLIC_SALT_KEY;
    const dataSha256 = sha256(st).toString();
    const checksum = dataSha256 + "###" + process.env.NEXT_PUBLIC_SALT_INDEX;
    console.log(checksum);

    const options = {
      method: "GET",
      url: `${process.env.NEXT_PUBLIC_PHONE_PAY_HOST_URL}/pg/v1/status/${merchantId}/${transactionId}`,
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        "X-VERIFY": checksum,
        "X-MERCHANT-ID": `${merchantId}`,
      },
    };

    const response = await axios.request(options);
    console.log("r===", response);

    if (response.data.code === "PAYMENT_SUCCESS") {
      //write the logic for subscription
      const transactionId = response.data.data.transactionId;

      // 1️⃣ Check if this transaction is already recorded
      const existing = await prisma.subscriptions.findUnique({
        where: {
          transactionId: transactionId,
        },
      });

      if (existing) {
        console.log(
          "Subscription already exists for transaction:",
          transactionId
        );
        return NextResponse.json(
          { status: "ALREADY_PROCESSED", transactionId },
          { status: 200 }
        );
      }

      const subscription = await prisma.subscriptions.create({
        data: {
          userId: user.id,
          subscribed: true,
          transactionId: transactionId,
        },
      });

      return NextResponse.json(
        {
          status: response.data.code,
          transactionId: response.data.data.transactionId,
          data: subscription,
        },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        {
          status: "FAIL",
          referenceId: null,
        },
        { status: 200 }
      );
    }
  } catch (error) {
    console.error("Error in payment status check:", error);
    return NextResponse.json(
      {
        status: "SERVER ERROR",
        referenceId: null,
      },
      { status: 500 }
    );
  }
}
