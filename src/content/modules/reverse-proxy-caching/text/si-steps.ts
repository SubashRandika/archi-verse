import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Reverse Proxy Caching module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical
 * terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/reverse-proxy-caching.md (approved 2026-12-09).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: ඔයාගේ servers ඉස්සරහින් ---------------------------------------------------
  "a-counter": step(
    "කුස්සිය ඉස්සරහ counter එකක්",
    "Kai shop එක අරිනවා. එයාගේ request එක එක public address එකකට යනවා (“shop එකට එක address එකයි”), proxy එක ඒක app server එකකට දෙනවා, ඒක Kettle එකේ page එක හදනවා (“page එක හදනවා: 300 ms”). Mia එකම page එක අරිනවා; proxy එක මාරුවෙන් මාරුවට යවනවා (“app 1, ඊට පස්සේ 2 ට”), App server 2 ඒක ආයෙත් මුල ඉඳන් හදනවා (“ආයෙත්: 300 ms”). Cache එක තාම හිස් (“තාම හිස්”).",
    {
      body: [
        p(
          "Restaurant එකකදී ඔයා කුස්සියට යන්නේ නැහැ. ඔයා counter එකේ ඉන්න කෙනාත් එක්ක කතා කරනවා. එයා ඔයාගේ order එක කෝකියෙක්ට අරන් ගිහින් කෑම ආපහු ගේනවා. දැනට හැම soup bowl එකක්ම අලුතෙන්ම උයනවා, දහ දෙනෙක් එකම soup එක order කළත්.",
        ),
      ],
      example: [
        p("ලොකු office එකක reception desk එක: ඔයාට ඕනේ කෙනා ඉන්නේ මොන කාමරේද කියලා දැනගන්න ඕනෙම නැහැ."),
      ],
    },
    {
      body: [
        list(
          [
            "Reverse proxy එකක්",
            "ඒක ඔයාගේ servers ඉස්සරහින් ඉන්නවා. Clients කතා කරන්නේ ඒකත් එක්ක විතරයි, ඒක හැම request එකක්ම app server එකකට යවනවා (nginx ගේ proxy_pass). Forward proxy එකක් අනිත් පැත්තට, clients ඉස්සරහින් (general).",
          ],
          [
            "ඒකේ අනිත් වැඩ",
            "TLS ඉවර කරන එක, servers අතර requests බෙදන එක (nginx upstream එකක default විදිහට round robin), compress කරන එක, cache කරන එක (general; බර බෙදන එක Load Balancing).",
          ],
          [
            "CDN එකක් නෙවෙයි",
            "ඒක ඔයාගේ, ඔයාගේ data center එකේ, ඔයාගේ servers ළඟ. CDN එකක් users ළඟ, තැන් ගොඩක (CDN Caching).",
          ],
          [
            "Try කරලා බැලුවා",
            "එකම address එකට requests දෙකක් app 1 ට ඊට පස්සේ app 2 ට ගියා (nginx 1.30.8).",
          ],
        ),
      ],
      example: [code("text", "එක address එකක්, app servers දෙකක්", exampleCode.aCounter)],
    },
  ),

  "miss-stored-hit": step(
    "MISS, තියාගත්තා, HIT",
    "Shop එක caching on කරනවා. Kai Kettle එකේ data ඉල්ලනවා; proxy එක ඒක key එකක් යටතේ තියනවා (“key: scheme+host+URI”), තමන්ගේ cache එක බලනවා (“MISS · තාම තියාගෙන නැහැ”). App server 1 max-age=60 එක්ක උත්තර දෙනවා, proxy එක copy එකක් තියාගන්නවා (“තත්පර 60 තියාගත්තා”, “X-Cache-Status: MISS”). Mia එකම දේ ඉල්ලනවා; proxy එක තමන්ගේ cache එකෙන් උත්තර දෙනවා (“X-Cache-Status: HIT”), කිසිම app server එකකින් අහන්නේ නැහැ (“ඇහුවේ නැහැ ✓”).",
    {
      body: [
        p(
          "දැන් counter එකට warming shelf එකක් තියෙනවා. අද soup එකේ පළවෙනි bowl එක කුස්සියෙන් එනවා, counter එකේ කෙනා දෙවෙනි bowl එකක් label එකකුත් එක්ක shelf එකේ තියනවා. ඊළඟ කෙනා එකම soup එක order කළාම, එයා shelf එකේ තියෙන bowl එක දෙනවා. කෝකියෝ ඔළුව උස්සලා බලන්නෙවත් නැහැ.",
        ),
      ],
      example: [p("හැම පාන් ගෙඩියක්ම order එකට පුච්චන්නේ නැතුව ජනප්‍රියම පාන් shelf එකේ තියාගන්න bakery එකක්.")],
    },
    {
      body: [
        list(
          [
            "proxy_cache",
            "proxy_cache_path එකේ zone එකක් එක්ක ඒක on කරනවා. Default key එක $scheme$proxy_host$request_uri. Query එක එවපු විදිහටම ඒකේ කොටසක්, ඉතින් ?a=1&b=2 සහ ?b=2&a=1 misses දෙකක් වුණා (try කරලා බැලුවා).",
          ],
          [
            "Lifetimes එන්නේ app එකේ headers වලින්",
            "මුලින්ම X-Accel-Expires, ඊට පස්සේ Expires හෝ Cache-Control (nginx docs). max-age=60 එකෙන් MISS, ඊට පස්සේ HIT, app request එකක් එක්ක (try කරලා බැලුවා).",
          ],
          [
            "ඒක බලන්න",
            "add_header X-Cache-Status $upstream_cache_status එකෙන් MISS, HIT, BYPASS, EXPIRED, STALE, UPDATING හෝ REVALIDATED පෙන්නනවා (nginx caching guide).",
          ],
          [
            "Varnish",
            "ඒකේම භාෂාව VCL එකෙන්, URL එකෙනුයි host එකෙනුයි හදන key එකක් එක්ක එකම දේ කරනවා (general).",
          ],
        ),
      ],
      example: [code("text", "Caching on, status header එකක් එක්ක", exampleCode.missStoredHit)],
    },
  ),

  "one-cache-for-all": step(
    "හැම app server එකකටම එක cache එකක්",
    "App server 2 Kettle එකේ page එක එක පාරක් හදනවා (“app 2 එක පාරක් හැදුවා”), proxy එක ඒක තියාගන්නවා. Kai ඉල්ලනකොට proxy එක cache එකෙන් උත්තර දෙනවා, App server 1 ඒ page එක කවදාවත් හැදුවේ නැති වුණත් (“HIT, app 1 ඇහුවේ නැහැ”). ඊට පස්සේ shop එක deploy කරනවා, app servers restart වෙනවා (“deploy නිසා restart”). Proxy එක දිගටම තමන්ගේ copies දෙනවා (“deploy අතරෙත් HIT”).",
    {
      body: [
        p(
          "Counter එකේ තියෙන්නේ එක warming shelf එකයි. Soup එක හැදුවේ මොන කෝකියාද කියන එක වැදගත් නැහැ: shelf එක හැමෝටම. කෝකියෝ apron මාරු කරනකොටත්, shelf එකේ soup එක තාම එතන, තාම රස්නෙට.",
        ),
      ],
      example: [
        p("Office කුස්සියක shared fridge එකක්: ඒකේ දාපු කාගෙ හරි lunch එක ඕනම කෙනෙක්ට හොයාගන්න පුළුවන්."),
      ],
    },
    {
      body: [
        list(
          [
            "එක cache එකක්, share කරලා",
            "ඕනම app server එකක් හදපු copy එකක් අනිත් ඕනම එකකට යන්න තිබ්බ requests වලට සේවය කරනවා. හැම app process එකක් ඇතුළේම තියෙන cache එකක් හැම server එකකම වෙන වෙනම පිරෙනවා (Application Cache) (general).",
          ],
          [
            "ඒක app restarts වලින් බේරෙනවා",
            "copies තියෙන්නේ app එකේ memory එකේ නෙවෙයි, proxy එකේ disk එකේ files විදිහට (nginx docs).",
          ],
          [
            "App servers down",
            "දෙකම නවත්තලා තිබ්බත් fresh cache කරපු copy එකක් 200 HIT විදිහට දුන්නා; cache නොකරපු address එකකට 502 ආවා (try කරලා බැලුවා). App එක fail වුණාම stale copies දෙන එක proxy_cache_use_stale error timeout (Stale-While-Revalidate).",
          ],
          [
            "App servers වැඩි වුණත් hit ratio එකමයි",
            "servers එකතු කරන එකෙන් cache එක කැඩෙන්නේ නැහැ (general).",
          ],
        ),
      ],
      example: [code("text", "ඕනම server එකක copy එක, හැමෝටම", exampleCode.oneCacheForAll)],
    },
  ),

  // ----- පරිච්ඡේදය 2: ඔයාගේ config එකේ නීති ------------------------------------------------------
  "wont-keep": step(
    "Proxy එක තියාගන්නේ නැති දේවල්",
    "සමහර උත්තර තියාගන්නේ නැහැ. Cart එක cookie එකක් set කරනවා (“Set-Cookie → තියාගන්නෑ”), account page එක private කියනවා (“private → තියාගන්නෑ”), order එකක් POST එකක් (“POST → කවදාවත් cache නෑ”). Kettle එකේ page එකේ caching headers කොහෙත්ම නැහැ, ඉතින් shop එක proxy එකේ config එකේ ඒකට lifetime එකක් දෙනවා (“proxy_cache_valid 10m”, “config එකෙන් විනාඩි 10”).",
    {
      body: [
        p(
          "සමහර දේවල් කවදාවත් warming shelf එකට යන්නේ නැහැ. කෙනෙක්ගේ නම තියෙන කෑමක්. කෝකියා “මේ table එකට විතරයි” කියන කෑමක්. තව phone call එකක් shelf එකක තියන්න බැහැනේ! කෑමක් කොච්චර වෙලා ඉන්න පුළුවන්ද කියන්න කෝකියාට අමතක වුණොත්, restaurant එකට තමන්ගේම නීතියක් තියෙනවා: විනාඩි දහයයි, ඊට පස්සේ අයින්.",
        ),
      ],
      example: [
        p(
          "Café එකක display එකේ sandwiches තියෙනවා, ඒත් ඔයාගේ නම cup එකේ තියෙන ඔයාගේම order එක හදන්නේ ඔයාට විතරයි.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "nginx cache කරන්නේ නැහැ",
            "Set-Cookie හෝ Vary: * තියෙන response එකක් (nginx docs); default විදිහට private, no-cache හෝ no-store තියෙන responses (nginx caching guide). Default විදිහට cache කරන්නේ GET සහ HEAD විතරයි (proxy_cache_methods). පහම try කළා, එකක්වත් තියාගත්තේ නැහැ (try කරලා බැලුවා).",
          ],
          [
            "Headers නැත්නම් caching නැහැ",
            "Expires හෝ Cache-Control: max-age නැත්නම් nginx උත්තරය තියාගන්නේ නැහැ (caching guide). proxy_cache_valid 200 10m එහෙම උත්තර වලට lifetime එකක් දෙනවා, ඊට පස්සේ MISS, ඊළඟට HIT ආවා (try කරලා බැලුවා).",
          ],
          [
            "Override කරන එක අවදානම්",
            "proxy_ignore_headers Set-Cookie Cache-Control නිසා app එක පෞද්ගලිකව තියන්න හිතපු උත්තර nginx cache කරනවා (nginx docs; general).",
          ],
          [
            "Varnish requests ගැන තව තදයි",
            "request එකේ cookie එකක් තියෙනකොට, හෝ response එක cookie එකක් set කරනකොට ඒකේ built-in VCL cache එක පාවිච්චි කරන්නේ නැහැ (Varnish docs).",
          ],
          [
            "Request cookies nginx key එක වෙනස් කරන්නේ නැහැ",
            "ඉතින් Set-Cookie හෝ private නැති පෞද්ගලික උත්තරයක් share වෙනවා (HTTP Cache-Control, scenario “Shared cache එකක පෞද්ගලික data”) (general).",
          ],
        ),
      ],
      example: [code("text", "තියාගන්නවා, නැත්නම් නැහැ", exampleCode.wontKeep)],
    },
  ),

  "logged-in": step(
    "Log in වෙච්ච users",
    "Kai log in වෙනවා. එයාගේ requests වල session cookie එකක් තියෙනවා, ඉතින් proxy එක එයාට cache එක පහු කරනවා (“session cookie → BYPASS”), App server 1 එයාගේම page එක හදනවා (“Kai ගේම page එක හදනවා”). Mia guest කෙනෙක්, එයාට තාම cache කරපු page එක ලැබෙනවා (“guest page: HIT”). ඊළඟට shop එක හැමෝටම එක page එකක් cache කරලා, Kai ගේ නම browser එකට තනියම ගේන්න දෙනවා (“shell cache, නම live”).",
    {
      body: [
        p(
          "Kai ට special order එකක් තියෙනවා: කජු එපා! ඉතින් එයාගේ soup එක කවදාවත් shelf එකෙන් එන්නේ නැහැ; කෝකියෙක් ඒක එයාට විතරක් හදනවා. Mia ට special order එකක් නැහැ, ඉතින් එයාට shelf එකෙන් soup ලැබෙනවා. Restaurant එක දක්ෂ වෙනවා: හැමෝටම shelf එකෙන් එකම bowl එක, Kai ගේ name tag එක table එකේදී එකතු කරනවා.",
        ),
      ],
      example: [p("Bakery එකක් හැමෝටම එකම cake එක විකුණනවා, ඔයා ඉන්න ගමන් icing වලින් ඔයාගේ නම ලියනවා.")],
    },
    {
      body: [
        list(
          [
            "Log in වෙච්ච users ලට cache එක පහු කරන්න",
            "proxy_cache_bypass $cookie_session එයාලගේ requests app එකට යවනවා, proxy_no_cache $cookie_session එයාලගේ උත්තර තියාගන්න එක නවත්තනවා. Guests ට MISS, ඊට පස්සේ HIT; cookie එක එක්ක දෙපාරම BYPASS (try කරලා බැලුවා).",
          ],
          [
            "Hole-punching",
            "page එක හැමෝටම cache කරලා, පෞද්ගලික කොටස වෙනම පුරවන්න. Varnish ට තමන්ගේම cache නීති තියෙන කොටස් වලින් page එකක් හදන්න පුළුවන් (ESI, esi:include) (Varnish docs). නැත්නම් browser එක /api/me ගේනලා නම පුරවනවා (general).",
          ],
          [
            "Hit ratio එක බලන්න",
            "ගොඩක් users log in වෙලා නම්, එයාලව bypass කරනකොට cache කරන්න ඉතුරු වෙන්නේ ටිකයි. එතකොට share වෙන කොටස් cache කරන්න (general).",
          ],
        ),
      ],
      example: [code("text", "Session cookie එකකට bypass", exampleCode.loggedIn)],
    },
  ),

  microcaching: step(
    "Microcaching",
    "Flash sale එක පටන් ගන්නවා, Kettle එකේ page එකට තත්පරයට requests දාහක් විතර එනවා. Shop එක ඒක තත්පරයකට විතරක් cache කරනවා (“page එක තත්පර 1 cache”). හැම request එකකටම වගේ cache එකෙන් උත්තර දෙනවා (“මේ තත්පරේ hits ×999”), app එක page එක හදන්නේ තත්පරයට එක පාරක් විතර (“තත්පරයට build 1යි”). Page එකේ මිල උපරිම තත්පරයක් පරණයි (“උපරිම තත්පර 1 පරණයි”).",
    {
      body: [
        p(
          "දවල් කෑම වෙලාවට හැමෝම අද soup එක order කරනවා. ඉතින් counter එක එක bowl එකක් එක පාරකට තත්පරයක් විතරක් shelf එකේ තියනවා. හැම තත්පරයකම කෝකියා අලුත් bowl එකක් හදනවා, ඒ තත්පරයේ ඉන්න හැමෝටම හැන්දක් ලැබෙනවා. Soup එක කවදාවත් තත්පරයකට වඩා පරණ නැහැ, කෝකියට හති වැටෙන්නෙත් නැහැ.",
        ),
      ],
      example: [p("බලන එක එක්කෙනාට නෙවෙයි, තත්පරයකට එක පාරක් update වෙන news ticker එකක්.")],
    },
    {
      body: [
        list(
          [
            "Microcaching",
            "dynamic, පෞද්ගලික නොවන content “for a very short period of time, perhaps as little as 1 second” cache කරන එක (NGINX microcaching article). Updates තත්පරයක් ඇතුළත පේනවා.",
          ],
          [
            "ප්‍රතිඵලය",
            "තත්පර 1 lifetime එකක් එක්ක, තත්පර 3 කදී requests 200 ක් app එකට ගියේ 20 පාරයි, ඒවායින් 10 ක් පළවෙනි මොහොතේ, මුකුත් cache වෙන්න කලින් (try කරලා බැලුවා). Lock එකක් එක්ක (scenario “Expire වෙන වෙලාවේ rush hour එක”), පළවෙනි මොහොත request එකයි.",
          ],
          [
            "මුළු තත්පර",
            "nginx lifetimes ගණන් කරන්නේ මුළු තත්පර වලින්, ඉතින් “1 s” කියන්නේ ඇත්තටම තත්පර එකේ ඉඳන් දෙක දක්වා (general; tryout එකේ දැක්කා).",
          ],
          [
            "පෞද්ගලික නොවන pages වලට විතරයි",
            "log in වෙච්ච users ලට step 5 එකේ bypass එක එක්ක (NGINX microcaching article).",
          ],
        ),
      ],
      example: [code("text", "තත්පරයක lifetime එකක්", exampleCode.microcaching)],
    },
  ),

  // ----- පරිච්ඡේදය 3: ඒක දුවවන එක -----------------------------------------------------------------
  "size-memory-disk": step(
    "ප්‍රමාණය, memory සහ disk",
    "Cache එකට කොටස් දෙකක් තියෙනවා: memory එකේ keys, disk එකේ pages (“RAM: keys · disk: pages”). Disk කොටස පිරුණාම අඩුවෙන්ම පාවිච්චි කරපු pages මුලින්ම යනවා (“පිරුණා? අඩුම ඉල්ලුම යයි”), කවුරුවත් නොඉල්ලන pages අයින් කරනවා (“විනාඩි 10 නැත්නම් අයින්”). Page එකක් හිතාමතාම අයින් කරන්න open-source nginx වල purge command එකක් නැහැ (“purge: Varnish හෝ Plus”).",
    {
      body: [
        p(
          "Warming shelf එකට හැම bowl එකක්ම ලියපු පොඩි notebook එකක් තියෙනවා, bowls තියෙන්නේ shelf එකේ. Shelf එක පිරුණාම, වැඩිම වෙලාවක් කවුරුවත් නොඉල්ලපු bowl එක මුලින්ම අයින් කරනවා. තව, විනාඩි දහයක් කාටවත් ඕනේ නැති bowl එකක් කොහොමත් අයින් කරනවා.",
        ),
      ],
      example: [p("පිරුණාම පිටිපස්සේ වැඩිම කාලයක් තිබ්බ දේ අයින් කරන fridge එකක්.")],
    },
    {
      body: [
        list(
          [
            "keys_zone=shop:10m",
            "keys සහ metadata shared memory එකේ තියනවා; “one megabyte zone can store about 8 thousand keys” (nginx docs). Pages තියෙන්නේ disk එකේ files විදිහට.",
          ],
          [
            "max_size",
            "cache එක ඒකට වඩා ලොකු වුණාම cache manager එක “removes the least recently used data” (nginx docs).",
          ],
          [
            "inactive",
            "මේ කාලය ඇතුළත ඉල්ලුවේ නැති pages expire වුණත් නැතත් අයින් කරනවා. “By default, inactive is set to 10 minutes” (nginx docs). Expire වුණු pages refresh කරන්න ලෑස්තියෙන් එතකම් තියෙනවා (nginx caching guide).",
          ],
          [
            "Purge කරන එක",
            "NGINX Plus වල proxy_cache_purge තියෙනවා; open-source nginx වල නැහැ (nginx caching guide). Varnish වල PURGE (එක object එකක්) සහ bans (objects ගොඩකට filter එකක්) තියෙනවා (Varnish docs). ඒ දෙකම නැත්නම්, කෙටි lifetimes හෝ අලුත් URLs පාවිච්චි කරන්න (CDN Caching, step 6).",
          ],
        ),
      ],
      example: [code("text", "Cache එකේ ප්‍රමාණය", exampleCode.sizeMemoryDisk)],
    },
  ),

  "the-layers": step(
    "Layers එකට",
    "Kai ගේ request එක මුලින්ම එයාගේ browser cache එකට යනවා (“browser cache: 60 s”), ඊට පස්සේ miss වෙන CDN එකට (“CDN හරහා: MISS”). ඒක proxy එකට එනවා, ඒකේ ඒක තියෙනවා (“CDN miss → proxy HIT”). App servers දකින්නේ හැම cache එකක්ම miss කරපු දේ විතරයි (“proxy misses විතරයි”).",
    {
      body: [
        p(
          "Counter එකට කලින් ඔයාගේම lunchbox එකයි, ඔයාගේ පාරේ කෑම කඩයකුයි තියෙනවා. Lunchbox එක හිස් නම් ඔයා කඩේට යනවා. කඩේත් ඉවර නම් ඔයා restaurant counter එකට යනවා. Counter එකේ shelf එකත් හිස් නම් විතරයි කෝකියෙක් උයන්න පටන් ගන්නේ.",
        ),
      ],
      example: [
        p("Factory එකෙන් මොනවහරි order කරන්න කලින් ගෙදර, ඊට පස්සේ කඩේ, ඊට පස්සේ supermarket එකේ අහන එක."),
      ],
    },
    {
      body: [
        list(
          [
            "Layers",
            "browser cache (private) → CDN (shared, users ළඟ) → reverse proxy (shared, app එක ළඟ) → app එකම. හැම layer එකක්ම දකින්නේ ඊට කලින් එකේ misses විතරයි (general).",
          ],
          [
            "CDN එකක් තිබ්බත් proxy එක තියාගන්නේ ඇයි",
            "CDN එකේ edges ගොඩක් එකින් එක miss වෙනවා, proxy එක ඒ misses app request එකකට හරවනවා. ඒක internal APIs වගේ CDN එකේ public නැති දේවලුත් cache කරනවා, CDN එක පහු කළාම app එක ආරක්ෂා කරනවා (general).",
          ],
          [
            "Debug කරන එක",
            "හැම layer එකකම header එක කියවන්න, CDN එකේ (CF-Cache-Status, X-Cache) සහ proxy එකේ (X-Cache-Status). Cache-Status (RFC 9211) ඒ ඔක්කොම list කරන්න පුළුවන් (CDN Caching, step 7).",
          ],
          [
            "Lifetimes එකඟව තියාගන්න",
            "එක layer එකක දිගු lifetime එකකුයි තව එකක කෙටි එකකුයි නිසා වෙනස්කම් අමුතු වෙලාවල පේනවා (general).",
          ],
        ),
      ],
      example: [code("text", "Layers හතරක්, එක උත්තරයක්", exampleCode.theLayers)],
    },
  ),

  // ----- Scenario: Key එකේ නැති header එකක් -------------------------------------------------------
  "one-odd-request": step(
    "අමුතු request එකක්",
    "App එක තමන්ගේ links හදන්නේ X-Forwarded-Host header එකෙන්, ඒක cache key එකේ නැහැ. එක request එකක් ඒකේ අමුතු value එකක් එක්ක එනවා (“කවුරුහරි අමුතු request”, “අමුතු X-Forwarded-Host”). App එක ඒ host එක page එකේ ලියනවා (“other.example ට links”), proxy එක ඒක සාමාන්‍ය key එක යටතේ තියාගන්නවා (“සාමාන්‍ය key එකේ දැම්මා”). දැන් හැමෝටම ඒ page එක ලැබෙනවා (“එකම නරක page: HIT”).",
    {
      body: [
        p(
          "Counter එකේ කෙනෙක් කියනවා “bowl එකේ ‘Pizza Palace’ කියලා ලියන්න!” කෝකියා ඒක කරනවා, bowl එක සාමාන්‍ය “අද soup එක” විදිහට shelf එකට යනවා. දැන් soup order කරන හැමෝටම “Pizza Palace” කියලා ලියපු bowl එකක් ලැබෙනවා, ඇයි කියලා කවුරුවත් දන්නේ නැහැ.",
        ),
      ],
      example: [p("කවුරුහරි දකිනකම් හැම table එකකටම යන වැරදියට print කරපු menus batch එකක්.")],
    },
    {
      body: [
        list(
          [
            "Unkeyed inputs",
            "උත්තරය වෙනස් කරන, ඒත් cache key එකේ නැති request කොටස්. ඒවායින් එකක් cache කරපු page එකක පෙනුනොත්, එකම key එක තියෙන පස්සේ එන හැම visitor කෙනෙක්ටම ඒක ලැබෙනවා. මේක තමයි web cache poisoning (PortSwigger, OWASP).",
          ],
          [
            "හානියක් නැති value එකකින් try කරලා බැලුවා",
            "X-Forwarded-Host: other.example තියෙන එක request එකක් නිසා ඊළඟ සාමාන්‍ය visitor ට https://other.example/products/42 ට link එකක් HIT එකක් විදිහට ලැබුණා.",
          ],
          [
            "ඒක වැදගත් ඇයි",
            "හොඳම අවස්ථාවේ කැඩුණු links; නරකම අවස්ථාවේ වෙන තැනකින් scripts load කරන pages (PortSwigger).",
          ],
        ),
      ],
      example: [code("text", "එක request එකක්, හැම visitor කෙනෙක්ම", exampleCode.oneOddRequest)],
    },
  ),

  "proxy-decides-host": step(
    "Host එක තීරණය කරන්නේ proxy එක",
    "දැන් proxy එක ඇත්ත host එකෙන් header එක තමන්ම set කරනවා (“X-Forwarded-Host දානවා”). අමුතු value එකට බලපෑමක් නැහැ (“අමුතු header: බලපෑම නෑ”), හැමෝටම හරි page එක ලැබෙනවා (“හරි links ✓”).",
    {
      body: [
        p(
          "දැන් counter එකේ කෙනා customers මොනවා කෑගැහුවත් හැම bowl එකකම restaurant එකේම නම ලියනවා. Shelf එකේ තියෙන්නේ ඇත්ත soup එක විතරයි.",
        ),
      ],
      example: [p("Restaurant එක customers ගේනන menus වෙනුවට තමන්ගේම menus print කරනවා.")],
    },
    {
      body: [
        list(
          [
            "App එක විශ්වාස කරන client headers ඉස්සරහට යවන්න එපා",
            "ඒවා proxy එකේ set කරන්න (proxy_set_header X-Forwarded-Host $host) හෝ අයින් කරන්න. එතකොට අමුතු request එක cache කරපු page එක වෙනස් කළේ නැහැ (try කරලා බැලුවා).",
          ],
          [
            "Header එකක් උත්තරය වෙනස් කරන්නම ඕනේ නම්, ඒක key එකට දාන්න",
            "නැත්නම් Vary එකට. Header එකක් ඕනේ නැත්නම් ඒක disable කරන්න (PortSwigger).",
          ],
          [
            "Cache buster එකකින් test කරන්න",
            "unique query එකක්, ඉතින් test එකක් කවදාවත් ඇත්ත users ලට යන්නේ නැහැ (PortSwigger).",
          ],
        ),
      ],
      example: [code("text", "Host එක set කරන්නේ proxy එක", exampleCode.proxyDecidesHost)],
    },
  ),

  // ----- Scenario: Expire වෙන වෙලාවේ rush hour එක -----------------------------------------------
  "fifty-at-once": step(
    "පනහක් එකපාරටම",
    "Sale එක මැද තත්පර එකේ copy එක expire වෙනවා, requests පනහක් එකම මොහොතේ එනවා. හැම එකකටම expire වුණු copy එකක් හම්බ වෙනවා (“EXPIRED ×50”), හැම එකක්ම app server එකකට යනවා (“එකපාර builds 25”). Pages පරක්කුවෙලා එනවා (“හිමින්: build එකට ඉන්නා”).",
    {
      body: [
        p(
          "Shelf එකේ soup එක තත්පරයක් පරණයි, හරියටම ඒ මොහොතේ පනස් දෙනෙක් order කරනවා. Counter එක orders පනහම කුස්සියට යවනවා! කෝකියෝ එකම soup එකේ bowls පනහක් හදනවා, හැමෝම ඉන්නවා.",
        ),
      ],
      example: [p("පනස් දෙනෙක් button එක ඔබන හරියටම ඒ වෙලාවට එන lift එකක්, lifts පනහක් call වෙනවා.")],
    },
    {
      body: [
        list(
          [
            "Expire වෙනකොට stampede එකක්",
            "lock එකක් නැතුව, copy එක expire වෙලා හම්බ වෙන හැම request එකක්ම app එකට යනවා. එකපාර requests 50 කින් EXPIRED 50 කුයි app builds 50 කුයි ආවා (try කරලා බැලුවා).",
          ],
          [
            "හිමින් pages සහ කෙටි lifetimes වලට නරකම",
            "ඒ කියන්නේ හරියටම microcaching (general). සාමාන්‍ය අදහස Stale-While-Revalidate එකේ.",
          ],
        ),
      ],
      example: [code("text", "බර යටතේ expiry එකක්", exampleCode.fiftyAtOnce)],
    },
  ),

  "one-refresh": step(
    "එක refresh එකක්, ඉතුරු අයට පරණ copy එක",
    "දැන් proxy එක page එක refresh කරන්න එක request එකකට විතරක් ඉඩ දෙනවා, ඒ අතරේ අනිත් හැමෝටම පරණ copy එක දෙනවා (“lock + stale දෙනවා”). එක request එකක් ඒක refresh කරනවා (“STALE ×1 · UPDATING ×49”, “build 1යි”), හැමෝටම එකපාරටම උත්තරයක් ලැබෙනවා (“පරණ copy, ඊට පස්සේ අලුත්”).",
    {
      body: [
        p(
          "දැන් counter එක කුස්සියට යවන්නේ එක order එකයි. අලුත් bowl එක උයන අතරේ අනිත් හැමෝටම තත්පරයක් විතරක් පරණ මුට්ටියෙන් හැන්දක් ලැබෙනවා. ඊට පස්සේ අලුත් මුට්ටිය shelf එකට යනවා.",
        ),
      ],
      example: [p("අනිත් හැමෝම අන්තිම cups ඉවර කරන අතරේ එක්කෙනෙක් coffee pot එක පුරවන්න යනවා.")],
    },
    {
      body: [
        list(
          [
            "proxy_cache_lock on",
            "“only one request at a time will be allowed to populate a new cache element”; අනිත් ඒවා ඉන්නවා (nginx docs). හිස් cache එකකට එකපාර 50ක් ආවම MISS 1, HIT 49, app build 1 (try කරලා බැලුවා).",
          ],
          [
            "Update වෙන අතරේ stale දෙන එක",
            "proxy_cache_background_update on එක්ක proxy_cache_use_stale updating, එක request එකක් background එකේ update කරන අතරේ stale copy එක දෙනවා (nginx caching guide). Expire වුණ copy එකකට එකපාර 50ක් ආවම STALE 1, UPDATING 49, app build 1 (try කරලා බැලුවා).",
          ],
          [
            "Varnish default විදිහට මේක කරනවා",
            "ඒක requests එකතු කරනවා, ඒකේ grace mode එක fetch කරන අතරේ stale copies දෙනවා (Varnish docs).",
          ],
        ),
      ],
      example: [code("text", "Lock එකක් සහ stale copy එකක්", exampleCode.oneRefresh)],
    },
  ),
};
