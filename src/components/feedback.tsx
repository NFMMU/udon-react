import * as React from "react";
import { cn } from "../lib/cn";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "./dialog";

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
  if (!open) return null;
  return (
    <Dialog open={open} onOpenChange={onCancel ?? (() => {})}>
      <DialogContent aria-label={title}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {children != null ? (
            <div className="text-sm text-muted-foreground">{children}</div>
          ) : null}
        </DialogHeader>
        <DialogFooter>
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
        </DialogFooter>
      </DialogContent>
    </Dialog>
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
