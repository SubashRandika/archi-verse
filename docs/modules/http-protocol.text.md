# HTTP Protocol module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/http-protocol/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [http-protocol.md](http-protocol.md).

---

## Main path

## One request, one response · එක request එකක්, එක response එකක්

### 1. What’s in a request and a response · Request එකක සහ response එකක තියෙන දේ

**Watch:** The phone sends GET /products/42 across the Wi-Fi to the Shop server. The answer comes back: 200 OK, a few headers, and the page’s HTML (“200 · text/html”).

**බලන්න:** Phone එක Wi-Fi එක හරහා Shop server එකට GET /products/42 යවනවා. උත්තරේ එනවා: 200 OK, headers කිහිපයක්, සහ page එකේ HTML (“200 · text/html”).

#### Beginner

**In simple words**

You write a short letter to the shop: “Please send me the page about product 42.” The shop writes back: “Here you are!”, with a note on top saying what’s inside, and the page itself.

**Like in real life**

Ordering at a counter: you say what you want, and you get it back with a receipt.

**සරලව කිව්වොත්**

ඔයා කඩේට පොඩි ලියුමක් ලියනවා: “කරුණාකරලා product 42 ගැන page එක එවන්න.” කඩේ ආපහු ලියනවා: “මෙන්න!”, ඇතුළේ මොකක්ද කියලා උඩින් note එකක් එක්ක, page එකත් එක්ක.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Counter එකක order කරනවා: ඔයාට ඕනේ දේ කියනවා, receipt එකක් එක්ක ඒක ලැබෙනවා.

#### Advanced

**How it works**

A request is a method, a target and a version, then header fields, a blank line, and an optional body. A response is a status line (200 OK), header fields, a blank line, and the body.

The meaning (methods, status codes, headers) is defined once, in RFC 9110, and is the same in every version. HTTP/1.1, HTTP/2 and HTTP/3 only change how those messages travel. That’s why this chapter applies to all three.

**Example**

_A request and its response_

```http
GET /products/42 HTTP/1.1
Host: shop.example
Accept: text/html

HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Content-Length: 18432

<!doctype html>…
```

**මෙය වැඩ කරන හැටි**

Request එකක් කියන්නේ method එකක්, target එකක් සහ version එකක්, ඊට පස්සේ header fields, හිස් line එකක්, සහ කැමති නම් body එකක්. Response එකක් කියන්නේ status line එකක් (200 OK), header fields, හිස් line එකක්, සහ body එක.

තේරුම (methods, status codes, headers) RFC 9110 එකේ එක පාරක් define කරලා තියෙනවා, හැම version එකකටම එකයි. HTTP/1.1, HTTP/2 සහ HTTP/3 වෙනස් කරන්නේ ඒ messages යන විදිහ විතරයි. ඒ නිසා මේ පරිච්ඡේදය තුනටම අදාළයි.

**උදාහරණය**

_Request එකක් සහ ඒකේ response එක_

```http
GET /products/42 HTTP/1.1
Host: shop.example
Accept: text/html

HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Content-Length: 18432

<!doctype html>…
```

_Words to know:_ Request, Response, Header · _Message:_ 200 OK: the page’s HTML

---

### 2. Methods and status codes · Methods සහ status codes

**Watch:** Four quick exchanges: GET the product → 200; POST it to the cart → 201 Created; GET a product that doesn’t exist → 404; POST again and again → 429 (“200 · 201 · 404 · 429”).

**බලන්න:** ඉක්මන් හුවමාරු හතරක්: product එක GET → 200; cart එකට POST → 201 Created; නැති product එකක් GET → 404; ආයෙ ආයෙත් POST → 429 (“200 · 201 · 404 · 429”).

#### Beginner

**In simple words**

Your letter starts with a word that says what you want: “show me”, “add this”, “change this”, “remove this”. The shop’s answer starts with a number: 200-something means “done”, 400-something means “something’s wrong with your letter”, and 500-something means “something went wrong here at the shop”.

**Like in real life**

A traffic light for every answer.

**සරලව කිව්වොත්**

ඔයාගේ ලියුම පටන් ගන්නේ ඔයාට ඕනේ දේ කියන වචනයකින්: “පෙන්නන්න”, “මේක දාන්න”, “මේක වෙනස් කරන්න”, “මේක අයින් කරන්න”. කඩේ උත්තරේ පටන් ගන්නේ අංකයකින්: 200-ගණන් කියන්නේ “කළා”, 400-ගණන් කියන්නේ “ඔයාගේ ලියුමේ මොකක් හරි වැරදියි”, 500-ගණන් කියන්නේ “මෙතන කඩේ මොකක් හරි වැරදුණා”.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම උත්තරයකටම traffic light එකක්.

#### Advanced

**How it works**

- **Safe methods:** only read: GET, HEAD, OPTIONS, TRACE. Idempotent methods have the same effect when repeated: PUT, DELETE and the safe ones (RFC 9110). POST and PATCH are neither, which is why retrying them needs an idempotency key.
- **Status classes:** 1xx informational, 2xx success, 3xx redirection, 4xx client error, 5xx server error.
- **What a front end does:** show 404 as “not found”, never retry a 400 unchanged, wait and retry a 429 or 503 (with Retry-After), and retry a failed request automatically only if it is idempotent.

**Example**

_Four exchanges_

```
GET  /api/products/42    → 200 OK
POST /api/cart/items     → 201 Created   Location: /api/cart/items/9
GET  /api/products/999   → 404 Not Found
POST /api/cart/items ×20 → 429 Too Many Requests   Retry-After: 2
```

**මෙය වැඩ කරන හැටි**

- **Safe methods:** කියවනවා විතරයි: GET, HEAD, OPTIONS, TRACE. Idempotent methods ආයෙත් කළත් එකම බලපෑම: PUT, DELETE සහ safe ඒවා (RFC 9110). POST සහ PATCH දෙකම නෙවෙයි, ඒ නිසා ඒවා retry කරන්න idempotency key එකක් ඕනේ.
- **Status classes:** 1xx informational, 2xx සාර්ථකයි, 3xx redirection, 4xx client වැරැද්දක්, 5xx server වැරැද්දක්.
- **Front end එක කරන දේ:** 404 “හම්බුණේ නැහැ” විදිහට පෙන්නන්න, 400 එකක් වෙනස් නොකර කවදාවත් retry කරන්න එපා, 429 හෝ 503 එකකට ඉඳලා retry කරන්න (Retry-After එක්ක), fail වුණු request එකක් තනියම retry කරන්න idempotent නම් විතරයි.

**උදාහරණය**

_හුවමාරු හතරක්_

```
GET  /api/products/42    → 200 OK
POST /api/cart/items     → 201 Created   Location: /api/cart/items/9
GET  /api/products/999   → 404 Not Found
POST /api/cart/items ×20 → 429 Too Many Requests   Retry-After: 2
```

_Words to know:_ Method, Status code, Safe method, Idempotent method · _Message:_ 429 Too Many Requests

---

### 3. Headers a front end relies on · Front end එකක් රඳා පවතින headers

**Watch:** The phone asks for the product again, saying “I have version v7” (If-None-Match: "v7"). Nothing has changed, so the Shop server answers 304 Not Modified with no body, and the phone uses its saved copy (“304 · no body”).

**බලන්න:** Phone එක ආයෙත් product එක ඉල්ලනවා, “මගේ ළඟ v7 version එක තියෙනවා” කියලා (If-None-Match: "v7"). මුකුත් වෙනස් වෙලා නැහැ, ඒ නිසා Shop server එක body එකක් නැතුව 304 Not Modified උත්තර දෙනවා, phone එක save කරපු copy එක පාවිච්චි කරනවා (“304 · body එකක් නැහැ”).

#### Beginner

**In simple words**

The notes on top of the letter matter. You can say “I’d like it as a list, please”, or “I already have the copy from Tuesday, is it still the same?”. If it is, the shop just says “yes, still the same” and doesn’t send it again.

**Like in real life**

