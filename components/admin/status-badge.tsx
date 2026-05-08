"use client";

import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  status: string;
};

const statusStyles: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-sky-100 text-sky-700",
  delivered: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-rose-100 text-rose-700",
  paid: "bg-emerald-100 text-emerald-700",
  failed: "bg-rose-100 text-rose-700",
  refunded: "bg-purple-100 text-purple-700",
  active: "bg-emerald-100 text-emerald-700",
  inactive: "bg-zinc-200 text-zinc-700",
  admin: "bg-violet-100 text-violet-700",
  customer: "bg-cyan-100 text-cyan-700",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const key = status.toLowerCase();
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2 py-1 text-[11px] font-semibold capitalize",
        statusStyles[key] ?? "bg-zinc-100 text-zinc-700",
      )}
    >
      {status}
    </span>
  );
}
