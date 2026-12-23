import * as React from "react";
import { cn } from "../lib/cn";

export interface TraceFrame {
  function: string;
  file: string;
  line: number;
  column?: number;
}

export interface TraceProps {
  className?: string;
  error: Error | string;
  frames?: TraceFrame[];
  collapsible?: boolean;
}

export function Trace({ className, error, frames, collapsible = true }: TraceProps) {
  const message = error instanceof Error ? error.message : error;
  const stack = error instanceof Error ? error.stack : undefined;
  const [open, setOpen] = React.useState(true);

  return (
    <div className={cn("rounded-lg border border-destructive bg-destructive/5 p-4 text-sm", className)}>
      <div className="flex items-start gap-2 mb-2">
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-destructive" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <div className="font-medium text-destructive">{message}</div>
      </div>
      {collapsible ? (
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="text-xs font-medium text-muted-foreground hover:text-destructive transition-colors"
        >
          {open ? "スタックトレースを隠す" : "スタックトレースを表示"}
        </button>
      ) : null}
      {open && stack ? (
        <pre className="mt-2 overflow-auto rounded-md border border-input bg-background p-2 font-mono text-xs text-muted-foreground">
          {stack}
        </pre>
      ) : null}
      {open && frames && frames.length > 0 ? (
        <div className="mt-2">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
            フレーム
          </h4>
          <ul className="space-y-1">
            {frames.map((frame, i) => (
              <li key={i} className="flex items-start gap-2 pl-4 border-l border-border">
                <span className="text-xs text-muted-foreground">{frame.function}</span>
                <span className="text-xs font-mono">
                  {frame.file}:{frame.line}{frame.column ? `:${frame.column}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
