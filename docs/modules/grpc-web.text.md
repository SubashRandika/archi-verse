# gRPC-Web module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/grpc-web/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [grpc-web.md](grpc-web.md).

---

## Main path

## gRPC and its contract · gRPC සහ ඒකේ contract එක

### 1. A contract in a .proto file · .proto file එකක තියෙන contract එකක්

**Watch:** shop.proto lights up (“2 services · 3 methods”). Pulses run along the dashed wires to the Shop web app (“client generated”), the Orders service and the Payments service (“server code generated”).

**බලන්න:** shop.proto පත්තු වෙනවා (“services 2 · methods 3”). Dashed wires දිගේ pulses යනවා Shop web app එකට (“client එක generate කළා”), Orders service එකටයි Payments service එකටයි (“server code generate කළා”).

#### Beginner

**In simple words**

Everyone in the shop fills in the same form, and every box on it has a number: box 1 is the order number, box 2 the status, box 3 the note. A computer reads the form and writes the code for the app and for the kitchen, so both sides always agree.

**Like in real life**

A numbered form at the post office: the clerk knows box 3 is the address, whatever language you wrote it in.

**සරලව කිව්වොත්**

කඩේ හැමෝම පුරවන්නේ එකම form එක, ඒකේ හැම කොටුවකටම number එකක් තියෙනවා: කොටුව 1 order number එක, කොටුව 2 status එක, කොටුව 3 note එක. Computer එකක් form එක කියවලා app එකටයි කුස්සියටයි code ලියනවා, ඒ නිසා දෙපැත්තම හැමවෙලේම එකඟයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Post office එකේ number දාපු form එකක් වගේ: ඔයා ලිව්වේ මොන භාෂාවෙන් වුණත්, කොටුව 3 address එක කියලා clerk දන්නවා.

#### Advanced

**How it works**

- **A service:** lists methods (rpc GetOrder(GetOrderRequest) returns (Order)); messages list fields, each with a type and a field number. A method can return a stream of messages.
- **Code generation::** protoc (or Buf) with a plugin per language writes message classes, client stubs and server interfaces: TypeScript for the web app, Swift or Kotlin for the mobile app, Go or Java for the services. One contract, many languages.
- **Numbers, not names, go over the wire::** renaming a field is safe; changing or reusing its number is not (scenario “A field number reused”). Numbers 1–15 take one byte to encode, so use them for the most common fields.

**Example**

_Part of shop.proto_

```protobuf
service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
  rpc WatchOrder(WatchOrderRequest) returns (stream OrderUpdate);
}
message Order { int64 id = 1; Status status = 2; string note = 3; int64 total_cents = 4; }
```

**මෙය වැඩ කරන හැටි**

- **Service එකක:** methods list කරනවා (rpc GetOrder(GetOrderRequest) returns (Order)); messages වල fields තියෙනවා, හැම එකකටම type එකකුයි field number එකකුයි. Method එකකට messages වල stream එකක් return කරන්නත් පුළුවන්.
- **Code generation::** protoc (හරි Buf) භාෂාවකට එක plugin එක බැගින් message classes, client stubs සහ server interfaces ලියනවා: web app එකට TypeScript, mobile app එකට Swift හරි Kotlin, services වලට Go හරි Java. එක contract එකක්, භාෂා ගොඩක්.
- **Wire එකේ යන්නේ numbers, names නෙවෙයි::** field එකක නම වෙනස් කරන එක safe; ඒකේ number එක වෙනස් කරන එක හරි ආයෙ පාවිච්චි කරන එක හරි safe නැහැ (scenario “Field number එකක් ආයෙ පාවිච්චි කළා”). Numbers 1–15 encode කරන්න එක byte එකයි යන්නේ, ඒ නිසා ඒවා වැඩිපුරම යන fields වලට දෙන්න.

**උදාහරණය**

_shop.proto එකේ කොටසක්_

```protobuf
service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
  rpc WatchOrder(WatchOrderRequest) returns (stream OrderUpdate);
}
message Order { int64 id = 1; Status status = 2; string note = 3; int64 total_cents = 4; }
```

_Words to know:_ Protocol Buffers, Field number, Code generation

---

### 2. gRPC on the wire · Wire එකේ gRPC

**Watch:** The Shop mobile app calls GetOrder on the Orders service directly. The request is a 5-byte prefix and 3 bytes of protobuf. The answer is 23 bytes (“23 bytes · as JSON 68”), and the status comes last, in trailers (“grpc-status 0 · in trailers”).

**බලන්න:** Shop mobile app එක Orders service එකේ GetOrder කෙලින්ම call කරනවා. Request එක 5-byte prefix එකකුයි protobuf bytes 3කුයි. උත්තරය bytes 23යි (“bytes 23 · JSON නම් 68”), status එක එන්නේ අන්තිමට, trailers වල (“grpc-status 0 · trailers වල”).

#### Beginner

**In simple words**

Instead of writing “order number: one thousand and forty-two”, the app writes “box 1: 1042” in a tiny code. It’s quick to send and quick to read. At the very end, the kitchen adds a little note: “all done, it went fine”.

**Like in real life**

A shorthand note between two people who both know the form, with “OK” written at the bottom.

**සරලව කිව්වොත්**

“Order number එක: එක්දාස් හතළිස් දෙක” කියලා ලියනවා වෙනුවට, app එක පොඩි code එකකින් “කොටුව 1: 1042” කියලා ලියනවා. යවන්නත් ඉක්මනයි, කියවන්නත් ඉක්මනයි. අන්තිමටම කුස්සිය පොඩි note එකක් එකතු කරනවා: “ඔක්කොම හරි, වැඩේ හොඳට ගියා”.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Form එක දන්න දෙන්නෙක් අතර යවන කෙටි note එකක් වගේ, යටින්ම “OK” කියලා ලියලා.

#### Advanced

**How it works**

- **The call is HTTP/2::** POST /shop.v1.OrderService/GetOrder with content-type: application/grpc+proto, te: trailers and, optionally, grpc-timeout.
- **Each message is length-prefixed::** 1 byte “compressed?” flag, 4 bytes big-endian length, then the protobuf bytes. Protobuf writes each field as a tag (field_number << 3 | type) and a value: 08 92 08 is field 1 = 1042.
- **The status comes in trailers::** HTTP status is 200, then the message, then trailers with grpc-status (0 = OK) and grpc-message. An immediate error can be “trailers-only”.

**Example**

_GetOrder over HTTP/2_

```
POST /shop.v1.OrderService/GetOrder        (HTTP/2)
content-type: application/grpc+proto
te: trailers
grpc-timeout: 500m

00 | 00 00 00 03 | 08 92 08          ← not compressed · 3 bytes · order_id = 1042

:status 200   content-type: application/grpc+proto
00 | 00 00 00 17 | 08 92 08 10 01 1a 0d …   ← 23 bytes · Order 1042
grpc-status: 0                       ← trailers
```

**මෙය වැඩ කරන හැටි**

- **Call එක HTTP/2::** POST /shop.v1.OrderService/GetOrder, content-type: application/grpc+proto, te: trailers සහ ඕන නම් grpc-timeout එක්ක.
- **හැම message එකක්ම length-prefixed::** “compressed ද?” flag එකට byte 1ක්, big-endian length එකට bytes 4ක්, ඊට පස්සේ protobuf bytes. Protobuf හැම field එකක්ම ලියන්නේ tag එකක් (field_number << 3 | type) සහ value එකක් විදිහට: 08 92 08 කියන්නේ field 1 = 1042.
- **Status එක එන්නේ trailers වල::** HTTP status එක 200, ඊට පස්සේ message එක, ඊට පස්සේ grpc-status (0 = OK) සහ grpc-message තියෙන trailers. ක්ෂණික error එකක් “trailers-only” වෙන්න පුළුවන්.

**උදාහරණය**

_HTTP/2 හරහා GetOrder_

```
POST /shop.v1.OrderService/GetOrder        (HTTP/2)
content-type: application/grpc+proto
te: trailers
grpc-timeout: 500m

00 | 00 00 00 03 | 08 92 08          ← not compressed · 3 bytes · order_id = 1042

:status 200   content-type: application/grpc+proto
00 | 00 00 00 17 | 08 92 08 10 01 1a 0d …   ← 23 bytes · Order 1042
grpc-status: 0                       ← trailers
```

_Words to know:_ Length-prefixed message, Trailers, grpc-status · _Message:_ Order 1042: 23 bytes of protobuf

---

## gRPC-Web in the browser · Browser එකේ gRPC-Web

### 3. Through a proxy · Proxy එකක් හරහා

**Watch:** The Shop web app calls GetOrder through the Envoy proxy. At Translate the proxy turns gRPC-Web into gRPC and calls the Orders service; on the way back it packs the trailers into the end of the response body (“trailers → last body frame”). The web app reads the status from the body (“grpc-status 0 · from the body”).

**බලන්න:** Shop web app එක Envoy proxy එක හරහා GetOrder call කරනවා. Translate එකේදී proxy එක gRPC-Web එක gRPC කරලා Orders service එකට call කරනවා; ආපහු එනකොට trailers ටික response body එකේ අගට දානවා (“trailers → අන්තිම body frame”). Web app එක status එක body එකෙන් කියවනවා (“grpc-status 0 · body එකෙන්”).

