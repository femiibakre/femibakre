import { content } from "@/lib/content";

export function Footer() {
  return (
    <footer className="scroll-reveal pb-10 pt-12 sm:pb-12 sm:pt-16">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[var(--ink-soft)] sm:text-[12px]">
        {content.socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1 transition-colors hover:text-ink sm:py-0"
          >
            {s.label}
          </a>
        ))}
      </div>
      <div className="mt-6 text-[11px] text-[var(--ink-faint)]">
        <span>
          © {content.copyrightYear} {content.name} — All rights reserved
        </span>
      </div>
    </footer>
  );
}
