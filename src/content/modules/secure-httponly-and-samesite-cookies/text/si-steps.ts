import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode, whenSent } from "./shared";

const SENT = { sent: "යනවා", notSent: "යන්නේ නැහැ" };

/**
 * Secure, HttpOnly and SameSite Cookies module, Sinhala step text. SERVER ONLY. Friendly spoken
 * style; technical terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/secure-httponly-and-samesite-cookies.md (approved 2026-12-07).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: රහසක් විදිහට තියාගන්නවා --------------------------------------------------------
  "no-rules": step(
    "නීති නැති cookie එකක්",
    "වැරදි තුනක් එකක් පස්සේ එකක් වෙනවා. HTTPS නැති café Wi-Fi එකේදී cookie එක කවුරුහරි අහගන්නවා (“අහගත්තා: 8f3a”). Page එකේ නරක script එකක් ඒක කියවලා එළියට යවනවා (“කියෙව්වා: 8f3a”). තව site එකක් browser එකෙන් request එකක් යවනවා, cookie එකත් ඒත් එක්ක යනවා (“වෙන කෙනෙක් වෙනුවෙන් ආවා”).",
    {
      body: [
        p(
          "Play centre එකේ ඔයාගේ අංකය තියෙන sticker එක මතකද? ඒකට තාම නීති නැහැ. යන ගමන් අයට හොරෙන් බලන්න පුළුවන්. දඟ ළමයෙක්ට කියවන්න පුළුවන්. කවුරුහරි ඔයාව desk එකට තල්ලු කළොත්, sticker එක දැකලා aunty එයාට ඕන දේ කරනවා.",
        ),
      ],
      example: [p("ගෙදර address එක ලියලා තියෙන යතුරක් වගේ.")],
    },
    {
      body: [
        list(
          ["Cookie එකක් password එකක් වගේමයි", "session එක තියෙනකම්, ඒක යවන ඕනම කෙනෙක් Ana."],
          [
            "නීති නැත්නම් හැමතැනම යනවා",
            "සාමාන්‍ය HTTP වලිනුත් යනවා, page එකේ ඕනම script එකකට කියවන්න පුළුවන්, Lax default විදිහට නොදාන browsers වල, වෙන sites නිසා යන requests එක්කත් යනවා.",
          ],
          [
            "අනතුරු තුනකට attributes තුනක්",
            "Secure (අහගන්න එක), HttpOnly (script එකක් කියවන එක), SameSite (වෙන site එකක් නිසා යන එක). එකින් එක වෙනස්, ඒ නිසා තුනම ඕනේ.",
          ],
        ),
      ],
      example: [code("http", "Value එකක් විතරක් තියෙන cookie එකක්", exampleCode.noRules)],
    },
  ),

  secure: step(
    "Secure",
    "Ana café Wi-Fi එකේදී පරණ http:// link එකක් click කරනවා. මේ පාර browser එක cookie එක තියාගන්නවා (“http: cookie එක මෙතනම”), ඒ නිසා අහගන්න දෙයක් නැහැ (“අහගන්න දෙයක් නැහැ”). Shop එක එයාව HTTPS වලට යවනවා. දැන් cookie එක යනවා, හැබැයි Wi-Fi එකට ඒක කියවන්න බැහැ (“පේන්නේ පටලැවිල්ලක්”).",
    {
      body: [
        p(
          "පළවෙනි නීතිය: කාටවත් හොරෙන් බලන්න බැරි, වහපු උමඟ ඇතුළේදී විතරක් sticker එක පෙන්නන්න. උමඟක් නැත්නම් අත සාක්කුවේ දාගන්න.",
        ),
      ],
      example: [p("Postcard එකක නෙවෙයි, අලවපු ලියුම් කවරයක යවන ලියුමක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "කරන දේ",
            "browser එක cookie එක යවන්නේ HTTPS වලින් විතරයි (localhost සාමාන්‍යයෙන් secure විදිහට ගන්නවා). මේක අලුත් cookie standard එකේ draft එක, 6265bis §4.1.2.5 වල තියෙන්නේ. http: page එකකට මේ වගේ cookie එකක් දාන්නත් බැහැ.",
          ],
          [
            "HTTPS විතරක් තියෙන site එකකටත් ඕනේ",
            "network එකේ ඉන්න attacker කෙනෙක්ට ඕනම සාමාන්‍ය HTTP request එකක් http://shop.example වලට හරවන්න පුළුවන්. Secure නැත්නම්, ඔයාගේ server එක එතන අහගෙන නැතත් browser එක cookie එක දානවා (§8.3).",
          ],
          ["HSTS ත් දාන්න", "ඒකෙන් ඔයාගේ site එකට මුල ඉඳන්ම HTTPS පාවිච්චි කරන්න කියලා browser එකට කියනවා."],
          [
            "නොකරන දේ",
            "cookie එක ආරක්ෂා වෙන්නේ යන ගමනේදී, browser එක ඇතුළේ නෙවෙයි. Scripts වලට තාම කියවන්න පුළුවන් (පියවර 3).",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "HTTPS වලින් විතරයි",
          whenSent("Set-Cookie: id=8f3a…; Secure", SENT, [
            ["https://shop.example", true],
            ["http://shop.example", false],
          ]),
        ),
      ],
    },
  ),

  "http-only": step(
    "HttpOnly",
    "Page එකේ නරක script එකක් cookie එක කියවන්න හදනවා, මුකුත් හම්බවෙන්නේ නැහැ (“script එකට පේන්නේ නැහැ”), ඒ නිසා වෙන site එකකට මුකුත් ලැබෙන්නේ නැහැ (“cookie එකක් ලැබුණේ නැහැ”). Ana orders බලද්දී cookie එක පුරුදු විදිහටම යනවා (“8f3a = Ana ✓”).",
    {
      body: [
        p(
          "දෙවෙනි නීතිය: sticker එක, desk එකේ aunty ට විතරක් අරින්න පුළුවන් වහපු සාක්කුවක දානවා. ඔයා ඒක හැමතැනම අරන් යනවා, හැබැයි ඔයාට බලන්න බැහැ, ඔයාත් එක්ක සෙල්ලම් කරන දඟ ළමයෙක්ටත් බැහැ.",
        ),
      ],
      example: [
        p("Bank card එකේ chip එක වගේ: machine එකට පාවිච්චි කරන්න පුළුවන්, ඇතුළේ තියෙන දේ ඔයාට කියවන්න බැහැ."),
      ],
    },
    {
      body: [
        list(
          [
            "කරන දේ",
            "cookie එක document.cookie එකෙනුයි අනිත් script APIs වලිනුයි අයින් කරනවා (6265bis §4.1.2.6). Scripts වලට ඒක කියවන්නවත් උඩින් ලියන්නවත් බැහැ.",
          ],
          [
            "ඔයාගේම code එකට පාඩුවක් නැහැ",
            "cookie එක fetch() එක්ක තාම යනවා (MDN). Sign in වෙලා ඉන්නේ කවුද කියලා දැනගන්න server එකෙන් අහන්න, උදාහරණයක් විදිහට GET /me.",
          ],
          [
            "Session id එක localStorage එකේ තියන්න එපා",
            "page එකේ ඕනම script එකකට ඒක කියවන්න පුළුවන්, ඒකට HttpOnly කියලා දෙයක් නැහැ (OWASP).",
          ],
          [
            "නොකරන දේ",
            "script එක නවත්තන එක. Page එක open වෙලා තියෙනකම් ඒකට තාම Ana විදිහට වැඩ කරන්න පුළුවන් (scenario “නැවතුණු script එක”).",
          ],
        ),
      ],
      example: [code("text", "Script එකකට පේන දේ", exampleCode.httpOnly)],
    },
  ),

  // ----- පරිච්ඡේදය 2: වෙන site එකක් ඉල්ලද්දී --------------------------------------------------------
  "same-site": step(
    "එකම site එකද, නැද්ද?",
    "Shop එකේ blog එක (“එකම site එක”) shop එකේ පින්තූරයක් තියෙන page එකක් Ana ට පෙන්නනවා. Browser එක ඒක ගේනවා, cookie එකත් එක්ක යනවා (“cookie එකත් එක්ක”). ඊට පස්සේ වෙන site එකක් (“එකම site එක නෙවෙයි”) ඒ පින්තූරෙම පෙන්නනවා. මේ පාර cookie එකක් නැහැ (“cookie එක නැතුව”).",
    {
      body: [
        p(
          "තුන්වෙනි නීතිය තීරණය වෙන්නේ ඔයාව එව්වේ කවුද කියන එකෙන්. Shop එකයි blog එකයි එකම play centre එකේ කාමර දෙකක්, ඒ නිසා එකම පවුලේ. පාරෙන් එහා පැත්තේ තැන, ලස්සනට පෙනුණත්, පවුලේ නෙවෙයි.",
        ),
      ],
      example: [p("එකම building එකේ ගෙවල් දෙකකට එක ඉස්සරහ දොරයි. පාරෙන් එහා ගෙදරට ඒක නෙවෙයි.")],
    },
    {
      body: [
        list(
          [
            "Site එකක් කියන්නේ scheme එකයි registrable domain එකයි",
            "https සහ shop.example. Subdomains සහ ports වැදගත් නැහැ; මෙතනදී http සහ https කියන්නේ sites දෙකක් (MDN).",
          ],
          [
            "Registrable domain එක",
            "තීරණය කරන්නේ Public Suffix List එක: ඒ list එකේ suffix එකකුයි තව එක කෑල්ලකුයි. github.io ඒකේ තියෙනවා, ඒ නිසා ana.github.io සහ ben.github.io sites දෙකක්.",
          ],
          [
            "Origin එකක් නෙවෙයි",
            "ඒකට සම්පූර්ණ host එකයි port එකයිත් අයිතියි. Blog එක shop එකේම site එක, හැබැයි වෙන origin එකක්.",
          ],
          [
            "වැදගත් වෙන්නේ request එකට හේතුව කවුද කියන එක",
            "browser එක ඒක යන තැන, address bar එකේ page එකත් එක්කයි, අතරමැද හැම frame එකකුත් එක්කයි බලනවා (6265bis §5.2).",
          ],
          [
            "SameSite ඔයාගේම subdomains වලින් ආරක්ෂා කරන්නේ නැහැ",
            "blog එක hack වුණොත්, ඒකේ requests same-site.",
          ],
        ),
      ],
      example: [code("text", "https://shop.example එක්ක එකම site එකද?", exampleCode.sites)],
    },
  ),

  strict: step(
    "Strict",
    "හොඳ site එකක Ana ගේ order එකට link එකක් තියෙනවා, එයා ඒක click කරනවා. Browser එක cookie එක තියාගන්නවා (“Strict: cookie එක මෙතනම”), ඒ නිසා shop එක එයාව අඳුනන්නේ නැහැ (“ඔයා කවුද?”). ඊට පස්සේ shop එක ඇතුළේ දෙයක් click කරනවා. Cookie එක යනවා, එයා sign in වෙලාමයි (“8f3a = Ana ✓”).",
    {
      body: [
        p(
          "තදම නීතිය: එළියේ කවුරුහරි ඔයාව එව්වොත්, අත සාක්කුවෙන් ගන්න එපා. “අර බලන්න!” කියලා විතරක් කියපු හොඳ යාළුවෙක් වුණත්. ඒ නිසා aunty ඔයා කවුද කියලා අහනවා. තනියම ඇතුළට ගියාම වැඩ.",
        ),
      ],
      example: [p("වෙන කෙනෙක් එවපු හැමෝම, හොඳම යාළුවා එව්වත්, ආපහු හරවන doorman කෙනෙක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "SameSite=Strict",
            "cookie එක යවන්නේ same-site requests එක්ක විතරයි. Search results, webmail, web එකේ chat apps වල links එන්නේ ඒක නැතුව.",
          ],
          [
            "ඒක sign out වුණා වගේ පේනවා විතරයි",
            "address එක type කළත්, bookmark එකකින් ගියත්, shop එක ඇතුළේ ඊළඟ click එකෙනුත් cookie එක එනවා.",
          ],
          [
            "නිර්දේශ කරන්නේ කවුද?",
            "Session cookies වලට OWASP කැමති Strict වලට; MDN කියන්නේ Lax සාධාරණ default එකක් කියලා. Links වලින් අය එන්නේ නැති, banks සහ admin tools වගේ sites වලට Strict හොඳයි.",
          ],
          [
            "නැත්නම් cookies දෙකක් (6265bis §8.8.2)",
            "වටේ බලන්න Lax එකක්, දෙයක් වෙනස් කරන්න ඕන වෙන Strict එකක්.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Strict, cookie එක යවන වෙලාවල්",
          whenSent("SameSite=Strict", SENT, [
            ["shop එක ඇතුළේ", true],
            ["type කළා / bookmark", true],
            ["වෙන site එකක link", false],
            ["වෙන site එකක form", false],
          ]),
        ),
      ],
    },
  ),

  lax: step(
    "Lax",
    "ආයෙත් ඒ හොඳ link එකම. මේ පාර cookie එක යනවා, Ana order එක දකිනවා (“link: cookie එකත් එක්ක”). ඊට පස්සේ නරක site එකක, එයාගේ email address එක මාරු කරන්න හදන හැංගුණු form එකක් තියෙනවා. Browser එක cookie එක තියාගන්නවා (“form: cookie එක නැතුව”), shop එක ඒක ප්‍රතික්ෂේප කරනවා.",
    {
      body: [
        p(
          "ටිකක් හිතවත් නීතියක්: එළියේ කෙනෙක් පාර පෙන්නුවා විතරක් නම්, sticker එක පෙන්නලා වටේ බලන්න පුළුවන්. හැබැයි එයාලා desk එකට දෙන්න කොළයක් දුන්නොත්, අත සාක්කුවෙන් ගන්න එපා.",
        ),
      ],
      example: [
        p("කවුද ආවේ කියලා බලන්න දොර අරිනවා, හැබැයි නාඳුනන කෙනෙක් ගේන කිසිම දෙයකට අත්සන් කරන්නේ නැහැ වගේ."),
      ],
    },
    {
      body: [
        list(
          [
            "SameSite=Lax",
            "Strict වගේමයි, එක වෙනසක් එක්ක. Ana වෙන site එකක ඉඳන් shop එකට යද්දීත් (top-level navigation එකක්), GET වගේ safe method එකකින් නම්, cookie එක යවනවා (6265bis §5.6.7.1). POST, fetch(), පින්තූර, frames එක්ක නැහැ.",
          ],
          ["හැමදාටම හොඳ තේරීමක්", "links වැඩ, හැංගුණු forms වැඩ නැහැ."],
          [
            "ලියලාම දාන්න",
            "SameSite නැත්නම් Chromium browsers Lax ගන්නවා, අනිත් ඒවා වෙනස් (MDN). ඒ default එක දුර්වලයි: අලුත් cookie එකක් විනාඩි දෙකක් යනකම් POST එක්කත් යවනවා.",
          ],
          [
            "CSRF ආරක්ෂාව මේක විතරක් නෙවෙයි",
            "දෙයක් වෙනස් කරන GET එකක් තාම අනතුරක්, ඔයාගේම subdomains ත් එහෙමයි. CSRF token එකක් තියාගන්න (OWASP; CSRF module එක).",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "වෙන site එකක ඉඳන්, Lax යවන වෙලාවල්",
          whenSent("SameSite=Lax", SENT, [
            ["<a href>", true],
            ["<form method=get>", true],
            ["<form method=post>", false],
            ["fetch(), <img>", false],
            ["<iframe>", false],
          ]),
        ),
      ],
    },
  ),

  // ----- පරිච්ඡේදය 3: අයිති තැන --------------------------------------------------------------------
  none: step(
    "None",
    "Shop එකේ page එකේ වෙන site එකක chat box එකක් තියෙනවා, ඒකට තමන්ගේම cookie එකක් තියෙනවා. Lax එක්ක, chat එක Ana ව අඳුනන්නේ නැහැ (“chat: ඔයා කවුද?”). None එක්ක, අඳුනනවා (“None: ආයෙත් hello”). හැබැයි තව browser එකක් මේ වගේ cookies block කරනවා (“මෙතන block”). Partitioned එකෙන් මේ shop එකට විතරක් වෙනම jar එකක් ඉල්ලනවා (“Partitioned: තමන්ගේම jar”).",
    {
      body: [
        p(
          "Play centre එකේ ice cream van එකක් තියෙනවා. ඒක වෙන කෙනෙක්ගේ, ඒකට තමන්ගේම stickers තියෙනවා. Play centre එක ඇතුළේ ඒවා වැඩ කරන්නේ “මාව හැමතැනම පෙන්නන්න” කියලා නීතියක් තිබුණොත් විතරයි. සමහර play centres ඒකට ඉඩ දෙන්නේ නැහැ, මොකද van එකට ඔයා යන යන තැන පස්සෙන් එන්න පුළුවන්.",
        ),
      ],
      example: [p("පොත් කඩයක් ඇතුළේ කෝපි කඩයක් වගේ. ඒකේ loyalty card එක පොත් කඩේ එක නෙවෙයි.")],
    },
    {
      body: [
        list(
          [
            "SameSite=None; Secure",
            "request එකට හේතුව කවුරු වුණත්, හැම එකක් එක්කම යවනවා. Secure නැත්නම් browser එක cookie එක ගණන් ගන්නේ නැහැ (6265bis §5.7).",
          ],
          [
            "මේක embed කරන දේවල් වලට",
            "chat, payment, video frames වගේ. ඔයාගේම session එකට කවදාවත් එපා.",
          ],
          [
            "විශ්වාස කරන්න බැහැ",
            "මේවා third-party cookies. Default විදිහටම Firefox හැම site එකකටම වෙනම jar එකක් තියාගන්නවා, Safari ටත් ඒ වගේ ආරක්ෂාවන් තියෙනවා; Chrome block කරන්නේ Incognito එකේදී, නැත්නම් user කිව්වොත් විතරයි (MDN, 2026 ජූනි).",
          ],
          [
            "Partitioned (CHIPS)",
            "මේකෙන් frame එක තියෙන හැම site එකකටම වෙනම jar එකක් ඉල්ලනවා. Chat එකට මේ shop එකේදී Ana ව මතකයි, හැබැයි ඊළඟ එකට පස්සෙන් යන්න බැහැ.",
          ],
          ["Embed කරන කොටස ඔයාගේම නම්", "subdomain එකක දාන්න: එතකොට එකම site එක, Lax ඇති."],
        ),
      ],
      example: [code("http", "Shop එකේ නෙවෙයි, chat එකේ cookie එක", exampleCode.chat)],
    },
  ),

  "one-home": step(
    "එක ගෙදරයි",
    "මුලින්ම cookie එකේ Domain=shop.example තියෙනවා. Ana blog එක කියවද්දී, blog එකටත් ඒක ලැබෙනවා (“8f3a මෙතනටත්”). ඊට පස්සේ shop එක ඒකට __Host- නමක් දෙනවා. දැන් blog එකට මුකුත් නැහැ (“cookie එකක් නැහැ”), shop එකට ලැබෙනවා (“මෙතනට විතරයි ✓”). අන්තිමට cookie එකට නීති ඔක්කොම තියෙනවා (“නීති ඔක්කොම ✓”).",
    {
      body: [
        p(
          "අන්තිම නීතිය: ඔයාගේ sticker එක වැඩ කරන්නේ එක desk එකක විතරයි, building එකේ හැම කාමරේම නෙවෙයි. දැන් නීති ඔක්කොම තියෙනවා: උමඟේදී විතරයි, වහපු සාක්කුවේ විතරයි, නාඳුනන අය එව්වොත් නැහැ, මේ desk එකට විතරයි.",
        ),
      ],
      example: [p("මුළු building එකම නෙවෙයි, ඔයාගේ ගෙදර විතරක් අරින යතුරක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "Domain එකෙන් පුළුල් වෙනවා",
            "ඒක නොදැම්මොත් cookie එක ලැබෙන්නේ හරියටම ඒ host එකට විතරයි. Domain=shop.example දැම්මොත් හැම subdomain එකකටම ලැබෙනවා (6265bis §4.1.2.3).",
          ],
          [
            "Subdomains වලට ලියන්නත් පුළුවන්",
            "blog එකට shop.example වලට cookie එකක් දාන්න පුළුවන්, ඒක කාගෙද කියලා shop එකට කියන්න බැහැ (§8.6). හොරෙන් session id එකක් දෙන එක විදිහක් ඒකයි (Session and Cookie Authentication module එක).",
          ],
          [
            "නමේ __Host- තිබුණාම දෙකම නවතිනවා",
            "Secure එක්ක, Path=/ එක්ක, Domain නැතුව නම් විතරයි browser එක මේ වගේ cookie එකක් ගන්නේ (§4.1.3.2).",
          ],
          ["Path කියන්නේ ආරක්ෂාවක් නෙවෙයි", "වෙන paths වල pages වලට ඒක මඟහරින්න පුළුවන් (§8.5)."],
          [
            "සම්පූර්ණ පේළිය පහළ තියෙනවා",
            "හැබැයි XSS වළක්වන එක, CSRF token එක, server එකේ sessions ඉවර කරන එක වෙනුවට නෙවෙයි.",
          ],
        ),
      ],
      example: [code("http", "සම්පූර්ණ recipe එක", exampleCode.recipe)],
    },
  ),

  // ----- Scenario: නැවතුණු script එක --------------------------------------------------------------
  "no-need-to-read": step(
    "කියවන්න ඕනේ නැහැ",
    "Shop එකේ page එකේ නරක script එකක් run වෙනවා. ඒකට cookie එක කියවන්න බැහැ (“script එකට පේන්නේ නැහැ”). ඒ නිසා නිකන්ම request එකක් යවනවා, browser එක cookie එක එකතු කරනවා (“email මාරුයි · 200 OK”). Ana page එක වැහුවාම script එක ඉවරයි (“page එක වැහුවා”), වෙන site එකට cookie එක ලැබුණෙම නැහැ (“cookie එකක් ලැබුණේ නැහැ”).",
    {
      body: [
        p(
          "දඟ ළමයාට ඔයාගේ sticker එක බලන්න බැහැ. හැබැයි ඔයාගේ අත අල්ලගෙන ඉන්නකම්, ඔයාව desk එකට ඇදගෙන ගිහින් දේවල් ඉල්ලන්න පුළුවන්. ඔයා ගෙදර ගියාම ඉවරයි.",
        ),
      ],
      example: [p("ගෙදර යතුර copy කරන්න බැරි, හැබැයි කුස්සියේ හිටගෙන ඉන්න කෙනෙක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "HttpOnly කරන්නේ cookie එක රහසක් කරන එක විතරයි",
            "attacker ට ඒක අරගෙන ගිහින් වෙන තැනක පාවිච්චි කරන්න බැහැ (OWASP).",
          ],
          [
            "අනිත් නීති මෙතනදී උදව් වෙන්නේ නැහැ",
            "script එක run වෙන්නේ shop එකේම page එකේ, ඒ නිසා requests same-site, CSRF token එකකුත් කියවන්න පුළුවන්.",
          ],
          [
            "ඇත්ත විසඳුම්",
            "මේ වගේ scripts එන්න දෙන්න එපා (XSS සහ CSP modules), වැදගත් වෙනස්කම් වලට කලින් ආයෙත් password එක අහන්න.",
          ],
          [
            "ඒත් HttpOnly වටිනවා",
            "session එකක් හොරකම් කරන එක වෙනුවට, සාමාන්‍යයෙන් page එක වහද්දී ඉවර වෙන දෙයක් වෙනවා.",
          ],
        ),
      ],
      example: [
        code("text", "HttpOnly එකෙන් වෙනස් වෙන දේ", [
          "cookie එක කියවන්න: බැහැ",
          "පස්සේ, වෙන තැනක: බැහැ",
          "දැන්, මේ page එකේ: පුළුවන්",
        ]),
      ],
    },
  ),

  // ----- Scenario: ගෙවලා sign out වෙනවා ------------------------------------------------------------
  "way-back": step(
    "Cookie එක නැතුව ආපහු එනවා",
    "Ana වෙන site එකකදී ගෙවනවා, ඒක එයාව form එකකින් (POST එකකින්) shop එකට ආපහු එවනවා. එයාගේ Lax cookie එක යන්නේ නැහැ (“POST: cookie එක මෙතනම”). Shop එක එයාව අඳුනන්නේ නැහැ (“ඔයා කවුද?”), අලුත් guest session එකක් පටන් ගන්නවා, අලුත් cookie එක එයාගේ එක වෙනුවට එනවා (“cookie: guest”). දැන් එයා ඇත්තටම sign out වෙලා.",
    {
      body: [
        p(
          "ඔයා පාරෙන් එහාට ගිහින් ගෙව්වා, එයාලා desk එකට දෙන්න කොළයක් දුන්නා. ඒ නිසා ඔයා අත සාක්කුවෙන් ගත්තේ නැහැ. Aunty ඔයාව අඳුනගත්තේ නැහැ, පරණ sticker එක උඩින් අලුත් guest sticker එකක් ඇලෙව්වා.",
        ),
      ],
      example: [p("ඔයා පැත්තේ දොරෙන් ආපහු ආපු නිසා hotel එක ඔයාගේ කාමරේ වෙන කෙනෙක්ට දෙනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "ඇයි මේක වෙන්නේ",
            "සමහර payment සහ sign-in services ආපහු එවන්නේ cross-site POST එකකින්, Lax cookie එක තියාගන්නවා.",
          ],
          [
            "ඇයි දිගටම එහෙම",
            "top-level response එකකට ඕනම cookie එකක් දාන්න පුළුවන් (6265bis §5.7), ඒ නිසා අලුත් guest session එකක් ඇත්ත එක උඩින් ලියවෙන්න පුළුවන්.",
          ],
          [
            "ඇයි tests වලට අහුවෙන්නේ නැත්තේ",
            "SameSite නැත්නම්, සමහර browsers විනාඩි දෙකකට වඩා අලුත් cookie එකක් තාම යවනවා.",
          ],
          [
            "විසඳුම",
            "/paid එක session එක නැතුව වැඩ කරන්න හදන්න: payment එකේම signature එක check කරලා, cookie එකක් දාන්නේ නැතුව, 303 කියන්න. එතකොට browser එක GET එකක් යවනවා, Lax cookie එක යවනවා.",
          ],
          [
            "විසඳුම නොවෙන දේ",
            "ඔයාගේ session එකට None දාන එක. Service එකට GET එකකින් ආපහු එවන්න පුළුවන් නම් ඒක ඉල්ලන්න.",
          ],
        ),
      ],
      example: [code("text", "වැඩ කරන ආපහු පාරක්", exampleCode.afterPaying)],
    },
  ),
};
