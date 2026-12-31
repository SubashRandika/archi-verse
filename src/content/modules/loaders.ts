import type { LearningModule } from "./types";

/**
 * Client-side access to module structures: one lazily loaded chunk per module, so a page's
 * first-load JavaScript holds no module at all and a new module adds nothing to other pages
 * (ADR-0011). Server code (routes, scripts, tests) can keep using the registry in `./index`.
 *
 * Keep the ids in sync with `./index`; a unit test checks that they match.
 */
const loaders: Readonly<Record<string, () => Promise<LearningModule>>> = {
  "api-gateway": () => import("./api-gateway/structure").then((m) => m.apiGatewayModule),
  "css-in-js": () => import("./css-in-js/structure").then((m) => m.cssInJsModule),
  "css-modules": () => import("./css-modules/structure").then((m) => m.cssModulesModule),
  "css-architecture": () =>
    import("./css-architecture/structure").then((m) => m.cssArchitectureModule),
  theming: () => import("./theming/structure").then((m) => m.themingModule),
  "design-tokens": () => import("./design-tokens/structure").then((m) => m.designTokensModule),
  "component-libraries": () =>
    import("./component-libraries/structure").then((m) => m.componentLibrariesModule),
  "design-system-architecture": () =>
    import("./design-system-architecture/structure").then((m) => m.designSystemArchitectureModule),
  "distributed-tracing": () =>
    import("./distributed-tracing/structure").then((m) => m.distributedTracingModule),
  metrics: () => import("./metrics/structure").then((m) => m.metricsModule),
  logging: () => import("./logging/structure").then((m) => m.loggingModule),
  observability: () => import("./observability/structure").then((m) => m.observabilityModule),
  "disaster-recovery": () =>
    import("./disaster-recovery/structure").then((m) => m.disasterRecoveryModule),
  "availability-and-reliability": () =>
    import("./availability-and-reliability/structure").then(
      (m) => m.availabilityAndReliabilityModule,
    ),
  "health-checks": () => import("./health-checks/structure").then((m) => m.healthChecksModule),
  redundancy: () => import("./redundancy/structure").then((m) => m.redundancyModule),
  "fault-tolerance": () =>
    import("./fault-tolerance/structure").then((m) => m.faultToleranceModule),
  "progressive-enhancement": () =>
    import("./progressive-enhancement/structure").then((m) => m.progressiveEnhancementModule),
  "graceful-degradation": () =>
    import("./graceful-degradation/structure").then((m) => m.gracefulDegradationModule),
  "error-boundaries": () =>
    import("./error-boundaries/structure").then((m) => m.errorBoundariesModule),
  "fallback-ui": () => import("./fallback-ui/structure").then((m) => m.fallbackUiModule),
  "reverse-proxy-caching": () =>
    import("./reverse-proxy-caching/structure").then((m) => m.reverseProxyCachingModule),
  "application-cache": () =>
    import("./application-cache/structure").then((m) => m.applicationCacheModule),
  "in-memory-caching": () =>
    import("./in-memory-caching/structure").then((m) => m.inMemoryCachingModule),
  "distributed-caching": () =>
    import("./distributed-caching/structure").then((m) => m.distributedCachingModule),
  "cache-invalidation": () =>
    import("./cache-invalidation/structure").then((m) => m.cacheInvalidationModule),
  "cache-expiration": () =>
    import("./cache-expiration/structure").then((m) => m.cacheExpirationModule),
  "cache-first-strategy": () =>
    import("./cache-first-strategy/structure").then((m) => m.cacheFirstStrategyModule),
  "network-first-strategy": () =>
    import("./network-first-strategy/structure").then((m) => m.networkFirstStrategyModule),
  "browser-caching": () =>
    import("./browser-caching/structure").then((m) => m.browserCachingModule),
  "offline-first-architecture": () =>
    import("./offline-first-architecture/structure").then((m) => m.offlineFirstArchitectureModule),
  "network-resilience": () =>
    import("./network-resilience/structure").then((m) => m.networkResilienceModule),
  "timeout-handling": () =>
    import("./timeout-handling/structure").then((m) => m.timeoutHandlingModule),
  "cdn-caching": () => import("./cdn-caching/structure").then((m) => m.cdnCachingModule),
  etag: () => import("./etag/structure").then((m) => m.etagModule),
  "multi-factor-authentication": () =>
    import("./multi-factor-authentication/structure").then(
      (m) => m.multiFactorAuthenticationModule,
    ),
  "single-sign-on": () => import("./single-sign-on/structure").then((m) => m.singleSignOnModule),
  "attribute-based-access-control": () =>
    import("./attribute-based-access-control/structure").then(
      (m) => m.attributeBasedAccessControlModule,
    ),
  "role-based-access-control": () =>
    import("./role-based-access-control/structure").then((m) => m.roleBasedAccessControlModule),
  "authentication-and-authorization": () =>
    import("./authentication-and-authorization/structure").then(
      (m) => m.authenticationAndAuthorizationModule,
    ),
  "software-supply-chain-security": () =>
    import("./software-supply-chain-security/structure").then(
      (m) => m.softwareSupplyChainSecurityModule,
    ),
  "secure-api-communication": () =>
    import("./secure-api-communication/structure").then((m) => m.secureApiCommunicationModule),
  clickjacking: () => import("./clickjacking/structure").then((m) => m.clickjackingModule),
  "cross-origin-resource-sharing": () =>
    import("./cross-origin-resource-sharing/structure").then(
      (m) => m.crossOriginResourceSharingModule,
    ),
  "content-security-policy": () =>
    import("./content-security-policy/structure").then((m) => m.contentSecurityPolicyModule),
  "cross-site-request-forgery": () =>
    import("./cross-site-request-forgery/structure").then((m) => m.crossSiteRequestForgeryModule),
  "cross-site-scripting": () =>
    import("./cross-site-scripting/structure").then((m) => m.crossSiteScriptingModule),
  "secure-httponly-and-samesite-cookies": () =>
    import("./secure-httponly-and-samesite-cookies/structure").then(
      (m) => m.secureHttponlyAndSamesiteCookiesModule,
    ),
  "session-and-cookie-authentication": () =>
    import("./session-and-cookie-authentication/structure").then(
      (m) => m.sessionAndCookieAuthenticationModule,
    ),
  "access-tokens-and-refresh-tokens": () =>
    import("./access-tokens-and-refresh-tokens/structure").then(
      (m) => m.accessTokensAndRefreshTokensModule,
    ),
  jwt: () => import("./jwt/structure").then((m) => m.jwtModule),
  "openid-connect": () => import("./openid-connect/structure").then((m) => m.openidConnectModule),
  "oauth-2": () => import("./oauth-2/structure").then((m) => m.oauth2Module),
  "service-worker-cache": () =>
    import("./service-worker-cache/structure").then((m) => m.serviceWorkerCacheModule),
  "stale-while-revalidate": () =>
    import("./stale-while-revalidate/structure").then((m) => m.staleWhileRevalidateModule),
  "http-cache-control": () =>
    import("./http-cache-control/structure").then((m) => m.httpCacheControlModule),
  "grpc-web": () => import("./grpc-web/structure").then((m) => m.grpcWebModule),
  "openapi-specification": () =>
    import("./openapi-specification/structure").then((m) => m.openapiSpecificationModule),
  "rest-apis": () => import("./rest-apis/structure").then((m) => m.restApisModule),
  "api-versioning": () => import("./api-versioning/structure").then((m) => m.apiVersioningModule),
  graphql: () => import("./graphql/structure").then((m) => m.graphqlModule),
  "http-protocol": () => import("./http-protocol/structure").then((m) => m.httpProtocolModule),
  "server-sent-events": () =>
    import("./server-sent-events/structure").then((m) => m.serverSentEventsModule),
  websockets: () => import("./websockets/structure").then((m) => m.websocketsModule),
  pagination: () => import("./pagination/structure").then((m) => m.paginationModule),
  "rate-limiting": () => import("./rate-limiting/structure").then((m) => m.rateLimitingModule),
  "request-cancellation": () =>
    import("./request-cancellation/structure").then((m) => m.requestCancellationModule),
  "request-deduplication": () =>
    import("./request-deduplication/structure").then((m) => m.requestDeduplicationModule),
  idempotency: () => import("./idempotency/structure").then((m) => m.idempotencyModule),
  "retry-and-exponential-backoff": () =>
    import("./retry-and-exponential-backoff/structure").then(
      (m) => m.retryAndExponentialBackoffModule,
    ),
  "backend-for-frontend": () =>
    import("./backend-for-frontend/structure").then((m) => m.backendForFrontendModule),
  "circuit-breaker": () =>
    import("./circuit-breaker/structure").then((m) => m.circuitBreakerModule),
};

