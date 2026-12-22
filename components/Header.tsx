"use client";

import { useState } from "react";
import Link from "next/link";
import { content } from "@/lib/content";
import { MenuIcon, CloseIcon } from "./icons";
import { ResumeModal } from "./ResumeModal";

export function Header() {
  const [open, setOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <header className="enter-stage relative z-50 flex items-center justify-between gap-4 pt-8 [--enter-delay:0ms] sm:pt-10">
        {/* Wordmark */}
        <Link
          aria-label="Go to homepage"
          className="text-[14px] font-semibold leading-7 tracking-[-0.02em] text-ink transition-opacity duration-200 hover:opacity-75"
          href="/"
        >
          femibakre
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-4 text-[12.5px] sm:flex">
          {content.nav.map((item) =>
            item.action === "resume" ? (
              <button
                key={item.label}
                type="button"
                onClick={() => setResumeOpen(true)}
                className="link-grow cursor-pointer py-0.5 text-[var(--ink-soft)] transition-colors duration-200 hover:text-ink"
              >
                {item.label}
              </button>
            ) : (
              <a
                key={item.label}
                href={item.href}
                {...(/^https?:/.test(item.href)
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="link-grow py-0.5 text-[var(--ink-soft)] transition-colors duration-200 hover:text-ink"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Mobile menu toggle */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="interactive-press relative z-[60] inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--line)] bg-white hover:bg-[var(--surface)] sm:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>

        {/* Mobile menu panel */}
        {open && (
          <div className="absolute right-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-xl border border-[var(--line)] bg-white p-1.5 shadow-[0_12px_30px_rgba(16,17,18,0.12)] sm:hidden">
            {content.nav.map((item) =>
              item.action === "resume" ? (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setResumeOpen(true);
                  }}
                  className="block w-full cursor-pointer rounded-lg px-3.5 py-2.5 text-left text-[14px] text-[var(--ink-soft)] transition-colors hover:bg-[var(--surface)] hover:text-ink"
                >
                  {item.label}
                </button>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  {...(/^https?:/.test(item.href)
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3.5 py-2.5 text-[14px] text-[var(--ink-soft)] transition-colors hover:bg-[var(--surface)] hover:text-ink"
                >
                  {item.label}
                </a>
              )
            )}
          </div>
        )}
      </header>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