Asking “is this still the latest catalogue?” instead of taking a new one every time.

**සරලව කිව්වොත්**

ලියුමේ උඩ තියෙන notes වැදගත්. ඔයාට කියන්න පුළුවන් “කරුණාකරලා list එකක් විදිහට දෙන්න”, නැත්නම් “මගේ ළඟ අඟහරුවාදා copy එක තියෙනවා, ඒක තාම එහෙමමද?”. එහෙමම නම්, කඩේ “ඔව්, තාම එහෙමමයි” කියනවා විතරයි, ආයෙත් යවන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම පාරම අලුත් catalogue එකක් ගන්නේ නැතුව “මේක තාම අලුත්මද?” කියලා අහනවා.

#### Advanced

**How it works**

- **Accept:** says what the client wants; Content-Type says what a body is.
- **Cookies:** the server sets them with Set-Cookie, and the browser sends them back in Cookie on later requests to that site.
- **Conditional requests:** the server labels a version with an ETag. The client sends it back in If-None-Match; if it still matches, the answer is 304 Not Modified and no body travels (RFC 9110).

How long a copy may be used without asking (Cache-Control) is the Caching category’s topic.

**Example**

_A conditional request_

```http
GET /api/products/42 HTTP/1.1
Accept: application/json
If-None-Match: "v7"

HTTP/1.1 304 Not Modified
ETag: "v7"
```

**මෙය වැඩ කරන හැටි**

- **Accept:** client එකට ඕනේ මොකක්ද කියනවා; Content-Type body එකක් මොකක්ද කියනවා.
- **Cookies:** server එක Set-Cookie එකෙන් ඒවා දානවා, browser එක ඒ site එකට පස්සේ යන requests වල Cookie එකේ ඒවා ආපහු යවනවා.
- **Conditional requests:** server එක version එකකට ETag එකකින් label එකක් දානවා. Client එක ඒක If-None-Match එකේ ආපහු යවනවා; තාම ගැළපෙනවා නම්, උත්තරේ 304 Not Modified, body එකක් යන්නේ නැහැ (RFC 9110).

අහන්නේ නැතුව copy එකක් කොච්චර කල් පාවිච්චි කරන්න පුළුවන්ද (Cache-Control) කියන එක Caching category එකේ මාතෘකාව.

**උදාහරණය**

_Conditional request එකක්_

```http
GET /api/products/42 HTTP/1.1
Accept: application/json
If-None-Match: "v7"

HTTP/1.1 304 Not Modified
ETag: "v7"
```

_Words to know:_ ETag, Conditional request · _Message:_ “I have version v7. Has it changed?”

---

## Getting connected · සම්බන්ධ වෙන හැටි

### 4. A connection costs round trips · Connection එකකට round trips යනවා

**Watch:** Before the first request, the phone and server shake hands: TCP (SYN, SYN-ACK), then TLS 1.3. Only then does the request go (“2 round trips · 100 ms”). The next request uses the same open connection and starts at once (“reused · 0 extra round trips”).

**බලන්න:** පළවෙනි request එකට කලින්, phone එකයි server එකයි අත් දෙනවා: TCP (SYN, SYN-ACK), ඊට පස්සේ TLS 1.3. ඊට පස්සේ විතරයි request එක යන්නේ (“round trips 2 · 100 ms”). ඊළඟ request එක ඇරලා තියෙන එකම connection එක පාවිච්චි කරලා එවෙලේම පටන් ගන්නවා (“reused · අමතර round trips 0”).

#### Beginner

**In simple words**

Before you can talk on the phone, it has to ring, the shop has to pick up, and you both say who you are. That takes a moment. Once you’re talking, you can ask lots of things without ringing again.

**Like in real life**

A phone call: dialling takes time, the questions after that don’t.

**සරලව කිව්වොත්**

Phone එකෙන් කතා කරන්න කලින්, ඒක ring වෙන්න ඕනේ, කඩේ ගන්න ඕනේ, දෙන්නම කවුද කියලා කියන්න ඕනේ. ඒකට ටික වෙලාවක් යනවා. කතා කරන්න පටන් ගත්තම, ආයෙත් ring නොකර ගොඩක් දේවල් අහන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Phone call එකක්: dial කරන්න වෙලාව යනවා, ඊට පස්සේ ප්‍රශ්න වලට එහෙම නැහැ.

#### Advanced

**How it works**

A new HTTPS connection over TCP needs, after the DNS lookup:

- **The TCP handshake:** SYN, SYN-ACK, ACK: one round trip before the client can send (the ACK can go with the first data).
- **The TLS 1.3 handshake:** one more round trip (RFC 8446).

So about two round trips pass before the request even leaves. HTTP/1.1 keeps connections open by default (persistent connections, RFC 9112), so later requests skip both handshakes. Idle connections are closed after a while.

**Example**

_Illustrative, 50 ms per round trip_

```
0 ms     SYN →                     ← SYN-ACK                50 ms
50 ms    TLS ClientHello →         ← ServerHello…Finished   100 ms
100 ms   GET /products/42 →        ← 200 OK                 150 ms
150 ms   GET /app.css (same connection) → ← 200 OK           200 ms
```

**මෙය වැඩ කරන හැටි**

TCP උඩ අලුත් HTTPS connection එකකට, DNS lookup එකට පස්සේ ඕනේ:

- **TCP handshake එක:** SYN, SYN-ACK, ACK: client එකට යවන්න කලින් එක round trip එකක් (ACK එක පළවෙනි data එක්කම යන්න පුළුවන්).
- **TLS 1.3 handshake එක:** තව එක round trip එකක් (RFC 8446).

ඉතින් request එක යන්නත් කලින් round trips දෙකක් විතර යනවා. HTTP/1.1 default විදිහට connections ඇරලා තියාගන්නවා (persistent connections, RFC 9112), ඒ නිසා පස්සේ එන requests handshakes දෙකම පනිනවා. නිකන් තියෙන connections ටික වෙලාවකට පස්සේ වහනවා.

**උදාහරණය**

_උදාහරණයක්, round trip එකකට 50 ms_

```
0 ms     SYN →                     ← SYN-ACK                50 ms
50 ms    TLS ClientHello →         ← ServerHello…Finished   100 ms
100 ms   GET /products/42 →        ← 200 OK                 150 ms
150 ms   GET /app.css (same connection) → ← 200 OK           200 ms
```

_Words to know:_ Round trip, TCP handshake, TLS handshake, Persistent connection · _Message:_ TLS ServerHello: two round trips

---

### 5. HTTP/1.1: one request at a time · HTTP/1.1: එක පාරකට එක request එකයි

**Watch:** The page needs 10 files. Each HTTP/1.1 connection carries one request and waits for its answer, so the browser opens more (“connections × 3 · up to 6”). The big hero image holds up connection 1 while the others carry on, and the rest wait their turn (“waiting × 5”).

**බලන්න:** Page එකට files 10 ක් ඕනේ. හැම HTTP/1.1 connection එකක්ම එක request එකක් ගෙනිහිල්ලා ඒකේ උත්තරේ එනකම් ඉන්නවා, ඒ නිසා browser එක තව අරිනවා (“connections × 3 · 6 දක්වා”). ලොකු hero image එක connection 1 හිර කරනවා, අනිත් ඒවා දිගටම යනවා, ඉතුරු ඒවා තමන්ගේ වාරේ එනකම් ඉන්නවා (“ඉන්නවා × 5”).

#### Beginner

**In simple words**

On each phone line, you can only ask one question and must wait for the answer before asking the next. To go faster, you ring the shop on several phones at once. But if one answer takes ages, the questions behind it on that phone have to wait.

**Like in real life**

A shop with a few tills; a slow customer holds up their whole queue.

**සරලව කිව්වොත්**

