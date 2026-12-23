import * as React from "react";
import { cn } from "../lib/cn";

export interface MessageProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "destructive" | "info" | "success";
}

export function Message({ variant = "default", className, ...props }: MessageProps) {
  const variants = {
    default: "border-input bg-background text-foreground",
    destructive: "border-destructive bg-destructive/10 text-destructive",
    info: "border-info bg-info/10 text-info",
    success: "border-success bg-success/10 text-success",
  };

  return (
    <div
      className={cn(
        "relative rounded-md border p-4 text-sm transition-colors",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}

export interface MessageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function MessageHeader({ className, ...props }: MessageHeaderProps) {
  return (
    <div
      className={cn("flex items-center gap-2 mb-1 text-sm font-semibold", className)}
      {...props}
    />
  );
}

export interface MessageBodyProps extends React.HTMLAttributes<HTMLDivElement> {}

export function MessageBody({ className, ...props }: MessageBodyProps) {
  return (
    <div
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}
