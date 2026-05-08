import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { getServerAuthUser } from "@/lib/server-auth";

type AdminLayoutProps = {
  children: ReactNode;
};

export default async function AdminLayout({ children }: AdminLayoutProps) {
  const user = await getServerAuthUser();
  if (!user) {
    redirect("/sign-in");
  }
  if (user.role !== "admin") {
    redirect("/");
  }

  return (
    <AdminShell
      userName={user.name ?? "Admin User"}
      userRole={user.role === "admin" ? "Super Admin" : user.role}
    >
      {children}
    </AdminShell>
  );
}
