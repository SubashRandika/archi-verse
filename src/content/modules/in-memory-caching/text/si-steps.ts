import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * In-Memory Caching module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical
 * terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/in-memory-caching.md (approved 2026-12-10).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: හැමෝටම එක fridge එකක් ----------------------------------------------------------
  "shared-fridge": step(
    "හැමෝම share කරන fridge එකක්",
    "Load balancer එක මාරුවෙන් මාරුවට යවනවා (“app 1, ඊට පස්සේ app 2”). App servers දෙකම දැන් එකම cache එකට connect වෙනවා (“shared cache පාවිච්චි”, “එකම cache එක”), ඒකේ හැමදේකම තියෙන්නේ එක copy එකයි (“හැමෝටම එක copy එකයි”). ඇත්ත data තාමත් database එකේ (“ඇත්ත data තාම මෙතන”).",
    {
      body: [
        p(
          "කෝකියන්ගේ පොඩි fridges මතකද? හැම කෝකියෙක්ම තමන්ගේම sauce jar එකක් තියාගත්තා, recipe එක වෙනස් වුණාම jars එකඟ වුණේ නැහැ. දැන් restaurant එක කුස්සියට ළඟින්ම එක ලොකු walk-in fridge එකක් හදනවා. හැම කෝකියෙක්ම පාවිච්චි කරන්නේ ඒකමයි. හැම sauce එකකම තියෙන්නේ jar එකයි, ඉතින් හරියට තියාගන්න ඕනෙත් jar එකයි.",
        ),
      ],
      example: [
        p(
          "හැම desk එකක් යටම mini fridge එකක් වෙනුවට, office kitchen එකේ හැමෝම share කරන එක fridge එකක්.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "In-memory store එකක්",
            "තමන්ගේම server එකක RAM එකේ data තියාගන්නවා, හැම app server එකක්ම network එක හරහා ඒකට යනවා. ගොඩක් ප්‍රසිද්ධ ඒවා Redis සහ Memcached (Azure; Memcached docs).",
          ],
          [
            "Shared caching",
            "හැම app instance එකකටම cache කරපු data ගැන එකම view එක දෙනවා. Application Cache step 6 එකේ “copies එකඟ නැහැ” ප්‍රශ්නෙ ඒකෙන් විසඳෙනවා (Azure).",
          ],
          [
            "ඒකට දේවල් දෙකක් වැය වෙනවා",
            "ඔයාගේම process එක ඇතුළේ memory එකට වඩා හෙමින්, මොකද ඒක තවදුරටත් local නෙවෙයි. ඒ වගේම run කරන්න තව service එකක් (Azure).",
          ],
          [
            "ඒක ඉන්නේ memory එකේ, disk එකේ නෙවෙයි",
            "වේගවත්, ඒත් server එක down වුණොත් data නැති වෙන්න පුළුවන් (Memcached docs). ඒක step 8.",
          ],
        ),
      ],
      example: [code("text", "එක client එකක්, එක address එකක්", exampleCode.sharedFridge)],
    },
  ),

  "over-the-wire": step(
    "බලන්න, ඊට පස්සේ load කරන්න, network එක හරහා",
    "Kai ගේ request එක App server 1 ට යනවා. ඒක මුලින්ම shared cache එකෙන් අහනවා (“MISS: product:42”), database එක කියවනවා (“query 1යි · 50 ms”), උත්තරය විනාඩි පහකට තියාගන්නවා (“SET … EX 300”). Mia ගේ request එක App server 2 ට යනවා, ඒක දැනටමත් එතන (“app 1 load කළ එක HIT”). Database එකෙන් ආයෙ අහන්නේ නැහැ (“ඇහුවේ නැහැ ✓”).",
    {
      body: [
        p(
          "Kettle sauce එක ඕනේ වෙන පළවෙනි කෝකියා walk-in fridge එක බලනවා: නැහැ. Storeroom එකෙන් ඒක අරන් ඇවිත්, jar එකක් walk-in එකේ තියනවා. දෙවෙනි කෝකියාටත් එකම sauce එක ඕනේ වුණාම, ඒක දැනටමත් එතන, ඒ කෝකියා storeroom එකට ගියේම නැති වුණත්.",
        ),
      ],
      example: [
        p("එක room-mate කෙනෙක් කිරි අරන් shared fridge එකේ තියනවා, ගෙදර හැමෝටම ඒක පාවිච්චි කරන්න පුළුවන්."),
      ],
    },
    {
      body: [
        list(
          [
            "කලින් තිබ්බ cache-aside එකමයි",
            "cache එක බලන්න; miss එකක් නම් database එක කියවලා, lifetime එකක් එක්ක තියලා, ඒක දෙන්න (Azure). Key එක නැත්නම් GET මුකුත් දෙන්නේ නැහැ (node-redis වල null) (Redis docs; node-redis docs).",
          ],
          [
            "ලැබෙන වාසිය",
            "එක server එකක load එක හැම server එකකටම සේවය කරනවා. App server 1 එකේ Kai ගේ load එක App server 2 එකේ Mia ට hit එකක් (general).",
          ],
          [
            "SET key value EX 300",
            "ඒක විනාඩි පහකට තියනවා (Redis docs). EX නැති සාමාන්‍ය SET එකක් key එකේ පරණ lifetime එක අයින් කරනවා, ඉතින් key එක කවදාවත් expire වෙන්නේ නැහැ (Redis docs).",
          ],
          [
            "Key එකත් කලින් අදහසමයි",
            "product:42, උත්තරය වෙනස් කරන හැමදේම ඒකේ තියෙනවා (Application Cache step 2).",
          ],
        ),
      ],
      example: [code("text", "Redis එක්ක cache-aside", exampleCode.overTheWire)],
    },
  ),

  "strings-in-out": step(
    "Strings ඇතුළට, strings එළියට",
    "App server 1 Kettle එක තියන්න කලින් text වලට හරවනවා (“JSON.stringify(p)”). Cache එක තියාගන්නේ bytes විතරයි (“objects නෙවෙයි, bytes”). App server 2 ඒක ආපහු කියවනවා, date එක text වෙලා (“updatedAt දැන් string”).",
    {
      body: [
        p(
          "Walk-in fridge එක ගන්නේ උඩින් label එකක් ගහපු වහපු boxes විතරයි. Soup bowl එකක් තියෙන විදිහටම ඇතුළට දාන්න බැහැ. මුලින් box එකකට වක්කරලා, ඕනේ වුණාම ආපහු වක්කරගන්නවා. සමහර දේවල් ආපහු එන්නේ එහෙමම නෙවෙයි: කෝකියාගේ kitchen timer එක ආපහු එන්නේ වෙලාව ලියපු note එකක් විදිහට, වැඩ කරන timer එකක් විදිහට නෙවෙයි.",
        ),
      ],
      example: [p("උදේට lunch box එකට කෑම දාලා, දවල්ට ආපහු අරින එක.")],
    },
    {
      body: [
        list(
          [
            "Cache එක තියාගන්නේ bytes",
            "Redis string එකක් කියන්නේ “a sequence of bytes” (Redis docs). Memcached data structures තේරුම් ගන්නේ නැහැ, ඉතින් “you must upload data that is pre-serialized” (Memcached docs).",
          ],
          [
            "යනකොට serialize කරන්න, එනකොට parse කරන්න",
            "JSON කියවන්න ලේසියි, හැමතැනම වැඩ කරනවා; MessagePack පොඩියි, process කරන්න ඉක්මනයි (Azure).",
          ],
          [
            "JSON සමහර types වෙනස් කරනවා",
            "Date එකක් ආපහු එන්නේ string එකක් විදිහට, Map, Set, undefined සහ functions ගමනෙන් බේරෙන්නේ නැහැ (general). එළියට ගන්නකොට ඒවා ආපහු හරවන්න.",
          ],
          [
            "Values පොඩියට තියන්න",
            "Memcached ගේ item limit එක default විදිහට 1 MB (Memcached docs), හැම read එකකදීම හැම byte එකක්ම network එක හරහා යනවා (general).",
          ],
        ),
      ],
      example: [code("text", "Date එකක් text විදිහට එනවා", exampleCode.stringsInOut)],
    },
  ),

  // ----- පරිච්ඡේදය 2: වේගවත්, ඒත් නොමිලේ නෙවෙයි ----------------------------------------------------
  "trip-cost": step(
    "Memory වේගවත්, ගමන එහෙම නෙවෙයි",
    "App server 1 තැන් තුනක් සසඳනවා (“in-process: ~0 ms”, “trip එකකට ~0.2 ms”, “50 ms විතර”). ඊට පස්සේ page එකට products තුනක් ඕනේ. එකින් එක ඇහුවොත් trips තුනයි (“keys 3, trips 3”). එකට ඇහුවොත් එකයි (“MGET: trip 1යි”).",
    {
      body: [
        p(
          "Walk-in fridge එක storeroom එකට වඩා ගොඩක් ළඟයි, ඒත් තාමත් අඩි කීපයක් දුර. Cheese ගන්න walk-in එකට ගිහින්, ආයෙත් butter ගන්න, ආයෙත් කිරි ගන්න යන කෝකියා ගමන් තුනක් නාස්ති කරනවා. List එකක් අරන් ගිහින් ඔක්කොම එක පාරින් ගේන එක හොඳයි.",
        ),
      ],
      example: [p("එක හවසක කඩේට තුන් පාරක් යනවා වෙනුවට shopping list එකක් ලියන එක.")],
    },
    {
      body: [
        list(
          [
            "Redis තනියම ඉක්මනයි",
            "ඒකේ processing time එක සාමාන්‍යයෙන් microsecond එකකටත් අඩුයි. හෙමින් කොටස network එක: 1 Gbit/s network එකක 200 µs විතර, Unix socket එකක් හරහා 30 µs තරම් අඩුයි (Redis docs).",
          ],
          [
            "අනිත් ඒවා එක්ක සසඳනකොට",
            "50 ms database query එකකට වඩා ගොඩක් වේගවත් (illustrative), ඒත් ඔයාගේම process එක ඇතුළේ Map එකක් කියවනවාට වඩා ගොඩක් හෙමින් (general).",
          ],
          [
            "Trips එකතු වෙනවා",
            "හැම command එකක්ම ඒකේ reply එකට බලන් ඉන්නවා. 250 ms round trip එකක් එක්ක, එක පාරට එක command එකක් යවන client එකකට තත්පරේට හතරයි, server එක කොච්චර වේගවත් වුණත් (Redis docs).",
          ],
          [
            "ඒවා batch කරන්න",
            "MGET එක command එකකින් keys ගොඩක් කියවනවා, pipelining එක එක reply එකට බලන් නොඉඳ commands කීපයක් යවනවා (Redis docs). node-redis එකම tick එකේ හදන commands pipeline කරනවා, ඉතින් ඒවා Promise.all එක්ක එකට පටන් ගන්න (node-redis docs).",
          ],
          [
            "Levels දෙකක්",
            "හැම app එකකම පොඩි local cache එකක්, shared එකට කලින් බලන (Azure). ඒකේ copies ආයෙත් එකඟ නොවෙන්න පුළුවන්, Application Cache step 6 වගේ (general).",
          ],
        ),
      ],
      example: [code("text", "Trips තුනක්, නැත්නම් එකක්", exampleCode.tripCost)],
    },
  ),

  "write-delete": step(
    "එක write එකක්, එක delete එකක්",
    "Sale එක පටන් ගන්නවා. කවුරු හරි App server 1 හරහා Kettle එකේ price එක වෙනස් කරනවා (“price 100 → 80”). App server 1 මුලින්ම database එකට ලියනවා (“price = 80”), ඊට පස්සේ cache කරපු එකම copy එක delete කරනවා (“DEL product:42”). Mia ගේ ඊළඟ request එක App server 2 ට යනවා, ඒක miss වෙලා අලුත් price එක load කරනවා (“MISS → 80 load කරනවා”, “80 ✓”).",
    {
      body: [
        p(
          "Recipe එක වෙනස් වෙනවා. කෝකියා මුලින්ම storeroom එකේ ලොකු පොතේ අලුත් recipe එක ලියනවා, ඊට පස්සේ walk-in fridge එකේ jar එක විසි කරනවා. තියෙන්නේ එක walk-in එකයි, ඉතින් විසි කරන්න තියෙන්නෙත් jar එකයි. Sauce එක ඕනේ වෙන ඊළඟ කෝකියා අලුත් recipe එකෙන් අලුත් jar එකක් හදනවා.",
        ),
      ],
      example: [
        p(
          "Bus වෙලාවල් වෙනස් වුණාම, update කරන්න තියෙන්නේ bus stop එකේ එක board එකයි, හැමෝගෙම සාක්කුවේ copy එකක් නෙවෙයි.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Write කරන්න, ඊට පස්සේ delete කරන්න",
            "database එක update කරලා key එක DEL කරන්න, ඊළඟ read එක අලුත් value එක load කරනවා (Azure).",
          ],
          [
            "එක delete එකක් හැම server එකකටම යනවා",
            "මොකද තියෙන්නේ එක copy එකයි. Application Cache step 6 එකේ හැම server එකකටම කියන්න වුණා (general).",
          ],
          [
            "Lifetime එකත් තියාගන්න",
            "කවදා හරි delete එකක් මඟ ඇරුණොත්, පරණ value එක ඒකේ lifetime එකත් එක්ක ඉවර වෙනවා (AWS).",
          ],
          "විස්තර තියෙන්නේ Cache Invalidation එකේ.",
        ),
      ],
      example: [code("text", "Write කරන්න, ඊට පස්සේ delete කරන්න", exampleCode.writeDelete)],
    },
  ),

  "memory-full": step(
    "Memory පිරුණාම",
    "වෙනස් searches ගොඩක් එනවා (“searches 200,000”). Cache එකට දැන් size limit එකක් තියෙනවා (“maxmemory 100mb”). පිරුණාම, අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු key එක යනවා (“allkeys-lru: අයින් වෙනවා”). අයින් වුණ search එකක් ආයෙත් load කරනවා විතරයි (“ගියාද? ආයෙත් load”).",
    {
      body: [
        p(
          "Walk-in fridge එක ලොකුයි, ඒත් අනන්ත නෙවෙයි. ඒකට කොච්චර තියාගන්න පුළුවන්ද කියලා ඔයා කියනවා. පිරුණාම, අලුත් එකට ඉඩ හදන්න, වැඩිම කාලයක් කවුරුත් ඇරපු නැති box එක එළියට දානවා. එළියට දාන ඕනෑම දෙයක් තාමත් storeroom එකේ තියෙනවා.",
        ),
      ],
      example: [p("Shelves පිරුණාම කවුරුත් ගන්නේ නැති පොත් basement එකට යවන library එකක්.")],
    },
    {
      body: [
        list(
          [
            "maxmemory",
            "limit එක දානවා, maxmemory 100mb වගේ. බිංදුව කියන්නේ limit එකක් නැහැ, 64-bit systems වල default එක ඒකයි (Redis docs).",
          ],
          [
            "maxmemory-policy",
            "පිරුණාම මොකක්ද යන්නේ කියලා තෝරනවා. allkeys-lru අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු keys අයින් කරනවා, ඒක “a good default option”; allkeys-lfu අඩුවෙන්ම පාවිච්චි කරපු ඒවා අයින් කරනවා (Redis docs).",
          ],
          [
            "volatile-* policies",
            "lifetime එකක් තියෙන keys විතරයි අයින් කරන්නේ, එහෙම එකක්වත් නැත්නම් noeviction වගේ වැඩ කරනවා (Redis docs).",
          ],
          [
            "Default එක noeviction",
            "මුකුත් අයින් කරන්නේ නැහැ. SET වගේ තව memory ඕනේ commands error එකක් දෙනවා, GET වගේ reads තාමත් වැඩ (redis.conf; Redis docs). ඒක පළවෙනි scenario එක.",
          ],
          [
            "LRU එක ආසන්න එකක්",
            "Redis keys sample එකක් බලලා (maxmemory-samples 5) ඒ අතරින් හොඳම match එක අයින් කරනවා (Redis docs). Memcached default විදිහට LRU cache එකක්, “forgetting is a feature” (Memcached docs).",
          ],
        ),
      ],
      example: [code("text", "Limit එකකුයි policy එකකුයි", exampleCode.memoryFull)],
    },
  ),

  // ----- පරිච්ඡේදය 3: තෝරන එකයි run කරන එකයි -------------------------------------------------------
  "redis-or-memcached": step(
    "Redis ද Memcached ද",
    "Kettle එක hash එකක් විදිහට තියාගෙන, App server 1 field එකක් විතරක් වෙනස් කරනවා (“HSET: price එක විතරයි”), App server 2 page view එකක් ගණන් කරනවා (“INCR views:42”). Cache එකේ strings වලට වඩා දේවල් තියෙනවා (“strings, hashes, sets…”). ඒ වගේම browsers වලට ඒකට යන්නම බැහැ, යන්න පුළුවන් app servers වලට විතරයි (“cache එකට යන්න බැහැ ✓”).",
    {
      body: [
        p(
          "ප්‍රසිද්ධ walk-in fridge වර්ග දෙකක් තියෙනවා. එකක් සරලයි: label ගහපු boxes, එච්චරයි, ඒත් boxes වලට ගොඩක් දක්ෂයි. අනිත් එකේ වෙනස් දේවල් වලට shelves තියෙනවා: orders list එකක්, දොරේ ගණන් කරන counter එකක්, පොඩි කොටස් තියෙන box එකක්. දෙකේම දොරට lock එකක් තියෙනවා. Key එක තියෙන්නේ කෝකියන්ට විතරයි, කවදාවත් customers ලට නෙවෙයි.",
        ),
      ],
      example: [p("සරල chest freezer එකක් ළඟ, shelves, drawers සහ ice maker එකක් තියෙන fridge එකක්.")],
    },
    {
      body: [
        list(
          [
            "Memcached",
            "keys සහ කලින්ම serialize කරපු values තියාගන්නවා, threads කීපයක් පාවිච්චි කරනවා. ඒකේ servers එකිනෙකා ගැන දන්නේ නැහැ: client එක key එක hash කරලා server එකක් තෝරනවා (Memcached docs; AWS). ඔයාට “the simplest model possible” ඕනේ නම් හෝ objects cache කරන්න ඕනේ නම් AWS ඒක යෝජනා කරනවා (AWS).",
          ],
          [
            "Redis",
            "ඒකේ data types තියෙනවා: strings, hashes, lists, sets, sorted sets සහ තව (Redis docs), INCR එක්ක counters, disk එකට save කරන්න පුළුවන් option එකක් (step 8). ඒක ගොඩක් දුරට single-threaded (Redis docs). Session state වලට (Azure) සහ rate-limit counters වලටත් (Rate Limiting බලන්න) පාවිච්චි කරනවා.",
          ],
          [
            "එක key එකකට එක type එකයි",
            "මෙතන Kettle එක තියෙන්නේ hash එකක් විදිහට, කලින් තිබ්බ JSON string එක වෙනුවට. Hash එකක් තියෙන key එකකට GET කළොත් error එකක් එනවා (Redis docs).",
          ],
          [
            "ඒක private ව තියාගන්න",
            "Redis “designed to be accessed by trusted clients inside trusted environments”. ඒකේ port එක internet එකට open කරන්න එපා: firewall කරන්න, ACL users (Redis 6 සහ පස්සේ) හෝ password එකක්, ඒ වගේම TLS පාවිච්චි කරන්න. 3.2 ඉඳන්, password එකක් නැත්නම් protected mode එක local connections වලට විතරයි උත්තර දෙන්නේ (Redis docs).",
          ],
          [
            "Licences වෙනස් වුණා",
            "7.4 ඉඳන් (2024 මාර්තු), Redis BSD licence එකෙන් RSALv2 හෝ SSPLv1 වලට මාරු වුණා (Redis). 2024 මාර්තු 28 Linux Foundation එක Valkey පටන් ගත්තා, open-source (BSD) fork එකක් (Linux Foundation; valkey.io). Redis 8 දී 2025 මැයි වල AGPLv3 option එකක් විදිහට එකතු කළා (Redis). ඔයාගේ company එක මොනවට ඉඩ දෙනවද කියලා බලන්න (general).",
          ],
        ),
      ],
      example: [code("text", "Hash එකක්, counter එකක්, blob එකක්", exampleCode.redisOrMemcached)],
    },
  ),

  "goes-away": step(
    "Cache එක නැති වුණාම",
    "Shared cache එක restart වෙලා, හිස්ව ආපහු එනවා (“restart වුණා: හිස්”). හැම read එකක්ම miss වෙනවා (“MISS, MISS, MISS”), database එක ඒ ඔක්කොම ගන්නවා (“දැනට හැම read එකම”). Pages load වෙනකොට cache-aside එක cache එක ආයෙ පුරවනවා (“reads එක්ක පිරෙනවා”).",
    {
      body: [
        p(
          "එක රෑක කරන්ට් යනවා, උදේ වෙනකොට walk-in fridge එක හිස්. ඒක කමක් නැහැ, මොකද හැමදේම තාමත් storeroom එකේ. Walk-in එක ආයෙ පිරෙනකම් කෝකියෝ ටිකක් හෙමින්. කවදාවත් කරන්න හොඳ නැති එකම දේ: මොකක් හරි walk-in එකේ විතරක් තියාගන්න එක.",
        ),
      ],
      example: [
        p(
          "Office එකේ whiteboard එක. ඒක ප්‍රයෝජනවත්, ඒත් contract එකක එකම copy එක ඔයා ඒකේ තියන්නේ නැහැ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Memcached ephemeral",
            "crash එකක්, reboot එකක් හෝ “cloud burps” එකකට පස්සේ data නැහැ (Memcached docs). 1.5.18 ඉඳන්, warm restart එකකින් clean restart එකක් පුරා ඒක තියාගන්න පුළුවන් (Memcached docs).",
          ],
          [
            "Redis ට disk එකට save කරන්න පුළුවන්",
            "RDB snapshots හෝ AOF log එකක් එක්ක, නැත්නම් කොහෙත්ම නැතුව, ඒක “is sometimes used when caching” (Redis docs). Snapshots තිබුණත්, crash එකකින් අන්තිම විනාඩි කීපය නැති වෙන්න පුළුවන් (Redis docs).",
          ],
          [
            "කවදාවත් එකම copy එක නෙවෙයි",
            "“think of the cache as a transient data store that could disappear at any time”, ඇත්ත data මුල් store එකේ තියාගන්න (Azure).",
          ],
          [
            "Cold cache එකක්",
            "හැම read එකක්ම database එකට යවනවා, cache එක ආයෙ පිරෙනකම් ඒක “could be swamped” (Azure). එකපාර misses ගොඩකට විසඳුම් තියෙන්නේ Application Cache එකේ.",
          ],
        ),
      ],
      example: [code("text", "Copy එකක්, මූලාශ්‍රය නෙවෙයි", exampleCode.goesAway)],
    },
  ),

  // ----- Scenario: පිරිච්ච fridge එක -----------------------------------------------------------------
  "no-room": step(
    "ඉඩ නැහැ, rule එකකුත් නැහැ",
    "Cache එකට limit එකක් තියෙනවා, ඒත් default policy එකමයි (“noeviction: පිරිලා”). App server 1 අලුත් search එකක් තියන්න හදනවා, cache එක ප්‍රතික්ෂේප කරනවා (“SET → OOM error”). Code එක cache එකෙන් error එකක් බලාපොරොත්තු වුණේ නැහැ, ඉතින් මුළු page එකම fail වෙනවා (“page එක fail ✗”). Reads තාමත් වැඩ (“GET නම් වැඩ ✓”).",
    {
      body: [
        p(
          "Walk-in එක පිරිලා, මොනවා එළියට දාන්නද කියලා කවුරුත් ඒකට කිව්වේ නැහැ, ඉතින් ඒක “ඉඩ නැහැ” කියනවා. කෝකියා ඒකට ලෑස්ති නැහැ, මුළු order එකම අතෑරලා දානවා. Soup එක ලෑස්ති වෙලා තිබුණත්, Kai ට මුකුත් ලැබෙන්නේ නැහැ!",
        ),
      ],
      example: [p("පිරිච්ච in-tray එකක්, clerk හැම අලුත් ලියුමක්ම ආපහු දෙනවා, යවන කෙනා අත්හරිනවා.")],
    },
    {
      body: [
        list(
          [
            "Default එක noeviction",
            "limit එකට ආවම, Redis තව memory ඕනේ SET වගේ commands වලට errors දෙනවා, GET වලට තාමත් උත්තර දෙනවා (redis.conf; Redis docs).",
          ],
          [
            "වැදගත් නැති cache write එකක් request එක කැඩුවා",
            "මොකද await cache.set(...) throw කළා, ඒක කවුරුත් catch කළේ නැහැ (general).",
          ],
          ["volatile-* policy එකකදීත් එහෙමමයි", "කිසිම key එකකට lifetime එකක් නැත්නම් (Redis docs)."],
        ),
      ],
      example: [code("text", "Cache write එකකින් error එකක්", exampleCode.noRoom)],
    },
  ),

  "make-room": step(
    "ඉඩ හදන්න, ඒක ප්‍රශ්නයක් නොවෙන්න",
    "Policy එක දැන් allkeys-lru (“allkeys-lru: ඉඩ හැදුණා”), app එක fail වුණ cache write එකක් warning එකක් විදිහට ගන්නවා (“set fail? log, දිගටම”). Kai ගේ page එක load වෙනවා (“page එක load වුණා ✓”).",
    {
      body: [
        p(
          "දැන් walk-in එකට rule එකක් තියෙනවා: වැඩිම කාලයක් කවුරුත් අල්ලපු නැති box එක එළියට දාන්න. කෝකියාටත් rule එකක් තියෙනවා: walk-in එක කවදා හරි “ඉඩ නැහැ” කිව්වොත්, කොහොමත් soup එක දෙන්න.",
        ),
      ],
      example: [p("ඉඩ හදන්න පරණම ලියුම් file කරලා අයින් කරන in-tray එකක්.")],
    },
    {
      body: [
        list(
          ["Pure cache එකකට allkeys-lru පාවිච්චි කරන්න", "ඒක හොඳ default එකක් (Redis docs)."],
          [
            "Cache writes optional කරන්න",
            "error එක catch කරලා, log කරලා, data ටික දෙන්න, මොකද cache එකට උදව් කරන්න බැරි වුණත් app එක දිගටම වැඩ කරන්න ඕනේ (Azure; general).",
          ],
        ),
      ],
      example: [code("text", "Fail වෙන්න පුළුවන් cache write එකක්", exampleCode.makeRoom)],
    },
  ),

  // ----- Scenario: Cache එක down වුණා -----------------------------------------------------------------
  "everyone-waits": step(
    "හැමෝම cache එකට බලන් ඉන්නවා",
    "Shared cache එක උත්තර දෙන එක නවත්තනවා (“උත්තර දෙන්නේ නැහැ ✗”). හැම request එකක්ම ඒකට බලන් ඉන්නවා (“5 s ඉඳලා fail වෙනවා”), pages fail වෙනවා (“page එක time out ✗”). Database එක හොඳින්, ඒත් කවුරුත් ඒකෙන් අහන්නේ නැහැ (“වැඩ, ඒත් අහන්නේ නැහැ”).",
    {
      body: [
        p(
          "Walk-in fridge එකේ දොර හිරවෙලා. හැම කෝකියෙක්ම දොර ළඟ බලන් ඉන්නවා. Storeroom එක ඇරලා, කෑමෙන් පිරිලා, ඒත් කවුරුත් එතනට යන්නේ නැහැ, මොකද rule එක කියන්නේ “හැම වෙලේම මුලින්ම walk-in එක බලන්න” කියලා. කාටවත් කෑම ලැබෙන්නේ නැහැ.",
        ),
      ],
      example: [p("ඔයා ළඟ සල්ලි තිබුණත්, card machine එක down නිසා මුකුත් විකුණන්නේ නැති කඩයක්.")],
    },
    {
      body: [
        list(
          [
            "Cache එක critical dependency එකක් වෙලා",
            "Azure කියන විදිහට app එක “should be able to continue functioning if the shared cache is unavailable” (Azure).",
          ],
          [
            "node-redis 6.4 default විදිහට කරන දේ",
            "ඒකේ docs වලට අනුව, connection එක down වෙලා තියෙනකොට commands memory එකේ queue වෙනවා, හැම එකක්ම 5 s කින් fail වෙනවා (commandOptions.timeout). දැනටමත් යවපු command එකකට time limit එකක් නැහැ: ඒක reply එක එනකම් බලන් ඉන්නවා (node-redis docs).",
          ],
          [
            "Error listener එකක් නැත්නම්",
            "connection error එකක් throw වෙනවා, Node.js process එක exit වෙනවා (node-redis docs).",
          ],
        ),
      ],
      example: [code("text", "බලන් ඉන්න read එකක්", exampleCode.everyoneWaits)],
    },
  ),

  "short-wait": step(
    "පොඩි වෙලාවක් බලලා, ඊට පස්සේ database එක",
    "App එක දැන් cache එකට පොඩි වෙලාවක් දෙනවා, queue එකක් නැහැ (“cache: 50 ms, පස්සේ DB”). Cache එක තාමත් down, ඉතින් database එක reads වලට උත්තර දෙනවා (“හැම read එකම මෙතනින්”). Pages load වෙනවා, ටිකක් හෙමින් (“page ✓, ටිකක් හෙමින්”).",
    {
      body: [
        p(
          "දැන් rule එක: walk-in දොර එක පාරක් ඉක්මනට try කරන්න. හිරවෙලාද? Storeroom එකට යන්න. ඒක දිග ගමනක්, ඒත් හැමෝටම soup එක ලැබෙනවා.",
        ),
      ],
      example: [p("Card machine එක down වුණාම සල්ලි වලින් ගෙවන එක.")],
    },
    {
      body: [
        list(
          [
            "Cache error එකක් miss එකක් වගේ ගන්න",
            "cache calls වලට පොඩි timeout එකක් දීලා, error එක catch කරලා, database එක කියවන්න (Azure; general).",
          ],
          [
            "Down වෙලා තියෙනකොට queue කරන්න එපා",
            "disableOfflineQueue: true දැම්මම commands ඒ වෙනුවට එකපාරටම fail වෙනවා (node-redis docs).",
          ],
          [
            "හෙමින් එන replies වලටත් timeout දාන්න",
            "timeout එක තනියම වැඩ කරන්නේ තාම යවලා නැති commands වලට විතරයි. rejectInFlight: true (තාමත් experimental) දැම්මම, reply එක එනකම් ඉන්න වෙලාවටත් ඒක වැඩ කරනවා (node-redis docs).",
          ],
          [
            "Circuit breaker එකක්",
            "failures කීපයකට පස්සේ ටික වෙලාවකට cache එක try කරන එක නවත්තනවා (Azure; Circuit Breaker බලන්න).",
          ],
          [
            "Database එක ගැන අවධානෙන් ඉන්න",
            "cache එක down වෙලා තියෙනකොට, හැම read එකක්ම ඒකට එනවා (Azure).",
          ],
        ),
      ],
      example: [code("text", "පොඩි wait එකක්, ඊට පස්සේ miss එකක්", exampleCode.shortWait)],
    },
  ),
};
