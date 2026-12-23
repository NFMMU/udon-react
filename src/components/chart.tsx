import * as React from "react";
import { cn } from "../lib/cn";

export interface ChartData {
  name: string;
  value: number;
}

export interface ChartProps {
  data: ChartData[];
  width?: number;
  height?: number;
  type?: "bar" | "line";
  color?: string;
}

export function Chart({
  data,
  width = 300,
  height = 150,
  type = "bar",
  color = "hsl(var(--primary))",
}: ChartProps) {
  if (data.length === 0) return null;

  const maxValue = Math.max(...data.map((d) => d.value));
  const barWidth = type === "bar" ? width / data.length * 0.6 : 0;

  return (
    <div className={cn("w-full", type === "bar" ? "" : "h-40")}>
      <svg
        width={width}
        height={height}
        className="w-full h-full"
      >
        {type === "bar" ? (
          data.map((d, i) => {
            const barHeight = (d.value / maxValue) * (height - 40);
            const x = i * (width / data.length) + (width / data.length - barWidth) / 2;
            const y = height - barHeight - 20;
            return (
              <g key={d.name}>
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
                  y={height - 5}
                  textAnchor="middle"
                  fontSize={10}
                  fill="hsl(var(--muted-foreground))"
                >
                  {d.name}
                </text>
              </g>
            );
          })
        ) : (
          // Line chart
          <polyline
            points={data
              .map((d, i) => {
                const x = i * (width / (data.length - 1));
                const y = height - (d.value / maxValue) * (height - 40) - 20;
                return `${x},${y}`;
              })
              .join(" ")}
            fill="none"
            stroke={color}
            strokeWidth={2}
          />
        )}
      </svg>
    </div>
  );
}
