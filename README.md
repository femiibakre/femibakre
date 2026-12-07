# Portfolio

A minimal, single-page product-designer portfolio built with **Next.js (App Router)**, **React 19**, and **Tailwind CSS v4** — a faithful re-creation of the layout, type, motion, and colour system of a clean designer site, ready for you to fill with your own work.

Signature details included:

- Animated Instagram-style **story ring** around the avatar
- Staggered **fade-up** entrance animations (respecting `prefers-reduced-motion`)
- **Dotted-underline sweep** on the email link and **grow underline** on nav links
- Hover-zoom project cards with a tasteful **gradient placeholder** until you add screenshots
- Responsive layout with a mobile menu

## Getting started

Requires **Node.js 18.18+** (Node 20+ recommended).

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000.

To create a production build:

```bash
npm run build
```

```bash
npm start
```

## Make it yours

Almost everything lives in one file: **`lib/content.ts`**. Edit it to set your

- name, role headline, email, and site URL
- navigation links and social links
- "currently building" chips in the hero
- **My work** case studies (each becomes a page at `/work/<slug>`)
- **Side projects**
- contact copy

### Adding project images

By default each project shows a gradient placeholder with its title. To use a real screenshot:

1. Drop an image in `public/images/thumbs/` (e.g. `project-one.jpg`).
2. Set the `image` field on that project in `lib/content.ts`:

   ```ts
   {
     slug: "project-one",
     title: "Project One",
     description: "…",
     category: "websites",
     gradient: "…",            // used as a fallback
     image: "/images/thumbs/project-one.jpg",
   }
   ```

### Using a profile photo

Drop a square image at `public/images/profile.jpg` and set `avatarImage: "/images/profile.jpg"` in `lib/content.ts` to replace the initials monogram.

### Longer case studies

Each project has a page at `/work/<slug>` (see `app/work/[slug]/page.tsx`). The Overview / My role / Outcome sections are placeholders — expand them however you like.

## Project structure

```
app/
  layout.tsx          # fonts, metadata, page shell (header + footer)
  page.tsx            # home: hero, work, side projects, contact
  globals.css         # design tokens + custom effect classes
  about/page.tsx      # about page
  work/[slug]/page.tsx# case-study template
  icon.svg            # favicon
components/            # Header, Footer, ProjectCard, Chip, Thumb, icons
lib/content.ts         # ← all your editable content
```

## Colour & type

Design tokens are defined in `app/globals.css` under `:root` (`--ink`, `--ink-soft`, `--line`, `--surface`, …). Fonts are **Inter** (body) and **Fraunces** (serif display), loaded via `next/font`.

## Deploy

Deploys anywhere Next.js runs. The simplest is [Vercel](https://vercel.com): push to GitHub and import the repo, or run `npx vercel`.
