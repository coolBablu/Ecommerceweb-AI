import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export type ServerAuthUser = {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
};

export async function getServerAuthUser(): Promise<ServerAuthUser | null> {
  const token = (await cookies()).get("auth_token")?.value;
  if (!token) return null;

  const secret = process.env.BACKEND_JWT_SECRET || process.env.AUTH_SECRET;
  if (!secret) return null;

  try {
    const decoded = jwt.verify(token, secret) as jwt.JwtPayload & ServerAuthUser;
    if (!decoded?.id || !decoded?.email || !decoded?.role) return null;
    return {
      id: decoded.id,
      name: decoded.name ?? "User",
      email: decoded.email,
      role: decoded.role === "admin" ? "admin" : "customer",
    };
  } catch {
    return null;
  }
}
