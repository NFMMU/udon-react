"use client";

import * as React from "react";
import { cn } from "../lib/cn";

export interface CommandItemProps {
  className?: string;
  value: string;
  label: string;
  description?: string;
  onSelect?: (value: string) => void;
  disabled?: boolean;
}

export function CommandItem({
  value,
  label,
  description,
  onSelect,
  disabled = false,
  className,
}: CommandItemProps) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => {
        if (!disabled) onSelect?.(value);
      }}
      className={cn(
        "relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors",
        disabled ? "pointer-events-none opacity-50" : "",
        hovered || disabled ? "" : "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
        className,
      )}
    >
      <div className="flex flex-col pb-1 text-left">
        <span className={cn("font-medium", disabled && "text-muted-foreground")}>
          {label}
        </span>
        {description ? (
          <span className="text-xs text-muted-foreground">{description}</span>
        ) : null}
      </div>
    </div>
  );
}

export interface CommandProps {
  className?: string;
  items: { value: string; label: string; description?: string; disabled?: boolean }[];
  onSelect: (value: string) => void;
  placeholder?: string;
  emptyMessage?: string;
}

export function Command({
  items,
  onSelect,
  placeholder = "検索…",
  emptyMessage = "該当する項目がありません",
  className,
}: CommandProps) {
  const [search, setSearch] = React.useState("");
  const [open, setOpen] = React.useState(false);

  const filteredItems = items.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSelect = (value: string) => {
    onSelect(value);
    setOpen(false);
    setSearch("");
  };

  return (
    <div className={cn("relative w-[300px]", className)}>
      <div
        className="relative z-20"
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 200)}
      >
        <input
          type="text"
          placeholder={placeholder}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        {open && filteredItems.length > 0 ? (
          <div className="absolute z-50 mt-1 w-full overflow-hidden rounded-md border bg-background shadow-lg ring-1 ring-black ring-opacity-5 max-h-60 overflow-y-auto">
            {filteredItems.map((item) => (
              <CommandItem
                key={item.value}
                value={item.value}
                label={item.label}
                description={item.description}
                disabled={item.disabled}
                onSelect={handleSelect}
              />
            ))}
          </div>
        ) : open && filteredItems.length === 0 ? (
          <div className="absolute z-50 mt-1 w-full rounded-md border bg-background p-2 shadow-lg ring-1 ring-black ring-opacity-5">
            <p className="text-sm text-muted-foreground">{emptyMessage}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
