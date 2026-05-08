import { connectToDatabase } from "@/lib/db";
import { products as mockProducts, type Product as MockProduct } from "@/lib/mock-data";
import { Product } from "@/models/Product";

const gradients = [
  "from-green-500 via-emerald-500 to-lime-400",
  "from-emerald-500 via-teal-500 to-cyan-400",
  "from-lime-500 via-green-500 to-emerald-400",
  "from-amber-500 via-yellow-500 to-orange-400",
];

function toStorefrontProduct(
  item: {
    _id: string;
    title: string;
    description: string;
    category: string;
    price: number;
    ratings?: number;
    stock: number;
    images: string[];
  },
  index: number,
): MockProduct {
  const image = item.images?.[0] ?? mockProducts[0].image;
  return {
    id: item._id,
    title: item.title,
    category: item.category,
    description: item.description,
    price: item.price,
    originalPrice: Math.round(item.price * 1.2),
    rating: item.ratings ?? 4.5,
    reviews: 80 + index * 13,
    gradient: gradients[index % gradients.length],
    tag: item.stock <= 10 ? "Limited Stock" : "Featured",
    image,
    images: item.images?.length ? item.images : [image],
  };
}

export async function getStorefrontProducts() {
  try {
    await connectToDatabase();
    const productsRaw = await Product.find().sort({ createdAt: -1 }).limit(80).lean();
    if (!productsRaw.length) {
      return mockProducts;
    }
    return productsRaw.map((item, index) =>
      toStorefrontProduct(
        {
          _id: String(item._id),
          title: item.title,
          description: item.description,
          category: item.category,
          price: item.price,
          ratings: item.ratings,
          stock: item.stock,
          images: item.images ?? [],
        },
        index,
      ),
    );
  } catch {
    return mockProducts;
  }
}
