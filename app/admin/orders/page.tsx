import { AdminOrdersManager } from "@/components/admin/admin-orders-manager";
import { connectToDatabase } from "@/lib/db";
import { Order } from "@/models/Order";

export default async function AdminOrdersPage() {
  await connectToDatabase();
  const ordersRaw = await Order.find().sort({ createdAt: -1 }).limit(200).lean();
  const orders = ordersRaw.map((item) => ({
    _id: String(item._id),
    totalPrice: item.totalPrice,
    paymentStatus: item.paymentStatus,
    paymentMethod: item.paymentMethod,
    status: item.status,
    createdAt:
      item.createdAt instanceof Date
        ? item.createdAt.toISOString()
        : String(item.createdAt),
  }));

  return <AdminOrdersManager initialOrders={orders} />;
}