#### Beginner

**In simple words**

The browser can’t read the little “all done” note that comes at the very end. So a helper stands in the middle: it passes the question on, and when the answer comes back, it copies the note into the answer itself, where the browser can read it.

**Like in real life**

An interpreter who repeats your question to the chef, then reads the chef’s reply back to you, including the bit the chef only mumbled at the end.

**සරලව කිව්වොත්**

අන්තිමටම එන “ඔක්කොම හරි” කියන පොඩි note එක browser එකට කියවන්න බැහැ. ඒ නිසා උදව්කාරයෙක් මැද්දේ ඉන්නවා: එයා ප්‍රශ්නය ඉස්සරහට යවනවා, උත්තරය ආපහු එනකොට note එක උත්තරය ඇතුළටම copy කරනවා, browser එකට කියවන්න පුළුවන් තැනට.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ ප්‍රශ්නය chef ට කියලා, chef ගේ උත්තරය ඔයාට ආපහු කියවන භාෂා පරිවර්තකයෙක් වගේ, chef අන්තිමට මුමුණපු කෑල්ලත් එක්කම.

#### Advanced

**How it works**

- **Why::** browsers don’t expose HTTP/2 framing to JavaScript, and “developers cannot access HTTP trailers via the Fetch API or XHR” (MDN). gRPC’s status lives in trailers.
- **The gRPC-Web protocol:** keeps gRPC’s framing but works over any HTTP version: content-type: application/grpc-web+proto, X-User-Agent instead of User-Agent, and trailers sent as a last message whose first byte is 0x80. A text mode (application/grpc-web-text) base64-encodes the body.
- **Who translates::** Envoy’s gRPC-Web filter is the usual proxy. Some servers answer gRPC-Web themselves: ASP.NET Core (a middleware), Connect for Node and connect-go.

**Example**

_The same call as gRPC-Web_

```
POST /shop.v1.OrderService/GetOrder HTTP/1.1
content-type: application/grpc-web+proto
x-grpc-web: 1

HTTP/1.1 200 OK
content-type: application/grpc-web+proto

00 | 00 00 00 17 | 08 92 08 10 01 …       ← the Order, 23 bytes
80 | 00 00 00 1e | grpc-status:0␍␊grpc-message:␍␊   ← trailers, in the body
```

**මෙය වැඩ කරන හැටි**

- **ඇයි::** browsers JavaScript වලට HTTP/2 framing පෙන්නන්නේ නැහැ, “developers cannot access HTTP trailers via the Fetch API or XHR” (MDN). gRPC එකේ status එක තියෙන්නේ trailers වල.
- **gRPC-Web protocol එක:** gRPC framing එක තියාගන්නවා, ඒත් ඕනම HTTP version එකක වැඩ කරනවා: content-type: application/grpc-web+proto, User-Agent වෙනුවට X-User-Agent, trailers යවන්නේ පළවෙනි byte එක 0x80 වෙන අන්තිම message එකක් විදිහට. Text mode එකක් (application/grpc-web-text) body එක base64 කරනවා.
- **Translate කරන්නේ කවුද::** සාමාන්‍යයෙන් proxy එක Envoy එකේ gRPC-Web filter එක. සමහර servers gRPC-Web වලට තනියම උත්තර දෙනවා: ASP.NET Core (middleware එකක්), Connect for Node සහ connect-go.

**උදාහරණය**

_එකම call එක gRPC-Web විදිහට_

```
POST /shop.v1.OrderService/GetOrder HTTP/1.1
content-type: application/grpc-web+proto
x-grpc-web: 1

HTTP/1.1 200 OK
content-type: application/grpc-web+proto

00 | 00 00 00 17 | 08 92 08 10 01 …       ← the Order, 23 bytes
80 | 00 00 00 1e | grpc-status:0␍␊grpc-message:␍␊   ← trailers, in the body
```

_Words to know:_ gRPC-Web, Proxy, Trailers frame · _Message:_ Order 1042, with the trailers in the body

---

### 4. CORS and headers · CORS සහ headers

**Watch:** The web app is served from shop.example, the API from api.shop.example. Before the call, the browser sends a preflight OPTIONS; the proxy’s CORS station answers it (“preflight · x-grpc-web allowed”). Then the call goes through Translate as before, and the web app can read grpc-status (“grpc-status exposed”).

**බලන්න:** Web app එක serve වෙන්නේ shop.example එකෙන්, API එක api.shop.example එකෙන්. Call එකට කලින් browser එක preflight OPTIONS එකක් යවනවා; proxy එකේ CORS station එක ඒකට උත්තර දෙනවා (“preflight · x-grpc-web අවසරයි”). ඊට පස්සේ call එක කලින් වගේම Translate හරහා යනවා, web app එකට grpc-status කියවන්න පුළුවන් (“grpc-status expose කළා”).

#### Beginner

**In simple words**

Before the browser talks to another address, it asks: “May I send you this kind of question?” The helper says yes, and also says which parts of the answer the app is allowed to read.

**Like in real life**

Asking at the door whether you can come in with your bag, before you walk in.

**සරලව කිව්වොත්**

වෙන address එකකට කතා කරන්න කලින් browser එක අහනවා: “මට මේ වගේ ප්‍රශ්නයක් ඔයාට යවන්න පුළුවන්ද?” උදව්කාරයා ඔව් කියනවා, උත්තරයේ app එකට කියවන්න පුළුවන් කොටස් මොනවද කියලත් කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඇතුළට යන්න කලින්, bag එකත් එක්ක එන්න පුළුවන්ද කියලා දොරකඩදී අහනවා වගේ.

#### Advanced

**How it works**

- **A preflight is unavoidable::** the content type application/grpc-web+proto and the headers x-grpc-web, x-user-agent and grpc-timeout aren’t “simple”, so every cross-origin call needs an OPTIONS check first (cached for Access-Control-Max-Age).
- **Allow and expose::** the proxy must allow those request headers and expose grpc-status and grpc-message; otherwise JavaScript can’t read them when they arrive as headers (a trailers-only error).
- **Same origin avoids it::** serving the API under the same origin (shop.example/api) skips preflights altogether.

**Example**

_Envoy’s CORS settings_

```
# Envoy (from the grpc-web example configuration)
cors:
  allow_methods: GET, PUT, DELETE, POST, OPTIONS
  allow_headers: content-type, x-grpc-web, x-user-agent, grpc-timeout, …
  expose_headers: grpc-status, grpc-message
  max_age: "1728000"
```

**මෙය වැඩ කරන හැටි**

- **Preflight එක මඟහරින්න බැහැ::** application/grpc-web+proto content type එකයි x-grpc-web, x-user-agent, grpc-timeout headers උයි “simple” නැහැ, ඒ නිසා හැම cross-origin call එකකටම මුලින් OPTIONS check එකක් ඕනේ (Access-Control-Max-Age එකට cache වෙනවා).
- **Allow කරන්න, expose කරන්න::** proxy එක ඒ request headers allow කරලා grpc-status සහ grpc-message expose කරන්න ඕනේ; නැත්නම් ඒවා headers විදිහට ආවොත් (trailers-only error එකක්) JavaScript වලට කියවන්න බැහැ.
- **එකම origin එකෙන් ඒක මඟහරින්න පුළුවන්::** API එක එකම origin එක යටතේ serve කළොත් (shop.example/api) preflights මුකුත්ම නැහැ.

**උදාහරණය**

_Envoy එකේ CORS settings_

```
# Envoy (from the grpc-web example configuration)
cors:
  allow_methods: GET, PUT, DELETE, POST, OPTIONS
  allow_headers: content-type, x-grpc-web, x-user-agent, grpc-timeout, …
  expose_headers: grpc-status, grpc-message
  max_age: "1728000"
```

_Words to know:_ CORS preflight, Exposed headers · _Message:_ Preflight answer: allowed

---

### 5. Errors and deadlines · Errors සහ deadlines

**Watch:** First the web app asks for order 9999: the Orders service answers NOT_FOUND, but the HTTP status is still 200 (“HTTP 200 · grpc-status 5”). Then it asks for order 1042 with a 500 ms deadline; the Orders service is slow, the client gives up (“DEADLINE_EXCEEDED · 500 ms”) and the server cancels its work (“cancelled · deadline passed”).

**බලන්න:** මුලින්ම web app එක order 9999 ඉල්ලනවා: Orders service එක NOT_FOUND කියලා උත්තර දෙනවා, ඒත් HTTP status එක තාමත් 200 (“HTTP 200 · grpc-status 5”). ඊට පස්සේ 500 ms deadline එකක් එක්ක order 1042 ඉල්ලනවා; Orders service එක හෙමින්, client එක අත්හරිනවා (“DEADLINE_EXCEEDED · 500 ms”), server එක ඒකේ වැඩේ cancel කරනවා (“cancel කළා · deadline ඉවරයි”).

#### Beginner

**In simple words**

Sometimes the answer is “sorry, no such order”, and that’s still a proper answer, so the envelope looks normal; you have to read the note inside. And if you only want to wait half a second, you say so: when time’s up, you stop waiting, and the kitchen stops cooking.

**Like in real life**

