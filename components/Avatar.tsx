import Image from "next/image";
import { content } from "@/lib/content";

function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Avatar({ size = "sm" }: { size?: "sm" | "portrait" }) {
  const isPortrait = size === "portrait";

  if (isPortrait) {
    return (
      <div className="h-[132px] w-[118px] overflow-hidden rounded-[26px] border border-black/[0.08] bg-white shadow-[0_6px_20px_-10px_rgba(16,17,18,0.12)]">
        {content.avatarImage ? (
          <Image
            src={content.avatarImage}
            alt={content.name}
            width={118}
            height={132}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-ink text-[22px] font-semibold text-white">
            {initials(content.name)}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="h-11 w-11 overflow-hidden rounded-full border border-black/[0.08] bg-white">
      {content.avatarImage ? (
        <Image
          src={content.avatarImage}
          alt={content.name}
          width={44}
          height={44}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-ink text-[13px] font-semibold text-white">
          {initials(content.name)}
        </div>
      )}
    </div>
  );
}
