import * as React from "react";
import { cn } from "../lib/cn";

const shell =
  "w-full min-w-0 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-background focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

const chevron = (
  <svg
    viewBox="0 0 12 8"
    aria-hidden
    className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 1l5 5 5-5" />
  </svg>
);

export interface DropdownSelectorProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  assistiveText?: string;
  invalid?: boolean;
  invalidText?: string;
  options: { value: string; label: string; disabled?: boolean }[];
}

export const DropdownSelector = React.forwardRef<HTMLSelectElement, DropdownSelectorProps>(
  function DropdownSelector(
    { label, assistiveText, invalid, invalidText, options, className, disabled, id, ...props },
    ref,
  ) {
    const selectId = id ?? React.useId();
    const listId = `${selectId}-list`;
    const [open, setOpen] = React.useState(false);
    const [selected, setSelected] = React.useState<string>(() => {
      const initial = props.value ?? props.defaultValue ?? options[0]?.value ?? "";
      return String(initial);
    });

    React.useEffect(() => {
      if (props.value != null) setSelected(String(props.value));
    }, [props.value]);

    const selectedLabel = options.find((o) => o.value === selected)?.label ?? "";
    const state = invalid
      ? "border-2 border-destructive text-destructive"
      : "border-input";
    const invalidHelper = invalid
      ? "text-destructive"
      : "text-muted-foreground";

    return (
      <div className="flex w-full flex-col gap-1.5">
        {label ? (
          <label htmlFor={selectId} className="text-xs font-medium text-foreground">
            {label}
          </label>
        ) : null}

        {/* モバイル: OS / ブラウザ標準の表示 */}
        <div className="relative md:hidden">
          <select
            ref={ref}
            id={selectId}
            aria-invalid={invalid || undefined}
            disabled={disabled}
            value={selected}
            onChange={(e) => setSelected(e.currentTarget.value)}
            className={cn(
              shell,
              "h-10 appearance-none pr-10",
              state,
              disabled && "bg-muted",
              className,
            )}
            {...props}
          >
            {options.map((o) => (
              <option key={o.value} value={o.value} disabled={o.disabled}>
                {o.label}
              </option>
            ))}
          </select>
          {chevron}
        </div>

        {/* デスクトップ: 独自のリストボックス */}
        <div className="relative hidden md:block">
          <button
            type="button"
            id={selectId}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={listId}
            aria-invalid={invalid || undefined}
            disabled={disabled}
            onClick={() => setOpen((v) => !v)}
            className={cn(
              shell,
              "relative h-10 cursor-pointer pl-3 pr-10 text-left",
              disabled && "bg-muted",
              className,
            )}
          >
            {selectedLabel}
            {chevron}
          </button>
          {open ? (
            <ul
              id={listId}
              role="listbox"
              className="absolute z-50 mt-1 max-h-60 w-full overflow-y-auto rounded-md border border-input bg-background text-foreground shadow-md p-1"
            >
              {options.map((o) => (
                <li key={o.value} role="option" aria-selected={o.value === selected}>
                  <button
                    type="button"
                    disabled={o.disabled}
                    onClick={() => {
                      setSelected(o.value);
                      setOpen(false);
                    }}
                    className={cn(
                      "block w-full cursor-pointer rounded-sm px-3 py-2 text-sm text-left text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring",
                      o.value === selected ? "bg-accent text-accent-foreground" : "hover:bg-accent/50",
                      o.disabled && "cursor-not-allowed text-muted-foreground opacity-50",
                    )}
                  >
                    {o.label}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <span className={cn("text-sm", invalidHelper)}>
          {invalid ? invalidText : assistiveText}
        </span>
      </div>
    );
  },
);

export interface MultiSelectProps {
  label?: string;
  values: string[];
  options: string[];
  onChange?: (values: string[]) => void;
  disabled?: boolean;
  assistiveText?: string;
}

export function MultiSelect({ label, values, options, onChange, disabled, assistiveText }: MultiSelectProps) {
  const listId = React.useId();
  const toggle = (value: string) => {
    onChange?.(values.includes(value) ? values.filter((v) => v !== value) : [...values, value]);
  };
  return (
    <div className="flex w-full flex-col gap-2">
      {label ? (
        <span className="text-sm font-medium text-foreground">{label}</span>
      ) : null}
      <div
        className={cn(
          "flex min-h-[40px] flex-wrap items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors",
          disabled
            ? "border-input bg-muted text-muted-foreground cursor-not-allowed"
            : "border-input bg-background text-foreground",
        )}
        aria-labelledby={listId}
      >
        {values.length === 0 ? (
          <span className="text-sm text-muted-foreground">選択してください</span>
        ) : (
          values.map((v) => (
            <span
              key={v}
              className="inline-flex items-center gap-1 rounded-full bg-accent px-1.5 py-0.5 text-sm text-accent-foreground"
            >
              {v}
              {!disabled ? (
                <button
                  type="button"
                  aria-label={`${v} を外す`}
                  onClick={() => toggle(v)}
                  className="ml-1 inline-flex size-3.5 items-center justify-center rounded-full text-accent-foreground hover:bg-accent/80"
                >
                  ×
                </button>
              ) : null}
            </span>
          ))
        )}
      </div>
      <ul id={listId} className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <li key={o}>
            <button
              type="button"
              disabled={disabled}
              aria-pressed={values.includes(o)}
              onClick={() => toggle(o)}
              className={cn(
                "inline-flex cursor-pointer items-center justify-center rounded-full border border-input px-3 py-1 text-sm text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-background focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
                values.includes(o)
                  ? "bg-primary text-primary-foreground border-primary"
                  : "hover:bg-accent hover:text-accent-foreground",
                disabled && "text-muted-foreground",
              )}
            >
              {o}
            </button>
          </li>
        ))}
      </ul>
      {assistiveText ? <span className="text-sm text-muted-foreground">{assistiveText}</span> : null}
    </div>
  );
}
