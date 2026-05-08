import Link from "next/link";

export function FloatingCTA() {
  return (
    <Link
      href="/contact"
      className="fixed bottom-5 right-5 z-40 rounded-full bg-gradient-to-r from-forestGreen to-emerald-600 px-5 py-3 text-xs font-black uppercase tracking-widest text-white shadow-2xl shadow-forestGreen/40 transition hover:scale-[1.02]"
    >
      Need help?
    </Link>
  );
}
