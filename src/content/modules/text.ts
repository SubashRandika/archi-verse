import { LOCALES, type Locale } from "@/lib/locale";
import { apiGatewayText } from "./api-gateway/text";
import { cssVariablesText } from "./css-variables/text";
import { tailwindCssText } from "./tailwind-css/text";
import { cssInJsText } from "./css-in-js/text";
import { cssModulesText } from "./css-modules/text";
import { cssArchitectureText } from "./css-architecture/text";
import { themingText } from "./theming/text";
import { designTokensText } from "./design-tokens/text";
import { componentLibrariesText } from "./component-libraries/text";
import { designSystemArchitectureText } from "./design-system-architecture/text";
import { distributedTracingText } from "./distributed-tracing/text";
import { metricsText } from "./metrics/text";
import { loggingText } from "./logging/text";
import { observabilityText } from "./observability/text";
import { disasterRecoveryText } from "./disaster-recovery/text";
import { availabilityAndReliabilityText } from "./availability-and-reliability/text";
import { healthChecksText } from "./health-checks/text";
import { redundancyText } from "./redundancy/text";
import { faultToleranceText } from "./fault-tolerance/text";
import { progressiveEnhancementText } from "./progressive-enhancement/text";
import { gracefulDegradationText } from "./graceful-degradation/text";
import { errorBoundariesText } from "./error-boundaries/text";
import { fallbackUiText } from "./fallback-ui/text";
import { reverseProxyCachingText } from "./reverse-proxy-caching/text";
import { applicationCacheText } from "./application-cache/text";
import { inMemoryCachingText } from "./in-memory-caching/text";
import { distributedCachingText } from "./distributed-caching/text";
import { cacheInvalidationText } from "./cache-invalidation/text";
import { cacheExpirationText } from "./cache-expiration/text";
import { cacheFirstStrategyText } from "./cache-first-strategy/text";
import { networkFirstStrategyText } from "./network-first-strategy/text";
import { browserCachingText } from "./browser-caching/text";
import { offlineFirstArchitectureText } from "./offline-first-architecture/text";
import { networkResilienceText } from "./network-resilience/text";
import { timeoutHandlingText } from "./timeout-handling/text";
import { cdnCachingText } from "./cdn-caching/text";
import { etagText } from "./etag/text";
import { multiFactorAuthenticationText } from "./multi-factor-authentication/text";
import { singleSignOnText } from "./single-sign-on/text";
import { attributeBasedAccessControlText } from "./attribute-based-access-control/text";
import { roleBasedAccessControlText } from "./role-based-access-control/text";
import { authenticationAndAuthorizationText } from "./authentication-and-authorization/text";
import { softwareSupplyChainSecurityText } from "./software-supply-chain-security/text";
import { secureApiCommunicationText } from "./secure-api-communication/text";
import { clickjackingText } from "./clickjacking/text";
import { crossOriginResourceSharingText } from "./cross-origin-resource-sharing/text";
import { contentSecurityPolicyText } from "./content-security-policy/text";
import { crossSiteRequestForgeryText } from "./cross-site-request-forgery/text";
import { crossSiteScriptingText } from "./cross-site-scripting/text";
import { secureHttponlyAndSamesiteCookiesText } from "./secure-httponly-and-samesite-cookies/text";
import { sessionAndCookieAuthenticationText } from "./session-and-cookie-authentication/text";
import { accessTokensAndRefreshTokensText } from "./access-tokens-and-refresh-tokens/text";
import { jwtText } from "./jwt/text";
import { openidConnectText } from "./openid-connect/text";
import { oauth2Text } from "./oauth-2/text";
import { serviceWorkerCacheText } from "./service-worker-cache/text";
import { staleWhileRevalidateText } from "./stale-while-revalidate/text";
import { httpCacheControlText } from "./http-cache-control/text";
import { grpcWebText } from "./grpc-web/text";
import { openapiSpecificationText } from "./openapi-specification/text";
import { restApisText } from "./rest-apis/text";
import { apiVersioningText } from "./api-versioning/text";
import { graphqlText } from "./graphql/text";
import { httpProtocolText } from "./http-protocol/text";
import { serverSentEventsText } from "./server-sent-events/text";
import { websocketsText } from "./websockets/text";
import { paginationText } from "./pagination/text";
import { rateLimitingText } from "./rate-limiting/text";
import { requestCancellationText } from "./request-cancellation/text";
import { requestDeduplicationText } from "./request-deduplication/text";
import { idempotencyText } from "./idempotency/text";
import { retryAndExponentialBackoffText } from "./retry-and-exponential-backoff/text";
import { backendForFrontendText } from "./backend-for-frontend/text";
import { circuitBreakerText } from "./circuit-breaker/text";
import type { LocaleText, ModuleLabels, ModuleText } from "./types";

