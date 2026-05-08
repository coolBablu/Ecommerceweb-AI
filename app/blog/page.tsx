import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/sections/section-heading";
import { blogPosts } from "@/lib/mock-data";

export default function BlogPage() {
  return (
    <div className="section-shell py-10">
      <SectionHeading
        eyebrow="Blog"
        title="Fresh ideas for parenting and playful learning"
        description="Thoughtful articles to help you choose better for your little ones."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <article id={post.slug} key={post.slug} className="overflow-hidden rounded-2xl border border-black/10 bg-white">
            <div className="relative h-52">
              <Image src={post.image} alt={post.title} fill className="object-cover" />
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between text-xs font-semibold text-muted">
                <p>{post.date}</p>
                <p>{post.readTime}</p>
              </div>
              <h2 className="mt-3 text-xl font-black text-foreground">{post.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-4 inline-flex text-sm font-bold text-forestGreen"
              >
                Read article →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
