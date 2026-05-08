import { createHmac } from "crypto";
import { NextResponse } from "next/server";
import { ApiError, handleApiError } from "@/lib/api-error";

export async function POST(request: Request) {
  try {
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      throw new ApiError("Razorpay secret is not configured.", 500);
    }

    const body = (await request.json()) as {
      razorpay_order_id: string;
      razorpay_payment_id: string;
      razorpay_signature: string;
    };

    if (!body.razorpay_order_id || !body.razorpay_payment_id || !body.razorpay_signature) {
      throw new ApiError("Payment verification payload is incomplete.", 400);
    }

    const payload = `${body.razorpay_order_id}|${body.razorpay_payment_id}`;
    const expectedSignature = createHmac("sha256", keySecret).update(payload).digest("hex");

    const verified = expectedSignature === body.razorpay_signature;
    if (!verified) {
      throw new ApiError("Invalid payment signature.", 400);
    }

    return NextResponse.json({
      verified: true,
      paymentId: body.razorpay_payment_id,
      orderId: body.razorpay_order_id,
    });
  } catch (error) {
    return handleApiError(error, "Failed to verify payment.");
  }
}
