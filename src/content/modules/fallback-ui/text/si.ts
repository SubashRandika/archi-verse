import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Fallback UI module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and the
 * parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/fallback-ui.md (approved 2026-12-25).
 */
export const si: LocaleText = {
  chapters: {
    "while-you-wait": "බලාගෙන ඉන්නකම්",
    "doesnt-come": "ආවේ නැති වුණාම",
    "goes-on": "නාට්‍යය දිගටම යනවා",
  },
  scenarios: {
    "understudy-ill": {
      title: "වෙනුවට එන කෙනාටත් අසනීපයි",
      summary: "Fallback එකටත් ඕනේ කැඩිච්ච service එකමයි, ඉතින් මුළු page එකම නැති වෙනවා.",
    },
    "nobody-noticed": {
      title: "කවුරුත් දැක්කේ නැහැ",
      summary: "Fallback එක හොඳ වැඩියි, ඉතින් reviews සතියක්ම කැඩිලා තියෙනවා.",
    },
  },
  steps: siSteps,
  messages: {
    open: "මෙන්න page එකේ ඔයාගේ තැන",
    drawn: "මෙන්න පෙන්නන්න ඕනේ දේ",
    grey: "ඉඩ අල්ලලා තියන අළු හැඩයක්",
    words: "සරල වචන ටිකක්",
    "old-reviews": "දවසත් එක්ක, ඊයේ reviews",
    "press-buy": "Kettle එක ගන්න",
    again: "ආයෙත් try කරන්න",
    "get-price": "Kettle එක කීයද?",
    "get-ideas": "Kai තව මොනවටද කැමති වෙන්නේ?",
    "get-reviews": "Kettle එක ගැන මිනිස්සු මොකද හිතන්නේ?",
    "get-best": "Shop එකේ හොඳම reviews දෙන්න",
    report: "Box එකකට fallback එක ගන්න වුණා",
    "ok-price": "Kettle එක €29යි",
    "ok-ideas": "Kai ට ideas",
    popular: "හැමෝම කැමති දේවල්",
    "ok-reviews": "තරු 4.6යි, reviews ටිකයි",
    "ok-none": "තාම reviews නැහැ",
    "no-name": "නමක් නැති review එකක්",
    unavailable: "දැනට වැඩ නැහැ",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Web page",
      beginner: {
        summary: "බලන්න ආපු අයට පේන විදිහට, මුළු වේදිකාවම.",
        analogy: "සමහර නළුවෝ පරක්කු වෙන්න පුළුවන් වේදිකාවක් වගේ.",
        jobs: ["Boxes පෙන්නනවා", "එකක් නැති වුණත් දිගටම යනවා"],
      },
      advanced: {
        summary:
          "Kettle එකේ page එක. මොන කොටස් එකිනෙකා එනකම් ඉන්නවද, එකක් කැඩුණාම කොච්චරක් නැති වෙනවද කියලා තීරණය කරන්නේ මේක.",
        howItWorks:
          "හැම box එකකටම බලාගෙන ඉන්න තමන්ගේම Suspense එකකුයි, කැඩුණාම ගන්න තමන්ගේම error boundary එකකුයි තියෙනවා. ඒවාට පිටින් තියෙන දේ screen එකේම තියෙනවා.",
        responsibilities: ["හැම කොටසක්ම ලෑස්ති වුණ ගමන් පෙන්නන්න", "වෙනස් වුණ දේ සද්දෙන් කියන්න"],
        inputs: ["හැම box එකක්ම අඳින දේ"],
        outputs: ["Box එකක් නැති වුණත් පාවිච්චි කරන්න පුළුවන් page එකක්"],
        technologies: ["React", "Any other UI library"],
        examples: ["බලන්න දෙයක් තියෙනවා ✓", "kettle ✓, reviews ✗"],
        advantages: ["හෙමින් හෝ කැඩිච්ච එක කොටසකින් ඉතුරු ටික නවතින්නේ නැහැ"],
        limitations: ["Net එකක් නැත්නම්, කැඩිච්ච එක box එකක් එක්ක ඔක්කොම යනවා"],
      },
      talksTo: ["Price box", "You may also like", "Reviews box"],
    },
    price: {
      name: "Price box",
      kind: "UI component එකක්",
      beginner: {
        summary: "නාට්‍යයේ නැතුවම බැරි කොටස.",
        analogy: "Doctor කෙනෙක් වගේ: වෙන කවුරුත් ඒ වගේ රඟපාන්න හොඳ නැහැ.",
        jobs: ["ගාණ පෙන්නනවා", "Buy button එක තියෙන්නේ මෙතන"],
      },
      advanced: {
        summary:
          "ගාණයි Buy button එකයි. මේකට වෙනුවට දාන්න දෙයක් නැහැ, අනුමාන කරපු ගාණක් බොරු පොරොන්දුවක් වෙන නිසා.",
        howItWorks: "Shop API එකෙන් ගාණ අහනවා. ගාණක් නැත්නම් ඒක කියනවා, button එක දෙන්නේ නැහැ.",
        responsibilities: ["ඇත්ත ගාණ පෙන්නන්න, නැත්නම් නැහැ කියලා කියන්න"],
        inputs: ["Shop API එකෙන් එන ගාණ"],
        outputs: ["ගාණකුයි Buy button එකකුයි"],
        technologies: ["A UI component"],
        examples: ["ලෑස්තියි ✓", "ගාණ නැහැ: ගන්න බැහැ"],
        advantages: ["Shop එකට තියාගන්න බැරි පොරොන්දු දෙන්නේ නැහැ"],
        limitations: ["මේක නැති වුණාම කාටවත් ගන්න බැහැ"],
      },
      talksTo: ["Kai’s page", "Shop API"],
    },
    ideas: {
      name: "You may also like",
      kind: "UI component එකක්",
      beginner: {
        summary: "විවේකයේ තියෙන පොඩි නැටුමක්. ලස්සනයි, ඒත් නැතුවත් නාට්‍යය යනවා.",
        analogy: "වෙන කෙනෙක්ටත් ඒ තරම්ම හොඳට කියන්න පුළුවන් සින්දුවක් වගේ.",
        jobs: ["Kai කැමති වෙන්න පුළුවන් තව දේවල් පෙන්නනවා"],
      },
      advanced: {
        summary: "Kai ට ideas. Kai ට කියලා ඒවා නැත්නම්, ජනප්‍රිය ඒවා ඇති.",
        howItWorks:
          "Shop API එකෙන් ideas ඉල්ලනවා. ඒවා කාටද කියලා උත්තරේ තියෙනවා, ඉතින් box එකට හරි heading එක දාන්න පුළුවන්.",
        responsibilities: ["Ideas පෙන්නන්න, නැත්නම් හැමෝටම හරි යන දෙයක් පෙන්නන්න"],
        inputs: ["Shop API එකෙන් එන ideas"],
        outputs: ["Products කීපයක්"],
        technologies: ["A UI component"],
        examples: ["අද ජනප්‍රිය ඒවා"],
        advantages: ["වෙනුවට දෙයක් දාන්න ලේසියි, නැති වුණත් කරදරයක් නැහැ"],
        limitations: ["හැමෝටම දාන ideas, Kai ට හොයපු ඒවා තරම් හොඳ නැහැ"],
      },
      talksTo: ["Kai’s page", "Shop API"],
    },
    reviews: {
      name: "Reviews box",
      kind: "UI component එකක්",
      beginner: {
        summary: "නිතරම පරක්කු වෙන, හෙම්බිරිස්සාව තියෙන රජා.",
        analogy: "වෙනුවට කෙනෙක් ඕනේ නළුවෙක් වගේ.",
        jobs: ["අනිත් අය හිතන දේ පෙන්නනවා", "බැරි වුණාම ඒක කියනවා"],
      },
      advanced: {
        summary:
          "Kettle එක ගැන අනිත් අය හිතන දේ. මේක loading, හිස්, කැඩිලා, ලෑස්ති වෙන්න පුළුවන්, හැම එකක්ම වෙනස් විදිහකට පේන්න ඕනේ.",
        howItWorks:
          "බලාගෙන ඉන්නකම් Suspense හරි size එකේ placeholder එකක් පෙන්නනවා. කැඩුණොත් error boundary එකක් සරල වචන ටිකකුයි “Try again” එකයි පෙන්නනවා.",
        responsibilities: ["States හතර වෙන් කරලා පෙන්නන්න", "හැම fallback එකක්ම report කරන්න"],
        inputs: ["Reviews service එකෙන් එන reviews"],
        outputs: ["Reviews, වෙනුවට දෙයක්, නැත්නම් සරල වචන"],
        technologies: ["A UI component", "Suspense", "An error boundary"],
        examples: ["තාම නැහැ: මුලින්ම ලියන්න", "ඊයේ ඒවා: 4.6"],
        advantages: ["මේක විතරක් ආයෙත් ඉල්ලන්න පුළුවන්"],
        limitations: ["නිතරම පරක්කු වෙන service එකක් උඩ රඳා පවතිනවා"],
      },
      talksTo: ["Kai’s page", "Reviews service", "Shop API"],
    },
    api: {
      name: "Shop API",
      kind: "Web server",
      beginner: {
        summary: "වේදිකාව පිටිපස්සේ ඉඳන් ඇඳුම් දෙන අය.",
        analogy: "වෙනුවට කෙනෙක් කී පාරක් ආවද කියලත් ගණන් කරන කෙනෙක් වගේ.",
        jobs: ["ගාණ දන්නවා", "Kai ට ideas දෙනවා"],
      },
      advanced: {
        summary:
          "ගාණයි ideas ටිකයි තියෙන්නේ මේකේ. “කවුරුත් දැක්කේ නැහැ” scenario එකේ fallbacks ගණන් කරන්නෙත් මේක.",
        howItWorks:
          "හැම box එකකටම වෙන වෙනම උත්තර දෙනවා. Kai ට ideas හොයන්න බැරි නම් ජනප්‍රිය ඒවා යවලා, ඒක උත්තරේම කියනවා.",
        responsibilities: ["හැම box එකකටම වෙනම උත්තර දෙන්න", "Fallbacks ගණන් කරලා alarm එක ගහන්න"],
        inputs: ["Boxes වලින් එන requests", "Fallbacks ගැන reports"],
        outputs: ["ගාණ", "Ideas"],
        technologies: ["Node.js", "Any web server"],
        examples: ["අද 412යි: alarm!"],
        advantages: ["එක page එකකට නොපෙනෙන දේ පේනවා: කී පාරක් වෙනවද කියලා"],
        limitations: ["දන්නේ report කරපු fallbacks ගැන විතරයි"],
      },
      talksTo: ["Price box", "You may also like", "Reviews box"],
    },
    service: {
      name: "Reviews service",
      kind: "Web service",
      beginner: {
        summary: "රජාගේ ගෙදර අය. ඒ අය පරක්කු නම්, රජාත් පරක්කුයි.",
        analogy: "හරිම හොඳ, ඒත් කවදාවත් වෙලාවට එන්නේ නැති යාළුවෙක් වගේ.",
        jobs: ["Reviews තියාගන්නවා"],
      },
      advanced: {
        summary:
          "Reviews තියෙන්නේ මේකේ. මේක වෙනම service එකක්, ඉතින් shop එක හොඳට තියෙද්දිත් මේක හෙමින් වෙන්න, කැඩෙන්න පුළුවන්.",
        howItWorks:
          "Reviews එක්ක උත්තර දෙනවා, මුකුත් නැත්නම් හිස් list එකක් දෙනවා, වැඩ නැත්නම් 503 එකක් දෙනවා. ඒ උත්තර තුනක්.",
        responsibilities: ["Reviews නැද්ද, කැඩිලාද කියලා පැහැදිලිව කියන්න"],
        inputs: ["Reviews box එකෙන් එන requests"],
        outputs: ["Reviews, හිස් list එකක්, නැත්නම් error එකක්"],
        technologies: ["Any web service"],
        examples: ["200: තාම නැහැ", "503 ✗"],
        advantages: ["මේක කැඩුණත් shop එකට විකුණන්න පුළුවන්"],
        limitations: ["මේක පාවිච්චි කරන අනිත් දේවලුත් එකටම කැඩෙනවා"],
      },
      talksTo: ["Reviews box"],
    },
  },
  badges: {
    "slow-today": "අද තත්පර 3ක්",
    blank: "හිස්…",
    bye: "කැඩිලාද? යනවා ✗",
    ready: "ලෑස්තියි ✓",
    something: "බලන්න දෙයක් තියෙනවා ✓",
    "about-to": "Buy ඔබන්න යනවා",
    pushed: "+300 px ✗",
    "not-buy": "ඒක Buy නෙවෙයි! ✗",
    saved: "ඉඩ තිබ්බා: 300 px",
    "pressed-buy": "Buy එබුවා ✓",
    flash: "අළු: තත්පර 0.05යි",
    "what-was-that": "ඒ මොකක්ද?",
    "not-yet": "0.2 s: තාම එපා",
    "no-flash": "දිලිසුණේ නැහැ ✓",
    "grey-now": "හෙමින්: දැන් අළු",
    "none-yet": "200: තාම නැහැ",
    nothing: "(මුකුත් නැහැ)",
    unavailable: "503 ✗",
    which: "නැද්ද? කැඩිලාද?",
    "be-first": "තාම නැහැ: මුලින්ම ලියන්න",
    "couldnt-load": "ගන්න බැරි වුණා ✗",
    undefined: "Error: undefined ✗",
    "can-i": "තාම ගන්න පුළුවන්ද? ✗",
    "not-now": "දැනට reviews නැහැ",
    "can-buy": "තාම ගන්න පුළුවන් ✓",
    stars: "තරු 4.6 ✓",
    down: "වැඩ නැහැ ✗",
    yesterday: "ඊයේ ඒවා: 4.6",
    popular: "අද ජනප්‍රිය ඒවා",
    "old-price": "€29, එහෙමද? ✗",
    "no-price": "ගාණ නැහැ: ගන්න බැහැ",
    crashed: "කැඩුණා ✗",
    "all-gone": "ඔක්කොම ගියා ✗",
    sorry: "සමාවෙන්න, page නැහැ",
    "own-net": "net: මේ box එකට විතරයි",
    "only-reviews": "kettle ✓, reviews ✗",
    silence: "…? ✗",
    "stars-quiet": "තරු 4.6",
    "says-loading": "කියනවා: reviews එනවා",
    "says-here": "කියනවා: reviews ආවා",
    "mia-here": "Mia මෙතන ✓",
    "plan-b": "plan B: හොඳම reviews",
    "plan-b-broke": "plan B එකත් කැඩුණා ✗",
    "plan-c": "plan C: සරල වචන",
    kettle: "kettle ✓",
    "since-monday": "සඳුදා ඉඳන් වැඩ නැහැ ✗",
    hidden: "හැංගුණා",
    "looks-fine": "හොඳට පේනවා ✓",
    "nobody-told": "කවුරුත් කිව්වේ නැහැ",
    reported: "fallback එක: කිව්වා",
    alarm: "අද 412යි: alarm!",
    repaired: "හැදුවා ✓",
  },
  glossary: {
    fallback: {
      term: "Fallback",
      definition: "ඇත්ත දේ නැති වුණාම, ඒ වෙනුවට පෙන්නන දේ.",
    },
    suspense: {
      term: "Suspense",
      definition: "දෙයක් තාම load වෙනකොට fallback එකක් පෙන්නන React කොටස.",
    },
    skeleton: {
      term: "Skeleton",
      definition: "Content එක එන්න කලින්, ඒක එන්නේ කොතනටද කියලා පෙන්නන අළු හැඩ.",
    },
    "layout-shift": {
      term: "Layout shift",
      definition: "කවුරුත් නොකිව්වත්, page එකේ දෙයක් එහා මෙහා වෙන එක.",
    },
    flicker: {
      term: "Flicker",
      definition: "ඇවිත්, කියවන්නත් කලින් නැති වෙන දෙයක්.",
    },
    transition: {
      term: "Transition",
      definition: "React වල හදිසි නැති update එකක්. අලුත් එක ලෑස්ති වෙනකම් පරණ content එක තියෙනවා.",
    },
    "empty-state": {
      term: "Empty state",
      definition: "ඔක්කොම හරියට වුණා, ඒත් තාම මුකුත් නැහැ කියන වෙලාවට පෙන්නන දේ.",
    },
    "error-state": {
      term: "Error state",
      definition: "මොකක්හරි වැරදුණාම පෙන්නන දේ.",
    },
    "stale-data": {
      term: "Stale data",
      definition: "ටික වෙලාවකට කලින් හරි වෙලා තිබ්බ, දැන් වැරදි වෙන්න පුළුවන් data.",
    },
    "error-boundary": {
      term: "Error boundary",
      definition:
        "තමන් ඇතුළේ වෙන error එකක් අල්ලගෙන, ඒ කොටස වෙනුවට fallback එකක් පෙන්නන React component එකක්.",
    },
    "live-region": {
      term: "Live region",
      definition: "වෙනස් වුණාම screen reader එකක් සද්දෙන් කියවන, page එකේ තැනක්.",
    },
    focus: {
      term: "Focus",
      definition: "දැන් keyboard එක තියෙන, page එකේ තැන.",
    },
  },
};
