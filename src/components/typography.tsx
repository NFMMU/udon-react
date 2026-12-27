import * as React from "react";
import { cn } from "../lib/cn";

export interface TypographyProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div";
}

const headingStyles: Record<string, string> = {
  h1: "text-3xl font-bold tracking-tight text-foreground",
  h2: "text-2xl font-semibold tracking-tight text-foreground",
  h3: "text-xl font-semibold tracking-tight text-foreground",
  h4: "text-lg font-semibold tracking-tight text-foreground",
  h5: "text-base font-semibold tracking-tight text-foreground",
  h6: "text-sm font-semibold tracking-tight text-foreground",
};
const paragraphStyles = "text-foreground";

export function Typography({
  as: Component = "p",
  className,
  children,
  ...props
}: TypographyProps) {
  const isHeading = Component !== "p" && Component !== "span" && Component !== "div";
  const base = isHeading ? headingStyles[Component as keyof typeof headingStyles] ?? headingStyles.h2 : paragraphStyles;

  return (
    <Component
      className={cn(base, className)}
      {...props}
    >
      {children}
    </Component>
  );
}
