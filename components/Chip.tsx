import type { CSSProperties } from "react";

/**
 * Inline product chip used in the hero bio paragraph — rounded app badge +
 * crisp label, with an optional tilted preview card when hovered.
 */
export function Chip({
  label,
  href,
  color,
  tagline,
}: {
  label: string;
  href?: string;
  color: string;
  tagline?: string;
}) {
  const preview = tagline ? (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-full left-1/2 z-40 mb-3 hidden w-[210px] -translate-x-1/2 translate-y-2 -rotate-2 overflow-hidden rounded-[12px] border border-[var(--line)] bg-white p-3 text-left opacity-0 shadow-[0_18px_38px_-12px_rgba(16,17,18,0.22)] transition-all duration-300 ease-[cubic-bezier(0.2,1.4,0.4,1)] group-hover/chip:translate-y-0 group-hover/chip:opacity-100 sm:block"
    >
      <span
        className="mb-2.5 flex h-[88px] w-full items-end rounded-[8px] p-2.5"
        style={{ background: color }}
      >
        <span className="text-[14px] font-medium tracking-[-0.02em] text-white drop-shadow-sm">
          {label}
        </span>
      </span>
      <span className="block text-[12.5px] leading-[1.45] text-[var(--ink-soft)]">
        {tagline}
      </span>
    </span>
  ) : null;

  const inner = (
    <>
      {preview}
      <span
        aria-hidden
        className="h-[18px] w-[18px] shrink-0 rounded-[5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/chip:-rotate-6 group-hover/chip:scale-110"
        style={{ background: color } as CSSProperties}
      />
      <span>{label}</span>
    </>
  );

  if (!href) {
    return (
      <span className="group/chip relative mx-0.5 inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 align-baseline text-[15.5px] font-medium leading-[1.4] tracking-[-0.015em] text-ink transition-colors hover:bg-[var(--line-soft)]">
        {inner}
      </span>
    );
  }

  const external = /^https?:/.test(href);

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="interactive-press group/chip relative mx-0.5 inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 align-baseline text-[15.5px] font-medium leading-[1.4] tracking-[-0.015em] text-ink transition-colors hover:border-[var(--signal-strong)] hover:bg-[var(--line-soft)]"
    >
      {inner}
    </a>
  );
}
