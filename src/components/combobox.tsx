"use client";

import * as React from "react";
import { cn } from "../lib/cn";

export interface ComboboxItemProps {
  className?: string;
  value: string;
  label: string;
  onSelect?: (value: string) => void;
  disabled?: boolean;
}

export function ComboboxItem({
  value,
  label,
  onSelect,
  disabled = false,
  className,
}: ComboboxItemProps) {
  return (
    <div
      onClick={() => {
        if (!disabled) onSelect?.(value);
      }}
      className={cn(
        "relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors",
        disabled ? "pointer-events-none opacity-50" : "",
        "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
        className,
      )}
    >
      {label}
    </div>
  );
}

export interface ComboboxProps {
  className?: string;
  items: { value: string; label: string; disabled?: boolean }[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function Combobox({
  items,
  value,
  onValueChange,
  placeholder = "選択してください",
  disabled = false,
  className,
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [inputValue, setInputValue] = React.useState(value ?? "");

  const filteredItems = items.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSelect = (itemValue: string) => {
    setInputValue(items.find((i) => i.value === itemValue)?.label ?? "");
    onValueChange?.(itemValue);
    setOpen(false);
    setSearch("");
  };

  return (
    <div className={cn("relative", className)}>
      <div className="flex items-center gap-2">
        <input
          type="text"
          placeholder={placeholder}
          value={inputValue}
          disabled={disabled}
          onChange={(e) => {
            setInputValue(e.target.value);
            setSearch(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 200)}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        />
        <button
          type="button"
          onClick={() => setOpen(!open)}
          disabled={disabled}
          aria-label="オプションを開く"
          className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors disabled:opacity-50 hover:bg-accent"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
      {open && filteredItems.length > 0 ? (
        <div className="absolute z-50 mt-1 w-full overflow-hidden rounded-md border bg-background shadow-lg ring-1 ring-black ring-opacity-5 max-h-60 overflow-y-auto">
          {filteredItems.map((item) => (
            <ComboboxItem
              key={item.value}
              value={item.value}
              label={item.label}
              disabled={item.disabled}
              onSelect={handleSelect}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
