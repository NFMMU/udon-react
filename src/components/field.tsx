import * as React from "react";
import { cn } from "../lib/cn";

export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: React.ReactNode;
  assistiveText?: React.ReactNode;
  invalid?: boolean;
  invalidText?: React.ReactNode;
  required?: boolean;
}

export function Field({
  label,
  assistiveText,
  invalid,
  invalidText,
  required,
  className,
  children,
  ...props
}: FieldProps) {
  return (
    <div
      className={cn("flex w-full flex-col gap-2", className)}
      {...props}
    >
      <div className="flex items-baseline gap-1.5">
        {label ? (
          <label className="text-sm font-medium text-foreground">
            {label}
            {required ? <span className="text-destructive font-normal ml-0.5">*</span> : null}
          </label>
        ) : null}
        {invalid ? <span className="text-xs font-medium text-destructive">{invalidText}</span> : null}
      </div>
      {children}
      {assistiveText && !invalid ? (
        <span className="mt-1 text-sm text-muted-foreground">{assistiveText}</span>
      ) : null}
    </div>
  );
}
