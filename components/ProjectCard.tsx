import Link from "next/link";
import type { CSSProperties } from "react";
import { Thumb } from "./Thumb";
import { ArrowUpRight } from "./icons";

type Props = {
  title: string;
  description: string;
  href?: string;
  gradient: string;
  image?: string;
  enterDelay?: number;
  comingSoon?: boolean;
};

/**
 * A project card: 4:3 thumbnail with hover-zoom, then title + arrow + blurb.
 * Internal hrefs (e.g. /work/slug) use the Next router; external hrefs open
 * in a new tab. Cards marked `comingSoon` are non-interactive.
 */
export function ProjectCard({
  title,
  description,
  href,
  gradient,
  image,
  enterDelay = 0,
  comingSoon = false,
}: Props) {
  const isDisabled = comingSoon || !href;
  const external = href ? /^https?:/.test(href) : false;
  const linkClass = "group block rounded-lg";

  const body = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] border border-black/[0.08] shadow-[0_6px_20px_-10px_rgba(16,17,18,0.12)] ring-1 ring-inset ring-white/40 transition-shadow duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:shadow-[0_14px_30px_-12px_rgba(16,17,18,0.18)]">
        <Thumb title={title} gradient={gradient} image={image} />
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <h3 className="text-[14px] font-semibold leading-[1.35] tracking-[-0.012em] text-ink">
          {title}
        </h3>
        {!isDisabled && (
          <span
            aria-hidden
            className="inline-flex items-center text-[var(--ink-soft)] transition-colors duration-200 group-hover:text-ink"
          >
            <ArrowUpRight className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        )}
      </div>
      <p className="mt-1 text-[13px] leading-[1.55] tracking-[-0.004em] text-[var(--ink-soft)]">
        {description}
      </p>
    </>
  );

  return (
    <div className="scroll-reveal">
      <div
        className="enter-stage"
        style={{ "--enter-delay": `${enterDelay}ms` } as CSSProperties}
        tabIndex={isDisabled ? undefined : 0}
      >
        {isDisabled ? (
          <div aria-disabled="true" className="block cursor-default rounded-lg opacity-80">
            {body}
          </div>
        ) : external ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {body}
          </a>
        ) : (
          <Link href={href} className={linkClass}>
            {body}
          </Link>
        )}
      </div>
    </div>
  );
}