හැම phone line එකකම, ඔයාට එක ප්‍රශ්නයක් විතරයි අහන්න පුළුවන්, ඊළඟ එක අහන්න කලින් උත්තරේ එනකම් ඉන්න ඕනේ. ඉක්මන් වෙන්න, ඔයා phones කිහිපයකින් එකපාරටම කඩේට call කරනවා. ඒත් එක උත්තරයකට ගොඩක් වෙලා ගියොත්, ඒ phone එකේ ඒකට පිටිපස්සේ තියෙන ප්‍රශ්න ඉන්න ඕනේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Tills කිහිපයක් තියෙන කඩයක්; හෙමින් යන customer කෙනෙක් එයාගේ මුළු පෝලිමම හිර කරනවා.

#### Advanced

**How it works**

HTTP/1.1 sends one request per connection and waits for its response. Pipelining (sending more requests without waiting) exists, but responses must come back in order, so a slow one blocks the rest (head-of-line blocking); modern browsers don’t turn it on (MDN).

So browsers open several connections per host. RFC 9112 doesn’t set a number; browsers settled on 6 (MDN). Each new one pays the handshakes again, and the connections compete with each other on the network.

- **Domain sharding:** spreading files over img1.shop.example, img2.… for more connections.
- **Bundling:** everything into a few big files.
- **Sprites and inlining:** fewer, bigger requests.

These old workarounds all exist to make fewer requests or get more connections. Under HTTP/2, MDN calls domain sharding deprecated and even harmful.

**Example**

_Three connections, one request at a time_

```
conn 1: index.html → app.css → hero.jpg (big, slow) ……… → (waiting)
conn 2: app.js → vendor.js → photo-1.jpg
conn 3: photo-2.jpg → photo-3.jpg → /api/products/42
```

**මෙය වැඩ කරන හැටි**

HTTP/1.1 connection එකකට එක request එකක් යවලා ඒකේ response එක එනකම් ඉන්නවා. Pipelining (ඉන්නේ නැතුව තව requests යවන එක) තියෙනවා, ඒත් responses පිළිවෙළට එන්න ඕනේ, ඒ නිසා හෙමින් එකක් අනිත් ඒවා හිර කරනවා (head-of-line blocking); නූතන browsers ඒක on කරන්නේ නැහැ (MDN).

ඉතින් browsers host එකකට connections කිහිපයක් අරිනවා. RFC 9112 අංකයක් දාන්නේ නැහැ; browsers 6 ට එකඟ වුණා (MDN). හැම අලුත් එකක්ම ආයෙත් handshakes ගෙවනවා, connections network එකේ එකිනෙකා එක්ක තරඟ කරනවා.

- **Domain sharding:** connections වැඩියෙන් ගන්න files img1.shop.example, img2.… වලට බෙදනවා.
- **Bundling:** හැමදේම ලොකු files කිහිපයකට.
- **Sprites සහ inlining:** අඩු, ලොකු requests.

මේ පරණ workarounds ඔක්කොම තියෙන්නේ requests අඩු කරන්න හෝ connections වැඩියෙන් ගන්න. HTTP/2 යටතේ MDN domain sharding deprecated, හානිකරත් කියලා කියනවා.

**උදාහරණය**

_Connections තුනක්, එක පාරකට එක request එකයි_

```
conn 1: index.html → app.css → hero.jpg (big, slow) ……… → (waiting)
conn 2: app.js → vendor.js → photo-1.jpg
conn 3: photo-2.jpg → photo-3.jpg → /api/products/42
```

_Words to know:_ Head-of-line blocking, Pipelining, Domain sharding · _Message:_ The hero image, slowly

---

## Newer versions · අලුත් versions

### 6. HTTP/2: many streams, one connection · HTTP/2: එක connection එකක streams ගොඩක්

**Watch:** The same page over HTTP/2: one wire. All 10 requests go out at once as separate streams, and their responses come back mixed together, each piece labelled with its stream (“1 connection · streams × 10”).

**බලන්න:** එකම page එක HTTP/2 උඩ: එක wire එකයි. Requests 10 ම වෙනම streams විදිහට එකපාරටම යනවා, ඒවගේ responses එකට මිශ්‍ර වෙලා ආපහු එනවා, හැම කෑල්ලකම ඒකේ stream එකේ label එක තියෙනවා (“connection 1 · streams × 10”).

#### Beginner

**In simple words**

Now you need only one phone line. You ask all your questions at once, and the shop answers them all at once, in little pieces, each one labelled with which question it belongs to.

**Like in real life**

One delivery van carrying everyone’s parcels, each with its own label.

**සරලව කිව්වොත්**

දැන් ඔයාට ඕනේ එක phone line එකයි. ඔයාගේ ප්‍රශ්න ඔක්කොම එකපාරටම අහනවා, කඩේ ඒ ඔක්කොටම එකපාරටම උත්තර දෙනවා, පොඩි කෑලි විදිහට, හැම එකකම ඒක අයිති ප්‍රශ්නේ label එකක් එක්ක.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැමෝගෙම parcels ගෙනියන එක delivery van එකක්, හැම එකකම තමන්ගෙම label එකක්.

#### Advanced

**How it works**

HTTP/2 keeps HTTP’s meaning but changes how it travels: binary frames, each belonging to a stream (one request and its response), interleaved on one connection.

- **Multiplexing:** many requests in flight at once, no need for extra connections.
- **Header compression (HPACK):** repeated headers such as cookies cost a few bytes.
- **Prioritization:** the client can say what matters most.

One connection means one set of handshakes. But it still runs on TCP, and RFC 9113 says it plainly: “TCP head-of-line blocking is not addressed”. TCP delivers bytes in order, so one lost packet holds up every stream (see the scenario).

**Example**

_Frames on one connection_

```
→ HEADERS stream 1 (GET /products/42)   → HEADERS stream 3 (GET /app.css) …
← DATA stream 3   ← DATA stream 1   ← DATA stream 5   ← DATA stream 1 …
```

**මෙය වැඩ කරන හැටි**

HTTP/2 HTTP ගේ තේරුම තියාගෙන ඒක යන විදිහ වෙනස් කරනවා: binary frames, හැම එකක්ම stream එකකට (එක request එකක් සහ ඒකේ response එක) අයිතියි, එක connection එකක එකට මිශ්‍ර වෙලා.

- **Multiplexing:** requests ගොඩක් එකපාරටම යනවා, අමතර connections ඕනේ නැහැ.
- **Header compression (HPACK):** cookies වගේ නැවත නැවත එන headers වලට bytes කිහිපයයි.
- **Prioritization:** client එකට වැදගත්ම දේ කියන්න පුළුවන්.

එක connection එකක් කියන්නේ එක handshakes set එකක්. ඒත් ඒක තාම TCP උඩ යන්නේ, RFC 9113 ඒක පැහැදිලිව කියනවා: “TCP head-of-line blocking is not addressed”. TCP bytes පිළිවෙළට දෙනවා, ඒ නිසා එක නැති වුණු packet එකක් හැම stream එකක්ම හිර කරනවා (scenario එක බලන්න).

**උදාහරණය**

_එක connection එකක frames_

```
→ HEADERS stream 1 (GET /products/42)   → HEADERS stream 3 (GET /app.css) …
← DATA stream 3   ← DATA stream 1   ← DATA stream 5   ← DATA stream 1 …
```

_Words to know:_ Multiplexing, Stream, Header compression · _Message:_ A piece of a response as a DATA frame

---

### 7. HTTP/3 over QUIC · QUIC උඩ HTTP/3

**Watch:** An HTTP/2 response tells the browser “HTTP/3 is here too” (alt-svc: h3=":443"). The next connection uses QUIC: one combined handshake (“QUIC · 1 round trip”), then the streams flow as before.

**බලන්න:** HTTP/2 response එකක් browser එකට කියනවා “HTTP/3 ත් තියෙනවා” කියලා (alt-svc: h3=":443"). ඊළඟ connection එක QUIC පාවිච්චි කරනවා: එකට කරන එක handshake එකක් (“QUIC · round trip 1”), ඊට පස්සේ කලින් වගේම streams යනවා.

#### Beginner

**In simple words**

A newer kind of phone line. Ringing and saying who you are happen together, so you start talking sooner. And if one answer gets lost on the way, only that one is asked again; the others don’t have to wait.