Telling the waiter “if it’s not ready in ten minutes, cancel it”, so nobody keeps cooking a meal you’ve already given up on.

**සරලව කිව්වොත්**

සමහර වෙලාවට උත්තරය “සොරි, එහෙම order එකක් නැහැ”, ඒත් ඒකත් හරියට දීපු උත්තරයක්, ඒ නිසා envelope එක සාමාන්‍ය විදිහටම පේනවා; ඇතුළේ තියෙන note එක කියවන්න ඕනේ. තත්පර භාගයක් විතරක් ඉන්න ඕන නම්, ඒක කියන්න: වෙලාව ඉවර වුණාම ඔයා බලාගෙන ඉන්න එක නවත්තනවා, කුස්සියත් උයන එක නවත්තනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Waiter ට “විනාඩි දහයෙන් ලෑස්ති නැත්නම් cancel කරන්න” කියනවා වගේ, එතකොට ඔයා අත්හැරපු කෑමක් කවුරුවත් දිගටම උයන්නේ නැහැ.

#### Advanced

**How it works**

- **Read grpc-status, not the HTTP status::** errors arrive with HTTP 200 and a code: 3 INVALID_ARGUMENT, 4 DEADLINE_EXCEEDED, 5 NOT_FOUND, 14 UNAVAILABLE, 16 UNAUTHENTICATED, and so on. Generated clients turn them into errors for you.
- **Deadlines::** gRPC sets none by default, so a call can wait forever; always set one (grpc-timeout: 500m). When it passes, the client fails with DEADLINE_EXCEEDED and the server cancels the call; long work should check for cancellation and stop.
- **Retries::** there’s no fixed list of retryable codes. UNAVAILABLE is usually temporary (retry with backoff, as in Retry and Exponential Backoff); DEADLINE_EXCEEDED on a write may mean it actually happened, so retry only idempotent calls.

**Example**

_A NOT_FOUND error with a deadline set_

```
const order = await client.getOrder({ orderId: 9999n }, { timeoutMs: 500 });
// ✗ ConnectError: [not_found] order 9999 not found

HTTP/1.1 200 OK
grpc-status: 5
grpc-message: order 9999 not found      ← trailers-only: no message, just the status
```

**මෙය වැඩ කරන හැටි**

- **HTTP status එක නෙවෙයි, grpc-status එක කියවන්න::** errors එන්නේ HTTP 200 එක්ක code එකක් එක්ක: 3 INVALID_ARGUMENT, 4 DEADLINE_EXCEEDED, 5 NOT_FOUND, 14 UNAVAILABLE, 16 UNAUTHENTICATED, ඔහොම. Generate කරපු clients ඒවා ඔයා වෙනුවෙන් errors කරනවා.
- **Deadlines::** gRPC default විදිහට කිසිම deadline එකක් දාන්නේ නැහැ, ඒ නිසා call එකක් සදහටම බලාගෙන ඉන්න පුළුවන්; හැමවෙලේම එකක් දාන්න (grpc-timeout: 500m). ඒක පැනලා ගියාම client එක DEADLINE_EXCEEDED එක්ක fail වෙනවා, server එක call එක cancel කරනවා; දිගු වැඩ cancellation check කරලා නවතින්න ඕනේ.
- **Retries::** retry කරන්න පුළුවන් codes වල ස්ථිර list එකක් නැහැ. UNAVAILABLE සාමාන්‍යයෙන් තාවකාලිකයි (Retry and Exponential Backoff එකේ වගේ backoff එක්ක retry කරන්න); write එකක DEADLINE_EXCEEDED කියන්නේ ඒක ඇත්තටම වුණා වෙන්නත් පුළුවන්, ඒ නිසා idempotent calls විතරක් retry කරන්න.

**උදාහරණය**

_Deadline එකක් දාපු NOT_FOUND error එකක්_

```
const order = await client.getOrder({ orderId: 9999n }, { timeoutMs: 500 });
// ✗ ConnectError: [not_found] order 9999 not found

HTTP/1.1 200 OK
grpc-status: 5
grpc-message: order 9999 not found      ← trailers-only: no message, just the status
```

_Words to know:_ Status code, Deadline · _Message:_ HTTP 200, grpc-status 5: not found

---

### 6. Server streaming · Server streaming

**Watch:** The web app calls WatchOrder(1042). The connection through the proxy stays open (lit), and the Orders service sends updates one by one: SHIPPED, then DELIVERED (“2 updates · one response”). Then the trailers close the stream. The proxy shows the text mode (“grpc-web-text · base64”).

**බලන්න:** Web app එක WatchOrder(1042) call කරනවා. Proxy එක හරහා යන connection එක open වෙලා තියෙනවා (පත්තු වෙලා), Orders service එක updates එකින් එක යවනවා: SHIPPED, ඊට පස්සේ DELIVERED (“updates 2 · එක response එකක්”). ඊට පස්සේ trailers වලින් stream එක වහනවා. Proxy එක text mode එක පෙන්නනවා (“grpc-web-text · base64”).

#### Beginner

**In simple words**

Instead of asking “is it here yet?” again and again, the app asks once: “tell me whenever my order moves”. The kitchen keeps the line open and sends a little message each time, until the order arrives.

**Like in real life**

A parcel tracking text message, instead of phoning the courier every hour.

**සරලව කිව්වොත්**

“ආවද? ආවද?” කියලා ආයෙ ආයෙ අහනවා වෙනුවට, app එක එක පාරක් අහනවා: “මගේ order එක හෙල්ලෙන හැම වෙලාවකම මට කියන්න”. කුස්සිය line එක open කරලා තියාගෙන, order එක එනකම් හැම පාරම පොඩි message එකක් යවනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පැයෙන් පැයට courier ට call කරනවා වෙනුවට, parcel tracking SMS එකක් වගේ.

#### Advanced

**How it works**

- **returns (stream OrderUpdate)::** one request, many messages in one response, each length-prefixed; the trailers end it. Cancelling the call closes the stream.
- **What the browser can’t do::** client streaming and two-way streaming aren’t supported by gRPC-Web clients. Use WebSockets for two-way messages in the browser, or separate calls.
- **Client modes matter::** the official grpc-web client streams only in grpcwebtext mode (base64 bodies); its binary mode is unary only. Compare Server-Sent Events, which also streams one way over HTTP.

**Example**

_Watching an order_

```
const stream = client.watchOrder({ orderId: 1042n });
for await (const update of stream) render(update.status);   // SHIPPED, DELIVERED

00 | 00 00 00 05 | 08 92 08 10 02     ← order 1042 · SHIPPED
00 | 00 00 00 05 | 08 92 08 10 03     ← order 1042 · DELIVERED
80 | … grpc-status:0                   ← end of stream
```

**මෙය වැඩ කරන හැටි**

- **returns (stream OrderUpdate)::** එක request එකක්, එක response එකක messages ගොඩක්, හැම එකක්ම length-prefixed; trailers වලින් ඒක ඉවර කරනවා. Call එක cancel කළොත් stream එක වැහෙනවා.
- **Browser එකට කරන්න බැරි දේ::** client streaming සහ two-way streaming gRPC-Web clients support කරන්නේ නැහැ. Browser එකේ two-way messages වලට WebSockets පාවිච්චි කරන්න, නැත්නම් වෙන වෙනම calls.
- **Client modes වැදගත්::** official grpc-web client එක stream කරන්නේ grpcwebtext mode එකේ විතරයි (base64 bodies); ඒකේ binary mode එක unary විතරයි. HTTP හරහා එක පැත්තකට stream කරන Server-Sent Events එක්ක සසඳලා බලන්න.

**උදාහරණය**

_Order එකක් බලාගෙන ඉන්නවා_

```
const stream = client.watchOrder({ orderId: 1042n });
for await (const update of stream) render(update.status);   // SHIPPED, DELIVERED

00 | 00 00 00 05 | 08 92 08 10 02     ← order 1042 · SHIPPED
00 | 00 00 00 05 | 08 92 08 10 03     ← order 1042 · DELIVERED
80 | … grpc-status:0                   ← end of stream
```

_Words to know:_ Server streaming · _Message:_ Update: SHIPPED, base64

---

## In practice · ප්‍රායෝගිකව

### 7. Inside the backend · Backend එක ඇතුළේ

**Watch:** The Orders service and the Payments service keep one HTTP/2 connection open (lit). The mobile app asks for order 1042 with a 500 ms deadline; the Orders service calls GetPayment, passing on the time left (“deadline passed on · 420 ms left”). Then three calls share the same connection at once (“3 calls · 1 connection”).

**බලන්න:** Orders service එකයි Payments service එකයි එක HTTP/2 connection එකක් open කරලා තියාගන්නවා (පත්තු වෙලා). Mobile app එක 500 ms deadline එකක් එක්ක order 1042 ඉල්ලනවා; Orders service එක ඉතුරු වෙලාව ඉස්සරහට දීලා GetPayment call කරනවා (“deadline දුන්නා · 420 ms ඉතුරුයි”). ඊට පස්සේ calls තුනක් එකවර එකම connection එක share කරනවා (“calls 3 · connection 1”).

#### Beginner

**In simple words**

Inside the shop, the helpers all speak the quick code to each other: no interpreter needed. They keep one phone line open between them and can ask several questions at once.

