import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * WebSockets module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical terms stay
 * in English (docs/CONVENTIONS.md → Writing module text).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: සම්බන්ධ වෙලා ඉන්නේ ඇයි ---------------------------------------------------
  polling: step(
    "ආයෙ ආයෙත් අහන එක",
    "Shopper ගේ chat එක Chat server එකෙන් “අලුත් දෙයක් තියෙනවද?” කියලා ආයෙ ආයෙත් අහනවා. ගොඩක් උත්තර හිස් (“හිස් උත්තර × 5”). Agent ගේ message එක පේන්නේ ඊළඟ poll එකේදී විතරයි (“polls × 6 · අලුත් × 1”).",
    {
      body: [
        p(
          "ඔයා අම්මාගෙන් විනාඩි දෙකකට සැරයක් “කෑම හරිද? කෑම හරිද?” කියලා අහනවා. ගොඩක් වෙලාවට උත්තරේ “තාම නැහැ”, කෑම හරි වුණාම ඔයා දැනගන්නේ ඊළඟ පාර අහනකොට විතරයි.",
        ),
      ],
      example: [p("Doorbell එක එනකම් ඉන්නවා වෙනුවට විනාඩි පහකට සැරයක් තැපැල් පෙට්ටිය බලනවා.")],
    },
    {
      body: [
        p(
          "Polling timer එකකට සම්පූර්ණ HTTP request එකක් යවලා ගොඩක් වෙලාවට හිස් උත්තර ගන්නවා. හැම interval එකකම, ඇරලා තියෙන හැම chat එකකටම request එකක් යනවා: headers, authentication, database check එකක්.",
        ),
        p(
          "අලුත් message එකක් කවුරුහරි දකින්න කලින් interval එකක් වෙනකම් ඉන්න පුළුවන්. Interval එක කෙටි කළොත් ඉන්න වෙලාව අඩු වෙනවා, ඒත් load එක ගුණ වෙනවා.",
        ),
      ],
      example: [code("text", "උදාහරණ අංක", exampleCode.polling)],
    },
  ),

  "server-speaks-first": step(
    "Server එක මුලින් කතා කරනවා",
    "මුලින්ම long polling: agent ලියනකම් Shopper ගේ request එක server එකේ ඉන්නවා. ඊට පස්සේ Server-Sent Events: එක connection එකක් ඇරලා තියෙනවා, server එක ඒක දිගේ messages push කරනවා, ඒත් Shopper ගේ උත්තරේ තවමත් වෙනම request එකක් විදිහට යනවා (“එක පැත්තයි · උත්තර POST වලින්”).",
    {
      body: [
        p(
          "දැන් ඔයා එක පාරක් අහනවා, අම්මා කියනවා “හරි වුණාම කියන්නම්”. ආයෙ ආයෙත් අහන්න ඕනේ නැහැ. ඒත් ඒ call එකෙන්ම ඔයාට ආපහු මුකුත් කියන්න බැහැ.",
        ),
      ],
      example: [p("Radio එකක්: දවස පුරාම ඔයාට කතා කරනවා, ඒත් ඒකෙන් ඔයාට ආපහු කතා කරන්න බැහැ.")],
    },
    {
      body: [
        list(
          [
            "Long polling",
            "news එකක් එනකම් (නැත්නම් timeout එකක් වෙනකම්) server එක හැම request එකක්ම තියාගන්නවා, ඊට පස්සේ client එක කෙළින්ම ආයෙත් අහනවා. හැම තැනම වැඩ කරනවා, ඒත් තවමත් message එකකට request එකක්.",
          ],
          [
            "Server-Sent Events",
            "එක HTTP response එකක් ඇරලා තියාගෙන text/event-stream විදිහට events stream කරනවා. Browser එකේ EventSource තනියම reconnect වෙනවා, server එක දාපු retry කාලය ඉන්නවා, resume කරන්න server එකට පුළුවන් වෙන්න අන්තිම event id එක Last-Event-ID header එකක යවනවා.",
          ],
        ),
        p(
          "MDN SSE එක පැත්තකට විතරක් යන connection එකක් කියලා කියනවා: client එකට ඒකෙන් events යවන්න බැහැ. HTTP/2 නැත්නම්, browsers domain එකකට එහෙම connections 6 ක් විතරයි දෙන්නේ, හැම tab එකකටම එකතුවට. SSE කියන්නේ වෙනම concept එකක්; chat එකකට දෙපැත්තම ඕනේ, WebSockets එකතු කරන්නේ ඒකයි.",
        ),
      ],
      example: [code("text", "Event stream එකක්", exampleCode.sse)],
    },
  ),

  // ----- පරිච්ඡේදය 2: WebSockets ----------------------------------------------------------------
  handshake: step(
    "Handshake එක",
    "Shopper Upgrade: websocket එක්ක HTTP GET එකක් යවනවා. Chat server එක 101 Switching Protocols කියලා උත්තර දෙනවා, wire එක ඇරලා තියෙන connection එකක් බවට පත් වෙනවා (“connected”).",
    {
      body: [
        p(
          "ඔයා යාළුවාට call කරලා අහනවා “අපිට මේ line එකේම දිගටම කතා කරන්න පුළුවන්ද?”. එයා “ඔව්!” කියනවා, ඊට පස්සේ line එක ඇරලාම තියෙනවා: දෙන්නටම ඕනෑම වෙලාවක කතා කරන්න පුළුවන්.",
        ),
      ],
      example: [p("ලියුම් යවනවා වෙනුවට phone call එකක්.")],
    },
    {
      body: [
        p(
          "WebSocket එකක් පටන් ගන්නේ සාමාන්‍ය HTTP/1.1 request එකක් විදිහට, ඒ නිසා site එකේ අනිත් ඒවා යන ports, proxies සහ TLS හරහාම යනවා. Client එක random Sec-WebSocket-Key එකක් එක්ක upgrade කරන්න ඉල්ලනවා; තේරුණා කියලා පෙන්නන්න server එක Sec-WebSocket-Accept එක්ක 101 Switching Protocols කියලා උත්තර දෙනවා, ඒක ඒ key එකයි ස්ථාවර GUID එකකුයි එකතු කරලා හදපු hash එකක්.",
        ),
        p(
          'ඊට පස්සේ TCP connection එක HTTP වෙනුවට WebSocket frames ගෙනියනවා. Browser එකේ: new WebSocket("wss://chat.shop.example/chat"). Constructor එක ගන්නේ URL එකක් සහ ඕනේ නම් subprotocols විතරයි.',
        ),
      ],
      example: [code("http", "RFC 6455 එකේ උදාහරණ handshake එක", exampleCode.handshake)],
    },
  ),

  "both-ways": step(
    "දෙපැත්තටම messages",
    "Shopper සහ agent දෙන්නම connect වෙලා (ඇරලා තියෙන wires දෙකක්). Shopper ගේ message එක Chat server එකට ගිහින් කෙළින්ම agent ට යනවා; උත්තරේ එකම පාරේ ආපහු එනවා, අලුත් requests නැහැ (“frames × 4”).",
    {
      body: [
        p(
          "දැන් ඔයයි යාළුවයි නිකම්ම කතා කරනවා. ඔයා මොනවා හරි කියනවා, එයාට කෙළින්ම ඇහෙනවා, එයා කෙළින්ම උත්තර දෙනවා. කාටවත් ආයෙත් call කරන්න ඕනේ නැහැ.",
        ),
      ],
      example: [p("එකම වෙලාවේ දෙකම වැඩ කරන walkie-talkies.")],
    },
    {
      body: [
        p(
          "ඇරලා තියෙන WebSocket එකක් හරහා, ඕනෑම පැත්තකට කැමති වෙලාවක යවන්න පුළුවන් (full duplex). හැම message එකක්ම යන්නේ සම්පූර්ණ HTTP headers වෙනුවට bytes 2 සිට 14 දක්වා header එකක් තියෙන frames වල, RFC 6455 කියන විදිහට browser එකෙන් යන frames masked.",
        ),
        p(
          "Browser API එක පොඩියි: send(), close(), සහ open, message, error සහ close events. Message එකක තේරුම app එකට අයිති දෙයක්; ගොඩක් chats type එකක් තියෙන පොඩි JSON objects යවනවා, ඒ නිසා එක connection එකකින් messages, “typing…” සහ read receipts ගෙනියන්න පුළුවන්.",
        ),
      ],
      example: [code("text", "Frames හතරයි, අලුත් requests නැහැ", exampleCode.bothWays)],
    },
  ),

  "keep-alive": step(
    "ජීවත් කරලා තියාගන්න එක",
    "ටික වෙලාවක් කවුරුත් type කරන්නේ නැහැ. තත්පර 30 කට සැරයක් Chat server එක ping එකක් යවනවා, හැම browser එකක්ම pong එකකින් උත්තර දෙනවා (“ping · තත්පර 30 කට සැරයක්”), ඒ නිසා මැද තියෙන proxy එකට traffic පේනවා, connections ඇරලා තියනවා.",
    {
      body: [
        p(
          "Phone එකේ ගොඩක් වෙලා කවුරුත් මුකුත් කිව්වේ නැත්නම්, phone company එක call එක ඉවරයි කියලා හිතලා තියන්න පුළුවන්. ඒ නිසා ඉඳලා හිටලා ඔයා “තවමත් ඉන්නවද?” කියනවා, යාළුවා “ඔව්!” කියනවා.",
        ),
      ],
      example: [p("හැමෝම හොඳින්ද කියලා විනාඩි කීපයකට සැරයක් whistle එක පිඹින lifeguard කෙනෙක්.")],
    },
    {
      body: [
        p(
          "Proxies සහ load balancers නිහඬව පේන connections වහනවා. Server එක තත්පර 60 ක් මුකුත් යැව්වේ නැත්නම් NGINX default විදිහට proxy කරපු WebSocket එකක් වහනවා (proxy_read_timeout), timer එක reset කරන්න නිතර pings යවන්න කියලා එයාලගේ docs යෝජනා කරනවා.",
        ),
        p(
          "RFC 6455 Ping සහ Pong control frames define කරනවා: ping එකක් keepalive එකක් විදිහට හරි අනිත් පැත්ත තවමත් ප්‍රතිචාර දක්වනවද බලන්න හරි පාවිච්චි කරන්න පුළුවන්. Browsers pings වලට තනියම උත්තර දෙනවා, ඒත් WebSocket interface එකේ තියෙන්නේ send() සහ close() විතරයි, ඒ නිසා page එකකට ping එකක් යවන්න බැහැ. මැරිච්ච connection එකක් page එකට දැනගන්න ඕනේ apps තමන්ගේම heartbeat message එකක් යවලා තත්පර කීපයක් ඇතුළත උත්තරයක් බලාපොරොත්තු වෙනවා.",
        ),
      ],
      example: [code("text", "Pings සහ app heartbeat එකක්", exampleCode.heartbeat)],
    },
  ),

  // ----- පරිච්ඡේදය 3: ඇත්ත ලෝකයේදී ----------------------------------------------------------
  reconnecting: step(
    "ආයෙත් connect වෙන එක",
    "Deploy එකකට Chat server එක restart වෙලා 1001 code එකෙන් connections වහනවා, “going away” (wires කැඩෙනවා). Shopper ඉඳලා (“තත්පර 1 කින් reconnect”), ආයෙත් handshake කරලා මඟ හැරුණු ඒවා ඉල්ලනවා (“අල්ලගත්තා · 2 ක් මඟ හැරුණා”).",
    {
      body: [
        p(
          "Phone call එක කැපෙනවා. ඔයා ටිකක් ඉඳලා ආයෙත් call කරලා “මට මොනවද මඟ හැරුණේ?” කියලා අහනවා. Line එක busy නම්, ආයෙත් try කරන්න කලින් ටිකක් වැඩිපුර ඉන්නවා.",
        ),
      ],
      example: [p("උමගකින් පස්සේ radio එක ආයෙත් station එක හොයාගන්නවා, ඔයා මඟ හැරුණේ මොනවද කියලා අහනවා.")],
    },
    {
      body: [
        p(
          "Connections ඉවර වෙනවා: deploys, network වෙනස් වීම්, laptops sleep වීම. Close event එකේ code එක කියනවා කොහොමද කියලා: 1000 සාමාන්‍ය වැසීමක්, 1001 කියන්නේ අනිත් පැත්ත යනවා, 1006 කියන්නේ connection එක Close frame එකක් නැතුව අසාමාන්‍ය විදිහට වැහුණා (ඒක කවදාවත් wire එකේ යවන්නේ නැහැ).",
        ),
        p(
          "හොඳ client එකක් exponential backoff සහ jitter එක්ක reconnect වෙනවා (Retry and Exponential Backoff බලන්න), ඒ නිසා restart වුණු server එකට හැම client කෙනෙක්ම එක පාර වදින්නේ නැහැ. ඊට පස්සේ ආයෙත් subscribe කරලා දැකපු අන්තිම id එකට පස්සේ messages ඉල්ලනවා: WebSocket තනියම මුකුත් ආයෙත් යවන්නේ නැහැ (SSE ගේ Last-Event-ID මේක design එකෙන්ම කරනවා).",
        ),
      ],
      example: [code("text", "වහනවා, ඉන්නවා, reconnect, resume", exampleCode.reconnect)],
    },
  ),

  "many-servers": step(
    "Servers ගොඩක්",
    "දැන් copies දෙකක් තියෙනවා: Shopper ඉන්නේ Chat server එකේ, agent copy එකේ. Shopper ගේ message එක Chat server එකට යනවා, ඒක Message bus එකට publish කරනවා; copy එකට ඒක ලැබිලා agent ට push කරනවා. උත්තරේ එකම පාරේ ආපහු එනවා.",
    {
      body: [
        p(
          "දැන් දුරකථන හුවමාරු දෙකක් තියෙනවා. ඔයා එකක, යාළුවා අනිත් එකේ. හුවමාරු දෙක noticeboard එකක් share කරනවා: ඔයා කියන දේ board එකට යනවා, අනිත් හුවමාරුව ඒක ඔයාගේ යාළුවාට කියවලා දෙනවා.",
        ),
      ],
      example: [p("එක loudspeaker පද්ධතියක් share කරන පාසල් ගොඩනැගිලි දෙකක්.")],
    },
    {
      body: [
        p(
          "WebSocket එකක් මුළු ජීවිත කාලයම connect වුණු server එකේම ඉන්නවා, ඒ නිසා load balancer එක තෝරන්නේ handshake එකේදී විතරයි. Copies කීපයක් තියෙනකොට, chat එකක ඉන්න දෙන්නා ගොඩක් වෙලාවට වෙනස් servers වල.",
        ),
        p(
          "හැම copy එකක්ම තමන්ගේ users ඉන්න chats වල channels වලට subscribe කරලා, ලැබෙන හැම message එකක්ම publish කරනවා, ඒ නිසා bus එක අනිත් කෙනා ඉන්න copy එකට message එක බෙදනවා.",
        ),
        p(
          "Redis pub/sub fire-and-forget: අහගෙන නැති copy එකකට message එක මඟ හැරෙනවා. Messages නැති වෙන්න බැරි නම්, durable දෙයක් පාවිච්චි කරන්න (Redis Streams, Kafka) නැත්නම් resume පියවර මත විශ්වාසය තියන්න.",
        ),
      ],
      example: [code("text", "Bus එක හරහා", exampleCode.fanOut)],
    },
  ),

  "front-end": step(
    "Front end එකේ පැත්ත",
    "Page එකේ live data ඕනේ කොටස් තුනක් තියෙනවා (chat එක, order status එක සහ “typing…”). ඒවා එක ඇරලා තියෙන connection එකක් share කරලා, හැම එකක්ම තමන්ගේ topic එකට subscribe කරනවා (“connection 1 · subscriptions 3”).",
    {
      body: [
        p(
          "හැමෝටම තමන්ගේම phone line එකක් වෙනුවට මුළු පවුලම එක line එකක් share කරනවා. හැමෝම තමන්ට එන calls වලට ඇහුම්කන් දෙනවා.",
        ),
      ],
      example: [p("මුළු ගෙදරටම එක තැපැල් පෙට්ටියක්, හැම ලියුමකම කාටද කියලා ලියලා.")],
    },
    {
      body: [
        list(
          [
            "App එකකට එක connection එකක්",
            "පොඩි client module එකක් ඒක අරිනවා; components topics වලට subscribe කරලා unmount වෙනකොට unsubscribe කරනවා. Page එකකට sockets ගොඩක් හැම server එකකම connections වැය කරනවා.",
          ],
          [
            "Authentication",
            "browser එකට handshake එකට headers දාන්න බැහැ. Site එකේ cookie එක පාවිච්චි කරන්න, නැත්නම් HTTP වලින් ගෙනල්ලා URL එකේ දාන කෙටි කාලීන ticket එකක් (URLs වල තියෙන දිගු කාලීන tokens logs වලට යනවා), server එක Origin header එක check කරන්න ඕනේ.",
          ],
          [
            "යවන එක",
            "send() queue කරලා තවම යවලා නැති bytes ගාණ bufferedAmount කියනවා; ලොකු දේවල් යවන්න කලින් ඒක බලන්න. WebSocket interface එකට backpressure නැහැ, ඒ නිසා messages ගොඩක් ආවොත් memory පිරෙන්න පුළුවන්; ඒකට MDN WebTransport පෙන්නනවා.",
          ],
          [
            "UI එක",
            "connection එකේ තත්වය පෙන්නන්න (“reconnecting…”), නොයැවූ messages තියාගන්න, reconnect වුණාට පස්සේ server එකට duplicates නොසලකා හරින්න පුළුවන් වෙන්න client id එකක් එක්ක ආයෙත් යවන්න (Idempotency බලන්න).",
          ],
        ),
      ],
      example: [code("text", "Share කරන එක connection එකක්", exampleCode.frontEnd)],
    },
  ),

  // ----- Scenario: Wi-Fi එක කැපෙනවා ------------------------------------------------------------
  "silent-drop": step(
    "නිහඬ කැපීමක්",
    "Shopper ගේ Wi-Fi එක networks මාරු කරනවා. Close frame එකක් එන්නේ නැහැ, ඒ නිසා page එක තවමත් connect වෙලා කියලා හිතනවා. එයාගේ heartbeat එකයි ඊළඟ message එකයි අතරමඟදී නැති වෙනවා; උත්තරයක් නැති නිසා page එක අත අරිනවා (“pong නැහැ · offline”), wire එක කැඩෙනවා.",
    {
      body: [
        p(
          "Phone line එක නිහඬ වුණා, ඒත් කවුරුත් තිබ්බේ නැහැ. ඔයා “තවමත් ඉන්නවද?” කියනවා, මුකුත් ඇහෙන්නේ නැහැ, ඒ නිසා ටික වෙලාවකට පස්සේ call එක කැපුණා කියලා දැනගන්නවා.",
        ),
      ],
      example: [p("Lift එකක call එක කැපුණා කියලා දැනගන්න කලින් විනාඩියක් කතා කරනවා.")],
    },
    {
      body: [
        p(
          "TCP එකට නිහඬ connection එකකුයි මැරිච්ච එකකුයි අතර වෙනස යවන්න හදලා timeout වෙනකම් කියන්න බැහැ, ඒකට විනාඩි ගණනක් යන්න පුළුවන්. කෙටි deadline එකක් තියෙන app heartbeat එකක් තත්පර කීපයකින් දැනගන්නවා; ඊට පස්සේ close event එක 1006 කියනවා.",
        ),
        p("ඒ අතරේ යවන messages bufferedAmount එකේ ඉඳලා නැති වෙනවා."),
      ],
      example: [code("text", "Heartbeat deadline එක", exampleCode.silentDrop)],
    },
  ),

  "back-online": step(
    "ආයෙත් online",
    "Backoff එකකට පස්සේ Shopper reconnect වෙනවා (“තත්පර 2 කින් reconnect”), wire එක ආයෙත් ඇරෙනවා, දැකපු අන්තිම message එකෙන් පස්සේ resume කරලා හිරවෙච්ච message එක ආයෙත් යවනවා (“2 ක් ගත්තා · 1 ක් ආයෙත් යැව්වා”).",
    {
      body: [p("ඔයා ආයෙත් call කරලා, මඟ හැරුණේ මොනවද කියලා අහලා, කාටවත් නොඇහුණු දේ ආයෙත් කියනවා.")],
      example: [p("“not delivered” කියපු text එකක් ආයෙත් යවනවා.")],
    },
    {
      body: [
        p(
          "අන්තිම id එකෙන් resume කරලා, තහවුරු නොවුණු messages ඒවායේ client ids එක්ක ආයෙත් යවන්න, ඒ නිසා කැපෙන්න කලින් ගිහින් තිබුණු message එකක් දෙපාරක් save වෙන්නේ නැහැ.",
        ),
      ],
      example: [code("text", "Resume, ඊට පස්සේ ආයෙත් යවන්න", exampleCode.backOnline)],
    },
  ),

  // ----- Scenario: Message bus එකක් නැතුව ------------------------------------------------------
  "stops-at-one-server": step(
    "Message එක එක server එකකදී නවතිනවා",
    "Message bus එකක් නැහැ. Shopper ගේ message එක Chat server එකට එනවා, ඒක දන්නේ තමන්ගේ connections විතරයි (“agent මෙතන connect වෙලා නැහැ”). Copy එකේ ඉන්න agent ට ඒක කවදාවත් පේන්නේ නැහැ (“ඉන්නවා…”).",
    {
      body: [
        p(
          "දුරකථන හුවමාරු දෙක තවදුරටත් noticeboard එකක් share කරන්නේ නැහැ, ඒ නිසා ඔයා එකක කියන දේ අනිත් එකේ ඉන්න යාළුවාට කවදාවත් යන්නේ නැහැ.",
        ),
      ],
      example: [p("වැරදි ගොඩනැගිල්ලක note එකක් තියලා යනවා.")],
    },
    {
      body: [
        p(
          "එක server එකක් එක්ක හැමදේම වැඩ කරනවා, ඒ නිසා තමයි මේ bug එක ගොඩක් වෙලාවට පේන්නේ දෙවෙනි copy එකක් එකතු කළාම විතරක්. Sticky sessions ඒක හදන්නේ නැහැ: ඒවා හැම user කෙනෙක්වම එක server එකක තියනවා, chat එකක ඉන්න දෙන්නම එකම server එකේ නෙවෙයි.",
        ),
      ],
      example: [code("text", "Servers දෙකයි, bus එකක් නැහැ", exampleCode.noBus)],
    },
  ),
};