**Like in real life**

Parcels in separate boxes: if one box is late, you can still open the others.

**සරලව කිව්වොත්**

අලුත් වර්ගයක phone line එකක්. Ring වෙන එකයි කවුද කියලා කියන එකයි එකට වෙනවා, ඒ නිසා ඉක්මනින් කතා කරන්න පටන් ගන්නවා. එක උත්තරයක් අතරමඟදී නැති වුණොත්, ආයෙත් අහන්නේ ඒක විතරයි; අනිත් ඒවාට ඉන්න ඕනේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

වෙනම පෙට්ටිවල parcels: එක පෙට්ටියක් පරක්කු වුණත්, අනිත් ඒවා අරින්න පුළුවන්.

#### Advanced

**How it works**

HTTP/3 keeps the same meaning and maps it onto QUIC, a transport that runs over UDP:

- **TLS 1.3 is built in:** the QUIC handshake carries the TLS one, so setup takes one round trip; with 0-RTT, a repeat visit can send its first request at once (RFC 9000). 0-RTT data can be replayed (RFC 8446), so it’s only for safe requests.
- **Streams are independent:** QUIC recovers lost data per stream, so a lost packet only stalls its own stream (RFC 9114). Headers use QPACK instead of HPACK.
- **Connection IDs:** let a connection survive a change of address, such as moving to another network (RFC 9000; see the scenario).

How a browser finds it: an Alt-Svc header or HTTP/2 frame, or a DNS HTTPS record listing h3 (RFC 9460). If UDP is blocked, clients fall back to TCP (RFC 9114).

**Example**

_Finding and using HTTP/3_

```
HTTP/2 response:   alt-svc: h3=":443"
next connection:   QUIC Initial (with TLS ClientHello) → ← Handshake → requests
repeat visit:      0-RTT: GET /products/42 in the very first flight
```

**මෙය වැඩ කරන හැටි**

HTTP/3 එකම තේරුම තියාගෙන ඒක UDP උඩ යන transport එකක් වෙන QUIC එකට map කරනවා:

- **TLS 1.3 ඇතුළෙම තියෙනවා:** QUIC handshake එක TLS එකත් ගෙනියනවා, ඒ නිසා setup එකට එක round trip එකයි; 0-RTT එක්ක, ආයෙත් යන visit එකකට පළවෙනි request එක එවෙලේම යවන්න පුළුවන් (RFC 9000). 0-RTT data replay කරන්න පුළුවන් (RFC 8446), ඒ නිසා ඒක safe requests වලට විතරයි.
- **Streams ස්වාධීනයි:** QUIC නැති වුණු data stream එකෙන් stream එකට ආපහු ගන්නවා, ඒ නිසා නැති වුණු packet එකක් හිර කරන්නේ ඒකේම stream එක විතරයි (RFC 9114). Headers HPACK වෙනුවට QPACK පාවිච්චි කරනවා.
- **Connection IDs:** address එක වෙනස් වුණත් connection එකක් දිගටම යන්න ඉඩ දෙනවා, වෙන network එකකට මාරු වෙනකොට වගේ (RFC 9000; scenario එක බලන්න).

Browser එක ඒක හොයාගන්න හැටි: Alt-Svc header එකක් හෝ HTTP/2 frame එකක්, නැත්නම් h3 තියෙන DNS HTTPS record එකක් (RFC 9460). UDP block කරලා නම්, clients TCP වලට fall back වෙනවා (RFC 9114).

**උදාහරණය**

_HTTP/3 හොයාගෙන පාවිච්චි කරනවා_

```
HTTP/2 response:   alt-svc: h3=":443"
next connection:   QUIC Initial (with TLS ClientHello) → ← Handshake → requests
repeat visit:      0-RTT: GET /products/42 in the very first flight
```

_Words to know:_ QUIC, 0-RTT, Alt-Svc, Connection ID · _Message:_ QUIC handshake done: one round trip

---

### 8. The front end’s side · Front end එකේ පැත්ත

**Watch:** The page loads over HTTP/3. The hero image is marked important (fetchpriority="high") and arrives first; the rest follow on the same connection (“hero first · h3”).

**බලන්න:** Page එක HTTP/3 උඩ load වෙනවා. Hero image එක වැදගත් කියලා mark කරලා (fetchpriority="high") මුලින්ම එනවා; ඉතුරු ඒවා එකම connection එකේ පස්සෙන් එනවා (“hero මුලින් · h3”).

#### Beginner

**In simple words**

Now that one line can carry everything, you don’t need tricks to get more lines. You just say which thing you want first, and you get ready to call the other shops you’ll need.

**Like in real life**

Telling the waiter “the soup first, please”.

**සරලව කිව්වොත්**

දැන් එක line එකකට හැමදේම ගෙනියන්න පුළුවන් නිසා, තව lines ගන්න tricks ඕනේ නැහැ. ඔයාට මුලින්ම ඕනේ මොකක්ද කියලා කියනවා විතරයි, ඔයාට ඕනේ වෙන අනිත් කඩවලට call කරන්න ලෑස්ති වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Waiter ට “මුලින්ම සුප් එක, කරුණාකරලා” කියනවා.

#### Advanced

**How it works**

- **Check the protocol:** the Network panel’s Protocol column shows h2 or h3.
- **Undo old HTTP/1.1 workarounds:** use one origin (no sharding); prefer smaller, route-based bundles over one giant file; sprites and inlining rarely pay off.
- **Warm up other origins:** \<link rel="preconnect"> does the DNS, TCP and TLS work early, for the few most critical third-party origins only; dns-prefetch for the rest (MDN).
- **Say what matters:** fetchpriority="high" on the image that is the page’s largest element.
- **Expect fallbacks:** some networks block UDP; the page still works over HTTP/2.

**Example**

_Preconnect and priority_

```
<link rel="preconnect" href="https://images.cdn.example" />
<img src="/hero.jpg" fetchpriority="high" alt="Product 42" />
```

**මෙය වැඩ කරන හැටි**

- **Protocol එක බලන්න:** Network panel එකේ Protocol column එක h2 හෝ h3 පෙන්නනවා.
- **පරණ HTTP/1.1 workarounds අයින් කරන්න:** එක origin එකක් පාවිච්චි කරන්න (sharding නැහැ); එක ලොකු file එකකට වඩා පොඩි, route අනුව bundles; sprites සහ inlining වලින් වැඩක් වෙන්නේ කලාතුරකින්.
- **වෙන origins කලින්ම ලෑස්ති කරන්න:** \<link rel="preconnect"> DNS, TCP සහ TLS වැඩ කලින්ම කරනවා, වැදගත්ම third-party origins කිහිපයට විතරක්; අනිත් ඒවාට dns-prefetch (MDN).
- **වැදගත් දේ කියන්න:** page එකේ ලොකුම element එක වෙන image එකට fetchpriority="high".
- **Fallbacks බලාපොරොත්තු වෙන්න:** සමහර networks UDP block කරනවා; page එක තාම HTTP/2 උඩ වැඩ කරනවා.

**උදාහරණය**

_Preconnect සහ priority_

```
<link rel="preconnect" href="https://images.cdn.example" />
<img src="/hero.jpg" fetchpriority="high" alt="Product 42" />
```

_Words to know:_ Preconnect, fetchpriority · _Message:_ The hero image, first

---

## Scenarios

## Scenario: One lost packet · එක packet එකක් නැති වෙනවා

One packet is lost on the Wi-Fi. On HTTP/2 every stream waits for it; on HTTP/3 only its own stream does.

Wi-Fi එකේදී එක packet එකක් නැති වෙනවා. HTTP/2 වලදී හැම stream එකක්ම ඒක එනකම් ඉන්නවා; HTTP/3 වලදී ඉන්නේ ඒකේම stream එක විතරයි.

### 1. On HTTP/2, every stream waits · HTTP/2 වලදී, හැම stream එකක්ම ඉන්නවා

