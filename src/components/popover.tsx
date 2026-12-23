"use client";

import * as React from "react";
import { cn } from "../lib/cn";

const PopoverContext = React.createContext<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
} | null>(null);

export function usePopover() {
  const context = React.useContext(PopoverContext);
  if (!context) {
    throw new Error("usePopover must be used within a Popover");
  }
  return context;
}

interface PopoverProviderProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

function PopoverProvider({ open, onOpenChange, children }: PopoverProviderProps) {
  return (
    <PopoverContext.Provider value={{ open, onOpenChange }}>
      {children}
    </PopoverContext.Provider>
  );
}

export interface PopoverProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export function Popover({ open = false, onOpenChange, children }: PopoverProps) {
  return (
    <PopoverProvider open={open} onOpenChange={onOpenChange ?? (() => {})}>
      {children}
    </PopoverProvider>
  );
}

export interface PopoverTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function PopoverTrigger({ className, children, ...props }: PopoverTriggerProps) {
  const { open, onOpenChange } = usePopover();
  return (
    <button
      type="button"
      onClick={() => onOpenChange(!open)}
      aria-expanded={open}
      aria-haspopup="true"
      className={cn("inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", className)}
      {...props}
    >
      {children}
    </button>
  );
}

export interface PopoverContentProps extends React.HTMLAttributes<HTMLDivElement> {
  onClose?: () => void;
  side?: "top" | "right" | "bottom" | "left";
  sideOffset?: number;
  align?: "start" | "center" | "end";
  alignOffset?: number;
}

export function PopoverContent({
  onClose,
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset = 0,
  className,
  children,
  ...props
}: PopoverContentProps) {
  const { open, onOpenChange } = usePopover();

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

  const getPosition = () => {
    const triggerRect = (props as any).triggerRef?.current?.getBoundingClientRect();
    if (!triggerRect) return { top: 0, left: 0 };

    let top = 0;
    let left = 0;

    if (side === "top") {
      top = triggerRect.top - sideOffset;
    } else if (side === "bottom") {
      top = triggerRect.bottom + sideOffset;
    } else if (side === "left") {
      left = triggerRect.left - sideOffset;
    } else if (side === "right") {
      left = triggerRect.right + sideOffset;
    }

    if (align === "center") {
      if (side === "top" || side === "bottom") {
        left = triggerRect.left + triggerRect.width / 2;
      } else {
        top = triggerRect.top + triggerRect.height / 2;
      }
    }

    return { top, left };
  };

  const { top, left } = getPosition();

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      "div",
      {
        className: "fixed inset-0 z-50",
        onClick: () => onOpenChange(false),
      },
    ),
    React.createElement(
      "div",
      {
        className: cn(
          "fixed z-50 border bg-background p-4 shadow-lg rounded-lg ring-1 ring-black ring-opacity-5",
          className,
        ),
        style: { top, left },
        role: "tooltip",
        ...props,
      },
      children,
    ),
  );
}
