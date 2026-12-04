import type { LocaleText } from "../../types";
import { siSteps } from "./si-steps";

/**
 * gRPC-Web module, Sinhala. SERVER ONLY.
 * Source: docs/modules/grpc-web.md (approved 2026-12-04).
 */
export const si: LocaleText = {
  chapters: {
    grpc: "gRPC සහ ඒකේ contract එක",
    browser: "Browser එකේ gRPC-Web",
    practice: "ප්‍රායෝගිකව",
  },
  scenarios: {
    "no-proxy": {
      title: "මැද්දේ proxy එකක් නැහැ",
      summary:
        "Web app එක gRPC server එකට කෙලින්ම call කරනවා. Browser එකේ preflight එකට කිසිම දෙයක් උත්තර දෙන්නේ නැහැ, ඒ නිසා call එක කවදාවත් යන්නේ නැහැ.",
    },
    "field-reused": {
      title: "Field number එකක් ආයෙ පාවිච්චි කළා",
      summary:
        "අයින් කරපු field එකක number එක අලුත් field එකකට දෙනවා. පරණ mobile apps අලුත් value එක පරණ එක විදිහට කියවනවා, මුකුත් fail වෙන්නේ නැහැ. ඊට පස්සේ safe ක්‍රමය: number එක reserve කරන්න.",
    },
  },
  steps: siSteps,
  messages: {
    "get-order-grpc": "gRPC හරහා GetOrder(1042)",
    "order-grpc": "Order 1042: protobuf bytes 23ක්",
    "trailers-grpc": "Trailers: grpc-status 0",
    "get-order-web": "gRPC-Web විදිහට GetOrder(1042)",
    "order-web": "Order 1042, trailers body එකේ",
    preflight: "Preflight: මට මේක යවන්න පුළුවන්ද?",
    "preflight-ok": "Preflight උත්තරය: අවසරයි",
    "get-order-cors": "shop.example එකේ ඉඳන් GetOrder(1042)",
    "order-cors": "Order 1042, grpc-status expose කරලා",
    "get-9999-web": "gRPC-Web විදිහට GetOrder(9999)",
    "get-9999-grpc": "gRPC හරහා GetOrder(9999)",
    "not-found-grpc": "HTTP 200, grpc-status 5: හම්බුනේ නැහැ",
    "not-found-web": "HTTP 200, grpc-status 5: හම්බුනේ නැහැ",
    "get-deadline-web": "500 ms deadline එකක් එක්ක GetOrder(1042)",
    "get-deadline-grpc": "GetOrder(1042), grpc-timeout 500m",
    "watch-order-web": "Text mode එකෙන් WatchOrder(1042)",
    "watch-order-grpc": "gRPC හරහා WatchOrder(1042)",
    "update-shipped": "Update: SHIPPED",
    "update-delivered": "Update: DELIVERED",
    "update-shipped-text": "Update: SHIPPED, base64",
    "update-delivered-text": "Update: DELIVERED, base64",
    "stream-end-text": "Trailers: stream එකේ අවසානය",
    "get-order-500": "GetOrder(1042), grpc-timeout 500m",
    "get-payment": "GetPayment(1042), grpc-timeout 420m",
    payment: "Order 1042 එකේ payment එක",
    "stream-3": "Stream 3 එකේ GetPayment",
    "stream-5": "Stream 5 එකේ GetPayment",
    "stream-7": "Stream 7 එකේ GetPayment",
    "preflight-direct": "Preflight, කෙලින්ම Orders service එකට",
    "preflight-blocked": "CORS headers නැහැ: browser එක call එක block කරනවා",
    "get-1043": "පරණ app එකකින් GetOrder(1043)",
    "order-1043-field-3": "Order 1043: coupon එක field 3 වල",
    "order-1043-field-5": "Order 1043: coupon එක field 5 වල",
  },
  components: {
    proto: {
      name: "shop.proto",
      kind: "Service contract",
      beginner: {
        summary: "හැමෝම එකම විදිහට පුරවන, number දාපු form එක.",
        analogy: "හැම කොටුවකටම number එකක් තියෙන post office form එකක් වගේ.",
        jobs: ["අහන්න පුළුවන් දේ කියනවා", "උත්තරයක හැම කෑල්ලකටම number එකක් දෙනවා"],
      },
      advanced: {
        summary:
          "Contract එක: services, methods, messages සහ field numbers. හැම client එකකටම server එකකටම code generate වෙන්නේ මේකෙන්.",
        howItWorks:
          "proto3 file එකක්: හැම service එකකම rpc methods list කරලා, හැම message එකකම numbers එක්ක typed fields. protoc හරි Buf හරි, භාෂාවකට එක plugin එක බැගින්, message classes, client stubs සහ server interfaces generate කරනවා.",
        responsibilities: [
          "හැම method එකක්ම message එකක්ම එක පාරක් define කරන්න",
          "හැම field එකකම number එක සදහටම ස්ථිර කරන්න",
          "හැම භාෂාවකම generate කරන code එකට මූලාශ්‍රය වෙන්න",
        ],
        inputs: ["අතින් ලියලා code වගේම review කරනවා"],
        outputs: ["Generate කරපු clients සහ servers", "Wire format එකේ field numbers"],
        technologies: ["Protocol Buffers (proto3)", "protoc", "Buf"],
        examples: ["services 2 · methods 3", "reserved 3 · coupon එක 5"],
        advantages: ["එක contract එකක්, භාෂා ගොඩක්", "පොඩි, වේගවත් messages"],
        limitations: [
          "Numbers කවදාවත් ආයෙ පාවිච්චි කරන්න බැහැ",
          "Tools නැතුව binary messages කියවන්න අමාරුයි",
        ],
      },
      talksTo: ["Shop web app", "Shop mobile app", "Orders service", "Payments service"],
    },
    web: {
      name: "Shop web app",
      kind: "Client",
      beginner: {
        summary: "කඩේ website එක.",
        analogy: "කුස්සියට කතා කරන්න පරිවර්තකයෙක් ඕනේ කරන customer කෙනෙක් වගේ.",
        jobs: ["Orders ඉල්ලනවා", "ඒවා shoppers ලට පෙන්නනවා"],
      },
      advanced: {
        summary: "Generate කරපු gRPC-Web client එකකින්, proxy එකක් හරහා services call කරනවා.",
        howItWorks:
          "shop.proto එකෙන් generate කරපු client එකක් fetch එකෙන් gRPC-Web requests (HTTP/1.1 හරි HTTP/2 හරි, trailers body එකේ) Envoy proxy එක හරහා යවනවා, grpc-status codes errors කරනවා.",
        responsibilities: [
          "Typed requests එක්ක methods call කරන්න",
          "grpc-status errors සහ deadlines handle කරන්න",
          "Server streams කියවන්න",
        ],
        inputs: ["Generate කරපු client code", "gRPC-Web responses"],
        outputs: ["gRPC-Web requests", "Shoppers ලට screens"],
        technologies: ["grpc-web", "@connectrpc/connect-web", "protobuf-es"],
        examples: ["typed client · generate කළා", "DEADLINE_EXCEEDED · 500 ms"],
        advantages: ["Backend එක එක්ක එක contract එකක්", "Typed calls සහ පොඩි messages"],
        limitations: [
          "gRPC-Web කතා කරන proxy එකක් හරි server එකක් හරි ඕනේ",
          "Client හරි two-way streaming හරි නැහැ",
          "Binary payloads debug කරන්න අමාරුයි",
        ],
      },
      talksTo: ["Envoy proxy", "shop.proto"],
    },
    mobile: {
      name: "Shop mobile app",
      kind: "Client",
      beginner: {
        summary: "කඩේ phone app එක.",
        analogy: "කුස්සියේ භාෂාව කතා කරන customer කෙනෙක් වගේ.",
        jobs: ["Orders ඉල්ලනවා", "ඒවා couriers ලට පෙන්නනවා"],
      },
      advanced: {
        summary:
          "HTTP/2 හරහා කෙලින්ම gRPC කතා කරන native app එකක්; ඒකේ client එකත් generate වෙන්නේ එකම contract එකෙන්. පරණ versions ගොඩ කාලයක් install වෙලා තියෙනවා.",
        howItWorks:
          "Native networking වලින් HTTP/2 සහ trailers වලට සම්පූර්ණ access තියෙනවා, ඒ නිසා generate කරපු client එක මැද්දේ proxy එකක් නැතුව Orders service එකට call කරනවා.",
        responsibilities: ["Native gRPC හරහා methods call කරන්න", "පරණ contracts එක්කත් වැඩ කරන්න"],
        inputs: ["Generate කරපු client code", "gRPC responses"],
        outputs: ["gRPC requests"],
        technologies: ["grpc-swift", "grpc-kotlin"],
        examples: ["grpc-status 0 · trailers වල", "note: SAVE10"],
        advantages: ["Translate කරන්න ඕනේ නැහැ", "Calls වර්ග හතරම"],
        limitations: ["පරණ versions මාස ගාණක් fields වල පරණ තේරුම කියවනවා"],
      },
      talksTo: ["Orders service", "shop.proto"],
    },
    envoy: {
      name: "Envoy proxy",
      kind: "Edge component",
      beginner: {
        summary: "Browser එකයි කුස්සියයි අතර ඉන්න පරිවර්තකයා.",
        analogy: "ඇතුළට එන්න අවසර තියෙන්නේ කාටද කියලත් check කරන පරිවර්තකයෙක් වගේ.",
        jobs: ["“පුළුවන්ද?” ප්‍රශ්න වලට උත්තර දෙනවා", "දෙපැත්තටම translate කරනවා"],
      },
      advanced: {
        summary:
          "CORS preflights වලට උත්තර දෙනවා, gRPC-Web ↔ gRPC translate කරනවා (trailers body එකට, text mode).",
        howItWorks:
          "CORS filter එක OPTIONS වලට උත්තර දීලා allow සහ expose headers එකතු කරනවා; gRPC-Web filter එක application/grpc-web requests service එකට HTTP/2 හරහා gRPC කරනවා, ආපහු එනකොට trailers ටික අන්තිම body frame එකකට (0x80) දානවා.",
        responsibilities: [
          "Preflights වලට උත්තර දෙන්න",
          "gRPC-Web gRPC කරන්න, ආපහු gRPC-Web කරන්න",
          "Text mode (base64) decode, encode කරන්න",
        ],
        inputs: ["Browsers වලින් gRPC-Web requests", "gRPC responses"],
        outputs: ["HTTP/2 හරහා gRPC requests", "gRPC-Web responses"],
        technologies: [
          "Envoy (gRPC-Web filter)",
          "In-process: ASP.NET Core, Connect for Node, connect-go",
        ],
        examples: ["trailers → අන්තිම body frame", "preflight · x-grpc-web අවසරයි"],
        advantages: ["Services පිරිසිදු gRPC විදිහටම තියෙනවා", "CORS වලට එක තැනක්"],
        limitations: [
          "Run කරන්නයි බලාගන්නයි තව hop එකක්",
          "grpc-status සහ grpc-message expose කරන්නම ඕනේ",
        ],
      },
      talksTo: ["Shop web app", "Orders service"],
    },
    orders: {
      name: "Orders service",
      kind: "Backend service",
      beginner: {
        summary: "හැම order එකක්ම දන්න කුස්සිය.",
        analogy: "ඒකේම කෙටි ක්‍රමයෙන් විතරක් orders ගන්න කුස්සියක් වගේ.",
        jobs: ["Orders හොයනවා", "Order එකක් හෙල්ලෙනකොට updates යවනවා"],
      },
      advanced: {
        summary:
          "gRPC server එකක්: GetOrder (unary) සහ WatchOrder (server streaming); deadlines වලට ගරු කරලා ඒවා ඉස්සරහට දෙනවා.",
        howItWorks:
          "shop.proto එකෙන් generate කරපු server interface එක implement කරලා, HTTP/2 හරහා gRPC serve කරනවා, call එකක deadline එක පැනලා ගියාම වැඩේ cancel කරනවා, ඉතුරු වෙලාව Payments service එකට ඉස්සරහට දෙනවා.",
        responsibilities: [
          "OrderService implement කරන්න",
          "Call එකක් cancel වුණාම වැඩේ නවත්තන්න",
          "Deadlines ඉස්සරහට දෙන්න",
        ],
        inputs: ["Proxy එකෙනුයි mobile app එකෙනුයි gRPC requests"],
        outputs: ["Orders සහ order updates", "Payments service එකට calls"],
        technologies: ["grpc-go", "grpc-java", "grpc-dotnet", "connect-go"],
        examples: ["bytes 23 · JSON නම් 68", "cancel කළා · deadline ඉවරයි"],
        advantages: ["පොඩි, typed messages", "Streams සහ deadlines ඇතුළෙම තියෙනවා"],
        limitations: [
          "Browsers වලට ඒක කෙලින්ම call කරන්න බැහැ",
          "Field number එකක් කවදාවත් ආයෙ පාවිච්චි කරන්න බැහැ",
        ],
      },
      talksTo: ["Envoy proxy", "Shop mobile app", "Payments service", "shop.proto"],
    },
    payments: {
      name: "Payments service",
      kind: "Backend service",
      beginner: {
        summary: "Payments ගැන කුස්සිය අහන cashier.",
        analogy: "කුස්සිය open කරලා තියෙන line එකකින් call කරන cashier කෙනෙක් වගේ.",
        jobs: ["Order එකක් ගෙවලද කියලා කියනවා"],
      },
      advanced: {
        summary:
          "Orders service එක ගොඩ කාලයක් තියෙන HTTP/2 connection එකක් හරහා call කරන gRPC server එකක්.",
        howItWorks:
          "එකම contract එකෙන් PaymentService serve කරනවා; calls ගොඩක් HTTP/2 streams විදිහට එක connection එක share කරනවා, හැම එකක්ම caller ඉස්සරහට දුන්න deadline එක එක්ක.",
        responsibilities: ["PaymentService implement කරන්න", "දුන්න deadline එකට ගරු කරන්න"],
        inputs: ["Orders service එකෙන් gRPC calls"],
        outputs: ["Payments"],
        technologies: ["grpc-go", "grpc-java"],
        examples: ["deadline දුන්නා · 420 ms ඉතුරුයි"],
        advantages: ["Services අතර proxy එකක් ඕනේ නැහැ", "එක connection එකක calls ගොඩක්"],
        limitations: ["ගොඩ කාලයක් තියෙන connections වලට request-level (L7) load balancing ඕනේ"],
      },
      talksTo: ["Orders service", "shop.proto"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    contract: "services 2 · methods 3",
    "client-generated": "client එක generate කළා",
    "server-generated": "server code generate කළා",
    bytes: "bytes 23 · JSON නම් 68",
    trailers: "grpc-status 0 · trailers වල",
    "trailers-in-body": "trailers → අන්තිම body frame",
    "status-from-body": "grpc-status 0 · body එකෙන්",
    preflight: "preflight · x-grpc-web අවසරයි",
    "status-exposed": "grpc-status expose කළා",
    "not-found": "HTTP 200 · grpc-status 5",
    "deadline-exceeded": "DEADLINE_EXCEEDED · 500 ms",
    cancelled: "cancel කළා · deadline ඉවරයි",
    "text-mode": "grpc-web-text · base64",
    updates: "updates 2 · එක response එකක්",
    "deadline-passed-on": "deadline දුන්නා · 420 ms ඉතුරුයි",
    multiplexed: "calls 3 · connection 1",
    "typed-client": "typed client · generate කළා",
    devtools: "DevTools: binary payload",
    blocked: "CORS block කළා · යැව්වේ නැහැ",
    unsupported: "415 · application/grpc නෙවෙයි",
    "field-reused": "field 3 = coupon_code",
    "note-coupon": "note: SAVE10",
    reserved: "reserved 3 · coupon එක 5",
    "note-empty": "note: හිස්",
  },
  glossary: {
    "protocol-buffers": {
      term: "Protocol Buffers",
      definition: "Messages විස්තර කරන්න Google හදපු භාෂාව, ඒවා යවන පොඩි binary format එකත් එක්ක.",
    },
    "field-number": {
      term: "Field number",
      definition:
        "Wire එකේ field එකක් අඳුරගන්න number එක; ඒක කවදාවත් වෙනස් කරන්නවත් ආයෙ පාවිච්චි කරන්නවත් බැහැ.",
    },
    "code-generation": {
      term: "Code generation",
      definition: "Contract එකෙන් clients, servers සහ message types automatic ලියන එක.",
    },
    "length-prefixed-message": {
      term: "Length-prefixed message",
      definition: "Bytes 5කට පස්සේ යවන message එකක්: “compressed ද?” flag එකයි ඒකේ length එකයි.",
    },
    trailers: {
      term: "Trailers",
      definition: "Body එකට පස්සේ යවන headers; gRPC ඒකේ status එක දාන්නේ එතන.",
    },
    "grpc-status": {
      term: "grpc-status",
      definition: "Call එකේ ප්‍රතිඵල code එක, 0 (OK) හරි 5 (NOT_FOUND) හරි වගේ, HTTP එකේ එකෙන් වෙනම.",
    },
    "grpc-web": {
      term: "gRPC-Web",
      definition:
        "Browsers වලට පාවිච්චි කරන්න පුළුවන් gRPC වර්ගයක්: ඕනම HTTP version එකක්, trailers body එකේ.",
    },
    proxy: {
      term: "Proxy",
      definition: "Calls ඉස්සරහට යවන මැද server එකක්, මෙතන gRPC-Web gRPC කරනවා.",
    },
    "trailers-frame": {
      term: "Trailers frame",
      definition: "පළවෙනි byte එක 0x80 වෙන, trailers ගෙනියන gRPC-Web එකේ අන්තිම message එක.",
    },
    "cors-preflight": {
      term: "CORS preflight",
      definition:
        "Cross-origin call එකකට අවසර තියෙනවද කියලා අහන්න browser එක යවන OPTIONS request එකක්.",
    },
    "exposed-headers": {
      term: "Exposed headers",
      definition: "Cross-origin JavaScript වලට කියවන්න අවසර තියෙන response headers.",
    },
    "status-code": {
      term: "Status code",
      definition: "gRPC එකේ ප්‍රතිඵල codes 17න් එකක්, 0 OK ඉඳන් 16 UNAUTHENTICATED දක්වා.",
    },
    deadline: {
      term: "Deadline",
      definition: "Call එකක් ඉවර වෙන්න ඕනේ වෙලාව; ඊට පස්සේ call එක fail වෙලා cancel වෙනවා.",
    },
    "server-streaming": {
      term: "Server streaming",
      definition: "එක request එකක්, ඊට පස්සේ එක response එකක messages ගොඩක් ආපහු.",
    },
    "deadline-propagation": {
      term: "Deadline propagation",
      definition: "ඉතුරු වෙලාව timeout එකක් විදිහට ඊළඟ service එකට ඉස්සරහට දෙන එක.",
    },
    multiplexing: {
      term: "Multiplexing",
      definition: "එක HTTP/2 connection එකක එකවර calls ගොඩක්, හැම එකක්ම තමන්ගේම stream එකක් විදිහට.",
    },
    "typed-client": {
      term: "Typed client",
      definition:
        "Contract එකෙන් generate කරපු client code, ඒ නිසා compiler එක හැම call එකක්ම check කරනවා.",
    },
    "connect-protocol": {
      term: "Connect protocol",
      definition:
        "එකම .proto services වලට HTTP/1.1 හරහා සාමාන්‍ය JSON සහ ඇත්ත HTTP status codes තියෙන protocol එකක්.",
    },
  },
};
