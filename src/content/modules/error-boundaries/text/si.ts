import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Error Boundaries module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and the
 * parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/error-boundaries.md (approved 2026-12-25).
 */
export const si: LocaleText = {
  chapters: {
    "the-net": "Net එක",
    "what-it-misses": "ඒකට අහු නොවෙන දේවල්",
    "back-up": "ආයෙත් උඩට",
  },
  scenarios: {
    "try-again-and-again": {
      title: "ආයෙත්, ආයෙත්",
      summary: "කැඩිච්ච උත්තරේ තියාගත්තා, ඉතින් ආයෙත් try කළත් server එකෙන් අහන්නේ නැහැ.",
    },
    "error-came-along": {
      title: "එක්කම ආපු error එක",
      summary: "Kai වෙන product එකක් අරිනවා, ඒත් පරණ error එක තාම එතන.",
    },
  },
  steps: siSteps,
  messages: {
    fell: "උඩට යන error එකක්",
    words: "සරල වචන ටිකක්",
    drawn: "මෙන්න පෙන්නන්න ඕනේ දේ",
    open: "මුල ඉඳන් ආයෙත් පටන් ගන්න",
    "open-teapot": "Teapot එක පෙන්නන්න",
    "press-buy": "Kettle එක ගන්න",
    again: "ආයෙත් try කරන්න",
    "get-reviews": "Kettle එක ගැන මිනිස්සු මොකද හිතන්නේ?",
    "get-more": "තව reviews ටිකක් දෙන්න",
    "get-teapot": "Teapot එක ගැන මිනිස්සු මොකද හිතන්නේ?",
    "ok-reviews": "තරු 4.6යි, reviews ටිකයි",
    "ok-teapot": "තරු 4.8යි, reviews ටිකයි",
    "no-name": "නමක් නැති review එකක්",
    unavailable: "දැනට වැඩ නැහැ",
    "first-page": "Server එකේදී ඇඳපු page එක",
    grey: "Reviews වෙනුවට අළු හැඩයක්",
    report: "මොකක්හරි කැඩුණා, මෙන්න තැන",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Web page",
      beginner: {
        summary: "බලන්න ආපු අයට පේන විදිහට, සර්කස් එකේ මැද.",
        analogy: "එක item එකක් නැතුවත් දිගටම යන්න පුළුවන් සර්කස් එකක් වගේ.",
        jobs: ["Kettle එක පෙන්නනවා", "Boxes ඔක්කොමයි nets ඔක්කොමයි තියෙන්නේ මේකේ"],
      },
      advanced: {
        summary:
          "Kai ගේ browser එකේ තියෙන kettle එකේ page එක. කවුරුත් අල්ලන්නේ නැතුව error එකක් උඩටම ආවොත්, React මේ ඔක්කොම අයින් කරනවා.",
        howItWorks:
          "Page එක කියන්නේ components ගහක්. කැඩිච්ච තැන ඉඳන් page එක පැත්තට, net එකකට අහු වෙනකම් error එකක් උඩට යනවා.",
        responsibilities: ["User type කරපු දේවල් nets වලින් එළියේ තියාගන්න"],
        inputs: ["Boxes සහ nets අඳින දේවල්"],
        outputs: ["Kai ට පේන දේ"],
        technologies: ["React"],
        examples: ["kettle ✓, reviews ✗", "ඔක්කොම සුදුයි ✗"],
        advantages: ["Nets තියෙනවා නම්, එක තැනක් කැඩුණා කියලා show එක ඉවර වෙන්නේ නැහැ"],
        limitations: ["Net එකක් නැත්නම්, කැඩිච්ච එක තැනක් එක්ක ඔක්කොම යනවා"],
      },
      talksTo: ["Page net"],
    },
    "page-net": {
      name: "Page net",
      kind: "Error boundary",
      beginner: {
        summary: "බිම ළඟ තියෙන ලොකු net එක. පොඩි එකෙන් බේරිලා එන ඔක්කොම අල්ලනවා.",
        analogy: "Cup එකකට යටින් තියෙන saucer එක වගේ.",
        jobs: ["වෙන කවුරුත් නොඅල්ලපු ඒවා අල්ලනවා", "මුළු page එක වෙනුවට සමාව ඉල්ලනවා"],
      },
      advanced: {
        summary:
          "මුළු page එක වටේම තියෙන error boundary එක. React ඔක්කොම අයින් කරන්න කලින් තියෙන අන්තිම එක, ඉතින් ඒකේ fallback එක හරිම සරල වෙන්න ඕනේ.",
        howItWorks:
          "ළඟ net එකක් අල්ලන්නේ නැති errors, ළඟ net එකක් උඩට යවපු errors, ඒකේම වෙන errors මේකට එනවා.",
        responsibilities: ["Data ඕනේ නැති දෙයක් පෙන්නන්න", "ඉස්සරහට යන්න විදිහක් දෙන්න"],
        inputs: ["තාම කවුරුත් නොඅල්ලපු, page එකේ errors"],
        outputs: ["Page එක වෙනුවට message එකක්"],
        technologies: ["An error boundary", "error.js in Next.js"],
        examples: ["මගේ වාරේ නෙවෙයි", "එහෙනම් මම අල්ලන්නම්"],
        advantages: ["මේක තියෙනකම් හිස් page එකක් එන්නේ නැහැ"],
        limitations: ["මේක ඕනේ වෙනවා කියන්නේ මුළු page එකම ගිහින්", "තමන්ගේ errors අල්ලගන්න බැහැ"],
      },
      talksTo: ["Kai’s page", "Price box", "Reviews net"],
    },
    price: {
      name: "Price box",
      kind: "UI component එකක්",
      beginner: {
        summary: "Popcorn විකුණන කෙනා: හරිම වැඩයි, ඒත් උඩ පැද්දෙන්නේ නැහැ.",
        analogy: "කාගෙවත් උදව් නැතුව “අයියෝ” කියන්න ඕනේ කෙනෙක් වගේ.",
        jobs: ["ගාණ පෙන්නනවා", "Buy button එක තියෙන්නේ මෙතන"],
      },
      advanced: {
        summary: "ගාණයි Buy button එකයි. මෙතන කැඩෙන්නේ click එකක්, ඒක කිසිම boundary එකක් අල්ලන්නේ නැහැ.",
        howItWorks:
          "Button එකේ code එක දුවන්නේ ඇඳලා ඉවර වුණාට පස්සේ. ඒක තමන්ගේ errors තමන්ම අල්ලගෙන, button එක ළඟ පෙන්නනවා.",
        responsibilities: ["Click එකකදී වැරදෙන දේ අල්ලගන්න", "Kai බලාගෙන ඉන්න තැනම ඒක කියන්න"],
        inputs: ["Buy clicks"],
        outputs: ["Button එක ළඟ message එකක්", "Shop එකට report එකක්"],
        technologies: ["A UI component", "try and catch"],
        examples: ["දාන්න බැරි වුණා"],
        advantages: ["Page එකේ ඉතුරු ටික තිබ්බ විදිහටම තියෙනවා"],
        limitations: ["හැම button එකක්ම මේක තමන්ම කරගන්න ඕනේ"],
      },
      talksTo: ["Page net", "Shop server"],
    },
    "reviews-net": {
      name: "Reviews net",
      kind: "Error boundary",
      beginner: {
        summary: "උඩ පැද්දෙන අයට කිට්ටුවෙන්ම තියෙන පොඩි net එක.",
        analogy: "තට්ටු ඇඳක තියෙන වැට වගේ.",
        jobs: ["Reviews box එක වැටුණාම අල්ලනවා", "වුණ දේ ලියාගන්නවා"],
      },
      advanced: {
        summary:
          "Reviews වටේ විතරක් තියෙන error boundary එක. කවුරුහරි අයින් කරනකම් error එක ඒකේ state එකේ මතක තියාගන්නවා.",
        howItWorks:
          "getDerivedStateFromError එකෙන් error එක state එකට දානවා, එතකොට fallback එක අඳිනවා. componentDidCatch එකෙන් error එක report කරනවා. State එක අයින් කළාම, නැත්නම් අලුත් key එකක් දුන්නාම, reviews ආයෙත් අඳිනවා.",
        responsibilities: ["Reviews කැඩුණාම වෙන වචන පෙන්නන්න", "හැම error එකක්ම එක පාරක් report කරන්න"],
        inputs: ["Reviews box එකෙන් එන errors"],
        outputs: ["Fallback එකකුයි, ආයෙත් try කරන button එකකුයි"],
        technologies: ["An error boundary", "The react-error-boundary library"],
        examples: ["ඇල්ලුවා ✓", "අමතකයි, යන්න!"],
        advantages: ["නැති වෙන්නේ reviews විතරයි, kettle එක තියෙනවා"],
        limitations: ["Clicks, පස්සේ දුවන code, server එක මේකට පේන්නේ නැහැ"],
      },
      talksTo: ["Page net", "Reviews box", "Shop server"],
    },
    reviews: {
      name: "Reviews box",
      kind: "UI component එකක්",
      beginner: {
        summary: "උඩ පැද්දෙන artist. හරිම දක්ෂයි, ඒත් ඉඳලා හිටලා වැටෙනවා.",
        analogy: "Net එකක් තියෙන එකට සතුටු වෙන නිර්භීත කෙනෙක් වගේ.",
        jobs: ["අනිත් අය හිතන දේ පෙන්නනවා"],
      },
      advanced: {
        summary: "කැඩෙන කොටස: අඳිනකොට, ඊට පස්සේ, නැත්නම් server එකේදී.",
        howItWorks:
          "Reviews කියවන්නේ promise එකකින්. ඒක කැඩුණොත්, නැත්නම් review එකක් හිතපු විදිහට නැත්නම්, error එකක් throw කරනවා, ළඟම net එක ඒක අල්ලනවා.",
        responsibilities: [
          "පරක්කු වෙලා එන errors net එකට දෙන්න",
          "ආයෙත් try කරන්න කලින් කැඩිච්ච උත්තරේ අමතක කරන්න",
        ],
        inputs: ["Shop server එකෙන් එන reviews"],
        outputs: ["Reviews, නැත්නම් error එකක්"],
        technologies: ["A UI component", "Suspense"],
        examples: ["කැඩුණා ✗", "net, මේක අල්ලන්න!"],
        advantages: ["මේක විතරක් ආයෙත් අඳින්න පුළුවන්"],
        limitations: ["ආයෙත් අඳිනකොට, ඇතුළේ type කරපු දේවල් නැති වෙනවා"],
      },
      talksTo: ["Reviews net", "Shop server"],
    },
    server: {
      name: "Shop server",
      kind: "Web server",
      beginner: {
        summary: "තිරයෙන් එහා පැත්තේ අය. වැටුණේ කවුද කියලා ලියන පොත තියෙන්නෙත් මේ අය ළඟ.",
        analogy: "කවුරුහරි කිව්වම ලණු හදන කෙනා වගේ.",
        jobs: ["Reviews තියෙන්නේ මෙතන", "මුල් page එක අඳිනවා", "Reports එකතු කරනවා"],
      },
      advanced: {
        summary: "Data තියෙන්නේ මේකේ. Page එක මුලින්ම අඳින්නෙත්, error reports එකතු කරන්නෙත් මේක.",
        howItWorks:
          "මේක page එක අඳිනකොට error boundaries වැඩ කරන්නේ නැහැ. ඒ වෙනුවට React ළඟම Suspense එකේ fallback එක යවනවා, browser එක ආයෙත් try කරනවා.",
        responsibilities: ["Browser එකටත් යන අංකයක් එක්ක errors log කරන්න", "Reports ගණන් කරන්න"],
        inputs: ["Boxes වලින් එන requests", "Error reports"],
        outputs: ["මුල් page එක", "Reviews"],
        technologies: ["Node.js", "Any other server that runs React"],
        examples: ["මෙහේදී කැඩුණා ✗", "හදන්න 2ක් ✓"],
        advantages: ["එක page එකකට නොපෙනෙන දේවල් මේකට පේනවා"],
        limitations: ["දන්නේ කවුරුහරි report කරපු errors ගැන විතරයි"],
      },
      talksTo: ["Price box", "Reviews box", "Reviews net"],
    },
  },
  badges: {
    broke: "කැඩුණා ✗",
    "no-net": "තාම net එකක් නැහැ",
    "all-white": "ඔක්කොම සුදුයි ✗",
    "was-fine": "ඒත් මම හොඳින්!",
    "net-up": "net එක එල්ලුවා ✓",
    "other-words": "1. වෙන වචන පෙන්නනවා",
    "write-down": "2. ලියාගන්නවා",
    "only-reviews": "kettle ✓, reviews ✗",
    caught: "ඇල්ලුවා ✓",
    "not-mine": "මගේ වාරේ නෙවෙයි",
    "my-words": "මගේ වචනත් කැඩුණා ✗",
    "catch-it": "එහෙනම් මම අල්ලන්නම්",
    "no-page": "සමාවෙන්න, page නැහැ",
    "pressed-buy": "Buy එබුවා",
    "click-broke": "click එක කැඩුණා ✗",
    "nobody-fell": "කවුරුත් වැටුණේ නැහැ",
    "did-it-work": "ඒක හරි ගියාද?",
    "couldnt-add": "දාන්න බැරි වුණා",
    "once-more": "හරි, තව පාරක් ✓",
    drawn: "ඇන්දා ✓",
    "late-error": "පරක්කු error ✗",
    gone: "show ඉවරයි, ගියා",
    "still-loading": "තාම එනවද?",
    "catch-this": "net, මේක අල්ලන්න!",
    "no-reviews-ok": "හරි, reviews නැහැ ✓",
    "back-here": "මෙහේදී කැඩුණා ✗",
    "grey-now": "දැනට අළු",
    "trying-again": "ආයෙත් try කරනවා…",
    stars: "තරු 4.6 ✓",
    "not-needed": "ඕනේ වුණේ නැහැ",
    "all-fine": "ඔක්කොම හොඳයි ✓",
    "half-typed": "බාගයක් type කළා",
    forgotten: "අමතකයි, යන්න!",
    "good-as-new": "අලුත් එකක් වගේ ✓",
    "words-gone": "මගේ වචන නැහැ ✗",
    "got-words": "වචන මගේ ළඟ",
    "words-here": "මගේ වචන තියෙනවා ✓",
    "looks-fine": "හොඳට පේනවා",
    "heard-nothing": "මුකුත් ඇහුණේ නැහැ",
    "caught-told": "ඇල්ලුවා, කිව්වා",
    "not-caught-told": "ඇල්ලුවේ නෑ, ඒත් කිව්වා",
    "to-repair": "හදන්න 2ක් ✓",
    down: "වැඩ නැහැ ✗",
    kept: "තියාගත්තා: 503 ✗",
    sorry: "සමාවෙන්න, reviews නැහැ",
    back: "ආයෙත් වැඩ ✓",
    "still-503": "තාම 503 ✗",
    "nobody-asked": "මගෙන් ඇහුවේ නැහැ",
    "never-works": "කවදාවත් හරියන්නේ නෑ ✗",
    "thrown-away": "විසි කළා",
    "asked-again": "ආයෙත් ඇහුවා ✓",
    "it-works": "වැඩ කරනවා ✓",
    "kettle-broke": "kettle: කැඩුණා ✗",
    "now-teapot": "දැන් teapot එක",
    "teapot-fine": "teapot: හොඳයි",
    "still-none": "තාම reviews නැහැ ✗",
    "here-too": "මෙතනත්?",
    "new-net": "අලුත් net: teapot",
    "teapot-stars": "තරු 4.8 ✓",
    "there-they-are": "මෙන්න තියෙනවා ✓",
  },
  glossary: {
    render: {
      term: "Render",
      definition: "Component එකක් පේන්න ඕනේ හැටි React හොයාගන්න එක. මේ පාඩමේ ඒකට කියන්නේ අඳිනවා කියලා.",
    },
    "uncaught-error": {
      term: "Uncaught error",
      definition: "Code එකේ කිසිම තැනකින් අල්ලගත්තේ නැති error එකක්.",
    },
    "error-boundary": {
      term: "Error boundary",
      definition:
        "තමන් ඇතුළේ තියෙන කොටස් වල error එකක් අල්ලගෙන, ඒවා වෙනුවට fallback එකක් පෙන්නන React component එකක්. මේ module එකේ net එක.",
    },
    fallback: {
      term: "Fallback",
      definition: "ඇත්ත දේ නැති වුණාම, ඒ වෙනුවට පෙන්නන දේ.",
    },
    "component-stack": {
      term: "Component stack",
      definition: "කැඩුණේ මොන component එකද, ඒක තිබ්බේ මොනවා ඇතුළේද කියලා පෙන්නන list එකක්.",
    },
    "event-handler": {
      term: "Event handler",
      definition: "Button එකක් click කරනවා වගේ, කවුරුහරි දෙයක් කළාම දුවන code.",
    },
    state: {
      term: "State",
      definition: "එක පාරක් ඇඳලා ඊළඟ පාර අඳිනකම්, component එකක් මතක තියාගන්න දේ.",
    },
    promise: {
      term: "Promise",
      definition: "පස්සේ එන උත්තරයක් වෙනුවට තියෙන දෙයක්. ඒක කැඩෙන්නත් පුළුවන්.",
    },
    transition: {
      term: "Transition",
      definition: "React වල හදිසි නැති update එකක්. අලුත් එක ලෑස්ති වෙනකම් පරණ content එක තියෙනවා.",
    },
    ssr: {
      term: "Server-side rendering",
      definition: "මුලින්ම server එක page එක අඳිනවා, එතකොට browser එකට එවෙලේම පෙන්නන්න දෙයක් තියෙනවා.",
    },
    suspense: {
      term: "Suspense",
      definition: "ඇතුළේ දෙයක් තාම ලෑස්ති නැති වෙලාවට fallback එකක් පෙන්නන React component එකක්.",
    },
    "source-map": {
      term: "Source map",
      definition: "කෙටි කරපු code එකේ ඉඳන්, ඔයා ලියපු code එකට පාර පෙන්නන file එකක්.",
    },
    key: {
      term: "Key",
      definition: "Component එකකට දෙන නමක්. ඒක වෙනස් වුණාම React පරණ එක විසි කරලා අලුත් එකක් හදනවා.",
    },
  },
};
