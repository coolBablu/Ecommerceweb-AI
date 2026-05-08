"use client";

import {
  Bell,
  ChevronDown,
  Globe2,
  Menu,
  Search,
  ShoppingBag,
  UserCircle2,
} from "lucide-react";

type AdminHeaderProps = {
  userName: string;
  userRole: string;
};

export function AdminHeader({ userName, userRole }: AdminHeaderProps) {
  const initials =
    userName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "A";

  return (
    <header className="rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-sm">
      <div className="flex flex-wrap items-center gap-3">
        <button className="inline-flex size-10 items-center justify-center rounded-full border border-black/10 text-muted hover:bg-black/[0.03]">
          <Menu className="size-4" />
        </button>

        <label className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search..."
            className="h-10 w-full rounded-xl border border-black/10 bg-black/[0.02] pl-9 pr-3 text-sm outline-none transition focus:border-forestGreen/40 focus:bg-white"
          />
        </label>

        <div className="ml-auto flex items-center gap-2">
          <button className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-black/10 px-3 text-sm text-foreground hover:bg-black/[0.02]">
            <Globe2 className="size-4 text-muted" />
            EN
            <ChevronDown className="size-4 text-muted" />
          </button>

          <button className="relative inline-flex size-10 items-center justify-center rounded-full border border-black/10 text-muted hover:bg-black/[0.02]">
            <ShoppingBag className="size-4" />
            <span className="absolute -right-0.5 -top-1 inline-flex size-5 items-center justify-center rounded-full bg-forestGreen text-[10px] text-white">
              5
            </span>
          </button>

          <button className="relative inline-flex size-10 items-center justify-center rounded-full border border-black/10 text-muted hover:bg-black/[0.02]">
            <Bell className="size-4" />
            <span className="absolute -right-0.5 -top-1 inline-flex size-5 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
              8
            </span>
          </button>

          <div className="ml-1 flex items-center gap-2 rounded-xl border border-black/10 bg-black/[0.02] px-2 py-1.5">
            <div className="inline-flex size-8 items-center justify-center rounded-full bg-forestGreen/15 text-xs text-forestGreen">
              {initials}
            </div>
            <div className="hidden leading-tight sm:block">
              <p className="text-xs text-foreground">{userName}</p>
              <p className="text-[11px] uppercase tracking-wide text-muted">{userRole}</p>
            </div>
            <UserCircle2 className="size-4 text-muted" />
          </div>
        </div>
      </div>
    </header>
  );
}
