# Simmy Bajaj Portfolio

Personal portfolio for [Simmy Bajaj](https://www.simmybajaj.dev/), built with Next.js App Router, TypeScript, Tailwind CSS, Three.js, and Framer Motion.

## Local development

```bash
npm install
npm run dev
```

## Tests and production build

```bash
npm test
npm run lint
npm run build
npm start
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the GitHub repo in Vercel. Framework preset: Next.js. Build command: `npm run build`. Output: default.
3. Add the custom domains `simmybajaj.dev` and `www.simmybajaj.dev`.
4. Point DNS at Vercel and set `www.simmybajaj.dev` as the primary domain.

The home page is statically prerendered. Metadata targets `https://www.simmybajaj.dev`.
