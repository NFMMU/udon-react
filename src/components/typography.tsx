import * as React from "react";
import { cn } from "../lib/cn";

export interface TypographyProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div";
}

const headingStyles =
  "font-semibold tracking-tight text-foreground";
const paragraphStyles = "text-foreground";

export function Typography({
  as: Component = "p",
  className,
  children,
  ...props
}: TypographyProps) {
  const base =
    Component === "p" || Component === "span" || Component === "div"
      ? paragraphStyles
      : headingStyles;

  return (
    <Component
      className={cn(base, className)}
      {...props}
    >
      {children}
    </Component>
  );
}
