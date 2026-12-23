import * as React from "react";
import { cn } from "../lib/cn";

export interface ItemProps extends React.HTMLAttributes<HTMLLIElement> {}

export function Item({ className, ...props }: ItemProps) {
  return (
    <li
      className={cn("relative", className)}
      {...props}
    />
  );
}
