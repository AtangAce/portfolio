# Atang Agwom portfolio (Next.js + Tailwind CSS + TypeScript)

Next.js 15 (App Router), React 19, Tailwind CSS v4, TypeScript. Builds to a static site.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Deploy (Netlify)
Push this folder to GitHub and connect it to Netlify. `netlify.toml` already sets the build command (`npm run build`) and publish directory (`out`).

## Where things are
- `lib/data.ts`: all content, typed. The `IMAGES` and `LINKS` objects hold the image and link slots: paste a URL or a path such as `/images/me.jpg` and the placeholder becomes the image. Put files in `public/images/`.
- `app/globals.css`: color tokens (light and dark) and the Tailwind theme. Change colors here.
- `app/layout.tsx`: fonts (next/font), metadata, social preview.
- `components/`: `portfolio.tsx` (views + routing by hash), `nav.tsx`, `home.tsx`, `case-studies.tsx`, `personal.tsx`, `ui.tsx`.
- Text in [square brackets] in `lib/data.ts` renders as a highlighted placeholder. Remove the brackets once the detail is final.
