import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Cache-First Strategy module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical
 * terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/cache-first-strategy.md (approved 2026-12-11).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: මුලින්ම මෙතන බලන්න --------------------------------------------------------------
  "check-cupboard": step(
    "Cupboard එක බලන්න",
    "Kai ගේ page එකට file එකක් ඕනේ (“app.1a2b.js ඕනේ”). Service worker මුලින්ම cache එක බලනවා (“cache first”), ඒක හම්බෙනවා (“මෙන්න තියෙනවා: HIT”). Kai ට එවෙලේම ලැබෙනවා (“2 ms න් ආවා ✓”), Shop server එකට ඒ ගැන ආරංචියක්වත් නැහැ (“ඇහුවේ නැහැ”).",
    {
      body: [
        p(
          "තේ එකට සීනි ඕනේ. කඩේට දුවනවද? නැහැ! මුලින්ම cupboard එක බලනවා, මෙන්න තියෙනවා. සපත්තු දාගන්නේ cupboard එකේ නැත්නම් විතරයි.",
        ),
      ],
      example: [p("යතුර නැති වුණාම locksmith කෙනෙක්ට call කරන්න කලින් සාක්කු බලන එක.")],
    },
    {
      body: [
        list(
          [
            "Hit එකකදී",
            "“the network will not be used at all” (Workbox docs). Miss එකකදී cache-first network එකෙන් අහනවා, සාමාන්‍යයෙන් copy එකකුත් තියාගන්නවා.",
          ],
          [
            "වේගවත්",
            "උත්තර දෙන්න 300 ms යන server එකකින්, පළවෙනි read එකට 325 ms ගියා, ඊට පස්සේ ඒවාට 1–2 ms යි. Server එකෙන් ඇහුවේ එක පාරයි (try කරලා බැලුවා).",
          ],
          [
            "ඒකට ගෙවන මිල",
            "copy එක තාම හරිද කියලා කවදාවත් අහන්නේ නැහැ. මේ module එකේ ඉතුරු ටික ඒක ආරක්ෂිතව කරන හැටි ගැන.",
          ],
          [
            "සාමාන්‍යයෙන් මේක ඉන්නේ service worker එකක",
            "Service Worker Cache එකේ ඒ ගැන තියෙනවා. Application Cache එකේ “look, then load” කියන්නෙත් මේ අදහසම, server එකක.",
          ],
        ),
      ],
      example: [code("text", "Cache-first, කෙටියෙන්", exampleCode.checkCupboard)],
    },
  ),

  "first-time": step(
    "පළවෙනි පාර",
    "කලින් කවදාවත් ඕනේ නොවුණ picture එකක් තියෙන product එකක් Kai අරිනවා (“kettle.png ඕනේ”). ඒක cache එකේ නැහැ (“මෙතන නැහැ: MISS”), ඉතින් service worker Shop server එකෙන් අහනවා (“එක පාරක් ඇහුවා”). එක copy එකක් තියාගෙන අනිත් එක Kai ට දෙනවා (“එකක් තියලා, එකක් දෙනවා”, “copy එක තියාගත්තා ✓”).",
    {
      body: [
        p(
          "අයියෝ, cupboard එකේ jam නැහැ! ඉතින් කඩේට යනවා. ගිය එකේ, බෝතල් දෙකක් ගන්නවා: දැන් කන්න එකයි, cupboard එකට එකයි. ඊළඟ පාර යන්න ඕනේ නැහැ.",
        ),
      ],
      example: [p("Bulb එකක් ගන්න ගියාම අමතර එකකුත් ගන්න එක.")],
    },
    {
      body: [
        list(
          ["යන ගමන් තියාගන්න (runtime caching)", "network එක එනකම් ඉන්නේ පළවෙනි පාර විතරයි."],
          [
            "නැත්නම් කලින්ම පුරවගන්න (precaching)",
            "service worker install වෙනකොට addAll() එකෙන් files list එකක් ගේනවා. ඔක්කොම නැත්නම් මුකුත් නැහැ: files තුනෙන් එකක් 404 වුණාම මුකුත් store වුණේ නැහැ (try කරලා බැලුවා), install එකත් fail වෙනවා (web.dev).",
          ],
          [
            "clone() පාවිච්චි කරන්න",
            "body එකක් කියවන්න පුළුවන් එක පාරයි, put() ඒක කියවනවා (MDN). clone() නැතුව page එකට ආවේ “Failed to fetch” (try කරලා බැලුවා).",
          ],
          [
            "Misses දෙකක් එකපාර ආවොත් දෙපාරක් අහනවා",
            "server එකට requests දෙකක් ආවා (try කරලා බැලුවා). විසඳුම Request Deduplication එකේ.",
          ],
        ),
      ],
      example: [code("text", "එකක් තියාගන්න, එකක් දෙන්න", exampleCode.firstTime)],
    },
  ),

  "same-name": step(
    "එකම නම, එකම දේ",
    "Shop එක පෙනුම වෙනස් කරනවා, ඒත් file එකේ නම එහෙමම (“style.css, වෙනස් වුණා”). Cache එකේ තාම පරණ එක, දිගටම දෙන්නෙත් ඒක (“හැමදාම පරණ style.css ✗”). ඊට පස්සේ shop එක නමට hash එකක් දානවා (“style.8c1d.css”). Cache එකේ ඒ නමින් මුකුත් නැහැ (“අලුත් නමක්: මෙතන නැහැ”), ඉතින් ඒක ගේනවා, Kai ට අලුත් පෙනුම පේනවා (“අලුත් පෙනුම ✓”).",
    {
      body: [
        p(
          "Cupboard එක බලන්නේ label එක විතරයි. කඩේ biscuits වෙනස් කරනවා, ඒත් packet එකේ තාම තියෙන්නේ “biscuits” කියලා. ඔයා cupboard එක බලනවා: “මගේ ළඟ biscuits තියෙනවනේ!” ඉතින් අලුත් ඒවා කවදාවත් කන්න ලැබෙන්නේ නැහැ. ඒත් අලුත් packet එකේ “biscuits 2” කියලා තිබ්බොත්, බලනවා, ඒවා නැහැ, ඉතින් කඩේට යනවා.",
        ),
      ],
      example: [
        p(
          "Fridge එකේ ගහලා තියෙන “Timetable” කියන කොළේ ඕනෑම අවුරුද්දක එකක් වෙන්න පුළුවන්. “Timetable, 2027 පළවෙනි වාරේ” එහෙම නැහැ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Key එක URL එක",
            "Vary header එකක් තියෙනවා නම් ඒකත් (MDN). Cache-first ඒක සම්පූර්ණයෙන්ම විශ්වාස කරනවා.",
          ],
          [
            "ඉතින් content එකේ hash එකක් නමට දාන්න",
            "Workbox කියන්නේ cache-first “useful for assets that have been revisioned” කියලා (Workbox docs). Build tools ඔයා වෙනුවෙන් ඒක කරනවා (HTTP Cache-Control, step 7).",
          ],
          [
            "ඒක වැදගත්",
            "deploy එකකට පස්සේ, style.css තාම version 1, hash එකක් තියෙන නමකට version 2 ආවා (try කරලා බැලුවා).",
          ],
          [
            "Query strings ත් ගණන් ගන්නවා",
            "?utm=1 සහ ?utm=2 එකම file එකේ copies දෙකක් වුණා (try කරලා බැලුවා). ignoreSearch: true දැම්මම දෙකම එකක් වගේ ගන්නවා (MDN).",
          ],
        ),
      ],
      example: [code("text", "නම තමයි key එක", exampleCode.sameName)],
    },
  ),

  // ----- පරිච්ඡේදය 2: හරියට කරන එක -------------------------------------------------------------------
  "what-to-keep": step(
    "තියාගන්නේ මොනවද",
    "උත්තර තුනක් එනවා, service worker තියාගන්න කලින් එකින් එක බලනවා. Picture එක හොඳයි (“200 OK: තියාගන්න ✓”). දෙවෙනි එක error එකක්, ඉතින් Kai ට දෙනවා, ඒත් cache එකට දාන්නේ නැහැ (“500: තියාගන්න එපා”). තුන්වෙනි එක Kai ගේම account එක, ඒකත් තියාගන්න දෙයක් නෙවෙයි (“/api/me: තියාගන්න එපා”). Cache එකේ තියෙන්නේ picture එක විතරයි (“හොඳ ඒවා විතරයි ✓”).",
    {
      body: [
        p(
          "Cupboard එකට දාන්න කලින් බලන්න! කිරි නරක් වෙලාද? තියාගන්න එපා, නැත්නම් හැමදාම උදේට නරක් වුණ කිරි. කාගේහරි පෞද්ගලික ලියුමක්ද? ඒකත් දාන්න එපා, මොකද ඒ cupboard එක අනිත් අයත් අරිනවා.",
        ),
      ],
      example: [p("බිත්තර fridge එකට දාන්න කලින් පිපිරිලාද කියලා බලන එක.")],
    },
    {
      body: [
        list(
          [
            "Error එකකුත් උත්තරයක්",
            "404 එකකට හෝ 500 එකකට fetch() fail වෙන්නේ නැහැ, put() “lets you store any request/response pair” (MDN). ඉතින් මුලින්ම response.ok බලන්න.",
          ],
          [
            "Cache Storage HTTP rules ගණන් ගන්නේ නැහැ",
            "no-store සහ private වත් (MDN). Cache-first කරපු /api/me එකකින් ඊළඟ කෙනාට පළවෙනි කෙනාගේ data පෙනුණා (try කරලා බැලුවා). පෞද්ගලික data වලට කවදාවත් මේක කරන්න එපා.",
          ],
          [
            "වෙන sites වලින් එන උත්තර opaque වෙන්න පුළුවන්",
            "status එක 0, ඉතින් හරිද වැරදිද කියන්න බැහැ. Default විදිහට Workbox එකේ CacheFirst තියාගන්නේ 200 විතරයි (Workbox docs). Bytes 100ක එකක් quota එකෙන් 9 MB ගත්තා (try කරලා බැලුවා).",
          ],
          ["සමහර ඒවා store කරන්නම බැහැ", "POST එකක්, 206 එකක්, නැත්නම් Vary: * (try කරලා බැලුවා)."],
        ),
      ],
      example: [code("text", "තියාගන්න කලින් බලන්න", exampleCode.whatToKeep)],
    },
  ),

  "new-version": step(
    "අලුත් version එකක් එනවා",
    "Shop එක version 2 deploy කරනවා (“version 2 ආවා”). අලුත් service worker කෙනෙක් අලුත් cache එකක් පුරවනවා (“පිරෙනවා…”), ඒ අතරේ Kai ට තාම පරණ එකෙන් (“තාම පාවිච්චි වෙනවා”). කිසිම page එකකට පරණ එක ඕනේ නැති වුණාම අලුත් worker භාරගන්නවා (“version 2 භාරගන්නවා”), පරණ cache එක delete වෙනවා (“delete කළා”), අලුත් එක උත්තර දෙනවා (“දැන් මේක ✓”).",
    {
      body: [
        p(
          "කුස්සියට අලුත් දේවල් ගේන්න වෙලාව. උයන ගමන් බෝතල් එකින් එක මාරු කරන්නේ නැහැ. මුලින්ම අලුත් cupboard එකක් සම්පූර්ණයෙන්ම පුරවනවා, ඒ වෙනකම් පරණ එක පාවිච්චි කරනවා. අලුත් එක ලෑස්ති වෙලා, කෑමත් කාලා ඉවර වුණාම, මාරු වෙලා පරණ cupboard එක විසි කරනවා.",
        ),
      ],
      example: [p("ගෙයක් මාරු කරන එක. පරණ ගෙදර යතුර දෙන්න කලින් අලුත් ගෙදර කුස්සිය ලෑස්ති කරනවා.")],
    },
    {
      body: [
        list(
          [
            "Version එක cache එකේ නමට දාන්න",
            "පරණ version එක තාම pages දෙන අතරේ, අලුත් worker install වෙන ගමන් shop-v2 පුරවනවා, activate වුණාම shop-v1 delete කරනවා (web.dev; Service Worker Cache, step 7).",
          ],
          [
            "කොයි cache එකද කියලා කියන්න",
            "caches.match() ඔක්කොම බලනවා, පරණම එකෙන් පටන් අරන්. දෙකම තියෙද්දි ආවේ පරණ file එක (try කරලා බැලුවා). ඔයා ඇරපු cache එකේම match() පාවිච්චි කරන්න.",
          ],
          [
            "Delete කරන දේ ගැන පරිස්සම් වෙන්න",
            "caches මුළු origin එකටම පොදුයි (web.dev), ඉතින් ඔයාගේ කියලා දන්න නම් විතරක් delete කරන්න.",
          ],
          [
            "Workbox එකේ precaching මේ ඔක්කොම කරනවා",
            "revisions තියෙන files list එකකින් (Workbox docs).",
          ],
        ),
      ],
      example: [code("text", "පරණ versions delete කරන්න", exampleCode.newVersion)],
    },
  ),

  "fills-up": step(
    "Cupboard එක පිරෙනවා",
    "Kai products ගොඩක් බලනවා, හැම picture එකක්ම තියාගන්නවා (“pictures 500, තව එනවා”). මුකුත් විසි වෙන්නේ නැහැ, ඉඩ ඉවර වෙනකම්ම (“පිරිලා ✗”). ඉතින් service worker සීමාවක් දානවා (“60ක් විතරක් තියාගන්න”), මේ ළඟදි කවුරුත් නොඉල්ලපු pictures යනවා (“pictures 60යි ✓”).",
    {
      body: [
        p(
          "ඔයා ගත්තු හැම බෝතලයක්ම තියාගන්නවා. දවසක් cupboard එකේ දොර වහන්න බැහැ! ඉතින් rule එකක් දානවා: බෝතල් හැටයි, එච්චරයි. අලුත් එකක් එනකොට, වැඩිම කාලයක් කවුරුත් අත නොතියපු එක යනවා.",
        ),
      ],
      example: [
        p(
          "Phone එකේ photos. කවදාවත් delete කරන්නේ නැහැ, photo එකක් ගන්න ඕනෙම වෙලාවට “Storage full” කියනකම්.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "මුකුත් ඉබේ යන්නේ නැහැ",
            "items “don’t expire unless deleted” (MDN). max-age=1 එක්ක ආපු copy එකක් තත්පර දෙකකට පස්සෙත් දුන්නා (try කරලා බැලුවා).",
          ],
          [
            "සීමාවක් දාන්න",
            "Workbox එකේ ExpirationPlugin එකේ maxEntries තියෙනවා, ඒකෙන් ඉල්ලලා වැඩිම කාලයක් වෙච්ච එක මුලින්ම අයින් වෙනවා. maxAgeSeconds ත් තියෙනවා (Workbox docs).",
          ],
          [
            "Cache එක පිරුණා කියලා page එක කැඩෙන්න දෙන්න එපා",
            "put() QuotaExceededError එකකින් fail වෙන්න පුළුවන් (MDN). ඒක අල්ලගෙන, කොහොමත් උත්තරය දෙන්න (general).",
          ],
          [
            "Cache එක අතුරුදහන් වෙන්නත් පුළුවන්",
            "ඉඩ මදි browser එකක් site එකක් store කරපු හැමදේම delete කරන්න පුළුවන් (MDN; Service Worker Cache, step 8). ඉතින් miss එකක් වුණත් හැම වෙලේම වැඩේ යන්න ඕනේ.",
          ],
        ),
      ],
      example: [code("text", "සීමාවක්, Workbox එක්ක", exampleCode.fillsUp)],
    },
  ),

  // ----- පරිච්ඡේදය 3: ඇත්ත app එකක -----------------------------------------------------------------
  "no-shop": step(
    "මෙතනත් නැහැ, කඩෙත් නැහැ",
    "Kai train එකක, signal නැහැ: Shop server එකට යන wire එක කැඩෙනවා (“යන්න බැහැ ✗”). App එකේම files තාම cache එකෙන් එනවා (“app.1a2b.js: HIT”). ඒත් Mug එකේ picture එක කවදාවත් තියාගෙන නැහැ (“mug.png: MISS”), අහන්න network එකකුත් නැහැ. ඉතින් service worker Kai ට ඒ වෙනුවට දෙයක් දෙනවා (“ඒ වෙනුවට මේක දෙන්න”, “හිස් picture එකක් ✓”).",
    {
      body: [
        p(
          "Cupboard එකේ jam නැහැ, කඩෙත් වහලා! උදේට නොකා ඉන්නවද? නැහැ, මී පැණි තියෙනවනේ. ඒක jam නෙවෙයි, ඒත් මුකුත් නැතුව ඉන්නවට වඩා ගොඩක් හොඳයි. ඉතින් හදිස්සියකට හැම වෙලේම මී පැණි බෝතලයක් තියාගන්න.",
        ),
      ],
      example: [p("ඔයාගේ එක අමතක වුණාම toothbrush එකක් දෙන hotel එකක්.")],
    },
    {
      body: [
        list(
          [
            "Hit එකකට ඒක දැනෙන්නෙවත් නැහැ",
            "server එක off කරලා තිබ්බත්, තියාගත්තු file එකක් 4 ms න් ආවා (try කරලා බැලුවා).",
          ],
          [
            "Miss එකක් fail වෙනවා",
            "page එකට ආවේ “Failed to fetch” (try කරලා බැලුවා). Workbox එකේ CacheFirst ත් error එකක් දෙනවා (Workbox docs).",
          ],
          [
            "ඉතින් ඒ වෙනුවට දෙන්න දෙයක් තියාගන්න",
            "install වෙනකොට save කරපු පොඩි picture එකක්, නැත්නම් offline.html page එකක්. Offline Cookbook එක ඒකට කියන්නේ generic fallback කියලා (web.dev).",
          ],
          [
            "තේරුමක් තියෙන තැන් වලට විතරයි",
            "හිස් picture එකක් කමක් නැහැ. හිතලු price එකක් එපා, ඉතින් data fail වෙන්න දීලා page එකට ඒක කියන්න දෙන්න (general).",
          ],
        ),
      ],
      example: [code("text", "Pictures වලට ඒ වෙනුවට දෙන එකක්", exampleCode.noShop)],
    },
  ),

  "which-first": step(
    "Cache first යන්නේ මොන files ද?",
    "Kai ගේ page එක දේවල් තුනක් ඉල්ලනවා. ඒකේ code එක එකම නමින් කවදාවත් වෙනස් වෙන්නේ නැහැ, ඉතින් ඒක cache එකෙන් (“app.1a2b.js: මෙතනින්”). Page එකම වෙනස් වෙනවා, ඉතින් Shop server එකෙන් අහනවා (“page එක: මෙතනින්”). තව විදිහකුත් තියෙනවා: service worker කෙනෙක් නැතුවම HTTP cache එකට cache-first කරන්න පුළුවන් (“font: අවුරුද්දකට”).",
    {
      body: [
        p(
          "සීනි cupboard එකෙන්ද? ඔව්! ඊයේ පත්තරේ cupboard එකෙන්ද? නැහැ, අද එක ඕනේ. ඉතින් හැම දෙයක් ගැනම අහන්න: “මේක කවදාහරි වෙනස් වෙනවද?” නැත්නම් මුලින්ම cupboard එක බලන්න. වෙනස් වෙනවා නම් මුලින්ම කඩේට යන්න.",
        ),
      ],
      example: [
        p("වචනයක තේරුම රාක්කේ තියෙන dictionary එකෙන් බලන්න, ඒත් අද bus වෙලාවල් bus stand එකෙන් බලන්න."),
      ],
    },
    {
      body: [
        list(
          [
            "Cache-first හොඳ",
            "content එක එක්ක නම වෙනස් වෙන files වලට: hash තියෙන JavaScript සහ CSS, fonts, icons.",
          ],
          [
            "අනිත් requests වලට වෙන rules",
            "pages වලට Network-First. Avatars වලට Stale-While-Revalidate. Sign-in සහ payments cache කරන්නම එපා (general).",
          ],
          [
            "ඉතුරු ඒවාට අත තියන්න එපා",
            "worker respondWith() call කළේ නැත්නම්, browser එක worker කෙනෙක් නෑ වගේ දිගටම යනවා (MDN).",
          ],
          [
            "සමහරවිට service worker කෙනෙක් ඕනේම නැහැ",
            "max-age=31536000, immutable දැම්මම HTTP cache එකත් cache-first. Reload කළාට පස්සෙත් server එකෙන් ඇහුවේ එක පාරයි (try කරලා බැලුවා).",
          ],
          [
            "Service worker කෙනෙක්ගෙන් අමතරව ලැබෙන දේ",
            "ඕනේ වෙන්න කලින් ගෙනාපු files, ඔයාගේම rules, offline උත්තර. HTTP cache එක “is not reliable when the network is unstable or down” (web.dev).",
          ],
        ),
      ],
      example: [code("text", "හැම request වර්ගයකටම rule එකක්", exampleCode.whichFirst)],
    },
  ),

  // ----- Scenario: ඉතුරු වුණ error එක ----------------------------------------------------------------
  "one-bad-moment": step(
    "එක නරක මොහොතක්",
    "තත්පරේකට shop එක කැඩෙනවා. Logo එක වෙනුවට error එකක් එනවා (“500, තත්පරේකට”), service worker බලන්නේ නැතුව ඒක තියාගන්නවා (“error එක තියාගත්තා ✗”). Shop එක එවෙලේම හැදෙනවා (“හැදුවා ✓”), ඒත් Kai ඒක දැනගන්නේම නැහැ (“සති ගාණක් logo නැහැ ✗”).",
    {
      body: [
        p(
          "කඩෙන් වැරදිලා නරක් වුණ බිත්තරයක් දුන්නා. ඔයා ඒක cupboard එකට දානවා. පහුවදා කඩේ අලුත් හොඳ බිත්තර තියෙනවා, ඒත් ඔයා යන්නේ නැහැ. ඇයි යන්නේ? ඔයා ළඟ බිත්තරයක් තියෙනවනේ!",
        ),
      ],
      example: [p("වැරදි phone number එකක් ලියාගන්න එක. ලියාගෙන තියෙන නිසා ආයෙත් කවදාවත් අහන්නේ නැහැ.")],
    },
    {
      body: [
        list(
          [
            "එක request එකක් ඇති",
            "error එක store වුණා, server එක හැදුවට පස්සෙත් ආවේ ඒකමයි (try කරලා බැලුවා).",
          ],
          [
            "Cache-first නිසා තවත් නරකයි",
            "පළවෙනි response එකම දිගටම පාවිච්චි කරනකොට බලපෑම “more severe” කියලා Workbox අනතුරු අඟවනවා (Workbox docs).",
          ],
          ["හොයාගන්න අමාරුයි", "ඒක තියෙන්නේ සමහර අයට විතරයි, server එකේ logs හොඳයි වගේ පේනවා (general)."],
        ),
      ],
      example: [code("text", "තත්පරයයි, ඒත් තාම තියෙනවා", exampleCode.oneBadMoment)],
    },
  ),

  "check-first": step(
    "තියාගන්න කලින් බලන්න",
    "මේ පාර service worker මුලින්ම බලනවා. Error එක Kai ට දෙනවා, ඒත් cache එකට දාන්නේ නැහැ (“500: තියාගත්තේ නැහැ”). ඊළඟ පාර Shop server එකෙන් ආයෙත් අහනවා (“ආයෙත් ඇහුවා: 200 ✓”), ඒ උත්තරය තියාගන්නවා (“ඇත්ත logo එක තිබ්බා ✓”). Kai ගේ logo එක ආපහු (“logo එක ආවා ✓”).",
    {
      body: [
        p("දැන් හැම බිත්තරයක්ම මුලින්ම කෝප්පෙකට කඩලා බලනවා. නරක් වුණ එකක් කුණු බක්කියට, හෙට තව එකකට කඩේට යනවා."),
      ],
      example: [p("කඩෙන් එළියට එන්න කලින් ඉතුරු සල්ලි ගණන් කරලා බලන එක.")],
    },
    {
      body: [
        list(
          [
            "if (res.ok) විතරක් ඇති",
            "check එකත් එක්ක ආපු උත්තර 500, ඊට පස්සේ 200, ඊට පස්සේ 200 (try කරලා බැලුවා).",
          ],
          [
            "Workbox එකේ CacheFirst ඔයා වෙනුවෙන් ඒක කරනවා",
            "ඒක “will refuse to save a response unless it has a status code of 200” (Workbox docs).",
          ],
          [
            "දැනටමත් error එක තියෙන අයව බේරගන්න",
            "cache එකේ නම වෙනස් කරන්න, එතකොට පරණ එක delete වෙනවා (step 5).",
          ],
        ),
      ],
      example: [code("text", "එක line එකයි, අලුත් නමකුයි", exampleCode.checkFirst)],
    },
  ),

  // ----- Scenario: බාගයක් පරණ, බාගයක් අලුත් -------------------------------------------------------------
  "two-files": step(
    "නොගැළපෙන files දෙකක්",
    "Shop එකට අලුත් design එකක්, file නම් කලින් තිබ්බ ඒවාම (“අලුත් design, පරණ නම්”). Kai ළඟ styles දැනටමත් තියෙනවා, ඉතින් cache එක දෙන්නේ පරණ ඒවා (“style.css: පරණ”). ඒත් Kai කවදාවත් checkout එක ඇරලා නැහැ, ඉතින් ඒකේ code එක ගේනවා, ඒක අලුත් (“checkout.js: අලුත්”). දෙක එකට වැඩ කරන්නේ නැහැ (“කැඩිලා වගේ ✗”).",
    {
      body: [
        p("අලුත් පියනක් ගත්තා, ඒත් cupboard එකේ තියෙන්නේ පරණ හට්ටිය. Sizes දෙකක්, ඉතින් පියන ඇතුළට වැටෙනවා!"),
      ],
      example: [p("පරණ සපත්තු දෙකෙන් එකකුයි අලුත් දෙකෙන් එකකුයි දාන එක.")],
    },
    {
      body: [
        list(
          [
            "හැම file එකක්ම තියාගන්නේ තනියම",
            "ඉතින් එක එකක වයස වෙනස් වෙන්න පුළුවන්. Deploy එකකට පස්සේ, තියාගත්තු style.css version 1, අලුත් file එක version 2 (try කරලා බැලුවා).",
          ],
          [
            "Random වගේ පේනවා",
            "කැඩෙන්නේ මොකක්ද කියන එක තීරණය වෙන්නේ එක එක කෙනා කලින් ඇරලා තිබ්බ දේවල් අනුව (general).",
          ],
        ),
      ],
      example: [code("text", "වෙනස් වයස්", exampleCode.twoFiles)],
    },
  ),

  "one-set": step(
    "එක set එකයි, ඔක්කොම එකට",
    "දැන් හැම file එකකම නමේ hash එකක් තියෙනවා, හැම version එකක්ම සම්පූර්ණ set එකක් විදිහට ගේනවා (“අලුත් set එක, සම්පූර්ණයි”). ඒ වෙනකම් පරණ set එක ඉන්නවා (“පරණ set එක, සම්පූර්ණයි”). Kai ට ලැබෙන්නේ එකක් හෝ අනිත් එක, කවදාවත් කලවමක් නෙවෙයි (“එකපාරට එක set එකයි”, “ඔක්කොම ගැළපෙනවා ✓”).",
    {
      body: [
        p(
          "හට්ටියයි පියනයි දෙකම එක box එකකින් ගන්න. අලුත් box එක සම්පූර්ණ වෙනකම් පරණ set එක පාවිච්චි කරන්න, කවදාවත් කලවම් කරන්න එපා.",
        ),
      ],
      example: [p("Puzzles දෙකක කෑලි වෙනුවට, එක box එකක තියෙන jigsaw එකක්.")],
    },
    {
      body: [
        list(
          ["Hash තියෙන නම් කලවම් වෙන්නේ නැහැ", "page එකක් ඉල්ලන්නේ ඒක හදද්දි තිබ්බ files මයි (general)."],
          [
            "ඔක්කොම නැත්නම් මුකුත් නැහැ",
            "addAll() මුළු set එකම store කරනවා, නැත්නම් මුකුත් නැහැ (try කරලා බැලුවා). Install එක fail වුණොත් පරණ version එක දිගටම යනවා (web.dev).",
          ],
          [
            "පරණ files ටික කාලයක් server එකේ තියන්න",
            "තාම ඇරලා තියෙන pages වලට (HTTP Cache-Control, “The old page, the new server”).",
          ],
        ),
      ],
      example: [code("text", "දෙකම, නැත්නම් එකක්වත් නැහැ", exampleCode.oneSet)],
    },
  ),
};
