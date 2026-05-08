"use client";

import { useMemo, useState } from "react";

type ReportOrder = {
  _id: string;
  totalPrice: number;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  createdAt: string;
};

type AdminReportsPanelProps = {
  orders: ReportOrder[];
};

export function AdminReportsPanel({ orders }: AdminReportsPanelProps) {
  const [status, setStatus] = useState("all");
  const [payment, setPayment] = useState("all");

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const byStatus = status === "all" || order.status === status;
      const byPayment = payment === "all" || order.paymentStatus === payment;
      return byStatus && byPayment;
    });
  }, [orders, payment, status]);

  const totalRevenue = filteredOrders.reduce((sum, order) => sum + order.totalPrice, 0);
  const paidRevenue = filteredOrders
    .filter((order) => order.paymentStatus === "paid")
    .reduce((sum, order) => sum + order.totalPrice, 0);

  return (
    <section className="rounded-2xl border border-black/10 bg-white p-5">
      <h1 className="font-display text-3xl font-black text-foreground">Reports</h1>
      <p className="mt-1 text-sm text-muted">
        Filtered insights and sales records in table format.
      </p>

      <div className="mt-4 grid gap-3 md:grid-cols-4">
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-xl border border-black/15 px-3 py-2"
        >
          <option value="all">All order status</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <select
          value={payment}
          onChange={(event) => setPayment(event.target.value)}
          className="rounded-xl border border-black/15 px-3 py-2"
        >
          <option value="all">All payment status</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </select>
        <div className="rounded-xl border border-black/10 bg-black/[0.02] px-3 py-2 text-sm">
          Total Revenue: <span className="text-foreground">${totalRevenue.toFixed(2)}</span>
        </div>
        <div className="rounded-xl border border-black/10 bg-black/[0.02] px-3 py-2 text-sm">
          Paid Revenue: <span className="text-foreground">${paidRevenue.toFixed(2)}</span>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-2 py-2">Order ID</th>
              <th className="px-2 py-2">Date</th>
              <th className="px-2 py-2">Method</th>
              <th className="px-2 py-2">Order Status</th>
              <th className="px-2 py-2">Payment</th>
              <th className="px-2 py-2">Amount</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length === 0 ? (
              <tr>
                <td className="px-2 py-3 text-muted" colSpan={6}>
                  No report rows for selected filters.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr key={order._id} className="border-t border-black/5">
                  <td className="px-2 py-2">#{order._id.slice(-6).toUpperCase()}</td>
                  <td className="px-2 py-2">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-2 py-2 uppercase">{order.paymentMethod}</td>
                  <td className="px-2 py-2 capitalize">{order.status}</td>
                  <td className="px-2 py-2 capitalize">{order.paymentStatus}</td>
                  <td className="px-2 py-2">${order.totalPrice.toFixed(2)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
