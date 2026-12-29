"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { content } from "@/lib/content";
import { MenuIcon, CloseIcon } from "./icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="enter-stage relative z-50 flex items-center justify-between gap-4 py-7 [--enter-delay:0ms] print:hidden">
      {/* Wordmark */}
      <Link
        aria-label="Go to homepage"
        className="text-[15px] font-medium leading-7 tracking-[-0.02em] text-ink transition-opacity duration-200 hover:opacity-75"
        href="/"
      >
        femibakre
      </Link>

      {/* Desktop nav */}
      <nav
        aria-label="Primary navigation"
        className="hidden items-center gap-[26px] text-[15px] md:flex"
      >
        {content.nav.map((item) => {
          const external = /^https?:/.test(item.href);
          const active = !external && pathname === item.href;

          if (external) {
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-grow py-0.5 text-[var(--ink-soft)] transition-colors duration-200 hover:text-ink"
              >
                {item.label}
              </a>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`link-grow py-0.5 transition-colors duration-200 hover:text-ink ${
                active ? "font-medium text-ink" : "text-[var(--ink-soft)]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Mobile menu toggle */}
      <button
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="interactive-press relative z-[60] inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--line)] bg-white hover:bg-[var(--surface)] md:hidden"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      {/* Mobile menu panel */}
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-xl border border-[var(--line)] bg-white p-1.5 shadow-[0_12px_30px_rgba(16,17,18,0.12)] md:hidden">
          {content.nav.map((item) => {
            const external = /^https?:/.test(item.href);
            const active = !external && pathname === item.href;

            if (external) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3.5 py-2.5 text-[14px] text-[var(--ink-soft)] transition-colors hover:bg-[var(--surface)] hover:text-ink"
                >
                  {item.label}
                </a>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-3.5 py-2.5 text-[14px] transition-colors hover:bg-[var(--surface)] hover:text-ink ${
                  active ? "font-medium text-ink" : "text-[var(--ink-soft)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
