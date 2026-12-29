"use client";

import { useEffect, useRef, useState } from "react";
import { content } from "@/lib/content";
import { CloseIcon } from "./icons";

export function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [hasPdf, setHasPdf] = useState<boolean | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
      fetch(content.resumePdf, { method: "HEAD" })
        .then((res) => setHasPdf(res.ok))
        .catch(() => setHasPdf(false));
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function handleBackdropClick(e: React.MouseEvent<HTMLDialogElement>) {
    if (e.target === dialogRef.current) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      aria-label={`${content.name} Resume`}
      className="ios-glass-surface m-auto h-[92dvh] max-h-[860px] w-[96vw] overflow-hidden rounded-[24px] p-0 text-ink backdrop:bg-black/40 backdrop:backdrop-blur-md sm:h-[88vh] sm:w-[min(92vw,840px)] sm:rounded-[28px]"
    >
      <div className="flex h-full flex-col">
        {/* Top bar with Download Resume + Close buttons */}
        <div className="flex items-center justify-between gap-2 border-b border-black/[0.06] bg-white/70 px-4 py-3 backdrop-blur-xl sm:gap-3 sm:px-5 sm:py-3.5">
          <div className="min-w-0">
            <h2 className="truncate text-[13.5px] font-semibold text-ink">
              {content.name} — Resume
            </h2>
            <p className="text-[11.5px] text-[var(--ink-faint)]">
              {content.title} · {content.location}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {hasPdf ? (
              <a
                href={content.resumePdf}
                download={content.resumeDownloadName}
                className="interactive-press inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[12px] font-medium text-white hover:bg-[#232528]"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download Resume
              </a>
            ) : (
              <button
                type="button"
                onClick={() => window.print()}
                className="interactive-press inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[12px] font-medium text-white hover:bg-[#232528]"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download Resume
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="interactive-press inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--ink-soft)] hover:bg-[var(--surface)] hover:text-ink"
            >
              <CloseIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Resume preview body */}
        <div className="flex-1 overflow-y-auto bg-[var(--surface)]">
          {hasPdf === null ? (
            <div className="flex h-full items-center justify-center text-[13px] text-[var(--ink-faint)]">
              Loading resume...
            </div>
          ) : hasPdf ? (
            <iframe
              src={`${content.resumePdf}#view=FitH`}
              title={`${content.name} Resume PDF`}
              className="h-full w-full border-0 bg-white"
            />
          ) : (
            <div className="mx-auto my-6 max-w-[680px] rounded-xl border border-[var(--line)] bg-white p-6 shadow-sm sm:p-10">
              <div className="border-b border-[var(--line-soft)] pb-5">
                <h1 className="text-[22px] font-semibold tracking-tight text-ink">
                  {content.name}
                </h1>
                <p className="mt-1 text-[13.5px] text-[var(--ink-soft)]">
                  Product Designer · Brand &amp; Motion Designer · Computer Engineering
                </p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[var(--ink-faint)]">
                  <span>{content.location}, Nigeria ({content.timezoneLabel})</span>
                  <span>{content.email}</span>
                  <span>{content.siteUrl.replace(/^https?:\/\//, "")}</span>
                </div>
              </div>

              <div className="mt-6 space-y-6 text-[13px] leading-[1.65] text-ink">
                <section>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-faint)]">
                    Summary
                  </h3>
                  <p className="mt-2 text-[var(--ink-soft)]">
                    {content.hero.paragraphs
                      .join(" ")
                      .replace(/\[[a-z]+:([^\]]+)\]/g, "$1")
                      .replace(/_/g, "")}
                  </p>
                </section>

                <section>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-faint)]">
                    Currently Building
                  </h3>
                  <ul className="mt-2 space-y-2 text-[var(--ink-soft)]">
                    {content.hero.building.map((item, idx) => (
                      <li key={`${item.label}-${idx}`} className="flex items-center gap-2">
                        <span
                          className="inline-block h-2.5 w-2.5 rounded-sm"
                          style={{ background: item.color }}
                        />
                        <strong className="font-medium text-ink">{item.label}</strong>
                        <span>— Product design &amp; front-end prototyping</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-faint)]">
                    Education
                  </h3>
                  <p className="mt-2 text-[var(--ink-soft)]">
                    <strong className="font-medium text-ink">Computer Engineering</strong> — bridging visual craft with real product engineering.
                  </p>
                </section>

                <div className="rounded-lg border border-dashed border-[var(--line)] bg-[var(--surface-soft)] p-3.5 text-[12px] text-[var(--ink-faint)]">
                  Tip: Drop your real PDF at <code>public/resume.pdf</code> and this viewer will automatically display and download your PDF file.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
