# WebSockets module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/websockets/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [websockets.md](websockets.md).

---

## Main path

## Why stay connected · සම්බන්ධ වෙලා ඉන්නේ ඇයි

### 1. Asking again and again · ආයෙ ආයෙත් අහන එක

**Watch:** The Shopper’s chat asks the Chat server “anything new?” again and again. Almost every answer is empty (“empty answers × 5”). The agent’s message only shows up at the next poll (“polls × 6 · new × 1”).

**බලන්න:** Shopper ගේ chat එක Chat server එකෙන් “අලුත් දෙයක් තියෙනවද?” කියලා ආයෙ ආයෙත් අහනවා. ගොඩක් උත්තර හිස් (“හිස් උත්තර × 5”). Agent ගේ message එක පේන්නේ ඊළඟ poll එකේදී විතරයි (“polls × 6 · අලුත් × 1”).

#### Beginner

**In simple words**

You keep asking your mum “is dinner ready? is dinner ready?” every two minutes. Most of the time the answer is “not yet”, and when dinner is ready, you only find out the next time you ask.

**Like in real life**

Checking the letterbox every five minutes instead of waiting for the doorbell.

**සරලව කිව්වොත්**

ඔයා අම්මාගෙන් විනාඩි දෙකකට සැරයක් “කෑම හරිද? කෑම හරිද?” කියලා අහනවා. ගොඩක් වෙලාවට උත්තරේ “තාම නැහැ”, කෑම හරි වුණාම ඔයා දැනගන්නේ ඊළඟ පාර අහනකොට විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Doorbell එක එනකම් ඉන්නවා වෙනුවට විනාඩි පහකට සැරයක් තැපැල් පෙට්ටිය බලනවා.

#### Advanced

**How it works**

Polling sends a full HTTP request on a timer and gets mostly empty answers. Every interval, for every open chat, it costs a request: headers, authentication, a database check.

A new message waits up to one interval before anyone sees it. A shorter interval cuts the wait but multiplies the load.

**Example**

_Illustrative numbers_

```
10-minute chat, poll every 2 s:  300 requests, 4 with news, 296 empty
300 requests × ~700 bytes of headers ≈ 210 KB, mostly saying “nothing new”
```

**මෙය වැඩ කරන හැටි**

Polling timer එකකට සම්පූර්ණ HTTP request එකක් යවලා ගොඩක් වෙලාවට හිස් උත්තර ගන්නවා. හැම interval එකකම, ඇරලා තියෙන හැම chat එකකටම request එකක් යනවා: headers, authentication, database check එකක්.

අලුත් message එකක් කවුරුහරි දකින්න කලින් interval එකක් වෙනකම් ඉන්න පුළුවන්. Interval එක කෙටි කළොත් ඉන්න වෙලාව අඩු වෙනවා, ඒත් load එක ගුණ වෙනවා.

**උදාහරණය**

_උදාහරණ අංක_

```
10-minute chat, poll every 2 s:  300 requests, 4 with news, 296 empty
300 requests × ~700 bytes of headers ≈ 210 KB, mostly saying “nothing new”
```

_Words to know:_ Polling, Latency · _Message:_ Nothing new

---

### 2. The server speaks first · Server එක මුලින් කතා කරනවා

**Watch:** First long polling: the Shopper’s request waits at the server until the agent writes. Then Server-Sent Events: one connection stays open and the server pushes messages down it, but the Shopper’s reply still goes up as a separate request (“one way · replies by POST”).

**බලන්න:** මුලින්ම long polling: agent ලියනකම් Shopper ගේ request එක server එකේ ඉන්නවා. ඊට පස්සේ Server-Sent Events: එක connection එකක් ඇරලා තියෙනවා, server එක ඒක දිගේ messages push කරනවා, ඒත් Shopper ගේ උත්තරේ තවමත් වෙනම request එකක් විදිහට යනවා (“එක පැත්තයි · උත්තර POST වලින්”).

#### Beginner

**In simple words**

Now you ask once, and mum says “I’ll tell you when it’s ready”. You don’t have to keep asking. But you can’t tell her anything back on that same call.

**Like in real life**

A radio: it talks to you all day, but you can’t talk back through it.

**සරලව කිව්වොත්**

දැන් ඔයා එක පාරක් අහනවා, අම්මා කියනවා “හරි වුණාම කියන්නම්”. ආයෙ ආයෙත් අහන්න ඕනේ නැහැ. ඒත් ඒ call එකෙන්ම ඔයාට ආපහු මුකුත් කියන්න බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Radio එකක්: දවස පුරාම ඔයාට කතා කරනවා, ඒත් ඒකෙන් ඔයාට ආපහු කතා කරන්න බැහැ.

#### Advanced

**How it works**

- **Long polling:** the server holds each request until there is news (or a timeout), then the client asks again straight away. It works everywhere, but it’s still one request per message.
- **Server-Sent Events:** one HTTP response stays open and streams events as text/event-stream. The browser’s EventSource reconnects by itself, waits the retry time the server set, and sends the last event id in a Last-Event-ID header so the server can resume.

MDN calls SSE a one-way connection: the client can’t send events on it. Without HTTP/2, browsers allow only 6 such connections per domain, across all tabs. SSE is its own concept; a chat needs both directions, and that’s what WebSockets add.

**Example**

_An event stream_

```
HTTP/1.1 200 OK
Content-Type: text/event-stream

id: m_1043
data: {"from":"agent","text":"Let me check…"}
```

**මෙය වැඩ කරන හැටි**

- **Long polling:** news එකක් එනකම් (නැත්නම් timeout එකක් වෙනකම්) server එක හැම request එකක්ම තියාගන්නවා, ඊට පස්සේ client එක කෙළින්ම ආයෙත් අහනවා. හැම තැනම වැඩ කරනවා, ඒත් තවමත් message එකකට request එකක්.
- **Server-Sent Events:** එක HTTP response එකක් ඇරලා තියාගෙන text/event-stream විදිහට events stream කරනවා. Browser එකේ EventSource තනියම reconnect වෙනවා, server එක දාපු retry කාලය ඉන්නවා, resume කරන්න server එකට පුළුවන් වෙන්න අන්තිම event id එක Last-Event-ID header එකක යවනවා.

MDN SSE එක පැත්තකට විතරක් යන connection එකක් කියලා කියනවා: client එකට ඒකෙන් events යවන්න බැහැ. HTTP/2 නැත්නම්, browsers domain එකකට එහෙම connections 6 ක් විතරයි දෙන්නේ, හැම tab එකකටම එකතුවට. SSE කියන්නේ වෙනම concept එකක්; chat එකකට දෙපැත්තම ඕනේ, WebSockets එකතු කරන්නේ ඒකයි.

**උදාහරණය**

_Event stream එකක්_

```
HTTP/1.1 200 OK
Content-Type: text/event-stream

id: m_1043
data: {"from":"agent","text":"Let me check…"}
```

_Words to know:_ Long polling, Server-Sent Events, EventSource · _Message:_ The server pushes an event down the stream

---

## WebSockets · WebSockets

### 3. The handshake · Handshake එක

**Watch:** The Shopper sends an HTTP GET with Upgrade: websocket. The Chat server answers 101 Switching Protocols, and the wire becomes an open connection (“connected”).

**බලන්න:** Shopper Upgrade: websocket එක්ක HTTP GET එකක් යවනවා. Chat server එක 101 Switching Protocols කියලා උත්තර දෙනවා, wire එක ඇරලා තියෙන connection එකක් බවට පත් වෙනවා (“connected”).

#### Beginner

**In simple words**

You ring your friend and ask “can we keep talking on this line?”. They say “yes!”, and from now on the line stays open: either of you can talk whenever you like.

**Like in real life**

A phone call instead of sending letters.

**සරලව කිව්වොත්**

ඔයා යාළුවාට call කරලා අහනවා “අපිට මේ line එකේම දිගටම කතා කරන්න පුළුවන්ද?”. එයා “ඔව්!” කියනවා, ඊට පස්සේ line එක ඇරලාම තියෙනවා: දෙන්නටම ඕනෑම වෙලාවක කතා කරන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ලියුම් යවනවා වෙනුවට phone call එකක්.

