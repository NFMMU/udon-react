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
  const safeStep = step && Number.isFinite(step) ? Math.abs(step) : 1;
  const sliderRef = React.useRef<HTMLDivElement>(null);
  const [internalValue, setInternalValue] = React.useState(defaultValue ?? min);
  const currentValue = value !== undefined ? value : internalValue;

  const decimalPlaces = (n: number) => {
    const s = String(n);
    // 指数表記（2.5e-7 など）を考慮して、必要な小数桁数を仮数と指数から求める
    if (/[eE]/.test(s)) {
      const [mantissa, exponent] = s.split(/[eE]/);
      const exp = Number(exponent);
      const mDecimals = mantissa.includes(".") ? mantissa.split(".")[1].length : 0;
      return Math.max(0, mDecimals - exp);
    }
    const i = s.indexOf(".");
    return i < 0 ? 0 : s.length - i - 1;
  };
  const precision = Math.max(decimalPlaces(safeStep), decimalPlaces(min));
  const roundToPrecision = (v: number) => {
    if (precision === 0) return v;
    const scale = 10 ** precision;
    return Math.round(v * scale) / scale;
  };

  const snapValue = (value: number) => {
    // max 以下の最大の刻み値を返す（ネイティブ range 入力と同じ規則）。
    // ポインター・End・矢印キーのすべてでこの関数を通すことで選択規則を一致させる。
    const steps = Math.floor((value - min) / safeStep);
    let snapped = min + steps * safeStep;
    snapped = roundToPrecision(snapped);
    if (snapped > max) {
      return Math.max(snapped - safeStep, min);
    }
    return Math.max(snapped, min);
  };

  // 値を [min, max] にクランプする。トラック外へのドラッグも End キー等と同じ規則で扱うために使用する。
  const clampValue = (v: number) => Math.max(min, Math.min(max, v));

  const handleMouseDown = (e: React.MouseEvent) => {
    if (disabled) return;
    e.preventDefault();
    (e.currentTarget as HTMLElement).focus();
    const rect = e.currentTarget.getBoundingClientRect();
    const percentage = (e.clientX - rect.left) / rect.width;
    const newValue = snapValue(clampValue(min + percentage * (max - min)));
    setInternalValue(newValue);
    onValueChange?.(newValue);

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (disabled) return;
      const currentRect = sliderRef.current?.getBoundingClientRect() ?? rect;
      const movePercentage = (moveEvent.clientX - currentRect.left) / currentRect.width;
      const moveValue = snapValue(clampValue(min + movePercentage * (max - min)));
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
    if (e.key === "ArrowLeft") newValue = snapValue(roundToPrecision(currentValue - safeStep));
    if (e.key === "ArrowRight") newValue = snapValue(roundToPrecision(currentValue + safeStep));
    if (e.key === "Home") newValue = min;
    if (e.key === "End") newValue = snapValue(max);
    if (newValue !== currentValue) {
      e.preventDefault();
      setInternalValue(newValue);
      onValueChange?.(newValue);
    }
  };

  const percentage = ((currentValue - min) / (max - min)) * 100;

  return (
    <div
      ref={sliderRef}
      onMouseDown={handleMouseDown}
      onKeyDown={handleKeyDown}
      role="slider"
      aria-valuenow={currentValue}
      aria-valuemin={min}
      aria-valuemax={max}
      tabIndex={disabled ? undefined : 0}
      className={cn(
        "relative flex w-full touch-none select-none items-center rounded-full bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className,
      )}
      {...props}
    >
      <div
        className="flex h-4 w-full overflow-hidden rounded-full bg-primary"
        style={{ transform: `scaleX(${percentage / 100})`, transformOrigin: "left" }}
      />
      <div
        className="relative -left-2 size-4 rounded-full border border-ring bg-background shadow ring-offset-background"
        style={{ left: `${percentage}%` }}
      />
    </div>
  );
}
