"use client";

import { motion } from "framer-motion";
import { TrendingDown, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type DashboardCardProps = {
  title: string;
  value: string;
  trend: string;
  positive?: boolean;
  icon: LucideIcon;
};

export function DashboardCard({
  title,
  value,
  trend,
  positive = true,
  icon: Icon,
}: DashboardCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-muted">{title}</p>
          <p className="mt-1 text-2xl font-black text-foreground">{value}</p>
        </div>
        <div className="rounded-xl bg-forestGreen/10 p-2 text-forestGreen">
          <Icon className="size-4" />
        </div>
      </div>
      <div
        className={`mt-3 inline-flex items-center gap-1 text-xs ${
          positive ? "text-emerald-600" : "text-rose-600"
        }`}
      >
        {positive ? <TrendingUp className="size-3.5" /> : <TrendingDown className="size-3.5" />}
        {trend}
      </div>
    </motion.article>
  );
}
