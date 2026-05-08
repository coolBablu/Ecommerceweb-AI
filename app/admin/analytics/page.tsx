import { AnalyticsChart } from "@/components/admin/analytics-chart";
import { StatusBadge } from "@/components/admin/status-badge";
import { connectToDatabase } from "@/lib/db";
import { Order } from "@/models/Order";

export default async function AdminAnalyticsPage() {
  await connectToDatabase();
  const ordersRaw = await Order.find().sort({ createdAt: -1 }).limit(30).lean();

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
        <h1 className="text-2xl font-black text-foreground">Analytics</h1>
        <p className="mt-1 text-sm text-muted">
          Revenue and sales insights with performance trends.
        </p>
      </section>

      <AnalyticsChart />

      <section className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-bold text-foreground">Transactions</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-2 py-2">Transaction ID</th>
                <th className="px-2 py-2">Order</th>
                <th className="px-2 py-2">Date</th>
                <th className="px-2 py-2">Amount</th>
                <th className="px-2 py-2">Payment</th>
              </tr>
            </thead>
            <tbody>
              {ordersRaw.map((order) => (
                <tr key={String(order._id)} className="border-t border-black/5 hover:bg-black/[0.02]">
                  <td className="px-2 py-2">TXN-{String(order._id).slice(-7).toUpperCase()}</td>
                  <td className="px-2 py-2">#{String(order._id).slice(-6).toUpperCase()}</td>
                  <td className="px-2 py-2">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-2 py-2">${order.totalPrice.toFixed(2)}</td>
                  <td className="px-2 py-2">
                    <StatusBadge status={order.paymentStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
