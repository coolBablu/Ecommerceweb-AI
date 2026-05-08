import Link from "next/link";
import { Leaf, Sparkles } from "lucide-react";

type LogoProps = {
  compact?: boolean;
  href?: string;
};

export function Logo({ compact = false, href = "/" }: LogoProps) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2">
      <span className="relative inline-flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-forestGreen via-emerald-600 to-lime-500 text-white shadow-lg shadow-forestGreen/30">
        <Leaf className="size-4" />
        <Sparkles className="absolute -right-1 -top-1 size-3 rounded-full bg-white p-0.5 text-forestGreen" />
      </span>
      {!compact ? (
        <span className="leading-none">
          <span className="block text-xl font-black tracking-tight text-foreground transition group-hover:text-forestGreen">
            KiddyNest
          </span>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            Premium Kids Store
          </span>
        </span>
      ) : null}
    </Link>
  );
}
