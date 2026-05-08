"use client";

import { DollarSign, Package, RefreshCcw, ShoppingCart, UserRoundCheck, Users } from "lucide-react";
import { AnalyticsChart } from "@/components/admin/analytics-chart";
import { DashboardCard } from "@/components/admin/dashboard-card";
import { StatusBadge } from "@/components/admin/status-badge";

type OverviewOrder = {
  _id: string;
  totalPrice: number;
  paymentStatus: string;
  status: string;
  createdAt: string;
};

type OverviewProduct = {
  _id: string;
  title: string;
  category: string;
  stock: number;
  price: number;
};

type AdminDashboardOverviewProps = {
  orders: OverviewOrder[];
  products: OverviewProduct[];
  totalCustomers: number;
  activeCustomers: number;
};

export function AdminDashboardOverview({
  orders,
  products,
  totalCustomers,
  activeCustomers,
}: AdminDashboardOverviewProps) {
  const totalSales = orders.reduce((sum, item) => sum + item.totalPrice, 0);
  const refunds = orders.filter((item) => item.paymentStatus === "refunded").length;
  const pendingOrders = orders.filter((item) => item.status === "pending").length;
  const inventoryCount = products.reduce((sum, item) => sum + item.stock, 0);

  const stats = [
    {
      title: "Total Sales",
      value: `$${totalSales.toLocaleString()}`,
      trend: "+12.4% vs last month",
      positive: true,
      icon: DollarSign,
    },
    {
      title: "Total Orders",
      value: orders.length.toLocaleString(),
      trend: "+8.2% growth",
      positive: true,
      icon: ShoppingCart,
    },
    {
      title: "Customers",
      value: totalCustomers.toLocaleString(),
      trend: `${activeCustomers} active users`,
      positive: true,
      icon: Users,
    },
    {
      title: "Revenue",
      value: `$${(totalSales * 0.72).toLocaleString()}`,
      trend: "+6.5% net margin",
      positive: true,
      icon: UserRoundCheck,
    },
    {
      title: "Refunds",
      value: refunds.toLocaleString(),
      trend: "-2.1% from last week",
      positive: true,
      icon: RefreshCcw,
    },
    {
      title: "Pending Orders",
      value: pendingOrders.toLocaleString(),
      trend: "Needs fulfillment",
      positive: false,
      icon: ShoppingCart,
    },
    {
      title: "Inventory",
      value: inventoryCount.toLocaleString(),
      trend: "Across all products",
      positive: true,
      icon: Package,
    },
  ];

  return (
    <div className="space-y-4">
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <DashboardCard key={stat.title} {...stat} />
        ))}
      </section>

      <AnalyticsChart />

      <section className="grid gap-4 xl:grid-cols-2">
        <article className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
          <h3 className="text-base font-bold text-foreground">Recent Orders</h3>
          <p className="text-xs text-muted">Latest transactions overview</p>
          <div className="mt-3 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-2 py-2">Order ID</th>
                  <th className="px-2 py-2">Amount</th>
                  <th className="px-2 py-2">Status</th>
                  <th className="px-2 py-2">Payment</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 8).map((order) => (
                  <tr key={order._id} className="border-t border-black/5 hover:bg-black/[0.02]">
                    <td className="px-2 py-2">#{order._id.slice(-6).toUpperCase()}</td>
                    <td className="px-2 py-2">${order.totalPrice.toFixed(2)}</td>
                    <td className="px-2 py-2">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="px-2 py-2">
                      <StatusBadge status={order.paymentStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
          <h3 className="text-base font-bold text-foreground">Inventory Snapshot</h3>
          <p className="text-xs text-muted">Stock and pricing view</p>
          <div className="mt-3 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-2 py-2">Product</th>
                  <th className="px-2 py-2">Category</th>
                  <th className="px-2 py-2">Stock</th>
                  <th className="px-2 py-2">Price</th>
                </tr>
              </thead>
              <tbody>
                {products.slice(0, 8).map((product) => (
                  <tr key={product._id} className="border-t border-black/5 hover:bg-black/[0.02]">
                    <td className="px-2 py-2">{product.title}</td>
                    <td className="px-2 py-2">{product.category}</td>
                    <td className="px-2 py-2">
                      {product.stock <= 10 ? (
                        <StatusBadge status="Low stock" />
                      ) : (
                        <span>{product.stock}</span>
                      )}
                    </td>
                    <td className="px-2 py-2">${product.price.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </div>
  );
}
