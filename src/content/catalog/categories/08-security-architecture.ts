import type { CategoryDefinition } from "../types";

export const securityArchitecture: CategoryDefinition = {
  id: "security-architecture",
  title: "Security Architecture",
  shortTitle: "Security",
  description:
    "Protecting users and systems: identity, access control, browser security mechanisms and the common attacks they defend against.",
  icon: "security",
  order: 8,
  concepts: [
    {
      id: "authentication-and-authorization",
      title: "Authentication and Authorization",
      moduleId: "authentication-and-authorization",
      keywords: ["authn", "authz", "auth"],
    },
    {
      id: "oauth-2",
      title: "OAuth 2.0",
      moduleId: "oauth-2",
      keywords: ["OAuth", "authorization code", "PKCE"],
    },
    {
      id: "openid-connect",
      title: "OpenID Connect (OIDC)",
      moduleId: "openid-connect",
      keywords: ["OIDC", "ID token"],
    },
    {
      id: "jwt",
      title: "JWT",
      moduleId: "jwt",
      keywords: ["JSON Web Token", "claims"],
    },
    {
      id: "access-tokens-and-refresh-tokens",
      title: "Access Tokens and Refresh Tokens",
      moduleId: "access-tokens-and-refresh-tokens",
    },
    {
      id: "session-and-cookie-authentication",
      title: "Session and Cookie Authentication",
      moduleId: "session-and-cookie-authentication",
      keywords: ["session id"],
    },
    {
      id: "secure-httponly-and-samesite-cookies",
      title: "Secure, HttpOnly and SameSite Cookies",
      moduleId: "secure-httponly-and-samesite-cookies",
    },
    {
      id: "role-based-access-control",
      title: "Role-Based Access Control (RBAC)",
      moduleId: "role-based-access-control",
      keywords: ["RBAC", "permissions"],
    },
    {
      id: "attribute-based-access-control",
      title: "Attribute-Based Access Control (ABAC)",
      moduleId: "attribute-based-access-control",
      keywords: ["ABAC", "policies"],
    },
    {
      id: "single-sign-on",
      title: "Single Sign-On (SSO)",
      moduleId: "single-sign-on",
      keywords: ["SSO", "SAML", "identity provider"],
    },
    {
      id: "multi-factor-authentication",
      title: "Multi-Factor Authentication (MFA)",
      moduleId: "multi-factor-authentication",
      keywords: ["MFA", "2FA", "passkeys", "TOTP"],
    },
    {
      id: "cross-site-scripting",
      title: "Cross-Site Scripting (XSS)",
      moduleId: "cross-site-scripting",
      keywords: ["XSS", "injection"],
    },
    {
      id: "cross-site-request-forgery",
      title: "Cross-Site Request Forgery (CSRF)",
      moduleId: "cross-site-request-forgery",
      keywords: ["CSRF", "XSRF"],
    },
    {
      id: "content-security-policy",
      title: "Content Security Policy (CSP)",
      moduleId: "content-security-policy",
      keywords: ["CSP", "nonce"],
    },
    {
      id: "cross-origin-resource-sharing",
      title: "Cross-Origin Resource Sharing (CORS)",
      moduleId: "cross-origin-resource-sharing",
      keywords: ["CORS", "preflight", "same-origin policy"],
    },
    {
      id: "clickjacking",
      title: "Clickjacking",
      moduleId: "clickjacking",
      keywords: ["X-Frame-Options", "frame-ancestors"],
    },
    {
      id: "secure-api-communication",
      title: "Secure API Communication",
      moduleId: "secure-api-communication",
      keywords: ["HTTPS", "TLS"],
    },
    {
      id: "software-supply-chain-security",
      title: "Software Supply Chain Security",
      moduleId: "software-supply-chain-security",
      keywords: ["SBOM", "npm audit", "dependencies"],
    },
  ],
};
