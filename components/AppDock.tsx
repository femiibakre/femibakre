import type { ReactNode } from "react";

type AppItem = {
  id: string;
  name: string;
  bg: string;
  ring?: string;
  icon: ReactNode;
};

const apps: AppItem[] = [
  {
    id: "figma",
    name: "Figma",
    bg: "#1E1E1E",
    icon: (
      <svg viewBox="0 0 38 57" className="h-[22px] w-auto" aria-hidden>
        <path
          d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z"
          fill="#1ABCFE"
        />
        <path
          d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z"
          fill="#0ACF83"
        />
        <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
        <path
          d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z"
          fill="#F24E1E"
        />
        <path
          d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z"
          fill="#A259FF"
        />
      </svg>
    ),
  },
  {
    id: "photoshop",
    name: "Photoshop",
    bg: "#001E36",
    icon: (
      <span className="select-none text-[16px] font-bold leading-none tracking-[-0.04em] text-[#31A8FF]">
        Ps
      </span>
    ),
  },
  {
    id: "illustrator",
    name: "Illustrator",
    bg: "#330000",
    icon: (
      <span className="select-none text-[16px] font-bold leading-none tracking-[-0.04em] text-[#FF9A00]">
        Ai
      </span>
    ),
  },
  {
    id: "after-effects",
    name: "After Effects",
    bg: "#00005B",
    icon: (
      <span className="select-none text-[16px] font-bold leading-none tracking-[-0.04em] text-[#9999FF]">
        Ae
      </span>
    ),
  },
  {
    id: "higgsfield",
    name: "Higgsfield",
    bg: "#0C0C0E",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[20px] w-[20px]" fill="none" aria-hidden>
        <path
          d="M5.5 5v14M18.5 5v14M5.5 12h13"
          stroke="#D4FF00"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: "claude",
    name: "Claude",
    bg: "#D97757",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" aria-hidden>
        <g stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round">
          <path d="M12 3.5v17" />
          <path d="M3.5 12h17" />
          <path d="M5.8 5.8 18.2 18.2" />
          <path d="M18.2 5.8 5.8 18.2" />
        </g>
        <circle cx="12" cy="12" r="2.2" fill="#D97757" />
      </svg>
    ),
  },
  {
    id: "gemini",
    name: "Gemini",
    bg: "linear-gradient(145deg, #FFFFFF 0%, #EEF2FF 100%)",
    ring: "ring-1 ring-inset ring-black/6",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" aria-hidden>
        <defs>
          <linearGradient id="gemini-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4E86F5" />
            <stop offset="52%" stopColor="#9B72CB" />
            <stop offset="100%" stopColor="#D96570" />
          </linearGradient>
        </defs>
        <path
          d="M12 2.2c.6 5.2 4.6 9.2 9.8 9.8-5.2.6-9.2 4.6-9.8 9.8-.6-5.2-4.6-9.2-9.8-9.8 5.2-.6 9.2-4.6 9.8-9.8Z"
          fill="url(#gemini-grad)"
        />
      </svg>
    ),
  },
  {
    id: "canva",
    name: "Canva",
    bg: "linear-gradient(135deg, #00C4CC 0%, #3B82F6 48%, #7D2AE8 100%)",
    icon: (
      <span className="select-none font-serif text-[20px] font-semibold italic leading-none text-white">
        C
      </span>
    ),
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    bg: "#101112",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[21px] w-[21px]" fill="none" aria-hidden>
        <path
          d="M12 4.2a3.8 3.8 0 0 1 3.5 2.3 3.8 3.8 0 0 1 3.7 4.7 3.8 3.8 0 0 1-1.6 4.7 3.8 3.8 0 0 1-4.8 3.3 3.8 3.8 0 0 1-4.9-1.2 3.8 3.8 0 0 1-2.5-5.3 3.8 3.8 0 0 1 2.2-4.7A3.8 3.8 0 0 1 12 4.2Z"
          stroke="#FFFFFF"
          strokeWidth="1.65"
        />
        <polygon
          points="12,8.5 15,10.2 15,13.8 12,15.5 9,13.8 9,10.2"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          fill="none"
        />
      </svg>
    ),
  },
  {
    id: "spotify",
    name: "Spotify",
    bg: "#121212",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="9.5" fill="#1ED760" />
        <path
          d="M7.6 9.7c3-.9 6.7-.6 9.3.8"
          stroke="#121212"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M8.4 12.6c2.4-.7 5.4-.4 7.5.7"
          stroke="#121212"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M9.2 15.3c1.8-.5 4.1-.3 5.7.6"
          stroke="#121212"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "youtube",
    name: "YouTube",
    bg: "#FF0033",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="#FFFFFF" aria-hidden>
        <path d="M9.5 7.4v9.2l7.8-4.6-7.8-4.6Z" />
      </svg>
    ),
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    bg: "linear-gradient(180deg, #43E97B 0%, #25D366 55%, #16A34A 100%)",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" aria-hidden>
        <path
          d="M12 4a7.8 7.8 0 0 0-6.7 11.8L4.2 19.8l4.1-1.1A7.8 7.8 0 1 0 12 4Z"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 9.2c.2-.3.5-.3.7-.1l.8 1c.2.2.2.5 0 .7l-.4.4c.4.8 1.1 1.5 1.9 1.9l.4-.4c.2-.2.5-.2.7 0l1 .8c.2.2.2.5-.1.7-.5.5-1.4.7-2.2.4-1.5-.6-3-2.1-3.6-3.6-.3-.8-.1-1.7.4-2.2Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: "telegram",
    name: "Telegram",
    bg: "linear-gradient(180deg, #37AEE2 0%, #1E96C8 100%)",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] -translate-x-[0.5px]" fill="none" aria-hidden>
        <path
          d="M19.8 5.2 3.8 11.4c-.9.35-.88 1.63.04 1.95l3.95 1.37 1.53 4.68c.23.7 1.13.9 1.63.36l2.2-2.38 3.92 2.88c.66.49 1.6.13 1.77-.68l2.22-12.92c.15-.88-.7-1.59-1.26-1.46Z"
          fill="#FFFFFF"
        />
        <path
          d="M9.3 14.3 17 8.4l-6.1 7.1-.3 2.7-1.3-3.9Z"
          fill="#C8E6F5"
        />
      </svg>
    ),
  },
  {
    id: "x",
    name: "X",
    bg: "#000000",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="#FFFFFF" aria-hidden>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export function AppDock() {
  return (
    <section
      aria-label="Tools and apps"
      className="enter-stage mt-8 flex justify-center [--enter-delay:260ms] sm:mt-10"
    >
      <div className="ios-glass-dock inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-[22px] p-2.5 sm:flex-nowrap sm:gap-1.5 sm:rounded-[22px] sm:px-2.5 sm:py-2">
        {apps.map((app) => (
          <div
            key={app.id}
            tabIndex={0}
            aria-label={app.name}
            className="group relative flex flex-col items-center outline-none"
          >
            {/* Floating iOS-style tooltip */}
            <span
              role="tooltip"
              className="ios-glass-dark pointer-events-none absolute -top-9 z-20 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-1 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
            >
              {app.name}
            </span>

            {/* Squircle app icon */}
            <div
              className={`ios-squircle flex h-[38px] w-[38px] items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.12] group-focus-visible:-translate-y-1.5 group-focus-visible:scale-[1.12] sm:h-[34px] sm:w-[34px] ${
                app.ring ?? ""
              }`}
              style={{ background: app.bg }}
            >
              {app.icon}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
