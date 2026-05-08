import { AdminDashboardOverview } from "@/components/admin/admin-dashboard-overview";
import { connectToDatabase } from "@/lib/db";
import { Order } from "@/models/Order";
import { Product } from "@/models/Product";
import { User } from "@/models/User";

export default async function AdminPage() {
  await connectToDatabase();
  const [productsRaw, ordersRaw, usersRaw] = await Promise.all([
    Product.find().sort({ createdAt: -1 }).limit(100).lean(),
    Order.find().sort({ createdAt: -1 }).limit(60).lean(),
    User.find().sort({ createdAt: -1 }).limit(100).select("_id name email role isActive createdAt").lean(),
  ]);

  const activeUsers = usersRaw.filter((user) => user.isActive).length;
  const orders = ordersRaw.map((order) => ({
    _id: String(order._id),
    totalPrice: order.totalPrice,
    paymentStatus: order.paymentStatus,
    status: order.status,
    createdAt:
      order.createdAt instanceof Date ? order.createdAt.toISOString() : String(order.createdAt),
  }));

  const products = productsRaw.map((product) => ({
    _id: String(product._id),
    title: product.title,
    category: product.category,
    stock: product.stock,
    price: product.price,
  }));

  return (
    <AdminDashboardOverview
      orders={orders}
      products={products}
      totalCustomers={usersRaw.length}
      activeCustomers={activeUsers}
    />
  );
}