**Watch:** Four responses are on their way on one HTTP/2 connection. One packet is lost on the Wi-Fi. TCP holds back everything after it until it is sent again, so all four streams stall (“stalled × 4”), even the three whose data arrived.

**බලන්න:** Responses හතරක් එක HTTP/2 connection එකක එනවා. Wi-Fi එකේදී එක packet එකක් නැති වෙනවා. TCP ඒක ආයෙත් යවනකම් ඒකට පස්සේ තියෙන හැමදේම නවත්තනවා, ඒ නිසා streams හතරම හිර වෙනවා (“හිරවෙලා × 4”), data ආපු තුනත් එක්ක.

#### Beginner

**In simple words**

One van carries all the parcels in a line. One parcel falls off, and nobody may unload anything until it’s been fetched again.

**Like in real life**

A queue where everyone waits for one person’s lost ticket.

**සරලව කිව්වොත්**

එක van එකක් parcels ඔක්කොම පෝලිමට ගෙනියනවා. එක parcel එකක් වැටෙනවා, ඒක ආයෙත් ගේනකම් කාටවත් මුකුත් බාන්න බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක කෙනෙක්ගේ නැති වුණු ticket එකට හැමෝම ඉන්න පෝලිමක්.

#### Advanced

**How it works**

TCP delivers bytes in order. HTTP/2’s streams are invisible to it, so “a lost or reordered packet causes all active transactions to experience a stall” (RFC 9114).

**Example**

_Four streams, one loss_

```
stream 3 ✓ arrived · held     stream 7 ✗ lost
stream 5 ✓ arrived · held     stream 9 ✓ arrived · held
→ TCP hands nothing over until stream 7's packet is sent again
```

**මෙය වැඩ කරන හැටි**

TCP bytes පිළිවෙළට දෙනවා. HTTP/2 ගේ streams ඒකට පේන්නේ නැහැ, ඒ නිසා “a lost or reordered packet causes all active transactions to experience a stall” (RFC 9114).

**උදාහරණය**

_Streams හතරක්, එක නැති වීමක්_

```
stream 3 ✓ arrived · held     stream 7 ✗ lost
stream 5 ✓ arrived · held     stream 9 ✓ arrived · held
→ TCP hands nothing over until stream 7's packet is sent again
```

_Words to know:_ Head-of-line blocking, Stream · _Message:_ A packet lost on the Wi-Fi

---

### 2. On HTTP/3, only one stream waits · HTTP/3 වලදී, ඉන්නේ එක stream එකක් විතරයි

**Watch:** The same loss over QUIC. Only the stream that lost data waits (“on time × 3 · waiting × 1”); the other three finish.

**බලන්න:** එකම නැති වීම QUIC උඩ. ඉන්නේ data නැති වුණු stream එක විතරයි (“වෙලාවට × 3 · ඉන්නවා × 1”); අනිත් තුන ඉවර වෙනවා.

#### Beginner

**In simple words**

Every parcel has its own little van. If one parcel is lost, the others still arrive on time.

**Like in real life**

Separate queues: one lost ticket only holds up its own queue.

**සරලව කිව්වොත්**

හැම parcel එකකටම තමන්ගෙම පොඩි van එකක්. එක parcel එකක් නැති වුණත්, අනිත් ඒවා වෙලාවට එනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

වෙනම පෝලිම්: නැති වුණු ticket එකක් හිර කරන්නේ ඒකේම පෝලිම විතරයි.

#### Advanced

**How it works**

QUIC provides reliability per stream, so a loss only affects the stream it belonged to. The others are handed to the browser as soon as they arrive.

**Example**

_The same loss on QUIC_

```
stream 3 ✓ delivered   stream 5 ✓ delivered   stream 9 ✓ delivered
stream 7 … waits for its own lost packet
```

**මෙය වැඩ කරන හැටි**

QUIC stream එකෙන් stream එකට විශ්වාසනීයත්වය දෙනවා, ඒ නිසා නැති වීමක් බලපාන්නේ ඒක අයිති stream එකට විතරයි. අනිත් ඒවා ආපු ගමන් browser එකට දෙනවා.

**උදාහරණය**

_QUIC උඩ එකම නැති වීම_

```
stream 3 ✓ delivered   stream 5 ✓ delivered   stream 9 ✓ delivered
stream 7 … waits for its own lost packet
```

_Words to know:_ QUIC, Stream · _Message:_ The lost packet, sent again

---

## Scenario: Switching networks · Networks මාරු වෙනවා

The phone moves from the Wi-Fi to the mobile network. A TCP connection breaks and starts over; a QUIC connection carries on.

Phone එක Wi-Fi එකෙන් mobile network එකට මාරු වෙනවා. TCP connection එකක් කැඩිලා මුල ඉඳන් පටන් ගන්නවා; QUIC connection එකක් දිගටම යනවා.

### 1. On TCP, start over · TCP වලදී, මුල ඉඳන් පටන් ගන්නවා

**Watch:** The train leaves the station; the phone moves from the Wi-Fi to the Mobile network and gets a new address. The TCP connection breaks, and the phone opens a new one through the Mobile network, paying the handshakes again and re-sending what was in flight (“new connection · 2 round trips”).

**බලන්න:** Train එක station එකෙන් පිටත් වෙනවා; phone එක Wi-Fi එකෙන් Mobile network එකට මාරු වෙලා අලුත් address එකක් ගන්නවා. TCP connection එක කැඩෙනවා, phone එක Mobile network එක හරහා අලුත් එකක් අරිනවා, ආයෙත් handshakes ගෙවලා අතරමඟ තිබ්බ දේ ආයෙත් යවනවා (“අලුත් connection · round trips 2”).

#### Beginner

**In simple words**

You walk out of the house and your call drops. You have to ring again and say hello all over.

**Like in real life**

Starting a phone call again after going through a tunnel.

**සරලව කිව්වොත්**

ඔයා ගෙදරින් එළියට යනකොට call එක කැපෙනවා. ආයෙත් call කරලා මුල ඉඳන් hello කියන්න වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Tunnel එකකින් ගියාට පස්සේ phone call එකක් ආයෙත් පටන් ගන්නවා.

#### Advanced

**How it works**

A TCP connection is identified by its addresses and ports. When the phone’s address changes, the old connection is dead, and requests in flight must be retried (automatically only if they are idempotent).

**Example**

_A new address, a new connection_

```
Wi-Fi 192.0.2.10 → mobile 198.51.100.7: the TCP connection is gone
SYN … SYN-ACK … ClientHello … ServerHello → GET /products/42 again
```

**මෙය වැඩ කරන හැටි**

TCP connection එකක් හඳුනගන්නේ ඒකේ addresses සහ ports වලින්. Phone එකේ address එක වෙනස් වුණාම පරණ connection එක මැරෙනවා, අතරමඟ තිබ්බ requests retry කරන්න වෙනවා (තනියම කරන්නේ idempotent නම් විතරයි).

**උදාහරණය**

_අලුත් address එකක්, අලුත් connection එකක්_

```
Wi-Fi 192.0.2.10 → mobile 198.51.100.7: the TCP connection is gone
SYN … SYN-ACK … ClientHello … ServerHello → GET /products/42 again
```

_Words to know:_ TCP handshake, TLS handshake · _Message:_ The request, sent again on a new connection

---

### 2. On QUIC, carry on · QUIC වලදී, දිගටම යනවා

**Watch:** The same move over HTTP/3. The connection keeps going through the Mobile network (“same connection · migrated”).

**බලන්න:** එකම මාරු වීම HTTP/3 උඩ. Connection එක Mobile network එක හරහා දිගටම යනවා (“එකම connection · migrate වුණා”).

#### Beginner

**In simple words**

Your phone call switches from the house phone to your mobile without hanging up.

**Like in real life**

A call that follows you from room to room.

**සරලව කිව්වොත්**

ඔයාගේ phone call එක phone එක තියන්නේ නැතුව ගෙදර phone එකෙන් mobile එකට මාරු වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කාමරෙන් කාමරේට ඔයා පස්සෙන් එන call එකක්.

