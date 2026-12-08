import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode, helps, oneClick, twoPages } from "./shared";

/**
 * Clickjacking module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical terms stay
 * in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/clickjacking.md (approved 2026-12-08).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: රැවටිල්ල ----------------------------------------------------------------------
  "page-in-page": step(
    "Page එකක් ඇතුළේ page එකක්",
    "Ana යාළුවාගේ page එක open කරනවා (“lamp blog එකක්”). ඒකේ frame එකක් තියෙනවා, ඒ frame එක shop එකේ page එක ගේනවා (“shop එක පේනවා”). ඊට පස්සේ Ana රවට්ටන page එක open කරනවා. ඒකටත් ඒකම කරන්න පුළුවන් (“මටත් පුළුවන්!”).",
    {
      body: [
        p(
          "Ana ගේ යාළුවා scrapbook එකක් හදනවා. පිටුවක පොඩි ජනේලයක් කපලා, ඒකට පිටිපස්සෙන් shop එකේ postcard එකක් තියනවා. දැන් එයාගේ scrapbook එකේ postcard එක පේනවා! හැබැයි ඒක තාම shop එකේ postcard එක.",
        ),
      ],
      example: [p("කඩේක වීදුරු ජනේලයක් වගේ. ඔයා ඉන්නේ පාරේ, හැබැයි කඩේ ඇතුළ පේනවා.")],
    },
    {
      body: [
        list(
          [
            "iframe එකක් මුළු page එකක්ම තව එකක් ඇතුළේ පෙන්නනවා",
            "maps, videos, payment forms ගොඩක් වෙලාවට වැඩ කරන්නේ මෙහෙමයි.",
          ],
          [
            "ඇතුළේ තියෙන page එක ඇත්ත එකක්",
            "ඒකේ scripts run වෙනවා, buttons වැඩ, ඒක තමන්ගේම server එකත් එක්ක කතා කරනවා.",
          ],
          [
            "එළියේ page එකට ඇතුළ බලන්න බැහැ",
            "origins දෙකක් නිසා same-origin policy එක ඒවා වෙන් කරනවා (CORS module එක).",
          ],
          ["හැබැයි frame එක පේන විදිහ තීරණය කරන්නේ ඒක", "කොච්චර ලොකුද, කොහෙද තියෙන්නේ, පේනවද නැද්ද කියලා."],
          ["සාමාන්‍යයෙන් ඕනම කෙනෙක්ට ඔයාගේ page එක frame කරන්න පුළුවන්", "ඔයා බැහැ කිව්වේ නැත්නම් (MDN)."],
        ),
      ],
      example: [code("text", "Frame එකක් තියෙන page එකක්", exampleCode.pageInPage)],
    },
  ),

  "paper-underneath": step(
    "යටින් තියෙන කොළේ",
    "රවට්ටන page එකේ ලස්සන button එකක් (“balloon එකක් දිනන්න!”). ඒක shop එකේ page එකත් ගෙනල්ලා, නොපෙනෙන්න හදලා (“මාව පේන්නේ නැහැ”). Ana balloon එක click කරනවා. Click එක කෙලින්ම shop එකේ button එකට යනවා (“click වුණේ: Order”), shop එකට order එකක් එනවා (“lamp එක order වුණා!”).",
    {
      body: [
        p(
          "නාඳුනන කෙනෙක් Ana ට birthday card එකක් දෙනවා: “මෙතන ඔයාගේ නම ලියන්න!” හැබැයි card එකට යටින් copy වෙන කොළයක් තියෙනවා, ඒකට යටින් ලියුමක්: “මට lamps දහයක් ඕනේ.” Ana ට පේන්නේ card එක විතරයි. එයා නම ලියනවා, දැන් ඒක ලියුමෙත් තියෙනවා.",
        ),
      ],
      example: [p("පෑන තද කරලා ලිව්වම, පොතේ ඊළඟ පිටුවෙත් ඒක පේනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "තට්ටු දෙකක්",
            "රවට්ටන page එක shop එකේ ඇත්ත page එක frame එකකට දාලා, විනිවිද පේන්න හදලා, හරියටම තමන්ගේ button එක උඩින් තියනවා. Ana ට පේන්නේ යට තට්ටුව, click වෙන්නේ උඩ එක.",
          ],
          ["මුකුත් කඩලා නැහැ", "shop එකේ code එකේ bug එකක් නැහැ, page එකේ පිට script එකක් නැහැ."],
          [
            "එක click එකකින් වෙන හැමදේම අවදානම්",
            "order කරන එක, delete කරන එක, follow කරන එක, app එකකට access දෙන එක. ඒ නිසා OAuth sign-in pages අනිවාර්යෙන්ම ආරක්ෂා වෙන්න ඕනේ (RFC 9700).",
          ],
          ["මේකට UI redressing කියලත් කියනවා", "attacker ඔයාගේ page එකට වෙන ඇඳුමක් අන්දනවා."],
        ),
      ],
      example: [
        code(
          "text",
          "එක click එකක්, පැති තුනක්",
          oneClick("Ana ට පේන්නේ", "Click වෙන්නේ", "Shop එකට එන්නේ"),
        ),
      ],
    },
  ),

  believes: step(
    "Shop එක විශ්වාස කරන්නේ ඇයි",
    "Order එක එනවා, shop එක ඒක හොඳට check කරනවා. මේ Ana ද? (“cookie: Ana ✓”) රහස් token එක තියෙනවද? (“token ✓”) ආවේ shop එකේම page එකෙන්ද? (“අපේම page එක ✓”) ඔක්කොම හරි, ඒ නිසා lamp එක යවනවා (“lamp එක order වුණා!”).",
    {
      body: [
        p(
          "Shop එක ලියුම බලනවා. Ana ගේ sticker එක තියෙනවද? ඔව්. එයාගේම අකුරුද? ඔව්. අපේ කොළයක්ද? ඔව්! “එහෙනම් හරි.” ඒකේ තියෙන හැමදේම ඇත්ත. ඒ ගැන දන්නේ නැත්තේ Ana විතරයි.",
        ),
      ],
      example: [
        p("Bank එක ඔයාගේ signature එක බලනවා. හැබැයි sign කරද්දී උඩින් තිබුණේ මොකක්ද කියලා දන්නේ නැහැ."),
      ],
    },
    {
      body: [
        list(
          [
            "CSRF token එකකින් වැඩක් නැහැ",
            "frame එකේ තියෙන form එක shop එකේම එකක්, ඒ නිසා ඒකේ හරි token එක තියෙනවා.",
          ],
          [
            "ආවේ කොහෙන්ද කියලා බැලුවත් වැඩක් නැහැ",
            "ඒක යැව්වේ shop එකේම page එක නිසා, browser එක කියන්නේ Sec-Fetch-Site: same-origin කියලා.",
          ],
          ["CSRF එක්ක වෙනස", "එතන request එක බොරු. මෙතන request එක ඇත්ත, බොරු Ana ගේ අදහස විතරයි."],
          ["රවට්ටන page එකට මුකුත් කියවන්න බැහැ", "ඒකට ඕනෙත් නැහැ."],
          [
            "Frame එක ඇතුළේ Ana sign in වෙලා ඉන්න ඕනේ",
            "මෙතන cookie එක SameSite=None, ඒ නිසා ඒක යනවා (පියවර 6).",
          ],
        ),
      ],
      example: [code("http", "Shop එකට පේන දේ", exampleCode.believes)],
    },
  ),

  // ----- පරිච්ඡේදය 2: ඔයාගේ frame එකේ නෙවෙයි --------------------------------------------------------
  "nobodys-frame": step(
    "කාගෙවත් frame එකක නෙවෙයි",
    "Shop එක දැන් page එකත් එක්ක තව පේළියක් යවනවා (“frame කරන්න බැහැ”). රවට්ටන page එක ආයෙත් shop එක ගේනවා. Page එක එනවා, හැබැයි browser එක ඒක පෙන්නන්නේ නැහැ (“හිස්”). Ana balloon එක click කරනවා, click වෙන්නේ ඒක විතරයි (“balloon එක විතරයි”).",
    {
      body: [
        p(
          "Shop එක magic කොළ ගන්නවා. ඒවා උඩින් මොනවාහරි තිබ්බ ගමන් අකුරු ඔක්කොම නැති වෙනවා! නාඳුනන කෙනා card එක උඩින් තියනවා. Ana නම ලියනවා, හැබැයි යට කොළේ sign කරන්න මුකුත් නැහැ.",
        ),
      ],
      example: [p("ගොළුබෙල්ලෙක් වගේ. ඇල්ලුවොත් කටුව ඇතුළට යනවා.")],
    },
    {
      body: [
        list(
          [
            "එක response header එකක්",
            "Content-Security-Policy: frame-ancestors 'none'. Frame කරන්න පුළුවන් කාටද කියලා page එක කියනවා, browser එක ඒක අහනවා.",
          ],
          ["MDN සහ OWASP කියන්නේ 'none' දාන්න", "කාටහරි ඇත්තටම frame කරන්න ඕන නැත්නම්."],
          [
            "Header එකක් විදිහට විතරයි",
            "meta tag එකක තිබ්බොත් ගණන් ගන්නේ නැහැ. default-src එකෙන් මේක වෙන්නෙත් නැහැ.",
          ],
          ["හැම HTML page එකකම", "home page එකේ විතරක් නෙවෙයි."],
          [
            "Shop එකට request එක තාම එනවා",
            "CORS වල වගේම. Browser එක උත්තරේ පෙන්නන්නේ නැහැ, එච්චරයි. ඒ නිසා GET එකකින් කවදාවත් මුකුත් වෙනස් වෙන්න බැහැ.",
          ],
        ),
      ],
      example: [code("http", "මේ page එක කාටවත් frame කරන්න බැහැ", exampleCode.nobodysFrame)],
    },
  ),

  "only-friends": step(
    "යාළුවෝ එක්ක විතරයි",
    "යාළුවාගේ blog එකේ lamp එක තාම පේන්න ඕනේ. ඒ නිසා shop එක තමන්ටයි ඒ page එකටයි ඉඩ දෙනවා (“මමයි යාළුවායි”). යාළුවාගේ page එකේ frame එක පිරිලා (“shop එක පේනවා”). රවට්ටන page එකේ නැහැ (“හිස්”).",
    {
      body: [
        p(
          "හැබැයි දැන් scrapbook එකේ postcard එකත් හිස්! ඒ නිසා shop එක magic කොළේට කියනවා: “Ana ගේ යාළුවා ළඟදී අකුරු තියාගන්න.” නාඳුනන කෙනා ළඟදී තාම නැති වෙනවා.",
        ),
      ],
      example: [p("පවුලේ අයට ඇරෙන්න හැමෝටම බුරන බල්ලෙක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "සම්පූර්ණ origins list එකක්",
            "frame-ancestors 'self' https://friend.example. 'self' කියන්නේ ඔයාගේම origin එක, subdomains නෙවෙයි.",
          ],
          [
            "වටේ තියෙන හැම page එකක්ම බලනවා",
            "යාළුවාගේ page එකත් නාඳුනන කෙනෙක්ගේ එකක් ඇතුළේ නම්, frame එක හිස් (MDN).",
          ],
          ["List එකේ ඉන්න යාළුවෙක්ටත් Ana ව රවට්ටන්න පුළුවන්", "ඒ නිසා list එක පොඩියට තියන්න."],
          [
            "X-Frame-Options කියන්නේ පරණ header එක",
            "ඒක දන්නේ DENY සහ SAMEORIGIN විතරයි. දෙකම තියෙනවා නම්, ගණන් ගන්නේ frame-ancestors.",
          ],
          ["ALLOW-FROM දැන් වැඩ නැහැ", "browsers මුළු header එකම ගණන් ගන්නේ නැහැ, page එක හැමෝටම ඇරිලා."],
        ),
      ],
      example: [code("http", "Shop එකයි යාළුවෙකුයි", exampleCode.onlyFriends)],
    },
  ),

  sticker: step(
    "Sticker එක ගෙදර",
    "එක page එකක shop එකට header එක අමතක වෙලා (“header එක අමතකයි”). හැබැයි දැන් cookie එකට නීතියක් තියෙනවා. ඒ නිසා රවට්ටන page එකට shop එක ගේන්න පුළුවන්, හැබැයි Ana ගේ cookie එක යන්නේ නැහැ (“sign in වෙලා නැහැ”). Ana balloon එක click කරනවා, order එක shop එකට එනවා, කාගෙන්ද කියලා shop එක දන්නේ නැහැ (“මේ කවුද?”).",
    {
      body: [
        p(
          "Shop එක ගන්නේ Ana ගේ sticker එක තියෙන ලියුම් විතරයි. ගෙදරදී Ana හැමදේකම එකක් අලවනවා. හැබැයි නාඳුනන කෙනෙක්ගේ මේසේදී stickers තියෙන්නේ ගෙදර ලාච්චුවේ. ඒ නිසා යට තියෙන ලියුමේ එකක් නැහැ, shop එක ඒක විසි කරනවා.",
        ),
      ],
      example: [p("Swimming pool එකට යද්දී ගෙදර යතුර ගෙදරම තියලා යනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "SameSite=Lax හෝ Strict",
            "වෙන site එකක page එකක් ඔයාගේ එක frame එකක පෙන්නුවොත්, cookie එක යන්නේ නැහැ. ඒ නිසා frame එකේ sign in වෙලා නැහැ, click කරන්න වටින දෙයක් නැහැ.",
          ],
          [
            "ඒක දෙවෙනි lock එක, පළවෙනි එක නෙවෙයි",
            "MDN කියන්නේ “partial mitigation” එකක් කියලා. Page එක තාම පේනවා.",
          ],
          ["ඔයාගේම subdomains වලින් ආරක්ෂා වෙන්නේ නැහැ", "ඒවා එකම site එක, ඒ නිසා cookie එක යනවා."],
          ["Sign in ඕන නැති තැන් වලට වැඩක් නැහැ", "නවත්තගන්න cookie එකක් නැහැනේ."],
          ["ඔයාම දාන්න", "හැම browser එකක්ම ඔයා වෙනුවෙන් දාන්නේ නැහැ (CSRF module එක)."],
        ),
      ],
      example: [code("http", "ගෙදර ඉන්න cookie එකක්", exampleCode.sticker)],
    },
  ),

  // ----- පරිච්ඡේදය 3: ඇත්ත app එකක ----------------------------------------------------------------
  "has-to-be": step(
    "Frame එකක තියෙන්නම ඕන නම්",
    "හැමෝටම තමන්ගේ page එකේ දාන්න පුළුවන් පොඩි button එකක් shop එක හදනවා (“Buy button එක”), රවට්ටන page එකටත් පුළුවන්. Ana balloon එක click කරනවා, ඒ කියන්නේ හැංගිලා තියෙන button එක. හැබැයි ඒකෙන් මුකුත් order වෙන්නේ නැහැ. Shop එකේම window එකක් open වෙනවා (“lamp එකක් ඕනෙද?”). Ana එපා කියනවා (“order එකක් නැහැ”).",
    {
      body: [
        p(
          "සමහර කොළ අනිත් අයගේ පොත් වල තියෙන්නම ඕනේ. ඒ නිසා shop එක දැන් ඒවායේ “මට lamp එකක් ඕනේ” කියලා ලියන්නේ නැහැ. ලියන්නේ: “මගෙන් අහන්න!” එතකොට shop එක Ana ගේ දොර ළඟට එනවා: “ඔයාට lamp එකක් ඕනෙද?” “එපා!”",
        ),
      ],
      example: [p("දොරේ bell එක වගේ. ඕනම කෙනෙක්ට ගහන්න පුළුවන්, හැබැයි දොර තාම වහලා.")],
    },
    {
      body: [
        list(
          [
            "හැමෝටම frame කරන්න පුළුවන් නම්, click එක හොරකම් කරපු එකක් කියලා හිතන්න",
            "ඒ නිසා එක click එකකින් වැදගත් දෙයක් වෙන්න දෙන්න එපා.",
          ],
          [
            "ඔයාගේම window එකක අහන්න",
            "වෙන්න යන දේ ඒකේ පේනවා, ඒක frame කරන්න බැහැ. Payment buttons, sign-in pages වැඩ කරන්නේ මෙහෙමයි.",
          ],
          [
            "ලොකු දේවල් වලට තව දෙයක් ඉල්ලන්න",
            "passkey එකක්, නැත්නම් ආයෙත් password එක, server එකෙන් check කරලා (OWASP).",
          ],
          [
            "Frame එක ඇතුළේ confirm() box එකක් ඊට වඩා දුර්වලයි",
            "browsers වලට ඒක නොපෙන්නා ඉන්න පුළුවන් (OWASP).",
          ],
          ["වෙන් කරන්න", "button එකට frame කරන්න පුළුවන් පොඩි page එකක්. අනිත් pages ඔක්කොටම 'none'."],
        ),
      ],
      example: [
        code(
          "text",
          "Frame කරන්න එකක්, අහන්න එකක්",
          twoPages("/confirm open කරනවා", "Lamp එකක් 25ට ඕනෙද?"),
        ),
      ],
    },
  ),

  "next-app": step(
    "Next.js app එකකදී",
    "Shop එක හැම page එකක් එක්කම header එක යවනවා (“හැම page එකකම ✓”). Ana shop එකට කෙලින්ම යනවා, ඔක්කොම කලින් වගේමයි (“shop එක: වැඩ ✓”). ඊට පස්සේ එයා රවට්ටන page එක open කරනවා, ඒකේ frame එකේ මුකුත් නැහැ (“හිස්”).",
    {
      body: [
        p(
          "Shop එක එක එක ලියුමට අතින් magic කරන්නේ නැහැ. Magic කොළ ලොකු පෙට්ටියක් ගන්නවා. දැන් කාටවත් අමතක වෙන්නේ නැහැ.",
        ),
      ],
      example: [p("Lights තමන්ම පත්තු වෙන cars වගේ.")],
    },
    {
      body: [
        list(
          ["next.config.js එකේ", "headers() එකෙන් හැම page එකකටම දානවා."],
          ["දැනටමත් CSP එකක් තියෙනවා නම්", "frame-ancestors එකටම දාන්න (CSP module එක)."],
          [
            "Static export එකකට server එකක් නැහැ",
            "ඒ නිසා headers() වැඩ නැහැ (Next.js). ඒක යවන්න ඕනේ host එක: CDN එකක්, nginx, Vercel. archi-verse එහෙම site එකක්.",
          ],
          [
            "Try කරලා බලන්න",
            "ඔයාගේ page එක වෙන origin එකක frame එකකට දාන්න. Frame එක හිස්, ඇයි කියලා console එකේ තියෙනවා.",
          ],
          ["Test කරන්න", "header එක බලන automatic test එකකින්, ඒක නැති වුණොත් දැනගන්න පුළුවන්."],
        ),
      ],
      example: [code("text", "හැම page එකකම", exampleCode.nextApp)],
    },
  ),

  // ----- Scenario: තමන්වම බලාගන්න ලියුම --------------------------------------------------------------
  "guard-asleep": step(
    "මුරකාරයා නිදාගන්නවා",
    "Header එක වෙනුවට shop එක page එකට script එකක් දානවා (“මුරට script එකක්”). ඕනම frame එකකින් එළියට පනින්නයි ඒක තියෙන්නේ. හැබැයි රවට්ටන page එකේ frame එක scripts වලට ඉඩ දෙන්නේ නැහැ (“scripts: off”). මුරකාරයා ඇහැරෙන්නේ නැහැ, Ana balloon එක click කරනවා, order එක යනවා (“lamp එක order වුණා!”). අන්තිමට shop එක header එකම දානවා (“frame කරන්න බැහැ”), frame එකේ මුකුත් නැහැ (“හිස්”).",
    {
      body: [
        p(
          "ලියුමේ පොඩි මුරකාරයෙක් ඉන්නවා. “කවුරුහරි මගේ උඩින් card එකක් තිබ්බොත්, මම කෑගහනවා!” හැබැයි නාඳුනන කෙනා නැළවිලි ගීයක් කියනවා, මුරකාරයාට නින්ද යනවා. Magic කොළේට මුරකාරයෙක් ඕනේ නැහැ. ඒකට නින්ද යන්නේ නැහැනේ.",
        ),
      ],
      example: [p("ඕනම කෙනෙක්ට plug එක ගලවන්න පුළුවන් alarm clock එකක් වගේ.")],
    },
    {
      body: [
        list(
          ["මේකට කියන්නේ frame busting", "frame එකක ඉන්නවා කියලා දැකලා, ඒකෙන් එළියට පනින script එකක්."],
          [
            "වැඩ කරන්නේ run වුණොත් විතරයි",
            "ඒක තීරණය කරන්නේ එළියේ page එක. Frame එකක sandbox එකෙන් scripts off කරලා, forms වලට ඉඩ දෙන්න පුළුවන්.",
          ],
          [
            "Sandbox එකක් නැති වුණත්",
            "frame එකේ page එකට එළියේ එක තනියම මාරු කරන්න Chromium ඉඩ දුන්නේ නැහැ.",
          ],
          ["OWASP මේ වගේ script එකක් තියාගන්නේ", "ගොඩක් පරණ browsers වලට විතරයි."],
        ),
      ],
      example: [
        code(
          "text",
          "තීරණය කරන්නේ කවුද?",
          helps("script එකක්: එළියේ page එක", "frame-ancestors: ඔයාගේ page එක"),
        ),
      ],
    },
  ),

  // ----- Scenario: frame එකක්වත් නැහැ ---------------------------------------------------------------
  "two-clicks": step(
    "ඉක්මන් clicks දෙකක්",
    "රවට්ටන page එක clicks දෙකක් ඉල්ලනවා (“double-click කරන්න!”). ඒකට පිටිපස්සෙන් shop එකේ ඇත්ත page එක, Ana sign in වෙලා, වෙනම window එකක open වෙලා (“shop එක: පිටිපස්සේ”). පළවෙනි click එකෙන් රවට්ටන page එක නැති වෙනවා (“ගියා!”). දෙවෙනි එක වදින්නේ shop එකේ button එකට (“lamp එක order වුණා!”). මෙතනින් පස්සේ, order කරන්න කලින් shop එක Ana ගේ passkey එක ඉල්ලනවා (“Ana ගෙන් අහනවා”).",
    {
      body: [
        p(
          "“මේ card එකට ඉක්මනට දෙපාරක් තට්ටු කරන්න!” නාඳුනන කෙනා කියනවා. Ana එක පාරක් තට්ටු කරනවා, එකපාරටම එයා card එක අදිනවා. දෙවෙනි පාර වදින්නේ පිටිපස්සේ තිබුණ ලියුමට.",
        ),
      ],
      example: [p("ඔයා වාඩි වෙන වෙලාවටම කවුරුහරි පුටුව අදිනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "මේකට කියන්නේ DoubleClickjacking (Paulos Yibelo, 2024)",
            "windows දෙකක් තියෙනවා, frame එකක් නැහැ, ඒ නිසා frame-ancestors, X-Frame-Options වලින් වැඩක් නැහැ.",
          ],
          [
            "Lax cookies වලිනුත් වැඩක් නැහැ",
            "shop එකේ page එක සාමාන්‍ය විදිහට open වෙන නිසා, cookie එකත් යනවා.",
          ],
          [
            "විසඳුම (OWASP)",
            "වැදගත් දේවල් වලට, වෙන්න යන දේ පෙන්නලා, Ana ගෙන් හරියට අහන්න, server එක check කරන passkey එකකින් වගේ.",
          ],
          ["Mouse එක හෙල්ලෙනකම් off වෙලා තියෙන buttons", "ඒක අමතර ආරක්ෂාවක්, ඒක විතරක් මදි."],
        ),
      ],
      example: [
        code(
          "text",
          "Windows දෙකක්, frame එකක් නැහැ",
          helps("frame-ancestors, X-Frame-Options", "order එකට කලින් passkey එකක්"),
        ),
      ],
    },
  ),
};
