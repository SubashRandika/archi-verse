import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Progressive Enhancement module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and
 * the parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/progressive-enhancement.md (approved 2026-12-25).
 */
export const si: LocaleText = {
  chapters: {
    "bake-the-cake": "මුලින්ම cake එක",
    "icing-and-candles": "Icing සහ candles",
    "a-slice-for-everybody": "හැමෝටම කෑල්ලක්",
  },
  scenarios: {
    "half-a-script": {
      title: "Script එකෙන් බාගයයි",
      summary: "Script එක Buy button එක බාරගන්නවා, ඊට පස්සේ crash වෙනවා.",
    },
    "nobody-tried": {
      title: "සාමාන්‍ය විදිහ කවුරුත් බැලුවේ නැහැ",
      summary: "අලුත් server එකට script එක තේරෙනවා, form එක තේරෙන්නේ නැහැ.",
    },
  },
  steps: siSteps,
  messages: {
    "get-page": "Kettle එකේ page එක දෙන්න",
    "empty-page": "හිස් page එකකුයි, script එකක නමකුයි",
    "full-html": "Kettle එකයි, ගාණයි, link එකකුයි",
    "button-page": "Kettle එකයි, script එකට button එකකුයි",
    "form-page": "Kettle එකයි, ඇත්ත form එකකුයි",
    drawn: "Script එක ඇඳපු page එක",
    "tap-link": "Reviews වලට යන්න ඕනේ",
    "get-reviews": "Reviews ටික දෙන්න",
    "reviews-page": "Reviews ටික",
    "script-tag": "මේ page එකට script එකක් තියෙනවා",
    "get-script": "Script එක දෙන්න",
    script: "Script එක",
    "style-tag": "මේ page එකට styles තියෙනවා",
    "get-css": "Styles ටික දෙන්න",
    css: "සරල දෙයකුයි, අලුත් දෙයකුයි",
    listen: "මෙතනින් පස්සේ කවුරුහරි ගන්නවා නම් මට කියන්න",
    "tap-buy": "Buy!",
    "fill-it-in": "මුලින් මේක පුරවන්න",
    "order-form": "Kettles දෙකක්, form එකෙන්",
    "thanks-page": "විකුණුවා! ස්තුති page එකට යන්න",
    "submit-event": "කවුරුහරි ගන්න හදනවා",
    "order-fetch": "Kettles දෙකක්, script එකෙන්",
    "order-json": "Kettles දෙකක්, JSON විදිහට",
    "ok-json": "විකුණුවා!",
    "ordered-note": "Order කළා: kettles 2ක්",
    unsupported: "මට ඒක කියවන්න බැහැ",
    "ask-browser": "ඔයා මොන browser එකද?",
    "user-agent": "මම අලුත් එකක්!",
    "show-3d": "මේ තියෙන්නේ 3D kettle එක",
    "ask-3d": "3D පුළුවන්ද?",
  },
  components: {
    phone: {
      name: "Kai’s phone",
      kind: "අලුත් browser එකක්",
      beginner: {
        summary: "හැම දෙයක්ම ඕනේ අමුත්තෙක්: cake, icing, candles.",
        analogy: "ලොකු crayons පෙට්ටියක් වගේ: හැම පාටක්ම තියෙනවා.",
        jobs: ["අමතර දේවල් ඔක්කොමත් එක්ක page එක පෙන්නනවා"],
      },
      advanced: {
        summary:
          "අමතර දේවල් ඔක්කොම පුළුවන් අලුත් browser එකක්. Connection එක හෙමින් නම්, මේකත් ටික වෙලාවක් script එකක් නැතුව ඉන්නවා.",
        howItWorks:
          "HTML එක ආව ගමන් පෙන්නනවා. ඊට පස්සේ styles එකතු කරනවා, අන්තිමට script එක. Script එක දුවනකම් වැඩ කරන්නේ links සහ forms විතරයි.",
        responsibilities: ["HTML එක එකපාරම පෙන්නන්න", "අමතර දේවල් එද්දී එකතු කරන්න"],
        inputs: ["HTML, CSS and JavaScript", "Kai ඔබන දේවල්"],
        outputs: ["Kai ට පේන දේ", "Kai ගේ order එක"],
        technologies: ["A current version of Chrome, Safari or Firefox"],
        examples: ["පුළුවන්! 3D ✓", "ගත්තා, අලුත් page නැහැ ✓"],
        advantages: ["Page එකේ හොඳම version එක ලැබෙනවා"],
        limitations: ["Script එක එන්න කලින් කෙනෙක්ට button එක ඔබන්න පුළුවන්"],
      },
      talksTo: ["HTML"],
    },
    tablet: {
      name: "Old tablet",
      kind: "පරණ browser එකක්",
      beginner: {
        summary: "සාමාන්‍ය cake කෑල්ලකින් සතුටු වෙන අමුත්තෙක්.",
        analogy: "Gears නැති පරණ bicycle එකක් වගේ: හෙමින්, ඒත් යන තැනට යනවා.",
        jobs: ["Page එකේ වචනයි links ටිකයි පෙන්නනවා", "Form එක යවනවා"],
      },
      advanced: {
        summary:
          "පරණ browser එකක්. HTML කියවනවා, forms යවනවා, ඒත් හැම අලුත් feature එකක්ම දන්නේ නැහැ, 3D පෙන්නන්නත් බැහැ.",
        howItWorks:
          "නොදන්න HTML සහ CSS මඟහරිනවා. Script එකක් වෙනස්: කියවන්න බැරි එක පේළියකින් මුළු script එකම නවතිනවා.",
        responsibilities: ["තේරෙන දේ පෙන්නන්න", "ඉතුරු ටික error එකක් නැතුව මඟහරින්න"],
        inputs: ["HTML, CSS and JavaScript", "Kai ඔබන දේවල්"],
        outputs: ["සරල page එකක්", "ඒ order එකම"],
        technologies: ["An older browser", "Reader modes and text browsers"],
        examples: ["එකකට යටින් එකක් ✓", "බැහැ. Photo එක ✓"],
        advantages: ["Kai ට තාමත් කියවන්නයි ගන්නයි පුළුවන්"],
        limitations: ["අලුත් features ලැබෙන්නේ නැහැ", "තමන් ගැන කියන දේ වැරදි වෙන්න පුළුවන්"],
      },
      talksTo: ["HTML"],
    },
    html: {
      name: "HTML",
      kind: "Page එක",
      beginner: {
        summary: "ඇත්තම cake එක තමයි මේක.",
        analogy: "කතා පොතක වචන වගේ: පින්තූර නැති වුණත් කතාව තියෙනවා.",
        jobs: ["වචන, links, Buy form එක තියෙන්නේ මේකේ"],
      },
      advanced: {
        summary:
          "අන්තර්ගතය, links, forms. හැමෝටම ලැබෙන එකම layer එක මේක, ඉතින් වැදගත් හැම දෙයක්ම තියෙන්නේ මෙතන.",
        howItWorks:
          "යවන්න කලින් server එක kettle එක HTML එකට දානවා. Link එකකින් යන හැටියි, form එකක් යවන හැටියි browser එක තනියම දන්නවා.",
        responsibilities: [
          "වැදගත් අන්තර්ගතය ඔක්කොම තියාගන්න",
          "අනිත් layers දෙක නැතුව වැඩ කරන්න",
          "Form එක යන්නේ කොහාටද කියලා action, method වලින් කියන්න",
        ],
        inputs: ["Server එකේ තියෙන kettle එකේ data"],
        outputs: ["කියවන්නයි පාවිච්චි කරන්නයි පුළුවන් page එකක්"],
        technologies: ["HTML", "Server-side rendering", "Static site generation"],
        examples: ["kettle, ගාණ, links", "ඇත්ත form එකක්"],
        advantages: ["හැම තැනම වගේ වැඩ", "මුලින්ම එන නිසා මුලින්ම පාවිච්චි කරන්න පුළුවන්"],
        limitations: ["හැම order එකකටම අලුත් page එකක් ඕනේ", "3D නැහැ, තනියම හෙලවෙන දේවලුත් නැහැ"],
      },
      talksTo: ["Kai’s phone", "Old tablet", "CSS", "JavaScript", "Shop server"],
    },
    css: {
      name: "CSS",
      kind: "Styles",
      beginner: {
        summary: "Icing එක. Cake එක ලස්සන කරන්නේ මේකෙන්.",
        analogy: "ඇඳුම් වගේ: ඒවා මාරු කළත්, ඉන්නේ ඔයාමයි.",
        jobs: ["Page එක පේන්න ඕනේ කොහොමද කියලා කියනවා"],
      },
      advanced: {
        summary:
          "පෙනුම. නොදන්න දේවල් browser එක මඟහරිනවා, ඉතින් පරණ browsers කඩන්නේ නැතුව අලුත් දේවල් දාන්න පුළුවන්.",
        howItWorks:
          "මුලින් සරල value එක, ඊට පස්සේ අලුත් එක. දිනන්නේ browser එකට තේරෙන අන්තිම එක. @supports එක්ක, මුළු block එකක්ම ගණන් ගන්නේ browser එක ඒ feature එක දන්නවා නම් විතරයි.",
        responsibilities: ["මුලින් සරල layout එකක් තියාගන්න", "අලුත් layouts ඒක උඩට එකතු කරන්න"],
        inputs: ["Page එකේ HTML"],
        outputs: ["පාට, ප්‍රමාණ, columns"],
        technologies: ["CSS", "@supports", "Media queries"],
        examples: ["පුළුවන් නම් columns 2ක්", "නොදන්න දේ මඟහරින්න"],
        advantages: ["නොදන්න දේ මඟහරින්නේ error එකක් නැතුව"],
        limitations: ["Selectors list එකක නොදන්න එකක් තිබ්බොත් මුළු rule එකම අයින් වෙනවා"],
      },
      talksTo: ["HTML", "Shop server"],
    },
    js: {
      name: "JavaScript",
      kind: "Script එක",
      beginner: {
        summary: "Candles. හරිම ලස්සනයි, ඒත් කවුරුත් ඒවා කන්න බලාගෙන නැහැ.",
        analogy: "බර උස්සන්න උදව් කරන යාළුවෙක් වගේ: හිටියොත් හොඳයි, තනියමත් යන්න පුළුවන්.",
        jobs: ["Kettle එක 3D වලින් පෙන්නනවා", "අලුත් page එකක් නැතුව order එක යවනවා"],
      },
      advanced: {
        summary: "අමතර දේවල්. දැනටමත් වැඩ කරන දේ තවත් හොඳ කරනවා, බාරගන්නේ ලෑස්ති වුණාම විතරයි.",
        howItWorks:
          "මේක එන්නේ අන්තිමට. Browser එකට පුළුවන් මොනවද කියලා අහලා, හැම දෙයක්ම ලෑස්ති කරලා, ඊට පස්සේ form එක බාරගන්නවා. යවන්නේ ඒ fields ටිකම, ඒ address එකටම.",
        responsibilities: [
          "අලුත් දෙයක් පාවිච්චි කරන්න කලින් අහන්න",
          "බාරගන්නේ අන්තිමට",
          "බාරගත්ත දේවල් වල progress සහ errors පෙන්නන්න",
        ],
        inputs: ["Page එකේ HTML", "Kai ඔබන දේවල්"],
        outputs: ["අලුත් page එකක් නැතුව orders", "3D kettle එක"],
        technologies: ["JavaScript", "React", "Next.js"],
        examples: ["3D පුළුවන්ද?", "මෙතනින් එහාට මම"],
        advantages: ["Page එක වේගවත්, පාවිච්චි කරන්නත් ලේසියි"],
        limitations: ["පරක්කු වෙන්න, block වෙන්න, කැඩෙන්න පුළුවන්", "එක වැරැද්දකින් ඔක්කොම නවතින්න පුළුවන්"],
      },
      talksTo: ["HTML", "Shop server"],
    },
    server: {
      name: "Shop server",
      kind: "Web server",
      beginner: {
        summary: "Cake එක හදන kitchen එක.",
        analogy: "හෙමින් කිව්වත්, සිංදුවකින් කිව්වත්, හැමෝටම ඇහුම්කන් දෙන baker කෙනෙක් වගේ.",
        jobs: ["Kettle එක ඇතුළේ තියෙන page එක යවනවා", "Orders ගන්නවා"],
      },
      advanced: {
        summary:
          "අන්තර්ගතයත් එක්ක page එක යවනවා. Form එකකින් ආවත්, script එකකින් ආවත්, orders ගන්නේ එකම address එකෙන්.",
        howItWorks:
          "Order එක කියවලා, check කරලා, kettle එක විකුණනවා. Script එකකට JSON යවනවා. Browser එකකට 303 එකක් යවනවා, ඒක ස්තුති page එකට යනවා.",
        responsibilities: [
          "අන්තර්ගතය HTML එකට දාන්න",
          "කවුරු එව්වත්, හැම order එකක්ම check කරන්න",
          "Script එක වගේම form එකත් තේරුම් ගන්න",
        ],
        inputs: ["Pages සහ files ඉල්ලන requests", "Orders"],
        outputs: ["HTML, CSS and JavaScript", "අලුත් page එකක්, නැත්නම් JSON"],
        technologies: ["Node.js", "Next.js", "Any server that can send HTML"],
        examples: ["එකම order, එකම දොර", "kettles 2ක් විකුණුවා ✓"],
        advantages: ["ගාණවල්, සීමා, checks ලියන්නේ එක පාරයි"],
        limitations: ["සාමාන්‍ය විදිහ test කරන්නේ නැත්නම්, ඒක කැඩුණාම කවුරුත් දැනගන්නේ නැහැ"],
      },
      talksTo: ["HTML", "CSS", "JavaScript"],
    },
  },
  badges: {
    "nothing-yet": "තාම මුකුත් නැහැ",
    draw: "page එක මම අඳින්නම්",
    kettle: "kettle එක ✓",
    lost: "එන අතරේ නැති වුණා ✗",
    blank: "හිස් page එකක් ✗",
    "has-content": "kettle, ගාණ, links",
    "not-here": "තාම ආවේ නැහැ",
    "can-read": "කියවන්න පුළුවන් ✓",
    reviews: "reviews ✓",
    "real-form": "ඇත්ත form එකක්",
    "not-needed": "මේකට ඕනේ නැහැ",
    "how-many": "කීයක්ද? ලියන්න",
    sold: "kettles 2ක් විකුණුවා ✓",
    "thank-you": "ස්තුතියි ✓",
    "two-if-you-can": "පුළුවන් නම් columns 2ක්",
    "two-columns": "columns 2ක් ✓",
    skip: "නොදන්න දේ මඟහරින්න",
    "one-under": "එකකට යටින් එකක් ✓",
    "which-browser": "ඔයා මොන browser එකද?",
    "im-new": "මම අලුත් එකක්!",
    "empty-box": "හිස් box එකක් ✗",
    "can-3d": "3D පුළුවන්ද?",
    "no-photo": "බැහැ. Photo එක ✓",
    "yes-3d": "පුළුවන්! 3D ✓",
    "take-it": "මෙතනින් එහාට මම",
    "no-new-page": "ගත්තා, අලුත් page නැහැ ✓",
    "same-order": "එකම order, එකම දොර",
    "on-the-way": "තාම එන ගමන්",
    hello: "එබුවා! හෙලෝ? ✗",
    bought: "ගත්තා ✓",
    "off-to-try": "බලන්න off කළා",
    "read-look-buy": "කියවන්න, ගන්න පුළුවන් ✓",
    "no-3d": "මෙතන 3D නැහැ",
    "photo-words": "photo එකයි වචනයි ✓",
    "a-test": "හැම පාරම test එකක් ✓",
    mine: "button එක මගේ!",
    crashed: "crash වුණා ✗",
    "not-allowed": "මට යවන්න දෙන්නේ නැහැ ✗",
    "buy-nothing": "Buy එබුවට වැඩක් නැහැ ✗",
    "get-ready": "මුලින් ලෑස්ති වෙනවා",
    "ill-send": "එහෙනම් මම යවන්නම්",
    "only-json": "මම කියවන්නේ JSON විතරයි",
    ordered: "order කළා ✓",
    "error-415": "error 415 ✗",
    "looks-fine": "මට නම් හරි වගේ",
    "both-kinds": "form, JSON දෙකම ✓",
    "tested-both": "දෙවිදිහම test කළා ✓",
  },
  glossary: {
    "progressive-enhancement": {
      term: "Progressive enhancement",
      definition:
        "හැමෝටම වැඩ කරන සරල page එකකින් පටන් අරගෙන, browser එකට පුළුවන් තැන් වල තව දේවල් එකතු කරන එක.",
    },
    baseline: {
      term: "Baseline",
      definition: "හැමෝටම වැඩ කරන්නම ඕනේ සරල version එක. මේ module එකේ නම්, සාමාන්‍ය cake එක.",
    },
    "semantic-html": {
      term: "Semantic HTML",
      definition: "පේන හැටි විතරක් නෙවෙයි, link එකක්ද, button එකක්ද, heading එකක්ද කියලා තේරුමත් කියන HTML.",
    },
    "form-submission": {
      term: "Form submission",
      definition: "Form එකේ කියලා තියෙන address එකට browser එක ඒකේ fields යවන එක.",
    },
    "post-redirect-get": {
      term: "Post/Redirect/Get",
      definition:
        "Order එකකට පස්සේ server එක browser එක වෙන page එකකට යවන එක. ඒ page එක ආයෙත් load කළාට order එක දෙපාරක් යන්නේ නැහැ.",
    },
    "feature-query": {
      term: "Feature query",
      definition: "Browser එක feature එකක් දන්නවා නම් විතරක් ගණන් ගන්න CSS block එකක්: @supports.",
    },
    "css-cascade": {
      term: "CSS cascade",
      definition: "Styles එකකට වඩා තියෙද්දී දිනන්නේ කොයි එකද කියලා තීරණය කරන නීති.",
    },
    "feature-detection": {
      term: "Feature detection",
      definition: "දෙයක් පාවිච්චි කරන්න කලින්, ඒක පුළුවන්ද කියලා browser එකෙන් අහන එක.",
    },
    "user-agent": {
      term: "User agent",
      definition: "Page එක ගේන program එකයි, තමන් කවුද කියලා ඒක කියන text එකයි.",
    },
    polyfill: {
      term: "Polyfill",
      definition: "Browser එකේ නැති feature එකක් එකතු කරන JavaScript.",
    },
    enhancement: {
      term: "Enhancement",
      definition: "දැනටමත් වැඩ කරන page එකක් උඩට දාන අමතර දෙයක්. ඒක නැතුවත් page එක වැඩ.",
    },
    "content-negotiation": {
      term: "Content negotiation",
      definition: "Browser එක හරි script එක හරි ඕනේ උත්තරේ වර්ගය කියනවා, server එක එකක් තෝරනවා.",
    },
    hydration: {
      term: "Hydration",
      definition: "Server එකෙන් ආපු HTML එකට JavaScript එක තමන්ගේ logic එකතු කරලා, ඒක වැඩ කරවන එක.",
    },
    "server-action": {
      term: "Server Action",
      definition: "React හෝ Next.js form එකකින් කෙලින්ම call කරන්න පුළුවන්, server එකේ තියෙන function එකක්.",
    },
    "graceful-degradation": {
      term: "Graceful degradation",
      definition: "මොකක්හරි fail වුණාම, නැත්නම් වැඩ වැඩි වුණාම, කරන දේවල් අඩු කරලා, වැදගත්ම දේ දිගටම කරන එක.",
    },
    "default-action": {
      term: "Default action",
      definition:
        "Form එකක් යවනවා වගේ, browser එක තනියම කරන දේ. Script එකකට preventDefault() වලින් ඒක නවත්තන්න පුළුවන්.",
    },
    "idempotency-key": {
      term: "Idempotency key",
      definition: "Order එකක් ආයෙත් යැව්වත් වෙනස් නොවෙන අංකයක්. ඒ නිසා ඒක වෙන්නේ එක පාරයි.",
    },
    "content-type": {
      term: "Content type",
      definition: "යවන්නේ මොන වගේ data ද කියලා කියන header එකක්. Form එකක්, JSON වගේ.",
    },
  },
};