#### Advanced

**How it works**

A WebSocket starts as an ordinary HTTP/1.1 request, so it goes through the same ports, proxies and TLS as the rest of the site. The client asks to upgrade with a random Sec-WebSocket-Key; the server answers 101 Switching Protocols with Sec-WebSocket-Accept, a hash of that key and a fixed GUID, to prove it understood.

After that, the TCP connection carries WebSocket frames instead of HTTP. In the browser: new WebSocket("wss://chat.shop.example/chat"). The constructor takes only a URL and, optionally, subprotocols.

**Example**

_The example handshake from RFC 6455_

```http
GET /chat HTTP/1.1
Host: server.example.com
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Sec-WebSocket-Version: 13

HTTP/1.1 101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
```

**මෙය වැඩ කරන හැටි**

WebSocket එකක් පටන් ගන්නේ සාමාන්‍ය HTTP/1.1 request එකක් විදිහට, ඒ නිසා site එකේ අනිත් ඒවා යන ports, proxies සහ TLS හරහාම යනවා. Client එක random Sec-WebSocket-Key එකක් එක්ක upgrade කරන්න ඉල්ලනවා; තේරුණා කියලා පෙන්නන්න server එක Sec-WebSocket-Accept එක්ක 101 Switching Protocols කියලා උත්තර දෙනවා, ඒක ඒ key එකයි ස්ථාවර GUID එකකුයි එකතු කරලා හදපු hash එකක්.

ඊට පස්සේ TCP connection එක HTTP වෙනුවට WebSocket frames ගෙනියනවා. Browser එකේ: new WebSocket("wss://chat.shop.example/chat"). Constructor එක ගන්නේ URL එකක් සහ ඕනේ නම් subprotocols විතරයි.

**උදාහරණය**

_RFC 6455 එකේ උදාහරණ handshake එක_

```http
GET /chat HTTP/1.1
Host: server.example.com
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Sec-WebSocket-Version: 13

HTTP/1.1 101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
```

_Words to know:_ Handshake, Upgrade, 101 Switching Protocols · _Message:_ The Shopper asks to switch to a WebSocket

---

### 4. Messages both ways · දෙපැත්තටම messages

**Watch:** Both the Shopper and the agent are connected (two open wires). The Shopper’s message goes to the Chat server and straight on to the agent; the reply comes back the same way, with no new requests (“frames × 4”).

**බලන්න:** Shopper සහ agent දෙන්නම connect වෙලා (ඇරලා තියෙන wires දෙකක්). Shopper ගේ message එක Chat server එකට ගිහින් කෙළින්ම agent ට යනවා; උත්තරේ එකම පාරේ ආපහු එනවා, අලුත් requests නැහැ (“frames × 4”).

#### Beginner

**In simple words**

Now you and your friend just talk. You say something, they hear it straight away, and they answer straight away. Nobody has to ring again.

**Like in real life**

Walkie-talkies that both work at the same time.

**සරලව කිව්වොත්**

දැන් ඔයයි යාළුවයි නිකම්ම කතා කරනවා. ඔයා මොනවා හරි කියනවා, එයාට කෙළින්ම ඇහෙනවා, එයා කෙළින්ම උත්තර දෙනවා. කාටවත් ආයෙත් call කරන්න ඕනේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එකම වෙලාවේ දෙකම වැඩ කරන walkie-talkies.

#### Advanced

**How it works**

Over an open WebSocket, either side sends whenever it likes (full duplex). Each message travels in frames with a 2 to 14 byte header instead of a full set of HTTP headers, and frames from the browser are masked, as RFC 6455 requires.

The browser API is small: send(), close(), and the open, message, error and close events. What a message means is up to the app; most chats send small JSON objects with a type, so one connection can carry messages, “typing…” and read receipts.

**Example**

_Four frames, no new requests_

```
shopper → server   {"type":"message","chat":"c_381","text":"Where is my order?"}
server  → agent    {"type":"message","chat":"c_381","id":"m_1044","from":"shopper",…}
agent   → server   {"type":"message","chat":"c_381","text":"It's on the way…"}
server  → shopper  {"type":"message","chat":"c_381","id":"m_1045","from":"agent",…}
```

**මෙය වැඩ කරන හැටි**

ඇරලා තියෙන WebSocket එකක් හරහා, ඕනෑම පැත්තකට කැමති වෙලාවක යවන්න පුළුවන් (full duplex). හැම message එකක්ම යන්නේ සම්පූර්ණ HTTP headers වෙනුවට bytes 2 සිට 14 දක්වා header එකක් තියෙන frames වල, RFC 6455 කියන විදිහට browser එකෙන් යන frames masked.

Browser API එක පොඩියි: send(), close(), සහ open, message, error සහ close events. Message එකක තේරුම app එකට අයිති දෙයක්; ගොඩක් chats type එකක් තියෙන පොඩි JSON objects යවනවා, ඒ නිසා එක connection එකකින් messages, “typing…” සහ read receipts ගෙනියන්න පුළුවන්.

**උදාහරණය**

_Frames හතරයි, අලුත් requests නැහැ_

```
shopper → server   {"type":"message","chat":"c_381","text":"Where is my order?"}
server  → agent    {"type":"message","chat":"c_381","id":"m_1044","from":"shopper",…}
agent   → server   {"type":"message","chat":"c_381","text":"It's on the way…"}
server  → shopper  {"type":"message","chat":"c_381","id":"m_1045","from":"agent",…}
```

_Words to know:_ Full duplex, Frame · _Message:_ The Shopper's message

---

### 5. Keeping it alive · ජීවත් කරලා තියාගන්න එක

**Watch:** Nobody types for a while. Every 30 seconds the Chat server sends a ping and each browser answers with a pong (“ping · every 30 s”), so the proxy in between sees traffic and keeps the connections open.

**බලන්න:** ටික වෙලාවක් කවුරුත් type කරන්නේ නැහැ. තත්පර 30 කට සැරයක් Chat server එක ping එකක් යවනවා, හැම browser එකක්ම pong එකකින් උත්තර දෙනවා (“ping · තත්පර 30 කට සැරයක්”), ඒ නිසා මැද තියෙන proxy එකට traffic පේනවා, connections ඇරලා තියනවා.

#### Beginner

**In simple words**

If nobody says anything on the phone for a long time, the phone company might think the call is over and hang up. So every now and then you say “still there?” and your friend says “yes!”.

**Like in real life**

A lifeguard who blows the whistle every few minutes to check everyone is fine.

**සරලව කිව්වොත්**

Phone එකේ ගොඩක් වෙලා කවුරුත් මුකුත් කිව්වේ නැත්නම්, phone company එක call එක ඉවරයි කියලා හිතලා තියන්න පුළුවන්. ඒ නිසා ඉඳලා හිටලා ඔයා “තවමත් ඉන්නවද?” කියනවා, යාළුවා “ඔව්!” කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැමෝම හොඳින්ද කියලා විනාඩි කීපයකට සැරයක් whistle එක පිඹින lifeguard කෙනෙක්.

#### Advanced

**How it works**

Proxies and load balancers close connections that look idle. NGINX closes a proxied WebSocket by default if the server sends nothing for 60 seconds (proxy_read_timeout), and its docs suggest periodic pings to reset the timer.

RFC 6455 defines Ping and Pong control frames: a ping can serve as a keepalive or to check that the other side is still responsive. Browsers answer pings by themselves, but the WebSocket interface has only send() and close(), so a page can’t send a ping. Apps that need the page to notice a dead connection send their own heartbeat message and expect an answer within a few seconds.

**Example**

_Pings and an app heartbeat_

```
server → ping   every 30 s (under the proxy's 60 s idle timeout)
client ← pong   sent by the browser automatically
client → {"type":"ping"}  every 25 s; no {"type":"pong"} within 10 s → treat as dead
```

**මෙය වැඩ කරන හැටි**

