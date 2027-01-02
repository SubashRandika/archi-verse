# Archiverse

A personal learning platform for software architecture and system design, built around
interactive, guided **3D isometric** visualizations.

> Status: **Phase 7 — one concept at a time.** All 291 concepts are browsable. Ten are complete
> interactive modules, with beginner and advanced explanations in English and Sinhala: API
> Gateway (12 steps, 4 scenarios), Circuit Breaker (8 steps, 2 scenarios), Backend for Frontend
> (8 steps, 2 scenarios), Retry and Exponential Backoff (8 steps, 2 scenarios), Idempotency
> (8 steps, 2 scenarios), Request Deduplication (8 steps, 2 scenarios), Request Cancellation
> (8 steps, 2 scenarios), Rate Limiting (8 steps, 2 scenarios), Pagination (8 steps, 2
> scenarios), WebSockets (8 steps, 2 scenarios), Server-Sent Events (8 steps, 2 scenarios), HTTP
> Protocol (8 steps, 2 scenarios), GraphQL (8 steps, 2 scenarios), API Versioning (8 steps, 2
> scenarios), REST APIs (8 steps, 2 scenarios) and OpenAPI Specification (8 steps, 2 scenarios).
> New
> modules start from `npm run new:module` (see
> [Adding a concept](docs/adding-a-concept.md)). The approved roadmap is in
> [`docs/phase-0-plan.md`](docs/phase-0-plan.md).
>
> The app is dark by default, with a light theme (and a System option) in the header's theme
> menu. Each kind of component has its own colour in the 3D scene
> ([ADR-0010](docs/adr/0010-glossy-toy-style-and-light-theme.md)).

## Requirements

- Node.js 22+ (`.nvmrc`)
- npm 10+

## Getting started

```bash
npm install
npx playwright install chromium   # once, for end-to-end tests
npm run dev                        # http://localhost:3000
```

## Scripts

| Script                     | What it does                                                 |
| -------------------------- | ------------------------------------------------------------ |
| `npm run dev`              | Start the dev server (Turbopack)                             |
| `npm run build`            | Static production build into `out/`                          |
| `npm run new:module`       | Scaffold a learning module for a catalog concept             |
| `npm run docs:module-text` | Write the two-language review copy of module text            |
| `npm run preview`          | Serve the static build on http://localhost:3000              |
| `npm run typecheck`        | TypeScript type checking                                     |
| `npm run lint`             | ESLint, including architecture dependency rules              |
| `npm run format`           | Format with Prettier (`format:check` to verify only)         |
| `npm test`                 | Unit & component tests (Vitest); `test:watch` for watch mode |
| `npm run test:e2e`         | Build, then run Playwright end-to-end tests                  |
| `npm run check:bundles`    | Check JS budgets of the last build (`out/`)                  |
| `npm run check`            | typecheck + lint + format check + unit tests                 |

Append `?perf` to a module URL (e.g. `/learn/api-gateway?perf`) to show frame rate and draw calls.

## Documentation

- [Architecture](docs/ARCHITECTURE.md) — layers, dependency rules, state tiers, budgets
- [Conventions](docs/CONVENTIONS.md) — code, testing, dependency and git conventions
- [Architecture Decision Records](docs/adr/README.md)
- [Phase 0 plan](docs/phase-0-plan.md) — approved scope and data model
- [Adding a concept](docs/adding-a-concept.md) — the checklist for a new learning module
- [API Gateway module](docs/modules/api-gateway.md) — objectives and scene notes; its text in
  both languages is in [api-gateway.text.md](docs/modules/api-gateway.text.md)
- [Circuit Breaker module](docs/modules/circuit-breaker.md) — objectives and scene notes; text in
  [circuit-breaker.text.md](docs/modules/circuit-breaker.text.md)
- [Backend for Frontend module](docs/modules/backend-for-frontend.md) — objectives and scene
  notes; text in [backend-for-frontend.text.md](docs/modules/backend-for-frontend.text.md)
- [Retry and Exponential Backoff module](docs/modules/retry-and-exponential-backoff.md) —
  objectives and scene notes; text in
  [retry-and-exponential-backoff.text.md](docs/modules/retry-and-exponential-backoff.text.md)
