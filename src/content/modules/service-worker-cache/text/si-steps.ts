import { code, leadInList as list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Service Worker Cache module, Sinhala step text. SERVER ONLY. Friendly spoken style;
 * technical terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/service-worker-cache.md (approved 2026-12-06).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: Page එක ඇතුළේ proxy එකක් ---------------------------------------------------
  "register-install": step(
    "Register කරලා install කරනවා",
    'Laptop එකේ page එක register("/sw.js") call කරනවා. Service worker එක Shop server එකෙන් fetch කරලා install කරනවා (“register කළා · scope /”); ඒකේ install event එක app-shell files හතර fetch කරලා Cache Storage එකේ තියනවා (“shop-v1 · files 4”).',
    {
      body: [
        p(
          "කඩේ ඔයාගේ browser එකට page එක ළඟ ඉන්න පොඩි උදව්කාරයෙක් දෙනවා. පළවෙනි දවසේ, උදව්කාරයා කඩේ වැදගත්ම කෑලි අරගෙන ඒකේම shelf එකේ තියනවා, ඒ නිසා ඒවා හැමවෙලේම ළඟින්ම තියෙනවා.",
        ),
      ],
      example: [
        p("පළවෙනි customer එන්න කලින් counter එක පිටිපස්සේ shelf එක පුරවන අලුත් shop assistant කෙනෙක් වගේ."),
      ],
    },
    {
      body: [
        list(
          [
            "Service worker එකක්",
            "කියන්නේ browser එක background එකේ, main thread එකෙන් පිට, DOM access නැතුව run කරන JavaScript file එකක්. ඒක ඒකේ pages වලට proxy එකක් වගේ වැඩ කරනවා.",
          ],
          [
            "අවශ්‍යතා:",
            "secure context එකක් (HTTPS, නැත්නම් development වලට localhost), සහ එකම origin එකේ script එකක්. ඒකේ scope එක ඒක තියෙන folder එක: /sw.js මුළු site එකම control කරන්න පුළුවන්, /js/sw.js /js/… විතරයි (server එක Service-Worker-Allowed එකෙන් වැඩිපුර ඉඩ දෙන්නේ නැත්නම්).",
          ],
          [
            "install",
            "හැමවෙලේම පළවෙනි event එක. event.waitUntil() cache එක පිරෙනකම් ඒක install වෙමින් තියනවා; මොනවා හරි fail වුණොත්, මේ version එක විසි කරනවා. මෙතන cache එක පුරවන එකට precaching කියනවා.",
          ],
        ),
      ],
      example: [code("text", "Register කරලා, install එකේදී pre-cache කරනවා", exampleCode.install)],
    },
  ),

  "taking-control": step(
    "Control එක භාර ගන්නවා",
    "Worker එක activate වෙනවා, හැබැයි ඒක register කරපු page එක ඒක නැතුවම load වෙනවා (“තාම control කරන්නේ නැහැ”). Shopper ආයෙත් කඩේ open කරනවා: මේ පාර page එක control වෙනවා (“මේ tab එක control කරනවා”), ඒකේ හැම request එකක්ම, මෙතන GET /api/products/42, මුලින්ම යන්නේ service worker එකේ fetch handler එකට.",
    {
      body: [
        p(
          "උදව්කාරයා වැඩ පටන් ගන්නවා, හැබැයි දැනටමත් open කරලා තිබ්බ page එක ඒ ගැන තාම දන්නේ නැහැ. ඊළඟ visit එකේ ඉඳන්, page එක අහන හැම ප්‍රශ්නයක්ම මුලින් උදව්කාරයාට යනවා, උත්තරය එන්නේ කොහෙන්ද කියලා උදව්කාරයා තීරණය කරනවා.",
        ),
      ],
      example: [
        p("අලුත් assistant වැඩ පටන් ගන්නේ දවල් කෑමෙන් පස්සේ, ඒ නිසා උදේ customers ලට සේවය කළේ පරණ විදිහට."),
      ],
    },
    {
      body: [
        list(
          ["පළවෙනි worker එක එතනම activate වෙනවා,", "pages වහනකම් බලන් ඉන්නේ නැතුව."],
          [
            "Page එකක් පටන් ගත්ත worker එකම තියාගන්නවා:",
            "worker එක register කරපු page එක reload කරනකම් control වෙන්නේ නැහැ. activate එකේ clients.claim() open pages එතනම control කරනවා; ඒක වැදගත් වෙන්නේ ඒ පළවෙනි load එකේදී විතරයි.",
          ],
          [
            "fetch event එක",
            "scope එක ඇතුළේ control වෙන page එකක හැම request එකකටම fire වෙනවා: pages, scripts, images, API calls. Handler එක event.respondWith() call කළොත්, උත්තරය තීරණය කරන්නේ ඒක; නැත්නම්, browser එක සාමාන්‍ය විදිහට network එකට යනවා.",
          ],
          [
            "Navigation preload",
            "එකට worker එක තාම පටන් ගනිද්දීම page එකක network request එක පටන් ගන්න පුළුවන්.",
          ],
        ),
      ],
      example: [code("text", "activate සහ fetch", exampleCode.control)],
    },
  ),

  // ----- පරිච්ඡේදය 2: Strategies -------------------------------------------------------------------
  "cache-first": step(
    "Cache first",
    "Page එක /app.js ඉල්ලනවා. Service worker එකේ Cache first station එක පත්තු වෙනවා; ඒක Cache Storage එකේ file එක හොයාගෙන ඒකෙන් උත්තර දෙනවා (“Cache Storage · network නැහැ”). Shop server එකෙන් අහන්නේ නැහැ.",
    {
      body: [
        p(
          "කඩේම කෑලි වලට, උදව්කාරයා හැමවෙලේම මුලින් බලන්නේ ඒකේ shelf එකේ. ඒවා එතන තියෙනවා, ඒ නිසා කඩේට උත්තර දෙන්න කලින්වත් ඔයාට ඒවා එතනම ලැබෙනවා.",
        ),
      ],
      example: [p("කඩේට යනවා වෙනුවට ඔයාගේම අල්මාරියෙන් ලුණු ගන්නවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Cache first:",
            "cache එකෙන් උත්තර දෙන්න; නැත්නම් විතරක් network එකට යන්න (ඒ උත්තරයත් cache කරන්න). දැනටමත් තියෙන දේකට network එකෙන් කවදාවත් අහන්නේ නැහැ.",
          ],
          [
            "එකම නමින් වෙනස් නොවෙන files වලට හොඳයි:",
            "hashed bundles, fonts, icons, pre-cache කරපු app shell එක.",
          ],
          [
            "එකම නමින් වෙනස් වෙන files වලට අවදානම්,",
            "index.html වගේ: අලුත් worker version එකක් නොකර නම් ඒවා කවදාවත් replace වෙන්නේ නැහැ (scenario “පරණ version එකේ හිරවෙලා”).",
          ],
          [
            "Workbox:",
            "new CacheFirst(); ඒකේ precaching (precacheAndRoute) එකත් cache-first විදිහට දෙනවා, අලුත් worker version එකක files ඒවායේ revision එකෙන් update කරනවා.",
          ],
        ),
      ],
      example: [code("text", "Cache first, අතින් සහ Workbox එක්ක", exampleCode.cacheFirst)],
    },
  ),

  "network-first": step(
    "Network first",
    "Page එක /api/products/42 ඉල්ලනවා. Network first station එක පත්තු වෙනවා: request එක Shop server එකට යනවා, උත්තරය එනවා, worker එක එන ගමන් Cache Storage එකේ copy එකක් තියාගන්නවා (“network first · copy එකක්”).",
    {
      body: [
        p(
          "මිල වගේ වෙනස් වෙන දේවල් වලට, උදව්කාරයා මුලින් කඩෙන් අහනවා. උත්තරයක් ලැබෙන හැම පාරම, ඊළඟ පාර කඩේට යන්න බැරි වුණොත් කියලා, copy එකක් shelf එකෙත් තියනවා.",
        ),
      ],
      example: [
        p(
          "අද වෙලාවල් දැනගන්න සිනමා හලට call කරලා, හෙට phone line එක වැටුණොත් කියලා ඒවා note එකක ලියාගන්නවා වගේ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Network first:",
            "network එකෙන් try කරන්න; සාර්ථක නම්, cache එක update කරලා උත්තර දෙන්න; fail නම්, cache එකෙන් උත්තර දෙන්න.",
          ],
          [
            "අලුත්ම වෙන්න ඕනේ, හැබැයි නැති වෙනවට වඩා පරණ එක හොඳ data වලට හොඳයි:",
            "product details, timelines, pages වල HTML.",
          ],
          [
            "හෙමින් network එකක් ඒක හෙමින් කරනවා:",
            "Workbox එකේ networkTimeoutSeconds network එක අත්හරිනකම් බලන් ඉන්නේ නැතුව තත්පර කිහිපයකින් cache එකට වැටෙනවා.",
          ],
          ["Workbox:", "new NetworkFirst() සාර්ථක (200) උත්තර cache කරනවා."],
        ),
      ],
      example: [code("text", "Workbox එක්ක network first", exampleCode.networkFirst)],
    },
  ),

  "stale-while-revalidate": step(
    "Stale-while-revalidate",
    "Page එක /img/kettle-42.jpg ඉල්ලනවා. Stale-while-revalidate station එක පත්තු වෙනවා: worker එක Cache Storage එකෙන් එතනම උත්තර දෙනවා (“image එක එතනම”), ඒ වෙලාවෙම Shop server එකෙන් අහනවා; අලුත් copy එක cache කරපු එක replace කරනවා (“shop-img එකේ refresh කළා”).",
    {
      body: [
        p(
          "පින්තූර වලට, උදව්කාරයා shelf එකේ තියෙන එක එතනම ඔයාට දෙනවා, ඔයා ඒක බලන ගමන් ඊළඟ පාරට අලුත් එකක් ගේනවා.",
        ),
      ],
      example: [p("අලුත් කේතලයක් හැදෙන ගමන් කෑම කඩේ තියෙන කේතලයෙන් ඔයාට කෝප්පයක් වත් කරනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Service worker එකක stale-while-revalidate:",
            "copy එකක් තියෙනවා නම් cache එකෙන් උත්තර දෙන්න, ඒ එක්කම network එකෙන් fetch කරන්න, ප්‍රතිඵලය ඊළඟ පාරට තියාගන්න.",
          ],
          [
            "HTTP directive එක වගේ නෙවෙයි,",
            "Workbox එකේ StaleWhileRevalidate “will always make a revalidation request, regardless of the age of the cached response”: window එකක් නැහැ, වෙන දේ තීරණය කරන්නේ ඔයාගේ code එක.",
          ],
          ["ටිකක් පරණ copy එකක් කමක් නැති දේවල් වලට හොඳයි:", "images, avatars, එච්චර වැදගත් නැති data."],
          [
            "Page එකට කියන්න:",
            "refresh කරපු copy එක වෙනස් නම් Workbox එකේ Broadcast Cache Update එකට page එකට කියන්න පුළුවන්.",
          ],
        ),
      ],
      example: [
        code("text", "Workbox එක්ක stale-while-revalidate", exampleCode.staleWhileRevalidate),
      ],
    },
  ),

  offline: step(
    "Offline",
    "Network එක වැටෙනවා (Shop server එකට wire එක කැඩෙනවා). Page එක තාමත් load වෙනවා: app shell එක Cache Storage එකෙන් එනවා (Cache first). Product request එක network එකේ fail වෙනවා, ඒ නිසා Network first පියවර 4 දී තියාගත්තු copy එකෙන් උත්තර දෙනවා (“offline · save කරපු data”). Shopper කවදාවත් cache නොකරපු /orders open කරනවා; worker එක offline.html එකෙන් උත්තර දෙනවා (“offline.html පෙන්නුවා”).",
    {
      body: [
        p(
          "කඩේ phone line එක වැටිලා. උදව්කාරයාගේ shelf එකේ තාමත් කඩේ කෑලියි අන්තිම මිලයි තියෙනවා, ඒ නිසා page එක වැඩ කරනවා. කවදාවත් තියාගන්නැති දේකට, error එකක් වෙනුවට ලස්සන “ඔයා offline” page එකක් පෙන්නනවා.",
        ),
      ],
      example: [p("Internet එක නැති වෙලාවට, ඔයාගේ music app එක download කරපු සින්දු තාමත් play කරනවා.")],
    },
    {
      body: [
        list(
          [
            "Offline තමයි ප්‍රතිලාභය:",
            "pre-cache කරපු හරි strategy එකක් තියාගත්තු හරි හැම දෙයක්ම network එකක් නැතුවම වැඩ කරනවා.",
          ],
          [
            "ඉතුරු ඒවාට fallback එකක්:",
            "page navigation එකක් fail වෙලා මුකුත් cache කරලා නැත්නම්, pre-cache කරපු offline.html එකකින් උත්තර දෙන්න. ඒක නැත්නම්, shopper ට browser එකේම offline error page එක ලැබෙනවා (scenario “Fallback එකක් නැතුව offline”).",
          ],
          [
            "Writes වලට තව දේවල් ඕනේ:",
            "offline submit කරපු form එකක් app එක ඒක තියාගෙන පස්සේ යවන්නේ නැත්නම් නැති වෙනවා (Background Sync, Offline-First Architecture).",
          ],
        ),
      ],
      example: [code("text", "Pages වලට offline fallback එකක්", exampleCode.offline)],
    },
  ),

  // ----- පරිච්ඡේදය 3: Updates සහ සීමා ---------------------------------------------------------------
  "new-version": step(
    "අලුත් version එකක් බලන් ඉන්නවා",
    "කඩේ අලුත් sw.js එකක් deploy කරනවා (“sw.js v2 deploy කළා”). Shopper කඩේ open කරද්දී, browser එක sw.js fetch කරලා ඒක byte-different කියලා දැකලා, shop-v2 පුරවන අලුත් version එක install කරනවා (“v2 install කළා · බලන් ඉන්නවා”). Open tab එක තාම control කරන්නේ version 1 (“මේ tab එක · තාම v1”). කඩේ හැම tab එකක්ම වැහුවාම (“හැම tab එකක්ම වැහුවා”), version 2 activate වෙලා shop-v1 delete කරනවා (“v2 active · shop-v1 delete කළා”).",
    {
      body: [
        p(
          "අලුත් shelf එකක් එක්ක අලුත් උදව්කාරයෙක් එනවා. හැබැයි පරණ උදව්කාරයා තාම ඔයාට සේවය කරනවා, කඩේ ඔයාගේ visit එක මැද්දේ උදව්කාරයෝ මාරු කරන්නේ නැහැ. ඔයා ගියාට පස්සේ, අලුත් උදව්කාරයා භාර අරගෙන පරණ shelf එක විසි කරනවා.",
        ),
      ],
      example: [p("අලුත් menu එකක් print කළා, හැබැයි දැනටමත් order කරපු මේස යනකම් පරණ menu එකමයි.")],
    },
    {
      body: [
        list(
          [
            "Update checks",
            "වෙන්නේ scope එකේ page එකකට navigation එකකදී (සහ push වගේ events වලදී, දවසකට එක පාරක් උපරිමයෙන්). sw.js byte-different නම් worker එක අලුත් කියලා ගණන් කරනවා. ගොඩක් browsers (Chrome 68 සහ පස්සේ ඒවත් එක්ක) sw.js එකම check කරද්දී caching headers නොසලකා හරිනවා.",
          ],
          [
            "අලුත් worker එක බලන් ඉන්නවා",
            "කිසිම page එකක් පරණ එක පාවිච්චි නොකරනකම්. Refresh එකක් මදි, මොකද පරණ page එකයි අලුත් එකයි අතිච්ඡාදනය වෙනවා; හැම tab එකක්ම වහන්න ඕනේ.",
          ],
          [
            "skipWaiting()",
            "ඒක එතනම activate කරනවා, හැබැයි එතකොට version 1 load කරපු pages වලට version 2 සේවය කරනවා. ඒකෙන් මුකුත් කැඩෙන්නේ නැත්නම් විතරක් කරන්න, නැත්නම් මුලින් user ගෙන් අහන්න (“අලුත් version එකක් තියෙනවා: reload කරන්න”).",
          ],
          ["activate", "කියන්නේ පරණ caches delete කරන තැන, ඒ නිසා ඒවා user ගේ disk එක පුරවන්නේ නැහැ."],
        ),
      ],
      example: [code("text", "activate එකේදී පරණ caches delete කරනවා", exampleCode.activate)],
    },
  ),

  "layers-limits": step(
    "Layers සහ සීමා",
    "/api/products/42 සඳහා service worker එකේ network request එක HTTP cache එක හරහා යනවා, ඒකේ තාම fresh copy එකක් තියෙනවා, Shop server එකට නොගිහින්ම උත්තර දෙනවා (“HTTP cache එකෙන් උත්තර”). Cache Storage එක ඒක best-effort storage කියලා පෙන්නනවා (“best-effort · evict වෙයි”).",
    {
      body: [
        p(
          "උදව්කාරයාගේ shelf එක එකම අල්මාරිය නෙවෙයි: උදව්කාරයා කඩේට යද්දී, මුලින්ම browser එකේම අල්මාරිය පහු කරනවා, ඒකට ඒ වෙනුවට උත්තර දෙන්න පුළුවන්. Computer එකේ ඉඩ ඉවර වුණොත්, browser එකට උදව්කාරයාගේ shelf එක හිස් කරන්න පුළුවන්.",
        ),
      ],
      example: [
        p(
          "ඔයාගේ fridge එකේයි හන්දියේ කඩේයි දෙකේම කිරි තියෙනවා; මුලින් check කරන්නේ fridge එක, දෙකේම ඉවර වෙන්න පුළුවන්.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "පිළිවෙළ:",
            "control වෙන page එකක request එක මුලින්ම service worker එකට යනවා; ඒකේම fetch() එක HTTP cache එක හරහා, ඊට පස්සේ network එකට යනවා. දිගු max-age එකකට “network first” request එකකට HTTP cache එකෙන් උත්තර දෙන්න පුළුවන්.",
          ],
          [
            "Cache Storage පිළිපදින්නේ ඔයාගේ code එක, HTTP නෙවෙයි:",
            "Cache API එක “doesn’t honor HTTP caching headers”, ඔයා delete කරන්නේ නැත්නම් ඒකේ entries expire වෙන්නේ නැහැ. Workbox එකේ expiration plugin එක age සහ ගණන සීමා කරනවා.",
          ],
          [
            "Storage best-effort",
            "default විදිහට: storage pressure එකේදී browser එක අඩුවෙන්ම පාවිච්චි කරපු site එකේ data, ඔක්කොම එකපාරට delete කරනවා. navigator.storage.persist() ඒක තියාගන්න අහනවා; navigator.storage.estimate() usage පෙන්නනවා; quota එක පිරුණාම QuotaExceededError එකක් එනවා. සීමා වෙනස්: Chromium site එකකට disk එකෙන් 60% වෙනකම් ඉඩ දෙනවා, Firefox 10% (සහ 10 GiB group limit එකක්), Safari tracking prevention on නම් user interaction නැතුව දවස් 7කට පස්සේ script එකෙන් ලියපු data delete කරනවා.",
          ],
          [
            "Shift-reload service worker එක පනිනවා,",
            "development වලට DevTools (Application → Service workers) “Update on reload” සහ “Skip waiting” දෙනවා.",
          ],
        ),
      ],
      example: [code("text", "ඉඩ කොච්චරද, ඒක තියාගන්නේ කොහොමද", exampleCode.storage)],
    },
  ),

  // ----- Scenario: පරණ version එකේ හිරවෙලා --------------------------------------------------------
  "page-never-updates": step(
    "Page එක කවදාවත් update වෙන්නේ නැහැ",
    "අතින් ලියපු worker එකක් /index.html cache-first විදිහට shop-v1 එකේ cache කරනවා. කඩේ අලුත් index.html සහ app.8c1d.js deploy කරනවා (“deploy: අලුත් index.html”), හැබැයි sw.js වෙනස් වෙලා නැහැ (“sw.js එකම · update නැහැ”). Browser එක sw.js check කරලා, ඒක byte-identical කියලා දැකලා, මුකුත් install කරන්නේ නැහැ. Page එකට දිගටම Cache Storage එකෙන් පරණ index.html ලැබෙනවා (“පරණ index.html · shop-v1 එකෙන්”).",
    {
      body: [
        p(
          "උදව්කාරයා ඒකේ shelf එකෙන් දිගටම පරණ උපදෙස් page එක දෙනවා, අලුත් එකක් තියෙනවා කියලා කවුරුත් ඒකට කවදාවත් කියන්නේ නැහැ.",
        ),
      ],
      example: [
        p(
          "අලුත් මිල ලැයිස්තුව counter එකට කවුරුත් ගෙනාවේ නැති නිසා දිගටම ගිය අවුරුද්දේ එක දෙන shop assistant කෙනෙක් වගේ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "අලුත් worker එකක් install කරන්නේ byte-different sw.js එකක් විතරයි,",
            "pre-cache කරපු files replace කරන්නේත් අලුත් worker එක විතරයි.",
          ],
          [
            "විසඳුම්:",
            "build කරද්දී revisions එක්ක precache list එක generate කරන්න (Workbox), එතකොට වෙනස් වුණු ඕනම file එකක් sw.js වෙනස් කරනවා; නැත්නම් HTML network first විදිහට දෙන්න.",
          ],
          ["තමන්ගේම පරණ HTML දෙන worker එකකට", "worker එකම වෙනස් වෙනකම් users හිර කරන්න පුළුවන්."],
        ),
      ],
      example: [code("text", "මුකුත් update නොවෙන්නේ ඇයි, සහ විසඳුම", exampleCode.stuck)],
    },
  ),

  // ----- Scenario: Fallback එකක් නැතුව offline ---------------------------------------------------
  "browser-offline-page": step(
    "Browser එකේ offline page එක",
    "Pages වලට worker එකේ handler එක event.respondWith(fetch(event.request)) විතරයි. Network එක වැටෙනවා; shopper /orders open කරනවා. Fetch එක fail වෙනවා, ඒක කිසිම දෙයක් අල්ලන්නේ නැහැ, tab එකේ browser එකේම offline error එක පේනවා (“fallback නැහැ · browser error”).",
    {
      body: [
        p(
          "Phone line එක වැටිලා, උදව්කාරයාගේ shelf එකේ මේ page එකට මුකුත් නැහැ, “සමාවෙන්න, ඔයා offline” note එකකුත් නැහැ, ඒ නිසා ඔයාට browser එකේ error screen එක ලැබෙනවා.",
        ),
      ],
      example: [p("ආයෙ අරින්නේ කවදාද කියලා දොරේ board එකක්වත් නැතුව shutters වහපු කඩයක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "respondWith() එකට දුන්න promise එක reject වුණොත්,",
            "request එක network error එකක් විදිහට fail වෙනවා.",
          ],
          [
            "විසඳුම:",
            "offline.html එකක් pre-cache කරලා navigations වලට .catch() එකකින් ඒක return කරන්න (පියවර 6), නැත්නම් Workbox එකේ offline fallback recipe එක පාවිච්චි කරන්න.",
          ],
        ),
      ],
      example: [code("text", "Fallback නැතුව සහ fallback එක්ක", exampleCode.noFallback)],
    },
  ),
};
