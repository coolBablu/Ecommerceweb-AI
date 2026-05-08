import Image from "next/image";
import Link from "next/link";
import { OfferBanner } from "@/components/sections/offer-banner";
import { SectionHeading } from "@/components/sections/section-heading";
import { offers } from "@/lib/mock-data";

export default function OffersPage() {
  return (
    <div className="section-shell space-y-8 py-10">
      <SectionHeading
        eyebrow="Offers"
        title="Limited-time premium savings"
        description="Exclusive startup-style promotions and bundles designed for smart shopping."
      />
      <OfferBanner
        title="Weekend Mega Sale - 40% OFF"
        description="Grab best-selling toys, school kits, and fashion essentials before stock runs out."
        cta="Shop now"
        href="/shop"
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {offers.map((offer) => (
          <article key={offer.id} className="overflow-hidden rounded-2xl border border-black/10 bg-white">
            <div className="relative h-44">
              <Image src={offer.image} alt={offer.title} fill className="object-cover" />
            </div>
            <div className="p-4">
              <p className="inline-flex rounded-full bg-forestGreen/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-forestGreen">
                {offer.discountLabel}
              </p>
              <h3 className="mt-3 text-lg font-black text-foreground">{offer.title}</h3>
              <p className="mt-2 text-sm text-muted">{offer.description}</p>
              <Link href={offer.href} className="mt-3 inline-flex text-sm font-bold text-forestGreen">
                Explore →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
