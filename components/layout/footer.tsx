import Link from "next/link";
import { Mail, Send } from "lucide-react";

export function Footer() {
  const quickLinks = [
    { href: "/shop", label: "Shop" },
    { href: "/offers", label: "Offers" },
    { href: "/blog", label: "Blog" },
    { href: "/faq", label: "FAQ" },
  ];
  const supportLinks = [
    { href: "/contact", label: "Contact Us" },
    { href: "/about", label: "About KiddyNest" },
    { href: "/cart", label: "Cart" },
    { href: "/wishlist", label: "Wishlist" },
  ];

  return (
    <footer className="relative mt-16 overflow-hidden border-t border-white/10 bg-slate-950 text-slate-100">
      <div className="absolute -left-24 top-0 size-56 rounded-full bg-emerald-900/40 blur-3xl" />
      <div className="absolute -right-24 bottom-0 size-56 rounded-full bg-amber-700/20 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="text-2xl font-black text-white">KiddyNest</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
            Premium kids shopping destination designed for thoughtful parents and happy little
            explorers.
          </p>
        </div>

        <div>
          <p className="text-sm font-black uppercase tracking-wide text-slate-100">Quick Links</p>
          <ul className="mt-4 grid gap-2 text-sm text-slate-300">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-emerald-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-black uppercase tracking-wide text-slate-100">Support</p>
          <ul className="mt-4 grid gap-2 text-sm text-slate-300">
            {supportLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-emerald-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:p-6">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-300">
                <Mail className="size-3.5" />
                Subscription Newsletter
              </p>
              <p className="mt-2 text-lg font-black text-white">Get festive offers and premium parenting picks first.</p>
            </div>
            <form className="flex w-full max-w-xl flex-col gap-2 sm:flex-row">
              <input
                type="email"
                placeholder="Your email address"
                className="h-11 flex-1 rounded-full border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-slate-300 outline-none ring-emerald-400 focus:ring-2"
              />
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-emerald-400 px-5 text-sm font-black text-slate-950 transition hover:bg-emerald-300"
              >
                <Send className="size-4" />
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs font-medium text-slate-400">
        © {new Date().getFullYear()} KiddyNest. Crafted with care for childhood joy.
      </div>
    </footer>
  );
}
