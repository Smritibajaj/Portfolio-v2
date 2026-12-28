# Simmy Bajaj Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a statically prerendered Next.js portfolio for Simmy Bajaj with a Three.js hero, Framer Motion interactions, automated tests, and Vercel-ready output targeting https://www.simmybajaj.dev/.

**Architecture:** App Router Server Components render the static page and metadata. Client Components own motion, filters, modal, and form. Three.js is isolated behind `next/dynamic({ ssr: false })`. Portfolio content lives in typed data modules; filter and validation logic lives in pure helpers covered by Vitest.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Three.js, Framer Motion, Vitest, Testing Library.

## Global Constraints

- Domain and metadataBase: `https://www.simmybajaj.dev`
- SSG: home page must prerender; no request-time data APIs
- Three.js: `next/dynamic` with `ssr: false`; DPR cap `Math.min(window.devicePixelRatio, 1.5)`; IntersectionObserver pause; dispose on unmount; CSS fallback for reduced motion or missing WebGL
- No external image URLs; SVG/typography/geometry only
- Honor `prefers-reduced-motion: reduce`
- Exact copy, dates, stacks, email, and social URLs from `docs/superpowers/specs/2026-12-28-simmy-portfolio-design.md`
- Do not call Grok Build `publish-app`
- Node 22, standard `next build` for Vercel

---

### Task 1: Scaffold Next.js, Tailwind, Vitest

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vitest.config.ts`, `vitest.setup.ts`, `.gitignore`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`
- Test: `src/lib/smoke.test.ts`

**Interfaces:**
- Produces: runnable `npm test`, `npm run lint`, `npm run build`

- [ ] **Step 1: Scaffold the app**

Run `npx create-next-app@16.5.3 . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --turbopack` in the repo root (non-interactive). Keep existing `docs/` and git history.

- [ ] **Step 2: Add test tooling**

Install `vitest`, `@vitejs/plugin-react`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`. Configure Vitest with jsdom and `@/` alias. Add scripts: `"test": "vitest run"`, `"test:watch": "vitest"`.

- [ ] **Step 3: Write a failing smoke test, then make it pass**

```ts
import { describe, expect, it } from "vitest";

describe("toolchain", () => {
  it("runs vitest", () => {
    expect(true).toBe(true);
  });
});
```

Run: `npm test`  
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js app with Vitest"
```

---

### Task 2: Portfolio data and pure helpers (TDD)

**Files:**
- Create: `src/data/profile.ts`, `src/data/experience.ts`, `src/data/projects.ts`, `src/data/skills.ts`, `src/lib/projects.ts`, `src/lib/contact.ts`, `src/lib/webgl.ts`
- Test: `src/data/projects.test.ts`, `src/lib/projects.test.ts`, `src/lib/contact.test.ts`

**Interfaces:**
- Produces:
  - `profile` with name, title, summary, email, github, linkedin, siteUrl
  - `experience: ExperienceItem[]`
  - `projects: Project[]` where `Project = { id, name, summary, details, stack: string[], flagship: boolean }`
  - `skills: { category: string; items: string[] }[]`
  - `getFlagshipProjects(projects: Project[]): Project[]`
  - `getArchiveProjects(projects: Project[]): Project[]`
  - `getProjectTechFilters(projects: Project[]): string[]` — `["All", ...sorted unique stack values]`
  - `filterProjectsByTech(projects: Project[], tech: string): Project[]` — `"All"` returns input unchanged
  - `validateContact(input: { name: string; email: string; message: string }): { ok: true } | { ok: false; errors: { name?: string; email?: string; message?: string } }`
  - `canUseWebGL(): boolean`

- [ ] **Step 1: Write failing data tests**

```ts
import { describe, expect, it } from "vitest";
import { projects } from "./projects";

describe("projects data", () => {
  it("contains 10 projects with 5 flagship entries", () => {
    expect(projects).toHaveLength(10);
    expect(projects.filter((p) => p.flagship)).toHaveLength(5);
  });

  it("includes required flagship names in order", () => {
    expect(projects.filter((p) => p.flagship).map((p) => p.name)).toEqual([
      "Dampsoft Athena",
      "Service Up",
      "Leena AI",
      "Invesco Fixed Income",
      "SHL",
    ]);
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test src/data/projects.test.ts`  
Expected: FAIL because `./projects` is missing

