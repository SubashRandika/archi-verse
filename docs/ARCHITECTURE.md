# Architecture

Archiverse is a **static, client-heavy** Next.js application. There is no backend: all learning
content ships with the build, and learner progress lives in the browser (`localStorage`).

Decisions are recorded as ADRs in [`docs/adr/`](./adr/). The approved product plan is in
[`docs/phase-0-plan.md`](./phase-0-plan.md); the visual design system is ADR-0012.

## Layers

```text
 app/        Routes only. Thin: reads params, composes features. (Next.js App Router)
   │
 features/   User-facing capabilities: explorer, studio, inspector, playback, progress.
   │         Owns UI state and connects content to the engine.
   ├──────────────┐
 engine/      content/
   │            │   engine/  — domain-agnostic 3D scene, 2D board + timeline engine (R3F, SVG, GSAP).
   │            │   content/ — pure learning data (catalog, modules, steps, component docs).
   └──────┬─────┘
        lib/     Framework-free utilities, scene-spec types (content ↔ engine contract).
 components/ui/  shadcn/ui primitives (generated, lightly customised).
```

### Dependency rules (enforced by ESLint `no-restricted-imports`)

| Layer       | May import                                   | Must not import                             |
| ----------- | -------------------------------------------- | ------------------------------------------- |
| `lib/`      | npm packages                                 | anything else in `src/`                     |
| `content/`  | `lib/`                                       | React, three.js, `engine/`, `features/`, UI |
| `engine/`   | `lib/`, `components/ui/`                     | `content/`, `features/`, `app/`             |
| `features/` | `engine/`, `content/`, `lib/`, `components/` | `app/`                                      |
| `app/`      | everything                                   | —                                           |

Why: learning content must stay reusable and testable without rendering; the engine must stay
reusable across concepts without knowing about any specific concept.

## Module map

Folders are created when the phase that needs them starts (no empty abstractions).
Status: ✅ exists · ⏳ planned.

| Path                        | Responsibility                                                     | Phase   |
| --------------------------- | ------------------------------------------------------------------ | ------- |
| `src/app/`                  | Routes: `/`, `/learn` layout, `/learn/[conceptSlug]`, `@inspector` | ✅ 2–5  |
| `src/components/`           | App-wide UI helpers (`IconButton`, `lazyMenu`) + `ui/` primitives  | ✅ 2, 6 |
| `src/features/shell/`       | Responsive frame, resizable/collapsible panels, `useShell()`       | ✅ 2    |
| `src/features/explorer/`    | Category/concept navigation, search, progress indicators           | ✅ 2–3  |
| `src/features/studio/`      | Studio composition, session store, 3D stage, outline, shortcuts    | ✅ 2–4  |
| `src/features/inspector/`   | Explanation panel: step, live watch list, parts, what next         | ✅ 2, 5 |
| `src/features/locale/`      | Studio interface strings (English, Sinhala), `useStrings()`        | ✅ 5    |
| `src/features/playback/`    | Playback dock and lesson map, driving the session store            | ✅ 2–4  |
| `src/features/progress/`    | Persisted progress store, selectors, completion, hydration         | ✅ 3    |
| `src/features/preferences/` | Persisted preferences: level, language, speed, layouts, last       | ✅ 3, 5 |
| `src/engine/scene/`         | Canvas, isometric camera rig + framing, labels, stats, WebGL       | ✅ 4    |
| `src/engine/primitives/`    | Reusable 3D parts: component shapes, wires, packets, resources     | ✅ 4    |
| `src/engine/timeline/`      | Beats → GSAP timeline compiler, step playback controller           | ✅ 4    |
| `src/engine/board/`         | The 2D board: drawings and their looks, geometry, X-ray lens (SVG) | ✅ 7    |
| `src/engine/static/`        | No-WebGL fallback: an SVG isometric drawing of any layout          | ✅ 6    |
| `src/content/catalog/`      | 16 categories, 291 concepts; summaries in their own file           | ✅ 2–5  |
| `src/content/modules/`      | Module registry, types, schema, beat kit (`beats.ts`), text blocks | ✅ 4–6  |
| `src/content/modules/<id>/` | `structure.ts` (layout, steps, beats) + `text/` (per language)     | ✅ 4–5  |
| `src/lib/scene-spec/`       | Scene layout, step scene and beat types shared by content/engine   | ✅ 4    |
| `src/lib/`                  | Utilities, `useReducedMotion`, locales, type guards (`validate`)   | ✅ 1+   |
| `scripts/`                  | Bundle check, `new:module`, `docs:module-text`, export fix         | ✅ 3, 6 |
| `src/test/`                 | Test helpers (`renderInStudio`)                                    | ✅ 2    |

