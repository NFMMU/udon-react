import * as React from "react";
import { cn } from "../lib/cn";
import { Icon } from "./icon";

export interface AppHeaderItem {
  label: string;
  href: string;
  current?: boolean;
}

export interface AppHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** サイト名。 */
  title: string;
  /** サイト名のリンク先。既定は "/"。 */
  href?: string;
  /** サイト名の左に置くマーク。既定は `null`（非表示）。 */
  icon?: React.ReactNode;
  /** メインメニューの項目。 */
  items?: AppHeaderItem[];
  /** 検索欄のヒント。検索欄を出すかどうかの判定にも使う。 */
  searchPlaceholder?: string;
  /** 検索の送信時に呼ばれる。 */
  onSearch?: (value: string) => void;
  /** 検索欄の右に置く操作。 */
  actions?: React.ReactNode;
}

const linkBase =
  "inline-flex h-10 items-center rounded-[var(--udon-radius-md)] px-3 text-sm transition-colors " +
  "hover:bg-[var(--udon-panel)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--udon-accent)]";

/** 画面上部の共通ヘッダー。サイト名・メインメニュー・検索を 1 行に収める。 */
export function AppHeader({
  title,
  href = "/",
  icon = null,
  items,
  searchPlaceholder,
  onSearch,
  actions,
  className,
  ...props
}: AppHeaderProps) {
  const showSearch = Boolean(searchPlaceholder || onSearch);
  return (
    <header
      className={cn("border-b border-[var(--udon-line)] bg-[var(--udon-bg)]", className)}
      {...props}
    >
      <div className="mx-auto flex h-16 max-w-[1680px] items-center gap-4 px-6 md:px-12">
        <a
          href={href}
          className="inline-flex shrink-0 items-center gap-2 rounded-[var(--udon-radius-sm)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--udon-accent)]"
        >
          {icon === null ? null : (
            <span
              aria-hidden
              className="grid size-8 place-items-center rounded-[var(--udon-radius-sm)] bg-[var(--udon-primary)] font-[var(--udon-font-heading)] text-sm font-bold text-white"
            >
              {icon}
            </span>
          )}
          <span className="font-[var(--udon-font-heading)] text-base font-bold text-[var(--udon-text)]">{title}</span>
        </a>

        {items && items.length > 0 ? (
          <nav aria-label="メインメニュー" className="ml-4 hidden items-center gap-1 md:flex">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={item.current ? "page" : undefined}
                className={cn(linkBase, item.current ? "font-bold text-[var(--udon-primary)]" : "text-[var(--udon-text)]")}
              >
                {item.label}
              </a>
            ))}
          </nav>
        ) : null}

        <div className="ml-auto flex items-center gap-2">
          {showSearch ? (
            <form
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                const value = String(new FormData(event.currentTarget).get("q") ?? "");
                onSearch?.(value);
              }}
              className="hidden items-center sm:flex"
            >
              <input
                type="search"
                name="q"
                aria-label={searchPlaceholder ?? "検索"}
                placeholder={searchPlaceholder ?? "検索"}
                className="h-10 w-56 rounded-[var(--udon-radius-md)] border border-[var(--udon-line-strong)] bg-transparent px-3 text-sm text-[var(--udon-text)] placeholder:text-[var(--udon-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--udon-primary)]"
              />
              <button
                type="submit"
                aria-label="検索"
                className="ml-2 inline-flex size-10 items-center justify-center rounded-[var(--udon-radius-md)] text-[var(--udon-muted)] hover:bg-[var(--udon-panel)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--udon-accent)]"
              >
                <Icon name="検索" />
              </button>
            </form>
          ) : null}

          {actions}

          {items && items.length > 0 ? (
            <details className="relative md:hidden">
              <summary
                aria-label="メニュー"
                className="inline-flex size-10 cursor-pointer list-none items-center justify-center rounded-[var(--udon-radius-md)] text-[var(--udon-text)] hover:bg-[var(--udon-panel)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--udon-accent)] [&::-webkit-details-marker]:hidden"
              >
                <Icon name="メニュー" />
              </summary>
              <nav
                aria-label="メインメニュー"
                className="absolute top-full right-0 z-50 mt-2 w-56 rounded-[var(--udon-radius-md)] border border-[var(--udon-line-strong)] bg-[var(--udon-bg)] p-2"
              >
                {items.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={item.current ? "page" : undefined}
                    className={cn(
                      "flex h-10 items-center rounded-[var(--udon-radius-sm)] px-3 text-sm hover:bg-[var(--udon-panel)]",
                      item.current ? "font-bold text-[var(--udon-primary)]" : "text-[var(--udon-text)]",
                    )}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </details>
          ) : null}
        </div>
      </div>
    </header>
  );
}