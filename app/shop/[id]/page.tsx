import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/shop/product-detail-view";
import { getStorefrontProducts } from "@/lib/storefront-products";

type ProductDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailsPage({ params }: ProductDetailsPageProps) {
  const { id } = await params;
  const products = await getStorefrontProducts();
  const product = products.find((item) => item.id === id);

  if (!product) notFound();

  return <ProductDetailView product={product} />;
}
