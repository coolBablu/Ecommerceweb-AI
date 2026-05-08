"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowDownAZ, ArrowUpZA, Download } from "lucide-react";
import { buildApiUrl, getApiHeaders } from "@/lib/api-client";
import { useAdminStore } from "@/store/use-admin-store";

type OrderRow = {
  _id: string;
  totalPrice: number;
  paymentStatus: string;
  paymentMethod?: string;
  status: string;
  createdAt: string;
};

type AdminOrdersManagerProps = {
  initialOrders: OrderRow[];
};

export function AdminOrdersManager({ initialOrders }: AdminOrdersManagerProps) {
  const [orders, setOrders] = useState<OrderRow[]>(initialOrders);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [paymentStatus, setPaymentStatus] = useState("all");
  const [message, setMessage] = useState("");
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
  const [bulkStatus, setBulkStatus] = useState("processing");
  const [bulkPaymentStatus, setBulkPaymentStatus] = useState("paid");
  const [sortKey, setSortKey] = useState<"createdAt" | "totalPrice" | "status" | "paymentStatus">(
    "createdAt",
  );
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const setStoreOrders = useAdminStore((state) => state.setOrders);

  const filteredOrders = useMemo(() => {
    const filtered = orders.filter((order) => {
      const matchesSearch =
        !search ||
        order._id.toLowerCase().includes(search.toLowerCase()) ||
        order.paymentMethod?.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = status === "all" || order.status === status;
      const matchesPayment =
        paymentStatus === "all" || order.paymentStatus === paymentStatus;
      return matchesSearch && matchesStatus && matchesPayment;
    });

    return filtered.sort((a, b) => {
      if (sortKey === "totalPrice") {
        return sortDirection === "asc"
          ? a.totalPrice - b.totalPrice
          : b.totalPrice - a.totalPrice;
      }
      if (sortKey === "createdAt") {
        return sortDirection === "asc"
          ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      const aValue = a[sortKey].toLowerCase();
      const bValue = b[sortKey].toLowerCase();
      return sortDirection === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    });
  }, [orders, paymentStatus, search, sortDirection, sortKey, status]);

  function toggleSort(nextKey: "createdAt" | "totalPrice" | "status" | "paymentStatus") {
    if (sortKey === nextKey) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(nextKey);
    setSortDirection("asc");
  }

  useEffect(() => {
    setStoreOrders(initialOrders);
  }, [initialOrders, setStoreOrders]);

  async function loadOrders() {
    const response = await fetch(buildApiUrl("/api/orders"), {
      cache: "no-store",
      headers: getApiHeaders(),
    });
    const data = (await response.json()) as OrderRow[] | { message?: string };
    if (!response.ok || !Array.isArray(data)) {
      setMessage((!Array.isArray(data) && data.message) || "Failed to load orders.");
      return;
    }
    setOrders(data);
    setStoreOrders(data);
    setSelectedOrderIds([]);
  }

  async function updateOrder(orderId: string, nextStatus: string, nextPayment: string) {
    const response = await fetch(buildApiUrl(`/api/orders/${orderId}`), {
      method: "PUT",
      headers: getApiHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ status: nextStatus, paymentStatus: nextPayment }),
    });
    const data = (await response.json()) as { message?: string };
    if (!response.ok) {
      setMessage(data.message ?? "Failed to update order.");
      return;
    }
    setMessage("Order updated.");
    await loadOrders();
  }

  async function applyBulkOrderUpdate() {
    if (selectedOrderIds.length === 0) {
      setMessage("Select at least one order for bulk action.");
      return;
    }
    const selectedOrders = orders.filter((order) => selectedOrderIds.includes(order._id));

    await Promise.all(
      selectedOrders.map((order) =>
        fetch(buildApiUrl(`/api/orders/${order._id}`), {
          method: "PUT",
          headers: getApiHeaders({ "Content-Type": "application/json" }),
          body: JSON.stringify({
            status: bulkStatus,
            paymentStatus: bulkPaymentStatus || order.paymentStatus,
          }),
        }),
      ),
    );

    setMessage(`Bulk update applied to ${selectedOrderIds.length} orders.`);
    await loadOrders();
  }

  function exportOrdersCsv() {
    const headers = [
      "Order ID",
      "Amount",
      "Payment Method",
      "Created Date",
      "Order Status",
      "Payment Status",
    ];
    const rows = filteredOrders.map((order) => [
      order._id,
      order.totalPrice.toFixed(2),
      order.paymentMethod ?? "online",
      new Date(order.createdAt).toISOString(),
      order.status,
      order.paymentStatus,
    ]);
    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((cell) => `"${String(cell).replaceAll('"', '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `orders-report-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="rounded-2xl border border-black/10 bg-white p-5">
      <h1 className="font-display text-3xl font-black text-foreground">Manage Orders</h1>
      <p className="mt-1 text-sm text-muted">
        Filter and update order fulfillment in table format.
      </p>

      <div className="mt-4 grid gap-3 md:grid-cols-5">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by order id / method"
          className="rounded-xl border border-black/15 px-3 py-2"
        />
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
          value={paymentStatus}
          onChange={(event) => setPaymentStatus(event.target.value)}
          className="rounded-xl border border-black/15 px-3 py-2"
        >
          <option value="all">All payment status</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </select>
        <button
          onClick={() => {
            setSearch("");
            setStatus("all");
            setPaymentStatus("all");
          }}
          className="rounded-xl border border-black/15 px-4 py-2"
        >
          Reset filters
        </button>
        <button
          onClick={exportOrdersCsv}
          className="inline-flex items-center justify-center rounded-xl border border-black/15 px-4 py-2"
        >
          <Download className="mr-1.5 size-4" />
          Export CSV
        </button>
      </div>

      <div className="mt-3 grid gap-2 rounded-xl border border-black/10 bg-black/[0.02] p-3 md:grid-cols-[1fr_1fr_auto]">
        <select
          value={bulkStatus}
          onChange={(event) => setBulkStatus(event.target.value)}
          className="rounded-xl border border-black/15 px-3 py-2"
        >
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <select
          value={bulkPaymentStatus}
          onChange={(event) => setBulkPaymentStatus(event.target.value)}
          className="rounded-xl border border-black/15 px-3 py-2"
        >
          <option value="pending">Payment pending</option>
          <option value="paid">Paid</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </select>
        <button
          onClick={() => void applyBulkOrderUpdate()}
          className="rounded-xl bg-foreground px-4 py-2 text-white"
        >
          Bulk update selected ({selectedOrderIds.length})
        </button>
      </div>

      {message ? (
        <p className="mt-3 rounded-lg bg-forestGreen/10 px-3 py-2 text-sm text-forestGreen">
          {message}
        </p>
      ) : null}

      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-2 py-2">
                <input
                  type="checkbox"
                  checked={
                    filteredOrders.length > 0 &&
                    filteredOrders.every((order) => selectedOrderIds.includes(order._id))
                  }
                  onChange={(event) =>
                    setSelectedOrderIds(
                      event.target.checked ? filteredOrders.map((order) => order._id) : [],
                    )
                  }
                />
              </th>
              <th className="px-2 py-2">Order ID</th>
              <th className="px-2 py-2">
                <button
                  onClick={() => toggleSort("totalPrice")}
                  className="inline-flex items-center gap-1"
                >
                  Amount
                  {sortKey === "totalPrice" ? (
                    sortDirection === "asc" ? (
                      <ArrowDownAZ className="size-3.5" />
                    ) : (
                      <ArrowUpZA className="size-3.5" />
                    )
                  ) : null}
                </button>
              </th>
              <th className="px-2 py-2">Method</th>
              <th className="px-2 py-2">
                <button
                  onClick={() => toggleSort("createdAt")}
                  className="inline-flex items-center gap-1"
                >
                  Created
                  {sortKey === "createdAt" ? (
                    sortDirection === "asc" ? (
                      <ArrowDownAZ className="size-3.5" />
                    ) : (
                      <ArrowUpZA className="size-3.5" />
                    )
                  ) : null}
                </button>
              </th>
              <th className="px-2 py-2">
                <button
                  onClick={() => toggleSort("status")}
                  className="inline-flex items-center gap-1"
                >
                  Status
                  {sortKey === "status" ? (
                    sortDirection === "asc" ? (
                      <ArrowDownAZ className="size-3.5" />
                    ) : (
                      <ArrowUpZA className="size-3.5" />
                    )
                  ) : null}
                </button>
              </th>
              <th className="px-2 py-2">
                <button
                  onClick={() => toggleSort("paymentStatus")}
                  className="inline-flex items-center gap-1"
                >
                  Payment
                  {sortKey === "paymentStatus" ? (
                    sortDirection === "asc" ? (
                      <ArrowDownAZ className="size-3.5" />
                    ) : (
                      <ArrowUpZA className="size-3.5" />
                    )
                  ) : null}
                </button>
              </th>
              <th className="px-2 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length === 0 ? (
              <tr>
                <td className="px-2 py-3 text-muted" colSpan={8}>
                  No orders found for current filters.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr key={order._id} className="border-t border-black/5">
                  <td className="px-2 py-2">
                    <input
                      type="checkbox"
                      checked={selectedOrderIds.includes(order._id)}
                      onChange={(event) =>
                        setSelectedOrderIds((prev) =>
                          event.target.checked
                            ? [...prev, order._id]
                            : prev.filter((id) => id !== order._id),
                        )
                      }
                    />
                  </td>
                  <td className="px-2 py-2">#{order._id.slice(-6).toUpperCase()}</td>
                  <td className="px-2 py-2">${order.totalPrice.toFixed(2)}</td>
                  <td className="px-2 py-2 uppercase">{order.paymentMethod ?? "online"}</td>
                  <td className="px-2 py-2">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-2 py-2">
                    <select
                      defaultValue={order.status}
                      onChange={(event) =>
                        void updateOrder(order._id, event.target.value, order.paymentStatus)
                      }
                      className="rounded-lg border border-black/15 px-2 py-1 text-xs"
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-2 py-2">
                    <select
                      defaultValue={order.paymentStatus}
                      onChange={(event) =>
                        void updateOrder(order._id, order.status, event.target.value)
                      }
                      className="rounded-lg border border-black/15 px-2 py-1 text-xs"
                    >
                      <option value="pending">Pending</option>
                      <option value="paid">Paid</option>
                      <option value="failed">Failed</option>
                      <option value="refunded">Refunded</option>
                    </select>
                  </td>
                  <td className="px-2 py-2">
                    <Link
                      href={`/admin/orders/${order._id}`}
                      className="rounded-full bg-forestGreen px-3 py-1 text-xs text-white"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
