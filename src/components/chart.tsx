import * as React from "react";
import { cn } from "../lib/cn";

export interface ChartData {
  /** 軸ラベル */
  name: string;
  /** 0 以上の値。負の値は描画されません。 */
  value: number;
}

export interface ChartProps {
  data: ChartData[];
  width?: number;
  height?: number;
  type?: "bar" | "line";
  color?: string;
  showLegend?: boolean;
}

// 浮動小数点演算の誤差（例: 0.15000000000000002 → 0.15）を表示時に除去
// toPrecision は値を拡大しないため 1e300 のような大きな値でも Infinity にならず、
// domain 基準の目盛り計算と小数値の保持は維持し、極小値も 0 にならず表示する
export const formatTick = (v: number): string => {
  if (!Number.isFinite(v)) return String(v);
  if (v === 0) return "0";
  const abs = Math.abs(v);
  // 極小値（1e-6 未満）は指数表記で有効桁数を保持し、固定小数点での桁損失を防ぐ
  if (abs < 1e-6) {
    // 指数表記でも末尾のゼロを除去（1e15+, 1e-7 などで "1.0000e+15" にならないよう）
    return v.toExponential(4).replace(/\.0+e/, "e").replace(/(\.\d*?[1-9])0+e/, "$1e");
  }
  // 通常表記の末尾ゼロを除去（0.050000000000000 → "0.05"）
  let s = v.toPrecision(15).replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "");
  // 指数表記の有効数字部から不要な末尾ゼロも除去（1e21 → "1e+21"、1.2300e+15 → "1.23e+15"）
  return s.replace(/^([+-]?)(\d+)(\.\d+)?e([+-]?\d+)$/, (_m, sign, int, frac, exp) => {
    // frac は先頭のドットを含むため、先頭を除いてから末尾ゼロを除去する
    const digits = (frac || "").slice(1).replace(/0+$/, "");
    return `${sign}${int}${digits ? "." + digits : ""}e${exp}`;
  });
};

export function Chart({
  data,
  width = 300,
  height = 150,
  type = "bar",
  color = "hsl(var(--primary))",
  showLegend = true,
}: ChartProps) {
  if (data.length === 0) return null;

  const maxValue = Math.max(...data.map((d) => d.value));
  const domain = maxValue > 0 ? maxValue : 1;
  // Y 軸ラベルは formatTick 適用後の文字列（指数表記や小数込み）の長さで
  // 左マージンを決める。生の数値文字列長だと 1e15 などで桁が足りなくなる。
  // すべての目盛りラベルのうち最も長いものを基準にする（最大値だけでは
  // 指数表記の桁数などが足りなくなるため）。
  const yTickLabels = Array.from({ length: 5 }, (_, i) => formatTick((domain * i) / 4));
  const maxLabel = yTickLabels.reduce((m, s) => Math.max(m, s.length), 0);
  const labelLeft = Math.max(40, maxLabel * 6 + 12);
  const plotLeft = labelLeft;
  const barWidth = type === "bar" ? ((width - plotLeft) / data.length) * 0.6 : 0;

  return (
    <div className={cn("w-full relative", type === "bar" ? "" : "")}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className={cn("w-full", type === "bar" ? "h-auto" : "")}
      >
        {/* Y軸線 */}
        <line x1={plotLeft} y1={20} x2={plotLeft} y2={height - 20} stroke="hsl(var(--border))" strokeWidth={1} />
        {/* X軸線 */}
        <line x1={plotLeft} y1={height - 20} x2={width} y2={height - 20} stroke="hsl(var(--border))" strokeWidth={1} />
        {/* Y軸メモリとラベル（描画と同じ domain を基準にし、小数を保持） */}
        {Array.from({ length: 5 }).map((_, i) => {
          const tickValue = (domain * i) / 4;
          const y = height - 20 - (i * (height - 40)) / 4;
          return (
            <g key={`y-tick-${i}`}>
              <line
                x1={plotLeft - 4}
                x2={plotLeft}
                y1={y}
                y2={y}
                stroke="hsl(var(--border))"
                strokeWidth={1}
              />
              <text
                x={plotLeft - 12}
                y={y}
                textAnchor="end"
                fontSize={10}
                fill="hsl(var(--muted-foreground))"
                dominantBaseline="middle"
              >
                {formatTick(tickValue)}
              </text>
            </g>
          );
        })}
        {type === "bar" ? (
          data.map((d, i) => {
            const barHeight = (Math.max(0, d.value) / domain) * (height - 40);
            const x = plotLeft + i * ((width - plotLeft) / data.length) + ((width - plotLeft) / data.length - barWidth) / 2;
            const y = height - 20 - barHeight;
            return (
              <g key={`${i}-${d.name}`}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  fill={color}
                  rx={2}
                />
                <text
                  x={x + barWidth / 2}
                  y={height - 8}
                  textAnchor="middle"
                  fontSize={10}
                  fill="hsl(var(--muted-foreground))"
                >
                  {d.name}
                </text>
                {d.value >= 0 && (
                  <text
                    x={x + barWidth / 2}
                    y={y - 6}
                    textAnchor="middle"
                    fontSize={10}
                    fill="hsl(var(--muted-foreground))"
                    className="text-[10px]"
                  >
                    {d.value}
                  </text>
                )}
              </g>
            );
          })
        ) : (
          // Line chart
          <>
            <polyline
              points={data
                .map((d, i) => {
                  if (d.value < 0) return null;
                  const xStep = data.length > 1 ? (width - plotLeft - 3) / (data.length - 1) : 0;
                  const x = plotLeft + i * xStep;
                  const y = height - 20 - (d.value / domain) * (height - 40);
                  return `${x},${y}`;
                })
                .filter(Boolean)
                .join(" ")}
              fill="none"
              stroke={color}
              strokeWidth={2}
            />
            {data.map((d, i) => {
              if (d.value < 0) return null;
              const xStep = data.length > 1 ? (width - plotLeft - 3) / (data.length - 1) : 0;
              const x = plotLeft + i * xStep;
              const y = height - 20 - (d.value / domain) * (height - 40);
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r={3} fill={color} />
                  <text
                    x={i === 0 ? plotLeft : i === data.length - 1 ? width - 1 : x}
                    y={height - 6}
                    textAnchor={i === 0 ? "start" : i === data.length - 1 ? "end" : "middle"}
                    fontSize={10}
                    fill="hsl(var(--muted-foreground))"
                  >
                    {d.name}
                  </text>
                </g>
              );
            })}
          </>
        )}
      </svg>
      {showLegend && (
        <div className="flex flex-wrap gap-4 mt-2 text-xs text-muted-foreground">
          {data.map((d, i) => (
            <span key={`${i}-${d.name}`} className="flex items-center gap-1.5 cursor-default">
              <span className="size-1.5 rounded-full" style={{ backgroundColor: color }} />
              {d.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
