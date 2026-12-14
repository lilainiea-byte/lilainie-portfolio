# Lilainie Adjei-Addo — Portfolio Website

Personal portfolio for Lilainie Adjei-Addo, who works where research, design and AI meet, based in Toronto.

## Stack

- **Next.js 16** App Router (TypeScript), React 19
- **Tailwind CSS v4** (`@tailwindcss/postcss`); tokens in `src/app/globals.css` under `@theme inline`
- **`next/image`** for all images; **framer-motion** only for the project detail view
- Design: "The Red Room" (approved mockup in `design/mockups-2026-12/round3/g-red-room.html`; `design/` is reference only and is never imported)

## Dev server

```bash
npm run dev
```

Runs on http://localhost:3000.

## Design tokens

White page, ink `#0E0E0E`, single accent `#E0461F`, cream `#F6F1E8` only as a band behind featured cases and AI tool cards.

| Token | Usage |
|---|---|
| `ink`, `accent`, `cream`, `muted`, `rule` | Tailwind colours (`text-ink`, `bg-accent`, ...) and CSS vars `--ink`, `--accent`, `--cream`, `--muted`, `--rule` |
| `--g` | Page gutter `clamp(20px, 5vw, 64px)` used by `.wrap` |

Fonts (next/font/google, variables `--f-display`, `--f-serif`, `--f-body`, `--f-mono`): Familjen Grotesk 700 (`.disp`, headlines, -0.04em, line-height .92), Instrument Serif italic (`.it`, one accent word per headline), Inter (body), JetBrains Mono (`.mono` labels).

Shared classes live in `@layer components` in `globals.css` (`.disp .it .mono .acc .wrap .pill .chip .duo .case .li .lp ...`). Vertical rhythm uses `svh` units. A single `@media (prefers-reduced-motion: reduce)` block at the end of that file shows final states for every animation.

## Pages

| Route | File | Notes |
|---|---|---|
| `/` | `src/app/page.tsx` | Hero + steel orb, growing portrait, manifesto + duotone faces, past/now/next, how I work, Lab, featured teaser |
| `/about` | `src/app/about/page.tsx` | Lead headline, portrait, five paragraphs, links to Work and Toolkit |
| `/projects` | `src/app/projects/page.tsx` | Lab first (`#lab`), then `WorkExplorer`. `?type=lab|programs|campaigns`; dynamic (reads searchParams). Old `?focus=` is ignored |
| `/toolkit` | `src/app/toolkit/page.tsx` | Collapsible `<details>` groups from `src/data/toolkit.ts`; certifications keep an empty state |
| `/contact` | `src/app/contact/page.tsx` | Email, LinkedIn, social dashboard, `#resume` form |

## Key components (`src/components/`)

- **`Nav.tsx`**: fixed header (LA, desktop links, round menu button) and full-screen overlay. Header turns white over any element with `data-dark` or `data-grow` (past 50%). Overlay is `inert` when closed, Esc closes and returns focus.
- **`Footer.tsx`**: dark `data-dark` footer ("Let's talk.", LinkedIn, Email, resume link).
- **`GrowPortrait.tsx`**: sticky stage in a 280svh section; scroll progress drives a circular `clip-path` from a small disc to full screen, then fades in the portrait and name. One rAF per scroll frame, only clip-path/opacity/transform written.
- **`ManifestoText.tsx`**: word-by-word scroll reveal. **`Orb.tsx`**: steel sphere with pointer-tracked highlights.
- **`Duo.tsx`**: duotone circle photo (grayscale multiply on accent, noise overlay; full colour on hover or tap when `interactive`).
- **`LabSection.tsx`**: the two Lab panels; text comes from `projects.ts`, visuals (blurred wireframe stamped "Private build", log lines) are components.
- **`WorkExplorer.tsx`**: filters (All, Lab, Programs, Campaigns; URL kept in sync with `history.replaceState`), featured case cards, More work list.
- **`ProjectCard.tsx`**: exports `ProjectModal`, the detail view (dialog, focus trap, Esc, scroll lock, focus return).
- **`ResumeRequest.tsx`**: resume request form on `/contact#resume`; composes a prefilled mailto (no backend, nothing stored). There is intentionally NO resume download.

## Project data

All projects live in **`src/data/projects.ts`**. To add a project, append to the `projects` array.

```ts
type Project = {
  slug: string;
  title: string;
  context: string;
  description: string;           // paragraphs separated by \n\n
  tags: string[];
  type: "lab" | "programs" | "campaigns";
  featured?: boolean;            // large case card on /projects and in the home teaser
  display?: { lead: string; accent: string }; // headline split, accent in serif italic
  blurb?: string; caseMeta?: string[]; stats?: { value; label }[]; chips?: string[]; // case card content
  heroPhoto?: Photo; insetPhoto?: Photo;   // duotone circles on case cards
  initials?: string; listNote?: string;    // More work list row
  status?: string; cta?: { label; href }; note?: string; // Lab items
  image?: string; imagePosition?: string;  // list thumbnail + detail view
  link?: string; fileUrl?: string;
  extraFiles?, extraImages?, extraLinks?;  // detail view
  impact?: string[];             // detail view only, not on cards
};
```

Current projects (in order): Black Youth In STEAM, Ubuntu In Dementia Care, Pee4Pizza, CAMH Social Campaign (these four featured); McMaster Community Fridge, Content & Events Strategist (LTL), Intergenerational Cookbook, Black Student Year Book, Brainstorm Africa; Lab: Care that travels, Paper trail.

Never use the words "AYARESA" or "Receipts" in the app.

## Static assets

- `public/images/portrait-v2.jpg` — hero portrait (EXIF stripped, correct orientation)
- `public/images/projects/` — project thumbnails
- `public/files/projects/` — supplemental PDFs for project modals

## Things to add / in progress

- More supplemental media for Projects 1 and 2 (extraFiles / extraImages)
- More projects (user adding them one by one)
- Resume PDF (user will provide)
- Toolkit: logos go in `public/images/toolkit/`; add entries to `tools` (with a `group`) or `certifications` in `src/data/toolkit.ts`
