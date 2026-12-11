import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Offline-First Architecture module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms
 * and the parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/offline-first-architecture.md (approved 2026-12-11).
 */
export const si: LocaleText = {
  chapters: {
    "write-here": "මුලින්ම මෙතන ලියාගන්න",
    "get-there": "පරිස්සමට යවන්න",
    "real-app": "ඇත්ත app එකක",
  },
  scenarios: {
    "blocks-post": {
      title: "තැපෑල හිර කරන ලියුම",
      summary: "Server එක භාරගන්නේ නැති එක වෙනසක් නිසා, පිටිපස්සේ තියෙන ඔක්කොම නවතිනවා.",
    },
    vanished: {
      title: "නැති වුණ උදේ වරුව",
      summary: "උදේ වරුවක counts ඔක්කොම නැති වෙනවා, ඒවා තිබ්බේ phone එකේ විතරක් නිසා.",
    },
  },
  steps: siSteps,
  messages: {
    "save-now": "තව mugs තුනක්, server එකේ save කරන්න",
    "put-mugs": "ලියාගන්න: mugs 13",
    "put-plates": "ලියාගන්න: plates 8",
    saved: "ලියාගත්තා",
    "read-stock": "Stock එකේ මොනවද තියෙන්නේ?",
    "stock-list": "Stock එක, phone එකෙන්",
    "put-changes": "අලුත් දේවල් ලියාගන්න",
    persist: "මේ app එකේ data තියාගන්න",
    "letter-mugs": "ලියුමක්: තව mugs තුනක්",
    "letter-shelf": "ලියුමක්: අංක 9 රාක්කෙට තව එකක්",
    "letter-plates": "ලියුමක්: තව plates දෙකක්",
    "letter-forks": "ලියුමක්: තව forks පහක්",
    remove: "ඒක ගියා: ලියුම අයින් කරන්න",
    aside: "මේ ලියුම වෙනම tray එකට දාන්න",
    "post-mugs": "තව mugs තුනක්",
    "post-shelf": "අංක 9 රාක්කෙට තව එකක්",
    "post-plates": "තව plates දෙකක්",
    "post-forks": "තව forks පහක්",
    "total-12": "Kai: දැන් mugs 12යි",
    "total-15": "Mia: දැන් mugs 15යි",
    "add-2": "Kai: තව mugs දෙකක්",
    "add-5": "Mia: තව mugs පහක්",
    "delete-plates": "Plates ටික list එකෙන් අයින් කරන්න",
    "get-changes": "41 වෙනි වෙනසෙන් පස්සේ මොනවද අලුත්?",
    "ok-mugs": "ලැබුණා: mugs 13",
    "ok-again": "ඒක නම් දැනටමත් ආවා: තාම mugs 13",
    "ok-plates": "ලැබුණා: plates 8",
    "ok-forks": "ලැබුණා: forks 5",
    refused: "බැහැ: අංක 9 රාක්කයක් නැහැ",
    "ok-changes": "වෙනස්කම් දෙකයි, දැන් අංකය 43",
  },
  components: {
    app: {
      name: "Kai’s app",
      kind: "Web app",
      beginner: {
        summary: "ආච්චිට කියන්න ගොඩක් දේවල් තියෙන, ඒත් phone එකට signal නැති Kai.",
        analogy: "හැම පාරම call එකක් ගන්නේ නැතුව, දේවල් ලියාගන්න කෙනෙක් වගේ.",
        jobs: ["Notebook එකේ තියෙන දේ පෙන්නනවා", "අලුත් දේවල් ඒකේ ලියනවා"],
      },
      advanced: {
        summary:
          "Kai ට පේන screens. ඒවා කියවන්නෙත් ලියන්නෙත් local database එකේ, network එක එනකම් කවදාවත් ඉන්නේ නැහැ.",
        howItWorks:
          "හැම වෙනසක්ම එක transaction එකකින් local database එකටයි outbox එකටයි යනවා. ඊට පස්සේ screen එක database එකේ තියෙන දේ පෙන්නනවා.",
        responsibilities: ["තියාගෙන තියෙන දේ පෙන්නන්න", "තාම යවලා නැති වෙනස්කම් මොනවද කියන්න"],
        inputs: ["Kai ගේ taps", "Local database එකෙන් එන stock එක"],
        outputs: ["අලුත් ගණන්, ලියුම්"],
        technologies: ["Any web app, such as a Progressive Web App"],
        examples: ["තව mugs 3ක්", "මෙතන save, යවලා නැහැ"],
        advantages: ["ඕනෑම තැනක, එවෙලේම වැඩ"],
        limitations: ["පරණ වෙච්ච දෙයක් පෙන්නන්න පුළුවන්", "Offline හැමදේම කරන්න බැහැ"],
      },
      talksTo: ["Local database", "Outbox"],
    },
    db: {
      name: "Local database",
      kind: "Phone එකේ database එක",
      beginner: {
        summary: "සාක්කුවේ තියෙන notebook එක. ඔයා කොහේ හිටියත් ඔක්කොම ඒකේ.",
        analogy: "Waiter කෙනෙක් orders ලියන පොත වගේ.",
        jobs: ["Kai ගණන් කරපු ඒවා තියාගන්නවා", "ඕනෑම තැනක කියවන්න පුළුවන්"],
      },
      advanced: {
        summary:
          "Phone එකේ IndexedDB එකේ තියෙන stock එක. App එක කියවන්නේ මෙතනින් විතරයි, ඉතින් network එක තිබ්බත් නැතත් app එක වැඩ.",
        howItWorks:
          "JavaScript objects stores වල තියාගෙන, transactions වලින් වෙනස් කරනවා. Browser එක වැහුවට පස්සෙත් ඒවා එතන තියෙනවා.",
        responsibilities: [
          "App එකේ source of truth එක වෙන්න",
          "එක visit එකක ඉඳන් ඊළඟ එකට stock එක තියාගන්න",
        ],
        inputs: ["Kai ගේ වෙනස්කම්", "Sync එකෙන් එන, අනිත් අයගේ වෙනස්කම්"],
        outputs: ["Kai’s app එකට stock එක"],
        technologies: ["IndexedDB", "idb", "Dexie"],
        examples: ["mugs: 13 ✓", "දැන් අලුත් ✓"],
        advantages: ["වේගවත්", "Signal ඕනේ නැහැ"],
        limitations: ["යවනකම් තියෙන්නේ මේ phone එකේ විතරයි", "Browser එකට හෝ Kai ට clear කරන්න පුළුවන්"],
      },
      talksTo: ["Kai’s app", "Sync"],
    },
    outbox: {
      name: "Outbox",
      kind: "තාම නොයවපු වෙනස්කම්",
      beginner: {
        summary: "දොර ළඟ tray එක. තැපෑල එනකම් ලියුම් ඒකේ තියෙනවා.",
        analogy: "Raffle ticket එකේ box එකට දාන කෑල්ල වගේ.",
        jobs: ["ආච්චිට ලැබෙනකම් ලියුම් තියාගන්නවා", "ඒවා පිළිවෙලට තියාගන්නවා"],
      },
      advanced: {
        summary:
          "තාම server එකට ගිහින් නැති වෙනස්කම්, පිළිවෙලට, හැම එකකටම තමන්ගේම ID එකක් එක්ක. මේක පිරෙන්නේ data ලියන transaction එකෙන්මයි.",
        howItWorks:
          "සාමාන්‍යයෙන් මේක තියෙන්නේ stock එක තියෙන database එකේමයි. වෙනම වැඩක් තියෙන නිසා මෙතන වෙනම තැනක් දීලා තියෙනවා. Server එකට ලැබුණාම විතරයි වෙනසක් මෙතනින් යන්නේ.",
        responsibilities: ["තව යවන්න තියෙන දේ මතක තියාගන්න", "පිළිවෙල තියාගන්න"],
        inputs: ["Kai ගේ වෙනස්කම්"],
        outputs: ["Sync එකට, එක පාරකට එක වෙනසක්"],
        technologies: ["An IndexedDB object store"],
        examples: ["ලියුම් 1ක් තියෙනවා", "හිස් ✓"],
        advantages: ["වෙනසක් අමතක වෙන්නේ නැහැ"],
        limitations: ["එක නරක වෙනසකින් අනිත් ඒවා හිර වෙන්න පුළුවන්", "Data clear කළොත් මේකත් නැති වෙනවා"],
      },
      talksTo: ["Kai’s app", "Sync"],
    },
    sync: {
      name: "Sync",
      kind: "App එකේ කොටසක්",
      beginner: {
        summary: "තැපෑල. ඔයාගේ ලියුම් ආච්චිට ගෙනියනවා, ආච්චිගේ ඒවා ගේනවා.",
        analogy: "Post office එකක පෝලිමක් වගේ: එකින් එක, පිළිවෙලට.",
        jobs: ["පුළුවන් වෙලාවට ලියුම් ගෙනියනවා", "අලුත් මොනවද කියලා අහනවා"],
      },
      advanced: {
        summary:
          "Server එකත් එක්ක කතා කරන, app එකේ කොටස. Outbox එක එකින් එක යවලා, අනිත් අය වෙනස් කරපු ඒවා ගේනවා.",
        howItWorks:
          "App එක අරිනකොට, හැම වෙනසකටම පස්සේ, network එක ආපහු ආවම try කරනවා. වෙනසක් අයින් කරන්නේ server එක උත්තර දුන්නට පස්සේ විතරයි.",
        responsibilities: ["එක තැනකින්, පිළිවෙලට යවන්න", "Deletes එක්කම වෙනස්කම් ගේන්න"],
        inputs: ["Outbox එක", "Server එකෙන් එන වෙනස්කම්"],
        outputs: ["Server එකට requests", "Local database එකට වෙනස්කම්"],
        technologies: ["fetch()", "Web Locks", "Background Sync"],
        examples: ["පරණම එක මුලින්", "41 න් පස්සේ මොනවද?"],
        advantages: ["App එකේ අනිත් කොටස් network එක එනකම් ඉන්නේ නැහැ"],
        limitations: ["නැති වුණේ උත්තරයද request එකද කියලා කියන්න බැහැ"],
      },
      talksTo: ["Outbox", "Shop server", "Local database"],
    },
    server: {
      name: "Shop server",
      kind: "Web server",
      beginner: {
        summary: "හැම ලියුමක්ම යන, ආච්චිගේ ගෙදර.",
        analogy: "හැම ලියුමක්ම කියවලා, ඔක්කොම එකට එකතු කරන කෙනෙක් වගේ.",
        jobs: ["හැමෝගෙම ලියුම් ගන්නවා", "අලුත් මොනවද කියලා හැමෝටම කියනවා"],
      },
      advanced: {
        summary:
          "හැමෝගෙම stock එක, එකට එකතු කරලා. දැකපු වෙනස්කම් මතක තියාගෙන, ඒවාට අංක දානවා, ඉතින් හැම phone එකකටම මගහැරුණ ඒවා අහන්න පුළුවන්.",
        howItWorks:
          "හැම වෙනසකම ID එක බලලා, අලුත් එකක් ගණන් කරන්නේ එක පාරයි. Delete කරපු දේකට tombstone එකක් තියාගන්නවා.",
        responsibilities: ["හැම වෙනසක්ම එක පාරක් ගණන් කරන්න", "වෙනස්කම් වලට අංක දාන්න"],
        inputs: ["හැම phone එකකින්ම එන වෙනස්කම්"],
        outputs: ["උත්තර", "අංකයකට පස්සේ වෙනස් වුණ දේවල්"],
        technologies: ["Any web server with a database"],
        examples: ["ආපු එකක්: තාම 13 ✓", "වෙනස් 2යි, දැන් 43"],
        advantages: ["හැමෝගෙම වෙනස්කම් එකට එකතු කරනවා"],
        limitations: ["Phone එකකට signal එනකම් මුකුත් දන්නේ නැහැ"],
      },
      talksTo: ["Sync", "Mia’s app"],
    },
    mia: {
      name: "Mia’s app",
      kind: "Web app",
      beginner: {
        summary: "ආච්චිට ලියන තව කෙනෙක්.",
        analogy: "Shopping list එක බෙදාගන්න අනිත් කෙනා වගේ.",
        jobs: ["ඒ list එකම වෙනස් කරනවා", "Kai ත් එක්ක එකඟ නොවෙන්න පුළුවන්"],
      },
      advanced: {
        summary:
          "තව phone එකක තියෙන, මේ app එකම. ඒකට තමන්ගේම database එකකුත් outbox එකකුත් තියෙනවා. ඒකේ වෙනස්කම් Kai ගේ ඒවත් එක්ක ගැටෙන්න පුළුවන්.",
        howItWorks: "Kai ගේ app එක වගේමයි. දෙකම sync වෙනකම්, එක phone එකක් කරපු දේ අනික දන්නේ නැහැ.",
        responsibilities: ["Mia ගේ වෙනස්කම් තියාගෙන, යවන්න"],
        inputs: ["Mia ගේ taps", "Server එකෙන් එන වෙනස්කම්"],
        outputs: ["Mia ගේ වෙනස්කම්"],
        technologies: ["Any web app, such as a Progressive Web App"],
        examples: ["plates: අයින් කළා", "+5"],
        advantages: ["දෙන්නෙක්ට එකම වෙලාවේ වැඩ කරන්න පුළුවන්"],
        limitations: ["දෙන්නෙක්ට එකම දේ වෙනස් කරන්නත් පුළුවන්"],
      },
      talksTo: ["Shop server"],
    },
  },
  badges: {
    "three-mugs": "තව mugs 3ක්",
    unreachable: "යන්න බැහැ ✗",
    saving: "save වෙනවා…",
    "count-lost": "ගාණ නැති වුණා ✗",
    "mugs-13": "mugs: 13 ✓",
    "saved-7": "7 ms න් save ✓",
    "not-asked": "ඇහුවේ නැහැ",
    "one-letter": "ලියුම් 1ක් තියෙනවා",
    letters: "ලියුම් {count}ක් තියෙනවා",
    "not-sent": "මෙතන save, යවලා නැහැ",
    "oldest-first": "පරණම එක මුලින්",
    "got-mugs": "+3 mugs: ලැබුණා",
    empty: "හිස් ✓",
    "all-sent": "ඔක්කොම යැව්වා ✓",
    "send-again": "උත්තර නැහැ: ආයෙත්",
    "seen-it": "ආපු එකක්: තාම 13 ✓",
    "plates-removed": "plates: අයින් කළා",
    "plates-here": "plates: තාම තියෙනවා",
    "since-41": "41 න් පස්සේ මොනවද?",
    "two-changes": "වෙනස් 2යි, දැන් 43",
    "up-to-date": "දැන් අලුත් ✓",
    "kai-total": "10යි, දැන් 12යි",
    "mia-total": "10යි, දැන් 15යි",
    "should-17": "15යි, 17 වෙන්න ඕනේ ✗",
    "plus-2": "+2",
    "plus-5": "+5",
    seventeen: "17 ✓",
    "list-works": "stock list: වැඩ",
    "sent-later": "counts: පස්සේ යවනවා",
    "needs-signal": "ගෙවන්න: signal ඕනේ",
    "pay-upstairs": "උඩට ගිහින් ගෙවන්න",
    "no-shelf": "422: ඒ රාක්කේ නැහැ",
    again: "ආයෙත්, ආයෙත්…",
    stuck: "ලියුම් 3ක් හිරවෙලා ✗",
    "put-aside": "422: පැත්තකින් තියමු",
    "got-letters": "ලියුම් {count}ක් ලැබුණා ✓",
    "needs-help": "1කට උදව් ඕනේ",
    "check-one": "එක ගාණක් බලන්න",
    "all-gone": "ඔක්කොම ගියා ✗",
    "heard-nothing": "මුකුත් දන්නේ නැහැ",
    "keep-this": "තියාගන්න කිව්වා",
    "two-not-sent": "2ක් ඉතුරුයි. Sign out?",
  },
  glossary: {
    "online-first": {
      term: "Online-first",
      definition: "මුලින්ම server එකෙන් අහන app එකක්, ඉතින් network එක නැත්නම් වැඩ කරන්නේ නැහැ.",
    },
    "source-of-truth": {
      term: "Source of truth",
      definition: "Copies අතරේ වෙනසක් තියෙනවා නම්, හරි කියලා පිළිගන්න තැන.",
    },
    indexeddb: {
      term: "IndexedDB",
      definition: "App එකක data device එකේම තියාගන්න, හැම browser එකකම තියෙන database එකක්.",
    },
    outbox: {
      term: "Outbox",
      definition: "මෙතන save කරලා, ඒත් තාම යවලා නැති වෙනස්කම් list එකක්.",
    },
    transaction: {
      term: "Transaction",
      definition: "වෙනස්කම් කිහිපයක්: ඔක්කොම එකට වෙනවා, නැත්නම් එකක්වත් වෙන්නේ නැහැ.",
    },
    sync: {
      term: "Sync",
      definition: "Copies ආයෙත් ගැළපෙන්න, තමන්ගේ වෙනස්කම් යවලා අනිත් අයගේ ඒවා ගේන එක.",
    },
    "background-sync": {
      term: "Background Sync",
      definition:
        "App එක වහලා තිබ්බත්, network එක ආවම යවන්න පුළුවන් browser feature එකක්. හැම browser එකකම නැහැ.",
    },
    "idempotency-key": {
      term: "Idempotency key",
      definition: "වෙනසක් ආයෙත් යැව්වත් වෙනස් නොවෙන ID එකක්, ඉතින් ගණන් කරන්නේ එක පාරයි.",
    },
    tombstone: {
      term: "Tombstone",
      definition: "අනිත් copies වලටත් දැනගන්න, දෙයක් delete කළා කියලා තියන note එකක්.",
    },
    conflict: {
      term: "Conflict",
      definition: "එකක් ගැන අනික දන්නේ නැතුව, එකම දේට කරපු වෙනස්කම් දෙකක්.",
    },
    "last-write-wins": {
      term: "Last write wins",
      definition: "Conflicts වලට rule එකක්: අලුත්ම වෙනස තියාගන්නවා, අනික නැති වෙනවා.",
    },
    "offline-first": {
      term: "Offline-first",
      definition: "මුලින්ම device එකෙන් වැඩ කරලා, පස්සේ server එකත් එක්ක ගැළපෙන app එකක්.",
    },
    "dead-letter-queue": {
      term: "Dead-letter queue",
      definition: "අනිත් ඒවා හිර නොවෙන්න, යවන්න බැරි messages වෙනම තියන තැනක්.",
    },
    "best-effort-storage": {
      term: "Best-effort storage",
      definition: "සාමාන්‍ය storage එක: ඉඩ ඉවර වුණොත් browser එකට clear කරන්න පුළුවන්.",
    },
    "persistent-storage": {
      term: "Persistent storage",
      definition: "තනියම clear කරන්නේ නැහැ කියලා browser එක එකඟ වුණ storage එකක්.",
    },
  },
};
