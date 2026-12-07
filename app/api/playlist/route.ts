import { NextRequest, NextResponse } from "next/server";

export type PlaylistTrack = {
  title: string;
  artist: string;
  spotifyTrackId: string;
  previewUrl?: string | null;
};

type PlaylistResponse = {
  playlistName: string | null;
  tracks: PlaylistTrack[];
};

const cache = new Map<string, { data: PlaylistResponse; expiresAt: number }>();

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id")?.trim();
  if (!id || !/^[a-zA-Z0-9]+$/.test(id)) {
    return NextResponse.json(
      { playlistName: null, tracks: [] },
      { status: 400 }
    );
  }

  const cached = cache.get(id);
  if (cached && cached.expiresAt > Date.now()) {
    return NextResponse.json(cached.data);
  }

  try {
    const embedUrl = `https://open.spotify.com/embed/playlist/${id}`;
    const res = await fetch(embedUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json({ playlistName: null, tracks: [] });
    }

    const html = await res.text();
    const match = html.match(
      /<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/
    );
    if (!match?.[1]) {
      return NextResponse.json({ playlistName: null, tracks: [] });
    }

    const nextData = JSON.parse(match[1]);
    const entity = nextData?.props?.pageProps?.state?.data?.entity;
    const rawTracks = Array.isArray(entity?.trackList) ? entity.trackList : [];

    const tracks: PlaylistTrack[] = rawTracks
      .map((t: Record<string, unknown>) => {
        const uri = typeof t.uri === "string" ? t.uri : "";
        const trackId = uri.startsWith("spotify:track:")
          ? uri.replace("spotify:track:", "")
          : "";
        const preview =
          t.audioPreview &&
          typeof t.audioPreview === "object" &&
          "url" in t.audioPreview
            ? String((t.audioPreview as { url?: string }).url || "")
            : null;
        return {
          title: typeof t.title === "string" ? t.title : "Untitled",
          artist: typeof t.subtitle === "string" ? t.subtitle : "Unknown Artist",
          spotifyTrackId: trackId,
          previewUrl: preview || null,
        };
      })
      .filter((t: PlaylistTrack) => Boolean(t.title && t.spotifyTrackId));

    const data: PlaylistResponse = {
      playlistName: typeof entity?.name === "string" ? entity.name : null,
      tracks,
    };

    cache.set(id, { data, expiresAt: Date.now() + 10 * 60 * 1000 });
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ playlistName: null, tracks: [] });
  }
}
