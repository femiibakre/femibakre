import type { CSSProperties } from "react";

/**
 * Inline "currently building" chip — a small icon square + label, used in
 * the hero paragraph. External links open in a new tab automatically.
 */
export function Chip({
  label,
  href,
  color,
}: {
  label: string;
  href?: string;
  color: string;
}) {
  const inner = (
    <>
      <span
        aria-hidden
        className="h-4 w-4 rounded-[3px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/chip:-rotate-6 group-hover/chip:scale-110"
        style={{ background: color } as CSSProperties}
      />
      {label}
    </>
  );

  if (!href) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--surface)] px-2 py-1 align-middle font-medium text-[var(--ink-soft)]">
        {inner}
      </span>
    );
  }

  const external = /^https?:/.test(href);

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="interactive-press group/chip inline-flex items-center gap-1.5 rounded-md bg-[var(--surface)] px-2 py-1 align-middle font-medium hover:bg-[var(--line-soft)]"
    >
      {inner}
    </a>
  );
}
