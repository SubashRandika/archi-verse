import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * OpenID Connect module, Sinhala. SERVER ONLY.
 * Source: docs/modules/openid-connect.md (approved 2026-12-07).
 */
export const si: LocaleText = {
  chapters: {
    who: "Sign in වුණේ කවුද?",
    "sign-in": "Sign in වෙනවා",
    accounts: "Accounts සහ sessions",
  },
  scenarios: {
    "match-by-email": {
      title: "Email එකෙන් accounts ගළපනවා",
      summary:
        "Price Tracker users ලා හොයන්නේ email එකෙන්. නාඳුනන කෙනෙක් Ana ගේ verify නොකරපු address එකෙන් වෙන provider කෙනෙක් හරහා sign in වෙලා Ana ගේ account එක ගන්නවා.",
    },
    "id-token-to-api": {
      title: "ID token එක API එකට යවනවා",
      summary:
        "Browser එකේ විතරක් run වෙන version එකක් ID token එක Orders API එකට යවනවා. ඒක ඇත්ත එකක්, හැබැයි Price Tracker ට හදපු එකක්, ඒ නිසා API එක ප්‍රතික්ෂේප කරනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "open-app": "Ana Price Tracker open කරනවා",
    "orders-token": "GET /orders, access token එකක් එක්ක",
    "orders-200": "Orders, හැබැයි ඉල්ලන්නේ කවුද කියලා නැහැ",
    "discovery-request": "Provider ගේ configuration එක GET කරනවා",
    "discovery-response": "Shop Accounts ගේ configuration එක",
    "jwks-request": "Provider ගේ public keys GET කරනවා",
    "jwks-response": "Public keys (JWK Set එකක්)",
    "login-click": "“Sign in with Shop Accounts”",
    "redirect-authorize": "302 Shop Accounts ට, login cookie එකක් එක්ක",
    "authorize-request": "GET /authorize, scope=openid සහ nonce එකක් එක්ක",
    "login-page": "Login සහ consent page එක",
    "login-allow": "Ana login වෙලා ඉඩ දෙනවා",
    "redirect-code": "302 ආපහු /auth/callback එකට, code එකයි state එකයි එක්ක",
    callback: "Code එකයි state එකයි server එකට එනවා",
    "token-request": "POST /token, code එක, secret එක සහ PKCE verifier එක එක්ක",
    "token-response": "Access token එකක් සහ ID token එකක්",
    "id-token": "ID token එක, decode කරලා",
    "userinfo-request": "GET /userinfo, access token එක එක්ක",
    "userinfo-response": "Ana ගේ claims",
    "find-user": "Issuer සහ subject වලින් හොයනවා",
    "no-user": "හම්බවුණේ නැහැ: අලුත් user කෙනෙක්",
    "add-user": "Ana වයි එයාගේ login එකයි එකතු කරනවා",
    "set-cookie": "Set-Cookie: Price Tracker ගේම session එක",
    "other-login": "Other Login එකෙන් sign in වෙනවා",
    "other-redirect": "302 ආපහු Price Tracker ට, Other Login ගේ code එක එක්ක",
    "other-callback": "Other Login ගේ code එක server එකට එනවා",
    "other-token-request": "POST /token, Other Login එකේ",
    "other-token-response": "Other Login ගේ ID token එක: එකම email, ඒකේම sub එකක්",
    "find-other": "Other Login ගේ issuer සහ subject හොයනවා",
    "logout-click": "Ana “Sign out” click කරනවා",
    "redirect-logout": "302 Shop Accounts ගේ /logout එකට; cookie එක මකනවා",
    "end-session": "GET /logout, id_token_hint එක්ක",
    "redirect-home": "302 ආපහු Price Tracker ට",
    "shop-logout": "Ana කඩේම site එකෙන් sign out වෙනවා",
    "logout-token": "Price Tracker ට logout token එකක් POST කරනවා",
    "logout-200": "200: session එක ඉවරයි",
    "stranger-login": "නාඳුනන කෙනෙක් Other Login එකෙන් sign in වෙනවා",
    "stranger-token-response": "Ana ගේ email එක තියෙන ID token එකක්, verify කරලා නැහැ",
    "find-by-email": "Email එකෙන් හොයනවා (වැරැද්ද)",
    "anas-row": "හම්බවුණා: Ana ගේ account එක",
    "stranger-cookie": "නාඳුනන කෙනාට Ana විදිහට session එකක්",
    "id-token-bearer": "GET /orders, ID token එක එක්ක",
    "401-audience": "401: invalid_token",
  },
  components: {
    browser: {
      name: "Price Tracker page",
      kind: "Browser",
      beginner: {
        summary: "ඔයාගේ browser එකේ open කරලා තියෙන Price Tracker app එක.",
        analogy: "ඔයා ඇතුළ බලන කඩේ ජනේලය වගේ.",
        jobs: ["“Sign in” button එක තියෙනවා", "ඔයාව front desk එකට එක්කන් ගිහින් ආපහු එනවා"],
      },
      advanced: {
        summary:
          "Front end එක. ඒකේ tab එක provider ට redirect වෙලා ආපහු එනවා, ඒක ළඟ තියෙන්නේ Relying Party එකේ session cookie එක විතරයි.",
        howItWorks:
          "ඒක redirects පස්සේ යනවා: server එකේ /auth/login එකට, එතනින් provider ගේ /authorize එකට, ආපහු /auth/callback එකට. Server එකේ cookies ඒකත් එක්ක යනවා; tokens කවදාවත් ඒකට එන්නේ නැහැ.",
        responsibilities: [
          "Sign-in සහ sign-out පටන් ගන්නවා",
          "Redirects ගෙනියනවා",
          "Session cookie එක තියාගන්නවා",
        ],
        inputs: ["Redirects", "Session cookie එක"],
        outputs: ["Cookie එක එක්ක server එකට requests", "Provider ළඟ login එක"],
        technologies: ["ඕනම browser එකක්"],
        examples: ["sign in වුණා · session cookie"],
        advantages: [
          "Browser එකේ හොරකම් කරන්න token එකක් නැහැ",
          "App එක කවදාවත් කඩේ password එක දකින්නේ නැහැ",
        ],
        limitations: ["Sign in වෙද්දී redirects නිසා ටිකකට app එකෙන් එළියට යනවා"],
      },
      talksTo: ["Price Tracker server", "Shop Accounts", "Other Login"],
    },
    accounts: {
      name: "Shop Accounts",
      kind: "OpenID Provider",
      beginner: {
        summary: "ඔයා කවුද කියලා දන්න, කඩේ front desk එක.",
        analogy: "ඔයාගේ ID එක බලලා name card එකක් ලියලා දෙන reception එකක් වගේ.",
        jobs: [
          "ඔයා කවුද කියලා check කරනවා",
          "අත්සන් කරපු name cards ලියනවා",
          "ඔයාගේ නමයි email එකයි කියනවා",
        ],
      },
      advanced: {
        summary: "OpenID Provider එක: Discovery, login, ID tokens, UserInfo, JWKS සහ logout.",
        howItWorks:
          "ඒක scope=openid තේරෙන OAuth 2.0 authorization server එකක්. ඒක user ව login කරලා, nonce එක ID token එකකට copy කරලා, තමන්ගේ private key එකෙන් අත්සන් කරලා, public key එක jwks_uri එකේ publish කරනවා.",
        responsibilities: [
          "User ව authenticate කරනවා",
          "Signed ID tokens දෙනවා",
          "ඒකේ configuration එකයි keys ටයි publish කරනවා",
          "UserInfo requests වලට උත්තර දෙනවා",
          "Logout එකක් ගැන Relying Parties ට කියනවා",
        ],
        inputs: ["Authentication සහ token requests", "Logout requests"],
        outputs: ["ID tokens සහ access tokens", "User ගැන claims", "Logout tokens"],
        technologies: [
          "Keycloak",
          "Auth0",
          "Okta",
          "Microsoft Entra ID",
          "Amazon Cognito",
          "Google Identity",
        ],
        examples: ["issuer: accounts.shop.example", "login ✓ · profile, email ට ඉඩ"],
        advantages: [
          "Apps ගොඩකට එක login එකයි, multi-factor checks එක තැනකයි",
          "Apps කවදාවත් passwords අල්ලන්නේ නැහැ",
        ],
        limitations: [
          "ඒක down නම් කාටවත් sign in වෙන්න බැහැ",
          "ඔයා පාවිච්චි කරන apps මොනවද කියලා ඒක දන්නවා",
        ],
      },
      talksTo: ["Price Tracker page", "Price Tracker server"],
    },
    server: {
      name: "Price Tracker server",
      kind: "Relying Party",
      beginner: {
        summary: "Name card එක check කරලා ඔයාව මතක තියාගන්න, Price Tracker ගේ back office එක.",
        analogy: "හොඳට බලලා reception එකේ name cards විශ්වාස කරන office එකක් වගේ.",
        jobs: [
          "Name card එක check කරනවා",
          "ඔයා කවුද කියලා මතක තියාගන්නවා",
          "ඔයා sign out වුණාම ඔයාව අමතක කරනවා",
        ],
      },
      advanced: {
        summary:
          "Relying Party එක: sign-in එක run කරලා, ID tokens validate කරලා, UserInfo call කරලා, users ලා iss + sub වලින් තියාගෙන, session එක තියාගෙන, logout කරන confidential client එකක්.",
        howItWorks:
          "ඒක provider ගේ configuration එක කියවනවා, හැම sign-in එකකටම nonce එකක්, state එකක් සහ PKCE verifier එකක් තියාගන්නවා, client secret එක එක්ක /token එකේ code එක මාරු කරනවා, ID token එකේ claims සහ signature එක check කරලා, තමන්ගේම session cookie එක set කරනවා.",
        responsibilities: [
          "nonce සහ state එක්ක sign-in එක පටන් ගන්නවා",
          "ID token එක validate කරනවා",
          "User ව හොයනවා, නැත්නම් හදනවා",
          "තමන්ගේම session එක තියාගෙන, ඉවර කරනවා",
        ],
        inputs: ["Authorization code එක", "ID tokens සහ claims", "Logout tokens"],
        outputs: ["Authentication, token සහ UserInfo requests", "Session cookie එකක්"],
        technologies: [
          "openid-client (Node)",
          "Auth.js",
          "Spring Security",
          "ASP.NET Core OpenIdConnect",
          "Authlib (Python)",
        ],
        examples: ["nonce + state තියාගත්තා", "ID token හරි · sub 24400320"],
        advantages: ["Secret එකයි tokens ටයි server එකේම තියෙනවා", "Passwords තියාගන්නේ නැහැ"],
        limitations: ["හැම check එකක්ම වැදගත්: එකක් මඟ ඇරියොත් වෙන කෙනෙක් ඇතුළට එන්න පුළුවන්"],
      },
      talksTo: ["Price Tracker page", "Shop Accounts", "Users DB", "Other Login"],
    },
    api: {
      name: "Orders API",
      kind: "Resource server",
      beginner: {
        summary: "ඔයාගේ orders තියෙන counter එක. ඒක ගන්නේ passes, name cards නෙවෙයි.",
        analogy: "Passport එකක් නෙවෙයි, ticket එකක් ඉල්ලන cinema දොරක් වගේ.",
        jobs: ["Pass එක check කරනවා", "Name cards වලට බැහැ කියනවා"],
      },
      advanced: {
        summary: "තමන්ට හදපු access tokens පිළිගන්න, ID tokens ප්‍රතික්ෂේප කරන resource server එකක්.",
        howItWorks:
          "ඒක හැම Bearer token එකකම වලංගුභාවය, expiry, scope සහ audience check කරනවා. ID token එකක් audience check එකෙන් fail වෙනවා, මොකද ඒකේ aud එක client එකේ client_id එක.",
        responsibilities: ["Access tokens validate කරනවා", "වෙන කෙනෙක්ට හදපු tokens ප්‍රතික්ෂේප කරනවා"],
        inputs: ["Bearer token එකක් එක්ක requests"],
        outputs: ["Orders", "401 errors"],
        technologies: ["Token validation තියෙන ඕනම HTTP API එකක්"],
        examples: ["access token · මේ API එකට", "aud = price-tracker · මට නෙවෙයි"],
        advantages: ["User sign in වුණේ කොහොමද කියලා දැනගන්න ඕනේ නැහැ"],
        limitations: ["Audience check එකක් නැත්නම් වැරදි tokens පිළිගන්නවා"],
      },
      talksTo: ["Price Tracker server"],
    },
    db: {
      name: "Users DB",
      kind: "Database",
      beginner: {
        summary: "Price Tracker දන්න කට්ටියගේ list එක.",
        analogy: "ඉස්කෝලෙක student numbers list එකක් වගේ.",
        jobs: ["හැම desk එකකින්ම හැම කෙනෙක්ගෙම number එක මතක තියාගන්නවා"],
      },
      advanced: {
        summary: "Users ලා, සහ (issuer, subject) වලින් තියෙන එයාලගේ logins.",
        howItWorks:
          "user_logins එකේ හැම row එකක්ම එක provider කෙනෙක්ගේ iss + sub එකක් Price Tracker ගේ එක user කෙනෙක්ට සම්බන්ධ කරනවා. Link කරපු providers දෙන්නෙක් ඉන්න user කෙනෙක්ට rows දෙකක් තියෙනවා.",
        responsibilities: ["හැම login එකක්ම unique කරලා තියනවා", "Logins users ලාට සම්බන්ධ කරනවා"],
        inputs: ["Issuer සහ subject වලින් lookups"],
        outputs: ["User ගේ id එක, නැත්නම් මුකුත් නැහැ"],
        technologies: ["PostgreSQL", "MySQL", "ඕනම database එකක්"],
        examples: ["අලුත් user · sub 24400320", "එකම email · වෙනස් user"],
        advantages: ["Email එක වෙනස් වුණාට කවුරුත් එළියට වැටෙන්නේ නැහැ", "Leak වෙන්න passwords නැහැ"],
        limitations: ["වෙන provider කෙනෙක්ට මාරු වෙනවා නම් හැමෝම ආයෙත් link කරන්න ඕනේ"],
      },
      talksTo: ["Price Tracker server"],
    },
    other: {
      name: "Other Login",
      kind: "තවත් OpenID Provider එකක්",
      beginner: {
        summary: "ඔයාට sign in වෙන්න පුළුවන් තවත් front desk එකක්.",
        analogy: "තමන්ගේම member numbers දෙන දෙවෙනි club එකක් වගේ.",
        jobs: ["තමන්ගේම name cards ලියනවා"],
      },
      advanced: {
        summary:
          "තමන්ගේම iss එකක් තියෙන දෙවෙනි OpenID Provider එකක්; ඒකේ sub values වලට Shop Accounts එකේ තේරුමක් නැහැ.",
        howItWorks:
          "ඒක කතා කරන්නේ එකම protocol එක, තමන්ගේම issuer, keys සහ users ලා එක්ක. එකම කෙනාට මෙතන වෙනස් sub එකක් ලැබෙනවා, emails verify කරනවද කියලා ඒක තීරණය කරන්නේ තමන්ම.",
        responsibilities: ["තමන්ගේම users ලා authenticate කරනවා", "තමන්ගේම ID tokens දෙනවා"],
        inputs: ["Authentication සහ token requests"],
        outputs: ["තමන්ගේම iss සහ sub තියෙන ID tokens"],
        technologies: ["ඕනම OpenID Provider එකක්"],
        examples: ["email එක verify කරලා නැහැ"],
        advantages: ["කට්ටියට login වෙන විදිහ තෝරගන්න පුළුවන්"],
        limitations: ["ඒකේ claims හොඳ ඒක කරන checks තරමට විතරයි"],
      },
      talksTo: ["Price Tracker page", "Price Tracker server"],
    },
  },
  badges: {
    who: "sign in ද? කවුද?",
    "for-this-api": "access token · මේ API එකට",
    "role-op": "OpenID Provider · කවුද කියනවා",
    "role-rp": "Relying Party · කවුද අහනවා",
    issuer: "issuer: accounts.shop.example",
    cached: "endpoints + keys තියාගත්තා",
    saved: "nonce + state තියාගත්තා",
    consent: "login ✓ · profile, email ට ඉඩ",
    "state-ok": "state ✓",
    tokens: "id_token + access_token",
    "iss-aud": "iss ✓ · aud ✓",
    "exp-nonce": "exp ✓ · nonce ✓",
    signature: "signature ✓ (kid 2026-11)",
    valid: "ID token හරි · sub 24400320",
    "sub-matches": "sub ගැළපෙනවා ✓ · Ana Perera",
    "new-user": "අලුත් user · sub 24400320",
    "signed-in": "sign in වුණා · session cookie",
    "different-user": "එකම email · වෙනස් user",
    "op-signed-out": "Shop Accounts sign out වුණා",
    "signed-in-again": "ආයෙත් sign in වුණා",
    "logout-token-ok": "logout token ✓ · session ඉවරයි",
    unverified: "email එක verify කරලා නැහැ",
    "by-email": "email එකෙන් · Ana ගේ account",
    "wrong-aud": "aud = price-tracker · මට නෙවෙයි",
  },
  glossary: {
    oidc: {
      term: "OpenID Connect",
      definition: "Sign in වුණේ කවුද කියලා app එකකට කියන, OAuth 2.0 උඩින් තියෙන standard එකක්.",
    },
    "openid-provider": {
      term: "OpenID Provider",
      definition: "Users ලා sign in කරලා ID tokens දෙන server එක: මෙතන, Shop Accounts.",
    },
    "relying-party": {
      term: "Relying Party",
      definition: "User කවුද කියලා දැනගන්න provider ව විශ්වාස කරන app එක: මෙතන, Price Tracker.",
    },
    "id-token": {
      term: "ID token",
      definition: "Sign in වුණේ කවුද, කවදද, මොන provider ගෙන්ද කියලා app එකට කියන signed token එකක්.",
    },
    discovery: {
      term: "Discovery",
      definition:
        "Provider කෙනෙක්ගේ endpoints සහ settings /.well-known/openid-configuration එකෙන් කියවන එක.",
    },
    issuer: {
      term: "Issuer",
      definition: "Provider කෙනෙක්ව නම් කරන URL එක; ඒකේ ID tokens වල iss claim එක ඒකයි.",
    },
    jwks: {
      term: "JWKS",
      definition: "JSON Web Key Set: signatures check කරන්න, provider කෙනෙක්ගේ public keys.",
    },
    "openid-scope": {
      term: "openid scope",
      definition: "OAuth request එකක් OpenID Connect sign-in එකක් කරන scope එක.",
    },
    nonce: {
      term: "Nonce",
      definition:
        "ID token එක ඇතුළේ ආපහු එන, එක පාරක් පාවිච්චි කරන random value එකක්; ඒක හැදුවේ මේ sign-in එකටමයි කියලා ඔප්පු කරනවා.",
    },
    "token-response-oidc": {
      term: "Token response (OIDC)",
      definition: "/token එකෙන් එන OAuth උත්තරේ, id_token එකකුත් එකතු කරලා.",
    },
    "id-token-validation": {
      term: "ID token validation",
      definition: "ID token එකක් විශ්වාස කරන්න කලින් iss, aud, exp, nonce සහ signature එක check කරන එක.",
    },
    claim: {
      term: "Claim",
      definition: "User ගැන නැත්නම් token එක ගැන කියන එක දෙයක්, sub, email, exp වගේ.",
    },
    userinfo: {
      term: "UserInfo endpoint",
      definition: "Access token එකකට, user ගැන claims දෙන provider ගේ URL එක.",
    },
    "standard-claims": {
      term: "Standard claims",
      definition: "OpenID Connect නම් කරලා තියෙන claims, name, email, picture වගේ.",
    },
    subject: {
      term: "Subject (sub)",
      definition: "User කෙනෙක්ට provider දෙන තමන්ගේම identifier එක; ඒක කවදාවත් වෙන කෙනෙක්ට දෙන්නේ නැහැ.",
    },
    "account-linking": {
      term: "Account linking",
      definition: "Providers දෙන්නෙක්ගේ logins, හිතලාම, එක account එකකට සම්බන්ධ කරන එක.",
    },
    "rp-session": {
      term: "RP session",
      definition: "Provider ගේ එකෙන් වෙන් වුණ, app එකේම sign-in එක, සාමාන්‍යයෙන් cookie එකක්.",
    },
    "rp-initiated-logout": {
      term: "RP-initiated logout",
      definition: "App එක browser එක provider ට යවලා එතනිනුත් sign out කරන එක.",
    },
    "back-channel-logout": {
      term: "Back-channel logout",
      definition: "User කෙනෙක් sign out වුණා කියලා provider කෙලින්ම app එකේ server එකට කියන එක.",
    },
    "logout-token": {
      term: "Logout token",
      definition: "Back-channel logout එකකදී provider යවන signed token එක.",
    },
  },
};
