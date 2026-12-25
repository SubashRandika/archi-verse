import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Graceful Degradation module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and
 * the parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/graceful-degradation.md (approved 2026-12-25).
 */
export const si: LocaleText = {
  chapters: {
    "must-stay-on": "නිවෙන්න බැරි දේවල්",
    "switching-off": "නිවන හැටි",
    "lights-back-on": "ආයෙත් පත්තු කරන හැටි",
  },
  scenarios: {
    "switch-in-the-dark": {
      title: "Switch එක තිබ්බේ කළුවරේ",
      summary: "Switchboard එක කැඩෙනවා, මුළු shop එකම ඒකත් එක්ක යනවා.",
    },
    "on-off-on-off": {
      title: "On, off, on, off",
      summary: "පැති දෙකටම එක සීමාවයි, ඉතින් ideas දවස පුරාම එනවා, යනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "get-page": "Kettle එකේ page එක දෙන්න",
    "full-page": "Kettle එකයි, අනිත් ඔක්කොමයි",
    "popular-page": "Kettle එකයි, ජනප්‍රිය දේවලුයි",
    "plain-page": "Kettle එකයි, Buy button එකයි",
    "error-page": "සමාවෙන්න, මොකක්හරි වැරදුණා",
    "press-buy": "Kettle එක ගන්න",
    paid: "විකුණුවා!",
    "get-ideas": "Kai තව මොනවටද කැමති වෙන්නේ?",
    "ok-ideas": "Teapot එකකුයි, cups දෙකකුයි",
    "wrong-ideas": "Kettles, kettles, තවත් kettles",
    "get-reviews": "Kettle එක ගැන මිනිස්සු මොකද හිතන්නේ?",
    "ok-reviews": "තරු 4.6යි, reviews ටිකයි",
    unavailable: "දැනට වැඩ නැහැ",
    list: "වැඩ කරන්නම ඕනේ දේවල්, ඉන්න පුළුවන් දේවල්",
    "get-switches": "On තියෙන්නේ මොන switches ද?",
    "switches-off": "Ideas off",
    "switches-on": "Ideas on",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Web page",
      beginner: {
        summary: "Current එක ගිය හවස, ගෙදර සාලේ. එළියක් තියෙනවද, නැද්ද?",
        analogy: "Shop එකක window එක වගේ: දොර ඇරෙනවා නම්, හිස් තැන් කීපයක් තිබ්බට කමක් නැහැ.",
        jobs: ["Kettle එකයි ඒකේ ගාණයි පෙන්නනවා", "Buy button එක තියෙන්නේ මෙතන"],
      },
      advanced: {
        summary:
          "Kettle එකේ page එක. හැම වෙලේම වැඩ කරන්න ඕනේ එක වැඩක් තියෙනවා, ඒ තමයි ගන්න එක. අමතර දේවල් නැති වෙන්න පුළුවන්.",
        howItWorks:
          "Shop API එක එවන දේ මේකෙන් පෙන්නනවා. Ideas, reviews නැත්නම් ඒ boxes දාන්නේ නැහැ. Browser එකට 3D බැරි නම් photo එකක් පෙන්නනවා.",
        responsibilities: [
          "අමතර දේවල් එකක්වත් නැතුව වැඩ කරන්න",
          "Browser එකට පුළුවන් මොනවද කියලා අහලා තෝරන්න",
        ],
        inputs: ["Page එකේ data, සම්පූර්ණ නැත්නම් සරල"],
        outputs: ["Kai ට පේන දේ", "Kai ගේ order එක"],
        technologies: ["HTML, CSS and JavaScript"],
        examples: ["kettle එකයි Buy එකයි ✓", "3D නෙවෙයි, photo එකක්"],
        advantages: ["මිනිස්සුන්ට ආපු වැඩේ තාමත් කරගන්න පුළුවන්"],
        limitations: ["නරක දවසක ටිකක් සරලයි"],
      },
      talksTo: ["Shop API"],
    },
    shop: {
      name: "Shop API",
      kind: "Web server",
      beginner: {
        summary: "Plug කරන්නේ මොනවද කියලා තීරණය කරන ලොකු කෙනා.",
        analogy: "Salad එක නැති වුණත්, ඔයාට කෑම එක ගේන cook කෙනෙක් වගේ.",
        jobs: ["Page එක එකතු කරලා හදනවා", "ඉන්න පුළුවන් දේවල් අතාරිනවා"],
      },
      advanced: {
        summary:
          "Services කීපයකින් page එක එකතු කරලා හදනවා. නැතුව බැරි මොනවද, කොච්චර වෙලා ඉන්නවද, වැඩ වැඩි කොයි වෙලාවෙද කියලා මේක දන්නවා.",
        howItWorks:
          "හැම service එකකින්ම අහන්නේ කාල සීමාවක් එක්ක. අමතර දෙයක් උත්තර දෙන්නේ නැත්නම්, නිවලා නම්, නැත්නම් queue එක දිග වැඩි නම්, page එක යවන්නේ ඒක නැතුව.",
        responsibilities: [
          "හැම අමතර දෙයක්ම නැති වෙන්න පුළුවන් දෙයක් විදිහට බලන්න",
          "Switches වල copy එකක් memory එකේ තියාගන්න",
          "Queue එක දිග වුණාම අමතර දේවල් අතාරින්න",
        ],
        inputs: ["Page එකෙන් එන requests", "Switches", "Services වලින් එන උත්තර"],
        outputs: ["සම්පූර්ණ page එකක්, නැත්නම් සරල එකක්"],
        technologies: ["Node.js", "A Backend for Frontend", "An API gateway"],
        examples: ["ideas නැතත් කමක් නැහැ", "queue දිගයි: extras නැහැ"],
        advantages: ["අතාරින්නේ මොනවද කියලා තීරණය කරන්නේ එක තැනකින්"],
        limitations: ["දෙයක් අතාරින හැම විදිහක්ම test කරන්න ඕනේ"],
      },
      talksTo: ["Kai’s page", "Switchboard", "Checkout", "Ideas", "Reviews"],
    },
    switches: {
      name: "Switchboard",
      kind: "Feature switches",
      beginner: {
        summary: "බිත්තියේ තියෙන switches, එක දේකට එකක් ගානේ. Off මොනවද කියලා ඕනේ කෙනෙක්ට පේනවා.",
        analogy: "යට නම ලියපු light switches පේළියක් වගේ.",
        jobs: ["අමතර දෙයක් නිවනවා, ආයෙත් පත්තු කරනවා", "Off තියෙන දේවල් පෙන්නනවා"],
      },
      advanced: {
        summary:
          "නැතුව පුළුවන් හැම feature එකකටම switch එකක් මේකේ තියෙනවා. Shop එක දුවද්දීම මිනිස්සුන්ට ඒවා මාරු කරන්න පුළුවන්. Shop API එක copy එකක් තියාගන්නවා.",
        howItWorks:
          "කවුරුහරි value එකක් මාරු කරනවා, තත්පර කීපෙකට පස්සේ හැම server එකක්ම ඒක කියවනවා. අලුත් release එකක් ඕනේ නැහැ.",
        responsibilities: [
          "නිව්වේ කවුද, කවද්ද, ඇයි කියලා පෙන්නන්න",
          "Features ආයෙත් දාද්දී මුලින් ටික දෙනෙක්ට දෙන්න",
        ],
        inputs: ["කෙනෙක් කරන වෙනසක්"],
        outputs: ["හැම switch එකකම value එක"],
        technologies: ["A feature flag service", "A small table or file that every server reads"],
        examples: ["ideas: off", "10 %, 20 %, 30 %…"],
        advantages: ["තත්පර කීපයකින් වැඩ, release එකක් ඕනේ නැහැ"],
        limitations: [
          "මේකත් කැඩෙන්න පුළුවන්, ඉතින් servers වලට මේක නැතුව ඉන්න පුළුවන් වෙන්න ඕනේ",
          "Off තියෙන switch එකක් අමතක වෙන්න ලේසියි",
        ],
      },
      talksTo: ["Shop API"],
    },
    checkout: {
      name: "Checkout",
      kind: "Service එකක්",
      beginner: {
        summary: "Fridge එක. මොනවා වුණත් මේක on.",
        analogy: "Shop එකක cashier වගේ: එතන කවුරුත් නැත්නම්, කාටවත් මුකුත් ගෙදර ගෙනියන්න බැහැ.",
        jobs: ["Kettle එක විකුණනවා"],
      },
      advanced: {
        summary:
          "Kettle එක විකුණනවා. මේක තියෙන්නේ වැඩ කරන්නම ඕනේ පාරේ, ඉතින් අමතර කිසිම දෙයක් මත රඳා පවතින්න බැහැ.",
        howItWorks:
          "සල්ලි අරගෙන order එක ලියාගන්නවා. ඒකට ඕනේ නැති දේවල් වලට කෙටි කාල සීමාවක් තියෙනවා, නැත්නම් ඒවා කරන්නේ පස්සේ.",
        responsibilities: ["පුළුවන් තරම් අඩු services ගාණක් ඕනේ වෙන්න", "අමතර දෙයක් එනකම් වැඩි වෙලා ඉන්න එපා"],
        inputs: ["Order එකක්"],
        outputs: ["විකුණුවා, නැත්නම් නැහැ"],
        technologies: ["A service with its own database", "A payment provider"],
        examples: ["තත්පර 0.3යි, යනවා", "599න් 599ම විකුණුවා ✓"],
        advantages: ["අනිත් ඔක්කොම වගේ off වෙලාවෙත් මේක වැඩ"],
        limitations: ["මේක වැඩ නැත්නම් සරල විදිහක් නැහැ: shop එකට විකුණන්න බැහැ"],
      },
      talksTo: ["Shop API", "Ideas"],
    },
    ideas: {
      name: "Ideas",
      kind: "Service එකක්",
      beginner: {
        summary: "TV එක. තිබ්බොත් ලස්සනයි, ඒත් මුලින්ම නිවන්නේ මේක.",
        analogy: "Shop එකක දාන music වගේ: ලස්සනයි, ඒත් කවුරුත් එන්නේ ඒකට නෙවෙයි.",
        jobs: ["Kai කැමති වෙන්න පුළුවන් තව දේවල් හොයනවා"],
      },
      advanced: {
        summary:
          "හැම කෙනෙක්ටම “You may also like” හොයලා දෙනවා. ඒක ලොකු වැඩක්, ඒත් කවුරුත් shop එකට එන්නේ ඒකට නෙවෙයි.",
        howItWorks:
          "හැම කෙනෙක්ටම products තෝරනවා, හොයාගත්ත දේවල් මතක තියාගන්නවා. හිස් memory එකක් එක්ක පටන් ගත්තම, හැම උත්තරේකටම ගොඩක් වැඩි වෙලාවක් යනවා.",
        responsibilities: ["ජනප්‍රිය දේවල් වගේ, වියදම අඩු විදිහකුත් තියාගන්න", "නැවතිලා ආයෙත් එද්දී හෙමින් එන්න"],
        inputs: ["කෙනාවයි, page එකේ තියෙන product එකයි"],
        outputs: ["Products කීපයක්"],
        technologies: ["A recommendation service", "A cache"],
        examples: ["Kai ටම තෝරපුවා ✓", "ඕනකමින්ම off"],
        advantages: ["දේවල් හොයාගන්න මිනිස්සුන්ට උදව් කරනවා"],
        limitations: ["හැම page එකකටම ලොකු වැඩක් යනවා"],
      },
      talksTo: ["Shop API", "Checkout"],
    },
    reviews: {
      name: "Reviews",
      kind: "Service එකක්",
      beginner: {
        summary: "Radio එක. නැති වුණාම දැනෙනවා, ඒත් එක හවසකට නැතුව ඉන්න පුළුවන්.",
        analogy: "යාළුවෙක්ගේ උපදෙසක් වගේ: තිබ්බොත් හොඳයි, නැතුවත් තීරණයක් ගන්න පුළුවන්.",
        jobs: ["අනිත් අය හිතන දේ Kai ට කියනවා"],
      },
      advanced: {
        summary: "තරුයි reviews ටිකයි තියෙන්නේ මේකේ. තෝරගන්න මේවා උදව් වෙනවා, ඉතින් නිවන්නේ ideas වලට පස්සේ.",
        howItWorks: "එක product එකක තරුයි reviews කීපයකුයි යවනවා, ගොඩක් වෙලාවට cache එකෙන්.",
        responsibilities: ["ඉක්මනට උත්තර දෙන්න, නැත්නම් දෙන්නම එපා"],
        inputs: ["Product එකක්"],
        outputs: ["තරු සහ reviews"],
        technologies: ["A service with its own database", "A cache"],
        examples: ["වැඩ කළොත් හොඳයි", "දැනට off"],
        advantages: ["තීරණයක් ගන්න මිනිස්සුන්ට උදව් කරනවා"],
        limitations: ["“My reviews” page එකේදී මේක අමතර දෙයක් නෙවෙයි"],
      },
      talksTo: ["Shop API"],
    },
  },
  badges: {
    down: "වැඩ නැහැ ✗",
    "one-missing": "එකක් අඩුයි: නවත්තනවා ✗",
    closed: "කඩේ වහලද? ✗",
    "nobody-comes": "ඇරලා, කවුරුත් නැහැ",
    "fine-without": "ideas නැතත් කමක් නැහැ",
    "kettle-and-buy": "kettle එකයි Buy එකයි ✓",
    "what-for": "Kai ආවේ මොකටද?",
    must: "වැඩ කරන්නම ඕනේ",
    should: "වැඩ කළොත් හොඳයි",
    nice: "තිබ්බොත් ලස්සනයි",
    "the-list": "list එක, පස්සෙට",
    "no-answer": "උත්තරයක් නැහැ…",
    "pressed-buy": "Buy එබුවා",
    "waiting-ideas": "Ideas එනකම් ඉන්නවා…",
    stuck: "Buy එක හිර වුණා ✗",
    "short-wait": "තත්පර 0.3යි, යනවා",
    mine: "ඒක මගේ ✓",
    "for-kai": "Kai ටම තෝරපුවා ✓",
    "too-slow": "තෝරන්න හෙමින් වැඩියි",
    popular: "එහෙනම් ජනප්‍රිය ඒවා",
    "no-ideas": "අද ideas නැහැ",
    photo: "3D නෙවෙයි, photo එකක්",
    "selling-always": "දිගටම විකුණනවා ✓",
    "nine-kettles": "kettle → kettles 9ක්?",
    slow: "ඔක්කොම හෙමින්",
    "ideas-off": "ideas: off",
    "ok-no-ideas": "හරි, ideas එපා",
    "on-purpose": "ඕනකමින්ම off",
    "quick-again": "ආයෙත් ඉක්මන් ✓",
    "too-much": "1.4 × වැඩ වැඩියි",
    "sold-48": "599න් 48යි විකුණුවේ ✗",
    "still-waiting": "තාම ඉන්නවා ✗",
    "no-extras": "queue දිගයි: extras නැහැ",
    "off-for-now": "දැනට off",
    "sold-599": "599න් 599ම විකුණුවා ✓",
    "got-it": "ගත්තා ✓",
    "list-gone": "list එක? ඒක නැහැ ✗",
    "error-page": "error page එකක් ✗",
    "one-in-100": "හැමදාම, 100න් 1ක්",
    "list-back": "list එක ආවා ✓",
    back: "ආයෙත් ආවා ✓",
    "on-for-all": "ideas: හැමෝටම on",
    "turned-away": "2,517ක් හරවලා යැව්වා ✗",
    "bit-by-bit": "10 %, 20 %, 30 %…",
    "keeping-up": "කරගන්න පුළුවන් ✓",
    "ideas-back": "ideas ආයෙත් ආවා ✓",
    "still-off": "තාමත් off ද?",
    "all-on": "ඔක්කොම on ✓",
    "no-switches": "switches නැහැ: නවතිනවා ✗",
    well: "මම හොඳින්!",
    "me-too": "මමත්!",
    "two-minutes": "විනාඩි 2කට කලින් ඒවා",
    "new-here": "අලුත්: extras නැහැ",
    selling: "විකුණනවා ✓",
    "95-off": "95 %: ideas off",
    "60-on": "60 %: ideas on",
    "226-times": "පැයට 226 පාරක් ✗",
    "there-gone": "තියෙනවා? නැහැ? ✗",
    "60-still-off": "60 %: තාමත් off",
    "45-on": "45 %ට අඩුයි: ideas on",
    "80-calm": "80 %, නිස්කලංකයි ✓",
    steady: "ලස්සනට තියෙනවා ✓",
  },
  glossary: {
    "graceful-degradation": {
      term: "Graceful degradation",
      definition: "මොකක්හරි fail වුණාම, නැත්නම් වැඩ වැඩි වුණාම, කරන දේවල් අඩු කරලා, වැදගත්ම දේ දිගටම කරන එක.",
    },
    dependency: {
      term: "Dependency",
      definition: "System එකේ කොටසකට වෙන තැනකින් ඕනේ වෙන දෙයක්.",
    },
    "core-feature": {
      term: "Core feature",
      definition: "මිනිස්සු ආපු වැඩේ. ඒක වැඩ නැත්නම්, අනිත් කිසිම දෙයකින් වැඩක් නැහැ.",
    },
    "hard-dependency": {
      term: "Hard dependency",
      definition: "නැතුව වැඩ කරන්නම බැරි දෙයක්. ඒක fail වුණාම ඔයාත් fail වෙනවා.",
    },
    "soft-dependency": {
      term: "Soft dependency",
      definition: "තිබ්බොත් හොඳයි, ඒත් නැතුව වැඩ කරන්න පුළුවන් දෙයක්.",
    },
    timeout: {
      term: "Timeout",
      definition: "උත්තරයක් නැතුව ඉස්සරහට යන්න කලින්, ඒක එනකම් ඉන්න දිගම කාලය.",
    },
    "degraded-mode": {
      term: "Degraded mode",
      definition: "මොකක්හරි කැඩිලා හරි නිවලා හරි තියෙද්දී, වැඩ කරන සරල විදිහ.",
    },
    "feature-detection": {
      term: "Feature detection",
      definition: "දෙයක් පාවිච්චි කරන්න කලින්, ඒක පුළුවන්ද කියලා browser එකෙන් අහන එක.",
    },
    "progressive-enhancement": {
      term: "Progressive enhancement",
      definition:
        "හැමෝටම වැඩ කරන සරල page එකකින් පටන් අරගෙන, browser එකට පුළුවන් තැන් වල තව දේවල් එකතු කරන එක.",
    },
    "kill-switch": {
      term: "Kill switch",
      definition: "System එක දුවද්දීම feature එකක් නිවන switch එකක්.",
    },
    "feature-flag": {
      term: "Feature flag",
      definition: "අලුත් release එකක් නැතුව feature එකක් on හෝ off කරන value එකක්.",
    },
    overload: {
      term: "Overload",
      definition: "වෙලාවට කරන්න පුළුවන් ප්‍රමාණෙට වඩා වැඩ එන එක.",
    },
    "load-shedding": {
      term: "Load shedding",
      definition: "ඉතුරු ඒවා වෙලාවට ඉවර කරන්න, requests සමහරක් හරවලා යවන එක.",
    },
    queue: {
      term: "Queue",
      definition: "තමන්ගේ වාරේ එනකම් බලාගෙන ඉන්න වැඩ.",
    },
    "cold-cache": {
      term: "Cold cache",
      definition: "තාම හිස් cache එකක්, ඉතින් හැම උත්තරයක්ම මුල ඉඳන් හොයන්න වෙනවා.",
    },
    "ramp-up": {
      term: "Ramp-up",
      definition: "Requests ඔක්කොම එකපාර නෙවෙයි, ටිකෙන් ටික ආයෙත් ඇතුළට ගන්න එක.",
    },
    "safe-default": {
      term: "Safe default",
      definition: "ඇත්ත value එක කාටවත් කියන්න බැරි වෙලාවට පාවිච්චි කරන value එක.",
    },
    threshold: {
      term: "Threshold",
      definition: "දෙයක් on හෝ off වෙන සීමාව.",
    },
    hysteresis: {
      term: "Hysteresis",
      definition:
        "අතර පරතරයක් තියෙන සීමා දෙකක්: එකක් off වලට, අනිත් එක on වලට. දේවල් නිතර නිතර මාරු වෙන එක ඒකෙන් නවතිනවා.",
    },
  },
};
