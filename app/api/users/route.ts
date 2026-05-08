import { NextResponse } from "next/server";
import { handleApiError } from "@/lib/api-error";
import { connectToDatabase } from "@/lib/db";
import { requireAdmin } from "@/lib/require-admin";
import { User } from "@/models/User";

export async function GET(request: Request) {
  try {
    const unauthorizedResponse = await requireAdmin();
    if (unauthorizedResponse) return unauthorizedResponse;

    const url = new URL(request.url);
    const q = url.searchParams.get("q")?.trim() ?? "";
    const role = url.searchParams.get("role");
    const status = url.searchParams.get("status");
    const page = Math.max(1, Number(url.searchParams.get("page") ?? "1"));
    const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit") ?? "20")));

    const filter: Record<string, unknown> = {};
    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: "i" } },
        { email: { $regex: q, $options: "i" } },
      ];
    }
    if (role === "admin" || role === "customer") {
      filter.role = role;
    }
    if (status === "active") {
      filter.isActive = true;
    }
    if (status === "inactive") {
      filter.isActive = false;
    }

    const skip = (page - 1) * limit;
    await connectToDatabase();
    const [users, total] = await Promise.all([
      User.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select("_id name email role isActive createdAt")
        .lean(),
      User.countDocuments(filter),
    ]);
    const totalPages = Math.max(1, Math.ceil(total / limit));

    return NextResponse.json({
      data: users.map((user) => ({
        _id: String(user._id),
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        createdAt:
          user.createdAt instanceof Date
            ? user.createdAt.toISOString()
            : String(user.createdAt),
      })),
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
    return handleApiError(error, "Failed to fetch users.");
  }
}
