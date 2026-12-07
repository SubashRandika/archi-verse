import { code, leadInList as list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * HTTP Cache-Control module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical
 * terms stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/http-cache-control.md (approved 2026-12-04).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: Fresh ද stale ද -----------------------------------------------------------
  "no-caching": step(
    "Caching නැහැ",
    "Laptop එක product 42 ඉල්ලනවා. Request එක browser cache එක හරහා Shop server එකට යනවා, උත්තරය එන්නේ Cache-Control: no-store එක්ක, ඒ නිසා browser cache එක මුකුත් තියාගන්නේ නැහැ (“no-store · තියාගත්තේ නැහැ”). Shopper ආයෙත් page එක open කරනවා, මුළු ගමනම ආයෙත් වෙනවා (“දෙවෙනි පාර · ආයෙත් download”). පිටිපස්සේ තියෙන CDN එක අඳුරේ: ඒක එකතු වෙන්නේ පියවර 4දී.",
    {
      body: [
        p(
          "කඩේ catalogue එක කියවන්න ඕනේ හැම පාරම, ඔයා කඩේ වෙනකම්ම ඇවිදගෙන ගිහින් අලුත්ම copy එකක් ගන්නවා, විනාඩි පහකට කලින් එකක් ගත්තත්. ඒක හෙමින්, කඩේටත් හැමෝටම හැම පාරම copy එකක් print කරන්න වෙනවා.",
        ),
      ],
      example: [
        p("හැම හවසම එකම පොත ගන්න library එකට යනවා වගේ, මොකද ඔයා හැමදාම ඒක දොරකඩදීම ආපහු දෙනවා."),
      ],
    },
    {
      body: [
        list(
          [
            "Cache-Control",
            "කියන්නේ පාරේ තියෙන හැම cache එකකටම මේ response එකට කරන්න පුළුවන් දේ කියන response header එක: තියාගන්නවද නැද්ද, කොච්චර කල්ද, කාටද share කරන්න පුළුවන් (RFC 9111).",
          ],
          [
            "no-store",
            "කියන්නේ ඇත්තටම මුකුත් තියාගන්නේ නැහැ: හැම visit එකකටම මුළු round trip එකක් සහ මුළු body එකම යනවා, shopper ටත් server එකටත්.",
          ],
          [
            "Header එකක් නැති එක “cache කරන්න එපා” කියන එක නෙවෙයි.",
            "Cache-Control නැති response එකක් වුණත් ටික කාලයක් තියාගෙන ආයෙ පාවිච්චි කරන්න පුළුවන්: heuristic caching. RFC 9111 යෝජනා කරන්නේ Last-Modified එකේ ඉඳන් ගිය කාලෙන් 10% වගේ උපරිමයක්, ඒ නිසා අවුරුද්දකට කලින් වෙනස් කරපු file එකක් සති ගාණකට ආයෙ පාවිච්චි වෙන්න පුළුවන්. හැමවෙලේම පැහැදිලි Cache-Control එකක් යවන්න.",
          ],
        ),
      ],
      example: [code("http", "මුකුත් තියාගන්න බැහැ", exampleCode.noStore)],
    },
  ),

  "max-age": step(
    "Expire වෙන වෙලාවක් තියෙන copy එකක්",
    "මේ පාර උත්තරයේ Cache-Control: max-age=600 තියෙනවා, browser cache එක ඒක තියාගන්නවා (“තියාගත්තා · තත්පර 600ක් fresh”). Shopper ආයෙත් page එක open කරනවා: request එක browser cache එකේදීම නවතිනවා, ඒක එතනම උත්තර දෙනවා (“cache එකෙන් · request නැහැ”). Shop server එකට මුකුත් යන්නේ නැහැ.",
    {
      body: [
        p(
          "දැන් කඩේ කියනවා: “මේ copy එක තියාගන්න, ඒක විනාඩි දහයකට හොඳයි”. ඔයාගේ browser එක ඒක තමන්ගේම පොඩි අල්මාරියේ දානවා. ඊළඟ පාර, කඩේට ඇවිදගෙන යනවා වෙනුවට අල්මාරියෙන් copy එක ගන්නවා.",
        ),
      ],
      example: [p("“Best before” දවසක් තියෙන කිරි වගේ: ඒ වෙනකම් ඔයා fridge එකෙන්ම ගන්නවා.")],
    },
    {
      body: [
        list(
          ["Private cache එකක්", "අයිති එක user කෙනෙකුට: browser එකේ HTTP cache එක."],
          [
            "Fresh ද stale ද:",
            "තියාගත්තු response එකක් fresh, ඒකේ age එක max-age තත්පර වලට අඩු වෙනකම්, server එකෙන් අහන්නේ නැතුව ආයෙ පාවිච්චි කරන්න පුළුවන්. ඊට පස්සේ ඒක stale (පියවර 3).",
          ],
          [
            "Requests බිංදුවයි:",
            "fresh hit එකක් කිසිම දෙයක් යවන්නේ නැහැ, ඒක ඕනම server එකකට වඩා ඉක්මනයි. අනිත් පැත්ත: copy එක stale වෙනකම්, server එකට ඒක ආපහු ගන්න බැහැ.",
          ],
          ["Expires", "කියන්නේ දවසකින් එකම දේ කියන පරණ ක්‍රමය; දෙකම තියෙනවා නම්, දිනන්නේ max-age."],
        ),
      ],
      example: [
        code("http", "විනාඩි දහයකට fresh", exampleCode.maxAge),
        code("text", "Copy එකේ ජීවිතේ", exampleCode.timeline),
      ],
    },
  ),

  "stale-then-checked": step(
    "Stale, ඊට පස්සේ check කළා",
    'විනාඩි දහයකට පස්සේ copy එක stale (“විනාඩි 10කට පස්සේ · stale”). Laptop එක ආයෙත් අහනවා; browser cache එක ඒකේ copy එක විසි කරන්නේ නැහැ, version "v7" තාම අලුත්ම එකද කියලා Shop server එකෙන් අහනවා (If-None-Match: "v7"). ඔව්: 304 Not Modified, body එකක් නැහැ. Browser cache එක ඒකේ copy එක පාවිච්චි කරලා ආයෙත් fresh කියලා ගණන් කරනවා (“304 · ආයෙත් තත්පර 600ක් fresh”).',
    {
      body: [
        p(
          "විනාඩි දහයකට පස්සේ copy එක පරණ වෙලා ඇති, ඒ නිසා ඔයාගේ browser එක කඩෙන් අහනවා: “මා ළඟ version 7 තියෙනවා, ඒක තාම අලුත්ම එකද?” කඩේ කියනවා “ඔව්, තාම එහෙමමයි”, ඒක හරිම කෙටි උත්තරයක්. ඔයාගේ browser එක තව විනාඩි දහයකට ඒකේ copy එකම පාවිච්චි කරනවා.",
        ),
      ],
      example: [
        p(
          "අලුත් flyer එකක් ගන්නවා වෙනුවට, ඔයාගේ පරණ flyer එකේ තියෙන වෙලාවල් තාම හරිද කියලා සිනමා හලට call කරලා අහනවා වගේ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Revalidation:",
            "validator එකක් (ETag හරි Last-Modified හරි) තියෙන stale copy එකක් conditional request එකක් වෙනවා (If-None-Match, If-Modified-Since). HTTP Protocol, පියවර 3 බලන්න.",
          ],
          [
            "304 එකක් තියාගත්තු response එක fresh කරනවා:",
            "ඒකේ headers තියාගත්තු ඒවා update කරනවා, ඒ නිසා අලුත් max-age එක දැන් ඉඳන් ආයෙ පටන් ගන්නවා. යන්නේ headers විතරයි, body එක නෙවෙයි.",
          ],
          [
            "must-revalidate:",
            "සමහර වෙලාවට caches stale copy එකක් දෙන්න පුළුවන් (උදාහරණයක් විදිහට server එකට යන්න බැරි වෙලාවට). must-revalidate ඒක තහනම් කරනවා: check එක fail වුණොත්, cache එක ඒ වෙනුවට error එකකින් (සාමාන්‍යයෙන් 504) උත්තර දෙනවා.",
          ],
          [
            "හිතාමතාම stale දෙන එක",
            "background එකේ check කරන ගමන් කියන්නේ stale-while-revalidate, ඒක වෙනම module එකක්.",
          ],
        ),
      ],
      example: [code("http", "Conditional request එකකුයි ඒකේ 304 එකයි", exampleCode.revalidate)],
    },
  ),

  // ----- පරිච්ඡේදය 2: Copy එකක් තියාගන්න පුළුවන් කාටද -------------------------------------------
  "shared-cache": step(
    "Shared cache එකක්: CDN එක",
    "කඩේ ඒකේ server එකට ඉස්සරහින් CDN එකක් දානවා. දැන් product එක එන්නේ Cache-Control: max-age=60, s-maxage=600 එක්ක. Laptop එකේ request එක CDN එක හරහා Shop server එකට යනවා; ආපහු එන ගමන් CDN එක copy එකක් තියාගන්නවා (“තියාගත්තා · තත්පර 600ක් share”), browser cache එකත් එකක් තියාගන්නවා (“browser එකේ තත්පර 60යි”). ඊට පස්සේ phone එක එකම product එක ඉල්ලනවා: CDN එක Age: 42 එක්ක ඒකේ copy එකෙන් උත්තර දෙනවා (“CDN එකෙන් · Age: 42”), Shop server එකෙන් කිසිම දෙයක් අහන්නේ නැහැ (“request 1 · shoppers 2”).",
    {
      body: [
        p(
          "කඩේ ඔයාගේ පාර ළඟ පොඩි kiosk එකක් අරිනවා, ඒක හැමෝටම catalogue එකේ copies තියාගන්නවා. මුලින්ම අහන කෙනා නිසා kiosk එක එකක් ගේනවා; ඊට පස්සේ හැමෝම තමන්ගේ copy එක kiosk එකෙන් ගන්නවා, ගොඩක් ළඟින්, ගොඩක් ඉක්මනින්. කඩේට යවන්න වුණේ එක copy එකයි.",
        ),
      ],
      example: [
        p("පත්තර කඩේ වගේ: පත්තරේ print කරන්නේ එක පාරයි, ඔයාගේ පාරේ හැමෝම තමන්ගේ copy එක හන්දියෙන් ගන්නවා."),
      ],
    },
    {
      body: [
        list(
          [
            "Shared cache එකක්",
            "users ගොඩකට responses තියාගන්නවා: CDN එකක්, reverse proxy එකක්. max-age තියෙන response එකක් දැනටමත් share කරන්න පුළුවන්; public ඕනේ විශේෂ අවස්ථා වලට විතරයි, Authorization තියෙන request එකකට එන response එකක් වගේ.",
          ],
          [
            "s-maxage",
            "shared caches වලට තමන්ගේම කාලයක් දෙනවා, ඒවට විතරක් max-age override කරලා: මෙතන CDN එක product එක විනාඩි 10ක් තියාගන්නවා, browsers විනාඩි 1ක්. ඒ වගේම CDN එකේ stale copy එකක් ආයෙ පාවිච්චි කරන්න කලින් check කරන්න ඕනේ.",
          ],
          [
            "Age",
            "කියන්නේ copy එක shared caches වල කොච්චර කල් තිබුණද කියලා. Phone එකේ browser එක ඒක ගණන් කරනවා: max-age=60 සහ Age: 42 එක්ක, ඒකේ copy එක fresh තව තත්පර 18ක් විතරයි.",
          ],
          [
            "Cache key එක",
            "URL එක (සහ method එක). Vary ඒකට request headers එකතු කරනවා: Vary: Accept-Language English සහ සිංහල versions වෙන් කරලා තියනවා. Vary: User-Agent එපා (variants දහස් ගාණක්, ඒ නිසා hits නැති තරම්).",
          ],
          [
            "CDN එකේ තව දේවල්:",
            "එකම වෙලාවට එන එකම requests එකක් කරන්න පුළුවන්; CDN-Cache-Control (RFC 9213) CDNs වලට විතරක් කාලයක් දෙනවා; සාමාන්‍යයෙන් CDN එකක් ඕන වෙලාවක purge කරන්න පුළුවන් (CDN Caching, Cache Invalidation). URL එකකට සාර්ථක POST, PUT හරි DELETE හරි ආවොත්, පාරේ තියෙන caches ඒකේ copy එක අයින් කරනවා.",
          ],
        ),
      ],
      example: [code("http", "Server එකෙන්, ඊට පස්සේ CDN එකෙන්", exampleCode.shared)],
    },
  ),

  private: step(
    "මේ browser එකට විතරයි: private",
    "Laptop එක shopper ගේම account එක ඉල්ලනවා (GET /api/me, session cookie එක්ක). උත්තරය Cache-Control: private, max-age=60: CDN එක ඒක තියාගන්නේ නැතුව ඉස්සරහට යවනවා (“private · මෙතන තියාගන්නේ නැහැ”), browser cache එක ඒක තියාගන්නවා (“මේ browser එකට විතරයි”).",
    {
      body: [
        p(
          "ඔයාගේම shopping list එක ඔයාට විතරයි. Kiosk එක ඒක ඔයාට දෙනවා, හැබැයි කවදාවත් වෙන කාටවත් copy එකක් තියාගන්නේ නැහැ. ඒක තියාගන්න පුළුවන් ගෙදර ඔයාගේම අල්මාරියට විතරයි.",
        ),
      ],
      example: [
        p(
          "ඔයාගේ නම තියෙන ලියුමක් වගේ: post office එක ඒක ගෙනත් දෙනවා, හැබැයි අල්ලපු ගෙවල් වලට copies හදන්නේ නැහැ.",
        ),
      ],
    },
    {
      body: [
        list(
          ["private:", "shared caches වලට response එක තියාගන්න බැහැ; browser එකේ cache එකට පුළුවන්."],
          [
            "Cookies ඔයාව බේරගන්නේ නැහැ.",
            "Cookie එකක් cache key එකේ කොටසක් නෙවෙයි, ඒක තියෙන නිසා response එකක් private වෙන්නේත් නැහැ: private නැත්නම්, origin එකේ headers පිළිපදින CDN එකක් account page එක තියාගෙන ඊළඟ shopper ට දෙන්න පුළුවන් (scenario “Shared cache එකක පෞද්ගලික data”). Vary: Cookie වෙනුවට private පාවිච්චි කරන්න.",
          ],
          [
            "private කියන්නේ රහස්‍යභාවය නෙවෙයි:",
            "ඒකෙන් තීරණය වෙන්නේ copies තියාගන්න පුළුවන් කොහේද කියන එක විතරයි; content එකට තාමත් HTTPS ඕනේ.",
          ],
          ["පෞද්ගලික pages වලට පොදු setting එකක්:", "Cache-Control: no-cache, private (පියවර 6)."],
        ),
      ],
      example: [code("http", "Browser එක විතරක් තියාගන්න account එකක්", exampleCode.private)],
    },
  ),

  "no-cache-vs-no-store": step(
    "no-cache සහ no-store",
    "Requests දෙකක්. Stock level එක එන්නේ no-cache එක්ක: browser cache එකේ copy එකක් තියෙනවා, හැබැයි මුලින් අහන්න ඕනේ. ඒක CDN එක හරහා Shop server එකෙන් check කරලා, 304 අරගෙන, ඒකේ copy එක පාවිච්චි කරනවා (“no-cache · ඇහුවා · 304”). ඊට පස්සේ save කරපු cards එන්නේ no-store එක්ක: request එක මුළු පාරම යනවා, මුළු උත්තරයම එනවා, කිසිම cache එකක් ඒක තියාගන්නේ නැහැ (“no-store · තියාගත්තේ නැහැ”).",
    {
      body: [
        p(
          "නීති දෙකක්. “තියාගන්න, හැබැයි පාවිච්චි කරන්න කලින් මට call කරන්න” කියන්නේ no-cache: ඔයා කොළේ තියාගන්නවා, හැම පාරම ඒක තාම හරිද කියලා කඩෙන් අහනවා. “කොහෙත්ම තියාගන්න එපා” කියන්නේ no-store: හැම පාරම අලුත් එකක් අරගෙන පස්සේ ඒක විසි කරනවා.",
        ),
      ],
      example: [
        p(
          "no-cache කියන්නේ ඔයා තියාගෙන, හැම ගමනකටම කලින් online check කරන කෝච්චි timetable එකක්; no-store කියන්නේ ඔයාගේ card number එක තියෙන, එතනම ඉරලා දාන receipt එකක්.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "no-cache කියන්නේ “cache කරන්න එපා” නෙවෙයි.",
            "Caches වලට response එක තියාගන්න පුළුවන්, හැබැයි හැම පාරම ආයෙ පාවිච්චි කරන්න කලින් revalidate කරන්න ඕනේ. ETag එකක් තියෙනවා නම්, ගොඩක් උත්තර පොඩි 304 එකක්.",
          ],
          [
            "no-store:",
            "කිසිම cache එකකට ඒක තියාගන්න බැහැ. Sensitive data වලට පාවිච්චි කරන්න. ඒකට වියදමක් තියෙනවා: හැම visit එකකටම ඔක්කොම download වෙනවා, no-store එක්ක යවන pages වලට browser එකේ back/forward cache එක නොලැබෙන්න පුළුවන්.",
          ],
          [
            "no-store අයින් කරන්නේ නැහැ",
            "එකම URL එකට කලින් තියාගත්තු copy එකක්; හැම පාරම browser එකට check කරන්න කියන්නේ no-cache විතරයි.",
          ],
          [
            "“Kitchen-sink” header එක එපා",
            "(no-store, no-cache, max-age=0, must-revalidate, proxy-revalidate): MDN ඒ වෙනුවට no-cache (පෞද්ගලික data වලට private එක්ක) recommend කරනවා.",
          ],
        ),
      ],
      example: [
        code("http", "හැම පාරම check කරනවා, කවදාවත් තියාගන්නේ නැහැ", exampleCode.noCacheNoStore),
      ],
    },
  ),

  // ----- පරිච්ඡේදය 3: ප්‍රායෝගිකව ---------------------------------------------------------------
  "hashed-files": step(
    "Hashed files සහ හැමවෙලේම check කරන HTML",
    "කඩේ අලුත් version එකක් deploy කරනවා (“deploy කළා · app.8c1d.js”). Laptop එක කඩේ open කරනවා: index.html no-cache, ඒ නිසා ඒක CDN එක හරහා check වෙනවා, අලුත් HTML එක එනවා (“index.html check කළා · අලුත්”). ඒක පෙන්නන්නේ app.8c1d.js, ඒක තාම කිසිම cache එකක නැහැ, ඒ නිසා එක පාරක් download කරලා අවුරුද්දකට තියාගන්නවා (“app.8c1d.js · අවුරුද්දකට”). පරණ app.3f9a.js ආයෙ කවුරුත් ඉල්ලන්නේ නැහැ.",
    {
      body: [
        p(
          "කඩේ උපදෙස් page එක හැමවෙලේම check වෙනවා, ඒ නිසා ඔයා හැමවෙලේම අලුත්ම version එක දන්නවා. ඒකෙන් පෙන්නන ලොකු කෑලි වල නමේම ඒවායේ version එක තියෙනවා: “app number 8c1d”. කඩේ කෑල්ලක් වෙනස් කළාම, ඒකට අලුත් නමක් ලැබෙනවා, ඒ නිසා ඔයාගේ browser එකට පරණ ඒවා කවදාවත් පැටලෙන්නේ නැතුව ගොඩක් කල් තියාගන්න පුළුවන්.",
        ),
      ],
      example: [
        p(
          "“Jar 8c1d එකේ sauce එක පාවිච්චි කරන්න” කියන recipe පොතක් වගේ: අලුත් sauce එකකට අලුත් jar number එකක්, ඒ නිසා ඔයා කවදාවත් වැරදිලාවත් පරණ එක පාවිච්චි කරන්නේ නැහැ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Cache busting:",
            "build එක හැම file නමකටම content hash එකක් දානවා (app.8c1d.js). වෙනස් වුණු file එකකට අලුත් URL එකක්, ඒ නිසා පරණ URL එක අවුරුද්දකට safe විදිහට cache කරන්න පුළුවන්: max-age=31536000, immutable.",
          ],
          [
            "immutable",
            "(RFC 8246) කියන්නේ file එක fresh කාලේ වෙනස් වෙන්නේ නැහැ කියලා, ඒ නිසා reload එකකදීවත් ඒක revalidate වෙන්නේ නැහැ. (Chrome කොහොමත් reload එකේදී subresources revalidate කරන එක නැවැත්තුවා.)",
          ],
          [
            "HTML එකේ නම වෙනස් කරන්න බැහැ,",
            "ඒ නිසා ඒකට no-cache (ETag එකකුත් එක්ක): හැම visit එකකදීම ඒක check වෙනවා, සාමාන්‍යයෙන් 304 එකකින්, deploy එකක් users ලට ලැබෙන්නේ ඊළඟ visit එකේදී.",
          ],
          [
            "Frameworks ඔයා වෙනුවෙන් මේක කරනවා:",
            "Next.js ඒකේ hashed files වලට public, max-age=31536000, immutable යවනවා, ඒක override කරන්න දෙන්නෙත් නැහැ; Vite docs HTML එකට no-cache ඉල්ලනවා.",
          ],
        ),
      ],
      example: [code("http", "Page එක, ඊට පස්සේ ඒකේ අලුත් bundle එක", exampleCode.hashed)],
    },
  ),

  "front-end": step(
    "Front end එකේ පැත්ත",
    'කඩේ code එක fetch("/api/products/42") call කරනවා. Copy එක fresh, ඒ නිසා browser cache එක උත්තර දෙනවා (“DevTools: (disk cache)”). ඊට පස්සේ code එක cache: "no-cache" එක්ක අහනවා: browser එක CDN එක හරහා Shop server එකෙන් check කරලා 304 ගන්නවා (“cache: "no-cache" · 304”).',
    {
      body: [
        p(
          "කඩේම code එකට කියන්න පුළුවන් ඒකට copies ඕනේ කොහොමද කියලා: “පුළුවන් නම් අල්මාරියෙන් ගන්න” හරි “කරුණාකරලා මුලින් කඩෙන් check කරන්න” හරි. Browser එකේ developer tools වල ඔයාට බලන්න පුළුවන් හැම උත්තරයක්ම ආවේ කොහෙන්ද කියලා: කඩෙන්ද, අල්මාරියෙන්ද.",
        ),
      ],
      example: [p("යාළුවෙකුට කියනවා වගේ “ඔයා ළඟ අද පත්තරේ තියෙනවා නම් ඒක දෙන්න, නැත්නම් අලුත් එකක් ගේන්න”.")],
    },
    {
      body: [
        list(
          [
            "fetch() default විදිහට HTTP cache එක පිළිපදිනවා.",
            "ඒකේ cache option එක ඒක වෙනස් කරනවා: no-cache (හැමවෙලේම revalidate), reload (cache එක පනිනවා, ඊට පස්සේ තියාගන්නවා), no-store, සහ force-cache (ඕනම copy එකක්, stale වුණත්).",
          ],
          [
            "Reload සහ force reload:",
            "reload එකක් page එක revalidate කරනවා (validators එක්ක Cache-Control: max-age=0); force reload එකක් ආයෙත් ඔක්කොම ඉල්ලනවා (Cache-Control: no-cache, validators නැහැ).",
          ],
          [
            "DevTools:",
            "browser එකෙන් පිට නොගිය උත්තර වලට Chrome එකේ Network panel එකේ Size column එකේ “(disk cache)” හරි “(memory cache)” හරි පෙන්නනවා. “Disable cache” එකෙන් පළවෙනි visit එකක් test කරන්න පුළුවන්.",
          ],
          [
            "Data library එකක cache එක වෙනම දෙයක්:",
            "TanStack Query සහ SWR උත්තර memory එකේ තියාගන්නේ තමන්ගේම නීති වලට (TanStack Query වල staleTime), HTTP cache එකට උඩින්. ඔයා tune කරන්නේ මොකක්ද කියලා දැනගන්න.",
          ],
        ),
      ],
      example: [code("text", "fetch() සහ HTTP cache එක", exampleCode.fetchModes)],
    },
  ),

  // ----- Scenario: HTML දවසකට cache කළා ----------------------------------------------------------
  "old-page-new-server": step(
    "පරණ page එක, අලුත් server එක",
    "ඊයේ index.html යැව්වේ max-age=86400 එක්ක, ඒ නිසා browser cache එක තාම ඒක fresh කියලා ගණන් කරනවා. රෑ කඩේ deploy කළා: පරණ files server එකෙන් අයින් කළා (“deploy · පරණ files අයින් කළා”), CDN එක purge කළා (“deploy එකේදී purge කළා”). Laptop එක කඩේ open කරනවා: පරණ HTML එක කෙලින්ම browser cache එකෙන් එනවා (“පරණ index.html · දවසක් fresh”). Shopper Checkout click කරනවා: page එක checkout.71ab.js load කරනවා, ඒක මේ laptop එකේ කවදාවත් load වෙලා නැහැ. Request එක purge කරපු CDN එක හරහා Shop server එකට යනවා, ඒක ළඟ දැන් ඒක නැහැ (“404 · checkout.71ab.js නැහැ”).",
    {
      body: [
        p(
          "ඔයාගේ browser එක ඊයේ උපදෙස් page එක මුළු දවසක්ම තියාගත්තා. ඒකේ තාම කියනවා “jar 71ab එකේ checkout එක පාවිච්චි කරන්න” කියලා, හැබැයි කඩේ ඒ jar එක ඊයේ රෑ විසි කළා. ඔයා Checkout click කරනවා, මුකුත් වෙන්නේ නැහැ.",
        ),
      ],
      example: [
        p(
          "ගිය සතියේ වහපු කඩේ counter එකකට ඔයාව යවන පරණ shopping guide එකක් වගේ: එතනට යනකම් guide එක හරි වගේ පේනවා.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "තියාගත්තු response එකක් ආපහු ගන්න බැහැ:",
            'copy එක stale වෙනකම් server එකට ඒ browser එකෙන් කිසිම දෙයක් අහන්න ලැබෙන්නේ නැහැ (Clear-Site-Data: "cache" යන්නේ වෙන request එකක් කරන browser එකකට විතරයි).',
          ],
          [
            "Lazy load කරන chunks මුලින්ම fail වෙනවා,",
            "මොකද ඒවා තාම cache එකේ නැහැ; පරණ main bundle එක තාම තියෙනවා, ඒ නිසා page එක open වෙනවා. Vite docs deploy එකකට පස්සේ හරියටම මේක විස්තර කරනවා.",
          ],
          [
            "විසඳුම්:",
            "HTML එකට no-cache (පියවර 7), කලින් build එකේ files ටික කාලයක් online තියන එක (open කරලා තියන tabs වලටත් ඒක උදව් වෙනවා), සහ chunk එකක් fail වුණාම reload කරන එක (vite:preloadError).",
          ],
        ),
      ],
      example: [code("text", "Laptop එකට පේන දේ", exampleCode.oldPage)],
    },
  ),

  // ----- Scenario: Shared cache එකක පෞද්ගලික data ------------------------------------------------
  "wrong-account": step(
    "වැරදි account එක",
    "Account page එක යවන්නේ Cache-Control: max-age=60 එක්ක, private නැතුව. Laptop එක (Shopper A) මුලින් අහනවා; CDN එක copy එකක් තියාගන්නවා (“තියාගත්තා · හැමෝටම තත්පර 60”). තත්පර දොළහකට පස්සේ phone එක (Shopper B, වෙනස් cookie එකක් එක්ක) /api/me ඉල්ලනවා. URL එක එකයි, ඒ නිසා CDN එක Age: 12 එක්ක ඒකේ copy එකෙන් උත්තර දෙනවා, phone එක Shopper A ගේ නමයි email එකයි පෙන්නනවා (“Shopper A ගේ account එක”).",
    {
      body: [
        p(
          "Kiosk එක ඔයාගේ shopping list එකේ copy එකක් catalogue එකක් වගේ තියාගත්තා. ඔයාගේ අල්ලපු ගෙදර කෙනා “මගේ list එක” ඉල්ලුවාම, kiosk එක එයාට දුන්නේ ඔයාගේ එක.",
        ),
      ],
      example: [
        p(
          "කොකු number එකෙන් විතරක් කබා දෙන cloakroom එකක් වගේ: කොකු 12 ඉල්ලන ඕනම කෙනෙකුට ඒකේ තියෙන කබාය ලැබෙනවා, ඒක කාගේ වුණත්.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Cache key එක URL එක;",
            "Cookie header එක ඒකේ කොටසක් නෙවෙයි. RFC 9111 shared caches නවත්තන්නේ Authorization තියෙන requests වලට responses ආයෙ පාවිච්චි කරන එක විතරයි (response එක අවසර දෙන්නේ නැත්නම්), cookies තියෙන ඒවා නෙවෙයි.",
          ],
          [
            "විසඳුම:",
            "පෞද්ගලික ඕනම දෙයකට private (හරි no-cache, private), සහ ඔයාගේ CDN එක default විදිහට cookies සහ Set-Cookie එක්ක මොකද කරන්නේ කියලා check කරන්න.",
          ],
        ),
      ],
      example: [code("text", "Shoppers දෙන්නෙක්, එක copy එකක්", exampleCode.wrongAccount)],
    },
  ),
};
