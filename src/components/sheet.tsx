"use client";

import * as React from "react";
import { cn } from "../lib/cn";

const SheetContext = React.createContext<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
} | null>(null);

export function useSheet() {
  const context = React.useContext(SheetContext);
  if (!context) {
    throw new Error("useSheet must be used within a Sheet");
  }
  return context;
}

interface SheetProviderProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

function SheetProvider({ open, onOpenChange, children }: SheetProviderProps) {
  return (
    <SheetContext.Provider value={{ open, onOpenChange }}>
      {children}
    </SheetContext.Provider>
  );
}

export interface SheetProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export function Sheet({ open = false, onOpenChange, children }: SheetProps) {
  return (
    <SheetProvider open={open} onOpenChange={onOpenChange ?? (() => {})}>
      {children}
    </SheetProvider>
  );
}

export interface SheetTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function SheetTrigger({ className, children, ...props }: SheetTriggerProps) {
  const { open, onOpenChange } = useSheet();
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

export interface SheetContentProps extends React.HTMLAttributes<HTMLDivElement> {
  onClose?: () => void;
}

export function SheetContent({ onClose, className, children, ...props }: SheetContentProps) {
  const { open, onOpenChange } = useSheet();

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
      className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-sm",
      onClick: () => onOpenChange(false),
    }),
    React.createElement(
      "div",
      {
        className: cn(
          "fixed bottom-0 left-0 right-0 z-50 border-t border-t-border bg-background shadow-lg transform transition-transform duration-300 ease-in-out translate-y-0 sm:rounded-t-lg sm:border-t sm:shadow-xl",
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

export interface SheetHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function SheetHeader({ className, ...props }: SheetHeaderProps) {
  return (
    <div
      className={cn("flex flex-col space-y-1.5 text-sm", className)}
      {...props}
    />
  );
}

export interface SheetTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export function SheetTitle({ className, ...props }: SheetTitleProps) {
  return (
    <h2
      className={cn("text-lg font-semibold text-foreground tracking-tight", className)}
      {...props}
    />
  );
}

export interface SheetDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export function SheetDescription({ className, ...props }: SheetDescriptionProps) {
  return (
    <p
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export interface SheetFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export function SheetFooter({ className, ...props }: SheetFooterProps) {
  return (
    <div
      className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 pt-4", className)}
      {...props}
    />
  );
}

export interface SheetCloseProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onClose?: () => void;
}

export function SheetClose({ className, onClose, ...props }: SheetCloseProps) {
  const { onOpenChange } = useSheet();
  return (
    <button
      type="button"
      onClick={() => {
        onOpenChange(false);
        onClose?.();
      }}
      aria-label="閉じる"
      className={cn(
        "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <span className="line-through">×</span>
      <span className="sr-only">閉じる</span>
    </button>
  );
}
