import * as React from "react";
import { cn } from "../lib/cn";

export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {}

export function ScrollArea({ className, children, ...props }: ScrollAreaProps) {
  return (
    <div
      className={cn("relative overflow-hidden rounded-md border", className)}
      {...props}
    >
      <div
        className="relative h-full w-full overflow-auto pr-2"
      >
        {children}
      </div>
    </div>
  );
}

export interface ScrollAreaScrollbarProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
}

export function ScrollAreaScrollbar({ orientation = "vertical", className, ...props }: ScrollAreaScrollbarProps) {
  return (
    <div
      className={cn(
        "absolute bottom-0 right-0 top-0 w-2 bg-accent/20 rounded-full",
        orientation === "horizontal" ? "h-2 w-auto bottom-0 left-0 top-auto" : "",
        className,
      )}
      {...props}
    />
  );
}

export interface ScrollAreaThumbProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
}

export function ScrollAreaThumb({ orientation = "vertical", className, ...props }: ScrollAreaThumbProps) {
  return (
    <div
      className={cn(
        "relative h-full w-full rounded-full bg-accent",
        className,
      )}
      {...props}
    />
  );
}
