import Link from "next/link";

type OfferBannerProps = {
  title: string;
  description: string;
  cta: string;
  href?: string;
};

export function OfferBanner({ title, description, cta, href = "/offers" }: OfferBannerProps) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-forestGreen to-emerald-600 p-7 text-white shadow-xl shadow-forestGreen/30 sm:p-10">
      <div className="pointer-events-none absolute -right-4 -top-10 size-36 rounded-full bg-yellow-300/40 blur-2xl" />
      <div className="pointer-events-none absolute -left-4 -bottom-10 size-36 rounded-full bg-white/20 blur-2xl" />
      <div className="relative flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-100">Limited Time</p>
          <h3 className="mt-2 text-2xl font-black sm:text-3xl">{title}</h3>
          <p className="mt-2 max-w-xl text-sm text-emerald-50/90 sm:text-base">{description}</p>
        </div>
        <Link
          href={href}
          className="rounded-full bg-white px-6 py-3 text-sm font-black uppercase tracking-wide text-forestGreen transition hover:bg-yellow-100"
        >
          {cta}
        </Link>
      </div>
    </section>
  );
}
