import * as React from "react";
import { cn } from "../lib/cn";

export interface SnackbarProps extends React.HTMLAttributes<HTMLDivElement> {
  status?: "default" | "error";
  action?: React.ReactNode;
}

export function Snackbar({ status = "default", action, className, children, ...props }: SnackbarProps) {
  const error = status === "error";
  return (
    <div
      role="status"
      className={cn(
        "flex w-full min-h-12 items-center justify-between gap-4 rounded-md border px-4 py-3 text-sm shadow-sm",
        error
          ? "border-destructive bg-destructive text-destructive-foreground"
          : "border-input bg-background text-foreground",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {action}
    </div>
  );
}

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  status?: "default" | "error";
}

export function Toast({ status = "default", className, children, ...props }: ToastProps) {
  const error = status === "error";
  return (
    <div
      role="status"
      className={cn(
        "inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm shadow-sm",
        error ? "border-destructive bg-destructive text-destructive-foreground" : "border-input bg-background text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface ModalProps {
  open: boolean;
  title: string;
  children?: React.ReactNode;
  destructive?: boolean;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

export function Modal({
  open,
  title,
  children,
  destructive,
  confirmLabel = "OK",
  cancelLabel = "取消",
  onConfirm,
  onCancel,
}: ModalProps) {
  const titleId = React.useId();
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel?.();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onCancel]);
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/10 backdrop-blur-sm p-4"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-input bg-background p-6 shadow-lg rounded-lg text-foreground"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id={titleId} className="font-sans text-lg font-semibold text-foreground">
          {title}
        </h2>
        <div className="text-sm text-foreground">{children}</div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="h-10 rounded-md border border-input bg-background px-4 text-sm font-medium text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-background focus-visible:ring-ring hover:bg-accent/50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={cn(
              "h-10 rounded-md px-4 text-sm font-semibold shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-background focus-visible:ring-ring",
              destructive
                ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                : "bg-primary text-primary-foreground hover:bg-primary/90",
            )}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export interface LoadingSpinnerProps {
  size?: "md" | "sm";
  label?: string;
  overlay?: boolean;
}

export function LoadingSpinner({ size = "md", label = "読み込み中", overlay }: LoadingSpinnerProps) {
  return (
    <span
      role="status"
      className={cn(
        "inline-flex items-center gap-3",
        overlay && "rounded-md border border-input bg-background p-4 shadow-sm",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "animate-spin shrink-0 rounded-full border-2 border-input border-t-primary",
          size === "sm" ? "size-6" : "size-8",
        )}
      />
      <span className="text-sm text-muted-foreground">{label}</span>
    </span>
  );
}