### Placeholders

Phase 2 uses realistic placeholder content so the shell can be judged with real copy. Every
placeholder lives in a `placeholder.ts` / `placeholder-*.tsx` file (or is marked `PLACEHOLDER` in
its doc comment) and names the phase that replaces it:

- ~~`features/inspector/placeholder.ts`~~ → replaced by the API Gateway module text in Phase 5
- ~~`features/studio/placeholder.ts`, `studio-preview-context.tsx`~~ → replaced by the module
  data and the session store in Phase 4
- ~~`features/studio/static-scene.tsx`~~ (a hand-drawn sketch) → replaced in Phase 6 by
  `engine/static/isometric-drawing.tsx`, the WebGL fallback drawn from any module's layout
- ~~`features/explorer/placeholder.ts`~~ → replaced by the real catalog in Phase 3

## Concept catalog

- One file per category in `src/content/catalog/categories/`, listing concepts in roadmap order.
- A concept belongs to **exactly one category**: the one it suits best. The catalog refuses to
  build if an id appears twice. There are 291 concepts.
- `types.ts` holds Zod-free types (shipped to the browser); `schema.ts` holds the matching Zod
  schemas, used only by `catalog.test.ts`, so Zod's full build stays out of the bundle.
- Routes: every concept gets a static page at `/learn/<id>` (`generateStaticParams`).
- Summaries live in `summaries.ts`, outside the first-load bundle (Phase 5). Server routes import
  them (page metadata, planned-concept pages); the sidebar loads them lazily on the first search
  or preview card (`features/explorer/concept-summaries.ts`). Search matches titles and keywords
  at once, and summaries once loaded. ESLint forbids static imports from client code.

## Learning modules and languages

A module has two halves (`src/content/modules/types.ts`):

- **Structure** (`<id>/structure.ts`): ids, the scene layout and each step's beats. Small and
  language-free; the 3D scene and the dock need it in the browser, so each module's structure
  is its own lazily loaded chunk (`loaders.ts`, ADR-0011). The registry in `index.ts` (every
  module) is for server code only.
- **Text** (`<id>/text/`): `shared.ts` (the terms and message of each step, message code),
  `en.ts` / `en-steps.ts` and `si.ts` / `si-steps.ts` (titles, explanations at both levels,
  part descriptions, glossary, captions). **Server-only.**

Text reaches the browser as **route data**, not JavaScript:

```text
/learn/[conceptSlug]/page.tsx             → <Studio labels={titles in every language} />
/learn/@inspector/[conceptSlug]/page.tsx  → <InspectorPanel text={all text, every language} />
```

`@inspector` is a parallel route, so the panel's content comes from the server while the shell
around it stays mounted. Both languages ship with the page, so switching is instant (the
API Gateway page is ~57 KB gzipped HTML). ESLint forbids importing module text from
`features/` or `components/`.

- **Levels:** Beginner explains each step as if to a five-year-old ("In simple words" plus a
  "Like in real life" example); Advanced gives the technical detail plus a worked example. Both
  share the "Watch in the scene" text, shown as a list that follows the animation.
- **Languages** (`lib/locale.ts`): English (default) and Sinhala. Sinhala uses a friendly spoken
  style and keeps technical terms in English. The learner's choice is a persisted preference.
  Studio interface strings are in `features/locale/strings.ts`; the sidebar and catalog stay
  English. Labels inside the 3D scene are technical names and stay English.
- **Fonts:** IBM Plex has no Sinhala glyphs, so Noto Sans Sinhala follows it in every font stack.
  Its `@font-face` covers only the Sinhala block, so it downloads only when Sinhala is on screen.
- `modules.test.ts` checks both languages have the same steps, parts, terms and captions, every
  step has both levels, glossary terms stay English and Sinhala text is in Sinhala script.
- Review copy: `docs/modules/<id>.text.md`, written by `npm run docs:module-text`.
- **Scene badges** ("57 of 60 left", "slow") are references in the structure
  (`{ id: "left", count: 57 }`) and text in each language's `badges` table, delivered with the
  titles. The label layer formats them per frame, so switching language needs no recompile.

### Adding a module (Phase 6)

