import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Health Checks module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and the parts'
 * names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/health-checks.md (approved 2026-12-27).
 */
export const si: LocaleText = {
  chapters: {
    "what-to-ask": "අහන්න ඕනේ මොනවද?",
    "what-to-do": "උත්තරෙන් කරන්නේ මොකක්ද?",
    "checks-you-can-trust": "විශ්වාස කරන්න පුළුවන් checks",
  },
  scenarios: {
    "fastest-shop": {
      title: "වේගවත්ම shop එක",
      summary: "කැඩිච්ච shop එකක් හරි ඉක්මනට ඉවර කරන නිසා, customers ලා ඔක්කොම වගේ යන්නේ එතනට.",
    },
    "polite-goodbye": {
      title: "ලස්සනට bye කියන එක",
      summary: "Update එකකට shop එකක් නවත්තන්න ඕනේ, ඒත් කාගෙවත් order එකක් නැති වෙන්න බැහැ.",
    },
  },
  steps: siSteps,
  messages: {
    look: "Raincoat එකක් කියන්නේ මොකක්ද, කීයද?",
    price: "Raincoat එකක්, euros 25යි",
    order: "Raincoat එකක් දෙන්න",
    ordered: "ගත්තා!",
    "error-page": "Sorry, මොකක්හරි වැරදුණා",
    "try-later": "සෙනඟ වැඩියි, පස්සේ ආයෙත් එන්න",
    "are-you-okay": "ඔයා හොඳින්ද?",
    yes: "ඔව්!",
    no: "නැහැ, බැහැ",
    awake: "ඇහැරිලාද ඉන්නේ?",
    "awake-yes": "ඔව්, ඇහැරිලා",
    ready: "Customers ලාට ලෑස්තිද?",
    "not-yet": "දැන් බැහැ",
    "cant-read": "මට prices කියවන්න බැහැ",
    typo: "Raincot එකක් කියන්නේ මොකක්ද?",
    "dont-know": "එහෙම එකක් අහලවත් නැහැ",
    restart: "නවත්තලා ආයෙත් පටන් ගන්න",
    "save-order": "මේ order එක ලියාගන්න",
    saved: "ලියාගත්තා",
    "db-there": "ඉන්නවද?",
    "old-password": "Password එක වැරදියි",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Client",
      beginner: {
        summary: "Raincoat එකක් ඕනේ කෙනා. අහන එක හොඳට යනවා නම්, Kai ට මුකුත් දැනෙන්නේ නැහැ.",
        analogy: "Trip එක හොඳට ගියාද කියලා විතරක් දැනගන්න ඕනේ ගෙදර ඉන්න අම්මා කෙනෙක් වගේ.",
        jobs: ["Kai ට shop එක පෙන්නනවා", "Kai ගේ order එක යවනවා"],
      },
      advanced: {
        summary:
          "Browser එකේ පේන shop එකේ page එක. Checks මොනවා කිව්වත්, අන්තිමට වැදගත් වෙන්නේ මෙතන වෙන දේ.",
        howItWorks:
          "හැම request එකක්ම Front door එකට යවලා, ටික වෙලාවක් ඉඳලා, උත්තරේ හරි error එකක් හරි පෙන්නනවා. උත්තර දුන්නේ මොන shop එකද කියලාවත්, shops ගෙන් හොඳින්ද කියලා කවුරුහරි අහනවා කියලාවත් දන්නේ නැහැ.",
        responsibilities: ["Order number එකත් එක්ක order එක යවන්න", "ටික වෙලාවකින් අතෑරලා, ඒක කියන්න"],
        inputs: ["Kai ඔබන දේවල්", "Shop එකෙන් එන උත්තර"],
        outputs: ["Front door එකට යන requests"],
        technologies: ["HTML, CSS and JavaScript"],
        examples: ["උත්තරයක් නැහැ ✗", "ගත්තා ✓"],
        advantages: ["Customers ලාට ඇත්තටම ලැබෙන දේ පේනවා"],
        limitations: ["අමාරුවේ ඉන්නේ මොන shop එකද කියලා කියන්න බැහැ"],
      },
      talksTo: ["Front door"],
    },
    door: {
      name: "Front door",
      kind: "Load balancer",
      beginner: {
        summary: "Teacher. හැමෝගෙන්ම අහනවා, බලනවත් එක්ක.",
        analogy: "හැම හන්දියකදීම ළමයි ගණන් කරන teacher කෙනෙක් වගේ.",
        jobs: ["Shops ගෙන් හොඳින්ද කියලා අහනවා", "ලෑස්ති shop එකකට විතරක් මිනිස්සු යවනවා"],
      },
      advanced: {
        summary:
          "Requests යවන්නේ ලෑස්ති shops වලට විතරයි. දිගටම අහනවා, ඇත්ත requests දිහා බලනවා, ඔක්කොම අසනීපයි වගේ පේනවා නම් ඇරලම තියනවා.",
        howItWorks:
          "හැම shop එකකටම නියමිත වෙලාවකට සැරයක් පොඩි request එකක් යවලා, එක දිගට miss වෙන ගාණ ගණන් කරනවා. ඒ ගාණ ඇති වුණාම shop එක අතාරිනවා, ඒත් ආයෙත් හොඳ වෙනකම් අහනවා.",
        responsibilities: [
          "හැම shop එකකින්ම දිගටම අහන්න",
          "Miss ගාණ ඇති වුණාම shop එක අතාරින්න, හොඳ වුණාම ආපහු ගන්න",
          "ඇත්ත requests වල errors ගණන් කරන්න",
          "Checks ඔක්කොම එකට fail වුණොත් ඇරලම තියන්න",
        ],
        inputs: ["Browsers වලින් එන requests", "Health checks වලට එන උත්තර"],
        outputs: ["හැම request එකක්ම, එක shop එකකට", "හැම shop එකකටම health checks"],
        technologies: ["NGINX", "HAProxy", "A cloud load balancer"],
        examples: ["ඔයා හොඳින්ද?", "Shop 1ට විවේකයක්"],
        advantages: ["එක shop එකක් අමාරුවේ වැටුණත් customers ලාට දැනෙන්නේ නැහැ"],
        limitations: ["හොයාගන්නේ අහන දේ විතරයි", "හරියටම දැනගන්න ටික වෙලාවක් යනවා"],
      },
      talksTo: ["Kai’s page", "Shop 1", "Shop 2"],
    },
    shop1: {
      name: "Shop 1",
      kind: "Web server",
      beginner: {
        summary: "Trip එකේ ඉන්න ළමයෙක්. මේ කතාවේ හැමදාම සපත්තුවට ගලක් යන්නේ මෙයාගේ.",
        analogy: "අහන්නේ නැත්නම්, රිදෙනවා කියලා කියන්නේ නැති යාළුවෙක් වගේ.",
        jobs: ["Raincoats පෙන්නලා විකුණනවා", "කවුරුහරි ඇහුවම කොහොමද කියලා කියනවා"],
      },
      advanced: {
        summary:
          "Shop එකේ server එකේ copy එකක්. පණ තියෙනවද, ලෑස්තිද කියලා උත්තර දෙනවා. කතා කරන්නේ තමන් ගැන විතරයි.",
        howItWorks:
          "Checks වලට පොඩි addresses දෙකක් තියෙනවා. එකකින් කියන්නේ program එක උත්තර දෙනවා කියලා විතරයි. අනිත් එකෙන් දැන් customers ලා ගන්න පුළුවන්ද කියලා කියනවා. දෙකම ඉක්මන්, queue එකේ ඉන්නේ නැහැ.",
        responsibilities: [
          "සෙනඟ වැඩි වෙලාවකත් checks වලට ඉක්මනට උත්තර දෙන්න",
          "ලෑස්ති වුණාම විතරක් ලෑස්තියි කියන්න",
          "නවතින්න කලින් ඒක කියලා, වැඩ ඉවර කරන්න",
        ],
        inputs: ["Front door එකෙන් එන requests", "Health checks"],
        outputs: ["Kai ට උත්තර", "Check එකකට ඔව් හරි නැහැ හරි"],
        technologies: ["Node.js", "Containers"],
        examples: ["ඇහැරිලා, ලෑස්ති නැහැ", "prices කියවන්න බැහැ ✗"],
        advantages: ["එළියට පේන්නේ නැති ප්‍රශ්නයක් අනිත් අයට කියන්න පුළුවන්"],
        limitations: ["තමන් කැඩිලා කියලා නොදන්න පුළුවන්", "හිරවෙලා නම් උත්තර දෙන්න බැහැ"],
      },
      talksTo: ["Front door", "Caretaker", "Orders DB"],
    },
    shop2: {
      name: "Shop 2",
      kind: "Web server",
      beginner: {
        summary: "අනිත් ළමයා. පළවෙනි කෙනා වාඩි වුණොත් මෙයාට වැඩිපුර උස්සන්න වෙනවා.",
        analogy: "ටික වෙලාවකට ඔයාගේ bag එක අරගන්න යාළුවෙක් වගේ.",
        jobs: ["Raincoats පෙන්නලා විකුණනවා", "Shop 1 විවේක ගනිද්දී වැඩිපුර කරනවා"],
      },
      advanced: {
        summary:
          "ඒ program එකම තමයි. Shop 1 අතෑරියම ඒකේ වැඩ බාරගන්නේ මේක, ඉතින් හැම බොරු alarm එකකින්ම මේකට වැඩ වැඩි වෙනවා.",
        howItWorks:
          "Requests වලින් බාගයක් ගන්නවා, Shop 1 නැති වෙලාවට ඔක්කොම ගන්නවා. Queue එක දිග වැඩි වුණොත්, හැමෝම බලාගෙන ඉන්න තියන්නේ නැතුව එවෙලේම බැහැ කියනවා.",
        responsibilities: [
          "Requests වලින් තමන්ගේ කොටස කරන්න",
          "Queue එකේ ටික දෙනෙක්ට විතරක් ඉන්න දෙන්න",
          "Checks වලට තමන් ගැන උත්තර දෙන්න",
        ],
        inputs: ["Front door එකෙන් එන requests", "Health checks"],
        outputs: ["Kai ට උත්තර", "Check එකකට ඔව් හරි නැහැ හරි"],
        technologies: ["Node.js", "Containers"],
        examples: ["ඔක්කොම මටද? හති!", "queue එකේ 20යි, ඇති ✓"],
        advantages: ["අනිත් එක හොඳ වෙනකම් shop එක ඇරලා තියනවා"],
        limitations: ["වැඩ වැඩි වුණොත් ඊළඟට වැටෙන්නේ මේක වෙන්න පුළුවන්"],
      },
      talksTo: ["Front door", "Caretaker", "Orders DB"],
    },
    caretaker: {
      name: "Caretaker",
      kind: "Orchestrator",
      beginner: {
        summary: "නින්ද ගිය අයව ඇහැරවන උදව්කාරයා. ඒත් සපත්තු ලේස් ගැටගහන කෙනෙක්ව නෙවෙයි!",
        analogy: "හිරවෙච්ච toy එකක් off කරලා ආයෙත් on කරන කෙනෙක් වගේ.",
        jobs: ["හැම shop එකකින්ම ඇහැරිලාද කියලා අහනවා", "හිරවෙච්ච shop එකක් restart කරනවා"],
      },
      advanced: {
        summary:
          "හැම shop එකකටම පණ තියෙනවද කියලා අහලා, නැත්නම් restart කරනවා. Kubernetes වල මේක kubelet එකේ වැඩේ.",
        howItWorks:
          "දිගටම අහනවා, miss වෙන ගාණ ගණන් කරනවා. අලුත් shop එකකට මුලින්ම පටන් ගන්න වෙලාව දෙනවා. Miss ගාණ වැඩි වුණාම program එක නවත්තලා ආයෙත් පටන් ගන්නවා.",
        responsibilities: [
          "අලුත් shop එකකට පටන් ගන්න වෙලාව දෙන්න",
          "සම්පූර්ණයෙන්ම හිරවෙච්ච shop එකක් restart කරන්න",
          "Busy වෙලා හරි බලාගෙන හරි විතරක් ඉන්න shop එකකට අත තියන්න එපා",
        ],
        inputs: ["Liveness checks වලට එන උත්තර"],
        outputs: ["Restarts"],
        technologies: ["Kubernetes", "systemd", "A cloud’s auto-scaling group"],
        examples: ["ඇහැරිලාද?", "මම restart කරන්නම්!"],
        advantages: ["රෑට කාවවත් ඇහැරවන්නේ නැතුව හිරවෙච්ච program එකක් හදනවා"],
        limitations: ["Shops ඔක්කොම බෙදාගන්න දෙයක් හදන්න බැහැ", "වැරදි ප්‍රශ්නය ඇහුවොත් තත්ත්වේ තව නරක කරනවා"],
      },
      talksTo: ["Shop 1", "Shop 2"],
    },
    db: {
      name: "Orders DB",
      kind: "Database",
      beginner: {
        summary: "හැමෝම බලාගෙන ඉන්න bus එක. ඒක පරක්කු නම්, ඒක ළමයින්ගේ වැරැද්දක් නෙවෙයි.",
        analogy: "පන්තියම වතුර බොන එකම tap එක වගේ.",
        jobs: ["හැම order එකක්ම ලියනවා"],
      },
      advanced: {
        summary: "Shops දෙකම බෙදාගන්න දෙයක්. Checks වලින් මේක ගැන ඇහුවොත්, දෙකම එකට fail වෙනවා.",
        howItWorks:
          "Shops දෙකම orders save කරන්නේ මෙතන. ඒක ඕනේ ගන්න වෙලාවට, raincoat එකක් පෙන්නන්න නෙවෙයි. ඉතින් මේක නැවතුණත් shops වලට වැඩෙන් කොටසක් කරන්න පුළුවන්.",
        responsibilities: ["Orders තියාගන්න", "තමන්ගේම health check එකක් තියාගන්න"],
        inputs: ["Shops දෙකෙන් එන orders"],
        outputs: ["Save කරපු හැම order එකකටම හරි කියන එක"],
        technologies: ["PostgreSQL", "MySQL", "A managed cloud database"],
        examples: ["නැවතුණා ✗"],
        advantages: ["Orders ඔක්කොම තියෙන එකම තැන"],
        limitations: ["මේක නැති වුණාම කිසිම shop එකකට මුකුත් විකුණන්න බැහැ"],
      },
      talksTo: ["Shop 1", "Shop 2"],
    },
  },
  badges: {
    "stuck-dots": "හිරවෙලා…",
    "no-answer": "උත්තරයක් නැහැ ✗",
    "are-you-okay": "ඔයා හොඳින්ද?",
    "im-okay": "මම හොඳින් ✓",
    "break-shop1": "Shop 1ට විවේකයක්",
    bought: "ගත්තා ✓",
    "error-page": "error page එකක් ✗",
    "what-raincoat": "raincoat කියන්නේ?",
    "25-euros": "euros 25යි ✓",
    "cant-read": "prices කියවන්න බැහැ ✗",
    "are-you-awake": "ඇහැරිලාද?",
    "are-you-ready": "ලෑස්තිද?",
    "awake-not-ready": "ඇහැරිලා, ලෑස්ති නැහැ",
    ready: "ලෑස්තියි ✓",
    stuck: "හිරවෙලා ✗",
    "restart-you": "මම restart කරන්නම්!",
    "short-pause": "පොඩි විවේකයක්…",
    "one-miss-out": "එක miss එකයි: out! ✗",
    "all-of-them": "ඔක්කොම මටද? හති!",
    "only-sneezed": "කිඹුහුමක් විතරයි!",
    "one-miss-wait": "එකයි… තව ඉන්නම්",
    "here-i-am": "මෙන්න මම ✓",
    stopped: "නැවතුණා ✗",
    "three-misses": "miss තුනයි: out",
    "no-db": "Orders DB එක නැහැ ✗",
    "shop-closed": "shop එක වහලා ✗",
    "buy-later": "25යි, ගන්නේ පස්සේ ✓",
    "what-raincot": "raincot කියන්නේ?",
    "dont-know": "ඒක දන්නේ නැහැ ✗",
    "nobody-left": "කවුරුත් නැහැ: වහලා ✗",
    "all-ill": "ඔක්කොම අසනීපද? බොරු",
    "mia-look": "Mia, පොඩ්ඩක් බලන්න!",
    everybody: "හැමෝම එකපාර!",
    "40-before": "ඔයාට කලින් 40ක්…",
    "no-answer-out": "උත්තර නැහැ: out ✗",
    "80-in-line": "queue එකේ 80ක් ✗",
    "still-waiting": "තාම බලාගෙන… ✗",
    "okay-busy": "හොඳින්, busy විතරයි ✓",
    "20-in-line": "queue එකේ 20යි, ඇති ✓",
    "both-okay": "දෙන්නම හොඳින් ✓",
    "3-errors": "Shop 1 errors 3ක්!",
    "having-break": "විවේක ගන්නවා…",
    "who-least": "අඩුම වැඩ කාටද?",
    "one-moment": "පොඩ්ඩක් ඉන්න…",
    "error-next": "error! ඊළඟ! Error! ✗",
    "so-quick": "Shop 1 හරි ඉක්මන්!",
    "error-slowly": "error… හෙමින්…",
    "kais-order": "Kai ගේ order එක…",
    "switched-off": "off කළා ✗",
    "shop1-hello": "Shop 1? Hello?",
    "no-new": "අලුත් අය එපා, please",
    "to-shop2": "එහෙනම් Shop 2ට",
    "all-done": "ඔක්කොම ඉවරයි, bye!",
    "new-ready": "අලුත්, ලෑස්තියි ✓",
  },
  glossary: {
    "health-check": {
      term: "Health check",
      definition: "Server එකකට වැඩ කරන්න පුළුවන්ද කියලා දැනගන්න දිගටම අහන පොඩි ප්‍රශ්නයක්.",
    },
    "health-endpoint": {
      term: "Health endpoint",
      definition: "Server එකක් health checks වලට උත්තර දෙන address එක, /health වගේ.",
    },
    "load-balancer": {
      term: "Load balancer",
      definition: "Copies කීපෙකට ඉස්සරහින් ඉඳන්, හැම request එකක්ම එකකට දෙන කොටසක්.",
    },
    liveness: {
      term: "Liveness",
      definition: "Program එක ඉන්නවද, උත්තර දෙනවද? නැත්නම් restart එකකින් හරි යන්න පුළුවන්.",
    },
    "local-health-check": {
      term: "Local health check",
      definition: "Disk එක වගේ, එක server එකකට විතරක් අයිති දේවල් බලන check එකක්.",
    },
    dependency: {
      term: "Dependency",
      definition: "Service එකකට වැඩ කරන්න ඕනේ වෙන දෙයක්, database එකක් වගේ.",
    },
    readiness: {
      term: "Readiness",
      definition: "Server එකට දැන් requests ගන්න පුළුවන්ද? බැරි නම් ටික වෙලාවකට අතාරිනවා.",
    },
    "startup-probe": {
      term: "Startup probe",
      definition: "අනිත් checks පටන් ගන්න කලින්, program එකකට පටන් ගන්න වෙලාව දෙන check එකක්.",
    },
    interval: {
      term: "Interval",
      definition: "එක check එකක ඉඳන් ඊළඟ එකට තියෙන වෙලාව.",
    },
    timeout: {
      term: "Timeout",
      definition: "Miss එකක් විදිහට ගණන් කරන්න කලින්, උත්තරයක් එනකම් ඉන්න වෙලාව.",
    },
    "failure-threshold": {
      term: "Failure threshold",
      definition: "මොකක්හරි කරන්න කලින් එක දිගට කී පාරක් miss වෙන්න ඕනේද කියන ගාණ.",
    },
    "false-alarm": {
      term: "False alarm",
      definition: "කැඩිලා කියලා check එක කියනවා, ඒත් කැඩිලා නැහැ. False positive කියලත් කියනවා.",
    },
    "deep-check": {
      term: "Deep check",
      definition: "Server එකට ඕනේ අනිත් කොටස් ගෙනුත් අහන check එකක්, database එක වගේ.",
    },
    "cascading-failure": {
      term: "Cascading failure",
      definition: "එක fail එකකින් ඊළඟ එක වෙලා, අන්තිමට මුලදීට වඩා හුඟක් දේවල් නැවතෙන එක.",
    },
    "fail-open": {
      term: "Fail open",
      definition: "Check එක විශ්වාස කරන්න බැරි නම්, ඔක්කොටම යන්න දෙන එක.",
    },
    "fail-closed": {
      term: "Fail closed",
      definition: "Check එක විශ්වාස කරන්න බැරි නම්, කාටවත් යන්න නොදෙන එක.",
    },
    overload: {
      term: "Overload",
      definition: "Server එකකට ඒ වෙලාවේ කරන්න පුළුවන් ගාණට වඩා වැඩ එන එක.",
    },
    "load-shedding": {
      term: "Load shedding",
      definition: "අනිත් අයට වෙලාවට උත්තර දෙන්න, requests සමහරකට එවෙලේම බැහැ කියන එක.",
    },
    "active-health-check": {
      term: "Active health check",
      definition: "Customer කෙනෙක් නැති වෙලාවකත්, ඕනකමින්ම server එකකින් අහන එක.",
    },
    "passive-health-check": {
      term: "Passive health check",
      definition: "ඇත්ත requests යන විදිහ බලලා, ඒකෙන් තීරණය කරන එක.",
    },
    "anomaly-detection": {
      term: "Anomaly detection",
      definition: "Servers එකිනෙකට සංසන්දනය කරලා, අමුතු විදිහට හැසිරෙන එක හොයන එක.",
    },
    "least-requests": {
      term: "Least requests",
      definition: "ඉවර නොකරපු requests අඩුම server එකට ඊළඟ request එක යවන එක.",
    },
    "black-hole": {
      term: "Black hole",
      definition: "හරි ඉක්මනට fail වෙන නිසා, තව තවත් requests ඇදගන්න කැඩිච්ච server එකක්.",
    },
    deployment: {
      term: "Deployment",
      definition: "Program එකක අලුත් version එකක් servers වලට දාන එක.",
    },
    "connection-draining": {
      term: "Connection draining",
      definition: "Server එකට අලුත් මුකුත් නොයවා, පටන් ගත්ත ඒවා ඉවර කරන්න දෙන එක.",
    },
    "graceful-shutdown": {
      term: "Graceful shutdown",
      definition: "වැඩක්වත් නැති නොවෙන විදිහට නවත්තන එක: මුලින් ඉවර කරලා, ඊට පස්සේ නවතින්න.",
    },
  },
};
