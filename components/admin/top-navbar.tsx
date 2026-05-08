"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Globe2,
  KeyRound,
  MoonStar,
  Search,
  SunMedium,
  UserRound,
  LogOut,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { MessageDropdown } from "@/components/admin/message-dropdown";
import { NotificationDropdown } from "@/components/admin/notification-dropdown";
import { useAuth } from "@/components/providers/session-provider";
import { useAdminStore } from "@/store/use-admin-store";

type TopNavbarProps = {
  userName: string;
  userRole: string;
};

export function TopNavbar({ userName, userRole }: TopNavbarProps) {
  const router = useRouter();
  const { logout } = useAuth();
  const isDarkMode = useAdminStore((state) => state.isDarkMode);
  const toggleDarkMode = useAdminStore((state) => state.toggleDarkMode);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    }
    window.addEventListener("mousedown", handleOutsideClick);
    return () => window.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-30 rounded-2xl bg-gradient-to-r from-forestGreen to-emerald-700 px-3 py-2.5 text-white shadow-sm"
    >
      <div className="flex flex-wrap items-center gap-2">
        <label className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/60" />
          <input
            type="text"
            placeholder="Search products, orders, customers..."
            className="h-10 w-full rounded-xl border border-white/30 bg-white/15 pl-9 pr-3 text-sm text-white placeholder:text-white/60 outline-none focus:border-white/60"
          />
        </label>
        <button className="inline-flex h-9 items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 text-xs text-white transition hover:bg-white/20">
          <Globe2 className="size-3.5 text-white/80" />
          EN
          <ChevronDown className="size-3.5 text-white/80" />
        </button>
        <MessageDropdown />
        <NotificationDropdown />
        <button
          onClick={toggleDarkMode}
          className="inline-flex size-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
          title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDarkMode ? <SunMedium className="size-4" /> : <MoonStar className="size-4" />}
        </button>
        <div ref={profileRef} className="relative">
          <button
            onClick={() => setProfileOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-2 py-1.5"
          >
            <span className="inline-flex size-8 items-center justify-center rounded-full bg-white/85 text-xs text-forestGreen">
              {userName
                .split(" ")
                .slice(0, 2)
                .map((part) => part[0]?.toUpperCase() ?? "")
                .join("")}
            </span>
            <span className="hidden text-left leading-tight sm:block">
              <span className="block text-xs text-white">{userName}</span>
              <span className="block text-[11px] uppercase tracking-wide text-white/70">
                {userRole}
              </span>
            </span>
            <ChevronDown className="size-4 text-white/80" />
          </button>
          {profileOpen ? (
            <div className="admin-dropdown-panel absolute right-0 z-40 mt-2 w-52 p-2 shadow-xl">
              <button className="admin-dropdown-item flex w-full items-center gap-2 px-3 py-2 text-left text-xs">
                <UserRound className="size-3.5" />
                My Profile
              </button>
              <button className="admin-dropdown-item flex w-full items-center gap-2 px-3 py-2 text-left text-xs">
                <KeyRound className="size-3.5" />
                Change Password
              </button>
              <button
                onClick={async () => {
                  await logout();
                  router.push("/sign-in");
                  router.refresh();
                }}
                className="admin-dropdown-item admin-dropdown-danger flex w-full items-center gap-2 px-3 py-2 text-left text-xs"
              >
                <LogOut className="size-3.5" />
                Logout
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </motion.header>
  );
}
