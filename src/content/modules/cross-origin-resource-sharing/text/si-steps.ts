import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { checks, exampleCode, origins, reviews } from "./shared";

/**
 * Cross-Origin Resource Sharing module, Sinhala step text. SERVER ONLY. Friendly spoken style;
 * technical terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/cross-origin-resource-sharing.md (approved 2026-12-08).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: Browser එක බැහැ කියන්නේ ඇයි --------------------------------------------------
  "same-house": step(
    "එකම ගෙදරද, නැද්ද?",
    "හැම තැනකම address එක පේනවා: shop එකේ page එක (“shop.example”), API එක (“api.shop.example”), වෙන site එකක page එක (“other.example”). Shop එකේ page එකට API එකෙන් දෙයක් ඕනේ. Browser එක addresses දෙක සංසන්දනය කරනවා (“origins දෙකක්”).",
    {
      body: [
        p(
          "Ana ඉන්නේ අංක 5 ගෙදර. ආච්චි ඉන්නේ ඒකට පිටිපස්සේ, අංක 5a ගෙදර. එකම පවුල! හැබැයි තැපැල් මාමාට ඒ ගෙවල් දෙකක්, මොකද දොරවල් දෙකක්. අපේ browser එකත් තැපැල් මාමා වගේම තදයි.",
        ),
      ],
      example: [p("ඔයාගේ phone number එකයි අම්මාගේ එකයි වගේ. එකම පවුල, numbers දෙකක්.")],
    },
    {
      body: [
        list(
          [
            "Origin එකක් කියන්නේ දේවල් තුනක්",
            "scheme එක (https), host එක (shop.example), port එක. එකක් වෙනස් නම්, ඒක වෙන origin එකක්.",
          ],
          [
            "Site එකක් කියන්නේ ඒක නෙවෙයි",
            "api.shop.example කියන්නේ shop.example එකේම site එක (cookie module එක), හැබැයි වෙන origin එකක්.",
          ],
          [
            "Same-origin policy එක",
            "page එකකට වෙන origins වලට යවන්නත්, එතනින් පින්තූර වගේ දේවල් පෙන්නන්නත් පුළුවන්. හැබැයි ඒකේ scripts වලට උත්තර කියවන්න බැහැ.",
          ],
          [
            "ඇයි?",
            "නැත්නම් ඔයා open කරන ඕනම page එකකට, ඔයාගේ cookies එක්ක, වෙන tab එකක තියෙන ඔයාගේ mails කියවන්න පුළුවන්.",
          ],
          ["CORS", "මේ නීතියට ඉඩ දෙන විදිහ ඒක."],
        ),
      ],
      example: [code("text", "එකම origin එකද, නැද්ද?", origins("https://shop.example එක්ක බැලුවොත්"))],
    },
  ),

  "kept-back": step(
    "අතට නොදෙන උත්තරේ",
    "Shop එකේ page එක lamp එකේ ගාණ අහනවා. Request එක API එකට එනවා, API එක උත්තර දෙනවා (“උත්තර දුන්නා: 200”). උත්තරේ ආපහු එනවා, හැබැයි browser එක ඒක page එකට දෙන්නේ නැහැ (“තියාගන්නවා”). Page එකට ලැබෙන්නේ error එකක් විතරයි (“CORS error”).",
    {
      body: [
        p(
          "Ana අල්ලපු ගෙදරට ලියනවා: “ඔයාලගේ lamp එක කීයද?” එයාලා උත්තරයක් එවනවා. හැබැයි ලියුම් ඔක්කොම අරින්නේ අම්මා. මේක අපේ ගෙදරින් නෙවෙයි කියලා දැකලා, අම්මා ඒක පැත්තකින් තියනවා. Ana ට ඇහෙන්නේ: “Sorry, බැහැ.”",
        ),
      ],
      example: [p("Customs එකේ තියෙන පාර්සලයක් වගේ. ඇවිල්ලා, හැබැයි ඔයාට ගන්න බැහැ.")],
    },
    {
      body: [
        list(
          [
            "Request එක ඇත්තටම ආවා",
            "API එක වැඩේ කරලා 200 කියලා උත්තර දුන්නා. Block වුණේ උත්තරේ කියවන එක විතරයි. ඒක order එකක් නම්, දැන් order කරලා ඉවරයි.",
          ],
          [
            "Ana ව ආරක්ෂා කරන්න browser එක දාපු නීතියක්",
            "curl, Postman, අනිත් servers වලට ඒක නැහැ. “Postman එකේ වැඩ” වෙන්නේ ඒකයි.",
          ],
          [
            "ඇයි කියලා page එකට කියන්නේ නැහැ",
            "script එකට ලැබෙන්නේ “TypeError: Failed to fetch” විතරයි. හේතුව තියෙන්නේ console එකේ (MDN).",
          ],
          ["ඒ නිසා විසඳුම page එකේ නෙවෙයි", "අවසරය එන්න ඕනේ API එකෙන්."],
        ),
      ],
      example: [code("text", "Console එකේ තියෙන දේ", exampleCode.keptBack)],
    },
  ),

  "permission-slip": step(
    "අවසර කොළේ",
    "ආයෙත් ඒ ප්‍රශ්නෙම. මේ පාර API එකේ උත්තරේ browser එකට පේළියක් තියෙනවා (“shop.example ට පුළුවන්”), ඒ නිසා browser එක ඒක දෙනවා (“ගාණ: 25 ✓”). ඊට පස්සේ වෙන site එකක page එකක් අහනවා. ඒකටත් එන්නේ ඒ පේළියමයි, හැබැයි ඒකේ නම නැහැ (“CORS error”).",
    {
      body: [
        p(
          "අල්ලපු ගෙදර අය ඉගෙනගන්නවා. දැන් ලියුම් කවරේ ලියනවා: “මේක Ana ට කියවන්න පුළුවන්.” අම්මා ඒක දැකලා කියනවා: “ආ, මේක ඔයාටනේ!” පාරෙන් එහා ගෙදර කොල්ලා ඇහුවොත්, කවරේ එයාගේ නම නැහැ. ඒ නිසා එයාගේ අම්මා ඒක තියාගන්නවා.",
        ),
      ],
      example: [p("School trip එකට යන්න අම්මලා තාත්තලා දෙන අවසර කොළේ වගේ.")],
    },
    {
      body: [
        list(
          [
            "එක response header එකක්",
            "Access-Control-Allow-Origin. ඒකේ තියෙන්නේ හරියටම එක origin එකක්, නැත්නම් හැමෝටම නම් *.",
          ],
          ["හැමෝටම පේන data වලට * හොඳයි", "ගාණවල්, fonts වගේ. Cookies එක්ක බැහැ (පියවර 6)."],
          [
            "ඒක list එකක් වෙන්න බැහැ",
            "pages කීපයක් නම්, API එක request එකේ Origin එක තමන්ගේ list එකේ බලලා, ඒකම උත්තරේ දානවා. එතකොට Vary: Origin කියලත් යවන්න ඕනේ (“මාරු වුණ copy එක” scenario එක).",
          ],
          [
            "Headers වලටත් අවසර ඕනේ",
            "scripts වලට කියවන්න පුළුවන් උත්තරේ headers ටිකක් විතරයි, Access-Control-Expose-Headers එකේ තව ඒවා දැම්මේ නැත්නම්.",
          ],
        ),
      ],
      example: [code("http", "අවසර තියෙන උත්තරයක්", exampleCode.permissionSlip)],
    },
  ),

  // ----- පරිච්ඡේදය 2: මුලින් අහනවා -----------------------------------------------------------------
  "phones-first": step(
    "අම්මා මුලින් call එකක් ගන්නවා",
    "Ana review එකක් ලියනවා, page එක ඒක JSON විදිහට යවනවා. Browser එක තාම යවන්නේ නැහැ: මුලින් API එකෙන් අහනවා (“මුලින් අහනවා”). API එක එකඟයි (“JSON: පුළුවන්”). Review එක යන්නේ දැන් තමයි (“review save වුණා ✓”).",
    {
      body: [
        p(
          "පොඩි postcard එකකට අම්මා අහන්නේ නැහැ. හැබැයි අද Ana ට ලොකු පාර්සලයක් යවන්න ඕනේ! ඒ නිසා අම්මා මුලින් අල්ලපු ගෙදරට call එකක් ගන්නවා: “Ana පාර්සලයක් එවන්නද?” “හා, එවන්න.” ඊට පස්සේ තමයි post කරන්නේ.",
        ),
      ],
      example: [p("කාගෙහරි ගෙදරකට යන්න කලින් call කරනවා වගේ. Bags පහකුත් අරන් එකපාරට යන්නේ නැහැනේ.")],
    },
    {
      body: [
        list(
          [
            "Preflight එක",
            "browser එක තමන්ම යවන OPTIONS request එකක්. කරන්න යන දේ ඒකෙන් කියනවා, ඉඩ තියෙන දේ server එක කියනවා.",
          ],
          [
            "කොයි වෙලාවටද?",
            "HTML form එකකට යවන්න බැරි හැමදේකටම: PUT, PATCH, DELETE, JSON, නැත්නම් Authorization වගේ header එකක්.",
          ],
          ["උත්තරේ බැහැ නම්", "ඇත්ත request එක යවන්නෙම නැහැ. පියවර 2 එක්ක වෙනස ඒකයි."],
          [
            "ඒකේ cookies කවදාවත් නැහැ",
            "ඒ නිසා OPTIONS වලට sign-in එකක් ඉල්ලන්න එපා: errors එන ප්‍රධාන හේතුවක් ඒක.",
          ],
          ["ඇත්ත උත්තරේටත් header එක ඕනේ", "Access-Control-Allow-Origin, පියවර 3 වගේම."],
        ),
      ],
      example: [code("http", "ප්‍රශ්නෙයි උත්තරෙයි", exampleCode.phonesFirst)],
    },
  ),

  remembers: step(
    "උත්තරේ මතක තියාගන්නවා",
    "Ana දෙවෙනි review එකක් යවනවා. Browser එකට උත්තරේ තාම මතකයි (“මතකයි: පුළුවන්”), ඒ නිසා review එක කෙලින්ම යනවා (“review save වුණා ✓”). විනාඩි දහයකට පස්සේ ඒක අමතකයි (“ආයෙත් අහනවා”), ආයෙත් call එකක් (“JSON: පුළුවන්”).",
    {
      body: [
        p(
          "හැම පාර්සලයකටම අම්මා call කරන්නේ නැහැ. අල්ලපු ගෙදර අය කිව්වා: “උදේම Ana ට පාර්සල් එවන්න පුළුවන්.” අම්මා ඒක මතක තියාගන්නවා. හවසට ආයෙත් call කරනවා.",
        ),
      ],
      example: [p("දවසටම ගන්න ticket එකක් වගේ. එක පාරක් පෙන්නුවම, ඊට පස්සේ නිකම්ම යන්න පුළුවන්.")],
    },
    {
      body: [
        list(
          [
            "Preflight එකකට තව round trip එකක් යනවා",
            "ඇත්ත එකට කලින්. Slow phone connection එකකදී ඒක දැනෙනවා.",
          ],
          [
            "Access-Control-Max-Age",
            "browser එකට උත්තරේ තත්පර කීයක් මතක තියාගන්න පුළුවන්ද කියනවා. ඒක නැත්නම්: තත්පර 5යි (MDN).",
          ],
          ["Browsers වලට තමන්ගේම උපරිමයක් තියෙනවා", "ඔයා මොනවා දැම්මත් (MDN)."],
          [
            "නැත්නම් preflight එකක් ඕන නොවෙන විදිහට කරන්න",
            "විශේෂ headers නැති සාමාන්‍ය GET එකකට preflight එකක් නැහැ. ඊටත් හොඳයි, එකම origin එකක් (පියවර 8).",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "එක පාරක් අහලා, තුන් පාරක් යවනවා",
          reviews("1 review", "2 review", "3 review", "විනාඩි 10න්"),
        ),
      ],
    },
  ),

  "bringing-key": step(
    "යතුර අරන් යනවා",
    "Page එක Ana ගේ orders ඉල්ලනවා, හැබැයි එයාගේ cookie එක යන්නේ නැහැ (“මේ කවුද?”). Cookie එකත් එක්ක ආයෙත් ඉල්ලනවා. හැමෝටම කියවන්න පුළුවන් කියලා API එක කියනවා, browser එක ඒක ගන්නේ නැහැ (“‘හැමෝටම’ මදි”). අන්තිමට API එක page එකේ නම කියලා cookies වලටත් ඉඩ දෙනවා (“shop.example + cookie”), එතකොට වැඩ (“Ana ගේ orders ✓”).",
    {
      body: [
        p(
          "දැන් Ana ට ඕනේ අල්ලපු ගෙදර තියෙන එයාගේම පෙට්ටියෙන් දෙයක්, ඒ නිසා ලියුමට එයාගේ යතුර ඕනේ. අම්මා දැන් තවත් පරිස්සම් වෙනවා. “යතුරක් තියෙන ලියුමකට ‘හැමෝටම කියවන්න පුළුවන්’ මදි! මට Ana ගේ නම දකින්න ඕනේ.”",
        ),
      ],
      example: [p("Poster එකක් ඕනම කෙනෙක්ට කියවන්න පුළුවන්. Bank එකෙන් එන ලියුම දෙන්නේ ඔයාටම විතරයි.")],
    },
    {
      body: [
        list(
          [
            "Cookies සාමාන්‍යයෙන් යන්නේ නැහැ",
            'page එක ඉල්ලන්න ඕනේ: fetch(url, { credentials: "include" }).',
          ],
          [
            "එතකොට API එක දේවල් දෙකක් කියන්න ඕනේ",
            "* නෙවෙයි, හරියටම origin එක, සහ Access-Control-Allow-Credentials: true. නැත්නම් page එකට උත්තරේ කියවන්න බැහැ.",
          ],
          [
            "කොහොම වුණත් request එක යනවා",
            "header එකක් නැති වුණත්, cookie එකත් එක්කම. මෙතනත් block වෙන්නේ කියවන එක විතරයි.",
          ],
          [
            "Cookie එකේම නීති තාම තියෙනවා",
            "api.shop.example එකම site එක, ඒ නිසා SameSite=Lax හරි. ඇත්තටම වෙන site එකක් නම් SameSite=None ඕනේ, සමහර browsers ඒකත් block කරනවා.",
          ],
        ),
      ],
      example: [code("http", "එක page එකකට, cookies එක්ක අවසර", exampleCode.bringingKey)],
    },
  ),

  // ----- පරිච්ඡේදය 3: ඇත්ත app එකක ----------------------------------------------------------------
  "reading-error": step(
    "Error එක කියවමු",
    "Page එකේ ආයෙත් CORS error එකක් (“CORS error”). හැබැයි මේ පාර API එක crash වෙලා (“500: crash වුණා”), ඒකේ error page එකේ අවසර කොළේ නැහැ. ඇත්ත පේන්නේ browser එකේ Network tab එකේ (“Network: 500”). API එක හදනවා, මෙතනින් පස්සේ errors එක්කත් කොළේ යවනවා (“errors එක්කත් අවසර”). Page එකට ගාණ ලැබෙනවා (“ගාණ: 25 ✓”).",
    {
      body: [
        p(
          "Ana ට ලියුමක් නැහැ. “අම්මා ආයෙත් තද වෙලා!” නෑ නෑ: අල්ලපු ගෙදර printer එක කැඩිලා, ඒකෙන් “මේක Ana ට කියවන්න පුළුවන්” කියලා print වුණේ නැහැ. ඒ නිසා අම්මා එක්ක තරහ වෙන්න කලින්, කවරේ ඇතුළේ මොනවද කියලා බලන්න.",
        ),
      ],
      example: [p("Light එක පත්තු වෙන්නේ නැහැ. Bulb එක මාරු කරන්න කලින් current එක ගිහින්ද බලන්න.")],
    },
    {
      body: [
        list(
          [
            "මුලින් Network tab එක බලන්න",
            "header එක නැති crash එකක් (500), sign-in page එකක් (401) පේන්නෙත් හරියට CORS error එකක් වගේ.",
          ],
          [
            "ඊට පස්සේ බලන්න",
            "sign-in නැතුව OPTIONS වලට උත්තර දෙනවද? Origin එක හරියටම තියෙනවද (https, අන්තිමට / නැතුව)? Error උත්තර වලත් header එක තියෙනවද?",
          ],
          [
            "වැඩක් නැති දේවල්",
            'mode: "no-cors" (කියවන්න බැරි හිස් උත්තරයක් එනවා), browser extension එකක් (වැඩ ඔයාට විතරයි), public CORS proxy එකක් (ඔයාගේ data ඔක්කොම ඒකට පේනවා).',
          ],
          [
            "CORS එකෙන් API එක ආරක්ෂා වෙන්නේ නැහැ",
            "browser එකක් නැතුව ඕනම කෙනෙක්ට call කරන්න පුළුවන්. Sign-in, permission checks, CSRF protection තාම ඕනේ.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "මුලින් බලන්න ඕන තැන්",
          checks({
            status: "Network tab: status එක?",
            server: "server එක හදන්න",
            signIn: "OPTIONS වලට sign-in?",
            goOn: "ඊළඟ එක බලන්න",
            header: "Allow-Origin හරියටම තියෙනවද?",
            cookies: "Cookies තියෙනවද? * බැහැ",
          }),
        ),
      ],
    },
  ),

  "no-need": step(
    "අහන්න ඕනෙම නැහැ",
    "Page එක දැන් ඉල්ලන්නේ shop.example/api/lamp, ඒ කියන්නේ තමන්ගේම address එක (“එකම origin ✓”). Request එක shop.example එකේ CDN එකට යනවා, ඒක API එකට ඒක යවනවා (“/api → API”). උත්තරේ ආවේ ඒ පාරෙන්මයි, කාටවත් අවසර දෙන්න ඕන වුණේ නැහැ (“ගාණ: 25 ✓”).",
    {
      body: [
        p(
          "Ana ගේ පවුලයි අල්ලපු ගෙදර අයයි තාප්පේ පොඩි දොරක් හදනවා. දැන් ලියුමක් ගෙදරින් එළියට යන්නෙවත් ඕනේ නැහැ! ඒ නිසා අම්මාට ඒක අරින්න ඕනේ නැහැ.",
        ),
      ],
      example: [p("School එක ඇතුළේම තියෙන canteen එක වගේ. එතනට යන්න අවසර කොළයක් ඕනේ නැහැ.")],
    },
    {
      body: [
        list(
          [
            "දෙකටම එක origin එකයි",
            "/api වලින් පටන් ගන්න හැමදේම API එකට යවනවා. Browser එකට පේන්නේ ඔක්කොම shop.example එකෙන් එනවා වගේ.",
          ],
          ["ඉතුරු වෙන දේ", "CORS headers නැහැ, preflights නැහැ, cookies නිකම්ම වැඩ."],
          [
            "කොහොමද",
            "CDN එකක් හෝ reverse proxy එකක්, BFF එකක්, නැත්නම් Next.js වල rewrites. Page එකයි API එකයි ports දෙකක තියෙන, ඔයාගේම computer එකේදීත් ඒක හොඳයි.",
          ],
          [
            "ඒකට යන වියදම",
            "තව එක hop එකක්, requests යවන server එකක්. Static විතරක් වෙන site එකකට ඒකට CDN එකක් ඕනේ.",
          ],
          ["CORS ඇත්තටම ඕන වෙන්නේ", "අනිත් අයගේ pages වලටත් පාවිච්චි කරන්න දෙන API එකකට."],
        ),
      ],
      example: [code("text", "Next.js වල එක origin එකක්", exampleCode.noNeed)],
    },
  ),

  // ----- Scenario: මාරු වුණ copy එක ----------------------------------------------------------------
  "somebody-elses-slip": step(
    "වෙන කෙනෙක්ගේ අවසර කොළේ",
    "API එක pages දෙකකට ඉඩ දෙනවා: shop එකේ එකටයි, යාළු site එකක එකටයි. මුලින් අහන්නේ shop එකේ page එක, CDN එක උත්තරේ copy එකක් තියාගන්නවා (“copy: shop.example ට”). ඊට පස්සේ අනිත් page එක අහනවා. එන්නේ වැරදි නම තියෙන copy එක (“CORS error”). API එක එක පේළියක් දානවා (“එක එක්කෙනාට copy එක”), දැන් දෙකටම කියවන්න පුළුවන් (“ගාණ: 25 ✓”).",
    {
      body: [
        p(
          "ඊළඟ පාර ඉක්මන් වෙන්න post office එක ලියුමේ copy එකක් තියාගන්නවා. හැබැයි copy එකේ තියෙන්නේ: “Ana ට.” දැන් Ben ත් ඒකම අහනවා, එයාට එන්නේ Ana ගේ copy එක. එයාගේ අම්මා කියනවා: “මේ ඔයාගේ නම නෙවෙයිනේ.”",
        ),
      ],
      example: [p("කලින් ආපු කෙනාගේ name badge එක ඊළඟ කෙනාට දෙනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Origin එකෙන් එකට උත්තරේ වෙනස්",
            "ඇහුවේ කවුද, එයා list එකේ නම්, API එක එයාගේ නම දානවා. Cache එකක් ඒක දන්නේ නැහැ.",
          ],
          ["විසඳුම", "Vary: Origin කිව්වම cache එක origin එකකට copy එකක් ගානේ තියාගන්නවා."],
          ["හොයාගන්න අමාරුයි", "වැරදෙනවද නැද්ද තියෙන්නේ මුලින් ඇහුවේ කවුද කියන එක මත."],
          ["හැමෝටම පේන data වලට * ලේසියි", "එක copy එකක් හැමෝටම හරි."],
        ),
      ],
      example: [code("text", "තව එක පේළියක්", exampleCode.mixedUpCopy)],
    },
  ),

  // ----- Scenario: හැමෝටම කියවන්න පුළුවන් -----------------------------------------------------------
  "any-name": step(
    "ඕනම නමක් හරි",
    "Partner කෙනෙක්ගේ page එකකට CORS error එකක් ආවා, ඒ නිසා කවුරුහරි API එක හැදුවා, අහන ඕනම origin එකක නම දාලා, cookies වලටත් ඉඩ දෙන්න (“ඕනම නමක් + cookie”). Ana වෙන site එකක page එකක් open කරනවා. ඒක එයාගේ orders ඉල්ලනවා, එයාගේ cookie එකත් යනවා. API එක අවසර කොළේ ඒ site එකේ නම ලියනවා, ඒ නිසා browser එක උත්තරේ දෙනවා (“Ana ගේ orders කියවනවා!”). API එක ආයෙත් පොඩි list එකකට එනවා (“shop.example විතරයි”).",
    {
      body: [
        p(
          "කවරේ නමක් තියෙන්න ඕනේ කියලා අම්මා කියනවා. ඒ නිසා අල්ලපු ගෙදර අය අහන හැමෝගෙම නම නිකම්ම ලියනවා. නාඳුනන කෙනා කියනවා: “මම නාඳුනන කෙනෙක්!” එයාලා ලියනවා: “මේක නාඳුනන කෙනාට කියවන්න පුළුවන්.” ඇතුළේ Ana ගේ ලියුම.",
        ),
      ],
      example: [p("තමන්ගේ නම කියන්න පුළුවන් හැමෝටම ඇතුළට එන්න දෙන security මාමා කෙනෙක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "* දැම්මා වගේම තමයි",
            "browser එක cookies එක්ක * ගන්නේ නැහැ. Origin header එකම ආපහු දැම්මම ඒක මඟ ඇරෙනවා, හැම site එකකටම Ana ගේ data කියවන්න පුළුවන්.",
          ],
          [
            "මේකට sites අතර යන cookie එකක් ඕනේ",
            "ඒ කියන්නේ SameSite=None. Lax හෝ Strict නම් මේක කරන්න පුළුවන් ඔයාගේම subdomains වලට විතරයි.",
          ],
          ["විසඳුම", "සම්පූර්ණ origins තියෙන, වෙනස් නොවෙන list එකක් එක්ක සංසන්දනය කරන්න."],
          [
            "“shop.example වලින් ඉවරයි” කියලා බලන්න එපා",
            "evilshop.example ඉවර වෙන්නෙත් එහෙමයි. null වලට කවදාවත් ඉඩ දෙන්න එපා.",
          ],
        ),
      ],
      example: [code("text", "සම්පූර්ණ origin එක බලන්න", exampleCode.anyName)],
    },
  ),
};
