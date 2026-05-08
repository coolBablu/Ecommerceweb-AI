import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { auth } from "@/lib/auth";

type AdminLayoutProps = {
  children: ReactNode;
};

export default async function AdminLayout({ children }: AdminLayoutProps) {
  const session = await auth();
  if (!session?.user) {
    redirect("/sign-in");
  }
  if (session.user.role !== "admin") {
    redirect("/");
  }

  return (
    <AdminShell
      userName={session.user.name ?? "Admin User"}
      userRole={session.user.role === "admin" ? "Super Admin" : session.user.role}
    >
      {children}
    </AdminShell>
  );
}