- [ ] **Step 3: Implement data modules with exact spec copy**

- [ ] **Step 4: Write failing helper tests**

```ts
import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import { filterProjectsByTech, getArchiveProjects, getProjectTechFilters } from "./projects";
import { validateContact } from "./contact";

describe("project filters", () => {
  it("returns archive projects only", () => {
    expect(getArchiveProjects(projects).every((p) => !p.flagship)).toBe(true);
    expect(getArchiveProjects(projects)).toHaveLength(5);
  });

  it("filters archive projects by technology", () => {
    const archive = getArchiveProjects(projects);
    const filtered = filterProjectsByTech(archive, "AngularJS");
    expect(filtered.map((p) => p.name)).toEqual(["UMANG"]);
  });

  it("includes All as the first tech filter", () => {
    expect(getProjectTechFilters(getArchiveProjects(projects))[0]).toBe("All");
  });
});

describe("validateContact", () => {
  it("rejects empty fields", () => {
    const result = validateContact({ name: "", email: "", message: "" });
    expect(result.ok).toBe(false);
  });

  it("rejects invalid email", () => {
    const result = validateContact({ name: "Ada", email: "not-an-email", message: "Hello there" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.email).toBeTruthy();
  });

  it("accepts a complete valid payload", () => {
    expect(validateContact({ name: "Ada", email: "ada@example.com", message: "Hello there" })).toEqual({ ok: true });
  });
});
```

- [ ] **Step 5: Implement helpers and re-run tests**

Run: `npm test`  
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/data src/lib
git commit -m "feat: add portfolio data and validation helpers"
```

---

### Task 3: Contact form, archive, and flagship modal (TDD)

**Files:**
- Create: `src/components/contact/ContactForm.tsx`, `src/components/projects/ProjectArchive.tsx`, `src/components/projects/ProjectModal.tsx`, `src/components/projects/FlagshipCard.tsx`
- Test: `src/components/contact/ContactForm.test.tsx`, `src/components/projects/ProjectArchive.test.tsx`, `src/components/projects/ProjectModal.test.tsx`

**Interfaces:**
- Consumes: `validateContact`, `projects`, `filterProjectsByTech`, `getArchiveProjects`, `getProjectTechFilters`
- Produces:
  - `<ContactForm />` with labels Name, Email, Message and submit button Send message
  - `<ProjectArchive />` with button Show more projects / Hide projects and filter pills
  - `<ProjectModal project={Project | null} onClose={() => void} />` dialog

- [ ] **Step 1: Write failing component tests**

Contact form:
- empty submit shows validation messages
- invalid email shows email error
- valid submit shows confirmation text `Thanks — I'll get back to you shortly.`

Archive:
- archive cards hidden until Show more projects is clicked
- after expand, AngularJS pill shows only UMANG

Modal:
- rendering with Dampsoft Athena shows dialog name and stack
- Close button calls `onClose`

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test src/components`  
Expected: FAIL, components missing

- [ ] **Step 3: Implement the three components with accessible markup**

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test`  
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components
git commit -m "feat: add contact form, project archive, and modal"
```

---

### Task 4: Page sections, layout, SEO

**Files:**
- Create: `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`, `src/components/hero/Hero.tsx`, `src/components/hero/HeroFallback.tsx`, `src/components/about/About.tsx`, `src/components/experience/Timeline.tsx`, `src/components/projects/Projects.tsx`, `src/components/skills/Skills.tsx`, `src/components/contact/Contact.tsx`, `src/components/ui/MagneticButton.tsx`, `src/components/ui/Reveal.tsx`, `src/components/ui/Icons.tsx`, `src/hooks/usePrefersReducedMotion.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`
- Modify: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`

**Interfaces:**
- Consumes: all data modules and Task 3 components
- Produces: complete static page with section ids `hero`, `about`, `experience`, `projects`, `skills`, `contact`

- [ ] **Step 1: Implement layout metadata**

`metadataBase = new URL("https://www.simmybajaj.dev")`, title `Simmy Bajaj · Senior Full-Stack & AI Engineer`, description from hero summary, Open Graph and Twitter card, canonical `/`.

- [ ] **Step 2: Compose `page.tsx` from section components**

- [ ] **Step 3: Style dark obsidian theme with indigo/cyan/violet accents and responsive layout**