#### Advanced

**How it works**

QUIC identifies a connection by connection IDs, not addresses, so it can migrate to a new network after checking the new path (RFC 9000). Downloads and streams continue.

**Example**

_The same connection on a new path_

```
packet from 198.51.100.7 · connection ID 4f8a… → same connection
PATH_CHALLENGE → ← PATH_RESPONSE → streams carry on
```

**මෙය වැඩ කරන හැටි**

QUIC connection එකක් හඳුනගන්නේ addresses වලින් නෙවෙයි, connection IDs වලින්, ඒ නිසා අලුත් පාර check කරලා අලුත් network එකකට migrate වෙන්න පුළුවන් (RFC 9000). Downloads සහ streams දිගටම යනවා.

**උදාහරණය**

_අලුත් පාරක එකම connection එක_

```
packet from 198.51.100.7 · connection ID 4f8a… → same connection
PATH_CHALLENGE → ← PATH_RESPONSE → streams carry on
```

_Words to know:_ Connection ID, QUIC · _Message:_ A QUIC packet from the new address

---

## Parts of the scene

### Shopper (shopper)

|                   | English                                                                                                                                                                                                    | සිංහල                                                                                                                                                                                                                     |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Client                                                                                                                                                                                                     | Client                                                                                                                                                                                                                   |
| Simple summary    | The shopper’s phone with the shop’s page open.                                                                                                                                                             | කඩේ page එක ඇරලා තියෙන shopper ගේ phone එක.                                                                                                                                                                               |
| Like in real life | Like someone ordering by post.                                                                                                                                                                             | තැපෑලෙන් order කරන කෙනෙක් වගේ.                                                                                                                                                                                             |
| What it does      | Asks the shop for pages and pictures; Shows them on the screen                                                                                                                                             | කඩෙන් pages සහ පින්තූර ඉල්ලනවා; ඒවා screen එකේ පෙන්නනවා                                                                                                                                                                        |
| Talks to          | Wi-Fi; Mobile network                                                                                                                                                                                      | Wi-Fi; Mobile network                                                                                                                                                                                                    |
| Technical summary | The browser: opens connections, picks the HTTP version, multiplexes requests, and falls back to HTTP/2 or HTTP/1.1 when needed.                                                                            | Browser එක: connections අරිනවා, HTTP version එක තෝරනවා, requests multiplex කරනවා, ඕනේ වුණාම HTTP/2 හෝ HTTP/1.1 වලට fall back වෙනවා.                                                                                        |
| How it works      | It reuses an open connection when it can, opens up to 6 per host over HTTP/1.1, uses one connection per origin over HTTP/2 and HTTP/3, and switches to HTTP/3 after seeing Alt-Svc or an HTTPS DNS record. | පුළුවන් වෙලාවට ඇරලා තියෙන connection එකක්ම ආයෙත් පාවිච්චි කරනවා, HTTP/1.1 උඩ host එකකට 6 ක් දක්වා අරිනවා, HTTP/2 සහ HTTP/3 උඩ origin එකකට එක connection එකක් පාවිච්චි කරනවා, Alt-Svc හෝ HTTPS DNS record එකක් දැක්කම HTTP/3 වලට මාරු වෙනවා. |
| Responsibilities  | Send requests and read responses; Manage connections (reuse, limits, fallbacks); Prioritize what the page needs first                                                                                      | Requests යවලා responses කියවන එක; Connections බලාගන්න එක (reuse, limits, fallbacks); Page එකට මුලින්ම ඕනේ දේ ඉස්සරහට ගන්න එක                                                                                                    |
| Inputs            | Pages, files and API answers                                                                                                                                                                               | Pages, files සහ API උත්තර                                                                                                                                                                                                 |
| Outputs           | Requests                                                                                                                                                                                                   | Requests                                                                                                                                                                                                                 |
| Examples          | 200 · text/html; 1 connection · streams × 10                                                                                                                                                               | 200 · text/html; 1 connection · streams × 10                                                                                                                                                                             |
| Advantages        | Picks the best version on its own                                                                                                                                                                          | හොඳම version එක තනියම තෝරනවා                                                                                                                                                                                              |
| Limitations       | Can’t use HTTP/3 if UDP is blocked; Old workarounds can hold it back                                                                                                                                       | UDP block කරලා නම් HTTP/3 පාවිච්චි කරන්න බැහැ; පරණ workarounds නිසා පස්සට යන්න පුළුවන්                                                                                                                                              |
| Technologies      | Chrome, Firefox, Safari, fetch                                                                                                                                                                             |                                                                                                                                                                                                                          |

### Wi-Fi (wifi)

|                   | English                                                                                                                      | සිංහල                                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Kind              | Network                                                                                                                      | Network                                                                                                       |
| Simple summary    | The station’s wireless network, where the phone starts.                                                                      | Phone එක මුලින්ම තියෙන station එකේ wireless network එක.                                                           |
| Like in real life | Like the road the post van drives along.                                                                                     | තැපැල් van එක යන පාර වගේ.                                                                                      |
| What it does      | Carries the phone’s packets to the shop and back                                                                             | Phone එකේ packets කඩේට ගෙනිහිල්ලා ආපහු ගේනවා                                                                      |
| Talks to          | Shopper; Shop server                                                                                                         | Shopper; Shop server                                                                                          |
| Technical summary | One network path. Round trips and lost packets happen here.                                                                  | එක network පාරක්. Round trips සහ නැති වෙන packets වෙන්නේ මෙතන.                                                   |
| How it works      | Packets cross it in both directions. Each round trip takes time, and now and then a packet is lost and has to be sent again. | Packets දෙපැත්තටම මේක හරහා යනවා. හැම round trip එකකටම කාලයක් යනවා, වෙලාවකට packet එකක් නැති වෙලා ආයෙත් යවන්න වෙනවා. |
| Responsibilities  | Carry packets between the phone and the server                                                                               | Phone එකයි server එකයි අතර packets ගෙනියන එක                                                                     |
| Inputs            | Packets from the phone and the server                                                                                        | Phone එකෙන් සහ server එකෙන් packets                                                                             |
| Outputs           | The same packets, a little later (or lost)                                                                                   | ඒ packets ම, ටිකක් පරක්කු වෙලා (නැත්නම් නැති වෙලා)                                                                   |
| Examples          | round trip 50 ms                                                                                                             | round trip 50 ms                                                                                              |
| Advantages        | Usually fast and close                                                                                                       | සාමාන්‍යයෙන් වේගවත් සහ ළඟයි                                                                                       |
| Limitations       | Drops when you walk out of range; Sometimes loses packets                                                                    | Range එකෙන් එළියට ගියාම කැපෙනවා; වෙලාවකට packets නැති වෙනවා                                                       |
| Technologies      | Wi-Fi 6, A home or station router                                                                                            |                                                                                                               |

### Mobile network (cellular)

|                   | English                                                                                                                      | සිංහල                                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Kind              | Network                                                                                                                      | Network                                                                                                       |
| Simple summary    | The phone network the phone moves to when the train leaves.                                                                  | Train එක පිටත් වුණාම phone එක මාරු වෙන phone network එක.                                                          |
| Like in real life | Like the road the post van drives along.                                                                                     | තැපැල් van එක යන පාර වගේ.                                                                                      |
| What it does      | Carries the phone’s packets to the shop and back                                                                             | Phone එකේ packets කඩේට ගෙනිහිල්ලා ආපහු ගේනවා                                                                      |
| Talks to          | Shopper; Shop server                                                                                                         | Shopper; Shop server                                                                                          |
| Technical summary | A different path with a different address for the phone, and usually a longer round trip.                                    | Phone එකට වෙනස් address එකක් එක්ක වෙනස් පාරක්, සාමාන්‍යයෙන් දිග round trip එකක්.                                       |
| How it works      | Packets cross it in both directions. Each round trip takes time, and now and then a packet is lost and has to be sent again. | Packets දෙපැත්තටම මේක හරහා යනවා. හැම round trip එකකටම කාලයක් යනවා, වෙලාවකට packet එකක් නැති වෙලා ආයෙත් යවන්න වෙනවා. |
| Responsibilities  | Carry packets between the phone and the server                                                                               | Phone එකයි server එකයි අතර packets ගෙනියන එක                                                                     |
| Inputs            | Packets from the phone and the server                                                                                        | Phone එකෙන් සහ server එකෙන් packets                                                                             |
| Outputs           | The same packets, a little later (or lost)                                                                                   | ඒ packets ම, ටිකක් පරක්කු වෙලා (නැත්නම් නැති වෙලා)                                                                   |
| Examples          | round trip 80 ms                                                                                                             | round trip 80 ms                                                                                              |
| Advantages        | Works away from Wi-Fi                                                                                                        | Wi-Fi නැති තැන්වලත් වැඩ කරනවා                                                                                    |
| Limitations       | Longer round trips; Switching to it changes the phone’s address                                                              | දිග round trips; මේකට මාරු වුණාම phone එකේ address එක වෙනස් වෙනවා                                                 |
| Technologies      | 4G, 5G                                                                                                                       |                                                                                                               |

