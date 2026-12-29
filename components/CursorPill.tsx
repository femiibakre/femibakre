"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Floating mint-green cursor pill shown on fine pointers when hovering
 * any element with a `data-cursor="Label"` attribute.
 */
export function CursorPill() {
  const pillRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const pathname = usePathname();

  // Clear any active cursor pill immediately on route changes
  useEffect(() => {
    setLabel(null);
  }, [pathname]);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    if (!fine.matches) return;

    document.documentElement.classList.add("has-cursor-pill");

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = pillRef.current;
      if (el) {
        el.style.transform = `translate3d(${e.clientX + 12}px, ${e.clientY + 12}px, 0)`;
      }
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor]"
      );
      const next = target?.getAttribute("data-cursor") ?? null;
      setLabel((prev) => (prev === next ? prev : next));
    };

    const onLeave = () => setLabel(null);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      document.documentElement.classList.remove("has-cursor-pill");
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[100] hidden items-center gap-1.5 rounded-[3px_9px_9px_9px] bg-[var(--signal)] px-2.5 py-1 text-[12.5px] font-medium leading-none tracking-[-0.01em] text-[var(--signal-ink)] shadow-[0_6px_18px_rgba(12,31,19,0.18)] transition-opacity duration-150 will-change-transform [@media(pointer:fine)]:inline-flex ${
        label ? "opacity-100" : "opacity-0"
      }`}
    >
      <span className="h-[6px] w-[6px] rounded-[1.5px] bg-[var(--signal-ink)]" />
      <span>{label ?? ""}</span>
    </div>
  );
}
