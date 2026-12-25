"use client";

import * as React from "react";
import { cn } from "../lib/cn";

export interface SliderProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  step?: number;
  min?: number;
  max?: number;
  disabled?: boolean;
}

// 必要な小数桁数を求める。指数表記（2.5e-7 など）も考慮する。
export const decimalPlaces = (n: number): number => {
  const s = String(n);
  if (/[eE]/.test(s)) {
    const [mantissa, exponent] = s.split(/[eE]/);
    const exp = Number(exponent);
    const mDecimals = mantissa.includes(".") ? mantissa.split(".")[1].length : 0;
    return Math.max(0, mDecimals - exp);
  }
  const i = s.indexOf(".");
  return i < 0 ? 0 : s.length - i - 1;
};

// 値を [min, max] にクランプする。
export const clampValue = (v: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, v));

// 値を指定された精度で丸める。小数刻みの計算で浮動小数点誤差を防ぐために使用する。
export const roundToPrecision = (v: number, step: number, min: number): number => {
  const safeStep = step && Number.isFinite(step) ? Math.abs(step) : 1;
  const precision = Math.max(decimalPlaces(safeStep), decimalPlaces(min));
  if (precision === 0) return v;
  const scale = 10 ** precision;
  // step が極小（例: 1e-160）で scale が大きすぎる場合、v * scale が Infinity になり有限値をオーバーフローする。
  // その場合は丸めをスキップして v をそのまま返す（0.3 / 0.1 のような通常の誤差補正は維持する）。
  if (!Number.isFinite(v * scale)) return v;
  return Math.round(v * scale) / scale;
};

// max 以下の最大の刻み値を返す（ネイティブ range 入力と同じ規則）。
// ポインター・End・矢印キーのすべてでこの関数を通すことで選択規則を一致させる。
// 小数の刻みでも浮動小数点誤差（0.3 / 0.1 = 2.999…）で階段をひとつ下に飛ばさないよう、
// 商を roundToPrecision してから整数化する。
export const snapValue = (
  value: number,
  min: number,
  max: number,
  step: number,
): number => {
  const safeStep = step && Number.isFinite(step) ? Math.abs(step) : 1;
  // 差が有限のときは元の式を維持し、値域が極端で diff がオーバーフローしたときだけ
  // 分割した除算を使う（value / safeStep - min / safeStep）。これにより min=1e15, step=0.1 などの
  // 通常値の結果は変えずに、極端な範囲でも正しい格子点を選べる。
  const diff = value - min;
  const rawQuotient = Number.isFinite(diff)
    ? diff / safeStep
    : value / safeStep - min / safeStep;
  // 商が非有限（値域が極端でオーバーフロー）の場合は [min, max] にクランプした有限値を返す。
  if (!Number.isFinite(rawQuotient)) {
    return clampValue(value, min, max);
  }
  // 機械イプシロン程度の誤差のみ補正する（0.3 / 0.1 = 2.999… → 3）。
  // 2.99 のような本来の中間値を 3 に繰り上げないため、丸めは極めて小さい誤差に限る。
  let quotient = rawQuotient;
  {
    const nearest = Math.round(rawQuotient);
    // 許容誤差を固定値ではなく商の大きさに対する相対値にする。
    // Number.EPSILON の倍数を rawQuotient に掛けた値を使うことで、
    // 大きい商（例: 1e9 以上）でも絶対値 1 程度の過大な許容値にならず、
    // 端数 0.5 以上の値を誤って切り上げるのを防ぐ（#5052989719）。
    const tolerance = Number.EPSILON * Math.abs(rawQuotient) * 1024;
    if (Math.abs(nearest - rawQuotient) < tolerance) {
      quotient = nearest;
    }
  }
  const steps = Math.floor(quotient);
  // 積のオーバーフローを防ぐ：steps * safeStep が非有限の場合は二分探索で
  // [min, max] 内の最大の格子点を求める。
  if (!Number.isFinite(steps * safeStep)) {
    // mid * safeStep がオーバーフローするため、(min / safeStep + mid) * safeStep で
    // 格子点を計算する。min / safeStep は正規化された値なのでオーバーフローしない。
    // lo + hi がオーバーフローしないよう lo + (hi - lo) / 2 を使う。
    let lo = 0;
    let hi = steps;
    while (lo < hi) {
      const mid = lo + Math.ceil((hi - lo) / 2);
      // 浮動小数点丸めで境界がこれ以上進めない場合に探索を終了する。
      // mid === lo は下限が停止（lo + ceil((hi - lo) / 2) が lo に丸まる）。
      // mid === hi かつ mid - 1 === hi は mid - 1 が hi に丸まり
      // hi = mid - 1 が無効になる上限停止。これは candidate が無効で hi を
      // 減らす分岐のみで適用する。有効な候補（isFinite かつ <= max）では
      // lo = mid で進め、その時点で lo === hi となりループが正常終了する。
      if (mid === lo) {
        // lo が停止する直前、hi の候補が有効な格子点なら
        // それを採用してから終了する。hi を評価せずに break すると
        // 有効な上限を捨てて 1 段階下の値を返してしまう（#5052989724）。
        const top = (min / safeStep + hi) * safeStep;
        if (hi > lo && Number.isFinite(top) && top <= max) lo = hi;
        break;
      }
      const candidate = (min / safeStep + mid) * safeStep;
      if (Number.isFinite(candidate) && candidate <= max) {
        lo = mid;
      } else {
        if (mid === hi && mid - 1 === hi) break;
        hi = mid - 1;
      }
    }
    return clampValue((min / safeStep + lo) * safeStep, min, max);
  }
  let snapped = min + steps * safeStep;
  snapped = roundToPrecision(snapped, step, min);
  if (snapped > max) {
    return Math.max(roundToPrecision(snapped - safeStep, step, min), min);
  }
  return Math.max(snapped, min);
};

