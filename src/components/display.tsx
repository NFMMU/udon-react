import * as React from "react";
import { cn } from "../lib/cn";

export interface TagItemProps extends React.HTMLAttributes<HTMLSpanElement> {
  active?: boolean;
  size?: "md" | "sm";
  onRemove?: () => void;
  removeLabel?: string;
}

export function TagItem({
  active,
  size = "md",
  onRemove,
  removeLabel = "外す",
  className,
  children,
  ...props
}: TagItemProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-sm font-medium transition-colors",
        active
          ? "bg-primary text-primary-foreground"
          : "bg-secondary text-secondary-foreground hover:bg-secondary/90",
        className,
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      {onRemove ? (
        <button
          type="button"
          aria-label={removeLabel}
          onClick={onRemove}
          className="inline-flex size-4 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-2.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      ) : null}
    </span>
  );
}

export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  selectable?: boolean;
  title?: React.ReactNode;
  description?: React.ReactNode;
  meta?: React.ReactNode;
}

export function Card({
  selectable,
  title,
  description,
  meta,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-input bg-background text-foreground shadow-sm p-6 transition-colors",
        selectable
          ? "cursor-pointer border-2 border-primary hover:bg-accent/5"
          : "hover:bg-muted/50",
        className,
      )}
      {...props}
    >
      {title ? (
        <h3 className="font-heading text-lg font-bold text-foreground">
          {title}
        </h3>
      ) : null}
      {description ? (
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      ) : null}
      {children}
      {meta ? (
        <p className="mt-4 text-sm text-muted-foreground">{meta}</p>
      ) : null}
    </div>
  );
}

export interface ListItemProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  selected?: boolean;
}

export const ListItem = React.forwardRef<HTMLButtonElement, ListItemProps>(
  function ListItem(
    { title, description, selected, className, type = "button", ...props },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        aria-current={selected || undefined}
        className={cn(
          "flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm text-foreground transition-colors",
          selected ? "bg-muted" : "hover:bg-muted/50",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className,
        )}
        {...props}
      >
        <span
          className="size-9 shrink-0 rounded-full bg-secondary text-secondary-foreground"
          aria-hidden
        />
        <span className="min-w-0 flex-1">
          <span className="block truncate font-medium text-foreground">{title}</span>
          {description ? (
            <span className="block truncate text-sm text-muted-foreground">{description}</span>
          ) : null}
        </span>
        <span aria-hidden className="text-muted-foreground">›</span>
      </button>
    );
  },
);

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: string;
  size?: "md" | "sm";
  badge?: boolean;
}

export function Avatar({ name, size = "md", badge, className, ...props }: AvatarProps) {
  const initial = name.trim().slice(0, 1);
  return (
    <span className={cn("relative inline-flex", className)} {...props}>
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-full bg-secondary text-secondary-foreground font-medium",
          size === "sm" ? "size-8 text-xs" : "size-10 text-sm",
        )}
        aria-hidden
      >
        {initial}
      </span>
      <span className="sr-only">{name}</span>
      {badge ? (
        <span
          className="absolute right-0 bottom-0 size-4 rounded-full border-2 border-background bg-success"
          aria-hidden
        />
      ) : null}
    </span>
  );
}

export interface BreadcrumbProps {
  items: { label: string; href?: string }[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="パンくず" className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
      {items.map((item, i) => (
        <li key={`${item.label}-${i}`} className="flex items-center gap-1">
          {item.href ? (
            <a href={item.href} className="underline-offset-4 hover:underline">
              {item.label}
            </a>
          ) : (
            <span className={cn(i === items.length - 1 && "font-medium text-foreground")}>
              {item.label}
            </span>
          )}
          {i < items.length - 1 ? <span aria-hidden>›</span> : null}
        </li>
      ))}
    </nav>
  );
}

export interface TooltipProps {
  label: string;
  children: React.ReactNode;
}

export function Tooltip({ label, children }: TooltipProps) {
  const id = React.useId();
  const [suppressed, setSuppressed] = React.useState(false);

  // フォーカス中に Escape を押すと非表示にし、次のフォーカス時には再表示できるようにする
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setSuppressed(true);
    }
  };

  return (
    <span
      className="relative inline-flex group"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setSuppressed(false)}
    >
      <span
        aria-describedby={id}
        onFocus={() => setSuppressed(false)}
        onBlur={() => setSuppressed(false)}
      >
        {children}
      </span>
      <span
        role="tooltip"
        id={id}
        className={cn(
          "absolute z-50 bottom-full left-1/2 -translate-x-1/2 invisible whitespace-nowrap rounded-md border border-input bg-popover text-popover-foreground px-3 py-1.5 text-sm opacity-0 transition-opacity duration-100",
          !suppressed &&
            "group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 hover:visible hover:opacity-100",
        )}
      >
        {label}
      </span>
    </span>
  );
}

export interface TextEllipsisProps extends React.HTMLAttributes<HTMLParagraphElement> {
  lines?: 1 | 2 | 3;
}

export function TextEllipsis({
  lines = 1,
  className,
  children,
  ...props
}: TextEllipsisProps) {
  return (
    <p
      className={cn("overflow-hidden text-sm text-foreground", className)}
      style={
        lines === 1
          ? { whiteSpace: "nowrap", textOverflow: "ellipsis" }
          : {
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: lines,
            }
      }
      {...props}
    >
      {children}
    </p>
  );
}

export interface CarouselProps {
  items: React.ReactNode[];
  label?: string;
}

export function Carousel({ items, label = "カルーセル" }: CarouselProps) {
  const count = items.length;
  const [index, setIndex] = React.useState(0);
  const go = (next: number) => setIndex(Math.max(0, Math.min(count - 1, next)));

  const arrow =
    "inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-input bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";

  return (
    <div role="region" aria-label={label} className="w-full">
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="前の項目"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          className={arrow}
        >
          ‹
        </button>
        <div className="min-w-0 flex-1 overflow-hidden">
          <div
            className="flex transition-transform duration-300"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {items.map((item, i) => (
              <div key={i} className="w-full shrink-0 px-1">
                <div className="rounded-lg bg-muted p-4">{item}</div>
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          aria-label="次の項目"
          onClick={() => go(index + 1)}
          disabled={index === count - 1}
          className={arrow}
        >
          ›
        </button>
      </div>
      <div className="mt-3 flex justify-center gap-1.5">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${i + 1} 番目`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              "h-1.5 w-4 cursor-pointer rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              i === index ? "bg-primary" : "bg-input",
            )}
          />
        ))}
      </div>
    </div>
  );
}
