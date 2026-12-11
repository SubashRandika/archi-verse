import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Network-First Strategy module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical
 * terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/network-first-strategy.md (approved 2026-12-11).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: මුලින්ම කඩෙන් අහන්න -----------------------------------------------------------
  fresh: step(
    "කඩෙන්ම, අලුතින්ම",
    "Kai ට අද deals බලන්න ඕනේ (“අද deals ඕනේ”). Service worker cache එක බලන්නේ නැහැ. Shop server එකෙන් අහනවා (“network first”, “මෙන්න අද deals”). Copy එකක් තියාගන්නවා (“copy එකකුත් තියාගත්තා”), Kai ට උත්තරය දෙනවා (“අද deals ✓”).",
    {
      body: [
        p(
          "ඔයාට පාන් ඕනේ. Cupboard එකේ පාන් ගෙඩියක් තියෙනවා, ඒත් ඒක ඊයේ එකක්. ඉතින් ඔයාගේ helper කඩේට ගිහින් අලුත් එකක් ගේනවා! හෙට කඩේ වහලා තිබ්බොත් කියලා, තව ගෙඩියක් cupboard එකෙත් තියනවා.",
        ),
      ],
      example: [p("සාක්කුවේ පරණ timetable එකක් තිබ්බත්, bus එක යන්නේ කොහෙටද කියලා driver ගෙන්ම අහන එක.")],
    },
    {
      body: [
        list(
          [
            "අහන්න, තියාගන්න, දෙන්න",
            "network එකෙන් try කරන්න. ඒක හරිගියොත් copy එකක් තියාගෙන උත්තරය දෙන්න. Fail වුණොත් copy එක පාවිච්චි කරන්න (Workbox docs).",
          ],
          [
            "Copy එක කියන්නේ Kai දැකපු අලුත්ම එක",
            "හැම හොඳ උත්තරයක්ම කලින් එක උඩින් ලියවෙනවා. ඉතින් වෙනසකට පස්සේ තියාගෙන තිබ්බේ අලුත් version එක (try කරලා බැලුවා).",
          ],
          [
            "මේක cache-first වල අනිත් පැත්ත",
            "cache-first වේගවත්, ඒත් පරණ වෙන්න පුළුවන්. Network-first අලුත්, ඒත් network එකේ වේගෙන් තමයි යන්නේ.",
          ],
          [
            "මේ කෙටි version එක තාම ඉවර නැහැ",
            "copy එකක් නැති වෙලාවට (step 2), හෙමින් යන network එකකට (step 4), error එකකට (step 5) මේක ලෑස්ති නැහැ.",
          ],
        ),
      ],
      example: [code("text", "Network-first, කෙටියෙන්", exampleCode.fresh)],
    },
  ),

  "shop-shut": step(
    "කඩේ වහලා",
    "Kai ගේ train එක tunnel එකකට යනවා, Shop server එකට යන wire එක කැඩෙනවා (“යන්න බැහැ ✗”). Service worker කොහොමත් අහලා බලනවා, ඒක fail වෙනවා. ඉතින් copy එක ගන්නවා (“/deals: HIT”), Kai ට ලැබෙන්නේ ඒක (“අන්තිමට ගත්තු deals ✓”). ඊට පස්සේ Kai පළවෙනි වතාවට page එකක් අරිනවා (“/returns: MISS”). ඒකේ copy එකක් නැහැ, ඉතින් service worker අනිත් cache එකෙන් offline page එක ගන්නවා (“offline.html: HIT”, “සමාවෙන්න page එක ✓”).",
    {
      body: [
        p(
          "අයියෝ, කඩේ වහලා! කමක් නැහැ, cupboard එකේ ඊයේ පාන් ගෙඩිය තියෙනවා. ඒක අලුත් එකක් තරම් රස නැහැ, ඒත් බඩගින්නේ ඉන්නවට වඩා ගොඩක් හොඳයි. පාන් ගෙඩියකුත් නැත්නම්? එතකොට helper කියනවා, “සමාවෙන්න, අද පාන් නැහැ” කියලා. ඒකත් මුකුත් නොකියා ඉන්නවට වඩා හොඳයි.",
        ),
      ],
      example: [p("Phone එකට signal නැති වෙලාවට, map app එක උදේ save කරපු map එක පෙන්නනවා.")],
    },
    {
      body: [
        list(
          [
            "Copy එක ඉස්සරහට එනවා",
            "server එක off කරලා තියෙද්දි, තියාගත්තු උත්තරය 3 ms න් ආවා (try කරලා බැලුවා).",
          ],
          [
            "තියෙන්නේ කලින් ඇරපු දේවල් විතරයි",
            "අනිත් හැමදේම “Failed to fetch” කියලා fail වුණා (try කරලා බැලුවා). Workbox එකේ NetworkFirst ත් error එකක් දෙනවා (Workbox docs).",
          ],
          [
            "ඉතින් offline page එකක් තියාගන්න",
            "copy එකක් නැති pages වලට, worker install වෙනකොටම save කරගන්න. ඒ වෙනුවට දෙන දේවල් ගැන තව Cache-First Strategy එකේ තියෙනවා.",
          ],
          [
            "මුලින් navigator.onLine අහන්න එපා",
            "MDN ඒකට කියන්නේ “inherently unreliable” කියලා. Server එක off කරලා තියෙද්දිත් ඒක කිව්වේ true (try කරලා බැලුවා). Network එකෙන් අහලාම බලන්න.",
          ],
        ),
      ],
      example: [code("text", "Copy එක, නැත්නම් සමාවෙන්න", exampleCode.shopShut)],
    },
  ),

  price: step(
    "අහන එකේ ගාණ",
    "Signal එක ආපහු ඇවිත්. Kai තුන්පාරක් deals අරිනවා, හැම පාරම request එක Shop server එකටම යනවා (“හැම පාරම ඇහුවා”). ළඟම copy එකක් තියෙනවා, ඒත් පාවිච්චි වෙන්නේ නැහැ (“copy එක නිකම් තියෙනවා”), ඉතින් Kai හැම පාරම බලාගෙන ඉන්නවා (“හැම පාරම 300 ms”). Cache-first යන file එකකට එහෙම ඉන්න ඕනේ නැහැ (“app.1a2b.js: 1 ms”).",
    {
      body: [
        p(
          "අලුත් පාන් හරිම රසයි, ඒත් හැම පාරම කඩේට ඇවිදන් යන්න ඕනේ. විනාඩි පහකට කලින් ගියත් ආයෙත් යන්න ඕනේ! පාන් වෙනස් වෙලා නැතත් යන්න ඕනේ! හැමදාම අලුත් එකක් කන්න නම් ගෙවන්න ඕනේ ගාණ ඒක තමයි.",
        ),
      ],
      example: [
        p("තාම වහිනවද කියලා බලන්න නැගිටලා ජනේලෙන් එළිය බලන එක. හැම වෙලේම හරි, ඒත් හැම පාරම නැගිටින්න ඕනේ."),
      ],
    },
    {
      body: [
        list(
          [
            "හැම request එකක්ම බලාගෙන ඉන්නවා",
            "300 ms යන server එකකින්, reads තුනකට 321, 311, 308 ms ගියා. Cache-first වලට 306 ms, ඊට පස්සේ 1 යි 1 යි (try කරලා බැලුවා).",
          ],
          [
            "Server එකටත් සහනයක් නැහැ",
            "ඒකෙන් තුන්පාරක් ඇහුවා, cache-first වලදී එක පාරයි (try කරලා බැලුවා). Network එක වැඩ කරනකම් copy එකෙන් මුකුත් ඉතුරු වෙන්නේ නැහැ.",
          ],
          [
            "නිදාගෙන ඉන්න worker කෙනෙක් මුලින් ඇහැරෙන්න ඕනේ",
            "සාමාන්‍යයෙන් 50 ms විතර, phone එකක “more like 250ms” (web.dev). Navigation preload කියන්නේ worker ඇහැරෙන ගමන්ම page එකේ request එක යවන එක (web.dev).",
          ],
          [
            "සමහර browsers කොහොමත් ඒක කරනවා",
            "Chromium 159 එකේ, worker නිදාගෙන, preload නැතුව තිබ්බත්, page එකක request එක 10 ms ඇතුළත server එකට ආවා (try කරලා බැලුවා).",
          ],
        ),
      ],
      example: [code("text", "Worker ඇහැරෙන ගමන් අහන්න", exampleCode.price)],
    },
  ),

  // ----- පරිච්ඡේදය 2: හරියට කරන එක -------------------------------------------------------------------
  slow: step(
    "වහලා තියෙනවට වඩා හෙමින් යන එක නරකයි",
    "Kai ගේ phone එකේ signal එක සම්පූර්ණයි, ඒත් මුකුත් යන්නේ නැති තරම්. Request එක හෙමින් හෙමින් යනවා (“තාම උත්තර නැහැ…”), ළඟම හොඳ copy එකක් තියෙද්දි Kai බලාගෙන ඉන්නවා (“බලාගෙනම ඉන්නවා…”). ඉතින් service worker කාල සීමාවක් දානවා (“තත්පර 3යි, එච්චරයි”), copy එක දෙනවා (“අන්තිමට ගත්තු deals ✓”). අන්තිමට උත්තරය එනවා, ඒක ඊළඟ පාරට තියාගන්නවා (“පරක්කුයි, ඒත් තිබ්බා ✓”).",
    {
      body: [
        p(
          "කඩේ වහලා නම් helper කෙලින්ම ගෙදර එනවා. ඒත් ලොකු පෝලිමක් තිබ්බොත්? Helper දවස තිස්සේම පෝලිමේ, ඔයාට බඩගිනි වැඩි වෙනවා. Cupboard එකේ පාන් ගෙඩියකුත් තියෙනවා! ඉතින් rule එකක් දානවා: “විනාඩි තුනකින් ආවේ නැත්නම් මම ඊයේ එක කනවා.”",
        ),
      ],
      example: [
        p(
          "කඩයක් වහන්නේ කීයටද කියලා අහන්න call කරලා, විනාඩි පහකට පස්සේ phone එක තියලා fridge එකේ ගහපු කොළේ බලන එක.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "හිරවුණ request එකක් කියන්නේ fail වුණ එකක් නෙවෙයි",
            "ඉතින් catch එකට එන්නේම නැහැ. කවදාවත් උත්තර නොදෙන server එකක් එක්ක, cache එකේ copy එකක් තියෙද්දිත්, තත්පර 45කට පස්සෙත් page එක බලාගෙන හිටියා (try කරලා බැලුවා). මේකට ගොඩක් වෙලාවට කියන්නේ lie-fi කියලා.",
          ],
          [
            "ඉතින් network එකයි ඔරලෝසුවකුයි race කරන්න",
            "500 ms සීමාවක් එක්ක, copy එක 507 ms න් ආවා (try කරලා බැලුවා). Workbox ඒ සීමාවට කියන්නේ networkTimeoutSeconds කියලා. Copy එකක් නැත්නම් දිගටම ඉන්න.",
          ],
          [
            "පරක්කු වුණ උත්තරයට ඉවර වෙන්න දෙන්න",
            "waitUntil() එකෙන් තියාගත්තම, ඒකෙන් copy එක update වුණා (try කරලා බැලුවා).",
          ],
          [
            "ඒ වෙනුවට request එක කපලා දාන්න එපා",
            "AbortSignal.timeout() හෙමින් එන උත්තරයකුත් නවත්තනවා: හොඳට පටන් ගත්තා, මැදදි error එකකින් නැවතුණා (try කරලා බැලුවා).",
          ],
        ),
      ],
      example: [code("text", "Network එකයි ඔරලෝසුවයි", exampleCode.slow)],
    },
  ),

  "bad-answer": step(
    "නරක උත්තරයක්",
    "Shop server එකේ මොකක් හරි අවුලක් (“500: කැඩිලා”). ඒත් ඒක උත්තරයක් දුන්නා, ඉතින් service worker සාමාන්‍ය විදිහටම කරනවා: හොඳ copy එක උඩින් error එක තියාගන්නවා (“හොඳ copy එක නැති වුණා ✗”), Kai ටත් ඒක දෙනවා (“error page එකක් ✗”). දැන් ආයෙත්, හරියට. Service worker මුලින්ම උත්තරය බලනවා (“500: copy එක දෙන්න”). Copy එක බේරුණා (“හොඳ copy එක එහෙමම ✓”), Kai ට ලැබෙන්නේ ඒක (“අන්තිමට ගත්තු deals ✓”).",
    {
      body: [
        p(
          "අද කඩේ ඇරලා, ඒත් පාන් පිච්චිලා! පිච්චුණ ගෙඩියක් cupboard එකට දාලා ඊයේ හොඳ එක විසි කරන්න එපා. ඒක කඩේම තියලා, ගෙදර ඇවිත්, හොඳ එක කන්න.",
        ),
      ],
      example: [
        p("කවුරුහරි වැරදි phone number එකක් කිව්වම, address book එකේ තියෙන හරි එක කපලා දාන්නේ නැහැනේ."),
      ],
    },
    {
      body: [
        list(
          [
            "Error එකකුත් උත්තරයක්",
            "fetch() “does not reject if the server responds with HTTP status codes that indicate errors” (MDN), ඉතින් 500 එකක් catch එකට එන්නේම නැහැ.",
          ],
          [
            "කවදාවත් එකක් තියාගන්න එපා",
            "බලන්නේ නැතුව තියාගත්තම, 500 එක හොඳ copy එක උඩින් ලියවුණා, offline වුණාම Kai ට තිබ්බේ ඒක විතරයි (try කරලා බැලුවා). Workbox එකේ NetworkFirst තියාගන්නේ 200 එකක්, නැත්නම් opaque උත්තරයක් (Workbox docs).",
          ],
          [
            "ඊට පස්සේ පෙන්නන්නේ මොකක්ද කියලා තීරණය කරන්න",
            "බලලා තියාගත්තත් page එකට ආවේ 500 එකමයි (try කරලා බැලුවා), Workbox කරන්නෙත් ඒකම (ඒකේ source එක). Server එකේ අවුලක් නම් සාමාන්‍යයෙන් copy එක හොඳයි (general).",
          ],
          [
            "ඒත් හැම error එකකටම නෙවෙයි",
            "404 කියන්නේ ඒක දැන් නැහැ කියලා, 401 කියන්නේ ආයෙත් sign in වෙන්න කියලා. පරණ copy එකකින් ඒක හැංගෙනවා (general).",
          ],
        ),
      ],
      example: [code("text", "තියාගන්න, පෙන්නන්න කලින් බලන්න", exampleCode.badAnswer)],
    },
  ),

  "nearly-fresh": step(
    "අලුත්ද, අලුත් වගේද?",
    "Shop එකේ අලුත් deals (“අලුත් deals ආවා”). Service worker network එකෙන් අහනවා, ඒත් උත්තර දෙන්නේ HTTP cache එක, විනාඩි දහයක් තියාගන්න කියපු copy එකකින් (“මගේ එක තාම හොඳයි”). Kai ට ලැබෙන්නේ පරණ deals, වැරැද්දක් පේන්නෙත් නැහැ (“පරණ deals, නොකියාම”). ඊළඟ පාර service worker කියනවා මුලින්ම අහලා බලන්න කියලා (“අහලා බලලා දෙන්න”). HTTP cache එක Shop server එකෙන් අහනවා (“අහලා බලනවා…”), Kai ට අලුත් ඒවා ලැබෙනවා (“අලුත් deals ✓”).",
    {
      body: [
        p(
          "ඔයා helper ව අලුත් පාන් ගේන්න යවනවා. ඒත් ඉස්සරහ දොර ළඟ පොඩි රාක්කයක උදේ පාන් ගෙඩියක් තියෙනවා. “මේක ඇති!” කියලා helper කඩේට යන්නේම නැහැ. ඔයා හිතන්නේ ඒක කඩෙන් දැන්ම ගෙනාපු එකක් කියලා. ඉතින් ඊළඟ පාර කියන්න, “කඩෙන්ම අහලා එන්න!” කියලා.",
        ),
      ],
      example: [p("අද පත්තරේ ඉල්ලුවම, දොර ළඟ තියෙන පරණ පත්තර ගොඩෙන් එකක් දෙන එක.")],
    },
    {
      body: [
        list(
          [
            "Service worker කෙනෙක්ගේ fetch() යන්නේ HTTP cache එක හරහා",
            "ඒක web.dev කියනවා. එතන fresh copy එකක් තියෙනවා නම් server එකෙන් අහන්නේ නැහැ (MDN).",
          ],
          [
            "වැරැද්දක් පේන්නේ නැහැ",
            "max-age=600 එක්ක, server එකේ version 2 තියෙද්දි network-first page එකට දුන්නේ version 1. මුළු වෙලාවටම server එකෙන් ඇහුවේ එක පාරයි (try කරලා බැලුවා).",
          ],
          [
            "හොඳම විදිහ: server එකෙන් හදන්න",
            "pages එක්කයි වෙනස් වෙන data එක්කයි Cache-Control: no-cache යවන්න, එතකොට හැම browser එකක්ම මුලින් අහලා බලනවා (HTTP Cache-Control).",
          ],
          [
            "නැත්නම් worker එකෙන් හදන්න",
            'fetch(req, { cache: "no-cache" }) දැම්මම data වලටත් මුළු pages වලටත් version 2 ආවා (try කරලා බැලුවා).',
          ],
        ),
      ],
      example: [code("text", "තැන් දෙකෙන් එකක, මුලින් අහලා බලන්න", exampleCode.nearlyFresh)],
    },
  ),

  // ----- පරිච්ඡේදය 3: ඇත්ත app එකක -----------------------------------------------------------------
  "how-old": step(
    "කොච්චර පරණද කියලා කියන්න",
    "ආයෙත් signal නැහැ (“යන්න බැහැ ✗”). Kai ට ලැබෙන්නේ save කරපු copy එක (“9:00 ට තියාගත්තා”), page එක ඒක කියනවා (“copy එකක්, 9:00 එක”). ඊට පස්සේ signal එක එනවා (“ආපහු ආවා ✓”). Page එක ඉබේම ආයෙත් අහනවා, Kai ට දැන් අලුත්ම ඒවා (“දැන්ම update වුණා ✓”).",
    {
      body: [
        p(
          "කාටහරි ඊයේ පාන් දෙනවා නම් ඒක කියන්න! “මේක ඊයේ එකක්, කඩේ වහලා තිබ්බා” කියලා. එතකොට ඒක ටිකක් තද ඇයි කියලා ඒ අය දන්නවා, අලුත් පාන් මෙහෙමයි කියලා හිතන්නෙත් නැහැ. ආයෙත් කඩේ ඇරියම අලුත් එකක් ගේන්න.",
        ),
      ],
      example: [p("Photo එකක පිටිපස්සේ දවස ලියලා තියන එක.")],
    },
    {
      body: [
        list(
          [
            "Page එකට කවුරුත් කියන්නේ නැහැ",
            "copy එකකුත් අනිත් ඒවා වගේම 200 එකක් (try කරලා බැලුවා), ඉතින් දැන් නැති price එකක් Kai විශ්වාස කරන්න පුළුවන්.",
          ],
          [
            "දවසයි වෙලාවයි ඇතුළෙම තියෙනවා",
            "copy එකක headers එහෙමම තියෙනවා, ඉතින් server එක යවපු Date එක page එකට කියවන්න පුළුවන් (try කරලා බැලුවා).",
          ],
          [
            "Network එක ආවම refresh කරන්න",
            "ඒක කියන්නේ online event එක (MDN). හැම වෙලේම හරි නැහැ, ඉතින් “Try again” button එකකුත් තියන්න (general).",
          ],
          [
            "බලන එක කමක් නැහැ, ගන්න එක එපා",
            "server එකෙන් අහන්නේ නැතුව, save කරපු copy එකකින් කවදාවත් order එකක් දාන්න එපා (general).",
          ],
        ),
      ],
      example: [code("text", "Date එක කියවලා, ඒක කියන්න", exampleCode.howOld)],
    },
  ),

  "which-requests": step(
    "මොන requests වලටද?",
    "Kai ගේ page එක දේවල් තුනක් ඉල්ලනවා. Deals හැමදාම වෙනස් වෙනවා, ඉතින් මුලින්ම Shop server එකෙන් අහනවා (“deals: මුලින් මෙතනින්”). App එකේ code එක එකම නමින් කවදාවත් වෙනස් වෙන්නේ නැහැ, ඉතින් ඒක cache එකෙන් (“app.1a2b.js: මෙතනින්”). Payment එකක් කෙලින්ම Shop server එකට, මුකුත් තියාගන්නේ නැහැ (“payment: තියාගන්නේ නැහැ”).",
    {
      body: [
        p(
          "පාන් අද ඒවා වෙන්න ඕනේ, ඉතින් මුලින්ම කඩේට යන්න. සීනි නරක් වෙන්නේ නැහැ, ඉතින් මුලින්ම cupboard එක බලන්න. සල්ලි ගෙවන එක? ඒක කරන්න පුළුවන් cashier ළඟ විතරයි. Cupboard එකකට සල්ලි ගෙවන්න බැහැනේ!",
        ),
      ],
      example: [p("හැමදාම උදේට weather එක බලන්න, ඒත් උපන්දිනේ කවදාද කියලා හැමදාම බලන්න ඕනේ නැහැ.")],
    },
    {
      body: [
        list(
          [
            "Network-first හොඳ, වෙනස් වෙන දේවල් වලට",
            "ටිකක් පරණ වුණත් වැඩක් ගන්න පුළුවන් ඒවා: pages, articles සහ timelines වගේ data (Offline Cookbook, web.dev).",
          ],
          [
            "Content එකෙන් නම හැදෙන files වලට එපා",
            "ඒවා පරණ වෙන්නේ නැහැ, ඉතින් බලාගෙන ඉඳලා වැඩක් නැහැ. ඒවා cache-first (Cache-First Strategy).",
          ],
          [
            "මේ මොහොතේ විතරක් ඇත්ත වෙන දේවල් වලට එපා",
            "sign-in, payments, stock එකේ අන්තිම එක. ඒවා network එකට විතරයි (general).",
          ],
          [
            "ටිකක් පරණ වුණාට හැම වෙලේම කමක් නැද්ද?",
            "එහෙනම් Stale-While-Revalidate copy එක එවෙලේම දීලා, පිටිපස්සෙන් අලුත් කරනවා.",
          ],
        ),
      ],
      example: [code("text", "හැම request වර්ගයකටම rule එකක්", exampleCode.whichRequests)],
    },
  ),

  // ----- Scenario: code එක නැති page එක ------------------------------------------------------------
  "new-page": step(
    "අලුත් page එකක්, පරණ list එකක්",
    "Shop එක අලුත් version එකක් දානවා (“version 2 ආවා”). Kai ඒක අරිනවා, page එක තියාගන්නවා (“page 2 තියාගත්තා”). Page එකට අලුත් code එකක් ඕනේ, ඒත් තියාගෙන තියෙන්නේ පරණ එක විතරයි (“app.1a2b.js විතරයි”). ඒක ගේනවා, ඉතින් දැනට අවුලක් නැහැ, ඒත් තියාගන්නේ නැහැ (“app.7e4d.js: තිබ්බේ නැහැ”). ඊට පස්සේ signal එක යනවා (“යන්න බැහැ ✗”). Kai ට අලුත් page එක ලැබෙනවා, ඒත් ඒක දුවවන්න code එකක් නැහැ (“page එකයි, code නැහැ ✗”).",
    {
      body: [
        p(
          "අලුත් toy එක cupboard එකේ තිබ්බා, ඒත් ඒකේ අලුත් batteries තාම කඩේ. ඔයා ළඟ තියෙන්නේ පරණ batteries විතරයි, ඒවා හරියන්නේ නැහැ!",
        ),
      ],
      example: [p("දොරට අලුත් ඉබ්බෙක් දාලා, පරණ යතුර විතරක් තියාගන්න එක.")],
    },
    {
      body: [
        list(
          [
            "Cupboards දෙකයි, rules දෙකයි",
            "pages තියාගන්නේ Kai අරින ගමන්. Files තියාගන්නේ worker හදද්දි ලියපු list එකකින්.",
          ],
          [
            "Online වැඩ, offline කැඩෙනවා",
            "page එකක version 2 හොඳට ඇරුණා. Server එක off කළාම ඒක ආවේ script එක නැතුව (try කරලා බැලුවා).",
          ],
          ["App එක අඳින්නේ JavaScript වලින් නම්", "ඒ කියන්නේ හිස් page එකක් (general)."],
        ),
      ],
      example: [code("text", "කවුරුත් update නොකරපු list එකක්", exampleCode.newPage)],
    },
  ),

  "keep-together": step(
    "දෙකම එකට තියාගන්න",
    "මේ පාර service worker, code එක යන ගමන්ම තියාගන්නවා (“app.7e4d.js: තියාගන්න”, “app.7e4d.js: තිබ්බා ✓”). ඊට පස්සේ signal එක යනවා (“යන්න බැහැ ✗”). Page එකයි ඒකේ code එකයි දෙකම තියෙනවා (“page එකයි code එකයි ✓”).",
    {
      body: [
        p("අලුත් toy එක ගත්තම, ඒකේ batteries ත් cupboard එකේම තියන්න. එතකොට කඩේ වහලා තිබ්බත් කමක් නැහැ!"),
      ],
      example: [p("Camera එකයි charger එකයි එකම bag එකේ දාන එක.")],
    },
    {
      body: [
        list(
          [
            "Files පාවිච්චි වෙන ගමන් තියාගන්න",
            "app එකේ files වලට cache-first දැම්මම, Kai ට දැන්ම ඕනේ වුණ ඒවත් save වෙනවා.",
          ],
          [
            "නැත්නම් tool එකකට list එක ලියන්න දෙන්න",
            "app එක build කරද්දි Workbox එකේ precaching ඒක හදනවා, ඉතින් අලුත් version එකක් ඒකේම files අරගෙන එනවා (Workbox docs).",
          ],
          [
            "පරණ files ඉක්මන් වෙලා delete කරන්න එපා",
            "තියාගත්තු page එකකට තාම ඒවා ඕනේ වෙන්න පුළුවන් (general).",
          ],
          ["ඊට පස්සේ test කරන්න", "deploy කරලා, එක පාරක් අරින්න, offline ගිහින් reload කරන්න."],
        ),
      ],
      example: [code("text", "පාවිච්චි වෙන හැම file එකක්ම තියාගන්න", exampleCode.keepTogether)],
    },
  ),

  // ----- Scenario: වෙන කෙනෙක්ගේ orders ------------------------------------------------------------
  "mia-sits-down": step(
    "Kai sign out වෙනවා, Mia එනවා",
    "Kai තමන්ගේ orders බලනවා, copy එකක් තියාගන්නවා (“Kai ගේ orders තිබ්බා”). Kai sign out වෙලා (“Kai sign out වෙනවා”), laptop එක Mia ට දෙනවා. Signal නැහැ (“යන්න බැහැ ✗”). Mia orders page එක අරිනවා, copy එක ඉස්සරහට එනවා (“Mia ට Kai ගේ orders ✗”).",
    {
      body: [
        p(
          "Kai පෞද්ගලික ලියුමක් cupboard එකේ තියලා ගෙදර ගියා. ඊට පස්සේ ආපු Mia, පාන් හොයන්න cupboard එක ඇරියම, හම්බුණේ Kai ගේ ලියුම!",
        ),
      ],
      example: [p("Hotel room එකක ලාච්චුවේ ඔයාගේ ලියුම් දාලා එන එක.")],
    },
    {
      body: [
        list(
          [
            "Address එක එකයි",
            "දෙන්නටම ඒක /orders. Copy එකක් හොයන්නේ address එකෙන්, ඉල්ලන්නේ කවුද කියන එකෙන් නෙවෙයි.",
          ],
          [
            "private, no-store දැම්මත් නැවතුණේ නැහැ",
            "ඒක try කරලා බැලුවා. Cache Storage, HTTP rules ගණන් ගන්නේ නැහැනේ (MDN).",
          ],
          ["Sign out වුණාට clear වෙන්නේ නැහැ", "cookie එක යනවා, ඒත් copy එක ඉතුරු වෙනවා (general)."],
          ["Test කරද්දි මගහැරෙන්න ලේසියි", "පේන්නේ copy එක ඉස්සරහට එන වෙලාවට විතරයි (general)."],
        ),
      ],
      example: [code("text", "විනාඩි එකොළහයි", exampleCode.miaSitsDown)],
    },
  ),

  "clear-up": step(
    "යන්න කලින් අස් කරන්න",
    "මේ පාර sign out වෙද්දි මුලින්ම cupboard එක අස් කරනවා (“Kai sign out වෙනවා”, “පෞද්ගලික copies අයින්”, “Kai ගේ orders නැහැ ✓”). Signal එක යනවා (“යන්න බැහැ ✗”), Mia orders page එක අරිනවා. හම්බෙන්න දෙයක් නැහැ, ඉතින් Mia ට ලැබෙන්නේ offline page එක (“offline.html: HIT”, “සමාවෙන්න page එක ✓”).",
    {
      body: [
        p("ගෙදර යන්න කලින් ඔයාගේ ලියුම් cupboard එකෙන් ගන්න. ඊටත් වඩා හොඳයි, මුලින්ම ඒවා එතන තියන්නේ නැතුව ඉන්න!"),
      ],
      example: [p("Hotel එකකින් එන්න කලින් ලාච්චු ඇරලා බලන එක.")],
    },
    {
      body: [
        list(
          ["හොඳම විදිහ: පෞද්ගලික උත්තර තියාගන්න එපා", "/orders වගේ ඒවා network එකට විතරක් දෙන්න."],
          [
            "නැත්නම් ඒවාට වෙනම cache එකක් දෙන්න",
            "sign out වෙද්දි ඒක delete කරන්න. ඒක මුලින්ම page එකෙන් කරන්න, මොකද server එකට යන්න බැරි වෙලාවෙත් ඒක වැඩ.",
          ],
          [
            "Server එකටත් උදව් කරන්න පුළුවන්",
            'Clear-Site-Data: "storage" දැම්මම හැම cache එකක්ම හිස් වුණා, ඒත් "cache" දැම්මම copy එක එහෙමම තිබ්බා (try කරලා බැලුවා).',
          ],
          ["Sign out වෙද්දි අස් කරන්න තව දේවල් තියෙනවා", "Session and Cookie Authentication එක බලන්න."],
        ),
      ],
      example: [code("text", "මුලින් delete, ඊට පස්සේ sign out", exampleCode.clearUp)],
    },
  ),
};
