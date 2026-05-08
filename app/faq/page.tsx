import { FAQAccordion } from "@/components/sections/faq-accordion";
import { SectionHeading } from "@/components/sections/section-heading";
import { faqs } from "@/lib/mock-data";

export default function FAQPage() {
  return (
    <div className="section-shell py-10">
      <SectionHeading
        eyebrow="FAQs"
        title="Frequently asked questions"
        description="Everything parents commonly ask before placing an order."
      />
      <FAQAccordion items={faqs} />
    </div>
  );
}
