import { code, leadInList as list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * OAuth 2.0 module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical terms stay
 * in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/oauth-2.md (approved 2026-12-06).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: ඇයි OAuth -------------------------------------------------------------------
  delegation: step(
    "Password නෙවෙයි, අවසරය භාර දෙන එක",
    "Price Tracker page එක කිසිම ඔප්පුවක් නැතුව ඔයාගේ orders Orders API එකෙන් ඉල්ලනවා: API එක 401 කියලා උත්තර දෙනවා (“401 · token එකක් නැහැ”). ඊට පස්සේ හැම කොටසක්ම ඒකේ role එක පෙන්නනවා: page එක (“client · orders:read ඕනේ”), Shop Accounts (“authorization server”) සහ Orders API එක (“resource server · ඔයාගේ orders”).",
    {
      body: [
        p(
          "Price Tracker ට ඔයාගේ කඩේ orders බලන්න ඕනේ. ඒකට ඔයාගේ කඩේ password එක ඉල්ලන්න පුළුවන්, හැබැයි එතකොට ඒකට ඔයාට පුළුවන් ඕනම දෙයක් කරන්න පුළුවන්, බඩු ගන්න, ඔයාගේ address එක වෙනස් කරන්න වගේ. ඒ වෙනුවට, කඩේ Price Tracker ට ඔයාගේ orders බලන්න විතරක් ඉඩ දෙන විශේෂ pass එකක් දෙනවා, ඔයාට ඕනම වෙලාවක ඒ pass එක ආපහු ගන්න පුළුවන්.",
        ),
      ],
      example: [
        p(
          "Valet key එකක් වගේ. ඒකෙන් car එක start කරලා දොර අරින්න පුළුවන්, හැබැයි boot එක නැත්නම් glovebox එක අරින්න බැහැ, ඒක ඔයාගේ ගෙදර යතුරත් නෙවෙයි.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "OAuth 2.0 කියන්නේ delegated authorization:",
            "client එකකට protected resource එකකට, ඒකේ අයිතිකාරයා වෙනුවෙන්, අයිතිකාරයාගේ credentials නැතුව, සීමිත access එකක් ලැබෙනවා. Passwords share කරන එකෙන් ආපහු ගන්න බැරි සම්පූර්ණ access එකක් ලැබෙනවා, users ලා වෙන sites වල passwords type කරන්නත් පුරුදු වෙනවා.",
          ],
          [
            "Roles හතර (RFC 6749 §1.1):",
            "resource owner (ඔයා), client (Price Tracker), authorization server (Shop Accounts: ඔයාව authenticate කරලා, consent අහලා, tokens දෙනවා) සහ resource server (Orders API: access tokens පිළිගන්නවා).",
          ],
          [
            "Scope",
            "එකෙන් ඉල්ලන දේට නමක් දෙනවා: orders:read, orders:write නෙවෙයි. RFC 9700 §2.3: tokens වල අවශ්‍ය අවමම privilege එක තියෙන්න ඕනේ (SHOULD).",
          ],
          [
            "OAuth කියන්නේ access ගැන, ඔයා කවුද කියන එක ගැන නෙවෙයි.",
            "ඒ උඩින් identity එකකින් login වෙන එක OpenID Connect (ඒකටම module එකක් තියෙනවා).",
          ],
          [
            "හැම app එකකටම ඒක ඕනේ නැහැ.",
            "RFC 10017 §7.1: එක domain එකක තියෙන first-party app එකකට බොහෝ විට සාමාන්‍ය session cookie එකක් ඇති; OAuth හැදුවේ third-party සහ federated access වලට.",
          ],
        ),
      ],
      example: [code("http", "Token එකක් නැති call එකක්", exampleCode.noToken)],
    },
  ),

  // ----- පරිච්ඡේදය 2: PKCE එක්ක authorization code ---------------------------------------------
  authorize: step(
    "Shop Accounts ට යනවා",
    "Page එක රහස් code_verifier එකක් හදලා, ඒක තියාගෙන, ඒක hash කරලා code_challenge එකක් හදනවා (“verifier ළඟ · challenge ගියා”). ඒක tab එක Shop Accounts ගේ /authorize එකට යවනවා. Shop Accounts redirect_uri එක හරියටම register කරලා තියෙනවා කියලා දකිනවා (“redirect_uri හරියටම ✓”), challenge එක request එකත් එක්ක තියාගන්නවා (“code_challenge තියාගත්තා”).",
    {
      body: [
        p(
          "Price Tracker pass එක ඉල්ලන්න ඔයාව කඩේම front desk එකට යවනවා. ඒක රහස් වචනයක් ලියලා තියාගෙන, desk එකට දෙන්නේ ඒකේ අවුල් කරපු version එකක් විතරයි. පස්සේ, ඇත්ත රහස් වචනය දන්න කෙනාට විතරයි pass එක ගන්න පුළුවන්.",
        ),
      ],
      example: [
        p(
          "ඉරපු ticket එකකින් භාගයක් ඔයා තියාගන්න cloakroom එකක් වගේ; ගැළපෙන භාගයට විතරයි coat එක ආපහු ලැබෙන්නේ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Authorization request එක (RFC 6749 §4.1.1, RFC 7636 §4.3)",
            "browser navigation එකක්, ඒ නිසා ඔයා login වෙන්නේ Shop Accounts ගේම page එකේ, කවදාවත් Price Tracker ගේ එකේ නෙවෙයි. ඒකේ response_type=code (token එකක් නෙවෙයි, code එකක්), client_id, redirect_uri, scope, state (මේ browser එකට බැඳුණු එක පාරක random value එකක්) සහ code_challenge_method=S256 එක්ක code_challenge එක තියෙනවා.",
          ],
          [
            "PKCE (RFC 7636):",
            "client එක අකුරු 43–128 ක random code_verifier එකක් හදලා (§4.1), challenge එක විදිහට BASE64URL(SHA256(ASCII(code_verifier))) යවනවා (§4.2). RFC 9700 §2.1.1: public clients PKCE පාවිච්චි කරන්නම ඕනේ (MUST), verifier එක එළිදරව් නොකරන එකම method එක S256; OAuth 2.1 plain අයින් කරනවා.",
          ],
          [
            "හරියටම ගැළපීම:",
            "RFC 9700 §2.1: authorization servers redirect URIs සසඳන්න ඕනේ හරියටම string match එකකින් (MUST) (native apps වල localhost ports හැර). Wildcards සහ prefixes නිසා attacker ගේ pages වලට codes leak වෙලා තියෙනවා.",
          ],
        ),
      ],
      example: [
        code("http", "ඇත්ත PKCE values එක්ක authorization request එක", exampleCode.authorize),
      ],
    },
  ),

  consent: step(
    "Login වෙලා ඔව් කියනවා",
    "Shop Accounts ඒකේ login page එක යවනවා. ඔයා login වෙලා “Price Tracker ට ඕනේ: ඔයාගේ orders කියවන්න” කියලා දකිනවා. ඔයා ඉඩ දෙනවා (“login ✓ · orders:read ට ඉඩ”).",
    {
      body: [
        p(
          "කඩේ front desk එකේදී ඔයා කවුද කියලා පෙන්නනවා. Desk එක අහනවා: “Price Tracker ට ඔයාගේ orders බලන්න ඕනේ. කමක් නැද්ද?” ඔයා ඔව් කියනවා. Price Tracker ඔයාගේ password එක දැක්කේම නැහැ.",
        ),
      ],
      example: [p("කඩේට සල්ලි ගන්න ඉඩ දෙන්න කලින් bank එක අහන්නේ ඔයාගෙන්, කඩෙන් නෙවෙයි.")],
    },
    {
      body: [
        list(
          [
            "Authentication වෙන්නේ authorization server එකේ විතරයි.",
            "කොහොමද (password, passkey, multi-factor) කියන එක Shop Accounts ගේ වැඩක්; client එක කවදාවත් credentials දකින්නේ නැහැ. Password grant එක නැති වුණේ ඒකයි (පියවර 8).",
          ],
          [
            "Consent",
            "එකේ client එකේ නමයි ඉල්ලපු scopes ටයි පෙන්නනවා. Server එකට ඉල්ලපු ඒවට වඩා අඩු scopes දෙන්න පුළුවන්; එතකොට token response එකේ දීපු scope එක තියෙනවා (RFC 6749 §5.1).",
          ],
          [
            "මතක තියාගත්තු consent:",
            "ගොඩක් servers එකම client එකටයි scopes වලටයි ඊළඟ පාර screen එක skip කරනවා, ඒ නිසා flow එක එක ඉක්මන් redirect එකකින් ඉවර වෙන්න පුළුවන්.",
          ],
        ),
      ],
      example: [code("text", "Consent screen එක", exampleCode.consent)],
    },
  ),

  callback: step(
    "Code එක ආපහු එනවා",
    "Shop Accounts tab එක code එකක් සහ එකම state එක එක්ක register කරපු redirect_uri එකට redirect කරනවා. Page එක state එක තමන් තියාගත්තු එකත් එක්ක සසඳනවා (“state ගැළපෙනවා ✓”), code එක තියාගන්නවා (“code · එක පාරයි, කෙටි කාලයයි”).",
    {
      body: [
        p(
          "Desk එක පොඩි claim ticket එකක් එක්ක ඔයාව ආපහු Price Tracker ට යවනවා. Price Tracker මුලින්ම ticket එක ආවේ තමන් පටන් ගත්තු visit එකෙන්ද, වෙන කෙනෙක්ගෙන් නෙවෙයිද කියලා check කරනවා. Ticket එක විතරක් තාම pass එක නෙවෙයි, ඒක ඉක්මනටම වැඩ නොකර නවතිනවා.",
        ),
      ],
      example: [p("අද රෑට විතරක්, ඔයාගේ භාගයත් එක්ක විතරක් වලංගු coat-check ticket එකක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "Authorization response එක (RFC 6749 §4.1.2)",
            "code එකයි වෙනස් නොවුණ state එකයි එක්ක හරියටම redirect_uri එකට යනවා.",
          ],
          [
            "Code එක කෙටි කාලෙකට, එක පාරකට විතරයි:",
            "ඒක ඉක්මනට expire වෙන්නම ඕනේ (MUST) (උපරිම විනාඩි 10 ක් RECOMMENDED), client එක ඒක දෙපාරක් පාවිච්චි කරන්න බැහැ (MUST NOT).",
          ],
          [
            "CSRF:",
            "attacker කෙනෙක් තමන්ගේ code එක ඔයාගේ session එකට දාන එක clients නවත්තන්නම ඕනේ (MUST) (RFC 9700 §2.1). Browser එකට බැඳුණු එක පාරක state එකකින් ඒක වෙනවා; server එක PKCE support කරනවා කියලා client එක තහවුරු කරගෙන නම් PKCE එකෙනුත් ඒක වෙනවා (§4.7.1). state තියාගන්න එක තාමත් සාමාන්‍යයි, app එකේ ආපහු යන්න ඕනේ තැනත් ඒකේ යවන්න පුළුවන්.",
          ],
          [
            "Code එක යන්නේ URL එකක,",
            "ඒ නිසයි ඒක තනියම වැඩක් නැත්තේ (scenario “හොරකම් කරපු authorization code එකක්”).",
          ],
        ),
      ],
      example: [code("http", "ආපහු redirect එක", exampleCode.callback)],
    },
  ),

  "token-exchange": step(
    "Code එක tokens වලට මාරු කරනවා",
    "Page එක code එකයි ඒකේ රහස් code_verifier එකයි එක්ක POST /token යවනවා. Shop Accounts verifier එක hash කරලා පියවර 2 එකේ challenge එකත් එක්ක සසඳනවා (“SHA-256(verifier) = challenge ✓”), ඊට පස්සේ tokens එක්ක උත්තර දෙනවා (“access මි. 10 · refresh පැ. 8”).",
    {
      body: [
        p(
          "Price Tracker claim ticket එකයි තියාගත්තු රහස් වචනයයි අරගෙන ආපහු desk එකට යනවා. Desk එක රහස් වචනය එකම විදිහට අවුල් කරලා, කලින් එකට ගැළපෙනවද බලනවා. ගැළපෙනවා, ඒ නිසා Price Tracker ට pass එක ලැබෙනවා, පස්සේ අලුත් pass එකක් ගන්න දෙවෙනි ticket එකකුත් එක්ක.",
        ),
      ],
      example: [
        p(
          "Parcel locker එකක් වගේ: text message එකෙන් මොන locker එකද කියනවා, හැබැයි ඒක අරින්නේ PIN එකෙන් විතරයි.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Token request එක (RFC 6749 §4.1.3, RFC 7636 §4.5)",
            "grant_type=authorization_code, code එක, client_id, redirect_uri (authorization request එකේ තිබ්බා නම් OAuth 2.0 වල ඕනේ; OAuth 2.1 ඒක අයින් කරනවා, §10.2) සහ code_verifier එක එක්ක back-channel POST එකක්.",
          ],
          [
            "Server එක check කරනවා",
            "BASE64URL-ENCODE(SHA256(ASCII(code_verifier))) == code_challenge; නැත්නම් ඒක invalid_grant කියලා උත්තර දෙන්නම ඕනේ (MUST) (RFC 7636 §4.6). Challenge එකක් නැති code එකකට verifier එකක් පිළිගන්නත් බැහැ (MUST NOT), ඒ නිසා PKCE off කරන්න බැහැ (RFC 9700 §4.8).",
          ],
          [
            "Public client එකකට",
            "(browser එකේ code) secret එකක් තියාගන්න බැහැ, ඒ නිසා ඒකට client authentication නැහැ; code එක ඒකට බඳින්නේ PKCE. Confidential client එකක් (පියවර 7 එකේ BFF එක වගේ server එකක්) තමන්වත් authenticate කරනවා.",
          ],
          [
            "Response එක (RFC 6749 §5.1):",
            "access_token, token_type (Bearer), expires_in, සහ ඕනේ නම් refresh_token සහ scope. ඒක Cache-Control: no-store එක්ක යවනවා.",
          ],
        ),
      ],
      example: [code("http", "Token request එකයි response එකයි", exampleCode.token)],
    },
  ),

  "call-api": step(
    "Token එකෙන් API එකට call කරනවා",
    "Page එක Authorization: Bearer at_8Qm… එක්ක GET /orders call කරනවා. Orders API එක token එක check කරනවා: expire වෙලා නැහැ, මේ API එකට හදපු එකක්, orders:read scope එක තියෙනවා (“orders:read · audience ✓”). ඒක ඔයාගේ orders එක්ක උත්තර දෙනවා.",
    {
      body: [
        p(
          "Price Tracker pass එක orders counter එකේ පෙන්නනවා. Counter එක pass එක ඇත්තද, තාම වලංගුද, මේ counter එකටම හදපු එකක්ද, orders බලන්න ඉඩ දෙනවද කියලා check කරනවා. ඔව්, ඒ නිසා Price Tracker ට ඔයාගේ order list එක ලැබෙනවා. ඒකට තාමත් මුකුත් ගන්න බැහැ.",
        ),
      ],
      example: [
        p("Festival එකක wristband එකකින් යන්න පුළුවන් ඒකට අදාළ area එකට විතරයි, ඒකත් expire වෙනකම් විතරයි."),
      ],
    },
    {
      body: [
        list(
          [
            "Bearer tokens",
            "යන්නේ Authorization header එකේ (RFC 6750 §2.1). ඒක අතේ තියෙන ඕනම කෙනෙක්ට ඒක පාවිච්චි කරන්න පුළුවන්, ඒ නිසා ඒක රහසිගතව තියාගන්න ඕනේ. ඒවා page URLs වල යවන්න හොඳ නැහැ (SHOULD NOT) (§5.3), OAuth 2.1 query-string option එකම අයින් කරනවා.",
          ],
          [
            "Resource server එක check කරන්නම ඕනේ (MUST)",
            "token එක expire වෙලා නැද්ද, මේ resource එකට හරි scope එක එක්කද දුන්නේ කියලා (OAuth 2.1 §5.2). ඒක check කරන්නේ authorization server එකෙන් අහලා (introspection, RFC 7662), නැත්නම් JWT වගේ signed, self-contained token එකක් verify කරලා (RFC 9068; JWT ඇතුළත ඒකටම module එකක්).",
          ],
          [
            "Audience:",
            "RFC 9700 §2.3: tokens එක API එකකට සීමා කරන්න ඕනේ (SHOULD), API එක තමන්ට හදපු නැති tokens ප්‍රතික්ෂේප කරන්නම ඕනේ (MUST), ඒ නිසා වෙන API එකකින් leak වුණ token එකක් මෙතන replay කරන්න බැහැ.",
          ],
          [
            "Errors (RFC 6750 §3.1):",
            "invalid_token → 401 (expire වෙලා, revoke කරලා, නරක), insufficient_scope → 403.",
          ],
          [
            "Sender-constrained tokens",
            "(DPoP, mutual TLS) token එකක් client ළඟ තියෙන key එකකට බඳිනවා, ඒ නිසා හොරකම් කරපු එකක් වැඩක් නැහැ; RFC 9700 §2.2.1 කියනවා ඒවා පාවිච්චි කරන්න ඕනේ කියලා (SHOULD) (ඒකටම topic එකක්).",
          ],
        ),
      ],
      example: [code("http", "API call එක", exampleCode.api)],
    },
  ),

  // ----- පරිච්ඡේදය 3: Browser එක ඇතුළේ ----------------------------------------------------------
  "where-tokens-live": step(
    "Tokens තියෙන්නේ කොහෙද",
    "Price Tracker තමන්ගේම domain එකේ BFF එකක් එකතු කරනවා. BFF එක confidential client එකක් විදිහට code flow එක run කරනවා: ඒක තමන්ගේම client secret එකයි PKCE එකයි එක්ක Shop Accounts එකේ code එක මාරු කරලා, tokens තියාගන්නවා (“tokens මෙතන තියාගන්නවා”). Page එකට ලැබෙන්නේ session cookie එකක් විතරයි (“HttpOnly cookie එකක් විතරයි”). Page එකට orders ඕනේ වුණාම, ඒක cookie එකත් එක්ක BFF එකට call කරනවා; BFF එක access token එක දාලා call එක Orders API එකට forward කරනවා.",
    {
      body: [
        p(
          "Pickpocket කෙනෙක්ට ගන්න පුළුවන් සාක්කුවේ pass එක තියාගන්නේ නැතුව, Price Tracker ඒක ගෙදර තමන්ගේම මුරකාරයා ළඟ තියනවා. Page එකට ලැබෙන්නේ මුරකාරයා අඳුනගන්න wristband එකක් විතරයි. Page එකට ඔයාගේ orders ඕනේ වුණාම, ඒක මුරකාරයාගෙන් අහනවා, මුරකාරයා pass එක පෙන්නනවා.",
        ),
      ],
      example: [p("Hotel එකක් ඔයාගේ passport එක safe එකේ තියලා ඒ වෙනුවට room card එකක් දෙනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "RFC 10017 §6 patterns තුනක් ආරක්ෂාව අඩු වෙන පිළිවෙළට පෙළගස්වනවා:",
            "1. Backend for Frontend (BFF): backend එකක් confidential client එක වෙලා, tokens තියාගෙන, හැම API call එකක්ම forward කරනවා; browser එක කවදාවත් token එකක් දකින්නේ නැහැ. 2. Token-mediating backend: backend එකක් tokens අරගෙන access token එක browser එකට දෙනවා, browser එක APIs වලට කෙලින්ම call කරනවා. 3. Browser-based client: හැමදේම වෙන්නේ browser එකේ (2 වෙනි පරිච්ඡේදය).",
          ],
          [
            "BFF එකේ cookie එක (§6.1.3.2):",
            "Secure සහ HttpOnly set කරන්නම ඕනේ (MUST); SameSite=Strict, Path=/ සහ __Host-Http- නමක් තියෙන්න ඕනේ (SHOULD). HttpOnly කියන්නේ inject කරපු එකක් ඇතුළුව කිසිම script එකකට ඒක කියවන්න බැහැ කියන එක.",
          ],
          [
            "ඒක නවත්තන්නේ නැති දේ:",
            "page එක open කරලා තියෙද්දී inject කරපු script එකකට page එක හරහා requests යවන්න තාමත් පුළුවන්, BFF එක ඒවාටත් token එක දානවා (§5.1.4). ඒකට tokens අරගෙන ගිහින් පස්සේ වෙන තැනක ඉඳන් පාවිච්චි කරන්න බැහැ.",
          ],
          [
            "එකම නම, වෙනස් වැඩේ:",
            "Backend for Frontend module එකේ BFF එක එක front end එකකට data හැඩගස්වනවා; මේ BFF එක තියෙන්නේ OAuth tokens තියාගන්න. එක backend එකකට දෙකම කරන්න පුළුවන්.",
          ],
          [
            "OpenID Connect",
            "මේ උඩින් ගැළපෙනවා: scope=openid එක්ක BFF එකට කවුද login වුණේ කියලා කියන ID token එකකුත් ලැබෙනවා (§6.1.2.4; ඒකටම module එකක්). මේ පියවර browser එක හරහා යන redirects පෙන්නන්නේ නැහැ: ඒවා 2 වෙනි පරිච්ඡේදයේ වගේමයි, දැන් ඉවර වෙන්නේ BFF එකේ.",
          ],
        ),
      ],
      example: [code("http", "Session cookie එක, ඊට පස්සේ BFF එක හරහා call එකක්", exampleCode.bff)],
    },
  ),

  refresh: step(
    "Expire වෙන එකයි refresh කරන එකයි",
    "විනාඩි දහයකට පස්සේ access token එක expire වෙලා: Orders API එක 401 කියනවා (“401 · invalid_token (expire)”). BFF එක refresh token එක Shop Accounts ට යවලා අලුත් access token එකකුයි අලුත් refresh token එකකුයි ගන්නවා; පරණ එක දැන් ඉවරයි (“rt_1 ඉවරයි → rt_2 ආවා”). ආයෙත් කරපු call එක සාර්ථකයි. Shop Accounts සීමාව පෙන්නනවා (“refresh පැය 8 න් ඉවරයි”).",
    {
      body: [
        p(
          "Pass එක වැඩ කරන්නේ ටික වෙලාවකට විතරයි, ඒ නිසා හොරකම් කරපු එකකින් ලොකු වැඩක් නැහැ. ඒක ඉවර වුණාම, මුරකාරයා දෙවෙනි ticket එකෙන් අලුත් pass එකක් ගන්නවා, අලුත් ticket එකකුත් ගන්නවා, මොකද හැම ticket එකක්ම වැඩ කරන්නේ එක පාරයි. මුළු දවසකට පස්සේ, tickets පවා නවතිනවා, ඔයාගෙන් ආයෙත් අහනවා.",
        ),
      ],
      example: [
        p(
          "Pool එකේ දවසේ ticket එකක් වගේ: හැම පාරම අලුත් stamp එකක් එක්ක ඇතුළට එළියට යන්න පුළුවන්, හැබැයි වහන වෙලාවට ඒක ඉවරයි.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Refresh කරන එක (RFC 6749 §6):",
            "token endpoint එකේ grant_type=refresh_token. BFF එක confidential client එකක්, ඒ නිසා ඒක තමන්වත් authenticate කරනවා (RFC 10017 §6.1.2.2).",
          ],
          [
            "Public clients ට තව දේවල් ඕනේ,",
            "මොකද ඒවායේ refresh tokens script එකකට හොරකම් කරන්න පුළුවන් bearer tokens. Authorization server එක (RFC 9700 §2.2.2, RFC 10017 §6.3.2.3) හැම පාවිච්චියකදීම refresh tokens rotate කරන්න, නැත්නම් sender-constrain කරන්න ඕනේ (MUST); rotation එක්ක, attacker සහ app එක දෙන්නම එකම token එක පාවිච්චි කළොත්, server එක ඒ නැවත පාවිච්චිය දැකලා මුළු chain එකම revoke කරනවා (RFC 9700 §4.14.2).",
          ],
          [
            "උපරිම ආයු කාලයක්:",
            "server එක එකක් set කරන්නම ඕනේ (MUST) (නැත්නම් idle expiry එකක්), rotation එකට ඒක දික් කරන්න දෙන්න බැහැ (MUST NOT). විනාඩි 10 access tokens සහ පැය 8 refresh token එකක් එක්ක, දෙවෙනි refresh token එක පැය 7 විනාඩි 50 යි, පැය 8 කට පස්සේ user ආයෙත් login වෙනවා.",
          ],
          [
            "නැති වුණ දේවල්:",
            "implicit grant එක (tokens කෙලින්ම redirect URL එකේ) පාවිච්චි කරන්න හොඳ නැහැ (SHOULD NOT), password grant එක පාවිච්චි කරන්නම බැහැ (MUST NOT) (RFC 9700 §2.1.2, §2.4); OAuth 2.1 දෙකම අයින් කරලා PKCE default කරනවා (§10).",
          ],
        ),
      ],
      example: [code("http", "Rotation එක්ක refresh එකක්", exampleCode.refresh)],
    },
  ),

  // ----- Scenario: හොරකම් කරපු authorization code එකක් ------------------------------------------
  "code-without-verifier": step(
    "Verifier එක නැතුව redeem කරනවා",
    "පියවර 4 එකේ code එක leak වෙනවා: ඒක URL එකක තියෙන නිසා browser history, log එකක් නැත්නම් Referer header එකකින් ඒක එළියට යන්න පුළුවන් (“code එක leak වුණා”). Attacker ගේ server එක Price Tracker ගේ public client_id එකත් එක්ක ඒක POST /token එකට යවනවා, හැබැයි page එකෙන් කවදාවත් එළියට නොගිය code_verifier එක නැතුව. Shop Accounts ප්‍රතික්ෂේප කරනවා (“verifier නැහැ · invalid_grant”).",
    {
      body: [
        p(
          "කවුරුහරි claim ticket එක අහුලගෙන pass එක ගන්න හදනවා. Desk එක රහස් වචනය අහනවා. එයා ඒක දන්නේ නැහැ, ඒ නිසා එයාට මුකුත් ලැබෙන්නේ නැහැ.",
        ),
      ],
      example: [p("කෙනෙක්ගේ parcel-locker number එක හම්බවුණාට PIN එක නැතුව වැඩක් නැහැ.")],
    },
    {
      body: [
        list(
          [
            "Public client එකකට secret එකක් නැහැ,",
            "ඒ නිසා PKCE නැතුව leak වුණ code එකක් tokens ගන්න ඇති (RFC 9700 §4.5).",
          ],
          [
            "පියවර 2 එකේ challenge එක",
            "code එක verifier එක තියෙන කෙනාට බඳිනවා; server එක ඒක ඉල්ලන්නම ඕනේ (MUST) (RFC 9700 §2.1.1), invalid_grant එක්ක 400 කියලා උත්තර දෙනවා (RFC 7636 §4.6, RFC 6749 §5.2).",
          ],
          [
            "Codes leak වෙන විදිහ:",
            "RFC 9700 §4.2–4.3 Referer headers සහ browser history ගැන කියනවා.",
          ],
        ),
      ],
      example: [code("http", "Attacker ගේ token request එක", exampleCode.stolenCode)],
    },
  ),

  // ----- Scenario: localStorage එකේ token එකට XSS හම්බවෙනවා -------------------------------------
  "token-exfiltrated": step(
    "Token එක browser එකෙන් එළියට යනවා",
    "Price Tracker ගේ browser-based version එකක් tokens localStorage එකේ තියනවා. Inject කරපු script එකක් page එකේ run වෙනවා (“script එක localStorage කියෙව්වා”), access සහ refresh tokens attacker ගේ server එකට යවනවා, ඒක ඒවායින් Orders API එකට call කරලා ඔයාගේ orders ගන්නවා (“හොර token · 200 OK”). ඒ Price Tracker නෙවෙයි කියලා API එකට කියන්න බැහැ.",
    {
      body: [
        p(
          "Pass එක තිබ්බේ page එකේ සාක්කුවේ, pickpocket කෙනෙක් page එකට ඇතුළු වුණා. දැන් හොරා pass එක තමන්ගේම ගෙදර ඉඳන් පාවිච්චි කරනවා, ticket එකෙන් ඒක දිගටම අලුත් කරනවා.",
        ),
      ],
      example: [p("ගෙදර යතුර පාපිස්නාව යට තියනවා වගේ: එතන බලන ඕනම කෙනෙක්ට ඒක copy කරන්න පුළුවන්.")],
    },
    {
      body: [
        list(
          [
            "Inject කරපු script එකකට app එකේම code එකට තියෙන අයිතිම තියෙනවා,",
            "origin එකේ ඕනම script එකකට localStorage කියවන්න පුළුවන් (RFC 10017 §5, §8.5).",
          ],
          [
            "හොරකම් කරපු refresh token එකක්",
            "expire වෙනකම්, නැත්නම් server එක නැවත පාවිච්චිය අල්ලගන්නකම් වැඩ කරනවා (§5.2.1).",
          ],
          [
            "BFF එක එක්ක",
            "browser එකේ ගන්න token එකක් නැහැ. Page එක open කරලා තියෙද්දී script එකට page එක හරහා BFF එකට call කරන්න තාමත් පුළුවන් (§5.1.4), ඒ නිසා XSS වළක්වන එක (output encoding, CSP) තාමත් වැදගත්.",
          ],
        ),
      ],
      example: [code("text", "තියලා, ඊට පස්සේ හොරකම් කරලා", exampleCode.xss)],
    },
  ),
};
