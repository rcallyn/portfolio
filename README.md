# Portfolio

Russell Allyn's portfolio site, live at https://rcallyn.dev. Built with Next.js and TypeScript.

## Run it locally

Needs Node 20.9 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:3000.

## Change things

- Projects: `lib/projects.ts`, with images in `public/images`
- Name, email and links: `lib/site.ts`
- Experience, education and skills: `app/page.tsx`
- Resume: replace `public/Russell-Allyn-Resume.pdf`, then run `sh scripts/resume-image.sh` to redraw the picture on the resume page
- Colors and layout: `app/globals.css`

## Deploy

Import the repository at https://vercel.com/new. No settings or environment variables are needed.
