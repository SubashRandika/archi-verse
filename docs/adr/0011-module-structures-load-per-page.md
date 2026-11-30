# ADR-0011: Module structures load per page; the first load is measured as browsers load it

- **Status:** Accepted (Phase 7, page-budget task, 2026-11-30). Builds on
  [ADR-0009](./0009-first-load-budget-lazy-ui.md).

## Context

After the WebSockets module, every `/learn/*` page loaded 325 of the 333 KB allowed, and each
new module added about 2 KB to every page. Two things in the first load were measured:

| Cost                                                                         | Size (gzip) |
| ---------------------------------------------------------------------------- | ----------- |
| All 10 module structures, in one shared chunk, on every learn page           | ~17 KB      |
| Next.js's legacy polyfills (`<script noModule>`), counted by `check:bundles` | ~39 KB      |

The structures were shared because `CurrentConceptProvider`, which creates the studio session in
the persistent `/learn` layout, looked modules up in a registry that imports all of them. Even
planned concepts, which have no module, paid for them.

The polyfills are skipped by every browser that supports ES modules (every browser we target),
so counting them overstated the real first load.

## Decision

1. **One lazily loaded chunk per module.** `src/content/modules/loaders.ts` maps each module id
   to an `import()` of its `structure.ts`. The provider calls `use(loadModule(id))`:
   - the build-time prerender waits for the module, so the HTML is as complete as before;
   - in the browser, the page's own structure (2–4 KB) loads while the page hydrates;
   - a client navigation is a transition, so the previous concept stays on screen until the
     next module has loaded; loaded modules are cached for the session.
2. **Failed loads are kept, not retried in a loop.** `use()` throws a failed load to
   `app/error.tsx`, whose "Try again" forgets failed loads and re-renders. (Dropping the failed
   promise at once made React suspend on a fresh attempt every render: an endless retry behind a
   blank page.)
3. **The registry (`index.ts`) stays for server code**: routes, tests and the `docs:module-text`
   and `new:module` scripts. ESLint forbids importing `modules` or `getModule` from client code,
   and `check:bundles` fails if a module structure appears in any page's first load.
4. **`check:bundles` skips `<script noModule>`**, and the limit is re-baselined with ADR-0009's
   rule (measured + 25 KB): 271 KB measured, **296 KB** limit.

Result: module and planned pages 325 → 271 KB as measured now (−17 KB from the structures, −39
KB no longer miscounted, +2 KB for the error boundary). Home page 186 → 148 KB. A new module
adds nothing to any page's first load.

## Alternatives considered

- **Pass the structure as route data**, like the module text. The session lives in the
  `/learn` layout, which cannot see the page's params, so the session would have to move below
  the layout. That breaks "the sidebar and panels stay mounted while navigating"
  (`src/app/learn/layout.tsx`, ARCHITECTURE.md).
- **Keep the limit at 333 KB after skipping the polyfills.** The gate would have become 39 KB
  looser without anyone deciding that.
- **Raise the limit later.** Every module would keep adding ~2 KB to every page.

## Consequences

- **One extra small request per module page.** Measured against `main` (7 interleaved cold
  loads each, cache off, final build): controls ready 274 → 282 ms with no added latency and
  1021 → 1039 ms at 100 ms per request; LCP 164 → 136 ms and 524 → 492 ms. All within this
  machine's run-to-run noise: the smaller first load offsets the extra round trip.
- **Error page.** If a module chunk cannot load, the learner sees "This page didn't load" with
  "Try again"; the sidebar is not shown until it succeeds (the boundary has to sit above the
  layout that creates the session).
- **New modules register in three places** (`index.ts`, `loaders.ts`, `text.ts`);
  `npm run new:module` does it, and a unit test checks that the registry and loaders match.
- **`app/error.tsx` is in every page's first load**, so it uses plain elements, not the UI kit
  (the Button component added ~19 KB to the home page).
