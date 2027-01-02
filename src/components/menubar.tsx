"use client";

import * as React from "react";
import { cn } from "../lib/cn";

const MenubarContext = React.createContext<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeId: string | null;
  setActiveId: (id: string | null) => void;
  triggerRef: React.RefObject<HTMLButtonElement>;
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
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  return (
    <MenubarContext.Provider
      value={{ open, onOpenChange, activeId, setActiveId, triggerRef }}
    >
      {children}
    </MenubarContext.Provider>
  );
}

export interface MenubarProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export function Menubar({
  open = false,
  onOpenChange,
  className,
  children,
  ...props
}: MenubarProps) {
  return (
    <div className={cn("relative inline-block", className)} {...props}>
      <MenubarProvider open={open} onOpenChange={onOpenChange ?? (() => {})}>
        {children}
      </MenubarProvider>
    </div>
  );
}

export interface MenubarMenuProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function MenubarMenu({ onClick, className, children, ...props }: MenubarMenuProps) {
  const { open, onOpenChange, triggerRef } = useMenubar();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onOpenChange(!open);
    onClick?.(e);
  };

  return (
    <button
      ref={triggerRef}
      type="button"
      onClick={handleClick}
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

export function MenubarItem({ id, className, ...props }: MenubarItemProps) {
  const { activeId } = useMenubar();
  const isActive = activeId === id;

  return (
    <li
      id={id}
      role="menuitem"
      tabIndex={0}
      aria-checked={isActive || undefined}
      data-active={isActive}
      className={cn(
        "relative cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors",
        "data-[active]:bg-accent data-[active]:text-accent-foreground",
        className,
      )}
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
  const { open, onOpenChange, setActiveId, activeId, triggerRef } = useMenubar();
  const contentRef = React.useRef<HTMLUListElement>(null);
  const [position, setPosition] = React.useState({ top: 0, left: 0 });
  // 親の再描画で effect が再実行されてもフォーカスを ul に戻さないよう、初回オープン時だけフォーカスを移動する。
  const wasOpenRef = React.useRef(false);

  // メニュー項目（id を持つ li）を矢印キーで移動できるよう ID 一覧を収集
  const menuItemIds = React.useMemo(() => {
    return React.Children.toArray(children)
      .filter((c): c is React.ReactElement => React.isValidElement(c))
      .map((li) => (typeof li.props.id === "string" ? li.props.id : null))
      .filter((id): id is string => !!id);
  }, [children]);

  const handleContentKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (e.key === "Escape") {
      onOpenChange(false);
      onClose?.();
      return;
    }
    if (!menuItemIds.length) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      // 矢印キーで選んだ項目を Enter／Space で実行する。
      const el = document.getElementById(activeId ?? "");
      el?.click();
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const current = menuItemIds.indexOf(activeId ?? "");
      setActiveId(menuItemIds[(current + 1) % menuItemIds.length]);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const current = menuItemIds.indexOf(activeId ?? "");
      // 未選択状態では末尾の項目を選択する。
      const nextIndex = current < 0 ? menuItemIds.length - 1 : (current - 1 + menuItemIds.length) % menuItemIds.length;
      setActiveId(menuItemIds[nextIndex]);
    }
  };

  React.useEffect(() => {
    if (!open) return;
    // トリガー位置に基づいてコンテンツを配置する（sideOffset / align / alignOffset を反映）
    const triggerRect = triggerRef.current?.getBoundingClientRect();
    const contentRect = contentRef.current?.getBoundingClientRect();
    let top = 0;
    let left = 0;
    if (triggerRect) {
      top = triggerRect.bottom + sideOffset;
      left = triggerRect.left;
      if (contentRect) {
        if (align === "center") {
          left =
            triggerRect.left + (triggerRect.width - contentRect.width) / 2 + alignOffset;
        } else if (align === "end") {
          left = triggerRect.right - contentRect.width + alignOffset;
        } else {
          left = triggerRect.left + alignOffset;
        }
      }
      // ビューポートに収める
      left = Math.max(0, Math.min(left, window.innerWidth - (contentRect?.width ?? 0)));
    }
    setPosition({ top, left });

    // 初回オープン時にだけフォーカスを移動する（親の再描画で ul にフォーカスを戻さない）。
    if (!wasOpenRef.current) {
      wasOpenRef.current = true;
      contentRef.current?.focus();
    }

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
    contentRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("click", handleClick);
    };
  }, [open, onOpenChange, onClose, side, sideOffset, align, alignOffset, menuItemIds, activeId]);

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
        ref: contentRef,
        tabIndex: 0,
        onKeyDown: handleContentKeyDown,
        className: cn(
          "fixed z-50 mt-1 min-w-[12rem] overflow-hidden rounded-md border bg-background p-1 shadow-lg ring-1 ring-black ring-opacity-5",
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

export interface MenubarGroupProps extends React.HTMLAttributes<HTMLLIElement> {}

export function MenubarGroup({ className, ...props }: MenubarGroupProps) {
  return (
    <li
      className={cn("relative", className)}
      {...props}
    />
  );
}
