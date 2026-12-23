import * as React from "react";
import { cn } from "../lib/cn";

export interface MarkerProps extends React.HTMLAttributes<HTMLSpanElement> {}

export function Marker({ className, ...props }: MarkerProps) {
  return (
    <span
      className={cn("rounded-md border border-input bg-background p-1 text-[0.75rem] font-semibold", className)}
      {...props}
    />
  );
}
