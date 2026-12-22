// ===================================================================
//  YOUR PORTFOLIO CONTENT
//  --------------------------------------------------------------
//  This is the only file you need to edit to make the site yours.
//  Replace the placeholder text, links, and project details below.
//  Add project thumbnails by dropping images in /public/images and
//  setting the `image` field (see notes on each project).
// ===================================================================

export type GalleryItem = {
  title: string;
  caption?: string;
  src?: string; // e.g. "/images/thumbnails/thumb-1.jpg" or "/videos/video.mp4"
  aspect?: "16/9" | "4/3" | "4/5" | "1/1";
};

export type WorkProject = {
  slug: string; // used in the URL: /work/<slug>
  title: string;
  description: string;
  category: string;
  mediaType: "images" | "videos";
  aspectRatio?: "16/9" | "4/3";
  uploadFolder: string;
  gradient: string; // placeholder thumbnail background
  image?: string; // e.g. "/images/thumbs/project-one.jpg" (overrides gradient)
  video?: string; // e.g. "/videos/video.mp4" (embedded video on detail page)
  comingSoon?: boolean;
  gallery: GalleryItem[];
};

export type SideProject = {
  title: string;
  description: string;
  href?: string; // external link
  gradient: string;
  image?: string;
  comingSoon?: boolean;
};

export type BrandItem = {
  id: string;
  name: string;
  logo?: string; // e.g. "/images/brands/iao-pharma.svg"
  href?: string; // optional link to case study or website
  placeholder?: boolean;
};

export type BuildingChip = {
  label: string;
  href?: string;
  color: string; // little icon square (CSS color or gradient)
};

export type NavItem = { label: string; href: string; action?: "resume" };
export type Social = { label: string; href: string };
export type SpotifyTrack = {
  title: string;
  artist: string;
  spotifyTrackId: string; // from https://open.spotify.com/track/<ID>
  audioUrl?: string; // optional local MP3 in /public/audio/... for full-length playback
};

export type StoryItem = {
  id: string;
  type: "image" | "video";
  src?: string; // e.g. "/stories/story-1.jpg" or "/stories/clip-1.mp4"
  poster?: string; // optional video poster image
  duration?: number; // seconds for images/placeholders (default 5)
  headline?: string; // shown on placeholder cards until src is added
  caption?: string;
  timestamp?: string; // e.g. "2h", "Today"
  gradient?: string; // fallback background until media is added
};

