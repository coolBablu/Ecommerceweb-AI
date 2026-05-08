import { NextResponse } from "next/server";
import { getServerAuthUser } from "@/lib/server-auth";

export async function requireAdmin() {
  const signedInUser = await getServerAuthUser();

  if (!signedInUser) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  if (signedInUser.role !== "admin") {
    return NextResponse.json({ message: "Forbidden: admin access required." }, { status: 403 });
  }

  return null;
}
