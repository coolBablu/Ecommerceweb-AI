import { NextResponse } from "next/server";
import { Types } from "mongoose";
import { ApiError, handleApiError } from "@/lib/api-error";
import { connectToDatabase } from "@/lib/db";
import { requireAdmin } from "@/lib/require-admin";
import { productCreateSchema } from "@/lib/validators/product";
import { Product } from "@/models/Product";

type Params = {
  params: Promise<{ id: string }>;
};

function isInvalidObjectId(id: string) {
  return !Types.ObjectId.isValid(id);
}

export async function GET(_: Request, { params }: Params) {
  try {
    const { id } = await params;
    if (isInvalidObjectId(id)) {
      throw new ApiError("Invalid product id.", 400);
    }

    await connectToDatabase();
    const product = await Product.findById(id).lean();
    if (!product) {
      throw new ApiError("Product not found.", 404);
    }

    return NextResponse.json(product);
  } catch (error) {
    return handleApiError(error, "Failed to fetch product.");
  }
}

export async function PUT(request: Request, { params }: Params) {
  try {
    const unauthorizedResponse = await requireAdmin();
    if (unauthorizedResponse) {
      return unauthorizedResponse;
    }

    const { id } = await params;
    if (isInvalidObjectId(id)) {
      throw new ApiError("Invalid product id.", 400);
    }

    await connectToDatabase();
    const payload = productCreateSchema.parse(await request.json());

    const product = await Product.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    }).lean();

    if (!product) {
      throw new ApiError("Product not found.", 404);
    }

    return NextResponse.json(product);
  } catch (error) {
    return handleApiError(error, "Failed to update product.");
  }
}

export async function DELETE(_: Request, { params }: Params) {
  try {
    const unauthorizedResponse = await requireAdmin();
    if (unauthorizedResponse) {
      return unauthorizedResponse;
    }

    const { id } = await params;
    if (isInvalidObjectId(id)) {
      throw new ApiError("Invalid product id.", 400);
    }

    await connectToDatabase();
    const deletedProduct = await Product.findByIdAndDelete(id).lean();
    if (!deletedProduct) {
      throw new ApiError("Product not found.", 404);
    }

    return NextResponse.json({ message: "Product deleted successfully." });
  } catch (error) {
    return handleApiError(error, "Failed to delete product.");
  }
}
