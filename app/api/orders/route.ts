import { NextResponse } from "next/server";
import { handleApiError } from "@/lib/api-error";
import { connectToDatabase } from "@/lib/db";
import { requireAdmin } from "@/lib/require-admin";
import { orderCreateSchema } from "@/lib/validators/order";
import { Order } from "@/models/Order";

export async function GET() {
  try {
    const unauthorizedResponse = await requireAdmin();
    if (unauthorizedResponse) return unauthorizedResponse;

    await connectToDatabase();
    const orders = await Order.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(orders);
  } catch (error) {
    return handleApiError(error, "Failed to fetch orders.");
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const payload = orderCreateSchema.parse(await request.json());
    const order = await Order.create({
      ...payload,
      status: payload.status ?? "pending",
      paymentStatus: payload.paymentStatus ?? "pending",
    });
    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    return handleApiError(error, "Failed to place order.");
  }
}
