import * as React from "react";
import { cn } from "../lib/cn";

export interface AspectRatioProps extends React.HTMLAttributes<HTMLDivElement> {
  ratio?: number;
}

export function AspectRatio({
  ratio = 1,
  className,
  children,
  ...props
}: AspectRatioProps) {
  const paddingBottom = `${(1 / ratio) * 100}%`;

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ paddingBottom }}
      {...props}
    >
      <div
        className="absolute inset-0 h-full w-full"
        {...props}
      >
        {children}
      </div>
    </div>
  );
}
