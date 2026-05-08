"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Heart,
  LogIn,
  LogOut,
  Menu,
  ShoppingBag,
  UserPlus,
} from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { Logo } from "@/components/ui/logo";
import { useAuth } from "@/components/providers/session-provider";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { categories } from "@/lib/mock-data";
import { useAppStore } from "@/store/use-app-store";

const navItems = [
  { href: "/shop", label: "Shop" },
  { href: "/offers", label: "Offers" },
  { href: "/theme-showcase", label: "Theme Lab" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];
const mobileNavItems = [{ href: "/", label: "Home" }, ...navItems];

export function Navbar() {
  const { user, status, logout } = useAuth();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const [showCartMenu, setShowCartMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef<HTMLDivElement | null>(null);
  const { totalItems } = useCart();
  const cart = useAppStore((state) => state.cart);
  const wishlistCount = useAppStore((state) => state.wishlist.length);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const isHomeActive = pathname === "/";
  const isCategoriesActive = pathname.startsWith("/shop") || pathname.startsWith("/categories");

  function isNavItemActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (!userMenuRef.current) return;
      if (!userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const isAuthenticated = status === "authenticated" && !!user;
  const avatarText =
    (user?.name?.trim()?.charAt(0) || user?.email?.charAt(0) || "U").toUpperCase();

  return (
    <header className="sticky top-0 z-30 border-b border-black/10 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-5 text-sm font-semibold text-foreground lg:flex">
          <Link
            href="/"
            className={`transition hover:text-forestGreen ${
              isHomeActive ? "text-forestGreen" : ""
            }`}
          >
            Home
          </Link>
          <div
            className="relative"
            onMouseEnter={() => setShowMegaMenu(true)}
            onMouseLeave={() => setShowMegaMenu(false)}
          >
            <button
              className={`inline-flex items-center gap-1 transition hover:text-forestGreen ${
                isCategoriesActive ? "text-forestGreen" : ""
              }`}
            >
              Categories
              <ChevronDown className="size-4" />
            </button>
            {showMegaMenu ? (
              <div className="absolute left-1/2 top-8 z-40 w-[860px] -translate-x-1/2 rounded-2xl border border-black/10 bg-white p-5 shadow-lg shadow-black/10">
                <div className="grid grid-cols-4 gap-4">
                  {categories.slice(0, 8).map((category) => (
                    <Link
                      key={category.id}
                      href={`/shop?category=${category.id}`}
                      className="group overflow-hidden rounded-xl border border-black/10"
                    >
                      <div className="relative h-24">
                        <Image src={category.image} alt={category.name} fill className="object-cover transition duration-300 group-hover:scale-105" />
                      </div>
                      <div className="p-2">
                        <p className="text-xs font-bold text-foreground">{category.name}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition hover:text-forestGreen ${
                isNavItemActive(item.href) ? "text-forestGreen" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/wishlist"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-foreground transition hover:bg-black/[0.04]"
            aria-label="Wishlist"
          >
            <Heart className="size-4" />
            {wishlistCount > 0 ? (
              <span className="absolute -right-1 -top-1 inline-flex min-w-5 items-center justify-center rounded-full bg-forestGreen px-1 text-[10px] font-black text-white">
                {wishlistCount}
              </span>
            ) : null}
          </Link>
          <div
            className="relative hidden md:block"
            onMouseEnter={() => setShowCartMenu(true)}
            onMouseLeave={() => setShowCartMenu(false)}
          >
            <button
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-forestGreen text-white transition hover:opacity-90"
              aria-label="Cart"
            >
              <ShoppingBag className="size-4" />
              {totalItems > 0 ? (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-1 -top-1 inline-flex min-w-5 items-center justify-center rounded-full bg-yellow-300 px-1 text-[10px] font-black text-forestGreen"
                >
                  {totalItems}
                </motion.span>
              ) : null}
            </button>
            {showCartMenu ? (
              <div className="absolute right-0 top-12 z-40 w-80 rounded-2xl border border-black/10 bg-white p-4 shadow-xl shadow-black/10">
                <p className="text-sm font-black text-foreground">Cart preview</p>
                <div className="mt-3 space-y-3">
                  {cart.length === 0 ? (
                    <p className="text-sm text-muted">No items yet.</p>
                  ) : (
                    cart.slice(0, 3).map((item) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <div className="relative size-12 overflow-hidden rounded-xl border border-black/10">
                          <Image src={item.image} alt={item.title} fill className="object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-foreground">{item.title}</p>
                          <p className="text-xs text-muted">
                            {item.quantity} × ${item.price}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-3 text-sm">
                  <p className="font-semibold text-foreground">Subtotal</p>
                  <p className="font-black text-forestGreen">${cartTotal.toFixed(2)}</p>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Link href="/cart" className="rounded-full border border-black/15 px-3 py-2 text-center text-xs font-semibold">
                    View Cart
                  </Link>
                  <Link href="/checkout" className="rounded-full bg-forestGreen px-3 py-2 text-center text-xs font-semibold text-white">
                    Checkout
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
          <Link
            href="/cart"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-forestGreen text-white transition hover:opacity-90 md:hidden"
            aria-label="Cart"
          >
            <ShoppingBag className="size-4" />
            {totalItems > 0 ? (
              <motion.span
                key={totalItems}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                className="absolute -right-1 -top-1 inline-flex min-w-5 items-center justify-center rounded-full bg-yellow-300 px-1 text-[10px] font-black text-forestGreen"
              >
                {totalItems}
              </motion.span>
            ) : null}
          </Link>
          {isAuthenticated ? (
            <div className="relative hidden md:block" ref={userMenuRef}>
              <button
                onClick={() => setShowUserMenu((prev) => !prev)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-forestGreen/10 text-forestGreen transition hover:bg-forestGreen/20"
                aria-label="Open user menu"
              >
                <span className="text-sm font-black">{avatarText}</span>
              </button>
              {showUserMenu ? (
                <div className="absolute right-0 top-12 z-40 w-52 rounded-2xl border border-black/10 bg-white p-2 shadow-lg shadow-black/10">
                  <div className="mb-2 border-b border-black/10 px-2 pb-2">
                    <p className="truncate text-sm font-bold text-foreground">
                      {user?.name || "Customer"}
                    </p>
                    <p className="truncate text-xs text-muted">{user?.email}</p>
                  </div>
                  <button
                    onClick={async () => {
                      await logout();
                      window.location.href = "/";
                    }}
                    className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="size-4" />
                    Logout
                  </button>
                </div>
              ) : null}
            </div>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="hidden items-center rounded-full border border-black/15 px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-black/[0.04] md:inline-flex"
              >
                <LogIn className="mr-1.5 size-4" />
                Login
              </Link>
              <Link
                href="/sign-up"
                className="hidden items-center rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 md:inline-flex"
              >
                <UserPlus className="mr-1.5 size-4" />
                Sign Up
              </Link>
            </>
          )}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="rounded-full border border-forestGreen/20 px-3 py-2 text-sm font-semibold text-forestGreen lg:hidden"
          >
            <Menu className="size-4" />
          </button>
        </div>
      </div>

      <MobileMenu
        open={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        links={mobileNavItems}
        activePath={pathname}
      />
    </header>
  );
}
