"use client";

import * as React from "react";
import { cn } from "../lib/cn";

const ToggleGroupContext = React.createContext<{
  value: string[];
  onValueChange: (value: string[]) => void;
} | null>(null);

export function useToggleGroup() {
  const context = React.useContext(ToggleGroupContext);
  if (!context) {
    throw new Error("useToggleGroup must be used within a ToggleGroup");
  }
  return context;
}

interface ToggleGroupProviderProps {
  value: string[];
  onValueChange: (value: string[]) => void;
  children: React.ReactNode;
}

function ToggleGroupProvider({ value, onValueChange, children }: ToggleGroupProviderProps) {
  return (
    <ToggleGroupContext.Provider value={{ value, onValueChange }}>
      {children}
    </ToggleGroupContext.Provider>
  );
}

export interface ToggleGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue?: string[];
  value?: string[];
  onValueChange?: (value: string[]) => void;
  children: React.ReactNode;
}

export function ToggleGroup({
  defaultValue = [],
  value,
  onValueChange,
  children,
  className,
  ...props
}: ToggleGroupProps) {
  const [internalValue, setInternalValue] = React.useState<string[]>(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;

  return (
    <ToggleGroupProvider value={currentValue} onValueChange={(v) => {
      setInternalValue(v);
      onValueChange?.(v);
    }}>
      <div
        className={cn("inline-flex items-center rounded-md p-1 text-sm", className)}
        {...props}
      >
        {children}
      </div>
    </ToggleGroupProvider>
  );
}

export interface ToggleGroupItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export function ToggleGroupItem({ value, className, children, ...props }: ToggleGroupItemProps) {
  const { value: currentValue, onValueChange } = useToggleGroup();
  const isPressed = currentValue.includes(value);

  const handleClick = () => {
    const next = currentValue.includes(value)
      ? currentValue.filter((v) => v !== value)
      : [...currentValue, value];
    onValueChange(next);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isPressed}
      className={cn(
        "rounded-md px-3 py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        isPressed
          ? "bg-primary text-primary-foreground shadow-sm"
          : "text-foreground hover:bg-accent hover:text-accent-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
