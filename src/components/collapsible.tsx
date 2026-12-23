"use client";

import * as React from "react";
import { cn } from "../lib/cn";

const CollapsibleContext = React.createContext<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
} | null>(null);

export function useCollapsible() {
  const context = React.useContext(CollapsibleContext);
  if (!context) {
    throw new Error("useCollapsible must be used within a Collapsible");
  }
  return context;
}

interface CollapsibleProviderProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

function CollapsibleProvider({ open, onOpenChange, children }: CollapsibleProviderProps) {
  return (
    <CollapsibleContext.Provider value={{ open, onOpenChange }}>
      {children}
    </CollapsibleContext.Provider>
  );
}

export interface CollapsibleProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export function Collapsible({
  defaultOpen = false,
  open,
  onOpenChange,
  children,
  className,
  ...props
}: CollapsibleProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const currentOpen = open !== undefined ? open : internalOpen;

  const toggle = () => {
    const next = !currentOpen;
    setInternalOpen(next);
    onOpenChange?.(next);
  };

  return (
    <CollapsibleProvider open={currentOpen} onOpenChange={toggle}>
      <div
        className={cn("overflow-hidden border", className)}
        {...props}
      >
        {children}
      </div>
    </CollapsibleProvider>
  );
}

export interface CollapsibleTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function CollapsibleTrigger({ className, children, ...props }: CollapsibleTriggerProps) {
  const { open, onOpenChange } = useCollapsible();
  return (
    <button
      type="button"
      onClick={() => onOpenChange(!open)}
      aria-expanded={open}
      className={cn(
        "flex w-full flex-wrap justify-between gap-2 p-4 text-left text-sm font-medium text-foreground transition-colors focus:outline-none data-[state=open]:bg-accent",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <svg
        viewBox="0 0 24 24"
        className={cn("h-4 w-4 shrink-0 transition-transform", open ? "rotate-180" : "")}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );
}

export interface CollapsibleContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export function CollapsibleContent({ className, children, ...props }: CollapsibleContentProps) {
  const { open } = useCollapsible();

  if (!open) return null;

  return (
    <div
      className={cn("p-4 text-sm text-muted-foreground", className)}
      {...props}
    >
      {children}
    </div>
  );
}
