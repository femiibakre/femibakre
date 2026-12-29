/**
 * Bespoke crispEdges pixel-art studio scene for the footer — desk, monitor
 * with blinking cursor, coffee mug with rising steam, potted cactus, window,
 * framed Nigerian flag, resting cat with animated tail, and contribution-tile floor.
 */
export function PixelStudio() {
  return (
    <div
      aria-hidden="true"
      className="mt-14 w-full overflow-hidden rounded-[16px] border border-[var(--line)] bg-[#f7f8f7] min-[701px]:mt-16"
    >
      <svg
        viewBox="0 0 184 40"
        shapeRendering="crispEdges"
        className="block h-auto min-h-[140px] w-full object-cover"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* Wall backdrop */}
        <rect x="0" y="0" width="184" height="32" fill="#f7f8f7" />
        {/* Subtle baseboard */}
        <rect x="0" y="31" width="184" height="1" fill="#e1e3e6" />

        {/* Floor with subtle GitHub-green contribution tile accents */}
        <rect x="0" y="32" width="184" height="8" fill="#eef0f2" />
        <rect x="8" y="34" width="4" height="4" fill="#c7f0d2" />
        <rect x="14" y="34" width="4" height="4" fill="#83df9a" />
        <rect x="20" y="34" width="4" height="4" fill="#e1e3e6" />
        <rect x="32" y="34" width="4" height="4" fill="#c7f0d2" />
        <rect x="50" y="34" width="4" height="4" fill="#83df9a" />
        <rect x="56" y="34" width="4" height="4" fill="#42b465" />
        <rect x="92" y="34" width="4" height="4" fill="#c7f0d2" />
        <rect x="118" y="34" width="4" height="4" fill="#83df9a" />
        <rect x="124" y="34" width="4" height="4" fill="#c7f0d2" />
        <rect x="144" y="34" width="4" height="4" fill="#42b465" />
        <rect x="150" y="34" width="4" height="4" fill="#83df9a" />
        <rect x="168" y="34" width="4" height="4" fill="#c7f0d2" />

        {/* Left bookshelf */}
        <rect x="8" y="10" width="18" height="22" fill="#d8dce0" />
        <rect x="9" y="11" width="16" height="6" fill="#eceef0" />
        <rect x="9" y="18" width="16" height="6" fill="#eceef0" />
        <rect x="9" y="25" width="16" height="6" fill="#eceef0" />
        {/* Books */}
        <rect x="10" y="13" width="2" height="4" fill="#216e39" />
        <rect x="13" y="12" width="2" height="5" fill="#42b465" />
        <rect x="16" y="14" width="3" height="3" fill="#101112" />
        <rect x="20" y="13" width="2" height="4" fill="#73787f" />
        <rect x="11" y="20" width="3" height="4" fill="#4f5358" />
        <rect x="15" y="19" width="2" height="5" fill="#83df9a" />
        <rect x="18" y="20" width="2" height="4" fill="#2d7844" />
        <rect x="21" y="21" width="3" height="3" fill="#101112" />
        <rect x="10" y="27" width="4" height="4" fill="#73787f" />
        <rect x="16" y="26" width="2" height="5" fill="#42b465" />
        <rect x="19" y="27" width="4" height="4" fill="#4f5358" />

        {/* Window with sky + subtle cloud */}
        <rect x="34" y="6" width="28" height="17" fill="#d8dce0" />
        <rect x="35" y="7" width="26" height="15" fill="#e6f4ea" />
        <rect x="39" y="10" width="7" height="2" fill="#ffffff" />
        <rect x="41" y="9" width="4" height="1" fill="#ffffff" />
        <rect x="52" y="13" width="6" height="2" fill="#ffffff" />
        {/* Window muntins */}
        <rect x="47" y="7" width="2" height="15" fill="#d8dce0" />
        <rect x="35" y="14" width="26" height="1" fill="#d8dce0" />
        {/* Window sill */}
        <rect x="33" y="23" width="30" height="1" fill="#c5cad0" />

        {/* Potted cactus next to window */}
        <rect x="65" y="27" width="6" height="5" fill="#c47c54" />
        <rect x="64" y="26" width="8" height="1" fill="#d68d65" />
        <rect x="67" y="19" width="2" height="7" fill="#2d7844" />
        <rect x="65" y="21" width="2" height="2" fill="#42b465" />
        <rect x="65" y="20" width="1" height="1" fill="#42b465" />
        <rect x="69" y="22" width="2" height="2" fill="#42b465" />
        <rect x="70" y="21" width="1" height="1" fill="#42b465" />

        {/* Framed Nigerian flag on wall */}
        <rect x="122" y="8" width="15" height="10" fill="#101112" />
        <rect x="123" y="9" width="13" height="8" fill="#ffffff" />
        <rect x="124" y="10" width="3" height="6" fill="#1b8a4b" />
        <rect x="127" y="10" width="5" height="6" fill="#ffffff" />
        <rect x="132" y="10" width="3" height="6" fill="#1b8a4b" />

        {/* Desk */}
        <rect x="76" y="23" width="42" height="2" fill="#2b2e33" />
        <rect x="78" y="25" width="2" height="7" fill="#4f5358" />
        <rect x="114" y="25" width="2" height="7" fill="#4f5358" />

        {/* Monitor on desk */}
        <rect x="86" y="11" width="20" height="10" fill="#101112" />
        <rect x="87" y="12" width="18" height="8" fill="#1b1d20" />
        {/* Code / design lines on monitor */}
        <rect x="89" y="14" width="6" height="1" fill="#83df9a" />
        <rect x="89" y="16" width="10" height="1" fill="#73787f" />
        <rect x="89" y="18" width="4" height="1" fill="#42b465" />
        {/* Blinking terminal cursor */}
        <rect
          x="94"
          y="18"
          width="2"
          height="1"
          fill="#83df9a"
          className="pixel-blink"
        />
        {/* Monitor stand */}
        <rect x="95" y="21" width="2" height="2" fill="#4f5358" />
        <rect x="92" y="22" width="8" height="1" fill="#73787f" />

        {/* Desk lamp (right side of desk) */}
        <rect x="110" y="22" width="5" height="1" fill="#4f5358" />
        <rect x="112" y="17" width="1" height="5" fill="#73787f" />
        <rect x="109" y="15" width="4" height="2" fill="#101112" />
        <rect x="109" y="17" width="3" height="1" fill="#fde68a" />

        {/* Coffee mug + rising steam */}
        <rect x="79" y="20" width="4" height="3" fill="#101112" />
        <rect x="83" y="21" width="1" height="1" fill="#101112" />
        <rect
          x="80"
          y="18"
          width="1"
          height="1"
          fill="#a1a6ad"
          className="pixel-steam"
        />
        <rect
          x="82"
          y="17"
          width="1"
          height="1"
          fill="#a1a6ad"
          className="pixel-steam"
        />

        {/* Resting pixel cat on floor (right side) */}
        <rect x="148" y="28" width="9" height="4" fill="#101112" />
        <rect x="146" y="26" width="5" height="4" fill="#101112" />
        <rect x="146" y="25" width="1" height="1" fill="#101112" />
        <rect x="150" y="25" width="1" height="1" fill="#101112" />
        {/* Cat eyes */}
        <rect x="147" y="27" width="1" height="1" fill="#83df9a" />
        <rect x="149" y="27" width="1" height="1" fill="#83df9a" />
        {/* Animated cat tail (alternating 2 frames) */}
        <g className="pixel-tail-a">
          <rect x="157" y="29" width="2" height="1" fill="#101112" />
          <rect x="159" y="27" width="1" height="2" fill="#101112" />
        </g>
        <g className="pixel-tail-b">
          <rect x="157" y="30" width="3" height="1" fill="#101112" />
          <rect x="160" y="28" width="1" height="2" fill="#101112" />
        </g>

        {/* Tall floor plant far right */}
        <rect x="169" y="26" width="7" height="6" fill="#d8dce0" />
        <rect x="172" y="16" width="1" height="10" fill="#2d7844" />
        <rect x="169" y="18" width="3" height="2" fill="#42b465" />
        <rect x="173" y="17" width="3" height="2" fill="#42b465" />
        <rect x="170" y="21" width="2" height="2" fill="#83df9a" />
        <rect x="173" y="21" width="3" height="2" fill="#2d7844" />
        <rect x="171" y="14" width="3" height="2" fill="#83df9a" />
      </svg>
    </div>
  );
}
