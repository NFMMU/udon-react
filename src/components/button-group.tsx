import * as React from "react";
import { cn } from "../lib/cn";
import { Button } from "./button";

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md";
  variant?: "outline";
  children: React.ReactNode;
}

export function ButtonGroup({ size = "md", variant, className, children, ...props }: ButtonGroupProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-md border border-input bg-background p-1 text-sm font-medium ring-offset-background",
        variant === "outline" ? "" : "",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
