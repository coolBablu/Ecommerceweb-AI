import { NextResponse } from "next/server";
import { Types } from "mongoose";
import { ApiError, handleApiError } from "@/lib/api-error";
import { connectToDatabase } from "@/lib/db";
import { requireAdmin } from "@/lib/require-admin";
import { testimonialUpdateSchema } from "@/lib/validators/testimonial";
import { Testimonial } from "@/models/Testimonial";

type Params = { params: Promise<{ id: string }> };

function isInvalidObjectId(id: string) {
  return !Types.ObjectId.isValid(id);
}

export async function PUT(request: Request, { params }: Params) {
  try {
    const unauthorizedResponse = await requireAdmin();
    if (unauthorizedResponse) return unauthorizedResponse;

    const { id } = await params;
    if (isInvalidObjectId(id)) throw new ApiError("Invalid testimonial id.", 400);

    await connectToDatabase();
    const payload = testimonialUpdateSchema.parse(await request.json());
    const testimonial = await Testimonial.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    }).lean();

    if (!testimonial) throw new ApiError("Testimonial not found.", 404);
    return NextResponse.json(testimonial);
  } catch (error) {
    return handleApiError(error, "Failed to update testimonial.");
  }
}

export async function DELETE(_: Request, { params }: Params) {
  try {
    const unauthorizedResponse = await requireAdmin();
    if (unauthorizedResponse) return unauthorizedResponse;

    const { id } = await params;
    if (isInvalidObjectId(id)) throw new ApiError("Invalid testimonial id.", 400);

    await connectToDatabase();
    const deleted = await Testimonial.findByIdAndDelete(id).lean();
    if (!deleted) throw new ApiError("Testimonial not found.", 404);
    return NextResponse.json({ message: "Testimonial deleted." });
  } catch (error) {
    return handleApiError(error, "Failed to delete testimonial.");
  }
}
