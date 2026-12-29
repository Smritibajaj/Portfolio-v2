# Simmy Bajaj Portfolio — Design Spec

**Date:** 2026-12-28  
**Domain:** https://www.simmybajaj.dev/  
**Deployment target:** GitHub repository + Vercel (standard Next.js). Do not publish on Grok Build.

## Goal

Ship a brand-new, high-performance, animated personal portfolio for Simmy Bajaj. The site must prerender as static HTML, score well on SEO/Open Graph for `https://www.simmybajaj.dev/`, and remain fully usable with reduced motion or without WebGL.

## Audience and success criteria

- Recruiters and clients scanning work in under a minute.
- First Contentful Paint comes from statically prerendered HTML; the Three.js canvas never blocks that HTML.
- All portfolio copy listed in this spec appears on the page.
- `npm test`, `npm run lint`, and `npm run build` succeed with zero errors.
- Production server renders cleanly on desktop (~1440px) and mobile (~390px) with no layout overflow and no console errors.
- Project is Vercel-compatible: App Router, Node 22, `next build`, no custom server.

## Architecture

- **Framework:** Next.js App Router, TypeScript, Tailwind CSS.
- **Rendering:** Static Site Generation. The home page is a Server Component that exports metadata and renders section shells. Interactive pieces are Client Components. No `cookies()`, `headers()`, or runtime data fetching on the page.
- **3D:** `HeroCanvas` is loaded with `next/dynamic` and `ssr: false`. Three.js lives only in that client bundle.
- **Motion:** Framer Motion for scroll parallax, staggered reveals, magnetic CTAs, modal transitions, and timeline progress. CSS/Framer both honor `prefers-reduced-motion: reduce`.
- **Data:** Typed local modules. No CMS, no remote images, no fragile third-party image URLs.
- **Contact:** Client-side validation only. Successful submit shows instant confirmation. No email backend (static/Vercel-friendly). Mailto remains available as a direct link.
- **Visuals:** SVG icons, typography, geometric graphics, CSS gradients. No stock photos.

## Visual system

- Dark obsidian background (`#07070c` / near-black).
- Accents: electric indigo (`#6366f1`), cyan (`#22d3ee`), violet (`#a78bfa`).
- Type: distinctive display face for the name, readable sans for body.
- Layout: sticky header with in-page anchors; single-page scroll; generous spacing; cards with glass/obsidian surfaces.

## Page sections

### 1. Hero

- Name: Simmy Bajaj
- Title: Senior Full-Stack & AI Engineer · Berlin
- Summary: 8+ years of experience building high-performance web, mobile, and AI-powered products across HealthTech, FinTech, Mobility, and B2B SaaS. Specializing in React, Next.js, React Native, TypeScript, Node/NestJS, Python, and AI integration.
- CTAs: Explore Projects (`#projects`), Experience (`#experience`), Get in Touch (`#contact`)
- Background: a 3D project and skill knowledge graph on the right of the hero, derived from `src/data/projects.ts`. Frontend and AI skills sit in one column and backend skills from those stacks — Node.js, NestJS, Express, FastAPI, Postgres, MongoDB, AWS, and Docker — sit in a labeled backend column. The graph plays Simmy's career in order: SHL (2017), then archive beats, Leena AI (2021), Service Up (2023), and Dampsoft Athena (2024). Each project node pulses, packets travel its new edges, newly unlocked skills spawn, and skills already earned only gain an edge and grow slightly. A caption under the graph names the step and the skills taken from that project's stack. After the sequence the graph rests interactive: hover or tap highlights a node and its links, and a flagship project opens its modal. A Replay control restarts the story. The three core modules assemble with the career progress instead of a separate stage cycle.
- Reduced motion or no WebGL shows the finished graph as a static SVG plus the career captions as a list.
- Directly under the hero columns, a `simmy-agent · live` glass terminal types through three short tasks (document-intelligence pipeline, product UI component, NestJS inference service) with steps `→ Querying knowledge graph`, `→ Writing <file>`, `→ Running vitest (12/12 passed)`, and `→ Shipped to production`. Pause/play and task pills are keyboard reachable. Reduced motion shows a finished snippet with no typing loop.
- Hero copy sits in the left column over a dark radial scrim. The canvas is confined to the right-hand frame so it does not cover the headline.

### 2. About / Impact

- Senior Full-Stack Engineer with 8+ years of experience delivering scalable web, mobile, and AI-powered systems.
- Delivered AI-driven features including document intelligence, image analysis, and LLM-powered workflows.
- Strong focus on system design, performance, security, and real-world product impact.
- Achievements band: **Bliq Hackathon Winner**, with the exact line `Winner — Bliq Hackathon`. No year, prize, or other details.

### 3. Experience timeline

Scroll-driven vertical timeline with a glowing progress line.

1. **Quorum IO** — Nov 2024 – Present · Berlin. Frontend & full-stack engineering for Transfer Travel UK marketplace and Dampsoft Berlin (Athena dental AI platform).
2. **ServiceUp USA** — Sep 2023 – Oct 2024. Built vehicle maintenance & repair marketplace across web and mobile with React, React Native, NestJS, Postgres, AWS, and AI integration.
3. **Leena AI** — Aug 2021 – Oct 2023. Engineered Gen AI employee assistant reducing IT, HR, and Finance tickets with a 70% contractually guaranteed self-service ratio.
4. **SHL** — Apr 2017 – Aug 2021. Built enterprise talent evaluation, personality testing, skills assessment, and job simulation web applications.
5. **Education** — B.Tech, Guru Gobind Singh Indraprastha University (GGSIPU), 2013 – 2017.

