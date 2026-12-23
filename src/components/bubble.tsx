import * as React from "react";
import { cn } from "../lib/cn";

export interface BubbleProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Bubble({ className, ...props }: BubbleProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-input bg-background px-2.5 py-0.5 text-xs font-medium text-foreground shadow-sm",
        className,
      )}
      {...props}
    />
  );
}
