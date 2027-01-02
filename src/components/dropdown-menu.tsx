"use client";

import * as React from "react";
import { cn } from "../lib/cn";

const DropdownMenuContext = React.createContext<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerRef: React.RefObject<HTMLButtonElement>;
} | null>(null);

export function useDropdownMenu() {
  const context = React.useContext(DropdownMenuContext);
  if (!context) {
    throw new Error("useDropdownMenu must be used within a DropdownMenu");
  }
  return context;
}

interface DropdownMenuProviderProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerRef: React.RefObject<HTMLButtonElement>;
  children: React.ReactNode;
}

function DropdownMenuProvider({ open, onOpenChange, triggerRef, children }: DropdownMenuProviderProps) {
  return (
    <DropdownMenuContext.Provider value={{ open, onOpenChange, triggerRef }}>
      {children}
    </DropdownMenuContext.Provider>
  );
}

export interface DropdownMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export function DropdownMenu({ open = false, onOpenChange, children }: DropdownMenuProps) {
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  return (
    <DropdownMenuProvider open={open} onOpenChange={onOpenChange ?? (() => {})} triggerRef={triggerRef}>
      {children}
    </DropdownMenuProvider>
  );
}

export interface DropdownMenuTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function DropdownMenuTrigger({ className, children, onClick, ...props }: DropdownMenuTriggerProps) {
  const { open, onOpenChange, triggerRef } = useDropdownMenu();
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onOpenChange(!open);
    onClick?.(e);
  };
  return (
    <button
      type="button"
      ref={triggerRef}
      onClick={handleClick}
      aria-expanded={open}
      aria-haspopup="menu"
      className={cn("inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", className)}
      {...props}
    >
      {children}
    </button>
  );
}

export interface DropdownMenuContentProps extends React.HTMLAttributes<HTMLDivElement> {
  onClose?: () => void;
  side?: "top" | "right" | "bottom" | "left";
  sideOffset?: number;
}

export function DropdownMenuContent({
  onClose,
  side = "bottom",
  sideOffset = 4,
  className,
  children,
  ...props
}: DropdownMenuContentProps) {
  const { open, onOpenChange, triggerRef } = useDropdownMenu();

  React.useEffect(() => {
    if (!open) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange(false);
        onClose?.();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, onOpenChange, onClose]);

  if (!open) return null;

  const triggerRect = triggerRef.current?.getBoundingClientRect();
  let top = 0;
  let left = 0;
  if (triggerRect) {
    if (side === "top") {
      top = triggerRect.top - sideOffset;
    } else if (side === "bottom") {
      top = triggerRect.bottom + sideOffset;
    } else if (side === "left") {
      left = triggerRect.left - sideOffset;
    } else if (side === "right") {
      left = triggerRect.right + sideOffset;
    }
  }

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
      "ul",
      {
        className: cn(
          "fixed z-50 min-w-[8rem] overflow-hidden rounded-md border bg-background p-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 text-foreground",
          className,
        ),
        style: { top, left },
        role: "menu",
        ...props,
      },
      children,
    ),
  );
}

export interface DropdownMenuItemProps extends React.HTMLAttributes<HTMLLIElement> {
  onClick?: () => void;
  disabled?: boolean;
}

export function DropdownMenuItem({
  onClick,
  disabled,
  className,
  ...props
}: DropdownMenuItemProps) {
  return (
    <li
      role="menuitem"
      aria-disabled={disabled || undefined}
      onClick={() => {
        if (!disabled) onClick?.();
      }}
      className={cn(
        "relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors",
        disabled ? "pointer-events-none opacity-50" : "",
        "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
        className,
      )}
      {...props}
    />
  );
}

export interface DropdownMenuSeparatorProps extends React.HTMLAttributes<HTMLLIElement> {}

export function DropdownMenuSeparator({ className, ...props }: DropdownMenuSeparatorProps) {
  return (
    <li
      role="separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

export interface DropdownMenuLabelProps extends React.HTMLAttributes<HTMLLIElement> {}

export function DropdownMenuLabel({ className, ...props }: DropdownMenuLabelProps) {
  return (
    <li
      role="none"
      className={cn("px-2 py-1.5 text-xs font-semibold text-muted-foreground", className)}
      {...props}
    />
  );
}

export interface DropdownMenuCheckboxItemProps extends React.HTMLAttributes<HTMLLIElement> {
  checked?: boolean;
  onClick?: () => void;
  disabled?: boolean;
}

export function DropdownMenuCheckboxItem({
  checked,
  onClick,
  disabled,
  className,
  children,
  ...props
}: DropdownMenuCheckboxItemProps) {
  return (
    <li
      role="menuitemcheckbox"
      aria-checked={checked}
      aria-disabled={disabled || undefined}
      onClick={() => {
        if (!disabled) onClick?.();
      }}
      className={cn(
        "relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors",
        disabled ? "pointer-events-none opacity-50" : "",
        "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
        className,
      )}
      {...props}
    >
      <span className="mr-2 h-3.5 w-3.5 shrink-0 rounded-sm border border-input">
        {checked ? (
          <svg
            viewBox="0 0 24 24"
            className="h-2.5 w-2.5 text-primary-foreground fill-current"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
          </svg>
        ) : null}
      </span>
      {children}
    </li>
  );
}

export interface DropdownMenuRadioItemProps extends React.HTMLAttributes<HTMLLIElement> {
  checked?: boolean;
  onClick?: () => void;
  disabled?: boolean;
}

export function DropdownMenuRadioItem({
  checked,
  onClick,
  disabled,
  className,
  children,
  ...props
}: DropdownMenuRadioItemProps) {
  return (
    <li
      role="menuitemradio"
      aria-checked={checked}
      aria-disabled={disabled || undefined}
      onClick={() => {
        if (!disabled) onClick?.();
      }}
      className={cn(
        "relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors",
        disabled ? "pointer-events-none opacity-50" : "",
        "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
        className,
      )}
      {...props}
    >
      <span className="mr-2 h-3.5 w-3.5 shrink-0 rounded-full border border-input">
        {checked ? (
          <svg
            viewBox="0 0 24 24"
            className="h-2 w-2 text-primary-foreground fill-current"
            fill="currentColor"
          >
            <circle cx="12" cy="12" r="3" />
          </svg>
        ) : null}
      </span>
      {children}
    </li>
  );
}
