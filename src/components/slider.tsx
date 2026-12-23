"use client";

import * as React from "react";
import { cn } from "../lib/cn";

export interface SliderProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  step?: number;
  min?: number;
  max?: number;
  disabled?: boolean;
}

export function Slider({
  value,
  defaultValue,
  onValueChange,
  step = 1,
  min = 0,
  max = 100,
  disabled = false,
  className,
  ...props
}: SliderProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue ?? min);
  const currentValue = value !== undefined ? value : internalValue;

  const handleMouseDown = (e: React.MouseEvent) => {
    if (disabled) return;
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const percentage = (e.clientX - rect.left) / rect.width;
    const newValue = Math.min(Math.max(min + percentage * (max - min), min), max);
    setInternalValue(newValue);
    onValueChange?.(newValue);

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const moveRect = e.currentTarget.getBoundingClientRect();
      const movePercentage = (moveEvent.clientX - moveRect.left) / moveRect.width;
      const moveValue = Math.min(
        Math.max(min + movePercentage * (max - min), min),
        max,
      );
      setInternalValue(moveValue);
      onValueChange?.(moveValue);
    };

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    let newValue = currentValue;
    if (e.key === "ArrowLeft") newValue = Math.max(currentValue - step, min);
    if (e.key === "ArrowRight") newValue = Math.min(currentValue + step, max);
    if (e.key === "Home") newValue = min;
    if (e.key === "End") newValue = max;
    if (newValue !== currentValue) {
      e.preventDefault();
      setInternalValue(newValue);
      onValueChange?.(newValue);
    }
  };

  const percentage = ((currentValue - min) / (max - min)) * 100;

  return (
    <div
      onMouseDown={handleMouseDown}
      onKeyDown={handleKeyDown}
      role="slider"
      aria-valuenow={currentValue}
      aria-valuemin={min}
      aria-valuemax={max}
      tabIndex={disabled ? undefined : 0}
      className={cn(
        "relative flex w-full touch-none select-none items-center rounded-full bg-secondary",
        className,
      )}
      {...props}
    >
      <div
        className="flex h-4 w-full overflow-hidden rounded-full bg-primary"
        style={{ transform: `scaleX(${percentage / 100})`, transformOrigin: "left" }}
      />
      <div
        className="relative -left-1 size-4 rounded-full border border-ring bg-background shadow ring-offset-background"
        style={{ left: `${percentage}%` }}
      />
    </div>
  );
}
