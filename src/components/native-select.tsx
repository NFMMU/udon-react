import * as React from "react";
import { cn } from "../lib/cn";

export interface NativeSelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label?: string;
  assistiveText?: string;
  invalid?: boolean;
  invalidText?: string;
}

export function NativeSelect({
  label,
  assistiveText,
  invalid,
  invalidText,
  className,
  disabled,
  id,
  ...props
}: NativeSelectProps) {
  const selectId = id ?? React.useId();

  return (
    <div className="flex w-full flex-col gap-2">
      {label ? (
        <label htmlFor={selectId} className="text-sm font-medium text-foreground">
          {label}
        </label>
      ) : null}
      <select
        id={selectId}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
      <span className={cn("mt-1 text-sm text-muted-foreground", invalid && "text-destructive")}>
        {invalid ? invalidText : assistiveText}
      </span>
    </div>
  );
}
