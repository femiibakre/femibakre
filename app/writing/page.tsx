import type { Metadata } from "next";
import Link from "next/link";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: `Writing — ${content.name}`,
  description: content.writingIntro,
};

export default function WritingPage() {
  const posts = content.writing;

  return (
    <main className="scroll-mt-24 pt-10 min-[701px]:pt-14">
      <header className="enter-stage max-w-[640px] [--enter-delay:70ms]">
        <div className="inline-flex items-center gap-2 text-[14px] text-[var(--ink-faint)]">
          <span
            aria-hidden="true"
            className="h-[7px] w-[7px] rounded-[2px] bg-[var(--signal-strong)]"
          />
          <span>Notes &amp; essays</span>
        </div>

        <h1 className="mt-3 text-[clamp(32px,5.2vw,48px)] font-medium leading-[1.1] tracking-[-0.045em] text-ink">
          Writing
        </h1>

        <p className="mt-4 text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--body)] min-[701px]:text-[18px]">
          {content.writingIntro}
        </p>
      </header>

      <section className="mt-12 min-[701px]:mt-16">
        {posts.length > 0 ? (
          <div className="dim-siblings border-b border-[var(--line)]">
            {posts.map((post) => {
              const row = (
                <div className="flex flex-col justify-between gap-1 border-t border-[var(--line)] py-[18px] min-[701px]:flex-row min-[701px]:items-baseline min-[701px]:gap-6">
                  <span className="text-[17px] font-normal tracking-[-0.015em] text-ink">
                    {post.title}
                  </span>
                  <span className="shrink-0 text-[15px] tabular-nums text-[var(--ink-faint)]">
                    {post.date}
                  </span>
                </div>
              );

              if (!post.href) {
                return <div key={post.slug}>{row}</div>;
              }

              const external = /^https?:/.test(post.href);
              return external ? (
                <a
                  key={post.slug}
                  href={post.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {row}
                </a>
              ) : (
                <Link key={post.slug} href={post.href} className="block">
                  {row}
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="border-t border-[var(--line)] pt-8 text-[16px] leading-[1.6] text-[var(--ink-faint)]">
            First essays are in the works. Check back soon.
          </div>
        )}
      </section>
    </main>
  );
}
