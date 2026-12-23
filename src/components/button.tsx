import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const button = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ring-offset-background",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "text-primary hover:bg-accent hover:text-accent-foreground",
        danger: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      },
      size: {
        md: "h-10 px-4",
        sm: "h-9 px-3 text-xs",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof button> {
  /** 処理中であることを示し、操作を止める。 */
  loading?: boolean;
  /** 処理中に表示する文言。既定は children。 */
  loadingLabel?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      loading = false,
      loadingLabel,
      children,
      disabled,
      className,
      type = "button",
      ...props
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        disabled={loading || disabled}
        aria-busy={loading || undefined}
        className={cn(button({ variant, size, className }))}
        {...props}
      >
        {loading ? (
          <span
            aria-hidden
            className={cn(
              "animate-spin rounded-full border-2 border-current border-t-transparent size-5 motion-reduce:animate-none",
            )}
          />
        ) : null}
        <span>{loading ? (loadingLabel ?? children) : children}</span>
      </button>
    );
  },
);

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  active?: boolean;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton({ label, active = false, className, type = "button", ...props }, ref) {
    return (
      <button
        ref={ref}
        type={type}
        aria-label={label}
        aria-pressed={active}
        className={cn(
          "inline-flex size-10 shrink-0 items-center justify-center rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ring-offset-background",
          active ? "bg-primary text-primary-foreground" : "text-muted-foreground bg-muted hover:bg-muted/80",
          "disabled:bg-muted disabled:text-muted-foreground",
          className,
        )}
        {...props}
      />
    );
  },
);

export interface ClickableProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const Clickable = React.forwardRef<HTMLButtonElement, ClickableProps>(
  function Clickable({ className, type = "button", ...props }, ref) {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 cursor-pointer transition-colors",
          "hover:text-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background",
          "disabled:text-muted-foreground disabled:no-underline disabled:pointer-events-none disabled:opacity-50",
          className,
        )}
        {...props}
      />
    );
  },
);

export interface FocusRingProps extends React.HTMLAttributes<HTMLSpanElement> {}

/** フォーカス中の要素を包むための輪。キーボード操作の視認性を揃える。 */
export function FocusRing({ className, children, ...props }: FocusRingProps) {
  return (
    <span
      className={cn("inline-flex rounded-md outline outline-2 outline-offset-2 outline-[hsl(var(--primary))]", className)}
      {...props}
    >
      {children}
    </span>
  );
}
