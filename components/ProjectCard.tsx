import Link from "next/link";
import type { CSSProperties } from "react";
import { Thumb } from "./Thumb";

type Props = {
  title: string;
  description: string;
  category?: string;
  href?: string;
  gradient: string;
  image?: string;
  video?: string;
  enterDelay?: number;
  comingSoon?: boolean;
  lead?: boolean;
};

/**
 * Editorial project card with 4:3 media frame, status label with signal dot,
 * Geist typography, and custom cursor pill trigger on hover.
 */
export function ProjectCard({
  title,
  description,
  category,
  href,
  gradient,
  image,
  video,
  enterDelay = 0,
  comingSoon = false,
  lead = false,
}: Props) {
  const isDisabled = comingSoon || !href;
  const external = href ? /^https?:/.test(href) : false;
  const linkClass = "group block";

  const statusLabel = comingSoon ? "Soon" : category ?? "Showcase";

  const body = (
    <>
      <div
        className={`relative aspect-[4/3] overflow-hidden bg-[var(--surface)] shadow-[inset_0_0_0_1px_rgba(16,17,18,0.08)] transition-shadow duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:shadow-[inset_0_0_0_1px_rgba(16,17,18,0.14),0_14px_32px_-16px_rgba(16,17,18,0.16)] ${
          lead ? "rounded-[18px]" : "rounded-[14px]"
        }`}
      >
        <Thumb
          title={title}
          gradient={gradient}
          image={image}
          video={video}
          sizes={
            lead
              ? "(max-width: 700px) 100vw, 920px"
              : "(max-width: 700px) 100vw, 460px"
          }
        />
      </div>

      <div
        className={
          lead
            ? "mt-5 grid grid-cols-1 gap-3 min-[701px]:mt-[22px] min-[701px]:grid-cols-2 min-[701px]:gap-6"
            : "mt-[18px]"
        }
      >
        <div className="flex items-baseline justify-between gap-3">
          <h3
            className={
              lead
                ? "text-[24px] font-medium leading-[1.2] tracking-[-0.035em] text-ink min-[701px]:text-[28px]"
                : "text-[20px] font-medium leading-[1.3] tracking-[-0.028em] text-ink min-[701px]:text-[22px]"
            }
          >
            {title}
          </h3>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] text-[var(--ink-faint)]">
            {!isDisabled && (
              <span
                aria-hidden="true"
                className="h-[7px] w-[7px] rounded-[2px] bg-[var(--signal-strong)]"
              />
            )}
            <span>{statusLabel}</span>
          </span>
        </div>

        <p
          className={`text-[15px] leading-[1.6] tracking-[-0.006em] text-[var(--ink-soft)] ${
            lead ? "min-[701px]:mt-0.5" : "mt-1.5"
          }`}
        >
          {description}
        </p>
      </div>
    </>
  );

  return (
    <div className={`scroll-reveal ${lead ? "min-[701px]:col-span-2" : ""}`}>
      <div
        className="enter-stage"
        style={{ "--enter-delay": `${enterDelay}ms` } as CSSProperties}
      >
        {isDisabled ? (
          <div aria-disabled="true" className="block cursor-default opacity-80">
            {body}
          </div>
        ) : external ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Visit"
            className={linkClass}
          >
            {body}
          </a>
        ) : (
          <Link href={href} data-cursor="Open project" className={linkClass}>
            {body}
          </Link>
        )}
      </div>
    </div>
  );
}
