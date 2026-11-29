import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Pagination module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical terms stay
 * in English (docs/CONVENTIONS.md → Writing module text).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: Pages ඕනේ ඇයි -------------------------------------------------------
  "everything-at-once": step(
    "හැමදේම එක පාර",
    "Product list එක හැම product එකක්ම ඉල්ලනවා. Products DB එක rows 10,000 ම කියවනවා, ලොකු හෙමින් උත්තරයක් එනවා (“4.8 MB · 2.1 s”), list එක ඒක අඳින්න අමාරුවෙන් කරනවා (“cards 10,000 · හිරවෙනවා”).",
    {
      body: [
        p(
          "ඔයා සෙල්ලම් බඩු catalogue එක ඉල්ලනවා, කවුරුහරි මුළු කඩේම catalogue එක, හැම page එකක්ම එක පාර ඔයා උඩට දානවා. උස්සගන්න බැරි තරම් බරයි, ඔයාට ඕනේ වුණේ පළවෙනි page එක බලන්න විතරයි.",
        ),
      ],
      example: [p("Waiter ගෙන් menu එක ඉල්ලුවාම, kitchen එකේ කවදාවත් හදපු හැම කෑමක්ම ගේනවා වගේ.")],
    },
    {
      body: [
        p(
          "මුළු collection එකම දෙන එකට හැම layer එකකම වියදමක් තියෙනවා: database එක හැම row එකක්ම කියවලා serialize කරනවා, response එක transfer සහ parse කරන්න වෙලා යනවා, browser එක item එකකට DOM node එකක් හදනවා.",
        ),
        p(
          "Data වැඩි වෙනකොට ඒක තවත් නරක් වෙනවා: products 200 කට හොඳට වැඩ කරන API එකක් 200,000 කට කඩා වැටෙනවා.",
        ),
      ],
      example: [code("text", "මුළු catalogue එකයි එක page එකයි", exampleCode.sizes)],
    },
  ),

  "one-page": step(
    "එක පාරකට එක page එක",
    "Product list එක products 20 ක් ඉල්ලනවා. Products DB එක rows 20 ක් කියවනවා (“කියෙව්වා 20 · යැව්වා 20”), list එක ඒවා පෙන්නනවා (“පෙන්නනවා × 20”). ඊළඟට ඉල්ලන්න ඕනේ මොකක්ද කියලා උත්තරේ කියනවා.",
    {
      body: [p("දැන් ඔයාට ලැබෙන්නේ catalogue එකේ එක page එකයි. ඒක බලලා ඉවර වුණාම, ඊළඟ එක ඉල්ලනවා.")],
      example: [p("හැම page එකක්ම බිම අතුරලා නෙවෙයි, එක පාරට එක page එක කියවන පොතක් වගේ.")],
    },
    {
      body: [
        p(
          "Page එකකට ප්‍රමාණයක් (limit) සහ ඊළඟ එක ඉල්ලන ක්‍රමයක් තියෙනවා. තව තියෙනවද කියලා response එක කියනවා (hasMore, නැත්නම් next link එකක්), ඒ නිසා client එකට කවදාවත් අනුමාන කරන්න ඕනේ නැහැ.",
        ),
        p(
          "Query එකට එක unique පිළිවෙළක් දෙන ORDER BY එකක් ඕනේ. ඒක නැත්නම් LIMIT “query එකේ rows වල අනපේක්ෂිත කොටසක්” දෙනවා කියලා PostgreSQL අනතුරු අඟවනවා, pages overlap වෙන්න පුළුවන්.",
        ),
        p(
          "APIs page size එක සීමා කරනවා: GitHub ගේ per_page ගොඩක් endpoints වලට උපරිම 100 යි, Stripe ගේ limit 1 සිට 100 දක්වා, default එක 10.",
        ),
      ],
      example: [code("sql", "පළවෙනි page එක", exampleCode.firstPage)],
    },
  ),

  // ----- පරිච්ඡේදය 2: Offset ද cursor ද ----------------------------------------------------
  "offset-pages": step(
    "Offset pages",
    "List එක page 3 ඉල්ලනවා. API එක ඒක OFFSET 40 LIMIT 20 එකකට හරවනවා (“page 3 · OFFSET 40”); Products DB එක rows 60 ක් කියවලා 20 ක් යවනවා (“කියෙව්වා 60 · යැව්වා 20”); list එක “items 41–60” පෙන්නනවා.",
    {
      body: [
        p(
          "Page 3 හොයන්න, උදව්කාරයා catalogue එකේ මුල ඉඳන් ගණන් කරනවා: page 1, page 2, ඊට පස්සේ ඔයාට page 3 දෙනවා.",
        ),
      ],
      example: [p("“Queue එකේ මුල් 40 දෙනා මඟ හැරලා ඊළඟ 20 දෙනා එක්ක කතා කරන්න.”")],
    },
    {
      body: [
        p(
          "Offset pagination page අංකයක් මඟ හරින්න ඕනේ rows ගාණකට හරවනවා: OFFSET (page − 1) × limit. සරලයි, ඕනෑම sort පිළිවෙළක් එක්ක වැඩ කරනවා, user ට කෙළින්ම page 37 ට පනින්න දෙනවා.",
        ),
        p(
          "ඒකේ දුර්වලකම් දෙක ඊළඟට එනවා: ගැඹුරු pages හෙමින්, rows එකතු කරනකොට හරි අයින් කරනකොට හරි pages shift වෙනවා (scenario එක).",
        ),
      ],
      example: [code("sql", "Page 3", exampleCode.offsetPage)],
    },
  ),

  "deep-pages": step(
    "ගැඹුරු pages හෙමින්",
    "Page 1 ඉක්මනින් (“කියෙව්වා 20 · යැව්වා 20”). ඊට පස්සේ list එක page 500 ට පනිනවා: rows 20 ක් යවන්න Products DB එක මුළු table එකම වගේ කියවනවා (“කියෙව්වා 10,000 · යැව්වා 20 · හෙමින්”).",
    {
      body: [
        p(
          "Page 500 හොයන්න, උදව්කාරයා තවමත් මුල ඉඳන් හැම page එකක්ම ගණන් කරනවා: 1, 2, 3 … 499. එක page එකක් දෙන්න විතරක් ගොඩක් වෙලා යනවා.",
        ),
      ],
      example: [p("පාරක 500 වෙනි ගෙදර හොයන්න, ඊට කලින් තියෙන ගෙවල් 499 ම පහු කරගෙන ඇවිදිනවා වගේ.")],
    },
    {
      body: [
        p(
          "Database එකට row 9,981 ට පනින්න බැහැ: ඊට කලින් හැම row එකක්ම හදලා විසි කරනවා. PostgreSQL docs කෙළින්ම කියනවා: OFFSET එකකින් මඟ හරින rows “තවමත් server එක ඇතුළේ compute කරන්න ඕනේ; ඒ නිසා ලොකු OFFSET එකක් අකාර්යක්ෂම වෙන්න පුළුවන්.”",
        ),
        p(
          "Page අංකය එක්ක වියදම වැඩි වෙනවා, ඒ නිසා ගැඹුරුම pages, ගොඩක් වෙලාවට crawlers සහ bots ඉල්ලන ඒවා, තමයි වැඩිම වියදම් ඒවා.",
        ),
      ],
      example: [code("text", "එකම table එකේ උදාහරණ වෙලාවල්", exampleCode.deepTimings)],
    },
  ),

  "cursor-pages": step(
    "Cursor pages",
    "List එක cursor එකකින් product 9941 ට පස්සේ page එක ඉල්ලනවා. Products DB එක කෙළින්ම එතනට ගිහින් rows 21 ක් විතරක් කියවනවා (“කියෙව්වා 21 · යැව්වා 20”), අන්තිමටම තියෙන product 21 ට පස්සේ page එකටත් එකම වියදමයි.",
    {
      body: [
        p(
          "දැන් උදව්කාරයා ඔයා නැවතුණු තැන bookmark එකක් තියනවා. ඊළඟ පාර, ගණන් කරන්නේ නැතුව කෙළින්ම bookmark එක තියෙන තැනින් catalogue එක අරිනවා.",
        ),
      ],
      example: [p("හැම පාරම මුල ඉඳන් pages ගණන් කරනවා වෙනුවට පොතක තියෙන bookmark එකක්.")],
    },
    {
      body: [
        p(
          "Cursor (keyset) pagination අන්තිමට දැකපු item එක මතක තියාගෙන ඊට පස්සේ items ඉල්ලනවා. Sort key එකේ index එකක් තියෙනවා නම්, database එක කෙළින්ම එතනට seek කරනවා, ඒ නිසා හැම page එකකටම එකම වියදම.",
        ),
        p(
          'Cursor එක opaque: server එක ඕනේ දේ encode කරනවා (මෙතන base64url වලින් {"id":9941}), client එක ඒක ආපහු දෙනවා විතරයි. Relay connection spec එකත් එහෙමයි කියන්නේ: cursor එකක් opaque string එකක්. ඒ නිසා ඇතුළේ තියෙන දේ වෙනස් කරන්න server එකට නිදහස තියෙනවා.',
        ),
        p(
          "Rows 21 ක් ඉල්ලලා 20 ක් යවන එකෙන්, ගණන් කරන්නේ නැතුව ඊළඟ page එකක් තියෙනවද කියලා server එකට දැනගන්න පුළුවන්.",
        ),
        p(
          "Trade-off එක: “page 37 ට පනින්න” බැහැ, next සහ previous විතරයි. Stripe (starting_after, ending_before, has_more) සහ GitHub ගේ before/after endpoints වැඩ කරන්නේ මේ විදිහටයි.",
        ),
      ],
      example: [code("sql", "Product 9941 ට පස්සේ page එක", exampleCode.cursorPage)],
    },
  ),

  // ----- පරිච්ඡේදය 3: Front end එකේදී ------------------------------------------------------
  "infinite-scroll": step(
    "Infinite scroll",
    "List එකේ අග පේන්න එනවා (“අග පේනවා · load වෙනවා”), ඒ නිසා list එක අන්තිම cursor එකෙන් ඊළඟ page එක ඉල්ලනවා. ආයෙත් එහෙම වෙනවා, screen එකේ pages තුනක් තියෙනවා (“pages × 3 · පෙන්නනවා × 60”).",
    {
      body: [
        p("ඔයා page එකේ පහළටම ආවාම, ඊළඟ page එක තනියම එනවා, ඒ නිසා මුකුත් ඔබන්නේ නැතුව දිගටම බලන්න පුළුවන්."),
      ],
      example: [p("දිගටම තව plates ගේන sushi restaurant එකක conveyor belt එක.")],
    },
    {
      body: [
        p(
          "IntersectionObserver එකක් අන්තිම row එකට පස්සේ තියෙන sentinel element එකක් බලාගෙන ඉන්නවා; ඒක viewport එකට ආවාම list එක ඊළඟ page එක ගේනවා. MDN infinite scrolling එයාගේ ප්‍රධාන පාවිච්චි වලින් එකක් විදිහට දාලා තියෙනවා, scroll listener එකක් වගේ හැම scroll event එකකටම code run කරන්නේ නැහැ.",
        ),
        p(
          "TanStack Query ගේ useInfiniteQuery pages තියාගන්නවා: initialPageParam කොතනින් පටන් ගන්නවද, getNextPageParam අන්තිම page එකෙන් ඊළඟ cursor එක කියවනවා (undefined හරි null හරි දුන්නොත් ඊළඟ page එකක් නැහැ), fetchNextPage ඒක load කරනවා, hasNextPage සහ isFetchingNextPage UI එක පාලනය කරනවා.",
        ),
        p(
          "Data stale වුණාම, පළවෙනි එකේ ඉඳන් එකට පස්සේ එක pages ආයෙත් ගේනවා, ඒ නිසා පරණ cursors නිසා duplicates හරි හිඩැස් හරි එන්නේ නැහැ.",
        ),
      ],
      example: [code("text", "Cursor එකක් එක්ක useInfiniteQuery", exampleCode.infinite)],
    },
  ),

  totals: step(
    "මුළු ගාණයි page අංකයි",
    "“500 න් page 3” පෙන්නන්න, API එක මුලින්ම හැම product එකක්ම ගණන් කරනවා (“count · කියෙව්වා 10,000”). ඊට පස්සේ ලාභ ක්‍රමය: planner ගේ estimate එක කියවනවා (“estimate · row 1 ක් කියෙව්වා”), list එක “page 3 · 10,000 ක් විතර” පෙන්නනවා.",
    {
      body: [
        p(
          "“500 න් page 3” කියන්න, ඔයා අහන හැම පාරම උදව්කාරයාට කඩේ තියෙන හැම product එකක්ම ගණන් කරන්න වෙනවා. ගොඩක් වෙලාවට “තව ගොඩක් තියෙනවා” කියන එක ඇති.",
        ),
      ],
      example: [p("“ලොකු බෑග් එකක්” කියන්න විතරක් සහල් බෑග් එකක හැම ඇටයක්ම ගණන් කරනවා වගේ.")],
    },
    {
      body: [
        p(
          "count(*) ගැළපෙන හැම row එකකටම යන්න ඕනේ (PostgreSQL row ගාණක් තියාගන්නේ නැහැ), ඒ නිසා හරියටම මුළු ගාණක් මුළු result එකම කියවන තරම්ම වියදම්. විකල්ප:",
        ),
        list(
          ["Exact", "පොඩි හරි ගොඩක් filter කරපු results වලට කමක් නැහැ."],
          [
            "Estimated",
            "pg_class.reltuples කියන්නේ “planner පාවිච්චි කරන estimate එකක් විතරයි”, VACUUM සහ ANALYZE එකෙන් update වෙනවා: “10,000 ක් විතර” පෙන්නන්න.",
          ],
          ["Capped", "1,000 වෙනකම් ගණන් කරලා “1,000+” පෙන්නන්න."],
          ["None", "“Load more” සහ infinite scroll වලට මුළු ගාණක් ඕනෙම නැහැ."],
        ),
        p(
          "Page අංක වලට offsets ඕනේ (නැත්නම් page එකකට cursor එකක්), ඒ නිසා ඒවා ගැළපෙන්නේ මිනිස්සු එහාට මෙහාට පනින admin tables සහ search results වලට. Feeds සහ catalogues වලට cursors හොඳයි.",
        ),
      ],
      example: [code("sql", "Exact සහ estimated", exampleCode.counts)],
    },
  ),

  "coming-back": step(
    "දිග lists සහ ආපහු එන එක",
    "Shopper pages 50 ක් scroll කරලා (“DOM එකේ cards 1,000”). Product එකක් අරිනවා, ඊට පස්සේ Back ඔබනවා: list එක cache එකෙන් කෙළින්ම එකම තැනට එනවා (“ආපහු · එකම තැන ✓”), request එකක් යන්නේ නැහැ.",
    {
      body: [
        p(
          "ඔයා සෙල්ලම් බඩු ගොඩක් බැලුවා, ඊට පස්සේ එකක් ළඟින් බලන්න ගියා. ආපහු ආවාම list එක තවමත් එකම සෙල්ලම් බඩුවේ ඇරලා තියෙනවා, ඒ නිසා උඩ ඉඳන් ආයෙත් පටන් ගන්න ඕනේ නැහැ.",
        ),
      ],
      example: [p("පොත තිබ්බාමත් පොතේම තියෙන bookmark එකක්.")],
    },
    {
      body: [
        p("දිග lists වලට තැන් තුනකදී පරිස්සම් වෙන්න ඕනේ:"),
        list(
          [
            "Memory සහ rendering",
            "cards 1,000 කියන්නේ DOM subtrees 1,000. Virtualization screen එකේ තියෙන rows විතරක් render කරනවා (ඒකම වෙනම concept එකක්), TanStack Query ගේ maxPages memory එකේ අන්තිම pages කීපය විතරක් තියාගන්නවා.",
          ],
          [
            "ආපහු එන එක",
            "pages cache එකක තියාගන්න, එතකොට Back එක ඒවා කෙළින්ම පෙන්නනවා, scroll position එකත් restore කරන්න. history.scrollRestoration = “auto” නම් browser එක ඒක restore කරනවා, ඒත් page එක පෙන්නනකොට content එක දැනටමත් තියෙනවා නම් විතරයි.",
          ],
          [
            "Share කරන එකයි reload කරන එකයි",
            "තැන URL එකේ දාන්න (?after=… හරි ?page=3 හරි), එතකොට reload එකකින් හරි share කරපු link එකකින් හරි එකම තැන ඇරෙනවා.",
          ],
        ),
      ],
      example: [code("text", "URL එකේ තියෙන තැන", exampleCode.urls)],
    },
  ),

  // ----- Scenario: scroll කරන ගමන් අලුත් product එකක් එනවා -----------------------------------
  "offset-repeats": step(
    "Offset එකෙන් item එකක් ආයෙත් එනවා",
    "List එක page 1 පෙන්නනවා (10000 … 9981). Shop admin product 10001 එකතු කරනවා. List එක OFFSET 20 එක්ක page 2 ඉල්ලනවා, හැමදේම එක තැනක් පහළට ගිහින්: product 9981 ආයෙත් එනවා (“item 9981 දෙපාරක්”).",
    {
      body: [
        p(
          "ඔයා ගණන් කරන ගමන් කවුරුහරි queue එකේ ඉස්සරහට රිංගනවා. දැන් ඔයා දැනටමත් ගණන් කරපු කෙනාව ආයෙත් ගණන් වෙනවා.",
        ),
      ],
      example: [p("කවුරුහරි පොතේ ඉස්සරහට page එකක් එකතු කරපු නිසා ඔයා හිටපු තැන නැති වෙනවා.")],
    },
    {
      body: [
        p(
          "Offset එකක් ගණන් කරන්නේ තැන්, items නෙවෙයි. දැන් තියෙන තැනට කලින් insert එකක් වුණොත් පස්සේ තියෙන හැම row එකක්ම එකකින් පහළට යනවා, ඒ නිසා ඊළඟ page එකේ item එකක් ආයෙත් එනවා. Delete එකක් ඒවා උඩට යවනවා, ඒ නිසා item එකක් මඟ හැරිලා කවදාවත් පේන්නේ නැහැ.",
        ),
        p("Data ඉක්මනින් වෙනස් වෙන තරමට, මේක නිතර වෙනවා."),
      ],
      example: [code("text", "Insert එකට පස්සේ page 2", exampleCode.shifted)],
    },
  ),

  "cursor-steady": step(
    "Cursor එකට ඒක ගාණක් නැහැ",
    "එකම insert එක, ඒත් page 2 9981 ට පස්සේ products ඉල්ලනවා. 9980 … 9961 ලැබෙනවා (“දෙපාරක් එන ඒවා නැහැ ✓”). List එක refresh කළාම අලුත් product එක උඩින්ම පේනවා.",
    {
      body: [
        p("Bookmark එකක් තියෙනවා නම්, ඉස්සරහට කවුරු රිංගුවත් කමක් නැහැ: ඔයා හරියටම නැවතුණු තැන ඉඳන් දිගටම යනවා."),
      ],
      example: [p("ඉස්සරහට මොනවා එකතු කළත් bookmark එක එකම page එකේ තියෙනවා.")],
    },
    {
      body: [
        p(
          "Cursor එකක් නම් කරන්නේ item එකක්, තැනක් නෙවෙයි, ඒ නිසා ඊට කලින් වෙන inserts සහ deletes ඒක එහෙ මෙහෙ කරන්නේ නැහැ. අලුත් items පේන්නේ list එක උඩ ඉඳන් reload වුණාම, නැත්නම් “new items” banner එකකින්.",
        ),
      ],
      example: [code("sql", "Cursor එකක් එක්ක page 2", exampleCode.steady)],
    },
  ),

  // ----- Scenario: මිලට අනුව sort කරන එක ---------------------------------------------------
  "ties-skipped": step(
    "Ties මඟ හැරෙනවා",
    "මිලට අනුව sort කළාම, page 1 ඉවර වෙන්නේ 4990.00 ට තියෙන product 812 න්, තව products දෙකක මිලත් හරියටම 4990.00. Cursor එකේ තියෙන්නේ මිල විතරයි, ඒ නිසා page 2 පටන් ගන්නේ 4990.00 ට උඩින්, ඒ දෙක කවදාවත් පේන්නේ නැහැ (“මඟ හැරුණා × 2”).",
    {
      body: [
        p(
          "ඔයාගේ bookmark එක කියනවා “රුපියල් 50 සෙල්ලම් බඩු”, ඒත් රුපියල් 50 සෙල්ලම් බඩු තුනක් තිබුණා, ඔයා දැක්කේ එකක් විතරයි. “රුපියල් 50 ට පස්සේ” පටන් ගත්තාම අනිත් දෙක මඟ හැරෙනවා.",
        ),
      ],
      example: [p("එකම නම තියෙන දෙන්නෙක්: “නිමල්ට පස්සේ” කියන එකෙන් කොයි නිමල්ද කියලා කියන්නේ නැහැ.")],
    },
    {
      body: [
        p(
          "Cursor එකකට unique තැනක් ඕනේ. Sort key එක unique නැත්නම්, අන්තිම අගයම තියෙන items මඟ හැරෙනවා (> එක්ක) නැත්නම් දෙපාරක් එනවා (>= එක්ක).",
        ),
      ],
      example: [code("sql", "මිල විතරක් තියෙන cursor එකක්", exampleCode.ties)],
    },
  ),

  "tie-breaker": step(
    "Tie-breaker එකක් එකතු කරන්න",
    "දැන් cursor එකේ මිලයි id එකයි තියෙනවා. Page 2 (4990.00, 812) ට පස්සේ හැමදේම ඉල්ලනවා, මඟ හැරුණු products දෙක ලැබෙනවා (“හිඩැස් නැහැ ✓”).",
    {
      body: [p("දැන් bookmark එක කියනවා “රුපියල් 50 සෙල්ලම් බඩු, රතු එකට පස්සේ”. මුකුත් මඟ හැරෙන්නේ නැහැ.")],
      example: [p("“නිමල්ට පස්සේ” වෙනුවට “නිමල් පෙරේරාට පස්සේ”.")],
    },
    {
      body: [
        p(
          "Key එකයි unique column එකකුයි දෙකෙන්ම sort කරලා, row comparison එකකින් දෙකම එක පාර සසඳන්න, PostgreSQL ඒක වමේ ඉඳන් දකුණට evaluate කරනවා. (price, id) එකේ index එකක් ඒක ඉක්මන් කරනවා.",
        ),
      ],
      example: [code("sql", "මිලයි id එකයි", exampleCode.tieBreaker)],
    },
  ),
};