**Like in real life**

Two colleagues on a call who don’t hang up between questions.

**සරලව කිව්වොත්**

කඩේ ඇතුළේ උදව්කාරයෝ ඔක්කොම එකිනෙකාට කතා කරන්නේ ඉක්මන් code එකෙන්: පරිවර්තකයෙක් ඕනේ නැහැ. එයාලා අතර එක phone line එකක් open කරලා තියාගෙන, එකපාර ප්‍රශ්න කීපයක් අහනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ප්‍රශ්න අතරේ phone එක තියන්නේ නැති, call එකක ඉන්න සගයෝ දෙන්නෙක් වගේ.

#### Advanced

**How it works**

- **Translate once, at the edge::** only browser calls need gRPC-Web. Behind the proxy, services speak native gRPC, including client and two-way streaming.
- **Deadline propagation::** a service that calls another passes on the time left, converted to a timeout so clock differences don’t matter. Java and Go do it automatically; C++ needs it switched on.
- **One connection, many calls::** HTTP/2 multiplexes calls as streams. Because connections live long, a connection-level (L4) load balancer can pin all of a client’s calls to one server; gRPC usually needs request-level (L7) balancing.

**Example**

_The deadline, passed on_

```
mobile app ──grpc-timeout: 500m──► Orders ──grpc-timeout: 420m──► Payments
                                     (80 ms already spent)
```

**මෙය වැඩ කරන හැටි**

- **Edge එකේදී එක පාරක් translate කරන්න::** gRPC-Web ඕනේ browser calls වලට විතරයි. Proxy එකට පිටිපස්සෙන් services native gRPC කතා කරනවා, client සහ two-way streaming එක්කම.
- **Deadline propagation::** වෙන service එකකට call කරන service එකක් ඉතුරු වෙලාව ඉස්සරහට දෙනවා, clocks වල වෙනස්කම් ප්‍රශ්නයක් නොවෙන්න timeout එකක් විදිහට. Java සහ Go ඒක automatic කරනවා; C++ වල ඒක on කරන්න ඕනේ.
- **එක connection එකක්, calls ගොඩක්::** HTTP/2 calls streams විදිහට multiplex කරනවා. Connections ගොඩ කාලයක් තියෙන නිසා, connection-level (L4) load balancer එකක් client කෙනෙක්ගේ calls ඔක්කොම එක server එකකට සිර කරන්න පුළුවන්; gRPC වලට සාමාන්‍යයෙන් request-level (L7) balancing ඕනේ.

**උදාහරණය**

_Deadline එක ඉස්සරහට දෙනවා_

```
mobile app ──grpc-timeout: 500m──► Orders ──grpc-timeout: 420m──► Payments
                                     (80 ms already spent)
```

_Words to know:_ Deadline propagation, Multiplexing · _Message:_ GetPayment(1042), grpc-timeout 420m

---

### 8. The front end’s side · Front end එකේ පැත්ත

**Watch:** A pulse runs from shop.proto to the Shop web app (“typed client · generated”). The app calls GetOrder through the proxy, and the network panel shows only bytes (“DevTools: binary payload”).

**බලන්න:** shop.proto එකේ ඉඳන් Shop web app එකට pulse එකක් යනවා (“typed client · generate කළා”). App එක proxy එක හරහා GetOrder call කරනවා, network panel එකේ පේන්නේ bytes විතරයි (“DevTools: binary payload”).

#### Beginner

**In simple words**

The app gets ready-made, checked ways to ask every question, straight from the form. The only catch: the answers are in the tiny code, so a person peeking at them sees gibberish, unless they use a special reader.

**Like in real life**

A sealed envelope: perfect for the post, but you need to open it to read it.

**සරලව කිව්වොත්**

App එකට හැම ප්‍රශ්නයක්ම අහන්න, check කරපු, ලෑස්ති කරපු ක්‍රම form එකෙන්ම කෙලින්ම ලැබෙනවා. එකම අවුල: උත්තර තියෙන්නේ පොඩි code එකෙන්, ඒ නිසා ඒවා එබිලා බලන කෙනෙක්ට පේන්නේ තේරුමක් නැති දේවල්, විශේෂ reader කෙනෙක් පාවිච්චි කළොත් මිසක්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Seal කරපු envelope එකක් වගේ: post එකට නියමයි, ඒත් කියවන්න නම් ඒක අරින්න ඕනේ.

#### Advanced

**How it works**

- **Generated, typed clients:** (protoc-gen-grpc-web, or protobuf-es with Connect) give every method and field a type; a changed contract fails the build, as with OpenAPI.
- **Debugging::** binary payloads are unreadable in the network panel. Use a gRPC-Web DevTools extension, the text mode, or the Connect protocol’s JSON (@connectrpc/connect-web speaks Connect and gRPC-Web; Connect recommends JSON in browsers).
- **When to choose it::** gRPC-Web fits when the backend is already gRPC and you want one contract for every client. REST or GraphQL fit public APIs, HTTP caching and tools that expect JSON. The Connect protocol sits in between: the same .proto, plain JSON over HTTP/1.1, real HTTP status codes and GET for calls without side effects.

**Example**

_A typed client in TypeScript_

```
import { createGrpcWebTransport } from "@connectrpc/connect-web";
const transport = createGrpcWebTransport({ baseUrl: "https://api.shop.example" });
const client = createClient(OrderService, transport);
const order = await client.getOrder({ orderId: 1042n });   // typed: order.status, order.note
```

**මෙය වැඩ කරන හැටි**

- **Generate කරපු, typed clients:** (protoc-gen-grpc-web, නැත්නම් Connect එක්ක protobuf-es) හැම method එකකටම field එකකටම type එකක් දෙනවා; contract එක වෙනස් වුණොත් OpenAPI වල වගේම build එක fail වෙනවා.
- **Debugging::** binary payloads network panel එකේ කියවන්න බැහැ. gRPC-Web DevTools extension එකක්, text mode එක, නැත්නම් Connect protocol එකේ JSON පාවිච්චි කරන්න (@connectrpc/connect-web Connect සහ gRPC-Web දෙකම කතා කරනවා; browsers වල JSON පාවිච්චි කරන්න Connect recommend කරනවා).
- **ඒක තෝරන්නේ කවදද::** backend එක දැනටමත් gRPC නම්, හැම client කෙනෙක්ටම එක contract එකක් ඕන නම් gRPC-Web ගැළපෙනවා. Public APIs, HTTP caching, JSON බලාපොරොත්තු වෙන tools වලට REST හරි GraphQL හරි ගැළපෙනවා. Connect protocol එක තියෙන්නේ මැද්දේ: එකම .proto එක, HTTP/1.1 හරහා සාමාන්‍ය JSON, ඇත්ත HTTP status codes, side effects නැති calls වලට GET.

**උදාහරණය**

_TypeScript වල typed client එකක්_

```
import { createGrpcWebTransport } from "@connectrpc/connect-web";
const transport = createGrpcWebTransport({ baseUrl: "https://api.shop.example" });
const client = createClient(OrderService, transport);
const order = await client.getOrder({ orderId: 1042n });   // typed: order.status, order.note
```

_Words to know:_ Typed client, Connect protocol · _Message:_ Order 1042, with the trailers in the body

---

## Scenarios

## Scenario: No proxy in between · මැද්දේ proxy එකක් නැහැ

The web app calls the gRPC server directly. Nothing answers the browser’s preflight, so the call is never sent.

Web app එක gRPC server එකට කෙලින්ම call කරනවා. Browser එකේ preflight එකට කිසිම දෙයක් උත්තර දෙන්නේ නැහැ, ඒ නිසා call එක කවදාවත් යන්නේ නැහැ.

### 1. Straight to the gRPC server · කෙලින්ම gRPC server එකට

**Watch:** The web app calls the Orders service directly. The browser first sends a preflight OPTIONS; the gRPC server doesn’t answer it with CORS headers, so the browser blocks the call (“blocked by CORS · never sent”). The Orders service shows why it would refuse anyway (“415 · not application/grpc”).

**බලන්න:** Web app එක Orders service එකට කෙලින්ම call කරනවා. Browser එක මුලින් preflight OPTIONS එකක් යවනවා; gRPC server එක CORS headers එක්ක ඒකට උත්තර දෙන්නේ නැහැ, ඒ නිසා browser එක call එක block කරනවා (“CORS block කළා · යැව්වේ නැහැ”). Orders service එක පෙන්නනවා කොහොමත් ඒක ප්‍රතික්ෂේප කරන්නේ ඇයි කියලා (“415 · application/grpc නෙවෙයි”).

#### Beginner

**In simple words**

The browser walks straight up to the kitchen. The kitchen only understands its own quick code, doesn’t answer the “may I?” question, and the browser gives up.

**Like in real life**

Knocking on the kitchen’s back door: nobody there answers visitors, so you never get to order.

**සරලව කිව්වොත්**

Browser එක කෙලින්ම කුස්සියට ඇවිදගෙන යනවා. කුස්සියට තේරෙන්නේ ඒකේම ඉක්මන් code එක විතරයි, “පුළුවන්ද?” ප්‍රශ්නයට උත්තර දෙන්නේ නැහැ, browser එක අත්හරිනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කුස්සියේ පිටිපස්ස දොරට තට්ටු කරනවා වගේ: එතන ඉන්න කවුරුවත් ආගන්තුකයන්ට උත්තර දෙන්නේ නැහැ, ඒ නිසා ඔයාට කවදාවත් order කරන්න ලැබෙන්නේ නැහැ.

