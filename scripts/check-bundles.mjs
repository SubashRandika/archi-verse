#!/usr/bin/env node
/**
 * Bundle budget check for the static export (`out/`). Run after `next build`:
 *
 *   npm run check:bundles
 *
 * - First-load JS per page = gzip size of the scripts referenced by the page's HTML, except
 *   `<script noModule>` (legacy polyfills that module-supporting browsers never load).
 * - Module structures must not be in any page's first load (one lazy chunk per module).
 * - The 3D chunk = lazily loaded chunks containing three.js (found by content, since chunk
 *   names are hashes), plus any chunk only they pull in.
 * - The 2D board (ADR-0013) = the chunks that load together with the board, plus the files with
 *   the lesson's own drawings. The lesson that loads the most counts. No three.js there.
 *
 * Budgets: docs/ARCHITECTURE.md → Performance budgets.
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";

const OUT = "out";
const CHUNKS = path.join(OUT, "_next/static/chunks");
// Shell: 271 KB measured after the page-budget task (without the noModule polyfills) + 25 KB
// headroom (ADR-0009, ADR-0011). Raising it needs approval.
const BUDGET_KB = { shell: 296, threeChunk: 300, board: 53 };
const PAGES = {
  "/ (resume)": "index.html",
  "/learn/api-gateway (module)": "learn/api-gateway.html",
  "/learn/circuit-breaker (module)": "learn/circuit-breaker.html",
  "/learn/backend-for-frontend (module)": "learn/backend-for-frontend.html",
  "/learn/retry-and-exponential-backoff (module)": "learn/retry-and-exponential-backoff.html",
  "/learn/idempotency (module)": "learn/idempotency.html",
  "/learn/request-deduplication (module)": "learn/request-deduplication.html",
  "/learn/request-cancellation (module)": "learn/request-cancellation.html",
  "/learn/rate-limiting (module)": "learn/rate-limiting.html",
  "/learn/pagination (module)": "learn/pagination.html",
  "/learn/websockets (module)": "learn/websockets.html",
  "/learn/server-sent-events (module)": "learn/server-sent-events.html",
  "/learn/http-protocol (module)": "learn/http-protocol.html",
  "/learn/graphql (module)": "learn/graphql.html",
  "/learn/api-versioning (module)": "learn/api-versioning.html",
  "/learn/rest-apis (module)": "learn/rest-apis.html",
  "/learn/openapi-specification (module)": "learn/openapi-specification.html",
  "/learn/grpc-web (module)": "learn/grpc-web.html",
  "/learn/http-cache-control (module)": "learn/http-cache-control.html",
  "/learn/stale-while-revalidate (module)": "learn/stale-while-revalidate.html",
  "/learn/service-worker-cache (module)": "learn/service-worker-cache.html",
  "/learn/oauth-2 (module)": "learn/oauth-2.html",
  "/learn/openid-connect (module)": "learn/openid-connect.html",
  "/learn/jwt (module)": "learn/jwt.html",
  "/learn/access-tokens-and-refresh-tokens (module)": "learn/access-tokens-and-refresh-tokens.html",
  "/learn/session-and-cookie-authentication (module)":
    "learn/session-and-cookie-authentication.html",
  "/learn/secure-httponly-and-samesite-cookies (module)":
    "learn/secure-httponly-and-samesite-cookies.html",
  "/learn/cross-site-scripting (module)": "learn/cross-site-scripting.html",
  "/learn/cross-site-request-forgery (module)": "learn/cross-site-request-forgery.html",
  "/learn/content-security-policy (module)": "learn/content-security-policy.html",
  "/learn/cross-origin-resource-sharing (module)": "learn/cross-origin-resource-sharing.html",
  "/learn/clickjacking (module)": "learn/clickjacking.html",
  "/learn/secure-api-communication (module)": "learn/secure-api-communication.html",
  "/learn/software-supply-chain-security (module)": "learn/software-supply-chain-security.html",
  "/learn/authentication-and-authorization (module)": "learn/authentication-and-authorization.html",
  "/learn/role-based-access-control (module)": "learn/role-based-access-control.html",
  "/learn/attribute-based-access-control (module)": "learn/attribute-based-access-control.html",
  "/learn/single-sign-on (module)": "learn/single-sign-on.html",
  "/learn/multi-factor-authentication (module)": "learn/multi-factor-authentication.html",
  "/learn/etag (module)": "learn/etag.html",
  "/learn/cdn-caching (module)": "learn/cdn-caching.html",
  "/learn/reverse-proxy-caching (module)": "learn/reverse-proxy-caching.html",
  "/learn/application-cache (module)": "learn/application-cache.html",
  "/learn/in-memory-caching (module)": "learn/in-memory-caching.html",
  "/learn/distributed-caching (module)": "learn/distributed-caching.html",
  "/learn/cache-invalidation (module)": "learn/cache-invalidation.html",
  "/learn/cache-expiration (module)": "learn/cache-expiration.html",
  "/learn/cache-first-strategy (module)": "learn/cache-first-strategy.html",
  "/learn/network-first-strategy (module)": "learn/network-first-strategy.html",
  "/learn/browser-caching (module)": "learn/browser-caching.html",
  "/learn/offline-first-architecture (module)": "learn/offline-first-architecture.html",
  "/learn/network-resilience (module)": "learn/network-resilience.html",
  "/learn/timeout-handling (module)": "learn/timeout-handling.html",
  "/learn/fallback-ui (module)": "learn/fallback-ui.html",
  "/learn/error-boundaries (module)": "learn/error-boundaries.html",
  "/learn/graceful-degradation (module)": "learn/graceful-degradation.html",
  "/learn/progressive-enhancement (module)": "learn/progressive-enhancement.html",
  "/learn/fault-tolerance (module)": "learn/fault-tolerance.html",
  "/learn/redundancy (module)": "learn/redundancy.html",
  "/learn/health-checks (module)": "learn/health-checks.html",
  "/learn/availability-and-reliability (module)": "learn/availability-and-reliability.html",
  "/learn/disaster-recovery (module)": "learn/disaster-recovery.html",
  "/learn/observability (module)": "learn/observability.html",
  "/learn/logging (module)": "learn/logging.html",
  "/learn/metrics (module)": "learn/metrics.html",
  "/learn/distributed-tracing (module)": "learn/distributed-tracing.html",
  "/learn/design-system-architecture (board)": "learn/design-system-architecture.html",
  "/learn/component-libraries (board)": "learn/component-libraries.html",
  "/learn/design-tokens (board)": "learn/design-tokens.html",
  "/learn/theming (board)": "learn/theming.html",
  "/learn/css-architecture (board)": "learn/css-architecture.html",
  "/learn/css-modules (board)": "learn/css-modules.html",
  "/learn/css-in-js (board)": "learn/css-in-js.html",
  "/learn/tailwind-css (board)": "learn/tailwind-css.html",
  "/learn/css-variables (board)": "learn/css-variables.html",
  "/learn/cap-theorem (planned)": "learn/cap-theorem.html",
};

const kb = (bytes) => Math.round(bytes / 1024);
const gzipSize = (file) => gzipSync(readFileSync(file)).length;
const CHUNK = /_next\/static\/chunks\/([^"?]+\.js)/;
// `<script noModule>` (Next.js's legacy polyfills) is skipped by every browser that supports
// ES modules, i.e. every browser we target, so it is not part of the first load (ADR-0011).
const legacyOnly = (source) =>
  new Set(
    [...source.matchAll(/<script\b[^>]*\bnoModule\b[^>]*>/gi)].flatMap(
      (tag) => tag[0].match(CHUNK)?.[1] ?? [],
    ),
  );
const initialChunks = (html) => {
  const source = readFileSync(path.join(OUT, html), "utf8");
  const skipped = legacyOnly(source);
  return [...new Set([...source.matchAll(new RegExp(CHUNK, "g"))].map((match) => match[1]))].filter(
    (chunk) => !skipped.has(chunk),
  );
};
// A compiled module structure starts `id:"<module-id>",layout:` (see content/modules/*/structure.ts).
const MODULE_STRUCTURE = /id:"[a-z0-9-]+",layout:/;

