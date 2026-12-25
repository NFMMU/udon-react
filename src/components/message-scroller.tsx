"use client";

import * as React from "react";
import { cn } from "../lib/cn";

export interface MessageScrollerProps extends React.HTMLAttributes<HTMLDivElement> {
  loadMore?: () => void;
  threshold?: number;
}

export function MessageScroller({
  loadMore,
  threshold = 200,
  className,
  children,
  ...props
}: MessageScrollerProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!loadMore) return;
    const el = containerRef.current;
    if (!el) return;
    const handleScroll = () => {
      if (el.scrollTop < threshold) {
        loadMore();
      }
    };
    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, [loadMore, threshold]);

  return (
    <div
      ref={containerRef}
      className={cn("flex flex-col h-full overflow-y-auto p-4 border-2 border-border/50 rounded-lg", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export interface MessageScrollerItemProps extends React.HTMLAttributes<HTMLDivElement> {
  align?: "left" | "right";
  variant?: "default" | "success" | "error";
}

export function MessageScrollerItem({
  align = "left",
  variant = "default",
  className,
  children,
  ...props
}: MessageScrollerItemProps) {
  const variants = {
    default: "bg-background text-foreground",
    success: "bg-success text-success-foreground",
    error: "bg-destructive text-destructive-foreground",
  };

  return (
    <div
      className={cn(
        "flex w-full max-w-xs mb-2 rounded-lg p-3 text-sm shadow-sm transition-colors",
        align === "right" ? "ml-auto" : "",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