/**
 * Module text by module id. SERVER ONLY: import this from route files in `src/app/` and pass
 * what a page needs as props. ESLint forbids importing it from features and components, so the
 * text travels as route data instead of client JavaScript.
 */
const texts: Readonly<Record<string, ModuleText>> = {
  "api-gateway": apiGatewayText,
  "css-variables": cssVariablesText,
  "tailwind-css": tailwindCssText,
  "css-in-js": cssInJsText,
  "css-modules": cssModulesText,
  "css-architecture": cssArchitectureText,
  theming: themingText,
  "design-tokens": designTokensText,
  "component-libraries": componentLibrariesText,
  "design-system-architecture": designSystemArchitectureText,
  "distributed-tracing": distributedTracingText,
  metrics: metricsText,
  logging: loggingText,
  observability: observabilityText,
  "disaster-recovery": disasterRecoveryText,
  "availability-and-reliability": availabilityAndReliabilityText,
  "health-checks": healthChecksText,
  redundancy: redundancyText,
  "fault-tolerance": faultToleranceText,
  "progressive-enhancement": progressiveEnhancementText,
  "graceful-degradation": gracefulDegradationText,
  "error-boundaries": errorBoundariesText,
  "fallback-ui": fallbackUiText,
  "reverse-proxy-caching": reverseProxyCachingText,
  "application-cache": applicationCacheText,
  "in-memory-caching": inMemoryCachingText,
  "distributed-caching": distributedCachingText,
  "cache-invalidation": cacheInvalidationText,
  "cache-expiration": cacheExpirationText,
  "cache-first-strategy": cacheFirstStrategyText,
  "network-first-strategy": networkFirstStrategyText,
  "browser-caching": browserCachingText,
  "offline-first-architecture": offlineFirstArchitectureText,
  "network-resilience": networkResilienceText,
  "timeout-handling": timeoutHandlingText,
  "cdn-caching": cdnCachingText,
  etag: etagText,
  "multi-factor-authentication": multiFactorAuthenticationText,
  "single-sign-on": singleSignOnText,
  "attribute-based-access-control": attributeBasedAccessControlText,
  "role-based-access-control": roleBasedAccessControlText,
  "authentication-and-authorization": authenticationAndAuthorizationText,
  "software-supply-chain-security": softwareSupplyChainSecurityText,
  "secure-api-communication": secureApiCommunicationText,
  clickjacking: clickjackingText,
  "cross-origin-resource-sharing": crossOriginResourceSharingText,
  "content-security-policy": contentSecurityPolicyText,
  "cross-site-request-forgery": crossSiteRequestForgeryText,
  "cross-site-scripting": crossSiteScriptingText,
  "secure-httponly-and-samesite-cookies": secureHttponlyAndSamesiteCookiesText,
  "session-and-cookie-authentication": sessionAndCookieAuthenticationText,
  "access-tokens-and-refresh-tokens": accessTokensAndRefreshTokensText,
  jwt: jwtText,
  "openid-connect": openidConnectText,
  "oauth-2": oauth2Text,
  "service-worker-cache": serviceWorkerCacheText,
  "stale-while-revalidate": staleWhileRevalidateText,
  "http-cache-control": httpCacheControlText,
  "grpc-web": grpcWebText,
  "openapi-specification": openapiSpecificationText,
  "rest-apis": restApisText,
  "api-versioning": apiVersioningText,
  graphql: graphqlText,
  "http-protocol": httpProtocolText,
  "server-sent-events": serverSentEventsText,
  websockets: websocketsText,
  pagination: paginationText,
  "rate-limiting": rateLimitingText,
  "request-cancellation": requestCancellationText,
  "request-deduplication": requestDeduplicationText,
  idempotency: idempotencyText,
  "retry-and-exponential-backoff": retryAndExponentialBackoffText,
  "backend-for-frontend": backendForFrontendText,
  "circuit-breaker": circuitBreakerText,
};

export function getModuleText(id: string | undefined): ModuleText | undefined {
  return id ? texts[id] : undefined;
}

function labelsOf(text: LocaleText): ModuleLabels {
  return {
    chapters: text.chapters,
    scenarios: text.scenarios,
    steps: Object.fromEntries(Object.entries(text.steps).map(([id, step]) => [id, step.title])),
    badges: text.badges,
  };
}

/** The studio's titles (chapters, scenarios, steps) and scene badges, in every language. */
export function getModuleLabels(id: string | undefined): Record<Locale, ModuleLabels> | undefined {
  const text = getModuleText(id);
  if (!text) return undefined;
  return Object.fromEntries(
    LOCALES.map((locale) => [locale, labelsOf(text.locales[locale])]),
  ) as Record<Locale, ModuleLabels>;
}
