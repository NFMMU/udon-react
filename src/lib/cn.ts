import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export type { ClassValue };

/**
 * Tailwind クラスをマージする。shadcn/ui 風に `tailwind-merge` を使い、
 * 後方のクラスで前方の同一グループ（`px-4` と `px-6` など）を上書きする。
 */
export function cn(...values: ClassValue[]): string {
  return twMerge(clsx(values));
}
