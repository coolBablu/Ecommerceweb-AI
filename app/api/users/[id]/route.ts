import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { Types } from "mongoose";
import { ApiError, handleApiError } from "@/lib/api-error";
import { connectToDatabase } from "@/lib/db";
import { requireAdmin } from "@/lib/require-admin";
import { getServerAuthUser } from "@/lib/server-auth";
import { adminUserUpdateSchema } from "@/lib/validators/admin-user";
import { User } from "@/models/User";

type Params = {
  params: Promise<{ id: string }>;
};

function isInvalidObjectId(id: string) {
  return !Types.ObjectId.isValid(id);
}

export async function PUT(request: Request, { params }: Params) {
  try {
    const unauthorizedResponse = await requireAdmin();
    if (unauthorizedResponse) return unauthorizedResponse;

    const sessionUser = await getServerAuthUser();
    const { id } = await params;
    if (isInvalidObjectId(id)) {
      throw new ApiError("Invalid user id.", 400);
    }

    await connectToDatabase();
    const payload = adminUserUpdateSchema.parse(await request.json());
    const existingUser = await User.findById(id).select("_id role isActive").lean();
    if (!existingUser) {
      throw new ApiError("User not found.", 404);
    }

    const isSelf = String(existingUser._id) === sessionUser?.id;

    if (isSelf && payload.role === "customer") {
      throw new ApiError("You cannot remove your own admin role.", 400);
    }

    if (isSelf && payload.isActive === false) {
      throw new ApiError("You cannot deactivate your own account.", 400);
    }

    if (
      existingUser.role === "admin" &&
      (payload.role === "customer" || payload.isActive === false)
    ) {
      const activeAdmins = await User.countDocuments({ role: "admin", isActive: true });
      if (activeAdmins <= 1) {
        throw new ApiError("At least one active admin is required.", 400);
      }
    }

    const updateData: {
      role?: "customer" | "admin";
      isActive?: boolean;
      password?: string;
    } = {};
    if (payload.role !== undefined) updateData.role = payload.role;
    if (payload.isActive !== undefined) updateData.isActive = payload.isActive;
    if (payload.newPassword) updateData.password = await bcrypt.hash(payload.newPassword, 10);

    const updatedUser = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    })
      .select("_id name email role isActive createdAt")
      .lean();

    if (!updatedUser) {
      throw new ApiError("User not found after update.", 404);
    }

    return NextResponse.json({
      _id: String(updatedUser._id),
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      isActive: updatedUser.isActive,
      createdAt:
        updatedUser.createdAt instanceof Date
          ? updatedUser.createdAt.toISOString()
          : String(updatedUser.createdAt),
    });
  } catch (error) {
    return handleApiError(error, "Failed to update user.");
  }
}
