import { NextResponse } from "next/server";
import { handleApiError } from "@/lib/api-error";
import { connectToDatabase } from "@/lib/db";
import { requireAdmin } from "@/lib/require-admin";
import { testimonialCreateSchema } from "@/lib/validators/testimonial";
import { Testimonial } from "@/models/Testimonial";

export async function GET() {
  try {
    await connectToDatabase();
    const testimonials = await Testimonial.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(testimonials);
  } catch (error) {
    return handleApiError(error, "Failed to fetch testimonials.");
  }
}

export async function POST(request: Request) {
  try {
    const unauthorizedResponse = await requireAdmin();
    if (unauthorizedResponse) return unauthorizedResponse;

    await connectToDatabase();
    const payload = testimonialCreateSchema.parse(await request.json());
    const testimonial = await Testimonial.create(payload);
    return NextResponse.json(testimonial, { status: 201 });
  } catch (error) {
    return handleApiError(error, "Failed to create testimonial.");
  }
}
