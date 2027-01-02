"use client";

import * as React from "react";
import { cn } from "../lib/cn";

const HoverCardContext = React.createContext<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerRef: React.RefObject<HTMLDivElement>;
} | null>(null);

export function useHoverCard() {
  const context = React.useContext(HoverCardContext);
  if (!context) {
    throw new Error("useHoverCard must be used within a HoverCard");
  }
  return context;
}

interface HoverCardProviderProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

function HoverCardProvider({ open, onOpenChange, children }: HoverCardProviderProps) {
  const triggerRef = React.useRef<HTMLDivElement>(null);

  return (
    <HoverCardContext.Provider value={{ open, onOpenChange, triggerRef }}>
      {children}
    </HoverCardContext.Provider>
  );
}

export interface HoverCardProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export function HoverCard({ open = false, onOpenChange, children }: HoverCardProps) {
  return (
    <HoverCardProvider open={open} onOpenChange={onOpenChange ?? (() => {})}>
      {children}
    </HoverCardProvider>
  );
}

export interface HoverCardTriggerProps extends React.HTMLAttributes<HTMLDivElement> {}

export function HoverCardTrigger({
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  className,
  children,
  ...props
}: HoverCardTriggerProps) {
  const { open, onOpenChange, triggerRef } = useHoverCard();
  const [isHovered, setIsHovered] = React.useState(false);
  const [isFocused, setIsFocused] = React.useState(false);

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(true);
    onOpenChange(true);
    onMouseEnter?.(e);
  };
  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(false);
    // ホバーとフォーカスの両方が解除された場合だけ閉じる。
    if (!isFocused) {
      onOpenChange(false);
    }
    onMouseLeave?.(e);
  };
  const handleFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    setIsFocused(true);
    onOpenChange(true);
    onFocus?.(e);
  };
  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    setIsFocused(false);
    // ホバーとフォーカスの両方が解除された場合だけ閉じる。
    if (!isHovered) {
      onOpenChange(false);
    }
    onBlur?.(e);
  };

  return (
    <div
      ref={triggerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className={cn("inline-block", className)}
      {...props}
    >
      {React.Children.only(children)}
    </div>
  );
}

export interface HoverCardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: "top" | "right" | "bottom" | "left";
  sideOffset?: number;
  align?: "start" | "center" | "end";
  alignOffset?: number;
}

export function HoverCardContent({
  side = "bottom",
  sideOffset = 8,
  align = "center",
  alignOffset = 0,
  className,
  children,
  ...props
}: HoverCardContentProps) {
  const { open, triggerRef } = useHoverCard();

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

    if (align === "center") {
      if (side === "top" || side === "bottom") {
        left = triggerRect.left + triggerRect.width / 2;
      } else {
        top = triggerRect.top + triggerRect.height / 2;
      }
    }
  }

  return React.createElement(
    "div",
    {
      className: cn(
        "fixed z-50 max-w-xs border border-input bg-background p-4 shadow-lg ring-1 ring-ring text-sm text-foreground pointer-events-none",
        className,
      ),
      style: { top, left },
      ...props,
    },
    children,
  );
}

export interface HoverCardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function HoverCardHeader({ className, ...props }: HoverCardHeaderProps) {
  return (
    <div
      className={cn("flex flex-col space-y-1.5 text-sm", className)}
      {...props}
    />
  );
}

export interface HoverCardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export function HoverCardTitle({ className, ...props }: HoverCardTitleProps) {
  return (
    <h3
      className={cn("font-semibold text-foreground tracking-tight", className)}
      {...props}
    />
  );
}

export interface HoverCardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export function HoverCardDescription({ className, ...props }: HoverCardDescriptionProps) {
  return (
    <p
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}
