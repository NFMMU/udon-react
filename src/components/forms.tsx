import * as React from "react";
import { cn } from "../lib/cn";

const fieldBase =
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

const fieldState = (invalid?: boolean, disabled?: boolean) =>
  cn(
    invalid && "border-2 border-destructive focus-visible:ring-destructive",
    disabled && "bg-muted text-muted-foreground",
  );

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  assistiveText?: string;
  invalid?: boolean;
  invalidText?: string;
  showCount?: boolean;
  maxLength?: number;
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, assistiveText, invalid, invalidText, showCount, maxLength, className, disabled, id, ...props },
  ref,
) {
  const inputId = id ?? React.useId();
  const [count, setCount] = React.useState(String(props.defaultValue ?? props.value ?? "").length);
  return (
    <div className="flex w-full flex-col gap-2">
      {label ? (
        <label htmlFor={inputId} className="text-sm font-medium text-foreground">
          {label}
        </label>
      ) : null}
      <input
        ref={ref}
        id={inputId}
        maxLength={maxLength}
        aria-invalid={invalid || undefined}
        disabled={disabled}
        onChange={(e) => {
          setCount(e.currentTarget.value.length);
          props.onChange?.(e);
        }}
        className={cn(fieldBase, fieldState(invalid, disabled), className)}
        {...props}
      />
      <div className="flex justify-between mt-1 text-sm">
        <span className={cn("text-muted-foreground", invalid && "text-destructive")}>
          {invalid ? invalidText : assistiveText}
        </span>
        {showCount && maxLength ? (
          <span className="text-muted-foreground">
            {count}/{maxLength}
          </span>
        ) : null}
      </div>
    </div>
  );
});

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  assistiveText?: string;
  invalid?: boolean;
  invalidText?: string;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { label, assistiveText, invalid, invalidText, className, disabled, id, ...props },
  ref,
) {
  const areaId = id ?? React.useId();
  return (
    <div className="flex w-full flex-col gap-2">
      {label ? (
        <label htmlFor={areaId} className="text-sm font-medium text-foreground">
          {label}
        </label>
      ) : null}
      <textarea
        ref={ref}
        id={areaId}
        aria-invalid={invalid || undefined}
        disabled={disabled}
        className={cn(fieldBase, fieldState(invalid, disabled), "min-h-[120px] px-3 py-2", className)}
        {...props}
      />
      <span className={cn("mt-1 text-sm text-muted-foreground", invalid && "text-destructive")}>
        {invalid ? invalidText : assistiveText}
      </span>
    </div>
  );
});

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: React.ReactNode;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, className, disabled, ...props },
  ref,
) {
  return (
    <label className={cn("inline-flex cursor-pointer items-center gap-2 text-sm text-foreground", disabled && "cursor-not-allowed opacity-50")}>
      <span className="relative inline-flex size-5 shrink-0">
        <input
          ref={ref}
          type="checkbox"
          className={cn(
            "peer size-5 cursor-pointer appearance-none rounded-md border border-input bg-background shadow-sm text-primary transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            "checked:bg-primary checked:border-primary",
            disabled && "cursor-not-allowed opacity-50",
            className,
          )}
          {...props}
        />
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          className="pointer-events-none absolute inset-0 m-auto h-4 w-4 text-primary-foreground opacity-0 peer-checked:opacity-100"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12l5 5L19 7" />
        </svg>
      </span>
      <span>{label}</span>
    </label>
  );
});

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: React.ReactNode;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { label, className, disabled, ...props },
  ref,
) {
  return (
    <label className={cn("inline-flex cursor-pointer items-center gap-2 text-sm text-foreground", disabled && "cursor-not-allowed opacity-50")}>
      <input
        ref={ref}
        type="radio"
        className={cn(
          "size-5 cursor-pointer appearance-none rounded-full border border-input bg-background shadow-sm text-primary transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "checked:bg-primary checked:border-primary",
          disabled && "cursor-not-allowed opacity-50",
          className,
        )}
        {...props}
      />
      <span>{label}</span>
    </label>
  );
});

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { label, className, disabled, ...props },
  ref,
) {
  return (
    <span className={cn("inline-flex cursor-pointer items-center gap-3", disabled && "cursor-not-allowed opacity-50")}>
      <span className="relative inline-block shrink-0">
        <input
          ref={ref}
          type="checkbox"
          role="switch"
          className={cn(
            "peer h-6 w-11 shrink-0 cursor-pointer rounded-full border border-input bg-background",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            "checked:bg-primary",
            disabled && "cursor-not-allowed opacity-50",
            className,
          )}
          {...props}
        />
        <span
          className={cn(
            "pointer-events-none block size-5 top-[2px] translate-x-[2px] rounded-full bg-background shadow ring-0 transition-transform",
            "peer-checked:translate-x-5",
          )}
        />
      </span>
      {label ? <span className="text-sm text-foreground">{label}</span> : null}
    </span>
  );
});

export interface HintTextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  status?: "default" | "error";
}

export function HintText({ status = "default", className, children, ...props }: HintTextProps) {
  const error = status === "error";
  return (
    <p
      className={cn(
        "flex items-start gap-2 mt-1 text-sm text-muted-foreground",
        error && "text-destructive",
        className,
      )}
      {...props}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="mt-0.5 size-4 shrink-0"
        fill="none"
        stroke={error ? "hsl(var(--destructive))" : "hsl(var(--muted-foreground))"}
        strokeWidth="1.75"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5" strokeLinecap="round" />
        <circle cx="12" cy="7.5" r="0.9" fill={error ? "hsl(var(--destructive))" : "hsl(var(--muted-foreground))"} stroke="none" />
      </svg>
      <span>{children}</span>
    </p>
  );
}

export interface SegmentedControlProps {
  options: string[];
  value: string;
  onChange?: (value: string) => void;
  size?: "md" | "sm";
  disabled?: boolean;
}

export function SegmentedControl({ options, value, onChange, size = "md", disabled }: SegmentedControlProps) {
  return (
    <div
      role="tablist"
      className={cn(
        "inline-flex rounded-md border border-input bg-background p-1 text-sm",
        disabled && "pointer-events-none opacity-50",
      )}
    >
      {options.map((option) => (
        <button
          key={option}
          role="tab"
          type="button"
          aria-selected={option === value}
          disabled={disabled}
          onClick={() => onChange?.(option)}
          className={cn(
            "relative rounded-md px-3 py-1 font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            size === "sm" ? "px-2 text-sm" : "px-4",
            option === value
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-muted-foreground/90",
            disabled && "cursor-not-allowed",
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
