import type { ComponentDoc, LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/** HTTP Protocol module, Sinhala (technical terms in English). SERVER ONLY. */

const network = (mobile: boolean): ComponentDoc => ({
  name: mobile ? "Mobile network" : "Wi-Fi",
  kind: "Network",
  beginner: {
    summary: mobile
      ? "Train එක පිටත් වුණාම phone එක මාරු වෙන phone network එක."
      : "Phone එක මුලින්ම තියෙන station එකේ wireless network එක.",
    analogy: "තැපැල් van එක යන පාර වගේ.",
    jobs: ["Phone එකේ packets කඩේට ගෙනිහිල්ලා ආපහු ගේනවා"],
  },
  advanced: {
    summary: mobile
      ? "Phone එකට වෙනස් address එකක් එක්ක වෙනස් පාරක්, සාමාන්‍යයෙන් දිග round trip එකක්."
      : "එක network පාරක්. Round trips සහ නැති වෙන packets වෙන්නේ මෙතන.",
    howItWorks:
      "Packets දෙපැත්තටම මේක හරහා යනවා. හැම round trip එකකටම කාලයක් යනවා, වෙලාවකට packet එකක් නැති වෙලා ආයෙත් යවන්න වෙනවා.",
    responsibilities: ["Phone එකයි server එකයි අතර packets ගෙනියන එක"],
    inputs: ["Phone එකෙන් සහ server එකෙන් packets"],
    outputs: ["ඒ packets ම, ටිකක් පරක්කු වෙලා (නැත්නම් නැති වෙලා)"],
    technologies: mobile ? ["4G", "5G"] : ["Wi-Fi 6", "ගෙදර හෝ station router එකක්"],
    examples: mobile ? ["round trip 80 ms"] : ["round trip 50 ms"],
    advantages: mobile ? ["Wi-Fi නැති තැන්වලත් වැඩ කරනවා"] : ["සාමාන්‍යයෙන් වේගවත් සහ ළඟයි"],
    limitations: mobile
      ? ["දිග round trips", "මේකට මාරු වුණාම phone එකේ address එක වෙනස් වෙනවා"]
      : ["Range එකෙන් එළියට ගියාම කැපෙනවා", "වෙලාවකට packets නැති වෙනවා"],
  },
  talksTo: ["Shopper", "Shop server"],
});

export const si: LocaleText = {
  chapters: {
    basics: "එක request එකක්, එක response එකක්",
    connected: "සම්බන්ධ වෙන හැටි",
    versions: "අලුත් versions",
  },
  scenarios: {
    "lost-packet": {
      title: "එක packet එකක් නැති වෙනවා",
      summary:
        "Wi-Fi එකේදී එක packet එකක් නැති වෙනවා. HTTP/2 වලදී හැම stream එකක්ම ඒක එනකම් ඉන්නවා; HTTP/3 වලදී ඉන්නේ ඒකේම stream එක විතරයි.",
    },
    "switching-networks": {
      title: "Networks මාරු වෙනවා",
      summary:
        "Phone එක Wi-Fi එකෙන් mobile network එකට මාරු වෙනවා. TCP connection එකක් කැඩිලා මුල ඉඳන් පටන් ගන්නවා; QUIC connection එකක් දිගටම යනවා.",
    },
  },
  steps: siSteps,
  messages: {
    "get-page": "Phone එක product page එක ඉල්ලනවා",
    "page-200": "200 OK: page එකේ HTML",
    "get-product": "Product එක GET කරනවා (safe)",
    "product-200": "200 OK: product එක",
    "post-cart": "POST: cart එකට දානවා",
    "created-201": "201 Created",
    "get-missing": "නැති product එකක් GET කරනවා",
    "not-found-404": "404 Not Found",
    "post-cart-again": "ආයෙ ආයෙත් POST කරනවා",
    "too-many-429": "429 Too Many Requests",
    "conditional-get": "“මගේ ළඟ v7 තියෙනවා. ඒක වෙනස් වුණාද?”",
    "not-modified-304": "304 Not Modified: body එකක් නැහැ",
    syn: "TCP SYN",
    "syn-ack": "TCP SYN-ACK: එක round trip එකක්",
    "client-hello": "TLS ClientHello",
    "server-hello": "TLS ServerHello: round trips දෙකක්",
    "get-css": "ඊළඟ request එක, එකම connection එකේ",
    "css-200": "200 OK: stylesheet එක",
    "get-hero": "ලොකු hero image එක GET කරනවා",
    "hero-slow": "Hero image එක, හෙමින්",
    "get-file": "පොඩි file එකක් GET කරනවා",
    "file-200": "200 OK: පොඩි file එකක්",
    "h2-headers": "Request එකක් තමන්ගෙම stream එකක HEADERS frame එකක් විදිහට",
    "h2-data": "Response එකක කෑල්ලක් DATA frame එකක් විදිහට",
    "alt-svc": "Alt-Svc: HTTP/3 තියෙනවා",
    "quic-initial": "TLS hello එක ගෙනියන QUIC Initial එක",
    "quic-handshake": "QUIC handshake එක ඉවරයි: එක round trip එකක්",
    "h3-request": "HTTP/3 request එකක්",
    "h3-data": "HTTP/3 response එකක කෑල්ලක්",
    "hero-first": "Hero image එක, මුලින්ම",
    "lost-packet": "Wi-Fi එකේදී නැති වුණු packet එකක්",
    retransmit: "නැති වුණු packet එක, ආයෙත් යවනවා",
    resend: "Request එක, අලුත් connection එකක ආයෙත් යවනවා",
    migrate: "අලුත් address එකෙන් QUIC packet එකක්",
    "path-ok": "අලුත් පාර වැඩ කරනවා",
  },
  components: {
    shopper: {
      name: "Shopper",
      kind: "Client",
      beginner: {
        summary: "කඩේ page එක ඇරලා තියෙන shopper ගේ phone එක.",
        analogy: "තැපෑලෙන් order කරන කෙනෙක් වගේ.",
        jobs: ["කඩෙන් pages සහ පින්තූර ඉල්ලනවා", "ඒවා screen එකේ පෙන්නනවා"],
      },
      advanced: {
        summary:
          "Browser එක: connections අරිනවා, HTTP version එක තෝරනවා, requests multiplex කරනවා, ඕනේ වුණාම HTTP/2 හෝ HTTP/1.1 වලට fall back වෙනවා.",
        howItWorks:
          "පුළුවන් වෙලාවට ඇරලා තියෙන connection එකක්ම ආයෙත් පාවිච්චි කරනවා, HTTP/1.1 උඩ host එකකට 6 ක් දක්වා අරිනවා, HTTP/2 සහ HTTP/3 උඩ origin එකකට එක connection එකක් පාවිච්චි කරනවා, Alt-Svc හෝ HTTPS DNS record එකක් දැක්කම HTTP/3 වලට මාරු වෙනවා.",
        responsibilities: [
          "Requests යවලා responses කියවන එක",
          "Connections බලාගන්න එක (reuse, limits, fallbacks)",
          "Page එකට මුලින්ම ඕනේ දේ ඉස්සරහට ගන්න එක",
        ],
        inputs: ["Pages, files සහ API උත්තර"],
        outputs: ["Requests"],
        technologies: ["Chrome", "Firefox", "Safari", "fetch"],
        examples: ["200 · text/html", "1 connection · streams × 10"],
        advantages: ["හොඳම version එක තනියම තෝරනවා"],
        limitations: [
          "UDP block කරලා නම් HTTP/3 පාවිච්චි කරන්න බැහැ",
          "පරණ workarounds නිසා පස්සට යන්න පුළුවන්",
        ],
      },
      talksTo: ["Wi-Fi", "Mobile network"],
    },
    wifi: network(false),
    cellular: network(true),
    server: {
      name: "Shop server",
      kind: "Web server",
      beginner: {
        summary: "Pages යවන කඩේ computer එක.",
        analogy: "හැම ලියුමකටම උත්තර දෙන කඩේ තැපැල් කාමරේ වගේ.",
        jobs: ["හැම request එකක්ම කියවනවා", "හරි උත්තරේ ආපහු යවනවා"],
      },
      advanced: {
        summary:
          "TLS terminate කරනවා, HTTP/1.1, HTTP/2 සහ HTTP/3 කතා කරනවා, Alt-Svc එකෙන් HTTP/3 ගැන දැනුම් දෙනවා.",
        howItWorks:
          "HTTP/1.1 සහ HTTP/2 වලට TCP connections ද, HTTP/3 වලට QUIC connections (UDP) ද පිළිගන්නවා, හැම version එකකටම එකම responses වලින් උත්තර දෙනවා.",
        responsibilities: [
          "හරි status code එක සහ headers එක්ක උත්තර දෙන එක",
          "ආයෙත් පාවිච්චි කරන්න connections ඇරලා තියාගන්න එක",
          "HTTP/3 ගැන දැනුම් දෙන එක",
        ],
        inputs: ["ඕනෑම HTTP version එකක requests"],
        outputs: ["Responses", "Alt-Svc දැනුම් දීම්"],
        technologies: ["NGINX", "Caddy", "Envoy", "CDNs", "Node.js"],
        examples: ["201 Created", "304 Not Modified"],
        advantages: ["එක server එකක්, හැම version එකක්ම"],
        limitations: ["ඇරලා තියෙන හැම connection එකක්ම memory පාවිච්චි කරනවා"],
      },
      talksTo: ["Wi-Fi", "Mobile network"],
    },
  },
  badges: {
    "page-ok": "200 · text/html",
    "codes-1": "200",
    "codes-2": "200 · 201",
    "codes-3": "200 · 201 · 404",
    "codes-4": "200 · 201 · 404 · 429",
    "not-modified": "304 · body එකක් නැහැ",
    handshakes: "round trips 2 · 100 ms",
    reused: "reused · අමතර round trips 0",
    connections: "connections × 3 · 6 දක්වා",
    waiting: "ඉන්නවා × {count}",
    "hero-slow": "hero.jpg · තාම එනවා",
    streams: "connection 1 · streams × {count}",
    "alt-svc": "HTTP/3 තියෙනවා",
    quic: "QUIC · round trip 1",
    "hero-first": "hero මුලින් · h3",
    stalled: "හිරවෙලා × 4",
    late: "4 ම පරක්කු වෙලා එනවා",
    "waiting-one": "වෙලාවට × 3 · ඉන්නවා × 1",
    "all-done": "4 ම ඉවරයි",
    moving: "Wi-Fi → mobile network",
    "connection-lost": "connection එක නැති වුණා",
    "new-connection": "අලුත් connection · round trips 2",
    migrated: "එකම connection · migrate වුණා",
  },
  glossary: {
    request: {
      term: "Request",
      definition: "Method එකක්, target එකක් සහ headers, සමහර වෙලාවට body එකක් එක්ක: client එක අහන දේ.",
    },
    response: {
      term: "Response",
      definition: "Status code එකක්, headers සහ සාමාන්‍යයෙන් body එකක්: server එකේ උත්තරේ.",
    },
    header: {
      term: "Header",
      definition: "Request එකක් හෝ response එකක් විස්තර කරන name: value line එකක්.",
    },
    method: {
      term: "Method",
      definition: "Request එකක ක්‍රියා පදය: GET, POST, PUT, PATCH, DELETE සහ තව කිහිපයක්.",
    },
    "status-code": {
      term: "Status code",
      definition:
        "ඉලක්කම් තුනක ප්‍රතිඵලයක්: 2xx සාර්ථකයි, 3xx redirection, 4xx client වැරැද්දක්, 5xx server වැරැද්දක්.",
    },
    "safe-method": {
      term: "Safe method",
      definition: "කියවන්න විතරක් කරන method එකක්: GET, HEAD, OPTIONS, TRACE.",
    },
    "idempotent-method": {
      term: "Idempotent method",
      definition:
        "ආයෙත් කළත් එකම බලපෑම තියෙන method එකක්: PUT, DELETE සහ safe methods. POST සහ PATCH එහෙම නැහැ.",
    },
    etag: {
      term: "ETag",
      definition: "Response එකක යවන, resource එකක එක version එකකට label එකක්.",
    },
    "conditional-request": {
      term: "Conditional request",
      definition: "මොනවා හරි වෙනස් වුණොත් විතරක් body එකක් ගන්න request එකක්, If-None-Match වගේ; නැත්නම් 304.",
    },
    "round-trip": {
      term: "Round trip",
      definition: "Message එකක් අනිත් පැත්තට ගිහින් උත්තරයක් ආපහු එන්න යන කාලය.",
    },
    "tcp-handshake": {
      term: "TCP handshake",
      definition: "SYN, SYN-ACK, ACK: TCP connection එකකට data ගෙනියන්න කලින් එක round trip එකක්.",
    },
    "tls-handshake": {
      term: "TLS handshake",
      definition: "Encryption වලට keys එකඟ වෙන එක; TLS 1.3 ට එක round trip එකක් ඕනේ.",
    },
    "persistent-connection": {
      term: "Persistent connection",
      definition:
        "තව requests වලට ඇරලා තියාගන්න connection එකක් (keep-alive); HTTP/1.1 ගේ default එක.",
    },
    "head-of-line-blocking": {
      term: "Head-of-line blocking",
      definition: "හෙමින් යන හෝ නැති වුණු එක දෙයක් පිටිපස්සේ තියෙන හැමදේම නවත්තන එක.",
    },
    pipelining: {
      term: "Pipelining",
      definition:
        "ඉන්නේ නැතුව HTTP/1.1 requests කිහිපයක් යවන එක; උත්තර පිළිවෙළට එන්න ඕනේ. Browsers ඒක on කරන්නේ නැහැ.",
    },
    "domain-sharding": {
      term: "Domain sharding",
      definition:
        "HTTP/1.1 connections වැඩියෙන් ගන්න files host names කිහිපයකට බෙදන එක. HTTP/2 යටතේ හානිකරයි.",
    },
    multiplexing: {
      term: "Multiplexing",
      definition: "එක connection එකක requests සහ responses ගොඩක් එකට මිශ්‍ර කරලා යවන එක.",
    },
    stream: {
      term: "Stream",
      definition: "HTTP/2 හෝ HTTP/3 connection එකක් ඇතුළේ එක request එකක් සහ ඒකේ response එක.",
    },
    "header-compression": {
      term: "Header compression",
      definition: "HPACK (HTTP/2) සහ QPACK (HTTP/3): නැවත නැවත එන headers වලට bytes කිහිපයක් විතරයි.",
    },
    quic: {
      term: "QUIC",
      definition:
        "TLS 1.3 ඇතුළෙම තියෙන, ස්වාධීන streams තියෙන, UDP උඩ යන transport එකක්; HTTP/3 ඒක උඩ යනවා.",
    },
    "zero-rtt": {
      term: "0-RTT",
      definition:
        "කලින් ගිය server එකකට පළවෙනි flight එකේම request එකක් යවන එක. ඒක replay කරන්න පුළුවන්, ඒ නිසා safe requests වලට විතරයි.",
    },
    "alt-svc": {
      term: "Alt-Svc",
      definition: "Site එකට යන්න තියෙන වෙන ක්‍රමයක්, HTTP/3 වගේ, browser එකට කියන response header එකක්.",
    },
    "connection-id": {
      term: "Connection ID",
      definition:
        "QUIC connection එකකට නම දෙන ක්‍රමය, ඒ නිසා phone එකේ address එක වෙනස් වුණත් ඒක දිගටම යනවා.",
    },
    preconnect: {
      term: "Preconnect",
      definition: "වෙන origin එකකට DNS, TCP සහ TLS වැඩ ඕනේ වෙන්න කලින්ම කරන්න කියන hint එකක්.",
    },
    fetchpriority: {
      term: "fetchpriority",
      definition: "Resource එකක් අනිත් ඒවට වඩා කොච්චර වැදගත්ද කියන hint එකක්: high, low හෝ auto.",
    },
  },
};
