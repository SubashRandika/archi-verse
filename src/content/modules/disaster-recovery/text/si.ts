import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Disaster Recovery module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and the
 * parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/disaster-recovery.md (approved 2026-12-27).
 */
export const si: LocaleText = {
  chapters: {
    "what-can-be-lost": "නැති වෙන්න පුළුවන් දේ",
    "backups-to-trust": "විශ්වාස කරන්න පුළුවන් backups",
    "going-again": "ආයෙත් පටන් ගන්න එක",
  },
  scenarios: {
    "locked-files": {
      title: "Lock කරපු files",
      summary: "නාඳුනන කෙනෙක් orders lock කරලා සල්ලි ඉල්ලනවා. තාම බේරිලා තියෙන්නේ මොන copy එකද?",
    },
    "unnoticed-mistake": {
      title: "කවුරුත් දැක්කේ නැති වැරැද්ද",
      summary: "සති තුනක් තිස්සේ මිල වැරදියි, අලුත් copies ඔක්කොමත් වැරදියි.",
    },
  },
  steps: siSteps,
  messages: {
    order: "Lamp එකක් දෙන්න",
    ordered: "Order කළා!",
    "where-is-it": "මගේ lamp එක කෝ?",
    "on-its-way": "ඒක එනවා",
    unknown: "Lamp එකක් ගැන මම දන්නේ නැහැ",
    "not-found": "කවුරුත් උත්තර දෙන්නේ නැහැ",
    "show-lamp": "Lamp එක පෙන්නන්න",
    "lamp-4": "Lamp එකක්, 4යි",
    "lamp-40": "Lamp එකක්, 40යි",
    "save-order": "මේ order එක ලියාගන්න",
    saved: "ලියාගත්තා",
    copy: "Orders ඔක්කොගෙම copy එකක්",
    restore: "Copy එකේ තියෙන orders ඔක්කොම",
    "carry-home": "ආපහු ගෙදර යන අලුත් orders",
    "old-prices": "හරි මිල විතරයි",
    "locked-files": "මේක දැන් කාටවත් කියවන්න බැහැ",
    "delete-copies": "Copies ඔක්කොම delete කරන්න!",
    refused: "බැහැ. මේ copy එක lock කරලා",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Client",
      beginner: {
        summary: "ගෙදර යන්න ඕනේ knight. Castle එකක් තියෙනවද, නැද්ද?",
        analogy: "Bell එක ගහලා, කවුරුහරි දොර අරිනකම් ඉන්න කෙනෙක් වගේ.",
        jobs: ["Kai ගේ order එක යවනවා", "Shop එක ඇරලාද කියලා පෙන්නනවා"],
      },
      advanced: {
        summary:
          "Kai ගේ phone එකේ තියෙන shop එකේ page එක. දන්නේ address එකක් විතරයි, උත්තර දෙන්නේ මොන site එකද කියලා දන්නේ නැහැ.",
        howItWorks:
          "හැම order එකක්ම යවන්නේ shop එකේ address එකට. මාරු වුණාට පස්සේ එකම address එකෙන් අනිත් site එකට යනවා, ඉතින් phone එකේ මුකුත් වෙනස් කරන්න ඕනේ නැහැ.",
        responsibilities: ["Order number එකත් එක්ක order එක යවන්න", "Shop එකට යන්න බැරි නම් ඇත්තම කියන්න"],
        inputs: ["Kai ගේ taps", "Shop එකෙන් එන උත්තර"],
        outputs: ["Front door එකට orders"],
        technologies: ["HTML, CSS and JavaScript"],
        examples: ["shop එක නැහැ ✗", "lamp එක එනවා ✓"],
        advantages: ["Shop එක වෙන තැනකට ගියත් මුකුත් වෙනස් වෙන්නේ නැහැ"],
        limitations: ["පොඩි නැවතීමකුයි, disaster එකකුයි වෙන් කරලා අඳුරන්න බැහැ"],
      },
      talksTo: ["Front door"],
    },
    door: {
      name: "Front door",
      kind: "DNS",
      beginner: {
        summary: "පාර පෙන්නන board එක. තාම තියෙන castle එකට යන පාර හැමෝටම පෙන්නනවා.",
        analogy: "පරණ කඩේ ගහලා තියෙන board එකක් වගේ: “අපි පාරවල් දෙකක් එහාට ගියා.”",
        jobs: ["Shop එක දැන් තියෙන්නේ කොහෙද කියලා දන්නවා", "හැමෝවම එතනට යවනවා"],
      },
      advanced: {
        summary:
          "Shop එකේ address එක. ඒකෙන් ඕනේ site එකකට යවන්න පුළුවන්. සමහර devices පරණ address එක ටික වෙලාවක් මතක තියාගන්නවා, ඉතින් මාරුව හැමෝටම එකපාරට වෙන්නේ නැහැ.",
        howItWorks:
          "Shop එකේ නමෙන් යන්නේ sites දෙකෙන් එකකට. මාරු කරන්න නම්, ඒක යන තැන වෙනස් කරනවා. පරණ උත්තරේ කොච්චර වෙලා මතක තියාගන්නවද කියන එක TTL එකෙන් තීරණය වෙනවා.",
        responsibilities: [
          "හැමෝවම එක site එකකට යවන්න",
          "තීරණය කළාම මාරු කරන්න",
          "Main site එක නැති වුණත් වැඩ කරන්න",
        ],
        inputs: ["Browsers වලින් එන orders", "මාරු කරන්න කියන තීරණය"],
        outputs: ["එක site එකකට orders"],
        technologies: ["DNS", "A global load balancer", "A CDN"],
        examples: ["දැන් second site එකට", "Mia: මාරු කරන්න! ✓"],
        advantages: ["හැමෝවම මාරු කරන්න එක තැනයි"],
        limitations: ["පරණ උත්තර ටික වෙලාවක් මතක තියෙනවා"],
      },
      talksTo: ["Kai’s page", "Main site", "Second site"],
    },
    main: {
      name: "Main site",
      kind: "Region 1",
      beginner: {
        summary: "හැමෝම හැමදාම සෙල්ලම් කරන castle එක.",
        analogy: "ඔයාගේ බඩු ඔක්කොම තියෙන ඔයාගේම කාමරේ වගේ.",
        jobs: ["හැමදාම lamps විකුණනවා", "පොඩි කැඩීම් වලට අමතර machines තියාගෙන ඉන්නවා"],
      },
      advanced: {
        summary:
          "මුළු shop එකම, අමතර machines එක්කම තියෙන data centre එකක් නැත්නම් cloud region එකක්. Disaster එකකදී ඒ ඔක්කොම එකපාරට නැති වෙනවා.",
        howItWorks:
          "Orders වලට උත්තර දීලා, ඒවා Orders DB එකේ save කරනවා. Machine එකක් කැඩුණොත් අමතර එකක් උදව් වෙනවා. Building එක, current එක, නැත්නම් account එක නැති වුණොත් නම් ඒකෙන් වැඩක් නැහැ.",
        responsibilities: [
          "සාමාන්‍ය දවස් වල shop එක දුවවන්න",
          "දිගටම copies වෙන තැනකට යවන්න",
          "Copies එකතු කරන්න විතරක් පුළුවන් වෙන්න, delete කරන්න බැරි වෙන්න",
        ],
        inputs: ["Front door එකෙන් එන orders"],
        outputs: ["Kai ට උත්තර", "Save කරපු orders"],
        technologies: ["Containers", "Virtual machines", "A cloud region"],
        examples: ["අමතර එක වැඩේ ගත්තා ✓", "වතුර යට ✗"],
        advantages: ["ඔක්කොම ළඟ ළඟ, ඉතින් ඉක්මන්"],
        limitations: ["ඔක්කොම ළඟ ළඟ, ඉතින් එකපාරට නැති වෙන්නත් පුළුවන්"],
      },
      talksTo: ["Front door", "Orders DB"],
    },
    second: {
      name: "Second site",
      kind: "Region 2",
      beginner: {
        summary: "ආච්චිගේ ගෙදර, castle එකක් හදන්න පුළුවන් මුල්ල.",
        analogy: "අමුත්තන්ට තියෙන ඇඳක් වගේ. ඕනේ වෙන්නේ කලාතුරකින්, ඒත් එක රෑකට හරිම වටිනවා.",
        jobs: ["Copies try කරලා බලනවා", "Main site එක නැති වුණොත් වැඩේ බාරගන්නවා"],
      },
      advanced: {
        summary:
          "තමන්ගේම database එකක් තියෙන වෙන region එකක්. වැඩේ කොච්චර ඉක්මනට බාරගන්නවද, කීයක් යනවද කියන එක තීරණය වෙන්නේ දැනටමත් එතන දුවන දේ අනුව.",
        howItWorks:
          "Data එන්නේ Backup store එකෙන්. තෝරගත්ත විදිහ අනුව මේක හිස්, off කරලා, පොඩියට දුවනවා, නැත්නම් Main site එක තරමටම ලොකුයි.",
        responsibilities: [
          "දිගටම copies restore කරලා බලන්න",
          "RTO එක ඇතුළත වැඩේ බාරගන්න",
          "ඊට පස්සේ අලුත් orders ආපහු දෙන්න",
        ],
        inputs: ["Backup store එකෙන් එන copies", "මාරු කළාට පස්සේ එන orders"],
        outputs: ["Kai ට උත්තර", "ගෙදර ගෙනියන්න අලුත් orders"],
        technologies: ["Another cloud region", "Infrastructure as code"],
        examples: ["පැය 4කින් ආයෙත් වැඩ ✓", "practice: විනාඩි 40යි ✓"],
        advantages: ["එකම ගංවතුර මෙහාට එන්නේ නැහැ"],
        limitations: ["මුකුත් වුණේ නැතත් හැමදාම සල්ලි යනවා"],
      },
      talksTo: ["Front door", "Backup store"],
    },
    db: {
      name: "Orders DB",
      kind: "Database",
      beginner: {
        summary: "Orders ඔක්කොම තියෙන ලොකු පොත. තියෙන්නේ එකයි.",
        analogy: "Diary එකක් වගේ. අලුත් එකක් ගන්න පුළුවන්, ඒත් ලියපු දේවල් ගන්න බැහැ.",
        jobs: ["හැම order එකක්ම තියාගන්නවා", "තමන්ගේ copies හදන්න දෙනවා"],
      },
      advanced: {
        summary: "ආයෙත් හදන්න බැරි එකම කොටස. ඉතින් කොච්චර නැති වෙනවද කියලා තීරණය වෙන්නේ මේකේ copies වලින්.",
        howItWorks:
          "හැම order එකක්ම save කරලා, orders එන අතරෙත් Backup store එකට පිරිසිදු copy එකක් හදනවා. File එක නිකන්ම copy කළොත් ඒක කැඩිලා තියෙන්න පුළුවන්.",
        responsibilities: ["Orders ආරක්ෂා කරන්න", "RPO එකට ඕනේ තරම් නිතර copies හදන්න"],
        inputs: ["Save කරන්න එන orders"],
        outputs: ["Save කරපු හැම order එකකටම හරි කියන එක", "Backup store එකට copies"],
        technologies: ["PostgreSQL", "MySQL", "SQLite"],
        examples: ["Kai ගේ lamp: save ✓", "මගේ අන්තිම එක 300"],
        advantages: ["හැම order එකක්ම දන්න එකම තැන"],
        limitations: ["තාම copy කරලා නැති දේ මේකත් එක්කම නැති වෙනවා"],
      },
      talksTo: ["Main site", "Backup store"],
    },
    store: {
      name: "Backup store",
      kind: "Region 3",
      beginner: {
        summary: "වතුර pools වලින් ඈත තියෙන, ආච්චිගේ photo album එක.",
        analogy: "Photos අලවන්න පුළුවන්, ඒත් ඉරලා ගන්න බැරි album එකක් වගේ.",
        jobs: ["දවස් ගොඩක copies තියාගන්නවා", "ඕනේ වුණාම එකක් දෙනවා"],
      },
      advanced: {
        summary:
          "වෙනස් දවස් වල copies, වෙන තැනක, වෙන account එකක් යටතේ තියාගන්නවා. කාලේ ඉවර වෙනකම් කාටවත් ඒවා වෙනස් කරන්නවත්, delete කරන්නවත් බැරි වෙන්න ඕනේ.",
        howItWorks:
          "Shop එකට පුළුවන් copies එකතු කරන්න විතරයි. හැම එකක්ම යම් කාලෙකට lock වෙලා. ඊට පස්සේ පරණ ඒවා අඩු කරනවා: අන්තිම දවස් වලින් ගොඩක්, කලින් මාස වලින් ටිකක්.",
        responsibilities: [
          "Main site එකෙන් ඈත copies තියාගන්න",
          "ඒවා වෙනස් කරන්න, delete කරන්න ඉඩ නොදෙන්න",
          "ඇති තරම් පරණ copies ටිකකුත් තියාගන්න",
        ],
        inputs: ["Orders DB එකෙන් එන copies"],
        outputs: ["Second site එකේ restore කරන්න copy එකක්"],
        technologies: ["Object storage with a lock", "Tape", "pgBackRest"],
        examples: ["ඈතයි, වේලිලා ✓", "දවස් 30ක් බැහැ ✓"],
        advantages: ["තව shop එකකට වඩා ගොඩක් ලාබයි"],
        limitations: ["කවුරුත් restore කරලා නැති copy එකක් බලාපොරොත්තුවක් විතරයි"],
      },
      talksTo: ["Orders DB", "Second site"],
    },
  },
  badges: {
    "one-broke": "machine එකක් කැඩුණා…",
    "spare-took-over": "අමතර එක වැඩේ ගත්තා ✓",
    "under-water": "වතුර යට ✗",
    "gone-too": "ඒකත් නැහැ ✗",
    "not-found": "shop එක නැහැ ✗",
    "last-night": "ඊයේ රෑ copy එක ✓",
    "empty-dry": "හිස්, ඒත් වේලිලා",
    "from-midnight": "රෑ 12ට ගත්ත copy එක",
    "lamp-saved": "Kai ගේ lamp: save ✓",
    gone: "නැති වුණා ✗",
    "18-missing": "පැය 18ක් අඩුයි",
    "what-lamp": "මොන lamp එකද? ✗",
    "5-at-most": "වැඩිම විනාඩි 5යි",
    "every-5": "විනාඩි 5න් 5ට copy ✓",
    "on-its-way": "lamp එක එනවා ✓",
    "how-long": "වහලා. කොච්චර වෙලා?",
    "30-what-now": "විනාඩි 30: දැන් මොකද?",
    "2h-fetching": "පැය 2: ඔක්කොම ගේනවා",
    "1h-building": "පැය 1: හදනවා",
    "30-checking": "විනාඩි 30: බලනවා",
    "back-4h": "පැය 4කින් ආයෙත් වැඩ ✓",
    ordered: "order කළා ✓",
    "in-the-cellar": "backup: බිම් මහලේ",
    "wet-too": "backup එකත් තෙමිලා ✗",
    "far-and-dry": "ඈතයි, වේලිලා ✓",
    "all-orders-here": "orders ඔක්කොම මෙතන ✓",
    "backup-done": "backup ඉවරයි ✓",
    "0-inside": "ඇතුළේ orders 0යි ✗",
    trying: "try කරලා බලනවා…",
    "9214-orders": "orders 9,214යි ✓",
    "newest-5": "අලුත්ම එක: විනාඩි 5යි ✓",
    "only-copy": "copy එකක් විතරයි: පැය",
    "data-ready": "data තියෙනවා: විනාඩි 30",
    "small-on": "පොඩියට on: විනාඩි",
    "both-open": "දෙකම ඇරලා: තත්පර",
    "paying-for-two": "shops දෙකකට ගෙවනවා",
    "to-second": "දැන් second site එකට",
    "im-ready": "මම ලෑස්තියි…",
    "who-may": "මාරු කරන්නේ කවුද?",
    "plan-in-here": "plan එක තිබ්බේ මෙතන ✗",
    "still-closed": "තාම වහලා…",
    "plan-here": "plan එක මෙතනත් ✓",
    "3-wrong": "practice: වැරදි 3යි",
    "practice-40": "practice: විනාඩි 40යි ✓",
    "mia-switch": "Mia: මාරු කරන්න! ✓",
    "since-yesterday": "ඊයේ ඉඳන් විකුණනවා",
    "power-back": "current එක ආවා!",
    "stop-at-300": "මගේ අන්තිම එක 300",
    "two-301": "301 orders දෙකක් ✗",
    "mine-b": "මගේ ඒවා B වලින් ✓",
    carrying: "ගෙදර ගෙනියනවා…",
    "to-main": "ආයෙත් main site එකට",
    stranger: "නාඳුනන කෙනෙක් ඇතුළේ ✗",
    locked: "lock කළා. ගෙවන්න! ✗",
    "all-deleted": "copies ඔක්කොම මැකුවා ✗",
    "shop-closed": "shop එක වහලා ✗",
    "cut-off": "අනිත් ඒවායින් වෙන් කළා",
    "add-only": "add: ඔව්. Delete: බැහැ",
    "not-30-days": "දවස් 30ක් බැහැ ✓",
    "clean-new": "පිරිසිදුයි, අලුත් ✓",
    "new-passwords": "අලුත් passwords ✓",
    "4-instead-of-40": "lamp: 40 වෙනුවට 4යි",
    "copy-done": "copy ඉවරයි ✓",
    "only-4": "lamp එකක් 4ටද?!",
    "7-wrong": "copies 7ම වැරදියි ✗",
    "old-copy-40": "සති 4ක් පරණ: lamp 40 ✓",
    "5000-gone": "orders 5,000ක් නැතිද? ✗",
    "just-looking": "බලනවා විතරයි…",
    "40-repaired": "මිල 40ක් හැදුවා ✓",
    "thats-fair": "lamp: 40. හරි සාධාරණයි ✓",
  },
  glossary: {
    disaster: {
      term: "Disaster",
      definition: "මුළු තැනක්ම, අමතර ඒවත් එක්කම, එකපාරට නැති කරන දෙයක්.",
    },
    "disaster-recovery": {
      term: "Disaster recovery (DR)",
      definition: "Disaster එකකට පස්සේ ආයෙත් වැඩ කරන්න ඕනේ ඔක්කොමයි, ඒකට තියෙන plan එකයි.",
    },
    backup: {
      term: "Backup",
      definition: "ආපහු යන්න පුළුවන් වෙන්න තියාගන්න, කලින් data වල copy එකක්.",
    },
    rpo: {
      term: "RPO (recovery point objective)",
      definition: "වැඩිම කොච්චර නැති වෙන්න පුළුවන්ද කියන goal එක. කියන්නේ අන්තිම copy එකේ ඉඳන් ගිය වෙලාවෙන්.",
    },
    rto: {
      term: "RTO (recovery time objective)",
      definition: "ආයෙත් වැඩ කරනකම් වැඩිම කොච්චර වෙලා යන්න පුළුවන්ද කියන goal එක.",
    },
    restore: {
      term: "Restore",
      definition: "Backup එකකින් ආයෙත් පාවිච්චි කරන්න පුළුවන් data හදාගන්න එක.",
    },
    "3-2-1-rule": {
      term: "3-2-1 rule",
      definition: "Copies තුනක්, storage වර්ග දෙකක, එකක් වෙන තැනක.",
    },
    "offsite-backup": {
      term: "Offsite backup",
      definition: "එකම disaster එකට අහු වෙන්නේ නැති වෙන්න, වෙන තැනක තියෙන backup එකක්.",
    },
    "encryption-at-rest": {
      term: "Encryption at rest",
      definition: "Save කරලා තියෙන data, හරි key එක නැතුව කියවන්න බැහැ.",
    },
    "restore-test": {
      term: "Restore test",
      definition: "වැඩද, කොච්චර වෙලා යනවද කියලා බලන්නම backup එකක් restore කරන එක.",
    },
    "integrity-check": {
      term: "Integrity check",
      definition: "තමන්ගේ file එක කැඩිලාද කියලා database එක බලනවා. මොකක්හරි අඩුද කියලා ඒක දන්නේ නැහැ.",
    },
    "backup-and-restore": {
      term: "Backup and restore",
      definition: "වෙන තැනක තියෙන්නේ data විතරයි. ඉතුරු ඔක්කොම හදන්නේ disaster එකට පස්සේ.",
    },
    "pilot-light": {
      term: "Pilot light",
      definition: "Second site එකේ data ලෑස්තියි, ඒත් එතන shop එක off කරලා.",
    },
    "warm-standby": {
      term: "Warm standby",
      definition: "Second site එකේ පොඩි shop එකක් හැමදාම දුවනවා, ඕනේ වුණාම ලොකු වෙනවා.",
    },
    "multi-site": {
      term: "Multi-site active/active",
      definition: "Sites කීපයක් හැම වෙලේම customers ලාට වැඩ කරනවා, ඉතින් එකක් නැති වුණාට කමක් නැහැ.",
    },
    runbook: {
      term: "Runbook",
      definition: "හරියටම වෙන්න ඕනේ වැඩකට, හැම පියවරක්ම පිළිවෙළට ලියපු instructions.",
    },
    failover: {
      term: "Failover",
      definition: "Fail වෙච්ච site එකකින්, නැත්නම් කොටසකින්, වැඩ කරන එකකට මාරු වෙන එක.",
    },
    "dr-drill": {
      term: "Disaster recovery drill",
      definition: "සාමාන්‍ය දවසක, ඇත්තටම කරන විදිහටම plan එක practice කරන එක.",
    },
    failback: {
      term: "Failback",
      definition: "Main site එක ආයෙත් වැඩ කරනකොට ආපහු එතනට යන එක.",
    },
    "split-brain": {
      term: "Split brain",
      definition: "Sites දෙකම හිතන්නේ තමන් තමයි ප්‍රධාන එක කියලා, orders වෙන වෙනම ගන්නවා.",
    },
    ransomware: {
      term: "Ransomware",
      definition: "Files කියවන්න බැරි කරලා, සල්ලි ඉල්ලන්න හදපු නරක software එකක්.",
    },
    containment: {
      term: "Containment",
      definition: "හානිය පැතිරෙන්නේ නැති වෙන්න, අහු වෙච්ච ඒවා වෙන් කරන එක.",
    },
    "immutable-backup": {
      term: "Immutable backup",
      definition: "කාලේ ඉවර වෙනකම් කාටවත් වෙනස් කරන්න, delete කරන්න බැරි copy එකක්.",
    },
    "offline-backup": {
      term: "Offline backup",
      definition: "මොකකටවත් connect කරලා නැති copy එකක්, ඉතින් එළියෙන් කාටවත් අල්ලන්න බැහැ.",
    },
    retention: {
      term: "Retention",
      definition: "Delete කරන්න කලින් backups කොච්චර කල් තියාගන්නවද කියන එක.",
    },
    "data-corruption": {
      term: "Data corruption",
      definition: "Data තාම තියෙනවා, ඒත් වැරදියි, නැත්නම් කැඩිලා.",
    },
    "soft-delete": {
      term: "Soft delete",
      definition: "මුලින් delete කළා කියලා ලකුණු කරනවා විතරයි, ඇත්තටම delete කරන්නේ පස්සේ.",
    },
    "data-validation": {
      term: "Data validation",
      definition: "Save කරපු data වල තේරුමක් තියෙනවද කියලා නිතර බලන job එකක්.",
    },
  },
};