let failed = false;
const report = (label, size, budget) => {
  const over = budget !== undefined && size > budget;
  failed ||= over;
  console.log(
    `${over ? "✗" : "✓"} ${label.padEnd(34)} ${String(size).padStart(4)} KB${budget ? ` / ${budget} KB` : ""}`,
  );
};

const initialByPage = Object.fromEntries(
  Object.entries(PAGES).map(([label, html]) => [label, initialChunks(html)]),
);
const allInitial = new Set(Object.values(initialByPage).flat());

console.log("First-load JS (gzip)");
for (const [label, chunks] of Object.entries(initialByPage)) {
  const size = kb(chunks.reduce((sum, chunk) => sum + gzipSize(path.join(CHUNKS, chunk)), 0));
  report(label, size, BUDGET_KB.shell);
}

const lazyThree = readdirSync(CHUNKS).filter(
  (file) =>
    file.endsWith(".js") &&
    !allInitial.has(file) &&
    readFileSync(path.join(CHUNKS, file), "utf8").includes("WebGLRenderer"),
);
const leaked = [...allInitial].filter((file) =>
  readFileSync(path.join(CHUNKS, file), "utf8").includes("WebGLRenderer"),
);

console.log("\nLazy 3D chunk (gzip)");
for (const file of lazyThree) console.log(`  ${file} ${kb(gzipSize(path.join(CHUNKS, file)))} KB`);
report(
  "3D chunk total",
  kb(lazyThree.reduce((sum, file) => sum + gzipSize(path.join(CHUNKS, file)), 0)),
  BUDGET_KB.threeChunk,
);

