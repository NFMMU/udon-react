"use client";

import * as React from "react";
import { cn } from "../lib/cn";

const SidebarContext = React.createContext<{
  collapsed: boolean;
  onCollapseChange: (collapsed: boolean) => void;
} | null>(null);

export function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a Sidebar");
  }
  return context;
}

interface SidebarProviderProps {
  collapsed: boolean;
  onCollapseChange: (collapsed: boolean) => void;
  children: React.ReactNode;
}

function SidebarProvider({ collapsed, onCollapseChange, children }: SidebarProviderProps) {
  return (
    <SidebarContext.Provider value={{ collapsed, onCollapseChange }}>
      {children}
    </SidebarContext.Provider>
  );
}

export interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultCollapsed?: boolean;
  collapsed?: boolean;
  onCollapseChange?: (collapsed: boolean) => void;
  children: React.ReactNode;
}

export function Sidebar({
  defaultCollapsed = false,
  collapsed,
  onCollapseChange,
  children,
  className,
  ...props
}: SidebarProps) {
  const [internalCollapsed, setInternalCollapsed] = React.useState(defaultCollapsed);
  const currentCollapsed = collapsed !== undefined ? collapsed : internalCollapsed;

  return (
    <SidebarProvider
      collapsed={currentCollapsed}
      onCollapseChange={(v) => {
        setInternalCollapsed(v);
        onCollapseChange?.(v);
      }}
    >
      <aside
        className={cn(
          "flex h-full w-64 flex-shrink-0 transition-all duration-300 ease-in-out border-r",
          currentCollapsed ? "w-16" : "",
          className,
        )}
        {...props}
      >
        {children}
      </aside>
    </SidebarProvider>
  );
}

export interface SidebarTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function SidebarTrigger({ onClick, className, ...props }: SidebarTriggerProps) {
  const { collapsed, onCollapseChange } = useSidebar();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onCollapseChange(!collapsed);
    onClick?.(e);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={collapsed ? "サイドバーを開く" : "サイドバーを閉じる"}
      className={cn(
        "flex items-center justify-center h-12 rounded-md transition-colors hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        collapsed ? "w-full" : "w-12",
        className,
      )}
      {...props}
    >
      <svg
        viewBox="0 0 24 24"
        className={cn("h-4 w-4 transition-transform duration-300 ease-in-out", collapsed ? "rotate-180" : "")}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="15 18 9 12 15 6" />
      </svg>
    </button>
  );
}

export interface SidebarContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export function SidebarContent({ className, ...props }: SidebarContentProps) {
  const { collapsed } = useSidebar();
  const ref = React.useRef<HTMLDivElement>(null);

  // React 18.3.1 は未知の属性に渡された boolean を DOM に出力しないため、
  // ref 経由で DOM の `inert` プロパティを直接更新し、再展開時に解除する。
  React.useEffect(() => {
    const el = ref.current;
    if (el) el.inert = collapsed;
    return () => {
      if (el) el.inert = false;
    };
  }, [collapsed]);

  return (
    <div
      ref={ref}
      className={cn(
        "flex h-full flex-col transition-all duration-300 ease-in-out",
        collapsed
          ? "gap-1 px-0 w-0 min-w-0 overflow-hidden opacity-0 pointer-events-none select-none"
          : "gap-4 p-4",
        className,
      )}
      {...props}
    />
  );
}

export interface SidebarMenuProps extends React.HTMLAttributes<HTMLDivElement> {}

export function SidebarMenu({ className, ...props }: SidebarMenuProps) {
  return (
    <div className={cn(className)} {...props} />
  );
}

export interface SidebarItemProps extends React.HTMLAttributes<HTMLDivElement> {
  active?: boolean;
}

export function SidebarItem({ active = false, className, ...props }: SidebarItemProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-md p-2 text-sm transition-colors",
        active ? "bg-accent text-accent-foreground" : "text-foreground hover:bg-accent hover:text-accent-foreground",
        className,
      )}
      {...props}
    />
  );
}

export interface SidebarSubmenuProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
}

export function SidebarSubmenu({ title, className, children, ...props }: SidebarSubmenuProps) {
  return (
    <div className={cn("overflow-hidden", className)} {...props}>
      <div className="flex items-center gap-2 rounded-md p-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        {title}
      </div>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

export interface SidebarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
}

export function SidebarGroup({ label, className, children, ...props }: SidebarGroupProps) {
  return (
    <div className={cn("space-y-1", className)} {...props}>
      <h3 className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        {label}
      </h3>
      {children}
    </div>
  );
}