### 4. Projects

**Flagship spotlight (5)** — large 3D-tilt cards with cursor-tracking radial spotlight. Click opens an accessible detail modal.

1. **Dampsoft Athena** — iOS application for dentists to manage digital anamnesis, consultation, and patient education. Stack: AI Integration, React Native, React, Redux, TypeScript, Node.js, AWS, React Testing Library.
2. **Service Up** — Marketplace for vehicle maintenance and repair services. Stack: AI Integration, React, React Native, Redux, TypeScript, Node.js, NestJS, Postgres, Docker, AWS.
3. **Leena AI** — Gen AI employee assistant reducing IT, HR, and Finance tickets with a 70% guaranteed self-service ratio. Stack: React, React Native, Redux, TypeScript, Node.js, AWS, React Testing Library.
4. **Invesco Fixed Income** — Fixed income portfolio management tool for Invesco. Stack: React, Redux, TypeScript, FastAPI, React Testing Library.
5. **SHL** — Enterprise candidate evaluation platform with personality tests, skills assessments, and job simulations. Stack: React, Redux, TypeScript, React Testing Library.

**More Projects archive (5)** — expandable, tech-filterable grid.

6. **People Management SaaS** — Modern people management SaaS platform for resilient, adaptable teams. Stack: React, Redux, TypeScript, React Testing Library.
7. **UMANG** — Pan-India e-Gov platform giving Indian citizens unified access to Central and Local Government services. Stack: AngularJS, HTML, CSS.
8. **Grorapid** — Growth recipes and bulk email list validation & marketing platform for higher deliverability and conversions. Stack: React, Redux, TypeScript, React Testing Library.
9. **Rehustle** — Mobile-first creator monetization platform with single profile link and easy payouts. Stack: React, Redux, TypeScript, Node.js, Express, MongoDB, React Testing Library.
10. **BuyDesk** — B2B SaaS platform streamlining sourcing and procurement. Stack: Redux, React Testing Library.

Archive starts collapsed behind a “Show more projects” control. Filter pills include All plus unique archive/flagship technologies. Filtering applies to the archive grid.

### 5. Skills

Categorized interactive display with filter pills:

- **Frontend:** React, Next.js, React Native, TypeScript, JavaScript, Angular, HTML, CSS
- **Backend:** Node.js, NestJS, Python, FastAPI, SQL, NoSQL
- **Cloud & Tooling:** AWS, Docker, Git, GitHub
- **AI & Systems:** AI Integration, LLM Workflows, Document Intelligence, System Design

### 6. Contact & socials

- Email: simmybajaj1603@gmail.com
- GitHub: https://github.com/smritibajaj
- LinkedIn: https://www.linkedin.com/in/simmybajaj
- Form fields: name, email, message. Client-side validation. Instant confirmation on success.

## Three.js performance guardrails

- Dynamic import, `ssr: false`.
- Cap DPR at `Math.min(window.devicePixelRatio, 1.5)`.
- `IntersectionObserver` pauses the animation loop when the hero is out of view.
- Dispose geometries, materials, and renderer on unmount.
- If `prefers-reduced-motion: reduce` or WebGL is unavailable, render a static SVG knowledge graph and assembled modules instead of the canvas.
- No post-processing stack. Keep geometry counts modest and GPU-friendly.

## Motion and accessibility

- Scroll-linked parallax via `useScroll` + `useTransform`.
- Magnetic CTA buttons, staggered reveals, interactive filter pills, accessible modal (focus trap, Escape, labelled dialog, restore focus).
- Keyboard-reachable nav, buttons, filters, and form.
- Visible focus rings.
- Reduced motion: disable parallax, tilt, magnetic pull, and canvas animation; keep content and interactions.

## SEO / Open Graph

- `metadataBase`: `https://www.simmybajaj.dev`
- Title, description, canonical, Open Graph, and Twitter card targeting the production domain.
- `robots.ts` and `sitemap.ts`.
- Semantic headings, one `h1`.

## Testing

Vitest + Testing Library:

- Project data integrity (10 projects, 5 flagship, required fields).
- Archive toggle and tech filtering.
- Flagship project modal open/close and content.
- Contact form validation (empty, invalid email, success confirmation).

## Out of scope

- CMS, blog, authentication, analytics pixels, email delivery backend.
- Grok Build `publish-app`.
- Replacing the live Vercel production project until the owner connects this repo and domain.

## File boundaries

| Area | Responsibility |
| --- | --- |
| `src/data/*` | Typed portfolio content |
| `src/lib/*` | Pure helpers: filters, contact validation, WebGL/motion detection |
| `src/components/hero/*` | Hero copy, dynamic canvas loader, Three.js scene, CSS fallback |
| `src/components/projects/*` | Flagship cards, modal, archive |
| `src/components/experience/*` | Timeline |
| `src/components/skills/*` | Skills showcase |
| `src/components/contact/*` | Form and socials |
| `src/components/ui/*` | Shared motion/button/icon primitives |
| `src/app/*` | Layout, metadata, static page, global styles |
| `src/**/*.test.ts(x)` | Unit and component tests |
