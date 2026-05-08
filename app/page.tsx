import Image from "next/image";
import Link from "next/link";
import { CategoryCard } from "@/components/sections/category-card";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { HeroBanner } from "@/components/sections/hero-banner";
import { NewsletterSection } from "@/components/sections/newsletter-section";
import { ProductSlider } from "@/components/sections/product-slider";
import { SectionHeading } from "@/components/sections/section-heading";
import { TestimonialsGrid } from "@/components/sections/testimonials-grid";
import { TrustedBrandsCarousel } from "@/components/sections/trusted-brands-carousel";
import { TrendingProductsShowcase } from "@/components/sections/trending-products-showcase";
import {
  blogPosts,
  categories,
  faqs,
  trustedBrands,
} from "@/lib/mock-data";
import { getStorefrontProducts } from "@/lib/storefront-products";

export default async function HomePage() {
  const products = await getStorefrontProducts();
  const bestSellers = products.slice(2, 8);

  return (
    <div className="space-y-16 pb-10">
      <HeroBanner />

      <section className="section-shell">
        <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.25em] text-forestGreen/60">
          Trusted by premium brands
        </p>
        <TrustedBrandsCarousel brands={trustedBrands} />
      </section>

      <section className="section-shell">
        <SectionHeading
          eyebrow="Shop by category"
          title="Category-first shopping experience"
          description="Discover premium products through beautifully curated category journeys."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      <section className="section-shell">
        <SectionHeading
          eyebrow="Featured slider"
          title="Large visual product carousel"
          description="Slick carousel for premium browsing and high-conversion product storytelling."
        />
        <ProductSlider products={bestSellers} />
      </section>

      <TrendingProductsShowcase products={products} />

      <section className="section-shell">
        <SectionHeading eyebrow="Testimonials" title="Parents trust us, kids love us" />
        <TestimonialsGrid />
      </section>

      <section className="section-shell">
        <NewsletterSection />
      </section>

      <section className="section-shell">
        <SectionHeading eyebrow="Gallery" title="Instagram-style moments from our community" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {products.slice(0, 6).map((item) => (
            <div key={item.id} className="relative aspect-square overflow-hidden rounded-2xl shadow-lg">
              <Image src={item.image} alt={item.title} fill className="object-cover transition duration-300 hover:scale-105" />
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell">
        <SectionHeading eyebrow="From the blog" title="Parenting, style, and smart shopping insights" />
        <div className="grid gap-5 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.slug} className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-lg shadow-black/5">
              <div className="relative h-52">
                <Image src={post.image} alt={post.title} fill className="object-cover transition duration-300 hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-forestGreen/60">
                  {post.date} • {post.readTime}
                </p>
                <h3 className="mt-3 text-xl font-black text-foreground">{post.title}</h3>
                <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="mt-4 inline-flex text-sm font-bold text-forestGreen">
                  Read luxury guide →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell">
        <SectionHeading eyebrow="FAQs" title="Answers to common questions" />
        <FAQAccordion items={faqs} />
      </section>
    </div>
  );
}
