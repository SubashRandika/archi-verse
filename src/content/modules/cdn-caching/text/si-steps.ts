import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * CDN Caching module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical terms stay
 * in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/cdn-caching.md (approved 2026-12-09).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: Edges සහ misses ------------------------------------------------------------
  "a-copy-near-you": step(
    "ඔයා ළඟම copy එකක්",
    "Kai Kettle එකේ page එක අරිනවා. Colombo edge එකේ තාම copy එකක් නැහැ (“MISS · origin එකට යනවා”), ඉතින් ඒක Frankfurt වල Shop server එකෙන් එකක් ගේනවා, server එක CDNs වලට ඒක තියාගන්න ඉඩ දෙනවා (“CDN වලට s-maxage=600”). Edge එක ඒක තියාගන්නවා (“තියාගත්තා · 600 s”). විනාඩි දෙකකට පස්සේ Kai ගේ browser copy එක stale, එයා ආයෙත් අහනවා (“විනාඩි 2න් ආයෙත් අහනවා”). මේ පාර edge එක තනියම උත්තර දෙනවා (“HIT · Age: 120”, “Colombo එකෙන් ආවා”).",
    {
      body: [
        p(
          "ලොකු ප්‍රධාන library එක ගොඩක් ඈත, වෙන රටක. ඉතින් library එක Kai ගේ නගරයේ පොඩි branch එකක් අරිනවා. Kai පළවෙනි පාර kettle පොත ඉල්ලනකොට branch එකේ ඒක නැහැ, ඉතින් ඒක ප්‍රධාන library එකෙන් copy එකක් order කරනවා. ඒකට ටිකක් වෙලා යනවා. දැන් branch එක ඒ copy එක shelf එකේ තියාගන්නවා. ඊළඟ පාර Kai ට ඒක එකපාරටම ලැබෙනවා.",
        ),
      ],
      example: [
        p(
          "Supermarket chain එකක ළඟම කඩේ: අලුත් භාණ්ඩයක් පළවෙනි පාර warehouse එකෙන් order කරනවා, ඊට පස්සේ ටිකක් shelf එකේ තියාගන්නවා.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Edge එකක්",
            "point of presence (PoP) එකක්, users ට ළඟින් තියෙන CDN එකේ තැනක්. Requests ළඟම edge එකට යනවා, ඒක තමන්ගේ cache එකෙන් උත්තර දෙනවා හෝ origin එකෙන් අහනවා (general; users ළඟම edge එකට යන හැටි category 6 එකේ Content Delivery Networks).",
          ],
          [
            "MISS, ඊට පස්සේ HIT",
            "edge එකක key එකකට එන පළවෙනි request එක origin එකට යනවා. පස්සේ එන ඒවට edge එකේ copy එක fresh අතරේ ඒකෙන් උත්තර දෙනවා (RFC 9111).",
          ],
          [
            "Age",
            "copy එක CDN එකේ කොච්චර කල් තිබ්බද කියලා. Cloudflare ඒක HIT එකකට දානවා, MISS එකකට නෙවෙයි (Cloudflare docs).",
          ],
          [
            "සාරාංශය",
            "s-maxage සහ shared caches HTTP Cache-Control එකේ (step 4). මේ module එක CDN එක ඇතුළට බලනවා.",
          ],
          [
            "දැක්කා",
            "cdnjs එකේ react file එකක් Colombo තැනකින් (CF-RAY: …-CMB) CF-Cache-Status: HIT එක්ක උත්තර දුන්නා, Age: 3044361, ඒ කියන්නේ දවස් 35 ක් විතර (2026-12-09 දැක්කා).",
          ],
        ),
      ],
      example: [code("text", "Miss එකක්, ඊට පස්සේ hit එකක්", exampleCode.aCopyNearYou)],
    },
  ),

  "every-edge-on-its-own": step(
    "හැම edge එකක්ම තනියම",
    "Mia London වලදී එකම product එක ඉල්ලනවා. London edge එකට තමන්ගේම shelf එකක් තියෙනවා, ඒක හිස් (“MISS · තමන්ගේ shelf හිස්”), Colombo එකේ copy එකක් තිබ්බත්. ඉතින් Shop server එකෙන් ආයෙත් අහනවා (“product 42 දෙවෙනි fetch”). London එකත් තමන්ගේ copy එක තියාගන්නවා (“තියාගත්තා · 600 s”, “ඊළඟ London අයට HIT”). Origin එකට පේන්නේ edge එකකට fetch එක ගානේ (“edge එකකට fetch එකයි”).",
    {
      body: [
        p(
          "Library එකට ගොඩක් නගර වල branches තියෙනවා, හැම branch එකකටම තමන්ගේම shelves. Kai ගේ branch එකේ දැන් kettle පොත තියෙනවා, ඒත් London වල Mia ගේ branch එකේ නැහැ, ඉතින් ඒක ප්‍රධාන library එකෙන් තමන්ගේම copy එකක් order කරනවා. හැම branch එකක්ම එක පාරක් order කරනවා.",
        ),
      ],
      example: [
        p("Chain එකක හැම supermarket එකක්ම තමන්ගේම stock order කරනවා, ඊළඟ නගරයේ කඩේ ගොඩක් තිබ්බත්."),
      ],
    },
    {
      body: [
        list(
          [
            "හැම තැනක්ම තනියම cache කරනවා",
            "එක edge එකක miss එකක් වෙන edge එකක copy එක පාවිච්චි කරන්නේ නැහැ. Fastly: “each POP acts independently”, ඉතින් හැම එකක්ම origin එකෙන් අහනවා (Fastly shielding docs).",
          ],
          [
            "Edges වැඩි වෙනකොට fetches වැඩියි",
            "edges 300 ක් එක්ක, ජනප්‍රිය file එකකට origin එකෙන් fetches 300 ක් වෙන්න පුළුවන්, හැම expiry එකකටම පස්සේ ආයෙත් (උදාහරණයක්; step 5 මේක හදනවා).",
          ],
          [
            "Hit ratio edge එක අනුව",
            "ලොකු නගරයක කාර්යබහුල edge එකක් 98% ක් cache එකෙන් උත්තර දෙන්න පුළුවන්, ජනාකීර්ණ නැති එකක් ගොඩක් අඩුවෙන්, මොකද කවුරුහරි ආයෙත් අහන්න කලින් ඒකේ copies expire වෙනවා (general).",
          ],
          [
            "දිගු වලිගය",
            "කලාතුරකින් අහන files ගොඩක් වෙලාවට හැම තැනම miss. Cache වුණත් නැතත්, ඒවා තාමත් CDN එක හරහා යනවා (general).",
          ],
        ),
      ],
      example: [code("text", "Edge එකකට fetch එකයි", exampleCode.everyEdgeOnItsOwn)],
    },
  ),

  "the-cache-key": step(
    "Cache key එක",
    "Edge එක හැම copy එකක්ම key එකක් යටතේ තියනවා (“key: host + path + query”). Kai ?lang=en&cur=lkr තියෙන link එකක් අරිනවා; යාළුවෙක්ගේ link එකේ එකම parameters දෙක අනිත් පැත්තට. වෙනස් text, වෙනස් key (“params මාරු → MISS”). Shop එක CDN එකට query එක sort කරන්න කියනවා (“query sort කළා → HIT”). තව, Kai ගේ cookies key එකේ කොටසක් නෙවෙයි (“cookies key එකේ නැහැ”).",
    {
      body: [
        p(
          "Branch එක හැම පොතක්ම label එකක් තියෙන පෙට්ටියක දානවා. පොතක් හොයන්න librarian ඔයා ඉල්ලපු හරියටම label එක කියවනවා. ඔයා “English, රුපියල්” කියලා ඔයාගේ යාළුවා “රුපියල්, English” කිව්වොත්, librarian හිතනවා ඒ පොත් දෙකක් කියලා! ඉතින් library එක නීතියක් දානවා: හැමවෙලේම එකම පිළිවෙළට කියන්න.",
        ),
      ],
      example: [
        p(
          "හරියටම නම අනුව sort කරපු filing cabinet එකක්: “Perera, Kai” සහ “Kai Perera” වෙනස් drawers දෙකකට යනවා.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Cache key එක",
            "requests දෙකක් copy එකක් share කරනවද කියලා ඒක තීරණය කරනවා. ලොකු වැඩි key එකක් cache එක copies ගොඩකට කඩනවා (තව misses). පොඩි වැඩි එකක් වෙනස් වෙන්න ඕනේ උත්තර පටලවනවා (general).",
          ],
          [
            "Defaults වෙනස්",
            "Cloudflare ගේ default key එකේ scheme, host, සහ query string එකත් එක්ක path එක තියෙනවා. CloudFront ගේ default key එක distribution එකේ domain එකයි path එකයි විතරයි (docs දෙකම).",
          ],
          [
            "Normalize කරන එක",
            "query එක sort කරන්න, origin එක නොසලකන parameters (utm_* වගේ) අයින් කරන්න, ආරක්ෂිත තැන් වල lower-case කරන්න. Cloudflare ට query string එක නොසලකන්න, නැත්නම් parameters ඇතුළත් කරන්න සහ අයින් කරන්න පුළුවන් (Cloudflare docs).",
          ],
          [
            "Vary",
            "request headers key එකට එකතු කරනවා (HTTP Cache-Control, step 4). Vary: * වලට Cloudflare cache එක bypass කරනවා (Cloudflare docs).",
          ],
          [
            "Default විදිහට cookies key එකේ නැහැ",
            "CDNs දෙකේම, ඉතින් පුද්ගලික page එකක් කවදාවත් shared විදිහට cache කරන්න බැහැ (HTTP Cache-Control, scenario “Shared cache එකක පෞද්ගලික data”).",
          ],
          [
            "දැක්කා",
            "හදපු query string එකක් තිබ්බත් නැතත් cdnjs සහ jsDelivr එකම Age එක්ක එකම cache කරපු copy එක දුන්නා. ඒවා ඒක නොසලකන්න set කරලා (2026-12-09 දැක්කා).",
          ],
        ),
      ],
      example: [code("text", "එකම parameters, keys දෙකක්", exampleCode.theCacheKey)],
    },
  ),

  // ----- පරිච්ඡේදය 2: Edge එකේ නීති -------------------------------------------------------------
  "what-gets-cached": step(
    "Cache වෙන්නේ මොනවද, කොච්චර කල්ද",
    "Shop server එක තමන්ගේ page එක lifetimes දෙකක් එක්ක යවනවා (“CDN-Cache-Control: 3600”). Edge එක ඒක පැයක් තියාගන්නවා (“HTML edge එකේ පැය 1”), Kai ගේ browser එක හැම වෙලේම check කරනවා (“browser හැම වෙලේම check”). ඊට පස්සේ cart උත්තරය cookie එකක් set කරනවා (“/api/cart Set-Cookie”), ඉතින් edge එක ඒක තියාගන්නේ නැහැ (“BYPASS · තියාගන්නේ නැහැ”).",
    {
      body: [
        p(
          "ප්‍රධාන library එක පොතේ notes දෙකක් දානවා. එකක් කියනවා “Branches වලට මේක පැයක් තියාගන්න පුළුවන්.” අනිත් එක කියනවා “කියවන අය, කියවන්න කලින් මේක තාම අලුත්ම එකද කියලා check කරන්න.” තව, branch එක කවදාවත් shelf එකේ තියන්නේ නැති දේවලුත් තියෙනවා, ඔයාගේම library card එක වගේ.",
        ),
      ],
      example: [
        p(
          "කඩේකට දවස පුරාම පත්තර rack එකේ තියෙනවා, ඒත් ඔයා වෙන් කරපු copy එක ඔයාගේ නමත් එක්ක counter එක පිටිපස්සේ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Edge එකේ lifetime එක set කරන්නේ කවුද",
            "origin එකේ Cache-Control (shared caches වලට s-maxage, max-age දිනනවා), CDN-only header එකක් හෝ rule එකක් වෙන දෙයක් නොකියනවා නම් (RFC 9111).",
          ],
          [
            "CDN-Cache-Control",
            "Cache-Control වගේම වැඩ කරනවා, ඒත් CDNs වලට විතරයි (RFC 9213). ඒක පාවිච්චි කරන CDN එකක් Cache-Control සහ Expires නොසලකන්නම ඕනේ (MUST). RFC එකේ උදාහරණය: Cache-Control: no-store සමඟ CDN-Cache-Control: max-age=600 නිසා CDNs වලට විතරක් තියාගන්න පුළුවන්. Cloudflare කියවන්නේ Cloudflare-CDN-Cache-Control, ඊට පස්සේ CDN-Cache-Control, ඊට පස්සේ Cache-Control (Cloudflare docs).",
          ],
          [
            "Edge TTL overrides",
            "CDN rules වලට තමන්ගේම lifetime එකක් set කරලා origin එකේ headers නොසලකන්න පුළුවන් (Cloudflare ගේ Edge Cache TTL, CloudFront ගේ minimum සහ maximum TTL).",
          ],
          [
            "දැනගන්න ඕනේ defaults",
            "response එකේ Set-Cookie, private, no-store, no-cache හෝ max-age=0 තියෙනවා නම්, නැත්නම් GET නොවන methods වලට Cloudflare cache කරන්නේ නැහැ. ඒක cache කරන්නේ file extension අනුව, “does not cache HTML or JSON by default”. Lifetime එකක් නැත්නම් 200 එකක් විනාඩි 120 ක්, 404 එකක් විනාඩි 3 ක් තියාගන්නවා (Cloudflare docs). CloudFront ගේ default TTL එක පැය 24 යි (CloudFront docs).",
          ],
          [
            "Age අමුතු වෙන්න පුළුවන්",
            "දිගු CDN lifetime එකක් තියෙන copy එකක් browser එකට එනකොටම ඒකට stale වෙලා තියෙන්න පුළුවන්: RFC 9213 §2.3 max-age=600 එක්ක Age: 1800 පෙන්නනවා.",
          ],
        ),
      ],
      example: [code("http", "එක page එකකට lifetimes දෙකක්", exampleCode.whatGetsCached)],
    },
  ),

  "a-shield": step(
    "Origin එක ඉස්සරහින් shield එකක්",
    "Shop එක origin shield එකක් on කරනවා. Kai අලුත් product එකක් ඉල්ලනවා. Colombo edge එක miss වෙලා origin එකෙන් නෙවෙයි, shield එකෙන් අහනවා (“MISS → shield එකට යනවා”). Shield එකත් miss වෙලා origin fetch එක කරනවා (“MISS → origin fetch 1යි”, “හැම edge එකකටම තියාගත්තා”). ඊට පස්සේ Mia London වලදී අහනවා. London miss වෙලා shield එකෙන් අහනවා, ඒකේ ඒක තියෙනවා (“HIT · origin අහන්නේ නැහැ”). Shop server එකට පේන්නේ edges දෙකකට request එකයි (“edges 2ට request 1යි”).",
    {
      body: [
        p(
          "දැන් library එක branches සහ ප්‍රධාන library එක අතර ලොකු depot එකක් හදනවා. Branch එකක පොතක් නැත්නම්, ඒක මුලින්ම depot එකෙන් අහනවා. ප්‍රධාන library එකට යන්නේ depot එක විතරයි. ඉතින් Mia ගේ branch එක kettle පොත ඉල්ලනකොට, Kai ගේ branch එක නිසා depot එකේ ඒක දැනටමත් තියෙනවා, ප්‍රධාන library එකට ඒක දැනෙන්නෙවත් නැහැ.",
        ),
      ],
      example: [
        p(
          "Supermarket එකක regional warehouse එක. කඩ order කරන්නේ warehouse එකෙන්, factory එකෙන් order කරන්නේ warehouse එක විතරයි.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Tiered caching",
            "edges (පහළ tier එක) upper tier එකකින් අහනවා, origin එකෙන් අහන්නේ upper tier එක විතරයි. Cloudflare: මේකෙන් “the number of data centers that can ask the origin” සීමා කරනවා (Tiered Cache docs). Fastly ඒකට shielding කියනවා, CloudFront Origin Shield.",
          ],
          [
            "Origin fetches අඩුයි",
            "CloudFront: Origin Shield ගේ cache එකේ නැති requests “are consolidated”, “as few as one request going to your origin” (CloudFront docs).",
          ],
          [
            "Shield එක origin එකට ළඟින් තෝරන්න",
            "එතකොට shield එකේම miss එකකට තියෙන්නේ කෙටි ගමනක් (Fastly, CloudFront docs).",
          ],
          [
            "වියදම",
            "tiers දෙකේම miss එකකට තව hop එකක් යනවා, shield එක උත්තර දුන්න edge miss එකක් hit-ratio dashboards වල miss එකක් විදිහට ගණන් වෙන්න පුළුවන් (Fastly docs).",
          ],
          [
            "දැක්කා",
            "jsDelivr response එකක caches දෙකක් තිබ්බා, X-Cache: HIT, HIT එක්ක X-Served-By: cache-fra-…, cache-bom-…: Frankfurt සහ Mumbai, දෙකම hits (2026-12-09 දැක්කා).",
          ],
          [
            "එකපාර එන requests ගොඩක්",
            "නැති එකම file එකට, ඒවත් එකකට එකතු කරන්න පුළුවන් (Stale-While-Revalidate, step 4).",
          ],
        ),
      ],
      example: [code("text", "Edges දෙකක්, origin fetch එකයි", exampleCode.aShield)],
    },
  ),

  purging: step(
    "Purge කරන එක",
    "Kettle එකේ මිල වෙනස් වෙනවා (“මිල වෙනස් → 3700”). Deploy job එක CDN එකට කියනවා product එකේ tag එක තියෙන ඔක්කොම අයින් කරන්න (“purge tag: product-42”). Purge එක shield එකටයි හැම edge එකකටයි යනවා (“product-42: අයින් කළා”). Kai ගේ ඊළඟ request එක miss වෙලා එකපාරටම අලුත් මිල ලැබෙනවා (“අලුත් මිල එකපාරටම”). අලුත් app file එකකට purge එකක් ඕනේ නැහැ, මොකද ඒකේ නම අලුත් (“app.9f2e.js: purge නැහැ”).",
    {
      body: [
        p(
          "ප්‍රධාන library එකට kettle පොතේ වැරැද්දක් හම්බ වෙනවා. ඒක හැම branch එකකටම recall notice එකක් යවනවා: “Kettle පොත් shelf එකෙන් අයින් කරන්න!” ඊළඟ කියවන කෙනාට හදපු පොත ලැබෙනවා. ඒත් library එක අලුත් නමක් තියෙන අලුත්ම පොතක් print කරනකොට recall එකක් ඕනෙම නැහැ. තාම කාටවත් අලුත් එක නැහැ.",
        ),
      ],
      example: [p("Product recall එකක්: හැම කඩේම පරණ batch එක shelves වලින් අයින් කරනවා.")],
    },
    {
      body: [
        list(
          ["URL එකෙන් purge කරන එක", "එක address එකක් (සහ ඒකේ variants) අයින් කරන්න."],
          [
            "Tag එකෙන් purge කරන එක",
            "origin එක උත්තර වලට labels දානවා (Cloudflare වල Cache-Tag, Fastly වල Surrogate-Key), එක call එකකින් ඒ label එක තියෙන ඔක්කොම අයින් වෙනවා. CDNs දෙකම header එක users ට යන්න කලින් අයින් කරනවා. Cloudflare: එක purge එකකට tags 100 ක් දක්වා (docs දෙකම).",
          ],
          [
            "ඔක්කොම purge කරන එක",
            "මුළු cache එකම අයින් කරනවා. ඊට පස්සේ හැම තැනක්ම එකපාරටම miss වෙනවා (scenario “දවල් 12ට ඔක්කොම purge කරන එක”).",
          ],
          [
            "Soft purge",
            "Fastly copies මකනවා වෙනුවට stale කියලා mark කරනවා, ඉතින් අලුත් copy එකක් ගේනකම් ඒවා දෙන්න පුළුවන් (Fastly docs; Stale-While-Revalidate).",
          ],
          [
            "නැත්නම් purge කරන්න එපා",
            "version කරපු නමක් (app.9f2e.js) අලුත් key එකක්. නිතර වෙනස් වෙන files වලට CloudFront versioning නිර්දේශ කරනවා, එක හේතුවක් තමයි purge එකකට browsers වල හෝ වෙනත් caches වල copies අල්ලන්න බැරි එක (CloudFront docs).",
          ],
          [
            "Purges යන්නේ CDN එකට විතරයි",
            "browsers තමන්ගේ copies ඒවයේම max-age ඉවර වෙනකම් තියාගන්නවා (general). Strategy එකක් තෝරන එක ගැන තව: Cache Invalidation.",
          ],
        ),
      ],
      example: [code("http", "Tag එකක්, ඊට පස්සේ tag එකෙන් purge එකක්", exampleCode.purging)],
    },
  ),

  // ----- පරිච්ඡේදය 3: ප්‍රායෝගිකව ----------------------------------------------------------------
  "seeing-what-happened": step(
    "CDN එක කළේ මොකක්ද කියලා බලන එක",
    "Kai DevTools අරින් response headers බලනවා. එක CDN එකක file එකක් කියනවා caches දෙකක් උත්තර දුන්නා කියලා (“x-cache: HIT, HIT”). තව එකක් කියනවා origin එකෙන් අහන්න වුණා කියලා (“cf-cache-status: MISS”). Standard header එක ඒක මෙහෙම කියයි (“Cache-Status: CDN; hit”). Origin එකට කොච්චර traffic යනවද කියලා CDN එකේ dashboard එක පෙන්නනවා (“origin එකට 6% විතරයි”).",
    {
      body: [
        p(
          "Branch එකෙන් එන හැම පොතකම ඇතුළේ පොඩි stamp එකක් තියෙනවා: “අපේ shelf එකෙන්” නැත්නම් “ප්‍රධාන library එකෙන් order කළා”. Stamp එක බැලුවොත් ඔයාගේ පොත ආවේ කොහෙන්ද කියලා දැනගන්න පුළුවන්. තව, library එක order කරන්න වුණු පොත් ගණන ගණන් කරනවා.",
        ),
      ],
      example: [p("භාණ්ඩයක තියෙන “made in” label එක ඒක ආවේ කොහෙන්ද කියලා කියනවා.")],
    },
    {
      body: [
        list(
          [
            "Vendor headers",
            "Cloudflare වල CF-Cache-Status (HIT, MISS, EXPIRED, STALE, BYPASS, REVALIDATED, UPDATING, DYNAMIC), Fastly වල X-Cache සහ X-Served-By, CloudFront වල X-Cache (Cloudflare docs; අනිත් ඒවට general).",
          ],
          [
            "BYPASS හෝ DYNAMIC",
            "Cloudflare වල BYPASS කියන්නේ origin එකේ උත්තරය cache කරන්න එපා කිව්වා; DYNAMIC කියන්නේ ඒක කවදාවත් සුදුසු වුණේ නැහැ, default විදිහට HTML වගේ (Cloudflare docs).",
          ],
          [
            "Standard එක, Cache-Status",
            "cache එකකට එක entry එක ගානේ, origin එකට ළඟම එක මුලින්, hit හෝ fwd= එක්ක, uri-miss, vary-miss හෝ stale වගේ හේතුවක් එක්ක (RFC 9211). අපි කියවපු public files එකකින්වත් ඒක එව්වේ නැහැ (2026-12-09 දැක්කා).",
          ],
          [
            "Hit ratio",
            "CDN එක උත්තර දුන්න requests ප්‍රමාණය. Origin එකේ request ගණනත් බලන්න, මොකද shield එකක් hits ගණන් කරන විදිහ වෙනස් කරනවා (Fastly docs).",
          ],
          [
            "තැන් කීපයකින් test කරන්න",
            "හැම edge එකකටම තමන්ගේම copy එකක්, ඉතින් එක HIT එකක් කියන්නේ හැමෝටම එකක් ලැබෙනවා කියලා නෙවෙයි (general).",
          ],
        ),
      ],
      example: [code("http", "Headers කියවන එක", exampleCode.seeingWhatHappened)],
    },
  ),

  "a-front-end-on-a-cdn": step(
    "CDN එකක front end එකක්",
    "Shop එක deploy කරනවා. Deploy job එක page එක විතරක් purge කරනවා (“deploy: html tag purge”). අලුත් app file එක අලුත් නමක්, අවුරුද්දක් තියාගන්නවා (“app.9f2e.js · අවුරුද්දක්”), page එක එක පාරක් අලුතෙන් ගේනවා (“index.html: purge, අලුත්”). London වලදී Mia ගේ account page එක කෙලින්ම යනවා (“/api/me → BYPASS”), Kettle එකේ photo එක එයාගේ phone එක කියවන format එකෙන් එනවා (“kettle: avif හෝ webp”).",
    {
      body: [
        p(
          "Library එක දේවල් වෙනස් කරනකොට ඒක හරි දක්ෂයි. අලුත් පොත් වලට අලුත් නම්, ඉතින් ඒවා කවදාවත් පරණ ඒවා එක්ක පටලැවෙන්නේ නැහැ. Recall කරන්නේ ඉස්සරහ දොරේ තියෙන පොත් list එක විතරයි. ඔයාගේම library card එක කවදාවත් shelf එකේ තියන්නේ නැහැ. තව, හැම කියවන කෙනාටම kettle පින්තූරය ලැබෙන්නේ එයාට හොඳටම කියවන්න පුළුවන් කඩදාසියෙන්.",
        ),
      ],
      example: [
        p(
          "Sale දවසේ කඩේ window එකේ poster එක මාරු කරනවා, ඒත් shelves වල තියෙන භාණ්ඩ වල barcodes එහෙමමයි.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Hash කරපු files",
            "max-age=31536000, immutable, කවදාවත් purge කරන්නේ නැහැ (HTTP Cache-Control, step 7).",
          ],
          [
            "HTML",
            "browsers වලට Cache-Control: no-cache, CDN lifetime එකක් (CDN-Cache-Control හෝ s-maxage), Cache-Tag එකක්, deploy එකේදී ඒ tag එකෙන් purge එකක් (general, steps 4 සහ 6 ඇසුරෙන්). HTML cache කරන්නම සාමාන්‍යයෙන් rule එකක් ඕනේ (Cloudflare docs).",
          ],
          [
            "API reads",
            "shared data (products, මිල) වලට s-maxage සහ tags පාවිච්චි කරන්න පුළුවන්. පුද්ගලික ඕනම දෙයක් private, ඒක කෙලින්ම යනවා (Set-Cookie හෝ private වලට Cloudflare bypass කරනවා).",
          ],
          [
            "Images",
            "එක URL එකක්, Vary: Accept එක්ක formats ගොඩක්, නැත්නම් format එක තෝරන CDN image service එකක් (general). Key එක පොඩියට තියන්න: උත්තරය වෙනස් කරන දේට විතරක් vary කරන්න.",
          ],
          [
            "Platforms මේකෙන් සමහර දේවල් ඔයා වෙනුවෙන් කරනවා",
            "උදාහරණයක් විදිහට, Next.js ඒකේ hash කරපු files වලට අවුරුද්දක immutable lifetime එකක් යවනවා (HTTP Cache-Control, step 7). ඔයාගේ host එකේ CDN එක HTML සහ cookies එක්ක කරන්නේ මොකක්ද කියලා check කරන්න (general).",
          ],
          [
            "මෙතන නැහැ",
            "edge එකේ code run කරන එක Edge Computing; refresh කරන ගමන් stale දෙන එක Stale-While-Revalidate.",
          ],
        ),
      ],
      example: [code("text", "එක shop එකක්, උත්තර වර්ග හතරක්", exampleCode.aFrontEndOnACdn)],
    },
  ),

  // ----- Scenario: හැම link එකක්ම අලුත් ---------------------------------------------------------
  "a-key-for-every-email": step(
    "හැම email එකකටම key එකක්",
    "Shop එක 50,000 දෙනෙක්ට email කරනවා, හැම link එකකටම තමන්ගේම utm_id එකක්. CDN එකේ key එකේ query එක තියෙනවා, ඉතින් හැම click එකක්ම අලුත් key එකක්, miss එකක් (“utm_id=8121 → MISS”, “utm_id=8122 → MISS”). හැම click එකක්ම origin එකට යනවා (“origin requests ×4”), edges උදව් කරන එක නවත්තනවා (“hit ratio: 0%”).",
    {
      body: [
        p(
          "Library එක හැමෝටම ලියුමක් යවනවා, හැම ලියුමකම වෙනස් code එකක් තියෙනවා. ඔයා ලියුම branch එකට ගෙනාවම librarian ඔයාගේ හරියටම code එක තියෙන පෙට්ටියක් හොයනවා. එහෙම එකක් නැහැ! ඉතින් හැම කියවන කෙනෙක්ම branch එකට ප්‍රධාන library එකෙන් order කරන්න සලස්සනවා.",
        ),
      ],
      example: [p("එකම coat එකට වුණත් හැම ticket එකකටම අලුත් අංකයක් තියෙන coat check එකක්.")],
    },
    {
      body: [
        list(
          [
            "Tracking parameters cache එක කඩනවා",
            "key එකේ query එක තියෙනකොට (Cloudflare ගේ default එක), ?utm_id=8121 සහ ?utm_id=8122 වෙනස් keys, ඉතින් හැම එකක්ම miss වෙලා origin එකට යනවා (Cloudflare docs; general).",
          ],
          ["Campaign එකේ මුළු traffic එකම origin එකට", "ඒක වැඩිම කාර්යබහුල වෙලාවේ (general)."],
          [
            "Analytics වලට edge එක ඒවා තියාගන්න ඕනේ නැහැ",
            "page එකේ script එක browser එකේදී utm_* කියවනවා (general).",
          ],
        ),
      ],
      example: [code("text", "හැම click එකක්ම අලුත් key එකක්", exampleCode.aKeyForEveryEmail)],
    },
  ),

  "leave-utm-out": step(
    "utm key එකෙන් එළියේ තියන්න",
    "Shop එක CDN එකට කියනවා utm_* key එකෙන් එළියේ තියන්න (“utm_* key එකේ නැහැ”). දැන් හැම click එකකටම එකම copy එක හම්බ වෙනවා (“HIT · එකම key එක”), origin එක ආයෙත් සන්සුන් (“origin ආයෙත් සන්සුන්”).",
    {
      body: [
        p(
          "දැන් librarian ලියුමේ code එක නොසලකා kettle පොත විතරක් හොයනවා. හැමෝටම shelf එකෙන් එකම පොත ලැබෙනවා.",
        ),
      ],
      example: [p("Ticket එක නෙවෙයි, coat එක අනුව යන coat check එකක්.")],
    },
    {
      body: [
        list(
          [
            "Origin එක නොසලකන දේවල් අයින් කරන්න",
            "Cloudflare ට query string එක නොසලකන්න හෝ තෝරපු parameters key එකෙන් අයින් කරන්න පුළුවන්. Cache policy එකක් එකතු නොකරනවා නම් CloudFront query එක එළියේ තියනවා (docs දෙකම).",
          ],
          [
            "ඒක check කරන්න",
            "හදපු query එකක් තිබ්බත් නැතත් cdnjs සහ jsDelivr එකම copy එක දුන්නා (2026-12-09 දැක්කා).",
          ],
          [
            "පරිස්සමින්",
            "ඇත්තටම උත්තරය වෙනස් නොකරන parameters විතරක් අයින් කරන්න, නැත්නම් වෙනස් pages දෙකක් එක copy එකක් share කරනවා (general).",
          ],
        ),
      ],
      example: [code("text", "හැම click එකකටම එක key එකක්", exampleCode.leaveUtmOut)],
    },
  ),

  // ----- Scenario: දවල් 12ට ඔක්කොම purge කරන එක -------------------------------------------------
  "every-shelf-empty": step(
    "හැම shelf එකක්ම හිස්",
    "දවල් 12ට, වැඩිම කාර්යබහුල වෙලාවේ, කවුරුහරි typo එකක් හදලා “ඔක්කොම purge” ඔබනවා (“12:00ට ඔක්කොම purge”). හැම cache එකක්ම ඔක්කොම අයින් කරනවා (“ඔක්කොම අයින් · MISS”). දැන් හැම request එකක්ම origin එකට යනවා (“origin requests ×6000”). ඒකට ඉවසගන්න බැහැ (“503 Service Unavailable”).",
    {
      body: [
        p(
          "ප්‍රධාන library එකේ කෙනෙක් හැම පොතකටම recall එකක් යවනවා, දවල් කෑම වෙලාවේ, හැමෝම කියවන වෙලාවේ. දැන් හැම branch එකකම shelves හිස්, හැම branch එකක්ම එකම මොහොතේ ප්‍රධාන library එකට call කරනවා. Phone lines හිරවෙනවා, කාටවත් පොතක් ලැබෙන්නේ නැහැ.",
        ),
      ],
      example: [
        p(
          "රටේ හැම supermarket එකක්ම එකපාරටම shelves හිස් කරලා, එකම වෙලාවේ factory එකෙන් order කරන එක.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "ඔක්කොම purge කරන එකෙන් හැම request එකක්ම miss එකක් වෙනවා",
            "හැම තැනකම එකපාරටම (Cloudflare: purge කරපු content MISS එකකට බල කරනවා). CDN එක අල්ලගත්ත traffic එක origin එකට එකපාරටම පේනවා, ඒක සාමාන්‍ය බරට වඩා ගොඩක් ගුණයක් වෙන්න පුළුවන් (general).",
          ],
          [
            "Shield එක උදව් කරනවා",
            "edges ගේ misses අඩු origin fetches වලට හරවලා (step 5), ඒත් ඒකත් හිස් කළා (general).",
          ],
        ),
      ],
      example: [code("text", "දවල් 12ට එක button එකක්", exampleCode.everyShelfEmpty)],
    },
  ),

  "purge-by-tag-softly": step(
    "Tag එකෙන්, හෙමින් purge කරන එක",
    "ඊළඟ පාර deploy job එක page එකේ tag එක විතරක් purge කරනවා, හෙමින් (“soft purge: html tag”). Edges ටික වෙලාවක් පරණ copy එක දෙනවා (“stale copy එක දෙනවා”), shield එක හැමෝටම අලුත් copy එකක් ගේනවා (“හැමෝටම refresh 1යි”). Origin එකට ඒක දැනෙන්නෙවත් නැහැ (“origin සන්සුන්”).",
    {
      body: [
        p(
          "මේ පාර library එක recall කරන්නේ typo එක තියෙන එක පොත විතරයි. අලුත් එක එනකම් විනාඩි කීපයක් branches වලට පරණ එක දිගටම දෙන්න පුළුවන්. ප්‍රධාන library එකට යවන්න තියෙන්නේ අලුත් copy එකක් විතරයි, depot එකට.",
        ),
      ],
      example: [p("කඩේ ඇරලා තියෙද්දිම window එකේ එක poster එකක් මාරු කරන එක.")],
    },
    {
      body: [
        list(
          [
            "වෙනස් වුණු දේ විතරක් purge කරන්න",
            "tags (Cache-Tag, Surrogate-Key) අනිත් ඔක්කොම cache කරලා තියනවා (step 6).",
          ],
          [
            "Soft purge",
            "copies මකනවා වෙනුවට stale කියලා mark කරනවා. stale-while-revalidate එක්ක, එක fetch එකකින් refresh වෙනකම් users ට පරණ copy එක ලැබෙනවා (Fastly docs; Stale-While-Revalidate).",
          ],
          [
            "ඔක්කොම purge කරන එක නවත්තන්න",
            "වැඩිම කාර්යබහුල වෙලාවල, purge එකක් ඕනේ නැති version කරපු නම් වලට කැමති වෙන්න (CloudFront docs; general).",
          ],
        ),
      ],
      example: [code("text", "සන්සුන් purge එකක්", exampleCode.purgeByTagSoftly)],
    },
  ),
};