`npm run new:module <concept-id>` creates `<id>/structure.ts` and `<id>/text/`, registers both
and links the catalog concept. The scaffold passes typecheck, `modules.test.ts` and
`e2e/modules.spec.ts` as generated; the rest is writing. Steps use the beat kit
(`content/modules/beats.ts`). The full checklist is `docs/adding-a-concept.md`.

## Persistence

- Stores use Zustand `persist` with `skipHydration`. `<PersistedStateSync />` (root layout) loads
  saved state after hydration and re-syncs when another tab changes it.
- **Never write before loading.** Persist writes on every change, so anything that runs at
  startup (saving the panel layout, remembering the last concept) waits for `useHasHydrated()`.
- Stored data is validated on load with small type guards (`lib/validate.ts`, ADR-0009):
  progress record by record, preferences field by field. Invalid data falls back to defaults with a console warning.
- Keys: `archiverse:progress` (v1), `archiverse:preferences` (v1; `locale` added in Phase 5,
  defaulting to English when absent, so no migration is needed).

## State tiers

| Tier      | Lives in                                       | Examples                                     |
| --------- | ---------------------------------------------- | -------------------------------------------- |
| Persisted | Zustand + `persist` (versioned, Zod-validated) | progress, explanation level, playback speed  |
| Session   | Zustand store per studio (`session-store.ts`)  | step, playing, badges shown, mode, selection |
| URL       | search params                                  | `?step=5&scenario=timeout` (shareable)       |
| Per-frame | three.js objects mutated via refs / GSAP       | packet positions, glow intensity             |

Per-frame values never go through React state. The playhead within a step reaches the dock
through a tiny progress channel (subscribe + direct DOM write), not the store. How many badges
have appeared (`badgesShown`) does go through the store: it changes a few times per step.

## Rendering

- Every route is statically generated (`output: "export"`).
- The 3D scene (`features/studio/studio-scene.tsx` + `engine/*`) is one lazily loaded chunk,
  imported only by `StudioStage` on module pages, after the page is interactive. Planned
  concepts never download it (checked by `npm run check:bundles` and e2e).
- **On-demand rendering** (`frameloop="demand"`): frames are drawn only while the timeline
  plays, the camera moves or a highlight eases. Paused, the scene renders zero frames. Hidden
  tabs pause playback. See ADR-0008 and docs/CONVENTIONS.md → 3D scenes.
- **Fallbacks:** no WebGL, or a lost WebGL context, shows a static isometric drawing generated
  from the module's layout (`engine/static/isometric-drawing.tsx`, a small lazy chunk that also
  draws the part pictures in the explanation panel) with the
  same steps, explanations and controls. Reduced motion makes packets jump between
  stations and the camera cut instead of fly.
- **The 2D board** (`features/studio/studio-board.tsx` + `engine/board`) is the visual window of
  lessons whose layout has `view: "board"` (ADR-0013). It is a lazy chunk of its own without
  three.js, and needs no WebGL. Each lesson's drawings are another lazy chunk: `drawings.tsx` says
  which file holds which drawing, and a page loads only the files with its parts. `StudioStage` picks the window; `use-stage.ts` and
  `use-timeline-driver.ts` hold what both windows share.
- `cacheComponents` is disabled because it is incompatible with static export (ADR-0001), so
  routes unmount normally on navigation; GPU resources are disposed on unmount.

## Performance budgets

**Measured in Phase 3** (static export, gzip, first-load JavaScript), for reference:

| Page                       | Measured | Notes                                                   |
| -------------------------- | -------- | ------------------------------------------------------- |
| `/` (redirect only)        | 212 KB   | ≈ framework baseline: React 19 + Next.js 16 runtime     |
| `/learn/<concept>` (shell) | 343 KB   | + Base UI/floating-ui, panels, catalog (~24 KB), stores |

The original 200 KB explorer budget was set before the framework baseline could be measured and
is not reachable with this stack (the baseline alone is ~190 KB). **Revised after Phase 3
(approved):** 350 KB for the shell. Lazy-loading menus, dialogs and preview cards (est. 30–50 KB)
is scheduled for Phase 6.

**Measured at the end of Phase 5** (`npm run check:bundles`):

| Budget                           | Measured | Limit  |
| -------------------------------- | -------- | ------ |
| Module page first load           | 350 KB   | 350 KB |
| Planned-concept page first load  | 350 KB   | 350 KB |
| Lazy 3D chunk (three, R3F, GSAP) | 288 KB   | 300 KB |
| Concept summaries (lazy chunk)   | 14 KB    | —      |

