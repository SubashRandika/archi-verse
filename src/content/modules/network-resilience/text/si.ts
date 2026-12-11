import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Network Resilience module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and the
 * parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/network-resilience.md (approved 2026-12-11).
 */
export const si: LocaleText = {
  chapters: {
    "the-road": "පාර",
    "ask-less": "අඩුවෙන් ඉල්ලන්න",
    "expect-bumps": "ගැස්සිලි වලට ලෑස්ති වෙන්න",
  },
  scenarios: {
    "at-the-office": {
      title: "Office එකේ නම් වේගවත්",
      summary: "Page එක හදන තැන නම් වේගවත්, ඒත් bus එකේදී හරිම හෙමින්.",
    },
    "stopped-shop": {
      title: "Shop එක නවත්තපු script එක",
      summary: "වෙන company එකක script එකක් උත්තර දෙන්නේ නැහැ, Kai ට පේන්නේ හිස් page එකක්.",
    },
  },
  steps: siSteps,
  messages: {
    ping: "ඉන්නවද?",
    "get-kettle": "Kettle එක දෙන්න",
    "get-another": "තව kettle එකක් දෙන්න",
    "get-price": "Price එක දෙන්න",
    "get-stock": "Stock එකේ තියෙනවද?",
    "get-delivery": "ගෙනත් දෙන්න පුළුවන් කවද්ද?",
    "get-photo": "ලොකු photo එක දෙන්න",
    "get-small": "පොඩි photo එක දෙන්න",
    "get-reviews": "Reviews දෙන්න",
    "get-script": "Reviews script එක දෙන්න",
    piece: "Kai ගේ video එකේ කෑල්ලක්",
    "how-much": "Video එකෙන් කොච්චර ආවද?",
    "so-far": "දැනට 3 MB",
    "ok-kettle": "Kettle එක",
    "ok-price": "Price එක",
    "ok-stock": "Stock එකේ හතක් තියෙනවා",
    "ok-delivery": "දවස් දෙකකින්",
    "ok-reviews": "Reviews ටික",
    "ok-photo": "ලොකු photo එක",
    "ok-small": "පොඩි photo එක",
    "ok-page": "Kettle එකේ page එක",
    broken: "Reviews site එක කැඩිලා",
    "no-network": "Network එක ගියාම එන error එක",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Web page",
      beginner: {
        summary: "කඩවල් වලට ගොඩක් දුර, ගෙනියන්න බඩුත් ගොඩක් තියෙන Kai.",
        analogy: "වලවල් තියෙන පාරක, කඩේ යන ගමනක් plan කරන කෙනෙක් වගේ.",
        jobs: ["ඕනේ දේවල් ඉල්ලනවා", "සමහර ඒවා නැති වුණත්, ආපු ඒවා පෙන්නනවා"],
      },
      advanced: {
        summary:
          "Kai ගේ phone එකේ තියෙන, kettle එකේ page එක. ඉල්ලන්නේ මොනවද, මොන පිළිවෙලටද, කොච්චර වෙලා ඉන්නවද, මොනවා හරි නැත්නම් පෙන්නන්නේ මොකක්ද කියලා තීරණය කරන්නේ මේක.",
        howItWorks:
          "වැදගත් දේවල් මුලින්ම, එකට ඉල්ලනවා. හැම එකකටම කාල සීමාවක් දානවා. Network එක ආපහු ආවම ආයෙත් try කරනවා.",
        responsibilities: ["අඩුවෙන්, හරි පිළිවෙලට ඉල්ලන්න", "කොටසක් fail වුණත් වැඩ කරන්න"],
        inputs: ["Servers තුනෙන් එන උත්තර", "Network එකේ වෙනස්කම්"],
        outputs: ["Requests", "Kai ගේ video එක, කෑලි වලින්"],
        technologies: ["Any modern browser"],
        examples: ["ගන්න ලෑස්තියි ✓", "kettle ✓, reviews ✗"],
        advantages: ["නරක network එකක වුණත් ප්‍රයෝජනවත්"],
        limitations: ["යවලා බලන්නේ නැතුව, හෙමින්ද කැඩිලද කියලා කියන්න බැහැ"],
      },
      talksTo: ["Bus Wi-Fi", "Mobile network"],
    },
    wifi: {
      name: "Bus Wi-Fi",
      kind: "Network",
      beginner: {
        summary: "වලවල් තියෙන පාර.",
        analogy: "දිග වැඩි, හීනි වැඩි, නැත්නම් හිලක් තියෙන straw එකක් වගේ.",
        jobs: ["ඔක්කොම එහාට මෙහාට ගෙනියනවා", "සමහර වෙලාවට දෙයක් නැති කරගන්නවා"],
      },
      advanced: {
        summary:
          "හෙමින්, පටු, නැත්නම් විශ්වාස කරන්න බැරි network එකක්. තුනම එකපාර වෙන්නත් පුළුවන්. මුකුත් යන්නේ නැති වුණත්, connect වෙලා වගේ පේනවා.",
        howItWorks:
          "Phone එක bus එකට connect වෙලා, bus එක internet එකට connect වෙලා. දෙවෙනි කොටස කැඩුණත්, phone එකට පේන්නේ connect වෙලා කියලා.",
        responsibilities: ["Requests සහ උත්තර ගෙනියන්න"],
        inputs: ["Kai’s page එකෙන් එන requests"],
        outputs: ["Servers තුනට යන requests"],
        technologies: ["Wi-Fi"],
        examples: ["දිගයි: වචනෙකට 0.4 s", "tunnel ✗"],
        advantages: ["ගොඩක් වෙලාවට නොමිලේ"],
        limitations: ["මුළු bus එකම බෙදාගන්නවා", "Kai බැස්සම නැති වෙනවා"],
      },
      talksTo: ["Kai’s page", "Photo server", "Shop server", "Reviews site"],
    },
    mobile: {
      name: "Mobile network",
      kind: "Network",
      beginner: {
        summary: "වෙල මැදින් යන අඩි පාර.",
        analogy: "පාර වහලා තියෙනකොට, ගෙදර යන අනිත් පාර වගේ.",
        jobs: ["Wi-Fi එක ගියාම වැඩේ භාරගන්නවා"],
      },
      advanced: {
        summary:
          "Wi-Fi එක ගියාම phone එක මාරු වෙන network එක. Phone එකට අලුත් address එකක් දෙන නිසා, connections ආයෙත් හදන්න වෙනවා.",
        howItWorks:
          "Phone එක ඉබේම මාරු වෙනවා. යමින් තිබ්බ requests ගොඩක් වෙලාවට නැති වෙනවා, ඉතින් page එකට ආයෙත් ඉල්ලන්න වෙනවා.",
        responsibilities: ["Bus එකෙන් එළියේදී requests සහ උත්තර ගෙනියන්න"],
        inputs: ["Kai’s page එකෙන් එන requests"],
        outputs: ["Shop server එකට යන requests"],
        technologies: ["4G", "5G"],
        examples: ["connect වුණා ✓"],
        advantages: ["Wi-Fi එකට වඩා ගොඩක් තැන් වල වැඩ"],
        limitations: ["සල්ලි යන්න පුළුවන්", "මොහොතෙන් මොහොතට වෙනස් වෙනවා"],
      },
      talksTo: ["Kai’s page", "Shop server"],
    },
    photos: {
      name: "Photo server",
      kind: "Pictures වලට server එක",
      beginner: {
        summary: "බරම බඩු තියෙන කඩේ.",
        analogy: "Toy pianos ත් විකුණන, piano කඩයක් වගේ.",
        jobs: ["හැම photo එකක්ම තියෙනවා, ලොකු පොඩි දෙකම"],
      },
      advanced: {
        summary: "Shop එකේ photos එක එක sizes වලින් දෙනවා, ගොඩක් වෙලාවට CDN එකකින්.",
        howItWorks: "Page එක ඕනේ size එක ඉල්ලනවා. පොඩි photo එකක බර, ලොකු එකකින් ටිකක් විතරයි.",
        responsibilities: ["හරි size එකේ photos දෙන්න"],
        inputs: ["Photos වලට එන requests"],
        outputs: ["Photos"],
        technologies: ["A CDN, or an image service"],
        examples: ["photo: 400 KB", "photo: 60 KB"],
        advantages: ["ඕනේ දේම යවන්න පුළුවන්"],
        limitations: ["ගොඩක් වෙලාවට page එකක බරම කොටස photos"],
      },
      talksTo: ["Bus Wi-Fi"],
    },
    server: {
      name: "Shop server",
      kind: "Web server",
      beginner: {
        summary: "පාන් තියෙන කඩේ.",
        analogy: "නැතුවම බැරි කඩේ වගේ.",
        jobs: ["Kettle එක, price එක, Buy button එක තියෙන්නේ මෙතන", "Kai ගේ video එක ගන්නවා"],
      },
      advanced: {
        summary: "Kettle එක, ඒකේ price එක, Buy button එක දෙනවා. Page එකට නැතුවම බැරි කොටස් ඒවා.",
        howItWorks:
          "Page එකේ requests වලට උත්තර දෙනවා. Video එකක කෑලි එනකොට තියාගෙන, කොච්චර ආවද කියලත් කියනවා.",
        responsibilities: ["වැදගත් කොටස් දෙන්න", "Upload එකක් කොච්චර ආවද කියලා මතක තියාගන්න"],
        inputs: ["Requests", "Video එකක කෑලි"],
        outputs: ["Kettle එකයි ඒකේ price එකයි", "කොච්චර ආවද කියන එක"],
        technologies: ["Any web server"],
        examples: ["price, Buy: මුලින්ම", "දැනට 3 MB"],
        advantages: ["Shop එකේම එකක්, ඉතින් shop එකටම හදාගන්න පුළුවන්"],
        limitations: ["පාර හොඳ කරන්න බැහැ"],
      },
      talksTo: ["Bus Wi-Fi", "Mobile network"],
    },
    reviews: {
      name: "Reviews site",
      kind: "වෙන company එකක server එකක්",
      beginner: {
        summary: "මාමා. ඉන්නවා නම් හොඳයි, ඒත් සමහර වෙලාවට පරක්කුයි.",
        analogy: "ගෙදරට එන අමුත්තෙක් වගේ. ඒ කෙනා නැතුවත් කෑම කන්න පුළුවන්.",
        jobs: ["Kettle එක ගැන කට්ටිය කියන දේවල් තියෙනවා"],
      },
      advanced: {
        summary:
          "වෙන company එකක service එකක්. Shop එකට ඒක හදන්නවත් වේගවත් කරන්නවත් බැහැ, ඉතින් page එක ඒක උඩ රඳා පවතින්න හොඳ නැහැ.",
        howItWorks:
          "Page එක ඒකේ script එක load කරනවා, නැත්නම් ඒකේ API එකට කතා කරනවා. ඒක හෙමින් නම්, කැඩිලා නම්, page එක ඒක නැතුව දිගටම යන්න ඕනේ.",
        responsibilities: ["Reviews දෙන්න"],
        inputs: ["Reviews වලට, නැත්නම් script එකට එන requests"],
        outputs: ["Reviews, script එකක්, නැත්නම් error එකක්"],
        technologies: ["Third-party widgets and APIs"],
        examples: ["503 ✗", "තාම උත්තරයක් නැහැ"],
        advantages: ["Shop එකට ඒක හදන්න ඕනේ නැහැ"],
        limitations: ["Shop එකට ඒක පාලනය කරන්න බැහැ"],
      },
      talksTo: ["Bus Wi-Fi"],
    },
  },
  badges: {
    connected: "connect වුණා ✓",
    waiting: "තාම බලාගෙන…",
    "heard-nothing": "මුකුත් ආවේ නැහැ",
    "cant-reach": "shop එකට යන්න බැහැ",
    long: "දිගයි: වචනෙකට 0.4 s",
    narrow: "පටුයි: photo එකට 8 s",
    bumpy: "වලවල්: එකක් වැටුණා",
    "at-last": "අන්තිමට ආවා ✓",
    "one-by-one": "එකින් එක: 1.7 s",
    "four-at-once": "හතරම එකපාර",
    together: "එකට: 0.4 s ✓",
    "photo-400": "photo: 400 KB",
    "three-secs": "තත්පර 3.3…",
    "photo-60": "photo: 60 KB",
    "half-sec": "තත්පර 0.5 ✓",
    "stuck-behind": "price: හිරවෙලා",
    first: "price, Buy: මුලින්ම",
    ready: "ගන්න ලෑස්තියි ✓",
    second: "photos: දෙවෙනියට",
    last: "reviews: අන්තිමට",
    broken: "503 ✗",
    nothing: "මුකුත් නැහැ ✗",
    "kettle-ok": "kettle ✓, reviews ✗",
    video: "video: 5 MB",
    tunnel: "tunnel ✗",
    "so-far": "දැනට 3 MB",
    "to-go": "තව 2 MB විතරයි",
    "got-video": "5 MB: ලැබුණා ✓",
    gone: "ගියා ✗",
    lost: "නැති වුණා: ආයෙත්",
    "heres-kettle": "මෙන්න kettle එක",
    "got-kettle": "ලැබුණා ✓",
    office: "office: 0.03 s ✓",
    "long-narrow": "දිගයි, පටුයි",
    "seventeen-bad": "තත්පර 17 ✗",
    "on-purpose": "හිතලම හෙමින්",
    seventeen: "තත්පර 17",
    lighter: "2 MB → 300 KB",
    three: "තත්පර 3 ✓",
    "heres-page": "මෙන්න page එක",
    "no-answer": "උත්තරයක් නැහැ",
    blank: "හිස් page එකක් ✗",
    "kettle-buy": "kettle එකයි Buy එකයි ✓",
    "still-none": "තාම උත්තරයක් නැහැ",
  },
  glossary: {
    "lie-fi": {
      term: "Lie-fi",
      definition: "වැඩ කරනවා වගේ පේන, ඒත් මුකුත් යන්නේ නැති connection එකක්.",
    },
    "captive-portal": {
      term: "Captive portal",
      definition: "Internet එකට යන්න දෙන්න කලින්, සමහර Wi-Fi පෙන්නන sign-in page එක.",
    },
    latency: {
      term: "Latency",
      definition: "Message එකක් කොච්චර පොඩි වුණත්, ඒක ගිහින් එන්න යන වෙලාව.",
    },
    bandwidth: {
      term: "Bandwidth",
      definition: "Network එකකට එකපාර ගෙනියන්න පුළුවන් ප්‍රමාණය.",
    },
    "packet-loss": {
      term: "Packet loss",
      definition: "Message එකක පොඩි කෑලි යන ගමන් නැති වෙලා, ආයෙත් යවන්න වෙන එක.",
    },
    "round-trip": {
      term: "Round trip",
      definition: "Request එකක් server එකට ගිහින්, උත්තරය ආපහු එන මුළු ගමන.",
    },
    "request-waterfall": {
      term: "Request waterfall",
      definition: "කලින් ඒවා ඉවර වෙනකම් පටන් ගන්න බැරි requests පෙළක්.",
    },
    "save-data": {
      term: "Save-Data",
      definition: "මේ කෙනා අඩුවෙන් download කරන්න කැමතියි කියලා browser එක කියන විදිහ.",
    },
    "lazy-loading": {
      term: "Lazy loading",
      definition: "දෙයක් ඕනේ වෙන්න ළං වෙනකම්, ඒක ගේන්නේ නැතුව ඉන්න එක.",
    },
    "fetch-priority": {
      term: "Fetch priority",
      definition: "වැදගත් files මොනවද, එච්චර වැදගත් නැති ඒවා මොනවද කියලා browser එකට දෙන ඉඟියක්.",
    },
    "partial-failure": {
      term: "Partial failure",
      definition: "අනිත් කොටස් වැඩ කරද්දි, එක කොටසක් වැඩ නොකරන එක.",
    },
    "resumable-upload": {
      term: "Resumable upload",
      definition: "නැවතුණ තැන ඉඳන් දිගටම යවන්න පුළුවන් upload එකක්.",
    },
    "range-request": {
      term: "Range request",
      definition: "File එකක කොටසක් විතරක් ඉල්ලන request එකක්, download එකක ඉතුරු ටික වගේ.",
    },
    "network-handover": {
      term: "Network handover",
      definition: "Device එකක් එක network එකකින් තව එකකට මාරු වෙන එක, Wi-Fi ඉඳන් mobile වලට වගේ.",
    },
    throttling: {
      term: "Throttling",
      definition: "Page එකක් වැඩ කරන විදිහ බලන්න, network එක හිතලම හෙමින් කරන එක.",
    },
    "third-party-script": {
      term: "Third-party script",
      definition: "වෙන company එකක server එකකින් ඔයාගේ page එකට එන script එකක්.",
    },
    "parser-blocking": {
      term: "Parser blocking",
      definition: "Script එකක් ඇවිත් run වෙනකම්, page එක කියවන එක browser එක නවත්තන එක.",
    },
  },
};