export const loadableModuleIds: readonly string[] = Object.keys(loaders);

/**
 * A promise that records its outcome the way React's `use()` reads it, so a module that has
 * already loaded is returned synchronously instead of suspending again.
 */
type TrackedPromise = Promise<LearningModule> & {
  status?: "pending" | "fulfilled" | "rejected";
  value?: LearningModule;
  reason?: unknown;
};

const cache = new Map<string, TrackedPromise>();

/**
 * Loads a module's structure once per session and caches it.
 *
 * A failed load stays cached, so React's `use()` throws it to the error boundary
 * (`app/error.tsx`) instead of suspending on a fresh attempt every render, which would retry
 * forever behind a blank page. The boundary's "Try again" calls `forgetFailedModules()` first.
 */
export function loadModule(id: string): Promise<LearningModule> {
  const cached = cache.get(id);
  if (cached) return cached;

  const loader = loaders[id];
  const promise: TrackedPromise = loader
    ? loader()
    : Promise.reject(new Error(`Unknown learning module "${id}".`));
  promise.status = "pending";
  promise.then(
    (value) => {
      promise.status = "fulfilled";
      promise.value = value;
    },
    (reason: unknown) => {
      promise.status = "rejected";
      promise.reason = reason;
    },
  );
  cache.set(id, promise);
  return promise;
}

/** Drops failed loads, so the next render loads those modules again. */
export function forgetFailedModules(): void {
  for (const [id, promise] of cache) {
    if (promise.status === "rejected") cache.delete(id);
  }
}
