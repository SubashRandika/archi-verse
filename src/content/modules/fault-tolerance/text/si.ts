import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Fault Tolerance module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and the
 * parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/fault-tolerance.md (approved 2026-12-26).
 */
export const si: LocaleText = {
  chapters: {
    "something-breaks": "හැමදාම මොනවහරි කැඩෙනවා",
    "keep-it-small": "ප්‍රශ්නේ පොඩියට තියාගන්න",
    "ready-for-the-next-one": "ඊළඟ එකට ලෑස්ති",
  },
  scenarios: {
    "two-captains": {
      title: "Captains ලා දෙන්නෙක්",
      summary: "Shop 1 හෙමින් විතරයි, දැන් shops දෙකම එකම වැඩේ කරනවා.",
    },
    "poison-order": {
      title: "වස order එක",
      summary: "අමුතු order එකක්, ඒක අල්ලන හැම copy එකක්ම crash වෙනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "two-kettles": "Kettles දෙකක් කීයද?",
    "total-nan": "එකතුව: අංකයක් නෙවෙයි",
    "total-60": "එකතුව: euros 60යි",
    order: "Kettle එකක් දෙන්න",
    ordered: "Order කළා!",
    "ordered-no-stars": "Order කළා! අද stars නැහැ",
    "error-page": "Sorry, shop එක වැඩ නැහැ",
    "how-much": "Kettle එක කීයද?",
    "three-euros": "Euros 3යි",
    "thirty-euros": "Euros 30යි",
    "one-parcel": "ඔයාගේ kettle එක එනවා",
    "two-parcels": "ඔයාගේ kettle එක එනවා, දෙපාරක්",
    "get-stars": "Kettle එකට stars කීයද?",
    "save-order": "මේ order එක ලියාගන්න",
    saved: "ලියාගත්තා",
    "save-paid": "Order 7: ගෙව්වා",
    "save-packed": "Order 7: pack කළා",
    "save-sent": "Order 7: යැව්වා",
    "read-order": "Order 7 කොතනටද ඇවිත් තියෙන්නේ?",
    "already-paid": "දැනටමත් ගෙවලා",
    "are-you-there": "ඉන්නවද?",
    "im-here": "ඔව්, මම ඉන්නවා",
    "start-again": "ආයෙත් පටන් ගන්න",
    stop: "නවතින්න",
    "take-over": "දැන් order 7 ඔයාගේ වැඩක්",
    "turn-2": "දැන් order 7 ඔයාගේ වැඩක්. ඔයාගේ අංකය 2",
    "send-kettle": "Kai ගේ kettle එක යවන්න",
    "send-1": "Kai ගේ kettle එක යවන්න. මගේ අංකය 1",
    "send-2": "Kai ගේ kettle එක යවන්න. මගේ අංකය 2",
    refused: "බැහැ, ඒ අංකය පරණ වැඩියි",
    "order-4": "Order 4, item එකක් නැහැ",
    "next-orders": "ඊළඟ order එක දෙන්න",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Client",
      beginner: {
        summary: "Ship එකේ යන passenger කෙනෙක්. ඔක්කොම හොඳට ගියොත් මුකුත් දැනෙන්නේ නැහැ.",
        analogy: "රෑ train එකක නිදි කෙනෙක් වගේ: driver මාරු වුණත් දන්නේ නැහැ.",
        jobs: ["Kai ට shop එක පෙන්නනවා", "Kai ගේ order එක යවනවා"],
      },
      advanced: {
        summary:
          "Browser එකේ පේන shop එකේ page එක. Fault එකක් failure එකක් වෙන්නේ ඒක මෙතනට ආවොත් විතරයි.",
        howItWorks:
          "හැම request එකක්ම Front door එකට යවනවා. උත්තර දුන්නේ shop එකේ මොන copy එකද කියලා කවදාවත් දැනගන්නේ නැහැ.",
        responsibilities: ["Order number එකත් එක්ක order එක යවන්න", "ආපහු ආපු දේ පෙන්නන්න"],
        inputs: ["Kai ඔබන දේවල්", "Shop එකෙන් එන උත්තර"],
        outputs: ["Front door එකට යන requests"],
        technologies: ["HTML, CSS and JavaScript"],
        examples: ["total: 60 ✓", "දැනුණේවත් නැහැ ✓"],
        advantages: ["Copies කීයක් තියෙනවද කියලා දැනගන්න ඕනේ නැහැ"],
        limitations: ["උත්තරයක් ආවේ නැත්නම්, order එක ගියාද කියලා කියන්න බැහැ"],
      },
      talksTo: ["Front door"],
    },
    door: {
      name: "Front door",
      kind: "Load balancer",
      beginner: {
        summary: "ඇරලා තියෙන කාමරයකට යන පාර හැමෝටම පෙන්නනවා.",
        analogy: "Restaurant එකක දොර ළඟ ඉඳන්, හිස් මේසෙකට එක්කගෙන යන කෙනා වගේ.",
        jobs: ["හැම order එකක්ම එක shop එකකට දෙනවා"],
      },
      advanced: {
        summary:
          "හැම request එකක්ම එක copy එකකට දෙනවා, උත්තර නොදෙන ඒවා අතාරිනවා. දෙකක් නැත්නම්, මේකත් single point of failure එකක්.",
        howItWorks:
          "Copies ටිකේ list එකක් තියාගෙන මාරුවෙන් මාරුවට දෙනවා. එකක් උත්තර දුන්නේ නැත්නම් list එකෙන් අයින් කරනවා, නැත්නම් අනිත් එකෙන් අහනවා.",
        responsibilities: [
          "Requests බෙදන්න",
          "උත්තර නොදෙන copies අතාරින්න",
          "ප්‍රශ්නයක් නැත්නම් වෙන copy එකකින් අහන්න",
        ],
        inputs: ["Browsers වලින් එන requests", "Copies හොඳින්ද කියන ආරංචි"],
        outputs: ["හැම request එකක්ම, එක copy එකකට"],
        technologies: ["NGINX", "HAProxy", "A cloud load balancer"],
        examples: ["එහෙනම් Shop 2ගෙන් අහනවා", "නැද්ද? Shop 2ගෙන් අහනවා"],
        advantages: ["Copies එනවා යනවා, කාටවත් දැනෙන්නේ නැහැ"],
        limitations: ["තියෙන්නේ එකක් විතරක් නම්, ඒකත් එක්ක ඔක්කොම නවතිනවා"],
      },
      talksTo: ["Kai’s page", "Shop 1", "Shop 2", "Lookout"],
    },
    shop1: {
      name: "Shop 1",
      kind: "Web server",
      beginner: {
        summary: "පළවෙනි engine එක.",
        analogy: "Supermarket එකක ඉන්න cashiers ලා දෙන්නගෙන් පළවෙනි කෙනා වගේ.",
        jobs: ["එකතුව හදනවා", "Orders ගන්නවා: ගෙවන්න, pack කරන්න, යවන්න"],
      },
      advanced: {
        summary:
          "Shop එකේ server එකේ copy එකක්. වැදගත් කිසිම දෙයක් තමන් ළඟ විතරක් තියාගන්නේ නැහැ, ඉතින් ඕනේ වෙලාවක නවතින්න පුළුවන්.",
        howItWorks:
          "Order එකක් step එකෙන් step එක කරනවා, හැම එකක්ම Orders DB එකේ ලියනවා. Stars ඉල්ලන්නේ Reviews එකෙන්, ඒකට connections කීපයක් විතරයි.",
        responsibilities: [
          "ඇතුළට එන දේ බලන්න",
          "හැම step එකක්ම ලියන්න",
          "එක service එකකට ගන්න පුළුවන් ප්‍රමාණය සීමා කරන්න",
        ],
        inputs: ["Front door එකෙන් එන requests"],
        outputs: ["Kai ට උත්තර", "Orders DB එකට orders"],
        technologies: ["Node.js", "Containers"],
        examples: ["comma ද? ඒ කියන්නේ 30", "Reviews වලට lines 3යි"],
        advantages: ["Order එකක් නැති වෙන්නේ නැතුව නවත්තලා ආයෙත් පටන් ගන්න පුළුවන්"],
        limitations: ["Shop 2 එකේ තියෙන bugs ම මේකෙත් තියෙනවා"],
      },
      talksTo: ["Front door", "Lookout", "Reviews", "Orders DB"],
    },
    shop2: {
      name: "Shop 2",
      kind: "Web server",
      beginner: {
        summary: "දෙවෙනි engine එක, පළවෙනි එක නැවතුණාම ඕනේ වෙන එක.",
        analogy: "පළවෙනි cashier ගෙදර ගියාම counter එක අරින දෙවෙනි කෙනා වගේ.",
        jobs: ["Shop 1 කරන දේම කරනවා", "Shop 1 නැවතුණාම වැඩේ දිගටම කරනවා"],
      },
      advanced: {
        summary:
          "Shop 1 එකේ program එකම තමයි. එක copy එකකට විතරක් වදින දේවල් වලට මේක උදව් වෙනවා, දෙකේම තියෙන bug එකකට උදව් වෙන්නේ නැහැ.",
        howItWorks:
          "හැම වෙලේම දුවනවා, orders වලින් තමන්ගේ කොටස ගන්නවා. වෙන කෙනෙක් පටන් ගත්ත order එකක් ලැබුණාම, මුලින්ම ඒක කොතනටද ඇවිත් තියෙන්නේ කියලා කියවනවා.",
        responsibilities: ["ඔක්කොම වැඩ තනියම කරන්න ඉඩ තියාගන්න", "දිගටම කරන්න කලින් logbook එක කියවන්න"],
        inputs: ["Front door එකෙන් එන requests"],
        outputs: ["Kai ට උත්තර", "Orders DB එකට orders"],
        technologies: ["Node.js", "Containers"],
        examples: ["මමත් ඇරලා ✓", "දැනටමත් කළේ මොනවද?"],
        advantages: ["එක copy එකක් නැවතුණත් shop එක ඇරලා"],
        limitations: ["පළවෙනි එකට යන ගාණම යනවා", "ඕනේ එකම database එක"],
      },
      talksTo: ["Front door", "Lookout", "Orders DB"],
    },
    lookout: {
      name: "Lookout",
      kind: "Supervisor",
      beginner: {
        summary: "කණුව උඩ ඉඳන් වටපිට බලනවා, bell එක ගහනවා.",
        analogy: "Pool එක ළඟ උස පුටුවක ඉන්න lifeguard වගේ.",
        jobs: ["Shops හොඳින්ද කියලා අහනවා", "ඒවා ආයෙත් පටන් ගන්නවා", "Mia ට කතා කරනවා"],
      },
      advanced: {
        summary:
          "Copies පණපිටින්ද කියලා බලනවා, හැම පාරම වැඩිපුර ඉඳලා ආයෙත් පටන් ගන්නවා, ඒකෙන් වැඩක් නැත්නම් මනුස්සයෙක්ට කතා කරනවා.",
        howItWorks:
          "තත්පර කීපෙකට සැරයක් හැම copy එකකටම පොඩි request එකක් යවනවා. දිගටම පාරවල් කීපයක් උත්තර නැත්නම්, ඒක මැරිලා කියලා හිතලා ආයෙත් පටන් ගන්නවා.",
        responsibilities: [
          "Copy එකක් නැවතුණාම හරි සද්ද නැති වුණාම හරි දැනගන්න",
          "ආයෙත් පටන් ගන්න, හැම පාරම වැඩිපුර ඉන්න",
          "අතාරින්න ඕනේ කවදද කියලා දැනගන්න",
        ],
        inputs: ["Shops වලින් එන උත්තර", "Process එකක් ඉවර වුණා කියන ආරංචිය"],
        outputs: ["Restarts", "Front door එකට ආරංචි", "මනුස්සයෙක්ට call එකක්"],
        technologies: ["Kubernetes", "systemd", "Erlang supervisors"],
        examples: ["3 පාරක්, උත්තර නැහැ", "තත්පර 10, 20, 40…"],
        advantages: ["පාන්දර තුනටත් වැඩ කරනවා"],
        limitations: ["හෙමින්ද මැරිලාද කියලා කියන්න බැහැ", "වැරදි උත්තර අහුවෙන්නේ නැහැ"],
      },
      talksTo: ["Front door", "Shop 1", "Shop 2"],
    },
    reviews: {
      name: "Reviews",
      kind: "Service",
      beginner: {
        summary: "කොඩිය. ලස්සනයි, ඒත් ඒක නැතුවත් ship එක යනවා.",
        analogy: "Ice cream එකක් උඩ තියෙන cherry එක වගේ.",
        jobs: ["Kettle එකට stars කීයද කියලා කියනවා"],
      },
      advanced: {
        summary:
          "Stars වලට වෙනම තියෙන service එකක්. හෙමින් වුණාම, connections වලින් තමන්ගේ කොටස විතරයි ඉවර කරන්න පුළුවන්.",
        howItWorks:
          "හැම page එකකටම shop එක මේකෙන් අහනවා. දැනටමත් ප්‍රශ්න වැඩියි නම් shop එක අහන්නේ නැහැ, stars නැතුව page එක පෙන්නනවා.",
        responsibilities: ["Product එකක stars දෙන්න"],
        inputs: ["Shops වලින් එන ප්‍රශ්න"],
        outputs: ["Stars සහ reviews"],
        technologies: ["A service with its own database"],
        examples: ["මම නැතත් කමක් නැහැ", "උත්තරයක් නැහැ…"],
        advantages: ["Shop එක වහන්නේ නැතුව නවතින්න පුළුවන්"],
        limitations: ["බිත්තියක් නැත්නම්, අනිත් ඔක්කොම හිර කරන්න පුළුවන්"],
      },
      talksTo: ["Shop 1"],
    },
    db: {
      name: "Orders DB",
      kind: "Database",
      beginner: {
        summary: "Ship එකේ logbook එක.",
        analogy: "කියවන්න ඕනේ කොතන ඉඳන්ද කියලා හැමෝටම පෙන්නන bookmark එකක් වගේ.",
        jobs: ["හැම order එකක්ම, ඒක කොතනටද ඇවිත් තියෙන්නේ කියලත් මතක තියාගන්නවා"],
      },
      advanced: {
        summary:
          "හැම order එකක්ම, ඒක කොතනද කියලත් තියාගන්නවා, ඉතින් ඕනේම copy එකකට දිගටම කරන්න පුළුවන්. Shops දෙකම පාවිච්චි කරන්නේ මේක, ඒ නිසා ඊළඟට දෙකක් ඕනේ වෙන්නේ මේකෙන්.",
        howItWorks:
          "Order එකක step එකක් ඉවර වුණ ගමන් shops ඒක මෙතන ලියනවා. Tries ගණන් කරන්නෙත්, පරණ වාරෙකින් එන වෙනස්කම් හරවලා යවන්නෙත් මේක.",
        responsibilities: [
          "හැම order එකකම steps තියාගන්න",
          "පරණ වාරයක් හරවලා යවන්න",
          "Tries කීපෙකට පස්සේ order එකක් පැත්තකින් තියන්න",
        ],
        inputs: ["Shops දෙකෙන්ම එන orders සහ steps"],
        outputs: ["Order එකක් කොතනද කියන එක", "ඊළඟ order එක"],
        technologies: ["PostgreSQL", "MySQL", "A managed cloud database"],
        examples: ["1. ගෙව්වා", "1 පරණ වැඩියි: බැහැ ✓"],
        advantages: ["Shop එකක් නැවතුණත් order එක බේරෙනවා"],
        limitations: ["තියෙන්නේ එකක් විතරක් නම්, ඒකත් එක්ක shops දෙකම නවතිනවා"],
      },
      talksTo: ["Shop 1", "Shop 2"],
    },
  },
  badges: {
    "price-comma": "price: 30,00",
    nan: "2 × price = NaN",
    "total-nan": "total: NaN ✗",
    "comma-means": "comma ද? ඒ කියන්නේ 30",
    "total-60": "total: 60 ✓",
    "fine-without": "මම නැතත් කමක් නැහැ",
    "no-shop": "මම නැත්නම් කඩේ නැහැ",
    "no-orders": "මම නැත්නම් orders නැහැ",
    "no-way-in": "මම නැත්නම් පාරක් නැහැ",
    stopped: "නැවතුණා ✗",
    "error-page": "error page එකක් ✗",
    "open-too": "මමත් ඇරලා ✓",
    "ask-shop2": "එහෙනම් Shop 2ගෙන් අහනවා",
    ordered: "order කළා ✓",
    "cant-sell": "විකුණන්න බැහැ ✗",
    "no-answer": "උත්තරයක් නැහැ…",
    "ten-busy": "lines 10න් 10ම busy ✗",
    "cant-buy": "ගන්න බැහැ ✗",
    "three-lines": "Reviews වලට lines 3යි",
    "no-stars": "stars නැහැ, ඒත් ගත්තා ✓",
    crashed: "crash වුණා ✗",
    "saw-that": "ඒක දැක්කා ✓",
    stuck: "හිර වෙලා…",
    "three-calls": "3 පාරක්, උත්තර නැහැ",
    "three-euros": "kettle: euros 3යි",
    "thirty-euros": "kettle: euros 30යි",
    "both-answer": "දෙන්නම උත්තර දෙනවා ✓",
    "three-or-thirty": "3ද, 30ද?",
    "mixed-up": "ඔක්කොම පැටලිලා ✗",
    "start-clean": "මුල ඉඳන් පටන් ගන්න",
    "like-new": "අලුත් එකක් වගේ ✓",
    longer: "තත්පර 10, 20, 40…",
    enough: "දැන් ඇති: Mia!",
    paid: "1. ගෙව්වා",
    "whats-done": "දැනටමත් කළේ මොනවද?",
    "then-pack": "එහෙනම් මම pack කරනවා",
    "all-done": "paid, packed, sent ✓",
    "paid-once": "එක පාරයි ගෙව්වේ ✓",
    drill: "drill: Shop 1 නවත්තනවා",
    "on-purpose": "ඕනකමින්ම නැවැත්තුවා",
    "still-asking": "තාම Shop 1ගෙන් අහනවා",
    "stop-drill": "drill එක නවත්තන්න!",
    "ask-other": "නැද්ද? Shop 2ගෙන් අහනවා",
    "didnt-notice": "දැනුණේවත් නැහැ ✓",
    frozen: "freeze වෙලා…",
    "one-gone": "Shop 1 නැතිවුණා",
    "sent-it": "යැව්වා ✓",
    "where-was-i": "කොහෙද හිටියේ? යවනවා!",
    "sent-twice": "දෙපාරක් යැව්වා ✗",
    "two-kettles": "kettles දෙකක්ද? ✗",
    "number-1": "අංක 1, freeze වෙලා…",
    "number-2": "මම අංක 2 ✓",
    "newest-2": "අලුත්ම එක: 2",
    "too-old": "1 පරණ වැඩියි: බැහැ ✓",
    "one-kettle": "එක kettle එකයි ✓",
    "crash-4": "order 4: crash ✗",
    "four-first": "මුලින් 4, ඊළඟට 5–10",
    again: "ආයෙත්, ආයෙත්…",
    "where-kettle": "මගේ kettle එක කෝ? ✗",
    "try-3": "order 4: try 3න් 3",
    aside: "order 4: පැත්තකට",
    "five-to-ten": "5–10: ඉවරයි ✓",
    "there-it-is": "ඔන්න ආවා ✓",
    "mia-four": "Mia, order 4 බලන්න",
  },
  glossary: {
    fault: {
      term: "Fault",
      definition: "ප්‍රශ්නයක හේතුව: bug එකක්, කැඩිච්ච disk එකක්, type කරද්දී වුණ වැරදීමක් වගේ.",
    },
    error: {
      term: "Error",
      definition: "Fault එකක් නිසා system එක ඇතුළේ වැරදිච්ච දෙයක්. තාම කවුරුත් දැකලා නැති වෙන්න පුළුවන්.",
    },
    failure: {
      term: "Failure",
      definition: "System එක තමන්ගේ වැඩේ කරන්නේ නැහැ, මිනිස්සුන්ට ඒක දැනෙනවා.",
    },
    "fault-tolerance": {
      term: "Fault tolerance",
      definition: "කොටස් කීපයක් කැඩිලා තිබ්බත්, වැඩේ හරියටම කරන එක.",
    },
    "single-point-of-failure": {
      term: "Single point of failure",
      definition: "නැවතුණාම අනිත් ඔක්කොමත් එක්කගෙන යන එක කොටසක්.",
    },
    "load-balancer": {
      term: "Load balancer",
      definition: "Copies කීපෙකට ඉස්සරහින් ඉඳන්, හැම request එකක්ම එකකට දෙන කොටසක්.",
    },
    redundancy: {
      term: "Redundancy",
      definition: "හොඳ දවසකට ඕනේ ගාණට වඩා copies තියාගන්න එක.",
    },
    failover: {
      term: "Failover",
      definition: "එකක් නැවතුණාම වෙන copy එකකට මාරු වෙන එක.",
    },
    "correlated-failure": {
      term: "Correlated failure",
      definition: "එකම හේතුවක් නිසා කොටස් කීපයක් එකට fail වෙන එක.",
    },
    bulkhead: {
      term: "Bulkhead",
      definition: "System එකක කොටස් අතර බිත්තියක්. එකක ප්‍රශ්නයකින්, අනිත් ඒවාට ඕනේ දේවල් ඉවර වෙන්නේ නැහැ.",
    },
    "connection-pool": {
      term: "Connection pool",
      definition: "ඇරලා තියෙන connections නියමිත ගාණක්. ඒවා ඉල්ලගෙන පාවිච්චි කරලා ආපහු දෙනවා.",
    },
    "failure-detection": {
      term: "Failure detection",
      definition: "කොටසක් නැවතිලාද, සද්ද නැද්ද, වැරදි උත්තර දෙනවද කියලා හොයාගන්න එක.",
    },
    "health-check": {
      term: "Health check",
      definition: "කොටසක් හොඳින්ද කියලා බලන්න, ආයෙත් ආයෙත් අහන පොඩි ප්‍රශ්නයක්.",
    },
    "majority-vote": {
      term: "Majority vote",
      definition: "Copies කීපයක් උත්තර දෙනවා, බාගෙකට වඩා දෙන උත්තරේ දිනනවා.",
    },
    supervisor: {
      term: "Supervisor",
      definition: "වෙන programs බලාගෙන ඉඳලා, ඒවා ඉවර වුණාම ආයෙත් පටන් ගන්න program එකක්.",
    },
    "crash-loop": {
      term: "Crash loop",
      definition: "ආයෙත් ආයෙත් පටන් ගන්න, හැම පාරම crash වෙන program එකක්.",
    },
    "exponential-backoff": {
      term: "Exponential backoff",
      definition: "හැම අලුත් try එකකට කලින්ම දෙගුණයක් ඉන්න එක, සීමාවක් වෙනකම්.",
    },
    checkpoint: {
      term: "Checkpoint",
      definition: "Save කරපු තැනක්. Crash එකකින් පස්සේ වැඩේ එතන ඉඳන් කරන්න පුළුවන්.",
    },
    "stateless-service": {
      term: "Stateless service",
      definition:
        "වැදගත් කිසිම දෙයක් තමන් ළඟ විතරක් තියාගන්නේ නැති service එකක්, ඉතින් ඕනේම copy එකකට දිගටම කරන්න පුළුවන්.",
    },
    "idempotency-key": {
      term: "Idempotency key",
      definition: "Order එකක් ආයෙත් යැව්වත් වෙනස් නොවෙන අංකයක්, ඒ නිසා වැඩේ කරන්නේ එක පාරයි.",
    },
    "chaos-engineering": {
      term: "Chaos engineering",
      definition: "System එකට දරාගන්න පුළුවන්ද කියලා බලන්න, ඕනකමින්ම දෙයක් කඩලා පරිස්සමෙන් කරන experiments.",
    },
    "steady-state": {
      term: "Steady state",
      definition: "සාමාන්‍ය දවසක් කොහොමද කියලා අංක වලින් කියන එක, orders 100න් 99ක් වැඩ වගේ.",
    },
    "blast-radius": {
      term: "Blast radius",
      definition: "මොනවහරි වැරදුණාම ඒක කොච්චරකට වදිනවද කියන එක.",
    },
    "split-brain": {
      term: "Split brain",
      definition: "වැඩේ බාර තමන්ට කියලා copies දෙකක්ම හිතන එක.",
    },
    lease: {
      term: "Lease",
      definition: "වැඩක් කරන්න, සීමිත කාලෙකට ලැබෙන අයිතිය. ඊට පස්සේ ඒක වෙන කෙනෙක්ට ලැබෙන්න පුළුවන්.",
    },
    "fencing-token": {
      term: "Fencing token",
      definition: "හැම වාරෙකටම වැඩි වෙන අංකයක්. ඒකෙන් පරණ වාරෙක වැඩ හරවලා යවන්න පුළුවන්.",
    },
    "query-of-death": {
      term: "Query of death",
      definition: "ඇතුළේ තියෙන දේ නිසා, අල්ලන හැම server එකක්ම crash කරන request එකක්.",
    },
    "dead-letter-queue": {
      term: "Dead-letter queue",
      definition: "පාරවල් කීපයක් fail වුණ වැඩ දාන වෙනම තැනක්, පස්සේ මනුස්සයෙක්ට බලන්න.",
    },
  },
};
