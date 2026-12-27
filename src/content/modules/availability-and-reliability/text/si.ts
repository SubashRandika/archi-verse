import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Availability and Reliability module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms
 * and the parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/availability-and-reliability.md (approved 2026-12-27).
 */
export const si: LocaleText = {
  chapters: {
    "what-the-words-mean": "වචන වල තේරුම",
    "making-a-promise": "පොරොන්දුවක් දෙන එක",
    "changing-the-number": "ගාණ වෙනස් කරන එක",
  },
  scenarios: {
    "same-outage": {
      title: "එකම outage එක, වෙන වෙලාවක",
      summary: "රෑ විනාඩි විස්සකුයි, උදේ සෙනඟ වැඩි වෙලාවේ විනාඩි විස්සකුයි.",
    },
    "budget-runs-out": {
      title: "Budget එක ඉවර වෙනවා",
      summary: "අලුත් version එකක වැරැද්දක් තියෙනවා. ඒකට කීයක් යනවද?",
    },
  },
  steps: siSteps,
  messages: {
    order: "Rye bread එකක් දෙන්න",
    ordered: "Order කළා!",
    "rye-bread": "මෙන්න ඔයාගේ rye bread එක",
    "white-bread": "මෙන්න ඔයාගේ… සුදු පාන්",
    "order-cake": "Birthday cake එකක් දෙන්න",
    cake: "මෙන්න ඔයාගේ birthday cake එක",
    "pay-later": "Order කළා, ගෙවන්නේ counter එකේ",
    error: "Sorry, මොකක්හරි වැරදුණා",
    photo: "Cake එකේ photo එකක් දෙන්න",
    "no-photo": "දැන් photo එකක් නැහැ",
    charge: "පාන් එකකට සල්ලි ගන්න",
    paid: "ගෙව්වා",
    "cant-charge": "මට දැන් සල්ලි ගන්න බැහැ",
    "save-order": "මේ order එක ලියාගන්න",
    saved: "ලියාගත්තා",
    "are-you-open": "ඇරලාද?",
    "yes-open": "ඔව්, ඇරලා",
    "went-well": "මේ order එක හරි ගියා",
    "went-wrong": "මේ order එක වැරදුණා",
    "too-slow": "මේ order එකට තත්පර 4ක් ගියා",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Client",
      beginner: {
        summary: "Counter එකේ ඉන්න ළමයා. Bag එකේ තියෙන්නේ හරි පාන් එකද? වැදගත් ඒක තමයි.",
        analogy: "ගෙදර යන්න කලින් bag එක ඇතුළ බලන කෙනෙක් වගේ.",
        jobs: ["Kai ගේ order එක යවනවා", "Kai ට ඇත්තටම ලැබෙන දේ පෙන්නනවා"],
      },
      advanced: {
        summary:
          "Kai ගේ phone එකේ තියෙන shop එකේ page එක. හොඳද නරකද කියලා තීරණය වෙන්නේ මෙතන, server එකේ නෙවෙයි.",
        howItWorks:
          "Order එක Front door එකට යවලා, එන උත්තරේ පෙන්නනවා. Server එක මොනවා හිතුවත්, වැරදි උත්තරයක්, පරක්කු උත්තරයක්, උත්තරයක් නැති එක, මේ ඔක්කොම Kai ට නරකයි.",
        responsibilities: [
          "Order number එකත් එක්ක order එක යවන්න",
          "හරි ගියාද නැද්ද කියලා පැහැදිලිව පෙන්නන්න",
        ],
        inputs: ["Kai ගේ taps", "Bakery එකෙන් එන උත්තර"],
        outputs: ["Front door එකට orders"],
        technologies: ["HTML, CSS and JavaScript"],
        examples: ["සුදු පාන්?! ✗", "order කළා ✓"],
        advantages: ["මිනිස්සුන්ට දැනෙන දේට ළඟම තැන"],
        limitations: ["එයාගේ network එක bakery එකටත් වඩා නරක වෙන්න පුළුවන්"],
      },
      talksTo: ["Front door"],
    },
    door: {
      name: "Front door",
      kind: "Load balancer",
      beginner: {
        summary: "ටිං ගාන දොර! එන හැමෝවමත්, එයාලා ආපහු යන්නේ කොහොමද කියලත් දකිනවා.",
        analogy: "කඩේට ගියේ කවුද කියලා හැමදාම දන්න අල්ලපු ගෙදර කෙනෙක් වගේ.",
        jobs: ["හැම order එකක්ම ඇතුළට ගන්නවා", "ඒකට මොකද වුණේ කියලා Scoreboard එකට කියනවා"],
      },
      advanced: {
        summary:
          "හැම order එකක්ම යන්නේ මෙතනින්, ඉතින් හොඳ නරක උත්තර ගණන් කරන්න හොඳ තැනක්. මෙතනට එන අතරේ නැති වෙච්ච orders නම් පේන්නේ නැහැ.",
        howItWorks:
          "හැම order එකක්ම ඇතුළට යවලා, එන උත්තරේ status එකයි ගිය වෙලාවයි ලියාගන්නවා. ඒක Scoreboard එකට යවනවා. පාන් එක හරි එකද කියලා මෙතනට පේන්නේ නැහැ: ඒක පිටිපස්සේ කවුරුහරි බලන්න ඕනේ.",
        responsibilities: ["හැම order එකක්ම යවන්න", "හැම උත්තරේකම status එකයි වෙලාවයි කියන්න"],
        inputs: ["Browsers වලින් එන orders", "Order service එකෙන් එන උත්තර"],
        outputs: ["Order service එකට orders", "හැම order එකකටම Scoreboard එකට පේළියක්"],
        technologies: ["NGINX", "HAProxy", "A cloud load balancer"],
        examples: ["මම ඇරලා ✓", "cake photos: 99%"],
        advantages: ["වැරැද්ද කාගෙන් වුණත් හැම order එකක්ම ගණන් කරනවා"],
        limitations: ["කවදාවත් ආවේ නැති දේ පේන්නේ නැහැ", "දොර ඇරලා කියලා පාන් අලුත් වෙන්නේ නැහැ"],
      },
      talksTo: ["Kai’s page", "Scoreboard", "Order service"],
    },
    board: {
      name: "Scoreboard",
      kind: "Monitoring",
      beginner: {
        summary: "බිත්තියේ තියෙන board එක. හරි පාන් අරන් ගෙදර ගිය හැම ළමයෙක්ටම ඉරක් ගහනවා.",
        analogy: "Match එකක ලකුණු හැමෝටම පෙන්නන board එක වගේ.",
        jobs: ["හොඳ ordersයි, ඔක්කොම ordersයි ගණන් කරනවා", "තව වැරදි කීයක් ඉතුරුද කියලා පෙන්නනවා"],
      },
      advanced: {
        summary:
          "හොඳ ordersයි ඔක්කොම ordersයි ගණන් කරලා, goal එකත් එක්ක බලලා, error budget එකෙන් කීයක් ඉතුරුද කියලා පෙන්නනවා.",
        howItWorks:
          "අන්තිම දවස් 30ට ආපු reports එකතු කරනවා. හොඳ orders ගාණ ඔක්කොම orders ගාණෙන් බෙදුවම SLI එක. ඒ ළඟින් goal එක, ඒ කියන්නේ SLO එක. Goal එකයි 100%යි අතර ඉතුරු වෙන එක තමයි budget එක.",
        responsibilities: [
          "SLI එක දිගටම හදන්න",
          "ඒක SLO එකත් එක්ක බලන්න",
          "Budget එක වේගෙන් ඉවර වෙනවා නම් කාටහරි කතා කරන්න",
        ],
        inputs: ["Front door එකෙන් එන reports", "Team එක තෝරපු goal එක"],
        outputs: ["SLI එක", "Error budget එකේ ඉතුරු ගාණ", "Alarms"],
        technologies: ["Prometheus", "Grafana", "A cloud’s monitoring service"],
        examples: ["හොඳ orders: 70%", "වැරදි 800ක් ඉතුරුයි"],
        advantages: ["හැමෝටම කතා කරන්න පුළුවන් එක ගාණක්"],
        limitations: ["හොඳයි කියන්නේ මොකක්ද කියන නීතිය තරමටම විතරයි හොඳ"],
      },
      talksTo: ["Front door"],
    },
    orders: {
      name: "Order service",
      kind: "Backend service",
      beginner: {
        summary: "ඔක්කොම එකතු කරලා හදන baker.",
        analogy: "පිටියි, වතුරයි, oven එකයි ඕනේ වෙන උයන කෙනෙක් වගේ.",
        jobs: ["Order එක ගන්නවා", "සල්ලි ඉල්ලලා, order එක ලියනවා"],
      },
      advanced: {
        summary: "Orders DB එකයි, ගෙවන්න විදිහකුයි ඕනේ. නැතුවම බැරි හැම දෙයක් නිසාම තමන්ගේ ගාණ අඩු වෙනවා.",
        howItWorks:
          "හැම order එකකටම Payment service එකෙන් සල්ලි ඉල්ලලා, order එක Orders DB එකේ save කරනවා. ගෙවන්න දෙවෙනි විදිහක් තියෙනවා නම්, payment එකක් fail වුණා කියලා order එක නවත්තන්න ඕනේ නැහැ.",
        responsibilities: [
          "හරි උත්තරේ, වෙලාවට දෙන්න",
          "පුළුවන් තැන් වල fails වලට වෙන විදිහක් හොයන්න",
          "අන්තිම හොඳ version එකට ඉක්මනට ආපහු යන්න",
        ],
        inputs: ["Front door එකෙන් එන orders"],
        outputs: ["Kai ට උත්තර", "Payments", "Save කරපු orders"],
        technologies: ["Node.js", "Containers"],
        examples: ["counter එකේ ගෙවන්නත්", "ඊයේ එකට ආපහු"],
        advantages: ["Order එකකට ඇත්තටම ඕනේ මොනවද කියලා තමන්ම තීරණය කරනවා"],
        limitations: ["නැතුවම බැරි කොටස් වලට වඩා හොඳ වෙන්න බැහැ"],
      },
      talksTo: ["Front door", "Payment service", "Orders DB"],
    },
    pay: {
      name: "Payment service",
      kind: "Other company",
      beginner: {
        summary: "Card එකෙන් ගෙවන machine එක. Bakery එකට ඒක හදන්න බැහැ.",
        analogy: "ඉල්ලගත්ත toy එකක් වගේ. කැඩුණොත් අයිතිකාරයට කියන්න වෙනවා.",
        jobs: ["පාන් වලට සල්ලි ගන්නවා"],
      },
      advanced: {
        summary:
          "වෙන company එකක එකක්, ඒකට තමන්ගේම SLA එකක් තියෙනවා. කාගේ වැරැද්දද කියලා customers ලාට වැඩක් නැහැ.",
        howItWorks:
          "Order service එක internet එකෙන් මේකට කතා කරනවා. මේක නැවතුණොත් කරන්න තියෙන්නේ ඉන්න එක, ආයෙත් try කරන එක, නැත්නම් ගෙවන්න වෙන විදිහක් තියාගන්න එක. SLA එකෙන් සල්ලි ටිකක් ආපහු ලැබෙයි, customers ලා නම් ලැබෙන්නේ නැහැ.",
        responsibilities: ["හැම payment එකක්ම එක පාරක් විතරක් ගන්න", "බැරි නම් පැහැදිලිව කියන්න"],
        inputs: ["Order service එකෙන් එන payments"],
        outputs: ["ගෙව්වා, නැත්නම් නැහැ"],
        technologies: ["A payment provider’s API over HTTPS"],
        examples: ["සල්ලි ගන්න බැහැ ✗", "දැන් බැහැ ✗"],
        advantages: ["තමන්ම හදලා බලාගන්න ඕනේ නැහැ"],
        limitations: ["වෙන විදිහක් නැත්නම්, මේකේ නරක දවස් ඔයාගෙත් නරක දවස්"],
      },
      talksTo: ["Order service"],
    },
    db: {
      name: "Orders DB",
      kind: "Database",
      beginner: {
        summary: "Orders ඔක්කොම තියෙන ලොකු පොත.",
        analogy: "ගෙදර තියෙන්නේ එකයි කියන පොතක් වගේ. ඒක නැත්නම් හැමෝටම ඉන්න වෙනවා.",
        jobs: ["හැම order එකක්ම තියාගන්නවා"],
      },
      advanced: {
        summary:
          "මේක නැතුව කාටවත් order කරන්න බැහැ. ඉතින් හැම පේළියකම මේක තියෙනවා, තව එකක් තියාගන්න වටිනම තැනත් මේක.",
        howItWorks:
          "Order service එක හරි කියන්න කලින් හැම order එකක්ම මෙතන save කරනවා. ඒකට වෙන විදිහක් නැහැ, ඉතින් මේක hard dependency එකක්.",
        responsibilities: ["Orders ආරක්ෂා කරන්න", "හැම order එකකටම ඉන්න"],
        inputs: ["Save කරන්න එන orders"],
        outputs: ["Save කරපු හැම order එකකටම හරි කියන එක"],
        technologies: ["PostgreSQL", "MySQL", "A managed cloud database"],
        examples: ["99%", "තව එකක් ඕනේ"],
        advantages: ["Orders ඔක්කොම තියෙන එකම තැන"],
        limitations: ["මේක නැවතුණොත් හැම order එකක්ම fail වෙනවා"],
      },
      talksTo: ["Order service"],
    },
  },
  badges: {
    "here-you-are": "මෙන්න ගන්න! ✓",
    "white-bread": "සුදු පාන්?! ✗",
    "answered-100": "උත්තර දුන්නා: 100%",
    "right-95": "හරි පාන්: 95%",
    "rye-bread": "rye bread ✓",
    "two-nines": "99%: පැය 7යි",
    "three-nines": "99.9%: විනාඩි 43යි",
    "four-nines": "99.99%: විනාඩි 4යි",
    stopped: "නැවතුණා ✗",
    "how-long": "වහලාද? කොච්චර?",
    "back-10": "විනාඩි 10න් ආවා ✓",
    "this-month": "මේ මාසේ: 99.98%",
    "im-open": "මම ඇරලා ✓",
    "open-100": "ඇරලා: 100%",
    "cant-take-money": "සල්ලි ගන්න බැහැ ✗",
    "order-failed": "order එක fail ✗",
    "good-70": "හොඳ orders: 70%",
    "good-quick-53": "හොඳයි, ඉක්මන්: 53%",
    "works-again": "ආයෙත් වැඩ ✓",
    ordered: "order කළා ✓",
    "our-goal": "අපේ goal එක: 99.9%",
    "our-promise": "පොරොන්දුව: 99.5%",
    "some-fail": "orders ටිකක් fail…",
    "under-goal": "99.7%: goal එකට අඩුයි",
    repaired: "හැදුවා ✓",
    "1000-left": "වැරදි 1,000ක් ඉතුරුයි",
    "new-cakes": "අලුත්: birthday cakes!",
    "try-again": "ආයෙත් try කරන්න",
    "800-left": "වැරදි 800ක් ඉතුරුයි",
    "got-cake": "birthday cake ✓",
    "99": "99%",
    "together-97": "එකට: 97%",
    "not-now": "දැන් බැහැ ✗",
    "or-counter": "counter එකේ ගෙවන්නත්",
    "ordered-later": "ගෙවන්නේ පස්සේ ✓",
    "together-98": "එකට: 98%",
    "60-gone": "විනාඩි 60ක් ගියා",
    elsewhere: "වෙන තැනකට යනවා ✗",
    "to-yesterday": "ඊයේ එකට ආපහු",
    "stopped-again": "ආයෙත් නැවතුණා ✗",
    "10-gone": "විනාඩි 10ක් ගියා",
    "four-for-all": "ඔක්කොටම 99.99%ද?",
    "a-spare": "තව එකක් ඕනේ",
    "at-night-too": "රෑටත් කෙනෙක් ඕනේ",
    "no-signal": "signal නැහැ…",
    "orders-9995": "orders: 99.95%",
    "photos-99": "cake photos: 99%",
    asleep: "zzz…",
    "clock-986": "ඔරලෝසුවෙන්: 98.6%",
    "orders-998": "orders වලින්: 99.8%",
    "everybody-here": "හැමෝම ඇවිත්!",
    "no-rolls": "අද පාන් නැහැ ✗",
    "orders-926": "orders වලින්: 92.6%",
    "version-all": "හැමෝටම අලුත් එක!",
    "budget-0": "budget: ඉතුරු 0යි ✗",
    "only-repairs": "දැන් හදන එක විතරයි",
    "version-1-in-10": "10න් 1කට අලුත් එක",
    "too-fast": "වේගෙ වැඩියි!",
    "back-to-yesterday": "ඊයේ එකට ආවා ✓",
    "993-left": "වැරදි 993ක් ඉතුරුයි",
  },
  glossary: {
    availability: {
      term: "Availability",
      definition: "කාටහරි ඕනේ වෙලාවට වැඩේ කරන්නේ මුළු කාලෙන් කොච්චරක්ද කියන එක, percent වලින්.",
    },
    reliability: {
      term: "Reliability",
      definition: "ඕනේ වෙන හැම වෙලේම, කාලයක් තිස්සේ, හරි දේ කරන එක.",
    },
    nines: {
      term: "Nines",
      definition: "Percentage එකේ නවය කීයක් තියෙනවද කියන එක. 99.9% කියන්නේ three nines.",
    },
    downtime: {
      term: "Downtime",
      definition: "වැඩ කරන්නේ නැති, නැත්නම් පාවිච්චි කරන්න බැරි වෙලාව.",
    },
    uptime: {
      term: "Uptime",
      definition: "වැඩ කරන වෙලාව. ගොඩක් වෙලාවට කියන්නේ percent වලින්.",
    },
    sli: {
      term: "SLI (service level indicator)",
      definition: "Service එක දැන් කොච්චර හොඳද කියලා කියන, මැනපු ගාණක්.",
    },
    "uptime-check": {
      term: "Uptime check",
      definition: "Page එකක් තියෙනවද කියලා දිගටම අහන එක. Orders වැඩද කියලා ඒකෙන් පේන්නේ නැහැ.",
    },
    slo: {
      term: "SLO (service level objective)",
      definition: "SLI එකකට team එකේ goal එක, දවස් 30කට හොඳ orders 99.9%ක් වගේ.",
    },
    sla: {
      term: "SLA (service level agreement)",
      definition: "Customers ලා එක්ක තියෙන contract එකක්. පොරොන්දුව කැඩුණොත් වෙන දේ කියනවා.",
    },
    "service-credit": {
      term: "Service credit",
      definition: "පොරොන්දුවක් කැඩුණම bill එකෙන් ආපහු ලැබෙන කොටසක්.",
    },
    "error-budget": {
      term: "Error budget",
      definition: "Goal එක කැඩෙන්නේ නැතුව වරදින්න පුළුවන් ගාණ: 100%න් SLO එක අඩු කරපු එක.",
    },
    "burn-rate": {
      term: "Burn rate",
      definition: "Error budget එක ඉවර වෙන වේගෙ. 1ක් නම්, හරියටම කාලෙ ඉවර වෙනකම් ඇති.",
    },
    "hard-dependency": {
      term: "Hard dependency",
      definition: "නැතුවම බැරි කොටසක්. ඒක fail වුණොත් ඔයත් fail.",
    },
    "soft-dependency": {
      term: "Soft dependency",
      definition: "Fail වුණත් ඔයාගේ program එකට වෙන විදිහක් තියෙන කොටසක්.",
    },
    "independent-failures": {
      term: "Independent failures",
      definition: "එකම හේතුවක් නැති fails. එකක් වුණා කියලා අනිත් එක වෙන්නේ නැහැ.",
    },
    mtbf: {
      term: "MTBF (mean time between failures)",
      definition: "Fail වෙන්න කලින් සාමාන්‍යයෙන් කොච්චර කල් දුවනවද කියන එක.",
    },
    mttr: {
      term: "MTTR (mean time to recover)",
      definition: "Fail වුණාම ආයෙත් වැඩ කරන්න සාමාන්‍යයෙන් කොච්චර වෙලා යනවද කියන එක.",
    },
    rollback: {
      term: "Rollback",
      definition: "වැඩ කරපු අන්තිම version එකට ආපහු යන එක.",
    },
    "diminishing-returns": {
      term: "Diminishing returns",
      definition: "හැම පියවරකටම කලින් එකට වඩා වියදම වැඩියි, ලැබෙන දේ අඩුයි.",
    },
    "request-based-sli": {
      term: "Request-based SLI",
      definition: "ඔක්කොම requests වලින් කීයක් හරි ගියාද කියලා ගණන් කරනවා.",
    },
    "time-based-sli": {
      term: "Time-based SLI",
      definition: "ඔක්කොම විනාඩි වලින් කීයක් වැඩ කළාද කියලා ගණන් කරනවා.",
    },
    "peak-load": {
      term: "Peak load",
      definition: "වැඩිම requests ගාණක් එන වෙලාව.",
    },
    "error-budget-policy": {
      term: "Error budget policy",
      definition: "Error budget එක ඉවර වුණාම කරන්නේ මොකක්ද කියලා team එක කතා වෙලා තියෙන දේ.",
    },
    "release-freeze": {
      term: "Release freeze",
      definition: "අලුත් මුකුත් එළියට යන්නේ නැති, වැදගත් repairs විතරක් යන කාලයක්.",
    },
    "canary-release": {
      term: "Canary release",
      definition: "අලුත් version එක මුලින් ටික දෙනෙක්ට යනවා, වැඩ නම් විතරක් හැමෝටම.",
    },
  },
};
