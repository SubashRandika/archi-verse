import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * GraphQL module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical terms stay
 * in English (docs/CONVENTIONS.md → Writing module text).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: එක query එකක්, එක උත්තරයක් ------------------------------------------------
  rest: step(
    "එක page එකකට requests තුනක්",
    "Page එක Shop API එකේ REST endpoints එකින් එක call කරනවා: මුලින් product එක, ඊට පස්සේ ඒකේ reviews, ඊට පස්සේ reviews ලියපු අය. හැම call එකක්ම කලින් එක ඉවර වෙනකම් ඉන්නවා, මොකද ඒකේ උත්තරෙන් id එකක් ඕනේ (“round trips 3 · 150 ms”). Product උත්තරේ ලොකුයි (“fields 41 · පාවිච්චි 4”).",
    {
      body: [
        p(
          "ඔයාගේ page එක හදන්න ඔයාට තුන් පාරක් අහන්න වෙනවා: “සපත්තු ගැන කියන්න”, ඊට පස්සේ “අය මොනවද කිව්වේ කියලා පෙන්නන්න”, ඊට පස්සේ “මේ අය කවුද?”. හැම උත්තරයක් එක්කම ඔයා නොඇහුව ගොඩක් දේවලුත් එනවා.",
        ),
      ],
      example: [p("Recipe එකක් ඉල්ලුවම මුළු cookbook එකම ලැබෙනවා, තුන් පාරක්ම.")],
    },
    {
      body: [
        p("Resource endpoints එක්ක, page එකේ හැඩයයි API එකේ හැඩයයි ගැලපෙන්නේ නැහැ:"),
        list(
          ["Over-fetching", "endpoint එකක් page එකට ඕනේ වුණත් නැතත් තියෙන හැම field එකක්ම එවනවා."],
          [
            "Under-fetching",
            "එක endpoint එකක ඔක්කොම නැහැ, ඒ නිසා client එකට තව calls කරන්න වෙනවා, ගොඩක් වෙලාවට එකින් එක, මොකද හැම එකටම කලින් එකේ ids ඕනේ.",
          ],
        ),
        p(
          "Workarounds තියෙනවා (sparse fieldsets, ?include=, aggregate කරන BFF එකක්), ගොඩක් වෙලාවට REST තමයි හරි තේරීම. GraphQL කරන්නේ හැඩය දෙන වැඩේ client එකට දෙන එක.",
        ),
      ],
      example: [code("text", "එක page එකකට calls තුනක්", exampleCode.rest)],
    },
  ),

  "one-query": step(
    "Page එකේ හැඩයටම එක query එකක්",
    "Page එක query එකත් එක්ක එක POST /graphql එකක් යවනවා. Shop API එකේ stations එකින් එක පත්තු වෙනවා: Parse, Validate, Execute. Query එකේ හැඩයටම හරියටම එක උත්තරයක් එනවා (“round trip 1 · 50 ms”). Services අඳුරු කරලා: ඇතුළේ වෙන දේ පරිච්ඡේදය 2 දී.",
    {
      body: [
        p(
          "දැන් ඔයා එක list එකක් ලියනවා: “සපත්තුවල නම, මිල, තරු ගණන, සහ අන්තිම reviews 10 ලියපු අයත් එක්ක”. ඔයාට එන්නේ ඔයාගේ list එක වගේම පේන එක උත්තරයක්, අමතර දෙයක් නැතුව.",
        ),
      ],
      example: [p("Order form එකක් පුරවනවා වගේ: ඔයාට ඕනේ දේට විතරක් tick කරනවා, ලැබෙන්නෙත් හරියටම ඒක.")],
    },
    {
      body: [
        list(
          [
            "එක endpoint එකක්",
            "හැම query එකක්ම යන්නේ /graphql එකට. Operation එක කියනවා මොනවද ගන්න ඕනේ කියලා; variables වල values යනවා.",
          ],
          ["Response එක query එක වගේමයි", "data යටතේ, එකම field නම්, එකම nesting."],
          [
            "Colocated fragments",
            "හැම component එකක්ම තමන්ට ඕනේ fields fragment එකක declare කරනවා, page එකේ query එක ඒවා එකතු කරනවා, ඒ නිසා තාමත් එක request එකයි (Relay, Apollo Client).",
          ],
        ),
      ],
      example: [
        code("graphql", "Page එකේ query එක", exampleCode.query),
        code("http", "එක request එකක් විදිහට යවනවා", exampleCode.request),
      ],
    },
  ),

  schema: step(
    "හැම query එකක්ම schema එකකින් check කරනවා",
    "Page එක typo එකක් තියෙන query එකක් යවනවා (prise). ඒක parse වෙනවා, ඊට පස්සේ Validate එකේදී නවත්තනවා: කිසිම service එකකට call කරන්නේ නැහැ (“reject වුණා · service calls 0”). උත්තරේ errors list එකක් තියෙනවා, data නැහැ.",
    {
      body: [
        p(
          "කඩේ ළඟ ඔයාට අහන්න පුළුවන් හැම දේකම ලොකු list එකක් තියෙනවා. ඔයා list එකේ නැති දෙයක් ඇහුවොත්, “price” වෙනුවට “prise” වගේ, කවුරුත් මොනවත් ගේන්න යන්න කලින්ම කඩේ කියනවා “ඒක මගේ list එකේ නැහැ” කියලා.",
        ),
      ],
      example: [p("Menu එකක් වගේ: order කරන්න පුළුවන් ඒකේ තියෙන දේ විතරයි.")],
    },
    {
      body: [
        list(
          [
            "Schema එක",
            "typed contract එකක්: object types, fields, arguments, සහ null වෙන්න පුළුවන් fields මොනවද කියලා.",
          ],
          [
            "Execution එකට කලින් validation",
            "(GraphQL spec): නොදන්න fields, වැරදි argument types, නැති variables. Fail වෙන query එකක් කවදාවත් execute වෙන්නේ නැහැ.",
          ],
          [
            "Schema එකෙන් tooling",
            "introspection නිසා editors සහ codegen වැඩ කරනවා; codegen හැම query එකක්ම TypeScript types වලට හරවනවා, ඒ නිසා typo එකක් page එක නෙවෙයි build එක fail කරනවා.",
          ],
          [
            "Status codes",
            "Validation fail වෙන query එකකට Apollo Server 400 දෙනවා; GraphQL-over-HTTP draft එක යෝජනා කරන්නේ 422. Body එකේ errors කියවන්න.",
          ],
        ),
      ],
      example: [
        code("graphql", "Schema එකේ කොටසක්", exampleCode.schema),
        code("json", "Typo එකකට උත්තරේ", exampleCode.invalid),
      ],
    },
  ),

  // ----- පරිච්ඡේදය 2: Server එක ඇතුළේ ------------------------------------------------------------
  resolvers: step(
    "Resolvers හැම field එකක්ම ගේනවා",
    "ආයෙත් සම්පූර්ණ query එක, මේ පාර services පත්තු කරලා. Execute එක Products සහ Reviews දෙකටම එකම වෙලාවේ call කරනවා (“services 2 · එකවර”), ඊට පස්සේ උත්තර එකතු කරනවා.",
    {
      body: [
        p(
          "කඩේ ඇතුළේ, ඔයාගේ list එකේ හැම ප්‍රශ්නයක්ම හරි උදව්කාරයා ළඟට යනවා: එක්කෙනෙක් සපත්තු ගැන දන්නවා, තව කෙනෙක් reviews ගැන දන්නවා. එයාලා එකම වෙලාවේ වැඩ කරනවා, ඊට පස්සේ කවුරුහරි එයාලගේ උත්තර ඔක්කොම ඔයාට එක page එකකට දානවා.",
        ),
      ],
      example: [
        p(
          "Restaurant එකක kitchen එක: grill එකයි salad station එකයි එකවර උයනවා, waiter එක tray එකකින් ගේනවා.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Resolvers",
            "හැම field එකකටම function එකක් තියෙනවා, parent object එක දුන්නම ඒකේ value එක දෙනවා. Property එකක් කියවන fields වලට ඒක ඕනේ නැහැ.",
          ],
          [
            "Execution",
            "query එක දිගේ යනවා: මුලින් product resolve කරනවා, ඊට පස්සේ product එකේ fields, ඊට පස්සේ හැම review එකකම fields. Query එකක fields එකවර run වෙන්න පුළුවන්; mutation එකක top-level fields run වෙන්නේ එකින් එක (GraphQL spec).",
          ],
          [
            "GraphQL කියන්නේ layer එකක්",
            "database එකක් නෙවෙයි: resolvers call කරන්නේ services, databases හෝ REST APIs.",
          ],
        ),
      ],
      example: [code("text", "මොන resolver එකද මොකට call කරන්නේ", exampleCode.resolvers)],
    },
  ),

  "n-plus-one": step(
    "N+1 ප්‍රශ්නය",
    "Reviews ආපහු එනවා. දැන් reviews 10 න් හැම එකක්ම ඒකේ author resolve කරනවා: වෙන වෙනම calls 10 ක් Users වෙත දුවනවා (“Users calls × 10”).",
    {
      body: [
        p(
          "Reviews උදව්කාරයා reviews 10 ක් ගේනවා. ඊට පස්සේ කවුරුහරි මිනිස්සු ගැන දන්න උදව්කාරයා ළඟට 10 පාරක් දුවනවා: “මේක ලිව්වේ කවුද?”, “මේක?”, “මේක?”. නම් 10 කට ගොඩක් දුවන්න වෙනවා.",
        ),
      ],
      example: [p("බිත්තර 10 කට කඩේට 10 පාරක් යනවා වගේ.")],
    },
    {
      body: [
        p(
          "එක call එකකින් list එක ගත්තා (ඒ 1); ඊට පස්සේ item එකකට එක call එක ගානේ (ඒ N). Author resolver එක review එකකට එක පාරක් run වෙනවා, අනිත් ඒවා ගැන මුකුත් දන්නේ නැහැ. Reviews 10 කට calls 11 යි; nested lists තියෙනවා නම් ඉක්මනට වැඩි වෙනවා.",
        ),
        p(
          "Field එකින් field එක resolve කරනකොට default එකෙන්ම වෙන දේ ඒක, query එකක් පිටිපස්සේ තියෙන calls බලනකම් ඒක පේන්නේ නැහැ.",
        ),
      ],
      example: [code("text", "Calls 1 + 10", exampleCode.nPlusOne)],
    },
  ),

  dataloader: step(
    "DataLoader එක්ක batching",
    "Users ඉස්සරහින් DataLoader එකක් තියාගෙන එකම query එක: lookups 10 එකතු කරලා ids 10 එක්ක එක call එකක් විදිහට යවනවා (“call 1 · ids × 10”).",
    {
      body: [
        p("මේ පාර කවුරුහරි හොයන්න ඕනේ නම් 10 ම ලියාගන්නවා, පොඩ්ඩක් ඉන්නවා, මුළු list එකත් අරගෙන එක පාරක් යනවා."),
      ],
      example: [p("Shopping list එකක් ලියලා එක පාරක් යනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "DataLoader",
            "event loop එකේ එකම tick එකේ කරන හැම .load(id) එකක්ම එකතු කරනවා, ඊට පස්සේ keys ඔක්කොම එක්ක ඔයාගේ batch function එකට එක පාරක් call කරනවා. ඒකෙන් values දෙන්න ඕනේ keys තිබ්බ පිළිවෙළටමයි.",
          ],
          [
            "Request එකකට එක cache එකක්",
            "එක request එකකදී එකම id එක දෙපාරක් load කළොත් fetch වෙන්නේ එක පාරයි. Loaders හදන්න request එකකට එකක් ගානේ, එතකොට එක user කෙනෙක්ගේ data තව කෙනෙකුට යන්නේ නැහැ; ඒක Redis වගේ shared cache එකක් වෙනුවට නෙවෙයි.",
          ],
        ),
      ],
      example: [code("text", "එක loader එකක්, එක call එකක්", exampleCode.dataloader)],
    },
  ),

  // ----- පරිච්ඡේදය 3: Front end එකේ -------------------------------------------------------------
  "mutations-cache": step(
    "Mutations සහ normalized cache එක",
    "Shopper review එකක් දානවා. Page එක addReview mutation එකක් යවනවා; Shop API එක ඒක save කරන්න Reviews වලට call කරනවා, උත්තරේ product එකේ අලුත් rating එකත් එක්ක එනවා. Client cache එක Product:1 update කරනවා (“Product:1 · update වුණා”), rating එක පෙන්නන page එකේ හැම තැනම එකපාරටම වෙනස් වෙනවා. ඊට පස්සේ shopper ආයෙත් product එක අරිනවා: page එක ඒක Client cache එකෙන් කියවනවා (“cache එකෙන් · requests 0”).",
    {
      body: [
        p(
          "ඔයා review එකක් ලියලා යවනවා. කඩේ අලුත් තරු ගණනත් එක්ක උත්තර දෙනවා, ඔයාගේ notebook එකේ පරණ ගණන කපලා අලුත් එක ලියනවා. දැන් මේ සපත්තු ගැන notebook එකේ හැම page එකකම අලුත් ගණන තියෙනවා. ඊළඟ පාර බලනකොට ආයෙත් අහන්නේ නැතුව notebook එක කියවනවා.",
        ),
      ],
      example: [
        p("එක address book එකක්: යාළුවෙක්ගේ number එක එක පාරක් වෙනස් කළාම, ඔයා බලන හැම තැනම ඒක හරි."),
      ],
    },
    {
      body: [
        list(
          ["Mutations", "කියන්නේ writes. ඒවා data දෙනවා, ඒ නිසා වෙනස් වුණු fields ඉල්ලන්න."],
          [
            "Normalization",
            "cache එක හැම object එකක්ම එක පාරයි තියාගන්නේ, cache id එකක් යටතේ (Apollo: __typename:id, උදා. Product:1), queries ඒකට point කරනවා. Response එකක ආයෙත් Product:1 ආවොත් ඒකේ fields merge වෙනවා, ඒක පාවිච්චි කරන හැම query එකක්ම update වෙනවා.",
          ],
          [
            "තනියම නොවෙන දේ",
            "අලුත් object එකක් cache කරපු list එකකට තනියම එකතු වෙන්නේ නැහැ. List එක update කරන්න (cache.modify එක්ක update) නැත්නම් query එක refetch කරන්න.",
          ],
          [
            "Libraries",
            "Apollo Client සහ Relay normalize කරනවා; urql default එකෙන් මුළු documents cache කරනවා, Graphcache exchange එකෙන් normalize කරනවා.",
          ],
        ),
      ],
      example: [code("graphql", "වෙනස් වුණු දේ ඉල්ලන්න", exampleCode.mutation)],
    },
  ),

  persisted: step(
    "HTTP උඩ caching: persisted queries",
    "CDN එක පේන්න එනවා. POST එකක් ඒක පහු කරලා කෙලින්ම යනවා: CDNs POSTs cache කරන්නේ නැහැ (“POST · cache වෙන්නේ නැහැ”). Page එක persisted query එකකට මාරු වෙනවා: query එකේ hash එක එක්ක GET එකක්. පළවෙනි එක miss වෙලා Shop API එකට යනවා; උත්තරේ Cache-Control එක්ක එනවා, CDN එක ඒක තියාගන්නවා (“CDN miss · තියාගත්තා”). ඊළඟට එන කෙනාගේ request එකට උත්තර දෙන්නේ CDN එක (“CDN hit · server calls 0”).",
    {
      body: [
        p(
          "ඔයාගේ list එක දිගයි, ඒ නිසා කඩේ ඒකට කෙටි code එකක් දෙනවා, “list 9c1e” වගේ. දැන් ඔයාට code එක විතරක් කියන්න පුළුවන්. එකම list එකට හැමදාම එකම code එක නිසා, ඔයා ළඟ තියෙන පොඩි කඩේට උත්තරේ copy එකක් තියාගෙන ඊළඟට අහන කෙනාට දෙන්න පුළුවන්.",
        ),
      ],
      example: [p("මුළු recipe එකම කියවනවා වෙනුවට “meal number 3” කියලා order කරනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "POST miss වෙන්නේ ඇයි",
            "CDNs සහ browsers cache කරන්නේ GET. GET URL එකක query එකක් දැම්මොත් URL limits වලට වඩා දිග වෙන්න පුළුවන්.",
          ],
          [
            "Persisted queries",
            "client එක text එක වෙනුවට query එකේ SHA-256 hash එක යවනවා. Apollo ගේ Automatic Persisted Queries පළවෙනි පාර පාවිච්චි කරනකොට hash එක register කරනවා; useGETForHashedQueries එක්ක ඒවා GET විදිහට යනවා, mutations තාමත් POST.",
          ],
          [
            "Cache headers",
            "server එක fields වල cache hints වලින් Cache-Control හදනවා; private හෝ user කෙනෙකුට විතරක් අදාළ දේවල් public විදිහට cache කරන්න හොඳ නැහැ.",
          ],
          [
            "Trusted documents",
            "ඔයාගේම clients වලට, build එකේදී හැම query එකක්ම register කරලා ඒවා විතරක් run කරන්න: නොදන්න, වියදම් වැඩි queries නවත්තන allowlist එකක් (graphql.org). Public API එකකට ඒක කරන්න බැහැ.",
          ],
        ),
        p(
          "මෙතන පෙන්නන්නේ නැහැ: subscriptions (ගොඩක් වෙලාවට WebSockets උඩ), @defer සහ @stream, සහ federation.",
        ),
      ],
      example: [
        code(
          "http",
          "Persisted query එකක් GET එකක් විදිහට (wire එකේ URL-encode කරලා)",
          exampleCode.persisted,
        ),
      ],
    },
  ),

  // ----- Scenario: එක service එකක් fail වෙනවා -------------------------------------------------
  "partial-data": step(
    "Page එක තාමත් render වෙනවා",
    "එකම query එක, ඒත් Reviews down. Products උත්තර දෙනවා; reviews field එක null වෙලා error එකක් එකතු වෙනවා. උත්තරේ data සහ errors දෙකම තියෙනවා (“partial data · errors × 1”), page එක product එක පෙන්නනවා “Reviews දැන් නැහැ” කියලා.",
    {
      body: [
        p(
          "Reviews උදව්කාරයාට අසනීපයි. ඔයාට තාමත් සපත්තුවල නම, මිල, තරු ලැබෙනවා, note එකක් එක්ක: “සමාවෙන්න, දැනට reviews නැහැ”.",
        ),
      ],
      example: [p("එක කෑමක් කපලා තියෙන menu එකක්: අනිත් ඔක්කොම තාමත් order කරන්න පුළුවන්.")],
    },
    {
      body: [
        p(
          "Field error එකක් ඒ field එක null කරලා errors වලට entry එකක් එකතු කරනවා, ඒකේ path එකත් එක්ක ([“product”, “reviews”]). Field එක non-null නම් null එක ළඟම තියෙන nullable parent එකට උඩට යනවා, ඒ නිසා fail වෙන්න පුළුවන් fields nullable කරන්න.",
        ),
        p(
          "Status එක 2xx: අද ගොඩක් servers වල 200; GraphQL-over-HTTP draft එක partial success වලට 294 යෝජනා කරනවා. Status එක OK වුණත් හැමවෙලේම errors check කරන්න.",
        ),
      ],
      example: [code("json", "Data සහ errors එකට", exampleCode.partial)],
    },
  ),

  // ----- Scenario: ගැඹුර වැඩි query එකක් ----------------------------------------------------
  "no-limit": step(
    "Limit එකක් නැතුව",
    "Product → reviews → author → reviews → author → reviews කියලා යන, levels 7 ක් ගැඹුරු query එකක්. Batching තිබ්බත් Reviews සහ Users ආයෙ ආයෙත් hit වෙනවා (“load කරපු reviews × 1,110”).",
    {
      body: [
        p(
          "කවුරුහරි අහනවා: “reviews පෙන්නන්න, ඒවා ලියපු හැමෝම, එයාලගේ reviews ඔක්කොම, ඒවා ලියපු හැමෝම…”. උදව්කාරයෝ දුවනවා දුවනවා, වෙන කාටවත් සේවය ලැබෙන්නේ නැහැ.",
        ),
      ],
      example: [p("එක customer කෙනෙක් menu එකේ තියෙන ඔක්කොම දහ පාරක් order කරනවා වගේ.")],
    },
    {
      body: [
        p(
          "හැම level එකක්ම වැඩේ ගුණ කරනවා: reviews 10 + 100 + 1,000. Batching නිසා හැම level එකක්ම එක call එකක් වෙනවා, ඒත් හැම level එකකදීම data වැඩි වෙනවා. එක query එකකට REST calls දහස් ගාණක වියදම යන්න පුළුවන්.",
        ),
      ],
      example: [code("graphql", "Levels හතක් ගැඹුරට", exampleCode.deep)],
    },
  ),

  "depth-limit": step(
    "Depth limit එකක් එක්ක",
    "එකම query එක, depth limit 5 එක්ක. ඒක Validate එකේදී නවත්තනවා (“depth 7 > 5 · reject වුණා”), කිසිම service එකකට call කරන්නේ නැහැ.",
    {
      body: [
        p(
          "කඩේට නීතියක් තියෙනවා: “පියවර 5 කට වඩා ගැඹුරට යන්න බැහැ”. ඔයාගේ ප්‍රශ්නය ඒ නීතිය කඩනවා, ඒ නිසා කවුරුත් දුවන්න පටන් ගන්න කලින්ම කඩේ බැහැ කියනවා.",
        ),
      ],
      example: [p("Counter එකේ board එකක්: “order එකකට උපරිම items 5 යි”.")],
    },
    {
      body: [
        p(
          "Limits run වෙන්නේ execution එකට කලින් අමතර validation rules විදිහට: depth, breadth සහ aliases, සහ cost (හැම field එකකටම cost එකක් තියෙනවා, budget එක පනින query එකක් reject වෙනවා).",
        ),
        p(
          "උදාහරණයක්: GitHub හැම connection එකකම first හෝ last (1–100) ඉල්ලනවා, nodes 500,000 ට වැඩි calls reject කරනවා, පැයට points 5,000 limit එකකින් points අඩු කරනවා.",
        ),
      ],
      example: [code("text", "ප්‍රායෝගිකව limits", exampleCode.limits)],
    },
  ),
};
