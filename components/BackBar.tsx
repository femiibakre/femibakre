"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { content } from "@/lib/content";

function getPageLabel(pathname: string): string {
  if (pathname.startsWith("/work/")) {
    const slug = pathname.replace("/work/", "").split("/")[0];
    const project = content.work.find((p) => p.slug === slug);
    if (project) return project.title;
  }

  const segment = pathname.split("/").filter(Boolean).pop() ?? "";
  return segment
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function BackBar() {
  const pathname = usePathname();
  if (!pathname || pathname === "/") return null;

  const currentLabel = getPageLabel(pathname);

  return (
    <nav
      aria-label="Breadcrumb"
      className="enter-stage pt-2 [--enter-delay:40ms] print:hidden"
    >
      <div className="inline-flex max-w-full items-center gap-2.5 rounded-[14px] border border-black/[0.05] bg-white/95 p-1.5 pr-4 shadow-[0_6px_24px_rgba(16,17,18,0.07),0_1px_3px_rgba(16,17,18,0.04)] backdrop-blur-md">
        <Link
          href="/"
          className="interactive-press group inline-flex shrink-0 items-center gap-1.5 rounded-[10px] bg-[#f4f5f7] px-3 py-1.5 text-[13px] font-medium text-[var(--ink-soft)] transition-colors duration-200 hover:bg-[#eaecf0] hover:text-ink"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-0.5"
          >
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
          <span>Back</span>
        </Link>

        <div className="flex min-w-0 items-center gap-2 text-[13px] leading-none">
          <Link href="/" className="flex shrink-0 items-center gap-2 group">
            {content.avatarImage ? (
              <Image
                src={content.avatarImage}
                alt={content.name}
                width={24}
                height={24}
                className="h-6 w-6 rounded-full object-cover ring-1 ring-black/[0.06]"
              />
            ) : (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[10px] font-semibold text-white">
                {content.name.slice(0, 2).toUpperCase()}
              </span>
            )}
            <span className="text-[var(--ink-soft)] transition-colors group-hover:text-ink">
              Home
            </span>
          </Link>

          <span aria-hidden="true" className="text-[var(--ink-faint)]/60">
            /
          </span>

          <span className="truncate font-medium text-ink">{currentLabel}</span>
        </div>
      </div>
    </nav>
  );
}
