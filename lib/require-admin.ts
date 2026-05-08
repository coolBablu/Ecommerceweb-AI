import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function requireAdmin() {
  const session = await auth();
  const signedInUser = session?.user;

  if (!signedInUser) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  if (signedInUser.role !== "admin") {
    return NextResponse.json({ message: "Forbidden: admin access required." }, { status: 403 });
  }

  return null;
}
