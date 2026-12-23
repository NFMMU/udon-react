import * as React from "react";
import { cn } from "../lib/cn";

export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: "default" | "destructive" | "info" | "success";
  title?: React.ReactNode;
  description?: React.ReactNode;
}

export function Alert({
  variant = "default",
  title,
  description,
  className,
  children,
  ...props
}: AlertProps) {
  const base =
    "relative w-full rounded-md border p-4 text-sm transition-colors";
  const variants = {
    default: "border-input bg-background text-foreground",
    destructive: "border-destructive bg-destructive/10 text-destructive",
    info: "border-info bg-info/10 text-info",
    success: "border-success bg-success/10 text-success",
  };

  return (
    <div className={cn(base, variants[variant], className)} {...props}>
      {title ? (
        <h3 className="mb-1 font-semibold">{title}</h3>
      ) : null}
      {description ? (
        <p className="text-sm opacity-90">{description}</p>
      ) : null}
      {children}
    </div>
  );
}
