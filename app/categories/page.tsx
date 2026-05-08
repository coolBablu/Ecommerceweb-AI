import { CategoryCard } from "@/components/sections/category-card";
import { SectionHeading } from "@/components/sections/section-heading";
import { categories } from "@/lib/mock-data";

export default function CategoriesPage() {
  return (
    <div className="section-shell py-10">
      <SectionHeading
        eyebrow="Categories"
        title="Explore every premium collection"
        description="From toys and fashion to learning and gifting, shop curated experiences by category."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