#### Advanced

**How it works**

- **Without a proxy,:** nothing answers the preflight, so the POST is never sent.
- **Even on the same origin,:** a gRPC server SHOULD answer a content type that doesn’t begin with application/grpc with 415 (gRPC over HTTP/2), and the browser couldn’t read the trailers anyway.
- **The fix::** a proxy, or a server that speaks gRPC-Web itself.

**Example**

_What the browser sees_

```
browser ──OPTIONS──► Orders service (gRPC only)
         ◄── no Access-Control-Allow-Origin
✗ blocked by CORS: the POST is never sent

Same origin or not: a gRPC server SHOULD answer application/grpc-web+proto with 415
```

**මෙය වැඩ කරන හැටි**

- **Proxy එකක් නැතුව,:** preflight එකට කිසිම දෙයක් උත්තර දෙන්නේ නැහැ, ඒ නිසා POST එක කවදාවත් යන්නේ නැහැ.
- **එකම origin එකේ වුණත්,:** application/grpc වලින් පටන් ගන්නේ නැති content type එකකට gRPC server එකක් 415 එක්ක උත්තර දෙන්න SHOULD (gRPC over HTTP/2), කොහොමත් browser එකට trailers කියවන්න බැහැ.
- **විසඳුම::** proxy එකක්, නැත්නම් තනියම gRPC-Web කතා කරන server එකක්.

**උදාහරණය**

_Browser එකට පේන දේ_

```
browser ──OPTIONS──► Orders service (gRPC only)
         ◄── no Access-Control-Allow-Origin
✗ blocked by CORS: the POST is never sent

Same origin or not: a gRPC server SHOULD answer application/grpc-web+proto with 415
```

_Words to know:_ CORS preflight, Proxy · _Message:_ No CORS headers: the browser blocks the call

---

## Scenario: A field number reused · Field number එකක් ආයෙ පාවිච්චි කළා

A deleted field’s number is given to a new field. Old mobile apps read the new value as the old one, and nothing fails. Then the safe way: reserve the number.

අයින් කරපු field එකක number එක අලුත් field එකකට දෙනවා. පරණ mobile apps අලුත් value එක පරණ එක විදිහට කියවනවා, මුකුත් fail වෙන්නේ නැහැ. ඊට පස්සේ safe ක්‍රමය: number එක reserve කරන්න.

### 1. The note’s number gets a new job · Note එකේ number එකට අලුත් වැඩක්

**Watch:** The team deletes note (field 3) and adds string coupon_code = 3 (“field 3 = coupon_code”). The Orders service, built from the new contract, sends order 1043 with coupon SAVE10. The mobile app, still on the old version in people’s phones, decodes field 3 as the note and shows it to the courier (“note: SAVE10”). Nothing fails.

**බලන්න:** Team එක note (field 3) අයින් කරලා string coupon_code = 3 එකතු කරනවා (“field 3 = coupon_code”). අලුත් contract එකෙන් හදපු Orders service එක SAVE10 coupon එක එක්ක order 1043 යවනවා. මිනිස්සුන්ගේ phones වල තාම පරණ version එකේ තියෙන mobile app එක field 3 note එක විදිහට decode කරලා courier ට පෙන්නනවා (“note: SAVE10”). කිසිම දෙයක් fail වෙන්නේ නැහැ.

#### Beginner

**In simple words**

The shop reused box 3 of the form for a discount code. Old forms still say box 3 is “note”, so the courier reads the discount code as a delivery note.

**Like in real life**

Reusing an old phone number: friends who still have it saved call the new owner by the old name.

**සරලව කිව්වොත්**

කඩේ form එකේ කොටුව 3 discount code එකකට ආයෙ පාවිච්චි කළා. පරණ forms වල තාමත් කොටුව 3 “note” කියලා තියෙනවා, ඒ නිසා courier discount code එක delivery note එකක් විදිහට කියවනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පරණ phone number එකක් ආයෙ පාවිච්චි කරනවා වගේ: ඒක තාම save කරලා තියෙන යාළුවෝ අලුත් අයිතිකාරයාට පරණ නමින් call කරනවා.

#### Advanced

**How it works**

- **The wire format only carries numbers and types;:** both fields are strings, so the old app decodes the coupon silently as a note.
- **The proto3 guide lists the risks::** data corruption and leaked personal data. Mobile apps make it worse: old versions stay installed for months.

**Example**

_The unsafe change_

```protobuf
message Order {
  int64 id = 1;
  Status status = 2;
  string coupon_code = 3;   // ✗ was: string note = 3;
  int64 total_cents = 4;
}
```

**මෙය වැඩ කරන හැටි**

- **Wire format එකේ යන්නේ numbers සහ types විතරයි;:** fields දෙකම strings, ඒ නිසා පරණ app එක coupon එක නිශ්ශබ්දව note එකක් විදිහට decode කරනවා.
- **proto3 guide එකේ අවදානම් list කරලා තියෙනවා::** data corruption සහ personal data leak වෙන එක. Mobile apps නිසා ඒක තවත් නරක වෙනවා: පරණ versions මාස ගාණක් install වෙලා තියෙනවා.

**උදාහරණය**

_Safe නැති වෙනස_

```protobuf
message Order {
  int64 id = 1;
  Status status = 2;
  string coupon_code = 3;   // ✗ was: string note = 3;
  int64 total_cents = 4;
}
```

_Words to know:_ Field number · _Message:_ Order 1043: coupon in field 3

---

### 2. Reserved instead · ඒ වෙනුවට reserved

**Watch:** The same change done safely: reserved 3; reserved "note"; and string coupon_code = 5; (“reserved 3 · coupon is 5”). The old app sees an unknown field 5, skips it, and shows no note (“note: empty”).

**බලන්න:** එකම වෙනස safe විදිහට: reserved 3; reserved "note"; සහ string coupon_code = 5; (“reserved 3 · coupon එක 5”). පරණ app එකට නොදන්න field 5 පේනවා, ඒක මඟහරිනවා, note එකක් පෙන්නන්නේ නැහැ (“note: හිස්”).

#### Beginner

**In simple words**

This time the shop crosses out box 3 for good and puts the discount code in a new box. Old forms just don’t know the new box, and nothing gets mixed up.

**Like in real life**

Retiring an old phone number for good and giving the new service a fresh one: nobody calls the wrong person.

**සරලව කිව්වොත්**

මේ පාර කඩේ කොටුව 3 සදහටම කපලා දාලා discount code එක අලුත් කොටුවකට දානවා. පරණ forms වලට අලුත් කොටුව ගැන දන්නේ නැහැ, මුකුත් පැටලෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පරණ phone number එකක් සදහටම අයින් කරලා අලුත් service එකට අලුත් number එකක් දෙනවා වගේ: කවුරුවත් වැරදි කෙනාට call කරන්නේ නැහැ.

#### Advanced

**How it works**

- **Deleting a field means reserving its number:** (and name, for JSON). Unknown fields are skipped by old readers, which is what makes adding fields safe.
- **A breaking-change check in CI:** (buf breaking) catches reuse before it ships, as oasdiff does for OpenAPI.

**Example**

_The safe change_

```protobuf
message Order {
  reserved 3;
  reserved "note";
  int64 id = 1;
  Status status = 2;
  int64 total_cents = 4;
  string coupon_code = 5;
}
```

**මෙය වැඩ කරන හැටි**

- **Field එකක් අයින් කරනවා කියන්නේ ඒකේ number එක reserve කරන එක:** (JSON වලට නමත්). පරණ readers නොදන්න fields මඟහරිනවා, fields එකතු කරන එක safe වෙන්නේ ඒ නිසා.
- **CI එකේ breaking-change check එකක්:** (buf breaking) OpenAPI වලට oasdiff වගේම, ship වෙන්න කලින් ආයෙ පාවිච්චිය අල්ලනවා.

**උදාහරණය**

_Safe වෙනස_

```protobuf
message Order {
  reserved 3;
  reserved "note";
  int64 id = 1;
  Status status = 2;
  int64 total_cents = 4;
  string coupon_code = 5;
}
```

_Words to know:_ Field number, Protocol Buffers · _Message:_ Order 1043: coupon in field 5

---

## Parts of the scene

### shop.proto (proto)

