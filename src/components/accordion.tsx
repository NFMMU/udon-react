"use client";

import * as React from "react";
import { cn } from "../lib/cn";

const AccordionContext = React.createContext<{
  openIds: Set<string>;
  onIdChange: (id: string) => void;
  type: "single" | "multiple";
} | null>(null);

export function useAccordion() {
  const context = React.useContext(AccordionContext);
  if (!context) {
    throw new Error("useAccordion must be used within an Accordion");
  }
  return context;
}

interface AccordionProviderProps {
  openIds: Set<string>;
  onIdChange: (id: string) => void;
  type: "single" | "multiple";
  children: React.ReactNode;
}

function AccordionProvider({ openIds, onIdChange, type, children }: AccordionProviderProps) {
  return (
    <AccordionContext.Provider value={{ openIds, onIdChange, type }}>
      {children}
    </AccordionContext.Provider>
  );
}

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "single" | "multiple";
  defaultValue?: string | string[];
  value?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  children: React.ReactNode;
}

export function Accordion({
  type = "multiple",
  defaultValue,
  value,
  onValueChange,
  children,
  className,
  ...props
}: AccordionProps) {
  const [internalValue, setInternalValue] = React.useState<string[]>(
    type === "single"
      ? (defaultValue ? [defaultValue as string] : [])
      : (defaultValue as string[] | []),
  );
  const currentValue = value !== undefined
    ? (type === "single" ? [value as string] : (value as string[]))
    : internalValue;
  const openIds = new Set(currentValue);

  const onIdChange = (id: string) => {
    if (type === "single") {
      const next = openIds.has(id) ? [] : [id];
      setInternalValue(next);
      onValueChange?.(type === "single" ? (next[0] ?? null) : next);
    } else {
      const next = new Set(openIds);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      setInternalValue(Array.from(next));
      onValueChange?.(Array.from(next));
    }
  };

  return (
    <AccordionProvider openIds={openIds} onIdChange={onIdChange} type={type}>
      <div
        className={cn("space-y-1", className)}
        {...props}
      >
        {children}
      </div>
    </AccordionProvider>
  );
}

export interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export function AccordionItem({ value, className, ...props }: AccordionItemProps) {
  return (
    <div
      className={cn("border rounded-md", className)}
      {...props}
    />
  );
}

export interface AccordionTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function AccordionTrigger({ className, children, ...props }: AccordionTriggerProps) {
  const { openIds, onIdChange } = useAccordion()!;
  const isOpen = openIds.has((props as any).value || "");

  return (
    <button
      type="button"
      className={cn(
        "flex w-full flex-wrap justify-between gap-2 p-4 text-left text-sm font-medium text-foreground transition-colors focus:outline-none data-[state=open]:bg-accent",
        className,
      )}
      onClick={() => onIdChange((props as any).value)}
      {...props}
    >
      <span>{children}</span>
      <svg
        viewBox="0 0 24 24"
        className={cn("h-4 w-4 shrink-0 transition-transform", isOpen ? "rotate-180" : "")}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );
}

export interface AccordionContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export function AccordionContent({ className, children, ...props }: AccordionContentProps) {
  const { openIds } = useAccordion()!;
  const isOpen = openIds.has((props as any).value || "");

  if (!isOpen) return null;

  return (
    <div
      className={cn("overflow-hidden p-4 text-sm text-muted-foreground", className)}
      {...props}
    >
      {children}
    </div>
  );
}
