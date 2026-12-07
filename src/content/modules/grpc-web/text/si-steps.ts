import { code, leadInList as list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * gRPC-Web module, Sinhala step text. SERVER ONLY. Friendly spoken style; technical terms stay
 * in English (docs/CONVENTIONS.md → Writing module text).
 * Source: docs/modules/grpc-web.md (approved 2026-12-04).
 */
export const siSteps: Readonly<Record<string, StepCopy>> = {
  // ----- පරිච්ඡේදය 1: gRPC සහ ඒකේ contract එක ---------------------------------------------------
  contract: step(
    ".proto file එකක තියෙන contract එකක්",
    "shop.proto පත්තු වෙනවා (“services 2 · methods 3”). Dashed wires දිගේ pulses යනවා Shop web app එකට (“client එක generate කළා”), Orders service එකටයි Payments service එකටයි (“server code generate කළා”).",
    {
      body: [
        p(
          "කඩේ හැමෝම පුරවන්නේ එකම form එක, ඒකේ හැම කොටුවකටම number එකක් තියෙනවා: කොටුව 1 order number එක, කොටුව 2 status එක, කොටුව 3 note එක. Computer එකක් form එක කියවලා app එකටයි කුස්සියටයි code ලියනවා, ඒ නිසා දෙපැත්තම හැමවෙලේම එකඟයි.",
        ),
      ],
      example: [
        p(
          "Post office එකේ number දාපු form එකක් වගේ: ඔයා ලිව්වේ මොන භාෂාවෙන් වුණත්, කොටුව 3 address එක කියලා clerk දන්නවා.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Service එකක",
            "methods list කරනවා (rpc GetOrder(GetOrderRequest) returns (Order)); messages වල fields තියෙනවා, හැම එකකටම type එකකුයි field number එකකුයි. Method එකකට messages වල stream එකක් return කරන්නත් පුළුවන්.",
          ],
          [
            "Code generation:",
            "protoc (හරි Buf) භාෂාවකට එක plugin එක බැගින් message classes, client stubs සහ server interfaces ලියනවා: web app එකට TypeScript, mobile app එකට Swift හරි Kotlin, services වලට Go හරි Java. එක contract එකක්, භාෂා ගොඩක්.",
          ],
          [
            "Wire එකේ යන්නේ numbers, names නෙවෙයි:",
            "field එකක නම වෙනස් කරන එක safe; ඒකේ number එක වෙනස් කරන එක හරි ආයෙ පාවිච්චි කරන එක හරි safe නැහැ (scenario “Field number එකක් ආයෙ පාවිච්චි කළා”). Numbers 1–15 encode කරන්න එක byte එකයි යන්නේ, ඒ නිසා ඒවා වැඩිපුරම යන fields වලට දෙන්න.",
          ],
        ),
      ],
      example: [code("protobuf", "shop.proto එකේ කොටසක්", exampleCode.contract)],
    },
  ),

  "on-the-wire": step(
    "Wire එකේ gRPC",
    "Shop mobile app එක Orders service එකේ GetOrder කෙලින්ම call කරනවා. Request එක 5-byte prefix එකකුයි protobuf bytes 3කුයි. උත්තරය bytes 23යි (“bytes 23 · JSON නම් 68”), status එක එන්නේ අන්තිමට, trailers වල (“grpc-status 0 · trailers වල”).",
    {
      body: [
        p(
          "“Order number එක: එක්දාස් හතළිස් දෙක” කියලා ලියනවා වෙනුවට, app එක පොඩි code එකකින් “කොටුව 1: 1042” කියලා ලියනවා. යවන්නත් ඉක්මනයි, කියවන්නත් ඉක්මනයි. අන්තිමටම කුස්සිය පොඩි note එකක් එකතු කරනවා: “ඔක්කොම හරි, වැඩේ හොඳට ගියා”.",
        ),
      ],
      example: [p("Form එක දන්න දෙන්නෙක් අතර යවන කෙටි note එකක් වගේ, යටින්ම “OK” කියලා ලියලා.")],
    },
    {
      body: [
        list(
          [
            "Call එක HTTP/2:",
            "POST /shop.v1.OrderService/GetOrder, content-type: application/grpc+proto, te: trailers සහ ඕන නම් grpc-timeout එක්ක.",
          ],
          [
            "හැම message එකක්ම length-prefixed:",
            "“compressed ද?” flag එකට byte 1ක්, big-endian length එකට bytes 4ක්, ඊට පස්සේ protobuf bytes. Protobuf හැම field එකක්ම ලියන්නේ tag එකක් (field_number << 3 | type) සහ value එකක් විදිහට: 08 92 08 කියන්නේ field 1 = 1042.",
          ],
          [
            "Status එක එන්නේ trailers වල:",
            "HTTP status එක 200, ඊට පස්සේ message එක, ඊට පස්සේ grpc-status (0 = OK) සහ grpc-message තියෙන trailers. ක්ෂණික error එකක් “trailers-only” වෙන්න පුළුවන්.",
          ],
        ),
      ],
      example: [code("text", "HTTP/2 හරහා GetOrder", exampleCode.wire)],
    },
  ),

  // ----- පරිච්ඡේදය 2: Browser එකේ gRPC-Web --------------------------------------------------------
  "through-a-proxy": step(
    "Proxy එකක් හරහා",
    "Shop web app එක Envoy proxy එක හරහා GetOrder call කරනවා. Translate එකේදී proxy එක gRPC-Web එක gRPC කරලා Orders service එකට call කරනවා; ආපහු එනකොට trailers ටික response body එකේ අගට දානවා (“trailers → අන්තිම body frame”). Web app එක status එක body එකෙන් කියවනවා (“grpc-status 0 · body එකෙන්”).",
    {
      body: [
        p(
          "අන්තිමටම එන “ඔක්කොම හරි” කියන පොඩි note එක browser එකට කියවන්න බැහැ. ඒ නිසා උදව්කාරයෙක් මැද්දේ ඉන්නවා: එයා ප්‍රශ්නය ඉස්සරහට යවනවා, උත්තරය ආපහු එනකොට note එක උත්තරය ඇතුළටම copy කරනවා, browser එකට කියවන්න පුළුවන් තැනට.",
        ),
      ],
      example: [
        p(
          "ඔයාගේ ප්‍රශ්නය chef ට කියලා, chef ගේ උත්තරය ඔයාට ආපහු කියවන භාෂා පරිවර්තකයෙක් වගේ, chef අන්තිමට මුමුණපු කෑල්ලත් එක්කම.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "ඇයි:",
            "browsers JavaScript වලට HTTP/2 framing පෙන්නන්නේ නැහැ, “developers cannot access HTTP trailers via the Fetch API or XHR” (MDN). gRPC එකේ status එක තියෙන්නේ trailers වල.",
          ],
          [
            "gRPC-Web protocol එක",
            "gRPC framing එක තියාගන්නවා, ඒත් ඕනම HTTP version එකක වැඩ කරනවා: content-type: application/grpc-web+proto, User-Agent වෙනුවට X-User-Agent, trailers යවන්නේ පළවෙනි byte එක 0x80 වෙන අන්තිම message එකක් විදිහට. Text mode එකක් (application/grpc-web-text) body එක base64 කරනවා.",
          ],
          [
            "Translate කරන්නේ කවුද:",
            "සාමාන්‍යයෙන් proxy එක Envoy එකේ gRPC-Web filter එක. සමහර servers gRPC-Web වලට තනියම උත්තර දෙනවා: ASP.NET Core (middleware එකක්), Connect for Node සහ connect-go.",
          ],
        ),
      ],
      example: [code("text", "එකම call එක gRPC-Web විදිහට", exampleCode.proxy)],
    },
  ),

  cors: step(
    "CORS සහ headers",
    "Web app එක serve වෙන්නේ shop.example එකෙන්, API එක api.shop.example එකෙන්. Call එකට කලින් browser එක preflight OPTIONS එකක් යවනවා; proxy එකේ CORS station එක ඒකට උත්තර දෙනවා (“preflight · x-grpc-web අවසරයි”). ඊට පස්සේ call එක කලින් වගේම Translate හරහා යනවා, web app එකට grpc-status කියවන්න පුළුවන් (“grpc-status expose කළා”).",
    {
      body: [
        p(
          "වෙන address එකකට කතා කරන්න කලින් browser එක අහනවා: “මට මේ වගේ ප්‍රශ්නයක් ඔයාට යවන්න පුළුවන්ද?” උදව්කාරයා ඔව් කියනවා, උත්තරයේ app එකට කියවන්න පුළුවන් කොටස් මොනවද කියලත් කියනවා.",
        ),
      ],
      example: [p("ඇතුළට යන්න කලින්, bag එකත් එක්ක එන්න පුළුවන්ද කියලා දොරකඩදී අහනවා වගේ.")],
    },
    {
      body: [
        list(
          [
            "Preflight එක මඟහරින්න බැහැ:",
            "application/grpc-web+proto content type එකයි x-grpc-web, x-user-agent, grpc-timeout headers උයි “simple” නැහැ, ඒ නිසා හැම cross-origin call එකකටම මුලින් OPTIONS check එකක් ඕනේ (Access-Control-Max-Age එකට cache වෙනවා).",
          ],
          [
            "Allow කරන්න, expose කරන්න:",
            "proxy එක ඒ request headers allow කරලා grpc-status සහ grpc-message expose කරන්න ඕනේ; නැත්නම් ඒවා headers විදිහට ආවොත් (trailers-only error එකක්) JavaScript වලට කියවන්න බැහැ.",
          ],
          [
            "එකම origin එකෙන් ඒක මඟහරින්න පුළුවන්:",
            "API එක එකම origin එක යටතේ serve කළොත් (shop.example/api) preflights මුකුත්ම නැහැ.",
          ],
        ),
      ],
      example: [code("text", "Envoy එකේ CORS settings", exampleCode.cors)],
    },
  ),

  "errors-deadlines": step(
    "Errors සහ deadlines",
    "මුලින්ම web app එක order 9999 ඉල්ලනවා: Orders service එක NOT_FOUND කියලා උත්තර දෙනවා, ඒත් HTTP status එක තාමත් 200 (“HTTP 200 · grpc-status 5”). ඊට පස්සේ 500 ms deadline එකක් එක්ක order 1042 ඉල්ලනවා; Orders service එක හෙමින්, client එක අත්හරිනවා (“DEADLINE_EXCEEDED · 500 ms”), server එක ඒකේ වැඩේ cancel කරනවා (“cancel කළා · deadline ඉවරයි”).",
    {
      body: [
        p(
          "සමහර වෙලාවට උත්තරය “සොරි, එහෙම order එකක් නැහැ”, ඒත් ඒකත් හරියට දීපු උත්තරයක්, ඒ නිසා envelope එක සාමාන්‍ය විදිහටම පේනවා; ඇතුළේ තියෙන note එක කියවන්න ඕනේ. තත්පර භාගයක් විතරක් ඉන්න ඕන නම්, ඒක කියන්න: වෙලාව ඉවර වුණාම ඔයා බලාගෙන ඉන්න එක නවත්තනවා, කුස්සියත් උයන එක නවත්තනවා.",
        ),
      ],
      example: [
        p(
          "Waiter ට “විනාඩි දහයෙන් ලෑස්ති නැත්නම් cancel කරන්න” කියනවා වගේ, එතකොට ඔයා අත්හැරපු කෑමක් කවුරුවත් දිගටම උයන්නේ නැහැ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "HTTP status එක නෙවෙයි, grpc-status එක කියවන්න:",
            "errors එන්නේ HTTP 200 එක්ක code එකක් එක්ක: 3 INVALID_ARGUMENT, 4 DEADLINE_EXCEEDED, 5 NOT_FOUND, 14 UNAVAILABLE, 16 UNAUTHENTICATED, ඔහොම. Generate කරපු clients ඒවා ඔයා වෙනුවෙන් errors කරනවා.",
          ],
          [
            "Deadlines:",
            "gRPC default විදිහට කිසිම deadline එකක් දාන්නේ නැහැ, ඒ නිසා call එකක් සදහටම බලාගෙන ඉන්න පුළුවන්; හැමවෙලේම එකක් දාන්න (grpc-timeout: 500m). ඒක පැනලා ගියාම client එක DEADLINE_EXCEEDED එක්ක fail වෙනවා, server එක call එක cancel කරනවා; දිගු වැඩ cancellation check කරලා නවතින්න ඕනේ.",
          ],
          [
            "Retries:",
            "retry කරන්න පුළුවන් codes වල ස්ථිර list එකක් නැහැ. UNAVAILABLE සාමාන්‍යයෙන් තාවකාලිකයි (Retry and Exponential Backoff එකේ වගේ backoff එක්ක retry කරන්න); write එකක DEADLINE_EXCEEDED කියන්නේ ඒක ඇත්තටම වුණා වෙන්නත් පුළුවන්, ඒ නිසා idempotent calls විතරක් retry කරන්න.",
          ],
        ),
      ],
      example: [code("text", "Deadline එකක් දාපු NOT_FOUND error එකක්", exampleCode.errors)],
    },
  ),

  "server-streaming": step(
    "Server streaming",
    "Web app එක WatchOrder(1042) call කරනවා. Proxy එක හරහා යන connection එක open වෙලා තියෙනවා (පත්තු වෙලා), Orders service එක updates එකින් එක යවනවා: SHIPPED, ඊට පස්සේ DELIVERED (“updates 2 · එක response එකක්”). ඊට පස්සේ trailers වලින් stream එක වහනවා. Proxy එක text mode එක පෙන්නනවා (“grpc-web-text · base64”).",
    {
      body: [
        p(
          "“ආවද? ආවද?” කියලා ආයෙ ආයෙ අහනවා වෙනුවට, app එක එක පාරක් අහනවා: “මගේ order එක හෙල්ලෙන හැම වෙලාවකම මට කියන්න”. කුස්සිය line එක open කරලා තියාගෙන, order එක එනකම් හැම පාරම පොඩි message එකක් යවනවා.",
        ),
      ],
      example: [p("පැයෙන් පැයට courier ට call කරනවා වෙනුවට, parcel tracking SMS එකක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "returns (stream OrderUpdate):",
            "එක request එකක්, එක response එකක messages ගොඩක්, හැම එකක්ම length-prefixed; trailers වලින් ඒක ඉවර කරනවා. Call එක cancel කළොත් stream එක වැහෙනවා.",
          ],
          [
            "Browser එකට කරන්න බැරි දේ:",
            "client streaming සහ two-way streaming gRPC-Web clients support කරන්නේ නැහැ. Browser එකේ two-way messages වලට WebSockets පාවිච්චි කරන්න, නැත්නම් වෙන වෙනම calls.",
          ],
          [
            "Client modes වැදගත්:",
            "official grpc-web client එක stream කරන්නේ grpcwebtext mode එකේ විතරයි (base64 bodies); ඒකේ binary mode එක unary විතරයි. HTTP හරහා එක පැත්තකට stream කරන Server-Sent Events එක්ක සසඳලා බලන්න.",
          ],
        ),
      ],
      example: [code("text", "Order එකක් බලාගෙන ඉන්නවා", exampleCode.streaming)],
    },
  ),

  // ----- පරිච්ඡේදය 3: ප්‍රායෝගිකව ---------------------------------------------------------------
  "inside-backend": step(
    "Backend එක ඇතුළේ",
    "Orders service එකයි Payments service එකයි එක HTTP/2 connection එකක් open කරලා තියාගන්නවා (පත්තු වෙලා). Mobile app එක 500 ms deadline එකක් එක්ක order 1042 ඉල්ලනවා; Orders service එක ඉතුරු වෙලාව ඉස්සරහට දීලා GetPayment call කරනවා (“deadline දුන්නා · 420 ms ඉතුරුයි”). ඊට පස්සේ calls තුනක් එකවර එකම connection එක share කරනවා (“calls 3 · connection 1”).",
    {
      body: [
        p(
          "කඩේ ඇතුළේ උදව්කාරයෝ ඔක්කොම එකිනෙකාට කතා කරන්නේ ඉක්මන් code එකෙන්: පරිවර්තකයෙක් ඕනේ නැහැ. එයාලා අතර එක phone line එකක් open කරලා තියාගෙන, එකපාර ප්‍රශ්න කීපයක් අහනවා.",
        ),
      ],
      example: [p("ප්‍රශ්න අතරේ phone එක තියන්නේ නැති, call එකක ඉන්න සගයෝ දෙන්නෙක් වගේ.")],
    },
    {
      body: [
        list(
          [
            "Edge එකේදී එක පාරක් translate කරන්න:",
            "gRPC-Web ඕනේ browser calls වලට විතරයි. Proxy එකට පිටිපස්සෙන් services native gRPC කතා කරනවා, client සහ two-way streaming එක්කම.",
          ],
          [
            "Deadline propagation:",
            "වෙන service එකකට call කරන service එකක් ඉතුරු වෙලාව ඉස්සරහට දෙනවා, clocks වල වෙනස්කම් ප්‍රශ්නයක් නොවෙන්න timeout එකක් විදිහට. Java සහ Go ඒක automatic කරනවා; C++ වල ඒක on කරන්න ඕනේ.",
          ],
          [
            "එක connection එකක්, calls ගොඩක්:",
            "HTTP/2 calls streams විදිහට multiplex කරනවා. Connections ගොඩ කාලයක් තියෙන නිසා, connection-level (L4) load balancer එකක් client කෙනෙක්ගේ calls ඔක්කොම එක server එකකට සිර කරන්න පුළුවන්; gRPC වලට සාමාන්‍යයෙන් request-level (L7) balancing ඕනේ.",
          ],
        ),
      ],
      example: [code("text", "Deadline එක ඉස්සරහට දෙනවා", exampleCode.backend)],
    },
  ),

  "front-end": step(
    "Front end එකේ පැත්ත",
    "shop.proto එකේ ඉඳන් Shop web app එකට pulse එකක් යනවා (“typed client · generate කළා”). App එක proxy එක හරහා GetOrder call කරනවා, network panel එකේ පේන්නේ bytes විතරයි (“DevTools: binary payload”).",
    {
      body: [
        p(
          "App එකට හැම ප්‍රශ්නයක්ම අහන්න, check කරපු, ලෑස්ති කරපු ක්‍රම form එකෙන්ම කෙලින්ම ලැබෙනවා. එකම අවුල: උත්තර තියෙන්නේ පොඩි code එකෙන්, ඒ නිසා ඒවා එබිලා බලන කෙනෙක්ට පේන්නේ තේරුමක් නැති දේවල්, විශේෂ reader කෙනෙක් පාවිච්චි කළොත් මිසක්.",
        ),
      ],
      example: [p("Seal කරපු envelope එකක් වගේ: post එකට නියමයි, ඒත් කියවන්න නම් ඒක අරින්න ඕනේ.")],
    },
    {
      body: [
        list(
          [
            "Generate කරපු, typed clients",
            "(protoc-gen-grpc-web, නැත්නම් Connect එක්ක protobuf-es) හැම method එකකටම field එකකටම type එකක් දෙනවා; contract එක වෙනස් වුණොත් OpenAPI වල වගේම build එක fail වෙනවා.",
          ],
          [
            "Debugging:",
            "binary payloads network panel එකේ කියවන්න බැහැ. gRPC-Web DevTools extension එකක්, text mode එක, නැත්නම් Connect protocol එකේ JSON පාවිච්චි කරන්න (@connectrpc/connect-web Connect සහ gRPC-Web දෙකම කතා කරනවා; browsers වල JSON පාවිච්චි කරන්න Connect recommend කරනවා).",
          ],
          [
            "ඒක තෝරන්නේ කවදද:",
            "backend එක දැනටමත් gRPC නම්, හැම client කෙනෙක්ටම එක contract එකක් ඕන නම් gRPC-Web ගැළපෙනවා. Public APIs, HTTP caching, JSON බලාපොරොත්තු වෙන tools වලට REST හරි GraphQL හරි ගැළපෙනවා. Connect protocol එක තියෙන්නේ මැද්දේ: එකම .proto එක, HTTP/1.1 හරහා සාමාන්‍ය JSON, ඇත්ත HTTP status codes, side effects නැති calls වලට GET.",
          ],
        ),
      ],
      example: [code("text", "TypeScript වල typed client එකක්", exampleCode.frontEnd)],
    },
  ),

  // ----- Scenario: මැද්දේ proxy එකක් නැහැ ---------------------------------------------------------
  "straight-to-server": step(
    "කෙලින්ම gRPC server එකට",
    "Web app එක Orders service එකට කෙලින්ම call කරනවා. Browser එක මුලින් preflight OPTIONS එකක් යවනවා; gRPC server එක CORS headers එක්ක ඒකට උත්තර දෙන්නේ නැහැ, ඒ නිසා browser එක call එක block කරනවා (“CORS block කළා · යැව්වේ නැහැ”). Orders service එක පෙන්නනවා කොහොමත් ඒක ප්‍රතික්ෂේප කරන්නේ ඇයි කියලා (“415 · application/grpc නෙවෙයි”).",
    {
      body: [
        p(
          "Browser එක කෙලින්ම කුස්සියට ඇවිදගෙන යනවා. කුස්සියට තේරෙන්නේ ඒකේම ඉක්මන් code එක විතරයි, “පුළුවන්ද?” ප්‍රශ්නයට උත්තර දෙන්නේ නැහැ, browser එක අත්හරිනවා.",
        ),
      ],
      example: [
        p(
          "කුස්සියේ පිටිපස්ස දොරට තට්ටු කරනවා වගේ: එතන ඉන්න කවුරුවත් ආගන්තුකයන්ට උත්තර දෙන්නේ නැහැ, ඒ නිසා ඔයාට කවදාවත් order කරන්න ලැබෙන්නේ නැහැ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Proxy එකක් නැතුව,",
            "preflight එකට කිසිම දෙයක් උත්තර දෙන්නේ නැහැ, ඒ නිසා POST එක කවදාවත් යන්නේ නැහැ.",
          ],
          [
            "එකම origin එකේ වුණත්,",
            "application/grpc වලින් පටන් ගන්නේ නැති content type එකකට gRPC server එකක් 415 එක්ක උත්තර දෙන්න SHOULD (gRPC over HTTP/2), කොහොමත් browser එකට trailers කියවන්න බැහැ.",
          ],
          ["විසඳුම:", "proxy එකක්, නැත්නම් තනියම gRPC-Web කතා කරන server එකක්."],
        ),
      ],
      example: [code("text", "Browser එකට පේන දේ", exampleCode.noProxy)],
    },
  ),

  // ----- Scenario: Field number එකක් ආයෙ පාවිච්චි කළා ---------------------------------------------
  "number-reused": step(
    "Note එකේ number එකට අලුත් වැඩක්",
    "Team එක note (field 3) අයින් කරලා string coupon_code = 3 එකතු කරනවා (“field 3 = coupon_code”). අලුත් contract එකෙන් හදපු Orders service එක SAVE10 coupon එක එක්ක order 1043 යවනවා. මිනිස්සුන්ගේ phones වල තාම පරණ version එකේ තියෙන mobile app එක field 3 note එක විදිහට decode කරලා courier ට පෙන්නනවා (“note: SAVE10”). කිසිම දෙයක් fail වෙන්නේ නැහැ.",
    {
      body: [
        p(
          "කඩේ form එකේ කොටුව 3 discount code එකකට ආයෙ පාවිච්චි කළා. පරණ forms වල තාමත් කොටුව 3 “note” කියලා තියෙනවා, ඒ නිසා courier discount code එක delivery note එකක් විදිහට කියවනවා.",
        ),
      ],
      example: [
        p(
          "පරණ phone number එකක් ආයෙ පාවිච්චි කරනවා වගේ: ඒක තාම save කරලා තියෙන යාළුවෝ අලුත් අයිතිකාරයාට පරණ නමින් call කරනවා.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Wire format එකේ යන්නේ numbers සහ types විතරයි;",
            "fields දෙකම strings, ඒ නිසා පරණ app එක coupon එක නිශ්ශබ්දව note එකක් විදිහට decode කරනවා.",
          ],
          [
            "proto3 guide එකේ අවදානම් list කරලා තියෙනවා:",
            "data corruption සහ personal data leak වෙන එක. Mobile apps නිසා ඒක තවත් නරක වෙනවා: පරණ versions මාස ගාණක් install වෙලා තියෙනවා.",
          ],
        ),
      ],
      example: [code("protobuf", "Safe නැති වෙනස", exampleCode.numberReused)],
    },
  ),

  "reserved-instead": step(
    "ඒ වෙනුවට reserved",
    'එකම වෙනස safe විදිහට: reserved 3; reserved "note"; සහ string coupon_code = 5; (“reserved 3 · coupon එක 5”). පරණ app එකට නොදන්න field 5 පේනවා, ඒක මඟහරිනවා, note එකක් පෙන්නන්නේ නැහැ (“note: හිස්”).',
    {
      body: [
        p(
          "මේ පාර කඩේ කොටුව 3 සදහටම කපලා දාලා discount code එක අලුත් කොටුවකට දානවා. පරණ forms වලට අලුත් කොටුව ගැන දන්නේ නැහැ, මුකුත් පැටලෙන්නේ නැහැ.",
        ),
      ],
      example: [
        p(
          "පරණ phone number එකක් සදහටම අයින් කරලා අලුත් service එකට අලුත් number එකක් දෙනවා වගේ: කවුරුවත් වැරදි කෙනාට call කරන්නේ නැහැ.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Field එකක් අයින් කරනවා කියන්නේ ඒකේ number එක reserve කරන එක",
            "(JSON වලට නමත්). පරණ readers නොදන්න fields මඟහරිනවා, fields එකතු කරන එක safe වෙන්නේ ඒ නිසා.",
          ],
          [
            "CI එකේ breaking-change check එකක්",
            "(buf breaking) OpenAPI වලට oasdiff වගේම, ship වෙන්න කලින් ආයෙ පාවිච්චිය අල්ලනවා.",
          ],
        ),
      ],
      example: [code("protobuf", "Safe වෙනස", exampleCode.reservedInstead)],
    },
  ),
};
