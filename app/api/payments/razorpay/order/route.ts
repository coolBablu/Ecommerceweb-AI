import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { ApiError, handleApiError } from "@/lib/api-error";

export async function POST(request: Request) {
  try {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      throw new ApiError("Razorpay keys are not configured.", 500);
    }

    const body = (await request.json()) as { amount: number; receipt?: string };
    if (!body.amount || body.amount <= 0) {
      throw new ApiError("Invalid payment amount.", 400);
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const order = await razorpay.orders.create({
      amount: Math.round(body.amount * 100),
      currency: "INR",
      receipt: body.receipt ?? `order_${Date.now()}`,
    });

    return NextResponse.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      key: keyId,
    });
  } catch (error) {
    return handleApiError(error, "Failed to create Razorpay order.");
  }
}
