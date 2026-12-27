import * as React from "react";
import { cn } from "../lib/cn";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
}

export function Progress({ value = 0, className, ...props }: ProgressProps) {
  // アクセシブルな名前（aria-label 等）は内側の role="progressbar" 要素に渡し、
  // スクリーンリーダーが進捗バーそのものを名前付きで発表できるようにする。
  const { "aria-label": ariaLabel, ...restProps } = props;
  return (
    <div
      className={cn(
        "relative h-4 w-full overflow-hidden rounded-full border bg-secondary shadow",
        className,
      )}
      {...restProps}
    >
      <div
        className="h-full bg-primary"
        style={{ transform: `translateX(-${100 - value}%)` }}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        role="progressbar"
        aria-label={ariaLabel}
      />
    </div>
  );
}
