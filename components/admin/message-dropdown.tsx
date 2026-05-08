"use client";

import { useEffect, useRef, useState } from "react";
import { MessageSquareText } from "lucide-react";
import { useAdminStore } from "@/store/use-admin-store";

export function MessageDropdown() {
  const messages = useAdminStore((state) => state.messages);
  const markAllMessagesRead = useAdminStore((state) => state.markAllMessagesRead);
  const unreadCount = messages.filter((item) => item.unread).length;
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    window.addEventListener("mousedown", handleOutsideClick);
    return () => window.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="relative inline-flex size-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
      >
        <MessageSquareText className="size-4" />
        {unreadCount > 0 ? (
          <span className="absolute -right-0.5 -top-1 inline-flex size-5 items-center justify-center rounded-full bg-amber-500 text-[10px] text-white">
            {unreadCount}
          </span>
        ) : null}
      </button>
      {open ? (
        <div className="admin-dropdown-panel absolute right-0 z-40 mt-2 w-80 p-3 shadow-xl">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-bold text-foreground">Messages</p>
            <button onClick={markAllMessagesRead} className="text-xs text-forestGreen hover:underline">
              Mark all read
            </button>
          </div>
          <div className="max-h-72 space-y-2 overflow-y-auto">
            {messages.map((item) => (
              <article
                key={item.id}
                className={`rounded-xl border p-2 ${
                  item.unread
                    ? "border-amber-200 bg-amber-50 text-foreground"
                    : "border-black/10 bg-white text-foreground"
                }`}
              >
                <p className="text-xs font-semibold text-foreground">{item.sender}</p>
                <p className="mt-1 text-xs text-muted">{item.preview}</p>
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
