import type { ComponentDoc, LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/** GraphQL module, Sinhala. SERVER ONLY. Technical terms stay in English. */

/** Products, Reviews and Users: the data sources behind the resolvers. */
const service = (name: string, knows: string, holds: string, example: string): ComponentDoc => ({
  name,
  kind: "Backend service",
  beginner: {
    summary: `${knows} ගැන දන්න උදව්කාරයා.`,
    analogy: "ලොකු kitchen එකක එක වර්ගයක කෑම විතරක් හදන කෝකියෙක් වගේ.",
    jobs: [`${knows} ගැන ප්‍රශ්න වලට උත්තර දෙනවා`],
  },
  advanced: {
    summary: `Resolvers පිටිපස්සේ තියෙන data source එකක්: ඒකේ ${holds} තියෙනවා. GraphQL තියෙනවා කියලවත් ඒක දන්නේ නැහැ.`,
    howItWorks:
      "Shop API එකේ resolvers ඒකේම API එක හරහා (REST, gRPC හෝ database query එකක්) ඒකට call කරලා උත්තරේ GraphQL fields වලට හරවනවා.",
    responsibilities: [`${holds} store කරලා දෙන එක`],
    inputs: ["Shop API එකේ resolvers වලින් එන calls"],
    outputs: [holds],
    technologies: ["ඕනෑම backend service එකක්", "පිටිපස්සේ database එකක්"],
    examples: [example],
    advantages: ["තනියම own කරලා scale කරන්න පුළුවන්", "Schema එක පිටිපස්සේ වෙනස් වෙන්න පුළුවන්"],
    limitations: ["Shop API එක batch කරන්නේ නැත්නම් resolver call එකකට එක call එක ගානේ එනවා"],
  },
  talksTo: ["Shop API"],
});

export const si: LocaleText = {
  chapters: {
    query: "එක query එකක්, එක උත්තරයක්",
    server: "Server එක ඇතුළේ",
    "front-end": "Front end එකේ",
  },
  scenarios: {
    "service-fails": {
      title: "එක service එකක් fail වෙනවා",
      summary:
        "Reviews down. උත්තරේ තාමත් product එක තියෙනවා, reviews null කරලා ඇයි කියන error එකකුත් එක්ක, ඒ නිසා page එක reviews නැතුව render වෙනවා.",
    },
    "too-deep": {
      title: "ගැඹුර වැඩි query එකක්",
      summary:
        "Query එකක් reviews සහ authors levels හතක් ගැඹුරට nest කරනවා. Limit එකක් නැත්නම් reviews දාහකට වඩා load කරනවා; depth limit එකක් තියෙනවා නම් වැඩ පටන් ගන්න කලින්ම reject වෙනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "rest-product": "REST: product එක GET කරනවා",
    "product-41": "Fields 41 යි; page එක පාවිච්චි කරන්නේ 4 යි",
    "rest-reviews": "REST: ඒකේ reviews GET කරනවා",
    "reviews-10": "Reviews 10 ක්, author ids එක්ක",
    "rest-users": "REST: reviews ලියපු අය GET කරනවා",
    "users-10": "අය 10 දෙනෙක්, page එක පාවිච්චි නොකරන fields එක්ක",
    "load-product": "Shop API එක Products ගෙන් අහනවා",
    "product-row": "Product එක",
    "load-reviews": "Shop API එක Reviews ගෙන් අහනවා",
    "review-rows": "Reviews 10 ක්",
    "load-user": "එක review කෙනෙකුට එක call එකක්",
    "user-row": "එක කෙනෙක්ගේ නම",
    "load-users": "10 දෙනාටම එක call එකක්",
    "user-rows": "නම් 10 ක්",
    "gql-query": "මුළු page එකටම එක GraphQL query එකක්",
    "gql-data": "Query එකේ හැඩයටම එක උත්තරයක්",
    "gql-typo": "Typo එකක් තියෙන query එකක් (prise)",
    "gql-invalid": "Validate එකේදී reject වුණා: errors, data නැහැ",
    "gql-mutation": "addReview mutation එක",
    "save-review": "Reviews අලුත් review එක save කරනවා",
    "review-saved": "Save වුණා, අලුත් rating එකත් එක්ක",
    "mutation-data": "අලුත් review එක සහ Product:1 ගේ අලුත් rating එක",
    "cache-write": "Cache එක Product:1 merge කරනවා",
    "cache-read": "Page එක product එක cache එකෙන් කියවනවා",
    "cache-hit": "Cache එකේ තිබුණා: request එකක් නැහැ",
    "gql-post": "Query එක POST එකක් විදිහට",
    "apq-get": "Persisted query එකක්: hash එක එක්ක GET",
    "apq-data": "උත්තරේ, Cache-Control එක්ක",
    "cdn-hit": "CDN එක තමන්ගේ copy එකෙන් උත්තර දෙනවා",
    "reviews-down": "Reviews down",
    "partial-data": "Partial data: reviews null, error එකකුත් එක්ක",
    "deep-query": "Levels හතක් ගැඹුරු query එකක්",
    "deep-data": "Reviews 1,110 ක්, හෙමින්",
    "depth-error": "Reject වුණා: ගැඹුර වැඩියි",
  },
  components: {
    page: {
      name: "Product page",
      kind: "Client",
      beginner: {
        summary: "Shopper ගේ browser එකේ තියෙන කඩේ page එක.",
        analogy: "ඔයාට ඕනේ දේ හරියටම කියන shopping list එකක් වගේ.",
        jobs: ["Page එකේ පෙන්නන දේ කඩෙන් අහනවා", "ඒක screen එකේ පෙන්නනවා"],
      },
      advanced: {
        summary:
          "Front end එක: components තමන්ට ඕනේ data fragments වල declare කරනවා, GraphQL client එක එක query එකක් යවලා cache එකෙන් render කරනවා.",
        howItWorks:
          "GraphQL client එක components වල fragments එක query එකකට එකතු කරනවා, ඒක POST එකක් (හෝ persisted-query GET එකක්) විදිහට යවනවා, උත්තරේ normalized cache එකට ලියනවා, data වෙනස් වුණු හැම component එකක්ම ආයෙත් render කරනවා.",
        responsibilities: [
          "හැම component එකකටම ඕනේ fields විතරක් ඉල්ලන එක",
          "Loading, data සහ errors (partial data එක්ක) render කරන එක",
          "Mutations යවලා cache එක update කරලා තියාගන්න එක",
        ],
        inputs: ["Query results", "Cache කරපු objects"],
        outputs: ["Queries සහ mutations"],
        technologies: ["React", "Apollo Client", "Relay", "urql", "GraphQL Code Generator"],
        examples: ["round trip 1 · 50 ms", "cache එකෙන් · requests 0"],
        advantages: ["Page එකකට එක request එකයි", "Schema එකෙන් types හැදෙනවා"],
        limitations: [
          "2xx response එකක් ඇතුළේ errors handle කරන්න වෙනවා",
          "හරියට තියාගන්න cache එකක් තියෙනවා",
        ],
      },
      talksTo: ["Shop API", "Client cache", "CDN"],
    },
    cache: {
      name: "Client cache",
      kind: "Browser එකේ",
      beginner: {
        summary: "Page එකේ notebook එක, දැනටමත් තියෙන උත්තර තියාගන්න තැන.",
        analogy: "Address book එකක් වගේ: යාළුවෙකුට එක entry එකයි, හැමවෙලේම update.",
        jobs: ["උත්තර මතක තියාගන්නවා", "කඩෙන් ආයෙත් නොඅහා ඒවා දෙනවා"],
      },
      advanced: {
        summary:
          "Cache id එකෙන් objects තියාගන්න normalized store එකක්; queries ඒකෙන් කියවනවා, responses සහ mutations ඒක update කරනවා.",
        howItWorks:
          "Response එකක හැම object එකක්ම එක පාරයි store කරන්නේ, ඒකේ cache id එක යටතේ (Apollo: __typename:id, උදා. Product:1), nested objects references වෙනවා. පස්සේ එකම id එක එක්ක එන response එකක් ඒ entry එකට merge වෙනවා, ඒ නිසා ඒක කියවන හැම query එකක්ම update වෙනවා.",
        responsibilities: [
          "හැම object එකක්ම එක පාරක් store කරන එක",
          "Data දැනටමත් තියෙන queries වලට උත්තර දෙන එක",
          "Object එකක් වෙනස් වුණාම components වලට කියන එක",
        ],
        inputs: ["Query සහ mutation results"],
        outputs: ["Components වලට data", "වෙනස් වීම් ගැන notifications"],
        technologies: ["Apollo InMemoryCache", "Relay store එක", "urql Graphcache"],
        examples: ["Product:1 · update වුණා", "Review:r31"],
        advantages: ["Duplicate copies නැහැ", "Updates එකපාරටම හැම තැනම පේනවා"],
        limitations: [
          "හැම object එකකටම id එකක් (හෝ custom key එකක්) ඕනේ",
          "අලුත් items cache කරපු lists වලට තනියම එකතු වෙන්නේ නැහැ",
        ],
      },
      talksTo: ["Product page"],
    },
    cdn: {
      name: "CDN",
      kind: "Edge cache",
      beginner: {
        summary: "ගොඩක් අහන උත්තරවල copies තියාගන්න ළඟ තියෙන කඩයක්.",
        analogy: "වැඩියෙන්ම ඉල්ලන දේවල් රාක්කේ තියාගන්න හන්දියේ කඩයක් වගේ.",
        jobs: ["උත්තරවල copies තියාගන්නවා", "ප්‍රධාන කඩේට කරදර නොකර ඒවා දෙනවා"],
      },
      advanced: {
        summary: "Cache-Control ඉඩ දෙනවා නම්, GET responses URL එකෙන් cache කරනවා.",
        howItWorks:
          "Persisted-query GET එකකට ස්ථාවර URL එකක් තියෙනවා (operation name, variables සහ hash), ඒ නිසා CDN එකට ඒක key එක විදිහට අරගෙන copy එක තියාගන්න පුළුවන්. POSTs cache නොවී පහු කරලා යනවා.",
        responsibilities: ["Public GET responses cache කරන එක", "අනිත් ඔක්කොම forward කරන එක"],
        inputs: ["Browsers වලින් එන requests", "Cache-Control තියෙන responses"],
        outputs: ["Cache කරපු උත්තර", "Forward කරපු requests"],
        technologies: ["Cloudflare", "Fastly", "Amazon CloudFront", "Akamai"],
        examples: ["CDN hit · server calls 0"],
        advantages: ["User ළඟින්ම ඉක්මන් උත්තර", "Shop API එකට load අඩුයි"],
        limitations: ["GET විතරයි, public data විතරයි", "Copies max-age තත්පර ගාණක් පරණ වෙන්න පුළුවන්"],
      },
      talksTo: ["Product page", "Shop API"],
    },
    api: {
      name: "Shop API",
      kind: "GraphQL server",
      beginner: {
        summary:
          "කඩේ front desk එක: ඔයාගේ list එක කියවනවා, check කරනවා, හැම කොටසක්ම ගේන්න උදව්කාරයෝ යවනවා.",
        analogy: "ඔයාගේ මුළු order එකම අරගෙන එක tray එකකින් ගේන waiter කෙනෙක් වගේ.",
        jobs: ["List එක කියවනවා", "Menu එකත් එක්ක check කරනවා", "හැම කොටසක්ම ගේන්න උදව්කාරයෝ යවනවා"],
      },
      advanced: {
        summary:
          "GraphQL server එක: parse කරනවා, schema එකට (සහ limits වලට) validate කරනවා, resolvers එක්ක execute කරනවා. REST endpoints තාමත් serve කරනවා.",
        howItWorks:
          "Parse එක query text එක document එකක් කරනවා; Validate එක ඒක schema එකටත් depth සහ cost limits වගේ අමතර rules වලටත් check කරනවා; Execute එක field එකකට resolver එකක් run කරනවා, DataLoader එක්ක calls batch කරනවා, response එක හදනවා.",
        responsibilities: [
          "Schema එක own කරන එක",
          "වැරදි හෝ වියදම් වැඩි queries reject කරන එක",
          "Services වලින් fields resolve කරන එක",
        ],
        inputs: ["Queries සහ mutations", "Persisted-query hashes"],
        outputs: ["data සහ errors", "Services වලට calls"],
        technologies: ["GraphQL.js", "Apollo Server", "GraphQL Yoga", "Mercurius", "DataLoader"],
        examples: ["services 2 · එකවර", "reject වුණා · service calls 0"],
        advantages: ["Clients හැඩය දෙන එක endpoint එකක්", "Typed contract එකක්"],
        limitations: [
          "Batch නොකළොත් N+1 calls",
          "වියදම් වැඩි queries වලට limits ඕනේ",
          "HTTP caching වලට අමතර වැඩ ඕනේ",
        ],
      },
      talksTo: ["Product page", "CDN", "Products", "Reviews", "Users"],
    },
    products: service("Products", "සපත්තු", "product data", "Products.get(1)"),
    reviews: service("Reviews", "reviews", "reviews සහ ratings", "Reviews.forProduct(1, 10)"),
    users: service("Users", "මිනිස්සු", "මිනිස්සුන්ගේ නම්", "Users.getMany([…ids 10])"),
  },
  badges: {
    "over-fetch": "fields 41 · පාවිච්චි 4",
    "rest-trips": "round trips 3 · 150 ms",
    "one-trip": "round trip 1 · 50 ms",
    rejected: "reject වුණා · service calls 0",
    parallel: "services 2 · එකවර",
    "n-plus-one": "Users calls × {count}",
    batched: "call 1 · ids × 10",
    updated: "Product:1 · update වුණා",
    "from-cache": "cache එකෙන් · requests 0",
    "post-miss": "POST · cache වෙන්නේ නැහැ",
    "cdn-miss": "CDN miss · තියාගත්තා",
    "cdn-hit": "CDN hit · server calls 0",
    down: "down",
    partial: "partial data · errors × 1",
    "deep-1": "load කරපු reviews × 10",
    "deep-2": "load කරපු reviews × 110",
    "deep-3": "load කරපු reviews × 1,110",
    "too-deep": "depth 7 > 5 · reject වුණා",
  },
  glossary: {
    "over-fetching": {
      term: "Over-fetching",
      definition: "Endpoint එක ඔක්කොම එවන නිසා page එකට ඕනේ වුණාට වඩා fields ලැබෙන එක.",
    },
    "under-fetching": {
      term: "Under-fetching",
      definition: "එක endpoint එකකින් ඔක්කොම නොලැබෙන නිසා client එකට තව calls කරන්න වෙන එක.",
    },
    query: {
      term: "Query",
      definition: "Client එකට ඕනේ fields හරියටම list කරන read operation එකක්.",
    },
    field: {
      term: "Field",
      definition: "Type එකක තියෙන නමක් තියෙන data කෑල්ලක්, Product.price වගේ.",
    },
    variables: {
      term: "Variables",
      definition: "Query එකත් එක්ක යවන values ($id), ඒ නිසා query text එක කවදාවත් වෙනස් වෙන්නේ නැහැ.",
    },
    fragment: {
      term: "Fragment",
      definition:
        "ආයෙත් පාවිච්චි කරන්න පුළුවන් fields set එකක්, ගොඩක් වෙලාවට ඒවා ඕනේ component එක ළඟම declare කරනවා.",
    },
    schema: {
      term: "Schema",
      definition: "GraphQL API එකක typed contract එක: හැම type, field සහ argument එකක්ම.",
    },
    type: {
      term: "Type",
      definition: "Schema එකේ නමක් තියෙන හැඩයක්, Product හෝ Review වගේ, ඒකේ fields එක්ක.",
    },
    validation: {
      term: "Validation",
      definition: "Query එකක් run කරන්න කලින් schema එකට (සහ limits වලට) check කරන එක.",
    },
    introspection: {
      term: "Introspection",
      definition: "Schema එකම query කරන එක; editors සහ code generators ඒක පාවිච්චි කරනවා.",
    },
    resolver: {
      term: "Resolver",
      definition: "Parent object එක දුන්නම එක field එකක value එක දෙන function එක.",
    },
    execution: {
      term: "Execution",
      definition: "හරි query එකක් run කරන එක: field එකින් field එක resolvers call කරලා data හදනවා.",
    },
    "n-plus-one": {
      term: "N+1 problem",
      definition: "List එකකට එක call එකක්, ඊට පස්සේ ඒකේ item එකකට තව call එක ගානේ.",
    },
    dataloader: {
      term: "DataLoader",
      definition:
        "එකම tick එකේ කරන loads එක call එකකට batch කරන utility එකක්, request එකකට cache එකක් එක්ක.",
    },
    batching: {
      term: "Batching",
      definition: "පොඩි requests ගොඩක් එකතු කරලා එකක් විදිහට යවන එක.",
    },
    mutation: {
      term: "Mutation",
      definition: "Write operation එකක්; ඒකේ top-level fields run වෙන්නේ එකින් එක.",
    },
    "normalized-cache": {
      term: "Normalized cache",
      definition: "හැම object එකක්ම id එකෙන් එක පාරයි store කරලා ඒකට link කරන client cache එකක්.",
    },
    "cache-id": {
      term: "Cache id",
      definition: "Normalized cache එකක object එකක key එක, උදා. Product:1.",
    },
    "persisted-query": {
      term: "Persisted query",
      definition: "Server එක hash එකෙන් දන්න query එකක්, ඒ නිසා client එක hash එක විතරක් යවනවා.",
    },
    "trusted-documents": {
      term: "Trusted documents",
      definition: "Build එකේදී register කරපු queries වල allowlist එකක්; server එක run කරන්නේ ඒවා විතරයි.",
    },
    cdn: {
      term: "CDN",
      definition: "GET responses වල copies තියාගන්න, users ළඟ තියෙන caches network එකක්.",
    },
    "partial-data": {
      term: "Partial data",
      definition: "Data සහ errors දෙකම තියෙන response එකක්: fail වුණු fields null.",
    },
    "depth-limit": {
      term: "Depth limit",
      definition: "දීපු ගාණකට වඩා ගැඹුරට nest කරපු queries reject කරන validation rule එකක්.",
    },
    "query-cost": {
      term: "Query cost",
      definition: "Query එකක වැඩ ගැන ඇස්තමේන්තුවක්; budget එක පනින queries reject වෙනවා.",
    },
  },
};
