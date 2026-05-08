"use client";

import { Inbox } from "lucide-react";

type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-black/15 bg-white p-8 text-center">
      <div className="mx-auto mb-3 inline-flex size-12 items-center justify-center rounded-full bg-forestGreen/10 text-forestGreen">
        <Inbox className="size-5" />
      </div>
      <p className="text-base font-semibold text-foreground">{title}</p>
      <p className="mt-1 text-sm text-muted">{description}</p>
    </div>
  );
}
