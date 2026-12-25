"use client";

import * as React from "react";
import { cn } from "../lib/cn";
import { openDialogRegistry } from "./dialog";

const DrawerContext = React.createContext<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
} | null>(null);

export function useDrawer() {
  const context = React.useContext(DrawerContext);
  if (!context) {
    throw new Error("useDrawer must be used within a Drawer");
  }
  return context;
}

interface DrawerProviderProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

function DrawerProvider({ open, onOpenChange, children }: DrawerProviderProps) {
  return (
    <DrawerContext.Provider value={{ open, onOpenChange }}>
      {children}
    </DrawerContext.Provider>
  );
}

export interface DrawerProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export function Drawer({ open = false, onOpenChange, children }: DrawerProps) {
  return (
    <DrawerProvider open={open} onOpenChange={onOpenChange ?? (() => {})}>
      {children}
    </DrawerProvider>
  );
}

export interface DrawerTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function DrawerTrigger({ className, children, ...props }: DrawerTriggerProps) {
  const { open, onOpenChange } = useDrawer();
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

export interface DrawerContentProps extends React.HTMLAttributes<HTMLDivElement> {
  onClose?: () => void;
  side?: "left" | "right";
}

export function DrawerContent({
  onClose,
  side = "right",
  className,
  children,
  ...props
}: DrawerContentProps) {
  const { open, onOpenChange } = useDrawer();
  const [isExiting, setIsExiting] = React.useState(false);
  const dialogRef = React.useRef<HTMLDivElement>(null);

  // 開いている間だけ登録簿に入れ、退出中（300ms の退場アニメーション中）や閉状態では
  // findActiveDialog の最前面判定から除外する。
  React.useEffect(() => {
    const dialogElement = dialogRef.current;
    if (!dialogElement) return;
    if (open) {
      openDialogRegistry.add(dialogElement);
    } else {
      openDialogRegistry.delete(dialogElement);
    }
    return () => {
      openDialogRegistry.delete(dialogElement);
    };
  }, [open]);
  // 一度でも開いたことがあるか。初期閉状態では何も描画しないために使用する。
  // 初期状態が open=true の場合も即座に表示するため、初期値を open で初期化する。
  const [hasBeenOpen, setHasBeenOpen] = React.useState(open);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const wasOpenRef = React.useRef(open);

  // open の true → false 遷移では退場アニメーション用に既存の DOM を 300ms 間保持し、
  // false → true 遷移では「開いた記録」を付ける。setState をレンダー中に同期的に行い、
  // open=false の最初のレンダーで即座に null を返してパネルを unmount するのを防ぐ。
  if (open !== wasOpenRef.current) {
    if (open) {
      setHasBeenOpen(true);
      setIsExiting(false);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    } else if (hasBeenOpen) {
      setIsExiting(true);
      timerRef.current = setTimeout(() => {
        setIsExiting(false);
        timerRef.current = null;
      }, 300);
    }
    wasOpenRef.current = open;
  }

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

  React.useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  if (!hasBeenOpen || (!open && !isExiting)) return null;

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
        ref: dialogRef,
        className: cn(
          "fixed inset-y-0 z-50 flex flex-col w-[90vw] max-w-[420px] shadow-lg ring-1 ring-black ring-opacity-5 transition-transform duration-300 ease-in-out",
          side === "right" ? "right-0" : "left-0",
          isExiting ? (side === "right" ? "translate-x-full" : "-translate-x-full") : "translate-x-0",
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

export interface DrawerHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DrawerHeader({ className, ...props }: DrawerHeaderProps) {
  return (
    <div
      className={cn("flex flex-col space-y-1.5 text-sm", className)}
      {...props}
    />
  );
}

export interface DrawerTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export function DrawerTitle({ className, ...props }: DrawerTitleProps) {
  return (
    <h2
      className={cn("text-lg font-semibold text-foreground tracking-tight", className)}
      {...props}
    />
  );
}

export interface DrawerDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export function DrawerDescription({ className, ...props }: DrawerDescriptionProps) {
  return (
    <p
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export interface DrawerFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DrawerFooter({ className, ...props }: DrawerFooterProps) {
  return (
    <div
      className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 pt-4", className)}
      {...props}
    />
  );
}

export interface DrawerCloseProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onClose?: () => void;
}

export function DrawerClose({ className, onClose, ...props }: DrawerCloseProps) {
  const { onOpenChange } = useDrawer();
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
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 6 L6 18" />
        <path d="M6 6 l12 12" />
      </svg>
      <span className="sr-only">閉じる</span>
    </button>
  );
}
