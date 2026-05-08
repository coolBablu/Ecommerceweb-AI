import type { Metadata } from "next";
import { ThemeShowcase } from "@/components/theme/theme-showcase";

export const metadata: Metadata = {
  title: "Theme Showcase | KiddyNest",
  description: "Premium kids ecommerce color palette showcase with interactive UI previews.",
};

export default function ThemeShowcasePage() {
  return <ThemeShowcase />;
}
