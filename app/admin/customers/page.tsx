import { AdminUsersManager } from "@/components/admin/admin-users-manager";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/models/User";

export default async function AdminCustomersPage() {
  await connectToDatabase();
  const limit = 12;
  const [usersRaw, total] = await Promise.all([
    User.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .select("_id name email role isActive createdAt")
      .lean(),
    User.countDocuments({}),
  ]);
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const users = usersRaw.map((item) => ({
    _id: String(item._id),
    name: item.name,
    email: item.email,
    role: item.role,
    isActive: item.isActive,
    createdAt:
      item.createdAt instanceof Date
        ? item.createdAt.toISOString()
        : String(item.createdAt),
  }));

  return (
    <AdminUsersManager
      initialUsers={users}
      initialPage={1}
      initialTotalPages={totalPages}
    />
  );
}
