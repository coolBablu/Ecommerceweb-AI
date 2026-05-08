"use client";

import { usePathname } from "next/navigation";
import { Footer } from "@/components/layout/footer";

export function RouteAwareFooter() {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return null;
  }

  return <Footer />;
}
