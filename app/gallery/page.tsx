import type { Metadata } from "next";
import { content } from "@/lib/content";
import { ProtectedGallery } from "@/components/ProtectedMedia";
import { ReadDock } from "@/components/ReadDock";

export const metadata: Metadata = {
  title: `Gallery — ${content.name}`,
  description: content.galleryIntro,
};

export default function GalleryPage() {
  const pieces = content.gallery;
  const dockItems = pieces.map((item, idx) => ({
    id: `piece-${idx}`,
    title: item.title,
  }));

  return (
    <main className="scroll-mt-24 pt-10 min-[701px]:pt-14">
      <header className="enter-stage max-w-[640px] [--enter-delay:70ms]">
        <div className="inline-flex items-center gap-2 text-[14px] text-[var(--ink-faint)]">
          <span
            aria-hidden="true"
            className="h-[7px] w-[7px] rounded-[2px] bg-[var(--signal-strong)]"
          />
          <span>Visual archive</span>
          {pieces.length > 0 && (
            <>
              <span aria-hidden="true" className="text-[var(--line)]">
                ·
              </span>
              <span className="tabular-nums">{pieces.length} pieces</span>
            </>
          )}
        </div>

        <h1 className="mt-3 text-[clamp(32px,5.2vw,48px)] font-medium leading-[1.1] tracking-[-0.045em] text-ink">
          Gallery
        </h1>

        <p className="mt-4 text-[17px] leading-[1.7] tracking-[-0.006em] text-[var(--body)] min-[701px]:text-[18px]">
          {content.galleryIntro}
        </p>
      </header>

      {pieces.length > 0 ? (
        <>
          <ProtectedGallery
            items={pieces}
            mediaType="images"
            gradient="linear-gradient(135deg,#f6f7f8 0%,#eef0f2 100%)"
            defaultAspect="4/3"
            columns={3}
          />
          <ReadDock projectTitle="Gallery" items={dockItems} />
        </>
      ) : (
        <section className="mt-12 min-[701px]:mt-16">
          <div className="border-t border-[var(--line)] pt-8 text-[16px] leading-[1.6] text-[var(--ink-faint)]">
            First visuals are in the works. Check back soon.
          </div>
        </section>
      )}
    </main>
  );
}