- [Idempotency module](docs/modules/idempotency.md) — objectives and scene notes; text in
  [idempotency.text.md](docs/modules/idempotency.text.md)
- [Request Deduplication module](docs/modules/request-deduplication.md) — objectives and scene
  notes; text in [request-deduplication.text.md](docs/modules/request-deduplication.text.md)
- [Request Cancellation module](docs/modules/request-cancellation.md) — objectives and scene
  notes; text in [request-cancellation.text.md](docs/modules/request-cancellation.text.md)
- [Rate Limiting module](docs/modules/rate-limiting.md) — objectives and scene notes; text in
  [rate-limiting.text.md](docs/modules/rate-limiting.text.md)
- [Pagination module](docs/modules/pagination.md) — objectives and scene notes; text in
  [pagination.text.md](docs/modules/pagination.text.md)
- [WebSockets module](docs/modules/websockets.md) — objectives and scene notes; text in
  [websockets.text.md](docs/modules/websockets.text.md)
- [Server-Sent Events module](docs/modules/server-sent-events.md) — objectives and scene notes;
  text in [server-sent-events.text.md](docs/modules/server-sent-events.text.md)
- [HTTP Protocol module](docs/modules/http-protocol.md) — objectives and scene notes; text in
  [http-protocol.text.md](docs/modules/http-protocol.text.md)
- [GraphQL module](docs/modules/graphql.md) — objectives and scene notes; text in
  [graphql.text.md](docs/modules/graphql.text.md)
- [API Versioning module](docs/modules/api-versioning.md) — objectives and scene notes; text in
  [api-versioning.text.md](docs/modules/api-versioning.text.md)
- [REST APIs module](docs/modules/rest-apis.md) — objectives and scene notes; text in
  [rest-apis.text.md](docs/modules/rest-apis.text.md)
- [OpenAPI Specification module](docs/modules/openapi-specification.md) — objectives and scene
  notes; text in [openapi-specification.text.md](docs/modules/openapi-specification.text.md)
- [gRPC-Web module](docs/modules/grpc-web.md) — objectives and scene notes; text in
  [grpc-web.text.md](docs/modules/grpc-web.text.md)
- [HTTP Cache-Control module](docs/modules/http-cache-control.md) — objectives and scene notes;
  text in [http-cache-control.text.md](docs/modules/http-cache-control.text.md)
- [Stale-While-Revalidate module](docs/modules/stale-while-revalidate.md) — objectives and scene
  notes; text in [stale-while-revalidate.text.md](docs/modules/stale-while-revalidate.text.md)
- [Service Worker Cache module](docs/modules/service-worker-cache.md) — objectives and scene notes;
  text in [service-worker-cache.text.md](docs/modules/service-worker-cache.text.md)
- [OAuth 2.0 module](docs/modules/oauth-2.md) — objectives and scene notes; text in
  [oauth-2.text.md](docs/modules/oauth-2.text.md)
- [OpenID Connect module](docs/modules/openid-connect.md) — objectives and scene notes; text in
  [openid-connect.text.md](docs/modules/openid-connect.text.md)
- [JWT module](docs/modules/jwt.md) — objectives and scene notes; text in
  [jwt.text.md](docs/modules/jwt.text.md)
- [Access Tokens and Refresh Tokens module](docs/modules/access-tokens-and-refresh-tokens.md) —
  objectives and scene notes; text in
  [access-tokens-and-refresh-tokens.text.md](docs/modules/access-tokens-and-refresh-tokens.text.md)
- [Session and Cookie Authentication module](docs/modules/session-and-cookie-authentication.md) —
  objectives and scene notes; text in
  [session-and-cookie-authentication.text.md](docs/modules/session-and-cookie-authentication.text.md)
- [Secure, HttpOnly and SameSite Cookies module](docs/modules/secure-httponly-and-samesite-cookies.md)
  — objectives and scene notes; text in
  [secure-httponly-and-samesite-cookies.text.md](docs/modules/secure-httponly-and-samesite-cookies.text.md)
- [Cross-Site Scripting module](docs/modules/cross-site-scripting.md) — objectives and scene notes;
  text in [cross-site-scripting.text.md](docs/modules/cross-site-scripting.text.md)
