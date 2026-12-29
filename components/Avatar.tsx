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
  if (size === "portrait") {
    return (
      <div className="pixel-frame relative h-20 w-20 shrink-0 bg-[var(--surface)] min-[701px]:h-[108px] min-[701px]:w-[108px]">
        {content.avatarImage ? (
          <Image
            src={content.avatarImage}
            alt={content.name}
            fill
            priority
            sizes="108px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-ink text-[22px] font-medium text-white">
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
