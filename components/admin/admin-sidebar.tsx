"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Bell,
  Boxes,
  ChevronLeft,
  ClipboardList,
  Grid2X2,
  LayoutDashboard,
  LogOut,
  Mail,
  Package,
  Settings,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { useAuth } from "@/components/providers/session-provider";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ClipboardList },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/inventory", label: "Inventory", icon: Boxes },
  { href: "/admin/categories", label: "Categories", icon: Grid2X2 },
  { href: "/admin/messages", label: "Messages", icon: Mail },
  { href: "/admin/notifications", label: "Notifications", icon: Bell },
  { href: "/admin/reports", label: "Reports", icon: BarChart3 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

type AdminSidebarProps = {
  collapsed: boolean;
  onToggle: () => void;
  onNavigate?: () => void;
};

export function AdminSidebar({ collapsed, onToggle, onNavigate }: AdminSidebarProps) {
  const router = useRouter();
  const { logout } = useAuth();
  const pathname = usePathname();

  return (
    <motion.aside
      animate={{ width: collapsed ? 88 : 260 }}
      className="flex h-[calc(100vh-2rem)] flex-col rounded-2xl border border-black/10 bg-white p-3 shadow-sm"
    >
      <div className="mb-4 flex items-center justify-between">
        <AnimatePresence mode="wait">
          {!collapsed ? (
            <motion.p
              key="brand-expanded"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="overflow-hidden"
            >
              <Logo href="/admin" />
            </motion.p>
          ) : (
            <motion.p
              key="brand-collapsed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto"
            >
              <Logo compact href="/admin" />
            </motion.p>
          )}
        </AnimatePresence>
        <button
          onClick={onToggle}
          className="inline-flex size-8 items-center justify-center rounded-full border border-black/10 text-muted hover:bg-black/[0.03]"
        >
          <ChevronLeft className={cn("size-4 transition", collapsed && "rotate-180")} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/admin" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition ${
                isActive
                  ? "bg-forestGreen/10 text-forestGreen"
                  : "text-muted hover:bg-black/[0.03]"
              }`}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="size-4" />
              {!collapsed ? item.label : null}
            </Link>
          );
        })}
      </nav>
      <button
        onClick={async () => {
          await logout();
          router.push("/sign-in");
          router.refresh();
          onNavigate?.();
        }}
        className="mt-3 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-600 transition hover:bg-rose-100"
        title={collapsed ? "Logout" : undefined}
      >
        <LogOut className="size-4" />
        {!collapsed ? "Logout" : null}
      </button>
    </motion.aside>
  );
}
