"use client";

import * as React from "react";
import { cn } from "../lib/cn";

const NavigationMenuContext = React.createContext<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeId: string | null;
  setActiveId: (id: string | null) => void;
  triggerRefs: Map<string, React.RefObject<HTMLButtonElement>>;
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
  const triggerRefs = React.useRef<Map<string, React.RefObject<HTMLButtonElement>>>(new Map());

  return (
    <NavigationMenuContext.Provider
      value={{ open, onOpenChange, activeId, setActiveId, triggerRefs: triggerRefs.current }}
    >
      {children}
    </NavigationMenuContext.Provider>
  );
}

export interface NavigationMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export function NavigationMenu({
  open = false,
  onOpenChange,
  className,
  children,
  ...props
}: NavigationMenuProps) {
  const [activeId, setActiveId] = React.useState<string | null>(null);
  return (
    <div className={cn("relative inline-block", className)} {...props}>
      <NavigationMenuProvider open={open} onOpenChange={onOpenChange ?? (() => {})} activeId={activeId} setActiveId={setActiveId}>
        {children}
      </NavigationMenuProvider>
    </div>
  );
}

export interface NavigationMenuListProps extends React.HTMLAttributes<HTMLUListElement> {}

export function NavigationMenuList({ className, ...props }: NavigationMenuListProps) {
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

export function NavigationMenuTrigger({ id, onClick, className, children, ...props }: NavigationMenuTriggerProps) {
  const { open, onOpenChange, activeId, setActiveId, triggerRefs } = useNavigationMenu();
  const ref = React.useRef<HTMLButtonElement>(null);
  const isActive = activeId === id;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onOpenChange(!open);
    if (!open) setActiveId(id ?? null);
    onClick?.(e);
  };

  // トリガーごとに個別の参照を保持し、コンテンツが対応するトリガーの位置を参照できるようにする
  React.useEffect(() => {
    if (id === undefined) return;
    triggerRefs.set(id, ref);
    return () => {
      triggerRefs.delete(id);
    };
  }, [id]);

  return (
    <button
      ref={ref}
      id={id}
      type="button"
      onClick={handleClick}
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
  const { open, onOpenChange, setActiveId, activeId, triggerRefs } =
    useNavigationMenu();
  const contentRef = React.useRef<HTMLUListElement>(null);
  const [position, setPosition] = React.useState({ top: 0, left: 0 });
  const wasOpenRef = React.useRef(false);

  // メニュー内リンク（id を持つ）を矢印キーで移動できるよう ID 一覧を収集
  const menuItemIds = React.useMemo(() => {
    return React.Children.toArray(children)
      .filter((c): c is React.ReactElement => React.isValidElement(c))
      .map((item) => {
        // NavigationMenuLink 自身が id を持つ直接の子の場合
        if (typeof item.props.id === "string") {
          return item.props.id;
        }
        // ラッパー要素（NavigationMenuItem など）内のリンクから id を取得
        const link =
          React.isValidElement(item.props.children) ? (item.props.children as React.ReactElement) : null;
        return link && typeof link.props.id === "string" ? link.props.id : null;
      })
      .filter((id): id is string => !!id);
  }, [children]);

  const handleItemKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (e.key === "Escape") {
      onOpenChange(false);
      onClose?.();
      return;
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (activeId) {
        document.getElementById(activeId)?.click();
      }
      return;
    }
    if (!menuItemIds.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const current = menuItemIds.indexOf(activeId ?? "");
      setActiveId(menuItemIds[(current + 1) % menuItemIds.length]);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const current = menuItemIds.indexOf(activeId ?? "");
      const nextIndex =
        current < 0 ? menuItemIds.length - 1 : (current - 1 + menuItemIds.length) % menuItemIds.length;
      setActiveId(menuItemIds[nextIndex]);
    }
  };

  React.useEffect(() => {
    if (!open) {
      wasOpenRef.current = false;
      return;
    }
    // トリガー位置に基づいてコンテンツを配置する（sideOffset / align / alignOffset を反映）
    const triggerRef = activeId == null ? undefined : triggerRefs.get(activeId);
    const triggerRect = triggerRef?.current?.getBoundingClientRect();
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
    // コンテンツへのフォーカス移動は、初回オープン時だけ実行する
    if (!wasOpenRef.current) {
      contentRef.current?.focus();
    }
    wasOpenRef.current = true;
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
        onKeyDown: handleItemKeyDown,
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
