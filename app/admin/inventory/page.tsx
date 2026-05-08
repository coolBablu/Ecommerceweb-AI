import { StatusBadge } from "@/components/admin/status-badge";
import { connectToDatabase } from "@/lib/db";
import { Product } from "@/models/Product";

export default async function AdminInventoryPage() {
  await connectToDatabase();
  const productsRaw = await Product.find().sort({ stock: 1 }).limit(120).lean();

  return (
    <section className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
      <h1 className="text-2xl font-black text-foreground">Inventory</h1>
      <p className="mt-1 text-sm text-muted">Track stock health and fulfillment readiness.</p>

      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-2 py-2">Product</th>
              <th className="px-2 py-2">Category</th>
              <th className="px-2 py-2">Stock</th>
              <th className="px-2 py-2">Price</th>
              <th className="px-2 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {productsRaw.map((product) => (
              <tr key={String(product._id)} className="border-t border-black/5 hover:bg-black/[0.02]">
                <td className="px-2 py-2">{product.title}</td>
                <td className="px-2 py-2">{product.category}</td>
                <td className="px-2 py-2">{product.stock}</td>
                <td className="px-2 py-2">${product.price.toFixed(2)}</td>
                <td className="px-2 py-2">
                  {product.stock <= 10 ? (
                    <StatusBadge status="Low stock" />
                  ) : (
                    <StatusBadge status="In stock" />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
