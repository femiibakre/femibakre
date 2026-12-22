import { content } from "@/lib/content";

export function Footer() {
  return (
    <footer className="scroll-reveal mt-14 border-t border-[var(--line-soft)] pb-10 pt-8 sm:mt-16 sm:pb-12 sm:pt-10">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] font-medium text-[var(--ink-soft)]">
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
      <div className="mt-5 text-[11.5px] text-[var(--ink-faint)]">
        <span>
          © {content.copyrightYear} {content.name} — All rights reserved
        </span>
      </div>
    </footer>
  );
}
