"use client";

import { useEffect, useMemo, useState } from "react";
import type {
  ContributionDay,
  GitHubSkylineData,
} from "@/app/api/github/route";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// Light-theme-calibrated GitHub/uxdimeji contribution greens
const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "#eef0f2",
  1: "#c7f0d2",
  2: "#83df9a",
  3: "#42b465",
  4: "#216e39",
};

function buildFallbackDays(): ContributionDay[] {
  const days: ContributionDay[] = [];
  const today = new Date();
  const totalDays = 52 * 7;
  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    // Subtle deterministic pattern if offline
    const seed = (i * 2654435761) >>> 0;
    const mod = seed % 13;
    const level = (mod > 9 ? 2 : mod > 6 ? 1 : 0) as 0 | 1 | 2 | 3 | 4;
    days.push({ date: iso, level, count: level });
  }
  return days;
}

function formatDateLabel(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export function GitHubSkyline({ username }: { username: string }) {
  const [data, setData] = useState<GitHubSkylineData | null>(null);
  const [hoveredWeek, setHoveredWeek] = useState<number | null>(null);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/github?user=${encodeURIComponent(username)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: GitHubSkylineData | null) => {
        if (!cancelled && payload) setData(payload);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [username]);

  const { weeks, monthLabels, total, isLive } = useMemo(() => {
    const rawDays =
      data && data.days.length > 0 ? data.days : buildFallbackDays();

    // Group into columns (weeks of 7 days, Sunday–Saturday)
    const cols: ContributionDay[][] = [];
    for (let i = 0; i < rawDays.length; i += 7) {
      cols.push(rawDays.slice(i, i + 7));
    }

    // Keep latest 53 columns at most
    const trimmed = cols.slice(-53);

    // Derive month label positions
    const labels: { col: number; label: string }[] = [];
    let lastMonth = -1;
    trimmed.forEach((col, colIdx) => {
      const first = col[0];
      if (!first) return;
      const month = Number(first.date.slice(5, 7)) - 1;
      if (month !== lastMonth) {
        if (labels.length === 0 || colIdx - labels[labels.length - 1].col >= 3) {
          labels.push({ col: colIdx, label: MONTHS[month] ?? "" });
        }
        lastMonth = month;
      }
    });

    const computedTotal =
      data && data.live
        ? data.total
        : rawDays.reduce((sum, d) => sum + d.count, 0);

    return {
      weeks: trimmed,
      monthLabels: labels,
      total: computedTotal,
      isLive: Boolean(data?.live),
    };
  }, [data]);

  const colsCount = weeks.length;
  const cell = 13;
  const gap = 4;
  const step = cell + gap;
  const svgWidth = colsCount * step - gap;
  const svgHeight = 7 * step - gap;

  const activeCol = hoveredWeek ?? Math.max(0, colsCount - 6);
  const runnerPct = colsCount > 1 ? (activeCol / (colsCount - 1)) * 100 : 88;

  return (
    <section
      aria-label="GitHub activity"
      className="scroll-reveal pt-[72px] min-[701px]:pt-[84px]"
    >
      {/* Top month labels + tiny pixel runner */}
      <div className="relative mb-2.5 flex items-end justify-between">
        <div className="relative h-5 w-full select-none text-[13px] leading-none text-[var(--ink-faint)]">
          {monthLabels.map((m, i) => (
            <span
              key={`${m.label}-${m.col}`}
              style={{ left: `${(m.col / colsCount) * 100}%` }}
              className={`absolute bottom-0 ${
                i % 2 === 1 ? "hidden min-[560px]:inline" : ""
              }`}
            >
              {m.label}
            </span>
          ))}
        </div>

        {/* Pixel sprite indicator tracking the hovered week */}
        <div
          aria-hidden="true"
          style={{ left: `clamp(16px, ${runnerPct}%, calc(100% - 16px))` }}
          className="pointer-events-none absolute -top-7 -translate-x-1/2 transition-all duration-200 ease-out"
        >
          {hoveredDay && (
            <div className="mb-1 whitespace-nowrap rounded-[6px] bg-ink px-2 py-1 text-[11.5px] font-medium leading-none tabular-nums text-white shadow-sm">
              {hoveredDay.count} {hoveredDay.count === 1 ? "commit" : "commits"} ·{" "}
              {formatDateLabel(hoveredDay.date)}
            </div>
          )}
        </div>
      </div>

      {/* Interactive SVG contribution grid */}
      <div
        className="w-full overflow-x-auto pb-1"
        onMouseLeave={() => {
          setHoveredWeek(null);
          setHoveredDay(null);
        }}
      >
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="block h-auto w-full min-w-[600px]"
          role="img"
          aria-label={`GitHub contributions for ${username}`}
        >
          {weeks.map((week, colIdx) =>
            week.map((day, rowIdx) => (
              <rect
                key={day.date}
                x={colIdx * step}
                y={rowIdx * step}
                width={cell}
                height={cell}
                rx={3}
                ry={3}
                fill={LEVEL_COLORS[day.level]}
                className="transition-opacity duration-150 hover:opacity-80"
                onMouseEnter={() => {
                  setHoveredWeek(colIdx);
                  setHoveredDay(day);
                }}
              />
            ))
          )}
        </svg>
      </div>

      {/* Hairline divider + summary row */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-3.5 text-[14px]">
        <div className="flex items-center gap-2 text-[var(--ink-soft)]">
          <span
            aria-hidden="true"
            className="inline-block h-[7px] w-[7px] rounded-[2px] bg-[var(--signal-strong)]"
          />
          <span className="tabular-nums">
            {isLive ? (
              <>
                <strong className="font-medium text-ink">
                  {total.toLocaleString()}
                </strong>{" "}
                contributions in the last year
              </>
            ) : (
              <>
                Building in public on{" "}
                <strong className="font-medium text-ink">@{username}</strong>
              </>
            )}
          </span>
        </div>

        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ink-soft)] transition-colors hover:text-ink"
        >
          <span className="link-grow pb-0.5">GitHub</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            ↗
          </span>
        </a>
      </div>
    </section>
  );
}
