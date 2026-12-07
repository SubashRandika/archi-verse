import { code, leadInList as list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode, tokenChecks, twoTokens } from "./shared";

/**
 * OpenID Connect module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical terms
 * stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/openid-connect.md (approved 2026-12-07).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: Sign in වුණේ කවුද? ----------------------------------------------------------
  "what-and-who": step(
    "OAuth වලින් “මොනවද”, OIDC වලින් “කවුද”",
    "Ana Price Tracker open කරනවා, server එක දන්නේ නැහැ මේ කවුද කියලා (“sign in ද? කවුද?”). OAuth 2.0 module එකේ access token එකකින් ඒකට Orders API එකට call කරන්න පුළුවන් (“access token · මේ API එකට”), හැබැයි page එකේ ඉන්නේ කවුද කියලා ඒ token එකෙන් කියන්නේ නැහැ. ඊට පස්සේ OpenID Connect roles දෙක පේනවා: Shop Accounts (“OpenID Provider · කවුද කියනවා”) සහ server එක (“Relying Party · කවුද අහනවා”).",
    {
      body: [
        p(
          "Price Tracker ට දැනටමත් orders බලන්න පුළුවන්, හැබැයි ඔයා කවුද කියලා ඒක දන්නේ නැහැ. Locker එකක යතුරකින් කියන්නේ නැහැ ඒක කාගේ අතේද තියෙන්නේ කියලා. ඒ නිසා කඩේ front desk එක Price Tracker ට අත්සන් කරපු name card එකකුත් දෙනවා: “මේ Ana. එයා කවුද කියලා දැන් මට පෙන්නුවා.”",
        ),
      ],
      example: [
        p(
          "Hotel room card එකකින් දොරවල් ඇරෙනවා, හැබැයි නැවතිලා ඉන්නේ කවුද කියලා තියෙන්නේ reception එකේ guest list එකේ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "OpenID Connect කියන්නේ OAuth 2.0 උඩින් තියෙන identity layer එකක් (Core §1.3):",
            "Relying Party එක (RP, client එක) user ව authenticate කරන්න කියලා OpenID Provider ගෙන් (OP, authorization server එක) ඉල්ලනවා. ඒ sign-in එක ගැන claims තියෙන ID token එකක් ලැබෙනවා, බොහෝ විට access token එකකුත් එක්ක.",
          ],
          [
            "ඒක ඉල්ලන්නේ scope=openid එකෙන්:",
            "OpenID Connect requests වල ඒක තියෙන්නම ඕනේ (MUST) (§3.1.2.1).",
          ],
          [
            "Access token එකක් කියන්නේ sign-in එකක් නෙවෙයි.",
            "ඒක හදලා තියෙන්නේ API එකකට, user කවුද කියලා ඒකේ නැති වෙන්න පුළුවන්, වෙන app එකකට දීපු එකක් වෙන්නත් පුළුවන්. “මට token එකක් ලැබුණා” කියන එක “user login වුණා” කියලා හිතන එක තමයි OpenID Connect හදන පරණ OAuth වැරැද්ද.",
          ],
          [
            "හැම වෙලේම ඕනේ නැහැ:",
            "RFC 10017 §7.1: first-party app එකකට OpenID Connect වලින් sign in වෙලා, ඊට පස්සේ සාමාන්‍ය session cookie එකක් පාවිච්චි කරන්න පුළුවන්, තමන්ගේම front end එකයි back end එකයි අතර access tokens නැතුව.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Tokens දෙකක්, වැඩ දෙකක්",
          twoTokens({ access: "(කරන්න පුළුවන් දේ)", id: "(sign in වුණේ කවුද, කවදද)" }),
        ),
      ],
    },
  ),

  discovery: step(
    "Discovery",
    "Price Tracker ගේ server එක Shop Accounts ගේ configuration එක /.well-known/openid-configuration එකෙන් ගන්නවා; Shop Accounts ඒකේ නම පෙන්නනවා (“issuer: accounts.shop.example”). ඊට පස්සේ server එක jwks_uri එකෙන් public keys අරගෙන දෙකම තියාගන්නවා (“endpoints + keys තියාගත්තා”).",
    {
      body: [
        p(
          "කවුරුත් sign in වෙන්න කලින්, Price Tracker front desk එකේ notice board එක කියවනවා: login වෙන්න කට්ටිය යවන්නේ කොහෙටද, tickets මාරු කරන්නේ කොහෙද, desk එකේ stamp එක මොන වගේද කියලා. එතකොට පස්සේ බොරු name cards අඳුනගන්න පුළුවන්.",
        ),
      ],
      example: [
        p(
          "Email එකක තියෙන number එකක් විශ්වාස කරන්නේ නැතුව, bank එකේ ඇත්ත website එකෙන් phone number එක බලනවා වගේ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Configuration එක",
            "තියෙන්නේ issuer URL එක + /.well-known/openid-configuration වල (Discovery §4). ඒකේ issuer, authorization_endpoint, token_endpoint, userinfo_endpoint, jwks_uri, සහ support කරන scopes සහ algorithms තියෙනවා (§3).",
          ],
          [
            "ඒකේ issuer එක හරියටම එකම වෙන්න ඕනේ (MUST)",
            "ඒක ගත්තු URL එකටයි, හැම ID token එකකම iss එකටයි (§4.3).",
          ],
          [
            "jwks_uri",
            "එකෙන් provider ගේ public signing keys එනවා (JWK Set එකක්), හැම එකකටම kid එකක් එක්ක. Providers ලා keys මාරු කරනවා; clients ඒ set එක cache කරගෙන, තමන් නොදන්න kid එකක් token එකක තිබ්බොත් ආයෙත් ගන්නවා.",
          ],
          [
            "Libraries ඔයා වෙනුවෙන් මේක කරනවා",
            "(openid-client, Spring Security, ASP.NET Core): ඔයා issuer URL එක දෙනවා, ඉතුරු ටික ඒවා කියවගන්නවා.",
          ],
        ),
      ],
      example: [code("http", "Shop Accounts ගේ configuration එක", exampleCode.discovery)],
    },
  ),

  // ----- පරිච්ඡේදය 2: Sign in වෙනවා ----------------------------------------------------------------
  "auth-request": step(
    "Authentication request එක",
    "Ana “Sign in with Shop Accounts” click කරනවා. Server එක nonce එකක්, state එකක් සහ PKCE verifier එකක් හදලා, එයාගේ browser එකට අදාළව තියාගන්නවා (“nonce + state තියාගත්තා”), tab එක scope=openid profile email එක්ක /authorize එකට redirect කරනවා. එයා login වෙලා ඉඩ දෙනවා (“login ✓ · profile, email ට ඉඩ”).",
    {
      body: [
        p(
          "Price Tracker ඔයාව note එකක් එක්ක front desk එකට යවනවා: “මේ කවුද, එයාගේ නමයි email එකයි මොනවද කියලා මට කියන්න.” ඒ note එකේ රහස් අංකයකුත් ලියලා ඒක මතක තියාගන්නවා. එතකොට පස්සේ දැනගන්න පුළුවන් name card එක හැදුවේ මේ visit එකටමද කියලා.",
        ),
      ],
      example: [p("අංකයක් තියෙන cloakroom tag එකක් වගේ: ආපහු ලැබෙන coat එකේ ඔයාගේ අංකය තියෙන්න ඕනේ.")],
    },
    {
      body: [
        list(
          [
            "OAuth වල authorization code flow එකමයි (Core §3.1.2.1),",
            "scope එකට openid එකතු වෙනවා. profile සහ email වලින් ඒ claims ඉල්ලනවා (§5.4).",
          ],
          [
            "nonce (§2, §15.5.2):",
            "browser session එකට බැඳුණු random value එකක්, උදාහරණයක් විදිහට HttpOnly cookie එකක තියෙන value එකක hash එක. Provider ඒක ID token එකට copy කරනවා, RP එක ඒක check කරනවා, ඒ නිසා වෙන sign-in එකක token එකක් replay කරන්න බැහැ. CSRF වලිනුත් ආරක්ෂා කරනවා (RFC 9700 §2.1).",
          ],
          [
            "state සහ PKCE",
            "වැඩ කරන්නේ OAuth 2.0 module එකේ වගේමයි; RFC 9700 §2.1.1 confidential clients වලටත් PKCE නිර්දේශ කරනවා.",
          ],
          [
            "ප්‍රයෝජනවත් තව දේවල්:",
            "prompt=login (ආයෙත් login වෙන්න), prompt=none (screens නැහැ: දැනටමත් sign in වෙලා නැත්නම් fail වෙනවා) සහ max_age (login එක කොච්චර පරණ වෙන්න පුළුවන්ද; එතකොට auth_time එක ID token එකේ එනවා).",
          ],
        ),
      ],
      example: [code("http", "Authentication request එක", exampleCode.authorize)],
    },
  ),

  "code-for-tokens": step(
    "Code එක tokens වලට",
    "Shop Accounts tab එක code එකක් එක්ක ආපහු /auth/callback එකට redirect කරනවා. Server එක state එක check කරනවා (“state ✓”), ඊට පස්සේ client secret එකයි PKCE verifier එකයි එක්ක /token එකේ code එක මාරු කරනවා. උත්තරේ දැන් access token එක ළඟ ID token එකකුත් තියෙනවා (“id_token + access_token”).",
    {
      body: [
        p(
          "ඔයා claim ticket එකක් එක්ක ආපහු එනවා. Price Tracker ඒක desk එකට ගෙනියනවා, මේ පාර දේවල් දෙකක් ලැබෙනවා: pass එක, සහ අත්සන් කරපු name card එක.",
        ),
      ],
      example: [
        p(
          "Conference එකක desk එකෙන් ඔයාගේ නම තියෙන badge එකකුයි, workshops වලට ticket එකකුයි දෙකම ලැබෙනවා වගේ.",
        ),
      ],
    },
    {
      body: [
        list(
          ["Token request එක", "OAuth එකේ එකමයි (RFC 6749 §4.1.3), client authentication එක්ක."],
          ["Token response එකට", "id_token එකතු වෙනවා (Core §3.1.3.3), provider අත්සන් කරපු JWT එකක්."],
          [
            "ID token එක RP එකට විතරයි:",
            "ඒකේ aud එක RP එකේ client_id එක. ඒක APIs වලට යවන්නේ නැහැ (scenario “ID token එක API එකට යවනවා”).",
          ],
          [
            "ඒකේ exp එක session එකේ අවසානය නෙවෙයි (§2):",
            "sign in වෙන්න ඒ token එක කොච්චර වෙලා පිළිගන්නවද කියන එක විතරයි ඒකෙන් සීමා වෙන්නේ. RP එක තමන්ගේම session එකක් තියාගන්නවා (පියවර 7).",
          ],
        ),
      ],
      example: [code("http", "Token response එක", exampleCode.tokens)],
    },
  ),

  validate: step(
    "ID token එක validate කරනවා",
    "Server එක දැන් ලැබුණු ID token එක එක rule එක ගානේ check කරනවා: “iss ✓ · aud ✓”, ඊට පස්සේ “exp ✓ · nonce ✓”, ඊට පස්සේ “signature ✓ (kid 2026-11)”. ඔක්කොම හරි, ඒ නිසා sign in වුණේ කවුද කියලා server එක දන්නවා (“ID token හරි · sub 24400320”).",
    {
      body: [
        p(
          "Name card එක විශ්වාස කරන්න කලින් Price Tracker ඒක check කරනවා: හැදුවේ හරි desk එකද, Price Tracker ටමද හැදුවේ, පරණ වැඩිද, note එකේ රහස් අංකය තියෙනවද, desk එකේ ඇත්ත stamp එක ගහලද කියලා. ඊට පස්සේ විතරයි ඒ ඔයා කියලා විශ්වාස කරන්නේ.",
        ),
      ],
      example: [p("කඩයක් නෝට්ටුවක් ගන්න කලින් ඒකේ watermark එක බලනවා වගේ.")],
    },
    {
      body: [
        list(
          ["iss", "Discovery එකේ issuer එකට හරියටම ගැළපෙන්න ඕනේ (MUST) (Core §3.1.3.7)."],
          [
            "aud",
            "එකේ RP එකේ client_id එක තියෙන්නම ඕනේ (MUST); RP එක විශ්වාස නොකරන වෙනත් audiences තියෙන token එකක් ප්‍රතික්ෂේප කරන්නම ඕනේ (MUST).",
          ],
          [
            "exp:",
            "දැන් වෙලාව ඊට කලින් වෙන්න ඕනේ (MUST). ඔරලෝසු වල වෙනස්කම් වලට විනාඩි කීපයක ඉඩක් දෙන්න පුළුවන් (§2).",
          ],
          ["nonce:", "එකක් යැව්වා නම්, ඒක තියෙන්නම ඕනේ, ඒකම වෙන්නත් ඕනේ (MUST)."],
          [
            "Signature එක",
            "check කරන්නේ issuer ගේ JWKS එකේ kid එක ගැළපෙන key එකෙන්. පොඩි දෙයක්: token endpoint එකෙන් TLS හරහා කෙලින්ම ලැබුණු ID token එකක් මේ check එක නැතුව විශ්වාස කරන්න පුළුවන් (MAY); අනිත් ඕනම එකක් check කරන්නම ඕනේ (MUST), libraries සාමාන්‍යයෙන් හැම එකක්ම check කරනවා.",
          ],
          [
            "auth_time සහ acr",
            "වලින් user login වුණේ කවදද, කොහොමද කියලා කියනවා, අලුත් නැත්නම් ශක්තිමත් login එකක් ඕන apps වලට.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Checks ටික, claim එකින් එක",
          tokenChecks({
            key: "/jwks එකේ key 2026-11",
            issuer: "Discovery එකේ issuer",
            client: "අපේ client_id",
            now: "දැන් (10:00 UTC)",
            nonce: "අපි යැව්ව එක",
            user: "මේ තමයි user",
          }),
        ),
      ],
    },
  ),

  userinfo: step(
    "UserInfo",
    "Server එක access token එක එක්ක GET /userinfo call කරනවා. Shop Accounts Ana ගේ විස්තර එක්ක උත්තර දෙනවා, server එක ඒවායේ sub එක ID token එකේ එකමද කියලා check කරනවා (“sub ගැළපෙනවා ✓ · Ana Perera”).",
    {
      body: [
        p(
          "Name card එකෙන් කියන්නේ ඔයා මොන කෙනාද කියලා විතරයි. ඔයාගේ නමයි email එකයි දැනගන්න, Price Tracker pass එක පෙන්නලා desk එකෙන් ආයෙත් අහනවා, desk එක ඔයාගේ විස්තර වලින් ඒවා කියවනවා.",
        ),
      ],
      example: [
        p(
          "Library card number එකෙන් ඒ ඔයා කියලා ඔප්පු වෙනවා; librarian ඒකෙන් ඔයාගේ නමයි address එකයි හොයනවා.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "UserInfo කියන්නේ OAuth වලින් ආරක්ෂා කරපු resource එකක් (Core §5.3):",
            "TLS හරහා, Authorization: Bearer එක්ක GET එකක්.",
          ],
          [
            "මොන claims ද",
            "කියන එක scopes මත තීරණය වෙනවා (§5.4): profile (name, picture, locale, …), email (email, email_verified), address, phone. Code flow එකේ ඒවා එන්නේ UserInfo එකෙන්; providers ලාට සමහර ඒවා ID token එකටත් දාන්න පුළුවන්.",
          ],
          [
            "sub එක ID token එකේ එකට ගැළපෙන්නම ඕනේ (MUST);",
            "නැත්නම් response එක පාවිච්චි කරන්න බැහැ (MUST NOT) (§5.3.2).",
          ],
          [
            "email_verified",
            "එකෙන් කියනවා provider ඒ address එක check කළාද කියලා. “Email එකෙන් accounts ගළපනවා” scenario එකේදී ඒක වැදගත් වෙනවා.",
          ],
        ),
      ],
      example: [code("http", "Ana ගේ claims ඉල්ලනවා", exampleCode.userinfo)],
    },
  ),

  // ----- පරිච්ඡේදය 3: Accounts සහ sessions ---------------------------------------------------------
  "who-is-this": step(
    "මේ user කවුද?",
    "Server එක Users DB එකේ iss + sub වලින් Ana ව හොයනවා, හම්බවෙන්නේ නැහැ, ඒ නිසා එයාව එකතු කරනවා (“අලුත් user · sub 24400320”). එයාගේ browser එකට තමන්ගේම session cookie එකක් දෙනවා (“sign in වුණා · session cookie”). පස්සේ එයා එකම email එකෙන් Other Login හරහා sign in වෙනවා. Server එක Other Login ගේ iss + sub හොයනවා, ඒ අලුත් කෙනෙක් (“එකම email · වෙනස් user”).",
    {
      body: [
        p(
          "Price Tracker ඔයාව ලියාගන්නේ “කඩේ desk එක 24400320 කියන කෙනා” කියලා, ඔයාගේ email එකෙන් නෙවෙයි, මොකද emails අතින් අතට යන්න පුළුවන්. ඔයා වෙන desk එකකින් ආවොත්, දෙක ඔයාම එකතු කරනකම් ඒ අලුත් visitor කෙනෙක්.",
        ),
      ],
      example: [
        p("ඉස්කෝලේ ඔයාව දන්නේ student number එකෙන්, නමෙන් නෙවෙයි; ළමයි දෙන්නෙක්ට එකම නම තියෙන්න පුළුවන්."),
      ],
    },
    {
      body: [
        list(
          [
            "iss + sub දෙකම එකට තමයි එකම ස්ථාවර identifier එක (Core §5.7).",
            "sub එක ඒකේ issuer ඇතුළේ unique, කවදාවත් වෙන කෙනෙක්ට දෙන්නේ නැහැ (§2); emails, phone numbers සහ usernames වෙනස් වෙන්න, ආයෙත් පාවිච්චි වෙන්න පුළුවන්, ඒවා unique identifiers විදිහට පාවිච්චි කරන්නම බැහැ (MUST NOT).",
          ],
          [
            "Providers ලා link කරන එක",
            "(Ana Other Login එකත් පාවිච්චි කරන එක) වෙනම, හිතලා කරන පියවරක්: sign in වෙලා ඉන්න ගමන් එයා දෙවෙනි provider ගෙනුත් sign in වෙනවා, RP එක pairs දෙකම තියාගන්නවා.",
          ],
          [
            "RP එකේම session එක:",
            "sign in වුණාට පස්සේ server එක HttpOnly, Secure, SameSite session cookie එකක් set කරලා tokens server එකේ තියාගන්නවා (RFC 10017 §6.1.2.4, BFF pattern එක). ID token එකේ exp එකෙන් මේ session එක ඉවර වෙන්නේ නැහැ.",
          ],
        ),
      ],
      example: [code("sql", "Issuer සහ subject වලින් logins", exampleCode.userLogins)],
    },
  ),

  "sign-out": step(
    "Sign out වෙන විදි දෙක",
    "Ana “Sign out” click කරනවා. Server එක තමන්ගේ session එක ඉවර කරලා tab එක Shop Accounts ට redirect කරනවා, ඒකත් තමන්ගේ session එක ඉවර කරලා (“Shop Accounts sign out වුණා”) එයාව ආපහු යවනවා. වෙන දවසක එයා ආයෙත් sign in වෙලා (“ආයෙත් sign in වුණා”), කඩේම site එකෙන් sign out වෙනවා. Shop Accounts Price Tracker ගේ server එකට logout token එකක් යවනවා, server එක එයාගේ session එක ඉවර කරනවා (“logout token ✓ · session ඉවරයි”).",
    {
      body: [
        p(
          "Price Tracker එකෙන් sign out වෙද්දී, ඔයා ගෙදර ගියා කියලා front desk එකටත් කියනවා. ඔයා මුලින්ම desk එකට කිව්වොත්, desk එක Price Tracker ට call කරලා ඔයාව අමතක කරන්න කියනවා.",
        ),
      ],
      example: [
        p(
          "Visitor badge එක reception එකට ආපහු දෙනවා වගේ, එතකොට ඔයා ගිය office එකටත් ඒක දැනගන්න ලැබෙනවා.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Sessions දෙකක්:",
            "RP එකේ එකයි provider ගේ එකයි. RP එකේ එක විතරක් ඉවර කළොත් Ana තාමත් Shop Accounts එකේ sign in වෙලා, ඒ නිසා ඊළඟ “Sign in” එක password එකක් නැතුව ඉවර වෙනවා.",
          ],
          [
            "RP-initiated logout (RP-Initiated Logout §2):",
            "id_token_hint (RECOMMENDED), post_logout_redirect_uri (කලින් register කරපු) සහ state එක්ක end_session_endpoint එකට redirect කරනවා.",
          ],
          [
            "Back-channel logout (Back-Channel Logout §2):",
            "provider RP එකේ register කරපු URI එකට logout token එකක් POST කරනවා. ඒක iss, aud, iat, exp, jti, events claim එකක්, සහ sub නැත්නම් sid (නැත්නම් දෙකම) තියෙන signed JWT එකක්. ඒකේ nonce එකක් තියෙන්න බැහැ (MUST NOT), ඒ නිසා ඒක ID token එකක් විදිහට පෙන්නන්න බැහැ. RP එක ඒක validate කරලා ගැළපෙන sessions ඉවර කරනවා.",
          ],
          [
            "Front-channel logout",
            "(hidden iframes) රඳා පවතින්නේ third-party cookies මත, browsers දැන් දැන් ඒවා block කරනවා; back-channel වැඩ කරන්නේ server එකෙන් server එකට.",
          ],
        ),
      ],
      example: [code("http", "Logouts දෙකම", exampleCode.logout)],
    },
  ),

  // ----- Scenario: Email එකෙන් accounts ගළපනවා -----------------------------------------------------
  "matched-by-email": step(
    "වෙන කෙනෙක්ට Ana ගේ account එක ලැබෙනවා",
    "Price Tracker ගේ මේ version එක කට්ටිය හොයන්නේ email එකෙන්. නාඳුනන කෙනෙක් Other Login හරහා sign in වෙනවා, එයා එතන sign up වුණේ Ana ගේ address එකෙන්, ඒක තමන්ගේ කියලා ඔප්පු නොකර (“email එක verify කරලා නැහැ”). Server එක ඒ email එක Users DB එකේ හොයලා, Ana ගේ account එක හොයාගෙන, නාඳුනන කෙනාව Ana විදිහට sign in කරනවා (“email එකෙන් · Ana ගේ account”).",
    {
      body: [
        p(
          "වෙන desk එකක name card එකේ Ana ගේ email එක ලියලා තිබ්බ නිසා Price Tracker කෙනෙක්ව ඇතුළට ගත්තා. ඒ email එක ඇත්තටම එයාගේද කියලා ඒ desk එක කවදාවත් check කළේ නැහැ.",
        ),
      ],
      example: [p("ID එක බලන්නේ නැතුව, හරි නම කියන ඕනම කෙනෙක්ට parcel එකක් දෙනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Emails unique identifiers විදිහට පාවිච්චි කරන්නම බැහැ (MUST NOT) (Core §5.7);",
            "ස්ථාවර iss + sub විතරයි. Verify නොකරපු email claims apps විශ්වාස කරපු නිසා ඇත්තටම accounts හොරකම් වෙලා තියෙනවා.",
          ],
          ["Accounts තියාගන්න iss + sub වලින්,", "කවදාවත් email එකෙන් ඉබේම accounts link කරන්න එපා."],
          [
            "Link කරනවා නම්,",
            "ඒ domain එකට ඔයා විශ්වාස කරන provider කෙනෙක්ගෙන් email_verified: true තියෙන්න ඕනේ, user මුලින්ම තියෙන account එකට sign in වෙන්නත් ඕනේ.",
          ],
        ),
      ],
      example: [code("sql", "වැරදි lookup එකයි, හරි එකයි", exampleCode.byEmail)],
    },
  ),

  // ----- Scenario: ID token එක API එකට යවනවා -------------------------------------------------------
  "id-token-refused": step(
    "API එක ඒක ප්‍රතික්ෂේප කරනවා",
    "Browser එකේ විතරක් run වෙන Price Tracker version එකක් ID token එක Orders API එකට යවනවා. Token එක ඇත්ත එකක්, හැබැයි හැදුවේ Price Tracker ට, ඒ නිසා API එක ඒක ප්‍රතික්ෂේප කරලා (“aud = price-tracker · මට නෙවෙයි”) 401 කියනවා.",
    {
      body: [
        p(
          "Price Tracker orders counter එකේදී pass එක වෙනුවට name card එක පෙන්නුවා. Name card එකෙන් ඔයා කවුද කියලා කියනවා, හැබැයි ඒක හැදුවේ Price Tracker ට, ඒ නිසා counter එක බැහැ කියනවා.",
        ),
      ],
      example: [
        p("Cinema එකේ passport එක පෙන්නනවා වගේ: ඒක ඇත්තටම ඔයාගේ, හැබැයි ඒක ticket එකක් නෙවෙයි."),
      ],
    },
    {
      body: [
        list(
          ["ID token එක RP එකට", "(aud = client_id, Core §2); APIs ගන්නේ access tokens."],
          [
            "APIs audience එක check කරන්නම ඕනේ ඇයි (MUST) (RFC 9700 §2.3):",
            "signature එකයි iss එකයි විතරක් check කරන API එකක් මේ token එකත්, ඒ provider ගේ වෙන ඕනම token එකකුත් පිළිගන්නවා.",
          ],
          [
            "විසඳුම:",
            "APIs වලට access token එක යවන්න, ID token එක user ව sign in කරන්න විතරක් පාවිච්චි කරන්න.",
          ],
        ),
      ],
      example: [code("http", "වැරදි token එක", exampleCode.idTokenAtApi)],
    },
  ),
};
