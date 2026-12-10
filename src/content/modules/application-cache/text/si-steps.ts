import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Application Cache module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical
 * terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/application-cache.md (approved 2026-12-09).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: ඔයාගේ app එක ඇතුළේ ---------------------------------------------------------
  "same-work-twice": step(
    "එකම වැඩේ, දෙපාරක්",
    "Kai Kettle එකේ page එක අරිනවා. Load balancer එක මාරුවෙන් මාරුවට යවනවා (“app 1, ඊට පස්සේ app 2”). App server 1 database එකෙන් product 42 කියවනවා (“product 42 කියවනවා”, “query: 50 ms”). Mia එකම page එක අරිනවා, App server 2 ආයෙත් ඒ query එකම දුවවනවා (“ආයෙත් එකම query එක”). Caches දෙකම පාවිච්චි වෙලා නැහැ (“තාම පාවිච්චි කරලා නැහැ”).",
    {
      body: [
        p(
          "Restaurant එකේ කුස්සියේ, හැම කෝකියෙක්ටම තමන්ගේම station එකක් තියෙනවා. කවුරු හරි Kettle soup එක order කරන හැම පාරම, කෝකියා එකම sauce jar එකට ලොකු storeroom එක වෙනකම්ම ඇවිදන් ගිහින් ආපහු එනවා. Orders දෙකයි, දුර ඇවිදීම් දෙකයි, එකම jar එකට.",
        ),
      ],
      example: [
        p("Tea එකක් බොන්න ඕනේ හැම පාරම, ගෙදර fridge එකේ කිරි ටිකක් තියාගන්නේ නැතුව, කිරි ගන්න කඩේට යන එක."),
      ],
    },
    {
      body: [
        list(
          [
            "Application cache එකක්",
            "ඔයාගේ code එක දැනටමත් හදපු results (database rows, වෙන services වලින් ආපු උත්තර, ගණන් හදපු values) app එකේම memory එකේ තියාගන්නවා, ඊළඟ request එකට ඒවා ආයෙත් පාවිච්චි කරන්න (general).",
          ],
          [
            "HTTP cache එකක් නෙවෙයි",
            "browser, CDN සහ proxy caches මුළු responses තියාගන්නවා, HTTP headers තීරණය කරනවා (HTTP Cache-Control, Reverse Proxy Caching). මෙතන ඔයාගේ code එක මොනවා තියාගන්නවද, මොන key එක යටතේද, කොච්චර වෙලාවකටද කියලා තෝරනවා (general).",
          ],
          [
            "ඒක තියෙන තැන",
            "browser cache එක, CDN එක සහ proxy එක ඔක්කොම miss කළාට පස්සේ request එක ඔයාගේ code එකට එනවා. Application cache එක එතන ඉඳන් database එකට යන ගමන ඉතුරු කරනවා (general).",
          ],
          [
            "පරණ HTML5 “AppCache” එක නෙවෙයි",
            "ඒක offline pages වලට තිබ්බ browser feature එකක්. Chrome 85 දී Chrome ඒක default විදිහට අයින් කළා, service workers ඒක වෙනුවට ආවා (web.dev; Service Worker Cache).",
          ],
        ),
      ],
      example: [code("text", "තාම cache එකක් නැහැ", exampleCode.sameWorkTwice)],
    },
  ),

  "look-then-load": step(
    "බලන්න, ඊට පස්සේ load කරන්න",
    "දැනට shoppers දෙන්නම App server 1 ට යනවා (“දැනට දෙන්නම app 1 ට”). Kai Kettle එක ඉල්ලනවා; App server 1 මුලින්ම තමන්ගේ cache එක බලනවා (“MISS: product:42”), database එකෙන් ඒක load කරනවා (“query 1යි”), copy එකක් තියාගන්නවා (“product:42 තියාගත්තා”). Mia එකම දේ ඉල්ලනවා, උත්තරය memory එකෙන් එනවා (“HIT · 0 ms”). Database එකෙන් අහන්නේ නැහැ (“ඇහුවේ නැහැ ✓”).",
    {
      body: [
        p(
          "දැන් හැම කෝකියෙක්ටම තමන්ගේ station එකේ පොඩි fridge එකක් තියෙනවා. Storeroom එකට ඇවිදින්න කලින්, කෝකියා fridge එක බලනවා. හිස්ද? Storeroom එකට ගිහින් jar එක ගෙනත්, ඒක fridge එකේ තියාගන්නවා. ඊළඟට එකම soup එකට order එකක් ආවම, jar එක එතනමයි.",
        ),
      ],
      example: [p("ගෙදර fridge එකේ කිරි තියාගන්න එක, ඉවර වුණාම විතරක් කඩේට යන්න.")],
    },
    {
      body: [
        list(
          [
            "Cache-aside",
            "lazy loading කියලත් කියනවා. Cache එක බලන්න; miss එකක් නම් database එකෙන් කියවලා, cache එකේ දාලා, ඒක දෙන්න (Azure, AWS).",
          ],
          [
            "Try කරලා බැලුවා",
            "simulate කරපු 50 ms database එකක් ඉස්සරහ තිබ්බ Map එකක් 59 ms වලින් MISS එකක්, ඊට පස්සේ 0 ms වලින් HIT එකක් දුන්නා, database call එකයි (try කරලා බැලුවා).",
          ],
          [
            "Key එක",
            "එක දෙයකට නමක් දෙනවා, product:42 වගේ. උත්තරය වෙනස් කරන හැමදේම ඒකේ තියෙන්න ඕනේ. Azure ගේ example එක MyEntity:{id} පාවිච්චි කරනවා (Azure; general).",
          ],
          ["Cache වෙන්නේ ඉල්ලන දේ විතරයි", "ඒ නිසා cache එක පොඩියට තියෙනවා (AWS)."],
        ),
      ],
      example: [code("text", "Map එකක් එක්ක cache-aside", exampleCode.lookThenLoad)],
    },
  ),

  memoization: step(
    "Memoization",
    "Page එක tax එකත් එක්ක price එක පෙන්නනවා, ඒක function එකකින් හදනවා (“priceWithTax(100, 0.08)”). එකම ඉලක්කම් එක්ක එන calls උත්තරය ආයෙත් පාවිච්චි කරනවා (“calls 3, runs 2”). එක වගේ පේන අලුත් object එකක් එක්ක එන call එක miss වෙනවා (“අලුත් {id:42}: MISS”).",
    {
      body: [
        p(
          "සමහර වැඩ ගෙනෙන එක නෙවෙයි, හිතන එක. Bowls හතකට ලුණු කොච්චර දාන්න ඕනෙද කියලා කෝකියා හොයලා, උත්තරය fridge දොරේ sticky note එකක ලියනවා. ඊළඟ පාර කවුරු හරි “bowls හතකට ලුණු?” කියලා ඇහුවම, කෝකියා note එක කියවනවා විතරයි. ඒක උදව් වෙන්නේ එකම ප්‍රශ්නෙට විතරයි.",
        ),
      ],
      example: [p("පන්තියේ බිත්තියේ තියෙන ගුණ කිරීමේ වගුව.")],
    },
    {
      body: [
        list(
          [
            "Memoization",
            "function එකක result එක ඒකේ arguments වලින් cache කරනවා (React docs). ඒක safe වෙන්නේ pure functions වලට විතරයි, ඒවා එකම arguments වලට එකම result එක දෙනවා, වෙන මුකුත් වෙනස් කරන්නේ නැහැ (React docs; general).",
          ],
          [
            "Try කරලා බැලුවා",
            "calls තුනක්, ඒ දෙකක් එකම arguments එක්ක, function එක දෙපාරක් දුවෙව්වා (try කරලා බැලුවා).",
          ],
          [
            "Impure function එකක් වැරදෙනවා",
            "global rate එකක් කියවපු memoize කරපු tax function එකක් rate එක වෙනස් වුණාට පස්සෙත් 11000 වෙනුවට 10800 දිගටම දුන්නා (try කරලා බැලුවා).",
          ],
          [
            "Objects arguments විදිහට identity එකෙන් compare වෙනවා",
            "Map key එකක් වුණ { id: 42 } අලුත් { id: 42 } එකකට match වුණේ නැහැ (try කරලා බැලුවා; lru-cache README), JSON.stringify keys fields වල පිළිවෙළත් එක්ක වෙනස් වුණා (try කරලා බැලුවා). Id එක වගේ primitives පාවිච්චි කරන්න.",
          ],
          [
            "UI එකේ",
            "useMemo එක component එකක් ඇතුළේ මේකමයි කරන්නේ, අන්තිම result එක විතරක් තියාගන්නවා (React docs).",
          ],
        ),
      ],
      example: [code("text", "Memoize කරපු function එකක්", exampleCode.memoization)],
    },
  ),

  // ----- පරිච්ඡේදය 2: ඒක හරියට තියාගන්න එක ------------------------------------------------------
  "lifetimes-limits": step(
    "Lifetimes සහ limits",
    "දැන් App server 1 ගේ cache එකට lifetime එකකුයි size limit එකකුයි තියෙනවා (“max 1,000 · TTL 5 min”). වෙනස් searches ගොඩක් එනවා (“searches 200,000ක්”); cache එක පිරුණාම, අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු entry එක යනවා (“පිරුණා? අඩුම ඉල්ලුම යයි”). App server 2 තාම limit නැති සාමාන්‍ය Map එකක් පාවිච්චි කරනවා, ඒක දිගටම ලොකු වෙනවා (“limit නැහැ: +45 MB”).",
    {
      body: [
        p(
          "පොඩි fridge එක පොඩියි. හැම jar එකකටම “use by” sticker එකක් තියෙනවා, fridge එක පිරුණාම, වැඩිම කාලයක් කවුරුත් අල්ලපු නැති jar එක ආපහු storeroom එකට යනවා. මුකුත් විසි නොකරන කෝකියෙක්ගේ fridge එක අන්තිමට වහන්න බැරි වෙනවා.",
        ),
      ],
      example: [p("“use by” dates තියෙන fridge එකක්, ගොඩක් කල් අල්ලපු නැති දේවල් අයින් කරන.")],
    },
    {
      body: [
        list(
          [
            "Lifetime එකක් (TTL)",
            "හැම entry එකක්ම නියම වෙලාවකට පස්සේ expire කරනවා. AWS කියනවා හැම key එකකටම එකක් දාන්න කියලා, ඒකෙන් කවදාවත් delete නොකරපු key එකක bugs අල්ලගන්නත් පුළුවන් (AWS). ttl: 1000 එක්ක, entry එක 1.1 s කින් නැති වුණා (try කරලා බැලුවා).",
          ],
          [
            "Size limit එකක්, LRU",
            "cache එක පිරුණාම, අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු entry එක යනවා (Azure). max: 3 එක්ක, a, b, c දාලා, a කියවලා, ඊට පස්සේ d දැම්මම b අයින් වුණා (try කරලා බැලුවා).",
          ],
          [
            "සාමාන්‍ය Map එකකට limit එකක් නැහැ",
            "වෙනස් search keys 200,000ක් heap එක 45 MB කින් ලොකු කළා, max: 1000 තියෙන LRU එකක් entries 1,000 ට තිබ්බා (try කරලා බැලුවා). lru-cache limit එකක් නැතුව පටන් ගන්නෙවත් නැහැ, “At least one of max, maxSize, or ttl is required” කියනවා (try කරලා බැලුවා).",
          ],
          [
            "Data කොච්චර පරණ වෙන්න පුළුවන්ද කියලා බලලා lifetimes තෝරන්න",
            "ඉක්මනට වෙනස් වෙන data වලට තත්පර කීපයක්, කලාතුරකින් වෙනස් වෙන data වලට වැඩි කාලයක් (AWS). වැඩි විස්තර Cache Expiration එකේ.",
          ],
        ),
      ],
      example: [code("text", "Limit එකක් සහ lifetime එකක්", exampleCode.lifetimesLimits)],
    },
  ),

  "changing-data": step(
    "Data වෙනස් කරන එක",
    "Sale එක පටන් ගන්නවා, කවුරු හරි App server 1 හරහා Kettle එකේ price එක 80 කරනවා (“price 100 → 80”). App server 1 මුලින්ම ඒක database එකට ලියනවා (“price = 80”), ඊට පස්සේ තමන්ගේ copy එක delete කරනවා (“product:42 delete කළා”). Kai ගේ ඊළඟ බැලීම අලුත් price එක load කරනවා (“80 ✓”). Mia ගේ request එක App server 2 ට යනවා, ඒකේ cache එකේ තාම පරණ copy එක තියෙනවා (“තාමත් 100”, “100 පේනවා”).",
    {
      body: [
        p(
          "Storeroom එකේ recipe එක වෙනස් වෙනවා. ඒක වෙනස් කරපු කෝකියා තමන්ගේ fridge එකෙන් පරණ jar එක එළියට දානවා. ඒත් අනිත් කෝකියාගේ fridge එකේ තාම පරණ jar එක තියෙනවා, කවුරුත් එයාට කිව්වේ නැහැ.",
        ),
      ],
      example: [
        p(
          "ඔයාට අලුත් phone number එකක් ලැබිලා, ඔයා ඒක එක යාළුවෙක්ට කියනවා. අනිත් හැමෝම තාම පරණ එකට call කරනවා.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "ලියන්න, ඊට පස්සේ delete කරන්න",
            "මුලින්ම database එක update කරලා, ඊට පස්සේ cache කරපු copy එක delete කරන්න, ඊළඟ read එක අලුත් value එක load කරනවා (Azure). එක process එකක, price එක 100 කියෙව්වා, cache එක අල්ලන්නේ නැතුව තාමත් 100, cache.delete එකට පස්සේ 80 (try කරලා බැලුවා).",
          ],
          [
            "පිළිවෙළ වැදගත්",
            "මුලින් delete කළොත්, අතරමැද read එකකට පරණ value එක ආපහු cache එකට දාන්න පුළුවන් (Azure).",
          ],
          [
            "විශ්වාස නැත්නම්, delete කරන්න",
            "update කරනවා වෙනුවට, ඊළඟ read එක ඒක ආපහු පුරවනවා (AWS). හැම write එකකදීම cache එක update කරන write-through අනිත් ක්‍රමය (AWS).",
          ],
          [
            "අනිත් server එක දන්නේ නැහැ",
            "ඒකේ copy එක lifetime එක ඉවර වෙනකම් පරණයි (ඊළඟ පියවර). වැඩි විස්තර Cache Invalidation එකේ.",
          ],
        ),
      ],
      example: [code("text", "ලියන්න, ඊට පස්සේ delete කරන්න", exampleCode.changingData)],
    },
  ),

  "copy-per-server": step(
    "Server එකකට copy එකක්",
    "Caches දෙක එකඟ නැහැ (“80, අලුත්”, “TTL ඉවර වෙනකම් 100”). දැන් App server 1 වෙනස ගැන හැම server එකකටම කියනවා (“දෙකටම delete යැව්වා”), App server 2 ත් තමන්ගේ copy එක අයින් කරනවා (“මේකත් delete කළා ✓”), Mia ට අලුත් price එක පේනවා (“80 ✓”).",
    {
      body: [
        p(
          "කෝකියෝ දෙන්නයි, fridges දෙකයි. හැම fridge එකක්ම තනියම පිරෙනවා, ඉතින් storeroom එකට ඇවිදීම් දෙගුණයක්, fridges දෙක එකඟ නොවෙන්නත් පුළුවන්. විසඳුම, recipe එකක් වෙනස් වුණාම හැම කෝකියෙක්ටම ඇහෙන සීනුවක්, එතකොට හැම කෝකියෙක්ම පරණ jar එක එළියට දානවා. නැත්නම් කෝකියන්ට එක ලොකු fridge එකක් share කරගන්න පුළුවන්, ඒක ඊළඟ පාඩම.",
        ),
      ],
      example: [p("පවුලේ group chat එකක්, එතකොට අලුත් phone number එක ගැන හැමෝටම එකපාර ඇහෙනවා.")],
    },
    {
      body: [
        list(
          [
            "Local cache එකක් private",
            "හැම app instance එකක්ම තමන්ගේම copy එකක් තියාගන්නවා, copies ඉක්මනට එකඟ නොවෙන්න පුළුවන් (Azure). Processes දෙකක් සහ 3 s lifetime එකක් එක්ක, app 1 තමන්ගේ copy එක delete කරලා 80 පෙන්නුවා, app 2 lifetime එක ඉවර වෙනකම් 100 පෙන්නුවා (try කරලා බැලුවා).",
          ],
          [
            "හැම server එකක්ම තමන්ගේ එක පුරවනවා",
            "servers N ක් එක්ක, හැම key එකක්ම N පාරක් miss වෙන්නත්, memory එකේ N පාරක් තියෙන්නත් පුළුවන්, deploy එකක් හෝ restart එකක් හැම cache එකක්ම හිස් කරලා පටන් ගන්නවා (general).",
          ],
          [
            "විසඳුම්",
            "local copies වලට කෙටි lifetimes (Azure), delete එක හැම server එකකටම යවන එක, උදාහරණයක් විදිහට pub/sub හරහා (general), නැත්නම් shared cache එකක් (Azure; In-Memory Caching, Distributed Caching). Delete එක processes දෙකටම යැව්වම, දෙකම අලුත් price එක පෙන්නුවා (try කරලා බැලුවා).",
          ],
          [
            "Levels දෙකක් සාමාන්‍යයි",
            "shared එකක් ඉස්සරහින් පොඩි local cache එකක්. ඒක වේගවත්ම එක, ඒත් තාම මේ ප්‍රශ්නය තියෙනවා (general).",
          ],
        ),
      ],
      example: [code("text", "හැම server එකකටම කියන්න", exampleCode.copyPerServer)],
    },
  ),

  // ----- පරිච්ඡේදය 3: ඒක හොඳට පාවිච්චි කරන එක -------------------------------------------------
  "what-not-to-cache": step(
    "Cache නොකළ යුතු දේ",
    "Kai ගේ cart එක එයාගේ නම නැති key එකක් යටතේ cache වෙනවා (“key: cart (user නැහැ!)”), Mia ට ඒක ලැබෙනවා (“Kai ගේ cart එක ✗”). Key එකේ user ඉන්නකොට, හැමෝටම තමන්ගේම එක ලැබෙනවා (“key: cart:kai ✓”, “එයාගේම cart එක ✓”). Checkout එකේදී, app එක ඇත්ත price එක කියවනවා (“checkout මෙතනින් කියවයි”).",
    {
      body: [
        p(
          "සමහර දේවල් share කරන jar එකට යන්නේ නැහැ. Kai ගේ special order එක එයාගේ නම තියෙන පෙට්ටියකට යනවා. සල්ලි ගෙවන වෙලාවට, කෝකියා fridge එකේ note එක නෙවෙයි, storeroom එකේ ඇත්ත price list එක බලනවා.",
        ),
      ],
      example: [p("නම් ලියපු lunchboxes.")],
    },
    {
      body: [
        list(
          [
            "Personal data වලට key එකේ user ඉන්න ඕනේ",
            "cart කියලා cache කරපු cart එකක් Kai ගේ cart එක Mia ට පෙන්නුවා, cart:kai ඒක හැදුවා (try කරලා බැලුවා). Sensitive data cache එකක තියෙන්නම ඕනේ නැති වෙන්න පුළුවන් (Azure).",
          ],
          [
            "සමහර reads වලට ඇත්ත value එක ඕනේ",
            "checkout එකේදී authoritative price එක පාවිච්චි කරන්න; අනිත් pages වල මිනිත්තු කීපයක් පරණ වුණාට කමක් නැහැ (AWS).",
          ],
          [
            "Check කරන්න has එකෙන්, “truthy ද” කියලා නෙවෙයි",
            "if (hit) එකෙන් check කරපු නැති product එකක් (null) හැම read එකකටම database එකට ගියා, reads 3 යි calls 3 යි; has() එක්ක එක පාරයි (try කරලා බැලුවා). Azure ගේ example එක null කොහොමත් cache නොකරන්න තීරණය කරනවා. කොහොම වුණත්, හිතලා තීරණය කරන්න (Azure).",
          ],
          [
            "සමහර වෙලාවට ඒක වටින්නේ නැහැ",
            "ගොඩක් requests කොහොමත් miss වෙනවා නම්, නැත්නම් data හැමවෙලේම වෙනස් වෙනවා නම් (Azure, AWS).",
          ],
        ),
      ],
      example: [code("text", "User කෙනෙක්ට එක cart එකක්", exampleCode.whatNotToCache)],
    },
  ),

  "one-request": step(
    "එක request එකකට cache කරන එක",
    "එක page render එකකට product 42 තැන් තුනක ඕනේ (“කොටස් 3ක් 42 ඉල්ලනවා”). React ගේ cache() request එකට lookup එක එක පාරයි දුවවන්නේ (“request එකට lookup 1යි”, “query 1යි”). ඊළඟ request එක මුල ඉඳන් පටන් ගන්නවා (“අලුත් request: මුල ඉඳන්”).",
    {
      body: [
        p(
          "එක order එකක් උයනකොට, කෝකියාට soup එකට, පාන් වලට, dip එකට එකම sauce එක ඕනේ. එයා ඒක එක පාරක් ගෙනත් තුනටම පාවිච්චි කරනවා. Order එක ඉවර වුණාම, bowl එක හෝදනවා, ඊළඟ order එක පිරිසිදුව පටන් ගන්නවා.",
        ),
      ],
      example: [p("එක recipe එකකට ඕනේ හැමදේම කඩේට එක පාරක් ගිහින් ගන්න එක.")],
    },
    {
      body: [
        list(
          [
            "Request-scoped cache එකක්",
            "එක request එකකට විතරක් ජීවත් වෙනවා, ඉතින් requests අතර පරණ වෙන්නත්, users පටලවන්නත් බැහැ (DataLoader README; React docs).",
          ],
          [
            "React ගේ cache()",
            "Server Components වලට, React ඒක හැම server request එකකටම clear කරනවා (React docs). එක render එකක product 42 ඉල්ලපු components තුනක් lookup එක එක පාරයි දුවෙව්වේ, ඊළඟ request එකේ ආයෙත් එක පාරයි (try කරලා බැලුවා). Render එකකින් පිටත call කළොත් ඒක cache කරන්නේ නැහැ, ඉතින් calls 2 කට runs 2 යි (try කරලා බැලුවා).",
          ],
          [
            "ඒකේ arguments Object.is එකෙන් compare වෙනවා",
            "ඉතින් හැම පාරම අලුත් object එකක් නෙවෙයි, id එක වගේ primitives දෙන්න (React docs).",
          ],
          [
            "DataLoader",
            "එක request එකකට .load() memoize කරනවා, ඒක “does not replace Redis, Memcache, or any other shared application-level cache”. හැම request එකකටම අලුත් එකක් හදන්න, එතකොට users කවදාවත් ඒක share කරගන්නේ නැහැ (DataLoader README). Request Deduplication බලන්න.",
          ],
        ),
      ],
      example: [code("text", "React ගේ cache()", exampleCode.oneRequest)],
    },
  ),

  // ----- Scenario: share වෙන object එක ---------------------------------------------------------
  "one-change": step(
    "එක වෙනසක්, හැමෝටම පේනවා",
    "Kai VIP කෙනෙක්. App server 1 cache කරපු Kettle එක අරන් එයාට price එක අඩු කරනවා, ආපහු ලැබුණු object එකේමයි (“VIP: price × 0.8”). ඒකෙන් cache එකේ තියෙන copy එක වෙනස් වෙනවා (“cache copy එක දැන් 80”). Mia VIP කෙනෙක් නෙවෙයි, ඒත් එයාටත් 80 ලැබෙනවා (“80, 100 නෙවෙයි ✗”).",
    {
      body: [
        p(
          "Kai ගේ special soup එක හදන්න, කෝකියා fridge එකේ jar එකටම කෙලින්ම වතුර දානවා. දැන් ඒ jar එකෙන් එන හැම bowl එකක්ම දියාරුයි, Kai ගේ එක විතරක් නෙවෙයි.",
        ),
      ],
      example: [p("ඔයාගේ notebook එකේ නෙවෙයි, library එකේ පොතේ notes ලියන එක.")],
    },
    {
      body: [
        list(
          [
            "Cache එක එකම object එක දෙනවා",
            "Map එකක් දෙන්නේ copy එකක් නෙවෙයි, reference එකක්. එක request එකක් තමන්ට ලැබුණු එකේ price = price * 0.8 කළා, ඊළඟට කියවපු කෙනාට 80 පෙනුනා (try කරලා බැලුවා).",
          ],
          [
            "ඒක හොයාගන්න අමාරුයි",
            "මොකද හැම user කෙනෙක්ටම පේන දේ මුලින්ම ඇහුවේ කවුද කියන එක මත රඳා පවතිනවා (general).",
          ],
        ),
      ],
      example: [code("text", "Cache කරපු object එකට වෙනසක්", exampleCode.oneChange)],
    },
  ),

  "copies-or-freeze": step(
    "Copies දෙන්න, නැත්නම් freeze කරන්න",
    "දැන් cache එක හැම request එකකටම තමන්ගේම copy එකක් දෙනවා (“හැම read එකටම copy”). Kai ට එයාගේ VIP price එක ලැබෙනවා (“VIP: 80”), Mia ට ඇත්ත එක ලැබෙනවා (“100 ✓”).",
    {
      body: [
        p("දැන් කෝකියා මුලින්ම ටිකක් bowl එකකට දාලා, bowl එක විතරක් වෙනස් කරනවා. Jar එක තිබ්බ විදිහටම තියෙනවා."),
      ],
      example: [p("Library පොතේ පිටුවක් photocopy කරලා copy එකේ ලියන එක.")],
    },
    {
      body: [
        list(
          [
            "Read කරනකොට copy කරන්න",
            "structuredClone deep copy එකක් හදනවා (MDN). Kai ට 80 යි Mia ට 100 යි ලැබුණා (try කරලා බැලුවා).",
          ],
          [
            "නැත්නම් ඒක freeze කරන්න",
            "Object.freeze එක්ක, strict mode එකේදී property එකක් වෙනස් කළොත් TypeError එකක් එනවා (MDN; try කරලා බැලුවා). ඒක එක level එකක් විතරයි, tags.push() තාමත් වැඩ කළා (try කරලා බැලුවා).",
          ],
          [
            "නැත්නම් ලැබෙන දේ කවදාවත් වෙනස් කරන්න එපා",
            "ඒ වෙනුවට අලුත් object එකක් හදන්න, { ...p, price: 80 } වගේ (general). ලොකු objects වලට copies වලට වෙලාවයි memory යි යනවා (general).",
          ],
        ),
      ],
      example: [code("text", "Copy එකක්, නැත්නම් අලුත් object එකක්", exampleCode.copiesOrFreeze)],
    },
  ),

  // ----- Scenario: එකපාර misses ගොඩක් ----------------------------------------------------------
  "fifty-loads": step(
    "එකම දේට loads පනහක්",
    "Sale එක මැද, Kettle එකේ entry එක expire වෙනවා, requests පනහක් එකම මොහොතේ එනවා. හැම එකක්ම miss වෙනවා (“MISS ×50”), හැම එකක්ම එකම query එක දුවවනවා (“එකම queries 50ක්”). Pages පරක්කු වෙලා එනවා (“හෙමින්: DB එකට හිටියා”).",
    {
      body: [
        p(
          "Orders පනහක් එනකොටම jar එක ඉවර වෙනවා, කෝකියා එකම jar එකට storeroom එකට උදව්කාරයෝ පනහක් යවනවා!",
        ),
      ],
      example: [p("එකම පාරට එකම මොහොතේ taxi එකකට call කරන මිනිස්සු පනහක්.")],
    },
    {
      body: [
        list(
          [
            "Thundering herd එකක්",
            "dog piling කියලත් කියනවා. Requests ගොඩක් එකම key එක එකපාර miss කරලා, හැම එකක්ම එකම query එක දුවවනවා (AWS). ජනප්‍රිය key එකක් expire වුණාම lifetimes ඒකට හේතු වෙන්න පුළුවන් (AWS).",
          ],
          [
            "Try කරලා බැලුවා",
            "සාමාන්‍ය cache-aside එක්ක, හිස් key එකකට එකපාර requests 50ක් database calls 50ක් කළා (try කරලා බැලුවා). Reverse Proxy Caching එකේ proxy එකේදීත් මේකමයි පෙන්නුවේ.",
          ],
        ),
      ],
      example: [code("text", "Load එක යටතේ expire වෙන එකක්", exampleCode.fiftyLoads)],
    },
  ),

  "wait-same-load": step(
    "එකම load එකට ඉන්න",
    "දැන් App server 1 යමින් තියෙන load එක cache එකේ තියාගන්නවා (“යන load එක share කරනවා”). Query එකක් විතරක් දුවනවා (“query 1යි”), පනහටම උත්තරය ලැබෙනවා (“load 1, උත්තර 50”).",
    {
      body: [
        p(
          "දැන් පළවෙනි උදව්කාරයා storeroom එකට යනවා, අනිත් හැමෝම එයා ආපහු එනකම් ඉන්නවා. එක ගමනයි, bowls පනහයි.",
        ),
      ],
      example: [p("මුළු office එකටම pizza ගන්න එක්කෙනෙක් යන එක.")],
    },
    {
      body: [
        list(
          [
            "Promise එක cache කරන්න",
            "යමින් තියෙන load එක key එක යටතේ තියාගන්න, එතකොට පස්සේ එන අය එකම promise එකට ඉන්නවා. එකපාර 50ක් database call එකයි කළේ (try කරලා බැලුවා).",
          ],
          [
            "lru-cache ගේ fetch() ඔයාට මේක කරලා දෙනවා",
            "දැනටමත් fetch වෙන key එකකට එන calls එකට resolve වෙනවා (lru-cache docs), එකපාර 50ක් call එකයි කළේ (try කරලා බැලුවා).",
          ],
          [
            "Fail වුණොත් ඒක delete කරන්න",
            "cache එකේ තිබ්බ reject වුණ promise එකක් පස්සේ එන හැම call එකක්ම fail කළා, reject වුණාම ඒක delete කළාම ඊළඟ call එකට ආයෙත් load කරන්න පුළුවන් වුණා (try කරලා බැලුවා).",
          ],
          [
            "Lifetimes ත් විසුරුවන්න",
            "පොඩි randomness එකක් එක්ක, ජනප්‍රිය keys ඔක්කොම එකපාර expire නොවෙන්න, අලුත් servers traffic ගන්න කලින් cache එක පුරවන්න (AWS). Browser එකේ requests වලට ඒ අදහසමයි Request Deduplication.",
          ],
        ),
      ],
      example: [code("text", "එක load එකක්, share කරලා", exampleCode.waitSameLoad)],
    },
  ),
};
