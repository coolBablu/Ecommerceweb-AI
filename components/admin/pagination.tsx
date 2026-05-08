"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  return (
    <div className="mt-5 flex items-center justify-between">
      <button
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page <= 1}
        className="inline-flex items-center gap-1 rounded-lg border border-black/10 px-3 py-1.5 text-xs text-foreground disabled:opacity-50"
      >
        <ChevronLeft className="size-3.5" />
        Previous
      </button>
      <p className="text-xs text-muted">
        Page {page} of {Math.max(1, totalPages)}
      </p>
      <button
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        disabled={page >= totalPages}
        className="inline-flex items-center gap-1 rounded-lg border border-black/10 px-3 py-1.5 text-xs text-foreground disabled:opacity-50"
      >
        Next
        <ChevronRight className="size-3.5" />
      </button>
    </div>
  );
}
