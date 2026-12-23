"use client";

import * as React from "react";
import { cn } from "../lib/cn";

const AlertDialogContext = React.createContext<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
} | null>(null);

export function useAlertDialog() {
  const context = React.useContext(AlertDialogContext);
  if (!context) {
    throw new Error("useAlertDialog must be used within an AlertDialog");
  }
  return context;
}

interface AlertDialogProviderProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

function AlertDialogProvider({ open, onOpenChange, children }: AlertDialogProviderProps) {
  return (
    <AlertDialogContext.Provider value={{ open, onOpenChange }}>
      {children}
    </AlertDialogContext.Provider>
  );
}

export interface AlertDialogProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export function AlertDialog({ open = false, onOpenChange, children }: AlertDialogProps) {
  return (
    <AlertDialogProvider open={open} onOpenChange={onOpenChange ?? (() => {})}>
      {children}
    </AlertDialogProvider>
  );
}

export interface AlertDialogTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function AlertDialogTrigger({ className, children, ...props }: AlertDialogTriggerProps) {
  const { open, onOpenChange } = useAlertDialog();
  return (
    <button
      type="button"
      onClick={() => onOpenChange(!open)}
      aria-expanded={open}
      aria-haspopup="dialog"
      className={cn("inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", className)}
      {...props}
    >
      {children}
    </button>
  );
}

export interface AlertDialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  onClose?: () => void;
}

export function AlertDialogContent({ onClose, className, children, ...props }: AlertDialogContentProps) {
  const { open, onOpenChange } = useAlertDialog();

  React.useEffect(() => {
    if (!open) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange(false);
        onClose?.();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open, onOpenChange, onClose]);

  if (!open) return null;

  return React.createElement(
    React.Fragment,
    null,
    React.createElement("div", {
      className: "fixed inset-0 z-50 bg-background/80 backdrop-blur-sm",
      onClick: () => onOpenChange(false),
    }),
    React.createElement(
      "div",
      {
        className: cn(
          "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg rounded-lg ring-1 ring-black ring-opacity-5 sm:rounded-lg",
          className,
        ),
        role: "dialog",
        "aria-modal": true,
        ...props,
      },
      children,
    ),
  );
}

export interface AlertDialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function AlertDialogHeader({ className, ...props }: AlertDialogHeaderProps) {
  return (
    <div
      className={cn("flex flex-col space-y-1.5 text-sm", className)}
      {...props}
    />
  );
}

export interface AlertDialogTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps) {
  return (
    <h2
      className={cn("text-lg font-semibold text-foreground tracking-tight", className)}
      {...props}
    />
  );
}

export interface AlertDialogDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export function AlertDialogDescription({ className, ...props }: AlertDialogDescriptionProps) {
  return (
    <p
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export interface AlertDialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export function AlertDialogFooter({ className, ...props }: AlertDialogFooterProps) {
  return (
    <div
      className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 pt-4", className)}
      {...props}
    />
  );
}

export interface AlertDialogCancelProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onClose?: () => void;
}

export function AlertDialogCancel({ className, onClose, ...props }: AlertDialogCancelProps) {
  const { onOpenChange } = useAlertDialog();
  return (
    <button
      type="button"
      onClick={() => {
        onOpenChange(false);
        onClose?.();
      }}
      className={cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 text-secondary",
        className,
      )}
      {...props}
    />
  );
}

export interface AlertDialogActionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onClose?: () => void;
}

export function AlertDialogAction({ className, onClose, ...props }: AlertDialogActionProps) {
  const { onOpenChange } = useAlertDialog();
  return (
    <button
      type="button"
      onClick={() => {
        onOpenChange(false);
        onClose?.();
      }}
      className={cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-destructive text-destructive-foreground hover:bg-destructive/90",
        className,
      )}
      {...props}
    />
  );
}
