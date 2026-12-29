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
  poster?: string; // optional video poster frame
  aspect?: "16/9" | "4/3" | "4/5" | "1/1";
};

export type WorkProject = {
  slug: string; // used in the URL: /work/<slug>
  title: string;
  description: string;
  category: string;
  mediaType: "images" | "videos";
  aspectRatio?: "16/9" | "4/3";
  galleryColumns?: 1 | 2 | 3;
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
  tagline?: string;
};

export type WritingPost = {
  slug: string;
  title: string;
  date: string;
  summary?: string;
  href?: string;
};

export type NavItem = { label: string; href: string };

export type ResumeExperience = {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  icon: "freelance" | "car" | "agency";
  bullets: string[];
};

export type ResumeProduct = {
  name: string;
  status: string;
  color: string;
  href?: string;
  description: string;
};

export type ResumeEducation = {
  degree: string;
  institution: string;
  period: string;
  details?: string;
};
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
  title: "Design Engineer", // used in the tab title, hero subtitle & metadata
  roleHeadline: "a product designer, brand and motion designer, and a cracked thumbnail designer.", // shown after your name in the hero
  email: "bakreoluwafemi22@gmail.com",
  gmailUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=bakreoluwafemi22@gmail.com",
  whatsappUrl: "https://wa.me/2348108145962",
  githubUsername: "femiibakre", // powers the contribution skyline on the homepage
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
    { label: "Resume", href: "/resume" },
    { label: "Writing", href: "/writing" },
    { label: "Gallery", href: "/gallery" },
  ] as NavItem[],

  // --- Hero -------------------------------------------------------
  hero: {
    // Supported inline tokens: [pencil:word], [smiley:word], [hammer:word],
    // [figma:word], [code:word], [hourglass:word], [grad:word], or _italic_.
    paragraphs: [
      "I started [pencil:designing] in 2022, and I've spent every year since working out how to give people the best [smiley:experience] a product can. I've also always liked [hammer:building] things myself, so I learned to take my designs from [figma:Figma] all the way to [code:code].",
    ],
    // The middle paragraph reads: "<buildingLead> <chip> and <chip><closing>".
    buildingLead: "Now I solve the whole problem. Building",
    building: [
      {
        label: "Orynlabs",
        color: "linear-gradient(135deg,#7c9cff,#5b73ff)",
        tagline: "Design & engineering studio building clear digital products.",
      },
      {
        label: "Teeketafrica",
        color: "linear-gradient(135deg,#ffb37c,#ff5b8a)",
        tagline: "Modern event discovery and ticketing built for Africa.",
      },
    ] as BuildingChip[],
    closing: ", and I build them with the same care I design with.",
    education:
      "I'm currently in my [hourglass:4th year] in computer engineering, and I'm a few semesters away from getting my [grad:BSc] in Engineering.",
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
      galleryColumns: 3,
      uploadFolder: "public/images/thumbnails/",
      gradient: "linear-gradient(135deg,#ffe9e9 0%,#fff3d6 100%)",
      image: "/images/thumbnails/3.webp",
      gallery: [
        {
          title: "Real Or Fake",
          caption: "Thumbnail 01",
          src: "/images/thumbnails/1.webp",
          aspect: "16/9",
        },
        {
          title: "Watch Before Moving!",
          caption: "Thumbnail 02",
          src: "/images/thumbnails/13.jpg",
          aspect: "16/9",
        },
        {
          title: "The Billion Dollar Sport",
          caption: "Thumbnail 03",
          src: "/images/thumbnails/3.webp",
          aspect: "16/9",
        },
        {
          title: "4:00 Hours",
          caption: "Thumbnail 04",
          src: "/images/thumbnails/2.webp",
          aspect: "16/9",
        },
        {
          title: "It's All Rigged?",
          caption: "Thumbnail 05",
          src: "/images/thumbnails/4.webp",
          aspect: "16/9",
        },
        {
          title: "Show Me The Money",
          caption: "Thumbnail 06",
          src: "/images/thumbnails/5.webp",
          aspect: "16/9",
        },
        {
          title: "Stablecoin In Nigeria",
          caption: "Thumbnail 07",
          src: "/images/thumbnails/6.webp",
          aspect: "16/9",
        },
        {
          title: "Who Gets Rich?",
          caption: "Thumbnail 08",
          src: "/images/thumbnails/7.webp",
          aspect: "16/9",
        },
        {
          title: "It's All One Big Lie",
          caption: "Thumbnail 09",
          src: "/images/thumbnails/8.webp",
          aspect: "16/9",
        },
        {
          title: "Wild Tech News",
          caption: "Thumbnail 10",
          src: "/images/thumbnails/9.webp",
          aspect: "16/9",
        },
        {
          title: "The AI Bubble Explained",
          caption: "Thumbnail 11",
          src: "/images/thumbnails/10.webp",
          aspect: "16/9",
        },
        {
          title: "I Only Need One Job",
          caption: "Thumbnail 12",
          src: "/images/thumbnails/11.webp",
          aspect: "16/9",
        },
        {
          title: "158 Years Gone",
          caption: "Thumbnail 13",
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
      slug: "motiondesigns",
      title: "Motion Designs",
      description:
        "Product launch films and motion ads crafted with crisp pacing, kinetic typography, and clean transitions.",
      category: "Motion Design",
      mediaType: "videos",
      aspectRatio: "16/9",
      uploadFolder: "public/videos/",
      gradient: "linear-gradient(135deg,#eafff3 0%,#e6f2ff 100%)",
      image: "/images/motion/sixtyfour.jpg",
      video: "/videos/sixtyfour-atlas-product-ad.mp4",
      gallery: [
        {
          title: "CaldotCare Ad",
          caption: "Motion Ad · 01",
          src: "/videos/caldotcare-ad.mp4",
          poster: "/images/motion/caldot.jpg",
          aspect: "16/9",
        },
        {
          title: "Teeket Product Ad",
          caption: "Product Film · 02",
          src: "/videos/teeket-product-ad.mp4",
          poster: "/images/motion/teeket.jpg",
          aspect: "16/9",
        },
        {
          title: "SixtyFour Atlas Product Ad",
          caption: "Product Film · 03",
          src: "/videos/sixtyfour-atlas-product-ad.mp4",
          poster: "/images/motion/sixtyfour.jpg",
          aspect: "16/9",
        },
      ],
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

  // --- Writing (/writing page) -----------------------------------
  writingIntro:
    "Notes on product design, visual craft, YouTube thumbnail psychology, and building from Figma to code.",
  writing: [] as WritingPost[],

  // --- Gallery (/gallery page) -----------------------------------
  galleryIntro:
    "A visual archive of selected thumbnails, matchday posters, brand explorations, and campaign visuals.",
  gallery: [] as GalleryItem[],

  // --- Resume (/resume page) -------------------------------------
  resume: {
    headline: "Design Engineer",
    phone: "+234 810 814 5962",
    locationLabel: "Remote — Lagos & Ogun State, Nigeria",
    linkedinLabel: "linkedin.com/in/femiibakre",
    linkedinUrl: "https://www.linkedin.com/in/femiibakre/",
    summary:
      "Designer and builder creating clear, high-impact visual identities, digital products, and YouTube thumbnails since 2022 — taking ideas from Figma all the way to code while completing a B.Eng. in Computer Engineering.",
    experience: [
      {
        company: "Freelance",
        role: "Product, Brand & Thumbnail Designer",
        period: "2022 – Present",
        current: true,
        icon: "freelance",
        bullets: [
          "Developed comprehensive brand identities, digital assets, and high-impact visual designs tailored to the strategic goals of diverse startups and businesses.",
          "Designed high-CTR YouTube thumbnails and sports/iGaming promotional campaigns grounded in visual psychology, strong contrast, and mobile readability.",
        ],
      },
      {
        company: "CaldotCare",
        role: "Designer",
        period: "Mar 2026 – Oct 2026",
        icon: "car",
        bullets: [
          "Created engaging marketing visuals and cohesive brand assets to promote vehicle care and maintenance services across physical and digital channels.",
        ],
      },
      {
        company: "TKN Agency",
        role: "Creative Lead",
        period: "May 2025 – Nov 2025",
        icon: "agency",
        bullets: [
          "Directed creative strategy, managed design workflows, and produced multi-channel visual campaigns that elevated client brand presence.",
        ],
      },
    ] as ResumeExperience[],
    products: [
      {
        name: "Orynlabs",
        status: "Building",
        color: "linear-gradient(135deg,#7c9cff,#5b73ff)",
        description:
          "Design and engineering studio focused on taking product ideas from early visual exploration in Figma all the way to production code.",
      },
      {
        name: "Teeketafrica",
        status: "Building",
        color: "linear-gradient(135deg,#ffb37c,#ff5b8a)",
        description:
          "Modern event discovery and ticketing platform built for Africa — designed and engineered end-to-end with the same care.",
      },
    ] as ResumeProduct[],
    education: [
      {
        degree: "B.Eng., Computer Engineering",
        institution: "Olabisi Onabanjo University, Ago Iwoye",
        period: "4th year, in progress",
        details:
          "A few semesters away from completing a Bachelor of Engineering in Computer Engineering, bridging visual craft with technical implementation.",
      },
    ] as ResumeEducation[],
    skills: [
      "Brand Identity",
      "Product & UI Design",
      "High-CTR Thumbnail Design",
      "Logo Design",
      "Creative Concepting",
      "Storytelling",
      "Creative Thinking",
      "Figma to Code",
      "Figma",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "After Effects",
      "Higgsfield",
      "Flow AI",
    ],
  },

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
