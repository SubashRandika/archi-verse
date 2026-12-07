import type { ComponentDoc, LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/** The two tabs run the same app, so most of their description is the same. */
const tab = (name: string, summary: string): ComponentDoc => ({
  name,
  kind: "Browser එකේ Price Tracker",
  beginner: {
    summary,
    analogy: "එකම කාමරේ දිහා බලන ජනෙල් දෙකක් වගේ.",
    jobs: ["ඔයාගේ orders පෙන්නනවා", "Wristband එකයි renewal card එකයි තියාගන්නවා"],
  },
  advanced: {
    summary:
      "Public OAuth client එකක්. Tabs දෙකම එකම origin එකේ එකම app එක run කරනවා, ඒ නිසා browser එකේ storage එකයි ඒකේ තියෙන tokens ටයි share කරනවා.",
    howItWorks:
      "ඒක හැම API call එකකම access token එක යවනවා. ඒක expire වෙන්න ටිකකට කලින්, නැත්නම් 401 එකකට පස්සේ, lock එකක් අරගෙන, තව tab එකක් දැනටමත් refresh කරලද බලලා, නැත්නම් refresh token එක අලුත් pair එකකට මාරු කරනවා.",
    responsibilities: [
      "හැම token එකක්ම යන්න ඕන තැනට විතරක් යවනවා",
      "වෙලාවට, එක පාරක් විතරක් refresh කරනවා",
      "පාවිච්චි කරපු tokens විසි කරනවා",
    ],
    inputs: ["Access සහ refresh tokens", "401 සහ 400 errors"],
    outputs: ["API calls", "Refresh සහ revoke requests"],
    technologies: ["ඕනම browser එකක්", "oidc-client-ts", "Web Locks API"],
    examples: ["access මි. 10 · refresh පැ. 8", "lock එක ළඟ"],
    advantages: ["Ana ට දැනෙන්නේ නැතුව sign in වෙලා ඉන්නවා"],
    limitations: ["ඒක තියාගන්න ඕනම දෙයක් inject කරපු script එකකට කියවන්න පුළුවන්"],
  },
  talksTo: ["Shop Accounts", "Orders API"],
});

/**
 * Access Tokens and Refresh Tokens module, Sinhala. SERVER ONLY.
 * Source: docs/modules/access-tokens-and-refresh-tokens.md (approved 2026-12-07).
 */
export const si: LocaleText = {
  chapters: {
    "two-jobs": "Tokens දෙකක්, වැඩ දෙකක්",
    refreshing: "හරියට refresh කරනවා",
    safe: "ආරක්ෂිතව තියාගන්නවා",
  },
  scenarios: {
    "refresh-loop": {
      title: "Refresh loop එක",
      summary:
        "Refresh token එක cancel කරලා, හැබැයි app එක දිගටම try කරනවා: call, refresh, fail, ආයෙත්. Ana දකින්නේ spinner එකක් විතරයි.",
    },
    "signed-out-by-mistake": {
      title: "වැරදිලා sign out වෙනවා",
      summary:
        "Tabs දෙකක් එකම මොහොතේ එකම token එකෙන් refresh කරනවා. Shop Accounts ඒක හොරකමක් කියලා හිතලා Ana ව sign out කරනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "orders-call": "GET /orders, access token එක එක්ක",
    "orders-call-2": "GET /orders, අලුත් access token එක එක්ක",
    "orders-call-3": "ආයෙත් GET /orders, අලුත්ම access token එක එක්ක",
    "orders-200": "Orders ටික",
    "401-refused": "401: access token එක පිළිගන්නේ නැහැ",
    "refresh-request": "POST /token, refresh token rt_1 එක්ක",
    "new-tokens": "අලුත් tokens: at_2 සහ rt_2",
    "refresh-2": "POST /token, refresh token rt_2 එක්ක",
    "tokens-3": "අලුත් tokens: at_3 සහ rt_3",
    "find-token": "Refresh token එක හොයනවා",
    "token-row": "හම්බවුණා: ඒක active",
    copied: "Tokens වල copy එකක්",
    "cancel-chain": "මේ sign-in එකේ හැම token එකක්ම cancel කරනවා",
    "invalid-grant": "400: invalid_grant",
    "refresh-3": "POST /token, refresh token rt_3 එක්ක",
    "copied-latest": "අලුත්ම tokens වල copy එකක්",
    "refresh-9": "POST /token, හොරකම් කරපු rt_9 එක්ක",
    "tokens-10": "Attacker ට අලුත් tokens",
    "refresh-late": "POST /token, සීමාවට පස්සේ",
    "revoke-request": "POST /revoke: rt_7 cancel කරන්න",
    "cancel-one": "rt_7 cancel කියලා ලකුණු කරනවා",
    "revoke-200": "200: cancel කළා",
    "refresh-tab-two": "POST /token, ඒ rt_1 ම එක්ක",
  },
  components: {
    "tab-one": tab("Tab 1", "ඔයාගේ browser එකේ open කරලා තියෙන Price Tracker."),
    "tab-two": tab("Tab 2", "එකම computer එකේ දෙවෙනි පාරට open කරපු Price Tracker."),
    accounts: {
      name: "Shop Accounts",
      kind: "Authorization server",
      beginner: {
        summary: "Wristbands සහ renewal cards දෙන ticket desk එක.",
        analogy: "Carnival එකක දොරටුවේ තියෙන desk එක වගේ.",
        jobs: ["Renewal card එකක් අලුත් wristband එකකට මාරු කරනවා", "Card එකක් දෙපාරක් ආවොත් දැනගන්නවා"],
      },
      advanced: {
        summary:
          "Authorization server එක: tokens දෙනවා, rotate කරනවා, revoke කරනවා, ආයෙත් පාවිච්චි කරනවද බලනවා.",
        howItWorks:
          "Refresh එකකදී token එකේ record එක හොයලා, ඒක active ද, මේ client එකේද, සීමාව ඉවරද කියලා check කරලා, ඉවර කියලා ලකුණු කරලා ඊළඟ එක දෙනවා. පාවිච්චි කරපු token එකක් ආපහු ආවොත් මුළු chain එකම cancel වෙනවා.",
        responsibilities: [
          "කෙටි කාලෙකට වලංගු access tokens දෙනවා",
          "Refresh tokens rotate කරනවා",
          "ආයෙත් පාවිච්චි කිරීම් අල්ලලා revoke කරනවා",
          "උපරිම කාලය බලාත්මක කරනවා",
        ],
        inputs: ["Refresh requests", "Revocation requests"],
        outputs: ["අලුත් token pairs", "invalid_grant errors"],
        technologies: ["Keycloak", "Auth0", "Okta", "Microsoft Entra ID", "Amazon Cognito"],
        examples: ["ආයෙත් rt_2? · නවත්තන්න", "17:00 · අන්තිමට ඉවරයි"],
        advantages: ["Session එකක් ඉවර කරන්න එක තැනයි"],
        limitations: ["හොරෙක් දෙවෙනි tab එකකින් වෙන් කරගන්න බැහැ"],
      },
      talksTo: ["Tab 1", "Tab 2", "Token records"],
    },
    records: {
      name: "Token records",
      kind: "Database",
      beginner: {
        summary: "පාවිච්චි කරපු ඒවා කපලා දාපු, desk එකේ renewal cards පොත.",
        analogy: "හැම නමක්ම ලකුණු කරන register එකක් වගේ.",
        jobs: ["හැම card එකක්ම මතක තියාගන්නවා", "ඉවර වුණ ඒවා මොනවද කියලා මතක තියාගන්නවා"],
      },
      advanced: {
        summary: "දීපු refresh tokens, ඒවා අයිති මොන sign-in එකටද, active ද, ඉවරද, revoke කරලද කියන එක.",
        howItWorks:
          "හැම row එකකම එක refresh token එකක hash එක, ඒකේ sign-in එක, status එක සහ ඉවර වෙන වෙලාව තියෙනවා. එක sign-in එකක tokens ඔක්කොම එක family එකක්, ඒ නිසා එක update එකකින් ඔක්කොම cancel කරන්න පුළුවන්.",
        responsibilities: ["හැම token එකකම status එක තියාගන්නවා", "Families එකට තියාගන්නවා"],
        inputs: ["Shop Accounts ගෙන් එන lookups සහ updates"],
        outputs: ["Token එකක status එක"],
        technologies: ["PostgreSQL", "Redis", "ඕනම database එකක්"],
        examples: ["rt_1 · active", "මුළු chain එකම cancel"],
        advantages: ["JWTs වගේ නෙවෙයි, refresh tokens ලේසියෙන් cancel කරන්න පුළුවන්"],
        limitations: ["හැම refresh එකකටම lookup එකකුයි write එකකුයි ඕනේ"],
      },
      talksTo: ["Shop Accounts"],
    },
    api: {
      name: "Orders API",
      kind: "Resource server",
      beginner: {
        summary: "ඔයා wristband එක පෙන්නන ride එක.",
        analogy: "Wristbands දිහා විතරක් බලන, ride එකේ gate එකේ ඉන්න කෙනා වගේ.",
        jobs: ["Wristband එක check කරනවා", "ඔයාගේ orders පෙන්නනවා"],
      },
      advanced: {
        summary: "Resource server එක: access tokens පිළිගන්නවා, කවදාවත් refresh token එකක් දකින්නේ නැහැ.",
        howItWorks:
          "ඒක හැම request එකකදීම access token එක check කරලා, expire වෙලා නැත්නම් වැරදි නම් 401 කියනවා. Client එක tokens ගන්නේ කොහොමද කියලා ඒක දන්නේ නැහැ.",
        responsibilities: ["Access tokens validate කරනවා", "තවත් හොඳ නැති එකකට 401 කියනවා"],
        inputs: ["Access token එකක් එක්ක requests"],
        outputs: ["Orders", "401 errors"],
        technologies: ["Token validation තියෙන ඕනම HTTP API එකක්"],
        examples: ["ලැබෙන්නේ: access token"],
        advantages: ["මෙතනින් leak වුණත් එළියට යන්නේ කෙටි කාලෙකට වලංගු tokens විතරයි"],
        limitations: ["Token එක expire වෙනකම් sign-out එකක් ගැන ආරංචි නොවෙන්න පුළුවන්"],
      },
      talksTo: ["Tab 1"],
    },
    attacker: {
      name: "Attacker",
      kind: "Attacker",
      beginner: {
        summary: "ඔයාගේ card එකේ හොර copy එකක් තියෙන කෙනෙක්.",
        analogy: "ඔයාට දැනෙන්නේ නැති වෙන්න purse එක ආපහු තියන pickpocket කෙනෙක් වගේ.",
        jobs: ["ඔයාගේ card එක copy කරනවා", "ඔයාට දැනෙන්න කලින් පාවිච්චි කරන්න හදනවා"],
      },
      advanced: {
        summary: "Inject කරපු script එකක් copy කරපු tokens අරගෙන, වෙන තැනක ඉඳන් පාවිච්චි කරනවා.",
        howItWorks:
          "Public client එකකට secret එකක් නැහැ, ඒ නිසා copy කරපු refresh token එකක් අලුත් access tokens ඉල්ලන්න ඇති, ඒක ඉවර වෙනකම්, cancel වෙනකම්, නැත්නම් සීමාව වෙනකම්.",
        responsibilities: ["හොරකම් කරපු tokens පාවිච්චි කරනවා"],
        inputs: ["Copy කරපු tokens"],
        outputs: ["Refresh requests"],
        technologies: ["HTTP requests යවන්න පුළුවන් ඕනම දෙයක්"],
        examples: ["rt_2 copy කළා", "දෙපාරක් නැහැ · අහුවෙන්නේ නැහැ"],
        advantages: ["කිසිවක් නැහැ: ආරක්ෂාවන් නවත්තන දේ පෙන්නන්නයි මෙතන ඉන්නේ"],
        limitations: ["Browser එකේ tokens නැත්නම් මුකුත් ලැබෙන්නේ නැහැ"],
      },
      talksTo: ["Shop Accounts"],
    },
  },
  badges: {
    pair: "access මි. 10 · refresh පැ. 8",
    "gets-access": "ලැබෙන්නේ: access token",
    "gets-refresh": "ලැබෙන්නේ: refresh token",
    active: "rt_1 · active",
    "access-long": "access token: පැ. 8",
    "stolen-long": "හොරකම්: පැ. 8 ක් වැඩ",
    "access-short": "access token: මි. 10",
    "stolen-short": "හොරකම්: මි. 10 ක් වැඩ",
    refreshes: "පැ. 8 ට refresh 48 ක් විතර",
    early: "තව ත. 30 · දැන් refresh",
    refused: "401 · token එක ගත්තේ නැහැ",
    retry: "refresh කළා · එක පාරයි",
    "five-401": "5 × 401",
    "one-refresh": "refresh 1 · 5 ක් බලන් ඉන්නවා",
    "five-200": "5 × 200",
    "has-lock": "lock එක ළඟ",
    waiting: "lock එක එනකම් ඉන්නවා",
    saved: "rt_1 → rt_2 save කළා",
    "already-fresh": "දැනටමත් අලුත් · call නැහැ",
    copied: "rt_2 copy කළා",
    used: "rt_2 ඉවරයි → rt_3",
    again: "ආයෙත් rt_2? · නවත්තන්න",
    cancelled: "මුළු chain එකම cancel",
    "sign-in-again": "ආයෙත් sign in වෙන්න",
    useless: "invalid_grant",
    "copied-latest": "rt_9 copy කළා",
    closed: "12:00 · වැහුවා",
    unnoticed: "දෙපාරක් නැහැ · අහුවෙන්නේ නැහැ",
    limit: "17:00 · අන්තිමට ඉවරයි",
    better: "හොඳ විදිහ: tokens server එකක",
    revoked: "rt_7 cancel කළා",
    "signed-out": "sign out වුණා",
    lingers: "at_7 · තව මි. 10 ක් විතර",
    loop: "401 → refresh → 400 → …",
    flood: "විනාඩියට requests 300",
    loading: "තාම load වෙනවා…",
    twice: "rt_1 දෙපාරක් · හොරෙක්ද?",
  },
  glossary: {
    "access-token": {
      term: "Access token",
      definition: "App එක හැම call එකකදීම API එකට පෙන්නන, කෙටි කාලෙකට වලංගු pass එකක්.",
    },
    "refresh-token": {
      term: "Refresh token",
      definition:
        "අලුත් tokens ගන්න authorization server එකේ විතරක් පාවිච්චි කරන, වැඩි කාලයක් වලංගු token එකක්.",
    },
    "token-lifetime": {
      term: "Token lifetime",
      definition: "Token එකක් දුන්නට පස්සේ කොච්චර වෙලා වැඩ කරනවද කියන එක.",
    },
    "idle-timeout": {
      term: "Idle timeout",
      definition: "ටික වෙලාවක් පාවිච්චි නොකළොත් session එකක් ඉවර කරන එක.",
    },
    "maximum-lifetime": {
      term: "Maximum lifetime",
      definition: "කොච්චර පාවිච්චි කළත් session එකක් ඉවර වෙන කාලය.",
    },
    "proactive-refresh": {
      term: "Proactive refresh",
      definition: "පරණ එක expire වෙන්න ටිකකට කලින් අලුත් access token එකක් ගන්න එක.",
    },
    "single-flight": {
      term: "Single-flight refresh",
      definition: "එක වෙලාවකට එක refresh එකයි, බලන් ඉන්න හැමෝම ඒකේ ප්‍රතිඵලය share කරනවා.",
    },
    "race-condition": {
      term: "Race condition",
      definition: "දේවල් දෙකෙන් මුලින්ම වෙන්නේ මොකක්ද කියන එක මත තීරණය වෙන bug එකක්.",
    },
    "web-locks": {
      term: "Web Locks API",
      definition: "Site එකක tabs වලින් එක වෙලාවකට එකකට විතරක් දෙයක් කරන්න දෙන browser feature එකක්.",
    },
    rotation: {
      term: "Refresh token rotation",
      definition: "හැම refresh එකකදීම අලුත් refresh token එකක්, පරණ එක ඉවරයි.",
    },
    "reuse-detection": {
      term: "Reuse detection",
      definition: "පාවිච්චි කරපු refresh token එකක් ආපහු ආවොත් ඒක හොරකමක ලකුණක් විදිහට ගන්න එක.",
    },
    "token-family": {
      term: "Token family",
      definition: "එක sign-in එකකින් ආපු refresh tokens ඔක්කොම; ඒවා cancel කරන්නේ එකටම.",
    },
    "sender-constrained": {
      term: "Sender-constrained token",
      definition: "ගැළපෙන private key එකක් තියෙන කෙනාට විතරක් වැඩ කරන token එකක්.",
    },
    "bff-oauth": {
      term: "Backend for Frontend (OAuth)",
      definition:
        "Browser app එකක OAuth client එක වෙලා, tokens තියාගෙන, ඒකේ API calls forward කරන server එකක්.",
    },
    "token-revocation": {
      term: "Token revocation",
      definition: "Token එකක් expire වෙන්න කලින් නවත්තන එක.",
    },
  },
};
