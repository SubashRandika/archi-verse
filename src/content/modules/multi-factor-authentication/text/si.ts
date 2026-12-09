import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Multi-Factor Authentication module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms
 * and the parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/multi-factor-authentication.md (approved 2026-12-09).
 */
export const si: LocaleText = {
  chapters: {
    why: "එක සාක්ෂියක් ඇති නැත්තේ ඇයි",
    factors: "දෙවෙනි factors",
    living: "MFA එක්ක ජීවත් වෙන එක",
  },
  scenarios: {
    "look-alike": {
      title: "එහෙම්මම වගේ page එක",
      summary:
        "බොරු Staff Login page එකක් Kai ගේ password එකයි code එකයි එයා type කරන ගමන්ම ඉස්සරහට යවනවා.",
    },
    "approve-approve": {
      title: "Approve, approve, approve",
      summary: "Kai ගේ password එක තියෙන කෙනෙක් එයා Approve ඔබනකම් එයාගේ phone එක buzz කරනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "sign-in-pw": "Kai ගේ user name එකයි password එකයි",
    welcome: "සාදරයෙන් පිළිගන්නවා: ඔයා sign in",
    "second-factor-page": "දැන් දෙවෙනි පියවර",
    "save-secret": "Kai ගේ අලුත් code secret එක තියාගන්න",
    saved: "Save කළා",
    qr: "Secret එක තියෙන QR code එකක්",
    "qr-scan": "Phone එක QR code එක scan කරනවා",
    "code-read": "Kai phone එකෙන් code එක කියවනවා",
    "send-code": "Code එක: 287 082",
    "get-secret": "Kai ගේ code secret එක මොකක්ද?",
    secret: "Kai ගේ code secret එක",
    "push-request": "Sign in වෙන්නද? පේන අංකය type කරන්න",
    "number-page": "ඔයාගේ phone එකේ 47 type කරන්න",
    "number-typed": "Kai 47 type කළා",
    "create-passkey": "Staff Login එකට passkey එකක් හදන්න",
    "new-public-key": "අලුත් passkey එකේ public key එක",
    "register-key": "Kai ට මේ public key එක මතක තියාගන්න",
    "save-public-key": "Kai ගේ public key එක තියාගන්න",
    "start-passkey": "මට passkey එකකින් sign in වෙන්න ඕනේ",
    challenge: "login.shop.example එකට, මේ challenge එක sign කරන්න",
    "to-phone": "Challenge එක phone එකට යනවා",
    signed: "Site එකේ address එකත් එක්ක sign කළා",
    assertion: "Sign කරපු challenge එක",
    "get-public-key": "Kai ගේ public key එක මොකක්ද?",
    "public-key": "Kai ගේ public key එක",
    browse: "Page එකක් අරින්න",
    page: "මෙන්න page එක",
    "step-up": "Refund එකක් ගෙවන්න: ඒ ඔයාමයි කියලා ආයෙත් ඔප්පු කරන්න",
    "recovery-code": "Recovery code එකක්: 4f7k-2m9x",
    "check-recovery": "මේක Kai ගේ පාවිච්චි නොකරපු codes වලින් එකක්ද?",
    "recovery-match": "ඔව්: code #3, දැන් කපලා",
    "remove-key": "නැති වුණු phone එකේ key එක අයින් කරන්න",
    "factor-email": "Email: අලුත් passkey එකක් එකතු කළා",
    "open-sign-in": "Sign in page එක අරින්න",
    "autofill-page": "Passkeys පෙන්නන username field එකක්",
    "send-wrong-code": "වැරදියට type කරපු code එකක්",
    "wrong-code": "401: ඒ code එක හරි නැහැ",
    "wait-a-minute": "429: උත්සාහ වැඩියි, විනාඩියක් ඉන්න",
    "open-fake": "Email එකේ link එක අරින්න",
    "fake-page": "Staff Login වගේ පේන page එකක්",
    "typed-to-fake": "Fake page එකේ type කරපු Kai ගේ password එකයි code එකයි",
    relayed: "එකම password එකයි code එකයි, ඉස්සරහට යැව්වා",
    "real-session": "ඇත්ත session එකක්, දැන් fake site එක ළඟ",
    "fake-passkey-ask": "Fake site එක passkey එකක් ඉල්ලනවා",
    "passkey-for-fake": "මේ address එකට passkey එකක්?",
    "no-passkey": "නැහැ: Kai ගේ passkey එක ඇත්ත site එකට",
    "push-plain": "Approve?",
    approved: "Approve කළා",
    report: "මේ මම නෙවෙයි",
    locked: "403: account එක lock කළා",
  },
  components: {
    kai: {
      name: "Kai’s browser",
      kind: "Browser",
      beginner: {
        summary: "Treehouse දොර ළඟ Kai.",
        analogy: "Password එක කියන්න ලෑස්තියෙන් දොර ළඟ ඉන්න Kai වගේ.",
        jobs: ["Password එක type කරනවා", "දෙවෙනි සාක්ෂිය type කරනවා හෝ ඉස්සරහට දෙනවා", "අංකය පෙන්නනවා"],
      },
      advanced: {
        summary:
          "Sign in page එක: password, code field, passkey autofill. Number matching වලට අංකය පෙන්නනවා, passkeys වලට challenges phone එකට දෙනවා.",
        howItWorks:
          "Password එකට පස්සේ ඒක දෙවෙනි factor එකක් ඉල්ලනවා. Passkey එකකට ඒක navigator.credentials.get() call කරනවා, passkey එක phone එකේ නම් browser එක Bluetooth හරහා phone එකත් එක්ක කතා කරනවා.",
        responsibilities: [
          "Autofill එකේ passkeys පෙන්නන්න",
          "Code field එක one-time codes වලට mark කරන්න",
          "පැහැදිලි, කාරුණික errors පෙන්නන්න",
        ],
        inputs: ["Kai type කරන දේ", "Phone එකෙන් sign කරපු challenges"],
        outputs: ["Sign in requests"],
        technologies: ["ඕනම අලුත් browser එකක්", "WebAuthn පාවිච්චි කරන Next.js sign in page එකක්"],
        examples: ["passkey autofill එක", "පෙන්නන අංකය: 47"],
        advantages: ["හැම වර්ගයකම දෙවෙනි factor එකකට එක page එකක්"],
        limitations: [
          "Kai ට fake site එකක් ඇත්ත එකෙන් වෙන් කරලා කියන්න බැහැ: ඒක කරන්න පුළුවන් passkey එකකට විතරයි",
        ],
      },
      talksTo: ["Staff Login", "Kai’s phone"],
    },
    phone: {
      name: "Kai’s phone",
      kind: "Phone",
      beginner: {
        summary: "Kai ගේ club badge එක.",
        analogy: "Kai ට විතරක්, ඇත්ත දොරේ විතරක් වැඩ කරන club badge එකක් වගේ.",
        jobs: ["Codes පෙන්නනවා", "අංකය ඉල්ලනවා", "Passkey එක තියාගන්නවා"],
      },
      advanced: {
        summary:
          "“තියෙන දේ”: authenticator app එකක් (TOTP), push approvals, passkey එකක්. Kai ගේ fingerprint එකෙන් හෝ මූණෙන් unlock වෙනවා, ඒවා කවදාවත් phone එකෙන් එළියට යන්නේ නැහැ.",
        howItWorks:
          "Codes වලට ඒක Staff Login කරන එකම TOTP ගණනය කරනවා. Push වලට ඒක Kai ට අංකය type කරන්න කියනවා. Passkey එකකට ඒක කවදාවත් එළියට නොයන private key එකකින් challenge එක sign කරනවා.",
        responsibilities: [
          "Secrets සහ private keys ආරක්ෂිතව තියාගන්න",
          "Kai ගේ fingerprint හෝ මූණ phone එකේම check කරන්න",
          "හරි site එකට විතරක් sign කරන්න",
        ],
        inputs: ["QR codes", "Push requests", "Challenges"],
        outputs: ["Codes", "Type කරපු අංක", "Signatures"],
        technologies: [
          "iOS සහ Android passkeys",
          "Google Authenticator, Microsoft Authenticator",
          "YubiKey වගේ security keys",
        ],
        examples: ["code 287 082 · 30 s", "fingerprint → sign"],
        advantages: ["Password එක තියෙන stranger ළඟ නැති දෙයක්"],
        limitations: ["නැති වෙන්න පුළුවන්, ඒ නිසා recovery ගැන හිතන්න"],
      },
      talksTo: ["Kai’s browser", "Staff Login"],
    },
    idp: {
      name: "Staff Login",
      kind: "Identity provider",
      beginner: {
        summary: "හැම සාක්ෂියක්ම check කරන doorkeeper.",
        analogy: "Password එකයි badge එකයි check කරන doorkeeper කෙනෙක් වගේ.",
        jobs: ["Password එක check කරනවා", "දෙවෙනි සාක්ෂිය check කරනවා", "දිගටම අනුමාන කරන අය නවත්තනවා"],
      },
      advanced: {
        summary:
          "Verifier එක. Passwords, codes, push උත්තර, passkey signatures check කරනවා, උත්සාහ සීමා කරනවා, සංවේදී දේවල් වලට කලින් ආයෙත් අහනවා, recovery කරනවා.",
        howItWorks:
          "Factor store එකෙන් හැම කෙනෙක්ගෙම factors හොයලා, ඒවාට එරෙහිව සාක්ෂිය check කරනවා, හැම code එකක්ම හෝ challenge එකක්ම එක පාරයි පිළිගන්නේ.",
        responsibilities: [
          "Phishing-resistant option එකක් දෙන්න",
          "උත්සාහ සහ push prompts සීමා කරන්න",
          "සංවේදී දේවල් වලට කලින් ආයෙත් අහන්න",
          "Factor එකක් වෙනස් වුණාම ඒ කෙනාට කියන්න",
        ],
        inputs: ["Passwords", "Codes", "Push උත්තර", "Sign කරපු challenges"],
        outputs: ["Sessions", "Challenges", "Push requests"],
        technologies: [
          "Microsoft Entra ID, Okta, Google Workspace, Keycloak, Auth0",
          "ඔයාගේම app එකේ SimpleWebAuthn වගේ library එකක්",
        ],
        examples: ["signature ✓ · origin ✓", "5ක් වැරදියි: විනාඩියක්"],
        advantages: ["හැම factor එකකටම, හැම rule එකකටම එක තැනක්"],
        limitations: ["Code එකක් type කළේ කවුද කියලා දකින්න බැහැ: ඒක relay කරලා තියෙන්න පුළුවන්"],
      },
      talksTo: ["Kai’s browser", "Kai’s phone", "Factor store"],
    },
    store: {
      name: "Factor store",
      kind: "Database",
      beginner: {
        summary: "Doorkeeper ගේ lock කරපු notebook එක.",
        analogy: "හැම ළමයෙක්ගෙම badge අංකය තියෙන lock කරපු notebook එකක් වගේ.",
        jobs: [
          "Code secrets තියාගන්නවා",
          "Passkeys වල public keys තියාගන්නවා",
          "Recovery codes පටලවලා තියාගන්නවා",
        ],
      },
      advanced: {
        summary:
          "TOTP secrets (encrypt කරලා), passkeys වල public keys සහ IDs, hash කරපු recovery codes, හැම කෙනෙක්ගෙම factors list එක.",
        howItWorks:
          "හැම දෙවෙනි factor check එකකදීම Staff Login මේක කියවනවා. Public key එකක් store කරන එක ආරක්ෂිතයි, TOTP secret එකක් නෙවෙයි, recovery codes තියාගන්නේ hashes විදිහට විතරයි.",
        responsibilities: [
          "Secrets encrypt කරලා තියාගන්න",
          "Recovery codes hash කරලා තියාගන්න",
          "නැති වුණු devices අයින් කරන්න",
        ],
        inputs: ["අලුත් factors", "පාවිච්චි කරපු recovery codes"],
        outputs: ["Check කරන්න secrets සහ public keys"],
        technologies: ["Identity provider එකේම store එක", "Encrypt කරපු columns එක්ක PostgreSQL"],
        examples: ["Kai: public key විතරයි", "code #3 කපලා දැම්මා"],
        advantages: ["හොරෙකුට public keys වලින් වැඩක් නැහැ"],
        limitations: ["TOTP secrets leak වුණොත් හැමෝටම අලුත් secrets"],
      },
      talksTo: ["Staff Login"],
    },
    stranger: {
      name: "Stranger’s browser",
      kind: "Browser",
      beginner: {
        summary: "Kai ගේ password එක ඇහුණු කෙනෙක්.",
        analogy: "Park එකේදී treehouse password එක අහගත්තු කෙනෙක් වගේ.",
        jobs: ["Kai ගේ password එක try කරනවා", "Kai ගේ phone එක buzz කරනවා"],
      },
      advanced: {
        summary:
          "Leak වුණු password එකක් එක්ක Staff Login එකේ try කරන attacker කෙනෙක්. ඒකේ wire එක පේන්නේ පියවර 1 සහ “Approve, approve, approve” වල විතරයි.",
        howItWorks:
          "ඒක අනිත් ඕනම කෙනෙක් වගේ Kai ගේ user name එකයි password එකයි යවනවා. MFA එක්ක ඒකට තාමත් Kai ගේ phone එක, නැත්නම් Kai ගේ tap එක ඕනේ.",
        responsibilities: ["(නැහැ: ඒක තර්ජනය)"],
        inputs: ["Leak වුණු password එකක්"],
        outputs: ["Sign in උත්සාහ"],
        technologies: ["ඕනම browser එකක්"],
        examples: ["Kai ගේ password leak", "Kai විදිහට sign in"],
        advantages: ["(නැහැ)"],
        limitations: ["ඒක ළඟ Kai ගේ phone එක නැහැ"],
      },
      talksTo: ["Staff Login"],
    },
    fake: {
      name: "Look-alike site",
      kind: "Phishing site",
      beginner: {
        summary: "බොරු treehouse එක.",
        analogy: "පිටිපස්සේ උදව්කාරයෙක් ඉන්න කාඩ්බෝඩ් treehouse copy එකක් වගේ.",
        jobs: ["Staff Login වගේ පේනවා", "Kai type කරන දේ ඉස්සරහට යවනවා"],
      },
      advanced: {
        summary:
          "Kai type කරන දේ ඇත්ත Staff Login එකට relay කරන phishing page එකක්. ඒකේ wires පේන්නේ “එහෙම්මම වගේ page එක” එකේ විතරයි.",
        howItWorks:
          "ඒක sign in page එකේ copy එකක් පෙන්නලා, හැම field එකක්ම එකපාරටම ඇත්ත එකට යවනවා, ඒ නිසා අලුත් code එකක් වුණත් තාම වැඩ.",
        responsibilities: ["(නැහැ: ඒක තර්ජනය)"],
        inputs: ["Kai type කරන දේ"],
        outputs: ["ඒවාම, Staff Login එකට යවලා"],
        technologies: ["උදාහරණයක් විතරයි"],
        examples: ["ගහන ගමන්ම යවනවා", "යවන්න දෙයක් නැහැ"],
        advantages: ["(නැහැ)"],
        limitations: ["ඒකේ address එකට passkey එකක් sign කරවගන්න බැහැ"],
      },
      talksTo: ["Kai’s browser", "Staff Login"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    leaked: "Kai ගේ password leak",
    "signed-in": "sign in ✓",
    "password-but-who": "password ✓ … ඒත් කවුද?",
    "signed-in-as-kai": "Kai විදිහට sign in",
    "know-password": "දන්න දේ: password",
    "have-phone": "තියෙන දේ: මේ phone එක",
    "are-unlocks": "ඔයාම: phone එක අරිනවා",
    "two-kinds": "වර්ග දෙකක සාක්ෂි ✓",
    "code-secret": "Kai: code secret",
    "secret-saved": "secret save කළා",
    "code-287": "code 287 082 · 30 s",
    "same-code": "එකම code ✓ · පළවෙනි පාර",
    "number-shown": "පෙන්නන අංකය: 47",
    "type-number": "පේන අංකය type කරන්න",
    "typed-47": "47 type කළා ✓",
    "number-matches": "අංකය ගැළපෙනවා ✓",
    "public-key-only": "Kai: public key විතරයි",
    "fingerprint-sign": "fingerprint → sign",
    "sig-origin": "signature ✓ · origin ✓",
    "signed-in-no-code": "sign in, code නැතුව ✓",
    "no-prompt": "prompt නැහැ: browsing",
    "step-up": "pay-out එකට step-up",
    "fingerprint-ok": "fingerprint ✓",
    "fresh-proof": "10:06 ට අලුත් සාක්ෂිය",
    "lost-phone": "bus එකේ නැති වුණා",
    "recovery-ok": "recovery code ✓",
    "code-crossed": "code #3 කපලා දැම්මා",
    "old-key-removed": "පරණ phone key අයින් කළා",
    "new-passkey": "අලුත් phone: අලුත් key",
    "email-new-factor": "email: අලුත් factor එකක්",
    "passkey-autofill": "passkey autofill එක",
    "five-wrong": "5ක් වැරදියි: විනාඩියක්",
    "looks-like": "Staff Login වගේමයි",
    "passes-on": "ගහන ගමන්ම යවනවා",
    "password-code-ok": "password ✓ · code ✓",
    "session-stolen": "Kai ගේ session: හොරකම්",
    "no-passkey-here": "මේ site එකට passkey නැහැ",
    "nothing-to-relay": "යවන්න දෙයක් නැහැ",
    "approve-count": "approve? ×{count}",
    "wasnt-me": "මම නෙවෙයි: report කළා",
    "prompts-stopped": "prompts නැහැ · lock කළා",
  },
  glossary: {
    "credential-stuffing": {
      term: "Credential stuffing",
      definition: "එක site එකකින් leak වුණු passwords වෙනත් sites වල try කරන එක.",
    },
    "single-factor": {
      term: "Single-factor authentication",
      definition: "එක වර්ගයක සාක්ෂියකින්, සාමාන්‍යයෙන් password එකකින් විතරක් sign in වෙන එක.",
    },
    "authentication-factor": {
      term: "Authentication factor",
      definition: "සාක්ෂි වර්ගයක්: දන්න දෙයක්, තියෙන දෙයක්, හෝ ඔයාම වන දෙයක්.",
    },
    mfa: {
      term: "Multi-factor authentication",
      definition: "අඩුම තරමේ වෙනස් වර්ග දෙකක සාක්ෂි එක්ක sign in වෙන එක.",
    },
    totp: {
      term: "TOTP",
      definition:
        "Shared secret එකකුයි ඔරලෝසුවෙනුයි හදන, තත්පර 30කට සැරයක් අලුත් වෙන time-based one-time code එකක්.",
    },
    "shared-secret": {
      term: "Shared secret",
      definition: "එකම codes හදන්න phone එකයි server එකයි දෙකම තියාගන්න secret එකක්.",
    },
    "push-approval": {
      term: "Push approval",
      definition: "කෙලින්ම phone එකට යවන sign in request එකක්, කෙනා ඒකට එතනම උත්තර දෙනවා.",
    },
    "number-matching": {
      term: "Number matching",
      definition:
        "ඔයා ඒ page එක ළඟ ඉන්නවා කියලා ඔප්පු කරන්න, sign in page එකේ පෙන්නන අංකය phone එකේ type කරන එක.",
    },
    passkey: {
      term: "Passkey",
      definition:
        "එක site එකකට key pair එකක්: private key එක device එකේ ඉඳන් sign කරනවා, site එක public key එක තියාගන්නවා.",
    },
    "phishing-resistant": {
      term: "Phishing-resistant",
      definition: "ඇත්ත site එකට බැඳිලා තියෙන නිසා fake site එකකට පාවිච්චි කරන්න බැරි සාක්ෂියක්.",
    },
    "step-up": {
      term: "Step-up authentication",
      definition: "Session එකක් අතරේ, සංවේදී දෙයකට කලින් අලුත් සාක්ෂියක් ඉල්ලන එක.",
    },
    aal: {
      term: "Authentication assurance level",
      definition: "Sign in එකක් ගැන NIST ගේ විශ්වාස මට්ටම්: AAL1, AAL2, AAL3.",
    },
    "recovery-code": {
      term: "Recovery code",
      definition: "සාමාන්‍ය factor එක නැති වුණාම පාවිච්චි කරන්න offline තියාගන්න අමතර one-time secret එකක්.",
    },
    "account-recovery": {
      term: "Account recovery",
      definition:
        "Factor එකක් නැති වුණාට පස්සේ account එකට ආපහු එන එක. ඒක sign in වෙන එකට වඩා දුර්වල වෙන්න හොඳ නැහැ.",
    },
    "conditional-mediation": {
      term: "Conditional mediation",
      definition: "වෙනම button එකක් නැතුව, field එකක autofill list එකේ පෙන්නන passkeys.",
    },
    "rate-limiting": {
      term: "Rate limiting",
      definition: "උත්සාහ ගණනක් විතරක් ඉඩ දෙන එක, එතකොට අනුමාන කරන්න ගොඩක් කල් යනවා.",
    },
    aitm: {
      term: "Adversary in the middle",
      definition: "Type කරන ගමන්ම හැමදේම ඇත්ත site එකට යවන fake site එකක්.",
    },
    "mfa-fatigue": {
      term: "MFA fatigue",
      definition: "කෙනා කරදරේ නවත්තන්න විතරක් එකක් approve කරනකම් prompt පිටුපස prompt යවන එක.",
    },
  },
};
