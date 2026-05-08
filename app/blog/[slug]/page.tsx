import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/mock-data";

type BlogDetailsPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BlogDetailsPage({ params }: BlogDetailsPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <article className="section-shell py-10">
      <Link href="/blog" className="text-sm font-bold text-forestGreen">
        ← Back to blog
      </Link>

      <header className="mt-4 rounded-2xl border border-black/10 bg-white p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted">
          {post.date} • {post.readTime}
        </p>
        <h1 className="font-display mt-3 text-4xl font-extrabold text-foreground">{post.title}</h1>
        <p className="mt-3 max-w-3xl text-sm text-muted">{post.excerpt}</p>
      </header>

      <section className="mt-5 overflow-hidden rounded-2xl border border-black/10 bg-white">
        <div className="relative h-[22rem]">
          <Image src={post.image} alt={post.title} fill className="object-cover" />
        </div>
        <div className="space-y-4 p-6">
          {post.content.map((paragraph) => (
            <p key={paragraph} className="text-[15px] leading-relaxed text-foreground">
              {paragraph}
            </p>
          ))}
        </div>
      </section>
    </article>
  );
}
