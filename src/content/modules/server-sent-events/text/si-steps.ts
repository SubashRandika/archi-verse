import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Server-Sent Events module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical
 * terms stay in English (docs/CONVENTIONS.md → Writing module text).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: HTTP උඩින් stream එකක් ------------------------------------------------------
  "open-stream": step(
    "එක request එකක්, ඉවර නොවෙන උත්තරයක්",
    "Order page එක Reverse proxy එක හරහා Order updates වලට එක GET එකක් යවනවා. උත්තරේ 200, text/event-stream, ඒත් ඒක ඉවර වෙන්නේ නැහැ: wires දෙකම ඇරලාම තියෙනවා, පළවෙනි event එක එනවා (“status: packed”).",
    {
      body: [
        p(
          "ඔයා කඩෙන් එක පාරක් අහනවා: “මගේ parcel එක ගැන කියන්න”. කඩේ phone එක තියන්නේ නැහැ. Line එක ඇරලාම තියාගෙන, ඔයාගේ parcel එකට මොනවා හරි වුණාම ඔයාට කියනවා.",
        ),
      ],
      example: [p("Radio එකක්. ඔයා එක පාරක් tune කරනවා, ඒක දිගටම ඔයාට කතා කරනවා.")],
    },
    {
      body: [
        p(
          "Server-Sent Events කියන්නේ සාමාන්‍ය HTTP. Page එක EventSource එකක් හදනවා, ඒක text/event-stream ඉල්ලලා GET එකක් යවනවා. Server එක Content-Type: text/event-stream එක්ක 200 උත්තර දෙනවා, response එක කවදාවත් ඉවර කරන්නේ නැහැ; events වෙන ගමන් ඒකට ලියනවා. Events හැමවෙලේම UTF-8 text, හැම එකක්ම හිස් line එකකින් ඉවර වෙනවා.",
        ),
        p(
          "සාමාන්‍ය HTTP නිසා, site එකේ දැනටමත් තියෙන දේවල් පාවිච්චි කරනවා: login වලට cookies, එකම proxies, HTTP/2. MDN ඒකට කියන්නේ එක පැත්තකට යන connection එකක් කියලා: page එකට ඒකෙන් ආපහු මුකුත් යවන්න බැහැ.",
        ),
      ],
      example: [code("text", "Stream එකක් අරිනවා", exampleCode.openStream)],
    },
  ),

  "event-format": step(
    "Wire එකේ events",
    "Courier “Shipped” tap කරනවා: Order updates වලට සාමාන්‍ය POST එකක්, එවෙලේම උත්තරයක්. Order updates event 42 Event log එකේ save කරලා ඇරලා තියෙන stream එක දිගේ push කරනවා (“status: shipped”). ඊට පස්සේ නමක් තියෙන තව event එකක් එනවා (“eta 14:30”).",
    {
      body: [
        p(
          "කඩේ news එන්නේ පොඩි notes විදිහට. හැම note එකකම අංකයක්, “status” වගේ label එකක්, news එක තියෙනවා, හිස් line එකක් කියන්නේ “මේ note එක ඉවරයි” කියන එක.",
        ),
        p(
          "Courier ට ඔයාගේ radio එකට කතා කරන්න බැහැ. කඩේට මොනවා හරි කියන්න, courier සාමාන්‍ය phone එකකින් කඩේට call කරනවා.",
        ),
      ],
      example: [p("Radio station එකක් phone line එකකින් calls අරගෙන ඒවා on air කියවනවා.")],
    },
    {
      body: [
        p("හැම event එකක්ම field: value lines කිහිපයක්, ඊට පස්සේ හිස් line එකක්:"),
        list(
          ["data:", "content එක; data: lines කිහිපයක් තිබ්බොත් newline එකකින් එකතු කරනවා."],
          [
            "event:",
            'event එකට නමක් දෙනවා, addEventListener("status", …) වලට; ඒක නැත්නම් event එක message event එකක් (onmessage).',
          ],
          ["id:", "page එකේ අන්තිම event id එක දානවා (පියවර 4)."],
          ["retry:", "reconnection time එක milliseconds වලින් දානවා (පියවර 3)."],
          [":", "colon එකකින් පටන් ගන්න line එකක් comment එකක්, ඒක නොසලකනවා (පියවර 5)."],
        ),
        p(
          "යවන එක වෙනමයි: Courier ගේ update එක සාමාන්‍ය request එකක්, එවෙලේම උත්තරයක් එනවා. Stream එක ගෙනියන්නේ server එකේ events විතරයි.",
        ),
      ],
      example: [code("text", "Events දෙකක්, listeners එක්ක", exampleCode.eventFormat)],
    },
  ),

  // ----- පරිච්ඡේදය 2: සම්බන්ධ වෙලාම ඉන්න -------------------------------------------------------
  reconnect: step(
    "තනියම reconnect වෙනවා",
    "Order updates deploy එකකට restart වෙනවා, stream එක ඉවර වෙනවා; wires දෙකම කැඩෙනවා. Page එක ඉන්නවා (“තත්පර 5 කින් reconnect”), ඊට පස්සේ තනියම ආයෙත් GET එක යවනවා, stream එක ආයෙත් ඇරෙනවා. Page එකේ code එකක් මේක කළේ නැහැ.",
    {
      body: [
        p(
          "Line එක නිහඬ වුණොත්, ඔයාගේ phone එක ටිකක් ඉඳලා තනියම කඩේට ආයෙත් call කරනවා. ඔයාට මුකුත් කරන්න ඕනේ නැහැ.",
        ),
      ],
      example: [p("Tunnel එකෙන් එළියට ආවම ආයෙත් station එක හොයාගන්න radio එකක්.")],
    },
    {
      body: [
        p(
          "Response එක ඉවර වුණාම නැත්නම් network එක fail වුණාම, EventSource error event එකක් fire කරලා, readyState එක CONNECTING කරලා, reconnection time එක ඉඳලා reconnect වෙනවා. Default එක browser එකට භාරයි (spec එක කියන්නේ බොහෝවිට තත්පර කිහිපයක් කියලා); server එක retry: එකෙන් milliseconds වලින් ඒක දානවා. දිගටම fail වුණොත් browsers තව ටිකක් වැඩිපුර ඉන්න පුළුවන්.",
        ),
        list(
          [
            "Response එක ඉවර කළාට browser එක නවතින්නේ නැහැ",
            "ඒක reconnect වෙනවා. නවත්තන්න නම්, server එක reconnect එකට 204 No Content උත්තර දෙනවා.",
          ],
          [
            "200 text/event-stream නොවෙන ඕනෑම උත්තරයක්",
            "(500 එකක්, login page එකක්, application/json) connection එක fail කරනවා: readyState එක CLOSED වෙනවා, browser එක ආයෙත් කවදාවත් try කරන්නේ නැහැ. Page එකට ඒක onerror එකේදී දැනගන්න වෙනවා.",
          ],
        ),
      ],
      example: [code("text", "Deploy එකක්, සහ 503 එකක් කරන දේ", exampleCode.reconnect)],
    },
  ),

  resume: step(
    "නැවතුණු තැනින් පටන් ගන්නවා",
    "Page එක නැති වෙලාවේ, Courier “Out for delivery” tap කළා. Order updates event 43 save කළා, ඒත් ඒක යවන්න stream එකක් තිබ්බේ නැහැ. Page එක Last-Event-ID: 42 එක්ක reconnect වෙනවා; Order updates 42 න් පස්සේ log එක කියවලා මුලින්ම 43 යවනවා (“අල්ලගත්තා · 1 ක් මඟ හැරුණා”).",
    {
      body: [
        p(
          "ඔයාගේ phone එක කඩේට ආයෙත් call කරනකොට කියනවා: “මට අන්තිමට ලැබුණේ 42 වෙනි note එක”. කඩේ notebook එක බලලා 42 න් පස්සේ හැම note එකක්ම ඔයාට කියවනවා.",
        ),
      ],
      example: [p("කාමරේට ආපහු ආවම “මට මොනවද මඟ හැරුණේ?” කියලා අහනවා.")],
    },
    {
      body: [
        p(
          "Browser එක අන්තිමට ලැබුණු event එකේ id: එක මතක තියාගන්නවා. Reconnect වෙනකොට (පළවෙනි connection එකේදී නෙවෙයි), ඒ id එක Last-Event-ID request header එකේ යවනවා. Browser එක කරන්නේ id එක කියන එක විතරයි; resume කරන එක server එකේ වැඩේ:",
        ),
        list(
          "Stream එකකට events වලට පිළිවෙළට ids දෙන්න (sequence number එකක්, නැත්නම් log offset එකක්).",
          "අලුත් events හැම server එකකටම කියවන්න පුළුවන් තැනක තියාගන්න (table එකක්, Redis stream එකක්, Kafka), සාමාන්‍ය කැපීමකට වඩා දිග කාලයක්.",
          "Reconnect වුණාම, Last-Event-ID න් පස්සේ හැමදේම යවලා, ඊට පස්සේ live දිගටම යන්න.",
          "ඒ id එක log එකට වඩා පරණ නම්, මුකුත් මඟ හැරුණේ නැහැ වගේ ඉන්නේ නැතුව snapshot එකක් (දැන් තියෙන status එක) යවන්න.",
        ),
        p(
          "කැපීම වටේ events දෙපාරක් එන්න පුළුවන්, ඒ නිසා page එක කලින් apply කරපු event එකක් ආවොත් මුකුත් නොකර ඉන්න ඕනේ (Idempotency බලන්න).",
        ),
      ],
      example: [code("text", "Reconnect එක, සහ replay කරපු event එක", exampleCode.resume)],
    },
  ),

  heartbeat: step(
    "Line එක ජීවත්ව තියාගන්නවා, ඊට පස්සේ ඉවර කරනවා",
    "ටික වෙලාවක් මුකුත් වෙන්නේ නැහැ. තත්පර 15 කට සැරයක් Order updates proxy එක හරහා comment line එකක් යවනවා, “: ping”, ඒ නිසා proxy එකේ idle timer එක කවදාවත් ඉවර වෙන්නේ නැහැ (“idle timer reset”). ඊට පස්සේ parcel එක deliver වෙනවා (event 44); page එක close() call කරනවා, wires වැහෙනවා.",
    {
      body: [
        p(
          "ගොඩක් වෙලා කියන්න දෙයක් නැති වුණාම, call එක ඉවරයි කියලා කවුරුත් හිතන්නේ නැති වෙන්න කඩේ වෙලාවකට සැරයක් “තාම ඉන්නවා!” කියනවා. ඔයාගේ parcel එක ආවම, ඔයා bye කියලා phone එක තියනවා.",
        ),
      ],
      example: [p("දිග flight එකක “අපි තාම යනවා” කියලා දිගටම කියන pilot කෙනෙක්.")],
    },
    {
      body: [
        p(
          "Proxies නිහඬව තියෙන connections වහනවා: NGINX ගේ proxy_read_timeout default විදිහට තත්පර 60 යි, server එකෙන් කියවන දෙපාරක් අතර ගණන් කරනවා. ඒ වගේ proxies සතුටින් තියාගන්න WHATWG spec එක යෝජනා කරන්නේ තත්පර 15 කට විතර සැරයක් comment line එකක්.",
        ),
        p(
          "Comment එකක් event එකක් fire කරන්නේ නැහැ, ඒ නිසා page එක ඒක කවදාවත් දකින්නේ නැහැ. නිහඬව මැරිච්ච stream එකක් page එකටම දැනගන්න ඕනේ නම්, ඇත්ත event: heartbeat එකක් යවලා හැම එකකටම timer එකක් reset කරන්න.",
        ),
        list(
          [
            "Page එක ඉවර කරනවා",
            "source.close() readyState එක CLOSED කරනවා, ආයෙත් කවදාවත් reconnect වෙන්නේ නැහැ.",
          ],
          [
            "Server එක ඉවර කරනවා",
            "ඒකට response එක ඉවර කරලා විතරක් බැහැ (browser එක reconnect වෙනවා); ඊළඟ reconnect එකට 204 උත්තර දෙනවා.",
          ],
        ),
      ],
      example: [code("text", "Heartbeat එකක්, අන්තිම event එක, සහ close()", exampleCode.heartbeat)],
    },
  ),

  // ----- පරිච්ඡේදය 3: ඇත්ත ලෝකයේදී ---------------------------------------------------------------
  proxies: step(
    "Proxy එකක් හරහා",
    "Stream එකේ response එකේ X-Accel-Buffering: no තියෙනවා. Event 42 proxy එකේ Forward station එක එවෙලේම පහු කරලා, යවපු ගමන්ම page එකට එනවා (“එවෙලේම පහු කරනවා”).",
    {
      body: [p("මැද ඉන්න තැපැල්කාරයා හැම note එකක්ම ලැබුණු ගමන් දෙන්න ඕනේ, බෑග් එක පිරෙනකම් ඉන්න හොඳ නැහැ.")],
      example: [p("Relay race එකක්: baton එක එවෙලේම දෙනවා, තුනක් එකතු කරන්නේ නැහැ.")],
    },
    {
      body: [
        p(
          "Reverse proxies default විදිහට responses buffer කරනවා: NGINX ගේ proxy_buffering on, ඒ නිසා server එකේ response එක ඉස්සරහට දෙන්න කලින් buffers වලට කියවනවා. සාමාන්‍ය pages වලට ඒක හොඳයි, stream එකකට වැරදියි: events buffer එකේ ඉන්නවා (scenario එක බලන්න).",
        ),
        p(
          "Stream එකේ location එකට ඒක off කරන්න (proxy_buffering off;), නැත්නම් response එකකට X-Accel-Buffering: no header එකෙන්; NGINX ඒක නොසලකන්න කිව්වේ නැත්නම් ඒක කියවනවා. Read timeout එක heartbeat interval එකට වඩා වැඩියෙන් තියන්න.",
        ),
        p(
          "යවන්න කලින් bytes එකතු කරන වෙන layers ගැනත් බලන්න, compression middleware වගේ. Timing එක ගැන නොදන්න layer එකක් කරන chunking එකත් හානි කරන්න පුළුවන් කියලා WHATWG spec එක අනතුරු අඟවනවා.",
        ),
      ],
      example: [code("text", "NGINX, stream එකේ location එකට", exampleCode.nginx)],
    },
  ),

  "many-tabs": step(
    "Tabs ගොඩක්, එක site එකක්",
    "කඩේ tabs හතක්, හැම එකකටම තමන්ගෙම stream එකක්, HTTP/1.1 උඩ. හයක් ඇරෙනවා; හත්වෙනි එක ඉන්නවා, කඩේට යන වෙන ඕනෑම request එකකුත් එහෙමයි (“tabs × 7 · ඉන්නවා × 1”). HTTP/2 උඩ streams හතම එක connection එකක් share කරනවා.",
    {
      body: [
        p(
          "ඔයාගේ ගෙදර තියෙන්නේ phone lines හයයි. හය දෙනෙක් දිග calls වල ඉන්නවා නම්, හත්වෙනි කෙනාට කාටවත් call කරන්න බැහැ, pizza එකක් order කරන්නවත් බැහැ. අලුත් වර්ගයක line එකකට එක wire එකක calls ගොඩක් ගෙනියන්න පුළුවන්.",
        ),
      ],
      example: [p("Checkout lanes හයක්, හැම එකකම කෙනෙක් පැයක් කතා කරනවා.")],
    },
    {
      body: [
        p(
          "HTTP/1.1 උඩ, browsers browser එකකට සහ domain එකකට connections 6 ක් දෙනවා, හැම tab එකකටම එකතුවට (MDN; Chrome සහ Firefox වල “won’t fix” කියලා දාලා). ඇරලා තියෙන හැම stream එකක්ම එකක් තියාගන්නවා, ඒ නිසා tabs එකිනෙකාට හිර කරනවා, එකම domain එකට යන සාමාන්‍ය requests ඒවට පිටිපස්සේ queue වෙනවා.",
        ),
        p(
          "HTTP/2 එක connection එකක streams ගොඩක් ගෙනියනවා. Limit එක SETTINGS_MAX_CONCURRENT_STREAMS එකෙන් negotiate කරනවා; RFC 9113 යෝජනා කරන්නේ 100 ට වඩා අඩු නොවෙන්න, MDN කියනවා default එක 100 කියලා.",
        ),
        p(
          "HTTP/2 එක්කත්, tab එකකට stream එකක් කියන්නේ නාස්තියක්. WHATWG spec එක යෝජනා කරන්නේ SharedWorker එකකින් එක EventSource එකක් share කරන්න; තව ක්‍රමයක් තමයි BroadcastChannel එකක් උඩින් අනිත් ඒවට events දෙන එක “leader” tab එකක්.",
        ),
      ],
      example: [code("text", "HTTP/1.1 සහ HTTP/2", exampleCode.tabs)],
    },
  ),

  "front-end": step(
    "Front end එකේ පැත්ත",
    "එක page එකක streams දෙකක්. Order status එක දිගටම EventSource එකෙන් එනවා. Help box එකේ, POST එකක් Help assistant ට යනවා, උත්තරේ කෑලි විදිහට stream වෙලා එනවා (“කෑලි × 24”); ඉවර වුණාම response එක ඉවර වෙනවා, මුකුත් reconnect වෙන්නේ නැහැ.",
    {
      body: [
        p(
          "අහගෙන ඉන්න ක්‍රම දෙකක් තියෙනවා. Radio එක නිහඬ වුණොත් තනියම ආයෙත් on වෙනවා. උදව්කාරයාගෙන් ප්‍රශ්නයක් අහන එක, උත්තරේ වචනෙන් වචනෙ කියවන phone call එකක් වගේ, උත්තරේ ඉවර වුණාම call එක ඉවරයි.",
        ),
      ],
      example: [p("කුස්සියේ radio එක, සහ phone එකෙන් ඔයාට කතාවක් කියවන යාළුවා.")],
    },
    {
      body: [
        list(
          [
            "EventSource",
            "ලේසි පාර: reconnect වෙන එකයි Last-Event-ID එකයි ඇතුළෙම තියෙනවා. ඒත් ඒක යවන්නේ GET විතරයි, headers දාන්න බැහැ; ඒකේ එකම option එක, withCredentials, වෙන origin එකකට cookies යවනවා. Site එකේ cookie එකෙන් log in වෙන්න, නැත්නම් URL එකේ කෙටි කාලීන token එකක් (URLs logs වලට යනවා).",
          ],
          [
            "fetch streaming",
            "POST body එකකට, Authorization header එකකට, නැත්නම් එක පාරක උත්තරයකට. AI උත්තර තමයි සුලබම අවස්ථාව: උදාහරණයක් විදිහට Anthropic ගේ Messages API උත්තරේ server-sent events විදිහට stream කරනවා (message_start, content_block_delta, ping). Browser එක call කරන්නේ කඩේ තමන්ගෙම backend එකට, secret key එකක් එක්ක AI API එකට කවදාවත් නෙවෙයි. Stream එක parse කරන්න ඕනේ ඔයාමයි, reconnect කරන එකත් ඔයාට භාරයි.",
          ],
          [
            "Cleanup",
            "component එක unmount වුණාම EventSource එක වහන්න, නැත්නම් AbortController එකකින් fetch එක abort කරන්න.",
          ],
          [
            "තෝරන හැටි",
            "server එක page එකට දේවල් කියනකොට SSE (status, notifications, feeds, progress, AI උත්තර); දෙපැත්තම නිතර කතා කරනකොට WebSockets (chat, games, එකට edit කරන එක); ලේසිම දේ ඇති තැන්වල, අඩුවෙන් වෙනස් වෙන දේට polling.",
          ],
        ),
      ],
      example: [code("text", "React cleanup, සහ stream කරපු උත්තරයක්", exampleCode.frontEnd)],
    },
  ),

  // ----- Scenario: event ids නැතුව ------------------------------------------------------------
  "missed-update": step(
    "මඟ හැරුණු update එක",
    "එකම කැපීම, ඒත් stream එක කවදාවත් id: lines යැව්වේ නැහැ. Reconnect එකේ Last-Event-ID එකක් නැහැ, ඒ නිසා Order updates ට යවන්න පුළුවන් දැන් ඉඳන් වෙන දේ විතරයි. “Out for delivery” නැති වෙනවා, page එක තාම කියන්නේ “shipped” (“1 ක් මඟ හැරුණා”).",
    {
      body: [
        p(
          "ඔයා ආයෙත් call කරනකොට, අන්තිමට ලැබුණේ කොයි note එකද කියලා කියන්න බැහැ, ඒ නිසා කඩේ දැන් ඉඳන් දිගටම යනවා. ඔයා නැති වෙලාවේ ආපු note එක නැති වෙනවා.",
        ),
      ],
      example: [p("කාමරේට ආපහු එනවා, ඒත් ඔයාට මඟ හැරුණු දේ කවුරුත් කියන්නේ නැහැ.")],
    },
    {
      body: [
        p(
          "Ids නැත්නම් EventSource ට යවන්න දෙයක් නැහැ, page එක දැක්කේ මොනවද කියලා server එකට කියන්නත් බැහැ. Testing වලදී හරි වගේ පේනවා, මොකද tests වලදී connections කැපෙන්නේ කලාතුරකින්.",
        ),
        p(
          "විසඳුම: ids සහ log එකක් (පියවර 4), නැත්නම් අඩුම තරමේ stream එකක් ඇරෙන හැම වෙලාවකම දැන් තියෙන status එකේ snapshot එකක්.",
        ),
      ],
      example: [code("text", "Id එකක් නැති reconnect එකක්", exampleCode.missed)],
    },
  ),

  // ----- Scenario: proxy එකක් stream එක buffer කරනවා ---------------------------------------------
  "arrives-late": step(
    "Events පරක්කු වෙලා, එකපාරටම එනවා",
    "Proxy එකේ buffering on වෙලාම තියෙනවා. Events 42 සහ 43 එයාගේ Buffer station එකේ නවතිනවා (“buffered × 2”), page එක මුකුත් දකින්නේ නැහැ. ගොඩක් වෙලාවකට පස්සේ ඒවා එකට එනවා (“පරක්කුයි × 2”).",
    {
      body: [
        p(
          "තැපැල්කාරයා මුකුත් දෙන්න කලින් බෑග් එක පිරෙනකම් ඉන්නවා, ඒ නිසා notes දෙකක් එකපාරටම එනවා, ලිව්වට ගොඩක් පස්සේ.",
        ),
      ],
      example: [p("සතියකම තැපැල් සෙනසුරාදා එකපාරටම ලැබෙනවා.")],
    },
    {
      body: [
        p(
          "Laptop එකක (proxy එකක් නැතුව) ගොඩක් වෙලාවට වැඩ කරනවා, production වලදී fail වෙනවා. ලක්ෂණ: ගොඩක් වෙලා මුකුත් නැහැ, ඊට පස්සේ events කිහිපයක් එකපාරටම, නැත්නම් response එක ඉවර වෙනකම් කිසිම දෙයක් නැහැ. Heartbeats වලින් උදව්වක් නැහැ, මොකද ඒවත් buffer වෙනවා.",
        ),
        p("පියවර 6 වගේ විසඳන්න: proxy_buffering off, නැත්නම් X-Accel-Buffering: no."),
      ],
      example: [code("text", "උදාහරණ වේලාවන්", exampleCode.late)],
    },
  ),
};
