"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDownAZ, ArrowUpZA, Download } from "lucide-react";
import { buildApiUrl, getApiHeaders } from "@/lib/api-client";
import { useAdminStore } from "@/store/use-admin-store";

type UserRow = {
  _id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
  isActive: boolean;
  createdAt: string;
};

type UsersResponse = {
  data: UserRow[];
  meta: {
    page: number;
    totalPages: number;
    total: number;
  };
};

type AdminUsersManagerProps = {
  initialUsers: UserRow[];
  initialPage: number;
  initialTotalPages: number;
};

export function AdminUsersManager({
  initialUsers,
  initialPage,
  initialTotalPages,
}: AdminUsersManagerProps) {
  const [users, setUsers] = useState<UserRow[]>(initialUsers);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(initialTotalPages);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetPasswords, setResetPasswords] = useState<Record<string, string>>({});
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
  const [bulkRole, setBulkRole] = useState<"customer" | "admin">("customer");
  const [bulkStatus, setBulkStatus] = useState<"active" | "inactive">("active");
  const [sortKey, setSortKey] = useState<"name" | "email" | "role" | "isActive" | "createdAt">(
    "createdAt",
  );
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const setStoreUsers = useAdminStore((state) => state.setUsers);

  async function loadUsers({
    nextQuery = query,
    nextRole = role,
    nextStatus = status,
    nextPage = page,
  }: {
    nextQuery?: string;
    nextRole?: string;
    nextStatus?: string;
    nextPage?: number;
  } = {}) {
    setLoading(true);
    setMessage("");
    try {
      const params = new URLSearchParams();
      if (nextQuery) params.set("q", nextQuery);
      if (nextRole !== "all") params.set("role", nextRole);
      if (nextStatus !== "all") params.set("status", nextStatus);
      params.set("page", String(nextPage));
      params.set("limit", "12");

      const response = await fetch(buildApiUrl(`/api/users?${params.toString()}`), {
        cache: "no-store",
        headers: getApiHeaders(),
      });
      const data = (await response.json()) as UsersResponse | { message?: string };
      if (!response.ok || !("data" in data)) {
        setMessage(("message" in data && data.message) || "Failed to load users.");
        return;
      }
      setUsers(data.data);
      setStoreUsers(data.data);
      setTotalPages(data.meta.totalPages);
      setPage(nextPage);
      setSelectedUserIds([]);
    } catch {
      setMessage("Failed to load users.");
    } finally {
      setLoading(false);
    }
  }

  const visibleUsers = useMemo(() => {
    const rows = [...users];
    return rows.sort((a, b) => {
      if (sortKey === "createdAt") {
        return sortDirection === "asc"
          ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortKey === "isActive") {
        const aValue = a.isActive ? 1 : 0;
        const bValue = b.isActive ? 1 : 0;
        return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
      }
      const aValue = a[sortKey].toLowerCase();
      const bValue = b[sortKey].toLowerCase();
      return sortDirection === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    });
  }, [sortDirection, sortKey, users]);

  function toggleSort(nextKey: "name" | "email" | "role" | "isActive" | "createdAt") {
    if (sortKey === nextKey) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(nextKey);
    setSortDirection("asc");
  }

  useEffect(() => {
    setStoreUsers(initialUsers);
  }, [initialUsers, setStoreUsers]);

  async function saveUser(user: UserRow) {
    setMessage("");
    const newPassword = resetPasswords[user._id]?.trim();
    const response = await fetch(buildApiUrl(`/api/users/${user._id}`), {
      method: "PUT",
      headers: getApiHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({
        role: user.role,
        isActive: user.isActive,
        ...(newPassword ? { newPassword } : {}),
      }),
    });
    const data = (await response.json()) as { message?: string };
    if (!response.ok) {
      setMessage(data.message ?? "Failed to update user.");
      return;
    }
    setResetPasswords((prev) => ({ ...prev, [user._id]: "" }));
    setMessage("User updated successfully.");
    await loadUsers();
  }

  async function applyBulkUserUpdate() {
    if (selectedUserIds.length === 0) {
      setMessage("Select at least one user for bulk action.");
      return;
    }
    const selectedUsers = users.filter((user) => selectedUserIds.includes(user._id));
    await Promise.all(
      selectedUsers.map((user) =>
        fetch(buildApiUrl(`/api/users/${user._id}`), {
          method: "PUT",
          headers: getApiHeaders({ "Content-Type": "application/json" }),
          body: JSON.stringify({
            role: bulkRole || user.role,
            isActive: bulkStatus === "active",
          }),
        }),
      ),
    );

    setMessage(`Bulk action applied to ${selectedUserIds.length} users.`);
    await loadUsers();
  }

  function exportUsersCsv() {
    const headers = ["Name", "Email", "Role", "Status", "Joined"];
    const rows = visibleUsers.map((user) => [
      user.name,
      user.email,
      user.role,
      user.isActive ? "active" : "inactive",
      new Date(user.createdAt).toISOString(),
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
    link.download = `customers-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="rounded-2xl border border-black/10 bg-white p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-foreground">Manage Users</h2>
          <p className="text-sm text-muted">Search, filter, and control account access.</p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-5">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name/email"
          className="rounded-xl border border-black/15 px-3 py-2"
        />
        <select
          value={role}
          onChange={(event) => {
            const nextRole = event.target.value;
            setRole(nextRole);
            void loadUsers({ nextRole, nextPage: 1 });
          }}
          className="rounded-xl border border-black/15 px-3 py-2"
        >
          <option value="all">All roles</option>
          <option value="admin">Admins</option>
          <option value="customer">Customers</option>
        </select>
        <select
          value={status}
          onChange={(event) => {
            const nextStatus = event.target.value;
            setStatus(nextStatus);
            void loadUsers({ nextStatus, nextPage: 1 });
          }}
          className="rounded-xl border border-black/15 px-3 py-2"
        >
          <option value="all">All status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button
          onClick={() => {
            const nextQuery = search.trim();
            setQuery(nextQuery);
            void loadUsers({ nextQuery, nextPage: 1 });
          }}
          className="rounded-xl bg-forestGreen px-4 py-2 font-semibold text-white"
        >
          Search
        </button>
        <button
          onClick={exportUsersCsv}
          className="inline-flex items-center justify-center rounded-xl border border-black/15 px-4 py-2"
        >
          <Download className="mr-1.5 size-4" />
          Export CSV
        </button>
      </div>

      <div className="mt-3 grid gap-2 rounded-xl border border-black/10 bg-black/[0.02] p-3 md:grid-cols-[1fr_1fr_auto]">
        <select
          value={bulkRole}
          onChange={(event) => setBulkRole(event.target.value as "customer" | "admin")}
          className="rounded-xl border border-black/15 px-3 py-2"
        >
          <option value="customer">Set role: Customer</option>
          <option value="admin">Set role: Admin</option>
        </select>
        <select
          value={bulkStatus}
          onChange={(event) => setBulkStatus(event.target.value as "active" | "inactive")}
          className="rounded-xl border border-black/15 px-3 py-2"
        >
          <option value="active">Set status: Active</option>
          <option value="inactive">Set status: Inactive</option>
        </select>
        <button
          onClick={() => void applyBulkUserUpdate()}
          className="rounded-xl bg-foreground px-4 py-2 text-white"
        >
          Apply to selected ({selectedUserIds.length})
        </button>
      </div>

      {message ? (
        <p className="mt-3 text-sm font-semibold text-forestGreen">{message}</p>
      ) : null}

      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-2 py-2">
                <input
                  type="checkbox"
                  checked={
                    visibleUsers.length > 0 &&
                    visibleUsers.every((user) => selectedUserIds.includes(user._id))
                  }
                  onChange={(event) =>
                    setSelectedUserIds(
                      event.target.checked ? visibleUsers.map((user) => user._id) : [],
                    )
                  }
                />
              </th>
              <th className="px-2 py-2">
                <button onClick={() => toggleSort("name")} className="inline-flex items-center gap-1">
                  Name
                  {sortKey === "name" ? (
                    sortDirection === "asc" ? (
                      <ArrowDownAZ className="size-3.5" />
                    ) : (
                      <ArrowUpZA className="size-3.5" />
                    )
                  ) : null}
                </button>
              </th>
              <th className="px-2 py-2">
                <button onClick={() => toggleSort("email")} className="inline-flex items-center gap-1">
                  Email
                  {sortKey === "email" ? (
                    sortDirection === "asc" ? (
                      <ArrowDownAZ className="size-3.5" />
                    ) : (
                      <ArrowUpZA className="size-3.5" />
                    )
                  ) : null}
                </button>
              </th>
              <th className="px-2 py-2">
                <button onClick={() => toggleSort("role")} className="inline-flex items-center gap-1">
                  Role
                  {sortKey === "role" ? (
                    sortDirection === "asc" ? (
                      <ArrowDownAZ className="size-3.5" />
                    ) : (
                      <ArrowUpZA className="size-3.5" />
                    )
                  ) : null}
                </button>
              </th>
              <th className="px-2 py-2">
                <button onClick={() => toggleSort("isActive")} className="inline-flex items-center gap-1">
                  Status
                  {sortKey === "isActive" ? (
                    sortDirection === "asc" ? (
                      <ArrowDownAZ className="size-3.5" />
                    ) : (
                      <ArrowUpZA className="size-3.5" />
                    )
                  ) : null}
                </button>
              </th>
              <th className="px-2 py-2">
                <button onClick={() => toggleSort("createdAt")} className="inline-flex items-center gap-1">
                  Joined
                  {sortKey === "createdAt" ? (
                    sortDirection === "asc" ? (
                      <ArrowDownAZ className="size-3.5" />
                    ) : (
                      <ArrowUpZA className="size-3.5" />
                    )
                  ) : null}
                </button>
              </th>
              <th className="px-2 py-2">Password reset</th>
              <th className="px-2 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td className="px-2 py-3 text-muted" colSpan={8}>
                  Loading users...
                </td>
              </tr>
            ) : visibleUsers.length === 0 ? (
              <tr>
                <td className="px-2 py-3 text-muted" colSpan={8}>
                  No users found.
                </td>
              </tr>
            ) : (
              visibleUsers.map((user) => (
                <tr key={user._id} className="border-t border-black/5">
                  <td className="px-2 py-2">
                    <input
                      type="checkbox"
                      checked={selectedUserIds.includes(user._id)}
                      onChange={(event) =>
                        setSelectedUserIds((prev) =>
                          event.target.checked
                            ? [...prev, user._id]
                            : prev.filter((id) => id !== user._id),
                        )
                      }
                    />
                  </td>
                  <td className="px-2 py-2">{user.name}</td>
                  <td className="px-2 py-2">{user.email}</td>
                  <td className="px-2 py-2">
                    <select
                      value={user.role}
                      onChange={(event) => {
                        const nextRole = event.target.value as "customer" | "admin";
                        setUsers((prev) =>
                          prev.map((item) =>
                            item._id === user._id ? { ...item, role: nextRole } : item,
                          ),
                        );
                      }}
                      className="rounded-lg border border-black/15 px-2 py-1 text-xs"
                    >
                      <option value="customer">Customer</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="px-2 py-2">
                    <select
                      value={user.isActive ? "active" : "inactive"}
                      onChange={(event) => {
                        const nextActive = event.target.value === "active";
                        setUsers((prev) =>
                          prev.map((item) =>
                            item._id === user._id ? { ...item, isActive: nextActive } : item,
                          ),
                        );
                      }}
                      className="rounded-lg border border-black/15 px-2 py-1 text-xs"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </td>
                  <td className="px-2 py-2">{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td className="px-2 py-2">
                    <input
                      type="password"
                      minLength={8}
                      placeholder="New password"
                      value={resetPasswords[user._id] ?? ""}
                      onChange={(event) =>
                        setResetPasswords((prev) => ({
                          ...prev,
                          [user._id]: event.target.value,
                        }))
                      }
                      className="rounded-lg border border-black/15 px-2 py-1 text-xs"
                    />
                  </td>
                  <td className="px-2 py-2">
                    <button
                      onClick={() => saveUser(user)}
                      className="rounded-lg bg-foreground px-3 py-1 text-xs font-bold text-white"
                    >
                      Save
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <button
          onClick={() => void loadUsers({ nextPage: Math.max(1, page - 1) })}
          disabled={page <= 1}
          className="rounded-lg border border-black/15 px-3 py-1 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50"
        >
          Previous
        </button>
        <p className="text-xs font-semibold text-muted">
          Page {page} of {totalPages}
        </p>
        <button
          onClick={() => void loadUsers({ nextPage: Math.min(totalPages, page + 1) })}
          disabled={page >= totalPages}
          className="rounded-lg border border-black/15 px-3 py-1 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </section>
  );
}