Proxies සහ load balancers නිහඬව පේන connections වහනවා. Server එක තත්පර 60 ක් මුකුත් යැව්වේ නැත්නම් NGINX default විදිහට proxy කරපු WebSocket එකක් වහනවා (proxy_read_timeout), timer එක reset කරන්න නිතර pings යවන්න කියලා එයාලගේ docs යෝජනා කරනවා.

RFC 6455 Ping සහ Pong control frames define කරනවා: ping එකක් keepalive එකක් විදිහට හරි අනිත් පැත්ත තවමත් ප්‍රතිචාර දක්වනවද බලන්න හරි පාවිච්චි කරන්න පුළුවන්. Browsers pings වලට තනියම උත්තර දෙනවා, ඒත් WebSocket interface එකේ තියෙන්නේ send() සහ close() විතරයි, ඒ නිසා page එකකට ping එකක් යවන්න බැහැ. මැරිච්ච connection එකක් page එකට දැනගන්න ඕනේ apps තමන්ගේම heartbeat message එකක් යවලා තත්පර කීපයක් ඇතුළත උත්තරයක් බලාපොරොත්තු වෙනවා.

**උදාහරණය**

_Pings සහ app heartbeat එකක්_

```
server → ping   every 30 s (under the proxy's 60 s idle timeout)
client ← pong   sent by the browser automatically
client → {"type":"ping"}  every 25 s; no {"type":"pong"} within 10 s → treat as dead
```

_Words to know:_ Ping/pong, Heartbeat, Idle timeout · _Message:_ Ping: still there?

---

## In practice · ඇත්ත ලෝකයේදී

### 6. Reconnecting · ආයෙත් connect වෙන එක

**Watch:** The Chat server restarts for a deploy and closes the connections with code 1001, “going away” (the wires break). The Shopper waits (“reconnecting in 1 s”), handshakes again and asks for what it missed (“caught up · 2 missed”).

**බලන්න:** Deploy එකකට Chat server එක restart වෙලා 1001 code එකෙන් connections වහනවා, “going away” (wires කැඩෙනවා). Shopper ඉඳලා (“තත්පර 1 කින් reconnect”), ආයෙත් handshake කරලා මඟ හැරුණු ඒවා ඉල්ලනවා (“අල්ලගත්තා · 2 ක් මඟ හැරුණා”).

#### Beginner

**In simple words**

The phone call drops. You wait a moment, ring back, and ask “what did I miss?”. If the line is busy, you wait a bit longer before trying again.

**Like in real life**

After a tunnel, the radio finds the station again and you ask what you missed.

**සරලව කිව්වොත්**

Phone call එක කැපෙනවා. ඔයා ටිකක් ඉඳලා ආයෙත් call කරලා “මට මොනවද මඟ හැරුණේ?” කියලා අහනවා. Line එක busy නම්, ආයෙත් try කරන්න කලින් ටිකක් වැඩිපුර ඉන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

උමගකින් පස්සේ radio එක ආයෙත් station එක හොයාගන්නවා, ඔයා මඟ හැරුණේ මොනවද කියලා අහනවා.

#### Advanced

**How it works**

Connections end: deploys, network changes, laptops going to sleep. The close event’s code says how: 1000 is a normal closure, 1001 means the other side is going away, and 1006 means the connection closed abnormally, without a Close frame (it is never sent on the wire).

A good client reconnects with exponential backoff and jitter (see Retry and Exponential Backoff), so a restarted server isn’t hit by every client at once. Then it re-subscribes and asks for the messages after the last id it saw: WebSocket itself resends nothing (SSE’s Last-Event-ID does this by design).

**Example**

_Close, wait, reconnect, resume_

```
close  code 1001 (going away)
wait   1 s + jitter → reconnect → 101 Switching Protocols
send   {"type":"resume","chat":"c_381","after":"m_1046"}
get    m_1047, m_1048   (2 missed)
```

**මෙය වැඩ කරන හැටි**

Connections ඉවර වෙනවා: deploys, network වෙනස් වීම්, laptops sleep වීම. Close event එකේ code එක කියනවා කොහොමද කියලා: 1000 සාමාන්‍ය වැසීමක්, 1001 කියන්නේ අනිත් පැත්ත යනවා, 1006 කියන්නේ connection එක Close frame එකක් නැතුව අසාමාන්‍ය විදිහට වැහුණා (ඒක කවදාවත් wire එකේ යවන්නේ නැහැ).

හොඳ client එකක් exponential backoff සහ jitter එක්ක reconnect වෙනවා (Retry and Exponential Backoff බලන්න), ඒ නිසා restart වුණු server එකට හැම client කෙනෙක්ම එක පාර වදින්නේ නැහැ. ඊට පස්සේ ආයෙත් subscribe කරලා දැකපු අන්තිම id එකට පස්සේ messages ඉල්ලනවා: WebSocket තනියම මුකුත් ආයෙත් යවන්නේ නැහැ (SSE ගේ Last-Event-ID මේක design එකෙන්ම කරනවා).

**උදාහරණය**

_වහනවා, ඉන්නවා, reconnect, resume_

```
close  code 1001 (going away)
wait   1 s + jitter → reconnect → 101 Switching Protocols
send   {"type":"resume","chat":"c_381","after":"m_1046"}
get    m_1047, m_1048   (2 missed)
```

_Words to know:_ Close code, Reconnect, Resume · _Message:_ Close 1001: going away

---

### 7. Many servers · Servers ගොඩක්

**Watch:** There are two copies now: the Shopper is on the Chat server, the agent on the copy. The Shopper’s message goes to the Chat server, which publishes it to the Message bus; the copy receives it and pushes it to the agent. The reply takes the same path back.

**බලන්න:** දැන් copies දෙකක් තියෙනවා: Shopper ඉන්නේ Chat server එකේ, agent copy එකේ. Shopper ගේ message එක Chat server එකට යනවා, ඒක Message bus එකට publish කරනවා; copy එකට ඒක ලැබිලා agent ට push කරනවා. උත්තරේ එකම පාරේ ආපහු එනවා.

#### Beginner

**In simple words**

Now there are two telephone exchanges. You’re on one and your friend is on the other. The two exchanges share a noticeboard: what you say goes on the board, and the other exchange reads it out to your friend.

**Like in real life**

Two school buildings sharing one loudspeaker system.

**සරලව කිව්වොත්**

දැන් දුරකථන හුවමාරු දෙකක් තියෙනවා. ඔයා එකක, යාළුවා අනිත් එකේ. හුවමාරු දෙක noticeboard එකක් share කරනවා: ඔයා කියන දේ board එකට යනවා, අනිත් හුවමාරුව ඒක ඔයාගේ යාළුවාට කියවලා දෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක loudspeaker පද්ධතියක් share කරන පාසල් ගොඩනැගිලි දෙකක්.

#### Advanced

**How it works**

A WebSocket stays on the server it connected to for its whole life, so the load balancer only chooses at the handshake. With several copies, the two people in a chat are usually on different servers.

Each copy subscribes to the channels of the chats its users are in and publishes every message it receives, so the bus fans the message out to whichever copy holds the other person.

Redis pub/sub is fire-and-forget: a copy that isn’t listening misses the message. When messages must not be lost, use something durable (Redis Streams, Kafka) or rely on the resume step.

**Example**

_Through the bus_

```
server A: the shopper says m_1049 → PUBLISH chat:c_381 {…}
bus:      chat:c_381 → subscribers: server A, server B
server B: pushes m_1049 to the agent
```

**මෙය වැඩ කරන හැටි**

WebSocket එකක් මුළු ජීවිත කාලයම connect වුණු server එකේම ඉන්නවා, ඒ නිසා load balancer එක තෝරන්නේ handshake එකේදී විතරයි. Copies කීපයක් තියෙනකොට, chat එකක ඉන්න දෙන්නා ගොඩක් වෙලාවට වෙනස් servers වල.

හැම copy එකක්ම තමන්ගේ users ඉන්න chats වල channels වලට subscribe කරලා, ලැබෙන හැම message එකක්ම publish කරනවා, ඒ නිසා bus එක අනිත් කෙනා ඉන්න copy එකට message එක බෙදනවා.

