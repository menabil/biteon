"use client";

import { useEffect, useState } from "react";
import {
  getRecentVisitorSeries,
  getTotalVisitors,
  getVisitStats,
} from "@/lib/visitStats";

const WIDTH = 640;
const HEIGHT = 240;
const PAD_X = 40;
const PAD_TOP = 24;
const PAD_BOTTOM = 44;
const PLOT_W = WIDTH - PAD_X * 2;
const PLOT_H = HEIGHT - PAD_TOP - PAD_BOTTOM;
const BASELINE = PAD_TOP + PLOT_H;

export const AdminVisitorsChart = () => {
  const [series, setSeries] = useState([]);
  const [total, setTotal] = useState(0);
  const [todayCount, setTodayCount] = useState(0);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    const recent = getRecentVisitorSeries(7);
    setSeries(recent);
    setTotal(getTotalVisitors());
    setTodayCount(Number(getVisitStats()[recent.at(-1)?.date]) || 0);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const hasData = series.length > 0;
  const maxValue = hasData
    ? Math.max(...series.map((point) => point.value), 1)
    : 1;
  const stepX = series.length > 1 ? PLOT_W / (series.length - 1) : 0;

  const points = series.map((point, index) => ({
    ...point,
    x: PAD_X + index * stepX,
    y: BASELINE - (point.value / maxValue) * PLOT_H,
  }));

  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  const areaPath = points.length
    ? `${linePath} L ${points.at(-1).x} ${BASELINE} L ${points[0].x} ${BASELINE} Z`
    : "";

  const gridLevels = [0, 0.5, 1];

  return (
    <div className="mb-8 rounded-3xl border border-(--theme-border) bg-(--theme-surface) p-6 shadow-sm dark:border-(--theme-border) dark:bg-(--theme-surface)">
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-lg font-bold text-ink dark:text-ink">
            Website Visitors
          </h3>
          <p className="text-xs text-ink-700/60 dark:text-ink/60">
            Unique visits per day over the last 7 days. Each visit is counted
            once per browser session.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="block text-xs font-bold uppercase tracking-wider text-ink-700/50 dark:text-ink/50">
              Total
            </span>
            <span className="font-display text-2xl font-extrabold text-ink dark:text-ink">
              {total}
            </span>
          </div>
          <div className="text-right">
            <span className="block text-xs font-bold uppercase tracking-wider text-ink-700/50 dark:text-ink/50">
              Today
            </span>
            <span className="font-display text-2xl font-extrabold text-brand dark:text-brand-300">
              {todayCount}
            </span>
          </div>
        </div>
      </div>

      {hasData ? (
        <div className="overflow-hidden">
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            role="img"
            aria-label={`Website visitors over the last ${series.length} days`}
            className="h-60 w-full"
          >
            <defs>
              <linearGradient id="visitorAreaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopOpacity="0.35"
                  style={{ stopColor: "var(--theme-brand)" }}
                />
                <stop
                  offset="100%"
                  stopOpacity="0"
                  style={{ stopColor: "var(--theme-brand)" }}
                />
              </linearGradient>
            </defs>

            {gridLevels.map((level) => {
              const y = BASELINE - level * PLOT_H;
              return (
                <g key={level}>
                  <line
                    x1={PAD_X}
                    y1={y}
                    x2={PAD_X + PLOT_W}
                    y2={y}
                    strokeWidth="1"
                    strokeDasharray={level === 0 ? "0" : "4 6"}
                    style={{ stroke: "var(--theme-border)" }}
                  />
                  <text
                    x={PAD_X - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-current text-[11px] font-semibold text-ink-700/50 dark:text-ink/40"
                  >
                    {Math.round(level * maxValue)}
                  </text>
                </g>
              );
            })}

            <path d={areaPath} fill="url(#visitorAreaGradient)" />
            <path
              d={linePath}
              fill="none"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ stroke: "var(--theme-brand)" }}
            />

            {points.map((point) => (
              <g key={point.date}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="4.5"
                  strokeWidth="2"
                  style={{
                    fill: "var(--theme-brand)",
                    stroke: "var(--theme-surface)",
                  }}
                />
                <text
                  x={point.x}
                  y={point.y - 12}
                  textAnchor="middle"
                  className="fill-current text-[11px] font-bold text-ink dark:text-ink"
                >
                  {point.value}
                </text>
                <text
                  x={point.x}
                  y={HEIGHT - 16}
                  textAnchor="middle"
                  className="fill-current text-[11px] font-semibold text-ink-700/60 dark:text-ink/50"
                >
                  {point.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      ) : (
        <p className="py-10 text-center text-sm text-ink-700/60 dark:text-ink/50">
          No visitor data yet.
        </p>
      )}
    </div>
  );
};

export default AdminVisitorsChart;
