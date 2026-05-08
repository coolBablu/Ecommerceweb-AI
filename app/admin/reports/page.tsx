import { AdminReportsPanel } from "@/components/admin/admin-reports-panel";
import { connectToDatabase } from "@/lib/db";
import { Order } from "@/models/Order";

export default async function AdminReportsPage() {
  await connectToDatabase();
  const ordersRaw = await Order.find().sort({ createdAt: -1 }).limit(200).lean();
  const orders = ordersRaw.map((item) => ({
    _id: String(item._id),
    totalPrice: item.totalPrice,
    status: item.status,
    paymentStatus: item.paymentStatus,
    paymentMethod: item.paymentMethod ?? "online",
    createdAt:
      item.createdAt instanceof Date
        ? item.createdAt.toISOString()
        : String(item.createdAt),
  }));

  return <AdminReportsPanel orders={orders} />;
}
