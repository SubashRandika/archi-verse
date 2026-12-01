import type { ComponentDoc, LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/** REST APIs module, Sinhala. SERVER ONLY. */

/** Orders API එකයි ඒකේ copy එකයි: එකම code එක, දෙපාරක් run වෙනවා. */
const api = (copy: boolean): ComponentDoc => ({
  name: copy ? "Orders API copy" : "Orders API",
  kind: "Backend service",
  beginner: {
    summary: copy
      ? "පළවෙනි එක දන්න හැම දෙයක්ම හරියටම දන්න දෙවෙනි order helper කෙනෙක්."
      : "කඩේ order helper: හැම order එකක්ම බලාගෙන ඒවා ගැන ප්‍රශ්නවලට උත්තර දෙනවා.",
    analogy: copy
      ? "එකම කඩේ දෙවෙනි cashier කෙනෙක් වගේ: එකම ගාණ, එකම නීති."
      : "රාක්ක number එකෙන් ඕනම පොතක් හොයන librarian කෙනෙක් වගේ.",
    jobs: ["Orders හොයලා වෙනස් කරනවා", "මොකක්ද වැරදුණේ කියලා පැහැදිලිව කියනවා"],
  },
  advanced: {
    summary: copy
      ? "එකම REST API එකේ දෙවෙනි instance එකක්. API එක stateless නිසා, පළවෙනි එකට උත්තර දෙන්න පුළුවන් ඕනම request එකකට මේකටත් පුළුවන්."
      : "REST API එක: resources සහ URLs, representations, ETags සහ If-Match, Problem Details, actions සහ job resources.",
    howItWorks:
      "හැම method එකක්ම සහ URL එකක්ම resource එකක් මත operation එකකට map කරනවා, database rows representations බවට හරවනවා, ලියන්න කලින් preconditions සහ validation check කරනවා, client session එකක් memory එකේ තියාගන්නේ නැහැ.",
    responsibilities: [
      "Methods සහ URLs resources වලට map කරන එක",
      "Rows නෙවෙයි, representations දෙන එක",
      "If-Match check කරලා input validate කරන එක",
      "Errors Problem Details විදිහට දෙන එක",
    ],
    inputs: ["Token එකක් තියෙන HTTP requests"],
    outputs: ["JSON representations, status codes, Problem Details"],
    technologies: ["Express", "Fastify", "ASP.NET Core", "Spring Boot", "FastAPI"],
    examples: copy
      ? ["ඕනම copy එකකට පුළුවන්"]
      : ["201 · Location /orders/1043", "412 · reload කරලා ආයෙත්"],
    advantages: ["හැම call එකක්ම generic tools වලට තේරෙනවා", "Copies එකතු කරලා scale කරන්න පුළුවන්"],
    limitations: [
      "Standard interface එකක් හැම screen එකකටම හදපු එකකට වඩා අඩු efficient",
      "Memory එකේ session state තියාගත්තොත් ඒක කැඩෙනවා",
    ],
  },
  talksTo: copy ? ["Load balancer", "Orders DB"] : ["Load balancer", "Orders DB", "Export worker"],
});

export const si: LocaleText = {
  chapters: {
    resources: "Actions නෙවෙයි, resources",
    stateless: "Stateless, වෙනස් කරන්නත් safe",
    "beyond-crud": "Create, read, update, delete වලින් එහාට",
  },
  scenarios: {
    "remembers-you": {
      title: "Server එකට ඔයාව මතකයි",
      summary:
        "API එක session එක එක copy එකක memory එකේ තියාගන්නවා: අනිත් copy එක shopper ව දන්නේ නැහැ, sticky sessions වැඩ කරන්නේ restart එකක් වෙනකම් විතරයි.",
    },
    "no-if-match": {
      title: "If-Match නැතුව",
      summary:
        "Clients දෙකක් If-Match නැතුව එකම order එක edit කරනවා. දෙන්නටම success පේනවා, එක වෙනසක් නිශ්ශබ්දව උඩින් ලියවෙනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "rpc-get-order": "Action style: POST /api/getOrder",
    "rpc-get-items": "Action style: POST /api/getOrderItems",
    "rpc-update-note": "Action style: POST /api/updateOrderNote",
    "rpc-ok": "Action endpoint එකකින් උත්තරයක්",
    "get-order": "Order 1042 කියවනවා",
    "get-items": "Order 1042 ගේ items කියවනවා",
    "patch-note": "Order 1042 ගේ note එක වෙනස් කරනවා",
    "load-order": "API එක order 1042 load කරනවා",
    "order-row": "Order 1042 ගේ row එක",
    "order-v3": "Order 1042, version v3",
    items: "Order 1042 ගේ items",
    "note-saved": "අලුත් note එකත් එක්ක order එක",
    "post-order": "Order එකක් හදනවා",
    "insert-order": "API එක අලුත් order එක save කරනවා",
    inserted: "Order 1043 විදිහට save වුණා",
    "created-201": "201 Created, Location: /orders/1043",
    "get-1043": "Order 1043 කියවනවා",
    "order-1043": "Order 1043",
    "delete-item": "Order 1043 න් item 2 අයින් කරනවා",
    "delete-row": "API එක item එක delete කරනවා",
    deleted: "Item එක delete වුණා",
    "no-content": "204 No Content",
    "list-shipped": "Ship කරපු orders, අලුත්ම ඒවා මුලින්, id සහ total විතරයි",
    "select-shipped": "API එක ship කරපු orders select කරනවා",
    "shipped-rows": "සම්පූර්ණ rows: හැම එකකම columns 14",
    "slim-list": "Orders තුනක්, fields දෙක බැගින්",
    "get-with-token": "Token එකක් එක්ක order 1042 කියවනවා",
    "patch-address-v3": "Address එක හදනවා, If-Match: v3",
    "update-v3": "Row එක තාම version 3 නම් විතරක් update කරනවා",
    updated: "Row එක update වුණා",
    "patched-v4": "Save වුණා: order එක දැන් v4",
    "patch-note-v3": "Note එකක් දානවා, If-Match: v3",
    "precondition-412": "412: ඔයා කියවලා පස්සේ order එක වෙනස් වුණා",
    "order-v4": "Order 1042, version v4 (අලුත් address එක)",
    "patch-note-v4": "Note එක ආයෙත් දානවා, If-Match: v4",
    "update-v4": "Row එක තාම version 4 නම් විතරක් update කරනවා",
    "patched-v5": "Save වුණා: order එක දැන් v5",
    "post-invalid": "Quantity 0 සහ කෙටි postcode එකක් එක්ක order එකක් හදනවා",
    "problem-422": "Field errors දෙකක් එක්ක 422",
    "post-cancel": "Order 1043 cancel කරනවා",
    "cancel-row": "API එක order එක cancelled කියලා mark කරනවා",
    cancelled: "Cancel වුණා, refund එක පටන් ගත්තා",
    "post-export": "January ඉඳන් හැම order එකක්ම CSV විදිහට export කරනවා",
    "accepted-202": "202 Accepted: /exports/7 එකේ job 7",
    "start-job": "API එක job 7 queue කරනවා",
    "read-all": "Worker orders කියවනවා",
    "all-rows": "File එකට rows 12,480ක්",
    "get-job": "Job 7 කොහොමද යන්නේ?",
    "job-running": "තාම යනවා, තත්පර 2 කින් ආයෙත් අහන්න",
    "job-done": "Worker job 7 ඉවර කළා",
    "job-succeeded": "Succeeded: file එක ready",
    "row-shipped": "Order 1042 ගේ row එක: shipped",
    "order-links": "Links එක්ක order 1042, ඒත් cancel link එකක් නැහැ",
    "patch-note-shipped": "Note එක වෙනස් කරනවා, If-Match: v6",
    "update-shipped": "Row එක තාම version 6 නම් විතරක් update කරනවා",
    "patched-shipped": "Save වුණා: order එක දැන් v7",
    login: "Sign in වෙනවා",
    "logged-in": "Sign in වුණා: session cookie එකක්",
    "get-my-orders": "Session cookie එක එක්ක මගේ orders",
    "my-orders": "Shopper ගේ orders",
    "unauthorized-401": "401: ඔයා sign in වෙලා නැහැ",
    "patch-address": "Address එක හදනවා (If-Match නැතුව)",
    "update-address": "API එක අලුත් address එක ලියනවා",
    "put-old": "මුළු order එකම මාරු කරනවා, පරණ address එකත් එක්ක",
    "overwrite-row": "API එක මුළු පරණ order එකම ආපහු ලියනවා",
    "put-ok": "200: පරණ address එකත් එක්ක save වුණා",
  },
  components: {
    web: {
      name: "Shop web app",
      kind: "Client",
      beginner: {
        summary: "Shoppers ලා orders බලන, වෙනස් කරන කඩේ website එක.",
        analogy: "කඩේ counter එකේ දේවල් නමින් ඉල්ලන customer කෙනෙක් වගේ.",
        jobs: ["Orders ඉල්ලනවා", "වැරදි හරි box එක ළඟ පෙන්නනවා"],
      },
      advanced: {
        summary:
          "API එක හරහා orders කියවනවා, වෙනස් කරනවා: හැම request එකකම token එක යවනවා, edits වලට ETags තියාගන්නවා, Problem Details fields ළඟ පෙන්නනවා, resource අනුව cache එක invalidate කරනවා.",
        howItWorks:
          "එක පොඩි API client එකක් base URL එකයි token එකයි දානවා, JSON සහ Problem Details parse කරනවා, කියවපු ETag එක එක්ක If-Match යවනවා. Query keys URL එක අනුව තියෙන නිසා වෙනසකින් invalidate වෙන්නේ ඒක ස්පර්ශ කරපු දේ විතරයි.",
        responsibilities: [
          "හරි method එකෙන් resources call කරන එක",
          "Edits වල If-Match යවන එක",
          "Field errors පෙන්නලා 412 එකකදී reload කරන එක",
          "API එක යවන links පස්සේ යන එක",
        ],
        inputs: ["Representations, ETags, links, Problem Details"],
        outputs: ["Token එකක් සහ If-Match එකක් තියෙන requests"],
        technologies: ["React", "Next.js", "fetch", "TanStack Query"],
        examples: ["cancel link නැහැ · button නැහැ", "refetch ['orders']"],
        advantages: ["ඕනම API copy එකකට ඒකට සේවය කරන්න පුළුවන්"],
        limitations: ["412 සහ 422 හරියට handle නොකළොත් users ලාගේ වැඩ නැති වෙනවා"],
      },
      talksTo: ["Load balancer"],
    },
    staff: {
      name: "Staff app",
      kind: "Client",
      beginner: {
        summary: "Staff අය orders හදන, addresses හදන warehouse tablets වල app එක.",
        analogy: "Customers කියවන එකම order පොත update කරන කඩේ සේවකයෙක් වගේ.",
        jobs: ["Orders හදනවා", "Addresses හදනවා", "Orders cancel කරනවා"],
      },
      advanced: {
        summary:
          "Shoppers ලා edit කරන එකම orders edit කරන දෙවෙනි client එකක්, ඒ නිසා තමයි හැම edit එකකටම If-Match ඕනේ.",
        howItWorks:
          "ETag එකත් එක්ක order එකක් කියවලා, PATCH සහ If-Match එක්ක වෙනස්කම් යවනවා, POST එකෙන් orders හදලා Location header එක පස්සේ අලුත් එකට යනවා.",
        responsibilities: ["Orders හදන, වෙනස් කරන, cancel කරන එක", "Edits වල If-Match යවන එක"],
        inputs: ["Representations සහ ETags"],
        outputs: ["POST, PATCH සහ DELETE requests"],
        technologies: ["iOS", "Android", "React Native"],
        examples: ["201 · Location /orders/1043", "v3 → v4"],
        advantages: ["Website එක පාවිච්චි කරන එකම API එක පාවිච්චි කරනවා"],
        limitations: ["ඒකේ edits shoppers ලාගේ edits එක්ක ගැටෙන්න පුළුවන්"],
      },
      talksTo: ["Load balancer"],
    },
    lb: {
      name: "Load balancer",
      kind: "Edge component",
      beginner: {
        summary: "ඔයාව නිදහස් ඕනම helper කෙනෙක් ළඟට යවන දොර ළඟ ඉන්න කෙනා.",
        analogy: "Bank එකේ queue එක වගේ: “ඊළඟ කෙනා counter 2 ට”.",
        jobs: ["හැම request එකක්ම API copy එකකට යවනවා", "වැඩ නැති copy එකක් මඟහරිනවා"],
      },
      advanced: {
        summary:
          "Requests API copies අතරේ බෙදනවා, ඒවායේ health check කරනවා, අනිවාර්ය නම් විතරක් clients එක copy එකකට බඳිනවා (sticky sessions).",
        howItWorks:
          "Pick a copy එක හැම request එකකටම instance එකක් තෝරනවා (round robin, least connections). API එක stateless නිසා ඕනම තේරීමක් හරි; sticky sessions කියන්නේ stateless නැති APIs වලට workaround එකක්.",
        responsibilities: ["Request එකකට copy එකක් තෝරන එක", "Health checks", "TLS termination"],
        inputs: ["හැම client කෙනෙක්ගෙන්ම requests"],
        outputs: ["එකම requests, එක API copy එකකට"],
        technologies: ["NGINX", "HAProxy", "Envoy", "AWS Application Load Balancer"],
        examples: ["ඕනම copy එකකට පුළුවන්", "sticky · හැමවෙලේම copy 1"],
        advantages: ["Scale කරන්න copies එකතු කරන්න", "අනිත් ඒවා උත්තර දෙද්දී එක copy එකක් restart කරන්න"],
        limitations: ["Sticky sessions load එක අසමානව බෙදනවා"],
      },
      talksTo: ["Shop web app", "Staff app", "Orders API", "Orders API copy"],
    },
    api: api(false),
    "api-2": api(true),
    db: {
      name: "Orders DB",
      kind: "Database",
      beginner: {
        summary: "කඩේ orders ලොකු පොත.",
        analogy: "පිටිපස්සේ office එකේ තියෙන order ledger එක වගේ: customers ලා ඒක එහෙමම දකින්නේ නැහැ.",
        jobs: ["හැම order එකක්ම safe ව තියාගන්නවා"],
      },
      advanced: {
        summary:
          "Resource state තියාගන්නවා: orders, items, addresses, ETag එකට row එකකට version එකක්. Clients ලාට එහෙමම පෙන්නන්නේ නැහැ.",
        howItWorks:
          "හැම update එකකින්ම row එකේ version එක වැඩි වෙනවා, conditional update එකක් (WHERE version = 3) පරණ version එකක් මත හදපු වෙනසක් ප්‍රතික්ෂේප කරනවා.",
        responsibilities: ["Orders තියාගන්න එක", "Row එකකට version එකක් තියාගන්න එක"],
        inputs: ["API එකෙන් සහ Export worker ගෙන් queries"],
        outputs: ["Rows"],
        technologies: ["PostgreSQL", "MySQL", "SQL Server"],
        examples: ["rows · columns 14", "පරණ address එක ආයෙත්"],
        advantages: ["හැම copy එකකටම තියෙන එකම source of truth එක"],
        limitations: ["ඒකේ columns API එකේ හැඩය නෙවෙයි"],
      },
      talksTo: ["Orders API", "Orders API copy", "Export worker"],
    },
    worker: {
      name: "Export worker",
      kind: "Background worker",
      beginner: {
        summary: "දිග වැඩ කරන පිටිපස්සේ කාමරේ helper කෙනෙක්.",
        analogy: "Dry cleaner ගේ පිටිපස්සේ කාමරේ වගේ: coat එක දාලා යනවා, පස්සේ ගන්නවා.",
        jobs: ["ලොකු files හදනවා", "Ready වුණාම කියනවා"],
      },
      advanced: {
        summary:
          "Queue කරපු jobs (exports) run කරනවා, job resource එකේ status එක update කරනවා, result file එක save කරනවා.",
        howItWorks:
          "API එක job එකක් queue කරලා වහාම 202 දෙනවා; worker ඒක අරන්, orders කියවලා, file එක ලියලා, job එක succeeded (නැත්නම් failed) කියලා mark කරනවා.",
        responsibilities: [
          "දිග jobs request path එකෙන් පිට run කරන එක",
          "Status එකයි result එකයි කියන එක",
        ],
        inputs: ["Queue එකකින් jobs"],
        outputs: ["Files, සහ job status"],
        technologies: ["BullMQ", "Sidekiq", "Celery", "Cloud queue එකක්"],
        examples: ["202 · job 7 යනවා", "ඉවරයි · file එක ready"],
        advantages: ["Requests වේගවත්ව තියෙනවා", "Jobs වලට තනියම retry කරන්න පුළුවන්"],
        limitations: ["ඉවර වුණාම clients poll කරන්න හරි දැනුම් දෙන්න හරි ඕනේ"],
      },
      talksTo: ["Orders API", "Orders DB"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    "three-endpoints": "endpoints 3 · නීති 3ක්",
    "one-address": "order 1 · address 1",
    created: "201 · Location /orders/1043",
    "same-methods": "එකම methods · හැම resource එකකම",
    "full-rows": "rows · columns 14",
    slim: "orders 3 · fields 2 බැගින්",
    "any-copy": "ඕනම copy එකකට පුළුවන්",
    "v3-v4": "v3 → v4",
    reload: "412 · reload කරලා ආයෙත්",
    saved: "note save වුණා · v5",
    "field-errors": "422 · field errors 2",
    shown: "fields 2 ළඟ පෙන්නුවා",
    cancelled: "cancel කළා · refund පටන් ගත්තා",
    "job-running": "202 · job 7 යනවා",
    "file-ready": "ඉවරයි · file එක ready",
    "no-cancel": "cancel link නැහැ · button නැහැ",
    refetch: "refetch ['orders']",
    "in-memory": "session එක memory එකේ",
    "logged-out": "ඔයා කවුද? · logout වුණා",
    sticky: "sticky · හැමවෙලේම copy 1",
    restarting: "restart වෙනවා · deploy",
    "session-lost": "restart · session එක නැති වුණා",
    "address-fixed": "address එක හැදුවා · 14 Lake Rd",
    "put-ok": "200 · save වුණා",
    "old-address": "පරණ address එක ආයෙත්",
    "fix-lost": "address fix එක නැති වුණා",
  },
  glossary: {
    resource: {
      term: "Resource",
      definition: "API එක නමක් සහ URL එකක් දෙන ඕනම දෙයක්: order එකක්, ඒකේ items, search එකක්.",
    },
    url: {
      term: "URL",
      definition: "Resource එකක් හඳුනගන්න address එක, උදාහරණයක් විදිහට /orders/1042.",
    },
    collection: {
      term: "Collection",
      definition: "එක වර්ගයක resources තියෙන resource එකක්, උදාහරණයක් විදිහට /orders.",
    },
    "uniform-interface": {
      term: "Uniform interface",
      definition: "හැම resource එකකම එකම methods ටිකට එකම තේරුම තියෙන එක.",
    },
    "location-header": {
      term: "Location header",
      definition: "දැන් හදපු resource එකක (නැත්නම් check කරන්න ඕන job එකක) URL එක client ට කියනවා.",
    },
    representation: {
      term: "Representation",
      definition: "එක මොහොතක resource එකක state එක, JSON වගේ format එකක.",
    },
    "content-negotiation": {
      term: "Content negotiation",
      definition: "Client භාර ගන්න දේ අනුව උත්තරේ format එක තෝරන එක.",
    },
    "sparse-fieldset": {
      term: "Sparse fieldset",
      definition: "Resource එකක fields කීපයක් විතරක් ඉල්ලන එක, උදාහරණයක් විදිහට fields=id,total.",
    },
    stateless: {
      term: "Stateless",
      definition:
        "හැම request එකකම ඕන හැම දෙයක්ම තියෙනවා; server එක client session එකක් තියාගන්නේ නැහැ.",
    },
    "session-state": {
      term: "Session state",
      definition: "Client සංවාදයේ කොතනද ඉන්නේ (කවුද, කොයි step එකද); REST ඒක client ළඟ තියනවා.",
    },
    "horizontal-scaling": {
      term: "Horizontal scaling",
      definition: "Service එකක copies වැඩියෙන් එකතු කරලා වැඩි load එකක් handle කරන එක.",
    },
    "json-merge-patch": {
      term: "JSON Merge Patch",
      definition:
        "වෙනස් කරන්න ඕන fields විතරක් තියෙන PATCH body එකක්; null එකෙන් field එකක් අයින් වෙනවා (RFC 7396).",
    },
    "if-match": {
      term: "If-Match",
      definition:
        "Request header එකක්: resource එකේ තාම මේ ETag එක තියෙනවා නම් විතරක් මේ වෙනස apply කරන්න.",
    },
    "lost-update": {
      term: "Lost update",
      definition: "එක client කෙනෙක්ගේ වෙනසක් තව client කෙනෙක්ගේ පරණ copy එකකින් නිශ්ශබ්දව උඩින් ලියවෙන එක.",
    },
    "problem-details": {
      term: "Problem Details",
      definition: "API errors වලට standard JSON හැඩයක්: type, title, status, detail (RFC 9457).",
    },
    "validation-error": {
      term: "Validation error",
      definition: "හැඩය හරි ඒත් අගයන් API එකේ නීති කඩන request එකක්.",
    },
    "json-pointer": {
      term: "JSON Pointer",
      definition: "JSON document එකක් ඇතුළේ එක අගයකට path එකක්, උදාහරණයක් විදිහට #/items/0/qty.",
    },
    "action-resource": {
      term: "Action resource",
      definition: "සරල වෙනසක් නොවන operation එකකට URL එකක්, උදාහරණයක් විදිහට /orders/1043/cancel.",
    },
    "accepted-202": {
      term: "202 Accepted",
      definition: "Request එක process කරන්න භාර ගත්තා, ඒත් තාම ඉවර නැහැ.",
    },
    "status-monitor": {
      term: "Status monitor",
      definition: "දිග request එකක් කොහොමද යන්නේ කියලා දැනගන්න client check කරන job resource එකක්.",
    },
    hypermedia: {
      term: "Hypermedia (HATEOAS)",
      definition: "සම්බන්ධ resources වලට සහ දැන් කරන්න පුළුවන් actions වලට links තියෙන උත්තර.",
    },
    "richardson-maturity-model": {
      term: "Richardson Maturity Model",
      definition: "REST පාවිච්චියේ levels 0–3: එක endpoint එකක්, resources, methods, hypermedia.",
    },
    "query-invalidation": {
      term: "Query invalidation",
      definition: "වෙනසකට පස්සේ cache කරපු data stale කියලා mark කරන එක, එතකොට ඒක ආයෙත් fetch වෙනවා.",
    },
  },
};
