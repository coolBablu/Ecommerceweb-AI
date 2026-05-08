import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { handleApiError } from "@/lib/api-error";
import { connectToDatabase } from "@/lib/db";
import { registerUserSchema } from "@/lib/validators/user";
import { User } from "@/models/User";

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const payload = registerUserSchema.parse(await request.json());
    const reservedAdminEmail = process.env.AUTH_ADMIN_EMAIL?.toLowerCase().trim();

    if (reservedAdminEmail && payload.email === reservedAdminEmail) {
      return NextResponse.json(
        { message: "This email is reserved for admin setup." },
        { status: 403 },
      );
    }

    const existing = await User.findOne({ email: payload.email }).lean();
    if (existing) {
      return NextResponse.json({ message: "Email is already registered." }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(payload.password, 10);
    const user = await User.create({
      name: payload.name,
      email: payload.email,
      password: hashedPassword,
      role: "customer",
    });

    return NextResponse.json(
      {
        id: String(user._id),
        name: user.name,
        email: user.email,
        role: user.role,
      },
      { status: 201 },
    );
  } catch (error) {
    return handleApiError(error, "Failed to create account.");
  }
}
