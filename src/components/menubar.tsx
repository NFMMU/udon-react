"use client";

import * as React from "react";
import { cn } from "../lib/cn";

const MenubarContext = React.createContext<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
} | null>(null);

export function useMenubar() {
  const context = React.useContext(MenubarContext);
  if (!context) {
    throw new Error("useMenubar must be used within a Menubar");
  }
  return context;
}

interface MenubarProviderProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

function MenubarProvider({ open, onOpenChange, children }: MenubarProviderProps) {
  return (
    <MenubarContext.Provider value={{ open, onOpenChange }}>
      {children}
    </MenubarContext.Provider>
  );
}

export interface MenubarProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export function Menubar({ open = false, onOpenChange, children }: MenubarProps) {
  return (
    <MenubarProvider open={open} onOpenChange={onOpenChange ?? (() => {})}>
      {children}
    </MenubarProvider>
  );
}

export interface MenubarMenuProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function MenubarMenu({ className, children, ...props }: MenubarMenuProps) {
  const { open, onOpenChange } = useMenubar();
  return (
    <button
      type="button"
      onClick={() => onOpenChange(!open)}
      aria-expanded={open}
      aria-haspopup="menu"
      className={cn(
        "flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        "hover:bg-accent hover:text-accent-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export interface MenubarButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function MenubarButton({ className, children, ...props }: MenubarButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        "hover:bg-accent hover:text-accent-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export interface MenubarItemProps extends React.HTMLAttributes<HTMLLIElement> {}

export function MenubarItem({ className, ...props }: MenubarItemProps) {
  return (
    <li
      className={cn("relative", className)}
      {...props}
    />
  );
}

export interface MenubarSeparatorProps extends React.HTMLAttributes<HTMLLIElement> {}

export function MenubarSeparator({ className, ...props }: MenubarSeparatorProps) {
  return (
    <li
      role="separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

export interface MenubarLabelProps extends React.HTMLAttributes<HTMLLIElement> {}

export function MenubarLabel({ className, ...props }: MenubarLabelProps) {
  return (
    <li
      role="none"
      className={cn("px-2 py-1.5 text-xs font-semibold text-muted-foreground", className)}
      {...props}
    />
  );
}

export interface MenubarContentProps extends React.HTMLAttributes<HTMLDivElement> {
  onClose?: () => void;
  side?: "bottom";
  sideOffset?: number;
  align?: "start" | "center" | "end";
  alignOffset?: number;
}

export function MenubarContent({
  onClose,
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset = 0,
  className,
  children,
  ...props
}: MenubarContentProps) {
  const { open, onOpenChange } = useMenubar();

  React.useEffect(() => {
    if (!open) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange(false);
        onClose?.();
      }
    };
    const handleClick = () => {
      onOpenChange(false);
    };
    document.addEventListener("keydown", handleEscape);
    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("click", handleClick);
    };
  }, [open, onOpenChange, onClose]);

  if (!open) return null;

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
          "fixed z-50 mt-1 min-w-[12rem] overflow-hidden rounded-md border bg-background p-1 shadow-lg ring-1 ring-black ring-opacity-5",
          className,
        ),
        role: "menu",
        ...props,
      },
      children,
    ),
  );
}

export interface MenubarGroupProps extends React.HTMLAttributes<HTMLLIElement> {}

export function MenubarGroup({ className, ...props }: MenubarGroupProps) {
  return (
    <li
      className={cn("relative", className)}
      {...props}
    />
  );
}
