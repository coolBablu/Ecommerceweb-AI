import { NextResponse } from "next/server";
import { ApiError, handleApiError } from "@/lib/api-error";
import { connectToDatabase } from "@/lib/db";
import { requireAdmin } from "@/lib/require-admin";
import { productCreateSchema, productsQuerySchema } from "@/lib/validators/product";
import { Product } from "@/models/Product";

export async function GET(request: Request) {
  try {
    await connectToDatabase();

    const url = new URL(request.url);
    const queryInput = productsQuerySchema.parse({
      search: url.searchParams.get("search") ?? undefined,
      category: url.searchParams.get("category") ?? undefined,
      minPrice: url.searchParams.get("minPrice") ?? undefined,
      maxPrice: url.searchParams.get("maxPrice") ?? undefined,
      sortBy: url.searchParams.get("sortBy") ?? undefined,
      sortOrder: url.searchParams.get("sortOrder") ?? undefined,
      page: url.searchParams.get("page") ?? undefined,
      limit: url.searchParams.get("limit") ?? undefined,
    });

    if (
      queryInput.minPrice !== undefined &&
      queryInput.maxPrice !== undefined &&
      queryInput.minPrice > queryInput.maxPrice
    ) {
      throw new ApiError("minPrice cannot be greater than maxPrice.", 400);
    }

    const page = queryInput.page ?? 1;
    const limit = queryInput.limit ?? 10;
    const skip = (page - 1) * limit;
    const sortBy = queryInput.sortBy ?? "createdAt";
    const sortOrder = queryInput.sortOrder ?? "desc";

    const filter: Record<string, unknown> = {};

    if (queryInput.category) {
      filter.category = queryInput.category;
    }

    if (queryInput.search) {
      filter.$or = [
        { title: { $regex: queryInput.search, $options: "i" } },
        { description: { $regex: queryInput.search, $options: "i" } },
      ];
    }

    if (queryInput.minPrice !== undefined || queryInput.maxPrice !== undefined) {
      filter.price = {
        ...(queryInput.minPrice !== undefined ? { $gte: queryInput.minPrice } : {}),
        ...(queryInput.maxPrice !== undefined ? { $lte: queryInput.maxPrice } : {}),
      };
    }

    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort({ [sortBy]: sortOrder === "asc" ? 1 : -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(filter),
    ]);

    const totalPages = Math.max(1, Math.ceil(total / limit));

    return NextResponse.json({
      data: products,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    });
  } catch (error) {
    return handleApiError(error, "Failed to fetch products.");
  }
}

export async function POST(request: Request) {
  try {
    const unauthorizedResponse = await requireAdmin();
    if (unauthorizedResponse) {
      return unauthorizedResponse;
    }

    await connectToDatabase();
    const payload = productCreateSchema.parse(await request.json());
    const product = await Product.create(payload);
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    return handleApiError(error, "Failed to create product.");
  }
}
