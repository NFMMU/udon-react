import * as React from "react";
import { cn } from "../lib/cn";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: string;
  height?: string;
}

export function Skeleton({ width = "100%", height = "1em", className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "inline-block animate-pulse rounded-md bg-gradient-to-r from-muted via-muted/50 to-muted",
        `w-[${width}]`,
        `h-[${height}]`,
        className,
      )}
      {...props}
    />
  );
}