Redis pub/sub fire-and-forget: අහගෙන නැති copy එකකට message එක මඟ හැරෙනවා. Messages නැති වෙන්න බැරි නම්, durable දෙයක් පාවිච්චි කරන්න (Redis Streams, Kafka) නැත්නම් resume පියවර මත විශ්වාසය තියන්න.

**උදාහරණය**

_Bus එක හරහා_

```
server A: the shopper says m_1049 → PUBLISH chat:c_381 {…}
bus:      chat:c_381 → subscribers: server A, server B
server B: pushes m_1049 to the agent
```

_Words to know:_ Sticky connection, Pub/sub, Fan-out · _Message:_ Server A publishes it on the chat's channel

---

### 8. The front end’s side · Front end එකේ පැත්ත

**Watch:** The page has three parts that need live data (the chat, the order status and “typing…”). They share one open connection and each subscribes to its own topic (“1 connection · 3 subscriptions”).

**බලන්න:** Page එකේ live data ඕනේ කොටස් තුනක් තියෙනවා (chat එක, order status එක සහ “typing…”). ඒවා එක ඇරලා තියෙන connection එකක් share කරලා, හැම එකක්ම තමන්ගේ topic එකට subscribe කරනවා (“connection 1 · subscriptions 3”).

#### Beginner

**In simple words**

Your whole family shares one phone line instead of each person having their own. Everyone listens for the calls meant for them.

**Like in real life**

One letterbox for the whole house, each letter addressed to someone.

**සරලව කිව්වොත්**

හැමෝටම තමන්ගේම phone line එකක් වෙනුවට මුළු පවුලම එක line එකක් share කරනවා. හැමෝම තමන්ට එන calls වලට ඇහුම්කන් දෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

මුළු ගෙදරටම එක තැපැල් පෙට්ටියක්, හැම ලියුමකම කාටද කියලා ලියලා.

#### Advanced

**How it works**

- **One connection per app:** a small client module opens it; components subscribe to topics and unsubscribe when they unmount. Many sockets per page cost connections on every server.
- **Authentication:** the browser can’t add headers to the handshake. Use the site’s cookie, or a short-lived ticket fetched over HTTP and put in the URL (long-lived tokens in URLs end up in logs), and have the server check the Origin header.
- **Sending:** bufferedAmount says how many bytes send() has queued but not yet sent; check it before sending large things. The WebSocket interface has no backpressure, so a flood of messages can fill memory; MDN points to WebTransport for that.
- **The UI:** show the connection state (“reconnecting…”), keep unsent messages, and re-send them with a client id after reconnecting so the server can ignore duplicates (see Idempotency).

**Example**

_One shared connection_

```
const socket = connectOnce("wss://chat.shop.example/chat?ticket=" + ticket);
const stop = socket.subscribe("chat:c_381", (message) => addToChat(message));
// in the component's cleanup: stop();
```

**මෙය වැඩ කරන හැටි**

- **App එකකට එක connection එකක්:** පොඩි client module එකක් ඒක අරිනවා; components topics වලට subscribe කරලා unmount වෙනකොට unsubscribe කරනවා. Page එකකට sockets ගොඩක් හැම server එකකම connections වැය කරනවා.
- **Authentication:** browser එකට handshake එකට headers දාන්න බැහැ. Site එකේ cookie එක පාවිච්චි කරන්න, නැත්නම් HTTP වලින් ගෙනල්ලා URL එකේ දාන කෙටි කාලීන ticket එකක් (URLs වල තියෙන දිගු කාලීන tokens logs වලට යනවා), server එක Origin header එක check කරන්න ඕනේ.
- **යවන එක:** send() queue කරලා තවම යවලා නැති bytes ගාණ bufferedAmount කියනවා; ලොකු දේවල් යවන්න කලින් ඒක බලන්න. WebSocket interface එකට backpressure නැහැ, ඒ නිසා messages ගොඩක් ආවොත් memory පිරෙන්න පුළුවන්; ඒකට MDN WebTransport පෙන්නනවා.
- **UI එක:** connection එකේ තත්වය පෙන්නන්න (“reconnecting…”), නොයැවූ messages තියාගන්න, reconnect වුණාට පස්සේ server එකට duplicates නොසලකා හරින්න පුළුවන් වෙන්න client id එකක් එක්ක ආයෙත් යවන්න (Idempotency බලන්න).

**උදාහරණය**

_Share කරන එක connection එකක්_

```
const socket = connectOnce("wss://chat.shop.example/chat?ticket=" + ticket);
const stop = socket.subscribe("chat:c_381", (message) => addToChat(message));
// in the component's cleanup: stop();
```

_Words to know:_ Subscription, Ticket authentication, Backpressure · _Message:_ Subscribe: the chat

---

## Scenarios

## Scenario: The Wi-Fi drops · Wi-Fi එක කැපෙනවා

No close frame arrives, so only a heartbeat notices the connection is dead. Then the page reconnects, catches up and re-sends what was stuck.

Close frame එකක් එන්නේ නැහැ, ඒ නිසා connection එක මැරිලා කියලා දැනගන්නේ heartbeat එකෙන් විතරයි. ඊට පස්සේ page එක ආයෙත් connect වෙලා, මඟ හැරුණු ඒවා අරගෙන, හිරවෙච්ච දේ ආයෙත් යවනවා.

### 1. A silent drop · නිහඬ කැපීමක්

**Watch:** The Shopper’s Wi-Fi changes networks. No Close frame arrives, so the page still thinks it’s connected. Its heartbeat and its next message are lost on the way; with no answer, the page gives up (“no pong · offline”) and the wire breaks.

**බලන්න:** Shopper ගේ Wi-Fi එක networks මාරු කරනවා. Close frame එකක් එන්නේ නැහැ, ඒ නිසා page එක තවමත් connect වෙලා කියලා හිතනවා. එයාගේ heartbeat එකයි ඊළඟ message එකයි අතරමඟදී නැති වෙනවා; උත්තරයක් නැති නිසා page එක අත අරිනවා (“pong නැහැ · offline”), wire එක කැඩෙනවා.

#### Beginner

**In simple words**

The phone line went quiet, but nobody hung up. You say “still there?” and hear nothing, so after a while you know the call has dropped.

**Like in real life**

Talking for a minute before noticing the call dropped in a lift.

**සරලව කිව්වොත්**

Phone line එක නිහඬ වුණා, ඒත් කවුරුත් තිබ්බේ නැහැ. ඔයා “තවමත් ඉන්නවද?” කියනවා, මුකුත් ඇහෙන්නේ නැහැ, ඒ නිසා ටික වෙලාවකට පස්සේ call එක කැපුණා කියලා දැනගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Lift එකක call එක කැපුණා කියලා දැනගන්න කලින් විනාඩියක් කතා කරනවා.

#### Advanced

**How it works**

TCP can’t tell a quiet connection from a dead one until it tries to send and times out, which can take minutes. An app heartbeat with a short deadline finds out in seconds; the close event then reports 1006.

Messages sent in the meantime sit in bufferedAmount and are lost.

**Example**

_The heartbeat deadline_

```
25 s  → {"type":"ping"}
35 s  no pong → close the socket → close event code 1006 → show “offline”
```

**මෙය වැඩ කරන හැටි**

TCP එකට නිහඬ connection එකකුයි මැරිච්ච එකකුයි අතර වෙනස යවන්න හදලා timeout වෙනකම් කියන්න බැහැ, ඒකට විනාඩි ගණනක් යන්න පුළුවන්. කෙටි deadline එකක් තියෙන app heartbeat එකක් තත්පර කීපයකින් දැනගන්නවා; ඊට පස්සේ close event එක 1006 කියනවා.

ඒ අතරේ යවන messages bufferedAmount එකේ ඉඳලා නැති වෙනවා.

**උදාහරණය**

_Heartbeat deadline එක_

```
25 s  → {"type":"ping"}
35 s  no pong → close the socket → close event code 1006 → show “offline”
```

_Words to know:_ Heartbeat, Close code · _Message:_ The page's heartbeat (lost)

---

### 2. Back online · ආයෙත් online

**Watch:** The Shopper reconnects after a backoff (“reconnecting in 2 s”), the wire opens again, it resumes after the last message it saw and re-sends the stuck message (“caught up · 2 missed · 1 re-sent”).

