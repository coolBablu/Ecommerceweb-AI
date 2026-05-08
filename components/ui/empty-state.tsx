import { ShoppingBasket } from "lucide-react";

type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <section className="rounded-3xl border border-dashed border-forestGreen/25 bg-white p-10 text-center">
      <div className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-forestGreen/10 text-forestGreen">
        <ShoppingBasket className="size-7" />
      </div>
      <h2 className="mt-4 text-2xl font-black text-forestGreen">{title}</h2>
      <p className="mt-2 text-sm text-forestGreen/75">{description}</p>
    </section>
  );
}
