"use client";

import { useState } from "react";
import { Check, Copy } from "pixelarticons/react";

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
      className={`interactive-press group/bio inline-flex h-10 cursor-pointer items-center gap-2 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[14.5px] font-medium tracking-[-0.01em] text-ink transition-colors hover:bg-[var(--line-soft)] ${className}`}
    >
      {copied ? (
        <>
          <Check
            width={18}
            height={18}
            aria-hidden="true"
            className="shrink-0 text-[var(--signal-strong)]"
          />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy
            width={17}
            height={17}
            aria-hidden="true"
            className="pixel-hop shrink-0 text-[var(--ink-soft)]"
          />
          <span>{email}</span>
        </>
      )}
    </button>
  );
}