**බලන්න:** Backoff එකකට පස්සේ Shopper reconnect වෙනවා (“තත්පර 2 කින් reconnect”), wire එක ආයෙත් ඇරෙනවා, දැකපු අන්තිම message එකෙන් පස්සේ resume කරලා හිරවෙච්ච message එක ආයෙත් යවනවා (“2 ක් ගත්තා · 1 ක් ආයෙත් යැව්වා”).

#### Beginner

**In simple words**

You ring back, ask what you missed, and say again the thing nobody heard.

**Like in real life**

Re-sending a text that said “not delivered”.

**සරලව කිව්වොත්**

ඔයා ආයෙත් call කරලා, මඟ හැරුණේ මොනවද කියලා අහලා, කාටවත් නොඇහුණු දේ ආයෙත් කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“not delivered” කියපු text එකක් ආයෙත් යවනවා.

#### Advanced

**How it works**

Resume from the last id, then re-send unconfirmed messages with their client ids, so a message that did arrive before the drop isn’t stored twice.

**Example**

_Resume, then re-send_

```
{"type":"resume","chat":"c_381","after":"m_1046"}  → m_1047, m_1048
{"type":"message","clientId":"tmp_88","text":"Any update?"}  → stored once
```

**මෙය වැඩ කරන හැටි**

අන්තිම id එකෙන් resume කරලා, තහවුරු නොවුණු messages ඒවායේ client ids එක්ක ආයෙත් යවන්න, ඒ නිසා කැපෙන්න කලින් ගිහින් තිබුණු message එකක් දෙපාරක් save වෙන්නේ නැහැ.

**උදාහරණය**

_Resume, ඊට පස්සේ ආයෙත් යවන්න_

```
{"type":"resume","chat":"c_381","after":"m_1046"}  → m_1047, m_1048
{"type":"message","clientId":"tmp_88","text":"Any update?"}  → stored once
```

_Words to know:_ Reconnect, Resume · _Message:_ The stuck message, sent again with its client id

---

## Scenario: Without a message bus · Message bus එකක් නැතුව

The shopper and the agent are on different copies. With no bus between them, the message stops at one server.

Shopper සහ agent ඉන්නේ වෙනස් copies වල. ඒ දෙක අතර bus එකක් නැති නිසා message එක එක server එකකදී නවතිනවා.

### 1. The message stops at one server · Message එක එක server එකකදී නවතිනවා

**Watch:** There’s no Message bus. The Shopper’s message reaches the Chat server, which only knows its own connections (“agent not connected here”). The agent, on the copy, never sees it (“waiting…”).

**බලන්න:** Message bus එකක් නැහැ. Shopper ගේ message එක Chat server එකට එනවා, ඒක දන්නේ තමන්ගේ connections විතරයි (“agent මෙතන connect වෙලා නැහැ”). Copy එකේ ඉන්න agent ට ඒක කවදාවත් පේන්නේ නැහැ (“ඉන්නවා…”).

#### Beginner

**In simple words**

The two telephone exchanges don’t share a noticeboard any more, so what you say on one never reaches your friend on the other.

**Like in real life**

Leaving a note in the wrong building.

**සරලව කිව්වොත්**

දුරකථන හුවමාරු දෙක තවදුරටත් noticeboard එකක් share කරන්නේ නැහැ, ඒ නිසා ඔයා එකක කියන දේ අනිත් එකේ ඉන්න යාළුවාට කවදාවත් යන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

වැරදි ගොඩනැගිල්ලක note එකක් තියලා යනවා.

#### Advanced

**How it works**

With one server everything works, which is why this bug often appears only when a second copy is added. Sticky sessions don’t fix it: they keep each user on one server, not both people in a chat on the same one.

**Example**

_Two servers, no bus_

```
server A: the shopper says m_1049 → its own connections: the shopper only
server B: the agent is connected here → never hears about m_1049
```

**මෙය වැඩ කරන හැටි**

එක server එකක් එක්ක හැමදේම වැඩ කරනවා, ඒ නිසා තමයි මේ bug එක ගොඩක් වෙලාවට පේන්නේ දෙවෙනි copy එකක් එකතු කළාම විතරක්. Sticky sessions ඒක හදන්නේ නැහැ: ඒවා හැම user කෙනෙක්වම එක server එකක තියනවා, chat එකක ඉන්න දෙන්නම එකම server එකේ නෙවෙයි.

**උදාහරණය**

_Servers දෙකයි, bus එකක් නැහැ_

```
server A: the shopper says m_1049 → its own connections: the shopper only
server B: the agent is connected here → never hears about m_1049
```

_Words to know:_ Pub/sub, Sticky connection · _Message:_ The Shopper's message reaches server A

---

## Parts of the scene

### Shopper (shopper)

|                   | English                                                                                                                                                                                                 | සිංහල                                                                                                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                                                                  | Client                                                                                                                                                                                                    |
| Simple summary    | The chat box in the shopper's browser.                                                                                                                                                                  | Shopper ගේ browser එකේ තියෙන chat box එක.                                                                                                                                                                  |
| Like in real life | Like your end of a phone call.                                                                                                                                                                          | Phone call එකක ඔයාගේ පැත්ත වගේ.                                                                                                                                                                            |
| What it does      | Sends what you type; Shows the helper's answers straight away                                                                                                                                           | ඔයා type කරන දේ යවනවා; උදව්කාරයාගේ උත්තර කෙළින්ම පෙන්නනවා                                                                                                                                                      |
| Talks to          | Chat server                                                                                                                                                                                             | Chat server                                                                                                                                                                                               |
| Technical summary | The shop's chat widget. It opens one WebSocket, subscribes to the chat, sends heartbeats, reconnects with backoff and resumes after the last id.                                                        | කඩේ chat widget එක. එක WebSocket එකක් අරිනවා, chat එකට subscribe කරනවා, heartbeats යවනවා, backoff එක්ක ආයෙත් connect වෙනවා, අන්තිම id එකෙන් පස්සේ resume කරනවා.                                                   |
| How it works      | new WebSocket(url) starts the handshake. Messages are JSON with a type. On close it waits (backoff with jitter), reconnects, sends a resume with the last message id and re-sends anything unconfirmed. | new WebSocket(url) handshake එක පටන් ගන්නවා. Messages කියන්නේ type එකක් තියෙන JSON. Close වුණාම ඉඳලා (jitter එක්ක backoff), ආයෙත් connect වෙලා, අන්තිම message id එක එක්ක resume එකක් යවලා, තහවුරු නොවුණු දේවල් ආයෙත් යවනවා. |
| Responsibilities  | Keep one connection for the whole page; Notice a dead connection (heartbeat); Reconnect and catch up                                                                                                    | මුළු page එකටම එක connection එකක් තියාගන්න එක; මැරිච්ච connection එකක් දැනගන්න එක (heartbeat); ආයෙත් connect වෙලා මඟ හැරුණු ඒවා ගන්න එක                                                                                |
| Inputs            | Pushed messages; “typing…” and order updates                                                                                                                                                            | Push කරපු messages; “typing…” සහ order updates                                                                                                                                                             |
| Outputs           | Messages; Subscriptions; Heartbeats                                                                                                                                                                     | Messages; Subscriptions; Heartbeats                                                                                                                                                                       |
| Examples          | connected; reconnecting in 1 s; caught up · 2 missed                                                                                                                                                    | connected; reconnecting in 1 s; caught up · 2 missed                                                                                                                                                      |
| Advantages        | Sees replies the moment they're sent                                                                                                                                                                    | උත්තර යවපු ගමන්ම දකිනවා                                                                                                                                                                                       |
| Limitations       | Can't set headers on the handshake; No backpressure                                                                                                                                                     | Handshake එකට headers දාන්න බැහැ; Backpressure නැහැ                                                                                                                                                        |
| Technologies      | WebSocket, A small reconnecting client                                                                                                                                                                  |                                                                                                                                                                                                           |

### Support agent (agent)