|                   | English                                                                                                                                                                                                | සිංහල                                                                                                                                                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Service contract                                                                                                                                                                                       | Service contract                                                                                                                                                                                                    |
| Simple summary    | The numbered form everyone fills in the same way.                                                                                                                                                      | හැමෝම එකම විදිහට පුරවන, number දාපු form එක.                                                                                                                                                                            |
| Like in real life | Like a form at the post office where every box has a number.                                                                                                                                           | හැම කොටුවකටම number එකක් තියෙන post office form එකක් වගේ.                                                                                                                                                               |
| What it does      | Says what you can ask; Gives every piece of an answer a number                                                                                                                                         | අහන්න පුළුවන් දේ කියනවා; උත්තරයක හැම කෑල්ලකටම number එකක් දෙනවා                                                                                                                                                             |
| Talks to          | Shop web app; Shop mobile app; Orders service; Payments service                                                                                                                                        | Shop web app; Shop mobile app; Orders service; Payments service                                                                                                                                                     |
| Technical summary | The contract: services, methods, messages and field numbers. Code for every client and server is generated from it.                                                                                    | Contract එක: services, methods, messages සහ field numbers. හැම client එකකටම server එකකටම code generate වෙන්නේ මේකෙන්.                                                                                                 |
| How it works      | A proto3 file: each service lists rpc methods, each message lists typed fields with numbers. protoc or Buf, with a plugin per language, generates message classes, client stubs and server interfaces. | proto3 file එකක්: හැම service එකකම rpc methods list කරලා, හැම message එකකම numbers එක්ක typed fields. protoc හරි Buf හරි, භාෂාවකට එක plugin එක බැගින්, message classes, client stubs සහ server interfaces generate කරනවා. |
| Responsibilities  | Define every method and message once; Fix each field’s number for good; Be the source for generated code in every language                                                                             | හැම method එකක්ම message එකක්ම එක පාරක් define කරන්න; හැම field එකකම number එක සදහටම ස්ථිර කරන්න; හැම භාෂාවකම generate කරන code එකට මූලාශ්‍රය වෙන්න                                                                           |
| Inputs            | Written by hand and reviewed like code                                                                                                                                                                 | අතින් ලියලා code වගේම review කරනවා                                                                                                                                                                                     |
| Outputs           | Generated clients and servers; The wire format’s field numbers                                                                                                                                         | Generate කරපු clients සහ servers; Wire format එකේ field numbers                                                                                                                                                      |
| Examples          | 2 services · 3 methods; reserved 3 · coupon is 5                                                                                                                                                       | services 2 · methods 3; reserved 3 · coupon එක 5                                                                                                                                                                    |
| Advantages        | One contract, many languages; Small, fast messages                                                                                                                                                     | එක contract එකක්, භාෂා ගොඩක්; පොඩි, වේගවත් messages                                                                                                                                                                     |
| Limitations       | Numbers must never be reused; Binary messages are hard to read without tools                                                                                                                           | Numbers කවදාවත් ආයෙ පාවිච්චි කරන්න බැහැ; Tools නැතුව binary messages කියවන්න අමාරුයි                                                                                                                                          |
| Technologies      | Protocol Buffers (proto3), protoc, Buf                                                                                                                                                                 |                                                                                                                                                                                                                     |

### Shop web app (web)

|                   | English                                                                                                                                                                             | සිංහල                                                                                                                                                                       |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                                              | Client                                                                                                                                                                     |
| Simple summary    | The shop’s website.                                                                                                                                                                 | කඩේ website එක.                                                                                                                                                            |
| Like in real life | Like a customer who needs an interpreter to talk to the kitchen.                                                                                                                    | කුස්සියට කතා කරන්න පරිවර්තකයෙක් ඕනේ කරන customer කෙනෙක් වගේ.                                                                                                                       |
| What it does      | Asks for orders; Shows them to shoppers                                                                                                                                             | Orders ඉල්ලනවා; ඒවා shoppers ලට පෙන්නනවා                                                                                                                                     |
| Talks to          | Envoy proxy; shop.proto                                                                                                                                                             | Envoy proxy; shop.proto                                                                                                                                                    |
| Technical summary | Calls the services with a generated gRPC-Web client, through a proxy.                                                                                                               | Generate කරපු gRPC-Web client එකකින්, proxy එකක් හරහා services call කරනවා.                                                                                                     |
| How it works      | A client generated from shop.proto sends gRPC-Web requests (HTTP/1.1 or HTTP/2, trailers in the body) with fetch, through the Envoy proxy, and turns grpc-status codes into errors. | shop.proto එකෙන් generate කරපු client එකක් fetch එකෙන් gRPC-Web requests (HTTP/1.1 හරි HTTP/2 හරි, trailers body එකේ) Envoy proxy එක හරහා යවනවා, grpc-status codes errors කරනවා. |
| Responsibilities  | Call methods with typed requests; Handle grpc-status errors and deadlines; Read server streams                                                                                      | Typed requests එක්ක methods call කරන්න; grpc-status errors සහ deadlines handle කරන්න; Server streams කියවන්න                                                                    |
| Inputs            | Generated client code; gRPC-Web responses                                                                                                                                           | Generate කරපු client code; gRPC-Web responses                                                                                                                               |
| Outputs           | gRPC-Web requests; Screens for shoppers                                                                                                                                             | gRPC-Web requests; Shoppers ලට screens                                                                                                                                     |
| Examples          | typed client · generated; DEADLINE_EXCEEDED · 500 ms                                                                                                                                | typed client · generate කළා; DEADLINE_EXCEEDED · 500 ms                                                                                                                    |
| Advantages        | One contract with the backend; Typed calls and small messages                                                                                                                       | Backend එක එක්ක එක contract එකක්; Typed calls සහ පොඩි messages                                                                                                                |
| Limitations       | Needs a proxy or a server that speaks gRPC-Web; No client or two-way streaming; Binary payloads are hard to debug                                                                   | gRPC-Web කතා කරන proxy එකක් හරි server එකක් හරි ඕනේ; Client හරි two-way streaming හරි නැහැ; Binary payloads debug කරන්න අමාරුයි                                                     |
| Technologies      | grpc-web, @connectrpc/connect-web, protobuf-es                                                                                                                                      |                                                                                                                                                                            |

### Shop mobile app (mobile)

|                   | English                                                                                                                                          | සිංහල                                                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                           | Client                                                                                                                                             |
| Simple summary    | The shop’s phone app.                                                                                                                            | කඩේ phone app එක.                                                                                                                                  |
| Like in real life | Like a customer who speaks the kitchen’s language.                                                                                               | කුස්සියේ භාෂාව කතා කරන customer කෙනෙක් වගේ.                                                                                                            |
| What it does      | Asks for orders; Shows them to couriers                                                                                                          | Orders ඉල්ලනවා; ඒවා couriers ලට පෙන්නනවා                                                                                                             |
| Talks to          | Orders service; shop.proto                                                                                                                       | Orders service; shop.proto                                                                                                                         |
| Technical summary | A native app that speaks gRPC directly over HTTP/2; its client is generated from the same contract. Old versions stay installed for a long time. | HTTP/2 හරහා කෙලින්ම gRPC කතා කරන native app එකක්; ඒකේ client එකත් generate වෙන්නේ එකම contract එකෙන්. පරණ versions ගොඩ කාලයක් install වෙලා තියෙනවා.        |
| How it works      | Native networking gives full access to HTTP/2 and trailers, so the generated client calls the Orders service with no proxy in between.           | Native networking වලින් HTTP/2 සහ trailers වලට සම්පූර්ණ access තියෙනවා, ඒ නිසා generate කරපු client එක මැද්දේ proxy එකක් නැතුව Orders service එකට call කරනවා. |
| Responsibilities  | Call methods over native gRPC; Keep working with older contracts                                                                                 | Native gRPC හරහා methods call කරන්න; පරණ contracts එක්කත් වැඩ කරන්න                                                                                    |
| Inputs            | Generated client code; gRPC responses                                                                                                            | Generate කරපු client code; gRPC responses                                                                                                           |
| Outputs           | gRPC requests                                                                                                                                    | gRPC requests                                                                                                                                      |
| Examples          | grpc-status 0 · in trailers; note: SAVE10                                                                                                        | grpc-status 0 · trailers වල; note: SAVE10                                                                                                          |
| Advantages        | No translation needed; All four kinds of call                                                                                                    | Translate කරන්න ඕනේ නැහැ; Calls වර්ග හතරම                                                                                                            |
| Limitations       | Old versions read old field meanings for months                                                                                                  | පරණ versions මාස ගාණක් fields වල පරණ තේරුම කියවනවා                                                                                                    |
| Technologies      | grpc-swift, grpc-kotlin                                                                                                                          |                                                                                                                                                    |

### Envoy proxy (envoy)

