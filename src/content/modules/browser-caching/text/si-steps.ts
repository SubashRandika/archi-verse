import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Browser Caching module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical terms
 * stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/browser-caching.md (approved 2026-12-11).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: බලන්න තැන් තුනක් ----------------------------------------------------------------
  bookshelf: step(
    "පොත් රාක්කය",
    "Kai පළවෙනි වතාවට shop එක අරිනවා (“app.1a2b.js ඕනේ”). Browser එකේ ඒක නැහැ (“මෙතන නැහැ: MISS”), ඉතින් Shop server එක ඒක එවනවා (“එක පාරක් ඇහුවා”). Copy එකක් disk එකේ ඉතුරු වෙනවා (“disk එකේ තිබ්බා ✓”). පහුවදා Kai ආයෙත් එනවා, copy එක තාම තියෙනවා (“මෙන්න තියෙනවා: HIT”, “2 ms න් ආවා ✓”).",
    {
      body: [
        p(
          "Homework වලට ලොකු atlas එක ඕනේ. පළවෙනි පාර library එකටම ඇවිදන් යනවා. ඊට පස්සේ ඒක ගෙදර පොත් රාක්කේ තියනවා. හෙට අත දික් කළාම ඇති, මෙන්න තියෙනවා. ඇවිදින්න ඕනේ නැහැ!",
        ),
      ],
      example: [p("හැම පාරම download නොකර ඉන්න, සින්දු phone එකේ save කරගන්න එක.")],
    },
    {
      body: [
        list(
          [
            "සාමාන්‍යයෙන් “browser cache” කියලා කියන්නේ මේකට",
            "මේ HTTP cache එක. ඒක තියෙන්නේ disk එකේ, Cache-Control කියන විදිහට වැඩ කරනවා (HTTP Cache-Control).",
          ],
          [
            "ගොඩක් කල් තියෙනවා",
            "file එකකට පළවෙනි පාර 15 ms ගියා. Browser එක වහලා ආයෙත් ඇරියම 2 ms යි, server එකෙන් අහලා තිබ්බේ එක පාරයි (try කරලා බැලුවා).",
          ],
          ["තියාගන්නේ උත්තර, pages නෙවෙයි", "හැම file එකක්ම තනියම තියාගෙන, address එකෙන් හොයාගන්නවා."],
          [
            "Cache-Control නැත්නම් browser එක අනුමාන කරනවා",
            "file එක අන්තිමට වෙනස් වෙලා ගිය කාලෙන් දහයෙන් එකක් විතර (MDN). ඒකෙන් වෙන්න පුළුවන් වැරැද්ද “මගේ computer එකේ නම් වැඩ” කියන scenario එකේ තියෙනවා.",
          ],
        ),
      ],
      example: [code("http", "අවුරුද්දකට තියාගන්නවා", exampleCode.bookshelf)],
    },
  ),

  "on-desk": step(
    "මේසේ උඩ",
    "Kai ගේ page එකේ තැන් තුනක එකම logo එක තියෙනවා (“එක logo එක තුන්පාරක්”). පළවෙනි එක එන්නේ Shop server එකෙන් (“එක පාරක් ඇහුවා”), දැන් ඒක memory එකේ (“logo: දැන් මේසේ උඩ”). අනිත් දෙක එන්නේ එතනින්. ඊට පස්සේ Kai වෙන site එකකට යනවා, ඒක අස් වෙනවා (“page එකත් එක්ක ගියා”).",
    {
      body: [
        p(
          "Homework කරනකම් atlas එක මේසේ උඩ ඇරලා තියෙනවා. ආයෙත් ඕනෙද? පහළ බැලුවම ඇති! රාක්කෙට අත දික් කරන්නවත් ඕනේ නැහැ. ඒත් homework ඉවර වුණාම මේසේ අස් කරනවා.",
        ),
      ],
      example: [p("TV බලනකම් remote එක ළඟින් තියාගෙන, ඉවර වුණාම අස් කරන එක.")],
    },
    {
      body: [
        list(
          [
            "Page එක දැනටමත් load කරපු දේවල් මෙතන",
            "ඒක කියන්නේ Perf Calendar එකේ. එකම address එක තියෙන <img> tags තුනකට server එකෙන් ඇහුවේ එක පාරයි. පස්සේ දාපු තව එකකට millisecond බාගයයි ගියේ (try කරලා බැලුවා).",
          ],
          [
            "Cache-Control ගණන් ගන්නේ නැහැ",
            "ඒකත් Perf Calendar එකේ. ඒ picture එකේ no-cache කියලා තිබ්බත්, ඊළඟ page එක වෙනකම් අහලා බැලුවේ නැහැ (try කරලා බැලුවා).",
          ],
          [
            "ඉක්මනට නැති වෙනවා",
            "Chromium 159 එකේ, shop එකේ ඊළඟ page එකටත් ඒකෙන් උත්තර ආවා. වෙන site එකකට ගිහින් ආවම, නැත්නම් අලුත් tab එකක, උත්තර දුන්නේ disk එක (try කරලා බැලුවා).",
          ],
          [
            "ඔයාට පාලනය කරන්න බැහැ",
            "ඒකේ rules “not well-defined in specifications” (Perf Calendar), ඉතින් එක එක browser එකේ වෙනස්.",
          ],
        ),
      ],
      example: [code("text", "එක logo එක, තුන්පාරක්", exampleCode.onDesk)],
    },
  ),

  "asked-first": step(
    "මුලින්ම අහන්නේ කාගෙන්ද?",
    "Kai ගේ page එකට දේවල් තුනක් ඕනේ. Logo එක මේසේ උඩ (“1: logo එක, මෙතන”). Shop එකේ code එක මේසේ නැහැ, ඒත් රාක්කේ තියෙනවා (“2: app.1a2b.js, මෙතන”). අද deals තැන් දෙකේම නැහැ, ඉතින් Shop server එකටම යන්නේ ඒවා විතරයි (“3: deals විතරයි”).",
    {
      body: [
        p(
          "Atlas එක කෝ? මුලින්ම මේසේ බලනවා. නැද්ද? රාක්කේ බලනවා. එතනත් නැද්ද? එහෙනම් සපත්තු දාගෙන, library එකට!",
        ),
      ],
      example: [p("කණ්ණාඩි හොයන එක. මුලින්ම නහය උඩ, ඊට පස්සේ මේසේ, ඊට පස්සේ උඩ තට්ටුවේ.")],
    },
    {
      body: [
        list(
          [
            "Memory, service worker, disk, network",
            "පිළිවෙල ඒක තමයි (Perf Calendar). Service worker ගෙන් අහන්නේ site එකේ එක් කෙනෙක් ඉන්නවා නම් විතරයි (Service Worker Cache).",
          ],
          [
            "උත්තර දෙන්න පුළුවන් පළවෙනි එක උත්තර දෙනවා",
            "page එකක් එකම picture එක තුන්පාරක් පාවිච්චි කළා, service worker ගෙන් ඇහුවේ එක පාරයි (try කරලා බැලුවා).",
          ],
          [
            "දුර වැඩි වෙන්න වැඩි වෙන්න හෙමින්",
            "මෙතන memory එකට 1 ms ටත් අඩුයි, disk එකට 2 ms (try කරලා බැලුවා). ඇත්ත network එකකට දස ගාණක් හෝ සිය ගාණක් යනවා (general).",
          ],
          [
            "හැම වෙලේම address එක විතරක් මදි",
            "memory එකේදී request වර්ගයත් ගැළපෙන්න ඕනේ (Perf Calendar). Page එකේ no-cache picture එකක් තිබ්බත්, fetch() ඒක ගැන server එකෙන් ඇහුවා (try කරලා බැලුවා).",
          ],
        ),
      ],
      example: [code("text", "ළඟ ඉඳන් දුරට", exampleCode.askedFirst)],
    },
  ),

  // ----- පරිච්ඡේදය 2: Buttons ---------------------------------------------------------------------
  reload: step(
    "Reload, සහ ඇත්තටම reload",
    "Kai Reload ඔබනවා (“reload”). Page එක වෙනස් වෙලාද කියලා browser එක Shop server එකෙන් අහනවා (“page: වෙනසක් නැහැ”), files ගන්නේ disk එකෙන් (“files: මෙතනින්”). ඊට පස්සේ Kai hard reload ඔබනවා (“hard reload”). දැන් disk එක පාවිච්චි වෙන්නේ නැහැ (“මගහැරියා”), Shop server එක හැමදේම එවනවා (“ඔක්කොම, ආයෙත්”).",
    {
      body: [
        p(
          "ඔයාගේ atlas එක තාම හරිද? Library එකට call කරලා අහනවා: “මගේ එක තාම අලුත්ම එකද?” “ඔව්!” ඒක reload එකක්. Hard reload එකක් වෙනස්. තියෙන පොත් ඔක්කොම අමතක කරලා, හැම එකක්ම ආයෙත් ගේන්න යනවා. ඒකට ගොඩක් වෙලා යනවා!",
        ),
      ],
      example: [
        p("Soup එක හරිද කියලා waiter ගෙන් අහන එක. නැත්නම් කෑම ඔක්කොම ආපහු යවලා, ආයෙත් order කරන එක."),
      ],
    },
    {
      body: [
        list(
          [
            "Reload එකෙන් page එක අහලා බලනවා",
            "copy එක තාම fresh වුණත්, max-age=0 එක්ක page එකේ ETag එකත් යවනවා (try කරලා බැලුවා).",
          ],
          [
            "Fresh files ගැන අහන්නේ නැහැ",
            "script එක ගැන ඇහුවේ නැහැ (try කරලා බැලුවා). Chrome ඒක නැවැත්තුවා, ඒත් අනිත් browsers තාම කරනවා වෙන්න පුළුවන් (MDN).",
          ],
          [
            "Hard reload (Ctrl+Shift+R, නැත්නම් Cmd+Shift+R)",
            "page එකයි ඒකේ files ටිකයි no-cache එක්ක ආයෙත් ඉල්ලනවා (try කරලා බැලුවා).",
          ],
          [
            "ඒත් හැමදේම නෙවෙයි",
            "page එක load වුණාට පස්සේ කරපු fetch() එකකට තාම cache එකෙන් උත්තර ආවා (try කරලා බැලුවා). ඉතින් hard reload කළා කියලා data අලුත් කියලා කියන්න බැහැ.",
          ],
        ),
      ],
      example: [code("text", "එක එකෙන් යවන දේ", exampleCode.reload)],
    },
  ),

  "back-button": step(
    "Back button එක",
    "Kai kettle එකක් තෝරනවා, පාටකුත් තෝරලා (“filter: රතු”). බලන්න එකක් අරිනවා. කලින් page එක විසි වෙන්නේ නැහැ. ඒක එහෙම පිටින්ම pause වෙලා back/forward cache එකේ (“තිබ්බ විදිහටම pause”). Kai Back ඔබනවා, මෙන්න තියෙනවා (“filter: තාම රතු ✓”), load කරන්න දෙයක් නැහැ (“ඇහුවේ නැහැ”).",
    {
      body: [
        p(
          "ඔයා jigsaw එකක් හදනවා, කවුරුහරි කෑමට කතා කරනවා. ඒක box එකට දැම්මොත් ආයෙත් මුල ඉඳන් පටන් ගන්න ඕනේ. ඒත් තියෙන විදිහටම මේසේ තියලා ගියොත්, ඇවිත් ඒ කෑල්ලෙන්ම දිගටම කරගෙන යන්න පුළුවන්!",
        ),
      ],
      example: [p("Film එකක් pause කරන එක. Play ඔබපුවම, නැවතුණ තැනින්ම යනවා.")],
    },
    {
      body: [
        list(
          [
            "මුළු page එකම pause කරලා තියාගන්නවා",
            "“a snapshot of the entire page in memory, including the JavaScript heap” (web.dev). Back එකෙන් පස්සේ, දුවන counter එකක් 9 ඉඳන් දිගටම ගියා, server එකෙන් ඇහුවේ නැහැ (try කරලා බැලුවා).",
          ],
          [
            "මේක වටිනවා",
            "computer එකක page visits දහයෙන් එකක්, phone එකක පහෙන් එකක්, Back හෝ Forward (web.dev).",
          ],
          [
            "මේක නැත්නම් JavaScript ආයෙත් මුල ඉඳන්",
            "page එකේ no-cache කියලා තිබ්බත්, files ආවේ disk එකෙන්මයි. ඒත් counter එක ආයෙත් 0 ඉඳන් (try කරලා බැලුවා).",
          ],
          [
            "මේක නවත්තන්න පුළුවන් දේවල්",
            "ඉවර නොවුණ fetch() එකක්, no-store, Firefox එකේ නම් unload listener එකක් (web.dev). Chrome දැන් unload run කරන්නේම නැහැ, ඉතින් pagehide පාවිච්චි කරන්න. DevTools වලින් page එකක් test කරන්න පුළුවන්: Application, ඊට පස්සේ Back/forward cache.",
          ],
        ),
      ],
      example: [code("text", "දැනගන්න, ඒත් නවත්තන්න එපා", exampleCode.backButton)],
    },
  ),

  // ----- පරිච්ඡේදය 3: ඇත්ත app එකක -----------------------------------------------------------------
  "own-shelf": step(
    "හැම site එකකටම රාක්කයක්",
    "Shop එක library file එකක් පාවිච්චි කරනවා, ඒකේ copy එකක් disk එකේ තියෙනවා (“lib.js, shop එකට”). තව tab එකක Kai news කියවනවා, ඒ site එකත් පාවිච්චි කරන්නේ ඒ file එකමයි. ඒත් shop එකේ copy එක ඒකට දෙන්නේ නැහැ (“news එකට නැහැ: MISS”). Shop server එකෙන් ආයෙත් අහනවා (“ආයෙත් ඇහුවා”), news එකට තමන්ගේම එකක් ලැබෙනවා (“තමන්ගේම copy එක ✓”).",
    {
      body: [
        p(
          "ඉස්කෝලේ හැම විෂයකටම වෙනම රාක්කයක් තියෙනවා. History රාක්කේ තියෙන atlas එක geography වලට ගන්න බැහැ, ඉතින් geography වලට එහෙම්මම තව එකක් ගේනවා. මෝඩ වැඩක් වගේ නේද? ඒත් මේ නිසා, ඔයා මොනවද කියවන්නේ කියලා හොයාගන්න ඔයාගේ history රාක්කෙට කාටවත් හොරෙන් එබෙන්න බැහැ.",
        ),
      ],
      example: [p("එක ගෙදර ඉන්න දෙන්නෙක්, එකම fridge එකේ තමතමන්ගේ කිරි වෙන වෙනම තියාගන්න එක.")],
    },
    {
      body: [
        list(
          [
            "Site එකත් key එකේ කොටසක්",
            "Chrome එකේ copy එකක් හොයන්නේ address bar එකේ site එකෙන්, frame එකේ site එකෙන්, file එකේ address එකෙන් (Chrome docs).",
          ],
          [
            "මේක privacy වලට",
            "sites අතරේ copies බෙදාගත්තොත්, file එකක් ආපු වේගෙන් ඔයා ගියේ කොහෙද කියලා තව site එකකට කියන්න පුළුවන් (Chrome docs).",
          ],
          [
            "ඉතින් ප්‍රසිද්ධ library එකක් “දැනටමත් තියෙන්නේ” නැහැ",
            "public CDN එකකින් ගත්තා කියලා download එක ඉතුරු වෙන්නේ නැහැ. තමන්ගේම server එකෙන් දුන්නොත් connection එකකුත් ඉතුරුයි (general).",
          ],
          [
            "බෙදාගන්නේ මොනවද",
            "shop එකයි www.shop එකයි එක copy එකක් පාවිච්චි කළා. news තමන්ගේම එකක් ගත්තා, news ඇතුළේ තිබ්බ shop frame එකත් එහෙමයි (try කරලා බැලුවා, Chrome එකේ setting එක on කරලා).",
          ],
        ),
      ],
      example: [code("text", "Copy එකක් හොයන්නේ මේවායින්", exampleCode.ownShelf)],
    },
  ),

  "shelf-full": step(
    "රාක්කය පිරිලා",
    "Kai pictures තියෙන pages ගොඩක් බලනවා, ඉඩ ඉවර වෙනකම් ඔක්කොම තියාගන්නවා (“තව ඉඩ නැහැ ✗”). මොකක් හරි යන්න ඕනේ (“app.1a2b.js: අයින් කළා”). Kai ආයෙත් shop එකට එනකොට, අවුරුද්දක් තියාගන්න කියපු එක එතන නැහැ (“app.1a2b.js: MISS”). ඉතින් ආයෙත් ගේනවා (“ආයෙත් ඇහුවා”). වෙලා යනවා, ඒත් මුකුත් කැඩෙන්නේ නැහැ (“හෙමින්, ඒත් වැඩ ✓”).",
    {
      body: [
        p(
          "පොත් රාක්කය පිරිලා! අලුත් පොතක් තියන්න නම් පරණ එකක් ආපහු library එකට යන්න ඕනේ, ඒ මොකක්ද කියලා තෝරන්නේ ඔයා නෙවෙයි. ඉතින් දවසක් atlas එකට අත දික් කරනකොට ඒක නැහැ. කමක් නැහැ, library එකට යන පාර දන්නවනේ!",
        ),
      ],
      example: [p("ඇඳුම් අල්මාරිය පිරිලා. අලුත් coat එකක් දාන්න නම් පරණ එකක් යන්න ඕනේ.")],
    },
    {
      body: [
        list(
          [
            "max-age කියන්නේ උපරිමයක්, පොරොන්දුවක් නෙවෙයි",
            "copy එකක් කලින්ම අයින් වෙන්න පුළුවන්, නැත්නම් බලන කෙනා cache එක clear කරන්න පුළුවන් (web.dev).",
          ],
          [
            "Files එකින් එක යන්නේ",
            "cache එකට ඉඩ ඕනේ වුණාම (Perf Calendar). ඉතින් site එකෙන් කොටසක් තියෙන්නත්, කොටසක් නැති වෙන්නත් පුළුවන්.",
          ],
          [
            "Private window එකක් පටන් ගන්නේ හිස්ව",
            "එකක් වහලා ඊළඟ එක ඇරියම, හැමදේම ආයෙත් ගෙනාවා (try කරලා බැලුවා).",
          ],
          [
            "ඉතින් cache එකක් කියන්නේ වැඩිපුර ලැබෙන දෙයක්",
            "මුකුත් නැති කෙනෙක්ටත් site එක වැඩ කරන්න, සෑහෙන වේගෙන් යන්න ඕනේ (general).",
          ],
        ),
      ],
      example: [code("text", "උපරිමයක්, පොරොන්දුවක් නෙවෙයි", exampleCode.shelfFull)],
    },
  ),

  "see-yourself": step(
    "ඔයාම බලන්න",
    "Kai browser එකේ developer tools අරිනවා (“DevTools ඇරියා”), හැම file එකක්ම ආවේ කොහෙන්ද කියලා එතන තියෙනවා. Logo එක memory එකේ (“(memory cache)”), code එක disk එකේ (“(disk cache)”), deals download කරපු නිසා ඒවාට size එකක් තියෙනවා (“size එකක්: 20 kB”).",
    {
      body: [
        p(
          "හැම පොතකම පොඩි sticker එකක් තියෙනවා: “මේසෙන්”, “රාක්කෙන්”, නැත්නම් “library එකෙන්” කියලා. Homework වලට මෙච්චර වෙලා ගියේ ඇයි කියලා දැනගන්න ඕනෙද? Stickers බලන්න!",
        ),
      ],
      example: [p("ඔයාගේ parcel එක ගිය හැම තැනම පෙන්නන tracking page එක.")],
    },
    {
      body: [
        list(
          [
            "DevTools වල",
            "Network panel එකේ Size column එක බලන්න: “(memory cache)”, “(disk cache)”, නැත්නම් size එකක් (HTTP Cache-Control).",
          ],
          [
            "Code එකෙන්",
            "cache එකකින් ආපු copy එකක transferSize එක 0, අහලා බලපු එකක 300, download කරපු එකක ඊට වැඩියි (MDN). මෙතන ආවේ 0, 300, 20,304 (try කරලා බැලුවා).",
          ],
          [
            "වෙන sites වල files ගැන පරිස්සම් වෙන්න",
            "Timing-Allow-Origin එව්වේ නැත්නම් ඒවත් කියන්නේ 0 කියලා (MDN).",
          ],
          [
            "ඇත්තටම site එක බලන අයගෙන් මනින්න",
            "ඔයාගේ browser එක දැනටමත් හැම තැනම ගිහින්, නැත්නම් ඒකේ cache එක off කරලා (general).",
          ],
        ),
      ],
      example: [code("text", "ආවේ කොහෙන්ද?", exampleCode.seeYourself)],
    },
  ),

  // ----- Scenario: ආපස්සට ගිය basket එක ------------------------------------------------------------
  "old-basket": step(
    "ආපහු පරණ basket එකට",
    "Basket එක හිස් කියලා Kai ගේ page එක කියනවා (“basket: 0”). Kai Mug එක අරිනවා, list එක pause වෙනවා (“තිබ්බ විදිහටම pause”). Kai Mug එක දානවා (“basket: 1”), Back ඔබනවා. Pause වුණ page එක තිබ්බ විදිහටම ආපහු එනවා. අවුල ඒකයි (“basket: 0 ✗”).",
    {
      body: [
        p(
          "ඔයා jigsaw එක මේසේ තියලා ගියා, ළඟ කොළයකුත් තියලා: “Biscuits ඉවරයි.” ඔයා නැති වෙලාවේ කවුරුහරි biscuits ගෙනාවා. ඒත් ඔයා එනකොට, කොළේ තාම කියන්නේ නැහැ කියලා!",
        ),
      ],
      example: [p("නිවාඩුවක් ගිහින් ගෙදර එනකොට, calendar එක තාම පෙන්නන්නේ ගිය මාසේ.")],
    },
    {
      body: [
        list(
          [
            "Pause වුණ page එකක් වෙලාව ගියා කියලා දන්නේ නැහැ",
            "basket එකේ එකක් තියෙද්දිත් පෙන්නුවේ 0 (try කරලා බැලුවා).",
          ],
          [
            "no-cache දැම්මට වැඩක් නැහැ",
            "page එක එන්නේ memory එකෙන්, ඉතින් මුකුත් අහලා බලන්නේ නැහැ (web.dev).",
          ],
          [
            "වැරදි ගාණකට වඩා නරක වෙන්නත් පුළුවන්",
            "sign out වුණාට පස්සේ Back එබුවොත්, ඊළඟ කෙනාට පෞද්ගලික page එකක් පේන්න පුළුවන් (web.dev).",
          ],
        ),
      ],
      example: [code("text", "වුණේ මෙහෙමයි", exampleCode.oldBasket)],
    },
  ),

  "check-back": step(
    "ආපහු ආවම බලන්න",
    "මේ පාර, තමන් pause වෙලා හිටියා කියලා page එක දැනගන්නවා (“pause වෙලා: බලමු!”). Shop server එකෙන් අහලා (“basket: 1”), හරි ගාණ පෙන්නනවා (“basket: 1 ✓”).",
    {
      body: [p("Jigsaw එක ළඟට ආපහු ආවම, කොළේ විශ්වාස කරන්න කලින් biscuit tin එක ඇරලා බලන්න.")],
      example: [p("මේසෙට ආපහු ආවම, වැඩ පටන් ගන්න කලින් messages කියවන එක.")],
    },
    {
      body: [
        list(
          [
            "pageshow අහගෙන ඉන්න",
            "persisted එක true නම් page එක pause වෙලා හිටියේ, ඉතින් වෙනස් වුණා වෙන්න පුළුවන් දේවල් ආයෙත් අහන්න. එතකොට පෙන්නුවේ 1 (try කරලා බැලුවා).",
          ],
          ["කවුරුහරි sign out වෙලා නම්", "page එක reload කරන්න (web.dev)."],
          [
            "ඉතුරු ඒවාට අත තියන්න එපා",
            "මුළු list එකම refresh කළොත්, ආපහු බලන්න ආපු දේ නැති වෙන්න පුළුවන් (Chrome docs).",
          ],
        ),
      ],
      example: [code("text", "Pause වෙලා හිටියා නම් බලන්න", exampleCode.checkBack)],
    },
  ),

  // ----- Scenario: මගේ computer එකේ නම් වැඩ ----------------------------------------------------------
  "fine-here": step(
    "මෙතන නම් හොඳයි",
    "අද Kai shop එකේ developer කෙනෙක්. Shop එක style file එක හදනවා, ඒත් නම එහෙමම (“style.css, හැදුවා”). Kai DevTools වල “Disable cache” tick කරලා test කරනවා (“off කරලා”), හරියට පේනවා (“cache off: හරි ✓”). ඊට පස්සේ DevTools වහලා, අනිත් හැමෝම දකින දේ දකිනවා. Disk එකේ තාම පරණ එක (“පරණ style.css: HIT”, “පරණ style එක ✗”).",
    {
      body: [
        p(
          "පරණ ගණිත පොතේ වැරැද්දක් තිබ්බ නිසා library එකට අලුත් එකක් ඇවිත්. ඔයා හැම පාරම library එකට යන නිසා ඔයාගේ එක හරි. ඒත් අනිත් හැමෝගෙම ගෙදර රාක්කේ තියෙන්නේ වැරැද්දත් එක්කම පරණ එක!",
        ),
      ],
      example: [p("Soup එක රස බලන්නේ රස්නෙට තියෙද්දි විතරක් නම්, ඒ උයන කෙනා.")],
    },
    {
      body: [
        list(
          [
            "“Disable cache” පෙන්නන්නේ පළවෙනි visit එක",
            "Chrome docs කියන්නේ එහෙමයි. ඉතින් දෙවෙනි එක කවුරුත් test කරලා නැහැ. Visits තුනකදී server එකෙන් තුන්පාරක් ඇහුවා. ඒක නැතුව, එක පාරයි (try කරලා බැලුවා).",
          ],
          [
            "Cache-Control නැහැ කියන්නේ cache වෙන්නේ නැහැ කියන එක නෙවෙයි",
            "file එක දවස් 100ක් වෙනස් වෙලා නැති නිසා browser එක අනුමාන කළා.",
          ],
          ["Logs වල පේන්නේ නැහැ", "නොඅහන browser එකක සලකුණක් ඉතුරු වෙන්නේ නැහැ (general)."],
        ),
      ],
      example: [code("text", "ඒ visits තුනම", exampleCode.fineHere)],
    },
  ),

  "like-visitor": step(
    "Visitor කෙනෙක් වගේ test කරන්න",
    "දැන් file එක වෙනස් වෙනකොට නමත් වෙනස් වෙනවා (“style.8c1d.css”). Kai cache එක on කරලාම, visitor කෙනෙක් වගේ මුලින්ම පරණ version එක අරිනවා. ඊට පස්සේ අලුත් එක. Disk එකේ ඒ නමින් එකක් නැහැ (“අලුත් නම: MISS”), ඉතින් ඒක ගේනවා (“අලුත් style එක ✓”).",
    {
      body: [
        p(
          "අනිත් හැමෝම කරන විදිහටම කරලා බලන්න. මුලින්ම පරණ පොත රාක්කේ තියලා, අන්තිමට අතට එන්නේ මොකක්ද කියලා බලන්න. අලුත් පොතේ කවරේ අලුත් නමක් තියෙනවා නම්, කවුරුත් ඒ දෙක පටලවා ගන්නේ නැහැ!",
        ),
      ],
      example: [p("දොර වහන්න කලින්, එළියේ ඉඳන් යතුර දාලා බලන එක.")],
    },
    {
      body: [
        list(
          [
            "හැම වෙලේම Cache-Control යවන්න",
            "ඒක MDN කියනවා. Page එකට no-cache, files වල නම් වලට hash එකක් (HTTP Cache-Control, step 7).",
          ],
          ["දෙපාරක් test කරන්න", "එක පාරක් cache එක off කරලා, තව පාරක් පරණ version එක ඒකේ තියෙද්දි."],
          [
            "දෙවෙනි පාර link එකකින් යන්න",
            "hard reload කරන්න එපා. ඒකෙන් මගහැරෙන්නේ test කරන්න හදන දේමයි (step 4).",
          ],
        ),
      ],
      example: [code("text", "ආපහු එන visitor කෙනෙක්ගේ test එක", exampleCode.likeVisitor)],
    },
  ),
};
