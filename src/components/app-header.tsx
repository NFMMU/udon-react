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
  "inline-flex h-10 items-center rounded-md px-3 text-sm text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-background focus-visible:ring-ring hover:bg-accent hover:text-accent-foreground";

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
    <header className={cn("border-b border-input bg-background text-foreground", className)} {...props}>
      <div className="mx-auto flex h-16 max-w-[1680px] items-center gap-4 px-6 md:px-12">
        <a
          href={href}
          className="inline-flex shrink-0 items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-background focus-visible:ring-ring"
        >
          {icon === null ? null : (
            <span
              aria-hidden
              className="grid size-8 place-items-center rounded-sm bg-primary font-sans text-xs font-bold text-primary-foreground"
            >
              {icon}
            </span>
          )}
          <span className="font-sans text-base font-bold text-foreground">{title}</span>
        </a>

        {items && items.length > 0 ? (
          <nav aria-label="メインメニュー" className="ml-4 hidden items-center gap-1 md:flex">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={item.current ? "page" : undefined}
                className={cn(
                  linkBase,
                  item.current ? "bg-primary font-bold text-primary-foreground" : undefined,
                )}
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
                className="h-10 w-56 rounded-md border border-input bg-transparent px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-background focus-visible:ring-ring"
              />
              <button
                type="submit"
                aria-label="検索"
                className="ml-2 inline-flex size-10 items-center justify-center rounded-md text-muted-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-background focus-visible:ring-ring"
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
                className="inline-flex size-10 cursor-pointer list-none items-center justify-center rounded-md text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-background focus-visible:ring-ring [&::-webkit-details-marker]:hidden"
              >
                <Icon name="メニュー" />
              </summary>
              <nav
                aria-label="メインメニュー"
                className="absolute top-full right-0 z-50 mt-2 w-56 rounded-md border border-input bg-background text-foreground p-2 shadow-md"
              >
                {items.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={item.current ? "page" : undefined}
                    className={cn(
                      "flex h-10 items-center rounded-sm px-3 text-sm hover:bg-accent hover:text-accent-foreground",
                      item.current ? "font-bold text-primary" : undefined,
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