- [ ] **Step 4: Verify**

Run: `npm test && npm run lint && npm run build`  
Expected: all succeed; build output lists `/` as static

- [ ] **Step 5: Commit**

```bash
git add src
git commit -m "feat: compose portfolio sections and SEO metadata"
```

---

### Task 5: Three.js hero and Framer Motion

**Files:**
- Create: `src/components/hero/HeroCanvas.tsx`, `src/components/hero/HeroScene.tsx`
- Modify: `src/components/hero/Hero.tsx`, `src/components/projects/FlagshipCard.tsx`, `src/components/experience/Timeline.tsx`, `src/components/ui/MagneticButton.tsx`, `src/app/globals.css`

**Interfaces:**
- Consumes: `usePrefersReducedMotion`, `canUseWebGL`
- Produces: `<HeroCanvas />` client canvas; flagship 3D tilt + spotlight; timeline progress line; magnetic CTAs; scroll parallax

- [ ] **Step 1: Implement HeroScene**

Procedural icosahedron/wireframe + instanced particles. Mouse lerp. Scroll parallax via camera or group offset. Cap DPR. Pause when `document.hidden` or hero not intersecting. Dispose on cleanup.

- [ ] **Step 2: Load canvas with `next/dynamic` and `ssr: false`; render `HeroFallback` when reduced motion or no WebGL**

- [ ] **Step 3: Add Framer Motion parallax, tilt cards, magnetic buttons, staggered reveals; disable when reduced motion**

- [ ] **Step 4: Verify**

Run: `npm test && npm run lint && npm run build`  
Expected: PASS, no TypeScript errors

- [ ] **Step 5: Commit**

```bash
git add src
git commit -m "feat: add Three.js hero and motion interactions"
```

---

### Task 6: Production verification

**Files:**
- Modify: `README.md` with Vercel deploy notes for GitHub + `simmybajaj.dev`
- Create: screenshots under `/opt/cursor/artifacts/` (not committed)

- [ ] **Step 1: Run full verification**

```bash
npm test
npm run lint
npm run build
```

Expected: zero failures

- [ ] **Step 2: Start production server**

```bash
npm run start -- --port 3000
```

- [ ] **Step 3: Browser-check desktop 1440 and mobile 390**

Confirm Three.js or fallback renders, no console errors, no horizontal overflow, modal/archive/form work.

- [ ] **Step 4: Commit README**

```bash
git add README.md
git commit -m "docs: add Vercel deployment notes"
```

---

## Revision — knowledge graph, Simmy Agent, Bliq win

- Replace the polyhedron scene in `src/components/hero/HeroScene.tsx` with the knowledge graph, traveling packets, and three-layer assembly. Keep DPR cap, `IntersectionObserver` pause, and disposal.
- Add `src/lib/buildCycle.ts`, `src/components/hero/BuildStagePill.tsx`, `src/components/hero/SimmyAgent.tsx`, and `src/data/agentTasks.ts`.
- Add `src/data/achievements.ts` and render it from About. Copy is only `Bliq Hackathon Winner` and `Winner — Bliq Hackathon`.
- Tests: stage timing, achievement copy, agent task files/steps, agent task switching, achievements render.
- Verify with `npm test`, `npm run lint`, `npm run build`, then desktop 1440 and mobile 390 screenshots.

## Revision — career skill graph

- Derive the hero graph from project stacks in `src/lib/knowledgeGraph.ts`.
- Play a career timeline from `src/lib/careerTimeline.ts`: SHL, UMANG, Leena AI, Rehustle, Service Up, Invesco Fixed Income, the reinforcing archive projects, then Dampsoft Athena. Captions name only skills from those stacks, split into unlocked and reinforced.
- After the sequence the graph rests interactive, with Replay. Reduced motion and no WebGL show the finished SVG graph and the caption list.
- Test timeline order and the new-versus-reinforced split.

## Spec coverage

- Hero copy, CTAs, Three.js guardrails → Tasks 4–5
- About, experience, skills, contact → Tasks 2–4
- Flagship + archive projects → Tasks 2–3
- Tests for data, filter, modal, form → Tasks 2–3
- SSG/SEO/Vercel → Tasks 1, 4, 6
- Reduced motion / no WebGL → Task 5
