"use client";

import * as React from "react";
import { cn } from "../lib/cn";

export interface ToggleProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

export function Toggle({
  pressed,
  defaultPressed = false,
  onPressedChange,
  className,
  ...props
}: ToggleProps) {
  const [internalPressed, setInternalPressed] = React.useState(defaultPressed);
  const currentPressed = pressed !== undefined ? pressed : internalPressed;

  const handleClick = () => {
    const next = !currentPressed;
    setInternalPressed(next);
    onPressedChange?.(next);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={currentPressed}
      className={cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 px-3 py-1.5",
        currentPressed
          ? "bg-primary text-primary-foreground shadow-sm"
          : "text-foreground hover:bg-accent hover:text-accent-foreground",
        className,
      )}
      {...props}
    />
  );
}
