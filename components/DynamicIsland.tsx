"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { content } from "@/lib/content";
import { CloseIcon } from "./icons";

function formatLocalTime(timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function SpotifyMark({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.58 14.42a.62.62 0 0 1-.86.21c-2.36-1.44-5.32-1.77-8.82-.97a.62.62 0 1 1-.28-1.21c3.83-.88 7.11-.5 9.75 1.11a.62.62 0 0 1 .21.86Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.7-1.66-6.82-2.14-10.02-1.17a.78.78 0 1 1-.45-1.49c3.65-1.11 8.19-.57 11.28 1.33a.78.78 0 0 1 .26 1.07Zm.1-2.83C14.66 8.95 9.33 8.77 6.24 9.71a.94.94 0 1 1-.54-1.8c3.55-1.08 9.44-.87 13.16 1.34a.94.94 0 0 1-.96 1.62Z" />
    </svg>
  );
}

function EqualizerBars({ playing }: { playing: boolean }) {
  return (
    <span aria-hidden="true" className="inline-flex h-3 items-end gap-[2px]">
      <span
        className={`w-[2px] rounded-full bg-[#1db954] transition-all ${
          playing ? "eq-bar h-3" : "h-1 opacity-50"
        }`}
        style={{ animationDelay: "0ms" }}
      />
      <span
        className={`w-[2px] rounded-full bg-[#1db954] transition-all ${
          playing ? "eq-bar h-3" : "h-2 opacity-50"
        }`}
        style={{ animationDelay: "180ms" }}
      />
      <span
        className={`w-[2px] rounded-full bg-[#1db954] transition-all ${
          playing ? "eq-bar h-3" : "h-1.5 opacity-50"
        }`}
        style={{ animationDelay: "340ms" }}
      />
    </span>
  );
}

type TrackMedia = {
  previewUrl: string | null;
  artworkUrl: string | null;
};

type DynamicTrack = {
  title: string;
  artist: string;
  spotifyTrackId: string;
  audioUrl?: string;
  previewUrl?: string | null;
};

export function DynamicIsland() {
  const [time, setTime] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [tracks, setTracks] = useState<DynamicTrack[]>(content.recentlyPlayed);
  const [playlistName, setPlaylistName] = useState<string | null>(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userWantsPlay, setUserWantsPlay] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const [mediaMap, setMediaMap] = useState<Record<string, TrackMedia>>({});

  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const activeTrack = tracks[trackIndex] ?? tracks[0];
  const activeMedia = activeTrack ? mediaMap[activeTrack.spotifyTrackId] : undefined;
  const activeAudioSrc =
    activeTrack?.audioUrl ||
    activeTrack?.previewUrl ||
    activeMedia?.previewUrl ||
    "";

  // Sync live tracks from Femi's Spotify playlist
  useEffect(() => {
    if (!content.spotifyPlaylistId) return;
    let cancelled = false;
    fetch(`/api/playlist?id=${encodeURIComponent(content.spotifyPlaylistId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data?.tracks?.length) return;
        setTracks(data.tracks);
        if (data.playlistName) setPlaylistName(data.playlistName);
        setTrackIndex(0);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Live 24hr clock
  useEffect(() => {
    const update = () => setTime(formatLocalTime(content.timezone));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  // Scroll listener for Dynamic Island elevation
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fetch audio preview + album art for tracks
  useEffect(() => {
    let cancelled = false;
    async function loadTrackMedia(index: number) {
      const track = tracks[index];
      if (!track) return;
      if (mediaMap[track.spotifyTrackId]) return;
      try {
        const res = await fetch(
          `/api/music?q=${encodeURIComponent(`${track.title} ${track.artist}`)}`
        );
        if (!res.ok) return;
        const data = (await res.json()) as TrackMedia;
        if (!cancelled) {
          setMediaMap((prev) => ({ ...prev, [track.spotifyTrackId]: data }));
        }
      } catch {
        // Ignore network fetch errors gracefully
      }
    }
    loadTrackMedia(trackIndex);
    // Preload next track too
    loadTrackMedia((trackIndex + 1) % tracks.length);
    return () => {
      cancelled = true;
    };
  }, [trackIndex, tracks, mediaMap]);

  const attemptPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !audio.src) return false;
    try {
      await audio.play();
      setIsPlaying(true);
      return true;
    } catch {
      setIsPlaying(false);
      return false;
    }
  }, []);

  // Load active track source; only play if the user explicitly started playback
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !activeAudioSrc) return;

    if (audio.src !== activeAudioSrc) {
      audio.src = activeAudioSrc;
      audio.load();
    }

    if (userWantsPlay) {
      attemptPlay();
    }
  }, [activeAudioSrc, userWantsPlay, attemptPlay]);

  // Collapse on Escape or outside click — NEVER stops music!
  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setExpanded(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [expanded]);

  function handleTogglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setUserWantsPlay(false);
    } else {
      setUserWantsPlay(true);
      attemptPlay();
    }
  }

  function handlePrev() {
    setCurrentTime(0);
    setTrackIndex((i) => (i - 1 + tracks.length) % tracks.length);
  }

  function handleNext() {
    setCurrentTime(0);
    setTrackIndex((i) => (i + 1) % tracks.length);
  }

  function handleSeek(e: React.ChangeEvent<HTMLInputElement>) {
    const nextTime = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
    setCurrentTime(nextTime);
  }

  const timeString = time ?? "--:--:--";
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      ref={containerRef}
      className={`fixed left-1/2 z-50 -translate-x-1/2 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled || expanded ? "top-3 sm:top-4" : "top-[37px] sm:top-[41px]"
      }`}
    >
      {/* Persistent audio element — NEVER unmounts when Dynamic Island closes */}
      <audio
        ref={audioRef}
        preload="auto"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 30)}
        onEnded={handleNext}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {!expanded ? (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-expanded={false}
          aria-label={`Local time in ${content.location} is ${timeString} ${content.timezoneLabel}. Click to open music player.`}
          className={`interactive-press group inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[11px] leading-none backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-2 sm:px-3.5 sm:text-[12px] ${
            scrolled
              ? "border-[var(--line)] bg-white/95 shadow-[0_10px_28px_rgba(16,17,18,0.12)]"
              : "border-[var(--line)] bg-[var(--surface-soft)]/90 shadow-[0_2px_10px_rgba(16,17,18,0.04)] hover:bg-white"
          }`}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-emerald-500"
          />
          <span className="font-medium text-ink">{content.location}</span>
          <span aria-hidden="true" className="text-[var(--ink-faint)]">
            ·
          </span>
          <time className="font-medium tabular-nums tracking-tight text-ink">
            {timeString}
          </time>
          <span className="hidden text-[var(--ink-faint)] sm:inline">
            {content.timezoneLabel}
          </span>
          <span
            aria-hidden="true"
            className="ml-0.5 flex items-center border-l border-[var(--line)] pl-1.5 sm:pl-2"
          >
            <EqualizerBars playing={isPlaying} />
          </span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label="Dynamic Island Music Player"
          className="w-[344px] max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-[28px] border border-white/15 bg-[#101112]/95 p-4 text-white shadow-[0_24px_60px_rgba(16,17,18,0.34)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          {/* Top row: clock + collapse */}
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-[11.5px] leading-none">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-emerald-400"
              />
              <span className="font-medium text-white">{content.location}</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <time className="font-medium tabular-nums text-white/90">
                {timeString}
              </time>
              <span className="text-white/50">{content.timezoneLabel}</span>
            </div>

            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Collapse Dynamic Island"
              className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/75 transition-colors hover:bg-white/20 hover:text-white"
            >
              <CloseIcon className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Track info + artwork */}
          {activeTrack && (
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white/10">
                {activeMedia?.artworkUrl ? (
                  <img
                    src={activeMedia.artworkUrl}
                    alt={`${activeTrack.title} cover art`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-500/40 to-neutral-800">
                    <SpotifyMark className="h-5 w-5 text-[#1db954]" />
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#1db954]">
                  <SpotifyMark className="h-3 w-3 shrink-0" />
                  <span className="truncate">
                    {playlistName
                      ? `${playlistName} · ${isPlaying ? "Playing" : "Paused"}`
                      : isPlaying
                      ? "Now Playing"
                      : "Paused"}
                  </span>
                </div>
                <div className="truncate text-[14px] font-semibold text-white">
                  {activeTrack.title}
                </div>
                <div className="truncate text-[12px] text-white/60">
                  {activeTrack.artist}
                </div>
              </div>

              <EqualizerBars playing={isPlaying} />
            </div>
          )}

          {/* Scrubber */}
          <div className="mt-3.5">
            <input
              type="range"
              min={0}
              max={duration || 30}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              aria-label="Seek track position"
              className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-white"
              style={{
                background: `linear-gradient(to right, #ffffff ${progressPct}%, rgba(255,255,255,0.18) ${progressPct}%)`,
              }}
            />
            <div className="mt-1 flex justify-between text-[10px] tabular-nums text-white/45">
              <span>{formatSeconds(currentTime)}</span>
              <span>{formatSeconds(duration)}</span>
            </div>
          </div>

          {/* Playback controls: Previous / Play-Pause / Next */}
          <div className="mt-2 flex items-center justify-between">
            <a
              href={content.spotifyPlaylistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-medium text-white/55 transition-colors hover:text-[#1db954]"
            >
              Playlist ↗
            </a>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous track"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 6h2v12H6V6Zm3.5 6 8.5 6V6l-8.5 6Z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#101112] transition-transform hover:scale-105 active:scale-95"
              >
                {isPlaying ? (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 5h4v14H6V5Zm8 0h4v14h-4V5Z" />
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className="translate-x-[1px]">
                    <path d="M8 5v14l11-7L8 5Z" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next track"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 6h2v12h-2V6ZM6 18l8.5-6L6 6v12Z" />
                </svg>
              </button>
            </div>

            <span className="text-[10.5px] tabular-nums text-white/40">
              {trackIndex + 1}/{tracks.length}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