|                   | English                                                                                                                                                                                                                                    | සිංහල                                                                                                                                                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Edge component                                                                                                                                                                                                                             | Edge component                                                                                                                                                                                                       |
| Simple summary    | The interpreter between the browser and the kitchen.                                                                                                                                                                                       | Browser එකයි කුස්සියයි අතර ඉන්න පරිවර්තකයා.                                                                                                                                                                                  |
| Like in real life | Like an interpreter who also checks who’s allowed in.                                                                                                                                                                                      | ඇතුළට එන්න අවසර තියෙන්නේ කාටද කියලත් check කරන පරිවර්තකයෙක් වගේ.                                                                                                                                                              |
| What it does      | Answers “may I?” questions; Translates both ways                                                                                                                                                                                           | “පුළුවන්ද?” ප්‍රශ්න වලට උත්තර දෙනවා; දෙපැත්තටම translate කරනවා                                                                                                                                                              |
| Talks to          | Shop web app; Orders service                                                                                                                                                                                                               | Shop web app; Orders service                                                                                                                                                                                         |
| Technical summary | Answers CORS preflights and translates gRPC-Web ↔ gRPC (trailers into the body, text mode).                                                                                                                                                | CORS preflights වලට උත්තර දෙනවා, gRPC-Web ↔ gRPC translate කරනවා (trailers body එකට, text mode).                                                                                                                      |
| How it works      | The CORS filter answers OPTIONS and adds the allow and expose headers; the gRPC-Web filter turns application/grpc-web requests into gRPC over HTTP/2 to the service, and packs the trailers into a last body frame (0x80) on the way back. | CORS filter එක OPTIONS වලට උත්තර දීලා allow සහ expose headers එකතු කරනවා; gRPC-Web filter එක application/grpc-web requests service එකට HTTP/2 හරහා gRPC කරනවා, ආපහු එනකොට trailers ටික අන්තිම body frame එකකට (0x80) දානවා. |
| Responsibilities  | Answer preflights; Translate gRPC-Web to gRPC and back; Decode and encode text mode (base64)                                                                                                                                               | Preflights වලට උත්තර දෙන්න; gRPC-Web gRPC කරන්න, ආපහු gRPC-Web කරන්න; Text mode (base64) decode, encode කරන්න                                                                                                              |
| Inputs            | gRPC-Web requests from browsers; gRPC responses                                                                                                                                                                                            | Browsers වලින් gRPC-Web requests; gRPC responses                                                                                                                                                                       |
| Outputs           | gRPC requests over HTTP/2; gRPC-Web responses                                                                                                                                                                                              | HTTP/2 හරහා gRPC requests; gRPC-Web responses                                                                                                                                                                        |
| Examples          | trailers → last body frame; preflight · x-grpc-web allowed                                                                                                                                                                                 | trailers → අන්තිම body frame; preflight · x-grpc-web අවසරයි                                                                                                                                                             |
| Advantages        | Services stay pure gRPC; One place for CORS                                                                                                                                                                                                | Services පිරිසිදු gRPC විදිහටම තියෙනවා; CORS වලට එක තැනක්                                                                                                                                                                    |
| Limitations       | One more hop to run and watch; Must expose grpc-status and grpc-message                                                                                                                                                                    | Run කරන්නයි බලාගන්නයි තව hop එකක්; grpc-status සහ grpc-message expose කරන්නම ඕනේ                                                                                                                                           |
| Technologies      | Envoy (gRPC-Web filter), In-process: ASP.NET Core, Connect for Node, connect-go                                                                                                                                                            |                                                                                                                                                                                                                      |

### Orders service (orders)

|                   | English                                                                                                                                                                                | සිංහල                                                                                                                                                                                           |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                                        | Backend service                                                                                                                                                                                |
| Simple summary    | The kitchen that knows every order.                                                                                                                                                    | හැම order එකක්ම දන්න කුස්සිය.                                                                                                                                                                       |
| Like in real life | Like a kitchen that only takes orders in its own shorthand.                                                                                                                            | ඒකේම කෙටි ක්‍රමයෙන් විතරක් orders ගන්න කුස්සියක් වගේ.                                                                                                                                                    |
| What it does      | Finds orders; Sends updates when an order moves                                                                                                                                        | Orders හොයනවා; Order එකක් හෙල්ලෙනකොට updates යවනවා                                                                                                                                               |
| Talks to          | Envoy proxy; Shop mobile app; Payments service; shop.proto                                                                                                                             | Envoy proxy; Shop mobile app; Payments service; shop.proto                                                                                                                                     |
| Technical summary | A gRPC server: GetOrder (unary) and WatchOrder (server streaming); honours deadlines and passes them on.                                                                               | gRPC server එකක්: GetOrder (unary) සහ WatchOrder (server streaming); deadlines වලට ගරු කරලා ඒවා ඉස්සරහට දෙනවා.                                                                                    |
| How it works      | It implements the server interface generated from shop.proto, serves gRPC over HTTP/2, cancels work when a call’s deadline passes and passes the time left on to the Payments service. | shop.proto එකෙන් generate කරපු server interface එක implement කරලා, HTTP/2 හරහා gRPC serve කරනවා, call එකක deadline එක පැනලා ගියාම වැඩේ cancel කරනවා, ඉතුරු වෙලාව Payments service එකට ඉස්සරහට දෙනවා. |
| Responsibilities  | Implement OrderService; Stop work when a call is cancelled; Pass deadlines on                                                                                                          | OrderService implement කරන්න; Call එකක් cancel වුණාම වැඩේ නවත්තන්න; Deadlines ඉස්සරහට දෙන්න                                                                                                           |
| Inputs            | gRPC requests from the proxy and the mobile app                                                                                                                                        | Proxy එකෙනුයි mobile app එකෙනුයි gRPC requests                                                                                                                                                     |
| Outputs           | Orders and order updates; Calls to the Payments service                                                                                                                                | Orders සහ order updates; Payments service එකට calls                                                                                                                                            |
| Examples          | 23 bytes · as JSON 68; cancelled · deadline passed                                                                                                                                     | bytes 23 · JSON නම් 68; cancel කළා · deadline ඉවරයි                                                                                                                                              |
| Advantages        | Small, typed messages; Streams and deadlines built in                                                                                                                                  | පොඩි, typed messages; Streams සහ deadlines ඇතුළෙම තියෙනවා                                                                                                                                         |
| Limitations       | Browsers can’t call it directly; Must never reuse a field number                                                                                                                       | Browsers වලට ඒක කෙලින්ම call කරන්න බැහැ; Field number එකක් කවදාවත් ආයෙ පාවිච්චි කරන්න බැහැ                                                                                                              |
| Technologies      | grpc-go, grpc-java, grpc-dotnet, connect-go                                                                                                                                            |                                                                                                                                                                                                |

### Payments service (payments)

|                   | English                                                                                                                                          | සිංහල                                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Backend service                                                                                                                                  | Backend service                                                                                                                                        |
| Simple summary    | The cashier the kitchen asks about payments.                                                                                                     | Payments ගැන කුස්සිය අහන cashier.                                                                                                                         |
| Like in real life | Like a cashier the kitchen phones on a line that stays open.                                                                                     | කුස්සිය open කරලා තියෙන line එකකින් call කරන cashier කෙනෙක් වගේ.                                                                                              |
| What it does      | Says whether an order is paid                                                                                                                    | Order එකක් ගෙවලද කියලා කියනවා                                                                                                                             |
| Talks to          | Orders service; shop.proto                                                                                                                       | Orders service; shop.proto                                                                                                                             |
| Technical summary | A gRPC server the Orders service calls over a long-lived HTTP/2 connection.                                                                      | Orders service එක ගොඩ කාලයක් තියෙන HTTP/2 connection එකක් හරහා call කරන gRPC server එකක්.                                                                  |
| How it works      | It serves PaymentService from the same contract; many calls share one connection as HTTP/2 streams, each with the deadline the caller passed on. | එකම contract එකෙන් PaymentService serve කරනවා; calls ගොඩක් HTTP/2 streams විදිහට එක connection එක share කරනවා, හැම එකක්ම caller ඉස්සරහට දුන්න deadline එක එක්ක. |
| Responsibilities  | Implement PaymentService; Respect the deadline it’s given                                                                                        | PaymentService implement කරන්න; දුන්න deadline එකට ගරු කරන්න                                                                                                |
| Inputs            | gRPC calls from the Orders service                                                                                                               | Orders service එකෙන් gRPC calls                                                                                                                         |
| Outputs           | Payments                                                                                                                                         | Payments                                                                                                                                               |
| Examples          | deadline passed on · 420 ms left                                                                                                                 | deadline දුන්නා · 420 ms ඉතුරුයි                                                                                                                            |
| Advantages        | No proxy needed between services; Many calls on one connection                                                                                   | Services අතර proxy එකක් ඕනේ නැහැ; එක connection එකක calls ගොඩක්                                                                                          |
| Limitations       | Long-lived connections need request-level (L7) load balancing                                                                                    | ගොඩ කාලයක් තියෙන connections වලට request-level (L7) load balancing ඕනේ                                                                                   |
| Technologies      | grpc-go, grpc-java                                                                                                                               |                                                                                                                                                        |

## Words to know

