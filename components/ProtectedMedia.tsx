"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { GalleryItem } from "@/lib/content";
import { CloseIcon } from "./icons";

/**
 * Site-wide guard that blocks right-click context menus and drag-saving
 * on all <img> and <video> elements across the portfolio.
 */
export function MediaGuard() {
  useEffect(() => {
    const preventMediaSave = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.tagName === "IMG" ||
        target.tagName === "VIDEO" ||
        target.closest("[data-protected-media]")
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", preventMediaSave);
    document.addEventListener("dragstart", preventMediaSave);
    return () => {
      document.removeEventListener("contextmenu", preventMediaSave);
      document.removeEventListener("dragstart", preventMediaSave);
    };
  }, []);

  return null;
}

function aspectClass(aspect?: "16/9" | "4/3" | "4/5" | "1/1") {
  if (aspect === "16/9") return "aspect-[16/9]";
  if (aspect === "4/5") return "aspect-[4/5]";
  if (aspect === "1/1") return "aspect-square";
  return "aspect-[4/3]";
}

export function ProtectedGallery({
  items,
  mediaType,
  gradient,
  defaultAspect = "16/9",
}: {
  items: GalleryItem[];
  mediaType: "images" | "videos";
  gradient: string;
  defaultAspect?: "16/9" | "4/3";
}) {
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxItem]);

  return (
    <>
      <div
        className={`mt-8 grid items-start gap-5 ${
          mediaType === "videos" ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
        }`}
      >
        {items.map((item, idx) => {
          const ratio = aspectClass(item.aspect ?? defaultAspect);

          return (
            <figure
              key={`${item.title}-${idx}`}
              data-protected-media
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
              className="enter-stage overflow-hidden rounded-xl border border-[var(--line)] bg-white"
              style={{ ["--enter-delay" as string]: `${120 + idx * 55}ms` }}
            >
              {mediaType === "videos" ? (
                item.src ? (
                  <div className="relative bg-black">
                    <video
                      src={item.src}
                      controls
                      controlsList="nodownload noplaybackrate"
                      disablePictureInPicture
                      disableRemotePlayback
                      playsInline
                      loop
                      muted={idx === 0}
                      autoPlay={idx === 0}
                      onContextMenu={(e) => e.preventDefault()}
                      className="block w-full select-none"
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>
                ) : (
                  <div
                    className={`relative flex ${ratio} flex-col items-center justify-center p-6 text-center`}
                    style={{ background: gradient }}
                  >
                    <span className="font-serif text-[1.6rem] italic text-ink/35">
                      {item.title}
                    </span>
                    <span className="mt-2 rounded-full border border-ink/10 bg-white/75 px-3 py-1 text-[11.5px] text-[var(--ink-soft)]">
                      Video coming soon
                    </span>
                  </div>
                )
              ) : item.src ? (
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`View ${item.title} larger`}
                  className={`group relative block w-full cursor-zoom-in overflow-hidden ${ratio}`}
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    draggable={false}
                    sizes="(max-width: 640px) 100vw, 640px"
                    className="pointer-events-none select-none object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                  />
                  {/* Transparent protective shield prevents right-click/drag on image */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-10 bg-transparent"
                  />
                </button>
              ) : (
                <div
                  className={`relative flex ${ratio} flex-col items-center justify-center p-6 text-center`}
                  style={{ background: gradient }}
                >
                  <span className="font-serif text-[1.6rem] italic text-ink/35">
                    {item.title}
                  </span>
                  <span className="mt-2 rounded-full border border-ink/10 bg-white/75 px-3 py-1 text-[11.5px] text-[var(--ink-soft)]">
                    {item.aspect ?? defaultAspect} · Upload ready
                  </span>
                </div>
              )}

              <figcaption className="flex items-center justify-between gap-3 border-t border-[var(--line-soft)] px-4 py-3">
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-medium text-ink">
                    {item.title}
                  </div>
                  {item.caption && (
                    <div className="truncate text-[12px] text-[var(--ink-faint)]">
                      {item.caption}
                    </div>
                  )}
                </div>
                <span className="shrink-0 rounded-full border border-[var(--line-soft)] bg-[var(--surface-soft)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--ink-faint)]">
                  Protected
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Protected Lightbox for inspecting images */}
      {lightboxItem?.src && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          data-protected-media
          onContextMenu={(e) => e.preventDefault()}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-2.5 backdrop-blur-sm sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[960px] overflow-hidden rounded-xl border border-white/15 bg-[#101112] sm:rounded-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white">
              <span className="text-[13px] font-medium">{lightboxItem.title}</span>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close preview"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            </div>
            <div
              className={`relative max-h-[82vh] w-full ${aspectClass(
                lightboxItem.aspect ?? defaultAspect
              )}`}
            >
              <Image
                src={lightboxItem.src}
                alt={lightboxItem.title}
                fill
                draggable={false}
                sizes="960px"
                className="pointer-events-none select-none object-contain"
              />
              <div aria-hidden="true" className="absolute inset-0 z-10" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
