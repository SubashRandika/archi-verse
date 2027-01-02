import { apiGatewayModule } from "./api-gateway/structure";
import { cssVariablesModule } from "./css-variables/structure";
import { tailwindCssModule } from "./tailwind-css/structure";
import { cssInJsModule } from "./css-in-js/structure";
import { cssModulesModule } from "./css-modules/structure";
import { cssArchitectureModule } from "./css-architecture/structure";
import { themingModule } from "./theming/structure";
import { designTokensModule } from "./design-tokens/structure";
import { componentLibrariesModule } from "./component-libraries/structure";
import { designSystemArchitectureModule } from "./design-system-architecture/structure";
import { distributedTracingModule } from "./distributed-tracing/structure";
import { metricsModule } from "./metrics/structure";
import { loggingModule } from "./logging/structure";
import { observabilityModule } from "./observability/structure";
import { disasterRecoveryModule } from "./disaster-recovery/structure";
import { availabilityAndReliabilityModule } from "./availability-and-reliability/structure";
import { healthChecksModule } from "./health-checks/structure";
import { redundancyModule } from "./redundancy/structure";
import { faultToleranceModule } from "./fault-tolerance/structure";
import { progressiveEnhancementModule } from "./progressive-enhancement/structure";
import { gracefulDegradationModule } from "./graceful-degradation/structure";
import { errorBoundariesModule } from "./error-boundaries/structure";
import { fallbackUiModule } from "./fallback-ui/structure";
import { reverseProxyCachingModule } from "./reverse-proxy-caching/structure";
import { applicationCacheModule } from "./application-cache/structure";
import { inMemoryCachingModule } from "./in-memory-caching/structure";
import { distributedCachingModule } from "./distributed-caching/structure";
import { cacheInvalidationModule } from "./cache-invalidation/structure";
import { cacheExpirationModule } from "./cache-expiration/structure";
import { cacheFirstStrategyModule } from "./cache-first-strategy/structure";
import { networkFirstStrategyModule } from "./network-first-strategy/structure";
import { browserCachingModule } from "./browser-caching/structure";
import { offlineFirstArchitectureModule } from "./offline-first-architecture/structure";
import { networkResilienceModule } from "./network-resilience/structure";
import { timeoutHandlingModule } from "./timeout-handling/structure";
import { cdnCachingModule } from "./cdn-caching/structure";
import { etagModule } from "./etag/structure";
import { multiFactorAuthenticationModule } from "./multi-factor-authentication/structure";
import { singleSignOnModule } from "./single-sign-on/structure";
import { attributeBasedAccessControlModule } from "./attribute-based-access-control/structure";
import { roleBasedAccessControlModule } from "./role-based-access-control/structure";
import { authenticationAndAuthorizationModule } from "./authentication-and-authorization/structure";
import { softwareSupplyChainSecurityModule } from "./software-supply-chain-security/structure";
import { secureApiCommunicationModule } from "./secure-api-communication/structure";
import { clickjackingModule } from "./clickjacking/structure";
import { crossOriginResourceSharingModule } from "./cross-origin-resource-sharing/structure";
import { contentSecurityPolicyModule } from "./content-security-policy/structure";
import { crossSiteRequestForgeryModule } from "./cross-site-request-forgery/structure";
import { crossSiteScriptingModule } from "./cross-site-scripting/structure";
import { secureHttponlyAndSamesiteCookiesModule } from "./secure-httponly-and-samesite-cookies/structure";
import { sessionAndCookieAuthenticationModule } from "./session-and-cookie-authentication/structure";
import { accessTokensAndRefreshTokensModule } from "./access-tokens-and-refresh-tokens/structure";
import { jwtModule } from "./jwt/structure";
import { openidConnectModule } from "./openid-connect/structure";
import { oauth2Module } from "./oauth-2/structure";
import { serviceWorkerCacheModule } from "./service-worker-cache/structure";
import { staleWhileRevalidateModule } from "./stale-while-revalidate/structure";
import { httpCacheControlModule } from "./http-cache-control/structure";
import { grpcWebModule } from "./grpc-web/structure";
import { openapiSpecificationModule } from "./openapi-specification/structure";
import { restApisModule } from "./rest-apis/structure";
import { apiVersioningModule } from "./api-versioning/structure";
import { graphqlModule } from "./graphql/structure";
import { httpProtocolModule } from "./http-protocol/structure";
import { serverSentEventsModule } from "./server-sent-events/structure";
import { websocketsModule } from "./websockets/structure";
import { paginationModule } from "./pagination/structure";
import { rateLimitingModule } from "./rate-limiting/structure";
import { requestCancellationModule } from "./request-cancellation/structure";
import { requestDeduplicationModule } from "./request-deduplication/structure";
import { idempotencyModule } from "./idempotency/structure";
import { retryAndExponentialBackoffModule } from "./retry-and-exponential-backoff/structure";
import { backendForFrontendModule } from "./backend-for-frontend/structure";
import { circuitBreakerModule } from "./circuit-breaker/structure";
import type { LearningModule } from "./types";

export type * from "./types";

/**
 * Every implemented learning module (structure only), by id. Module **text** is loaded by
 * server code through `./text`, never imported from client components.
 */
