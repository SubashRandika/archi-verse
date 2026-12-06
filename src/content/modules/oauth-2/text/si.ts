import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * OAuth 2.0 module, Sinhala. SERVER ONLY.
 * Source: docs/modules/oauth-2.md (approved 2026-12-06).
 */
export const si: LocaleText = {
  chapters: {
    why: "ඇයි OAuth",
    "code-flow": "PKCE එක්ක authorization code",
    "in-browser": "Browser එක ඇතුළේ",
  },
  scenarios: {
    "stolen-code": {
      title: "හොරකම් කරපු authorization code එකක්",
      summary:
        "Redirect එකේ code එක attacker කෙනෙක්ට leak වෙනවා. එයා code_verifier එක නැතුව ඒක tokens වලට මාරු කරන්න හදනවා. Shop Accounts ප්‍රතික්ෂේප කරනවා.",
    },
    "xss-local-storage": {
      title: "localStorage එකේ token එකට XSS හම්බවෙනවා",
      summary:
        "Browser එකේ විතරක් run වෙන version එකක් tokens localStorage එකේ තියනවා. Inject කරපු script එකක් ඒවා attacker ට යවනවා, එයා ඒවායින් Orders API එකට call කරනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "orders-no-token": "GET /orders, token එකක් නැතුව",
    "401-no-token": "401: token එකක් නැහැ",
    "authorize-request": "GET /authorize, code_challenge එක්ක",
    "login-page": "Login සහ consent page එක",
    "login-allow": "ඔයා login වෙලා orders:read ට ඉඩ දෙනවා",
    "redirect-code": "302 ආපහු /callback එකට, code එකයි state එකයි එක්ක",
    "token-request": "POST /token, code එකයි code_verifier එකයි එක්ක",
    "token-response": "Access token එකක් සහ refresh token එකක්",
    "orders-bearer": "GET /orders, Bearer token එක එක්ක",
    "orders-200": "ඔයාගේ orders",
    "bff-login": "GET /bff/login",
    "bff-token-request": "POST /token, BFF එකේ secret එකයි PKCE එකයි එක්ක",
    "bff-token-response": "Tokens, BFF එක ළඟ තියාගන්නවා",
    "set-cookie": "Set-Cookie: HttpOnly session cookie එකක්",
    "bff-orders": "GET /bff/orders, cookie එක එක්ක",
    "bff-orders-bearer": "GET /orders, access token එක එක්ක",
    "orders-200-bff": "ඔයාගේ orders, කිසිම token එකක් නැතුව",
    "401-expired": "401: invalid_token (expire වෙලා)",
    "refresh-request": "POST /token, refresh token එක එක්ක",
    "refresh-response": "අලුත් access token එකක් සහ අලුත් refresh token එකක්",
    "bff-orders-new": "GET /orders, අලුත් access token එක එක්ක",
    "code-leaked": "URL එකෙන් code එක leak වෙනවා",
    "stolen-code-request": "POST /token, code_verifier එකක් නැතුව",
    "invalid-grant": "400: invalid_grant",
    exfiltrate: "Tokens, attacker ට යවනවා",
    "stolen-bearer": "GET /orders, හොරකම් කරපු token එක එක්ක",
  },
  components: {
    browser: {
      name: "Price Tracker page",
      kind: "OAuth client (browser එකේ)",
      beginner: {
        summary: "ඔයාගේ browser එකේ open කරලා තියෙන Price Tracker app එක.",
        analogy: "ඔයාගේ shopping receipts බලන්න කැමති උදව්කාරයෙක් වගේ.",
        jobs: ["කඩෙන් අවසර ඉල්ලනවා", "මිල අඩු වුණාම ඔයාට කියනවා"],
      },
      advanced: {
        summary:
          "Browser app එකක්. 2 වෙනි පරිච්ඡේදයේ ඒකම OAuth client එක (public client එකක්); 3 වෙනි පරිච්ඡේදයේ ඒක BFF එකක front end එක, ඒක ළඟ තියෙන්නේ session cookie එකක් විතරයි.",
        howItWorks:
          "Browser-based client එකක් විදිහට ඒක PKCE verifier එකයි state එකයි හදනවා, tab එක /authorize එකට යවනවා, ආපහු එද්දී state check කරනවා, /token එකේ code එක මාරු කරනවා, Bearer token එකකින් API එකට call කරනවා. BFF එකක් එක්ක නම් ඒ වෙනුවට cookie එකකින් BFF එකට call කරනවා.",
        responsibilities: [
          "Authorization request එක පටන් ගන්නවා",
          "state check කරනවා",
          "Token request එකට වෙනකම් code_verifier එක තියාගන්නවා",
          "API එකට call කරනවා (කෙලින්ම, නැත්නම් BFF එක හරහා)",
        ],
        inputs: ["Authorization code එක", "Tokens, නැත්නම් BFF එකක් එක්ක session cookie එකක් විතරයි"],
        outputs: ["Authorization සහ token requests", "API calls"],
        technologies: ["ඕනම modern browser එකක්", "oidc-client-ts (browser-based clients)"],
        examples: [
          "verifier තියාගත්තා · challenge යැව්වා",
          "state ගැළපෙනවා ✓",
          "HttpOnly cookie එකක් විතරයි",
        ],
        advantages: ["ඔයාගේ කඩේ password එක කවදාවත් දකින්නේ නැහැ", "ඉල්ලපු access එක විතරයි ලැබෙන්නේ"],
        limitations: [
          "Secret එකක් තියාගන්න බැහැ: ඒක public client එකක්",
          "ඒක තියාගන්න ඕනම දෙයක් inject කරපු script එකකට කියවන්න පුළුවන්",
        ],
      },
      talksTo: ["Shop Accounts", "Orders API", "Price Tracker BFF"],
    },
    accounts: {
      name: "Shop Accounts",
      kind: "Authorization server",
      beginner: {
        summary: "ඔයා කවුද කියලා පෙන්නලා අවසර දෙන, කඩේ front desk එක.",
        analogy: "Room cards දෙන hotel reception එකක් වගේ.",
        jobs: ["ඔයා කවුද කියලා check කරනවා", "ඔයා ඉඩ දෙනවද කියලා අහනවා", "Passes දෙනවා"],
      },
      advanced: {
        summary:
          "Authorization server එක: authorization සහ token endpoints, login, consent, PKCE checks, tokens දෙන එක සහ refresh token rotation.",
        howItWorks:
          "/authorize එකේදී ඒක redirect_uri එක හරියටම match කරනවා, code_challenge එක තියාගන්නවා, ඔයාව login කරලා consent අහලා, කෙටි කාලෙකට වලංගු code එකක් එක්ක ආපහු redirect කරනවා. /token එකේදී code_verifier එක hash කරලා challenge එකත් එක්ක සසඳලා tokens දෙනවා; refresh කරද්දී refresh token එක rotate කරනවා.",
        responsibilities: [
          "Resource owner ව authenticate කරනවා",
          "Consent අහනවා",
          "Redirect URIs සහ PKCE check කරනවා",
          "Tokens දෙනවා, rotate කරනවා, revoke කරනවා",
        ],
        inputs: ["Authorization requests", "Token සහ refresh requests"],
        outputs: ["Authorization codes", "Access සහ refresh tokens", "invalid_grant වගේ errors"],
        technologies: [
          "Keycloak",
          "Auth0",
          "Okta",
          "Microsoft Entra ID",
          "Amazon Cognito",
          "Spring Authorization Server",
          "Duende IdentityServer",
        ],
        examples: ["redirect_uri හරියටම ගැළපෙනවා ✓", "SHA-256(verifier) = challenge ✓"],
        advantages: ["Login, MFA සහ consent එකම තැනක", "Tokens වලට scope දාලා revoke කරන්න පුළුවන්"],
        limitations: [
          "හැම login එකක්ම ඒක මත රඳා පවතිනවා",
          "වැරදි configuration එකක් හැම app එකකටම බලපානවා",
        ],
      },
      talksTo: ["Price Tracker page", "Price Tracker BFF"],
    },
    bff: {
      name: "Price Tracker BFF",
      kind: "Backend for frontend",
      beginner: {
        summary: "Pass එක ගෙදර ආරක්ෂිතව තියාගන්න, Price Tracker ගේම මුරකාරයා.",
        analogy: "ඔයා room card එක අරන් යද්දී passport එක තියාගන්න hotel safe එකක් වගේ.",
        jobs: ["Pass එක තියාගන්නවා", "Page එක ඉල්ලුවාම ඒ වෙනුවෙන් pass එක පෙන්නනවා"],
      },
      advanced: {
        summary:
          "App එකේම domain එකේ තියෙන confidential OAuth client එකක්: code flow එක run කරනවා, tokens session එකක තියාගන්නවා, HttpOnly cookie එකක් set කරනවා, access token එක එක්ක API calls forward කරනවා.",
        howItWorks:
          "ඒක client secret එකයි PKCE එකයි එක්ක /token එකේ code එක මාරු කරනවා, tokens session එකත් එක්ක තියාගන්නවා, __Host-Http- cookie එකකින් (Secure, HttpOnly, SameSite=Strict) උත්තර දෙනවා. හැම API call එකකටම session එක හොයලා, access token එක දාලා, expire වුණාම refresh කරනවා.",
        responsibilities: [
          "Confidential client එකක් විදිහට වැඩ කරනවා",
          "Tokens browser එකෙන් එළියේ තියනවා",
          "Access token එක එක්ක API calls forward කරනවා",
          "Tokens refresh කරනවා",
        ],
        inputs: ["Session cookie එක එක්ක page එකෙන් එන calls"],
        outputs: ["Access token එක එක්ක API calls", "Session cookie එකක්"],
        technologies: ["පොඩි server එකක් (Node, .NET, Java)", "Duende.BFF", "Auth.js / NextAuth"],
        examples: ["tokens මෙතන තියාගන්නවා"],
        advantages: [
          "Browser එකේ හොරකම් කරන්න token එකක් නැහැ",
          "Shop Accounts ට තමන්ව authenticate කරන්න පුළුවන්",
        ],
        limitations: [
          "Run කරන්න තව server එකක්",
          "Inject කරපු script එකකට open page එක හරහා ඒකට call කරන්න තාමත් පුළුවන්",
        ],
      },
      talksTo: ["Price Tracker page", "Shop Accounts", "Orders API"],
    },
    api: {
      name: "Orders API",
      kind: "Resource server",
      beginner: {
        summary: "ඔයාගේ order list එක තියෙන, pass එක check කරන counter එක.",
        analogy: "Festival එකක wristbands check කරන මුරකාරයෙක් වගේ.",
        jobs: ["Pass එක check කරනවා", "ඔයාගේ orders දෙනවා"],
      },
      advanced: {
        summary:
          "Resource server එක: හැම request එකකදීම access token එක validate කරනවා (expiry, audience, scope).",
        howItWorks:
          "ඒක Authorization header එකෙන් Bearer token එක කියවලා, introspection එකකින් නැත්නම් signed token එකක් verify කරලා check කරනවා. Expire වුණ නැත්නම් නරක token එකකට 401 invalid_token, scope මදි නම් 403 insufficient_scope කියලා උත්තර දෙනවා.",
        responsibilities: [
          "හැම access token එකක්ම validate කරනවා",
          "වෙන API එකකට හදපු tokens ප්‍රතික්ෂේප කරනවා",
          "Scope එක බලාත්මක කරනවා",
        ],
        inputs: ["Bearer token එකක් එක්ක requests"],
        outputs: ["Orders", "401 නැත්නම් 403 errors"],
        technologies: ["ඕනම HTTP API එකක්", "Token-validation middleware (introspection නැත්නම් JWT)"],
        examples: ["orders:read · audience ✓", "401 · invalid_token (expire)"],
        advantages: ["Passwords කවදාවත් දකින්නේ නැහැ", "හැම call එකක්ම ඒකේම අවසරය අරන් එනවා"],
        limitations: ["හොරකම් කරපු bearer token එකක් ඇත්ත client ගේ එකෙන් වෙන් කරලා අඳුනගන්න බැහැ"],
      },
      talksTo: ["Price Tracker page", "Price Tracker BFF"],
    },
    attacker: {
      name: "Attacker’s server",
      kind: "Attacker",
      beginner: {
        summary: "හොරකම් කරපු tickets සහ passes යවන, හොරෙක්ගේ සැඟවුණු තැන.",
        analogy: "Pickpocket කෙනෙක්ගේ ගුහාවක් වගේ.",
        jobs: ["හොරකම් කරපු දේ පාවිච්චි කරන්න හදනවා"],
      },
      advanced: {
        summary:
          "Leak වුණ code එකක් redeem කරන්න, නැත්නම් හොරකම් කරපු tokens ඔයාගේ browser එකෙන් පිටින් replay කරන්න හදන attacker ගේම machine එක.",
        howItWorks:
          "Leak වෙන ඕනම දෙයක්, නැත්නම් inject කරපු script එකක් යවන ඕනම දෙයක් ඒකට ලැබෙනවා, ඊට පස්සේ Price Tracker කියලා රඟපාලා Shop Accounts ට නැත්නම් Orders API එකට කෙලින්ම call කරනවා.",
        responsibilities: ["Leak වුණ codes redeem කරනවා", "හොරකම් කරපු tokens replay කරනවා"],
        inputs: ["Leak වුණ codes", "හොරකම් කරපු tokens"],
        outputs: ["Token requests", "API calls"],
        technologies: ["HTTP requests යවන්න පුළුවන් ඕනම දෙයක්"],
        examples: ["code එක leak වුණා", "හොර token · 200 OK"],
        advantages: ["කිසිවක් නැහැ: ආරක්ෂාවන් නවත්තන දේ පෙන්නන්නයි මෙතන ඉන්නේ"],
        limitations: ["code_verifier එක නැතුව, leak වුණ code එකක් වැඩක් නැහැ"],
      },
      talksTo: ["Shop Accounts", "Orders API"],
    },
  },
  badges: {
    "no-token": "401 · token එකක් නැහැ",
    "role-client": "client · orders:read ඕනේ",
    "role-as": "authorization server",
    "role-rs": "resource server · ඔයාගේ orders",
    "pkce-made": "verifier ළඟ · challenge ගියා",
    "redirect-ok": "redirect_uri හරියටම ✓",
    "challenge-saved": "code_challenge තියාගත්තා",
    consent: "login ✓ · orders:read ට ඉඩ",
    "state-ok": "state ගැළපෙනවා ✓",
    "code-once": "code · එක පාරයි, කෙටි කාලයයි",
    "pkce-ok": "SHA-256(verifier) = challenge ✓",
    tokens: "access මි. 10 · refresh පැ. 8",
    "scope-ok": "orders:read · audience ✓",
    "tokens-kept": "tokens මෙතන තියාගන්නවා",
    "cookie-only": "HttpOnly cookie එකක් විතරයි",
    expired: "401 · invalid_token (expire)",
    rotated: "rt_1 ඉවරයි → rt_2 ආවා",
    "max-life": "refresh පැය 8 න් ඉවරයි",
    "code-leaked": "code එක leak වුණා",
    "no-verifier": "verifier නැහැ · invalid_grant",
    "xss-read": "script එක localStorage කියෙව්වා",
    "stolen-200": "හොර token · 200 OK",
  },
  glossary: {
    oauth: {
      term: "OAuth 2.0",
      definition:
        "ඔයාගේ password එක නැතුව, වෙන service එකක තියෙන ඔයාගේ data වලට app එකකට සීමිත access දෙන standard එකක්.",
    },
    "resource-owner": {
      term: "Resource owner",
      definition: "Data අයිති, ඒවාට access දෙන්න පුළුවන් කෙනා: මෙතන, ඔයා.",
    },
    client: {
      term: "Client",
      definition: "ඔයා වෙනුවෙන් access ඉල්ලන app එක: මෙතන, Price Tracker.",
    },
    "authorization-server": {
      term: "Authorization server",
      definition: "ඔයාව login කරලා, consent අහලා, tokens දෙන server එක.",
    },
    "resource-server": {
      term: "Resource server",
      definition: "Data තියෙන, access tokens පිළිගන්න API එක.",
    },
    scope: {
      term: "Scope",
      definition: "Token එකක් ඉඩ දෙන දේට නමක්, orders:read වගේ.",
    },
    "code-flow": {
      term: "Authorization code flow",
      definition:
        "OAuth වල ප්‍රධාන flow එක: redirect එකකින් කෙටි කාලෙකට වලංගු code එකක් එනවා, client එක ඒක tokens වලට මාරු කරනවා.",
    },
    pkce: {
      term: "PKCE",
      definition:
        "Proof Key for Code Exchange: flow එක පටන් ගත්තේ තමන් කියලා, තමන් විතරක් දන්න secret එකකින් client එක /token එකේදී ඔප්පු කරනවා.",
    },
    "code-verifier": {
      term: "Code verifier",
      definition: "Token request එකට වෙනකම් client එක තියාගන්න, අකුරු 43–128 ක random secret එකක්.",
    },
    "code-challenge": {
      term: "Code challenge",
      definition: "Code verifier එකේ SHA-256 hash එක, base64url කරලා, මුලින්ම යවනවා.",
    },
    "redirect-uri": {
      term: "Redirect URI",
      definition: "Authorization server එක browser එක ආපහු යවන තැන; ඒක හරියටම ගැළපෙන්න ඕනේ.",
    },
    state: {
      term: "State",
      definition: "Client එක යවලා ආපහු එද්දී check කරන, එක පාරක් විතරක් පාවිච්චි කරන random value එකක්.",
    },
    consent: {
      term: "Consent",
      definition: "App එකක් ඉල්ලපු scopes වලට ඔයා ඉඩ දෙන එක.",
    },
    "authorization-code": {
      term: "Authorization code",
      definition: "Redirect එකේ එන, කෙටි කාලෙකට, එක පාරක් විතරක් වලංගු value එකක්; tokens වලට මාරු කරනවා.",
    },
    "csrf-oauth": {
      term: "CSRF (in OAuth)",
      definition:
        "Attacker කෙනෙක් තමන්ගේ code එක ඔයාගේ session එකට දාන එක; state නැත්නම් PKCE ඒක වළක්වනවා.",
    },
    "token-endpoint": {
      term: "Token endpoint",
      definition: "Tokens දෙන authorization server එකේ URL එක (/token).",
    },
    "access-token": {
      term: "Access token",
      definition: "Client එක හැම call එකකදීම API එකට පෙන්නන, කෙටි කාලෙකට වලංගු pass එකක්.",
    },
    "refresh-token": {
      term: "Refresh token",
      definition: "අලුත් access tokens ගන්න /token එකේ විතරක් පාවිච්චි කරන, වැඩි කාලයක් වලංගු token එකක්.",
    },
    "public-client": {
      term: "Public client",
      definition: "Secret එකක් තියාගන්න බැරි client එකක්, browser එකේ run වෙන code වගේ.",
    },
    "confidential-client": {
      term: "Confidential client",
      definition: "Secret එකක් තියාගෙන තමන්ව authenticate කරන්න පුළුවන්, server එකක තියෙන client එකක්.",
    },
    "bearer-token": {
      term: "Bearer token",
      definition:
        "ඒක අතේ තියෙන ඕනම කෙනෙක්ට පාවිච්චි කරන්න පුළුවන් token එකක්, Authorization: Bearer විදිහට යවනවා.",
    },
    audience: {
      term: "Audience",
      definition: "Token එකක් හදලා තියෙන්නේ මොන API එකටද කියන එක; වෙන APIs ඒක ප්‍රතික්ෂේප කරන්න ඕනේ.",
    },
    "bff-oauth": {
      term: "Backend for Frontend (OAuth)",
      definition:
        "Browser app එකක OAuth client එක වෙලා, tokens තියාගෙන, ඒකේ API calls forward කරන server එකක්.",
    },
    "token-mediating": {
      term: "Token-mediating backend",
      definition: "Tokens අරගෙන access token එක browser එකට දෙන server එකක්.",
    },
    "httponly-cookie": {
      term: "HttpOnly cookie",
      definition: "Browser එක යවන, හැබැයි page එකේ කිසිම script එකකට කියවන්න බැරි cookie එකක්.",
    },
    "token-expiry": {
      term: "Token expiry",
      definition: "Token එකක් වැඩ නොකර නවතින වෙලාව (expires_in, තත්පර වලින්).",
    },
    rotation: {
      term: "Refresh token rotation",
      definition: "හැම refresh එකකදීම අලුත් refresh token එකක්, පරණ එක ඉවරයි.",
    },
    "implicit-grant": {
      term: "Implicit grant",
      definition: "Access token එක redirect URL එකේ දාපු පරණ flow එකක්; OAuth 2.1 එකෙන් අයින් කළා.",
    },
    "password-grant": {
      term: "Password grant",
      definition: "App එක ඔයාගේ password එක ගත්ත පරණ flow එකක්; පාවිච්චි කරන්නම එපා (MUST NOT).",
    },
  },
};
