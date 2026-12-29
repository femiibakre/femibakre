import type { ReactNode } from "react";

export type BioIconName =
  | "pencil"
  | "smiley"
  | "hammer"
  | "figma"
  | "code"
  | "hourglass"
  | "grad";

function PixelSvg({ children }: { children: ReactNode }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className="pixel-hop inline-block h-[22px] w-[22px] shrink-0 align-[-5px]"
    >
      {children}
    </svg>
  );
}

/**
 * Hand-crafted 24x24 multi-color pixel sprites matching the 24px grid of
 * pixelarticons so every inline icon stays razor-sharp with crispEdges.
 */
export function BioPixelIcon({ name }: { name: BioIconName }) {
  switch (name) {
    case "pencil":
      return (
        <PixelSvg>
          {/* Pink eraser */}
          <rect x="16" y="3" width="3" height="2" fill="#f48b94" />
          <rect x="17" y="4" width="3" height="3" fill="#e86f7c" />
          <rect x="19" y="5" width="2" height="3" fill="#cf5764" />
          {/* Metal ferrule */}
          <rect x="14" y="5" width="2" height="2" fill="#d8dde4" />
          <rect x="15" y="6" width="2" height="2" fill="#aeb6c2" />
          <rect x="16" y="7" width="3" height="2" fill="#8b94a3" />
          {/* Yellow shaft (3-tone diagonal) */}
          <rect x="12" y="7" width="2" height="2" fill="#ffe066" />
          <rect x="13" y="8" width="2" height="2" fill="#f5c542" />
          <rect x="14" y="9" width="3" height="2" fill="#d99a1e" />
          <rect x="10" y="9" width="2" height="2" fill="#ffe066" />
          <rect x="11" y="10" width="2" height="2" fill="#f5c542" />
          <rect x="12" y="11" width="3" height="2" fill="#d99a1e" />
          <rect x="8" y="11" width="2" height="2" fill="#ffe066" />
          <rect x="9" y="12" width="2" height="2" fill="#f5c542" />
          <rect x="10" y="13" width="3" height="2" fill="#d99a1e" />
          <rect x="6" y="13" width="2" height="2" fill="#ffe066" />
          <rect x="7" y="14" width="2" height="2" fill="#f5c542" />
          <rect x="8" y="15" width="3" height="2" fill="#d99a1e" />
          {/* Wood cone */}
          <rect x="5" y="15" width="2" height="2" fill="#f0cfa6" />
          <rect x="6" y="16" width="3" height="2" fill="#dfb380" />
          <rect x="4" y="17" width="3" height="2" fill="#cfa06a" />
          {/* Graphite tip */}
          <rect x="3" y="18" width="2" height="3" fill="#2c2f33" />
          <rect x="3" y="19" width="3" height="2" fill="#101112" />
        </PixelSvg>
      );

    case "smiley":
      return (
        <PixelSvg>
          {/* Outer pixel outline */}
          <rect x="8" y="2" width="8" height="2" fill="#c98a12" />
          <rect x="5" y="4" width="3" height="2" fill="#c98a12" />
          <rect x="16" y="4" width="3" height="2" fill="#c98a12" />
          <rect x="3" y="6" width="2" height="3" fill="#c98a12" />
          <rect x="19" y="6" width="2" height="3" fill="#c98a12" />
          <rect x="2" y="9" width="2" height="6" fill="#c98a12" />
          <rect x="20" y="9" width="2" height="6" fill="#c98a12" />
          <rect x="3" y="15" width="2" height="3" fill="#c98a12" />
          <rect x="19" y="15" width="2" height="3" fill="#c98a12" />
          <rect x="5" y="18" width="3" height="2" fill="#c98a12" />
          <rect x="16" y="18" width="3" height="2" fill="#c98a12" />
          <rect x="8" y="20" width="8" height="2" fill="#c98a12" />
          {/* Golden yellow body */}
          <rect x="8" y="4" width="8" height="16" fill="#ffd447" />
          <rect x="5" y="6" width="14" height="12" fill="#ffd447" />
          <rect x="4" y="9" width="16" height="6" fill="#ffd447" />
          {/* Top specular highlight */}
          <rect x="8" y="4" width="8" height="2" fill="#ffea8a" />
          <rect x="6" y="6" width="3" height="2" fill="#ffea8a" />
          {/* Bottom warm shading */}
          <rect x="8" y="18" width="8" height="2" fill="#f0b624" />
          {/* Eyes */}
          <rect x="8" y="9" width="2" height="3" fill="#101112" />
          <rect x="14" y="9" width="2" height="3" fill="#101112" />
          {/* Smile */}
          <rect x="7" y="14" width="2" height="2" fill="#101112" />
          <rect x="9" y="15" width="6" height="2" fill="#101112" />
          <rect x="15" y="14" width="2" height="2" fill="#101112" />
        </PixelSvg>
      );

    case "hammer":
      return (
        <PixelSvg>
          {/* Steel hammer head + claw */}
          <rect x="5" y="3" width="11" height="2" fill="#e2e6ec" />
          <rect x="4" y="5" width="13" height="3" fill="#b4bcc8" />
          <rect x="5" y="8" width="11" height="1" fill="#7c8491" />
          {/* Hammer face on left */}
          <rect x="3" y="4" width="2" height="5" fill="#9aa2af" />
          <rect x="3" y="4" width="1" height="4" fill="#cfd5de" />
          {/* Curved claw on right */}
          <rect x="17" y="4" width="3" height="2" fill="#9aa2af" />
          <rect x="18" y="6" width="3" height="2" fill="#7c8491" />
          <rect x="19" y="8" width="2" height="2" fill="#68707d" />
          {/* Neck collar */}
          <rect x="10" y="9" width="4" height="2" fill="#7c8491" />
          {/* Wooden handle */}
          <rect x="10" y="11" width="2" height="10" fill="#bd7d48" />
          <rect x="12" y="11" width="2" height="10" fill="#8f582d" />
          <rect x="10" y="21" width="4" height="1" fill="#6e411f" />
        </PixelSvg>
      );

    case "figma":
      return (
        <PixelSvg>
          {/* Top-left red-orange */}
          <rect x="7" y="3" width="5" height="6" fill="#f24e1e" />
          <rect x="6" y="4" width="1" height="4" fill="#f24e1e" />
          {/* Top-right coral */}
          <rect x="12" y="3" width="5" height="6" fill="#ff7262" />
          <rect x="17" y="4" width="1" height="4" fill="#ff7262" />
          {/* Middle-left purple */}
          <rect x="7" y="9" width="5" height="6" fill="#a259ff" />
          <rect x="6" y="10" width="1" height="4" fill="#a259ff" />
          {/* Middle-right cyan circle */}
          <rect x="13" y="9" width="4" height="6" fill="#1abcfe" />
          <rect x="12" y="10" width="6" height="4" fill="#1abcfe" />
          {/* Bottom-left green */}
          <rect x="7" y="15" width="5" height="5" fill="#0acf83" />
          <rect x="6" y="16" width="1" height="3" fill="#0acf83" />
          <rect x="8" y="20" width="3" height="1" fill="#0acf83" />
        </PixelSvg>
      );

    case "code":
      return (
        <PixelSvg>
          {/* Terminal outer frame */}
          <rect x="2" y="4" width="20" height="16" fill="#7c8491" />
          {/* Top chrome bar */}
          <rect x="3" y="5" width="18" height="3" fill="#2c3037" />
          <rect x="4" y="6" width="1" height="1" fill="#ff5f56" />
          <rect x="6" y="6" width="1" height="1" fill="#ffbd2e" />
          <rect x="8" y="6" width="1" height="1" fill="#27c93f" />
          {/* Screen */}
          <rect x="3" y="8" width="18" height="11" fill="#141619" />
          {/* Prompt > */}
          <rect x="5" y="10" width="2" height="1" fill="#83df9a" />
          <rect x="7" y="11" width="2" height="1" fill="#83df9a" />
          <rect x="9" y="12" width="2" height="2" fill="#83df9a" />
          <rect x="7" y="14" width="2" height="1" fill="#83df9a" />
          <rect x="5" y="15" width="2" height="1" fill="#83df9a" />
          {/* Underscore cursor */}
          <rect
            x="13"
            y="15"
            width="5"
            height="2"
            fill="#ededee"
            className="pixel-blink"
          />
        </PixelSvg>
      );

    case "hourglass":
      return (
        <PixelSvg>
          {/* Top & bottom mahogany caps */}
          <rect x="5" y="2" width="14" height="2" fill="#a66a3c" />
          <rect x="6" y="4" width="12" height="1" fill="#7d4d27" />
          <rect x="6" y="19" width="12" height="1" fill="#7d4d27" />
          <rect x="5" y="20" width="14" height="2" fill="#a66a3c" />
          {/* Side glass posts */}
          <rect x="6" y="5" width="1" height="14" fill="#c4ccd6" />
          <rect x="17" y="5" width="1" height="14" fill="#c4ccd6" />
          {/* Glass bulbs */}
          <rect x="7" y="5" width="10" height="4" fill="#e6eef7" />
          <rect x="8" y="9" width="8" height="2" fill="#e6eef7" />
          <rect x="10" y="11" width="4" height="2" fill="#d0dae6" />
          <rect x="8" y="13" width="8" height="2" fill="#e6eef7" />
          <rect x="7" y="15" width="10" height="4" fill="#e6eef7" />
          {/* Golden sand */}
          <rect x="8" y="6" width="8" height="3" fill="#ffd147" />
          <rect x="9" y="9" width="6" height="2" fill="#e0a820" />
          <rect x="11" y="11" width="2" height="5" fill="#f5c542" />
          <rect x="9" y="16" width="6" height="1" fill="#ffd147" />
          <rect x="8" y="17" width="8" height="2" fill="#f5c542" />
          <rect x="7" y="18" width="10" height="1" fill="#d99a1e" />
        </PixelSvg>
      );

    case "grad":
      return (
        <PixelSvg>
          {/* Mortarboard diamond top */}
          <rect x="9" y="4" width="6" height="2" fill="#5b84f5" />
          <rect x="6" y="6" width="12" height="2" fill="#4a73e8" />
          <rect x="2" y="8" width="20" height="2" fill="#3b63d6" />
          <rect x="6" y="10" width="12" height="2" fill="#2f54c4" />
          <rect x="9" y="12" width="6" height="1" fill="#2442a1" />
          {/* Center button */}
          <rect x="11" y="7" width="2" height="2" fill="#ffd147" />
          {/* Cap skull/base */}
          <rect x="6" y="12" width="12" height="4" fill="#2a4ab3" />
          <rect x="7" y="16" width="10" height="2" fill="#1e388c" />
          {/* Gold tassel cord + fringe */}
          <rect x="18" y="10" width="2" height="6" fill="#f5c542" />
          <rect x="17" y="16" width="4" height="3" fill="#ffd147" />
          <rect x="17" y="18" width="4" height="1" fill="#d99a1e" />
        </PixelSvg>
      );
  }
}

export function BioToken({
  icon,
  children,
}: {
  icon: BioIconName;
  children: ReactNode;
}) {
  return (
    <span className="group/bio inline-flex items-baseline gap-[6px] font-medium text-ink">
      <BioPixelIcon name={icon} />
      <span>{children}</span>
    </span>
  );
}
