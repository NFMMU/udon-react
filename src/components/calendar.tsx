"use client";

import * as React from "react";
import { cn } from "../lib/cn";

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

export interface CalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  value?: Date;
  defaultValue?: Date;
  onValueChange?: (date: Date | null) => void;
  disabled?: boolean;
}

export function Calendar({
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  className,
  ...props
}: CalendarProps) {
  const [selected, setSelected] = React.useState(defaultValue ?? null);
  const [viewDate, setViewDate] = React.useState(defaultValue ?? new Date());
  const currentValue = value !== undefined ? value : selected;

  // 制御プロパティ `value` が変わったら表示月を追従させる。
  // Date オブジェクトの参照ではなく日付の値で比較し、実際に選択日が変わった場合だけ同期する。
  React.useEffect(() => {
    if (value !== undefined && value !== null) {
      const sameDay =
        viewDate.getFullYear() === value.getFullYear() &&
        viewDate.getMonth() === value.getMonth() &&
        viewDate.getDate() === value.getDate();
      if (!sameDay) {
        setViewDate(value);
      }
    }
  }, [value, viewDate]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startOffset = firstDay.getDay();
  const totalDays = lastDay.getDate();

  const days: (Date | null)[] = [];
  for (let i = 0; i < startOffset; i++) {
    days.push(null);
  }
  for (let d = 1; d <= totalDays; d++) {
    days.push(new Date(year, month, d));
  }

  const isSameDay = (d1: Date, d2: Date) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

  const isSelected = (d: Date) => currentValue && isSameDay(d, currentValue);
  const isToday = (d: Date) => isSameDay(d, new Date());

  const handleDayClick = (d: Date) => {
    if (disabled) return;
    setSelected(d);
    onValueChange?.(d);
  };

  const handlePrev = () => {
    setViewDate(new Date(year, month - 1, 1));
  };
  const handleNext = () => {
    setViewDate(new Date(year, month + 1, 1));
  };

  return (
    <div
      className={cn("w-[320px] p-2", className)}
      {...props}
    >
      <div className="flex items-center justify-between mb-2">
        <button
          type="button"
          onClick={handlePrev}
          disabled={disabled}
          aria-label="前の月"
          className="rounded-md p-1 text-muted-foreground transition-colors disabled:opacity-50 hover:bg-accent"
        >
          <span className="sr-only">前の月</span>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <span className="text-sm font-medium text-foreground">
          {year}年{month + 1}月
        </span>
        <button
          type="button"
          onClick={handleNext}
          disabled={disabled}
          aria-label="次の月"
          className="rounded-md p-1 text-muted-foreground transition-colors disabled:opacity-50 hover:bg-accent"
        >
          <span className="sr-only">次の月</span>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      <div className="grid w-full grid-cols-7 text-center text-xs font-semibold text-muted-foreground">
        {WEEKDAYS.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>
      <div className="grid w-full grid-cols-7 gap-1">
        {days.map((d, i) => (
          <div
            key={i}
            tabIndex={d ? 0 : -1}
            onClick={() => d && handleDayClick(d)}
            onKeyDown={(e) => {
              if (!d || disabled) return;
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleDayClick(d);
              }
            }}
            role="gridcell"
            aria-selected={d ? !!isSelected(d) : undefined}
            aria-disabled={disabled || undefined}
            data-disabled={disabled || undefined}
            aria-label={d ? d.toLocaleDateString() : undefined}
            className={cn(
              "h-9 w-9 rounded-md flex items-center justify-center text-sm transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50",
              d && isSelected(d) && "bg-primary text-primary-foreground",
              d && isToday(d) && "ring-1 ring-ring",
              !d && "opacity-25",
              disabled && "opacity-50 cursor-not-allowed",
            )}
          >
            {d ? d.getDate() : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export interface DatePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  value?: Date;
  defaultValue?: Date;
  onValueChange?: (date: Date | null) => void;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  invalid?: boolean;
  invalidText?: string;
}

export function DatePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = "日付を選択",
  disabled = false,
  required = false,
  invalid = false,
  invalidText,
  className,
  ...props
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState(defaultValue ?? null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const currentValue = value !== undefined ? value : selected;

  // カレンダーを開いている間は、外部クリックと Escape で閉じる
  React.useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        // Escape で閉じた後、開く操作を行ったトリガー要素へフォーカスを戻す。
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const formatted = currentValue
    ? `${currentValue.getFullYear()}年${currentValue.getMonth() + 1}月${currentValue.getDate()}日`
    : "";

  const handleChange = (date: Date | null) => {
    setSelected(date);
    onValueChange?.(date);
    setOpen(false);
  };

  const fieldBase =
    "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div ref={containerRef} className={cn("relative", className)}
      {...props}
    >
      <div className="flex items-center gap-2">
        <input
          type="text"
          readOnly
          placeholder={placeholder}
          value={formatted}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          required={required}
          onClick={() => setOpen(!open)}
          className={cn(fieldBase, invalid && "border-2 border-destructive focus-visible:ring-destructive")}
        />
        <button
          type="button"
          ref={triggerRef}
          onClick={(e) => {
            e.stopPropagation();
            setOpen(!open);
          }}
          disabled={disabled}
          aria-label="カレンダーを開く"
          className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors disabled:opacity-50 hover:bg-accent"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        </button>
      </div>
      {invalid && invalidText ? (
        <span className="mt-1 text-xs text-destructive">{invalidText}</span>
      ) : null}
      {open ? (
        <div className="absolute z-50 mt-1 w-[320px] border rounded-md border-input bg-background shadow-lg p-2 ring-1 ring-black ring-opacity-5">
          <Calendar
            value={currentValue ?? undefined}
            onValueChange={handleChange}
            disabled={disabled}
          />
        </div>
      ) : null}
    </div>
  );
}
