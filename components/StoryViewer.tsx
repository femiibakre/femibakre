"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { content, type StoryItem } from "@/lib/content";
import { CloseIcon } from "./icons";

export function StoryViewer({
  open,
  onClose,
  stories,
}: {
  open: boolean;
  onClose: () => void;
  stories: StoryItem[];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wasHoldRef = useRef(false);
  const elapsedRef = useRef(0);

  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [holdPaused, setHoldPaused] = useState(false);
  const [muted, setMuted] = useState(false);

  const activeStory = stories[index];
  const isVideoMedia = Boolean(activeStory?.type === "video" && activeStory?.src);
  const isPaused = paused || holdPaused;

  const closeDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      onClose();
    }
  }, [onClose]);

  const goNext = useCallback(() => {
    elapsedRef.current = 0;
    setProgress(0);
    if (index < stories.length - 1) {
      setIndex((i) => i + 1);
    } else {
      closeDialog();
    }
  }, [index, stories.length, closeDialog]);

  const goPrev = useCallback(() => {
    elapsedRef.current = 0;
    setProgress(0);
    if (index > 0) {
      setIndex((i) => i - 1);
    } else if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  }, [index]);

  // Open / close native <dialog> via showModal()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setIndex(0);
      setProgress(0);
      setPaused(false);
      setHoldPaused(false);
      elapsedRef.current = 0;
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Fallback for browsers without native <dialog closedby="any"> support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;

      if (isDialogContent) return;
      dialog.close();
    };

    dialog.addEventListener("click", handleBackdropClick);
    return () => dialog.removeEventListener("click", handleBackdropClick);
  }, []);

  // Keyboard navigation while open
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, goNext, goPrev]);

  // Image / placeholder progress timer
  useEffect(() => {
    if (!open || !activeStory || isVideoMedia) return;

    const durationMs = (activeStory.duration ?? 5) * 1000;
    let rafId = 0;
    let lastTick = performance.now();

    const tick = (now: number) => {
      if (!isPaused) {
        elapsedRef.current += now - lastTick;
        const pct = Math.min(1, elapsedRef.current / durationMs);
        setProgress(pct);
        if (pct >= 1) {
          goNext();
          return;
        }
      }
      lastTick = now;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [open, activeStory, isVideoMedia, isPaused, goNext]);

  // Sync video playback with pause state
  useEffect(() => {
    const video = videoRef.current;
    if (!open || !isVideoMedia || !video) return;

    if (isPaused) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [open, isVideoMedia, isPaused, index]);

  // Clean up hold timer on unmount
  useEffect(() => {
    return () => {
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    };
  }, []);

  function handleStagePointerDown() {
    wasHoldRef.current = false;
    holdTimerRef.current = setTimeout(() => {
      wasHoldRef.current = true;
      setHoldPaused(true);
    }, 180);
  }

  function handleStagePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }

    if (wasHoldRef.current) {
      setHoldPaused(false);
      wasHoldRef.current = false;
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    if (clickX < rect.width * 0.32) {
      goPrev();
    } else {
      goNext();
    }
  }

  function handleStagePointerCancel() {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setHoldPaused(false);
    wasHoldRef.current = false;
  }

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      onClose={onClose}
      aria-label={`${content.name} stories`}
      className="story-dialog m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-hidden rounded-none border-0 bg-[#101112] p-0 text-white shadow-none backdrop:bg-black/85 backdrop:backdrop-blur-md sm:m-auto sm:h-[min(90dvh,740px)] sm:max-h-[740px] sm:w-[min(92vw,416px)] sm:rounded-[24px] sm:border sm:border-white/15 sm:shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
    >
      {open && activeStory && (
        <div className="relative flex h-full w-full flex-col select-none">
          {/* Top gradient scrim for readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-black/70 via-black/30 to-transparent"
          />

          {/* Progress bars */}
          <div className="absolute inset-x-3 top-3 z-30 flex gap-1.5">
            {stories.map((story, i) => {
              const fill =
                i < index ? 100 : i === index ? Math.round(progress * 1000) / 10 : 0;
              return (
                <div
                  key={story.id}
                  className="h-[2.5px] flex-1 overflow-hidden rounded-full bg-white/30"
                >
                  <div
                    className="h-full rounded-full bg-white transition-none"
                    style={{ width: `${fill}%` }}
                  />
                </div>
              );
            })}
          </div>

          {/* Story header: avatar + handle + controls */}
          <div className="absolute inset-x-3 top-6 z-30 flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              {content.avatarImage ? (
                <Image
                  src={content.avatarImage}
                  alt={content.name}
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full border border-white/25 object-cover"
                />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/15 text-[11px] font-semibold">
                  FB
                </div>
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-[13px] font-semibold leading-tight text-white">
                    femibakre
                  </span>
                  {activeStory.timestamp && (
                    <span className="text-[12px] text-white/65">
                      {activeStory.timestamp}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {/* Pause / Play */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPaused((p) => !p);
                }}
                aria-label={isPaused ? "Resume story" : "Pause story"}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white"
              >
                {isPaused ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7L8 5Z" />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6 5h4v14H6V5Zm8 0h4v14h-4V5Z" />
                  </svg>
                )}
              </button>

              {/* Mute / Unmute (video stories only) */}
              {isVideoMedia && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMuted((m) => !m);
                  }}
                  aria-label={muted ? "Unmute video" : "Mute video"}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white"
                >
                  {muted ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                  )}
                </button>
              )}

              {/* Close */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  closeDialog();
                }}
                aria-label="Close stories"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Interactive tap / hold stage */}
          <div
            onPointerDown={handleStagePointerDown}
            onPointerUp={handleStagePointerUp}
            onPointerLeave={handleStagePointerCancel}
            onPointerCancel={handleStagePointerCancel}
            className="relative flex-1 cursor-pointer overflow-hidden"
          >
            {activeStory.type === "video" && activeStory.src ? (
              <video
                key={activeStory.id}
                ref={videoRef}
                src={activeStory.src}
                poster={activeStory.poster}
                autoPlay
                playsInline
                muted={muted}
                onTimeUpdate={(e) => {
                  const vid = e.currentTarget;
                  if (vid.duration > 0) {
                    setProgress(Math.min(1, vid.currentTime / vid.duration));
                  }
                }}
                onEnded={goNext}
                className="h-full w-full object-cover"
              />
            ) : activeStory.src ? (
              <img
                key={activeStory.id}
                src={activeStory.src}
                alt={activeStory.caption || activeStory.headline || `${content.name} story`}
                className="h-full w-full object-cover"
              />
            ) : (
              /* Placeholder story card until images/videos are added */
              <div
                key={activeStory.id}
                className="flex h-full w-full flex-col justify-center px-7 text-left"
                style={{
                  background:
                    activeStory.gradient ||
                    "linear-gradient(155deg, #18181b 0%, #27272a 100%)",
                }}
              >
                <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/85 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
                  {activeStory.type === "video" ? "Video story slot" : "Photo story slot"}
                </span>
                {activeStory.headline && (
                  <h2 className="text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-white">
                    {activeStory.headline}
                  </h2>
                )}
                {activeStory.caption && (
                  <p className="mt-3 text-[13.5px] leading-[1.6] text-white/80">
                    {activeStory.caption}
                  </p>
                )}
              </div>
            )}

            {/* Bottom caption bar (shown over real media, plus subtle footer nav hint) */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-5 pb-5 pt-14">
              {activeStory.src && activeStory.caption && (
                <p className="mb-2.5 text-[13px] leading-[1.5] text-white/90">
                  {activeStory.caption}
                </p>
              )}
              <div className="flex items-center justify-between text-[11px] text-white/55">
                <span>Tap sides to navigate · Hold to pause</span>
                <span className="tabular-nums">
                  {index + 1} / {stories.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
