import { NextResponse } from "next/server";

export type ContributionDay = {
  date: string;
  level: 0 | 1 | 2 | 3 | 4;
  count: number;
};

export type GitHubSkylineData = {
  username: string;
  total: number;
  days: ContributionDay[];
  live: boolean;
};

function parseGitHubContributionsHtml(html: string): {
  total: number;
  days: ContributionDay[];
} {
  // Extract total from heading, e.g. "124 contributions in the last year"
  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  const parsedTotal = totalMatch
    ? Number.parseInt(totalMatch[1].replace(/,/g, ""), 10)
    : 0;

  // Map tooltip counts by cell id (e.g. for="contribution-day-component-0-0")
  const countById = new Map<string, number>();
  const tooltipRegex =
    /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/gi;
  let tipMatch: RegExpExecArray | null;
  while ((tipMatch = tooltipRegex.exec(html)) !== null) {
    const id = tipMatch[1];
    const text = tipMatch[2].replace(/<[^>]+>/g, "").trim();
    const numMatch = text.match(/^([\d,]+)\s+contribution/i);
    countById.set(
      id,
      numMatch ? Number.parseInt(numMatch[1].replace(/,/g, ""), 10) : 0
    );
  }

  // Extract cells with data-date and data-level
  const days: ContributionDay[] = [];
  const tdRegex = /<td\b[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/gi;
  let tdMatch: RegExpExecArray | null;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const tag = tdMatch[0];
    const date = tdMatch[1];
    const levelMatch = tag.match(/data-level="([0-4])"/);
    const idMatch = tag.match(/\bid="([^"]+)"/);
    const level = (levelMatch ? Number(levelMatch[1]) : 0) as 0 | 1 | 2 | 3 | 4;
    const count =
      idMatch && countById.has(idMatch[1])
        ? countById.get(idMatch[1])!
        : level === 0
          ? 0
          : level * 2;
    days.push({ date, level, count });
  }

  days.sort((a, b) => a.date.localeCompare(b.date));

  const computedTotal =
    parsedTotal || days.reduce((sum, d) => sum + d.count, 0);

  return { total: computedTotal, days };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawUser = searchParams.get("user") ?? "femiibakre";
  const username = rawUser.replace(/[^a-zA-Z0-9-]/g, "") || "femiibakre";

  try {
    const res = await fetch(
      `https://github.com/users/${encodeURIComponent(username)}/contributions`,
      {
        headers: {
          "User-Agent": "femibakre-portfolio",
          Accept: "text/html",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      throw new Error(`GitHub responded ${res.status}`);
    }

    const html = await res.text();
    const { total, days } = parseGitHubContributionsHtml(html);

    if (days.length === 0) {
      throw new Error("No contribution days parsed");
    }

    const payload: GitHubSkylineData = {
      username,
      total,
      days,
      live: true,
    };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    return NextResponse.json(
      {
        username,
        total: 0,
        days: [],
        live: false,
      } satisfies GitHubSkylineData,
      { status: 200 }
    );
  }
}
