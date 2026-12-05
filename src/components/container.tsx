import * as React from "react";
import { cn } from "../lib/cn";

const sizes = {
  content: "max-w-[720px]",
  wide: "max-w-[1680px]",
} as const;

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 横幅の上限。content は 720px、wide は 1680px（Size.Content / Size.Wide）。 */
  size?: keyof typeof sizes;
  /** 描画する要素。既定は div。 */
  as?: React.ElementType;
}

/** ページ本文の横幅を揃えるための箱。左右の余白は画面幅に応じて 24 / 48px。 */
export function Container({ size = "content", as: Tag = "div", className, ...props }: ContainerProps) {
  return <Tag className={cn("mx-auto w-full px-6 md:px-12", sizes[size], className)} {...props} />;
}