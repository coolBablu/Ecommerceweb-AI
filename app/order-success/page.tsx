import Link from "next/link";
import { CircleCheckBig } from "lucide-react";

export default function OrderSuccessPage() {
  return (
    <div className="section-shell py-14">
      <section className="mx-auto max-w-2xl rounded-2xl border border-black/10 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto inline-flex size-16 items-center justify-center rounded-full bg-forestGreen/10 text-forestGreen">
          <CircleCheckBig className="size-9" />
        </div>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-foreground">
          Order placed successfully
        </h1>
        <p className="mt-2 text-sm text-muted">
          Thank you for shopping with KiddyNest. We have received your order and will start
          processing it right away.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/shop" className="rounded-xl bg-forestGreen px-5 py-2 text-sm font-bold text-white">
            Continue shopping
          </Link>
          <Link href="/" className="rounded-xl border border-black/10 px-5 py-2 text-sm font-bold text-foreground">
            Go to home
          </Link>
        </div>
      </section>
    </div>
  );
}