export const content = {
  // --- Identity ---------------------------------------------------
  name: "Femi Bakre",
  pronunciation: "feh-mee bah-kreh",
  pronouns: "he/him",
  title: "Product Designer", // used in the tab title & metadata
  roleHeadline: "a product designer, brand and motion designer, and a cracked thumbnail designer.", // shown after your name in the hero
  email: "bakreoluwafemi22@gmail.com",
  gmailUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=bakreoluwafemi22@gmail.com",
  whatsappUrl: "https://wa.me/2348108145962",
  siteUrl: "https://femibakre.com",
  location: "Lagos",
  timezone: "Africa/Lagos",
  timezoneLabel: "WAT",
  // Live Spotify playlist synced into the Dynamic Island player.
  spotifyPlaylistId: "4aDmkxJBboyq02qE8P42mY",
  spotifyPlaylistUrl:
    "https://open.spotify.com/playlist/4aDmkxJBboyq02qE8P42mY?si=3794821e467847e8",
  // Fallback tracks if the Spotify playlist is unavailable.
  recentlyPlayed: [
    {
      title: "Last Last",
      artist: "Burna Boy",
      spotifyTrackId: "5YbPxJwPfrj7uswNwoF1pJ",
    },
    {
      title: "Essence (feat. Tems)",
      artist: "Wizkid",
      spotifyTrackId: "5FG7Tl93LdH117jEKYl3Cm",
    },
    {
      title: "Pink + White",
      artist: "Frank Ocean",
      spotifyTrackId: "3xKsf9qdS1CyvXSMEid6g8",
    },
  ] as SpotifyTrack[],
  description:
    "Femi Bakre is a product designer creating clear, expressive interfaces for web and mobile products.",

  // Optional: drop a square photo at /public/images/profile.jpg and set
  // avatarImage: "/images/profile.jpg" to replace the initials monogram.
  avatarImage: "/images/profile2.webp",

  // Instagram-style stories opened by clicking your avatar.
  // Drop photos or videos into /public/stories/ and set `src` (e.g. "/stories/clip-1.mp4").
  stories: [
    {
      id: "story-1",
      type: "image",
      // src: "/stories/story-1.jpg",
      duration: 5,
      timestamp: "2h",
      headline: "Coming Soon",
      caption: "coming soon.",
      gradient: "linear-gradient(155deg, #1b1d24 0%, #2d1f3d 48%, #ff5b8a 100%)",
    },
    {
      id: "story-2",
      type: "video",
      // src: "/stories/story-2.mp4",
      duration: 6,
      timestamp: "5h",
      headline: "Coming Soon",
      caption: "coming soon.",
      gradient: "linear-gradient(155deg, #0f172a 0%, #1e3a5f 50%, #7c9cff 100%)",
    },
    {
      id: "story-3",
      type: "image",
      // src: "/stories/story-3.jpg",
      duration: 5,
      timestamp: "1d",
      headline: "Coming Soon",
      caption: "coming soon.",
      gradient: "linear-gradient(155deg, #1c1917 0%, #431407 48%, #f59e0b 100%)",
    },
  ] as StoryItem[],

  // Optional: drop your PDF at /public/resume.pdf to view & download directly on-site.
  resumePdf: "/resume.pdf",
  resumeDownloadName: "Femi-Bakre-Resume.pdf",

  // --- Top-right navigation --------------------------------------
  nav: [
    { label: "Resume", href: "#resume", action: "resume" },
    {
      label: "Email",
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=bakreoluwafemi22@gmail.com",
    },
    { label: "WhatsApp", href: "https://wa.me/2348108145962" },
  ] as NavItem[],

  // --- Hero -------------------------------------------------------
  hero: {
    // Wrap any phrase in _underscores_ to italicize & underline it.
    paragraphs: [
      "An _award-winning designer_ turning ideas into brands, digital products, and things people love to interact with. I'm a _brand and product designer_, _motion and video editor_, _youtube thumbnail designer_, with a soft spot for ambitious ideas, thoughtful details, and making complicated things feel simple.",
    ],
    // The final paragraph reads: "Lately, I've been designing and building
    // <chip> and <chip><closing>". Edit the chips and closing text below.
    building: [
      {
        label: "Coming soon",
        color: "linear-gradient(135deg,#7c9cff,#5b73ff)",
      },
      {
        label: "Coming soon",
        color: "linear-gradient(135deg,#ffb37c,#ff5b8a)",
      },
    ] as BuildingChip[],
    closing:
      ", while studying computer engineering in my 4th year, experimenting with AI, getting closer to the technical side of the products I design, and exploring just how much one person can create.",
  },

  // --- Trusted by brands ------------------------------------------
  trustedBrands: {
    heading: "Trusted by 20 brands",
    description:
      "Pharma, fintech, fashion, food and education. Open any of them to see the work.",
    brands: [
      { id: "iao-pharma", name: "IAO Pharma" },
      { id: "carlos-pharma", name: "Carlos Pharmaceuticals" },
      { id: "kryptfo", name: "Kryptfo" },
      { id: "triple-c", name: "Triple C" },
      { id: "joes-spanish-wines", name: "Joe's Spanish Wines" },
      { id: "design-altitude", name: "Design Altitude" },
      { id: "data-sphere", name: "Data Sphere" },
      { id: "curve", name: "Curve" },
    ] as BrandItem[],
  },

  // --- My work (case studies & showcases) -------------------------
  work: [
    {
      slug: "thumbnaildesigns",
      title: "High-CTR YouTube Thumbnails",
      description:
        "Thumbnails built on visual psychology, extreme contrast, and mobile readability.",
      category: "YouTube Thumbnails",
      mediaType: "images",
      aspectRatio: "16/9",
      uploadFolder: "public/images/thumbnails/",
      gradient: "linear-gradient(135deg,#ffe9e9 0%,#fff3d6 100%)",
      image: "/images/thumbnails/1.webp",
      gallery: [
        {
          title: "Real Or Fake",
          caption: "Thumbnail 01",
          src: "/images/thumbnails/1.webp",
          aspect: "16/9",
        },
        {
          title: "4:00 Hours",
          caption: "Thumbnail 02",
          src: "/images/thumbnails/2.webp",
          aspect: "16/9",
        },
        {
          title: "The Billion Dollar Sport",
          caption: "Thumbnail 03",
          src: "/images/thumbnails/3.webp",
          aspect: "16/9",
        },
        {
          title: "It's All Rigged?",
          caption: "Thumbnail 04",
          src: "/images/thumbnails/4.webp",
          aspect: "16/9",
        },
        {
          title: "Show Me The Money",
          caption: "Thumbnail 05",
          src: "/images/thumbnails/5.webp",
          aspect: "16/9",
        },
        {
          title: "Stablecoin In Nigeria",
          caption: "Thumbnail 06",
          src: "/images/thumbnails/6.webp",
          aspect: "16/9",
        },
        {
          title: "Who Gets Rich?",
          caption: "Thumbnail 07",
          src: "/images/thumbnails/7.webp",
          aspect: "16/9",
        },
        {
          title: "It's All One Big Lie",
          caption: "Thumbnail 08",
          src: "/images/thumbnails/8.webp",
          aspect: "16/9",
        },
        {
          title: "Wild Tech News",
          caption: "Thumbnail 09",
          src: "/images/thumbnails/9.webp",
          aspect: "16/9",
        },
        {
          title: "The AI Bubble Explained",
          caption: "Thumbnail 10",
          src: "/images/thumbnails/10.webp",
          aspect: "16/9",
        },
        {
          title: "I Only Need One Job",
          caption: "Thumbnail 11",
          src: "/images/thumbnails/11.webp",
          aspect: "16/9",
        },
        {
          title: "158 Years Gone",
          caption: "Thumbnail 12",
          src: "/images/thumbnails/12.webp",
          aspect: "16/9",
        },
      ],
    },
    {
      slug: "sportdesigns",
      title: "Sport & Casino Designs",
      description:
        "Matchday posters and high-impact promotional creatives built for sports and iGaming brands.",
      category: "Sport & Casino",
      mediaType: "images",
      aspectRatio: "4/3",
      uploadFolder: "public/images/sport-casino/",
      gradient: "linear-gradient(135deg,#e9efff 0%,#f3ecff 100%)",
      image: "/images/sport-casino/2.jpg",
      gallery: [
        {
          title: "Spain vs France — Matchday",
          caption: "FIFA World Cup Poster",
          src: "/images/sport-casino/2.jpg",
          aspect: "4/5",
        },
        {
          title: "Argentina vs England — Matchday",
          caption: "FIFA World Cup Poster",
          src: "/images/sport-casino/1.jpg",
          aspect: "4/5",
        },
        {
          title: "100% First Deposit Bonus",
          caption: "TreasureLife Promo Creative",
          src: "/images/sport-casino/4.jpg",
          aspect: "4/5",
        },
        {
          title: "Instant Naira & Crypto Deposits",
          caption: "TreasureLife Feature Creative",
          src: "/images/sport-casino/5.jpg",
          aspect: "4/5",
        },
        {
          title: "Spin & Win Big",
          caption: "TreasureLife Casino Campaign",
          src: "/images/sport-casino/3.jpg",
          aspect: "1/1",
        },
      ],
    },
    {
      slug: "project-three",
      title: "Coming Soon",
      description: "Coming soon.",
      category: "Motion Design",
      mediaType: "videos",
      aspectRatio: "16/9",
      uploadFolder: "public/videos/",
      gradient: "linear-gradient(135deg,#eafff3 0%,#e6f2ff 100%)",
      comingSoon: true,
      gallery: [],
    },
    {
      slug: "project-four",
      title: "Coming Soon",
      description: "Coming soon.",
      category: "Brand & Print",
      mediaType: "images",
      aspectRatio: "4/3",
      uploadFolder: "public/images/brand/",
      gradient: "linear-gradient(135deg,#fff4e6 0%,#f0e9ff 100%)",
      comingSoon: true,
      gallery: [],
    },
  ] as WorkProject[],

  // --- Side projects ---------------------------------------------
  sideIntro:
    "I use AI-assisted tools to turn small ideas into working products and learn more about what happens beyond the design file.",
  side: [
    {
      title: "Coming Soon",
      description: "Coming soon.",
      gradient: "linear-gradient(135deg,#fff4e6 0%,#ffe9f0 100%)",
      comingSoon: true,
    },
    {
      title: "Coming Soon",
      description: "Coming soon.",
      gradient: "linear-gradient(135deg,#eefaf0 0%,#e6f7ff 100%)",
      comingSoon: true,
    },
  ] as SideProject[],

  // --- Contact ----------------------------------------------------
  contact: {
    heading: "Open to good conversations.",
    body: "If you're hiring a product designer, building a thoughtful product, or want to discuss an idea, I'd like to hear from you.",
  },

  // --- Footer -----------------------------------------------------
  socials: [
    { label: "X", href: "https://x.com/femiibakre" },
    { label: "Instagram", href: "https://instagram.com/femiibakre" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/femiibakre/" },
    { label: "GitHub", href: "https://github.com/femiibakre" },
  ] as Social[],
  copyrightYear: new Date().getFullYear(),
};