export const modules: Readonly<Record<string, LearningModule>> = {
  [apiGatewayModule.id]: apiGatewayModule,
  [cssVariablesModule.id]: cssVariablesModule,
  [tailwindCssModule.id]: tailwindCssModule,
  [cssInJsModule.id]: cssInJsModule,
  [cssModulesModule.id]: cssModulesModule,
  [cssArchitectureModule.id]: cssArchitectureModule,
  [themingModule.id]: themingModule,
  [designTokensModule.id]: designTokensModule,
  [componentLibrariesModule.id]: componentLibrariesModule,
  [designSystemArchitectureModule.id]: designSystemArchitectureModule,
  [distributedTracingModule.id]: distributedTracingModule,
  [metricsModule.id]: metricsModule,
  [loggingModule.id]: loggingModule,
  [observabilityModule.id]: observabilityModule,
  [disasterRecoveryModule.id]: disasterRecoveryModule,
  [availabilityAndReliabilityModule.id]: availabilityAndReliabilityModule,
  [healthChecksModule.id]: healthChecksModule,
  [redundancyModule.id]: redundancyModule,
  [faultToleranceModule.id]: faultToleranceModule,
  [progressiveEnhancementModule.id]: progressiveEnhancementModule,
  [gracefulDegradationModule.id]: gracefulDegradationModule,
  [errorBoundariesModule.id]: errorBoundariesModule,
  [fallbackUiModule.id]: fallbackUiModule,
  [reverseProxyCachingModule.id]: reverseProxyCachingModule,
  [applicationCacheModule.id]: applicationCacheModule,
  [inMemoryCachingModule.id]: inMemoryCachingModule,
  [distributedCachingModule.id]: distributedCachingModule,
  [cacheInvalidationModule.id]: cacheInvalidationModule,
  [cacheExpirationModule.id]: cacheExpirationModule,
  [cacheFirstStrategyModule.id]: cacheFirstStrategyModule,
  [networkFirstStrategyModule.id]: networkFirstStrategyModule,
  [browserCachingModule.id]: browserCachingModule,
  [offlineFirstArchitectureModule.id]: offlineFirstArchitectureModule,
  [networkResilienceModule.id]: networkResilienceModule,
  [timeoutHandlingModule.id]: timeoutHandlingModule,
  [cdnCachingModule.id]: cdnCachingModule,
  [etagModule.id]: etagModule,
  [multiFactorAuthenticationModule.id]: multiFactorAuthenticationModule,
  [singleSignOnModule.id]: singleSignOnModule,
  [attributeBasedAccessControlModule.id]: attributeBasedAccessControlModule,
  [roleBasedAccessControlModule.id]: roleBasedAccessControlModule,
  [authenticationAndAuthorizationModule.id]: authenticationAndAuthorizationModule,
  [softwareSupplyChainSecurityModule.id]: softwareSupplyChainSecurityModule,
  [secureApiCommunicationModule.id]: secureApiCommunicationModule,
  [clickjackingModule.id]: clickjackingModule,
  [crossOriginResourceSharingModule.id]: crossOriginResourceSharingModule,
  [contentSecurityPolicyModule.id]: contentSecurityPolicyModule,
  [crossSiteRequestForgeryModule.id]: crossSiteRequestForgeryModule,
  [crossSiteScriptingModule.id]: crossSiteScriptingModule,
  [secureHttponlyAndSamesiteCookiesModule.id]: secureHttponlyAndSamesiteCookiesModule,
  [sessionAndCookieAuthenticationModule.id]: sessionAndCookieAuthenticationModule,
  [accessTokensAndRefreshTokensModule.id]: accessTokensAndRefreshTokensModule,
  [jwtModule.id]: jwtModule,
  [openidConnectModule.id]: openidConnectModule,
  [oauth2Module.id]: oauth2Module,
  [serviceWorkerCacheModule.id]: serviceWorkerCacheModule,
  [staleWhileRevalidateModule.id]: staleWhileRevalidateModule,
  [httpCacheControlModule.id]: httpCacheControlModule,
  [grpcWebModule.id]: grpcWebModule,
  [openapiSpecificationModule.id]: openapiSpecificationModule,
  [restApisModule.id]: restApisModule,
  [apiVersioningModule.id]: apiVersioningModule,
  [graphqlModule.id]: graphqlModule,
  [httpProtocolModule.id]: httpProtocolModule,
  [serverSentEventsModule.id]: serverSentEventsModule,
  [websocketsModule.id]: websocketsModule,
  [paginationModule.id]: paginationModule,
  [rateLimitingModule.id]: rateLimitingModule,
  [requestCancellationModule.id]: requestCancellationModule,
  [requestDeduplicationModule.id]: requestDeduplicationModule,
  [idempotencyModule.id]: idempotencyModule,
  [retryAndExponentialBackoffModule.id]: retryAndExponentialBackoffModule,
  [backendForFrontendModule.id]: backendForFrontendModule,
  [circuitBreakerModule.id]: circuitBreakerModule,
};

export function getModule(id: string | undefined): LearningModule | undefined {
  return id ? modules[id] : undefined;
}
