import * as React from "react";
import { cn } from "../lib/cn";

/**
 * shadcn/ui のプリミティブなテーブル部品。
 * TableCaption / TableHeader / TableBody / TableRow / TableHead / TableCell を
 * 組み合わせて自由に構成する。データ行のレンダリングは呼び出し側で行う。
 * 行単位の選択や空データ表示が必要な場合は DataTable を使う。
 */
export interface TableProps extends React.HTMLAttributes<HTMLTableElement> {}

export function Table({ className, ...props }: TableProps) {
  return (
    <div className={cn("w-full overflow-auto", className)}>
      <table
        className="w-full caption-bottom text-sm"
        {...props}
      />
    </div>
  );
}

export interface TableCaptionProps extends React.HTMLAttributes<HTMLTableCaptionElement> {}

export function TableCaption({ className, ...props }: TableCaptionProps) {
  return (
    <caption
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export interface TableHeaderProps extends React.HTMLAttributes<HTMLTableSectionElement> {}

export function TableHeader({ className, ...props }: TableHeaderProps) {
  return (
    <thead
      className={cn(className)}
      {...props}
    />
  );
}

export interface TableBodyProps extends React.HTMLAttributes<HTMLTableSectionElement> {}

export function TableBody({ className, ...props }: TableBodyProps) {
  return (
    <tbody
      className={cn(
        "[&_tr]:last:border-b-0 [&_tr:last-child>td]:border-b-0 [&_tr:last-child>th]:border-b-0",
        className,
      )}
      {...props}
    />
  );
}

export interface TableFooterProps extends React.HTMLAttributes<HTMLTableSectionElement> {}

export function TableFooter({ className, ...props }: TableFooterProps) {
  return (
    <tfoot
      className={cn(
        "[&_tr]:border-b-0 [&_tr>td]:border-b-0 [&_tr>th]:border-b-0",
        className,
      )}
      {...props}
    />
  );
}

export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {}

export function TableRow({ className, ...props }: TableRowProps) {
  return (
    <tr
      className={cn(
        "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
        className,
      )}
      {...props}
    />
  );
}

export interface TableHeadProps extends React.HTMLAttributes<HTMLTableCellElement> {}

export function TableHead({ className, ...props }: TableHeadProps) {
  return (
    <th
      className={cn(
        "h-4 px-4 text-left align-middle font-medium text-muted-foreground border-b border-border/50 [&:has([role=checkbox])]:pr-0",
        className,
      )}
      {...props}
    />
  );
}

export interface TableCellProps extends React.HTMLAttributes<HTMLTableCellElement> {}

export function TableCell({ className, ...props }: TableCellProps) {
  return (
    <td
      className={cn("p-4 align-middle border-b border-border/50 [&:has([role=checkbox])]:pr-0", className)}
      {...props}
    />
  );
}
