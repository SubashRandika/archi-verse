import type { ComponentDoc, LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/** WebSockets module, Sinhala (technical terms in English). SERVER ONLY. */

const chatServer = (copy: boolean): ComponentDoc => ({
  name: copy ? "Chat server copy" : "Chat server",
  kind: "Backend service",
  beginner: {
    summary: copy ? "වෙන අයට ඒ වැඩේම කරන දෙවෙනි දුරකථන හුවමාරුවක්." : "Calls සම්බන්ධ කරන දුරකථන හුවමාරුව.",
    analogy: "හැමෝම කියන දේ හරි කෙනාට දෙන switchboard operator කෙනෙක් වගේ.",
    jobs: ["හැමෝගෙම line එක ඇරලා තියනවා", "හැම message එකක්ම හරි කෙනාට දෙනවා"],
  },
  advanced: {
    summary: copy
      ? "Load balancer එක පිටිපස්සේ තියෙන එකම code එක. වෙන users ලගේ connections තියාගන්නවා, ඒ නිසා එයාලගේ chats ගැන දැනගන්නේ Message bus එක හරහා."
      : "Upgrade එක පිළිගන්නවා, ඇරලා තියෙන connections තියාගන්නවා, ඒවට ping කරනවා, Message bus එක හරහා messages publish කරනවා, ලබාගන්නවා.",
    howItWorks:
      "ඇරලා තියෙන හැම WebSocket එකක්ම memory එකේ තියාගන්න දිගු කාලීන TCP connection එකක්. එන messages save කරලා chat එකේ channel එකට publish කරනවා; channel එකෙන් එන messages ඒකට subscribe කරපු connections වලට push කරනවා.",
    responsibilities: [
      "Upgrade එකට 101 Switching Protocols වලින් උත්තර දෙන එක",
      "නිහඬ connections වලට ping කරන එක",
      "Messages හරි connections වලට බෙදන එක",
      "Restart වෙනකොට පිළිවෙළට වහන එක (1001)",
    ],
    inputs: ["Upgrade requests", "Browsers වලින් frames", "Bus එකෙන් messages"],
    outputs: ["Browsers වලට frames", "Bus එකට PUBLISH"],
    technologies: [
      "Node.js ws",
      "Socket.IO",
      "Go gorilla/websocket",
      "Managed WebSocket service එකක්",
    ],
    examples: ["connections × 2", "ping · every 30 s"],
    advantages: ["Messages දෙපැත්තටම ක්ෂණිකව එනවා", "Message එකකට පොඩි overhead එකක්"],
    limitations: [
      "ඇරලා තියෙන හැම connection එකකටම එක server එකක memory යනවා",
      "වෙන copies වල ඉන්න users ලට යන්න bus එකක් ඕනේ",
    ],
  },
  talksTo: copy ? ["Support agent", "Message bus"] : ["Shopper", "Support agent", "Message bus"],
});

export const si: LocaleText = {
  chapters: {
    "why-connected": "සම්බන්ධ වෙලා ඉන්නේ ඇයි",
    websockets: "WebSockets",
    "in-practice": "ඇත්ත ලෝකයේදී",
  },
  scenarios: {
    "wifi-drops": {
      title: "Wi-Fi එක කැපෙනවා",
      summary:
        "Close frame එකක් එන්නේ නැහැ, ඒ නිසා connection එක මැරිලා කියලා දැනගන්නේ heartbeat එකෙන් විතරයි. ඊට පස්සේ page එක ආයෙත් connect වෙලා, මඟ හැරුණු ඒවා අරගෙන, හිරවෙච්ච දේ ආයෙත් යවනවා.",
    },
    "no-bus": {
      title: "Message bus එකක් නැතුව",
      summary:
        "Shopper සහ agent ඉන්නේ වෙනස් copies වල. ඒ දෙක අතර bus එකක් නැති නිසා message එක එක server එකකදී නවතිනවා.",
    },
  },
  steps: siSteps,
  messages: {
    poll: "Shopper අහනවා: මොනවා හරි අලුත් දෙයක් තියෙනවද?",
    "poll-empty": "අලුත් දෙයක් නැහැ",
    "poll-news": "Agent ගේ message එක",
    "agent-says": "Agent message එකක් ලියනවා",
    "long-poll": "Shopper අහනවා, request එක news එනකම් ඉන්නවා",
    "sse-open": "Shopper event stream එකක් අරිනවා",
    "agent-says-2": "Agent ආයෙත් ලියනවා",
    "sse-event": "Server එක stream එක දිගේ event එකක් push කරනවා",
    "post-message": "Shopper ගේ උත්තරේ වෙනම request එකක් විදිහට යනවා",
    upgrade: "Shopper WebSocket එකකට මාරු වෙන්න ඉල්ලනවා",
    switching: "101: connection එක දැන් WebSocket එකක්",
    "shopper-says": "Shopper ගේ message එක",
    "push-to-agent": "Server එක ඒක agent ට push කරනවා",
    "agent-replies": "Agent ගේ උත්තරේ",
    "push-to-shopper": "Server එක උත්තරේ Shopper ට push කරනවා",
    ping: "Ping: තවමත් ඉන්නවද?",
    pong: "Pong: ඔව්",
    "close-1001": "Close 1001: යනවා (going away)",
    resume: "අන්තිමට දැකපු message එකෙන් පස්සේ ඉඳන් resume කරනවා",
    missed: "මඟ හැරුණු messages දෙක",
    "shopper-says-3": "Shopper ගේ message එක server A ට එනවා",
    publish: "Server A ඒක chat එකේ channel එකට publish කරනවා",
    deliver: "Bus එක ඒක server B ට දෙනවා",
    "push-to-agent-3": "Server B ඒක agent ට push කරනවා",
    "agent-replies-3": "Agent ගේ උත්තරේ server B ට එනවා",
    "publish-reply": "Server B උත්තරේ publish කරනවා",
    "deliver-reply": "Bus එක ඒක server A ට දෙනවා",
    "push-to-shopper-3": "Server A ඒක Shopper ට push කරනවා",
    "subscribe-chat": "Subscribe: chat එක",
    "subscribe-order": "Subscribe: order එකේ status එක",
    "subscribe-typing": "Subscribe: “typing…”",
    "push-typing": "Agent type කරනවා",
    "push-order": "Order එක deliver කරන්න පිටත් වුණා",
    "app-ping": "Page එකේ heartbeat එක (නැති වුණා)",
    "stuck-message": "කවදාවත් යන්නේ නැති message එකක් (නැති වුණා)",
    resend: "හිරවෙච්ච message එක, client id එකත් එක්ක ආයෙත් යවනවා",
  },
  components: {
    shopper: {
      name: "Shopper",
      kind: "Client",
      beginner: {
        summary: "Shopper ගේ browser එකේ තියෙන chat box එක.",
        analogy: "Phone call එකක ඔයාගේ පැත්ත වගේ.",
        jobs: ["ඔයා type කරන දේ යවනවා", "උදව්කාරයාගේ උත්තර කෙළින්ම පෙන්නනවා"],
      },
      advanced: {
        summary:
          "කඩේ chat widget එක. එක WebSocket එකක් අරිනවා, chat එකට subscribe කරනවා, heartbeats යවනවා, backoff එක්ක ආයෙත් connect වෙනවා, අන්තිම id එකෙන් පස්සේ resume කරනවා.",
        howItWorks:
          "new WebSocket(url) handshake එක පටන් ගන්නවා. Messages කියන්නේ type එකක් තියෙන JSON. Close වුණාම ඉඳලා (jitter එක්ක backoff), ආයෙත් connect වෙලා, අන්තිම message id එක එක්ක resume එකක් යවලා, තහවුරු නොවුණු දේවල් ආයෙත් යවනවා.",
        responsibilities: [
          "මුළු page එකටම එක connection එකක් තියාගන්න එක",
          "මැරිච්ච connection එකක් දැනගන්න එක (heartbeat)",
          "ආයෙත් connect වෙලා මඟ හැරුණු ඒවා ගන්න එක",
        ],
        inputs: ["Push කරපු messages", "“typing…” සහ order updates"],
        outputs: ["Messages", "Subscriptions", "Heartbeats"],
        technologies: ["WebSocket", "පොඩි reconnecting client එකක්"],
        examples: ["connected", "reconnecting in 1 s", "caught up · 2 missed"],
        advantages: ["උත්තර යවපු ගමන්ම දකිනවා"],
        limitations: ["Handshake එකට headers දාන්න බැහැ", "Backpressure නැහැ"],
      },
      talksTo: ["Chat server"],
    },
    agent: {
      name: "Support agent",
      kind: "Client",
      beginner: {
        summary: "කඩේ උදව්කාරයාගේ screen එක.",
        analogy: "Phone call එකේ අනිත් පැත්ත වගේ.",
        jobs: ["Shopper ගේ ප්‍රශ්න කියවනවා", "ඒවට උත්තර දෙනවා"],
      },
      advanced: {
        summary:
          "Agent console එක, Shopper වගේම connect වෙලා. 3 වෙනි පරිච්ඡේදයේදී ඒක connect වෙලා ඉන්නේ අනිත් server copy එකට.",
        howItWorks:
          "තමන්ගේම WebSocket එකක් අරිනවා, තමන් බලාගන්න chats වලට subscribe කරනවා. එයාගේ උත්තර frames විදිහට උඩට යනවා, Chat server එක හරහා (වෙනස් copies වල නම් Message bus එකත් හරහා) Shopper ට යනවා.",
        responsibilities: ["Chats කීපයක් එක පාර බලාගන්න එක"],
        inputs: ["Push කරපු messages"],
        outputs: ["උත්තර"],
        technologies: ["WebSocket", "Support desk app එකක්"],
        examples: ["new message ✓"],
        advantages: ["Shopper poll එකක් එනකම් ඉන්නේ නැතුව උත්තර දෙනවා"],
        limitations: ["වෙන server එකක නවතින messages කවදාවත් දකින්නේ නැහැ (scenario)"],
      },
      talksTo: ["Chat server", "Chat server copy"],
    },
    chat: chatServer(false),
    "chat-b": chatServer(true),
    bus: {
      name: "Message bus",
      kind: "Pub/sub",
      beginner: {
        summary: "දුරකථන හුවමාරු දෙකම කියවන noticeboard එක.",
        analogy: "පාසල් ගොඩනැගිලි දෙකක් share කරන noticeboard එකක් වගේ.",
        jobs: ["එක server එකකින් message එකක් ගන්නවා", "අහගෙන ඉන්න හැම server එකකටම ඒක දෙනවා"],
      },
      advanced: {
        summary:
          "Server copies අතර publish/subscribe, Redis වගේ. හැම copy එකක්ම තමන්ගේ users ඉන්න chats වලට subscribe කරලා, ලැබෙන හැම message එකක්ම publish කරනවා.",
        howItWorks:
          "PUBLISH chat:c_381 ඒ මොහොතේ ඒ channel එකට subscribe කරලා ඉන්න හැමෝටම message එක යවනවා. Redis pub/sub මුකුත් තියාගන්නේ නැහැ: අහගෙන නැති copy එකකට ඒක මඟ හැරෙනවා.",
        responsibilities: ["Copies අතර messages බෙදන එක"],
        inputs: ["ඕනෑම copy එකකින් PUBLISH"],
        outputs: ["Subscribe කරපු හැම copy එකකටම messages"],
        technologies: ["Redis pub/sub", "Redis Streams", "Kafka", "NATS"],
        examples: ["chat:c_381 · 2 subscribers"],
        advantages: ["ඕනෑම copy එකකට ඕනෑම user කෙනෙක්ට යන්න පුළුවන්"],
        limitations: ["Pub/sub තනියම fire-and-forget"],
      },
      talksTo: ["Chat server", "Chat server copy"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    polls: "polls × {count}",
    "polls-news": "polls × {count} · අලුත් × 1",
    "empty-answers": "හිස් උත්තර × {count}",
    stored: "agent ගේ message එක save කළා",
    "waiting-news": "news එනකම් ඉන්නවා",
    "asks-again": "ලැබුණා · ආයෙත් අහනවා",
    "one-way": "එක පැත්තයි · උත්තර POST වලින්",
    connected: "connected",
    frames: "frames × {count}",
    "ping-every": "ping · තත්පර 30 කට සැරයක්",
    deploying: "deploy එකකට restart වෙනවා",
    reconnecting: "තත්පර {count} කින් reconnect",
    "caught-up": "අල්ලගත්තා · 2 ක් මඟ හැරුණා",
    subscribers: "chat:c_381 · subscribers 2",
    received: "අලුත් message එකක් ✓",
    "one-connection": "connection 1",
    subscriptions: "connection 1 · subscriptions 3",
    "wifi-changed": "Wi-Fi මාරු වුණා",
    "waiting-pong": "heartbeat යැව්වා · ඉන්නවා",
    offline: "pong නැහැ · offline",
    resent: "2 ක් ගත්තා · 1 ක් ආයෙත් යැව්වා",
    waiting: "ඉන්නවා…",
    "nobody-here": "agent මෙතන connect වෙලා නැහැ",
  },
  glossary: {
    polling: {
      term: "Polling",
      definition: "මොනවා හරි අලුත් දෙයක් තියෙනවද කියලා timer එකකට server එකෙන් අහන එක.",
    },
    latency: {
      term: "Latency",
      definition: "දෙයක් වෙලා කෙනෙක් ඒක දකින්න ගතවෙන කාලය.",
    },
    "long-polling": {
      term: "Long polling",
      definition:
        "News එකක් එනකම් (නැත්නම් timeout එකක් වෙනකම්) server එක ඇරලා තියාගන්න request එකක්; client එක කෙළින්ම ආයෙත් අහනවා.",
    },
    "server-sent-events": {
      term: "Server-Sent Events",
      definition:
        "ඇරලා තියෙන, server එකෙන් events ගේන එක HTTP response එකක්, text/event-stream විදිහට. එක පැත්තට විතරයි.",
    },
    "event-source": {
      term: "EventSource",
      definition:
        "Server-Sent Events වලට browser API එක; තනියම reconnect වෙලා resume කරන්න Last-Event-ID යවනවා.",
    },
    handshake: {
      term: "Handshake",
      definition: "Connection එකක් WebSocket එකක් බවට පත් කරන HTTP request එකයි response එකයි.",
    },
    upgrade: {
      term: "Upgrade",
      definition: "Protocols මාරු කරන්න client එකක් ඉල්ලන HTTP header එක, මෙතන websocket එකට.",
    },
    "switching-protocols": {
      term: "101 Switching Protocols",
      definition: "Upgrade එක පිළිගන්න server එකේ උත්තරේ; ඊට පස්සේ connection එක WebSocket කතා කරනවා.",
    },
    "full-duplex": {
      term: "Full duplex",
      definition: "දෙපැත්තටම ඕනෑම වෙලාවක, එකම වෙලාවේ යවන්න පුළුවන්.",
    },
    frame: {
      term: "Frame",
      definition:
        "WebSocket message එකක් යන ඒකකය, HTTP headers වෙනුවට bytes 2 සිට 14 දක්වා header එකක් එක්ක.",
    },
    "ping-pong": {
      term: "Ping/pong",
      definition:
        "Control frames: එක පැත්තක් ping එකක් යවනවා, අනිත් පැත්ත pong එකකින් උත්තර දෙන්නම ඕනේ. Keepalive එකක් සහ ජීවත්ද කියලා බලන check එකක්.",
    },
    heartbeat: {
      term: "Heartbeat",
      definition: "අනිත් පැත්ත නැති වුණාම ඉක්මනින් දැනගන්න නිතර යවන පොඩි message එකක්.",
    },
    "idle-timeout": {
      term: "Idle timeout",
      definition:
        "Proxy එකක් නිහඬ connection එකක් වහන්න කලින් කොච්චර වෙලා ඇරලා තියනවද (NGINX වල default එක තත්පර 60).",
    },
    "close-code": {
      term: "Close code",
      definition:
        "WebSocket එකක් වැහුණේ ඇයි කියන අංකය: 1000 සාමාන්‍යයි, 1001 යනවා, 1006 අසාමාන්‍ය විදිහට වැහුණා.",
    },
    reconnect: {
      term: "Reconnect",
      definition: "එකක් ඉවර වුණාම අලුත් connection එකක් අරින එක, හැම අසාර්ථකත්වයකටම පස්සේ වැඩිපුර ඉඳලා.",
    },
    resume: {
      term: "Resume",
      definition:
        "අන්තිමට දැකපු එකට පස්සේ messages ඉල්ලන එක, ඒ නිසා disconnect වෙලා ඉන්නකොට මුකුත් නැති වෙන්නේ නැහැ.",
    },
    "sticky-connection": {
      term: "Sticky connection",
      definition:
        "WebSocket එකක් මුළු ජීවිත කාලයම connect වුණු server එකේම ඉන්නවා; load balancer එක තෝරන්නේ එක පාරයි.",
    },
    "pub-sub": {
      term: "Pub/sub",
      definition:
        "Publish/subscribe: යවන අය channel එකකට publish කරනවා, ඒ channel එකේ හැම subscriber කෙනෙක්ටම ඒක ලැබෙනවා.",
    },
    "fan-out": {
      term: "Fan-out",
      definition: "එක message එකක් ලබන්නන් ගොඩකට දෙන එක.",
    },
    subscription: {
      term: "Subscription",
      definition: "Share කරන connection එකක් හරහා එක topic එකක messages ලබාගන්න ඉල්ලන එක.",
    },
    "ticket-authentication": {
      term: "Ticket authentication",
      definition:
        "Browser එකට headers දාන්න බැරි නිසා, HTTP වලින් ගෙනල්ලා WebSocket URL එකේ දාන කෙටි කාලීන, එක පාරක් විතරක් පාවිච්චි කරන token එකක්.",
    },
    backpressure: {
      term: "Backpressure",
      definition:
        "හෙමින් ලබන කෙනෙක්ට යවන කෙනාගේ වේගය අඩු කරන්න තියෙන ක්‍රමයක්. WebSocket interface එකට ඒක නැහැ.",
    },
  },
};