### Shop server (server)

|                   | English                                                                                                                                      | සිංහල                                                                                                                                   |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server                                                                                                                                   | Web server                                                                                                                             |
| Simple summary    | The shop’s computer that sends the pages.                                                                                                    | Pages යවන කඩේ computer එක.                                                                                                             |
| Like in real life | Like the shop’s post room, answering every letter.                                                                                           | හැම ලියුමකටම උත්තර දෙන කඩේ තැපැල් කාමරේ වගේ.                                                                                               |
| What it does      | Reads each request; Sends back the right answer                                                                                              | හැම request එකක්ම කියවනවා; හරි උත්තරේ ආපහු යවනවා                                                                                            |
| Talks to          | Wi-Fi; Mobile network                                                                                                                        | Wi-Fi; Mobile network                                                                                                                  |
| Technical summary | Terminates TLS, speaks HTTP/1.1, HTTP/2 and HTTP/3, and advertises HTTP/3 with Alt-Svc.                                                      | TLS terminate කරනවා, HTTP/1.1, HTTP/2 සහ HTTP/3 කතා කරනවා, Alt-Svc එකෙන් HTTP/3 ගැන දැනුම් දෙනවා.                                         |
| How it works      | It accepts TCP connections for HTTP/1.1 and HTTP/2 and QUIC connections (UDP) for HTTP/3, and answers every version with the same responses. | HTTP/1.1 සහ HTTP/2 වලට TCP connections ද, HTTP/3 වලට QUIC connections (UDP) ද පිළිගන්නවා, හැම version එකකටම එකම responses වලින් උත්තර දෙනවා. |
| Responsibilities  | Answer with the right status code and headers; Keep connections open for reuse; Advertise HTTP/3                                             | හරි status code එක සහ headers එක්ක උත්තර දෙන එක; ආයෙත් පාවිච්චි කරන්න connections ඇරලා තියාගන්න එක; HTTP/3 ගැන දැනුම් දෙන එක                       |
| Inputs            | Requests in any HTTP version                                                                                                                 | ඕනෑම HTTP version එකක requests                                                                                                         |
| Outputs           | Responses; Alt-Svc advertisements                                                                                                            | Responses; Alt-Svc දැනුම් දීම්                                                                                                             |
| Examples          | 201 Created; 304 Not Modified                                                                                                                | 201 Created; 304 Not Modified                                                                                                          |
| Advantages        | One server, every version                                                                                                                    | එක server එකක්, හැම version එකක්ම                                                                                                        |
| Limitations       | Every open connection uses memory                                                                                                            | ඇරලා තියෙන හැම connection එකක්ම memory පාවිච්චි කරනවා                                                                                       |
| Technologies      | NGINX, Caddy, Envoy, CDNs, Node.js                                                                                                           |                                                                                                                                        |

## Words to know

| Term                  | English                                                                                                                           | සිංහල                                                                                                        |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Request               | A method, a target and headers, sometimes with a body: what the client asks.                                                      | Method එකක්, target එකක් සහ headers, සමහර වෙලාවට body එකක් එක්ක: client එක අහන දේ.                              |
| Response              | A status code, headers and usually a body: the server’s answer.                                                                   | Status code එකක්, headers සහ සාමාන්‍යයෙන් body එකක්: server එකේ උත්තරේ.                                          |
| Header                | A name: value line that describes a request or response.                                                                          | Request එකක් හෝ response එකක් විස්තර කරන name: value line එකක්.                                                  |
| Method                | The verb of a request: GET, POST, PUT, PATCH, DELETE and a few more.                                                              | Request එකක ක්‍රියා පදය: GET, POST, PUT, PATCH, DELETE සහ තව කිහිපයක්.                                           |
| Status code           | A three-digit result: 2xx success, 3xx redirection, 4xx client error, 5xx server error.                                           | ඉලක්කම් තුනක ප්‍රතිඵලයක්: 2xx සාර්ථකයි, 3xx redirection, 4xx client වැරැද්දක්, 5xx server වැරැද්දක්.                    |
| Safe method           | A method that only reads: GET, HEAD, OPTIONS, TRACE.                                                                              | කියවන්න විතරක් කරන method එකක්: GET, HEAD, OPTIONS, TRACE.                                                       |
| Idempotent method     | A method with the same effect when repeated: PUT, DELETE and the safe methods. POST and PATCH aren’t.                             | ආයෙත් කළත් එකම බලපෑම තියෙන method එකක්: PUT, DELETE සහ safe methods. POST සහ PATCH එහෙම නැහැ.                   |
| ETag                  | A label for one version of a resource, sent in a response.                                                                        | Response එකක යවන, resource එකක එක version එකකට label එකක්.                                                   |
| Conditional request   | A request that only gets a body if something changed, such as If-None-Match; otherwise 304.                                       | මොනවා හරි වෙනස් වුණොත් විතරක් body එකක් ගන්න request එකක්, If-None-Match වගේ; නැත්නම් 304.                             |
| Round trip            | The time for a message to reach the other side and an answer to come back.                                                        | Message එකක් අනිත් පැත්තට ගිහින් උත්තරයක් ආපහු එන්න යන කාලය.                                                           |
| TCP handshake         | SYN, SYN-ACK, ACK: one round trip before a TCP connection can carry data.                                                         | SYN, SYN-ACK, ACK: TCP connection එකකට data ගෙනියන්න කලින් එක round trip එකක්.                                   |
| TLS handshake         | Agreeing keys for encryption; TLS 1.3 needs one round trip.                                                                       | Encryption වලට keys එකඟ වෙන එක; TLS 1.3 ට එක round trip එකක් ඕනේ.                                            |
| Persistent connection | A connection kept open for more requests (keep-alive); HTTP/1.1’s default.                                                        | තව requests වලට ඇරලා තියාගන්න connection එකක් (keep-alive); HTTP/1.1 ගේ default එක.                            |
| Head-of-line blocking | When one slow or lost item holds up everything queued behind it.                                                                  | හෙමින් යන හෝ නැති වුණු එක දෙයක් පිටිපස්සේ තියෙන හැමදේම නවත්තන එක.                                                      |
| Pipelining            | Sending several HTTP/1.1 requests without waiting; answers must come back in order. Browsers don’t enable it.                     | ඉන්නේ නැතුව HTTP/1.1 requests කිහිපයක් යවන එක; උත්තර පිළිවෙළට එන්න ඕනේ. Browsers ඒක on කරන්නේ නැහැ.                   |
| Domain sharding       | Spreading files over several host names to get more HTTP/1.1 connections. Harmful under HTTP/2.                                   | HTTP/1.1 connections වැඩියෙන් ගන්න files host names කිහිපයකට බෙදන එක. HTTP/2 යටතේ හානිකරයි.                        |
| Multiplexing          | Interleaving many requests and responses on one connection.                                                                       | එක connection එකක requests සහ responses ගොඩක් එකට මිශ්‍ර කරලා යවන එක.                                          |
| Stream                | One request and its response inside an HTTP/2 or HTTP/3 connection.                                                               | HTTP/2 හෝ HTTP/3 connection එකක් ඇතුළේ එක request එකක් සහ ඒකේ response එක.                                     |
| Header compression    | HPACK (HTTP/2) and QPACK (HTTP/3): repeated headers cost only a few bytes.                                                        | HPACK (HTTP/2) සහ QPACK (HTTP/3): නැවත නැවත එන headers වලට bytes කිහිපයක් විතරයි.                                |
| QUIC                  | A transport over UDP with TLS 1.3 built in and independent streams; HTTP/3 runs on it.                                            | TLS 1.3 ඇතුළෙම තියෙන, ස්වාධීන streams තියෙන, UDP උඩ යන transport එකක්; HTTP/3 ඒක උඩ යනවා.                         |
| 0-RTT                 | Sending a request in the very first flight to a server you’ve visited before. It can be replayed, so it’s for safe requests only. | කලින් ගිය server එකකට පළවෙනි flight එකේම request එකක් යවන එක. ඒක replay කරන්න පුළුවන්, ඒ නිසා safe requests වලට විතරයි. |
| Alt-Svc               | A response header that tells the browser another way to reach the site, such as HTTP/3.                                           | Site එකට යන්න තියෙන වෙන ක්‍රමයක්, HTTP/3 වගේ, browser එකට කියන response header එකක්.                              |
| Connection ID         | How QUIC names a connection, so it can survive the phone’s address changing.                                                      | QUIC connection එකකට නම දෙන ක්‍රමය, ඒ නිසා phone එකේ address එක වෙනස් වුණත් ඒක දිගටම යනවා.                        |
| Preconnect            | A hint to do the DNS, TCP and TLS work for another origin early, before it’s needed.                                              | වෙන origin එකකට DNS, TCP සහ TLS වැඩ ඕනේ වෙන්න කලින්ම කරන්න කියන hint එකක්.                                        |
| fetchpriority         | A hint saying how important a resource is compared with others: high, low or auto.                                                | Resource එකක් අනිත් ඒවට වඩා කොච්චර වැදගත්ද කියන hint එකක්: high, low හෝ auto.                                      |

