import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Single Sign-On module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and the
 * parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/single-sign-on.md (approved 2026-12-09).
 */
export const si: LocaleText = {
  chapters: {
    "many-apps": "එක sign in එකක්, apps ගොඩක්",
    trust: "Apps desk එක විශ්වාස කරන්නේ කොහොමද",
    leaving: "අස් වෙන එක, අවදානම්",
  },
  scenarios: {
    "another-ride": {
      title: "වෙන ride එකක ticket එක",
      summary:
        "Stock app Payroll වලට හදපු assertion එකක් පිළිගන්නවා, මොකද ඒක check කරන්නේ signature එක විතරයි.",
    },
    "leavers-tab": {
      title: "අස් වෙන කෙනාගේ ඇරපු tab එක",
      summary: "Kai ගේ account එක disable කරලා, ඒත් එයාගේ ඇරපු Stock app session එක දිගටම වැඩ.",
    },
  },
  steps: siSteps,
  messages: {
    "sign-in-orders": "Kai Orders admin එකට එකේම password එකෙන් sign in වෙනවා",
    "sign-in-stock": "Kai Stock app එකට වෙන password එකකින් sign in වෙනවා",
    "signed-in": "මේ app එකට sign in වුණා",
    "open-orders": "Orders admin අරින්න",
    "to-staff-login": "Staff Login එකට ගිහින් sign in වෙන්න",
    authorize: "Kai ව sign in කරන්න කියලා Orders admin Staff Login ගෙන් ඉල්ලනවා",
    "is-kai-staff": "Kai මෙතන වැඩ කරනවද?",
    "kai-active-answer": "ඔව්: active, apps තුනයි",
    "code-redirect": "Code එකක් එක්ක ආපහු Orders admin එකට",
    code: "මෙන්න code එක",
    "code-for-tokens": "මේ code එක tokens වලට මාරු කරන්න",
    tokens: "ID token එකකුයි access token එකකුයි",
    "open-stock": "Stock app අරින්න",
    "saml-redirect": "SAML request එකක් එක්ක Staff Login එකට යන්න",
    "authn-request": "මේ කවුද කියලා Stock app Staff Login ගෙන් අහනවා",
    "saml-response": "Signed assertion එක post කරන form එකක්",
    "saml-post": "Signed assertion එක, Stock app එකට post කළා",
    "saml-post-again": "එකම assertion එක, Back button එකෙන් ආයෙත් post කළා",
    "saml-post-new": "අලුත් assertion එකක්",
    "stock-page": "Sign in වුණා: මෙන්න stock counts",
    "pay-out": "Refund 2041 ගෙවන්න",
    "to-staff-login-fresh": "කරුණාකරලා ආයෙත් sign in වෙන්න: max_age=0",
    "authorize-fresh": "අලුත් sign in එකක්, කරුණාකරලා",
    "tokens-fresh": "Tokens: 10:06 ට sign in වුණා",
    "paid-out": "Refund 2041 ගෙව්වා",
    "sign-out": "මාව sign out කරන්න",
    "to-end-session": "දැන් Staff Login එකෙනුත් sign out වෙන්න",
    "end-session": "Staff Login එකේ Kai ගේ session එක ඉවර කරන්න",
    "logout-request": "Staff Login: මෙතනත් Kai ගේ session එක ඉවර කරන්න",
    "logout-response": "හරි: Kai Stock app එකෙන් sign out",
    "signed-out-page": "හැම තැනින්ම sign out",
    "stock-click": "Stock count එකක් අරින්න",
    "payroll-post": "Payroll වලට හදපු assertion එකක්",
    forbidden: "403: මේක ඔයාට නෙවෙයි",
    "account-disabled": "Kai ගේ account එක disable කළා",
    "change-count": "Lamp count එක 12 කරන්න",
    "count-saved": "Save කළා",
    "scim-deactivate": "Kai අස් වුණා: එයාව deactivate කරන්න",
    "scim-ok": "Kai deactivate කළා",
    unauthorized: "401: කරුණාකරලා sign in වෙන්න",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Kai, එයාගේ wristband එක එක්ක.",
        analogy: "අතේ wristband එකක් දාගත්තු festival එකට ආපු කෙනෙක් වගේ.",
        jobs: ["App එකෙන් app එකට යනවා", "Front desk එකට යනවා", "සාක්ෂිය ගෙනියනවා"],
      },
      advanced: {
        summary:
          "හැම redirect එකක්ම, OIDC code එක, SAML form post එක ගෙනියනවා, provider ගේ session cookie එක තියාගන්නවා. කවදාවත් මුකුත් තීරණය කරන්නේ නැහැ.",
        howItWorks:
          "Kai කවුද කියලා app එකකට දැනගන්න ඕනේ වුණාම, ඒක browser එක Staff Login එකට යවනවා. Browser එක code එකක් (OIDC) හෝ signed assertion එක post කරන form එකක් (SAML) එක්ක ආපහු එනවා.",
        responsibilities: [
          "Redirects අනුව යන්න",
          "Provider ගේ session cookie එක තියාගන්න",
          "Kai ව එයා හිටපු page එකට ආපහු ගේන්න",
        ],
        inputs: ["Redirects", "Staff Login එකෙන් එන forms"],
        outputs: ["Codes", "Assertions", "Apps වලට requests"],
        technologies: ["ඕනම අලුත් browser එකක්", "Next.js admin apps"],
        examples: ["password ගැහුවේ නෑ ✓", "හැම තැනින්ම sign out"],
        advantages: ["Kai දවසකට එක පාරයි sign in වෙන්නේ"],
        limitations: ["Third-party cookie rules වලින් silent renewal කැඩෙන්න පුළුවන්"],
      },
      talksTo: ["Orders admin", "Stock app", "Staff Login"],
    },
    orders: {
      name: "Orders admin",
      kind: "Relying Party",
      beginner: {
        summary: "Wristband එක scan කරන ride එකක්.",
        analogy: "ඇතුල් වෙන තැන scanner එකක් තියෙන ride එකක් වගේ.",
        jobs: ["Kai ව front desk එකට යවනවා", "සාක්ෂිය check කරනවා", "තමන්ගේම stamp එක තියාගන්නවා"],
      },
      advanced: {
        summary:
          "OIDC Relying Party එකක්. Browser එක හරහා code එකක් අරගෙන, තමන්ගේම connection එකෙන් tokens ගන්නවා, ID token එක check කරනවා, පැයක session එකක් තියාගන්නවා. Refunds ගෙවන්න කලින් අලුත් sign in එකක් ඉල්ලනවා.",
        howItWorks:
          "Session එකක් නැත්නම් Staff Login එකට redirect කරනවා. ආපහු ලැබෙන code එකෙන් Staff Login ගේ token endpoint එකට call කරලා, ID token එක check කරලා, තමන්ගේම session එකක් පටන් ගන්නවා.",
        responsibilities: [
          "ID token එක check කරන්න",
          "තමන්ගේම session එක තියාගන්න",
          "සංවේදී දේවල් වලට අලුත් sign in එකක් ඉල්ලන්න",
        ],
        inputs: ["Codes", "Tokens"],
        outputs: ["තමන්ගේම session එක", "Staff Login එකට redirects"],
        technologies: ["OIDC library එකක් එක්ක Next.js (Auth.js, openid-client)"],
        examples: ["Kai sign in · පැය 1", "10:06 ට sign in ✓"],
        advantages: ["තියාගන්න passwords නැහැ", "Tokens කවදාවත් browser එක හරහා යන්නේ නැහැ"],
        limitations: ["Staff Login down වෙලා තියෙද්දී අලුත් sessions පටන් ගන්න බැහැ"],
      },
      talksTo: ["Kai’s browser", "Staff Login"],
    },
    stock: {
      name: "Stock app",
      kind: "Service Provider",
      beginner: {
        summary: "Stamp එක බලන ride එකක්.",
        analogy: "මනුස්සයෙක් ඔයාගේ අතේ stamp එක බලන ride එකක් වගේ.",
        jobs: [
          "Kai ව front desk එකට යවනවා",
          "සාක්ෂිය පරිස්සමින් check කරනවා",
          "තමන්ගේම stamp එක තියාගන්නවා",
        ],
      },
      advanced: {
        summary:
          "SAML Service Provider එකක්. Browser එක හරහා post වෙලා එන signed assertion එකක් අරගෙන, signature, Audience, Recipient, වෙලාව, ID check කරලා, පැය 12ක session එකක් තියාගන්නවා.",
        howItWorks:
          "Session එකක් නැත්නම් AuthnRequest එකක් එක්ක Staff Login එකට redirect කරනවා. Assertion එක එන්නේ ඒකේ assertion consumer URL එකට form post එකක් විදිහට, එතනදී ඒක check කරලා ඒකේ ID එක මතක තියාගන්නවා.",
        responsibilities: [
          "Assertion එකේ හැම කොටසක්ම check කරන්න",
          "කලින් දැකපු assertion එකක් ප්‍රතික්ෂේප කරන්න",
          "Staff Login කියනකොට sessions ඉවර කරන්න",
        ],
        inputs: ["Assertions", "Logout requests", "SCIM updates"],
        outputs: ["තමන්ගේම session එක"],
        technologies: [
          "SAML library එකක් එක්ක පරණ Java හෝ .NET app එකක්",
          "Spring Security SAML, ITfoxtec",
          "ඉස්සරහින් SAML proxy එකක්",
        ],
        examples: ["audience ✓ · recipient ✓", "ID කලින් දැකලා: බැහැ"],
        advantages: ["හැම company identity provider එකක් එක්කම වගේ වැඩ කරනවා"],
        limitations: ["හරියට කරන්න checks ගොඩක්", "දිග session එකක් අස් වෙන කෙනා ගියාටත් පස්සේ තියෙනවා"],
      },
      talksTo: ["Kai’s browser", "Staff Login"],
    },
    idp: {
      name: "Staff Login",
      kind: "Identity provider",
      beginner: {
        summary: "Wristbands දෙන festival එකේ front gate එක.",
        analogy: "ඔයාගේ ID එක එක පාරක් පෙන්නන front gate එක වගේ.",
        jobs: [
          "මිනිස්සුන්ව sign in කරනවා",
          "කවුද sign in වෙලා කියලා මතක තියාගන්නවා",
          "කවුරුහරි ගියාම rides වලට කියනවා",
        ],
      },
      advanced: {
        summary:
          "Identity provider එක. මිනිස්සුන්ව sign in කරනවා, තමන්ගේම session එකක් තියාගන්නවා, assertions සහ ID tokens දෙනවා, sign out කිරීම සම්බන්ධීකරණය කරනවා, කවුරුහරි අස් වුණාම apps වලට කියනවා. SAML සහ OIDC දෙකම කතා කරනවා.",
        howItWorks:
          "පළවෙනි app එකේ request එකෙන් Kai sign in වෙනවා, Staff Login ගේ session එක පටන් ගන්නවා. පස්සේ ඕනම app එකකින් එන හැම request එකක්ම ඒ session එක හොයාගෙන, එයාගෙන් ආයෙත් නොඅහම උත්තර දෙනවා.",
        responsibilities: [
          "ශක්තිමත් MFA එක්ක මිනිස්සුන්ව sign in කරන්න",
          "තමන්ගේම session එක තියාගන්න",
          "Signed assertions සහ tokens දෙන්න",
          "හැම තැනින්ම sign out කරන්න, අස් වෙන අය ගැන apps වලට කියන්න",
        ],
        inputs: ["Sign in requests", "Directory එක"],
        outputs: ["Assertions", "ID tokens", "Logout requests", "SCIM updates"],
        technologies: ["Microsoft Entra ID", "Okta", "Google Workspace", "Keycloak", "Auth0"],
        examples: ["session හම්බුණා ✓", "apps 2න් 2ම sign out"],
        advantages: ["Sign in, MFA, logs වලට එක තැනක්"],
        limitations: [
          "හොරකම් කරපු එක sign in එකකින් හැම app එකක්ම ඇරෙනවා",
          "Single point of failure එකක්",
        ],
      },
      talksTo: ["Kai’s browser", "Orders admin", "Stock app", "Staff directory"],
    },
    directory: {
      name: "Staff directory",
      kind: "Database",
      beginner: {
        summary: "Festival එකේ වැඩ කරන හැමෝගෙම list එක.",
        analogy: "Staff entrance එකේ තියෙන list එක වගේ.",
        jobs: [
          "මෙතන වැඩ කරන්නේ කවුද දන්නවා",
          "එයාලා මොන apps පාවිච්චි කරනවද දන්නවා",
          "කවුද ගියේ කියලා දන්නවා",
        ],
      },
      advanced: {
        summary:
          "මෙතන වැඩ කරන්නේ කවුද, එයාලගේ account එක active ද, එයාලට මොන apps පාවිච්චි කරන්න පුළුවන්ද. එකතු වෙන එකයි අස් වෙන එකයි පටන් ගන්නේ මෙතනින්.",
        howItWorks:
          "කවුරුහරි sign in වෙනකොට Staff Login මේක කියවනවා. HR හෝ manager කෙනෙක් account එකක් disable කළාම Staff Login ඒ කෙනාව sign in කරන එක නවත්තනවා, apps වලටත් කියන්න ඕනේ.",
        responsibilities: ["Accounts අලුත්ව තියාගන්න", "හැම කෙනෙක්ටම පාවිච්චි කරන්න පුළුවන් apps කියන්න"],
        inputs: ["HR සහ managers ගෙන් එන වෙනස්කම්"],
        outputs: ["Accounts සහ ඒවායේ apps"],
        technologies: [
          "Active Directory",
          "LDAP directory එකක්",
          "HR system එක",
          "Identity provider එකේම directory එක",
        ],
        examples: ["Kai: active staff", "Kai: disabled"],
        advantages: ["මිනිස්සු එකතු කරන්නයි අයින් කරන්නයි එක තැනක්"],
        limitations: ["Apps වෙනස්කම් ගැන දැනගන්නේ කිව්වොත් විතරයි"],
      },
      talksTo: ["Staff Login"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "own-login": "තමන්ගේම login, users",
    "three-passwords": "apps 3ට passwords 3යි",
    "ravi-still-user": "Ravi ගියා: තාම user",
    "kai-active": "Kai: active staff",
    "password-9": "password ✓ 9:00 ට",
    "idp-session-8h": "Kai: session, පැය 8",
    "orders-signed-in": "Kai sign in · පැය 1",
    "session-found": "session හම්බුණා ✓",
    "stock-signed-in": "Kai sign in · පැය 12",
    "no-password": "password ගැහුවේ නෑ ✓",
    "two-languages": "එක desk, භාෂා දෙකක්",
    "tokens-back-channel": "tokens: back channel",
    "assertion-via-browser": "assertion browser හරහා",
    "sig-issuer": "signature ✓ · issuer ✓",
    "aud-recipient": "audience ✓ · recipient ✓",
    "time-new-id": "වෙලාව ✓ · අලුත් ID ✓",
    "id-seen": "ID කලින් දැකලා: බැහැ",
    "signed-in-again": "ආයෙත් sign in ✓",
    "orders-ended-10": "session 10:00 ට ඉවරයි",
    "same-page": "ආපහු එකම page එකට",
    "fresh-asked": "අලුත් sign in ඉල්ලුවා",
    "password-1006": "password ✓ 10:06 ට",
    "auth-time-ok": "10:06 ට sign in ✓",
    "session-ended": "session ඉවරයි",
    "logout-ok": "logout request ✓",
    "two-of-two": "apps 2න් 2ම sign out",
    "signed-out-everywhere": "හැම තැනින්ම sign out",
    "one-sign-in-all": "sign in 1 = හැම app එකම",
    "password-passkey": "password + passkey",
    "down-20": "විනාඩි 20ක් down",
    "still-works": "session තාම වැඩ",
    "new-sign-in-cant": "අලුත් sign in: බැහැ",
    "kai-no-stock": "Kai: Stock app නැහැ",
    "payroll-assertion": "Payroll assertion එක",
    "signature-only": "signature ✓ … එච්චරයි",
    "in-with-payroll": "Payroll ticket එකෙන් in",
    "audience-payroll-no": "audience: Payroll ✗",
    "not-for-this-app": "403: මේ app එකට නෙවෙයි",
    "kai-disabled": "Kai: disabled",
    "kai-cant-sign-in": "Kai: sign in බැහැ",
    "nine-hours-left": "session: පැය 9ක් ඉතුරු",
    "leaver-changed": "ගිය කෙනා stock මාරු කළා",
    "kai-deactivated": "Kai: deactivated",
    "signed-out-401": "401: sign out වෙලා",
  },
  glossary: {
    "password-reuse": {
      term: "Password reuse",
      definition: "එකම password එක තැන් ගොඩකට පාවිච්චි කරන එක, එතකොට එක leak එකකින් ඔක්කොම ඇරෙනවා.",
    },
    "orphaned-account": {
      term: "Orphaned account",
      definition: "අයිතිකාරයා ගියාට පස්සෙත් තාම වැඩ කරන account එකක්.",
    },
    "identity-provider": {
      term: "Identity provider",
      definition: "Apps ගොඩකට මිනිස්සුන්ව sign in කරන එකම service එක.",
    },
    "relying-party": {
      term: "Relying party",
      definition: "Identity provider ව විශ්වාස කරන app එකක්. SAML ඒකට service provider කියනවා.",
    },
    "idp-session": {
      term: "Identity provider session",
      definition:
        "කවුරුහරි sign in වුණා කියන provider ගේම මතකය, ඒකෙන් අනිත් apps වලට password එක මඟ හරින්න පුළුවන්.",
    },
    "single-sign-on": {
      term: "Single sign-on",
      definition:
        "Identity provider එකක එක පාරක් sign in වෙලා, ආයෙත් sign in නොවී apps ගොඩක් පාවිච්චි කරන එක.",
    },
    saml: {
      term: "SAML",
      definition: "කෙනෙක් ගැන signed ප්‍රකාශ provider එකකින් app එකකට යවන XML standard එකක් (2005).",
    },
    assertion: {
      term: "Assertion",
      definition: "Provider ගෙන් signed ප්‍රකාශයක්: මේ කවුද, කවදා කොහොමද sign in වුණේ.",
    },
    "signature-check": {
      term: "Signature check",
      definition: "App එක ළඟ කලින්ම තියෙන key එකකින්, සාක්ෂිය ඇත්තටම provider හැදුවද කියලා තහවුරු කරන එක.",
    },
    "assertion-replay": {
      term: "Assertion replay",
      definition: "එකම සාක්ෂිය දෙපාරක් පාවිච්චි කරන එක. ඒක නවත්තන්න apps පාවිච්චි කරපු IDs මතක තියාගන්නවා.",
    },
    "session-lifetime": {
      term: "Session lifetime",
      definition: "Session එකක් කොච්චර කල් තියෙනවද. Provider ගේ එකයි හැම app එකකම එකයි වෙන වෙනම දානවා.",
    },
    reauthentication: {
      term: "Reauthentication",
      definition: "Session එකක් තිබුණත්, සංවේදී දෙයකට කලින් ආයෙත් sign in වෙන්න කියන එක.",
    },
    "relay-state": {
      term: "Relay state",
      definition:
        "Sign in එකත් එක්ක යන කෙටි value එකක්, එතකොට app එකට user ව එයාගේ page එකට ආපහු ගේන්න පුළුවන්.",
    },
    "single-logout": {
      term: "Single logout",
      definition: "Provider සම්බන්ධීකරණය කරලා, හැම app එකකින්ම එකපාරටම sign out වෙන එක.",
    },
    "back-channel-logout": {
      term: "Back-channel logout",
      definition: "Session එකක් ඉවරයි කියලා provider හැම app එකකම server එකට කෙලින්ම කියන එක.",
    },
    "single-point-of-failure": {
      term: "Single point of failure",
      definition: "Fail වුණාම ඒක මත රඳා පවතින හැමදේම නවත්තන එක කොටසක්.",
    },
    "break-glass-account": {
      term: "Break-glass account",
      definition: "Provider වැඩ නොකරන වෙලාවටත් වැඩ කරන emergency administrator account එකක්.",
    },
    "audience-restriction": {
      term: "Audience restriction",
      definition: "Assertion එකේ ඒක මොන app එකටද කියන කොටස.",
    },
    deprovisioning: {
      term: "Deprovisioning",
      definition: "කෙනෙක් අස් වුණාම හැම app එකකින්ම එයාගේ access අයින් කරන එක.",
    },
    scim: {
      term: "SCIM",
      definition: "වෙනත් apps වල users හදන්න, වෙනස් කරන්න, අයින් කරන්න තියෙන standard API එකක්.",
    },
  },
};
