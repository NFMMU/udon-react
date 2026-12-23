"use client";

import * as React from "react";
import { cn } from "../lib/cn";

const NavigationMenuContext = React.createContext<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeId: string | null;
  setActiveId: (id: string | null) => void;
} | null>(null);

export function useNavigationMenu() {
  const context = React.useContext(NavigationMenuContext);
  if (!context) {
    throw new Error("useNavigationMenu must be used within a NavigationMenu");
  }
  return context;
}

interface NavigationMenuProviderProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeId: string | null;
  setActiveId: (id: string | null) => void;
  children: React.ReactNode;
}

function NavigationMenuProvider({
  open,
  onOpenChange,
  activeId,
  setActiveId,
  children,
}: NavigationMenuProviderProps) {
  return (
    <NavigationMenuContext.Provider value={{ open, onOpenChange, activeId, setActiveId }}>
      {children}
    </NavigationMenuContext.Provider>
  );
}

export interface NavigationMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export function NavigationMenu({ open = false, onOpenChange, children }: NavigationMenuProps) {
  const [activeId, setActiveId] = React.useState<string | null>(null);
  return (
    <NavigationMenuProvider open={open} onOpenChange={onOpenChange ?? (() => {})} activeId={activeId} setActiveId={setActiveId}>
      {children}
    </NavigationMenuProvider>
  );
}

export interface NavigationMenuListProps extends React.HTMLAttributes<HTMLUListElement> {}

export function NavigationMenuList({ className, ...props }: NavigationMenuListProps) {
  const { open } = useNavigationMenu();
  if (!open) return null;
  return (
    <ul
      className={cn("flex items-center space-x-1", className)}
      {...props}
    />
  );
}

export interface NavigationMenuItemProps extends React.HTMLAttributes<HTMLLIElement> {}

export function NavigationMenuItem({ className, ...props }: NavigationMenuItemProps) {
  return (
    <li
      className={cn("relative", className)}
      {...props}
    />
  );
}

export interface NavigationMenuTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  id?: string;
}

export function NavigationMenuTrigger({ id, className, children, ...props }: NavigationMenuTriggerProps) {
  const { open, onOpenChange, activeId, setActiveId } = useNavigationMenu();
  const isActive = activeId === id;

  return (
    <button
      id={id}
      type="button"
      onClick={() => {
        onOpenChange(!open);
        if (!open) setActiveId(id ?? null);
      }}
      onMouseEnter={() => setActiveId(id ?? null)}
      aria-expanded={open}
      aria-haspopup="menu"
      className={cn(
        "flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        isActive ? "bg-accent text-accent-foreground" : "text-foreground hover:bg-accent",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export interface NavigationMenuContentProps extends React.HTMLAttributes<HTMLDivElement> {
  onClose?: () => void;
  side?: "bottom";
  sideOffset?: number;
  align?: "start" | "center" | "end";
  alignOffset?: number;
}

export function NavigationMenuContent({
  onClose,
  side = "bottom",
  sideOffset = 0,
  align = "start",
  alignOffset = 0,
  className,
  children,
  ...props
}: NavigationMenuContentProps) {
  const { open, onOpenChange, setActiveId } = useNavigationMenu();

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

export interface NavigationMenuLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  id?: string;
}

export function NavigationMenuLink({ id, className, ...props }: NavigationMenuLinkProps) {
  const context = React.useContext(NavigationMenuContext);
  const active = context ? context.activeId === id : false;

  return (
    <li
      role="none"
      className={cn("relative", className)}
    >
      <a
        id={id}
        onMouseEnter={() => context?.setActiveId(id ?? null)}
        onClick={() => context?.onOpenChange(false)}
        className={cn(
          "relative flex flex-col items-center justify-center w-full rounded-md px-3 py-2 text-sm font-medium transition-colors",
          active ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
          className,
        )}
        {...props}
      />
    </li>
  );
}

export interface NavigationMenuIndicatorProps extends React.HTMLAttributes<HTMLSpanElement> {}

export function NavigationMenuIndicator({ className, ...props }: NavigationMenuIndicatorProps) {
  return (
    <span
      className={cn("flex items-center justify-center w-full h-full bg-accent text-accent-foreground absolute inset-0 rounded-md opacity-0 data-[state=open]:opacity-100", className)}
      {...props}
    />
  );
}
