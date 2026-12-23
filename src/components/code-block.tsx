import * as React from "react";
import { cn } from "../lib/cn";

export interface CodeBlockProps extends React.HTMLAttributes<HTMLPreElement> {
  children: React.ReactNode;
}

export function CodeBlock({ className, children, ...props }: CodeBlockProps) {
  return (
    <pre
      className={cn(
        "relative rounded-md border border-input bg-muted p-4 font-mono text-sm text-muted-foreground overflow-auto",
        className,
      )}
      {...props}
    >
      <code className="block">{children}</code>
    </pre>
  );
}
