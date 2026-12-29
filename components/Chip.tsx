import type { CSSProperties } from "react";

/**
 * Inline product mark + label used in the hero bio paragraph — matches
 * uxdimeji's 22px rounded-square app icon beside crisp ink text, with
 * a 3-step pixel hop and tilted spring preview card on hover.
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
  const monogram = label.slice(0, 1).toUpperCase();

  const preview = tagline ? (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-full left-1/2 z-40 mb-3 hidden w-[220px] -translate-x-1/2 translate-y-2 -rotate-2 overflow-hidden rounded-[12px] border border-[var(--line)] bg-white p-3 text-left opacity-0 shadow-[0_18px_38px_-12px_rgba(16,17,18,0.22)] transition-all duration-300 ease-[cubic-bezier(0.2,1.4,0.4,1)] group-hover/chip:translate-y-0 group-hover/chip:opacity-100 sm:block"
    >
      <span
        className="mb-2.5 flex h-[88px] w-full items-end rounded-[8px] p-2.5"
        style={{ background: color }}
      >
        <span className="text-[14px] font-medium tracking-[-0.02em] text-white drop-shadow-sm">
          {label}
        </span>
      </span>
      <span className="block text-[12.5px] font-normal leading-[1.45] text-[var(--ink-soft)]">
        {tagline}
      </span>
    </span>
  ) : null;

  const inner = (
    <>
      {preview}
      <span
        aria-hidden="true"
        className="pixel-hop inline-flex h-[21px] w-[21px] shrink-0 items-center justify-center rounded-[6px] align-[-4px] text-[11px] font-semibold leading-none text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_1px_2px_rgba(16,17,18,0.12)]"
        style={{ background: color } as CSSProperties}
      >
        {monogram}
      </span>
      <span className="underline decoration-[var(--line)] decoration-[1.5px] underline-offset-[4px] transition-colors duration-200 group-hover/chip:decoration-[var(--signal-strong)]">
        {label}
      </span>
    </>
  );

  if (!href) {
    return (
      <span className="group/chip relative mx-0.5 inline-flex items-baseline gap-[6px] font-medium text-ink">
        {inner}
      </span>
    );
  }

  const external = /^https?:/.test(href);

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group/chip relative mx-0.5 inline-flex items-baseline gap-[6px] font-medium text-ink"
    >
      {inner}
    </a>
  );
}
