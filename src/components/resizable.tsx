"use client";

import * as React from "react";
import { cn } from "../lib/cn";

export interface ResizableProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultSize?: number;
  size?: number;
  min?: number;
  max?: number;
  onSizeChange?: (size: number) => void;
  children: React.ReactNode;
}

export function Resizable({
  defaultSize = 50,
  size,
  min = 0,
  max = 100,
  onSizeChange,
  children,
  className,
  ...props
}: ResizableProps) {
  const [internalSize, setInternalSize] = React.useState(defaultSize);
  const currentSize = size !== undefined ? size : internalSize;

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startSize = currentSize;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const delta = moveEvent.clientX - startX;
      let next = startSize + delta;
      next = Math.min(Math.max(next, min), max);
      setInternalSize(next);
      onSizeChange?.(next);
    };

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      {...props}
    >
      <div
        className="flex h-full w-full"
        style={{ width: `${currentSize}%` }}
      >
        {children}
      </div>
      <div
        onMouseDown={handleMouseDown}
        className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-2 cursor-ew-resize select-none"
      />
    </div>
  );
}

export interface ResizablePanelProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultSize?: number;
  size?: number;
  min?: number;
  max?: number;
  onSizeChange?: (size: number) => void;
}

export function ResizablePanel({
  defaultSize = 50,
  size,
  min = 0,
  max = 100,
  onSizeChange,
  className,
  ...props
}: ResizablePanelProps) {
  const [internalSize, setInternalSize] = React.useState(defaultSize);
  const currentSize = size !== undefined ? size : internalSize;

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startSize = currentSize;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const delta = moveEvent.clientX - startX;
      let next = startSize + delta;
      next = Math.min(Math.max(next, min), max);
      setInternalSize(next);
      onSizeChange?.(next);
    };

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  return (
    <div
      onMouseDown={handleMouseDown}
      className={cn(
        "relative overflow-hidden flex h-full w-full cursor-ew-resize select-none",
        className,
      )}
      style={{ width: `${currentSize}%` }}
      {...props}
    />
  );
}

export interface ResizableHandleProps extends React.HTMLAttributes<HTMLDivElement> {}

export function ResizableHandle({ className, ...props }: ResizableHandleProps) {
  return (
    <div
      className={cn(
        "absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-2 cursor-ew-resize select-none bg-muted/50 hover:bg-muted",
        className,
      )}
      {...props}
    />
  );
}
