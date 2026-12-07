"use client";

import { useState } from "react";
import Image from "next/image";
import { content } from "@/lib/content";
import { StoryViewer } from "./StoryViewer";

function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Avatar() {
  const [storiesOpen, setStoriesOpen] = useState(false);
  const hasStories = content.stories.length > 0;

  return (
    <>
      <button
        type="button"
        onClick={() => hasStories && setStoriesOpen(true)}
        aria-label={`View ${content.name}'s stories`}
        aria-haspopup="dialog"
        className="interactive-press group block cursor-pointer rounded-full transition-transform duration-200 hover:scale-[1.04]"
      >
        <div className="story-ring">
          <div className="relative z-10 rounded-full bg-white p-[2px]">
            {content.avatarImage ? (
              <Image
                src={content.avatarImage}
                alt={content.name}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-[13px] font-semibold text-white">
                {initials(content.name)}
              </div>
            )}
          </div>
        </div>
      </button>

      {hasStories && (
        <StoryViewer
          open={storiesOpen}
          onClose={() => setStoriesOpen(false)}
          stories={content.stories}
        />
      )}
    </>
  );
}
