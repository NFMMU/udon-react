import * as React from "react";
import { cn } from "../lib/cn";

const gaps = {
  4: "gap-1",
  8: "gap-2",
  12: "gap-3",
  16: "gap-4",
  24: "gap-6",
  32: "gap-8",
  48: "gap-12",
  64: "gap-16",
} as const;

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 子要素どうしの間隔（Space.*）。 */
  gap?: keyof typeof gaps;
  /** 並べる向き。既定は縦。 */
  direction?: "vertical" | "horizontal";
  /** 描画する要素。既定は div。 */
  as?: React.ElementType;
}

/** 子要素を一定の間隔で並べるための箱。余白の値を迷わないための primitives。 */
export function Stack({ gap = 16, direction = "vertical", as: Tag = "div", className, ...props }: StackProps) {
  return (
    <Tag
      className={cn("flex", direction === "vertical" ? "flex-col" : "flex-row", gaps[gap], className)}
      {...props}
    />
  );
}