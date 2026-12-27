# PROJECT ARINI — A Little World Just for You

Fullscreen, mobile-first interactive birthday experience for **Arini Khansa Mufidah** (28 December).

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (best previewed in a mobile viewport such as `390×844`).

## Before Sending the Link (Required!)

1. **Paste your personal letter** in [`src/data/experience.ts`](src/data/experience.ts):
   - Find `LETTER_CONTENT`.
   - Set `isPlaceholder: false`.
   - Replace `paragraphs` and `signature` with your own final words.
2. **Optional — Add photo captions or swap photos**:
   - Curated 10 photos live in `public/assets/photos/photo-01.jpg` … `photo-10.jpg` (copied from `foto/`; originals in `foto/` are untouched).
   - Photo metadata lives in [`src/data/photos.ts`](src/data/photos.ts).
3. **Verify video**:
   - `public/assets/video/birthday-message.mp4` (copied from `video/video.mp4`).
   - `public/assets/video/birthday-poster.jpg` (extracted vintage flower frame from `video/video.mp4`).

## Scripts

- `npm run dev` — start local dev server
- `npm run typecheck` — run TypeScript checks
- `npm run build` — production build
- `npm run start` — run production build locally

## Deploy to Vercel (Free Tier)

Option A — **Vercel CLI**:
```bash
npx vercel --prod
```

Option B — **GitHub + Vercel Dashboard**:
1. Push this repo to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected). No environment variables required.
4. Click **Deploy** and test the HTTPS URL on a real phone before sending at 00.00 WIB.

## Six Scenes

1. **The Gift** — Interactive CSS 3D velvet gift box with champagne-gold satin ribbon, bow, spotlight halo, and opening burst.
2. **It's Your Day** — Sunlit blush celebration reveal with confetti, arched cameo portrait, and typography.
3. **Our Little Story** — Tactile swipeable 10-photo gallery stack with prev/next controls and progress counter.
4. **Little Things About You** — Five interactive keepsake cards celebrating her confirmed qualities.
5. **A Letter For You** — 3D envelope with embossed wax seal opening to readable ivory stationery + optional Spotify link for *Monokrom* by Tulus (no lyrics, no autoplay).
6. **Always You** — Framed birthday video player with native controls, poster frame, final dedication (*I love you, my love.*), and replay button.

## Documentation

- `PRD.md`, `DESIGN.md`, `TECHNICAL_SPEC.md`, `CONTENT.md`, `AI_AGENT_PROMPT.md`, `QA_DEPLOYMENT.md`
