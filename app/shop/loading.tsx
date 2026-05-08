import { SectionHeading } from "@/components/sections/section-heading";
import { SkeletonProductGrid } from "@/components/ui/skeleton-product-grid";

export default function ShopLoading() {
  return (
    <div className="section-shell py-10">
      <SectionHeading eyebrow="Shop" title="Loading premium collection..." />
      <SkeletonProductGrid />
    </div>
  );
}
