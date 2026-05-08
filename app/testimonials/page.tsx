import { SectionHeading } from "@/components/sections/section-heading";
import { TestimonialsGrid } from "@/components/sections/testimonials-grid";

export default function TestimonialsPage() {
  return (
    <div className="section-shell py-10">
      <SectionHeading
        eyebrow="Testimonials"
        title="What families say about KiddyNest"
        description="Real feedback from parents who trust us for quality and service."
      />
      <TestimonialsGrid />
    </div>
  );
}
