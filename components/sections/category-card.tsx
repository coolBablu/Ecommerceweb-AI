"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Baby, Backpack, BookOpenText, Footprints, Gamepad2, Gift, Palette, Shirt, ToyBrick } from "lucide-react";
import type { Category } from "@/lib/mock-data";

type CategoryCardProps = {
  category: Category;
};

const iconMap = {
  toys: ToyBrick,
  fashion: Shirt,
  school: Backpack,
  learning: BookOpenText,
  "baby-care": Baby,
  footwear: Footprints,
  bags: Backpack,
  stationery: BookOpenText,
  "activity-kits": Palette,
  gaming: Gamepad2,
  gifts: Gift,
} as const;

export function CategoryCard({ category }: CategoryCardProps) {
  const Icon = iconMap[category.id as keyof typeof iconMap] ?? ToyBrick;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      className={`overflow-hidden rounded-3xl border border-forestGreen/10 bg-gradient-to-br ${category.color} shadow-lg shadow-emerald-100/60`}
    >
      <div className="relative h-36">
        <Image src={category.image} alt={category.name} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
        <div className="absolute bottom-3 left-3 inline-flex items-center rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-forestGreen">
          <Icon className="mr-1 size-3.5" />
          {category.name}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-black text-forestGreen">{category.name}</h3>
        <p className="mt-2 text-sm text-forestGreen/75">{category.description}</p>
        <Link
          href={`/shop?category=${category.id}`}
          className="mt-5 inline-flex rounded-full border border-forestGreen/20 bg-white/80 px-4 py-2 text-sm font-semibold text-forestGreen transition hover:bg-white"
        >
          Explore category
        </Link>
      </div>
    </motion.article>
  );
}
