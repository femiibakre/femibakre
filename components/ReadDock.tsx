"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "pixelarticons/react";

type DockItem = {
  id: string;
  title: string;
};

/**
 * Floating bottom read/browse dock for project pages.
 * Appears on scroll with a 5-square pixel progress indicator, expandable
 * jump-to-item menu, and a back-to-top button.
 */
export function ReadDock({
  projectTitle,
  items,
}: {
  projectTitle: string;
  items: DockItem[];
}) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setVisible(y > 220);

      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

      // Track whichever gallery item is currently closest to the upper third
      const anchor = window.innerHeight * 0.38;
      let current = 0;
      for (let i = 0; i < items.length; i++) {
        const el = document.getElementById(items[i].id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= anchor) {
          current = i;
        }
      }
      setActiveIndex(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const filledSquares = Math.round(progress * 5);
  const activeItem = items[activeIndex];

  function jumpTo(id: string) {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div
      className={`fixed bottom-4 left-1/2 z-50 w-[min(440px,calc(100vw-32px))] -translate-x-1/2 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {/* Upward jump menu */}
      {menuOpen && items.length > 0 && (
        <div
          role="menu"
          aria-label="Jump to item"
          className="mb-2 max-h-[55vh] overflow-y-auto rounded-[14px] border border-[var(--line)] bg-white/95 p-2 shadow-[0_20px_50px_-14px_rgba(16,17,18,0.22)] backdrop-blur-xl"
        >
          <div className="px-2.5 pb-1.5 pt-1 text-[11.5px] font-medium text-[var(--ink-faint)]">
            Jump to a piece
          </div>
          <ul className="space-y-0.5">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => jumpTo(item.id)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[9px] px-2.5 py-2 text-left text-[13.5px] transition-colors hover:bg-[var(--surface)] ${
                      isActive
                        ? "font-medium text-ink"
                        : "text-[var(--ink-soft)]"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`h-[6px] w-[6px] shrink-0 rounded-[1.5px] ${
                          isActive
                            ? "bg-[var(--signal-strong)]"
                            : "bg-[var(--line)]"
                        }`}
                      />
                      <span className="truncate">{item.title}</span>
                    </span>
                    <span className="shrink-0 text-[12px] tabular-nums text-[var(--ink-faint)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Dock bar */}
      <div className="ios-glass-surface flex items-center justify-between gap-3 rounded-[14px] px-3 py-2">
        {/* 5-square pixel progress indicator */}
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-[3px]"
        >
          {[0, 1, 2, 3, 4].map((n) => (
            <span
              key={n}
              className={`h-[7px] w-[7px] rounded-[2px] transition-colors duration-200 ${
                n < filledSquares
                  ? "bg-[var(--signal-strong)]"
                  : "bg-[var(--line)]"
              }`}
            />
          ))}
        </div>

        {/* Current section / item trigger */}
        <button
          type="button"
          onClick={() => items.length > 0 && setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          className="flex min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 text-left"
        >
          <span className="truncate text-[13.5px] font-medium tracking-[-0.01em] text-ink">
            {activeItem?.title ?? projectTitle}
          </span>
          {items.length > 0 && (
            <span className="shrink-0 text-[12px] tabular-nums text-[var(--ink-faint)]">
              {activeIndex + 1}/{items.length}
            </span>
          )}
        </button>

        {/* Back to top */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="interactive-press inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[8px] bg-[var(--surface)] text-ink transition-colors hover:bg-[var(--line-soft)]"
        >
          <ArrowUp width={16} height={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
