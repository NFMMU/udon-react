import * as React from "react";
import { cn } from "../lib/cn";

const shell =
  "w-full rounded-[var(--udon-radius-md)] border bg-[var(--udon-panel)] text-base text-[var(--udon-muted)] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--udon-primary)] focus-visible:ring-offset-1";

const chevron = (
  <svg
    viewBox="0 0 12 8"
    aria-hidden
    className="pointer-events-none absolute right-4 top-1/2 size-3 -translate-y-1/2 text-[var(--udon-text)]"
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
    const state = invalid ? "border-2 border-[var(--udon-accent)]" : "border-[var(--udon-line-strong)]";

    return (
      <div className="flex w-full flex-col gap-1">
        {label ? (
          <label htmlFor={selectId} className="text-xs text-[var(--udon-muted)]">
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
            className={cn(shell, "h-12 appearance-none px-4 pr-10", state, className)}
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
              "relative h-12 cursor-pointer px-4 pr-10 text-left",
              state,
              disabled && "cursor-not-allowed",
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
              className="absolute z-10 mt-1 max-h-60 w-full overflow-y-auto rounded-[var(--udon-radius-md)] border border-[var(--udon-line-strong)] bg-white p-1"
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
                      "block w-full cursor-pointer rounded-[var(--udon-radius-sm)] px-3 py-2 text-left text-base",
                      o.value === selected
                        ? "bg-[var(--udon-secondary)] text-[var(--udon-text)]"
                        : "text-[var(--udon-text)] hover:bg-[var(--udon-panel)]",
                      o.disabled && "cursor-not-allowed text-[var(--udon-muted)]",
                    )}
                  >
                    {o.label}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <span className={cn("text-xs", invalid ? "text-[var(--udon-accent)]" : "text-[var(--udon-muted)]")}>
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
      {label ? <span className="text-xs text-[var(--udon-muted)]">{label}</span> : null}
      <div
        className={cn(
          "flex min-h-[52px] flex-wrap items-center gap-2 rounded-[var(--udon-radius-md)] border px-3 py-2",
          disabled
            ? "border-[var(--udon-line)] bg-[var(--udon-panel)]"
            : "border-[var(--udon-line-strong)] bg-[var(--udon-surface)]",
        )}
        aria-labelledby={listId}
      >
        {values.length === 0 ? (
          <span className="text-sm text-[var(--udon-muted)]">選択してください</span>
        ) : (
          values.map((v) => (
            <span
              key={v}
              className="inline-flex h-7 items-center gap-2 rounded-[6px] bg-[var(--udon-line)] px-3 text-xs text-[var(--udon-muted)]"
            >
              {v}
              {!disabled ? (
                <button
                  type="button"
                  aria-label={`${v} を外す`}
                  onClick={() => toggle(v)}
                  className="cursor-pointer text-[var(--udon-muted)]"
                >
                  ×
                </button>
              ) : null}
            </span>
          ))
        )}
      </div>
      <ul id={listId} className="flex flex-wrap gap-2">
        {options.map((o) => (
          <li key={o}>
            <button
              type="button"
              disabled={disabled}
              aria-pressed={values.includes(o)}
              onClick={() => toggle(o)}
              className={cn(
                "cursor-pointer rounded-full border px-3 py-1 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--udon-accent)]",
                values.includes(o)
                  ? "border-[var(--udon-primary)] bg-[var(--udon-primary)] text-white"
                  : "border-[var(--udon-line-strong)] text-[var(--udon-text)] hover:bg-[var(--udon-panel)]",
                disabled && "cursor-not-allowed",
              )}
            >
              {o}
            </button>
          </li>
        ))}
      </ul>
      {assistiveText ? <span className="text-xs text-[var(--udon-muted)]">{assistiveText}</span> : null}
    </div>
  );
}