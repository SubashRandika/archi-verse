import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * JWT module, Sinhala. SERVER ONLY.
 * Source: docs/modules/jwt.md (approved 2026-12-07).
 */
export const si: LocaleText = {
  chapters: {
    inside: "ඇතුළේ මොනවද",
    trust: "විශ්වාස කරනවා",
    living: "ඒකත් එක්ක ජීවත් වෙනවා",
  },
  scenarios: {
    "alg-none": {
      title: "alg: none",
      summary:
        "පරිස්සමක් නැති API එකක් check කරන විදිහ token එකට තෝරන්න දෙනවා. Attacker ගේ token එකේ “මාව check කරන්න එපා” කියලා තියෙනවා, ඒක ඇතුළට යනවා.",
    },
    "guessable-secret": {
      title: "අනුමාන කරන්න පුළුවන් secret එකක්",
      summary:
        "කඩේ tokens අත්සන් කරන්නේ කෙටි shared secret එකකින්. Attacker කෙනෙක් ගෙදර ඉඳන් ඒක අනුමාන කරලා Ana විදිහට token එකක් අත්සන් කරනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "opaque-call": "GET /orders, opaque token එකක් එක්ක",
    introspect: "POST /introspect: මේ token එකෙන් කියන්නේ මොකක්ද?",
    "introspect-200": "ඒක Ana ගේ, orders කියවන්න පුළුවන්",
    "orders-200": "Orders ටික",
    "jwt-call": "GET /orders, JWT එකක් එක්ක",
    "token-issued": "අලුත් access token එක, JWT එකක්",
    decoded: "Header එකයි payload එකයි, decode කරලා",
    "signing-input": "අත්සන් කරන text එක",
    "jwks-request": "Public keys GET කරනවා",
    "jwks-response": "Public keys (JWK Set එකක්)",
    "edited-call": "GET /orders, වෙනස් කරපු JWT එකක් එක්ක",
    "401-invalid": "401: signature එක ගැළපෙන්නේ නැහැ",
    "token-new-key": "අලුත් key එකෙන් අත්සන් කරපු token එකක්",
    "new-key-call": "GET /orders, අලුත් key එකේ token එකක් එක්ක",
    "jwks-two": "Public keys දෙකම",
    "401-expired": "401: token එක expire වුණා",
    "none-call": "කවුරුත් අත්සන් නොකරපු token එකකින් order එකක් cancel කරනවා",
    "cancelled-200": "Order 1042 cancel වුණා",
    "forged-call": "GET /orders, බොරු token එකක් එක්ක",
  },
  components: {
    tracker: {
      name: "Price Tracker server",
      kind: "OAuth client",
      beginner: {
        summary: "Ticket එක අරන් යන උදව්කාරයා.",
        analogy: "ඔයාගේ train ticket එක ඔයා වෙනුවෙන් gate එකට ගෙනියන යාළුවෙක් වගේ.",
        jobs: ["Office එකෙන් ticket එකක් ගන්නවා", "ඒක දොර ළඟ පෙන්නනවා"],
      },
      advanced: {
        summary: "OAuth client එක: token එක අරගෙන, Bearer token එකක් විදිහට යවනවා, ඇතුළ බලන්නේ නැහැ.",
        howItWorks:
          "ඒක /token එකෙන් access token එකක් අරගෙන, server එකේ තියාගෙන, හැම call එකකම Authorization header එකට දානවා. ඇතුළේ තියෙන දේ කියවන්නේ නැහැ.",
        responsibilities: ["Tokens ගන්නවා", "හරි API එකට යවනවා", "ආරක්ෂිතව තියාගන්නවා"],
        inputs: ["Access tokens"],
        outputs: ["Bearer token එකක් එක්ක API calls"],
        technologies: ["ඕනම HTTP client එකක්"],
        examples: ["Authorization: Bearer eyJ0eXAi…"],
        advantages: ["JWT එකක් වුණත් opaque token එකක් වුණත් එකම විදිහට වැඩ"],
        limitations: ["ඒකේ token එක හොරකම් කරන කෙනෙක්ට expire වෙනකම් පාවිච්චි කරන්න පුළුවන්"],
      },
      talksTo: ["Shop Accounts", "Orders API"],
    },
    accounts: {
      name: "Shop Accounts",
      kind: "Issuer",
      beginner: {
        summary: "Tickets ලියලා stamp ගහන office එක.",
        analogy: "තමන්ගේම විශේෂ stamp එකක් තියෙන ticket office එකක් වගේ.",
        jobs: ["Ticket එක ලියනවා", "Stamp එක ගහනවා", "තමන්ගේ stamp එක මොන වගේද කියලා හැමෝටම පෙන්නනවා"],
      },
      advanced: {
        summary: "Issuer: private key එක තියාගෙන, JWTs අත්සන් කරලා, public keys publish කරනවා.",
        howItWorks:
          "ඒක header එකයි claims ටයි ලියලා, private key එකෙන් අත්සන් කරලා, ගැළපෙන public key එක jwks_uri එකේ publish කරනවා. Token එකක් දුන්නට පස්සේ ඒ ගැන ආයෙත් කවුරුත් ඒකෙන් අහන්නේ නැහැ.",
        responsibilities: [
          "Private key එක ආරක්ෂා කරනවා",
          "කෙටි කාලෙකට වලංගු tokens දෙනවා",
          "Public keys publish කරනවා",
          "ඉඳලා හිටලා keys මාරු කරනවා",
        ],
        inputs: ["Token requests", "Introspection requests (opaque tokens)"],
        outputs: ["Signed JWTs", "JWK Set එකක්"],
        technologies: ["Keycloak", "Auth0", "Okta", "Microsoft Entra ID", "Amazon Cognito"],
        examples: ["private key · එළියට යන්නේ නැහැ", "keys: 2026-12 + 2027-01"],
        advantages: ["හැම request එකකටම APIs ඒකට call කරන්න ඕනේ නැහැ"],
        limitations: ["දීපු JWT එකක් ආපහු ගන්න බැහැ"],
      },
      talksTo: ["Price Tracker server", "Orders API"],
    },
    api: {
      name: "Orders API",
      kind: "Resource server",
      beginner: {
        summary: "Tickets check කරන දොර.",
        analogy: "Office එකේ stamp එක කටපාඩම් ticket inspector කෙනෙක් වගේ.",
        jobs: ["Stamp එක check කරනවා", "Ticket එක කියවනවා", "ඔව් නැත්නම් නැහැ කියනවා"],
      },
      advanced: {
        summary: "Resource server එක: හැම request එකකදීම signature එකයි claims ටයි verify කරනවා.",
        howItWorks:
          "ඒක issuer ගේ public keys memory එකේ තියාගෙන, kid එකෙන් එකක් තෝරලා, තමන්ම තෝරපු algorithm එකකින් signature එක check කරලා, ඊට පස්සේ typ, iss, aud, exp සහ scope check කරනවා.",
        responsibilities: [
          "හැම token එකක්ම verify කරනවා",
          "තමන් list කරපු algorithms විතරක් පිළිගන්නවා",
          "වෙන කෙනෙක්ට හදපු tokens ප්‍රතික්ෂේප කරනවා",
        ],
        inputs: ["JWT එකක් එක්ක requests", "Issuer ගේ public keys"],
        outputs: ["Orders", "401 සහ 403 errors"],
        technologies: [
          "jose (JavaScript)",
          "java-jwt",
          "Spring Security",
          "PyJWT",
          "Microsoft.IdentityModel (.NET)",
        ],
        examples: ["kid 2026-12 · signature ✓", "401 · invalid_token"],
        advantages: ["හැම request එකකටම network call එකක් නැහැ", "Shop Accounts down වුණත් වැඩ"],
        limitations: ["Sign-outs ගැන ආරංචි වෙන්නේ නැහැ"],
      },
      talksTo: ["Price Tracker server", "Shop Accounts"],
    },
    header: {
      name: "Header",
      kind: "Token එකේ 1 වෙනි කොටස",
      beginner: {
        summary: "මොන වගේ stamp එකක්ද කියලා කියන කෑල්ල.",
        analogy: "Parcel එකක් සීල් කරපු විදිහ කියන label එක වගේ.",
        jobs: ["මොන stamp එකද පාවිච්චි කළේ කියලා කියනවා"],
      },
      advanced: {
        summary:
          "alg, kid සහ typ තියෙන, base64url කරපු JSON object එකක්. Signature එකෙන් ආවරණය වෙනවා, හැබැයි ඒක check කරන්න කලින් කියවනවා.",
        howItWorks:
          "API එක හරි key එක හොයන්න kid එකයි, මොන වගේ token එකක්ද බලන්න typ එකයි කියවනවා. alg එක තමන් ඉඩ දෙන algorithms එක්ක සසඳනවා, කවදාවත් ඒකට තනියම තෝරන්න දෙන්නේ නැහැ.",
        responsibilities: ["Algorithm එක කියනවා (alg)", "Key එක කියනවා (kid)", "වර්ගය කියනවා (typ)"],
        inputs: ["Issuer ගේ තේරීම්"],
        outputs: ["API එකට ඉඟි"],
        technologies: ["JOSE header (RFC 7515)"],
        examples: ['{"typ":"at+jwt","alg":"ES256","kid":"2026-12"}'],
        advantages: ["කාලයත් එක්ක keys සහ algorithms වෙනස් කරන්න පුළුවන්"],
        limitations: ["ඕනම කෙනෙක්ට එකක් ලියන්න පුළුවන්, ඒ නිසා check කරනකම් විශ්වාස කරන්න බැහැ"],
      },
      talksTo: ["Payload"],
    },
    payload: {
      name: "Payload",
      kind: "Token එකේ 2 වෙනි කොටස",
      beginner: {
        summary: "ඔයා කවුද, ඔයාට මොනවා කරන්න පුළුවන්ද කියලා කියන කෑල්ල.",
        analogy: "Postcard එකක අකුරු වගේ: ඕනම කෙනෙක්ට කියවන්න පුළුවන්.",
        jobs: ["Ticket එක කාටද කියලා කියනවා", "මොනවට ඉඩ දෙනවද, කවදා වෙනකම්ද කියලා කියනවා"],
      },
      advanced: {
        summary: "JSON object එකක් විදිහට, base64url කරපු claims: ඕනම කෙනෙක්ට කියවන්න පුළුවන්.",
        howItWorks:
          "හැම claim එකක්ම නමක් සහ value එකක්. සමහර නම් register කරලා තියෙනවා (iss, sub, aud, exp, iat, jti); අනිත් ඒවා profile එකකට නැත්නම් app එකකට අයිතියි, scope සහ client_id වගේ.",
        responsibilities: ["කා ගැනද කියනවා (sub)", "කාටද කියනවා (aud)", "ඉවර වෙන්නේ කවදද කියනවා (exp)"],
        inputs: ["Issuer දන්න දේ"],
        outputs: ["API එකට claims"],
        technologies: ["JWT claims set (RFC 7519)"],
        examples: ["sub 24400320 · orders:read"],
        advantages: ["කවුද, මොනවද කියලා දැනගන්න API එකට lookup එකක් ඕනේ නැහැ"],
        limitations: ["රහසක් නෙවෙයි", "Expire වෙන්න කලින් පරණ වෙන්න පුළුවන්"],
      },
      talksTo: ["Header", "Signature"],
    },
    signature: {
      name: "Signature",
      kind: "Token එකේ 3 වෙනි කොටස",
      beginner: {
        summary: "Ticket එක ඇත්ත කියලා පෙන්නන stamp එක.",
        analogy: "ලියුම වෙනස් කළොත් කැඩෙන ඉටි මුද්‍රාවක් වගේ.",
        jobs: ["Ticket එක ලිව්වේ කවුද කියලා පෙන්නනවා", "කවුරුත් ඒක වෙනස් කළේ නැහැ කියලා පෙන්නනවා"],
      },
      advanced: {
        summary: "මුල් කොටස් දෙක ලිව්වේ issuer, ඊට පස්සේ කවුරුත් වෙනස් කළේ නැහැ කියන එකට සාක්ෂිය.",
        howItWorks:
          "Encode කරපු header එකයි payload එකයි උඩ, issuer ගේ key එකෙන් ඒක හදනවා. දෙකෙන් එකක එක අකුරක් වෙනස් කළොත්, ඒක තවත් verify වෙන්නේ නැහැ.",
        responsibilities: ["දුන්නේ කවුද කියලා ඔප්පු කරනවා", "වෙනස් කරලා නැහැ කියලා ඔප්පු කරනවා"],
        inputs: ["Header එකයි payload එකයි", "Private key එකක් (නැත්නම් shared secret එකක්)"],
        outputs: ["ES256 වලට bytes 64 ක්"],
        technologies: ["ES256", "RS256", "HS256"],
        examples: ["අත්සන් කළා: ES256", "ගැළපෙන්නේ නැහැ ✗"],
        advantages: ["Issuer ගෙන් අහන්නේ නැතුව check කරන්න පුළුවන්"],
        limitations: ["ඇතුළේ තියෙන දේ හංගන්නේ නැහැ", "Copy කරපු token එකක් පාවිච්චි කරන එක නවත්තන්නේ නැහැ"],
      },
      talksTo: ["Payload"],
    },
    attacker: {
      name: "Attacker",
      kind: "Attacker",
      beginner: {
        summary: "බොරුවට හදපු ticket එකකින් ඇතුළට යන්න හදන කෙනෙක්.",
        analogy: "ගෙදර ඉඳන් තමන්ගේම train ticket එකක් අඳින කෙනෙක් වගේ.",
        jobs: ["බොරු tickets හදනවා", "කවුරුත් හරියට check කරන්නේ නැහැ කියලා බලාපොරොත්තු වෙනවා"],
      },
      advanced: {
        summary: "පරිස්සමක් නැති check එකකින් නැත්නම් දුර්වල secret එකකින් බොරු tokens හදනවා.",
        howItWorks:
          "Format එක public නිසා ඒක දන්නවා. ඕනේ වෙන්නේ API එක signature check එක මඟ අරින එක, නැත්නම් secret එක අනුමාන කරන්න පුළුවන් එකක් වෙන එක විතරයි.",
        responsibilities: ["හරි වගේ පේන tokens ලියනවා"],
        inputs: ["Public JWT format එක", "තමන්ගේම ඇත්ත token එකක්"],
        outputs: ["බොරු tokens"],
        technologies: ["HTTP requests යවන්න පුළුවන් ඕනම දෙයක්"],
        examples: ["alg: none", "secret හම්බවුණා: shop2026"],
        advantages: ["කිසිවක් නැහැ: checks නවත්තන දේ පෙන්නන්නයි මෙතන ඉන්නේ"],
        limitations: ["හරි check එකකුයි ශක්තිමත් key එකකුයි තියෙනවා නම් මුකුත් කරන්න බැහැ"],
      },
      talksTo: ["Orders API"],
    },
  },
  badges: {
    opaque: "token: 8xLOxBtZp8 · ?",
    asks: "හැම call එකකම අහනවා",
    "checked-here": "මෙතනම බැලුවා · call නැහැ",
    header: "alg ES256 · kid 2026-12",
    payload: "sub 24400320 · orders:read",
    signature: "bytes 64 ක සාක්ෂියක්",
    readable: "කාටත් පේනවා",
    proves: "ඔප්පු කරනවා, හංගන්නේ නැහැ",
    "private-key": "private key · එළියට යන්නේ නැහැ",
    signed: "අත්සන් කළා: ES256",
    "keys-cached": "keys තියාගත්තා",
    "sig-ok": "kid 2026-12 · signature ✓",
    edited: "orders:write",
    mismatch: "ගැළපෙන්නේ නැහැ ✗",
    refused: "401 · invalid_token",
    typ: "typ at+jwt ✓",
    "iss-aud": "iss ✓ · aud ✓",
    exp: "exp ✓ · තව විනාඩි 10",
    scope: "scope orders:read ✓",
    "two-keys": "keys: 2026-12 + 2027-01",
    "new-kid": "kid 2027-01",
    "unknown-kid": "kid 2027-01 · දන්නේ නැහැ",
    refreshed: "keys අලුත් කළා",
    "old-kid": "kid 2026-12",
    "old-ok": "පරණ key · තාම ✓",
    "signed-out": "10:03 · sign out වුණා",
    "still-valid": "10:05 · තාම වලංගුයි",
    expired: "10:10 · expire වුණා",
    denylist: "denylist: jti 5f1c…",
    "alg-none": "alg: none",
    "forged-claims": "sub 24400320 · orders:write",
    empty: "හිස්",
    "no-check": "check නැහැ · 200 OK",
    cracked: "secret හම්බවුණා: shop2026",
    "as-ana": "sub 24400320",
    "sig-forged": "signature ✓",
    "cant-tell": "වෙනස පේන්නේ නැහැ · 200 OK",
  },
  glossary: {
    jwt: {
      term: "JWT",
      definition: "JSON Web Token: විස්තර (claims) JSON විදිහට අරන් එන, අත්සන් කරපු කෙටි token එකක්.",
    },
    "opaque-token": {
      term: "Opaque token",
      definition: "Random reference එකක් විතරක් වෙන token එකක්; තේරුම දැනගන්න ඒක දීපු කෙනාගෙන් අහන්න ඕනේ.",
    },
    "token-introspection": {
      term: "Token introspection",
      definition: "Token එකක් හොඳද, මොනවට ඉඩ දෙනවද කියලා authorization server එකෙන් අහන එක.",
    },
    header: {
      term: "Header",
      definition: "JWT එකක පළවෙනි කොටස: අත්සන් කරපු විදිහ (alg), මොන key එකෙන්ද (kid), සහ වර්ගය.",
    },
    payload: {
      term: "Payload",
      definition: "JWT එකක දෙවෙනි කොටස: ඕනම කෙනෙක්ට කියවන්න පුළුවන් claims.",
    },
    signature: {
      term: "Signature",
      definition: "JWT එකක තුන්වෙනි කොටස: ලිව්වේ කවුද, කවුරුත් වෙනස් කළේ නැහැ කියන එකට සාක්ෂිය.",
    },
    base64url: {
      term: "Base64url",
      definition: "අකුරු, ඉලක්කම්, - සහ _ වලින් ඕනම data එකක් ලියන, URLs වල ප්‍රශ්නයක් නැති විදිහක්.",
    },
    encoding: {
      term: "Encoding",
      definition: "ඕනම කෙනෙක්ට ආපහු හරවන්න පුළුවන් වෙන විදිහකට data ලියන එක. ඒකෙන් මුකුත් හංගන්නේ නැහැ.",
    },
    encryption: {
      term: "Encryption",
      definition: "හරි key එක තියෙන කෙනෙක්ට විතරක් කියවන්න පුළුවන් වෙන්න data හංගන එක.",
    },
    "private-key": {
      term: "Private key",
      definition: "Key pair එකක අත්සන් කරන භාගය. ඒක තියෙන්නේ අයිතිකාරයා ළඟ විතරයි.",
    },
    "public-key": {
      term: "Public key",
      definition: "Key pair එකක signatures check කරන භාගය. ඕනම කෙනෙක්ට තියාගන්න පුළුවන්.",
    },
    "shared-secret": {
      term: "Shared secret (HS256)",
      definition:
        "අත්සන් කරන්නත් check කරන්නත් එකම key එක, ඒ නිසා check කරන්න පුළුවන් කෙනෙක්ට බොරු ඒවාත් හදන්න පුළුවන්.",
    },
    kid: {
      term: "Key ID (kid)",
      definition: "Token එක අත්සන් කරපු key එකට header එකේ තියෙන නම.",
    },
    "signature-verification": {
      term: "Signature verification",
      definition:
        "Signature එකක් token එකේ text එකටයි issuer ගේ key එකටයි ගැළපෙනවද කියලා check කරන එක.",
    },
    "registered-claims": {
      term: "Registered claims",
      definition: "JWT standard එකේ තියෙන claim නම්: iss, sub, aud, exp, nbf, iat සහ jti.",
    },
    "explicit-typing": {
      term: "Explicit typing (typ)",
      definition: "මේ මොන වර්ගයේ JWT එකක්ද කියලා කියන එක, එතකොට එක වර්ගයකට තව එකක් වෙන්න බැහැ.",
    },
    "key-rotation": {
      term: "Key rotation",
      definition: "අත්සන් කරන key එක නිතර මාරු කරන එක, ටික කාලෙකට දෙකම පිළිගන්නවා.",
    },
    "token-revocation": {
      term: "Token revocation",
      definition: "Token එකක් expire වෙන්න කලින් නවත්තන එක.",
    },
    denylist: {
      term: "Denylist",
      definition: "Expire වෙලා නැති වුණත් ප්‍රතික්ෂේප කරන්න ඕන tokens වල list එකක්.",
    },
    stateless: {
      term: "Stateless",
      definition: "Requests අතර මුකුත් තියාගන්න ඕනේ නැති එක: token එක ඔක්කොම අරන් එනවා.",
    },
  },
};