- [Cross-Site Request Forgery module](docs/modules/cross-site-request-forgery.md) — objectives and
  scene notes; text in
  [cross-site-request-forgery.text.md](docs/modules/cross-site-request-forgery.text.md)
- [Content Security Policy module](docs/modules/content-security-policy.md) — objectives and scene
  notes; text in [content-security-policy.text.md](docs/modules/content-security-policy.text.md)
- [Cross-Origin Resource Sharing module](docs/modules/cross-origin-resource-sharing.md) — objectives
  and scene notes; text in
  [cross-origin-resource-sharing.text.md](docs/modules/cross-origin-resource-sharing.text.md)
- [Clickjacking module](docs/modules/clickjacking.md) — objectives and scene notes; text in
  [clickjacking.text.md](docs/modules/clickjacking.text.md)
- [Secure API Communication module](docs/modules/secure-api-communication.md) — objectives and scene
  notes; text in [secure-api-communication.text.md](docs/modules/secure-api-communication.text.md)
- [Software Supply Chain Security module](docs/modules/software-supply-chain-security.md) — objectives and
  scene notes; text in
  [software-supply-chain-security.text.md](docs/modules/software-supply-chain-security.text.md)
- [Authentication and Authorization module](docs/modules/authentication-and-authorization.md) — objectives
  and scene notes; text in
  [authentication-and-authorization.text.md](docs/modules/authentication-and-authorization.text.md)
- [Role-Based Access Control module](docs/modules/role-based-access-control.md) — objectives and
  scene notes; text in
  [role-based-access-control.text.md](docs/modules/role-based-access-control.text.md)
- [Attribute-Based Access Control module](docs/modules/attribute-based-access-control.md) — objectives
  and scene notes; text in
  [attribute-based-access-control.text.md](docs/modules/attribute-based-access-control.text.md)
- [Single Sign-On module](docs/modules/single-sign-on.md) — objectives and scene notes; text in
  [single-sign-on.text.md](docs/modules/single-sign-on.text.md)
- [Multi-Factor Authentication module](docs/modules/multi-factor-authentication.md) — objectives
  and scene notes; text in
  [multi-factor-authentication.text.md](docs/modules/multi-factor-authentication.text.md)
- [ETag module](docs/modules/etag.md) — objectives and scene notes; text in
  [etag.text.md](docs/modules/etag.text.md)
- [CDN Caching module](docs/modules/cdn-caching.md) — objectives and scene notes; text in
  [cdn-caching.text.md](docs/modules/cdn-caching.text.md)
- [Reverse Proxy Caching module](docs/modules/reverse-proxy-caching.md) — objectives and scene
  notes; text in [reverse-proxy-caching.text.md](docs/modules/reverse-proxy-caching.text.md)
- [Application Cache module](docs/modules/application-cache.md) — objectives and scene notes;
  text in [application-cache.text.md](docs/modules/application-cache.text.md)
- [In-Memory Caching module](docs/modules/in-memory-caching.md) — objectives and scene notes;
  text in [in-memory-caching.text.md](docs/modules/in-memory-caching.text.md)
- [Distributed Caching module](docs/modules/distributed-caching.md) — objectives and scene notes;
  text in [distributed-caching.text.md](docs/modules/distributed-caching.text.md)
- [Cache Invalidation module](docs/modules/cache-invalidation.md) — objectives and scene notes;
  text in [cache-invalidation.text.md](docs/modules/cache-invalidation.text.md)
- [Cache Expiration module](docs/modules/cache-expiration.md) — objectives and scene notes;
  text in [cache-expiration.text.md](docs/modules/cache-expiration.text.md)
- [Cache-First Strategy module](docs/modules/cache-first-strategy.md) — objectives and scene notes;
  text in [cache-first-strategy.text.md](docs/modules/cache-first-strategy.text.md)
- [Network-First Strategy module](docs/modules/network-first-strategy.md) — objectives and scene notes;
  text in [network-first-strategy.text.md](docs/modules/network-first-strategy.text.md)
- [Browser Caching module](docs/modules/browser-caching.md) — objectives and scene notes;
  text in [browser-caching.text.md](docs/modules/browser-caching.text.md)
