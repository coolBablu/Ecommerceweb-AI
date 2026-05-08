import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "@/styles/globals.css";
import { RouteAwareAccessories } from "@/components/layout/route-aware-accessories";
import { RouteAwareFooter } from "@/components/layout/route-aware-footer";
import { RouteAwareHeader } from "@/components/layout/route-aware-header";
import { AuthSessionProvider } from "@/components/providers/session-provider";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  weight: ["600", "700", "800"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KiddyNest | Premium Kids E-commerce",
  description: "Premium modern kids e-commerce experience built for joyful family shopping.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <AuthSessionProvider>
          <RouteAwareHeader />
          <main className="flex-1">{children}</main>
          <RouteAwareAccessories />
          <RouteAwareFooter />
        </AuthSessionProvider>
      </body>
    </html>
  );
}
