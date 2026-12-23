import * as React from "react";
import { cn } from "../lib/cn";

export interface InputOTPProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  disabled?: boolean;
  mask?: boolean;
}

export function InputOTP({
  value,
  onChange,
  length = 6,
  disabled = false,
  mask = false,
  className,
  ...props
}: InputOTPProps) {
  const handleInput = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    if (/^\d$/.test(inputValue) || inputValue === "") {
      const next = value.slice(0, index) + inputValue + value.slice(index + 1);
      onChange(next);
      if (inputValue !== "" && index < length - 1) {
        const nextInput = e.currentTarget.nextElementSibling as HTMLInputElement | null;
        nextInput?.focus();
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    const next = pasted + value.slice(pasted.length);
    onChange(next);
  };

  return (
    <div
      className={cn("flex gap-2", className)}
      {...props}
    >
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          type="text"
          maxLength={1}
          value={mask ? "•" : value[i] ?? ""}
          disabled={disabled}
          onChange={(e) => handleInput(i, e)}
          onPaste={handlePaste}
          onFocus={(e) => e.currentTarget.select()}
          inputMode="numeric"
          className={cn(
            "appearance-none text-center rounded-md border border-input bg-background px-3 py-2 text-sm font-mono text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
            length <= 6 ? "w-10 h-10" : "w-8 h-8",
            className,
          )}
        />
      ))}
    </div>
  );
}
