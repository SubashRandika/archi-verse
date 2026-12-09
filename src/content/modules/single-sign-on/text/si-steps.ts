import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Single Sign-On module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical terms
 * stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/single-sign-on.md (approved 2026-12-09).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: එක sign in එකක්, apps ගොඩක් -------------------------------------------------------
  "password-every-app": step(
    "හැම app එකකටම password එකක්",
    "SSO නැති කාලේ හැම app එකකටම තමන්ගේම sign in එකක් සහ users list එකක් තියෙනවා (“තමන්ගේම login, users”). Kai ට හැම එකකටම password එකක් තියෙනවා (“apps 3ට passwords 3යි”). Ravi ගිය මාසේ අස් වුණා. Orders admin එයාව අයින් කළා, ඒත් Stock app එකට කවුරුවත් කිව්වේ නැහැ (“Ravi ගියා: තාම user”).",
    {
      body: [
        p(
          "Wristbands නැති festival එකක හැම ride එකකටම තමන්ගේම ticket කවුන්ටරයක් තියෙනවා. ඔයා කවුද කියලා swings ළඟ පෙන්නන්න ඕනේ, ආයෙත් slide එක ළඟ, ආයෙත් carousel එක ළඟ. ඔයාගේ සාක්කුවේ tickets ගොඩක්. කවුරුහරි ගෙදර ගියාම, හැම කවුන්ටරයක්ම එයාගේ ticket එක ඉවත් කරන්න මතක තියාගන්න ඕනේ. එක කවුන්ටරයකට හැමවෙලේම අමතක වෙනවා.",
        ),
      ],
      example: [p("වැඩ කරන තැන හැම දොරකටම keys පොකුරක්, ඒකෙන් එකක් තාමත් පරණ රස්සාවේ දොර අරිනවා.")],
    },
    {
      body: [
        list(
          [
            "හැම app එකක්ම තමන්ගේ passwords තියාගන්නවා",
            "එක කෙනෙක්ට passwords ගොඩක්, එකම password එක apps ගොඩකට පාවිච්චි කරනවා.",
          ],
          ["හැම app එකක්ම අවදානමක් එකතු කරනවා", "පහර දෙන්න තව තැනක්, help desk එකට තව password resets."],
          [
            "අස් වෙන අය මඟ හැරෙනවා",
            "එක app එකක ඉතුරු වෙච්ච account එකක් දිගටම වැඩ කරනවා. NIST: provider එකේ account එකක් ඉවර වුණාම, හැම app එකකම ඒක ඉවර කරන්න ඕනේ.",
          ],
          [
            "Federation",
            "එක කෙනෙක් apps ගොඩක් පාවිච්චි කරනවා, හැම එකකම “වෙන වෙනම authenticators තියාගන්න ඕනේ නැතුව”. NIST: මේකට “සමහර වෙලාවට single sign-on කියනවා”.",
          ],
        ),
      ],
      example: [code("text", "Apps 3ක්, passwords 3ක්", exampleCode.passwordEveryApp)],
    },
  ),

  "one-front-desk": step(
    "එක front desk එකක්",
    "Orders admin Kai ව Staff Login එකට යවනවා. Staff Login directory එක බලනවා (“Kai: active staff”), Kai එයාගේ password එක එක පාරක් ගහනවා (“password ✓ 9:00 ට”). Staff Login තමන්ගේම session එකක් තියාගන්නවා (“Kai: session, පැය 8”). ඒක Kai ව code එකක් එක්ක ආපහු යවනවා, Orders admin ඒ code එක තමන්ගේම wire එකෙන් tokens වලට මාරු කරගන්නවා (“Kai sign in · පැය 1”).",
    {
      body: [
        p(
          "දැන් festival එකට තියෙන්නේ එක front gate එකයි. ඔයා කවුද කියලා එතන එක පාරක් පෙන්නුවම, wristband එකක් ලැබෙනවා. Swings තවදුරටත් ඔයා කවුද කියලා අහන්නේ නැහැ. ඒවා ඔයාව gate එකට යවනවා, gate එක ඔයාව දකිනවා, swings ඔයාට නගින්න දෙනවා.",
        ),
      ],
      example: [
        p(
          "Hotel reception එක ඔයාගේ ID එක එක පාරක් බලලා කාමරේට, gym එකට, pool එකට වැඩ කරන key card එකක් දෙනවා.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Identity provider (IdP)",
            "මිනිස්සුන්ව sign in කරන එකම තැන. Apps passwords තියාගන්නේ නැතුව ඒක විශ්වාස කරනවා. OIDC ඒකට කියන්නේ OpenID Provider.",
          ],
          ["Relying Party (OIDC) හෝ Service Provider (SAML)", "ඒක විශ්වාස කරන හැම app එකක්ම."],
          [
            "Sessions දෙකක් පටන් ගන්නවා",
            "එකක් Staff Login එකේ, ඒකේම cookie එකකින්, අනික Orders admin එකේ. NIST: app එක “තමන්ගේ sessions IdP එකේ sessions වලින් වෙනම manage කරනවා”.",
          ],
          [
            "OIDC flow එක OpenID Connect module එකේ තිබුණු එකමයි",
            "redirect, sign in, code, tokens, ID token checks.",
          ],
          [
            "Directory එක තමයි මූලාශ්‍රය",
            "මෙතන වැඩ කරන්නේ කවුද, එයාලට මොන apps පාවිච්චි කරන්න පුළුවන්ද කියලා Staff Login ඒකෙන් අහනවා.",
          ],
        ),
      ],
      example: [code("http", "Orders admin Kai ව Staff Login එකට යවනවා", exampleCode.oneFrontDesk)],
    },
  ),

  "second-app": step(
    "දෙවෙනි app එක, password නැතුව",
    "9:20 ට Kai Stock app එක අරිනවා. ඒක එයාව Staff Login එකට යවනවා. Staff Login තමන්ගේ session එක හොයාගන්නවා (“session හම්බුණා ✓”), signed assertion එකක් එක්ක එයාව කෙලින්ම ආපහු යවනවා. Stock app තමන්ගේම session එකක් පටන් ගන්නවා (“Kai sign in · පැය 12”). Kai මුකුත් type කළේ නැහැ (“password ගැහුවේ නෑ ✓”).",
    {
      body: [
        p(
          "ඔයා slide එක ළඟට යනවා. Slide එක ඔයාව front gate එකට යවනවා. ඒත් gate එක ඔයාගේ wristband එක එකපාරටම දැකලා ඔයාව යවනවා. ඔයා දැනගන්නත් කලින් ආපහු slide එක ළඟ. ඔයා ආයෙත් මුකුත් පෙන්නුවේ නැහැ. ඒ තමයි single sign-on.",
        ),
      ],
      example: [p("හැම ride එකකදීම passport එක වෙනුවට wristband එක පෙන්නන එක.")],
    },
    {
      body: [
        list(
          [
            "මේ මොහොත තමයි ඒක “single” sign-on කරන්නේ",
            "provider ගේ session එක Kai ගෙන් ආයෙත් නොඅහම දෙවෙනි app එකට උත්තර දෙනවා.",
          ],
          [
            "හැම app එකකටම තාමත් තමන්ගේම සාක්ෂියක් ලැබෙනවා",
            "assertion එකක් හෝ ID token එකක්, තමන්ගේම session එකක් පටන් ගන්නවා. NIST: valid provider session එකක් තියෙද්දී අලුත් transaction එකක් “අලුත්, වෙනම assertion එකක්” හදනවා.",
          ],
          [
            "Sign in එක කොච්චර පරණද කියලා provider කියනවා",
            "OIDC ID token එකේ auth_time, SAML වල AuthnInstant (NIST).",
          ],
          [
            "Session එකක් නැත්නම්",
            "provider තමන්ගේ sign in page එක පෙන්නනවා. OIDC prompt=none එකෙන් කියන්නේ කවදාවත් පෙන්නන්න එපා කියලා: ඒ වෙනුවට ඒක login_required කියනවා.",
          ],
        ),
      ],
      example: [code("text", "එක sign in එකක්, apps දෙකක්", exampleCode.secondApp)],
    },
  ),

  // ----- පරිච්ඡේදය 2: Apps desk එක විශ්වාස කරන්නේ කොහොමද ------------------------------------------------
  "two-languages": step(
    "භාෂා දෙකක්: SAML සහ OIDC",
    "එකම front desk එක, කතා කරන විදි දෙකක් (“එක desk, භාෂා දෙකක්”). Orders admin ට browser එක හරහා code එකක් ලැබෙනවා, tokens ගන්නේ තමන්ගේම wire එකෙන් (“tokens: back channel”). Stock app ට මුළු signed XML එකම browser එක හරහා form එකකින් post වෙලා ලැබෙනවා (“assertion browser හරහා”).",
    {
      body: [
        p(
          "සමහර rides wristband එක scanner එකකින් කියවනවා. තව ඒවා අතේ ගහපු stamp එක බලනවා. දෙකම විශ්වාස කරන්නේ එකම front gate එක. Check කරන විදිහ විතරයි වෙනස්.",
        ),
      ],
      example: [p("එකම passport එක, එක airport එකක machine එකකින්, තව එකක මනුස්සයෙක් කියවනවා.")],
    },
    {
      body: [
        list(
          [
            "SAML 2.0 (2005)",
            "signed XML. App එකේ request එක (AuthnRequest) redirect එකකින්, URL එකට තද කරලා යනවා. උත්තරය (Assertion එකක් එක්ක Response එකක්) browser එක හරහා, තනියම post වෙන form එකක ආපහු එනවා (Bindings).",
          ],
          [
            "Assertion එකේ තියෙන්නේ කවුද, කොහොමද කියලා",
            "issuer, subject, කවදා කොහොමද sign in වුණේ (AuthnStatement), attributes. POST binding එකේදී assertions “sign කරලා තියෙන්නම ඕනේ” (Profiles).",
          ],
          [
            "OIDC",
            "OAuth 2.0 උඩ JSON. Browser එක හරහා යන්නේ කෙටි code එකක් විතරයි, tokens එන්නේ app එකේම connection එකෙන්.",
          ],
          [
            "කොයි එක කොතනටද",
            "පරණ company apps වල හැම තැනම SAML. අලුත් apps, single-page apps, mobile apps වලට OIDC ගැළපෙනවා. ගොඩක් identity providers දෙකම කතා කරනවා.",
          ],
        ),
      ],
      example: [code("text", "SAML response එකක්, කෙටි කරලා", exampleCode.twoLanguages)],
    },
  ),

  "checking-the-proof": step(
    "සාක්ෂිය check කරන එක",
    "Stock app assertion එක විශ්වාස කරන්න කලින් එකින් එක check කරනවා (“signature ✓ · issuer ✓”, “audience ✓ · recipient ✓”, “වෙලාව ✓ · අලුත් ID ✓”). පස්සේ Kai Back ඔබනවා, browser එක එකම form එක ආයෙත් post කරනවා. Stock app ඒ assertion එකේ ID එක කලින් දැකලා තියෙනවා (“ID කලින් දැකලා: බැහැ”). ඒක Kai ව ආයෙත් Staff Login හරහා, password නැතුව යවනවා (“ආයෙත් sign in ✓”).",
    {
      body: [
        p(
          "Slide එක ඔයාට නගින්න දෙන්න කලින් ඔයාගේ wristband එක හොඳට බලනවා. ඒක ඇත්තටම මේ festival එකේද? ඒක slide wristband එකක්ද, pony-ride එකක් නෙවෙයිද? ඒක අද එකක්ද? කවුරුහරි කලින් ඒක පාවිච්චි කළාද? ඔක්කොම හරි නම් විතරයි ඔයාට slide කරන්න පුළුවන්.",
        ),
      ],
      example: [
        p(
          "Note එකක් එළියට අල්ලලා බලන, හරි මුදල් වර්ගයද කියලා බලන, photocopy එකක් නෙවෙයි කියලා තහවුරු කරගන්න cashier කෙනෙක්.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "SAML app එකක් check කරන්නම ඕනේ දේවල්",
            "signature එක, Recipient එක තමන්ගේම assertion consumer URL එකද, NotOnOrAfter පහු වෙලා නැද්ද, InResponseTo තමන්ගේ request එකට ගැළපෙනවද (Profiles §4.1.4.3).",
          ],
          [
            "Audience එකේ මේ app එකේ නම තියෙන්නම ඕනේ",
            "Profiles (§4.1.4.2) සහ Core (§2.5.1.4) ඉල්ලන විදිහට. OWASP එකතු කරනවා: Destination එක හරියටම මේ app එකේ address එකද බලන්න.",
          ],
          [
            "එක පාරයි",
            "app එක තමන් පාවිච්චි කරපු IDs ඒවා කොහොමත් expire වෙනකම් මතක තියාගන්නවා, එතකොට bearer assertion එකක් replay කරන්න බැහැ (Profiles §4.1.4.5).",
          ],
          [
            "Signature wrapping",
            "signature එක ඔයා කියවන assertion එකම cover කරනවද බලන්න, message එකේ එවන key එකක් නෙවෙයි, ඔයා තියාගත්ත provider ගේ key එක පාවිච්චි කරන්න (OWASP).",
          ],
          [
            "Unsolicited responses",
            "sign in එක provider එකෙන් පටන් ගත්තම ගළපන්න request එකක් නැහැ, ඒ නිසා InResponseTo නැහැ (Profiles §4.1.5). OWASP මේකට “සැලසුමෙන්ම අඩු ආරක්ෂාවක්” කියනවා: පුළුවන් නම් off කරන්න.",
          ],
          [
            "OIDC ටත් එකම checks තියෙනවා",
            "වෙන නම් වලින්: iss, aud, exp, nonce (OpenID Connect module එක).",
          ],
        ),
      ],
      example: [code("text", "Stock app ගේ checks", exampleCode.checkingTheProof)],
    },
  ),

  "three-clocks": step(
    "Sessions තුනක්, ඔරලෝසු තුනක්",
    "10:05 ට Orders admin ගේ පැයක session එක ඉවරයි (“session 10:00 ට ඉවරයි”). Kai click කරනවා, Staff Login එකට ගිහින් කෙලින්ම ආපහු එනවා, තාමත් password නැතුව (“ආපහු එකම page එකට”). ඊට පස්සේ එයාට refund එකක් ගෙවන්න ඕනේ, Orders admin ඒක සංවේදී දෙයක් විදිහට සලකනවා. ඒක අලුත් sign in එකක් ඉල්ලනවා (“අලුත් sign in ඉල්ලුවා”). Kai password එක ගහනවා (“password ✓ 10:06 ට”), Orders admin වෙලාව check කරනවා (“10:06 ට sign in ✓”).",
    {
      body: [
        p(
          "ඔයාගේ wristband එක මුළු දවසම වැඩ. ඒත් slide එකේ stamp එක පැයකින් මැකෙනවා. ඒක නැති වුණාම slide එක ඔයාව ආයෙත් gate එකට යවනවා, gate එක wristband එක දකිනවා, ඔයාට අලුත් stamp එකක් ලැබෙනවා. ලොකු roller coaster එකට නම්, wristband එක තිබුණත් gate එක ආයෙත් ඔයාගේ මූණ බලනවා. නිකමට වගේ.",
        ),
      ],
      example: [
        p("මුළු දවසම වැඩ කරන building pass එකක්, ඒත් bank vault එක හැම පාරම ඔයාගේ code එක ඉල්ලනවා."),
      ],
    },
    {
      body: [
        list(
          [
            "ඔරලෝසු තුනක්",
            "provider ගේ session එක, හැම app එකකම session එක, assertion එකේ කෙටි valid කාලය. ඒවා “එකිනෙකින් ස්වාධීනයි” (NIST §4.7).",
          ],
          [
            "App sessions assertions වලට වඩා වැඩි කල් තියෙනවා",
            "සාමාන්‍යයෙන් ගොඩක් වැඩි කල් (NIST). හැම app එකකම session දිග හිතලා තෝරන්න.",
          ],
          [
            "App එකක session එක ඉවර වුණාම",
            "app එක user ව ආපහු provider ට යවනවා. Provider ගේ session එක තාම ජීවතුන් අතර නම්, මුකුත් අහන්නේ නැහැ.",
          ],
          [
            "අලුත් sign in",
            "OIDC max_age හෝ prompt=login, ඊට පස්සේ auth_time check කරන්න. SAML ForceAuthn. NIST: අන්තිම sign in එකෙන් පස්සේ උපරිම කාලයක් app එකට ඉල්ලන්න පුළුවන්.",
          ],
          [
            "තැන මතක තියාගන්න",
            "Kai හිටපු තැන මතක තියාගන්න. OIDC state පාවිච්චි කරනවා. SAML RelayState පාවිච්චි කරනවා, ඒක bytes 80ට වඩා දිග වෙන්න බැහැ (Bindings), ඒ නිසා address එක නෙවෙයි, කෙටි key එකක් තියාගන්න.",
          ],
          [
            "Silent renewal",
            "hidden iframe එකකට provider ගේ cookie එක third-party cookie එකක් විදිහට ඕනේ. Firefox සහ Safari default විදිහට එහෙම cookies වෙන් කරනවා හෝ block කරනවා (MDN). Top-level redirect එකක් පාවිච්චි කරන්න, නැත්නම් tokens renew කරන backend එකක් (OAuth 2.0 module එක). FedCM කියන්නේ third-party cookies නැතුව sign in වෙන්න අලුත් browser API එකක් (MDN).",
          ],
        ),
      ],
      example: [code("http", "අලුත් sign in එකක් ඉල්ලන එක", exampleCode.threeClocks)],
    },
  ),

  // ----- පරිච්ඡේදය 3: අස් වෙන එක, අවදානම් ---------------------------------------------------------------
  "sign-out-everywhere": step(
    "හැම තැනින්ම sign out වෙන එක",
    "Kai Orders admin එකෙන් sign out වෙනවා. ඒක තමන්ගේ session එක ඉවර කරලා (“session ඉවරයි”) එයාව Staff Login එකට යවනවා, ඒකත් තමන්ගේ session එක ඉවර කරනවා. ඊට පස්සේ Staff Login Stock app එකට කියනවා (“logout request ✓”), උත්තර ගණන් කරනවා (“apps 2න් 2ම sign out”). Kai හැම තැනින්ම sign out (“හැම තැනින්ම sign out”).",
    {
      body: [
        p(
          "ඔයා ගෙදර යනකොට front gate එක ඔයාගේ wristband එක කපනවා. ඊට පස්සේ ඔයා ගිය හැම ride එකටම call කරනවා: “Kai ගෙදර ගියා, එයාගේ stamp එක හෝදලා දාන්න!” එතකොට විතරයි Kai ඇත්තටම මුළු festival එකෙන්ම ගිහින්.",
        ),
      ],
      example: [p("Hotel key card එක භාර දෙන එක, එතකොට gym එකේ, pool එකේ වැඩ කරන එකත් නවතිනවා.")],
    },
    {
      body: [
        list(
          [
            "එක session එකක් ඉවර කරන එකෙන් අනිත් ඒවා ඉවර වෙන්නේ නැහැ",
            "“IdP එකේ session එක ඉවර කරන එකෙන් අනිවාර්යයෙන්ම” apps වල sessions “ඉවර වෙන්නේ නැහැ” (NIST §4.7).",
          ],
          [
            "Provider තමයි session authority",
            "apps තමයි participants. SAML Single Logout එකෙන් ඒකෙන් ඉල්ලන්නේ හැම participant කෙනෙක් ළඟම session එක ඉවර කරන්න කියලා (Profiles §4.4).",
          ],
          [
            "SAML Single Logout",
            "browser එක හරහා app එකෙන් app එකට හෝ server එකෙන් server එකට යන්න පුළුවන්. එක app එකක් උත්තර නොදුන්නොත් ප්‍රතිඵලය PartialLogout (Core).",
          ],
          [
            "OIDC back-channel logout",
            "provider හැම app එකකම server එකට signed logout token එකක් post කරනවා (OpenID Connect module එක). ඒකට browser එක ඕනේ නැහැ.",
          ],
          [
            "Front-channel logout",
            "හැම app එකක්ම hidden iframe එකක load කරනවා, block කරපු third-party cookies වලින් ඒක කැඩෙන්න පුළුවන්. Fail වුණොත් user ට කියන්න කියලා specification එක යෝජනා කරනවා.",
          ],
          [
            "Front end",
            "sign out වුණාට පස්සේ page එක තියාගන්න දේවල් (caches, local storage) clear කරන්න, මොන apps වලින්ද sign out වුණේ කියලා පෙන්නන්න.",
          ],
        ),
      ],
      example: [code("text", "SAML logout request එකක්", exampleCode.signOutEverywhere)],
    },
  ),

  "one-key": step(
    "හැමදේටම එක key එකක්",
    "දැන් එක sign in එකකින් හැම app එකක්ම ඇරෙනවා (“sign in 1 = හැම app එකම”). ඒ නිසා Staff Login password එකකට වඩා දෙයක් ඉල්ලනවා (“password + passkey”). ඊට පස්සේ Staff Login විනාඩි 20ක් down (“විනාඩි 20ක් down”). Stock app ගේ ඇරලා තියෙන session එක තාමත් වැඩ (“session තාම වැඩ”), ඒත් Orders admin ට කාවවත් sign in කරන්න බැහැ (“අලුත් sign in: බැහැ”).",
    {
      body: [
        p(
          "Wristband එකෙන් හැම ride එකක්ම ඇරෙනවා. ඉතින් කවුරුහරි ඒක හොරකම් කළොත්, එයාටත් හැම ride එකකම යන්න පුළුවන්! ඒකයි gate එක wristband එකක් දෙනකොට හරිම පරිස්සමින් බලන්නේ. Gate එක ටික වෙලාවකට වහලා නම්? Stamp එකක් තියෙන ළමයින්ට දිගටම යන්න පුළුවන්. අලුත් ළමයින්ට ඉන්න වෙනවා.",
        ),
      ],
      example: [p("Master key එකක්. හරිම පහසුයි, නැති නොකර ඉන්න එක හරිම වැදගත්.")],
    },
    {
      body: [
        list(
          [
            "එක account එකකින් හැම app එකක්ම ඇරෙනවා",
            "ඒ නිසා ඒක හොරකම් කරන එකට වටිනාකම වැඩියි. Provider ළඟ sign in එක ශක්තිමත් multi-factor authentication එකකින් ආරක්ෂා කරන්න, පුළුවන් නම් phishing-resistant එකකින්, passkeys වගේ (Multi-Factor Authentication module එක).",
          ],
          [
            "Policy වලට එක තැනක්",
            "MFA, block කරපු accounts, sign in logs තියෙන්නේ provider ළඟ, හැම app එකකම නෙවෙයි. ඒකත් SSO ගේ ශක්තියක්.",
          ],
          [
            "Single point of failure එකක්",
            "provider down වුණාම කාටවත් අලුත් session එකක් පටන් ගන්න බැහැ. කලින්ම ඇරපු sessions දිගටම වැඩ, මොකද ඒවා වෙනම (NIST §4.7).",
          ],
          [
            "Break-glass accounts",
            "provider මත රඳා නොපවතින emergency administrator accounts එකක් දෙකක්, ආරක්ෂිතව තියලා, බලාගෙන ඉන්න.",
          ],
          [
            "Provider ව බලාගෙන ඉන්න",
            "ඒකේ sign in logs වලින් හැම app එකකම අමුතු sign ins එකපාරටම පේනවා.",
          ],
        ),
      ],
      example: [code("text", "Staff Login down වෙලා තියෙද්දී", exampleCode.oneKey)],
    },
  ),

  // ----- Scenario: වෙන ride එකක ticket එක ------------------------------------------------------------
  "made-for-payroll": step(
    "Payroll වලට හදපු එක",
    "Kai ට Payroll පාවිච්චි කරන්න පුළුවන්, ඒත් තවදුරටත් Stock app නැහැ (“Kai: Stock app නැහැ”), ඒ නිසා Staff Login එයාට Stock app assertion එකක් හදන්නේ නැහැ. ඒත් එයාගේ browser එකේ Staff Login sign කරපු, Payroll වලට හදපු එකක් තාම තියෙනවා, ඒක Stock app එකට post වෙනවා (“Payroll assertion එක”). Stock app check කරන්නේ signature එක විතරයි (“signature ✓ … එච්චරයි”), එයාව ඇතුළට ගන්නවා (“Payroll ticket එකෙන් in”). Team එක නැති checks එකතු කරනවා (“audience: Payroll ✗”), උත්තරය බැහැ (“403: මේ app එකට නෙවෙයි”).",
    {
      body: [
        p(
          "Kai ට තියෙන්නේ pony ride එකේ wristband එකක්, slide එකේ එකක් නෙවෙයි. Slide එක බලන්නේ ඒක ඇත්ත festival wristband එකක්ද කියලා විතරයි, එයාට නගින්න දෙනවා. අපොයි! දැන් slide එක wristband එක මොන ride එකටද කියලා කියවනවා.",
        ),
      ],
      example: [
        p(
          "Screen 2 ට තියෙන cinema ticket එකක් screen 5 දී පාවිච්චි කරනවා, මොකද කවුරුවත් screen අංකය කියවන්නේ නැහැ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "ඇත්ත signature එකක් ඇති නැහැ",
            "Staff Login හැම app එකකටම assertions sign කරනවා, ඒ නිසා signature එකෙන් ඔප්පු වෙන්නේ ඒක හැදුවේ කවුද කියලා විතරයි.",
          ],
          [
            "Audience එකෙන් කියන්නේ ඒක කාටද කියලා",
            "ඒකේ app එකේ නම “තියෙන්නම ඕනේ” (Profiles §4.1.4.2), app එක ඒකේ ඉන්නවා නම් විතරයි condition එක valid (Core §2.5.1.4).",
          ],
          [
            "Destination සහ Recipient ත් check කරන්න",
            "OWASP කියනවා මේකෙන් “SP අතර assertion replay නවත්තනවා” කියලා.",
          ],
          [
            "Library එකක් පාවිච්චි කරන්න",
            "හැම check එකක්ම කරන එකක්, වෙන app එකකට හදපු assertion එකකින් test කරන්න.",
          ],
        ),
      ],
      example: [code("text", "මේ ticket එක කාගේද?", exampleCode.madeForPayroll)],
    },
  ),

  // ----- Scenario: අස් වෙන කෙනාගේ ඇරපු tab එක ----------------------------------------------------------
  "last-day": step(
    "අන්තිම දවස",
    "අද Kai ගේ අන්තිම දවස. Mia එයාගේ account එක disable කරනවා (“Kai: disabled”), මෙතැන් ඉඳන් Staff Login එයාව ප්‍රතික්ෂේප කරනවා (“Kai: sign in බැහැ”). ඒත් එයාගේ Stock app tab එක තාම ඇරලා, ඒ session එක පැය 12ක් තියෙනවා (“session: පැය 9ක් ඉතුරු”). එයා stock count එකක් මාරු කරනවා (“ගිය කෙනා stock මාරු කළා”). Team එක apps සම්බන්ධ කරනවා: දැන් කවුරුහරි අස් වුණාම Staff Login ඒවාට කියනවා (“Kai: deactivated”), session එක ඉවරයි, Kai ගේ ඊළඟ click එක ප්‍රතික්ෂේප වෙනවා (“401: sign out වෙලා”).",
    {
      body: [
        p(
          "Kai සම්පූර්ණයෙන්ම ගෙදර යනවා, gate එක එයාගේ wristband එක කපනවා. ඒත් slide එකේ එයාගේ stamp එක තාම අලුත්! එයා තව එක පාරක් slide කරනවා. ඉතින් දැන් කවුරුහරි යනකොට gate එක හැම ride එකටම call කරනවා, stamp එක එකපාරටම හෝදලා දානවා.",
        ),
      ],
      example: [p("කෙනෙක්ගේ අන්තිම දවසේම මාරු කරන door code එකක්, මාසෙකට පස්සේ නෙවෙයි.")],
    },
    {
      body: [
        list(
          [
            "Provider ළඟ account එක disable කරන එකෙන් නවතින්නේ අලුත් sign ins විතරයි",
            "කලින්ම ඇරපු sessions දිගටම යනවා (NIST §4.7).",
          ],
          [
            "Provider apps වලට කියන්න ඕනේ",
            "NIST: account එකක් ඉවර වුණාම ඒක ඒවාට “signal කරන්න ඕනේ” (SHOULD), shared signals හෝ provisioning API එකක් හරහා, ඒවා ඒ අනුව “ක්‍රියා කරන්නම ඕනේ” (SHALL).",
          ],
          [
            "SCIM",
            "මේකට තියෙන standard API එක. active: false එක්ක PATCH එකෙන් user ව suspend කරනවා, DELETE එකෙන් අයින් කරනවා (RFC 7643, RFC 7644).",
          ],
          ["App එක ක්‍රියා කරනවා", "ඒ user ගේ sessions එකපාරටම ඉවර කරනවා."],
          ["තව", "කෙටි app sessions, back-channel logout."],
        ),
      ],
      example: [code("http", "Staff Login Stock app එකට කියනවා", exampleCode.lastDay)],
    },
  ),
};
