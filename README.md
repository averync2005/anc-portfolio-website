# Avery Nudell-Cook: Portfolio

Personal portfolio site built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and GSAP.

**Live site:** [anc-portfolio-website.vercel.app](https://anc-portfolio-website.vercel.app/)

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework** | Next.js 14, React 18, TypeScript |
| **Styling** | Tailwind CSS, shadcn/ui, SCSS modules |
| **Animation** | Framer Motion, GSAP |
| **Email** | Resend |
| **Misc** | Lenis, Zod, next-themes |

---

## Running Locally

```bash
pnpm install
pnpm dev
```

---

## Features

- Elastic GSAP cursor with iframe-aware hide/show
- Canvas particle background, theme-aware (light + dark)
- Smooth scroll via Lenis
- Expandable work cards (Experience and Projects, multiple roles per organization) with auto-discovered photos
- Contact form with Resend email delivery
- Generated share-preview image (`src/app/opengraph-image.tsx`)

---

## Editing content

| What | Where |
| --- | --- |
| Work cards (stories, roles, links) | `src/data/work.ts` |
| Skills | `src/data/constants.ts` |
| Page title, description, tagline, resume link, social links | `src/data/config.ts` |
| About text | `src/components/sections/about.tsx` |
| Photos and videos | `public/assets/about/`, `public/assets/work/<card id>/` |

### Photos

- Every card has a folder at `public/assets/work/<card id>/` (the `id` in `work.ts`). Whatever is in it shows up on the card, sorted by filename.
- Supported types: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.avif`, `.svg`, `.mp4`, `.webm`, `.mov`. iPhone `.heic` photos need converting to `.jpg` first (browsers can't show them).
- Filenames double as alt text (the description screen readers read out), so name photos descriptively. A number at the start only sets the order (`2 LUSI club fair.jpg` shows second, with the alt text "LUSI club fair"). Camera names like `IMG_3980.jpg` fall back to "<card name> photo".
- In `public/assets/about/`, a file named `portrait` (any extension) is the portrait. Everything else goes in the scrolling photo strip.
- Easter egg: if you can find it :)
