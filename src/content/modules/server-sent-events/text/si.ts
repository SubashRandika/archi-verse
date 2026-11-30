import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/** Server-Sent Events module, Sinhala (technical terms in English). SERVER ONLY. */
export const si: LocaleText = {
  chapters: {
    stream: "HTTP උඩින් stream එකක්",
    connected: "සම්බන්ධ වෙලාම ඉන්න",
    "in-practice": "ඇත්ත ලෝකයේදී",
  },
  scenarios: {
    "no-ids": {
      title: "Event ids නැතුව",
      summary:
        "Stream එක කවදාවත් ids යැව්වේ නැහැ, ඒ නිසා reconnect එකට page එක අන්තිමට දැක්කේ මොකක්ද කියලා කියන්න බැහැ. කැපිලා තිබ්බ වෙලාවේ ආපු update එක නැති වෙනවා.",
    },
    buffering: {
      title: "Proxy එකක් stream එක buffer කරනවා",
      summary:
        "Proxy එකේ buffering on වෙලාම තියෙනවා. Events එයාගේ buffer එකේ ඉඳලා page එකට එන්නේ පරක්කු වෙලා, එකපාරටම.",
    },
  },
  steps: siSteps,
  messages: {
    open: "Order page එක event stream එකක් අරිනවා",
    opened: "200, text/event-stream: response එක ඇරලාම තියෙනවා",
    packed: "Event 41: packed",
    "post-shipped": "Courier “shipped” සාමාන්‍ය request එකක් විදිහට යවනවා",
    "courier-ok": "සාමාන්‍ය උත්තරයක්, එවෙලේම",
    "log-42": "Order updates event 42 save කරනවා",
    shipped: "Event 42: shipped",
    eta: "නමක් තියෙන event එකක්: eta",
    "stream-ends": "Stream එක ඉවර වෙනවා: deploy එකක්",
    reconnect: "Browser එක තනියම reconnect වෙනවා, Last-Event-ID එක්ක",
    reopened: "ආයෙත් 200: stream එක ඇරිලා",
    "post-out": "Courier “out for delivery” යවනවා",
    "log-43": "Order updates event 43 save කරනවා",
    "read-log": "Id 42 න් පස්සේ log එක කියවනවා",
    "log-after-42": "42 න් පස්සේ event එකක්",
    "replay-43": "Event 43, reconnect වුණාම මුලින්ම යවනවා",
    ping: "Comment line එකක්: line එක කාර්යබහුලව තියාගන්නවා",
    "post-delivered": "Courier “delivered” යවනවා",
    "log-44": "Order updates event 44 save කරනවා",
    delivered: "Event 44: delivered",
    "shipped-unbuffered": "Event 42 එවෙලේම proxy එක පහු කරනවා",
    "tab-open": "Tab එකක් තමන්ගෙම stream එකක් අරිනවා",
    "tab-waiting": "Tab 7 නිදහස් connection එකක් එනකම් ඉන්නවා",
    http2: "HTTP/2: හැම tab එකකම stream එක එක connection එකක",
    ask: "Help box එක POST එකකින් ප්‍රශ්නයක් අහනවා",
    piece: "උත්තරේ කෑල්ලක්",
    "answer-done": "උත්තරේ ඉවරයි",
    "eta-today": "Order stream එක දිගටම යනවා",
    "reconnect-no-id": "Last-Event-ID නැති reconnect එකක්",
    "shipped-buffered": "Event 42, proxy එකේ buffer එකේ හිරවෙලා",
    "out-buffered": "Event 43, proxy එකේ buffer එකේ හිරවෙලා",
    "late-pair": "Events 42 සහ 43, එකට සහ පරක්කු වෙලා",
  },
  components: {
    shopper: {
      name: "Shopper",
      kind: "Client",
      beginner: {
        summary: "Shopper ගේ browser එකේ තියෙන order page එක.",
        analogy: "ඔයාගේ parcel එකේ station එකට tune කරපු radio එකක් වගේ.",
        jobs: ["Parcel එක ගැන news අහගෙන ඉන්නවා", "හැම වෙනසක්ම එවෙලේම පෙන්නනවා"],
      },
      advanced: {
        summary:
          "Order එකට EventSource එකක් අරිනවා, නමක් තියෙන events අහනවා, order එක deliver වුණාම නැත්නම් page එක unmount වුණාම ඒක වහනවා. AI උත්තර fetch එකෙන් stream කරනවා.",
        howItWorks:
          "Browser එක EventSource එකකට එක GET එකක් ඇරලා තියාගන්නවා. කැපුණාම reconnection time එක ඉඳලා ආයෙත් connect වෙනවා, අන්තිම event id එක Last-Event-ID එකේ යවනවා.",
        responsibilities: [
          "Order එකකට එක පාරක් stream එක අරින එක",
          "හැම event එකක්ම apply කරන එක, කලින් apply කරපු එකක් නම් නොසලකා",
          "ඕනේ නැති වුණාම stream එක වහන එක",
          "Reconnect වෙනකොට ඒක පෙන්නන එක",
        ],
        inputs: ["Stream එකේ events", "Stream කරපු උත්තරයක කෑලි"],
        outputs: ["Stream එකකට එක GET එකක්", "හැම ප්‍රශ්නෙකටම POST එකක්"],
        technologies: ["EventSource", "fetch + ReadableStream", "TextDecoderStream"],
        examples: ["status: shipped", "reconnecting in 5 s"],
        advantages: [
          "Reconnect වෙන එකයි resume කරන එකයි ඇතුළෙම තියෙනවා",
          "Site එකේ cookies සහ proxies එක්කම වැඩ කරනවා",
        ],
        limitations: [
          "EventSource යවන්නේ GET විතරයි, custom headers දාන්න බැහැ",
          "HTTP/1.1 උඩ site එකකට connections 6 යි",
        ],
      },
      talksTo: ["Reverse proxy"],
    },
    proxy: {
      name: "Reverse proxy",
      kind: "Edge component",
      beginner: {
        summary: "මැද ඉඳන් හැමදේම ඉස්සරහට දෙන තැපැල්කාරයා.",
        analogy: "හැම ලියුමක්ම එවෙලේම භාර දෙන්න ඕනේ තැපැල්කාරයෙක් වගේ.",
        jobs: ["Requests හරි server එකට දෙනවා", "උත්තර ආපහු දෙනවා"],
      },
      advanced: {
        summary:
          "TLS terminate කරලා requests ඉස්සරහට යවනවා. Streams වලට buffer කරන්න හොඳ නැහැ, idle timeout එක heartbeat interval එකට වඩා දිග වෙන්න ඕනේ.",
        howItWorks:
          "Default විදිහට NGINX server එකේ response එක buffers වලට කියවනවා (proxy_buffering on), proxy_read_timeout (60 s) එක ඇතුළත මුකුත් ආවේ නැත්නම් connection එක වහනවා. Streams වලට buffering off කරලා නිතර heartbeats යවන්න ඕනේ.",
        responsibilities: [
          "Requests සහ responses ඉස්සරහට යවන එක",
          "Stream events එවෙලේම ඉස්සරහට දෙන එක",
          "ගොඩක් වෙලා නිහඬව තියෙන connections වහන එක",
        ],
        inputs: ["Browsers වලින් requests", "Servers වලින් responses"],
        outputs: ["Servers වලට requests", "Browsers වලට responses"],
        technologies: ["NGINX", "HAProxy", "Envoy", "Cloud load balancers", "CDNs"],
        examples: ["passes straight through", "buffered × 2"],
        advantages: ["හැම server එකකටම එක ඉස්සරහ දොරක්", "TLS සහ routing බලාගන්නවා"],
        limitations: [
          "Off කළේ නැත්නම් buffering නිසා events පරක්කු වෙනවා",
          "Idle timeouts නිසා නිහඬ streams වැහෙනවා",
        ],
      },
      talksTo: ["Shopper", "Order updates", "Help assistant"],
    },
    updates: {
      name: "Order updates",
      kind: "Backend service",
      beginner: {
        summary: "හැමෝටම එයාලගේ parcels ගැන කියන කඩේ මේසය.",
        analogy: "අලුත්ම news කියවන radio presenter කෙනෙක් වගේ.",
        jobs: ["Courier ගෙන් අහගන්නවා", "අහගෙන ඉන්න හැමෝටම එකපාරටම කියනවා"],
      },
      advanced: {
        summary:
          "ඇරලා තියෙන streams තියාගන්නවා, ids එක්ක events ලියනවා, heartbeats යවනවා, reconnect වුණාම Event log එකෙන් replay කරනවා, client එකක් නවතින්න ඕනේ නම් 204 උත්තර දෙනවා.",
        howItWorks:
          "හැම stream එකක්ම ඇරලා තියාගෙන හැම event එකකටම පස්සේ flush කරන response එකක්. Courier update එකක් ඊළඟ id එක එක්ක Event log එකේ save කරලා, ඒ order එකේ හැම stream එකකටම ලියනවා.",
        responsibilities: [
          "Content-Type: text/event-stream එක්ක 200 උත්තර දෙන එක",
          "Events වලට පිළිවෙළට ids දෙන එක",
          "තත්පර 15 කට සැරයක් heartbeat comment එකක් යවන එක",
          "Last-Event-ID න් පස්සේ ඒවා replay කරන එක, නැත්නම් snapshot එකක් යවන එක",
        ],
        inputs: ["Stream requests", "Couriers ලගෙන් status updates"],
        outputs: ["ඇරලා තියෙන streams වලට events", "Event log එකට appends"],
        technologies: ["Node.js", "Go", "ASP.NET Core", "Spring", "Managed service එකක්"],
        examples: ["streams × 1", "ping · every 15 s"],
        advantages: ["සාමාන්‍ය HTTP, run කරන්න ලේසියි", "Events එවෙලේම page එකට එනවා"],
        limitations: [
          "ඇරලා තියෙන හැම stream එකක්ම connection එකක් තියාගන්නවා",
          "ඕනෑම server එකක resume කරන්න shared log එකක් ඕනේ",
        ],
      },
      talksTo: ["Reverse proxy", "Event log", "Courier"],
    },
    log: {
      name: "Event log",
      kind: "Recent events",
      beginner: {
        summary: "වෙච්ච හැමදේම ලියලා තියෙන කඩේ notebook එක.",
        analogy: "ඕනෑම පිටුවක ඉඳන් ආපහු කියවන්න පුළුවන් diary එකක් වගේ.",
        jobs: ["හැම event එකක්ම අංකයත් එක්ක ලියනවා", "ඔයාට මඟ හැරුණු ඒවා ආපහු කියවනවා"],
      },
      advanced: {
        summary:
          "Order එකකට අලුත් events පිළිවෙළට ids එක්ක, හැම server copy එකකටම කියවන්න පුළුවන් විදිහට; ඒ නිසා ඕනෑම server එකකට stream එකක් resume කරන්න පුළුවන්.",
        howItWorks:
          "හැම event එකක්ම ඊළඟ id එක එක්ක append කරනවා. Reconnect වුණාම server එක Last-Event-ID න් පස්සේ හැමදේම කියවනවා; ඒ id එක log එකට වඩා පරණ නම්, ඒ වෙනුවට snapshot එකක් යවනවා.",
        responsibilities: [
          "Events ids එක්ක පිළිවෙළට තියාගන්න එක",
          "කැපිලා තියෙන කාලයක් cover වෙන්න තරම් කාලයක් තියාගන්න එක",
          "දීපු id එකකට පස්සේ හැමදේම දෙන එක",
        ],
        inputs: ["අලුත් events"],
        outputs: ["දීපු id එකකට පස්සේ events"],
        technologies: ["Redis Streams", "Database table එකක්", "Kafka"],
        examples: ["stored · id 43", "පැය 24 ක events"],
        advantages: ["ඕනෑම කැපීමකට පස්සේ resume වෙනවා", "ඕනෑම server copy එකකට කියවන්න පුළුවන්"],
        limitations: ["පරණ events expire වෙනවා", "Run කරන්න තව system එකක්"],
      },
      talksTo: ["Order updates"],
    },
    courier: {
      name: "Courier",
      kind: "Client",
      beginner: {
        summary: "Courier ගේ phone එක.",
        analogy: "සාමාන්‍ය phone එකකින් radio station එකට call කරන කෙනෙක් වගේ.",
        jobs: ["Parcel එක යනකොට කඩේට කියනවා"],
      },
      advanced: {
        summary:
          "Status වෙනස්කම් සාමාන්‍ය POST requests විදිහට යවනවා. Stream එක කවදාවත් client එකකින් මුකුත් ගෙනියන්නේ නැහැ.",
        howItWorks:
          "හැම tap එකක්ම තමන්ගෙම උත්තරයක් තියෙන සාමාන්‍ය request එකක්. Order updates ඒක save කරලා ඇරලා තියෙන streams දිගේ push කරනවා.",
        responsibilities: [
          "හැම status වෙනසක්ම එක පාරක් යවන එක",
          "Request එක fail වුණොත් ආරක්ෂිතව retry කරන එක",
        ],
        inputs: ["Courier ගේ taps"],
        outputs: ["POST /orders/7731/status"],
        technologies: ["Mobile app එකක්", "fetch"],
        examples: ["shipped", "out for delivery"],
        advantages: ["සාමාන්‍ය requests, retry කරන්න ලේසියි"],
        limitations: ["හැම request එකකටම තමන්ගෙම connection එකක් ඕනේ"],
      },
      talksTo: ["Order updates"],
    },
    assistant: {
      name: "Help assistant",
      kind: "Backend service",
      beginner: {
        summary: "ප්‍රශ්න වලට වචනෙන් වචනෙ උත්තර දෙන උදව්කාරයෙක්.",
        analogy: "Phone එකෙන් ඔයාට කතාවක් කියවන යාළුවෙක් වගේ.",
        jobs: ["Shopper ගේ ප්‍රශ්නෙට උත්තර දෙනවා", "ලියවෙන ගමන්ම උත්තරේ යවනවා"],
      },
      advanced: {
        summary:
          "AI help වලට කඩේ backend එක. තමන්ගෙම key එකෙන් AI API එකකට call කරලා, උත්තරේ text/event-stream විදිහට page එකට stream කරනවා.",
        howItWorks:
          "Page එක ප්‍රශ්නේ POST කරනවා. Backend එක AI API එකට call කරනවා, ඒක උත්තරේ server-sent events විදිහට stream කරනවා, backend එක හැම කෑල්ලක්ම තමන්ගෙම event එකක් විදිහට ඉස්සරහට දෙනවා. උත්තරේ ඉවර වුණාම response එක ඉවර වෙනවා.",
        responsibilities: [
          "AI API key එක server එකේම තියාගන්න එක",
          "හැම කෑල්ලක්ම ආපු ගමන් stream කරන එක",
          "උත්තරේ ඉවර වුණාම response එක ඉවර කරන එක",
        ],
        inputs: ["ප්‍රශ්නේ එක්ක POST එකක්"],
        outputs: ["උත්තරේ කෑලි stream එකක්"],
        technologies: ["SSE එක්ක stream කරන AI API එකක්", "Node.js", "Python"],
        examples: ["pieces × 24", "answer done"],
        advantages: ["උත්තරේ එවෙලේම පේන්න පටන් ගන්නවා", "Secrets server එකේම තියෙනවා"],
        limitations: [
          "Response එකකට එක උත්තරයයි; resume කරන්න බැහැ",
          "දිග උත්තර connection එකක් තියාගන්නවා",
        ],
      },
      talksTo: ["Reverse proxy"],
    },
  },
  badges: {
    "status-packed": "status: packed",
    "status-shipped": "status: shipped",
    eta: "shipped · eta 14:30",
    "status-out": "status: out for delivery",
    "status-delivered": "status: delivered",
    streams: "streams × {count}",
    stored: "save කළා · id {count}",
    deploying: "deploy එකකට restart",
    reconnecting: "තත්පර {count} කින් reconnect",
    "open-again": "ආයෙත් ඇරිලා",
    "caught-up": "අල්ලගත්තා · 1 ක් මඟ හැරුණා",
    "ping-every": "ping · තත්පර 15 න් 15 ට",
    "idle-reset": "idle timer reset",
    closed: "වැහුවා · ඉවරයි",
    "straight-through": "එවෙලේම පහු කරනවා",
    tabs: "tabs × {count}",
    "tabs-waiting": "tabs × 7 · ඉන්නවා × 1",
    http2: "connection 1 · streams × {count}",
    pieces: "කෑලි × {count}",
    "answer-done": "උත්තරේ ඉවරයි · reconnect නැහැ",
    "no-id": "Last-Event-ID නැහැ",
    missed: "shipped · 1 ක් මඟ හැරුණා",
    buffered: "buffered × {count}",
    "nothing-yet": "තාම මුකුත් නැහැ…",
    late: "පරක්කුයි × {count}",
  },
  glossary: {
    "server-sent-events": {
      term: "Server-Sent Events",
      definition:
        "ඇරලාම තියෙන එක HTTP response එකක් උඩින්, එක පැත්තකට විතරක්, server එකකට page එකකට events යවන්න පුළුවන් ක්‍රමයක්.",
    },
    "event-source": {
      term: "EventSource",
      definition:
        "Event stream එකක් අරින, තනියම reconnect වෙන, හැම message එකකටම event එකක් fire කරන browser API එක.",
    },
    "event-stream": {
      term: "Event stream",
      definition:
        "text/event-stream format එක: field: value විදිහට UTF-8 lines, හැම event එකකටම පස්සේ හිස් line එකක්.",
    },
    event: {
      term: "Event",
      definition: "Stream එකේ එක message එකක්: field lines කිහිපයක්, ඊට පස්සේ හිස් line එකක්.",
    },
    "named-event": {
      term: "Named event",
      definition:
        "event: line එකක් තියෙන event එකක්. Page එක addEventListener එකෙන් අහනවා; නමක් නැත්නම් ඒක message event එකක්.",
    },
    "event-id": {
      term: "Event id",
      definition: "Event එකක id: line එක. Browser එක අන්තිමට ලැබුණු එක මතක තියාගන්නවා.",
    },
    "reconnection-time": {
      term: "Reconnection time",
      definition:
        "EventSource reconnect වෙන්න කලින් ඉන්න කාලය. Browsers තත්පර කිහිපයක default එකක් තෝරනවා; server එක retry: එකෙන් ඒක දානවා.",
    },
    "ready-state": {
      term: "readyState",
      definition: "Stream එකේ තත්වය: CONNECTING (0), OPEN (1) නැත්නම් CLOSED (2).",
    },
    "last-event-id": {
      term: "Last-Event-ID",
      definition: "Reconnect වෙන EventSource එකක් අන්තිමට ලැබුණු event id එක එක්ක යවන request header එක.",
    },
    resume: {
      term: "Resume",
      definition: "Client එක අන්තිමට දැක්ක id එකේ ඉඳන්, එයාට මඟ හැරුණු events යවන එක.",
    },
    snapshot: {
      term: "Snapshot",
      definition: "මඟ හැරුණු events replay කරන්න බැරි තරම් පරණ වුණාම යවන, දැන් තියෙන තත්වය එක event එකකින්.",
    },
    heartbeat: {
      term: "Heartbeat",
      definition:
        "නිහඬ connection එකක් වැහෙන්නේ නැති වෙන්න, නැත්නම් මැරිච්ච එකක් දැනගන්න, නිතර යවන පොඩි message එකක්.",
    },
    "idle-timeout": {
      term: "Idle timeout",
      definition: "මුකුත් යන්නේ නැතුව proxy එකක් connection එකක් ඇරලා තියාගන්න කාලය.",
    },
    "comment-line": {
      term: "Comment line",
      definition:
        "Colon එකකින් පටන් ගන්න line එකක්. EventSource ඒක නොසලකනවා; event එකක් fire වෙන්නේ නැහැ.",
    },
    "reverse-proxy": {
      term: "Reverse proxy",
      definition: "වෙන servers ඉස්සරහ ඉඳන් requests ඒවට දීලා, උත්තර ආපහු දෙන server එකක්.",
    },
    buffering: {
      term: "Buffering",
      definition: "ඉස්සරහට දෙන්න කලින් data එකතු කරන එක. සාමාන්‍ය pages වලට හොඳයි, stream එකකට වැරදියි.",
    },
    "connection-limit": {
      term: "Connection limit",
      definition:
        "HTTP/1.1 උඩ, browsers site එකකට connections 6 ක් විතරයි අරින්නේ, ඒකේ හැම tab එකක්ම ඒවා share කරනවා.",
    },
    "http2-multiplexing": {
      term: "HTTP/2 multiplexing",
      definition: "එක connection එකක streams විදිහට requests සහ responses ගොඩක් ගෙනියන එක.",
    },
    "shared-worker": {
      term: "SharedWorker",
      definition:
        "Site එකක හැම tab එකක්ම share කරන worker එකක්, ඒ නිසා එක EventSource එකකට ඒ හැමෝටම සේවය කරන්න පුළුවන්.",
    },
    "fetch-streaming": {
      term: "fetch streaming",
      definition: "Fetch response එකක body එක එන ගමන් කෑල්ලෙන් කෑල්ල කියවන එක, උදාහරණයක් විදිහට AI උත්තරයක්.",
    },
    "abort-controller": {
      term: "AbortController",
      definition: "Fetch එකක් cancel කරනවා, උදාහරණයක් විදිහට ඒක පටන් ගත්ත component එක unmount වුණාම.",
    },
    "with-credentials": {
      term: "withCredentials",
      definition: "EventSource එකේ තියෙන එකම option එක: stream එක වෙන origin එකක නම් cookies යවනවා.",
    },
  },
};
