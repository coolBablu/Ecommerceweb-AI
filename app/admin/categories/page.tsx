import { AdminCategoriesManager } from "@/components/admin/admin-categories-manager";
import { connectToDatabase } from "@/lib/db";
import { Category } from "@/models/Category";
import { Product } from "@/models/Product";

type CategoryRow = {
  _id: string;
  totalProducts: number;
  avgPrice: number;
  totalStock: number;
};

export default async function AdminCategoriesPage() {
  await connectToDatabase();
  const [categoryRows, categoryDocs] = await Promise.all([
    Product.aggregate([
      {
        $group: {
          _id: "$category",
          totalProducts: { $sum: 1 },
          avgPrice: { $avg: "$price" },
          totalStock: { $sum: "$stock" },
        },
      },
      { $sort: { totalProducts: -1 } },
    ]),
    Category.find().sort({ createdAt: -1 }).lean(),
  ]);

  const statsMap = new Map(
    (categoryRows as CategoryRow[]).map((item) => [
      item._id.toLowerCase(),
      {
        totalProducts: item.totalProducts,
        avgPrice: item.avgPrice,
        totalStock: item.totalStock,
      },
    ]),
  );

  const categories = categoryDocs.map((category) => {
    const stats = statsMap.get(category.slug.toLowerCase()) ?? statsMap.get(category.name.toLowerCase());
    return {
      _id: String(category._id),
      name: category.name,
      slug: category.slug,
      description: category.description,
      totalProducts: stats?.totalProducts ?? 0,
      avgPrice: stats?.avgPrice ?? 0,
      totalStock: stats?.totalStock ?? 0,
    };
  });

  const missingFromCollection = (categoryRows as CategoryRow[])
    .filter(
      (row) =>
        !categories.some(
          (item) =>
            item.slug.toLowerCase() === row._id.toLowerCase() ||
            item.name.toLowerCase() === row._id.toLowerCase(),
        ),
    )
    .map((row) => ({
      _id: `stat-${row._id}`,
      name: row._id,
      slug: row._id,
      description: "",
      totalProducts: row.totalProducts,
      avgPrice: row.avgPrice,
      totalStock: row.totalStock,
    }));

  return <AdminCategoriesManager initialCategories={[...categories, ...missingFromCollection]} />;
}
