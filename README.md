# Mini Birthday Celebration Website

A 45–60 second interactive birthday experience with six scenes: magical entry, balloon pop, cake candles, happy birthday moment, wishes box, and final replay. Built with Next.js, Framer Motion, and Tailwind (light pink theme). No backend; deploy on Vercel.

## Tech

- **Next.js 14** (App Router, JavaScript)
- **Framer Motion** – scene and element animations
- **canvas-confetti** – balloon pops, candle blow, final confetti
- **TailwindCSS** – light-pink–first palette

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Personalization

- **Name:** Edit `lib/config.js` and set `BIRTHDAY_NAME` (used in the birthday and final scenes).
- **Wishes:** Edit the `WISH_MESSAGES` array in `lib/config.js` to change the envelope messages.

## Optional sounds

Add audio files under `public/sounds/` to enable sounds:

- `pop.mp3` – balloon pop
- `blow.mp3` – candle blow
- `birthday-music.mp3` – background music (starts when user clicks “Open Your Birthday Surprise”)

If these files are missing, the app still runs without sound.

## Optional assets

- **3D cake:** The cake scene uses a procedural 3D cake and candles (React Three Fiber). To use your own model, add `public/models/cake.glb` and in `CakeScene3D.js` use `useGLTF('/models/cake.glb')` to load it; ensure candle flames are separate named meshes if you want click-to-blow.
- **Characters:** Add images in `public/images/` and reference them in `BirthdaySongScene.js` for custom character graphics.

## Deploy on Vercel

1. Push the repo to GitHub (or connect your Git provider in Vercel).
2. In [Vercel](https://vercel.com/new), import the project and leave the default “Next.js” preset.
3. Deploy. No environment variables are required for the base version.

Build command: `next build` (default).