- [Offline-First Architecture module](docs/modules/offline-first-architecture.md) — objectives and scene notes;
  text in [offline-first-architecture.text.md](docs/modules/offline-first-architecture.text.md)
- [Network Resilience module](docs/modules/network-resilience.md) — objectives and scene notes;
  text in [network-resilience.text.md](docs/modules/network-resilience.text.md)
- [Timeout Handling module](docs/modules/timeout-handling.md) — objectives and scene notes;
  text in [timeout-handling.text.md](docs/modules/timeout-handling.text.md)
- [Fallback UI module](docs/modules/fallback-ui.md) — objectives and scene notes;
  text in [fallback-ui.text.md](docs/modules/fallback-ui.text.md)
- [Error Boundaries module](docs/modules/error-boundaries.md) — objectives and scene notes;
  text in [error-boundaries.text.md](docs/modules/error-boundaries.text.md)
- [Graceful Degradation module](docs/modules/graceful-degradation.md) — objectives and scene notes;
  text in [graceful-degradation.text.md](docs/modules/graceful-degradation.text.md)
- [Progressive Enhancement module](docs/modules/progressive-enhancement.md) — objectives and scene
  notes; text in [progressive-enhancement.text.md](docs/modules/progressive-enhancement.text.md)
- [Fault Tolerance module](docs/modules/fault-tolerance.md) — objectives and scene notes; text in
  [fault-tolerance.text.md](docs/modules/fault-tolerance.text.md)
- [Redundancy module](docs/modules/redundancy.md) — objectives and scene notes; text in
  [redundancy.text.md](docs/modules/redundancy.text.md)
- [Health Checks module](docs/modules/health-checks.md) — objectives and scene notes; text in
  [health-checks.text.md](docs/modules/health-checks.text.md)
- [Availability and Reliability module](docs/modules/availability-and-reliability.md) — objectives and scene notes; text in
  [availability-and-reliability.text.md](docs/modules/availability-and-reliability.text.md)
- [Disaster Recovery module](docs/modules/disaster-recovery.md) — objectives and scene notes; text in
  [disaster-recovery.text.md](docs/modules/disaster-recovery.text.md)
- [Observability module](docs/modules/observability.md) — objectives and scene notes; text in
  [observability.text.md](docs/modules/observability.text.md)
- [Logging module](docs/modules/logging.md) — objectives and scene notes; text in
  [logging.text.md](docs/modules/logging.text.md)
- [Metrics module](docs/modules/metrics.md) — objectives and scene notes; text in
  [metrics.text.md](docs/modules/metrics.text.md)
- [Distributed Tracing module](docs/modules/distributed-tracing.md) — objectives and scene notes; text in
  [distributed-tracing.text.md](docs/modules/distributed-tracing.text.md)
- [Design System Architecture module](docs/modules/design-system-architecture.md) — objectives and board notes;
  text in [design-system-architecture.text.md](docs/modules/design-system-architecture.text.md)
- [Component Libraries module](docs/modules/component-libraries.md) — objectives and board notes;
  text in [component-libraries.text.md](docs/modules/component-libraries.text.md)
- [Design Tokens module](docs/modules/design-tokens.md) — objectives and board notes;
  text in [design-tokens.text.md](docs/modules/design-tokens.text.md)
- [Theming module](docs/modules/theming.md) — objectives and board notes;
  text in [theming.text.md](docs/modules/theming.text.md)
- [CSS Architecture module](docs/modules/css-architecture.md) — objectives and board notes;
  text in [css-architecture.text.md](docs/modules/css-architecture.text.md)
- [CSS Modules module](docs/modules/css-modules.md) — objectives and board notes;
  text in [css-modules.text.md](docs/modules/css-modules.text.md)
- [CSS-in-JS module](docs/modules/css-in-js.md) — objectives and board notes;
  text in [css-in-js.text.md](docs/modules/css-in-js.text.md)
- [Tailwind CSS module](docs/modules/tailwind-css.md) — objectives and board notes;
  text in [tailwind-css.text.md](docs/modules/tailwind-css.text.md)
- [CSS Variables module](docs/modules/css-variables.md) — objectives and board notes;
  text in [css-variables.text.md](docs/modules/css-variables.text.md)
