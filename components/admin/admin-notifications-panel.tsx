"use client";

import { useMemo, useState } from "react";
import { EmptyState } from "@/components/admin/empty-state";
import { Pagination } from "@/components/admin/pagination";
import { useAdminStore } from "@/store/use-admin-store";

const PER_PAGE = 6;

export function AdminNotificationsPanel() {
  const notifications = useAdminStore((state) => state.notifications);
  const markAllNotificationsRead = useAdminStore((state) => state.markAllNotificationsRead);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [page, setPage] = useState(1);

  const filteredNotifications = useMemo(
    () =>
      notifications.filter((item) => {
        if (filter === "unread") return !item.read;
        return true;
      }),
    [filter, notifications],
  );

  const totalPages = Math.max(1, Math.ceil(filteredNotifications.length / PER_PAGE));
  const pageRows = filteredNotifications.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <section className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-black text-foreground">Notifications</h1>
          <p className="text-sm text-muted">Order, payment and stock alerts.</p>
        </div>
        <button
          onClick={markAllNotificationsRead}
          className="rounded-xl border border-black/10 px-3 py-2 text-xs"
        >
          Mark all read
        </button>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          onClick={() => {
            setFilter("all");
            setPage(1);
          }}
          className={`rounded-full px-3 py-1 text-xs ${
            filter === "all" ? "bg-forestGreen text-white" : "bg-black/[0.04] text-muted"
          }`}
        >
          All
        </button>
        <button
          onClick={() => {
            setFilter("unread");
            setPage(1);
          }}
          className={`rounded-full px-3 py-1 text-xs ${
            filter === "unread" ? "bg-forestGreen text-white" : "bg-black/[0.04] text-muted"
          }`}
        >
          Unread
        </button>
      </div>

      <div className="mt-4 space-y-2">
        {pageRows.length === 0 ? (
          <EmptyState
            title="No notifications available"
            description="You are all caught up for now."
          />
        ) : (
          pageRows.map((notification) => (
            <article
              key={notification.id}
              className={`rounded-xl border p-3 ${
                notification.read
                  ? "border-black/10 bg-white"
                  : "border-forestGreen/20 bg-forestGreen/5"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-foreground">{notification.title}</p>
                <span className="text-[11px] text-muted">
                  {new Date(notification.createdAt).toLocaleString()}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted">{notification.description}</p>
            </article>
          ))
        )}
      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </section>
  );
}
