import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * HTTP Protocol module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical terms
 * stay in English (docs/CONVENTIONS.md → Writing module text).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: එක request එකක්, එක response එකක් --------------------------------------------
  "request-response": step(
    "Request එකක සහ response එකක තියෙන දේ",
    "Phone එක Wi-Fi එක හරහා Shop server එකට GET /products/42 යවනවා. උත්තරේ එනවා: 200 OK, headers කිහිපයක්, සහ page එකේ HTML (“200 · text/html”).",
    {
      body: [
        p(
          "ඔයා කඩේට පොඩි ලියුමක් ලියනවා: “කරුණාකරලා product 42 ගැන page එක එවන්න.” කඩේ ආපහු ලියනවා: “මෙන්න!”, ඇතුළේ මොකක්ද කියලා උඩින් note එකක් එක්ක, page එකත් එක්ක.",
        ),
      ],
      example: [p("Counter එකක order කරනවා: ඔයාට ඕනේ දේ කියනවා, receipt එකක් එක්ක ඒක ලැබෙනවා.")],
    },
    {
      body: [
        p(
          "Request එකක් කියන්නේ method එකක්, target එකක් සහ version එකක්, ඊට පස්සේ header fields, හිස් line එකක්, සහ කැමති නම් body එකක්. Response එකක් කියන්නේ status line එකක් (200 OK), header fields, හිස් line එකක්, සහ body එක.",
        ),
        p(
          "තේරුම (methods, status codes, headers) RFC 9110 එකේ එක පාරක් define කරලා තියෙනවා, හැම version එකකටම එකයි. HTTP/1.1, HTTP/2 සහ HTTP/3 වෙනස් කරන්නේ ඒ messages යන විදිහ විතරයි. ඒ නිසා මේ පරිච්ඡේදය තුනටම අදාළයි.",
        ),
      ],
      example: [code("http", "Request එකක් සහ ඒකේ response එක", exampleCode.requestResponse)],
    },
  ),

  "methods-status": step(
    "Methods සහ status codes",
    "ඉක්මන් හුවමාරු හතරක්: product එක GET → 200; cart එකට POST → 201 Created; නැති product එකක් GET → 404; ආයෙ ආයෙත් POST → 429 (“200 · 201 · 404 · 429”).",
    {
      body: [
        p(
          "ඔයාගේ ලියුම පටන් ගන්නේ ඔයාට ඕනේ දේ කියන වචනයකින්: “පෙන්නන්න”, “මේක දාන්න”, “මේක වෙනස් කරන්න”, “මේක අයින් කරන්න”. කඩේ උත්තරේ පටන් ගන්නේ අංකයකින්: 200-ගණන් කියන්නේ “කළා”, 400-ගණන් කියන්නේ “ඔයාගේ ලියුමේ මොකක් හරි වැරදියි”, 500-ගණන් කියන්නේ “මෙතන කඩේ මොකක් හරි වැරදුණා”.",
        ),
      ],
      example: [p("හැම උත්තරයකටම traffic light එකක්.")],
    },
    {
      body: [
        list(
          [
            "Safe methods",
            "කියවනවා විතරයි: GET, HEAD, OPTIONS, TRACE. Idempotent methods ආයෙත් කළත් එකම බලපෑම: PUT, DELETE සහ safe ඒවා (RFC 9110). POST සහ PATCH දෙකම නෙවෙයි, ඒ නිසා ඒවා retry කරන්න idempotency key එකක් ඕනේ.",
          ],
          [
            "Status classes",
            "1xx informational, 2xx සාර්ථකයි, 3xx redirection, 4xx client වැරැද්දක්, 5xx server වැරැද්දක්.",
          ],
          [
            "Front end එක කරන දේ",
            "404 “හම්බුණේ නැහැ” විදිහට පෙන්නන්න, 400 එකක් වෙනස් නොකර කවදාවත් retry කරන්න එපා, 429 හෝ 503 එකකට ඉඳලා retry කරන්න (Retry-After එක්ක), fail වුණු request එකක් තනියම retry කරන්න idempotent නම් විතරයි.",
          ],
        ),
      ],
      example: [code("text", "හුවමාරු හතරක්", exampleCode.statusCodes)],
    },
  ),

  headers: step(
    "Front end එකක් රඳා පවතින headers",
    'Phone එක ආයෙත් product එක ඉල්ලනවා, “මගේ ළඟ v7 version එක තියෙනවා” කියලා (If-None-Match: "v7"). මුකුත් වෙනස් වෙලා නැහැ, ඒ නිසා Shop server එක body එකක් නැතුව 304 Not Modified උත්තර දෙනවා, phone එක save කරපු copy එක පාවිච්චි කරනවා (“304 · body එකක් නැහැ”).',
    {
      body: [
        p(
          "ලියුමේ උඩ තියෙන notes වැදගත්. ඔයාට කියන්න පුළුවන් “කරුණාකරලා list එකක් විදිහට දෙන්න”, නැත්නම් “මගේ ළඟ අඟහරුවාදා copy එක තියෙනවා, ඒක තාම එහෙමමද?”. එහෙමම නම්, කඩේ “ඔව්, තාම එහෙමමයි” කියනවා විතරයි, ආයෙත් යවන්නේ නැහැ.",
        ),
      ],
      example: [p("හැම පාරම අලුත් catalogue එකක් ගන්නේ නැතුව “මේක තාම අලුත්මද?” කියලා අහනවා.")],
    },
    {
      body: [
        list(
          ["Accept", "client එකට ඕනේ මොකක්ද කියනවා; Content-Type body එකක් මොකක්ද කියනවා."],
          [
            "Cookies",
            "server එක Set-Cookie එකෙන් ඒවා දානවා, browser එක ඒ site එකට පස්සේ යන requests වල Cookie එකේ ඒවා ආපහු යවනවා.",
          ],
          [
            "Conditional requests",
            "server එක version එකකට ETag එකකින් label එකක් දානවා. Client එක ඒක If-None-Match එකේ ආපහු යවනවා; තාම ගැළපෙනවා නම්, උත්තරේ 304 Not Modified, body එකක් යන්නේ නැහැ (RFC 9110).",
          ],
        ),
        p(
          "අහන්නේ නැතුව copy එකක් කොච්චර කල් පාවිච්චි කරන්න පුළුවන්ද (Cache-Control) කියන එක Caching category එකේ මාතෘකාව.",
        ),
      ],
      example: [code("http", "Conditional request එකක්", exampleCode.conditional)],
    },
  ),

  // ----- පරිච්ඡේදය 2: සම්බන්ධ වෙන හැටි ---------------------------------------------------------------
  connecting: step(
    "Connection එකකට round trips යනවා",
    "පළවෙනි request එකට කලින්, phone එකයි server එකයි අත් දෙනවා: TCP (SYN, SYN-ACK), ඊට පස්සේ TLS 1.3. ඊට පස්සේ විතරයි request එක යන්නේ (“round trips 2 · 100 ms”). ඊළඟ request එක ඇරලා තියෙන එකම connection එක පාවිච්චි කරලා එවෙලේම පටන් ගන්නවා (“reused · අමතර round trips 0”).",
    {
      body: [
        p(
          "Phone එකෙන් කතා කරන්න කලින්, ඒක ring වෙන්න ඕනේ, කඩේ ගන්න ඕනේ, දෙන්නම කවුද කියලා කියන්න ඕනේ. ඒකට ටික වෙලාවක් යනවා. කතා කරන්න පටන් ගත්තම, ආයෙත් ring නොකර ගොඩක් දේවල් අහන්න පුළුවන්.",
        ),
      ],
      example: [p("Phone call එකක්: dial කරන්න වෙලාව යනවා, ඊට පස්සේ ප්‍රශ්න වලට එහෙම නැහැ.")],
    },
    {
      body: [
        p("TCP උඩ අලුත් HTTPS connection එකකට, DNS lookup එකට පස්සේ ඕනේ:"),
        list(
          [
            "TCP handshake එක",
            "SYN, SYN-ACK, ACK: client එකට යවන්න කලින් එක round trip එකක් (ACK එක පළවෙනි data එක්කම යන්න පුළුවන්).",
          ],
          ["TLS 1.3 handshake එක", "තව එක round trip එකක් (RFC 8446)."],
        ),
        p(
          "ඉතින් request එක යන්නත් කලින් round trips දෙකක් විතර යනවා. HTTP/1.1 default විදිහට connections ඇරලා තියාගන්නවා (persistent connections, RFC 9112), ඒ නිසා පස්සේ එන requests handshakes දෙකම පනිනවා. නිකන් තියෙන connections ටික වෙලාවකට පස්සේ වහනවා.",
        ),
      ],
      example: [code("text", "උදාහරණයක්, round trip එකකට 50 ms", exampleCode.roundTrips)],
    },
  ),

  http1: step(
    "HTTP/1.1: එක පාරකට එක request එකයි",
    "Page එකට files 10 ක් ඕනේ. හැම HTTP/1.1 connection එකක්ම එක request එකක් ගෙනිහිල්ලා ඒකේ උත්තරේ එනකම් ඉන්නවා, ඒ නිසා browser එක තව අරිනවා (“connections × 3 · 6 දක්වා”). ලොකු hero image එක connection 1 හිර කරනවා, අනිත් ඒවා දිගටම යනවා, ඉතුරු ඒවා තමන්ගේ වාරේ එනකම් ඉන්නවා (“ඉන්නවා × 5”).",
    {
      body: [
        p(
          "හැම phone line එකකම, ඔයාට එක ප්‍රශ්නයක් විතරයි අහන්න පුළුවන්, ඊළඟ එක අහන්න කලින් උත්තරේ එනකම් ඉන්න ඕනේ. ඉක්මන් වෙන්න, ඔයා phones කිහිපයකින් එකපාරටම කඩේට call කරනවා. ඒත් එක උත්තරයකට ගොඩක් වෙලා ගියොත්, ඒ phone එකේ ඒකට පිටිපස්සේ තියෙන ප්‍රශ්න ඉන්න ඕනේ.",
        ),
      ],
      example: [p("Tills කිහිපයක් තියෙන කඩයක්; හෙමින් යන customer කෙනෙක් එයාගේ මුළු පෝලිමම හිර කරනවා.")],
    },
    {
      body: [
        p(
          "HTTP/1.1 connection එකකට එක request එකක් යවලා ඒකේ response එක එනකම් ඉන්නවා. Pipelining (ඉන්නේ නැතුව තව requests යවන එක) තියෙනවා, ඒත් responses පිළිවෙළට එන්න ඕනේ, ඒ නිසා හෙමින් එකක් අනිත් ඒවා හිර කරනවා (head-of-line blocking); නූතන browsers ඒක on කරන්නේ නැහැ (MDN).",
        ),
        p(
          "ඉතින් browsers host එකකට connections කිහිපයක් අරිනවා. RFC 9112 අංකයක් දාන්නේ නැහැ; browsers 6 ට එකඟ වුණා (MDN). හැම අලුත් එකක්ම ආයෙත් handshakes ගෙවනවා, connections network එකේ එකිනෙකා එක්ක තරඟ කරනවා.",
        ),
        list(
          ["Domain sharding", "connections වැඩියෙන් ගන්න files img1.shop.example, img2.… වලට බෙදනවා."],
          ["Bundling", "හැමදේම ලොකු files කිහිපයකට."],
          ["Sprites සහ inlining", "අඩු, ලොකු requests."],
        ),
        p(
          "මේ පරණ workarounds ඔක්කොම තියෙන්නේ requests අඩු කරන්න හෝ connections වැඩියෙන් ගන්න. HTTP/2 යටතේ MDN domain sharding deprecated, හානිකරත් කියලා කියනවා.",
        ),
      ],
      example: [code("text", "Connections තුනක්, එක පාරකට එක request එකයි", exampleCode.http1)],
    },
  ),

  // ----- පරිච්ඡේදය 3: අලුත් versions -----------------------------------------------------------------
  http2: step(
    "HTTP/2: එක connection එකක streams ගොඩක්",
    "එකම page එක HTTP/2 උඩ: එක wire එකයි. Requests 10 ම වෙනම streams විදිහට එකපාරටම යනවා, ඒවගේ responses එකට මිශ්‍ර වෙලා ආපහු එනවා, හැම කෑල්ලකම ඒකේ stream එකේ label එක තියෙනවා (“connection 1 · streams × 10”).",
    {
      body: [
        p(
          "දැන් ඔයාට ඕනේ එක phone line එකයි. ඔයාගේ ප්‍රශ්න ඔක්කොම එකපාරටම අහනවා, කඩේ ඒ ඔක්කොටම එකපාරටම උත්තර දෙනවා, පොඩි කෑලි විදිහට, හැම එකකම ඒක අයිති ප්‍රශ්නේ label එකක් එක්ක.",
        ),
      ],
      example: [p("හැමෝගෙම parcels ගෙනියන එක delivery van එකක්, හැම එකකම තමන්ගෙම label එකක්.")],
    },
    {
      body: [
        p(
          "HTTP/2 HTTP ගේ තේරුම තියාගෙන ඒක යන විදිහ වෙනස් කරනවා: binary frames, හැම එකක්ම stream එකකට (එක request එකක් සහ ඒකේ response එක) අයිතියි, එක connection එකක එකට මිශ්‍ර වෙලා.",
        ),
        list(
          ["Multiplexing", "requests ගොඩක් එකපාරටම යනවා, අමතර connections ඕනේ නැහැ."],
          ["Header compression (HPACK)", "cookies වගේ නැවත නැවත එන headers වලට bytes කිහිපයයි."],
          ["Prioritization", "client එකට වැදගත්ම දේ කියන්න පුළුවන්."],
        ),
        p(
          "එක connection එකක් කියන්නේ එක handshakes set එකක්. ඒත් ඒක තාම TCP උඩ යන්නේ, RFC 9113 ඒක පැහැදිලිව කියනවා: “TCP head-of-line blocking is not addressed”. TCP bytes පිළිවෙළට දෙනවා, ඒ නිසා එක නැති වුණු packet එකක් හැම stream එකක්ම හිර කරනවා (scenario එක බලන්න).",
        ),
      ],
      example: [code("text", "එක connection එකක frames", exampleCode.http2)],
    },
  ),

  http3: step(
    "QUIC උඩ HTTP/3",
    'HTTP/2 response එකක් browser එකට කියනවා “HTTP/3 ත් තියෙනවා” කියලා (alt-svc: h3=":443"). ඊළඟ connection එක QUIC පාවිච්චි කරනවා: එකට කරන එක handshake එකක් (“QUIC · round trip 1”), ඊට පස්සේ කලින් වගේම streams යනවා.',
    {
      body: [
        p(
          "අලුත් වර්ගයක phone line එකක්. Ring වෙන එකයි කවුද කියලා කියන එකයි එකට වෙනවා, ඒ නිසා ඉක්මනින් කතා කරන්න පටන් ගන්නවා. එක උත්තරයක් අතරමඟදී නැති වුණොත්, ආයෙත් අහන්නේ ඒක විතරයි; අනිත් ඒවාට ඉන්න ඕනේ නැහැ.",
        ),
      ],
      example: [p("වෙනම පෙට්ටිවල parcels: එක පෙට්ටියක් පරක්කු වුණත්, අනිත් ඒවා අරින්න පුළුවන්.")],
    },
    {
      body: [
        p("HTTP/3 එකම තේරුම තියාගෙන ඒක UDP උඩ යන transport එකක් වෙන QUIC එකට map කරනවා:"),
        list(
          [
            "TLS 1.3 ඇතුළෙම තියෙනවා",
            "QUIC handshake එක TLS එකත් ගෙනියනවා, ඒ නිසා setup එකට එක round trip එකයි; 0-RTT එක්ක, ආයෙත් යන visit එකකට පළවෙනි request එක එවෙලේම යවන්න පුළුවන් (RFC 9000). 0-RTT data replay කරන්න පුළුවන් (RFC 8446), ඒ නිසා ඒක safe requests වලට විතරයි.",
          ],
          [
            "Streams ස්වාධීනයි",
            "QUIC නැති වුණු data stream එකෙන් stream එකට ආපහු ගන්නවා, ඒ නිසා නැති වුණු packet එකක් හිර කරන්නේ ඒකේම stream එක විතරයි (RFC 9114). Headers HPACK වෙනුවට QPACK පාවිච්චි කරනවා.",
          ],
          [
            "Connection IDs",
            "address එක වෙනස් වුණත් connection එකක් දිගටම යන්න ඉඩ දෙනවා, වෙන network එකකට මාරු වෙනකොට වගේ (RFC 9000; scenario එක බලන්න).",
          ],
        ),
        p(
          "Browser එක ඒක හොයාගන්න හැටි: Alt-Svc header එකක් හෝ HTTP/2 frame එකක්, නැත්නම් h3 තියෙන DNS HTTPS record එකක් (RFC 9460). UDP block කරලා නම්, clients TCP වලට fall back වෙනවා (RFC 9114).",
        ),
      ],
      example: [code("text", "HTTP/3 හොයාගෙන පාවිච්චි කරනවා", exampleCode.http3)],
    },
  ),

  "front-end": step(
    "Front end එකේ පැත්ත",
    'Page එක HTTP/3 උඩ load වෙනවා. Hero image එක වැදගත් කියලා mark කරලා (fetchpriority="high") මුලින්ම එනවා; ඉතුරු ඒවා එකම connection එකේ පස්සෙන් එනවා (“hero මුලින් · h3”).',
    {
      body: [
        p(
          "දැන් එක line එකකට හැමදේම ගෙනියන්න පුළුවන් නිසා, තව lines ගන්න tricks ඕනේ නැහැ. ඔයාට මුලින්ම ඕනේ මොකක්ද කියලා කියනවා විතරයි, ඔයාට ඕනේ වෙන අනිත් කඩවලට call කරන්න ලෑස්ති වෙනවා.",
        ),
      ],
      example: [p("Waiter ට “මුලින්ම සුප් එක, කරුණාකරලා” කියනවා.")],
    },
    {
      body: [
        list(
          ["Protocol එක බලන්න", "Network panel එකේ Protocol column එක h2 හෝ h3 පෙන්නනවා."],
          [
            "පරණ HTTP/1.1 workarounds අයින් කරන්න",
            "එක origin එකක් පාවිච්චි කරන්න (sharding නැහැ); එක ලොකු file එකකට වඩා පොඩි, route අනුව bundles; sprites සහ inlining වලින් වැඩක් වෙන්නේ කලාතුරකින්.",
          ],
          [
            "වෙන origins කලින්ම ලෑස්ති කරන්න",
            '<link rel="preconnect"> DNS, TCP සහ TLS වැඩ කලින්ම කරනවා, වැදගත්ම third-party origins කිහිපයට විතරක්; අනිත් ඒවාට dns-prefetch (MDN).',
          ],
          ["වැදගත් දේ කියන්න", 'page එකේ ලොකුම element එක වෙන image එකට fetchpriority="high".'],
          [
            "Fallbacks බලාපොරොත්තු වෙන්න",
            "සමහර networks UDP block කරනවා; page එක තාම HTTP/2 උඩ වැඩ කරනවා.",
          ],
        ),
      ],
      example: [code("text", "Preconnect සහ priority", exampleCode.frontEnd)],
    },
  ),

  // ----- Scenario: එක packet එකක් නැති වෙනවා ---------------------------------------------------------
  "h2-stalls": step(
    "HTTP/2 වලදී, හැම stream එකක්ම ඉන්නවා",
    "Responses හතරක් එක HTTP/2 connection එකක එනවා. Wi-Fi එකේදී එක packet එකක් නැති වෙනවා. TCP ඒක ආයෙත් යවනකම් ඒකට පස්සේ තියෙන හැමදේම නවත්තනවා, ඒ නිසා streams හතරම හිර වෙනවා (“හිරවෙලා × 4”), data ආපු තුනත් එක්ක.",
    {
      body: [
        p(
          "එක van එකක් parcels ඔක්කොම පෝලිමට ගෙනියනවා. එක parcel එකක් වැටෙනවා, ඒක ආයෙත් ගේනකම් කාටවත් මුකුත් බාන්න බැහැ.",
        ),
      ],
      example: [p("එක කෙනෙක්ගේ නැති වුණු ticket එකට හැමෝම ඉන්න පෝලිමක්.")],
    },
    {
      body: [
        p(
          "TCP bytes පිළිවෙළට දෙනවා. HTTP/2 ගේ streams ඒකට පේන්නේ නැහැ, ඒ නිසා “a lost or reordered packet causes all active transactions to experience a stall” (RFC 9114).",
        ),
      ],
      example: [code("text", "Streams හතරක්, එක නැති වීමක්", exampleCode.h2Stall)],
    },
  ),

  "h3-carries-on": step(
    "HTTP/3 වලදී, ඉන්නේ එක stream එකක් විතරයි",
    "එකම නැති වීම QUIC උඩ. ඉන්නේ data නැති වුණු stream එක විතරයි (“වෙලාවට × 3 · ඉන්නවා × 1”); අනිත් තුන ඉවර වෙනවා.",
    {
      body: [p("හැම parcel එකකටම තමන්ගෙම පොඩි van එකක්. එක parcel එකක් නැති වුණත්, අනිත් ඒවා වෙලාවට එනවා.")],
      example: [p("වෙනම පෝලිම්: නැති වුණු ticket එකක් හිර කරන්නේ ඒකේම පෝලිම විතරයි.")],
    },
    {
      body: [
        p(
          "QUIC stream එකෙන් stream එකට විශ්වාසනීයත්වය දෙනවා, ඒ නිසා නැති වීමක් බලපාන්නේ ඒක අයිති stream එකට විතරයි. අනිත් ඒවා ආපු ගමන් browser එකට දෙනවා.",
        ),
      ],
      example: [code("text", "QUIC උඩ එකම නැති වීම", exampleCode.h3CarriesOn)],
    },
  ),

  // ----- Scenario: networks මාරු වෙනවා --------------------------------------------------------------
  "tcp-restarts": step(
    "TCP වලදී, මුල ඉඳන් පටන් ගන්නවා",
    "Train එක station එකෙන් පිටත් වෙනවා; phone එක Wi-Fi එකෙන් Mobile network එකට මාරු වෙලා අලුත් address එකක් ගන්නවා. TCP connection එක කැඩෙනවා, phone එක Mobile network එක හරහා අලුත් එකක් අරිනවා, ආයෙත් handshakes ගෙවලා අතරමඟ තිබ්බ දේ ආයෙත් යවනවා (“අලුත් connection · round trips 2”).",
    {
      body: [p("ඔයා ගෙදරින් එළියට යනකොට call එක කැපෙනවා. ආයෙත් call කරලා මුල ඉඳන් hello කියන්න වෙනවා.")],
      example: [p("Tunnel එකකින් ගියාට පස්සේ phone call එකක් ආයෙත් පටන් ගන්නවා.")],
    },
    {
      body: [
        p(
          "TCP connection එකක් හඳුනගන්නේ ඒකේ addresses සහ ports වලින්. Phone එකේ address එක වෙනස් වුණාම පරණ connection එක මැරෙනවා, අතරමඟ තිබ්බ requests retry කරන්න වෙනවා (තනියම කරන්නේ idempotent නම් විතරයි).",
        ),
      ],
      example: [code("text", "අලුත් address එකක්, අලුත් connection එකක්", exampleCode.tcpRestarts)],
    },
  ),

  "quic-migrates": step(
    "QUIC වලදී, දිගටම යනවා",
    "එකම මාරු වීම HTTP/3 උඩ. Connection එක Mobile network එක හරහා දිගටම යනවා (“එකම connection · migrate වුණා”).",
    {
      body: [p("ඔයාගේ phone call එක phone එක තියන්නේ නැතුව ගෙදර phone එකෙන් mobile එකට මාරු වෙනවා.")],
      example: [p("කාමරෙන් කාමරේට ඔයා පස්සෙන් එන call එකක්.")],
    },
    {
      body: [
        p(
          "QUIC connection එකක් හඳුනගන්නේ addresses වලින් නෙවෙයි, connection IDs වලින්, ඒ නිසා අලුත් පාර check කරලා අලුත් network එකකට migrate වෙන්න පුළුවන් (RFC 9000). Downloads සහ streams දිගටම යනවා.",
        ),
      ],
      example: [code("text", "අලුත් පාරක එකම connection එක", exampleCode.quicMigrates)],
    },
  ),
};
