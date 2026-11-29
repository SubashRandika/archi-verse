import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/** Pagination module, Sinhala (technical terms in English). SERVER ONLY. */
export const si: LocaleText = {
  chapters: {
    "why-pages": "Pages ඕනේ ඇයි",
    "offset-vs-cursor": "Offset ද cursor ද",
    "front-end": "Front end එකේදී",
  },
  scenarios: {
    "mid-scroll": {
      title: "Scroll කරන ගමන් අලුත් product එකක් එනවා",
      summary:
        "Shopper scroll කරන ගමන් admin අලුත් product එකක් එකතු කරනවා. ඊළඟ offset page එකේ එක item එකක් දෙපාරක් එනවා; ඊළඟ cursor page එකේ එහෙම වෙන්නේ නැහැ.",
    },
    "by-price": {
      title: "මිලට අනුව sort කරන එක",
      summary:
        "මිල විතරක් තියෙන cursor එකක් ඒ මිලම තියෙන products මඟ හරිනවා. Tie-breaker එකක් විදිහට id එකත් එකතු කළාම ඒක හැදෙනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "get-all": "Product list එක හැම product එකක්ම ඉල්ලනවා",
    "select-all": "API එක මුළු table එකම කියවනවා",
    "rows-all": "Rows 10,000 ම",
    "all-products": "එක response එකක හැම product එකක්ම",
    "get-first": "Product list එක මුල් 20 ඉල්ලනවා",
    "select-first": "API එක rows 20 ක් කියවනවා",
    "rows-first": "මුල් rows 20",
    "page-first": "පළවෙනි page එක, ඊළඟ cursor එකත් එක්ක",
    "get-page-1": "Product list එක page 1 ඉල්ලනවා",
    "select-offset-0": "Page 1: 0 ක් මඟ හැරලා 20 ක් ගන්නවා",
    "rows-offset-0": "Rows 20 ක් කියෙව්වා, 20 ක් යැව්වා",
    "page-1": "Page 1",
    "get-page-3": "Product list එක page 3 ඉල්ලනවා",
    "select-offset-40": "Page 3: 40 ක් මඟ හැරලා 20 ක් ගන්නවා",
    "rows-offset-40": "Rows 60 ක් කියෙව්වා, 20 ක් යැව්වා",
    "page-3": "Page 3",
    "get-page-500": "Product list එක page 500 ඉල්ලනවා",
    "select-offset-9980": "Page 500: 9,980 ක් මඟ හැරලා 20 ක් ගන්නවා",
    "rows-offset-9980": "Rows 10,000 ක් කියෙව්වා, 20 ක් යැව්වා",
    "page-500": "Page 500",
    "get-after-9941": "Product list එක product 9941 ට පස්සේ page එක ඉල්ලනවා",
    "select-after-9941": "Product 9941 ට පස්සේ rows 21",
    "rows-after-9941": "Rows 21 ක් කියෙව්වා: තව තියෙනවා",
    "page-after-9941": "9941 ට පස්සේ page එක, ඊළඟ cursor එකත් එක්ක",
    "get-after-21": "Product list එක product 21 ට පස්සේ page එක ඉල්ලනවා",
    "select-after-21": "Product 21 ට පස්සේ rows 21",
    "rows-after-21": "Rows 20 යි: අන්තිම page එක",
    "page-after-21": "අන්තිම page එක: ඊළඟ cursor එකක් නැහැ",
    "get-after-9981": "Product list එක ඊළඟ page එක ඉල්ලනවා",
    "select-after-9981": "Product 9981 ට පස්සේ rows 21",
    "rows-after-9981": "Products 9980 සිට 9960",
    "page-after-9981": "ඊළඟ page එක, එයාගේ cursor එකත් එක්ක",
    "get-after-9961": "Product list එක ඊට පස්සේ page එක ඉල්ලනවා",
    "select-after-9961": "Product 9961 ට පස්සේ rows 21",
    "rows-after-9961": "Products 9960 සිට 9940",
    "page-after-9961": "ඊට පස්සේ page එක, එයාගේ cursor එකත් එක්ක",
    "get-page-3-total": "Product list එක page 3 සහ මුළු ගාණ ඉල්ලනවා",
    "select-count": "හැම product එකක්ම ගණන් කරනවා",
    "count-result": "හරියටම ගාණ",
    "select-estimate": "Planner ගේ estimate එක කියවනවා",
    "estimate-result": "Estimate කරපු ගාණ",
    "page-3-total": "හරියටම මුළු ගාණත් එක්ක page 3",
    "page-3-estimate": "Estimate කරපු මුළු ගාණත් එක්ක page 3",
    "post-product": "Shop admin product එකක් එකතු කරනවා",
    "insert-product": "API එක අලුත් product එක save කරනවා",
    "inserted-row": "Product 10001 save වුණා",
    "product-created": "Product 10001 හැදුවා",
    "get-page-2": "Product list එක page 2 ඉල්ලනවා",
    "select-offset-20": "Page 2: 20 ක් මඟ හැරලා 20 ක් ගන්නවා",
    "rows-offset-20": "Page 2 ආයෙත් 9981 න් පටන් ගන්නවා",
    "page-2": "Page 2, එක product එකක් දෙපාරක්",
    "get-after-price": "Product list එක 4990.00 ට පස්සේ page එක ඉල්ලනවා",
    "select-after-price": "4990.00 ට වඩා මිල වැඩි හැමදේම",
    "rows-after-price": "4990.00 ට තියෙන products දෙකක් මඟ හැරෙනවා",
    "page-after-price": "Page 2 පටන් ගන්නේ 5250.00 න්",
    "get-after-price-id": "Product list එක (4990.00, 812) ට පස්සේ page එක ඉල්ලනවා",
    "select-after-price-id": "(4990.00, 812) ට පස්සේ හැමදේම",
    "rows-after-price-id": "මඟ හැරුණු products දෙකෙන් පටන් ගන්නවා",
    "page-after-price-id": "Page 2, මුකුත් මඟ හැරුණේ නැහැ",
  },
  components: {
    "product-list": {
      name: "Product list",
      kind: "UI component",
      beginner: {
        summary: "කඩේ ඔයා scroll කරන දේවල් list එක.",
        analogy: "එක පාරට එක page එක කියවන catalogue එකක් වගේ.",
        jobs: ["පහළටම ආවාම ඊළඟ page එක ඉල්ලනවා", "ඔයා හිටපු තැන මතක තියාගන්නවා"],
      },
      advanced: {
        summary:
          "useInfiniteQuery සහ IntersectionObserver එකකින් pages ඉල්ලනවා, ඒවා cache එකේ තියාගන්නවා, තැන URL එකේ තියාගන්නවා.",
        howItWorks:
          "අන්තිම row එකට පස්සේ තියෙන sentinel element එකක් IntersectionObserver එකකින් බලාගෙන ඉන්නවා. ඒක පේන්න ආවාම fetchNextPage() අන්තිම cursor එකට පස්සේ page එක ඉල්ලනවා. Pages TanStack Query ගේ cache එකේ තියෙනවා, ඒ නිසා Back එක ඒවා කෙළින්ම පෙන්නනවා.",
        responsibilities: [
          "එක පාරකට එක page එක ඉල්ලන එක",
          "Cursor එක වෙනස් නොකර ආපහු දෙන එක",
          "Scroll position එකයි URL එකයි එකට තියාගන්න එක",
        ],
        inputs: ["ඊළඟ cursor එකත් එක්ක products pages"],
        outputs: ["GET /products?limit=20&after=…"],
        technologies: ["TanStack Query", "IntersectionObserver", "Virtualization library එකක්"],
        examples: ["showing × 60", "back · same place ✓"],
        advantages: ["ඉක්මන් පළවෙනි page එක", "Page එකකට පොඩි memory ප්‍රමාණයක්"],
        limitations: [
          "හරිම දිග lists වලට තවමත් virtualization ඕනේ",
          "Cursors එක්ක “page 37 ට පනින්න” බැහැ",
        ],
      },
      talksTo: ["API"],
    },
    api: {
      name: "API",
      kind: "Backend service",
      beginner: {
        summary: "Catalogue එකෙන් එක පාරකට එක page එක ගේන උදව්කාරයා.",
        analogy: "මුළු කඩේම නෙවෙයි, සෙල්ලම් බඩු එක රාක්කයක් ගේන කඩේ සහායකයෙක් වගේ.",
        jobs: ["එක page එකක් ගේනවා", "ඊළඟ page එක පටන් ගන්නේ කොතනින්ද කියනවා"],
      },
      advanced: {
        summary:
          "page එක OFFSET එකකට හරවනවා නැත්නම් after cursor එක decode කරනවා, hasMore set කරන්න අමතර row එකක් ඉල්ලනවා, ඊළඟ cursor එක encode කරනවා.",
        howItWorks:
          "Offset pages වලට LIMIT 20 OFFSET (page − 1) × 20 run කරනවා. Cursor pages වලට base64url cursor එක decode කරලා, WHERE id < last ORDER BY id DESC LIMIT 21 run කරලා, rows 20 ක් යවලා, 21 වෙනි එකෙන් hasMore set කරනවා.",
        responsibilities: [
          "Page size එක සීමා කරන එක",
          "හැමවිටම unique, stable පිළිවෙළකට sort කරන එක",
          "Opaque cursors encode සහ decode කරන එක",
        ],
        inputs: ["page හරි after එක්ක GET /products", "admin ගෙන් POST /products"],
        outputs: ["Items page එකක්, next සහ hasMore", "Products DB එකට SQL"],
        technologies: ["ඕනෑම web framework එකක්", "GraphQL වල Relay-style connections"],
        examples: ["page 3 · OFFSET 40", "after 9941"],
        advantages: ["Cursors එක්ක හැම page එකකටම එකම වියදම"],
        limitations: ["මුළු ගාණට full count එකක් යනවා", "Data වෙනස් වුණාම offsets shift වෙනවා"],
      },
      talksTo: ["Product list", "Products DB", "Shop admin"],
    },
    "products-db": {
      name: "Products DB",
      kind: "Database",
      beginner: {
        summary: "හැම product එකක්ම තියෙන රාක්ක.",
        analogy: "කඩේ පිටිපස්සේ තියෙන store room එක වගේ.",
        jobs: ["එක page එකකට products හොයනවා", "ඉල්ලුවොත් ඒවා ගණන් කරනවා"],
      },
      advanced: {
        summary:
          "PostgreSQL. id එකේ (සහ (price, id) එකේ) index එකක් නිසා cursor pages වලට හරි තැනට කෙළින්ම යන්න පුළුවන්; OFFSET තවමත් මඟ හරින හැම row එකක්ම හදනවා.",
        howItWorks:
          "OFFSET n එකකට මුල් rows n හදලා විසි කරනවා. id < 9941 වගේ keyset condition එකකට index එකේ seek කරලා, දෙන rows විතරක් කියවනවා.",
        responsibilities: ["Stable පිළිවෙළකට rows දෙන එක", "Keyset pages වලට index එක පාවිච්චි කරන එක"],
        inputs: ["SELECT … LIMIT … OFFSET …", "SELECT … WHERE id < … LIMIT 21"],
        outputs: ["Rows", "Counts සහ estimates"],
        technologies: ["PostgreSQL", "B-tree indexes"],
        examples: ["read 60 · sent 20", "read 10,000 · sent 20 · slow"],
        advantages: ["ඕනෑම ගැඹුරකදී keyset pages ඉක්මනින්"],
        limitations: ["ලොකු OFFSETs සහ හරියටම counts හැම row එකක්ම කියවනවා"],
      },
      talksTo: ["API"],
    },
    admin: {
      name: "Shop admin",
      kind: "Client",
      beginner: {
        summary: "රාක්ක වලට අලුත් සෙල්ලම් බඩු දාන කෙනා.",
        analogy: "ඔයා තවමත් බඩු බලනකොට රාක්ක පුරවන කෙනෙක් වගේ.",
        jobs: ["Products එකතු කරනවා, අයින් කරනවා"],
      },
      advanced: {
        summary:
          "Shoppers pages බලන ගමන් POST සහ DELETE /products හරහා products එකතු කරනවා, අයින් කරනවා; offset pages shift වෙන්නේ ඒ නිසයි.",
        howItWorks:
          "API එකට POST /products යවනවා, ඒක row එක insert කරනවා. ඊට පස්සේ තියෙන හැම product එකක්ම එක තැනක් පහළට යනවා, ඒ නිසා OFFSET වලින් ගන්න ඊළඟ page එකේ item එකක් ආයෙත් එනවා.",
        responsibilities: ["Catalogue එක අලුත් කරලා තියාගන්න එක"],
        inputs: ["Admin screens"],
        outputs: ["POST /products", "DELETE /products/{id}"],
        technologies: ["Admin web app එකක්"],
        examples: ["added product 10001"],
        advantages: ["අලුත් products කෙළින්ම පේනවා"],
        limitations: ["Scroll කරන ගමන් හැමෝටම offset pages shift කරනවා"],
      },
      talksTo: ["API"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "read-all": "කියෙව්වා 10,000 · යැව්වා 10,000",
    "big-response": "4.8 MB · 2.1 s",
    janky: "cards 10,000 · හිරවෙනවා",
    "read-20": "කියෙව්වා 20 · යැව්වා 20",
    "read-21": "කියෙව්වා 21 · යැව්වා 20",
    showing: "පෙන්නනවා × {count}",
    "page-1": "page 1 · OFFSET 0",
    "page-3": "page 3 · OFFSET 40",
    "page-500": "page 500 · OFFSET 9,980",
    "read-60": "කියෙව්වා 60 · යැව්වා 20",
    "read-10000": "කියෙව්වා 10,000 · යැව්වා 20",
    "items-1-20": "items 1–20",
    "items-41-60": "items 41–60",
    "items-last": "items 9,981–10,000",
    after: "{count} ට පස්සේ",
    "items-after": "{count} ට පස්සේ items",
    "last-page": "අන්තිම page · hasMore false",
    "end-in-view": "අග පේනවා · load වෙනවා",
    "pages-shown": "pages × 3 · පෙන්නනවා × 60",
    "count-all": "count · කියෙව්වා 10,000",
    estimate: "estimate · row 1 ක් කියෙව්වා",
    "page-of": "500 න් page 3",
    "page-about": "page 3 · 10,000 ක් විතර",
    "in-the-dom": "DOM එකේ cards 1,000",
    "product-open": "product 9512 open",
    back: "ආපහු · එකම තැන ✓",
    "no-request": "request එකක් යැව්වේ නැහැ",
    "page-one-shown": "පෙන්නනවා 10000 … 9981",
    inserted: "අලුත් row 10001",
    added: "product 10001 එකතු කළා",
    "page-2": "page 2 · OFFSET 20",
    "read-40": "කියෙව්වා 40 · යැව්වා 20",
    twice: "item 9981 දෙපාරක්",
    "no-repeats": "දෙපාරක් එන ඒවා නැහැ ✓",
    "price-page-one": "page 1 · 4990.00 දක්වා",
    "after-price": "4990.00 ට පස්සේ",
    "after-price-id": "(4990.00, 812) ට පස්සේ",
    skipped: "මඟ හැරුණා × 2",
    "no-gaps": "හිඩැස් නැහැ ✓",
  },
  glossary: {
    collection: {
      term: "Collection",
      definition: "සීමාවක් නැතුව ලොකු වෙන්න පුළුවන් /products වගේ list resource එකක්.",
    },
    "payload-size": {
      term: "Payload size",
      definition: "Response එකක තියෙන bytes ගාණ; download සහ parse කරන වෙලාව තීරණය කරන්නේ ඒකයි.",
    },
    "page-size": {
      term: "Page size",
      definition:
        "එක page එකක items කීයක් තියෙනවද (limit හරි per_page හරි); APIs සාමාන්‍යයෙන් ඒක සීමා කරනවා, ගොඩක් වෙලාවට 100 ට.",
    },
    "stable-order": {
      term: "Stable order",
      definition:
        "Rows එකම unique පිළිවෙළකට තියන ORDER BY එකක්, ඒ නිසා pages කවදාවත් overlap වෙන්නේ නැහැ, කලවම් වෙන්නේ නැහැ.",
    },
    "offset-pagination": {
      term: "Offset pagination",
      definition: "මඟ හරින්න ඕනේ items ගාණෙන් page එකක් ඉල්ලන එක: LIMIT 20 OFFSET 40 කියන්නේ page 3.",
    },
    "deep-pagination": {
      term: "Deep pagination",
      definition:
        "මුල ඉඳන් ගොඩක් දුර තියෙන pages ඉල්ලන එක; offsets එක්ක database එක මඟ හරින හැම row එකක්ම කියවනවා.",
    },
    "cursor-pagination": {
      term: "Cursor pagination",
      definition: "කලින් page එක දුන්න marker එකට (cursor එකට) පස්සේ තියෙන items ඉල්ලන එක.",
    },
    keyset: {
      term: "Keyset",
      definition:
        "Cursor එකක තියෙන sort columns (id, නැත්නම් price සහ id වගේ), index එකට seek කරන්න පුළුවන් WHERE condition එකක පාවිච්චි කරනවා.",
    },
    "opaque-cursor": {
      term: "Opaque cursor",
      definition:
        "Client එක කියවන්නේ නැතුව වෙනස් නොකර ආපහු දෙන cursor එකක්; ඇතුළේ මොනවද තියෙන්නේ කියලා දන්නේ server එක විතරයි.",
    },
    "infinite-scroll": {
      term: "Infinite scroll",
      definition: "User list එකේ අගට ආවාම ඊළඟ page එක තනියම load කරන එක.",
    },
    "intersection-observer": {
      term: "Intersection Observer",
      definition:
        "Element එකක් viewport එකට ඇතුළු වෙනකොට හරි එළියට යනකොට හරි කියන browser API එකක්, scroll listener එකක් නැතුව.",
    },
    sentinel: {
      term: "Sentinel",
      definition: "අන්තිම row එකට පස්සේ තියෙන element එකක්; ඒක පේන්න ආවාම ඊළඟ page එක load වෙනවා.",
    },
    "total-count": {
      term: "Total count",
      definition: "ගැළපෙන items වල හරියටම ගාණ; ගැළපෙන හැම row එකක්ම scan කරන්න වෙනවා.",
    },
    "count-estimate": {
      term: "Count estimate",
      definition: "PostgreSQL ගේ pg_class.reltuples වගේ, කියවන්න කිසිම වියදමක් නැති තරම් ආසන්න මුළු ගාණක්.",
    },
    "scroll-restoration": {
      term: "Scroll restoration",
      definition: "User page එකකට ආපහු ආවාම එයාව එකම scroll position එකට දාන එක.",
    },
    "url-state": {
      term: "URL state",
      definition:
        "තැන (page එකක් හරි cursor එකක් හරි) URL එකේ තියාගන්න එක, ඒ නිසා reload එකකින් හරි share කරපු link එකකින් හරි එකම තැන ඇරෙනවා.",
    },
    virtualization: {
      term: "Virtualization",
      definition: "List එක කොච්චර දිග වුණත් screen එකේ තියෙන rows විතරක් render කරන එක.",
    },
    "tie-breaker": {
      term: "Tie-breaker",
      definition:
        "හැම item එකකටම තමන්ගේම තැනක් ලැබෙන්න sort එකට එකතු කරන unique column එකක් (price ට පස්සේ id වගේ).",
    },
  },
};
