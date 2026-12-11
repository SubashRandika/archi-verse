import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Distributed Caching module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical
 * terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/distributed-caching.md (approved 2026-12-11).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: Fridge එක බෙදන එක --------------------------------------------------------------
  "not-enough": step(
    "එක fridge එකක් මදි",
    "හැම read එකක්ම යන්නේ එක cache server එකකට, ඒකට දරාගන්න බැහැ (“පිරිලා, busy”). ඊට පස්සේ keys ටික servers තුනකට බෙදනවා (“keys වලින් 1/3”, “තව 1/3ක්”, “අන්තිම 1/3”).",
    {
      body: [
        p(
          "Restaurant එක ප්‍රසිද්ධ වුණා! තියෙන එකම ලොකු walk-in fridge එක පිරිලා, දොර ළඟ කෝකියන්ගේ queue එකක්. ඉතින් restaurant එක තව දෙකක් හදනවා. දැන් fridges තුනයි, එක එක fridge එකේ boxes වලින් කොටසක්. ඉඩත් වැඩියි, දොරවල් එකක් වෙනුවට තුනක්.",
        ),
      ],
      example: [p("Queue එක දිග වැඩි වුණාම තව checkouts අරින supermarket එකක්.")],
    },
    {
      body: [
        list(
          [
            "එක server එකකට දේවල් තුනක් ඉවර වෙනවා",
            "memory, උත්තර දෙන්න පුළුවන් traffic ප්‍රමාණය, ඒ වගේම වාසනාව. ඒක single point of failure එකක් (general).",
          ],
          [
            "Distributed cache එකක්",
            "keys ටික servers කීපයකට බෙදනවා. හැම key එකක්ම ඒවායින් එකක ඉන්නවා, ඒකට sharding කියනවා (Redis docs). වැඩි විස්තර Sharding එකේ.",
          ],
          [
            "ඒක එකතු වෙනවා",
            "servers N ක් තියෙන Redis Cluster එකක් එක server එකක් වගේ “multiplied by N” වැඩ කරයි කියලා බලාපොරොත්තු වෙන්න පුළුවන් (Redis Cluster spec).",
          ],
          [
            "ලොකු server එකක් ටික කාලෙකට උදව් වෙනවා",
            "තාමත් එක server එකයි, දවසක ලොකුම එකත් මදි වෙනවා (general).",
          ],
        ),
      ],
      example: [code("text", "එකකට ලොකු වැඩියි", exampleCode.notEnough)],
    },
  ),

  "which-one": step(
    "මොන fridge එකද?",
    "Kai Kettle එක ඉල්ලනවා. App server එක key එකට පොඩි ගණනක් හදලා (“hash(product:42) → C”) කෙලින්ම Cache C එකට යනවා (“Kettle එක: HIT”). තව page එකකට Toaster එක ඕනේ, ඒ ගණනම වෙන තැනක් පෙන්නනවා (“Toaster එක: HIT”).",
    {
      body: [
        p(
          "Fridges තුනයි! කෝකියෙක් දන්නේ කොහොමද කොයි එකද අරින්නේ කියලා? රහස් rule එකක් තියෙනවා: label එකේ අකුරු වලින් පොඩි ගණනක් හදන්න. “Kettle” වලට ගණන හැම වෙලේම එන්නේ fridge C. හැම කෝකියෙක්ම rule එක දන්නවා, ඉතින් කවුරුත් අහන්න ඕනේ නැහැ, තුනම බලන්නත් ඕනේ නැහැ.",
        ),
      ],
      example: [
        p(
          "ඔයාගේ නමේ මුල් අකුරෙන් දෙන ඉස්කෝලේ lockers. ඔයාගේ නම දන්න ඕනෑම කෙනෙක්ට ඔයාගේ locker එක හොයාගන්න පුළුවන්.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Hash function එකක්",
            "key එකක් ඉලක්කමකට හරවනවා, එකම key එකට හැම වෙලේම එකම ඉලක්කම (general).",
          ],
          ["සරලම rule එක", "hash(key) mod n, මෙතන n කියන්නේ servers ගාණ (AWS)."],
          [
            "කවුරුත් list එකක් තියාගන්නේ නැහැ",
            "හැම app server එකක්ම එකම ගණන හදලා එකම උත්තරය ගන්නවා (general). මේ scene එකේ app server එකක් විතරක් ඇඳලා තියෙන්නේ ඒකයි.",
          ],
          [
            "Memcached වල තියෙන්නේ මෙච්චරයි",
            "server එක තෝරන්නේ client එක, servers “are unaware of each other” (Memcached docs).",
          ],
          [
            "Keys සමානව බෙදෙනවා",
            "servers තුනකට product keys 100,000ක් බෙදුණේ 33.3%, 33.4% සහ 33.3% විදිහට (Redis ගේම hash එකෙන් try කරලා බැලුවා).",
          ],
        ),
      ],
      example: [code("text", "Server එකක් තෝරන එක", exampleCode.whichOne)],
    },
  ),

  "adding-one": step(
    "තව fridge එකක් එකතු කරන එක",
    "Sale එක ළඟයි, ඉතින් හතරවෙනි server එකක් එනවා (“අලුත්, හිස්”). සරල rule එකත් එක්ක, හැම key එකක්ම වගේ දැන් අයිති වෙන තැනකට (“% 4: keys 75% මාරුයි”), misses ඔක්කොම database එකට (“misses ගොඩක්!”). හොඳ rule එකක් මාරු කරන්නේ ඕනේම ටික විතරයි (“මේක හොඳයි: 25% විතරයි”, “1/4ක් ගන්නවා”).",
    {
      body: [
        p(
          "Restaurant එක හතරවෙනි fridge එකක් ගන්නවා. ඒත් දැන් රහස් ගණන හැමදේකටම වගේ වෙනස් උත්තරයක් දෙනවා! කෝකියෝ soup එකට fridge A අරිනවා, ඒක එතන නැහැ, ආයෙත් storeroom එකට දුවනවා. මහා අවුලක්. හොඳ rule එකක්: අලුත් fridge එක අනිත් හැම එකකින්ම boxes ටිකක් ගන්නවා, අනිත් ඔක්කොම තිබ්බ තැනම.",
        ),
      ],
      example: [
        p(
          "පන්තියට අලුත් ළමයෙක් ආවම, හැමෝටම තැන් මාරු කරන්න කියන්නේ නැහැ. කීප දෙනෙක් පොඩ්ඩක් එහා මෙහා වෙනවා, එච්චරයි.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "n වෙනස් වුණාම hash(key) mod n කැඩෙනවා",
            "keys වලින් (n − 1)/n ක් මාරු වෙනවා, ඉතින් servers තුනේ ඉඳන් හතරට යනකොට 75%ක් (AWS). අපිට ආවෙත් 75.0% (try කරලා බැලුවා).",
          ],
          [
            "ඒක රිදෙන්නේ නරකම වෙලාවට",
            "servers එකතු කරන්නේ busy නිසා, ඉතින් misses වැටෙන්නේ “which is already overloaded” database එකකට (AWS).",
          ],
          [
            "Consistent hashing",
            "මාරු කරන්නේ keys වලින් 1/n ක් විතර (AWS). Servers සහ keys රවුමක ඉන්නවා, හැම key එකක්ම අයිති ඊළඟට තියෙන server එකට, ඉතින් අලුත් server එකක් keys ගන්නේ අල්ලපු ඒවායින් විතරයි (general). 24.5%ක් මාරු වුණා, ඔක්කොම Cache D එකට (try කරලා බැලුවා).",
          ],
          [
            "ඔයාගේ client එක බලන්න",
            "Memcached වලට AWS consistent hashing නිර්දේශ කරනවා, සමහර clients වල ඒක default විදිහට off (AWS).",
          ],
        ),
      ],
      example: [code("text", "Keys කීයක් මාරු වෙනවද", exampleCode.addingOne)],
    },
  ),

  // ----- පරිච්ඡේදය 2: Redis Cluster එක ඒක කරන විදිහ --------------------------------------------------
  slots: step(
    "Slots 16,384ක්",
    "ආයෙත් servers තුනට, මේ පාර Redis Cluster එකක් විදිහට. එක එකාට අංක දාපු slots range එකක් අයිතියි (“slots 0–5460”, “slots 5461–10922”, “slots 10923–16383”). App server එක Kettle එකේ slot එක හොයාගෙන (“product:42 → slot 12456”), ඒක Cache C එකේ කියලා map එකෙන් බලලා, එතනින් අහනවා.",
    {
      body: [
        p(
          "දැන් හිතන්න අංක දාපු පුංචි racks 16,384ක් fridges අතරේ බෙදලා කියලා. Label එකේ ගණනෙන් rack අංකයක් එනවා, ඒක කවදාවත් වෙනස් වෙන්නේ නැහැ: Kettle එක හැම වෙලේම rack 12456. කොයි fridge එකේ කොයි racks ද කියලා බිත්තියේ chart එකක තියෙනවා. අලුත් fridge එකක් ආවම, racks ටිකක් එහාට ගෙනිහින් chart එක හදනවා.",
        ),
      ],
      example: [
        p("ගෙවල් අංකයි තැපැල් van එකයි. ඔයාගේ පාර වෙන van එකකට දුන්නත්, ඔයාගේ ගෙදර අංකය වෙනස් වෙන්නේ නැහැ."),
      ],
    },
    {
      body: [
        list(
          [
            "පියවර එකක් වෙනුවට දෙකක්",
            "key → slot කවදාවත් වෙනස් වෙන්නේ නැහැ, slot → server වෙනස් වෙන්න පුළුවන්. Server එකක් එකතු කළාම slots ටිකක් ඒකට යනවා, downtime එකක් නැතුව (Redis docs).",
          ],
          [
            "ගණන",
            "CRC16(key) mod 16384 (Redis Cluster spec). ඒක consistent hashing නෙවෙයි, “but a different form of sharding” (Redis docs).",
          ],
          [
            "Map එක තියාගන්නේ client එක",
            "කොයි server එකේ කොයි slots ද කියලා ඒක දන්නවා, ඉතින් සාමාන්‍යයෙන් පළවෙනි පාරම හරි එකෙන් අහනවා. මැද proxy එකක් නැහැ (Redis Cluster spec).",
          ],
          [
            "ඇත්ත slots",
            "42 තියෙන්නේ 12456 එකේ, 43 8329 එකේ, 44 4206 එකේ, ඉතින් මේ තුන ඉන්නේ servers තුනක (try කරලා බැලුවා). Step 6 එකට ඒක ඕනේ.",
          ],
        ),
      ],
      example: [code("text", "Key එකේ ඉඳන් server එකට", exampleCode.slots)],
    },
  ),

  "wrong-one": step(
    "වැරදි එකෙන් අහන එක",
    "Cache B එකේ slots ටිකක් Cache D එකට යනවා, Mug එකේ slot එකත් ඒ අතරේ (“slot 8329 දැන් මෙතන”). App server එකේ map එක පරණයි, ඉතින් ඒක Cache B එකෙන් අහනවා, Cache B පාර පෙන්නනවා (“MOVED 8329 → D”). App server එක map එක හදාගෙන (“map එක update කළා”) Cache D එකෙන් අහනවා (“Mug එක: HIT”).",
    {
      body: [
        p(
          "කෝකියෙක් Mug එකේ box එකට fridge B අරිනවා. “දැන් මෙතන නැහැ,” rack එකේ note එකක් තියෙනවා. “Rack 8329 fridge D එකට ගියා!” කෝකියා fridge D එකට ගිහින්, තමන්ගේ chart එකත් හදාගන්නවා, ඉතින් ඊළඟ පාර කෙලින්ම එතනට.",
        ),
      ],
      example: [p("“අපි අංක 12ට ගියා!” කියලා කඩේ දොරේ ගහපු board එකක්.")],
    },
    {
      body: [
        list(
          [
            "MOVED කියන්නේ පාර පෙන්නන board එකක්",
            "server එක ඔයා වෙනුවෙන් key එක ගේන්නේ නැහැ. Slot එකයි හරි server එකයි කියනවා, client එක ආයෙත් අහනවා (Redis Cluster spec).",
          ],
          [
            "ඊට පස්සේ client එක මුළු map එකම අලුත් කරනවා",
            "සාමාන්‍යයෙන් slots කීපයක් එකපාර මාරු වෙලා (Redis Cluster spec).",
          ],
          [
            "node-redis ඔයා වෙනුවෙන් මේක කරනවා",
            "createCluster එක rootNodes කීපයකින් හැම server එකක්ම හොයාගන්නවා, redirects 16ක් වෙනකම් යනවා (node-redis docs).",
          ],
          [
            "මුකුත් නැති වෙන්නේ නැහැ",
            "slot එකක් මාරු වෙනකොට ඒකේ keys ත් යනවා. Slot එක තාම යන ගමන් නම්, server එක ASK කියන්න පුළුවන්, ඒ කියන්නේ “මේ පාර විතරක් එතනින් අහන්න” (Redis Cluster spec).",
          ],
        ),
      ],
      example: [code("text", "මුළු cluster එකටම client එකක්", exampleCode.wrongOne)],
    },
  ),

  together: step(
    "එකට ඉන්න ඕනේ keys",
    "Page එකකට products තුනක් ඕනේ, ඉතින් app server එක තුනම එකපාර ඉල්ලනවා (“MGET 42, 43, 44”). ඒවා ඉන්නේ servers තුනක, ඉතින් Cache C ප්‍රතික්ෂේප කරනවා (“CROSSSLOT ✗”). වෙන වෙනම requests තුනක් එකපාර යැව්වම හරියනවා (“GET 3ක් එකපාර”). එකම tag එක තියෙන keys නම් එකට ඉන්නවා (“{42}: slot එකයි ✓”).",
    {
      body: [
        p(
          "කෝකියෙක්ට Kettle, Mug, Toaster boxes තුනම එක ගමනින් ඕනේ. ඒත් ඒවා fridges තුනක, ඉතින් එක fridge එකකට එක ගමනක් ගියාට වැඩක් නැහැ! ඒ වෙනුවට helpers තුන්දෙනෙක් එකපාර යනවා. ඒ වගේම හැම වෙලේම එකට යන දේවල් වලට, වළඳකුයි පියනයි වගේ, දෙකේම එකම sticker එක ගහනවා, ඉතින් ඒවා හැම වෙලේම එකම fridge එකේ.",
        ),
      ],
      example: [
        p("සපත්තු, පාන්, මුද්දර තුනම එක කඩේකින් ඉල්ලන එක. බැහැ, ඒත් යාළුවෝ තුන්දෙනෙක්ට එක එක කඩේට යන්න පුළුවන්."),
      ],
    },
    {
      body: [
        list(
          [
            "එක command එකකට එක slot එකයි",
            "keys තියෙන්නේ වෙනස් slots වල නම්, Redis දෙන උත්තරය “CROSSSLOT Keys in request don’t hash to the same slot” (Redis source). node-redis MGET එකක් යවන්නේ ඒකේ පළවෙනි key එකේ server එකට (node-redis docs).",
          ],
          [
            "සම්බන්ධයක් නැති keys වලට",
            "එකකට GET එකක් ගානේ, ඔක්කොම එකපාර යවන්න. එක trip එකක් තරම් වෙලාවක් තමයි යන්නේ (general).",
          ],
          [
            "Hash tags සම්බන්ධ keys එකට තියාගන්නවා",
            "key එකේ {…} තියෙනවා නම්, hash කරන්නේ ඒ කොටස විතරයි (Redis Cluster spec). product:{42}:info සහ product:{42}:reviews දෙකම slot 8000 එකේ (try කරලා බැලුවා).",
          ],
          [
            "හැමදේටම එකම tag එක ගහන්න එපා",
            "ඔක්කොම එක server එකකට යනවා, එතකොට බෙදපු එකේ තේරුමක් නැහැ (general).",
          ],
        ),
      ],
      example: [code("text", "Keys ගොඩක් එකපාර", exampleCode.together)],
    },
  ),

  // ----- පරිච්ඡේදය 3: Fridge එකක් කැඩුණාම -------------------------------------------------------------
  "spare-copy": step(
    "අමතර copy එකක්",
    "Replica එකක් Cache C එකේ හැමදේකම copy එකක් තියාගන්නවා (“Cache C copy කරනවා”). Cache C නවතිනවා (“නැවතුණා ✗”). අනිත් servers ඒක නැහැ කියලා එකඟ වෙනවා (“C නැහැ: එකඟයි”), replica එක භාරගන්නවා (“දැන් භාරගත්තා ✓”). Kai ගේ Kettle එක එන්නේ එතනින්.",
    {
      body: [
        p(
          "Fridge C ළඟ අමතර fridge එකක් තියෙනවා, helper කෙනෙක් C එකේ හැම box එකක්ම ඒකට copy කරනවා. දවසක් fridge C කැඩෙනවා! අනිත් fridges ඡන්දයක් තියනවා: “C ඇත්තටම කැඩිලද?” “ඔව්!” ඉතින් අමතර එක භාරගන්නවා, කෝකියන්ට දැනෙන්නෙවත් නැහැ.",
        ),
      ],
      example: [
        p("නාට්‍යයක හැම line එකක්ම පාඩම් කරගෙන ඉන්න, නළුවා අසනීප වුණාම වේදිකාවට යන understudy කෙනෙක්."),
      ],
    },
    {
      body: [
        list(
          [
            "Replica එකක්",
            "ඒකේ primary එක හැම වෙලේම copy කරනවා. Redis docs වල primary එකට කියන්නේ “master” කියලා (Redis docs).",
          ],
          [
            "Failover",
            "primaries වලින් වැඩි ගාණකට node timeout එක (default තත්පර 15) යනකම් එකකට කතා කරන්න බැරි වුණොත්, ඒකේ replica එකක් තෝරගෙන මාරු කරනවා, සාමාන්‍යයෙන් තව තත්පරයකින් දෙකකින් (redis.conf; Redis Cluster spec).",
          ],
          [
            "ඒ වෙනකම් ඒ keys කියවන්න බැහැ",
            "default විදිහට අනිත් servers ත් පොඩි වෙලාවකට ප්‍රතික්ෂේප කරන්න පුළුවන් (redis.conf; “අමතර fridge එකක් නැහැ” scenario එක). ඕනෑම cache failure එකක් වගේ ගන්න, database එකට fallback එකක් එක්ක (In-Memory Caching).",
          ],
          [
            "ඒකට ඡන්දයක් ඕනේ",
            "අඩුම ගානේ primaries තුනක් ඕනේ. Redis නිර්දේශ කරන්නේ servers හයක්, primaries තුනයි එකකට replica එක ගානෙයි (Redis docs).",
          ],
          [
            "Redis Cluster නැතුව",
            "Redis Sentinel ඒ වැඩේම කරනවා (Redis docs). වැඩි විස්තර Replication එකේ.",
          ],
        ),
      ],
      example: [code("text", "Primaries තුනයි, replicas තුනයි", exampleCode.spareCopy)],
    },
  ),

  "still-lose": step(
    "තාමත් නැති වෙන්න පුළුවන් දේ",
    "Sale එක පටන් ගන්නවා. App server එක අලුත් price එක ලියනවා (“price = 80”), පරණ copy එක delete කරනවා (“DEL: OK”). ඊට පස්සේ replica එකට ඒක දැනගන්න කලින් Cache C නවතිනවා (“නැවතුණා ✗”). Replica එක පරණ copy එකත් එක්ක භාරගන්නවා (“තාම 100”), Kai ට පේන්නෙත් ඒක (“100, TTL ඉවර වෙනකම්”).",
    {
      body: [
        p(
          "කෝකියෙක් fridge C එකේ පරණ soup එක විසි කරනවා. ඒත් helper ට අමතර fridge එකෙනුත් ඒක විසි කරන්න කලින් fridge C කැඩෙනවා! අමතර එක භාරගන්නවා, ඒකේ තාමත් පරණ soup එක. වාසනාවට හැම box එකකම “use by” sticker එකක් තියෙනවා, ඉතින් පරණ soup එක වැඩි වෙලා තියෙන්නේ නැහැ.",
        ),
      ],
      example: [
        p("Whiteboard එකේ වැරැද්දක් හදන්න පොඩ්ඩකට කලින් photo එකක් ගන්න එක. ඔයාගේ photo එකේ තාමත් වැරැද්ද."),
      ],
    },
    {
      body: [
        list(
          [
            "Copy කරන්නේ පස්සේ",
            "primary එක මුලින් OK කියනවා, ඊට පස්සේ replicas වලට කියනවා. මැදදී crash වුණොත්, confirm කරපු වෙනසත් නැති වෙනවා (Redis docs).",
          ],
          [
            "Cache එකකට නම් සාමාන්‍යයෙන් කමක් නැහැ",
            "ඇත්ත data database එකේ, පරණ copy එකක් තියෙන කාලේ lifetime එකෙන් සීමා වෙනවා (general). ඉතින් හැම වෙලේම lifetime එකක් දාන්න.",
          ],
          [
            "WAIT",
            "replicas confirm කරනකම් ඉන්න නිසා, නැති වෙන්න තියෙන ඉඩ අඩු වෙනවා. සම්පූර්ණයෙන්ම නවතින්නේ නැහැ (Redis docs).",
          ],
          [
            "Network split එකකිනුත් වෙනස්කම් නැති වෙන්න පුළුවන්",
            "අනිත් ඒවායින් වෙන් වුණ primary එකක් node timeout එක වෙනකම් OK කියන්න පුළුවන් (Redis Cluster spec). වැඩි විස්තර CAP Theorem සහ Eventual Consistency වල.",
          ],
        ),
      ],
      example: [code("text", "Confirm කළා, ඒත් නැති වුණා", exampleCode.stillLose)],
    },
  ),

  // ----- Scenario: Hot key එක ------------------------------------------------------------------------
  "one-key-rush": step(
    "හැමෝටම ඕනේ Kettle එක",
    "Kettle එක TV එකේ, හැම request එකක්ම එකම key එකට (“Kettle එක TV එකේ!”). ඔක්කොම යන්නේ Cache C එකට (“ඔක්කොම product:42 ට”), අනිත් servers වලට කරන්න දෙයක් නැහැ (“වැඩ නැහැ”, “මෙතනත් වැඩ නැහැ”).",
    {
      body: [
        p(
          "එකපාරටම හැමෝටම Kettle soup ඕනේ. Fridges හතරක් තියෙනවා, ඒත් Kettle box එක තියෙන්නේ fridge C එකේ විතරයි! ඉතින් C ළඟ මහා queue එකක්, අනිත් ඒවා ළඟ කවුරුත් නැහැ. පස්වෙනි fridge එකක් ගත්තත් කිසිම වැඩක් නැහැ.",
        ),
      ],
      example: [p("Rides දහයක් තියෙන theme park එකක, හැමෝම අලුත් එකට queue එකේ.")],
    },
    {
      body: [
        list(
          ["එක key එකක් ඉන්නේ එක server එකක", "ඒකේ traffic ඔක්කොම යන්නේ එතනට (Redis Cluster spec)."],
          ["Servers එකතු කළාට වැඩක් නැහැ", "keys බෙදුවට එක key එකක් බෙදන්න බැහැ (general)."],
          [
            "අඳුරගන්නේ කොහොමද",
            "Redis 8.6 සහ පස්සේ ඒවායේ HOTKEYS තියෙනවා, ඒක CPU time සහ network use අනුව keys track කරනවා (Redis docs). ඕනෑම version එකක, නිකන් ඉන්න servers ළඟ එක busy server එකක් ඉන්නවා නම් ඒක ඉඟියක් (general).",
          ],
        ),
      ],
      example: [code("text", "එක key එකයි, එක server එකයි", exampleCode.oneKeyRush)],
    },
  ),

  "share-rush": step(
    "Rush එක බෙදාගන්න",
    "හැම app server එකක්ම දැන් Kettle එකේ තමන්ගේම copy එකක් තත්පරයකට තියාගන්නවා (“තමන්ගේ copy, 1 s ට”), ඉතින් Cache C එකෙන් අහන්නේ කලාතුරකින් (“ආයෙ නිදහස් ✓”). ඒකේ replica එකටත් reads ටිකකට උත්තර දෙන්න පුළුවන් (“reads වලටත් උත්තර”).",
    {
      body: [
        p(
          "හැම කෝකියෙක්ම දැන් තමන්ගේ station එකේ Kettle soup පොඩි pot එකක් තියාගන්නවා. Fridge C එකට යන්නේ pot එක හිස් වුණාම විතරයි, ඉතින් queue එක නැති වෙනවා. අමතර fridge එකේ දොරත් අරිනවා.",
        ),
      ],
      example: [p("හැමෝම එක පොතක් වටේ එකතු වෙනවා වෙනුවට, page එකේ copies බෙදන teacher කෙනෙක්.")],
    },
    {
      body: [
        list(
          [
            "පුංචි local cache එකක්",
            "හැම app එකකම, මුලින්ම බලන, තත්පරයක විතර lifetime එකක් එක්ක (Azure; general). ඒක Application Cache එකේ පොඩි fridge එකමයි, ආයෙත් ආවා.",
          ],
          [
            "Replicas වලින් කියවන්න",
            "useReplicas: true දැම්මම reads replicas වලටත් බෙදෙනවා (node-redis docs), ටිකක් පරණ data කමක් නැත්නම් (Redis Cluster spec).",
          ],
          [
            "නැත්නම් copies කීපයක් තියාගන්න",
            "වෙනස් keys යටතේ, එකක් random විදිහට කියවන්න. product:42:1, :2 සහ :3 යන්නේ Caches C, A සහ B වලට (try කරලා බැලුවා). වෙනසක් වුණාම හැම copy එකක්ම delete කරන්න ඕනේ (general).",
          ],
        ),
      ],
      example: [code("text", "බෙදාගන්න විදි දෙකක්", exampleCode.shareRush)],
    },
  ),

  // ----- Scenario: අමතර fridge එකක් නැහැ --------------------------------------------------------------
  "all-stop": step(
    "එකක් කැඩුණාම ඔක්කොම නවතිනවා",
    "මේ cluster එක හැදුවේ replicas නැතුව. Cache C නවතිනවා (“නැවතුණා, replica නැහැ”). App server එක Cache A එකෙන් Toaster එක ඉල්ලනවා, ඒක තාම එතන, ඒත් Cache A ප්‍රතික්ෂේප කරනවා (“CLUSTERDOWN ✗”). Cache B ත් එහෙමයි (“CLUSTERDOWN මෙතනත් ✗”), Kai ගේ page එක fail වෙනවා (“page එක fail ✗”).",
    {
      body: [
        p(
          "Fridge C කැඩෙනවා, අමතර එකක් නැහැ. ඊට පස්සේ පිස්සු වැඩක් වෙනවා: fridges A යි B යි තමන්ගේ දොරවලුත් lock කරනවා! “අපෙන් එකෙක් කැඩුණා නම්, කාටවත් මුකුත් නැහැ!” Toaster box එක එතනමයි, ඒත් කාටවත් ගන්න බැහැ.",
        ),
      ],
      example: [p("පරණ වෙසක් bulb string එකක එක bulb එකක් පිච්චුණාම, මුළු string එකම නිවෙනවා.")],
    },
    {
      body: [
        list(
          [
            "Default එක ඒකයි",
            "එක slot එකකටවත් server එකක් නැත්නම්, මුළු Redis Cluster එකම queries ගන්න එක නවත්තනවා (redis.conf, cluster-require-full-coverage yes). Error එක “CLUSTERDOWN The cluster is down” (Redis source).",
          ],
          [
            "Database එකකට ඒක තේරුමක් තියෙනවා",
            "බාගෙට උත්තරයක් දෙනවාට වඩා නොදී ඉන්න එක හොඳ වෙන්න පුළුවන්. Cache එකකට නම් ඒක සැරයි (general).",
          ],
          [
            "Memcached වෙනස්",
            "ඒකේ servers එකිනෙකා ගැන දන්නේ නැහැ, ඉතින් ඉතුරු ඒවා දිගටම වැඩ (Memcached docs; general).",
          ],
        ),
      ],
      example: [code("text", "හරි server එක, ඒත් error එකක්", exampleCode.allStop)],
    },
  ),

  "keep-going": step(
    "ඉතුරු ඒවායින් දිගටම යන්න",
    "Setting එක වෙනස් කරනවා, ඉතින් අනිත් servers දිගටම උත්තර දෙනවා (“තාම උත්තර දෙනවා ✓”, “මෙතනත් ✓”). Cache C එකේ keys විතරයි database එකට යන්නේ (“reads වලින් 1/3”). Kai ගේ page එක load වෙනවා (“page එක load වුණා ✓”).",
    {
      body: [
        p(
          "අලුත් rule එකක්: එක fridge එකක් කැඩුණොත්, අනිත් ඒවා ඇරලා තියෙනවා. C එකේ තිබ්බ boxes වලට කෝකියෝ storeroom එකට යනවා. සමහර soups හෙමින්, ඒත් හැමෝටම කෑම ලැබෙනවා.",
        ),
      ],
      example: [p("එක bulb එකක් පිච්චුණත් ඉතුරු ඔක්කොම පත්තු වෙන අලුත් bulb strings.")],
    },
    {
      body: [
        list(
          ["cluster-require-full-coverage no", "servers තියෙන slots දිගටම වැඩ කරනවා (redis.conf)."],
          [
            "නැත්නම් reads වලට විතරක්",
            "cluster-allow-reads-when-down yes, redis.conf එකේ ඒකට cache එකක් උදාහරණයක් විදිහට දෙනවා (redis.conf).",
          ],
          [
            "App එකේ error එක miss එකක් වගේ ගන්න",
            "ඒ වෙනුවට database එක කියවන්න (Azure; In-Memory Caching). Cache C එකේ keys වලින් 33.3%ක් තිබ්බා, ඉතින් database එකට ඒ කොටස දරාගන්න පුළුවන් වෙන්න ඕනේ (try කරලා බැලුවා).",
          ],
          ["ඊටත් හොඳයි, replicas දාන්න", "එතකොට මෙතනට එන්නේ කලාතුරකින් (Redis docs)."],
        ),
      ],
      example: [code("text", "පුළුවන් ටික දෙන්න", exampleCode.keepGoing)],
    },
  ),
};
