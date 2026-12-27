"use client";

import * as React from "react";
import { cn } from "../lib/cn";

/**
 * columns / data を渡すだけでレンダリングされるデータテーブル。
 * 行選択 (selectable) と空データ表示を内蔵する。列の配置や見出し文言は
 * 呼び出し側で指定する。静的なセル構成が必要な場合は Table 部品を直接使う。
 */
export interface DataTableProps<T extends Record<string, unknown>> extends React.HTMLAttributes<HTMLDivElement> {
  columns: { key: keyof T; header: string }[];
  data: T[];
  onRowSelect?: (row: T) => void;
  selectable?: boolean;
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  onRowSelect,
  selectable = false,
  className,
  ...props
}: DataTableProps<T>) {
  const [selectedId, setSelectedId] = React.useState<keyof T | null>(null);

  return (
    <div className={cn("w-full overflow-auto", className)}
      {...props}
    >
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b">
            {selectable ? (
              <th className="h-12 px-4 text-left align-middle text-xs font-medium text-muted-foreground border-b border-border/50">
                <input
                  type="checkbox"
                  className="h-4 w-4 shrink-0 rounded border-input bg-background text-primary ring-offset-background"
                  checked={selectedId !== null}
                  onChange={() => setSelectedId(selectedId ? null : data[0]?.[columns[0].key] as keyof T)}
                />
              </th>
            ) : null}
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className="h-12 px-4 text-left align-middle text-xs font-medium text-muted-foreground border-b border-border/50"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&_tr]:last:border-b-0 [&_tr:last-child>td]:border-b-0">
          {data.map((row, rowIndex) => {
            const rowId = row[columns[0].key] as keyof T;
            const isSelected = selectedId === rowId;
            return (
              <tr
                key={rowIndex}
                onClick={() => {
                  if (selectable) {
                    setSelectedId(rowId);
                    onRowSelect?.(row);
                  }
                }}
                className={cn(
                  "border-b hover:bg-muted/50 transition-colors",
                  isSelected && "bg-muted",
                )}
              >
                {selectable ? (
                  <td className="p-4 align-middle border-b border-border/50">
                    <input
                      type="checkbox"
                      className="h-4 w-4 shrink-0 rounded border-input bg-background text-primary ring-offset-background"
                      checked={isSelected}
                      onChange={(e) => {
                        e.stopPropagation();
                        setSelectedId(isSelected ? null : rowId);
                        if (!isSelected) onRowSelect?.(row);
                      }}
                    />
                  </td>
                ) : null}
                {columns.map((col) => (
                  <td
                    key={String(col.key)}
                    className="p-4 align-middle border-b border-border/50"
                  >
                    {String(row[col.key])}
                  </td>
                ))}
              </tr>
            );
          })}
          {data.length === 0 && (
            <tr>
              <td
                colSpan={columns.length + (selectable ? 1 : 0)}
                className="h-24 text-center text-muted-foreground"
              >
                データがありません
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
