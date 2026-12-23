import * as React from "react";
import { cn } from "../lib/cn";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onChange?: (page: number) => void;
  size?: "md" | "sm";
  disabled?: boolean;
}

export function Pagination({ page, totalPages, onChange, size = "md", disabled }: PaginationProps) {
  const pages = React.useMemo(() => {
    const window = 2;
    const from = Math.max(1, page - window);
    const to = Math.min(totalPages, page + window);
    return Array.from({ length: to - from + 1 }, (_, i) => from + i);
  }, [page, totalPages]);

  const cell =
    "inline-flex cursor-pointer items-center justify-center rounded-md border border-input bg-background text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 " +
    (size === "sm" ? "size-8 text-xs" : "size-10");

  return (
    <nav aria-label="ページ送り" className={cn("flex items-center gap-1", disabled && "pointer-events-none opacity-60")}>
      <button
        type="button"
        aria-label="前のページ"
        disabled={page <= 1}
        onClick={() => onChange?.(page - 1)}
        className={cn(cell, "border-transparent text-muted-foreground")}
      >
        ‹
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          aria-current={p === page ? "page" : undefined}
          onClick={() => onChange?.(p)}
          className={cn(
            cell,
            p === page ? "bg-primary text-primary-foreground" : "hover:bg-accent/50",
          )}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        aria-label="次のページ"
        disabled={page >= totalPages}
        onClick={() => onChange?.(page + 1)}
        className={cn(cell, "border-transparent text-muted-foreground")}
      >
        ›
      </button>
    </nav>
  );
}
