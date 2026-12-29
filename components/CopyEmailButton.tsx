"use client";

import { useState } from "react";

export function CopyEmailButton({
  email,
  className = "",
}: {
  email: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`interactive-press inline-flex h-10 cursor-pointer items-center gap-2 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[14.5px] font-medium tracking-[-0.01em] text-ink transition-colors hover:bg-[var(--line-soft)] ${className}`}
    >
      {copied ? (
        <>
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            shapeRendering="crispEdges"
            className="shrink-0 text-[var(--signal-strong)]"
          >
            <rect x="3" y="8" width="2" height="2" fill="currentColor" />
            <rect x="5" y="10" width="2" height="2" fill="currentColor" />
            <rect x="7" y="8" width="2" height="2" fill="currentColor" />
            <rect x="9" y="6" width="2" height="2" fill="currentColor" />
            <rect x="11" y="4" width="2" height="2" fill="currentColor" />
          </svg>
          <span>Copied</span>
        </>
      ) : (
        <>
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            shapeRendering="crispEdges"
            className="shrink-0 text-[var(--ink-soft)]"
          >
            <path
              fill="currentColor"
              d="M5 2h8v9h-2V4H5V2ZM3 5h8v9H3V5Zm2 2v5h4V7H5Z"
            />
          </svg>
          <span>{email}</span>
        </>
      )}
    </button>
  );
}