export function Slider({
  value,
  defaultValue,
  onValueChange,
  step = 1,
  min = 0,
  max = 100,
  disabled = false,
  className,
  ...props
}: SliderProps) {
  const safeStep = step && Number.isFinite(step) ? Math.abs(step) : 1;
  const sliderRef = React.useRef<HTMLDivElement>(null);
  const disabledRef = React.useRef(disabled);
  // ドラッグ中に最新の props を参照するための ref。mousedown 時のクロージャに
  // 依存せず、useEffect で常に最新値を同期する。
  const minRef = React.useRef(min);
  const maxRef = React.useRef(max);
  const stepRef = React.useRef(step);
  const onValueChangeRef = React.useRef(onValueChange);
  // アンマウント時に document リスナーを確実に解除するための保持先。
  const dragListenersRef = React.useRef<{
    move: (e: MouseEvent) => void;
    up: () => void;
  } | null>(null);

  React.useEffect(() => {
    disabledRef.current = disabled;
  }, [disabled]);

  React.useEffect(() => {
    minRef.current = min;
    maxRef.current = max;
    stepRef.current = step;
    onValueChangeRef.current = onValueChange;
  });

  const [internalValue, setInternalValue] = React.useState(defaultValue ?? min);
  const currentValue = value !== undefined ? value : internalValue;

  // コンポーネントアンマウント時にドラッグ中の document リスナーを解除する。
  React.useEffect(() => {
    return () => {
      if (dragListenersRef.current) {
        document.removeEventListener("mousemove", dragListenersRef.current.move);
        document.removeEventListener("mouseup", dragListenersRef.current.up);
        dragListenersRef.current = null;
      }
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (disabled) return;
    e.preventDefault();
    (e.currentTarget as HTMLElement).focus();
    const rect = e.currentTarget.getBoundingClientRect();
    // 幅 0 の要素では 0/0 で NaN になり onValueChange に NaN が漏れるため、処理を返す。
    if (rect.width <= 0) return;
    const percentage = (e.clientX - rect.left) / rect.width;
    // max - min が非有限（±Infinity 含む）の場合、min + percentage * (max - min) は
    // Infinity や NaN になるため、min と max を分けて比率を適用する。
    // 通常の範囲では元の式と数学的に等価な結果になる。
    let raw: number;
    if (percentage <= 0) {
      raw = min;
    } else if (!Number.isFinite(max - min)) {
      raw = min * (1 - percentage) + max * percentage;
    } else {
      raw = min + percentage * (max - min);
    }
    const newValue = snapValue(clampValue(raw, minRef.current, maxRef.current), minRef.current, maxRef.current, stepRef.current);
    setInternalValue(newValue);
    onValueChangeRef.current?.(newValue);

    // 新しいドラッグを開始する前に、既存のドラッグリスナーを解除する。
    // mouseup より前に mousedown が再発生した場合、先に登録したリスナーが
    // 残留してアンマウント後も onValueChange を呼び続けるのを防ぐ。
    if (dragListenersRef.current) {
      document.removeEventListener("mousemove", dragListenersRef.current.move);
      document.removeEventListener("mouseup", dragListenersRef.current.up);
      dragListenersRef.current = null;
    }

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (disabledRef.current) return;
      const currentRect = sliderRef.current?.getBoundingClientRect() ?? rect;
      if (currentRect.width <= 0) return;
      const movePercentage = (moveEvent.clientX - currentRect.left) / currentRect.width;
      let rawMove: number;
      if (movePercentage <= 0) {
        rawMove = minRef.current;
      } else if (!Number.isFinite(maxRef.current - minRef.current)) {
        rawMove = minRef.current * (1 - movePercentage) + maxRef.current * movePercentage;
      } else {
        rawMove = minRef.current + movePercentage * (maxRef.current - minRef.current);
      }
      const moveValue = snapValue(
        clampValue(rawMove, minRef.current, maxRef.current),
        minRef.current,
        maxRef.current,
        stepRef.current,
      );
      setInternalValue(moveValue);
      onValueChangeRef.current?.(moveValue);
    };

    const handleMouseUp = () => {
      // 自身が現在保存されているリスナーであることを確認してから解除する。
      // 古い mousedown の handleMouseUp が新しいドラッグのリスナーを誤って
      // 解除しないようガードする。
      if (dragListenersRef.current?.up === handleMouseUp) {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
        dragListenersRef.current = null;
      }
    };

    dragListenersRef.current = { move: handleMouseMove, up: handleMouseUp };
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    // max の変更後などに内部値が [min, max] を外れている場合、
    // 刻みを適用する前に値を範囲内に戻す。End キーやポインター操作の挙動は変更しない。
    const clampedValue = clampValue(currentValue, min, max);
    let newValue = currentValue;
    if (e.key === "ArrowLeft") newValue = snapValue(roundToPrecision(clampedValue - safeStep, step, min), min, max, step);
    if (e.key === "ArrowRight") newValue = snapValue(roundToPrecision(clampedValue + safeStep, step, min), min, max, step);
    if (e.key === "Home") newValue = min;
    if (e.key === "End") newValue = snapValue(max, min, max, step);
    if (newValue !== currentValue) {
      e.preventDefault();
      setInternalValue(newValue);
      onValueChange?.(newValue);
    }
  };

  // max - min が非有限（Infinity）の場合、直接の除算で NaN になるため、
  // min と max を半分ずつにして比率を計算する。
  const ratio = Number.isFinite(max - min)
    ? (currentValue - min) / (max - min)
    : (currentValue / 2 - min / 2) / (max / 2 - min / 2);
  const percentage = ratio * 100;

  return (
    <div
      ref={sliderRef}
      onMouseDown={handleMouseDown}
      onKeyDown={handleKeyDown}
      role="slider"
      aria-valuenow={currentValue}
      aria-valuemin={min}
      aria-valuemax={max}
      tabIndex={disabled ? undefined : 0}
      className={cn(
        "relative flex w-full touch-none select-none items-center rounded-full bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className,
      )}
      {...props}
    >
      <div
        className="flex h-4 w-full overflow-hidden rounded-full bg-primary"
        style={{ transform: `scaleX(${percentage / 100})`, transformOrigin: "left" }}
      />
      <div
        className="relative -left-2 size-4 rounded-full border border-ring bg-background shadow ring-offset-background"
        style={{ left: `${percentage}%` }}
      />
    </div>
  );
}
