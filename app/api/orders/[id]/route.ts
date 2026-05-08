import { NextResponse } from "next/server";
import { Types } from "mongoose";
import { ApiError, handleApiError } from "@/lib/api-error";
import { connectToDatabase } from "@/lib/db";
import { requireAdmin } from "@/lib/require-admin";
import { orderUpdateSchema } from "@/lib/validators/order";
import { Order } from "@/models/Order";

type Params = { params: Promise<{ id: string }> };

function isInvalidObjectId(id: string) {
  return !Types.ObjectId.isValid(id);
}

export async function PUT(request: Request, { params }: Params) {
  try {
    const unauthorizedResponse = await requireAdmin();
    if (unauthorizedResponse) return unauthorizedResponse;

    const { id } = await params;
    if (isInvalidObjectId(id)) throw new ApiError("Invalid order id.", 400);

    await connectToDatabase();
    const payload = orderUpdateSchema.parse(await request.json());
    const updatedOrder = await Order.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    }).lean();

    if (!updatedOrder) throw new ApiError("Order not found.", 404);
    return NextResponse.json(updatedOrder);
  } catch (error) {
    return handleApiError(error, "Failed to update order.");
  }
}
