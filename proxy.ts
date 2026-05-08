import { NextRequest, NextResponse } from "next/server";

function decodeJwtPayload(token: string) {
  const payloadPart = token.split(".")[1];
  if (!payloadPart) return null;
  const base64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  try {
    const json = atob(padded);
    return JSON.parse(json) as { role?: string };
  } catch {
    return null;
  }
}

export default function proxy(request: NextRequest) {
  const token = request.cookies.get("auth_token")?.value;
  if (!token) {
    const signInUrl = new URL("/sign-in", request.nextUrl.origin);
    signInUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
    return NextResponse.redirect(signInUrl);
  }

  try {
    const decodedPayload = decodeJwtPayload(token);
    if (!decodedPayload || decodedPayload.role !== "admin") {
      return NextResponse.redirect(new URL("/", request.nextUrl.origin));
    }
  } catch {
    const signInUrl = new URL("/sign-in", request.nextUrl.origin);
    signInUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
