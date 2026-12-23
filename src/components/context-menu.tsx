"use client";

import * as React from "react";
import { cn } from "../lib/cn";

const ContextMenuContext = React.createContext<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  x: number;
  y: number;
} | null>(null);

export function useContextMenu() {
  const context = React.useContext(ContextMenuContext);
  if (!context) {
    throw new Error("useContextMenu must be used within a ContextMenu");
  }
  return context;
}

interface ContextMenuProviderProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  x: number;
  y: number;
  children: React.ReactNode;
}

function ContextMenuProvider({
  open,
  onOpenChange,
  x,
  y,
  children,
}: ContextMenuProviderProps) {
  return (
    <ContextMenuContext.Provider value={{ open, onOpenChange, x, y }}>
      {children}
    </ContextMenuContext.Provider>
  );
}

export interface ContextMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export function ContextMenu({ open = false, onOpenChange, children }: ContextMenuProps) {
  return (
    <ContextMenuProvider open={open} onOpenChange={onOpenChange ?? (() => {})} x={0} y={0}>
      {children}
    </ContextMenuProvider>
  );
}

export interface ContextMenuTriggerProps extends React.HTMLAttributes<HTMLDivElement> {
  onContextMenu?: (e: React.MouseEvent) => void;
}

export function ContextMenuTrigger({
  onContextMenu,
  className,
  children,
  ...props
}: ContextMenuTriggerProps) {
  const { onOpenChange, x, y } = useContextMenu();

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    onOpenChange(true);
    // x and y are set via ref callback in parent
    onContextMenu?.(e);
  };

  return (
    <div
      onContextMenu={handleContextMenu}
      className={cn(className)}
      {...props}
    >
      {children}
    </div>
  );
}

export interface ContextMenuContentProps extends React.HTMLAttributes<HTMLDivElement> {
  onClose?: () => void;
}

export function ContextMenuContent({
  onClose,
  className,
  children,
  ...props
}: ContextMenuContentProps) {
  const { open, onOpenChange, x: contextX, y: contextY } = useContextMenu();

  const [position, setPosition] = React.useState({ top: 0, left: 0 });

  React.useEffect(() => {
    if (!open) return;
    setPosition({ top: contextY, left: contextX });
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
  }, [open, onOpenChange, contextX, contextY, onClose]);

  if (!open) return null;

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      "ul",
      {
        className: cn(
          "fixed z-50 min-w-[8rem] overflow-hidden rounded-md border bg-background p-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 text-foreground",
          className,
        ),
        style: { top: position.top, left: position.left },
        role: "menu",
        ...props,
      },
      children,
    ),
  );
}

export interface ContextMenuItemProps extends React.HTMLAttributes<HTMLLIElement> {
  onClick?: () => void;
  disabled?: boolean;
}

export function ContextMenuItem({
  onClick,
  disabled,
  className,
  ...props
}: ContextMenuItemProps) {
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

export interface ContextMenuSeparatorProps extends React.HTMLAttributes<HTMLLIElement> {}

export function ContextMenuSeparator({ className, ...props }: ContextMenuSeparatorProps) {
  return (
    <li
      role="separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

export interface ContextMenuLabelProps extends React.HTMLAttributes<HTMLLIElement> {}

export function ContextMenuLabel({ className, ...props }: ContextMenuLabelProps) {
  return (
    <li
      role="none"
      className={cn("px-2 py-1.5 text-xs font-semibold text-muted-foreground", className)}
      {...props}
    />
  );
}
