import { code, leadInList as list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Stale-While-Revalidate module, Sinhala step text. SERVER ONLY. Friendly spoken style;
 * technical terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/stale-while-revalidate.md (approved 2026-12-06).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: Browser එකේ ------------------------------------------------------------------
  "wait-at-expiry": step(
    "Expire වුණාම බලන් ඉන්න එක",
    'Laptop එකේ browser cache එකේ product 42 තියෙනවා max-age=60 එක්ක. තත්පර හැත්තෑවකට පස්සේ copy එක stale (“තත්පර 70කට පස්සේ · stale”). Shopper page එක open කරනවා: browser cache එක Shop server එකෙන් අහනවා (If-None-Match: "v7"), හෙමින් වැඩ කරන server එකට 800 ms යනවා, උත්තරය 304 එකක් (“304 එකකට 800 ms බලන් හිටියා”).',
    {
      body: [
        p(
          "ඔයාගේ catalogue copy එක දැන් පරණයි. ඔයාට ඒක බලන්න කලින්, කවුරුහරි කඩේට දුවලා “මේක තාම හරිද?” කියලා අහන්න ඕනේ, එයා එනකම් ඔයා දොරකඩ ඉන්නවා. උත්තරය “ඔව්, මුකුත් වෙනස් වෙලා නැහැ”, හැබැයි ඔයාට තාමත් බලන් ඉන්න වුණා.",
        ),
      ],
      example: [p("කිරි තාම හොඳද කියලා කවුරුහරි කිරි කඩේට call කරලා අහනකම් open කරන්න බැරි fridge එකක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "max-age විතරක් තියෙද්දී,",
            "stale copy එකක් පාවිච්චි කරන්න කලින් revalidate කරන්න ඕනේ (HTTP Cache-Control, පියවර 3). Expire වුණාට පස්සේ මුලින්ම එන visitor මුළු round trip එකටයි server එකේ කාලෙටයි ගෙවනවා.",
          ],
          ["304 එකක් ඉතුරු කරන්නේ bytes, කාලය නෙවෙයි:", "body එක යන්නේ නැහැ, හැබැයි බලන් ඉන්න කාලය එකයි."],
          [
            "ගෙවන්නේ කවුද:",
            "busy site එකක, හැම max-age කාලයකම visitors කිහිප දෙනෙක්; quiet site එකක, හැම visitor කෙනෙක්ම වගේ.",
          ],
        ),
      ],
      example: [code("text", "304 එකකට බලන් ඉන්නවා", exampleCode.waitAtExpiry)],
    },
  ),

  "stale-at-once": step(
    "Stale, හැබැයි එතනම",
    'දැන් උත්තරයේ තියෙන්නේ Cache-Control: max-age=60, stale-while-revalidate=300. තත්පර හැත්තෑවකට පස්සේ shopper page එක open කරනවා: browser cache එක ඒකේ stale copy එක එතනම දෙනවා (“stale · එතනම පෙන්නුවා”, මිල 39.00), ඒ වෙලාවෙම background එකේ Shop server එකෙන් අහනවා. මිල වෙනස් වෙලා: 35.00 තියෙන අලුත් 200 එකක් (ETag "v8") තියාගන්නවා (“refresh කළා · v8 ඊළඟ පාරට”). මේ පාර page එකේ තාම 39.00.',
    {
      body: [
        p(
          "දැන් කඩේ කියනවා: “ඔයාගේ copy එක ටිකක් පරණ නම්, කමක් නැහැ ඒකම පාවිච්චි කරන්න, ඔයා කියවන ගමන් අපි අලුත් එකක් දාන්නම්”. ඔයා එතනම කියවන්න පටන් ගන්නවා. කියවන ගමන් අලුත් copy එකක් ඇවිත් අල්මාරියට යනවා. ඒක ඔයා දකින්නේ ඊළඟ පාර බලද්දී.",
        ),
      ],
      example: [p("අද පත්තරේ දොරකඩට ගේන ගමන්, උදේ කෑම කන ගමන් ඊයේ පත්තරේ කියවනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "stale-while-revalidate=N",
            "(RFC 5861) cache එකකට stale response එකක් expire වුණාට පස්සේ තත්පර N ක් වෙනකම් දෙන්න ඉඩ දෙනවා, block නොකර background එකේ revalidate කරනවා නම්.",
          ],
          [
            "Browser එකේ, refresh එක ඊළඟ පාරට:",
            "page එකට ලැබෙන response එක stale එක; background request එක update කරන්නේ තියාගත්තු copy එක විතරයි (web.dev). Page එක 35.00 ගැන දැනගන්නේ ඒකේ ඊළඟ request එකේදී.",
          ],
          [
            "Budget එක:",
            "max-age සහ stale-while-revalidate එකතුව තමයි visitor කෙනෙකුට පරණ copy එකක් පේන්න පුළුවන් උපරිම කාලය: මෙතන විනාඩි 6යි.",
          ],
          [
            "Support:",
            "Chrome 75, Firefox 68, Safari 14 (MDN). Support නැති browsers ඒක නොසලකා max-age එකට වැටෙනවා. RFC 5861 Informational එකක්, standard එකක් නෙවෙයි, හැබැයි ගොඩක් තැන් වල implement කරලා තියෙනවා.",
          ],
        ),
      ],
      example: [
        code("http", "Header එක", exampleCode.swrHeader),
        code("text", "තත්පර 70කට පස්සේ වෙන දේ", exampleCode.swrTimeline),
      ],
    },
  ),

  "past-the-window": step(
    "Window එකෙන් පස්සේ",
    "Copy එක තියාගෙන විනාඩි හතකට පස්සේ shopper ආපහු එනවා: max-age සහ window එක ඉවරයි (“විනාඩි 7 · window එක ඉවරයි”). Browser cache එකට තවදුරටත් ඒකේ copy එක පාවිච්චි කරන්න බැහැ, ඒ නිසා page එක ආයෙත් Shop server එකට බලන් ඉන්නවා (“800 ms බලන් හිටියා”).",
    {
      body: [
        p(
          "“කමක් නැහැ පාවිච්චි කරන්න” කියන පොරොන්දුවට කාල සීමාවක් තියෙනවා. ඔයාගේ copy එක ගොඩක්ම පරණ නම්, කඩේට ඕනේ ඔයා කලින් වගේම අලුත් එකකට බලන් ඉන්න.",
        ),
      ],
      example: [p("උදේ කෑමට ඊයේ පත්තරේ කමක් නැහැ; ගිය සතියේ එක නම් හරි යන්නේ නැහැ.")],
    },
    {
      body: [
        list(
          [
            "max-age + stale-while-revalidate වලින් පස්සේ,",
            "copy එක “ඇත්තටම stale” (RFC 5861): ඊළඟ request එක block වෙලා සාමාන්‍ය විදිහට handle වෙනවා.",
          ],
          [
            "කවුද බලන් ඉන්නේ කියලා තීරණය කරන්නේ window එකයි traffic එකයි.",
            "Background refresh එකක් වෙන්නේ window එක ඇතුළේ request එකක් ආවොත් විතරයි. Quiet page එකක, ගොඩක් visits ඒකෙන් පිට වැටෙනවා; දිගු window එකක් ඒ අයට උදව් වෙනවා, පරණ content වල වියදමට.",
          ],
          [
            "Numbers දෙකම එකට තෝරන්න:",
            "RFC 5861 එකේ උදාහරණය, දෙකම 600 නම්, server එකට විනාඩි 20ක් පරණ copy එකක් භාර ගන්න වෙනවා.",
          ],
        ),
      ],
      example: [code("text", "එක copy එකක අවස්ථා තුනක්", exampleCode.window)],
    },
  ),

  // ----- පරිච්ඡේදය 2: CDN එකේ ----------------------------------------------------------------------
  "many-shoppers": step(
    "Shoppers ගොඩක්, එක refresh එකක්",
    "CDN එකේ product එක තියෙනවා max-age=60, stale-while-revalidate=300 එක්ක. තත්පර හැත්තෑවකට පස්සේ laptop එකයි phone එකයි ඒක ඉල්ලනවා, දෙන්නම අද පළවෙනි visit එකේ (“හිස් · පළවෙනි visit එක”). CDN එක දෙන්නටම ඒකේ stale copy එකෙන් එතනම උත්තර දෙනවා (“stale · shoppers 2ට එතනම”), background එකේ Shop server එකට එක request එකක් යවනවා (“background එකේ refresh 1ක්”). ඊළඟ shoppers ලට අලුත් copy එක ලැබෙනවා.",
    {
      body: [
        p(
          "Kiosk එකේ catalogue copy එක දැන් පරණයි. පෝලිමේ හැමෝටම බලන් ඉන්න කියනවා වෙනුවට, kiosk එක පරණ copy එක දීලා අලුත් එකක් ගේන්න එක උදව්කාරයෙක් යවනවා. කවුරුත් බලන් ඉන්නේ නැහැ, කඩේට උත්තර දෙන්න තියෙන්නේ එක උදව්කාරයෙකුට විතරයි.",
        ),
      ],
      example: [p("අලුත් කේතලයක් හැදෙනකම් තියෙන කේතලයෙන්ම දිගටම වත්කරන කෑම කඩයක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "CDN එකකදී වාසිය ගුණ වෙනවා:",
            "window එක ඇතුළේ හැම shopper කෙනෙකුටම එතනම උත්තරයක් ලැබෙනවා, එක revalidation එකක් ඒ හැමෝටම copy එක refresh කරනවා.",
          ],
          [
            "Edge එකේ asynchronous:",
            "උදාහරණයක් විදිහට Cloudflare expire වුණාට පස්සේ එන පළවෙනි request එකට UPDATING status එකත් එක්ක stale දෙනවා, origin එක උත්තර දෙනකම් ඒ විදිහටම කරනවා, ඊට පස්සේ HIT දෙනවා.",
          ],
          [
            "s-maxage නෙවෙයි, stale-while-revalidate එක්ක max-age පාවිච්චි කරන්න:",
            "s-maxage shared caches වලට stale දෙන එක තහනම් කරනවා (scenario “s-maxage ඒක නවත්තනවා”). Browsers වලට වඩා edge එකේ දිගු කාලයක් ඕනේ නම්, ඒක CDN එකේම settings වල දාන්න.",
          ],
          [
            "Window එක වෙනස් කරන්නේ කවුද බලන් ඉන්නේ කියන එක විතරයි, නිවැරදිභාවය නෙවෙයි:",
            "කොහොම වුණත් content max-age + stale-while-revalidate වෙනකම් පරණ වෙන්න පුළුවන්.",
          ],
        ),
      ],
      example: [code("text", "Shoppers දෙන්නෙක්, එක refresh එකක්", exampleCode.cdn)],
    },
  ),

  "stale-if-error": step(
    "Server එක fail වුණාම: stale-if-error",
    "උත්තරයේ stale-if-error=3600 කියලත් තියෙනවා. විනාඩි පහළොවකට පස්සේ, stale-while-revalidate window එක ඉවර වෙලා, phone එක අහනවා. CDN එක Shop server එකට try කරනවා, ඒක 500 කියලා උත්තර දෙනවා (“500 · server error”). Error එක ඉස්සරහට යවනවා වෙනුවට, CDN එක ඒකේ පරණ copy එක දෙනවා (“stale-if-error · Age: 900”), phone එක product එක පෙන්නනවා (“product එක පේනවා · error නැහැ”).",
    {
      body: [
        p(
          "කඩේ ටික වෙලාවකට වහලා. “සමාවෙන්න, අද මුකුත් නැහැ” කියනවා වෙනුවට, kiosk එක ඔයාට ඒකේ පරණ catalogue copy එක දෙනවා. ඒක ටිකක් පරණයි, හැබැයි මුකුත් නැති එකට වඩා ගොඩක් හොඳයි.",
        ),
      ],
      example: [p("කාලගුණ මධ්‍යස්ථානය off air වුණාම radio එක ඊයේ කාලගුණ අනාවැකිය ආයෙ කියනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "stale-if-error=N",
            "(RFC 5861): revalidation එකට error එකක් ආවොත්, cache එකට stale copy එක expire වුණාට පස්සේ තත්පර N ක් වෙනකම් දෙන්න පුළුවන්. මෙතන errors කියන්නේ 500, 502, 503 සහ 504 (සහ යන්න බැරි server එකක්); 404 එකක් ඇත්ත උත්තරයක්, ඒක copy එක replace කරනවා.",
          ],
          ["N වලින් පස්සේ,", "error එක යනවා. මෙතන: copy එක හැදුවට පස්සේ තත්පර 60 + 3600 වෙනකම්."],
          [
            "ගොඩක්ම CDN feature එකක්:",
            "MDN එකේ browser-compatibility data වල ඒකට entry එකක් නැහැ. Cloudflare ඒක document කරනවා, s-maxage, must-revalidate හරි no-cache හරි තියෙද්දී ඒක නොසලකා හරිනවා.",
          ],
          [
            "ඒක outages හංගන්නේ users ලගෙන්, ඔයාගෙන් නෙවෙයි:",
            "origin එකේ errors බලාගෙන ඉන්න, නැත්නම් CDN එක පැයක් තිස්සේ නිහඬව පරණ content දෙන්න පුළුවන්.",
          ],
        ),
      ],
      example: [code("http", "Error එකකට පරණ copy එකෙන් උත්තර", exampleCode.staleIfError)],
    },
  ),

  // ----- පරිච්ඡේදය 3: App එකේ ----------------------------------------------------------------------
  "data-library": step(
    "Data library එකක එකම අදහස",
    "Shopper tab එකට ආපහු එනවා. Product card එකේ library එකේ memory cache එකේ product එක දැනටමත් තියෙනවා, ඒක එතනම පෙන්නනවා (“cache 39.00 · එතනම පෙන්නුවා”). Data stale කියලා ගණන් කරන නිසා, card එක browser cache එකයි CDN එකයි හරහා Shop server එකට refetch කරනවා (මෙතන API එක no-cache, ඒ නිසා request එක මුළු පාරම යනවා). අලුත් මිල ඇවිත් card එක re-render වෙනවා (“re-render කළා · 35.00”), එකම visit එකේදී.",
    {
      body: [
        p(
          "Page එකේ card එකට කලින් පාර පෙන්නපු දේ මතකයි, ඒක එතනම පෙන්නනවා. ඊට පස්සේ ඒක නිහඬව ආයෙත් කඩෙන් අහනවා, මොනවා හරි වෙනස් වෙලා නම්, ඔයා බලන් ඉන්න ගමන්ම තමන්වම update කරනවා. හිස් card එකක් නැහැ, spinner එකක් නැහැ.",
        ),
      ],
      example: [
        p("අන්තිම score එක එතනම පෙන්නලා, අලුත් score එක ආවාම number එක වෙනස් කරන scoreboard එකක් වගේ."),
      ],
    },
    {
      body: [
        list(
          [
            "SWR",
            "නම ලැබුණේ HTTP directive එකෙන්: ඒක “first returns the data from cache (stale), then sends the request (revalidate), and finally comes with the up-to-date data again”. Default විදිහට focus වෙද්දී revalidate කරනවා, තත්පර 2ක් ඇතුළේ එකම requests dedupe කරනවා.",
          ],
          [
            "TanStack Query",
            "default විදිහට cache කරපු data stale කියලා සලකනවා (staleTime: 0), component එකක් mount වෙද්දී, window එක ආයෙ focus වෙද්දී හරි network එක reconnect වෙද්දී හරි stale queries background එකේ refetch කරනවා. පාවිච්චි නොකරන queries විනාඩි 5කට පස්සේ අයින් කරනවා (gcTime).",
          ],
          [
            "HTTP directive එකෙන් වෙනස:",
            "library එක page එක එකම visit එකේදී update කරනවා; browser එකේ HTTP cache එක update කරන්නේ ඊළඟ පාරට තියාගත්තු copy එක විතරයි.",
          ],
        ),
      ],
      example: [code("text", "SWR සහ TanStack Query", exampleCode.libraries)],
    },
  ),

  "two-caches": step(
    "එකට උඩින් එකක් caches දෙකක්",
    "දැන් API එක max-age=60 යවනවා. තත්පර විස්සකට පස්සේ shopper tab එක ආයෙ focus කරනවා, Product card එක refetch කරනවා. ඒකේ fetch() එක browser cache එක හරහා යනවා, ඒකේ තාම fresh copy එකක් තියෙනවා, කිසිම request එකක් නැතුව ඒකෙන් උත්තර දෙනවා (“HTTP cache එකෙන් උත්තර”). Card එක “refetch කළා”, හැබැයි මිල වෙනස් වුණේ නැහැ (“refetch · තාම පරණ 39.00”).",
    {
      body: [
        p(
          "Card එක අලුත් copy එකක් ඉල්ලනවා, හැබැයි අල්මාරිය කියනවා: “මා ළඟ තාම හොඳ එකක් තියෙනවා, මෙන්න”. Card එක හිතන්නේ ඒකට අලුත් උත්තරයක් ලැබුණා කියලා. ඇත්තටම කවුරුත් කඩෙන් ඇහුවේ නැහැ.",
        ),
      ],
      example: [
        p("යාළුවෙකුට online කෝච්චි වෙලාවල් බලන්න කියනවා, එයා ඒවා කියවන්නේ විනාඩියකට කලින් ගත්තු screenshot එකෙන්."),
      ],
    },
    {
      body: [
        list(
          [
            "fetch() default විදිහට HTTP cache එක පාවිච්චි කරනවා,",
            "ඒ නිසා library එකක refetch එකකට network එකට නොගිහින් fresh HTTP copy එකකින් උත්තර ලැබෙන්න පුළුවන්. Library එකේ staleTime එකයි server එකේ max-age එකයි එකතු වෙනවා.",
          ],
          [
            "Freshness tune කරන්න එක තැනක් තෝරන්න:",
            'library එකක් manage කරන data වලට no-cache යවන්න (ETag එකක් එක්ක, එතකොට ගොඩක් checks පොඩි 304 එකක්) සහ app එකේ staleTime දාන්න; නැත්නම් query function එකේ fetch() එකට { cache: "no-cache" } දෙන්න.',
          ],
          [
            "DevTools වල,",
            "HTTP cache එකෙන් උත්තර දුන්න refetch එකක Chrome එකේ Size column එකේ “(disk cache)” හරි “(memory cache)” හරි පේනවා.",
          ],
        ),
      ],
      example: [code("text", "කවදාවත් browser එකෙන් පිට නොගිය refetch එකක්", exampleCode.twoCaches)],
    },
  ),

  "choosing-windows": step(
    "Windows තෝරන එක",
    "Laptop එක product page එක open කරනවා. max-age=3600, stale-while-revalidate=86400 එක්ක ආපු description එක stale වුණත් කෙලින්ම browser cache එකෙන් එනවා (“description · stale කමක් නැහැ”). no-cache එක්ක ආපු මිල මුලින් Shop server එකෙන් check කරනවා (“මිල · check කළා · 304”).",
    {
      body: [
        p(
          "සමහර දේවල් ටිකක් පරණ වුණාට කාටවත් ප්‍රශ්නයක් නැහැ: kettle එකක description එක වෙනස් වෙන්නේ නැති තරම්. අනිත් දේවල් හැම පාරම හරි වෙන්න ඕනේ: ඔයා ගෙවන මිල. ඒ නිසා කඩේ හැම එකකටම තමන්ගේම නීතියක් දෙනවා.",
        ),
      ],
      example: [p("Print කරපු menu එකක් සතියක් පරණ වෙන්න පුළුවන්, හැබැයි waiter අද specials කියනවා.")],
    },
    {
      body: [
        list(
          [
            "“මේක කොච්චර පරණ වෙන්න පුළුවන්ද?” කියලා අහන්න",
            "සහ max-age + stale-while-revalidate ඒකට දාන්න. හොඳට ගැළපෙන ඒවා: descriptions, images, headlines, recommendations, කාලගුණය.",
          ],
          [
            "නොගැළපෙන ඒවා:",
            "checkout එකේ මිල, stock levels, balances, user කෙනෙක් දැන් වෙනස් කරපු ඕනම දෙයක්. ETag එකක් එක්ක no-cache පාවිච්චි කරන්න, නැත්නම් window එක කෙටි කරලා server එකේ confirm කරන්න (scenario “ගොඩක් පරණ මිලක්”).",
          ],
          [
            "පෞද්ගලික data වලට",
            "තාමත් private ඕනේ; copy එකක් තියාගන්න පුළුවන් කාටද කියන එක stale-while-revalidate වෙනස් කරන්නේ නැහැ.",
          ],
          [
            "Service worker එකක,",
            "එකම strategy එක Workbox එකේ StaleWhileRevalidate: cache එක ඔයාගේ පාලනයේ, අලුත් copy එකක් ආවාම page එකට කියන්නත් පුළුවන් (Service Worker Cache module එක).",
          ],
        ),
      ],
      example: [code("http", "Resource එකකට එක නීතියක්", exampleCode.windows)],
    },
  ),

  // ----- Scenario: s-maxage ඒක නවත්තනවා ---------------------------------------------------------
  "everyone-waits": step(
    "හැමෝම බලන් ඉන්නවා",
    "Shop server එක Cache-Control: s-maxage=60, stale-while-revalidate=300 යවනවා, CDN එකට තමන්ගේම කාලයක් දෙන්න හිතාගෙන. තත්පර හැත්තෑවකට පස්සේ laptop එකයි phone එකයි අහනවා. CDN එකට ඒකේ stale copy එක දෙන්න බැහැ, ඒ නිසා ඒක Shop server එකෙන් check කරනකම් දෙන්නම බලන් ඉන්නවා (“EXPIRED · හැමෝම බලන් ඉන්නවා”; shoppers දෙන්නටම “800 ms බලන් හිටියා”).",
    {
      body: [
        p(
          "කඩේ catalogue එකේ “kiosk: විනාඩියක් තියාගන්න” කියලා ලිව්වා, ඒ විශේෂ kiosk නීතියේ “කවදාවත් පරණ එකක් දෙන්න එපා” කියලත් තියෙනවා. ඒ නිසා ඒක පරණ වුණාම, මුළු පෝලිමම ආයෙත් බලන් ඉන්නවා.",
        ),
      ],
      example: [
        p("“කේතලය පරණ වුණු ගමන් විසි කරන්න” කියන කෑම කඩ නීතියක් වගේ: ඊළඟ එක හැදෙනකම් හැමෝම බලන් ඉන්නවා."),
      ],
    },
    {
      body: [
        list(
          [
            "s-maxage එකට proxy-revalidate එකේ තේරුමත් තියෙනවා:",
            "shared cache එකකට stale copy එකක් revalidate නොකර ආයෙ පාවිච්චි කරන්න බැහැ, ඒක අදාළ වෙද්දී RFC 9111 §4.2.4 stale දෙන එක තහනම් කරනවා.",
          ],
          [
            "Cloudflare list කරනවා",
            "s-maxage, must-revalidate, proxy-revalidate සහ no-cache stale දෙන එක නවත්තන directives විදිහට (UPDATING වෙනුවට EXPIRED).",
          ],
          ["විසඳුම:", "max-age=60, stale-while-revalidate=300, සහ දිගු edge කාලයකට CDN එකේම settings."],
        ),
      ],
      example: [code("text", "Off සහ on", exampleCode.sMaxage)],
    },
  ),

  // ----- Scenario: ගොඩක් පරණ මිලක් --------------------------------------------------------------
  "price-mismatch": step(
    "Page එකේ 39.00, checkout එකේ 45.00",
    "මිල යවන්නේ max-age=3600, stale-while-revalidate=86400 එක්ක. කඩේ kettle එකේ මිල 45.00 කරනවා (“දැන් මිල 45.00”). පැය දෙකකට පස්සේ shopper page එක open කරනවා: stale copy එක එතනම 39.00 පෙන්නනවා (“page එකේ 39.00”), background refresh එක 45.00 ඊළඟ පාරට තියාගන්නවා. Shopper checkout කරනවා: POST /api/checkout cache වෙන්නේ නැහැ, Shop server එක ඇත්ත මිල අය කරනවා (“45.00 අය කළා”).",
    {
      body: [
        p("Shelf එකේ තිබ්බ මිල tag එක ඊයේ එකක්. Till එකේදී ඔයා ගෙවන්නේ අද මිල, ඒක නරක surprise එකක්."),
      ],
      example: [p("කඩේ එළියේ පරණ මිල තියෙන menu එකක් වගේ: මිල වැඩි වුණා කියලා දැනගන්නේ till එකේදී.")],
    },
    {
      body: [
        list(
          ["මිලකට දවසක window එකක්", "ඕනම visitor කෙනෙකුට පැය 25ක් පරණ මිලක් බලන්න ඉඩ දෙනවා."],
          [
            "Checkout එකේදී server එක හැමවෙලේම තමන්ගේම දැනට තියෙන මිල පාවිච්චි කරන්න ඕනේ",
            "(මෙතන ඒක කරනවා), page එකත් අය කරන මිලම පෙන්නන්න ඕනේ: මිල වලට කෙටි window එකක් හරි window එකක් නැති එක හරි, no-cache, නැත්නම් checkout උත්තරය වෙනස් නම් “මිල වෙනස් වුණා” message එකක්.",
          ],
        ),
      ],
      example: [code("text", "Shopper දකින දේයි ගෙවන දේයි", exampleCode.priceMismatch)],
    },
  ),
};
