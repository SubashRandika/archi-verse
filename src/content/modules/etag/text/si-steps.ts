import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * ETag module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical terms stay in
 * English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/etag.md (approved 2026-12-09).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: හැම version එකකටම label එකක් ------------------------------------------------
  "sticker-on-every-version": step(
    "හැම version එකකටම sticker එකක්",
    'Kai Kettle එකේ page එක අරිනවා. Request එක browser cache එකයි CDN එකයි හරහා Shop server එකට යනවා, server එක row එක කියවනවා (“Kettle · version 7”). Server එක තමන්ගේ උත්තරයට label එකක් දානවා (“ETag: "v7" · strong”), browser cache එක copy එක label එකත් එක්කම තියාගන්නවා (“"v7" එක්ක තියාගත්තා”). Weak label එකක නම් W/ එකක් තියෙනවා (“W/ = තේරුම විතරයි සමාන”). CDN එක request එක ඉස්සරහට යවනවා විතරයි; ඒකේ පැත්ත step 5 එකේ පෙන්නනවා.',
    {
      body: [
        p(
          "ටීචර් පන්තියේ බිත්තියේ චිත්‍ර එල්ලනවා, හැම චිත්‍රයකටම අංකයක් තියෙන පොඩි sticker එකක් තියෙනවා. ටීචර් චිත්‍රයක් ආයෙත් අඳිනකොට ඒකට අලුත් sticker එකක් ලැබෙනවා. ඔයා චිත්‍රය අංක 7 ගේ photo එකක් අරන් අංකය මතක තියාගන්නවා. සමහර වෙලාවට ටීචර් “W” එකක් තියෙන විශේෂ sticker එකක් දානවා. ඒකේ තේරුම “මම ආයෙත් trace කළත් මේක එහෙමමයි වගේ පේන්නේ”.",
        ),
      ],
      example: [p("Print කරපු timetable එකක version අංකය: “Edition 7”.")],
    },
    {
      body: [
        list(
          [
            "ඇතුළත නොපේන label එකක්",
            "server එක quotes ඇතුළේ string එකක් තෝරනවා. Clients ඒක තියාගෙන ආපහු යවනවා, ඒකේ තේරුමක් හොයන්නේ නැහැ (RFC 9110 §8.8.3).",
          ],
          ["Strong, default එක", "200 body එකක bytes වෙනස් වෙන හැම වෙලාවකම වෙනස් වෙනවා (§8.8.1)."],
          [
            'Weak, W/"v7"',
            "server එක සමාන කියලා ගණන් ගන්න වෙනස්කම් වලදී එහෙමම තියෙන්න පුළුවන්. Label එකක් strong නැත්නම් server එක ඒකට W/ දාන්නම ඕනේ (MUST, §8.8.3).",
          ],
          [
            "සසඳන ක්‍රම දෙකක්",
            "strong comparison එකට එකම text එක තියෙන strong labels දෙකක් ඕනේ, weak comparison එකට එකම text එක විතරක් ඇති (§8.8.3.2). Cache checks weak පාවිච්චි කරනවා, edits strong (steps 2 සහ 7).",
          ],
          [
            "සාරාංශය",
            "HTTP Protocol එකේ ETag හඳුන්වලා දුන්නා, HTTP Cache-Control එකේ (step 3) check එක පෙන්නුවා. මේ module එක විස්තර වලට යනවා.",
          ],
        ),
      ],
      example: [code("text", "Strong සහ weak comparison", exampleCode.stickerOnEveryVersion)],
    },
  ),

  "still-the-same": step(
    "තාම එකමද?",
    'විනාඩි දහයකට පස්සේ copy එක stale (“විනාඩි 10 පස්සේ · stale”). Browser cache එක තමන්ගේ label එක එක්ක අහනවා (“If-None-Match: "v7"”). Server එක සසඳනවා (“"v7" ගැළපෙනවා → 304”), ආපහු එන්නේ headers විතරයි (“304 · body නැහැ · fresh”). ඊට පස්සේ මිල වෙනස් වෙනවා (“මිල වෙනස් → v8”). ඊළඟ check එකේදී labels වෙනස් (“"v7" ≠ "v8" → 200”), මුළු අලුත් copy එකම ආපහු එනවා (“අලුත් copy එක, "v8"”).',
    {
      body: [
        p(
          "පහුවදා ඔයා ටීචර්ට photo එක පෙන්නනවා: “චිත්‍රය 7 තාම අලුත්ම එකද?” ටීචර් බිත්තිය දිහා බලනවා: තාම sticker 7. “ඔව්, photo එක තියාගන්න!” ඒක හරිම කෙටි උත්තරයක්. සතියකට පස්සේ ටීචර් ඒක ආයෙත් ඇඳලා, sticker 8 දාලා. ඉතින් ඔයා අලුත් photo එකක් ගන්නවා.",
        ),
      ],
      example: [
        p("අලුත් timetable එකක් ගන්නේ නැතුව bus driver ගෙන් “මේ තාම 7 ට යන timetable එකද?” කියලා අහන එක."),
      ],
    },
    {
      body: [
        list(
          [
            '"v7" එක්ක If-None-Match',
            "අහන්නේ “v7 නෙවෙයි නම් විතරක් එවන්න” කියලා. ඒක v7 නම්, GET එකකට server එක 304 Not Modified දෙන්නම ඕනේ (MUST, RFC 9110 §13.1.2), headers විතරයි (§15.4.5).",
          ],
          ["ගැළපෙන්නේ නැත්නම්", "අලුත් body එකයි අලුත් label එකයි එක්ක සාමාන්‍ය 200 එකක්."],
          [
            "304 එකක යන දේ",
            "200 එකේ තියෙන්න තිබ්බ ETag, Cache-Control, Date සහ Vary (§15.4.5). Cache එක ඒවයින් තමන් තියාගත්ත headers update කරනවා (RFC 9111 §4.3.4).",
          ],
          [
            "මෙතනට weak labels හරි",
            'If-None-Match weak comparison පාවිච්චි කරනවා, ඉතින් W/"v7" එකටත් 304 එකක් ලැබෙනවා (§13.1.2).',
          ],
          [
            "Last-Modified සහ If-Modified-Since",
            "දිනයක් එක්ක එකම check එක, තත්පරයට. Request එකක දෙකම තියෙනවා නම් server එක දිනය අමතක කරන්නම ඕනේ (MUST, §13.1.3). Chromium දෙකම තියාගෙන නම් දෙකම යවනවා (try කරලා බැලුවා).",
          ],
        ),
      ],
      example: [code("http", "ගැළපෙන check එකක්", exampleCode.stillTheSame)],
    },
  ),

  "making-the-label": step(
    "Label එක හදන එක",
    'Shop server එකට තමන්ගේ label එක විවිධ විදිහට හදන්න පුළුවන්. Database එකෙන් (“version column: 8”, “DB එකෙන්: "v8"”). උත්තරයෙන්ම (“හෝ body hash: "3f9a"”). නැත්නම් සාමාන්‍ය files වලට, file එකේ time එකයි size එකයි වලින් (“හෝ file time + size”).',
    {
      body: [
        p(
          "ටීචර් අංකය තෝරන්නේ කොහොමද? එයාට ගණන් කරන්න පුළුවන්: චිත්‍රය 7, චිත්‍රය 8. නැත්නම් චිත්‍රය හොඳට බලලා ඒ චිත්‍රයට විතරක් ලැබෙන code එකක් ලියන්න පුළුවන්. නැත්නම් ඒක ඉවර කළේ කවදාද, ඒක කොච්චර ලොකුද කියලා ලියන්න පුළුවන්. වැදගත්ම දේ: එකම චිත්‍රයට හැමවෙලේම එකම sticker එක, වෙනස් වුණු චිත්‍රයකට හැමවෙලේම අලුත් එකක්.",
        ),
      ],
      example: [p("පොතක edition අංකය, නැත්නම් ඒකේ ISBN එක.")],
    },
    {
      body: [
        list(
          [
            "කොහොමද කියලා තීරණය කරන්නේ server එක",
            "revision අංකයක්, content එකේ hash එකක්, file attributes, නැත්නම් හරියටම මනින timestamp එකක් (RFC 9110 §8.8.3.1).",
          ],
          ["Version column එකක්", "ලාභයි, body එක හදන්නේ නැතුවම server එකට 304 දෙන්න පුළුවන් (general)."],
          [
            "Body එකේ hash එකක්",
            "හැමවෙලේම හරි, ඒත් body එක මුලින් හදන්න ඕනේ, ඉතින් ඉතුරු වෙන්නේ bandwidth, server එකේ වැඩ නෙවෙයි. etag npm package එක strings වලින් strong labels, file stats වලින් weak labels හදනවා (ඒකේ README). Next.js default විදිහට හැම page එකකටම ETags හදනවා (generateEtags).",
          ],
          [
            "File time එකයි size එකයි",
            "Apache (FileETag MTime Size, ඒකේ default) සහ nginx disk එකේ files වලට පාවිච්චි කරන්නේ මේක. ලාභයි, ඒත් file එකක copies දෙකකට වෙනස් labels ලැබෙන්න පුළුවන් (scenario “Servers දෙකක්, labels දෙකක්”).",
          ],
          [
            "නීතිය",
            "එකම content එකට එකම label එක, වෙනස් වුණු content එකට අලුත් එකක්. ඕනවට වඩා වෙනස් වෙන label එකක් downloads නාස්ති කරනවා. වෙනස් නොවෙන එකක් පරණ data පෙන්නනවා (general).",
          ],
        ),
      ],
      example: [code("text", "Label එකක් හදන ක්‍රම තුනක්", exampleCode.makingTheLabel)],
    },
  ),

  // ----- පරිච්ඡේදය 2: අතරමගදී labels ------------------------------------------------------------
  "compressed-copies": step(
    "Compress කරපු copies",
    'Kai ගේ browser එක compress කරපු උත්තර බාරගන්නවා (“br, gzip බාරගන්නවා”). Server එක brotli bytes යවනවා, ඒවා plain bytes වලින් වෙනස්, ඉතින් ඒවට වෙනම label එකක් (“br body: "v8-br"”). Plain text ඉල්ලන browser එකකට අනිත් එක ලැබෙනවා (“plain body: "v8"”). Browser cache එක දෙක වෙන් කරලා තියන්න දන්නවා (“Vary: Accept-Encoding”). සමහර servers ඒ වෙනුවට label එක weak කරනවා (“nginx gzip: W/"v8"”).',
    {
      body: [
        p(
          "ටීචර් ඔයාගේ සාක්කුවට චිත්‍රය 8 ගේ පොඩියට නවපු copy එකක් හදනවා. ඒ එකම පින්තූරය, ඒත් නවලා, ඉතින් හරියටම එකම කඩදාසිය නෙවෙයි. ටීචර් ඒකට වෙනම sticker එකක් දෙනවා, “8-නවපු”. නැත්නම් “එකම පින්තූරය” කියන “W” sticker එකක් දානවා.",
        ),
      ],
      example: [p("DVD එකකයි download එකකයි තියෙන එකම film එක. එකම film එක, වෙනස් files.")],
    },
    {
      body: [
        list(
          [
            "Strong label එකක් කියන්නේ හරියටම එකම bytes",
            'compress කරපු bytes වෙනස්, ඉතින් හැම encoding එකකටම වෙනම strong label එකක් ඕනේ (RFC 9110 §8.8.1, සහ "123-a", "123-b" තියෙන §8.8.3.3 උදාහරණය).',
          ],
          [
            "නැත්නම් weak කියන්න",
            "gzip copy එකටයි plain copy එකටයි share කරන label එකක් අර්ථ දැක්වීම අනුවම weak (§8.8.1). nginx response එකක් වෙනස් කරනකොට strong labels weak කරනවා, උදාහරණයක් විදිහට gzip එක්ක (nginx 1.7.3).",
          ],
          [
            "Vary header එක",
            "Vary: Accept-Encoding caches වලට copies වෙන් කරලා තියන්න කියනවා (HTTP Cache-Control, step 4).",
          ],
          [
            "Weak නිසා edits කැඩෙනවා",
            "If-Match strong comparison පාවිච්චි කරනවා, ඉතින් weak label එකක් කවදාවත් ගැළපෙන්නේ නැහැ, හැම edit එකකටම 412 (§13.1.1). Response එකක් compress කරන එකෙන් කාටවත් නොදැනීම ආරක්ෂිත saves කැඩෙන්න පුළුවන් (general).",
          ],
        ),
      ],
      example: [code("http", "Brotli copy එකට label එකක්", exampleCode.compressedCopies)],
    },
  ),

  "cdn-checks-too": step(
    "CDN එකත් check කරනවා",
    'දැන් shop එක CDN එකටත් product 42 තියාගන්න දෙනවා (“CDN තියාගන්න: s-maxage”). Mia page එක අරිනවා (“product 42 ඉල්ලනවා”). CDN එකේ copy එක stale, ඉතින් ඒක තමන්ගේ label එක එක්ක server එකෙන් අහනවා (“stale · "v8" එක්ක අහනවා”, “"v8" ගැළපෙනවා → 304”). ඒක Mia ට මුළු copy එකම දෙනවා (“ආයෙත් fresh → Mia: 200”, “CDN එකෙන් 200”). ඊට පස්සේ Kai ගේ browser cache එක තමන්ගේ copy එක check කරනවා (“If-None-Match: "v8"”), CDN එක ඒකට තනියම උත්තර දෙනවා (“තනියම 304 දෙනවා”).',
    {
      body: [
        p(
          "දැන් hallway එකේ ලොකු photo album එකක් එක්ක උදව්කාරයෙක් ඉන්නවා. Mia ට චිත්‍රය 8 ඕනේ වුණාම, උදව්කාරයා මුලින්ම ටීචර්ගෙන් අහනවා “8 තාම අලුත්ම එකද?”, ඊට පස්සේ Mia ට මුළු photo එකම පෙන්නනවා. ඔයා ඔයාගේම photo එක ගැන උදව්කාරයාගෙන් ඇහුවොත්, පන්තිය ගාවට ඇවිදගෙන නොගිහින් එයාටම කියන්න පුළුවන් “ඔව්, 8 තාම අලුත්ම එක”.",
        ),
      ],
      example: [
        p(
          "අලුත් edition එකක් තියෙනවද කියලා publisher ගෙන් අහලා බලන library එකක්. ඔයාට අහන්න තියෙන්නේ library එකෙන් විතරයි.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Shared caches ත් check කරනවා",
            "stale copy එකක් තියෙනකොට CDN එක server එකට තමන්ගේම If-None-Match එකක් යවනවා (RFC 9111 §4.3.1). nginx ගේ proxy cache එක 1.7.3 ඉඳන් මේක කරනවා.",
          ],
          [
            "Cache එකක් checks වලට තනියම උත්තර දෙනවා",
            "fresh copy එකක් තියෙනකොට ඒක browser එකේ If-None-Match එක තමන්ගේ label එකත් එක්ක සසඳලා 304 දෙන්න පුළුවන් (RFC 9111 §4.3.2).",
          ],
          ["If-Match caches වලට නෙවෙයි", "cache එකක් ඒක origin server එකට යවනවා (§4.3.2)."],
          [
            "හැමෝටම එක label එකක්",
            "CDN එක server එකේ label එක වෙනස් නොකර ඉස්සරහට දෙනවා, ඉතින් ඒකට පිටිපස්සේ ඉන්න හැම server එකක්ම එකම content එකට එකම label එක හදන්න ඕනේ (scenario “Servers දෙකක්, labels දෙකක්”).",
          ],
        ),
      ],
      example: [code("text", "Checks දෙකක්, එක CDN එකක්", exampleCode.cdnChecksToo)],
    },
  ),

  "what-the-front-end-sees": step(
    "Front end එකට පේන දේ",
    'Kai ගේ code එක fetch() call කරනවා. Browser cache එකේ copy එක stale, ඉතින් ඒක check කරලා 304 එකක් ගන්නවා (“wire එකේ 304”), ඒත් code එකට පේන්නේ සාමාන්‍ය උත්තරයක් (“fetch() දැක්කේ 200+body”). Code එකම If-None-Match යැව්වොත් ඇත්ත දේ පේනවා (“තමන්ම If-None-Match→304”). වෙනත් origin එකකින් label එක හැංගිලා (“cross-origin: etag null”), server එක ඉඩ දෙනකම් (“Expose-Headers: ETag”, “etag: "v8" ✓”).',
    {
      body: [
        p(
          "ඔයාගේ අම්මා ඔයා වෙනුවෙන් photo එක check කරලා ටීචර් “තාම එකමයි” කිව්වොත්, අම්මා ඔයාට photo එක දෙනවා විතරයි. Check එක ගැන ඔයාට කවදාවත් අහන්න ලැබෙන්නේ නැහැ. ටීචර්ගේ උත්තරය ඔයාටම ඇහෙන්න ඕනේ නම්, ඔයාම අහන්න ඕනේ. තව, වෙන ඉස්කෝලෙක ටීචර් sticker අංකය කියන්නේ එයා ඒකට ඉඩ තියෙනවා කිව්වොත් විතරයි.",
        ),
      ],
      example: [
        p(
          "ඔයාගේ library පොත online renew කරන දෙමව්පියෙක්. ඔයාට පේන්නේ පොත තාම ඔයාගේ shelf එකේ තියෙන එක විතරයි.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Browser එක තමන්ගේම 304 එක හංගනවා",
            "stale copy එකක් check කරනකොට fetch() ට ලැබෙන්නේ තියාගත්ත body එක status 200 එක්ක (Fetch Standard, HTTP-cache fetch; try කරලා බැලුවා).",
          ],
          [
            "If-None-Match ඔයාම යවන්න",
            "එතකොට request එක no-store වෙනවා. Code එකට ඇත්ත 304 එක හිස් body එකක් එක්ක පේනවා, ඉතින් ඒක තමන්ගේම copy එකක් තියාගන්න ඕනේ (Fetch Standard; try කරලා බැලුවා).",
          ],
          [
            "Cross-origin, ETag හැංගිලා",
            "server එක Access-Control-Expose-Headers: ETag යවනකම්. Last-Modified ඒක නැතුවත් කියවන්න පුළුවන් (MDN; try කරලා බැලුවා).",
          ],
          [
            "ඔයාගේම If-None-Match හෝ If-Match, cross-origin",
            "ඒකෙන් preflight එකක් පටන් ගන්නවා, server එක ඒක Access-Control-Allow-Headers එකේ list කරන්න ඕනේ (try කරලා බැලුවා).",
          ],
          [
            "Data libraries",
            "SWR සහ TanStack Query සාමාන්‍ය fetch() එකකින් refetch කරනවා, ඉතින් stale copy එකක refetch එකක් browser එක check එකක් බවට හරවනවා (general; fetch() කොටස try කරලා බැලුවා).",
          ],
        ),
      ],
      example: [code("text", "Code එකට පේන දේ", exampleCode.whatTheFrontEndSees)],
    },
  ),

  // ----- පරිච්ඡේදය 3: ආරක්ෂිතව ලියන එක -----------------------------------------------------------
  "two-editors": step(
    "Editors දෙන්නෙක්",
    'Kai යි Mia යි දෙන්නම Kettle එකේ edit form එක අරිනවා (“Kettle edit කරනවා, "v8"”). Kai තමන්ගේ label එක එක්ක මිල save කරනවා (“PUT · If-Match: "v8"”). ඒක ගැළපෙනවා (“"v8" ගැළපෙනවා → save”, “මිල 3500 · version 9”). ඊට පස්සේ Mia එකම පරණ label එක එක්ක එයාගේ අලුත් නම save කරනවා. දැන් ඒක ගැළපෙන්නේ නැහැ (“"v8" ≠ "v9" → 412”), එයාගේ save එක නවත්තනවා (“412: කවුරුහරි වෙනස් කළා”).',
    {
      body: [
        p(
          "ඔයාටයි ඔයාගේ යාළුවාටයි දෙන්නටම චිත්‍රය 8 පාට කරන්න ඕනේ. ඔයා කියනවා “මම අංක 8 පාට කරනවා”, ඉස්සෙල්ලාම ඉවර කරනවා, ටීචර් sticker 9 දානවා. ඊට පස්සේ ඔයාගේ යාළුවා කියනවා “මම අංක 8 පාට කරනවා”. ටීචර් කියනවා “නවතින්න! ඒක දැන් අංක 8 නෙවෙයි. මුලින්ම අලුත් එක බලන්න.” කාගෙවත් පාට කරපු දේ නැති වෙන්නේ නැහැ.",
        ),
      ],
      example: [
        p(
          "එකම shared document එක දෙන්නෙක් edit කරනකොට app එක “කවුරුහරි මේක වෙනස් කළා. Reload කරන්නද?” කියන එක.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            '"v8" එක්ක If-Match',
            "අහන්නේ “තාම v8 නම් විතරක් මේක කරන්න” කියලා. එහෙම නැත්නම් server එක වෙනස දාන්නම බැහැ (MUST NOT), 412 Precondition Failed දෙන්න පුළුවන් (RFC 9110 §13.1.1, §15.5.13).",
          ],
          ["Strong comparison", "weak label එකක් කවදාවත් If-Match එකට ගැළපෙන්නේ නැහැ (§13.1.1)."],
          ["මුලින්ම check කරනවා", "If-Match අනිත් හැම කොන්දේසියකටම කලින් (§13.2.2)."],
          [
            "Optimistic concurrency",
            "අය edit කරද්දී locks නැහැ. දෙවෙනි save එක ගැටුම හොයාගන්නවා (general).",
          ],
          [
            "එකපාරටම check කරලා ලියන්න",
            "උදාහරණයක් විදිහට UPDATE … WHERE version = 8. නැත්නම් saves දෙකම check එක පාස් වෙන්න පුළුවන් (general).",
          ],
          ["Caches තමන්ගේ copy එක අයින් කරනවා", "ඒ address එකට සාර්ථක PUT එකකට පස්සේ (RFC 9111 §4.4)."],
        ),
      ],
      example: [code("text", "දෙවෙනි save එක නවත්තනවා", exampleCode.twoEditors)],
    },
  ),

  "rules-for-writers": step(
    "ලියන අයට නීති",
    'පරණ admin script එකක් label එකක් නැතුව save කරන්න හදනවා (“PUT · If-Match නැහැ”), server එක ප්‍රතික්ෂේප කරනවා (“If-Match නැහැ → 428”). Mia ගේ screen එක ගැටුම පෙන්නනවා. එයා අලුත්ම copy එක reload කරලා, එයාගේ නම වෙනස ඒක උඩින් දානවා (“"v9" reload, ආයෙත් දානවා”), ඊට පස්සේ අලුත් label එක එක්ක save කරනවා (“PUT · If-Match: "v9"”, “"v9" ගැළපෙනවා → save”). වෙනස්කම් දෙකම ඇතුළේ (“Steel kettle · v10”, “save වුණා ✓ "v10"”).',
    {
      body: [
        p(
          "ටීචර් අලුත් නීතියක් දානවා: “පාට කරන්න කලින් sticker අංකය මට කියන්න, නැත්නම් පාට කරන්නම බැහැ.” තව, ඔයාගේ යාළුවාට “නවතින්න! ඒක වෙනස් වුණා” කියලා ඇහුණාම, එයා අලුත් චිත්‍රය බලලා, ඒකට එයාගේ පාට එකතු කරලා, අලුත් අංකය කියනවා. දැන් ඔයා දෙන්නම ඒක පාට කරලා.",
        ),
      ],
      example: [
        p(
          "“මේ event එක වෙනස් කළා. මෙන්න අලුත් version එක. ඔයාගේ වෙනස්කම් ඒක උඩින් save කරන්නද?” කියන shared calendar එකක්.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Check එක අනිවාර්ය කරන්න",
            "If-Match නැති write එකකට 428 Precondition Required දීලා, ආයෙත් try කරන්නේ කොහොමද කියලා පැහැදිලි කරන්න (RFC 6585 §3). 428 එකක් cache කරන්නම බැහැ (MUST NOT).",
          ],
          [
            "ආරක්ෂිතව හදන්න",
            "PUT එකක If-None-Match: * කියන්නේ “තාම මුකුත් නැත්නම් විතරක්” (RFC 9110 §13.1.2). මොනවහරි තියෙනවා නම් 412.",
          ],
          [
            "Conflict screen එක",
            "412 එකකදී අලුත්ම copy එක ගෙනල්ලා, වෙනස් වුණු දේ පෙන්නලා, merge, overwrite හෝ cancel කරන්න ඉඩ දෙන්න. ඊට පස්සේ අලුත් label එක එක්ක save කරන්න (general).",
          ],
          [
            "දැනටමත් කරලාද?",
            "එකම වෙනස දැනටමත් දාලා නම්, server එකට 412 වෙනුවට සාර්ථක උත්තරයක් දෙන්න පුළුවන් (MAY, §13.1.1).",
          ],
          [
            "Label එක form එකේ data එක්ක තියාගන්න",
            "උදාහරණයක් විදිහට query cache එකේ, save කරද්දී ඒක ආපහු යවන්න (general).",
          ],
        ),
      ],
      example: [code("text", "Label එක එක්ක save කරන එක", exampleCode.rulesForWriters)],
    },
  ),

  // ----- Scenario: Servers දෙකක්, labels දෙකක් -------------------------------------------------------
  "different-labels": step(
    "වෙනස් labels",
    'Shop එක CDN එකට පිටිපස්සේ Shop server 2 දානවා, CDN එක දෙකටම මාරුවෙන් මාරුවට යවනවා. Kettle එකේ photo එක /img/kettle.jpg එක එක server එකට වෙනස් වෙලාවල copy කළේ, ඉතින් file times වෙනස් (“time + size: "5f2-a1"”, “time + size: "5f2-c7"”). Kai ගේ browser cache එක පළවෙනි label එක එක්ක check කරනවා (“If-None-Match: "5f2-a1"”), check එක Shop server 2 ට යනවා (“ගැළපෙන්නේ නැහැ → 200”). හැම check එකක්ම මුළු download එකක් (“මුළු download ×3”).',
    {
      body: [
        p(
          "ටීචර්ලා දෙන්නෙක් එකම චිත්‍රය පන්ති දෙකක එල්ලනවා. ඒත් එයාලා ඒක එල්ලපු වෙලාව sticker එකේ ලියනවා, එයාලා ඒක එල්ලුවේ වෙනස් වෙලාවල. ඔයා අනිත් ටීචර්ගෙන් “ඒක තාම 10:00 ද?” කියලා ඇහුවම, එයා කියනවා “නැහැ, මගේ එකේ 10:02!”, හැමවෙලේම ඔයාට මුළු අලුත් photo එකක්ම දෙනවා.",
        ),
      ],
      example: [
        p("භාණ්ඩයක් shelf එකට දාපු දිනය price tag එකේ ලියන කඩ දෙකක්. එකම kettle එකට වෙනස් tags දෙකක්."),
      ],
    },
    {
      body: [
        list(
          [
            "File time එකයි size එකයි වලින් label එකක්",
            "ඒක අයිති file එකේ එක copy එකකට, content එකට නෙවෙයි. වෙනස් වෙලාවල copies හදපු servers දෙකක් labels දෙකක් දෙනවා, අනිත් server එකට යන check එකක් කවදාවත් ගැළපෙන්නේ නැහැ: හැම වෙලේම 200 යි මුළු download එකකුයි (general, RFC 9110 §8.8.1 ඇසුරෙන්).",
          ],
          [
            "Apache ගේ default එකේ කලින් inode එක තිබ්බා",
            "2.3.14 සහ ඊට කලින් “INode MTime Size”; 2.4 පාවිච්චි කරන්නේ MTime Size. Inode අංකය හැම machine එකකම වෙනස් (general).",
          ],
          [
            "එක server එකක් පවා තමන් එක්කම එකඟ නොවෙන්න පුළුවන්",
            "Node ට file times වෙනස් විදිහට round කරන්න පුළුවන් නිසා එකම file එකට වෙනස් labels ලැබෙන්න පුළුවන් කියලා etag package එක අනතුරු අඟවනවා (ඒකේ README).",
          ],
          [
            "විසඳුම්",
            "content එකෙන් label කරන්න (FileETag Digest, හෝ hash එකක්), එකම times එක්ක files copy කරන්න, නැත්නම් දිගු max-age එකක් එක්ක hash කරපු file names පාවිච්චි කරන්න (HTTP Cache-Control, step 7).",
          ],
        ),
      ],
      example: [code("text", "ගැළපෙන්න බැරි check එකක්", exampleCode.differentLabels)],
    },
  ),

  "label-by-content": step(
    "Content එකෙන් label එක",
    'දැන් servers දෙකම label එක හදන්නේ file එකේ content එකෙන් (“hash: "3f9a"”). ඊළඟ check එකත් Shop server 2 ට යනවා (“"3f9a" ගැළපෙනවා → 304”), මුකුත් download වෙන්නේ නැහැ (“304 · download නැහැ”).',
    {
      body: [
        p(
          "දැන් ටීචර්ලා දෙන්නම ලියන්නේ චිත්‍රයෙන්ම එන code එකක්. එකම චිත්‍රය, එකම code එක, පන්ති දෙකේම. “තාම එකමයි!”",
        ),
      ],
      example: [p("Barcode එකක්. එකම භාණ්ඩයට හැම කඩේකම එකම barcode එක.")],
    },
    {
      body: [
        list(
          ["එකම bytes, එකම hash", "මොන server එක උත්තර දුන්නත්."],
          [
            "Files වලටයි APIs වලටයි",
            "Apache ගේ FileETag Digest file එක hash කරනවා; API උත්තර වලට version column එකක් හෝ body එකේ hash එකක් පාවිච්චි කරන්න (step 3).",
          ],
          [
            "හැම deploy එකකටම පස්සේ check කරන්න",
            "servers දෙකක් එකම address එකට එකම label එක දෙන්න ඕනේ (general).",
          ],
        ),
      ],
      example: [code("text", "හැම තැනම එකම label එක", exampleCode.labelByContent)],
    },
  ),

  // ----- Scenario: අන්තිමට save කරපු කෙනා දිනනවා --------------------------------------------------
  "nobody-checks": step(
    "කවුරුවත් check කරන්නේ නැහැ",
    "Shop එකේ editor එක labels යවන්නේ නැහැ. Kai එයාගේ අලුත් මිල save කරනවා (“PUT මිල 3500, check නැහැ”, “මිල 3500 · save වුණා”). තාම පරණ copy එක බලන් ඉන්න Mia එයාගේ අලුත් නම save කරනවා, එයාගේ form එක පරණ මිලත් එක්කම මුළු product එකම යවනවා (“PUT පරණ copy, check නැහැ”). Server එක ඒක බාරගන්නවා (“ආයෙත් මිල 3700 ✗”). Kai ගේ වෙනස නැති වුණා, කාටවත් කිව්වෙත් නැහැ (“Kai ගේ වෙනස නැති වුණා”).",
    {
      body: [
        p(
          "ඔයා චිත්‍රය රතු පාට කරනවා. ඊට පස්සේ තාම පරණ copy එකක් තියෙන ඔයාගේ යාළුවා එයාගේ copy එක ඔයාගේ එක උඩින්ම අලවනවා. ඔයාගේ රතු පාට නැති වුණා, කවුරුවත් දැක්කෙත් නැහැ!",
        ),
      ],
      example: [
        p(
          "Email attachments වලින් ගත්ත එකම spreadsheet file එක දෙන්නෙක් save කරන එක. දෙවෙනියට save කරපු කෙනා දිනනවා.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Lost update එක",
            "client කෙනෙක් කියවලා, වෙනස් කරලා, ආපහු ලියනවා, ඒ අතරේ වෙන කෙනෙක් ඒක වෙනස් කරලා (RFC 6585 §3). කොන්දේසියක් නැත්නම් අන්තිම PUT එක දිනනවා, පළවෙනි එක නිකන්ම මකලා දානවා.",
          ],
          ["විසඳුම", "If-Match (step 7), ඒක නැති writes වලට 428 (step 8)."],
          [
            "වෙනස් වුණු fields විතරක් තියෙන PATCH",
            "ගැටුම් අඩු කරනවා, ඒත් එකම field එකට වෙනස්කම් දෙකක් තාමත් ගැටෙනවා (general).",
          ],
        ),
      ],
      example: [code("text", "අන්තිම save එක දිනනවා", exampleCode.nobodyChecks)],
    },
  ),
};
