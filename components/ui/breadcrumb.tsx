"use client";

import { Children, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";

export function Breadcrumb({ children }: { children: ReactNode }) {
  return <nav aria-label="Breadcrumb">{children}</nav>;
}

export function BreadcrumbList({ children }: { children: ReactNode }) {
  const items = Children.toArray(children);
  return (
    <ol className="flex flex-wrap items-center gap-1.5">
      {items.map((item, index) => (
        <li key={index} className="inline-flex items-center gap-1.5">
          {item}
          {index < items.length - 1 ? <ChevronRight className="size-3 text-muted" /> : null}
        </li>
      ))}
    </ol>
  );
}

export function BreadcrumbItem({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
