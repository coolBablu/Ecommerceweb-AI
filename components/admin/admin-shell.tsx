"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu } from "lucide-react";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { TopNavbar } from "@/components/admin/top-navbar";
import { cn } from "@/lib/utils";
import { useAdminStore } from "@/store/use-admin-store";

type AdminShellProps = {
  children: ReactNode;
  userName: string;
  userRole: string;
};

export function AdminShell({ children, userName, userRole }: AdminShellProps) {
  const isSidebarCollapsed = useAdminStore((state) => state.isSidebarCollapsed);
  const toggleSidebar = useAdminStore((state) => state.toggleSidebar);
  const isDarkMode = useAdminStore((state) => state.isDarkMode);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("admin-dark", isDarkMode);
    return () => document.body.classList.remove("admin-dark");
  }, [isDarkMode]);

  return (
    <div className="admin-shell h-screen overflow-hidden bg-[#f4f7f6] px-4 pb-4 pt-2 lg:px-5 lg:pb-5 lg:pt-2">
      <div className="mb-3 flex items-center gap-2 lg:hidden">
        <button
          onClick={() => setMobileSidebarOpen(true)}
          className="inline-flex size-10 items-center justify-center rounded-xl border border-black/10 bg-white shadow-sm"
        >
          <Menu className="size-4" />
        </button>
      </div>

      <div className="grid h-[calc(100vh-0.5rem)] gap-4 lg:grid-cols-[auto_1fr]">
        <div className="hidden lg:block">
          <div className="fixed left-5 top-2 z-30">
            <AdminSidebar collapsed={isSidebarCollapsed} onToggle={toggleSidebar} />
          </div>
        </div>

        <main
          className={cn(
            "min-w-0 space-y-4 overflow-y-auto pr-1 pb-5",
            isSidebarCollapsed ? "lg:ml-[92px]" : "lg:ml-[264px]",
          )}
        >
          <TopNavbar userName={userName} userRole={userRole} />
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {children}
          </motion.div>
        </main>
      </div>

      <AnimatePresence>
        {mobileSidebarOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 p-4 lg:hidden"
            onClick={() => setMobileSidebarOpen(false)}
          >
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="w-[85vw] max-w-xs"
              onClick={(event) => event.stopPropagation()}
            >
              <AdminSidebar
                collapsed={false}
                onToggle={() => setMobileSidebarOpen(false)}
                onNavigate={() => setMobileSidebarOpen(false)}
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