|                   | English                                                                                                                                                                                               | සිංහල                                                                                                                                                                            |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                                                                | Client                                                                                                                                                                          |
| Simple summary    | The helper's screen at the shop.                                                                                                                                                                      | කඩේ උදව්කාරයාගේ screen එක.                                                                                                                                                       |
| Like in real life | Like the other end of the phone call.                                                                                                                                                                 | Phone call එකේ අනිත් පැත්ත වගේ.                                                                                                                                                    |
| What it does      | Reads the shopper's questions; Answers them                                                                                                                                                           | Shopper ගේ ප්‍රශ්න කියවනවා; ඒවට උත්තර දෙනවා                                                                                                                                         |
| Talks to          | Chat server; Chat server copy                                                                                                                                                                         | Chat server; Chat server copy                                                                                                                                                   |
| Technical summary | The agent console, connected the same way as the Shopper. In chapter 3 it is connected to the other server copy.                                                                                      | Agent console එක, Shopper වගේම connect වෙලා. 3 වෙනි පරිච්ඡේදයේදී ඒක connect වෙලා ඉන්නේ අනිත් server copy එකට.                                                                          |
| How it works      | Opens its own WebSocket and subscribes to the chats it is handling. Its replies go up as frames and reach the Shopper through the Chat server (and the Message bus when they're on different copies). | තමන්ගේම WebSocket එකක් අරිනවා, තමන් බලාගන්න chats වලට subscribe කරනවා. එයාගේ උත්තර frames විදිහට උඩට යනවා, Chat server එක හරහා (වෙනස් copies වල නම් Message bus එකත් හරහා) Shopper ට යනවා. |
| Responsibilities  | Handle several chats at once                                                                                                                                                                          | Chats කීපයක් එක පාර බලාගන්න එක                                                                                                                                                     |
| Inputs            | Pushed messages                                                                                                                                                                                       | Push කරපු messages                                                                                                                                                               |
| Outputs           | Replies                                                                                                                                                                                               | උත්තර                                                                                                                                                                            |
| Examples          | new message ✓                                                                                                                                                                                         | new message ✓                                                                                                                                                                   |
| Advantages        | Answers without the shopper waiting for a poll                                                                                                                                                        | Shopper poll එකක් එනකම් ඉන්නේ නැතුව උත්තර දෙනවා                                                                                                                                      |
| Limitations       | Never sees messages that stop at another server (scenario)                                                                                                                                            | වෙන server එකක නවතින messages කවදාවත් දකින්නේ නැහැ (scenario)                                                                                                                       |
| Technologies      | WebSocket, A support desk app                                                                                                                                                                         |                                                                                                                                                                                 |

### Chat server (chat)

|                   | English                                                                                                                                                                                                             | සිංහල                                                                                                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                                                                     | Backend service                                                                                                                                                                                             |
| Simple summary    | The telephone exchange that connects the calls.                                                                                                                                                                     | Calls සම්බන්ධ කරන දුරකථන හුවමාරුව.                                                                                                                                                                               |
| Like in real life | Like a switchboard operator who passes on what each person says.                                                                                                                                                    | හැමෝම කියන දේ හරි කෙනාට දෙන switchboard operator කෙනෙක් වගේ.                                                                                                                                                   |
| What it does      | Keeps everyone's line open; Passes each message to the right person                                                                                                                                                 | හැමෝගෙම line එක ඇරලා තියනවා; හැම message එකක්ම හරි කෙනාට දෙනවා                                                                                                                                                 |
| Talks to          | Shopper; Support agent; Message bus                                                                                                                                                                                 | Shopper; Support agent; Message bus                                                                                                                                                                         |
| Technical summary | Accepts the upgrade, holds the open connections, pings them, and publishes and receives messages through the Message bus.                                                                                           | Upgrade එක පිළිගන්නවා, ඇරලා තියෙන connections තියාගන්නවා, ඒවට ping කරනවා, Message bus එක හරහා messages publish කරනවා, ලබාගන්නවා.                                                                                   |
| How it works      | Each open WebSocket is a long-lived TCP connection held in memory. Incoming messages are stored and published to the chat's channel; messages from the channel are pushed to the connections that subscribed to it. | ඇරලා තියෙන හැම WebSocket එකක්ම memory එකේ තියාගන්න දිගු කාලීන TCP connection එකක්. එන messages save කරලා chat එකේ channel එකට publish කරනවා; channel එකෙන් එන messages ඒකට subscribe කරපු connections වලට push කරනවා. |
| Responsibilities  | Answer the upgrade with 101 Switching Protocols; Ping idle connections; Fan messages out to the right connections; Close cleanly (1001) when restarting                                                             | Upgrade එකට 101 Switching Protocols වලින් උත්තර දෙන එක; නිහඬ connections වලට ping කරන එක; Messages හරි connections වලට බෙදන එක; Restart වෙනකොට පිළිවෙළට වහන එක (1001)                                              |
| Inputs            | Upgrade requests; Frames from browsers; Messages from the bus                                                                                                                                                       | Upgrade requests; Browsers වලින් frames; Bus එකෙන් messages                                                                                                                                                    |
| Outputs           | Frames to browsers; PUBLISH to the bus                                                                                                                                                                              | Browsers වලට frames; Bus එකට PUBLISH                                                                                                                                                                        |
| Examples          | connections × 2; ping · every 30 s                                                                                                                                                                                  | connections × 2; ping · every 30 s                                                                                                                                                                          |
| Advantages        | Messages arrive at once, in both directions; Tiny overhead per message                                                                                                                                              | Messages දෙපැත්තටම ක්ෂණිකව එනවා; Message එකකට පොඩි overhead එකක්                                                                                                                                                 |
| Limitations       | Every open connection costs memory on one server; Needs a bus to reach users on other copies                                                                                                                        | ඇරලා තියෙන හැම connection එකකටම එක server එකක memory යනවා; වෙන copies වල ඉන්න users ලට යන්න bus එකක් ඕනේ                                                                                                        |
| Technologies      | Node.js ws, Socket.IO, Go gorilla/websocket, A managed WebSocket service                                                                                                                                            |                                                                                                                                                                                                             |

### Chat server copy (chat-b)

|                   | English                                                                                                                                                                                                             | සිංහල                                                                                                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                                                                     | Backend service                                                                                                                                                                                             |
| Simple summary    | A second telephone exchange, doing the same job for other people.                                                                                                                                                   | වෙන අයට ඒ වැඩේම කරන දෙවෙනි දුරකථන හුවමාරුවක්.                                                                                                                                                                    |
| Like in real life | Like a switchboard operator who passes on what each person says.                                                                                                                                                    | හැමෝම කියන දේ හරි කෙනාට දෙන switchboard operator කෙනෙක් වගේ.                                                                                                                                                   |
| What it does      | Keeps everyone's line open; Passes each message to the right person                                                                                                                                                 | හැමෝගෙම line එක ඇරලා තියනවා; හැම message එකක්ම හරි කෙනාට දෙනවා                                                                                                                                                 |
| Talks to          | Support agent; Message bus                                                                                                                                                                                          | Support agent; Message bus                                                                                                                                                                                  |
| Technical summary | The same code behind the load balancer. It holds other users' connections, so it hears about their chats through the Message bus.                                                                                   | Load balancer එක පිටිපස්සේ තියෙන එකම code එක. වෙන users ලගේ connections තියාගන්නවා, ඒ නිසා එයාලගේ chats ගැන දැනගන්නේ Message bus එක හරහා.                                                                           |
| How it works      | Each open WebSocket is a long-lived TCP connection held in memory. Incoming messages are stored and published to the chat's channel; messages from the channel are pushed to the connections that subscribed to it. | ඇරලා තියෙන හැම WebSocket එකක්ම memory එකේ තියාගන්න දිගු කාලීන TCP connection එකක්. එන messages save කරලා chat එකේ channel එකට publish කරනවා; channel එකෙන් එන messages ඒකට subscribe කරපු connections වලට push කරනවා. |
| Responsibilities  | Answer the upgrade with 101 Switching Protocols; Ping idle connections; Fan messages out to the right connections; Close cleanly (1001) when restarting                                                             | Upgrade එකට 101 Switching Protocols වලින් උත්තර දෙන එක; නිහඬ connections වලට ping කරන එක; Messages හරි connections වලට බෙදන එක; Restart වෙනකොට පිළිවෙළට වහන එක (1001)                                              |
| Inputs            | Upgrade requests; Frames from browsers; Messages from the bus                                                                                                                                                       | Upgrade requests; Browsers වලින් frames; Bus එකෙන් messages                                                                                                                                                    |
| Outputs           | Frames to browsers; PUBLISH to the bus                                                                                                                                                                              | Browsers වලට frames; Bus එකට PUBLISH                                                                                                                                                                        |
| Examples          | connections × 2; ping · every 30 s                                                                                                                                                                                  | connections × 2; ping · every 30 s                                                                                                                                                                          |
| Advantages        | Messages arrive at once, in both directions; Tiny overhead per message                                                                                                                                              | Messages දෙපැත්තටම ක්ෂණිකව එනවා; Message එකකට පොඩි overhead එකක්                                                                                                                                                 |
| Limitations       | Every open connection costs memory on one server; Needs a bus to reach users on other copies                                                                                                                        | ඇරලා තියෙන හැම connection එකකටම එක server එකක memory යනවා; වෙන copies වල ඉන්න users ලට යන්න bus එකක් ඕනේ                                                                                                        |
| Technologies      | Node.js ws, Socket.IO, Go gorilla/websocket, A managed WebSocket service                                                                                                                                            |                                                                                                                                                                                                             |

### Message bus (bus)

|                   | English                                                                                                                                                      | සිංහල                                                                                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Pub/sub                                                                                                                                                      | Pub/sub                                                                                                                                                  |
| Simple summary    | The noticeboard both telephone exchanges read.                                                                                                               | දුරකථන හුවමාරු දෙකම කියවන noticeboard එක.                                                                                                                    |
| Like in real life | Like a shared noticeboard between two school buildings.                                                                                                      | පාසල් ගොඩනැගිලි දෙකක් share කරන noticeboard එකක් වගේ.                                                                                                         |
| What it does      | Takes a message from one server; Gives it to every server that's listening                                                                                   | එක server එකකින් message එකක් ගන්නවා; අහගෙන ඉන්න හැම server එකකටම ඒක දෙනවා                                                                                    |
| Talks to          | Chat server; Chat server copy                                                                                                                                | Chat server; Chat server copy                                                                                                                            |
| Technical summary | Publish/subscribe between the server copies, Redis-style. Each copy subscribes to the chats its users are in and publishes every message it receives.        | Server copies අතර publish/subscribe, Redis වගේ. හැම copy එකක්ම තමන්ගේ users ඉන්න chats වලට subscribe කරලා, ලැබෙන හැම message එකක්ම publish කරනවා.            |
| How it works      | PUBLISH chat:c_381 sends the message to every subscriber of that channel at that moment. Redis pub/sub keeps nothing: a copy that isn't listening misses it. | PUBLISH chat:c_381 ඒ මොහොතේ ඒ channel එකට subscribe කරලා ඉන්න හැමෝටම message එක යවනවා. Redis pub/sub මුකුත් තියාගන්නේ නැහැ: අහගෙන නැති copy එකකට ඒක මඟ හැරෙනවා. |
| Responsibilities  | Fan messages out between copies                                                                                                                              | Copies අතර messages බෙදන එක                                                                                                                              |
| Inputs            | PUBLISH from any copy                                                                                                                                        | ඕනෑම copy එකකින් PUBLISH                                                                                                                                   |
| Outputs           | Messages to every subscribed copy                                                                                                                            | Subscribe කරපු හැම copy එකකටම messages                                                                                                                    |
| Examples          | chat:c_381 · 2 subscribers                                                                                                                                   | chat:c_381 · 2 subscribers                                                                                                                               |
| Advantages        | Any copy can reach any user                                                                                                                                  | ඕනෑම copy එකකට ඕනෑම user කෙනෙක්ට යන්න පුළුවන්                                                                                                                 |
| Limitations       | Pub/sub alone is fire-and-forget                                                                                                                             | Pub/sub තනියම fire-and-forget                                                                                                                             |
| Technologies      | Redis pub/sub, Redis Streams, Kafka, NATS                                                                                                                    |                                                                                                                                                          |

## Words to know

| Term                    | English                                                                                                              | සිංහල                                                                                                                  |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Polling                 | Asking the server on a timer whether anything is new.                                                                | මොනවා හරි අලුත් දෙයක් තියෙනවද කියලා timer එකකට server එකෙන් අහන එක.                                                          |
| Latency                 | How long it takes from something happening to someone seeing it.                                                     | දෙයක් වෙලා කෙනෙක් ඒක දකින්න ගතවෙන කාලය.                                                                                   |
| Long polling            | A request the server holds open until there is news (or a timeout); the client asks again straight away.             | News එකක් එනකම් (නැත්නම් timeout එකක් වෙනකම්) server එක ඇරලා තියාගන්න request එකක්; client එක කෙළින්ම ආයෙත් අහනවා.                |
| Server-Sent Events      | One HTTP response that stays open and carries events from the server, as text/event-stream. One way only.            | ඇරලා තියෙන, server එකෙන් events ගේන එක HTTP response එකක්, text/event-stream විදිහට. එක පැත්තට විතරයි.                        |
| EventSource             | The browser API for Server-Sent Events; it reconnects by itself and sends Last-Event-ID to resume.                   | Server-Sent Events වලට browser API එක; තනියම reconnect වෙලා resume කරන්න Last-Event-ID යවනවා.                           |
| Handshake               | The HTTP request and response that turn a connection into a WebSocket.                                               | Connection එකක් WebSocket එකක් බවට පත් කරන HTTP request එකයි response එකයි.                                                |
| Upgrade                 | The HTTP header a client uses to ask to switch protocols, here to websocket.                                         | Protocols මාරු කරන්න client එකක් ඉල්ලන HTTP header එක, මෙතන websocket එකට.                                                |
| 101 Switching Protocols | The server's answer that accepts the upgrade; after it, the connection speaks WebSocket.                             | Upgrade එක පිළිගන්න server එකේ උත්තරේ; ඊට පස්සේ connection එක WebSocket කතා කරනවා.                                         |
| Full duplex             | Both sides can send at any time, at the same time.                                                                   | දෙපැත්තටම ඕනෑම වෙලාවක, එකම වෙලාවේ යවන්න පුළුවන්.                                                                           |
| Frame                   | The unit a WebSocket message travels in, with a 2 to 14 byte header instead of HTTP headers.                         | WebSocket message එකක් යන ඒකකය, HTTP headers වෙනුවට bytes 2 සිට 14 දක්වා header එකක් එක්ක.                                  |
| Ping/pong               | Control frames: one side sends a ping, the other must answer with a pong. A keepalive and a liveness check.          | Control frames: එක පැත්තක් ping එකක් යවනවා, අනිත් පැත්ත pong එකකින් උත්තර දෙන්නම ඕනේ. Keepalive එකක් සහ ජීවත්ද කියලා බලන check එකක්. |
| Heartbeat               | A small message sent regularly so each side notices quickly when the other has gone.                                 | අනිත් පැත්ත නැති වුණාම ඉක්මනින් දැනගන්න නිතර යවන පොඩි message එකක්.                                                               |
| Idle timeout            | How long a proxy keeps a quiet connection open before closing it (60 s by default in NGINX).                         | Proxy එකක් නිහඬ connection එකක් වහන්න කලින් කොච්චර වෙලා ඇරලා තියනවද (NGINX වල default එක තත්පර 60).                            |
| Close code              | The number that says why a WebSocket closed: 1000 normal, 1001 going away, 1006 closed abnormally.                   | WebSocket එකක් වැහුණේ ඇයි කියන අංකය: 1000 සාමාන්‍යයි, 1001 යනවා, 1006 අසාමාන්‍ය විදිහට වැහුණා.                                  |
| Reconnect               | Opening a new connection after one ends, waiting longer after each failure.                                          | එකක් ඉවර වුණාම අලුත් connection එකක් අරින එක, හැම අසාර්ථකත්වයකටම පස්සේ වැඩිපුර ඉඳලා.                                             |
| Resume                  | Asking for the messages after the last one seen, so nothing is lost while disconnected.                              | අන්තිමට දැකපු එකට පස්සේ messages ඉල්ලන එක, ඒ නිසා disconnect වෙලා ඉන්නකොට මුකුත් නැති වෙන්නේ නැහැ.                                |
| Sticky connection       | A WebSocket stays on the server it connected to for its whole life; the load balancer only chooses once.             | WebSocket එකක් මුළු ජීවිත කාලයම connect වුණු server එකේම ඉන්නවා; load balancer එක තෝරන්නේ එක පාරයි.                             |
| Pub/sub                 | Publish/subscribe: senders publish to a channel and every subscriber of the channel receives it.                     | Publish/subscribe: යවන අය channel එකකට publish කරනවා, ඒ channel එකේ හැම subscriber කෙනෙක්ටම ඒක ලැබෙනවා.                |
| Fan-out                 | Delivering one message to many receivers.                                                                            | එක message එකක් ලබන්නන් ගොඩකට දෙන එක.                                                                                    |
| Subscription            | Asking to receive the messages of one topic over a shared connection.                                                | Share කරන connection එකක් හරහා එක topic එකක messages ලබාගන්න ඉල්ලන එක.                                                   |
| Ticket authentication   | A short-lived, single-use token fetched over HTTP and put in the WebSocket URL, since the browser can't add headers. | Browser එකට headers දාන්න බැරි නිසා, HTTP වලින් ගෙනල්ලා WebSocket URL එකේ දාන කෙටි කාලීන, එක පාරක් විතරක් පාවිච්චි කරන token එකක්.   |
| Backpressure            | A way for a slow receiver to make the sender slow down. The WebSocket interface has none.                            | හෙමින් ලබන කෙනෙක්ට යවන කෙනාගේ වේගය අඩු කරන්න තියෙන ක්‍රමයක්. WebSocket interface එකට ඒක නැහැ.                                 |

## Message captions

| Message           | English                                           | සිංහල                                            |
| ----------------- | ------------------------------------------------- | ----------------------------------------------- |
| poll              | The Shopper asks: anything new?                   | Shopper අහනවා: මොනවා හරි අලුත් දෙයක් තියෙනවද?        |
| poll-empty        | Nothing new                                       | අලුත් දෙයක් නැහැ                                   |
| poll-news         | The agent's message                               | Agent ගේ message එක                             |
| agent-says        | The agent writes a message                        | Agent message එකක් ලියනවා                         |
| long-poll         | The Shopper asks, and the request waits for news  | Shopper අහනවා, request එක news එනකම් ඉන්නවා       |
| sse-open          | The Shopper opens an event stream                 | Shopper event stream එකක් අරිනවා                  |
| agent-says-2      | The agent writes again                            | Agent ආයෙත් ලියනවා                                |
| sse-event         | The server pushes an event down the stream        | Server එක stream එක දිගේ event එකක් push කරනවා    |
| post-message      | The Shopper's reply goes up as a separate request | Shopper ගේ උත්තරේ වෙනම request එකක් විදිහට යනවා     |
| upgrade           | The Shopper asks to switch to a WebSocket         | Shopper WebSocket එකකට මාරු වෙන්න ඉල්ලනවා          |
| switching         | 101: the connection is now a WebSocket            | 101: connection එක දැන් WebSocket එකක්            |
| shopper-says      | The Shopper's message                             | Shopper ගේ message එක                           |
| push-to-agent     | The server pushes it to the agent                 | Server එක ඒක agent ට push කරනවා                 |
| agent-replies     | The agent's reply                                 | Agent ගේ උත්තරේ                                  |
| push-to-shopper   | The server pushes the reply to the Shopper        | Server එක උත්තරේ Shopper ට push කරනවා            |
| ping              | Ping: still there?                                | Ping: තවමත් ඉන්නවද?                               |
| pong              | Pong: yes                                         | Pong: ඔව්                                        |
| close-1001        | Close 1001: going away                            | Close 1001: යනවා (going away)                   |
| resume            | Resume after the last message seen                | අන්තිමට දැකපු message එකෙන් පස්සේ ඉඳන් resume කරනවා   |
| missed            | The two missed messages                           | මඟ හැරුණු messages දෙක                            |
| shopper-says-3    | The Shopper's message reaches server A            | Shopper ගේ message එක server A ට එනවා           |
| publish           | Server A publishes it on the chat's channel       | Server A ඒක chat එකේ channel එකට publish කරනවා  |
| deliver           | The bus delivers it to server B                   | Bus එක ඒක server B ට දෙනවා                      |
| push-to-agent-3   | Server B pushes it to the agent                   | Server B ඒක agent ට push කරනවා                  |
| agent-replies-3   | The agent's reply reaches server B                | Agent ගේ උත්තරේ server B ට එනවා                  |
| publish-reply     | Server B publishes the reply                      | Server B උත්තරේ publish කරනවා                    |
| deliver-reply     | The bus delivers it to server A                   | Bus එක ඒක server A ට දෙනවා                      |
| push-to-shopper-3 | Server A pushes it to the Shopper                 | Server A ඒක Shopper ට push කරනවා                |
| subscribe-chat    | Subscribe: the chat                               | Subscribe: chat එක                              |
| subscribe-order   | Subscribe: the order's status                     | Subscribe: order එකේ status එක                  |
| subscribe-typing  | Subscribe: “typing…”                              | Subscribe: “typing…”                            |
| push-typing       | The agent is typing                               | Agent type කරනවා                                |
| push-order        | The order is out for delivery                     | Order එක deliver කරන්න පිටත් වුණා                   |
| app-ping          | The page's heartbeat (lost)                       | Page එකේ heartbeat එක (නැති වුණා)                 |
| stuck-message     | A message that never leaves (lost)                | කවදාවත් යන්නේ නැති message එකක් (නැති වුණා)           |
| resend            | The stuck message, sent again with its client id  | හිරවෙච්ච message එක, client id එකත් එක්ක ආයෙත් යවනවා |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge          | English                          | සිංහල                           |
| -------------- | -------------------------------- | ------------------------------ |
| polls          | polls × {count}                  | polls × {count}                |
| polls-news     | polls × {count} · new × 1        | polls × {count} · අලුත් × 1      |
| empty-answers  | empty answers × {count}          | හිස් උත්තර × {count}              |
| stored         | agent's message stored           | agent ගේ message එක save කළා   |
| waiting-news   | waiting for news                 | news එනකම් ඉන්නවා                |
| asks-again     | got it · asks again              | ලැබුණා · ආයෙත් අහනවා             |
| one-way        | one way · replies by POST        | එක පැත්තයි · උත්තර POST වලින්       |
| connected      | connected                        | connected                      |
| frames         | frames × {count}                 | frames × {count}               |
| ping-every     | ping · every 30 s                | ping · තත්පර 30 කට සැරයක්        |
| deploying      | restarting for a deploy          | deploy එකකට restart වෙනවා      |
| reconnecting   | reconnecting in {count} s        | තත්පර {count} කින් reconnect      |
| caught-up      | caught up · 2 missed             | අල්ලගත්තා · 2 ක් මඟ හැරුණා         |
| subscribers    | chat:c_381 · 2 subscribers       | chat:c_381 · subscribers 2     |
| received       | new message ✓                    | අලුත් message එකක් ✓              |
| one-connection | 1 connection                     | connection 1                   |
| subscriptions  | 1 connection · 3 subscriptions   | connection 1 · subscriptions 3 |
| wifi-changed   | Wi-Fi changed                    | Wi-Fi මාරු වුණා                  |
| waiting-pong   | heartbeat sent · waiting         | heartbeat යැව්වා · ඉන්නවා        |
| offline        | no pong · offline                | pong නැහැ · offline            |
| resent         | caught up · 2 missed · 1 re-sent | 2 ක් ගත්තා · 1 ක් ආයෙත් යැව්වා      |
| waiting        | waiting…                         | ඉන්නවා…                         |
| nobody-here    | agent not connected here         | agent මෙතන connect වෙලා නැහැ   |
