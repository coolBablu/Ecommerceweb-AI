"use client";

import { useMemo, useState } from "react";
import { EmptyState } from "@/components/admin/empty-state";
import { Pagination } from "@/components/admin/pagination";
import { useAdminStore } from "@/store/use-admin-store";

const PER_PAGE = 6;

export function AdminMessagesPanel() {
  const messages = useAdminStore((state) => state.messages);
  const markAllMessagesRead = useAdminStore((state) => state.markAllMessagesRead);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filteredMessages = useMemo(
    () =>
      messages.filter(
        (item) =>
          item.sender.toLowerCase().includes(query.toLowerCase()) ||
          item.preview.toLowerCase().includes(query.toLowerCase()),
      ),
    [messages, query],
  );

  const totalPages = Math.max(1, Math.ceil(filteredMessages.length / PER_PAGE));
  const pageRows = filteredMessages.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <section className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-black text-foreground">Messages</h1>
          <p className="text-sm text-muted">Inbox and team communication feed.</p>
        </div>
        <button
          onClick={markAllMessagesRead}
          className="rounded-xl border border-black/10 px-3 py-2 text-xs"
        >
          Mark all read
        </button>
      </div>

      <div className="mt-3">
        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
          placeholder="Search sender or message..."
          className="w-full rounded-xl border border-black/10 px-3 py-2 text-sm"
        />
      </div>

      <div className="mt-4 space-y-2">
        {pageRows.length === 0 ? (
          <EmptyState title="No messages found" description="Try adjusting your search term." />
        ) : (
          pageRows.map((message) => (
            <article
              key={message.id}
              className={`rounded-xl border p-3 ${
                message.unread ? "border-amber-200 bg-amber-50" : "border-black/10 bg-white"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-foreground">{message.sender}</p>
                <span className="text-[11px] text-muted">
                  {new Date(message.createdAt).toLocaleString()}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted">{message.preview}</p>
            </article>
          ))
        )}
      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </section>
  );
}