| Term                    | English                                                                                           | සිංහල                                                                                           |
| ----------------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Protocol Buffers        | Google’s language for describing messages, and the small binary format they’re sent in.           | Messages විස්තර කරන්න Google හදපු භාෂාව, ඒවා යවන පොඩි binary format එකත් එක්ක.                        |
| Field number            | The number that identifies a field on the wire; it must never change or be reused.                | Wire එකේ field එකක් අඳුරගන්න number එක; ඒක කවදාවත් වෙනස් කරන්නවත් ආයෙ පාවිච්චි කරන්නවත් බැහැ.              |
| Code generation         | Writing clients, servers and message types automatically from the contract.                       | Contract එකෙන් clients, servers සහ message types automatic ලියන එක.                              |
| Length-prefixed message | A message sent after 5 bytes: a “compressed?” flag and its length.                                | Bytes 5කට පස්සේ යවන message එකක්: “compressed ද?” flag එකයි ඒකේ length එකයි.                       |
| Trailers                | Headers sent after the body; gRPC puts its status there.                                          | Body එකට පස්සේ යවන headers; gRPC ඒකේ status එක දාන්නේ එතන.                                       |
| grpc-status             | The call’s result code, such as 0 (OK) or 5 (NOT_FOUND), separate from HTTP’s.                    | Call එකේ ප්‍රතිඵල code එක, 0 (OK) හරි 5 (NOT_FOUND) හරි වගේ, HTTP එකේ එකෙන් වෙනම.                   |
| gRPC-Web                | A variant of gRPC that browsers can use: any HTTP version, trailers in the body.                  | Browsers වලට පාවිච්චි කරන්න පුළුවන් gRPC වර්ගයක්: ඕනම HTTP version එකක්, trailers body එකේ.              |
| Proxy                   | A server in between that passes calls on, here translating gRPC-Web to gRPC.                      | Calls ඉස්සරහට යවන මැද server එකක්, මෙතන gRPC-Web gRPC කරනවා.                                     |
| Trailers frame          | gRPC-Web’s last message, marked by a first byte of 0x80, carrying the trailers.                   | පළවෙනි byte එක 0x80 වෙන, trailers ගෙනියන gRPC-Web එකේ අන්තිම message එක.                           |
| CORS preflight          | An OPTIONS request the browser sends to ask whether a cross-origin call is allowed.               | Cross-origin call එකකට අවසර තියෙනවද කියලා අහන්න browser එක යවන OPTIONS request එකක්.               |
| Exposed headers         | Response headers that cross-origin JavaScript is allowed to read.                                 | Cross-origin JavaScript වලට කියවන්න අවසර තියෙන response headers.                                  |
| Status code             | One of gRPC’s 17 result codes, from 0 OK to 16 UNAUTHENTICATED.                                   | gRPC එකේ ප්‍රතිඵල codes 17න් එකක්, 0 OK ඉඳන් 16 UNAUTHENTICATED දක්වා.                               |
| Deadline                | The time by which a call must finish; after it, the call fails and is cancelled.                  | Call එකක් ඉවර වෙන්න ඕනේ වෙලාව; ඊට පස්සේ call එක fail වෙලා cancel වෙනවා.                           |
| Server streaming        | One request, then many messages back in one response.                                             | එක request එකක්, ඊට පස්සේ එක response එකක messages ගොඩක් ආපහු.                                     |
| Deadline propagation    | Passing the time left on to the next service as a timeout.                                        | ඉතුරු වෙලාව timeout එකක් විදිහට ඊළඟ service එකට ඉස්සරහට දෙන එක.                                      |
| Multiplexing            | Many calls at once on one HTTP/2 connection, each as its own stream.                              | එක HTTP/2 connection එකක එකවර calls ගොඩක්, හැම එකක්ම තමන්ගේම stream එකක් විදිහට.                     |
| Typed client            | Client code generated from the contract, so the compiler checks every call.                       | Contract එකෙන් generate කරපු client code, ඒ නිසා compiler එක හැම call එකක්ම check කරනවා.           |
| Connect protocol        | A protocol for the same .proto services with plain JSON over HTTP/1.1 and real HTTP status codes. | එකම .proto services වලට HTTP/1.1 හරහා සාමාන්‍ය JSON සහ ඇත්ත HTTP status codes තියෙන protocol එකක්. |

## Message captions

| Message               | English                                      | සිංහල                                              |
| --------------------- | -------------------------------------------- | ------------------------------------------------- |
| get-order-grpc        | GetOrder(1042) over gRPC                     | gRPC හරහා GetOrder(1042)                          |
| order-grpc            | Order 1042: 23 bytes of protobuf             | Order 1042: protobuf bytes 23ක්                    |
| trailers-grpc         | The trailers: grpc-status 0                  | Trailers: grpc-status 0                           |
| get-order-web         | GetOrder(1042) as gRPC-Web                   | gRPC-Web විදිහට GetOrder(1042)                      |
| order-web             | Order 1042, with the trailers in the body    | Order 1042, trailers body එකේ                     |
| preflight             | Preflight: may I send this?                  | Preflight: මට මේක යවන්න පුළුවන්ද?                     |
| preflight-ok          | Preflight answer: allowed                    | Preflight උත්තරය: අවසරයි                            |
| get-order-cors        | GetOrder(1042) from shop.example             | shop.example එකේ ඉඳන් GetOrder(1042)               |
| order-cors            | Order 1042, grpc-status exposed              | Order 1042, grpc-status expose කරලා               |
| get-9999-web          | GetOrder(9999) as gRPC-Web                   | gRPC-Web විදිහට GetOrder(9999)                      |
| get-9999-grpc         | GetOrder(9999) over gRPC                     | gRPC හරහා GetOrder(9999)                          |
| not-found-grpc        | HTTP 200, grpc-status 5: not found           | HTTP 200, grpc-status 5: හම්බුනේ නැහැ               |
| not-found-web         | HTTP 200, grpc-status 5: not found           | HTTP 200, grpc-status 5: හම්බුනේ නැහැ               |
| get-deadline-web      | GetOrder(1042) with a 500 ms deadline        | 500 ms deadline එකක් එක්ක GetOrder(1042)            |
| get-deadline-grpc     | GetOrder(1042), grpc-timeout 500m            | GetOrder(1042), grpc-timeout 500m                 |
| watch-order-web       | WatchOrder(1042) in text mode                | Text mode එකෙන් WatchOrder(1042)                   |
| watch-order-grpc      | WatchOrder(1042) over gRPC                   | gRPC හරහා WatchOrder(1042)                        |
| update-shipped        | Update: SHIPPED                              | Update: SHIPPED                                   |
| update-delivered      | Update: DELIVERED                            | Update: DELIVERED                                 |
| update-shipped-text   | Update: SHIPPED, base64                      | Update: SHIPPED, base64                           |
| update-delivered-text | Update: DELIVERED, base64                    | Update: DELIVERED, base64                         |
| stream-end-text       | The trailers: end of the stream              | Trailers: stream එකේ අවසානය                       |
| get-order-500         | GetOrder(1042), grpc-timeout 500m            | GetOrder(1042), grpc-timeout 500m                 |
| get-payment           | GetPayment(1042), grpc-timeout 420m          | GetPayment(1042), grpc-timeout 420m               |
| payment               | The payment for order 1042                   | Order 1042 එකේ payment එක                         |
| stream-3              | GetPayment on stream 3                       | Stream 3 එකේ GetPayment                           |
| stream-5              | GetPayment on stream 5                       | Stream 5 එකේ GetPayment                           |
| stream-7              | GetPayment on stream 7                       | Stream 7 එකේ GetPayment                           |
| preflight-direct      | Preflight, straight to the Orders service    | Preflight, කෙලින්ම Orders service එකට               |
| preflight-blocked     | No CORS headers: the browser blocks the call | CORS headers නැහැ: browser එක call එක block කරනවා |
| get-1043              | GetOrder(1043) from an old app               | පරණ app එකකින් GetOrder(1043)                       |
| order-1043-field-3    | Order 1043: coupon in field 3                | Order 1043: coupon එක field 3 වල                  |
| order-1043-field-5    | Order 1043: coupon in field 5                | Order 1043: coupon එක field 5 වල                  |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge              | English                          | සිංහල                         |
| ------------------ | -------------------------------- | ---------------------------- |
| contract           | 2 services · 3 methods           | services 2 · methods 3       |
| client-generated   | client generated                 | client එක generate කළා       |
| server-generated   | server code generated            | server code generate කළා     |
| bytes              | 23 bytes · as JSON 68            | bytes 23 · JSON නම් 68        |
| trailers           | grpc-status 0 · in trailers      | grpc-status 0 · trailers වල  |
| trailers-in-body   | trailers → last body frame       | trailers → අන්තිම body frame   |
| status-from-body   | grpc-status 0 · from the body    | grpc-status 0 · body එකෙන්    |
| preflight          | preflight · x-grpc-web allowed   | preflight · x-grpc-web අවසරයි |
| status-exposed     | grpc-status exposed              | grpc-status expose කළා       |
| not-found          | HTTP 200 · grpc-status 5         | HTTP 200 · grpc-status 5     |
| deadline-exceeded  | DEADLINE_EXCEEDED · 500 ms       | DEADLINE_EXCEEDED · 500 ms   |
| cancelled          | cancelled · deadline passed      | cancel කළා · deadline ඉවරයි   |
| text-mode          | grpc-web-text · base64           | grpc-web-text · base64       |
| updates            | 2 updates · one response         | updates 2 · එක response එකක්  |
| deadline-passed-on | deadline passed on · 420 ms left | deadline දුන්නා · 420 ms ඉතුරුයි  |
| multiplexed        | 3 calls · 1 connection           | calls 3 · connection 1       |
| typed-client       | typed client · generated         | typed client · generate කළා  |
| devtools           | DevTools: binary payload         | DevTools: binary payload     |
| blocked            | blocked by CORS · never sent     | CORS block කළා · යැව්වේ නැහැ  |
| unsupported        | 415 · not application/grpc       | 415 · application/grpc නෙවෙයි |
| field-reused       | field 3 = coupon_code            | field 3 = coupon_code        |
| note-coupon        | note: SAVE10                     | note: SAVE10                 |
| reserved           | reserved 3 · coupon is 5         | reserved 3 · coupon එක 5     |
| note-empty         | note: empty                      | note: හිස්                     |