if (leaked.length > 0) {
  failed = true;
  console.log(`\n✗ three.js found in first-load chunks: ${leaked.join(", ")}`);
} else {
  console.log("\n✓ three.js is not in any page's first-load JS");
}

const read = (file) => readFileSync(path.join(CHUNKS, file), "utf8");
const allChunks = readdirSync(CHUNKS).filter((file) => file.endsWith(".js"));
const boardChunk = allChunks.find((file) => read(file).includes('"data-board":'));
// The list of chunks that the studio loads for the board: `["static/chunks/a.js", …]`.
const boardLoads = allChunks
  .flatMap((file) => read(file).match(/\[(?:"static\/chunks\/[^"]+\.js",?)+\]/g) ?? [])
  .filter((list) => boardChunk && list.includes(boardChunk))
  .map((list) => JSON.parse(list).map((file) => path.basename(file)));
const board = [...new Set(boardLoads.flat())].filter((file) => !allInitial.has(file));

// A compiled set of drawings holds entries such as `"zoo-page":{size:…`. A lesson needs the sets
// with the drawings that its structure names (`drawing:"zoo-page"`).
const DRAWING = /"?([\w-]+)"?:\{size:/g;
const sets = allChunks
  .map((file) => ({ file, names: [...read(file).matchAll(DRAWING)].map((match) => match[1]) }))
  .filter(({ names }) => names.length > 0);
const boardLessons = allChunks.flatMap((file) => {
  const source = read(file);
  const names = [...source.matchAll(/\bdrawing:"([\w-]+)"/g)].map((match) => match[1]);
  if (!MODULE_STRUCTURE.test(source) || names.length === 0) return [];
  const needs = names.map((name) => sets.find((set) => set.names.includes(name))?.file);
  return [{ id: source.match(/id:"([a-z0-9-]+)",layout:/)[1], files: [...new Set(needs)] }];
});
const gzipTotal = (files) =>
  files.reduce((sum, file) => sum + gzipSize(path.join(CHUNKS, file)), 0);

console.log("\nLazy 2D board (gzip)");
if (
  board.length === 0 ||
  boardLessons.length === 0 ||
  boardLessons.some(({ files }) => files.includes(undefined))
) {
  failed = true;
  console.log("✗ no board chunk, or a lesson's drawings, found; update this script");
} else {
  const largest = boardLessons
    .map(({ id, files }) => ({ id, size: gzipTotal([...board, ...files]) }))
    .sort((a, b) => b.size - a.size)[0];
  console.log(
    `  board without drawings ${kb(gzipTotal(board))} KB, ${boardLessons.length} lessons`,
  );
  report(`largest lesson: ${largest.id}`, kb(largest.size), BUDGET_KB.board);
}
const boardFiles = [...board, ...sets.map(({ file }) => file)];
if (boardFiles.some((file) => read(file).includes("WebGLRenderer"))) {
  failed = true;
  console.log("✗ three.js found in the 2D board");
}
const drawingsTooEarly = sets.filter(({ file }) => allInitial.has(file) || board.includes(file));
if (drawingsTooEarly.length > 0) {
  failed = true;
  console.log("✗ drawings load with a page or with the board, not with their lesson");
}

// Each module's structure is its own lazy chunk (ADR-0011): a new module must add nothing to
// any page's first load.
const moduleLeaks = [...allInitial].filter((file) =>
  MODULE_STRUCTURE.test(readFileSync(path.join(CHUNKS, file), "utf8")),
);
const moduleChunks = readdirSync(CHUNKS).filter(
  (file) =>
    file.endsWith(".js") && MODULE_STRUCTURE.test(readFileSync(path.join(CHUNKS, file), "utf8")),
);
if (moduleLeaks.length > 0) {
  failed = true;
  console.log(`✗ module structures found in first-load chunks: ${moduleLeaks.join(", ")}`);
} else if (moduleChunks.length === 0) {
  failed = true;
  console.log("✗ no module structure chunks found; update MODULE_STRUCTURE in this script");
} else {
  console.log(
    `✓ module structures load on demand (${moduleChunks.length} chunks, largest ${Math.max(...moduleChunks.map((file) => kb(gzipSize(path.join(CHUNKS, file)))))} KB)`,
  );
}

process.exit(failed ? 1 : 0);
