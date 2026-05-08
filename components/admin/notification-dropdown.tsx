"use client";

import { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";
import { useAdminStore } from "@/store/use-admin-store";

export function NotificationDropdown() {
  const notifications = useAdminStore((state) => state.notifications);
  const markAllNotificationsRead = useAdminStore((state) => state.markAllNotificationsRead);
  const unreadCount = notifications.filter((item) => !item.read).length;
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
        <Bell className="size-4" />
        {unreadCount > 0 ? (
          <span className="absolute -right-0.5 -top-1 inline-flex size-5 items-center justify-center rounded-full bg-rose-500 text-[10px] text-white">
            {unreadCount}
          </span>
        ) : null}
      </button>
      {open ? (
        <div className="admin-dropdown-panel absolute right-0 z-40 mt-2 w-80 p-3 shadow-xl">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-bold text-foreground">Notifications</p>
            <button onClick={markAllNotificationsRead} className="text-xs text-forestGreen hover:underline">
              Mark all as read
            </button>
          </div>
          <div className="max-h-72 space-y-2 overflow-y-auto">
            {notifications.map((item) => (
              <article
                key={item.id}
                className={`rounded-xl border p-2 ${
                  item.read
                    ? "border-black/10 bg-white text-foreground"
                    : "border-forestGreen/20 bg-forestGreen/5 text-foreground"
                }`}
              >
                <p className="text-xs font-semibold text-foreground">{item.title}</p>
                <p className="mt-1 text-xs text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
