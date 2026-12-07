import { NextRequest, NextResponse } from "next/server";

type PreviewResult = {
  previewUrl: string | null;
  artworkUrl: string | null;
};

const cache = new Map<string, PreviewResult>();

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim();
  if (!q) {
    return NextResponse.json({ previewUrl: null, artworkUrl: null }, { status: 400 });
  }

  const cached = cache.get(q.toLowerCase());
  if (cached) {
    return NextResponse.json(cached);
  }

  try {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(
      q
    )}&media=music&entity=song&limit=1`;
    const res = await fetch(url, { next: { revalidate: 86400 } });
    if (!res.ok) {
      return NextResponse.json({ previewUrl: null, artworkUrl: null });
    }
    const data = await res.json();
    const hit = data?.results?.[0];
    const result: PreviewResult = {
      previewUrl: hit?.previewUrl ?? null,
      artworkUrl: hit?.artworkUrl100
        ? String(hit.artworkUrl100).replace("100x100bb", "300x300bb")
        : null,
    };
    cache.set(q.toLowerCase(), result);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ previewUrl: null, artworkUrl: null });
  }
}
