"use client";

import { useEffect, useState } from "react";
import { Mail, MessageText } from "pixelarticons/react";
import { content } from "@/lib/content";
import { CopyEmailButton } from "./CopyEmailButton";
import { PixelStudio } from "./PixelStudio";

function formatLagosStatus(timeZone: string): {
  clock: string;
  status: string;
} {
  const now = new Date();
  const clock = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(now);

  const hour = Number(
    new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      hour12: false,
    }).format(now)
  );

  let status = "Probably at my desk.";
  if (hour >= 0 && hour < 6) status = "Probably asleep.";
  else if (hour >= 6 && hour < 9) status = "Starting the day.";
  else if (hour >= 9 && hour < 19) status = "I'm at my desk.";
  else if (hour >= 19 && hour < 23) status = "Winding down or building.";

  return { clock, status };
}

export function Footer() {
  const [localInfo, setLocalInfo] = useState<{
    clock: string;
    status: string;
  } | null>(null);

  useEffect(() => {
    const update = () => setLocalInfo(formatLagosStatus(content.timezone));
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer
      id="contact"
      className="scroll-reveal scroll-mt-24 pb-10 pt-[112px] min-[701px]:pb-12 min-[701px]:pt-[160px]"
    >
      {/* Display CTA */}
      <h2 className="max-w-[14em] text-[clamp(30px,5.4vw,50px)] font-medium leading-[1.12] tracking-[-0.045em] text-ink">
        Have a project or a role in mind? Let&apos;s talk.
      </h2>

      {/* Action buttons: Email me + WhatsApp + click-to-copy email */}
      <div className="mt-7 flex flex-wrap items-center gap-2.5 min-[701px]:mt-8">
        <a
          href={content.gmailUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="interactive-press group/bio inline-flex h-10 items-center gap-2 rounded-[10px] bg-ink px-4 text-[14.5px] font-medium tracking-[-0.01em] text-white transition-colors hover:bg-[#242629]"
        >
          <Mail
            width={18}
            height={18}
            aria-hidden="true"
            className="pixel-hop text-[var(--signal)]"
          />
          <span>Email me</span>
        </a>

        <a
          href={content.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="interactive-press group/bio inline-flex h-10 items-center gap-2 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[14.5px] font-medium tracking-[-0.01em] text-ink transition-colors hover:bg-[var(--line-soft)]"
        >
          <MessageText
            width={18}
            height={18}
            aria-hidden="true"
            className="pixel-hop text-[var(--signal-strong)]"
          />
          <span>Chat on WhatsApp</span>
        </a>

        <CopyEmailButton email={content.email} />
      </div>

      {/* Bespoke pixel-art studio scene */}
      <PixelStudio />

      {/* Bottom utility bar: social links with focus dimming + live local status */}
      <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[var(--line)] pt-6 text-[14.5px] min-[701px]:flex-row min-[701px]:items-center">
        <div className="dim-siblings flex flex-wrap items-center gap-x-5 gap-y-2 text-[var(--ink-soft)]">
          {content.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="py-0.5 transition-colors hover:text-ink"
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="inline-flex items-center gap-2 text-[14px] tabular-nums text-[var(--ink-faint)]">
          <span
            aria-hidden="true"
            className="h-[7px] w-[7px] shrink-0 rounded-[2px] bg-[var(--signal-strong)]"
          />
          <span>
            {localInfo
              ? `${localInfo.clock} in ${content.location}. ${localInfo.status}`
              : `${content.location}, Nigeria (${content.timezoneLabel})`}
          </span>
        </div>
      </div>

      <div className="mt-5 text-[12.5px] text-[var(--ink-faint)]">
        © {content.copyrightYear} {content.name} — All rights reserved
      </div>
    </footer>
  );
}
