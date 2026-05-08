import { SectionHeading } from "@/components/sections/section-heading";

export default function AboutPage() {
  return (
    <div className="section-shell py-10">
      <SectionHeading
        eyebrow="About us"
        title="We are building the most trusted premium kids store"
        description="KiddyNest blends startup-grade design with parent-first product curation."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {[
          "Child-safe curated products only",
          "High-quality packaging and gifting",
          "Fast support and easy returns",
        ].map((item) => (
          <article key={item} className="rounded-3xl border border-forestGreen/10 bg-white p-6">
            <p className="text-xl font-black text-forestGreen">{item}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
