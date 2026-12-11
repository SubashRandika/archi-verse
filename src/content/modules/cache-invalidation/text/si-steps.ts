import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Cache Invalidation module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical
 * terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/cache-invalidation.md (approved 2026-12-11).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: හැම තැනම copies -------------------------------------------------------------
  "where-copies": step(
    "Copies තියෙන්නේ කොහෙද?",
    "Shop manager price එක අඩු කරනවා (“price 100 → 80”), app server එක ඒක save කරනවා (“80: ඇත්ත price එක”). ඒත් copies තුනක් ඒක දන්නේ නැහැ: shared cache එක (“තාම 100”), CDN එක (“මෙතනත් 100”), page එකේම memory එක (“මේකෙත් තාම 100”).",
    {
      body: [
        p(
          "Restaurant එක Kettle soup එකේ ගාණ අඩු කරනවා. අයිතිකාරයා ලොකු price book එකේ අලුත් price එක ලියනවා. වැඩේ ඉවරද? නැහැ! කෝකියන්ගේ note එකේ තියෙන්නේ පරණ price එක. එළියේ board එකේත් පරණ price එක. Kai අතේ තියෙන menu එකේත් පරණ price එක. එක වෙනසයි, දැන් තැන් තුනක් වැරදියි.",
        ),
      ],
      example: [
        p("ඔයා ගෙයක් මාරු කරනවා. තැපැල් කන්තෝරුවට කිව්වා, ඒත් යාළුවෝ ඔක්කොම ළඟ තියෙන්නේ පරණ address එක."),
      ],
    },
    {
      body: [
        list(
          [
            "Cache එකක් කියන්නේ copy එකක්",
            "source of truth එක database එක. ඒක වෙනස් වුණාම, අයින් කරනකම්, මාරු කරනකම්, නැත්නම් කල් ඉකුත් වෙනකම් හැම copy එකක්ම වැරදියි (general).",
          ],
          [
            "මේ එක page එකටම copies තුනක්",
            "shared cache එකේ, CDN එකේ, Kai ඇරලා තියෙන page එකේ memory එකේ. ඇත්ත systems වල මීට වැඩියි, browser එකේ HTTP cache එකයි හැම app server එකකම තමන්ගේ cache එකයි වගේ (general; HTTP Cache-Control, Application Cache).",
          ],
          [
            "Copy එකක් clear කරන එක ලේසියි. ඔක්කොම හොයාගන්න එක තමයි අමාරු",
            "ඉතින් මුලින්ම database එකේ ඉඳන් screen එකට යන පාර අඳින්න (general).",
          ],
          [
            "මේක ප්‍රසිද්ධ අමාරු වැඩක්",
            "“There are only two hard things in Computer Science: cache invalidation and naming things” (Phil Karlton, Martin Fowler උපුටලා දැක්වූ).",
          ],
        ),
      ],
      example: [code("text", "එක වෙනසයි, වැරදි copies තුනයි", exampleCode.whereCopies)],
    },
  ),

  "wait-ask-tell": step(
    "ඉන්න, අහන්න, නැත්නම් කියන්න",
    "Copy එකක් හදන්න විදි තුනක් තියෙනවා. Shared cache එක තමන්ගේ copy එක කල් ඉකුත් වෙනකම් ඉන්නවා (“ඉන්න: විනාඩි 5ක් දක්වා”). CDN එක තමන්ගේ copy එක තාම හරිද කියලා app server එකෙන් අහනවා (“අහන්න: තාම ඒකමද?”). Kai ගේ page එකට වෙනස් වුණා කියලා කියනවා (“කිව්වා: ආයෙත් ගන්න”).",
    {
      body: [
        p(
          "පරණ price එකක් හරියන්නේ කොහොමද? විදි තුනක්. ඉන්න: note එකේ “සිකුරාදා වෙනකම් හරි” කියලා තියෙනවා, සිකුරාදාට ඒක කුණු බක්කියට. අහන්න: price එක කියන්න කලින් waiter හැම වෙලේම price book එක බලනවා. කියන්න: අයිතිකාරයා “අලුත් price එකක්!” කියලා කෑගගහ දුවනවා, හැමෝම පරණ එක විසි කරනවා.",
        ),
      ],
      example: [
        p(
          "Fridge එකේ කිරි. Bottle එකේ date එක වෙනකම් ඉන්න පුළුවන්, හැම පාරම ඉඹලා බලන්න පුළුවන්, නැත්නම් ප්‍රශ්නයක් තියෙනකොට කඩෙන් call එකක් එනකම් ඉන්න පුළුවන්.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "ඉන්න (expiration)",
            "හැම copy එකකටම lifetime එකක් දෙන්න. සරලයි, ඒත් ඒ කාලේ ඉවර වෙනකම් copy එක වැරදි වෙන්න පුළුවන්. වැඩි විස්තර Cache Expiration එකේ.",
          ],
          [
            "අහන්න (revalidation)",
            "copy එක පාවිච්චි කරන්න කලින් source එකෙන් අහන්න. හැම පාරම හරි, ඒත් හැම පාරම trip එකක් යනවා (ETag, HTTP Cache-Control).",
          ],
          [
            "කියන්න (invalidation)",
            "data වෙනස් වෙනකොටම copy එක clear කරන්න. ඉක්මනටම හරියනවා, ඒත් හැම copy එකක්ම තියෙන තැන දැනගෙන ඉන්න ඕනේ, message එක නැති වෙන්නත් පුළුවන් (general).",
          ],
          [
            "Systems ගොඩක් කියනවා, ඒත් lifetime එකකුත් දානවා",
            "AWS කියන්නේ හැම වෙලේම lifetime එකක් දාන්න කියලා, මොකද ඒක “catches application bugs, where you forget to update or delete a given cache key” (AWS).",
          ],
          ["Stale-While-Revalidate", "ඉන්න එකයි අහන එකයි දෙකම එකට."],
        ),
      ],
      example: [code("text", "විදි තුනයි, කොච්චර වැරදි වෙන්න පුළුවන්ද", exampleCode.waitAskTell)],
    },
  ),

  "change-or-delete": step(
    "වෙනස් කරනවද, විසි කරනවද?",
    "Price එක ඉක්මනට දෙපාරක් වෙනස් වෙනවා: මුලින් 90, ඊට පස්සේ 80 (“90, ඊට පස්සේ 80”). Database එක අන්තිමට හරි (“price = 80”). ඒත් shared cache එකට යන updates දෙක පාරේදී මාරු වෙනවා, පරණ එක අන්තිමට එනවා (“ඉතුරු වුණේ 90 ✗”). ඒ වෙනුවට delete කළොත් එහෙම වරදින්නේ නැහැ (“දෙපාරක් delete ✓”): ඊළඟ read එක ඇත්ත price එක ගන්නවා (“80 ගත්තා”).",
    {
      body: [
        p(
          "Helpers දෙන්නෙක් අලුත් notes අරන් කුස්සියට දුවනවා. එක note එකක 90, අලුත් එකේ 80. ඒත් 90 තියෙන helper හෙමින්, අන්තිමට ඇවිත් 80 උඩින් 90 අලවනවා! වැරදි price එක. ඉතින් මෙන්න හොඳ plan එකක්: දෙන්නම කරන්නේ පරණ note එක ඉරලා දාන එක විතරයි. ඊළඟට price එක ඕනේ කෙනා price book එක බලනවා.",
        ),
      ],
      example: [
        p(
          "අලුත් plan එක හැමෝටම තුන් පාරක් text කරනවා වෙනුවට, “plan එක අමතක කරන්න, calendar එක බලන්න” කියලා යවනවා.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Updates මාරු වෙන්න පුළුවන්",
            "වෙනස්කම් දෙකක් database එකට එක පිළිවෙළකටත් cache එකට අනිත් පිළිවෙළටත් යන්න පුළුවන්, එතකොට copy එක දිගටම වැරදියි. Database එකේ 80, cache එකේ 90 (try කරලා බැලුවා).",
          ],
          [
            "Deletes මාරු වුණාට කමක් නැහැ",
            "Facebook ලියපු විදිහට: “We choose to delete cached data instead of updating it because deletes are idempotent” (Facebook). දෙපාරක් කළත්, කොයි පිළිවෙළට කළත්, ප්‍රතිඵලය එකමයි.",
          ],
          [
            "Delete කරන එක වැඩත් අඩුයි",
            "update කළොත් කවුරුවත් ඉල්ලන්නේ නැති වෙන්න පුළුවන් දේවල් වලින් cache එක පිරෙනවා (AWS).",
          ],
          [
            "සමහර වෙලාවට update කරන එක (write-through) හරි",
            "අනිවාර්යයෙන්ම කියවන data වලට, leaderboard එකක් වගේ. Miss එකක් ඉතුරු වෙනවා (AWS).",
          ],
        ),
      ],
      example: [code("text", "Update නෙවෙයි, delete කරන්න", exampleCode.changeOrDelete)],
    },
  ),

  // ----- පරිච්ඡේදය 2: හරියටම කරන එක -----------------------------------------------------------------
  "slow-reader": step(
    "හෙමින් කියවන එක්කෙනා",
    "Kai ගේ request එක miss වෙනවා, app server එක පරණ price එක හෙමින් කියවනවා (“100 කියෙව්වා, හෙමින්…”). ඒ අතරේ manager ඒක වෙනස් කරනවා (“price = 80”), copy එකත් delete වෙනවා (“delete කළා”). ඊට පස්සේ හෙමින් කියවපු එක ඉවර වෙලා, තමන් ළඟ තිබ්බ එක තියනවා (“100 ආයෙත් ආවා ✗”). Ticket එකක් තියෙනවා නම් ඒක කරන්න බැහැ (“ticket එක ඉරුවා”, “100 බැහැ කිව්වා ✓”).",
    {
      body: [
        p(
          "Waiter කෙනෙක් price book එක බලනවා: 100. ආපහු එනකොට සපත්තුවේ lace එක ගැට ගහන්න නවතිනවා. ඒ අතරේ අයිතිකාරයා price එක 80 කරලා, පරණ note එක ඉරලා දානවා. ඊට පස්සේ waiter ඇවිත් අලවනවා… 100! පරණ price එක ආයෙත් ආවා. විසඳුම: බලන්න කලින් හැම waiter කෙනෙක්ම ticket එකක් ගන්නවා. අයිතිකාරයා price එකක් වෙනස් කරනකොට tickets ඉරලා දානවා. Ticket නැත්නම් අලවන්නත් බැහැ.",
        ),
      ],
      example: [
        p("Signal නැතුව යවපු text එකක්. හැමෝම 6ට එකඟ වුණාට පස්සේ, පැයක් පරක්කු වෙලා “5ට හම්බෙමු” කියලා එනවා."),
      ],
    },
    {
      body: [
        list(
          [
            "“ලියලා, පස්සේ delete කරන” එකේ එක හිඩැසක් තියෙනවා",
            "වෙනසට කලින් miss වුණ reader කෙනෙක්ට, delete එකට පස්සේ තමන්ගේ පරණ value එක තියන්න පුළුවන්. Facebook ඒකට කියන්නේ stale set කියලා (Facebook).",
          ],
          [
            "කලාතුරකින් වෙන්නේ, ඒත් වුණොත් ඉන්නවා",
            "copy එකේ lifetime එක ඉවර වෙනකම්. Lifetime එකක් දාන්න තව හේතුවක් (general).",
          ],
          [
            "විසඳුම lease එකක්",
            "miss එකකදී cache එක token එකක් දෙනවා. Delete එකකින් ඒක cancel වෙනවා, cancel කරපු token එකකින් store කරන්න දෙන්නේ නැහැ (Facebook).",
          ],
          [
            "Redis 8.4 සහ පස්සේ ඒවායේ",
            "SET … IFEQ වලින් ඒක කරන්න පුළුවන්: miss එකකදී ticket එකක් තියන්න, ticket එක තාම එතන නම් විතරක් value එක store කරන්න. Key එක delete කරලා නම් මුකුත් store වෙන්නේ නැහැ (Redis docs). අනිත් readers ලට ticket එකක් කියන්නේ miss එකක්. පරණ price එක ප්‍රතික්ෂේප වුණා (Redis නැතුව try කරලා බැලුවා).",
          ],
          ["නැත්නම් versions සසඳන්න", "අලුත් එක තියාගන්න (general)."],
        ),
      ],
      example: [code("text", "Redis වල ticket එකක්", exampleCode.slowReader)],
    },
  ),

  "what-else": step(
    "Price එක තව කොහෙද තියෙන්නේ?",
    "Kettle එකේම copy එක clear කළා (“product:42 නැහැ ✓”), ඒත් sale list එක වෙනම copy එකක්, ඒකේ තාම පරණ price එක (“sale list: තාම 100”). ඉතින් app server එක හැම answer එකකම ඒකේ තියෙන products වල label එකක් ගහනවා (“tag: product-42”), එක purge එකකින් ඔක්කොම clear වෙනවා (“දෙකම ගියා ✓”).",
    {
      body: [
        p(
          "අයිතිකාරයා menu එකේ Kettle soup එක හදනවා. ඒත් ඒක “අද විශේෂ” poster එකෙත් තියෙනවා, ළමයින්ගේ menu එකෙත්, දොර ළඟ leaflet එකෙත්! මෙන්න උපායක්: Kettle soup ගැන තියෙන හැමදේකම රතු sticker එකක් ගහන්න. Price එක වෙනස් වුණාම, “රතු sticker එක තියෙන ඔක්කොම ගලවන්න!” කියලා කෑගහන්න විතරයි තියෙන්නේ.",
        ),
      ],
      example: [p("ඔයා phone number එක මාරු කරනවා, දැන් ඒක ලියපු හැම form එකක්ම හොයන්න ඕනේ.")],
    },
    {
      body: [
        list(
          [
            "එක වෙනසයි, copies ගොඩයි",
            "product එකේ page එක, ඒක තියෙන lists, search results, totals (general).",
          ],
          [
            "Tags",
            "හැම copy එකකම ඒක හැදිලා තියෙන දේවල් වල label එකක් ගහලා, label එකෙන් clear කරන්න. Cloudflare පාවිච්චි කරන්නේ Cache-Tag, Fastly පාවිච්චි කරන්නේ Surrogate-Key (CDN Caching); Next.js වල cacheTag එකයි, ඒත් එක්ක revalidateTag හෝ updateTag (Next.js docs).",
          ],
          [
            "Levels තියෙන keys වලින් page එක ඇතුළෙත් ඒ වැඩේම වෙනවා",
            'TanStack Query වල ["products"] clear කළාම, ඒකෙන් පටන් ගන්න හැම key එකක්ම clear වෙනවා (TanStack docs). Detail එකයි sale list එකයි අලුත් වුණා, cart එකට මුකුත් වුණේ නැහැ (try කරලා බැලුවා).',
          ],
          [
            "අමාරුම lists",
            "80 ට ආවම, Kettle එක දැන් කවදාවත් තිබුණේ නැති “90 ට අඩු” list එකටත් අයිති වෙන්න පුළුවන්. ඉතින් product lists ඔක්කොම clear කරන්න (general).",
          ],
          ["සැක නම්", "AWS කියන්නේ “just delete a cache key” කියලා (AWS)."],
        ),
      ],
      example: [code("text", "එක tag එකයි, එක purge එකයි", exampleCode.whatElse)],
    },
  ),

  "what-order": step(
    "මොන පිළිවෙළටද?",
    "App server එක ඇතුළේ ඉඳන් එළියට වැඩ කරනවා. Price එක save කරනවා (“1. price = 80”), shared copy එක delete කරනවා (“2. delete කළා”), CDN එක purge කරනවා (“3. purge කළා”). ඊට පස්සේ Kai ගේ page එක ආයෙත් අහනවා, හැම තැනම අලුත් price එකෙන් පිරෙනවා (“4. ආයෙත් ඇහුවා: 80 ✓”).",
    {
      body: [
        p(
          "පටන් ගන්නේ කොහෙන්ද? Price book එකෙන්, ඊට පස්සේ එළියට: මුලින් book එක, ඊට පස්සේ කෝකියන්ගේ note එක, ඊට පස්සේ එළියේ board එක, අන්තිමට menus. මුලින්ම board එක මැකුවොත්, waiter කෙනෙක් කෝකියන්ගේ note එක බලලා ඒකේ ආයෙත් පරණ price එකම ලියන්න පුළුවන්!",
        ),
      ],
      example: [p("පඩිපෙළ අතුගාන එක. උඩින් පටන් ගන්න, නැත්නම් දැනටමත් අතුගාපු පඩි වලට දූවිලි වැටෙනවා.")],
    },
    {
      body: [
        list(
          [
            "මුලින් source එක, ඊට පස්සේ එළියට",
            "හැම layer එකක්ම පිරෙන්නේ ඒකට පිටිපස්සේ එකෙන්, ඉතින් පිටිපස්සේ එක මුලින් clear කරන්න (general).",
          ],
          [
            "Cache එකට කලින් database එක",
            "මුලින් cache එක clear කළොත්, මැදින් එන read එකක් පරණ value එක ආයෙත් තියනවා (Azure). එහෙම වුණා (try කරලා බැලුවා).",
          ],
          [
            "හැමෝගෙම browsers purge කරන්න බැහැ",
            "ඒ copies වලට no-cache හෝ පොඩි lifetime එකක් දෙන්න (HTTP Cache-Control). HTTP වල, සාර්ථක POST, PUT හෝ DELETE එකකින් ඒ URL එකේ copies clear වෙනවා, ඒත් ඒක පහු කරගෙන යන caches වල විතරයි (RFC 9111).",
          ],
          ["පියවරක් fail වුණොත් ආයෙත් try කරන්න", "දෙපාරක් delete කළාට පාඩුවක් නැහැ (step 3)."],
        ),
      ],
      example: [code("text", "ඇතුළේ ඉඳන් එළියට", exampleCode.whatOrder)],
    },
  ),

  // ----- පරිච්ඡේදය 3: Screen එක වෙනකම්ම ------------------------------------------------------------
  "own-screen": step(
    "ඔයාගේම screen එකට කියන්න",
    "Kai review එකක් දානවා (“review එකක් දානවා”). App server එක ඒක save කරලා තමන්ගේ copies clear කරනවා (“save කරලා clear කළා”). ඒත් Kai ගේම page එකේ තියෙන copy එක ඒක දන්නේ නැහැ, ඉතින් page එක ඒක පරණයි කියලා mark කරලා (“දැන් පරණයි”) ආයෙත් ගන්නවා (“review 1ක් ✓”).",
    {
      body: [
        p(
          "Kai restaurant එකේ guest book එකේ “හරිම රසයි!” කියලා ලියනවා. ඒත් Kai අතේ තියෙන page එක ඊට කලින් ගත්තු copy එකක්, ඉතින් ඒක පේන්නේ නැහැ! වෙනස් වුණා කියලා Kai දන්නවා, මොකද වෙනස් කළේ Kai මයි. ඉතින් Kai එවෙලේම අලුත් page එකක් ඉල්ලනවා.",
        ),
      ],
      example: [p("ඔයා photo එකක් post කරලා, ඒක බලන්න පහළට ඇදලා refresh කරනවා.")],
    },
    {
      body: [
        list(
          [
            "Page එකට තමන්ගේම cache එකක් තියෙනවා",
            "TanStack Query වගේ libraries answers page එකේ memory එකේ තියාගන්නවා. ඔයා කියනකම් වෙනසක් ගැන ඒවා දන්නේ නැහැ (general).",
          ],
          [
            "invalidateQueries",
            "ගැළපෙන answers stale කියලා mark කරනවා, staleTime එකට අනුව fresh වුණත්. Screen එකේ තියෙන ඒවා ආයෙත් ගේනවා (TanStack docs). Screen එකෙන් ගිය එකක් ආපහු ආවම ගේනවා (try කරලා බැලුවා).",
          ],
          [
            "onSuccess එකේදී කරන්න",
            "promise එක return කරන්න, එතකොට අලුත් data එනකම් button එක busy (TanStack docs).",
          ],
          [
            "නැත්නම් answer එකම පාවිච්චි කරන්න",
            "server එක අලුත් product එක ආපහු එවනවා නම්, setQueryData එකෙන් ඒක කෙලින්ම දාන්න පුළුවන්, අමතර request එකක් නැතුව (TanStack docs). Lists තාමත් invalidate කරන්න ඕනේ (try කරලා බැලුවා).",
          ],
          [
            "Server එකේදී",
            "Next.js වල updateTag එක නිසා ඊළඟ request එක අලුත් data එනකම් ඉන්නවා, ඉතින් තමන් කරපු වෙනස තමන්ට පේනවා; revalidateTag මුලින් පරණ data පෙන්නන්න පුළුවන් (Next.js docs). Server එක confirm කරන්න කලින් වෙනස පෙන්නන එක Optimistic Updates.",
          ],
        ),
      ],
      example: [code("text", "Review එක යවලා, copy එක අලුත් කරන්න", exampleCode.ownScreen)],
    },
  ),

  "other-screens": step(
    "අනිත් හැමෝගෙම screens වලට කියන්න",
    "Manager ආයෙත් price එක වෙනස් කරනවා (“price 80 → 70”), Kai ගේ page එක ඇරලා පැයක් වෙනවා (“පරණ price: 80”). App server එක ඇරලා තියෙන හැම page එකකටම පොඩි message එකක් යවනවා (“live: 42 වෙනස් වුණා”), Kai ගේ page එක product එක ආයෙත් ගන්නවා (“70 ✓”), message එකක් නැති වුණොත් lifetime එක තියෙනවා (“lifetime: විනාඩි 1”).",
    {
      body: [
        p(
          "Kai පැයක් තිස්සේ එකම menu එක අතේ තියාගෙන ඉන්නවා. අලුත් price එක Kai දැනගන්නේ කොහොමද? මේසෙට ආපහු ආවම Kai ට ආයෙත් බලන්න පුළුවන්. නැත්නම් විනාඩි කීපෙකට සැරයක් waiter ගෙන් අහන්න පුළුවන්. නැත්නම් waiter ඇවිත් “අලුත් price එකක්!” කියන්න පුළුවන්. ඉක්මන්ම ඒකයි. Kai ට ඒක ඇහුණේ නැති වුණත්, menu එකේ date එක උදව් වෙනවා.",
        ),
      ],
      example: [p("Cricket score එකක්. ඉඳලා හිටලා බලන්න පුළුවන්, නැත්නම් notifications දාගන්න පුළුවන්.")],
    },
    {
      body: [
        list(
          [
            "Refetch on focus",
            "default විදිහට TanStack Query stale data ආයෙත් ගේනවා: tab එකට focus වුණාම, component එකක් mount වුණාම, නැත්නම් network එක ආපහු ආවම (TanStack docs).",
          ],
          [
            "Polling",
            "refetchInterval එකෙන් තත්පර කීපෙකට සැරයක් ආයෙත් අහනවා (TanStack docs). සරලයි, ඒත් මුකුත් වෙනස් වෙලා නැතත් අහනවා (general).",
          ],
          [
            "Push",
            "WebSocket එකකින් හෝ Server-Sent Events වලින් “42 වෙනස් වුණා” කියලා යවන්න, page එක ඒක invalidate කරයි. Data වෙනුවට id එක යැව්වම load කරන්න තියෙන්නේ එක විදිහයි, permission checks ත් එකමයි (general).",
          ],
          [
            "Messages නැති වෙනවා",
            "Redis Pub/Sub “fire and forget”: ඔයා disconnect වෙලා ඉන්නකොට යවපු දේවල් නැති වෙනවා (Redis docs). ඉතින් ආයෙත් connect වුණාම refetch කරන්න, lifetime එකකුත් තියාගන්න (general).",
          ],
          [
            "කොච්චර වැරදි වුණාට කමක් නැද්ද කියලා තීරණය කරන්න",
            "list එකක් විනාඩියක් පරණ වුණාට කමක් නැහැ. Checkout එකක් database එක කියවනවා (Application Cache, step 7). වැඩි විස්තර State Synchronization එකේ.",
          ],
        ),
      ],
      example: [code("text", "අලුත් කරන්න ඕනේ මොකක්ද කියන message එකක්", exampleCode.otherScreens)],
    },
  ),

  // ----- Scenario: වැරදි පිළිවෙළ ---------------------------------------------------------------------
  "outside-first": step(
    "මුලින්ම එළියේ එක",
    "App server එක price එක save කරලා, මුලින්ම CDN එක purge කරනවා (“මුලින්ම purge කළා”). Kai එවෙලේම ඉල්ලනවා. Shared cache එක තාම clear කරලා නැහැ (“තාම clear නැහැ: 100”), ඉතින් CDN එක ආයෙත් පරණ price එකෙන් පිරෙනවා (“ආයෙත් 100 ✗”), Kai ට පේන්නෙත් ඒක (“පේන්නේ 100 ✗”). ඊට පස්සේ තමයි shared cache එක clear කරන්නේ (“clear කළා, පරක්කුයි”).",
    {
      body: [
        p(
          "අයිතිකාරයා මුලින්ම එළියේ board එක මකනවා. ඇස් පිල්ලමක් ගහන්න කලින් waiter කෙනෙක් ඒක ආයෙත් පුරවනවා, තාම කවුරුත් වෙනස් කරපු නැති කෝකියන්ගේ note එක බලලා. ඉතින් board එකේ ආයෙත් 100! ඊට පස්සේ අයිතිකාරයා note එක හදනවා. ඒත් board එක ආයෙත් කවුරුත් බලන්නේ නැහැ.",
        ),
      ],
      example: [p("Tap එකෙන් තාම වතුර වැටෙද්දි බිම mop කරන එක.")],
    },
    {
      body: [
        list(
          [
            "CDN එක පිරෙන්නේ පිටිපස්සෙන්",
            "ඒකේ පළවෙනි miss එක app server එකට යනවා, ඒක shared cache එකෙන් උත්තර දෙනවා, ඒ copy එක තාම පරණ එක. CDN එක 100 තියාගත්තා (try කරලා බැලුවා).",
          ],
          [
            "ඒක එහෙමම ඉන්නවා",
            "ආයෙත් කවුරුත් ඒක purge කරන්නේ නැහැ. Lifetime එක ඉවර වෙනකම් වැරදියි (general).",
          ],
          ["දෙකම එකපාර clear කරන එකත් හරි නැහැ", "ඕනෑම එකක් මුලින් ඉවර වෙන්න පුළුවන් (general)."],
        ),
      ],
      example: [code("text", "පරණ price එක ආපහු එනවා", exampleCode.outsideFirst)],
    },
  ),

  "inside-first": step(
    "මුලින්ම ඇතුළේ එක",
    "දැන් මුලින්ම shared cache එක clear කරනවා (“1: delete කළා”), ඊට පස්සේ CDN එක (“2: purge කළා”). Kai ගේ request එක දෙකේම miss වෙලා, database එකෙන් අලුත් price එක ගන්නවා (“ගත්තා: 80”, “80 ✓”).",
    {
      body: [
        p(
          "මේ පාර අයිතිකාරයා මුලින්ම කෝකියන්ගේ note එක හදලා, ඊට පස්සේ board එක මකනවා. දැන් waiter board එක පුරවනකොට, copy කරන්න තියෙන්නේ අලුත් price එක විතරයි.",
        ),
      ],
      example: [p("මුලින් tap එක වහලා, ඊට පස්සේ බිම mop කරන එක.")],
    },
    {
      body: [
        list(
          ["එක පියවරක් ඉවර වෙනකම් ඉන්න", "ඊට පස්සේ ඊළඟ එක පටන් ගන්න: පිළිවෙළට await කරන්න (general)."],
          [
            "පුංචි හිඩැසක් ඉතුරුයි",
            "දැනටමත් යන ගමන් ඉන්න request එකකට පරණ price එක CDN එකට ගෙනියන්න පුළුවන්. CDN එකේ පොඩි lifetime එකකින්, නැත්නම් තත්පර කීපෙකට පස්සේ දෙවෙනි purge එකකින් ඒක හරියනවා (general).",
          ],
        ),
      ],
      example: [code("text", "එකක් ඉවර වෙලා අනිත් එක", exampleCode.insideFirst)],
    },
  ),

  // ----- Scenario: පිටිපස්සේ දොර ---------------------------------------------------------------------
  "nobody-told": step(
    "App එකට කවුරුත් කිව්වේ නැහැ",
    "Manager price එක කෙලින්ම database එකේ වෙනස් කරනවා (“UPDATE, අතින්”, “price = 80”). App server එකේ code එක run වෙන්නේම නැහැ (“මට කිව්වේ නැහැනේ”), ඉතින් මුකුත් clear වෙන්නේ නැහැ (“දැනට තාම 100”), Kai ට පේන්නේ පරණ price එක (“පේන්නේ 100 ✗”).",
    {
      body: [
        p(
          "රෑ වෙලා, අයිතිකාරයා පිටිපස්සේ දොරෙන් හොරෙන් ඇවිත් price book එක වෙනස් කරනවා. කිසිම waiter කෙනෙක් ඒක දකින්නේ නැහැ. ඉතින් කවුරුත් පරණ note එක ගලවන්නේ නැහැ, උදේට හැමෝම තාම කියන්නේ 100 කියලා.",
        ),
      ],
      example: [p("කවුරු හරි office calendar එකේ meeting එක මාරු කරනවා, ඒත් කාටවත් කියන්නේ නැහැ.")],
    },
    {
      body: [
        list(
          [
            "Clear කරන එක වෙන්නේ app එකේ code එකේ",
            "ඒකට නොකියා වෙන දේවල් ඒකට පේන්නේ නැහැ: script එකක්, migration එකක්, තව service එකක්, database console එකක ඉන්න කෙනෙක් (Debezium; general).",
          ],
          ["මෙතනදී ඔයාව බේරන්නේ lifetime එක විතරයි", "හැම වෙලේම එකක් දාන්න කියන්නේ ඒකයි (AWS)."],
        ),
      ],
      example: [code("text", "App එක කවදාවත් නොදකින වෙනසක්", exampleCode.nobodyTold)],
    },
  ),

  "listen-db": step(
    "Database එකට ඇහුම්කන් දෙන්න",
    "දැන් පුංචි listener කෙනෙක් database එකේම වෙනස්කම් list එක බලාගෙන ඉන්නවා (“log: 42 වෙනස් වුණා”). ඒක app server එකට කියනවා (“ඇහුණා: 42 clear කරන්න”), copies අයින් වෙනවා (“clear කළා ✓”, “purge කළා ✓”), Kai ට අලුත් price එක ලැබෙනවා (“අන්තිමට 80 ✓”).",
    {
      body: [
        p(
          "දැන් price book එකට bell එකක් තියෙනවා. කවුරු ලිව්වත්, මොන වෙලාවක වුණත්, මොන දොරෙන් ආවත්, bell එක වදිනවා, පරණ notes ගලවන්න ඕනේ කියලා waiters ලා දැනගන්නවා.",
        ),
      ],
      example: [p("මොනවා හරි වෙනස් වුණාම හැමෝටම message එකක් යවන calendar එකක්.")],
    },
    {
      body: [
        list(
          [
            "Change data capture (CDC)",
            "database එකේම transaction log එක කියවනවා, ඉතින් කවුරු කළත් හැම වෙනසක්ම ඒකට පේනවා (Debezium).",
          ],
          [
            "Facebook කළෙත් ඒකයි",
            "හැම database එකකම program එකක් commit වුණ දේවල් බලාගෙන ඉඳලා deletes යැව්වා (Facebook).",
          ],
          ["පොඩ්ඩක් පරක්කුයි", "ඉතින් copies අන්තිමට හරියනවා, එවෙලේම නෙවෙයි (Debezium)."],
          ["සරලම rule එක", "හැම වෙනසක්ම app එක හරහා යවන්න, lifetimes ත් තියාගන්න (general)."],
        ),
      ],
      example: [code("text", "Log එකේ ඉඳන් caches වලට", exampleCode.listenDb)],
    },
  ),
};
