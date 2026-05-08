"use client";

import { motion } from "framer-motion";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 14000, sales: 180 },
  { month: "Feb", revenue: 17800, sales: 220 },
  { month: "Mar", revenue: 16200, sales: 208 },
  { month: "Apr", revenue: 19600, sales: 254 },
  { month: "May", revenue: 22400, sales: 302 },
  { month: "Jun", revenue: 20800, sales: 278 },
  { month: "Jul", revenue: 23800, sales: 336 },
];

const orderStatusData = [
  { name: "Delivered", value: 46, color: "#0B6623" },
  { name: "Processing", value: 23, color: "#34d399" },
  { name: "Pending", value: 18, color: "#f59e0b" },
  { name: "Cancelled", value: 13, color: "#f43f5e" },
];

export function AnalyticsChart() {
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <motion.article
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm xl:col-span-2"
      >
        <h3 className="text-base font-bold text-foreground">Revenue Performance</h3>
        <p className="text-xs text-muted">Monthly revenue trends</p>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="revenue" fill="#0B6623" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.article>

      <motion.article
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm"
      >
        <h3 className="text-base font-bold text-foreground">Order Mix</h3>
        <p className="text-xs text-muted">Distribution by fulfillment status</p>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={orderStatusData}
                dataKey="value"
                nameKey="name"
                innerRadius={52}
                outerRadius={85}
                paddingAngle={3}
              >
                {orderStatusData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </motion.article>

      <motion.article
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm xl:col-span-3"
      >
        <h3 className="text-base font-bold text-foreground">Weekly Sales Analytics</h3>
        <p className="text-xs text-muted">Order volume progression</p>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#14532d"
                strokeWidth={3}
                dot={{ r: 4, fill: "#14532d" }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.article>
    </div>
  );
}
