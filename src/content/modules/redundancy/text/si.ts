import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Redundancy module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and the parts'
 * names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/redundancy.md (approved 2026-12-27).
 */
export const si: LocaleText = {
  chapters: {
    "how-many-spares": "Spares කීයක් ඕනේද?",
    "two-notebooks": "පොත් දෙකක්",
    "spares-you-can-trust": "විශ්වාස කරන්න පුළුවන් spares",
  },
  scenarios: {
    "copied-mistake": {
      title: "Copy වෙච්ච වැරදීම",
      summary: "කවුරුහරි orders ඔක්කොම මකනවා, copy එකත් ඒවා මකනවා.",
    },
    "stopped-notebook": {
      title: "නැවතිච්ච පොත",
      summary: "සති තුනකට කලින් copy එක ලියන එක නවත්තලා, කවුරුත් දැකලා නැහැ.",
    },
  },
  steps: siSteps,
  messages: {
    order: "Kettle එකක් දෙන්න",
    ordered: "Order කළා!",
    "error-page": "Sorry, shop එක වැඩ නැහැ",
    "where-order": "මගේ order එක කෝ?",
    "order-6": "ඔන්න order 6: cup එකක්",
    "order-7": "ඔන්න order 7: kettle එකක්",
    "not-found": "එහෙම order එකක් අපි දන්නේ නැහැ",
    "please-start": "දැන් ඔයාගේ වාරේ, පටන් ගන්න",
    "read-prices": "හැම දෙයක්ම කීයද?",
    prices: "Prices ඔක්කොම",
    "save-order": "මේ order එක ලියාගන්න",
    saved: "ලියාගත්තා",
    "read-order": "Kai ගේ orders මොනවද?",
    "no-rows": "එකක්වත් නැහැ",
    "in-charge": "ඔයා copy එකක් විතරද?",
    "i-am": "නැහැ, වැඩේ බාර මට",
    "pass-on": "අලුත් එකක්: ඔයත් ලියාගන්න",
    "copy-has-it": "මමත් ලියාගත්තා",
    "take-charge": "දැන් වැඩේ බාර ඔයාට",
    "delete-all": "Orders ඔක්කොම මකන්න",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Client",
      beginner: {
        summary: "Match එක බලන කෙනා. Substitutes ලා හොඳ නම්, මෙතන කාටවත් මුකුත් දැනෙන්නේ නැහැ.",
        analogy: "නාට්‍යයක් බලන කෙනෙක් වගේ: දකින්නේ නාට්‍යය දිගටම යනවා කියලා විතරයි.",
        jobs: ["Kai ට shop එක පෙන්නනවා", "Kai ගේ order එක යවනවා"],
      },
      advanced: {
        summary:
          "Browser එකේ පේන shop එකේ page එක. Spare එක වෙලාවට ආවද කියලා පේන්නේ මෙතනින්. අංකයක් තියෙනවා නම් order එකක් ආයෙත් යවන්නත් පුළුවන්.",
        howItWorks:
          "හැම request එකක්ම Front door එකට යවලා, ටික වෙලාවක් ඉඳලා, උත්තරේ හරි error එකක් හරි පෙන්නනවා. උත්තර දුන්නේ මොන copy එකද කියලා කවදාවත් දැනගන්නේ නැහැ.",
        responsibilities: ["Order number එකත් එක්ක order එක යවන්න", "ටික වෙලාවකින් අතෑරලා, ඒක කියන්න"],
        inputs: ["Kai ඔබන දේවල්", "Shop එකෙන් එන උත්තර"],
        outputs: ["Front door එකට යන requests"],
        technologies: ["HTML, CSS and JavaScript"],
        examples: ["තාම බලාගෙන… ✗", "order කළා ✓"],
        advantages: ["Copies කීයක් තියෙනවද කියලා දැනගන්න ඕනේ නැහැ"],
        limitations: ["උත්තරයක් ආවේ නැත්නම්, order එක ගියාද කියලා කියන්න බැහැ"],
      },
      talksTo: ["Front door"],
    },
    door: {
      name: "Front door",
      kind: "Load balancer",
      beginner: {
        summary: "Coach. සෙල්ලම් කරන්නේ කවුද කියලා කියනවා, ඊළඟ කෙනාට කතා කරනවා.",
        analogy: "හැම ළමයෙක්ම හිස් පුටුවක් තියෙන මේසෙකට යවන teacher කෙනෙක් වගේ.",
        jobs: ["හැම order එකක්ම එක shop එකකට දෙනවා", "ඕනේ වුණාම spare එකට කතා කරනවා"],
      },
      advanced: {
        summary:
          "වැඩ කරන shops වලට requests දෙනවා, වැඩ නොකරන එක අතාරිනවා. මේකටත් වෙන තැනක spare එකක් ඕනේ.",
        howItWorks:
          "Shops ඔක්කොම දන්නවා, මාරුවෙන් මාරුවට දෙනවා. එකක් උත්තර දෙන එක නැවැත්තුවාම, ඒකේ කොටස අනිත් ඒවාට බෙදනවා.",
        responsibilities: [
          "Requests බෙදන්න",
          "නැවතිච්ච shop එකක් අතාරින්න",
          "වැඩේ බාරගන්න spare එකට requests යවන්න",
        ],
        inputs: ["Browsers වලින් එන requests", "Shops හොඳින්ද කියන ආරංචි"],
        outputs: ["හැම request එකක්ම, එක shop එකකට"],
        technologies: ["NGINX", "HAProxy", "A cloud load balancer"],
        examples: ["සෙනඟ: තත්පරේට 70යි", "Shop 3, ඔයාගේ වාරේ!"],
        advantages: ["Copies ඔක්කොම වැඩ කරනවා නම්, එකක් නැවතුණාම මුකුත් පටන් ගන්න ඕනේ නැහැ"],
        limitations: ["තියෙන්නේ එකක් විතරක් නම්, ඒකත් එක්ක ඔක්කොම නවතිනවා"],
      },
      talksTo: ["Kai’s page", "Shop 1", "Shop 2", "Shop 3"],
    },
    shop1: {
      name: "Shop 1",
      kind: "Web server",
      beginner: {
        summary: "Player කෙනෙක්. මේ කතාවේ හැමදාම බඩේ අමාරුව හැදෙන කෙනා.",
        analogy: "කුස්සියක ඉන්න cooks ලා තුන්දෙනාගෙන් පළවෙනි කෙනා වගේ.",
        jobs: ["හොඳින් ඉන්නකම් orders ගන්නවා"],
      },
      advanced: {
        summary:
          "Shop එකේ server එකේ copy එකක්. Orders තමන් ළඟ තියාගන්නේ නැහැ, ඉතින් ඒක නැතුවත් අනිත් ඒවාට දිගටම යන්න පුළුවන්.",
        howItWorks:
          "Requests වලින් තමන්ගේ කොටස අරගෙන, හැම order එකක්ම Orders DB එකේ save කරනවා. නැවතුණාම නැති වෙන්නේ එවෙලේ කර කර හිටපු දේ විතරයි.",
        responsibilities: ["Requests වලින් තමන්ගේ කොටස කරන්න", "තමන් ළඟ මුකුත් තියාගන්න එපා"],
        inputs: ["Front door එකෙන් එන requests"],
        outputs: ["Kai ට උත්තර", "Orders DB එකට orders"],
        technologies: ["Node.js", "Containers"],
        examples: ["තත්පරේට 50ක් පුළුවන්", "උතුරේ"],
        advantages: ["මුකුත් මතක තියාගන්නේ නැති නිසා, මාරු කරන්න ලේසියි"],
        limitations: ["තත්පරේකට කරන්න පුළුවන් ගාණක් තියෙනවා"],
      },
      talksTo: ["Front door", "Orders DB"],
    },
    shop2: {
      name: "Shop 2",
      kind: "Web server",
      beginner: {
        summary: "ඒ දේම කරන්න පුළුවන් තව player කෙනෙක්.",
        analogy: "ඒ recipes ම දන්න දෙවෙනි cook වගේ.",
        jobs: ["Orders ගන්නවා", "Shop 1 නැවතුණාම වැඩිපුර කරනවා"],
      },
      advanced: {
        summary: "ඒ program එකම තමයි. ඉඩ ඉතුරු කරලා නැත්නම්, Shop 1 නැති වුණ ගමන් වැඩ වැඩි වෙනවා.",
        howItWorks:
          "හැම වෙලේම දුවනවා, තමන්ගේ කොටස ගන්නවා. Shop එකක් නැවතුණ ගමන් ඒ කොටස ලොකු වෙනවා. ඒක පුළුවන් ගාණට වඩා වැඩි නම් queue එකක් හැදෙනවා, මිනිස්සු අතෑරලා යනවා.",
        responsibilities: ["Requests වලින් තමන්ගේ කොටස කරන්න", "තව ටිකකට ඉඩ තියාගන්න"],
        inputs: ["Front door එකෙන් එන requests"],
        outputs: ["Kai ට උත්තර", "Orders DB එකට orders"],
        technologies: ["Node.js", "Containers"],
        examples: ["50ට 70ක්: වැඩියි ✗", "මට 35යි ✓"],
        advantages: ["ඕනේ වෙද්දී දැනටමත් වැඩ කරනවා"],
        limitations: ["දෙකම ඕනේ නම්, දෙකක් මදි"],
      },
      talksTo: ["Front door", "Orders DB"],
    },
    shop3: {
      name: "Shop 3",
      kind: "Web server",
      beginner: {
        summary: "ඕනේ ගාණට වඩා එකක් වැඩිපුර. රහස ඒක තමයි.",
        analogy: "වැස්සොත් කියලා දොර ළඟ තියාගන්න තව කුඩයක් වගේ.",
        jobs: ["වෙන shop එකක් නැවතුණාම උදව් කරනවා", "එකට වැඩ කරනවා, නැත්නම් කතා කරනකම් ඉන්නවා"],
      },
      advanced: {
        summary: "N+1 වල +1 මේක. හැම වෙලේම වැඩ කරනවා, නැත්නම් බලාගෙන ඉන්නවා: cold, warm, නැත්නම් hot.",
        howItWorks:
          "එකට වැඩ කරනවා නම්, එකක් නැවතුණාම තමන්ගේ කොටස ලොකු වෙනවා විතරයි. බලාගෙන ඉන්නවා නම්, මුලින් පටන් අරන් prices කියවන්න වෙනවා, කලින්ම ඒක කරලා නැත්නම්.",
        responsibilities: [
          "වෙලාවට ලෑස්ති වෙන්න",
          "කතා කරන්න කලින්ම ඕනේ දේවල් ඔක්කොම ළඟ තියාගන්න",
          "මාරුවකට පස්සේ ලියන්න ඕනේ කොහෙද කියලා දැනගන්න",
        ],
        inputs: ["Front door එකෙන් එන requests"],
        outputs: ["Kai ට උත්තර", "වැඩේ බාර database එකට orders"],
        technologies: ["Node.js", "Containers", "An auto-scaling group"],
        examples: ["තව එකක් ✓", "on, prices ලෑස්තියි ✓"],
        advantages: ["සෙනඟ වැඩි වෙලාවකත් shop එකකට නවතින්න පුළුවන්"],
        limitations: ["හොඳ දවස් වලටත් සල්ලි යනවා", "බලාගෙන විතරක් ඉන්නකම් test වෙන්නේ නැහැ"],
      },
      talksTo: ["Front door", "Orders DB", "Orders copy"],
    },
    db: {
      name: "Orders DB",
      kind: "Database",
      beginner: {
        summary: "පොත තියෙන ළමයා. හැමෝම goals කියන්නේ මෙයාට.",
        analogy: "ගෙදර හැමෝම ලියන එකම calendar එක වගේ.",
        jobs: ["හැම order එකක්ම ලියනවා", "ඒක copy එකටත් කියනවා"],
      },
      advanced: {
        summary: "Primary එක: ලියන්නේ මෙතන විතරයි. හැම වෙනසක්ම copy එකට යවනවා.",
        howItWorks:
          "හැම වෙනසක්ම log එකක ලියලා, ඒ log එක copy එකට යවනවා. එවෙලේම හරි කියනවා, නැත්නම් copy එකේ disk එකේත් ඒක තියෙනකම් ඉන්නවා.",
        responsibilities: [
          "ලියන ඒවා ඔක්කොම බාරගන්න",
          "හැම වෙනසක්ම copy එකට යවන්න",
          "වැදගත් තැන් වලදී copy එක එනකම් ඉන්න",
        ],
        inputs: ["Shops ඔක්කොම එවන orders"],
        outputs: ["Shops වලට උත්තර", "Copy එකට, හැම වෙනසක්ම තියෙන log එකක්"],
        technologies: ["PostgreSQL", "MySQL", "A managed cloud database"],
        examples: ["හරි! පස්සේ කියන්නම්", "copy එක ලියනකම්…"],
        advantages: ["ලියන්නේ එක තැනක නිසා, හරි එක මොකක්ද කියලා රණ්ඩුවක් නැහැ"],
        limitations: ["නැවතුණාම, copy එක වැඩේ බාරගන්නකම් කාටවත් order කරන්න බැහැ"],
      },
      talksTo: ["Shop 1", "Shop 2", "Shop 3", "Orders copy"],
    },
    copy: {
      name: "Orders copy",
      kind: "Database",
      beginner: {
        summary: "දෙවෙනි පොත තියෙන ළමයා, හැම දෙයක්ම මෙයත් ලියනවා.",
        analogy: "පන්තියේදී ඒ notes ම ගන්න යාළුවෙක් වගේ.",
        jobs: ["හැම order එකක්ම මේකත් ලියනවා", "Orders DB එක නැවතුණාම වැඩේ බාරගන්නවා"],
      },
      advanced: {
        summary:
          "Replica එකක්. Primary එක කරන දේ කරනවා, ඒකේ වැඩේ බාරගන්න පුළුවන්. මනින්නත් ඕනේ, try කරලා බලන්නත් ඕනේ. මේක backup එකක් නෙවෙයි.",
        howItWorks:
          "Primary එකේ log එක අරගෙන, හැම වෙනසක්ම තමන්ගේ එකෙත් කරනවා. Promote කළාම පස්සෙන් යන එක නවත්තලා, ලියන ඒවා තමන්ම බාරගන්නවා.",
        responsibilities: ["ළඟින්ම පස්සෙන් යන්න", "කොතනද ඉන්නේ කියලා කියන්න", "කිව්වම වැඩේ බාරගන්න"],
        inputs: ["Orders DB එකෙන් එන log එක"],
        outputs: ["වැඩේ බාරගත්තට පස්සේ, හැම order එකක්ම"],
        technologies: ["PostgreSQL streaming replication", "A standby in another zone"],
        examples: ["දැන් වැඩේ බාර මට ✓", "සති තුනක් පරණයි ✗"],
        advantages: ["Database එකක් නැවතුණත් orders බේරෙනවා"],
        limitations: ["වැරදිත් copy කරනවා", "කාටවත් නොදැනී පස්සට වැටෙන්න පුළුවන්"],
      },
      talksTo: ["Orders DB", "Shop 3"],
    },
  },
  badges: {
    "can-50": "තත්පරේට 50ක් පුළුවන්",
    "rush-70": "සෙනඟ: තත්පරේට 70යි",
    stopped: "නැවතුණා ✗",
    "too-many": "50ට 70ක්: වැඩියි ✗",
    "still-waiting": "තාම බලාගෙන… ✗",
    "one-more": "තව එකක් ✓",
    "35-for-me": "මට 35යි ✓",
    "35-too": "මටත් 35යි ✓",
    ordered: "order කළා ✓",
    "one-each": "එක්කෙනාට එක ගාණේ",
    working: "වැඩ ✓",
    "only-waiting": "මම බලාගෙන විතරයි…",
    "your-turn": "Shop 3, ඔයාගේ වාරේ!",
    "a-moment": "පොඩ්ඩක් ඉන්න…",
    "switched-off": "off කරලා",
    "start-read": "on වෙලා, prices බලලා…",
    "waiting-waiting": "බලාගෙන, බලාගෙන…",
    "no-prices": "on, ඒත් prices නැහැ",
    waiting: "බලාගෙන…",
    "prices-ready": "on, prices ලෑස්තියි ✓",
    "ask-db": "Orders DB එකෙන් අහනවා",
    "write-too": "මමත් ලියාගන්නවා",
    "order-7": "order 7 ✓",
    "order-7-too": "order 7 මටත් ✓",
    "pass-it-on": "හරි! පස්සේ කියන්නම්",
    "what-8": "order 8? ඒ මොකක්ද? ✗",
    "where-kettle": "මගේ kettle එක කෝ? ✗",
    "wait-for-copy": "copy එක ලියනකම්…",
    "got-it": "මමත් ලියාගත්තා ✓",
    "ordered-later": "ටිකක් පහුවෙලා, හරි ✓",
    "in-charge-now": "දැන් වැඩේ බාර මට ✓",
    "db-hello": "Orders DB? Hello? ✗",
    "cant-buy": "ගන්න බැහැ ✗",
    "who-in-charge": "වැඩේ බාර කාටද?",
    "now-the-copy": "දැන් copy එක මම",
    "no-power": "current නැහැ ✗",
    "nobody-there": "කවුරුත් නැහැ ✗",
    north: "උතුරේ",
    south: "දකුණේ",
    east: "නැගෙනහිර",
    "my-spare": "මගේ spare එක කවුද?",
    "waiting-a-year": "අවුරුද්දක් බලාගෙන…",
    "old-password": "පරණ password එකක් ✗",
    "your-turn-today": "අද ඔයාගේ වාරේ!",
    "in-charge": "වැඩේ බාර මට ✓",
    "did-on-tuesday": "අඟහරුවාදාත් කළා ✓",
    "delete-all": "orders ඔක්කොම මකන්න ✗",
    "deleted-too": "මමත් මැකුවා ✗",
    "no-orders": "order එකක්වත් නැහැ ✗",
    "where-order": "මගේ order එක කෝ? ✗",
    "last-backup": "ඊයේ රෑ backup එක",
    "plus-today": "+ අද, 14:59 වෙනකම් ✓",
    "there-it-is": "ඔන්න තියෙනවා ✓",
    "no-news": "ආරංචියක් නැහැ…",
    "order-7-8-9": "order 7, 8, 9… ✓",
    "weeks-old": "සති තුනක් පරණයි ✗",
    "order-gone": "මගේ order එක නැද්ද? ✗",
    "im-at-9": "මම order 9 ළඟ",
    "im-at-7": "මම order 7 ළඟ",
    "behind-2": "2ක් පස්සෙන්: Mia!",
    "at-9-too": "මමත් order 9 ළඟ ✓",
  },
  glossary: {
    redundancy: {
      term: "Redundancy",
      definition: "හොඳ දවසකට ඕනේ ගාණට වඩා copies තියාගන්න එක.",
    },
    "n-plus-1": {
      term: "N+1",
      definition: "ඕනේ ගාණයි, spare එකක් විදිහට තව එකකුයි.",
    },
    overprovisioning: {
      term: "Overprovisioning",
      definition: "අදට ඕනේ ප්‍රමාණයට වඩා ඉඩ ගන්න එක. එකක් නැවතුණාම අනිත් ඒවාට වැඩේ කරගන්න පුළුවන්.",
    },
    "active-active": {
      term: "Active-active",
      definition: "Copies ඔක්කොම හැම වෙලේම වැඩ. එකක් නැති වුණොත් ඒකේ කොටස අනිත් ඒවා ගන්නවා.",
    },
    "active-passive": {
      term: "Active-passive",
      definition: "එක copy එකක් වැඩ කරනවා, තව එකක් ඕනේ වෙනකම් බලාගෙන ඉන්නවා.",
    },
    standby: {
      term: "Standby",
      definition: "බලාගෙන ඉඳලා, වැඩ කරන එක නැවතුණාම වැඩේ බාරගන්න copy එකක්.",
    },
    "load-balancer": {
      term: "Load balancer",
      definition: "Copies කීපෙකට ඉස්සරහින් ඉඳන්, හැම request එකක්ම එකකට දෙන කොටසක්.",
    },
    "cold-standby": {
      term: "Cold standby",
      definition: "Off කරලා තියෙන spare එකක්. ලාබයි, ඒත් ලෑස්ති වෙන්න වැඩිම වෙලාවක් යනවා.",
    },
    "warm-standby": {
      term: "Warm standby",
      definition:
        "දුවනවා, ඒත් සම්පූර්ණයෙන්ම ලෑස්ති නැති spare එකක්. අඩු මොනවද කියන එක, කියන කෙනා අනුව වෙනස් වෙනවා.",
    },
    "hot-standby": {
      term: "Hot standby",
      definition: "සම්පූර්ණයෙන්ම ලෑස්ති spare එකක්. PostgreSQL වල නම්, කියවන ප්‍රශ්න වලටත් උත්තර දෙන එකක්.",
    },
    "stateless-service": {
      term: "Stateless service",
      definition:
        "වැදගත් කිසිම දෙයක් තමන් ළඟ විතරක් තියාගන්නේ නැති service එකක්, ඉතින් ඕනේම copy එකකට දිගටම කරන්න පුළුවන්.",
    },
    primary: {
      term: "Primary",
      definition: "ලියන ඒවා ඔක්කොම බාරගන්න database එක.",
    },
    replica: {
      term: "Replica",
      definition: "Primary එකේ පස්සෙන් යන, ඒකේ වැඩේ බාරගන්න පුළුවන් database copy එකක්.",
    },
    replication: {
      term: "Replication",
      definition: "හැම වෙනසක්ම copy එකකට හරි කීපෙකට හරි දිගටම යවන එක.",
    },
    "asynchronous-replication": {
      term: "Asynchronous replication",
      definition: "මුලින් හරි කියලා, copy එකට පස්සේ කියන එක. වේගවත්, ඒත් අලුත්ම වෙනස්කම් නැති වෙන්න පුළුවන්.",
    },
    "synchronous-replication": {
      term: "Synchronous replication",
      definition: "Copy එකටත් වෙනස ලැබුණට පස්සේ විතරක් හරි කියන එක. ආරක්ෂිතයි, ඒත් හෙමින්.",
    },
    failover: {
      term: "Failover",
      definition: "එකක් නැවතුණාම වෙන copy එකකට මාරු වෙන එක.",
    },
    promotion: {
      term: "Promotion",
      definition: "Copy එකක් අලුත් primary එක කරන එක. එතකොට ලියන ඒවා බාරගන්නේ ඒකෙන්.",
    },
    "availability-zone": {
      term: "Availability zone",
      definition:
        "තමන්ගේම current තියෙන data centre එකක් හරි කීපයක් හරි. අනිත් ඒවාත් එක්ක එකට fail නොවෙන්න තරම් දුරින් තියෙනවා.",
    },
    "correlated-failure": {
      term: "Correlated failure",
      definition: "එකම හේතුවක් නිසා කොටස් කීපයක් එකට fail වෙන එක.",
    },
    "single-point-of-failure": {
      term: "Single point of failure",
      definition: "නැවතුණාම අනිත් ඔක්කොමත් එක්කගෙන යන එක කොටසක්.",
    },
    switchover: {
      term: "Switchover",
      definition: "තමන් තෝරගත්ත වෙලාවක, ඕනකමින්ම කරන මාරුවක්.",
    },
    backup: {
      term: "Backup",
      definition: "කලින් වෙලාවක තිබ්බ විදිහටම, වෙන තැනක තියාගත්ත data.",
    },
    "point-in-time-recovery": {
      term: "Point-in-time recovery",
      definition: "Backup එකක් load කරලා, ඊට පස්සේ වෙනස්කම් තෝරගත්ත මොහොතක් වෙනකම් ආයෙත් කරන එක.",
    },
    "replication-lag": {
      term: "Replication lag",
      definition: "Copy එකක් primary එකට කොච්චර පස්සෙන්ද කියන එක.",
    },
  },
};
