import { NextResponse } from "next/server";
import { ApiError, handleApiError } from "@/lib/api-error";
import { connectToDatabase } from "@/lib/db";
import { requireAdmin } from "@/lib/require-admin";
import { categoryCreateSchema } from "@/lib/validators/category";
import { Category } from "@/models/Category";

export async function GET() {
  try {
    await connectToDatabase();
    const categories = await Category.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(categories);
  } catch (error) {
    return handleApiError(error, "Failed to fetch categories.");
  }
}

export async function POST(request: Request) {
  try {
    const unauthorizedResponse = await requireAdmin();
    if (unauthorizedResponse) {
      return unauthorizedResponse;
    }

    await connectToDatabase();
    const payload = categoryCreateSchema.parse(await request.json());

    const exists = await Category.findOne({
      $or: [{ name: payload.name }, { slug: payload.slug }],
    })
      .select("_id")
      .lean();
    if (exists) {
      throw new ApiError("Category with same name or slug already exists.", 409);
    }

    const category = await Category.create(payload);
    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    return handleApiError(error, "Failed to create category.");
  }
}
