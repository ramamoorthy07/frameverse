# Vizha Studio — Photography Portfolio & Booking Website

> *Every Frame. A Timeless Story.*

I created this website for my brother, who runs his own photography studio (**Vizha Studio**), to showcase his work, let clients explore packages and send booking requests, and share private client galleries online.

**Live site:** [https://vizhastudi.vercel.app](https://vizhastudi.vercel.app)

## Features

- **Editorial Homepage:** Full-bleed hero, asymmetric featured portfolio across seven categories (*Wedding, Engagement, Birthday, Baby Shower, Baby Shoot, Maternity, Corporate Events*), featured stories, about section, services showcase, interactive before/after comparison slider, and direct WhatsApp & contact CTAs.
- **Portfolio & Stories (`/portfolio`, `/stories`):** Masonry gallery with animated category filters, keyboard/swipe/zoom lightbox, shareable collection links, and dedicated story pages.
- **5-Step Booking Request Flow (`/book`):** Service, date, package, details, and review steps with Zod validation and WhatsApp follow-up.
- **Private Client Gallery (`/client`):** Access-code sign-in, album previews, favourites selection with progress tracking, and full-resolution photo downloads.
- **Discover / AI-Ready Preview (`/discover`):** Natural-language portfolio search, studio assistant, package recommender, theme & pose ideas, and auto-categorisation (powered by a pluggable mock provider).

## Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling & Motion:** Tailwind CSS v4, Motion, GSAP + ScrollTrigger, Lenis smooth scroll, Lucide icons
- **Validation & Images:** Zod, `next/image` (AVIF/WebP)

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

See `.env.example` for the available configuration options (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_INSTAGRAM_URL`, `SESSION_SECRET`, `CLIENT_DEMO_CODE`).

## Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build for production
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type checking