## Message captions

| Message          | English                                        | සිංහල                                                 |
| ---------------- | ---------------------------------------------- | ---------------------------------------------------- |
| get-page         | The phone asks for the product page            | Phone එක product page එක ඉල්ලනවා                      |
| page-200         | 200 OK: the page’s HTML                        | 200 OK: page එකේ HTML                                |
| get-product      | GET the product (safe)                         | Product එක GET කරනවා (safe)                          |
| product-200      | 200 OK: the product                            | 200 OK: product එක                                   |
| post-cart        | POST: add it to the cart                       | POST: cart එකට දානවා                                 |
| created-201      | 201 Created                                    | 201 Created                                          |
| get-missing      | GET a product that doesn’t exist               | නැති product එකක් GET කරනවා                            |
| not-found-404    | 404 Not Found                                  | 404 Not Found                                        |
| post-cart-again  | POST again and again                           | ආයෙ ආයෙත් POST කරනවා                                  |
| too-many-429     | 429 Too Many Requests                          | 429 Too Many Requests                                |
| conditional-get  | “I have version v7. Has it changed?”           | “මගේ ළඟ v7 තියෙනවා. ඒක වෙනස් වුණාද?”                    |
| not-modified-304 | 304 Not Modified: no body                      | 304 Not Modified: body එකක් නැහැ                      |
| syn              | TCP SYN                                        | TCP SYN                                              |
| syn-ack          | TCP SYN-ACK: one round trip                    | TCP SYN-ACK: එක round trip එකක්                       |
| client-hello     | TLS ClientHello                                | TLS ClientHello                                      |
| server-hello     | TLS ServerHello: two round trips               | TLS ServerHello: round trips දෙකක්                    |
| get-css          | The next request, on the same connection       | ඊළඟ request එක, එකම connection එකේ                   |
| css-200          | 200 OK: the stylesheet                         | 200 OK: stylesheet එක                                |
| get-hero         | GET the big hero image                         | ලොකු hero image එක GET කරනවා                          |
| hero-slow        | The hero image, slowly                         | Hero image එක, හෙමින්                                  |
| get-file         | GET a small file                               | පොඩි file එකක් GET කරනවා                               |
| file-200         | 200 OK: a small file                           | 200 OK: පොඩි file එකක්                                 |
| h2-headers       | A request as a HEADERS frame on its own stream | Request එකක් තමන්ගෙම stream එකක HEADERS frame එකක් විදිහට |
| h2-data          | A piece of a response as a DATA frame          | Response එකක කෑල්ලක් DATA frame එකක් විදිහට               |
| alt-svc          | Alt-Svc: HTTP/3 is available                   | Alt-Svc: HTTP/3 තියෙනවා                               |
| quic-initial     | QUIC Initial, carrying the TLS hello           | TLS hello එක ගෙනියන QUIC Initial එක                   |
| quic-handshake   | QUIC handshake done: one round trip            | QUIC handshake එක ඉවරයි: එක round trip එකක්            |
| h3-request       | An HTTP/3 request                              | HTTP/3 request එකක්                                   |
| h3-data          | A piece of an HTTP/3 response                  | HTTP/3 response එකක කෑල්ලක්                            |
| hero-first       | The hero image, first                          | Hero image එක, මුලින්ම                                  |
| lost-packet      | A packet lost on the Wi-Fi                     | Wi-Fi එකේදී නැති වුණු packet එකක්                         |
| retransmit       | The lost packet, sent again                    | නැති වුණු packet එක, ආයෙත් යවනවා                         |
| resend           | The request, sent again on a new connection    | Request එක, අලුත් connection එකක ආයෙත් යවනවා            |
| migrate          | A QUIC packet from the new address             | අලුත් address එකෙන් QUIC packet එකක්                     |
| path-ok          | The new path works                             | අලුත් පාර වැඩ කරනවා                                    |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English                          | සිංහල                             |
| --------------- | -------------------------------- | -------------------------------- |
| page-ok         | 200 · text/html                  | 200 · text/html                  |
| codes-1         | 200                              | 200                              |
| codes-2         | 200 · 201                        | 200 · 201                        |
| codes-3         | 200 · 201 · 404                  | 200 · 201 · 404                  |
| codes-4         | 200 · 201 · 404 · 429            | 200 · 201 · 404 · 429            |
| not-modified    | 304 · no body                    | 304 · body එකක් නැහැ              |
| handshakes      | 2 round trips · 100 ms           | round trips 2 · 100 ms           |
| reused          | reused · 0 extra round trips     | reused · අමතර round trips 0      |
| connections     | connections × 3 · up to 6        | connections × 3 · 6 දක්වා         |
| waiting         | waiting × {count}                | ඉන්නවා × {count}                  |
| hero-slow       | hero.jpg · still coming          | hero.jpg · තාම එනවා              |
| streams         | 1 connection · streams × {count} | connection 1 · streams × {count} |
| alt-svc         | HTTP/3 available                 | HTTP/3 තියෙනවා                    |
| quic            | QUIC · 1 round trip              | QUIC · round trip 1              |
| hero-first      | hero first · h3                  | hero මුලින් · h3                    |
| stalled         | stalled × 4                      | හිරවෙලා × 4                       |
| late            | all 4 arrive late                | 4 ම පරක්කු වෙලා එනවා               |
| waiting-one     | on time × 3 · waiting × 1        | වෙලාවට × 3 · ඉන්නවා × 1           |
| all-done        | all 4 done                       | 4 ම ඉවරයි                         |
| moving          | Wi-Fi → mobile network           | Wi-Fi → mobile network           |
| connection-lost | connection lost                  | connection එක නැති වුණා            |
| new-connection  | new connection · 2 round trips   | අලුත් connection · round trips 2   |
| migrated        | same connection · migrated       | එකම connection · migrate වුණා     |
