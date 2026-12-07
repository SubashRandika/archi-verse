import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { afterSignOut, claimChecks, exampleCode, rotation, twoKinds } from "./shared";

/**
 * JWT module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical terms stay in
 * English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/jwt.md (approved 2026-12-07).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: ඇතුළේ මොනවද ----------------------------------------------------------------
  "ask-or-read": step(
    "අහනවද, තමන්ම කියවනවද",
    "Price Tracker opaque token එකකින් Orders API එකට call කරනවා. API එකට ඒක කියවන්න බැහැ (“token: 8xLOxBtZp8 · ?”), ඒ නිසා Shop Accounts ගෙන් අහන්න වෙනවා (“හැම call එකකම අහනවා”). ඊට පස්සේ Price Tracker JWT එකකින් ආයෙත් call කරනවා: API එක Shop Accounts ට call කරන්නේ නැතුව එතනම ඒක check කරනවා (“මෙතනම බැලුවා · call නැහැ”).",
    {
      body: [
        p(
          "අංකයක් විතරක් තියෙන ticket එකක් හිතන්න. දොර ළඟ ඉන්න කෙනාට හැම පාරම office එකට call කරන්න වෙනවා: “අංක 8 ට ඇතුළට එන්න පුළුවන්ද?” දැන් “Ana, orders, දහයයි දහය වෙනකම්” කියලා ලියලා, office එකේ stamp එක ගහපු ticket එකක් හිතන්න. දොර ළඟ ඉන්න කෙනාට ඒක කියවන්න විතරයි තියෙන්නේ.",
        ),
      ],
      example: [
        p(
          "Cloakroom එක නැතුව cloakroom tag එකකින් වැඩක් නැහැ. Stamp එක ගහපු train ticket එකක් ඕනම inspector කෙනෙක්ට check කරන්න පුළුවන්.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Opaque token එකක් කියන්නේ reference එකක් විතරයි",
            "ඒකෙන් කියන්නේ මොකක්ද කියලා API එක authorization server එකෙන් අහනවා (token introspection, RFC 7662): හැම request එකකම, නැත්නම් හැම cache miss එකකම, network call එකක් සහ dependency එකක්.",
          ],
          [
            "JWT එකක් විස්තර ටික තමන්ම අරන් එනවා (RFC 7519)",
            "issuer අත්සන් කරපු, JSON විදිහට තියෙන claims. API එක ඒක check කරන්නේ දැනටමත් තමන් ළඟ තියෙන issuer ගේ public key එකෙන්.",
          ],
          [
            "OAuth දෙකටම ඉඩ දෙනවා (OAuth 2.1 §1.4)",
            "access token එකක format එක authorization server එකයි API එකයි අතර දෙයක්. මෙතන පාවිච්චි කරන JWT format එක RFC 9068 එකේ තියෙනවා.",
          ],
          [
            "හුවමාරුව",
            "හැම request එකකටම call එකක් නැහැ, හැබැයි “මේක තාම හොඳද?” කියලා අහන්න විදිහකුත් නැහැ (පියවර 8).",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Token වර්ග දෙකක්",
          twoKinds({
            opaque: "Shop Accounts ගෙන් අහනවා",
            jwt: "මෙතනම check කරනවා",
          }),
        ),
      ],
    },
  ),

  "three-parts": step(
    "කොටස් තුනක්",
    "Shop Accounts Price Tracker ට token එකක් දෙනවා, ඒක ඉස්සරහ දිග හැරෙනවා: header එක (“alg ES256 · kid 2026-12”), ඊට පස්සේ payload එක (“sub 24400320 · orders:read”), ඊට පස්සේ signature එක (“bytes 64 ක සාක්ෂියක්”). ඒවා අතර තියෙන wires තමයි token එකේ තිත්.",
    {
      body: [
        p(
          "Ticket එකේ කෑලි තුනක් තියෙනවා. පළවෙනි එකෙන් කියන්නේ මොන වගේ stamp එකක්ද කියලා. දෙවෙනි එකෙන් කියන්නේ ඒක කාටද, එයාට මොනවා කරන්න පුළුවන්ද කියලා. තුන්වෙනි එක තමයි stamp එක.",
        ),
      ],
      example: [p("උඩින් letterhead එකත්, මැද පණිවිඩයත්, යටින් අත්සනත් තියෙන ලියුමක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "තිත් වලින් එකතු කරපු base64url කොටස් තුනක් (RFC 7519 §3, RFC 7515)",
            "header.payload.signature. Base64url කියන්නේ URLs වලයි headers වලයි ප්‍රශ්නයක් නැති encoding එකක්.",
          ],
          [
            "Header එක",
            "අත්සන් කරපු විදිහ. ඒකේ තියෙන්නේ alg, kid (මොන key එකද) සහ typ (access token එකකට at+jwt, RFC 9068 §2.1).",
          ],
          [
            "Payload එක",
            "claims ටික. RFC 7519 §4.1 එකේ iss, sub, aud, exp, nbf, iat සහ jti register කරලා තියෙනවා, එතන ඔක්කොම optional; RFC 9068 §2.2 access token එකකට iss, exp, aud, sub, client_id, iat සහ jti අනිවාර්ය කරනවා.",
          ],
          ["Signature එක", "මුල් කොටස් දෙක යවන විදිහටම ආවරණය කරනවා."],
          [
            "හරියටම කිව්වොත්",
            "මේක JWS format එකේ JWT එකක්. JWT එකක් encrypt කරන්නත් පුළුවන් (JWE), කොටස් පහකින්.",
          ],
        ),
      ],
      example: [code("text", "ඇත්ත JWT එකක් (පේළි වලට කඩලා)", exampleCode.wholeToken)],
    },
  ),

  readable: step(
    "කියවන්න පුළුවන්, රහසක් නෙවෙයි",
    "Header එකයි payload එකයි amber පාට වෙනවා: token එක අතේ තියෙන ඕනම කෙනෙක්ට, කිසිම key එකක් නැතුව ඒවා කියවන්න පුළුවන් (“කාටත් පේනවා”). Signature එකෙන් මුකුත් හංගන්නේ නැහැ (“ඔප්පු කරනවා, හංගන්නේ නැහැ”).",
    {
      body: [
        p(
          "Stamp එකෙන් අකුරු හංගන්නේ නැහැ. Ticket එක හම්බවෙන ඕනම කෙනෙක්ට ඒක postcard එකක් වගේ කියවන්න පුළුවන්. ඒ නිසා අපි ඒකේ රහස් ලියන්නේ නැහැ.",
        ),
      ],
      example: [
        p(
          "ඉටි මුද්‍රාවක් ගහපු postcard එකක් වගේ: හැමෝටම කියවන්න පුළුවන්, හැබැයි මුද්‍රාව කඩන්නේ නැතුව කාටවත් ඒක වෙනස් කරන්න බැහැ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Encoding කියන්නේ encryption නෙවෙයි",
            "Decode කරන්න key එකක් ඕනේ නැහැ: ඕනම browser console එකක පේළි දෙකයි.",
          ],
          [
            "පෞද්ගලික data දාන්න එපා",
            "privacy ප්‍රශ්න වළක්වන ලේසිම විදිහ ඒකයි කියලා RFC 7519 §12 කියනවා. Passwords, card numbers, ඇතුළත notes මුකුත් එපා.",
          ],
          [
            "Clients access tokens කියවන්නේ නැහැ",
            "RFC 9068 §6: client එක access token එකක ඇතුළ බලන්නම බැහැ (MUST NOT), මොකද ඒකේ format එක ඕනම වෙලාවක වෙනස් වෙන්න පුළුවන්. නමක් පෙන්නන්න ඕන front end එකක් ID token එකේ claims, නැත්නම් API එකක් පාවිච්චි කරනවා.",
          ],
          [
            "Decode කරන එක check කරන එක නෙවෙයි",
            "නමක් පෙන්නන්න front end එකකට තමන්ගේ ID token එක decode කරන්න පුළුවන්, හැබැයි button එකක් හංගන එක ආරක්ෂාවක් නෙවෙයි: ගණන් ගන්නේ API එකේ check එක විතරයි.",
          ],
        ),
      ],
      example: [code("text", "Browser console එකේ payload එකක් කියවනවා", exampleCode.decode)],
    },
  ),

  // ----- පරිච්ඡේදය 2: විශ්වාස කරනවා ---------------------------------------------------------------
  signing: step(
    "අත්සන් කරනවා",
    "Shop Accounts header එකයි payload එකයි අරගෙන, තමන් ළඟ විතරක් තියෙන key එකකින් වැඩ කරනවා (“private key · එළියට යන්නේ නැහැ”). Signature එක හැදෙනවා (“අත්සන් කළා: ES256”), සම්පූර්ණ token එක Price Tracker ට යනවා.",
    {
      body: [
        p(
          "Office එකට විතරක් අයිති විශේෂ stamp එකක් තියෙනවා. ඒක ticket එකට ගහනවා, stamp එකේ පින්තූරය ලියලා තියෙන හැම අකුරක් මතම වෙනස් වෙනවා. Stamp එක check කරන විදිහ පෙන්නන card එකක් හැමෝම ළඟ තියෙනවා, හැබැයි වෙන කාටවත් එකක් හදන්න බැහැ.",
        ),
      ],
      example: [
        p("රජතුමාගේ ඉටි මුද්‍රාව වගේ: ඕනම කෙනෙක්ට ඒක අඳුනගන්න පුළුවන්, හැබැයි මුද්ද තියෙන්නේ රජතුමා ළඟ විතරයි."),
      ],
    },
    {
      body: [
        list(
          [
            "අත්සන් කරන්නේ මොකක්ද",
            "base64url(header) + “.” + base64url(payload) කියන text එක (RFC 7515 §5.2). Signature එක වෙනස් නොකර payload එක වෙනස් කරන්න බැහැ.",
          ],
          [
            "Key pair එකක් (RS256, ES256)",
            "private key එකෙන් අත්සන් කරනවා, public key එකෙන් check කරනවා විතරයි. ඕනම APIs ගාණකට public key එක තියාගන්න පුළුවන්, ඒ එකකටවත් token එකක් හදන්න බැහැ. RFC 9068 §2.1 මේක නිර්දේශ කරනවා.",
          ],
          [
            "Shared secret එකක් (HS256)",
            "එකම secret එකෙන් අත්සන් කරලා check කරනවා, ඒ නිසා check කරන්න පුළුවන් හැමෝටම බොරු ඒවා හදන්නත් පුළුවන්. එක service එකක් දෙකම කරනවා නම් කමක් නැහැ. Key එක අඩුම ගානේ bits 256 ක් වෙන්න ඕනේ (MUST) (RFC 7518 §3.2).",
          ],
          [
            "ES256 ද RS256 ද",
            "ES256 signatures bytes 64 යි; RS256 ඒවා අඩුම ගානේ 256 යි. RFC 9068 servers වලට RS256 support කරන්න කියනවා.",
          ],
        ),
      ],
      example: [code("text", "සුලබ algorithms තුනක්", exampleCode.algorithms)],
    },
  ),

  "check-signature": step(
    "Signature එක check කරනවා",
    "Orders API එක Shop Accounts ගේ public keys එක පාරක් ගන්නවා (“keys තියාගත්තා”). Price Tracker call කරනවා, API එක හරි key එක හොයාගෙන signature එක check කරනවා (“kid 2026-12 · signature ✓”). ඊට පස්සේ කවුරුහරි payload එක වෙනස් කරනවා (“orders:write”). දැන් signature එක ගැළපෙන්නේ නැහැ (“ගැළපෙන්නේ නැහැ ✗”), API එක ප්‍රතික්ෂේප කරනවා (“401 · invalid_token”).",
    {
      body: [
        p(
          "දොර ළඟ ඉන්න කෙනා stamp එක බලනවා. Ticket එකේ එක අකුරක් හරි වෙනස් කරලා නම්, stamp එක ඒ අකුරු වලට තවත් ගැළපෙන්නේ නැහැ, ticket එක කුණු කූඩෙට යනවා.",
        ),
      ],
      example: [p("Jigsaw කෑල්ලක් වගේ: ටිකක් වෙනස් විදිහට කැපුවොත් ඒක හරියන්නේ නැහැ.")],
    },
    {
      body: [
        list(
          ["Key එක හොයනවා", "kid එක issuer ගේ JWKS එකෙන් key එකක් තෝරන ඉඟියක් (RFC 7515 §4.1.4)."],
          [
            "Algorithm එක තමන්ම තෝරනවා",
            "පිළිගන්න alg values මොනවද කියලා තීරණය කරන්නේ API එක, හැම key එකක්ම පාවිච්චි කරන්නේ එකක් එක්ක විතරයි (RFC 8725 §3.1). Header එක කියන දේම කරන්නේ නැහැ (scenario “alg: none”).",
          ],
          [
            "Issuer ගේ keys විතරක් පාවිච්චි කරනවා",
            "key එක iss ට අයිති වෙන්නම ඕනේ (MUST) (RFC 8725 §3.8). Token එකේම තියෙන key URLs පස්සේ යන්න එපා (§3.10).",
          ],
          [
            "ඔක්කොම නැත්නම් මුකුත් නැහැ",
            "එක check එකක් හරි fail වුණොත් JWT එක ප්‍රතික්ෂේප කරන්නම ඕනේ (MUST) (RFC 7519 §7.2).",
          ],
          [
            "Library එකක් පාවිච්චි කරන්න",
            "jose, java-jwt, PyJWT, Microsoft.IdentityModel වගේ. මේක අතින් ලියන code එකක් නෙවෙයි.",
          ],
        ),
      ],
      example: [code("text", "jose (JavaScript) එකෙන් JWT එකක් verify කරනවා", exampleCode.verify)],
    },
  ),

  "check-claims": step(
    "Claims check කරනවා",
    "Signature එක හරි, ඒ නිසා දැන් API එක token එකේ කියන දේ claim එකින් එක කියවනවා: “typ at+jwt ✓”, “iss ✓ · aud ✓”, “exp ✓ · තව විනාඩි 10” සහ “scope orders:read ✓”. ඊට පස්සේ orders එක්ක උත්තර දෙනවා.",
    {
      body: [
        p(
          "ඇත්ත stamp එකක් තිබ්බට මදි. දොර ළඟ ඉන්න කෙනා තව බලනවා: මේ ticket එක අපේ office එකෙන්ද, මේ දොරටමද, කල් ඉකුත් වෙලා නැද්ද? ඔයා ඉල්ලන දේ කරන්න ඒකෙන් ඉඩ දෙනවද?",
        ),
      ],
      example: [p("ඇත්ත train ticket එකක් වුණත්, මේ train එකට, අද දවසට වෙන්න ඕනේ.")],
    },
    {
      body: [
        list(
          [
            "වලංගු signature එකකින් කියන්නේ ඒක ලිව්වේ කවුද කියලා, ඒක ඔයාටයි කියලා නෙවෙයි",
            "RFC 9068 §4 අනුව API එකක් check කරන්න ඕනේ: typ එක at+jwt ද (එතකොට ID token එකකට යන්න බැහැ), iss හරියටම ගැළපෙනවද, aud එකේ මේ API එක තියෙනවද, වෙලාව exp එකට කලින්ද (විනාඩි කීපයක ඉඩක් දෙන්න පුළුවන්).",
          ],
          ["අත්සන් නොකරපු tokens එපා", "alg: none ප්‍රතික්ෂේප කරන්නම ඕනේ (MUST) (RFC 9068 §4)."],
          [
            "ඊට පස්සේ අවසරය බලනවා",
            "client එකට කරන්න පුළුවන් දේ scope එකෙන් කියනවා; Ana ට මේ order එකම බලන්න පුළුවන්ද කියන එක තාමත් API එකේ තීරණයක්.",
          ],
          [
            "Errors (RFC 6750 §3.1)",
            "check එකක් fail වුණොත් invalid_token එක්ක 401; scope මදි නම් insufficient_scope එක්ක 403.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Checks ටික, claim එකින් එක",
          claimChecks({
            typ: "access token එකක්",
            iss: "මම විශ්වාස කරන issuer",
            aud: "මම",
            exp: "දැන් වෙලාවට (10:00 UTC) පස්සේ",
            scope: "GET /orders ට ඇති",
          }),
        ),
      ],
    },
  ),

  // ----- පරිච්ඡේදය 3: ඒකත් එක්ක ජීවත් වෙනවා -------------------------------------------------------
  "changing-keys": step(
    "Keys මාරු කරනවා",
    "Shop Accounts අලුත් key එකක් හදලා දෙකම publish කරනවා (“keys: 2026-12 + 2027-01”). ඊළඟ token එක අලුත් එකෙන් අත්සන් කරනවා (“kid 2027-01”). API එක ඒ key එක දන්නේ නැහැ (“kid 2027-01 · දන්නේ නැහැ”), ඒ නිසා keys ආයෙත් ගන්නවා (“keys අලුත් කළා”), token එක පිළිගන්නවා. පරණ key එකෙන් අත්සන් කරපු token එකකුත් තාම වැඩ (“පරණ key · තාම ✓”).",
    {
      body: [
        p(
          "කවුරුහරි පරණ stamp එක copy කරලා නම් කියලා, office එක ඉඳලා හිටලා අලුත් stamp එකක් ගන්නවා. ටික කාලෙකට stamps දෙකම හොඳයි, ඒ නිසා පරණ ticket එකක් තියෙන කාවවත් ආපහු හරවන්නේ නැහැ.",
        ),
      ],
      example: [p("අලුත් නෝට්ටු ආවම, කඩවල් ටික කාලෙකට පරණ ඒවත් ගන්නවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "ක්‍රමය (OpenID Connect Core §10.1.1)",
            "අලුත් key එක JWKS එකට දානවා, ඒකෙන් අත්සන් කරන්න පටන් ගන්නවා, kid එකෙන් වෙනස පෙන්නනවා. නොදන්න kid එකක් දකින API එකක් JWKS එක ආයෙත් ගන්නවා.",
          ],
          [
            "පරණ public key එක තියාගන්න",
            "ටික කාලෙකට publish කරලා තියන්න ඕනේ (SHOULD), අඩුම ගානේ ඒකෙන් අත්සන් කරපු අන්තිම token එක expire වෙනකම්.",
          ],
          [
            "ආයෙ ආයෙ ගන්න එක සීමා කරන්න",
            "බොරු kid values නිසා API එක Shop Accounts ට දිගටම call කරන්න පුළුවන්, ඒ නිසා libraries එක පාරකින් පස්සේ ටිකක් ඉන්නවා.",
          ],
          [
            "හදිසියකදී",
            "private key එකක් leak වුණොත්, key එක එවෙලේම අයින් කරන්න: APIs වල caches අලුත් වුණ ගමන් ඒකෙන් අත්සන් කරපු හැම token එකක්ම නවතිනවා.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Key මාරුවක්, පැයෙන් පැය",
          rotation({
            before: "2026-12 එකෙන් අත්සන් කරනවා",
            publish: "මුලින්ම අලුත් key එක publish කරනවා",
            switched: "2027-01 එකෙන් අත්සන් කරනවා",
            expired: "අන්තිම 2026-12 token එක expire වෙනවා",
            remove: "පරණ key එක අයින් කරනවා",
          }),
        ),
      ],
    },
  ),

  "no-taking-back": step(
    "ආපහු ගන්න බැහැ",
    "Ana Shop Accounts එකෙන් sign out වෙනවා (“10:03 · sign out වුණා”). Price Tracker එකම token එක ආයෙත් යවනවා; ඒක හරියට අත්සන් කරලා, expire වෙලත් නැහැ, ඒ නිසා API එක පිළිගන්නවා (“10:05 · තාම වලංගුයි”). ඒක නවතින්නේ දහයයි දහයට විතරයි (“10:10 · expire වුණා”). එක විසඳුමක්: ප්‍රතික්ෂේප කරන්න ඕන tokens වල list එකක් API එක තියාගන්නවා (“denylist: jti 5f1c…”).",
    {
      body: [
        p(
          "Stamp එක ගහපු ticket එකක් එළියට ගියාම, office එකට ගිහින් ඒක ඉරන්න බැහැ. ඒකේ ගහලා තියෙන වෙලාව වෙනකම් ඒක වැඩ. ඒ නිසා office එක හදන්නේ විනාඩි දහයක් විතරක් වැඩ කරන tickets, ඔයාට ඕන වුණාම අලුත් එකක් ලැබෙනවා.",
        ),
      ],
      example: [p("Zoo එකේ day pass එකක් වගේ: ඔයා යන්නේ නැහැ කියලා හිතුවත් ඒක මුළු දවසම වැඩ.")],
    },
    {
      body: [
        list(
          [
            "Call එකක් නැහැ කියන්නේ ආරංචියක් නැහැ",
            "API එක කවදාවත් Shop Accounts ගෙන් අහන්නේ නැහැ, ඒ නිසා Ana sign out වුණාද, password එක මාරු කළාද, අයිතිවාසිකම් නැති වුණාද කියලා ඒකට දැනගන්න බැහැ.",
          ],
          [
            "ප්‍රධාන විසඳුම කෙටි ආයු කාලය",
            "servers කෙටි කාලෙකට වලංගු tokens දෙන්න ඕනේ (SHOULD) (OAuth 2.1 §7.1.3.5), අලුත් ඒවා ගන්න refresh token එකක් එක්ක (ඒකටම module එකක්).",
          ],
          [
            "Denylist එකක්",
            "jti values වල list එකක්, හැම token එකකම exp එක වෙනකම් විතරක් තියාගෙන, එවෙලේම revoke කරන්න පුළුවන්, හැබැයි හැම request එකකටම lookup එකක් ආයෙත් එනවා.",
          ],
          [
            "නැත්නම් JWT එකක් පාවිච්චි කරන්න එපා",
            "එවෙලේම sign out වෙන්න ඕනේ නම්, තියෙන්නේ එක server එකක් නම්, session cookie එකක් නැත්නම් opaque token එකක් ලේසියි. JWTs වලින් වාසි වෙන්නේ services ගොඩක් තනියම tokens check කරනවා නම්.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "API එකට කවදාවත් ආරංචි නොවෙන sign-out එකක්",
          afterSignOut({
            issued: "token එක දුන්නා, exp 10:10",
            signedOut: "Ana Shop Accounts එකෙන් sign out වෙනවා",
            accepted: "(API එකට කවුරුත් කිව්වේ නැහැ)",
            expired: "invalid_token (expire වුණා)",
          }),
        ),
      ],
    },
  ),

  // ----- Scenario: alg: none -----------------------------------------------------------------------
  "checks-itself": step(
    "තමන්වම check කරගන්න token එක",
    "Orders API එකේ මේ version එක token එකෙන් alg කියවලා ඒක කියන දේ කරනවා. Attacker කෙනෙක් තමන්ගේම token එකක් ලියනවා: “alg: none” තියෙන header එකක්, “sub 24400320 · orders:write” කියන payload එකක්, “හිස්” signature එකක්. API එක check එක මඟ ඇරලා එයාට order එකක් cancel කරන්න දෙනවා (“check නැහැ · 200 OK”).",
    {
      body: [
        p("Ticket එකේ තියෙනවා “කරුණාකරලා මගේ stamp එක බලන්න එපා” කියලා, දොර ළඟ හිටපු කෙනා බැලුවේ නැහැ."),
      ],
      example: [p("“මාව check කරන්න ඕනේ නැහැ” කියලා ලියපු visitor badge එකක් වගේ.")],
    },
    {
      body: [
        list(
          ["Header එක ලියන්නේ token එක හදපු කෙනා", "ඒ නිසා check කරන විදිහ තෝරන්න ඒක විශ්වාස කරන්න බැහැ."],
          [
            "නීති",
            "implementations අත්සන් නොකරපු tokens default විදිහට පිළිගන්නම බැහැ (MUST NOT) (RFC 7518 §3.6), alg: none තියෙන access token එකක් API එක ප්‍රතික්ෂේප කරන්නම ඕනේ (MUST) (RFC 9068 §4).",
          ],
          [
            "මේ වගේම තව එකක් (RFC 8725 §2.1)",
            "RS256 කියන එක HS256 කරනවා, එතකොට public key එක secret එක විදිහට පාවිච්චි වෙනවා.",
          ],
          [
            "එක විසඳුමකින් දෙකම හරි (§3.1)",
            "පිළිගන්න algorithms API එක list කරනවා, හැම key එකක්ම වැඩ කරන්නේ එකක් එක්ක විතරයි.",
          ],
        ),
      ],
      example: [code("text", "Check කරන විදිහ තෝරන්නේ කවුද?", exampleCode.algNone)],
    },
  ),

  // ----- Scenario: අනුමාන කරන්න පුළුවන් secret එකක් ------------------------------------------------
  "cracked-at-home": step(
    "ගෙදර ඉඳන් හොයාගන්නවා",
    "කඩේ මේ version එක අත්සන් කරන්නේ HS256 සහ කෙටි secret එකකින්. Attacker කියන්නේ තමන්ගේම ඇත්ත token එකක් තියෙන සාමාන්‍ය customer කෙනෙක්. එයා ගෙදර ඉඳන්, කාටවත් call කරන්නේ නැතුව, එකම signature එක හැදෙනකම් secrets try කරනවා (“secret හම්බවුණා: shop2026”). එයා Ana විදිහට token එකක් අත්සන් කරනවා (“sub 24400320”, “signature ✓”), API එක ඒක පිළිගන්නවා (“වෙනස පේන්නේ නැහැ · 200 OK”).",
    {
      body: [
        p(
          "Office එකේ stamp එක තරුවක් කපපු අල ගෙඩියක්. ගෙදර හිටපු කෙනෙක් තමන්ගේ ticket එක දිහා බලලා ඒ වගේම අල ගෙඩියක් කපාගත්තා.",
        ),
      ],
      example: [p("ගෙදර අරන් ගිහින් හැම අංකයක්ම try කරන්න පුළුවන් ඉබ්බෙක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "අනුමාන test කරන්න එක token එකක් ඇති",
            "offline, rate limit එකක් නැතුව, logs වල මුකුත් නැතුව (RFC 8725 §2.2).",
          ],
          [
            "ඇත්ත key එකක් පාවිච්චි කරන්න",
            "මිනිහෙක්ට මතක තියාගන්න පුළුවන් passwords HS256 key එකක් විදිහට පාවිච්චි කරන්නම බැහැ (MUST NOT) (§3.5). ඒක random generator එකකින් ගත්තු, අඩුම ගානේ bits 256 ක් වෙන්න ඕනේ (MUST) (RFC 7518 §3.2).",
          ],
          ["නැත්නම් key pair එකක් පාවිච්චි කරන්න", "එතකොට අනුමාන කරන්න shared secret එකක් නැහැ."],
          ["Secret එකක් leak වුණොත්", "ඒක මාරු කරන්න: පරණ එකෙන් අත්සන් කරපු හැම token එකක්ම වැඩක් නැති වෙනවා."],
        ),
      ],
      example: [code("text", "දුර්වල secret එකකුයි, ශක්තිමත් එකකුයි", exampleCode.secret)],
    },
  ),
};
