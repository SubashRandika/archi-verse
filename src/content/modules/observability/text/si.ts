import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * Observability module, Sinhala. SERVER ONLY. Friendly spoken style; technical terms and the
 * parts' names stay in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/observability.md (approved 2026-12-27).
 */
export const si: LocaleText = {
  chapters: {
    "seeing-inside": "ඇතුළ බලන එක",
    "good-clues": "හොඳ clues තියන එක",
    "finding-the-answer": "උත්තරේ හොයාගන්න එක",
  },
  scenarios: {
    "broken-trail": {
      title: "Trail එක කැඩෙනවා",
      summary: "එක service එකකට number එක ඉස්සරහට දෙන්න අමතක වෙනවා, හෙමින් යන කොටස පේන්නේ නැතිව යනවා.",
    },
    "one-in-a-hundred": {
      title: "සීයෙන් එකක්",
      summary: "Trails ටිකක් විතරක් තියාගන්න එක ලාබයි. ඒත් වැදගත්ම එක නැති වුණොත්?",
    },
  },
  steps: siSteps,
  messages: {
    order: "Ticket එකක් දෙන්න",
    "order-voucher": "Ticket එකක් දෙන්න, මගේ ළඟ voucher එකක් තියෙනවා",
    pay: "Ticket එකක් දෙන්න, මෙන්න මගේ card එක",
    ticket: "මෙන්න ඔයාගේ ticket එක",
    failed: "සමාවෙන්න, ඒක හරි ගියේ නැහැ",
    check: "මේ voucher එක හරිද?",
    valid: "ඔව්, හරි",
    "traced-order": "4bf9 කියන number එකත් එක්ක එන order එකක්",
    "traced-check": "4bf9 කියන number එකත් එක්ක එන ප්‍රශ්නයක්",
    "not-sampled": "Trail එක තියාගන්නේ නැති order එකක්",
    health: "ඔයා හොඳින්ද?",
    healthy: "ඔව්, මම හොඳින්",
    metric: "තව එක slow order එකක්",
    errors: "Orders ගොඩක් fail වෙනවා",
    busy: "හරිම busy, ඒත් කවුරුත් බලන් ඉන්නේ නැහැ",
    span: "4bf9 trail එකේ එක කෑල්ලක්",
    "other-trail": "වෙන number එකක් තියෙන කෑල්ලක්",
    "whole-trail": "මුළු 4bf9 trail එකම",
    log: "Ticket service එක කර කර හිටපු දේ",
    "mixed-lines": "Orders ගොඩක notes",
    "six-lines": "4bf9 තියෙන notes හය",
    vague: "මොකක්ද එකක් හෙමින් ගියා",
    details: "විස්තර ඔක්කොම තියෙන clue එකක්",
    "disk-full": "Disk එකේ ඉඩ නැහැ",
    "two-heaps": "Slow orders ටිකයි, හොඳ ඒවා ටිකයි",
    secret: "Card number එකක් තියෙන clue එකක්",
    slipped: "Password එකක් තියෙන clue එකක්",
    clean: "ඒ clue එකම, password එක නැතුව",
    receipt: "ඔයාගේ clue එක ලැබුණා",
    batch: "එක පාරට clues ගොඩක්",
  },
  components: {
    page: {
      name: "Kai’s page",
      kind: "Client",
      beginner: {
        summary: "Cake එක එනකම් ආසාවෙන් ඉන්න ළමයා. ඒක තියෙනවද, නැද්ද?",
        analogy: "බඩගිනි වෙලා ඉන්න කෙනෙක් වගේ. Cake එක නැති වුණේ ඇයි කියන එකෙන් එයාට වැඩක් නැහැ.",
        jobs: ["Kai ගේ order එක යවනවා", "Ticket එක ආවම පෙන්නනවා"],
      },
      advanced: {
        summary:
          "Kai ගේ phone එකේ තියෙන shop එකේ page එක. මෙතනදී Kai ට දැනෙන දේ තමයි symptom එක, අනිත් ඔක්කොම clues.",
        howItWorks:
          "Order එක Front door එකට යවලා ticket එක එනකම් ඉන්නවා. මොකක්හරි වැරදුණොත් trace ID එක පෙන්නන්න පුළුවන්, එතකොට ඒ මොන order එකද කියලා Kai ට shop එකට කියන්න පුළුවන්.",
        responsibilities: ["Order එක යවන්න", "මොකද වුණේ කියලා ඇත්තම පෙන්නන්න"],
        inputs: ["Kai ගේ taps", "Shop එකෙන් එන උත්තර"],
        outputs: ["Front door එකට orders"],
        technologies: ["HTML, CSS and JavaScript"],
        examples: ["තාම බලන් ඉන්නවා…", "මෙන්න ticket එක ✓"],
        advantages: ["ඇත්තටම වැදගත් දේ පෙන්නනවා: customer කෙනෙක්ට දැනෙන දේ"],
        limitations: ["හෙමින් ඇයි කියලා දන්නේ නැහැ"],
      },
      talksTo: ["Front door"],
    },
    door: {
      name: "Front door",
      kind: "Gateway",
      beginner: {
        summary: "හැමෝගෙම සපත්තු යට stamp එකක් ගහනවා.",
        analogy: "Pool එකට යනකොට, number එකක් තියෙන band එකක් අතේ දාන තැන වගේ.",
        jobs: ["හැම order එකකටම number එකක් දෙනවා", "Slow ඒවා ගණන් කරනවා"],
      },
      advanced: {
        summary:
          "හැම order එකකටම trace එකක් පටන් ගන්නවා, orders, errors, වෙලාව ගණන් කරනවා. ඉතින් පළවෙනි metric එකට හොඳම තැන මේකයි.",
        howItWorks:
          "හැම අලුත් order එකකටම trace ID එකක් හදලා, traceparent header එකේ ලියලා, order එක ඉස්සරහට යවනවා. හැම order එකක්ම මුල ඉඳන් අගටම දකින නිසා, මුළු ගමනටම කොච්චර වෙලා ගියාද කියලා දන්නවා.",
        responsibilities: [
          "Trace එකක් පටන් අරන්, ID එක ඉස්සරහට දෙන්න",
          "Orders, errors, හෙමින් එන උත්තර ගණන් කරන්න",
          "නාඳුනන අයගෙන් එන numbers ගන්නවද කියලා තීරණය කරන්න",
        ],
        inputs: ["Browsers වලින් එන orders"],
        outputs: ["Trace ID එකක් තියෙන orders", "Collector එකට clues"],
        technologies: ["NGINX", "Envoy", "An API gateway"],
        examples: ["ඔයාගේ number එක 4bf9", "slow orders: තව එකක්"],
        advantages: ["හැම order එකක්ම දකින නිසා ගණන් සම්පූර්ණයි"],
        limitations: ["පිටිපස්සේ හෙමින් කියලා විතරයි පේන්නේ, ඇයි කියලා නෙවෙයි"],
      },
      talksTo: ["Kai’s page", "Ticket service", "Collector"],
    },
    tickets: {
      name: "Ticket service",
      kind: "Backend service",
      beginner: {
        summary: "ඔයාට seat එකක් හොයලා, කරන දේ diary එකේ ලියනවා.",
        analogy: "Seats book කරලා, ඔක්කොම ලියලා තියාගන්න යාළුවෙක් වගේ.",
        jobs: ["Seat එකක් book කරනවා", "කරන දේ ලියනවා", "Number එක ඉස්සරහට දෙනවා"],
      },
      advanced: {
        summary:
          "Seat එක book කරලා, voucher එකක් තියෙනවා නම් Voucher service එකෙන් අහනවා. Trace ID එක ඉස්සරහට දෙන්නම ඕනේ, නැත්නම් trail එක මෙතනින් කැඩෙනවා.",
        howItWorks:
          "Header එකෙන් trace ID එක කියවලා, තමන්ගේම span එකක වැඩේ කරනවා. තමන් කරන හැම call එකකටම ඒ trace ID එකයි, තමන්ගේ span ID එකයි දානවා. Clues යවන්නේ background එකේ.",
        responsibilities: [
          "Seat එක book කරන්න",
          "හැම call එකකම trace ID එක ඉස්සරහට දෙන්න",
          "Allow list එකේ තියෙන දේ විතරක් ලියන්න",
        ],
        inputs: ["Front door එකෙන් එන orders"],
        outputs: ["Tickets", "Vouchers ගැන ප්‍රශ්න", "Collector එකට clues"],
        technologies: ["Node.js", "Containers"],
        examples: ["4bf9: ඉස්සරහට දුන්නා ✓", "app, cinema විතරයි ✓"],
        advantages: ["වෙන කවුරුත් නොදන්න විස්තර දන්නවා"],
        limitations: ["එක header එකක් අමතක වුණොත් trail එක කැඩෙනවා"],
      },
      talksTo: ["Front door", "Voucher service", "Collector"],
    },
    vouchers: {
      name: "Voucher service",
      kind: "Backend service",
      beginner: {
        summary:
          "ඔයාගේ voucher එක ඇත්ත එකක්ද කියලා බලනවා. ඒවා තියෙන්නේ ටික දෙනෙක්ට, ඉතින් හෙමින් කියලා දකින්නෙත් ටික දෙනයි.",
        analogy: "කවුරුත් යන්නේ නැති, corridor එකේ කෙළවරේම තියෙන කාමරේ වගේ.",
        jobs: ["Vouchers බලනවා", "කොච්චර වෙලා ගියාද කියලා ලියනවා"],
      },
      advanced: {
        summary: "මෙහාට එන්නේ orders 100න් 3යි. හැම එකක්ම හෙමින් වුණත් සාමාන්‍යය හොඳට පේන්නේ ඒකයි.",
        howItWorks:
          "Voucher එක හොයලා, වලංගුද කියලා කියනවා. උදාහරණේදී හැම පාරම මුළු list එකම කියවනවා, ඒකට 800 msක් විතර යනවා. හැදුවට පස්සේ voucher එක කෙලින්ම හොයාගන්නවා.",
        responsibilities: ["Voucher එක වලංගුද කියලා කියන්න", "Call කරන කෙනාගේ trace එකටම එකතු වෙන්න"],
        inputs: ["Ticket service එකෙන් එන ප්‍රශ්න"],
        outputs: ["ඔව් හරි නැහැ හරි", "Collector එකට clues"],
        technologies: ["Node.js", "Containers"],
        examples: ["812 ms ගියා", "මුළු list එකම කියවනවා ✗"],
        advantages: ["අනිත් ඒවා අල්ලන්නේ නැතුව මේක හදන්න පුළුවන්"],
        limitations: ["මේකේ ප්‍රශ්න සාමාන්‍යය ඇතුළේ හැංගෙනවා"],
      },
      talksTo: ["Ticket service", "Collector"],
    },
    collector: {
      name: "Collector",
      kind: "Telemetry",
      beginner: {
        summary: "Clues දාන තැපැල් පෙට්ටිය. කවුරුහරි ඒක හිස් කරලා, තෝරලා, detective ට ගෙනිහින් දෙනවා.",
        analogy: "නැති වෙච්ච බඩු බාර දෙන තැන වගේ: හම්බ වෙන හැම දෙයක්ම මුලින්ම එන්නේ එතනට.",
        jobs: ["Clues ඔක්කොම ගන්නවා", "Private දේවල් අයින් කරනවා", "ඉතුරු ටික ඉස්සරහට දෙනවා"],
      },
      advanced: {
        summary:
          "හැම කොටසකින්ම telemetry අරන්, private දේ අයින් කරලා, තියාගන්න ඒවා තෝරලා, මිටි පිටින් ඉස්සරහට යවනවා.",
        howItWorks:
          "Services තමන්ගේ metrics, spans, log lines මෙහාට එවනවා. ඒවා ටිකකට තියාගෙන, පිරිසිදු කරනවා. Trace එකක් තියාගන්නවද කියලා තීරණය කරන්න කලින්, ඒක ඉවර වෙනකම් ඉන්නත් පුළුවන්.",
        responsibilities: [
          "කවුරුත් බලන් ඉන්නේ නැති වෙන්න ඉක්මනට clues ගන්න",
          "වැරදිලා ආපු secrets අයින් කරන්න",
          "තියාගන්න traces තෝරන්න",
        ],
        inputs: ["Services තුනෙන් එන clues"],
        outputs: ["Mia’s desk එකට clues මිටි"],
        technologies: ["OpenTelemetry Collector", "Fluent Bit", "Vector"],
        examples: ["එක පාරට 50යි ✓", "password එක අයින් ✓"],
        advantages: ["පිරිසිදු කරන්න, තෝරන්න, යවන්න එකම තැනක්"],
        limitations: ["Memory ඕනේ, මේකත් කවුරුහරි බලාගන්න ඕනේ"],
      },
      talksTo: ["Front door", "Ticket service", "Voucher service", "Mia’s desk"],
    },
    desk: {
      name: "Mia’s desk",
      kind: "Dashboard",
      beginner: {
        summary: "Clues ඔක්කොම තියෙන, detective ගේ මේසේ.",
        analogy: "Notes ගහලා, එකට යන ඒවා නූල් වලින් යා කරපු board එකක් වගේ.",
        jobs: ["Clues ඔක්කොම පෙන්නනවා", "Customers ලාට දැනෙනකොට bell එක ගහනවා"],
      },
      advanced: {
        summary:
          "Metrics, traces, logs එක ළඟ පෙන්නනවා, trace ID එකෙන් එකකින් අනිකට යන්න දෙනවා. Alarm එක වදින්නෙත් මෙතන.",
        howItWorks:
          "කලින් හදපු charts වල golden signals පේනවා. අනිත් හැම දේටම Mia ප්‍රශ්න අහනවා: slow orders විතරක්, app 2.3 විතරක්, voucher තියෙන ඒවා විතරක්. Trace ID එකක් click කළාම ඒකේ log lines පේනවා.",
        responsibilities: [
          "Symptoms වලට alarm එක ගහන්න",
          "Metric එකකින් trace එකකට, එතනින් logs වලට ගෙනියන්න",
          "කවුරුත් කලින් හිතපු නැති ප්‍රශ්න වලට උත්තර දෙන්න",
        ],
        inputs: ["Collector එකෙන් එන clues මිටි"],
        outputs: ["Mia ට alarms", "Mia ගේ ප්‍රශ්න වලට උත්තර"],
        technologies: ["Grafana", "Jaeger", "A cloud’s monitoring service"],
        examples: ["alarm: orders fail ✗", "voucher? ඔක්කොගෙම ✓"],
        advantages: ["Clues ඔක්කොම එක තැන"],
        limitations: ["කවුරුත් ලිව්වේ නැති දෙයක් පෙන්නන්න බැහැ"],
      },
      talksTo: ["Collector"],
    },
  },
  badges: {
    fine: "හොඳයි ✓",
    "all-green": "ඔක්කොම green ✓",
    "still-waiting": "තාම බලන් ඉන්නවා…",
    "average-45": "සාමාන්‍යය: 45 ms",
    "but-why": "ඒත් ඇයි?",
    "your-ticket": "මෙන්න ticket එක ✓",
    "one-more-slow": "slow orders: තව එකක්",
    "815-ms": "මෙතන 815 ms ගියා",
    "old-plan": "පරණ plan එකක් load…",
    "metric-slow": "metric: හෙමින් යනවා",
    "trace-tickets": "trace: Ticket service",
    "log-plan": "log: පරණ seating plan",
    "new-plan": "අලුත් plan එක ✓",
    "677-lines": "lines 677ක්. මොන ඒවද?",
    "number-4bf9": "ඔයාගේ number එක 4bf9",
    "passed-on": "4bf9: ඉස්සරහට දුන්නා ✓",
    "here-too": "4bf9: මෙතනත් ✓",
    "6-lines": "4bf9: lines 6යි ✓",
    "something-slow": "මොකක්ද එකක් හෙමින්",
    "what-for-whom": "මොකක්ද? කාටද?",
    "app-cinema": "app 2.3, cinema 14",
    "card-voucher": "card, voucher එකකුත්",
    "took-812": "812 ms ගියා",
    "now-i-can-ask": "දැන් අහන්න පුළුවන් ✓",
    paying: "card එකෙන් ගෙවනවා…",
    "card-noted": "card number ලිව්වා ✗",
    "copied-3": "දැනටම copies 3යි ✗",
    "all-read": "හැමෝටම පේනවා ✗",
    "only-app-cinema": "app, cinema විතරයි ✓",
    "password-removed": "password එක අයින් ✓",
    "nothing-private": "private මුකුත් නැහැ ✓",
    paid: "ගෙව්වා ✓",
    "slow-500": "අද හෙමින්: 500 ms",
    "waiting-receipt": "receipt එක එනකම්…",
    "in-background": "background එකේ යවනවා ✓",
    "50-at-a-time": "එක පාරට 50යි ✓",
    "few-lost": "ටිකක් නැති වුණා",
    "92-busy": "92%ක් busy",
    "till-morning": "උදේ වෙනකම් කමක් නැහැ",
    "order-failed": "order එක fail ✗",
    alarm: "alarm: orders fail ✗",
    "5-ms": "5 ms ✓",
    "stops-here": "මෙතනින් නවතිනවා ✗",
    "log-disk": "log: disk එක පිරිලා",
    "room-again": "ආයෙත් ඉඩ තියෙනවා ✓",
    "48-slow": "slow 48යි, හොඳ 1,952යි",
    "not-app": "app එකද? නැහැ",
    "not-cinema": "cinema එකද? නැහැ",
    "voucher-all": "voucher? ඔක්කොගෙම ✓",
    "whole-list": "මුළු list එකම කියවනවා ✗",
    "looks-up": "කෙලින්ම හොයාගන්නවා ✓",
    "and-then": "4bf9… ඊට පස්සේ?",
    "new-c07e": "අලුත් number: c07e",
    "two-halves": "trail එකක කෑලි 2ක් ✗",
    "one-trail": "එක trail එකයි, parts 3 ✓",
    "812-of-830": "830න් 812 ms",
    "so-many": "trails ගොඩයි…",
    "keep-1": "තියාගන්නේ 100න් 1යි",
    "not-this-one": "4bf9: මේක නෙවෙයි",
    "trails-none": "slow trails: නැහැ ✗",
    "wait-and-see": "ටිකක් ඉඳලා බලමු…",
    "slow-keep": "slow ද? තියාගන්න ✓",
    "good-1-in-100": "හොඳ ඒවා: 100න් 1යි",
    "here-it-is": "4bf9: මෙන්න ✓",
  },
  glossary: {
    observability: {
      term: "Observability",
      definition: "ප්‍රශ්න අහලා, system එකක් එළියෙන් ඉඳන් තේරුම් ගන්න පුළුවන් වෙන එක.",
    },
    monitoring: {
      term: "Monitoring",
      definition: "System එකක් ගැන ගණන් එකතු කරලා පෙන්නන එක, එතකොට ඒක කොහොමද කියලා පේනවා.",
    },
    instrumentation: {
      term: "Instrumentation",
      definition: "Program එකක් ඇතුළෙන් metrics, traces, logs එළියට යවන code එක.",
    },
    metric: {
      term: "Metric",
      definition: "කාලයත් එක්ක යන ගාණක්. උදාහරණයක් විදිහට, විනාඩියකට fail වෙන orders ගාණ.",
    },
    log: {
      term: "Log",
      definition: "Program එකක් කරපු දෙයක් ගැන, වෙලාවත් එක්ක ලියපු message එකක්.",
    },
    trace: {
      term: "Trace",
      definition: "එක request එකක්, මුල ඉඳන් අගටම හැම කොටසක් හරහාම ගිය පාර.",
    },
    span: {
      term: "Span",
      definition: "Trace එකක එක වැඩ කෑල්ලක්. නමයි, ගිය වෙලාවයි එක්ක.",
    },
    telemetry: {
      term: "Telemetry",
      definition: "System එකක් තමන් ගැන කියන ඔක්කොම: metrics, traces, logs.",
    },
    "trace-id": {
      term: "Trace ID",
      definition: "Request එකක මුළු ගමනටම එකම number එකක්. ඒකේ හැම clue එකකම ඒක තියෙනවා.",
    },
    "trace-context": {
      term: "Trace context",
      definition: "Traceparent කියන header එකෙන් trace ID එක ඉස්සරහට දෙන standard එක.",
    },
    "structured-log": {
      term: "Structured log",
      definition: "නම් තියෙන විස්තර වලින් හදපු log line එකක්. Machine එකකට හොයන්න, සංසන්දනය කරන්න පුළුවන්.",
    },
    attribute: {
      term: "Attribute",
      definition: "නමක් තියෙන විස්තරයක්. උදාහරණයක් විදිහට cinema = 14.",
    },
    cardinality: {
      term: "Cardinality",
      definition:
        "විස්තරයකට වෙනස් values කීයක් තියෙන්න පුළුවන්ද කියන එක. වැඩි වුණොත් metrics වලට ගොඩක් වියදම් යනවා.",
    },
    redaction: {
      term: "Redaction",
      definition: "Save කරන්න කලින් private දේ අයින් කරන, නැත්නම් වහන එක.",
    },
    "allow-list": {
      term: "Allow list",
      definition: "ඉඩ දීපු දේවල් වල list එකක්. ඒකේ නැති ඔක්කොම එළියේ.",
    },
    "log-injection": {
      term: "Log injection",
      definition: "නාඳුනන කෙනෙක් එවන, ඇත්තම log line එකක් වගේ පේන text එකක්.",
    },
    collector: {
      term: "Collector",
      definition: "Telemetry අරන්, පිරිසිදු කරලා, ඉස්සරහට යවන program එකක්.",
    },
    opentelemetry: {
      term: "OpenTelemetry",
      definition: "Telemetry හදන්නයි යවන්නයි තියෙන open standard එකක්, tools එක්කම.",
    },
    buffer: {
      term: "Buffer",
      definition: "කවුරුහරි ගන්නකම් දේවල් තියාගෙන ඉන්න, ඉඩ සීමාවක් තියෙන තැනක්.",
    },
    symptom: {
      term: "Symptom",
      definition: "එළියට පේන විදිහට, කැඩිලා තියෙන දේ. ඇයි කියන එක තමයි cause එක.",
    },
    "golden-signals": {
      term: "Golden signals",
      definition: "මුලින්ම බලන්න ඕනේ ගණන් හතර: latency, traffic, errors, saturation.",
    },
    alert: {
      term: "Alert",
      definition: "මොකක්හරි කරන්න කියලා කෙනෙක්ට එන message එකක්.",
    },
    correlation: {
      term: "Correlation",
      definition: "දේවල් දෙකක් එකට වෙනවා. එකක් අනිකට හේතුව වෙන්නම ඕනේ නැහැ.",
    },
    "unknown-unknowns": {
      term: "Unknown unknowns",
      definition: "කවුරුත් හිතපු නැති ප්‍රශ්න. ඉතින් ඒවාට check එකක් හදලත් නැහැ.",
    },
    "context-propagation": {
      term: "Context propagation",
      definition: "Trace ID එක එක කොටසකින් ඊළඟ කොටසට දෙන එක.",
    },
    "automatic-instrumentation": {
      term: "Automatic instrumentation",
      definition: "ඔයා code ලියන්නේ නැතුව, library එකක් spans හදලා trace ID එක ඉස්සරහට දෙනවා.",
    },
    sampling: {
      term: "Sampling",
      definition: "Traces ඔක්කොම වැඩියි නිසා, කොටසක් විතරක් තියාගන්න එක.",
    },
    "head-sampling": {
      term: "Head sampling",
      definition: "Trace එකක් තියාගන්නවද කියලා, ඒක පටන් ගන්නකොටම තීරණය කරන එක.",
    },
    "tail-sampling": {
      term: "Tail sampling",
      definition: "Trace එකක් තියාගන්නවද කියලා, ඒක ගිය විදිහ දන්න අන්තිමේදී තීරණය කරන එක.",
    },
  },
};