The shell was at its limit; Phase 6 recovered the headroom.

**Measured at the end of Phase 6** (ADR-0009: menus, dialogs and drawers load on first use;
plain type guards instead of `zod/mini`; the studio strings ship once):

| Budget                           | Measured | Limit                         |
| -------------------------------- | -------- | ----------------------------- |
| Module page first load           | 309 KB   | **333 KB** (measured + 25 KB) |
| Planned-concept page first load  | 309 KB   | 333 KB                        |
| Home page first load             | 185 KB   | 333 KB                        |
| Lazy 3D chunk (three, R3F, GSAP) | 288 KB   | 300 KB                        |

The shell limit in `check:bundles` was lowered from 350 to 333 KB so the headroom cannot
disappear unnoticed; raising it again needs approval.

**Measured after the page-budget task** (Phase 7, ADR-0011: each module's structure loads on
its own page only; `<script noModule>` polyfills are no longer counted, because browsers that
support ES modules never load them):

| Budget                           | Measured | Limit                         |
| -------------------------------- | -------- | ----------------------------- |
| Module page first load           | 271 KB   | **296 KB** (measured + 25 KB) |
| Planned-concept page first load  | 271 KB   | 296 KB                        |
| Home page first load             | 148 KB   | 296 KB                        |
| One module's structure (lazy)    | 2–4 KB   | — (never in a first load)     |
| Lazy 3D chunk (three, R3F, GSAP) | 291 KB   | 300 KB                        |

The tables above count the polyfills (about 39 KB), so their figures are not directly
comparable: before this task the module page was 325 KB counted that way, 286 KB without them.
A new module now adds nothing to any page's first load.

**The 2D board** (Phase 7, ADR-0013): 41 KB without drawings, plus 3–4 KB for the lesson's own.
Design Tokens also uses a drawing of Design System Architecture, so it loads two files and is the
largest with 48 KB. The limit is 53 KB (measured + 5 KB) for the largest lesson; before the
drawings were split, every lesson loaded 55 KB, and each new one added about 2 KB. GSAP moved into a
chunk that both windows load, so the 3D chunk itself is 262 KB now.

**Phase 4 split budget (approved):** the original "≤ 450 KB studio total" could not hold three.js
on top of the shell, so the budget is split into the first load (what blocks the page) and the
lazily loaded 3D chunk (loaded after the page is interactive, on module pages only).

| Metric                                   | Budget                                 | Measured (Phase 4)                       |
| ---------------------------------------- | -------------------------------------- | ---------------------------------------- |
| Shell / explorer JS (gzip, first load)   | ≤ 350 KB                               | **352 KB** (2 KB over, see Known issues) |
| 3D chunk (gzip, lazy, module pages only) | ≤ 300 KB                               | 287 KB                                   |
| Frame rate, integrated GPU, 1080p        | 60 fps while animating                 | 60 fps, p95 frame 16.8 ms (Radeon 860M)  |
| Idle rendering                           | Zero frames while paused               | 0 frames (asserted in e2e)               |
| Draw calls (API Gateway scene)           | —                                      | 33–47                                    |
| LCP (desktop, local)                     | ≤ 1.5 s                                | 0.22 s median (Phase 6, unthrottled)     |
| Accessibility                            | WCAG 2.2 AA for 2D UI; Lighthouse ≥ 95 | axe: no serious violations               |

`npm run check:bundles` checks the JS budgets against the last build. Frame rates are measured
by hand on hardware (`?perf` overlay); headless browsers render WebGL in software.

**Resolved:** the shell first load grew to 352 KB in Phase 4. Phase 5 moved module text and
concept summaries out of the JavaScript (350 KB), and Phase 6 lazy-loaded menus and dialogs
(309 KB).

**Phase 6 measurements** (production build, AMD Radeon 860M, 1920×1080): frame time median
16.7 ms, p95 16.8 ms while animating (60 fps); 79 draw calls; 0 frames while idle. LCP is the
first explanation paragraph (server-rendered), 0.22 s median over 5 cold loads on a local
server without throttling.

**Static export on Windows:** Next.js writes each route segment's prefetch file into nested
folders instead of dotted names when it builds on Windows, so prefetches would 404.
`npm run build` runs `scripts/fix-export-segments.mjs` to rename them; it does nothing on other
systems.
