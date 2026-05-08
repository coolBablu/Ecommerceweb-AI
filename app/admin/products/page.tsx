import { AdminProductsManager } from "@/components/admin/admin-products-manager";
import { connectToDatabase } from "@/lib/db";
import { Product } from "@/models/Product";

export default async function AdminProductsPage() {
  await connectToDatabase();
  const limit = 12;
  const [productsRaw, total] = await Promise.all([
    Product.find().sort({ createdAt: -1 }).limit(limit).lean(),
    Product.countDocuments({}),
  ]);
  const totalPages = Math.max(1, Math.ceil(total / limit));

  const products = productsRaw.map((item) => ({
    _id: String(item._id),
    title: item.title,
    description: item.description,
    category: item.category,
    price: item.price,
    stock: item.stock,
    ratings: item.ratings,
    images: item.images,
  }));

  return (
    <AdminProductsManager
      initialProducts={products}
      initialPage={1}
      initialTotalPages={totalPages}
    />
  );
}
