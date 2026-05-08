"use client";

import { usePathname } from "next/navigation";
import { FloatingCTA } from "@/components/layout/floating-cta";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";

export function RouteAwareAccessories() {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return null;
  }

  return (
    <>
      <ThemeSwitcher />
      <FloatingCTA />
    </>
  );
}
