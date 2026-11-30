# Server-Sent Events (SSE) module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/server-sent-events/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [server-sent-events.md](server-sent-events.md).

---

## Main path

## A stream over HTTP · HTTP උඩින් stream එකක්

### 1. One request, an answer that never ends · එක request එකක්, ඉවර නොවෙන උත්තරයක්

**Watch:** The order page sends one GET through the Reverse proxy to Order updates. The answer is 200, text/event-stream, but it doesn’t end: both wires stay open, and the first event arrives (“status: packed”).

**බලන්න:** Order page එක Reverse proxy එක හරහා Order updates වලට එක GET එකක් යවනවා. උත්තරේ 200, text/event-stream, ඒත් ඒක ඉවර වෙන්නේ නැහැ: wires දෙකම ඇරලාම තියෙනවා, පළවෙනි event එක එනවා (“status: packed”).

#### Beginner

**In simple words**

You ask the shop once: “tell me about my parcel”. The shop doesn’t hang up. It keeps the line open, and whenever something happens to your parcel, it tells you.

**Like in real life**

A radio. You tune in once, and it keeps talking to you.

**සරලව කිව්වොත්**

ඔයා කඩෙන් එක පාරක් අහනවා: “මගේ parcel එක ගැන කියන්න”. කඩේ phone එක තියන්නේ නැහැ. Line එක ඇරලාම තියාගෙන, ඔයාගේ parcel එකට මොනවා හරි වුණාම ඔයාට කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Radio එකක්. ඔයා එක පාරක් tune කරනවා, ඒක දිගටම ඔයාට කතා කරනවා.

#### Advanced

**How it works**

Server-Sent Events is plain HTTP. The page creates an EventSource, which sends a GET asking for text/event-stream. The server answers 200 with Content-Type: text/event-stream and never ends the response; it writes events into it as they happen. Events are always UTF-8 text, and each one ends with a blank line.

Because it’s ordinary HTTP, it uses what the site already has: cookies for login, the same proxies, HTTP/2. MDN calls it a one-way connection: the page can’t send anything back on it.

**Example**

_Open a stream_

```
const source = new EventSource("/orders/7731/events");
source.onmessage = (event) => console.log(event.data);
```

**මෙය වැඩ කරන හැටි**

Server-Sent Events කියන්නේ සාමාන්‍ය HTTP. Page එක EventSource එකක් හදනවා, ඒක text/event-stream ඉල්ලලා GET එකක් යවනවා. Server එක Content-Type: text/event-stream එක්ක 200 උත්තර දෙනවා, response එක කවදාවත් ඉවර කරන්නේ නැහැ; events වෙන ගමන් ඒකට ලියනවා. Events හැමවෙලේම UTF-8 text, හැම එකක්ම හිස් line එකකින් ඉවර වෙනවා.

සාමාන්‍ය HTTP නිසා, site එකේ දැනටමත් තියෙන දේවල් පාවිච්චි කරනවා: login වලට cookies, එකම proxies, HTTP/2. MDN ඒකට කියන්නේ එක පැත්තකට යන connection එකක් කියලා: page එකට ඒකෙන් ආපහු මුකුත් යවන්න බැහැ.

**උදාහරණය**

_Stream එකක් අරිනවා_

```
const source = new EventSource("/orders/7731/events");
source.onmessage = (event) => console.log(event.data);
```

_Words to know:_ Server-Sent Events, EventSource, Event stream · _Message:_ 200, text/event-stream: the response stays open

---

### 2. Events on the wire · Wire එකේ events

**Watch:** The Courier taps “Shipped”: an ordinary POST to Order updates, answered at once. Order updates stores event 42 in the Event log and pushes it down the open stream (“status: shipped”). A second, named event follows (“eta 14:30”).

**බලන්න:** Courier “Shipped” tap කරනවා: Order updates වලට සාමාන්‍ය POST එකක්, එවෙලේම උත්තරයක්. Order updates event 42 Event log එකේ save කරලා ඇරලා තියෙන stream එක දිගේ push කරනවා (“status: shipped”). ඊට පස්සේ නමක් තියෙන තව event එකක් එනවා (“eta 14:30”).

#### Beginner

**In simple words**

The shop’s news arrives as little notes. Each note has a number, a label like “status”, and the news itself, and an empty line means “this note is finished”.

The courier can’t talk into your radio. To tell the shop something, the courier rings the shop on an ordinary phone.

**Like in real life**

A radio station takes calls on a phone line and reads them out on air.

**සරලව කිව්වොත්**

කඩේ news එන්නේ පොඩි notes විදිහට. හැම note එකකම අංකයක්, “status” වගේ label එකක්, news එක තියෙනවා, හිස් line එකක් කියන්නේ “මේ note එක ඉවරයි” කියන එක.

Courier ට ඔයාගේ radio එකට කතා කරන්න බැහැ. කඩේට මොනවා හරි කියන්න, courier සාමාන්‍ය phone එකකින් කඩේට call කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Radio station එකක් phone line එකකින් calls අරගෙන ඒවා on air කියවනවා.

#### Advanced

**How it works**

Each event is a few field: value lines, then a blank line:

- **data::** the content; several data: lines are joined with a newline.
- **event::** names the event, for addEventListener("status", …); without it the event is a message event (onmessage).
- **id::** sets the page’s last event id (step 4).
- **retry::** sets the reconnection time in milliseconds (step 3).
- **::** a line starting with a colon is a comment and is ignored (step 5).

Sending is separate: the Courier’s update is an ordinary request, answered at once. The stream only carries the server’s events.

**Example**

_Two events, and the listeners_

```
id: 42
event: status
data: {"order":"7731","status":"shipped"}

event: eta
data: {"order":"7731","eta":"14:30"}

source.addEventListener("status", (e) => setStatus(JSON.parse(e.data).status));
source.addEventListener("eta", (e) => setEta(JSON.parse(e.data).eta));
```

**මෙය වැඩ කරන හැටි**

හැම event එකක්ම field: value lines කිහිපයක්, ඊට පස්සේ හිස් line එකක්:

- **data::** content එක; data: lines කිහිපයක් තිබ්බොත් newline එකකින් එකතු කරනවා.
- **event::** event එකට නමක් දෙනවා, addEventListener("status", …) වලට; ඒක නැත්නම් event එක message event එකක් (onmessage).
- **id::** page එකේ අන්තිම event id එක දානවා (පියවර 4).
- **retry::** reconnection time එක milliseconds වලින් දානවා (පියවර 3).
- **::** colon එකකින් පටන් ගන්න line එකක් comment එකක්, ඒක නොසලකනවා (පියවර 5).

යවන එක වෙනමයි: Courier ගේ update එක සාමාන්‍ය request එකක්, එවෙලේම උත්තරයක් එනවා. Stream එක ගෙනියන්නේ server එකේ events විතරයි.

**උදාහරණය**

_Events දෙකක්, listeners එක්ක_

```
id: 42
event: status
data: {"order":"7731","status":"shipped"}

event: eta
data: {"order":"7731","eta":"14:30"}

source.addEventListener("status", (e) => setStatus(JSON.parse(e.data).status));
source.addEventListener("eta", (e) => setEta(JSON.parse(e.data).eta));
```

_Words to know:_ Event, Named event, Event id · _Message:_ Event 42: shipped

---

## Staying connected · සම්බන්ධ වෙලාම ඉන්න

### 3. Reconnecting by itself · තනියම reconnect වෙනවා

**Watch:** Order updates restarts for a deploy and the stream ends; both wires turn broken. The page waits (“reconnecting in 5 s”), then sends the GET again by itself, and the stream opens again. No code in the page did this.

**බලන්න:** Order updates deploy එකකට restart වෙනවා, stream එක ඉවර වෙනවා; wires දෙකම කැඩෙනවා. Page එක ඉන්නවා (“තත්පර 5 කින් reconnect”), ඊට පස්සේ තනියම ආයෙත් GET එක යවනවා, stream එක ආයෙත් ඇරෙනවා. Page එකේ code එකක් මේක කළේ නැහැ.

#### Beginner

**In simple words**

If the line goes quiet, your phone waits a little and rings the shop back all by itself. You don’t have to do anything.

**Like in real life**

A radio that finds the station again after you drive out of a tunnel.

**සරලව කිව්වොත්**

Line එක නිහඬ වුණොත්, ඔයාගේ phone එක ටිකක් ඉඳලා තනියම කඩේට ආයෙත් call කරනවා. ඔයාට මුකුත් කරන්න ඕනේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Tunnel එකෙන් එළියට ආවම ආයෙත් station එක හොයාගන්න radio එකක්.

#### Advanced

**How it works**

When the response ends or the network fails, EventSource fires an error event, sets readyState to CONNECTING, waits the reconnection time, and reconnects. The default is up to the browser (the spec says probably a few seconds); the server sets it with retry: in milliseconds. Browsers may wait longer after repeated failures.

- **Ending the response doesn’t stop the browser:** it reconnects. To stop it, the server answers the reconnect with 204 No Content.
- **Any answer that isn’t a 200 text/event-stream:** (a 500, a login page, application/json) fails the connection: readyState becomes CLOSED and the browser never retries. The page has to notice that in onerror.

**Example**

_A deploy, and what a 503 would do_

```
0 s   stream ends (deploy)         → error event, readyState CONNECTING
5 s   GET /orders/7731/events      → 200 text/event-stream → open again

if instead → 503 Service Unavailable → readyState CLOSED, no more retries
```

**මෙය වැඩ කරන හැටි**

Response එක ඉවර වුණාම නැත්නම් network එක fail වුණාම, EventSource error event එකක් fire කරලා, readyState එක CONNECTING කරලා, reconnection time එක ඉඳලා reconnect වෙනවා. Default එක browser එකට භාරයි (spec එක කියන්නේ බොහෝවිට තත්පර කිහිපයක් කියලා); server එක retry: එකෙන් milliseconds වලින් ඒක දානවා. දිගටම fail වුණොත් browsers තව ටිකක් වැඩිපුර ඉන්න පුළුවන්.

- **Response එක ඉවර කළාට browser එක නවතින්නේ නැහැ:** ඒක reconnect වෙනවා. නවත්තන්න නම්, server එක reconnect එකට 204 No Content උත්තර දෙනවා.
- **200 text/event-stream නොවෙන ඕනෑම උත්තරයක්:** (500 එකක්, login page එකක්, application/json) connection එක fail කරනවා: readyState එක CLOSED වෙනවා, browser එක ආයෙත් කවදාවත් try කරන්නේ නැහැ. Page එකට ඒක onerror එකේදී දැනගන්න වෙනවා.

**උදාහරණය**

_Deploy එකක්, සහ 503 එකක් කරන දේ_

```
0 s   stream ends (deploy)         → error event, readyState CONNECTING
5 s   GET /orders/7731/events      → 200 text/event-stream → open again

if instead → 503 Service Unavailable → readyState CLOSED, no more retries
```

_Words to know:_ Reconnection time, readyState · _Message:_ The browser reconnects by itself, with Last-Event-ID

---

### 4. Picking up where you left off · නැවතුණු තැනින් පටන් ගන්නවා

**Watch:** While the page was away, the Courier tapped “Out for delivery”. Order updates stored event 43, but there was no stream to send it down. The page reconnects with Last-Event-ID: 42; Order updates reads the log after 42 and sends 43 first (“caught up · 1 missed”).

**බලන්න:** Page එක නැති වෙලාවේ, Courier “Out for delivery” tap කළා. Order updates event 43 save කළා, ඒත් ඒක යවන්න stream එකක් තිබ්බේ නැහැ. Page එක Last-Event-ID: 42 එක්ක reconnect වෙනවා; Order updates 42 න් පස්සේ log එක කියවලා මුලින්ම 43 යවනවා (“අල්ලගත්තා · 1 ක් මඟ හැරුණා”).

#### Beginner

**In simple words**

When your phone rings the shop back, it says: “the last note I got was number 42”. The shop looks in its notebook and reads you every note after 42.

**Like in real life**

Asking “what did I miss?” when you come back into the room.

**සරලව කිව්වොත්**

ඔයාගේ phone එක කඩේට ආයෙත් call කරනකොට කියනවා: “මට අන්තිමට ලැබුණේ 42 වෙනි note එක”. කඩේ notebook එක බලලා 42 න් පස්සේ හැම note එකක්ම ඔයාට කියවනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කාමරේට ආපහු ආවම “මට මොනවද මඟ හැරුණේ?” කියලා අහනවා.

#### Advanced

**How it works**

The browser remembers the id: of the last event it received. When it reconnects (not on the first connection), it sends that id in the Last-Event-ID request header. The browser only reports the id; resuming is the server’s job:

- Give events ordered ids per stream (a sequence number, or a log offset).
- Keep recent events where every server can read them (a table, a Redis stream, Kafka), for longer than a typical gap.
- On reconnect, send everything after Last-Event-ID, then continue live.
- If that id is older than the log, send a snapshot (the current status) instead of pretending nothing was missed.

Events around the gap can arrive twice, so the page should treat an event it has already applied as a no-op (see Idempotency).

**Example**

_The reconnect, and the replayed event_

```
GET /orders/7731/events HTTP/1.1
Last-Event-ID: 42

id: 43
event: status
data: {"order":"7731","status":"out-for-delivery"}

```

**මෙය වැඩ කරන හැටි**

Browser එක අන්තිමට ලැබුණු event එකේ id: එක මතක තියාගන්නවා. Reconnect වෙනකොට (පළවෙනි connection එකේදී නෙවෙයි), ඒ id එක Last-Event-ID request header එකේ යවනවා. Browser එක කරන්නේ id එක කියන එක විතරයි; resume කරන එක server එකේ වැඩේ:

- Stream එකකට events වලට පිළිවෙළට ids දෙන්න (sequence number එකක්, නැත්නම් log offset එකක්).
- අලුත් events හැම server එකකටම කියවන්න පුළුවන් තැනක තියාගන්න (table එකක්, Redis stream එකක්, Kafka), සාමාන්‍ය කැපීමකට වඩා දිග කාලයක්.
- Reconnect වුණාම, Last-Event-ID න් පස්සේ හැමදේම යවලා, ඊට පස්සේ live දිගටම යන්න.
- ඒ id එක log එකට වඩා පරණ නම්, මුකුත් මඟ හැරුණේ නැහැ වගේ ඉන්නේ නැතුව snapshot එකක් (දැන් තියෙන status එක) යවන්න.

කැපීම වටේ events දෙපාරක් එන්න පුළුවන්, ඒ නිසා page එක කලින් apply කරපු event එකක් ආවොත් මුකුත් නොකර ඉන්න ඕනේ (Idempotency බලන්න).

**උදාහරණය**

_Reconnect එක, සහ replay කරපු event එක_

```
GET /orders/7731/events HTTP/1.1
Last-Event-ID: 42

id: 43
event: status
data: {"order":"7731","status":"out-for-delivery"}

```

_Words to know:_ Last-Event-ID, Resume, Snapshot · _Message:_ Event 43, sent first after reconnecting

---

### 5. Keeping the line alive, and ending it · Line එක ජීවත්ව තියාගන්නවා, ඊට පස්සේ ඉවර කරනවා

**Watch:** Nothing happens for a while. Every 15 seconds Order updates sends a comment line, “: ping”, through the proxy, so its idle timer never runs out (“idle timer reset”). Then the parcel is delivered (event 44); the page calls close() and the wires close.

**බලන්න:** ටික වෙලාවක් මුකුත් වෙන්නේ නැහැ. තත්පර 15 කට සැරයක් Order updates proxy එක හරහා comment line එකක් යවනවා, “: ping”, ඒ නිසා proxy එකේ idle timer එක කවදාවත් ඉවර වෙන්නේ නැහැ (“idle timer reset”). ඊට පස්සේ parcel එක deliver වෙනවා (event 44); page එක close() call කරනවා, wires වැහෙනවා.

#### Beginner

**In simple words**

When there’s nothing to say for a long time, the shop says “still here!” every now and then, so nobody thinks the call has ended. When your parcel arrives, you say goodbye and hang up.

**Like in real life**

A pilot who keeps saying “we’re still on our way” on a long flight.

**සරලව කිව්වොත්**

ගොඩක් වෙලා කියන්න දෙයක් නැති වුණාම, call එක ඉවරයි කියලා කවුරුත් හිතන්නේ නැති වෙන්න කඩේ වෙලාවකට සැරයක් “තාම ඉන්නවා!” කියනවා. ඔයාගේ parcel එක ආවම, ඔයා bye කියලා phone එක තියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දිග flight එකක “අපි තාම යනවා” කියලා දිගටම කියන pilot කෙනෙක්.

#### Advanced

**How it works**

Proxies close connections that stay quiet: NGINX’s proxy_read_timeout is 60 seconds by default, counted between two reads from the server. The WHATWG spec suggests a comment line every 15 seconds or so to keep such proxies happy.

A comment fires no event, so the page never sees it. If the page itself needs to notice a stream that has silently died, send a real event: heartbeat and reset a timer on each one.

- **The page ends it:** source.close() sets readyState to CLOSED, and it never reconnects.
- **The server ends it:** it can’t just end the response (the browser would reconnect); it answers the next reconnect with 204.

**Example**

_A heartbeat, the last event, and close()_

```
: ping            ← every 15 s; ignored by EventSource

id: 44
event: status
data: {"order":"7731","status":"delivered"}

source.addEventListener("status", (e) => {
  if (JSON.parse(e.data).status === "delivered") source.close();
});
```

**මෙය වැඩ කරන හැටි**

Proxies නිහඬව තියෙන connections වහනවා: NGINX ගේ proxy_read_timeout default විදිහට තත්පර 60 යි, server එකෙන් කියවන දෙපාරක් අතර ගණන් කරනවා. ඒ වගේ proxies සතුටින් තියාගන්න WHATWG spec එක යෝජනා කරන්නේ තත්පර 15 කට විතර සැරයක් comment line එකක්.

Comment එකක් event එකක් fire කරන්නේ නැහැ, ඒ නිසා page එක ඒක කවදාවත් දකින්නේ නැහැ. නිහඬව මැරිච්ච stream එකක් page එකටම දැනගන්න ඕනේ නම්, ඇත්ත event: heartbeat එකක් යවලා හැම එකකටම timer එකක් reset කරන්න.

- **Page එක ඉවර කරනවා:** source.close() readyState එක CLOSED කරනවා, ආයෙත් කවදාවත් reconnect වෙන්නේ නැහැ.
- **Server එක ඉවර කරනවා:** ඒකට response එක ඉවර කරලා විතරක් බැහැ (browser එක reconnect වෙනවා); ඊළඟ reconnect එකට 204 උත්තර දෙනවා.

**උදාහරණය**

_Heartbeat එකක්, අන්තිම event එක, සහ close()_

```
: ping            ← every 15 s; ignored by EventSource

id: 44
event: status
data: {"order":"7731","status":"delivered"}

source.addEventListener("status", (e) => {
  if (JSON.parse(e.data).status === "delivered") source.close();
});
```

_Words to know:_ Heartbeat, Idle timeout, Comment line · _Message:_ A comment line: keeps the line busy

---

## In practice · ඇත්ත ලෝකයේදී

### 6. Through a proxy · Proxy එකක් හරහා

**Watch:** The stream’s response carries X-Accel-Buffering: no. Event 42 passes the proxy’s Forward station at once and reaches the page the moment it is sent (“passes straight through”).

**බලන්න:** Stream එකේ response එකේ X-Accel-Buffering: no තියෙනවා. Event 42 proxy එකේ Forward station එක එවෙලේම පහු කරලා, යවපු ගමන්ම page එකට එනවා (“එවෙලේම පහු කරනවා”).

#### Beginner

**In simple words**

The postman in the middle has to hand over each note as soon as he gets it, not wait until his bag is full.

**Like in real life**

A relay race: you pass the baton on at once, you don’t collect three first.

**සරලව කිව්වොත්**

මැද ඉන්න තැපැල්කාරයා හැම note එකක්ම ලැබුණු ගමන් දෙන්න ඕනේ, බෑග් එක පිරෙනකම් ඉන්න හොඳ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Relay race එකක්: baton එක එවෙලේම දෙනවා, තුනක් එකතු කරන්නේ නැහැ.

#### Advanced

**How it works**

Reverse proxies buffer responses by default: NGINX’s proxy_buffering is on, so it reads the server’s response into buffers before passing it on. That’s good for ordinary pages and wrong for a stream: events wait in the buffer (see the scenario).

Turn it off for the stream’s location (proxy_buffering off;), or per response with the X-Accel-Buffering: no header, which NGINX reads unless told to ignore it. Keep the read timeout above the heartbeat interval.

Watch for other layers that collect bytes before sending them, such as compression middleware. The WHATWG spec also warns that chunking done by a layer that doesn’t know about the timing can hurt.

**Example**

_NGINX, for the stream’s location_

```
location /orders/ {
    proxy_pass http://order-updates;
    proxy_buffering off;
    proxy_read_timeout 60s;   # heartbeats every 15 s keep it alive
}
```

**මෙය වැඩ කරන හැටි**

Reverse proxies default විදිහට responses buffer කරනවා: NGINX ගේ proxy_buffering on, ඒ නිසා server එකේ response එක ඉස්සරහට දෙන්න කලින් buffers වලට කියවනවා. සාමාන්‍ය pages වලට ඒක හොඳයි, stream එකකට වැරදියි: events buffer එකේ ඉන්නවා (scenario එක බලන්න).

Stream එකේ location එකට ඒක off කරන්න (proxy_buffering off;), නැත්නම් response එකකට X-Accel-Buffering: no header එකෙන්; NGINX ඒක නොසලකන්න කිව්වේ නැත්නම් ඒක කියවනවා. Read timeout එක heartbeat interval එකට වඩා වැඩියෙන් තියන්න.

යවන්න කලින් bytes එකතු කරන වෙන layers ගැනත් බලන්න, compression middleware වගේ. Timing එක ගැන නොදන්න layer එකක් කරන chunking එකත් හානි කරන්න පුළුවන් කියලා WHATWG spec එක අනතුරු අඟවනවා.

**උදාහරණය**

_NGINX, stream එකේ location එකට_

```
location /orders/ {
    proxy_pass http://order-updates;
    proxy_buffering off;
    proxy_read_timeout 60s;   # heartbeats every 15 s keep it alive
}
```

_Words to know:_ Reverse proxy, Buffering · _Message:_ Event 42 passes the proxy straight away

---

### 7. Many tabs, one site · Tabs ගොඩක්, එක site එකක්

**Watch:** Seven of the shop’s tabs, each with its own stream, over HTTP/1.1. Six open; the seventh waits, and so would any other request to the shop (“tabs × 7 · waiting × 1”). Over HTTP/2 the seven streams share one connection.

**බලන්න:** කඩේ tabs හතක්, හැම එකකටම තමන්ගෙම stream එකක්, HTTP/1.1 උඩ. හයක් ඇරෙනවා; හත්වෙනි එක ඉන්නවා, කඩේට යන වෙන ඕනෑම request එකකුත් එහෙමයි (“tabs × 7 · ඉන්නවා × 1”). HTTP/2 උඩ streams හතම එක connection එකක් share කරනවා.

#### Beginner

**In simple words**

Your house has only six phone lines. If six people are on long calls, the seventh can’t ring anyone, not even to order a pizza. A newer kind of line can carry lots of calls on one wire.

**Like in real life**

Six checkout lanes, each with someone chatting for an hour.

**සරලව කිව්වොත්**

ඔයාගේ ගෙදර තියෙන්නේ phone lines හයයි. හය දෙනෙක් දිග calls වල ඉන්නවා නම්, හත්වෙනි කෙනාට කාටවත් call කරන්න බැහැ, pizza එකක් order කරන්නවත් බැහැ. අලුත් වර්ගයක line එකකට එක wire එකක calls ගොඩක් ගෙනියන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Checkout lanes හයක්, හැම එකකම කෙනෙක් පැයක් කතා කරනවා.

#### Advanced

**How it works**

Over HTTP/1.1, browsers allow 6 connections per browser and domain, across all tabs (MDN; marked “won’t fix” in Chrome and Firefox). Each open stream holds one, so tabs starve each other, and ordinary requests to the same domain queue behind them.

HTTP/2 carries many streams on one connection. The limit is negotiated with SETTINGS_MAX_CONCURRENT_STREAMS; RFC 9113 recommends no fewer than 100, and MDN says it defaults to 100.

Even with HTTP/2, one stream per tab is wasteful. The WHATWG spec suggests sharing a single EventSource from a SharedWorker; another way is one “leader” tab that relays events to the others over a BroadcastChannel.

**Example**

_HTTP/1.1 and HTTP/2_

```
HTTP/1.1:  tabs 1–6 hold streams, tab 7 → waiting (and so is fetch("/cart"))
HTTP/2:    1 connection · 7 streams · fetch("/cart") goes straight through
```

**මෙය වැඩ කරන හැටි**

HTTP/1.1 උඩ, browsers browser එකකට සහ domain එකකට connections 6 ක් දෙනවා, හැම tab එකකටම එකතුවට (MDN; Chrome සහ Firefox වල “won’t fix” කියලා දාලා). ඇරලා තියෙන හැම stream එකක්ම එකක් තියාගන්නවා, ඒ නිසා tabs එකිනෙකාට හිර කරනවා, එකම domain එකට යන සාමාන්‍ය requests ඒවට පිටිපස්සේ queue වෙනවා.

HTTP/2 එක connection එකක streams ගොඩක් ගෙනියනවා. Limit එක SETTINGS_MAX_CONCURRENT_STREAMS එකෙන් negotiate කරනවා; RFC 9113 යෝජනා කරන්නේ 100 ට වඩා අඩු නොවෙන්න, MDN කියනවා default එක 100 කියලා.

HTTP/2 එක්කත්, tab එකකට stream එකක් කියන්නේ නාස්තියක්. WHATWG spec එක යෝජනා කරන්නේ SharedWorker එකකින් එක EventSource එකක් share කරන්න; තව ක්‍රමයක් තමයි BroadcastChannel එකක් උඩින් අනිත් ඒවට events දෙන එක “leader” tab එකක්.

**උදාහරණය**

_HTTP/1.1 සහ HTTP/2_

```
HTTP/1.1:  tabs 1–6 hold streams, tab 7 → waiting (and so is fetch("/cart"))
HTTP/2:    1 connection · 7 streams · fetch("/cart") goes straight through
```

_Words to know:_ Connection limit, HTTP/2 multiplexing, SharedWorker · _Message:_ Tab 7 waits for a free connection

---

### 8. The front end’s side · Front end එකේ පැත්ත

**Watch:** Two streams on one page. The order status keeps coming through EventSource. In the help box, a POST goes to the Help assistant and the answer streams back in pieces (“pieces × 24”); when it’s finished, the response ends and nothing reconnects.

**බලන්න:** එක page එකක streams දෙකක්. Order status එක දිගටම EventSource එකෙන් එනවා. Help box එකේ, POST එකක් Help assistant ට යනවා, උත්තරේ කෑලි විදිහට stream වෙලා එනවා (“කෑලි × 24”); ඉවර වුණාම response එක ඉවර වෙනවා, මුකුත් reconnect වෙන්නේ නැහැ.

#### Beginner

**In simple words**

There are two ways to listen. The radio turns itself back on if it goes quiet. Asking the helper a question is like a phone call where the answer is read out word by word, and when the answer is finished, the call ends.

**Like in real life**

The radio in the kitchen, and a friend reading you a story on the phone.

**සරලව කිව්වොත්**

අහගෙන ඉන්න ක්‍රම දෙකක් තියෙනවා. Radio එක නිහඬ වුණොත් තනියම ආයෙත් on වෙනවා. උදව්කාරයාගෙන් ප්‍රශ්නයක් අහන එක, උත්තරේ වචනෙන් වචනෙ කියවන phone call එකක් වගේ, උත්තරේ ඉවර වුණාම call එක ඉවරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කුස්සියේ radio එක, සහ phone එකෙන් ඔයාට කතාවක් කියවන යාළුවා.

#### Advanced

**How it works**

- **EventSource:** the easy path: reconnecting and Last-Event-ID are built in. But it only sends GET, and you can’t add headers; its one option, withCredentials, sends cookies to another origin. Log in with the site’s cookie, or a short-lived token in the URL (URLs end up in logs).
- **fetch streaming:** for a POST body, an Authorization header, or a one-off answer. AI answers are the common case: Anthropic’s Messages API, for example, streams its answer as server-sent events (message_start, content_block_delta, ping). The browser calls the shop’s own backend, never the AI API with a secret key. You parse the stream yourself, and reconnecting is up to you.
- **Cleanup:** close the EventSource, or abort the fetch with an AbortController, when the component unmounts.
- **Choosing:** SSE when the server tells the page things (status, notifications, feeds, progress, AI answers); WebSockets when both sides talk often (chat, games, editing together); polling for rare changes, where the simplest thing is good enough.

**Example**

_React cleanup, and a streamed answer_

```
useEffect(() => {
  const source = new EventSource(`/orders/${id}/events`);
  source.addEventListener("status", onStatus);
  return () => source.close();
}, [id]);

const res = await fetch("/assistant/answers", { method: "POST", body, signal });
for await (const chunk of res.body!.pipeThrough(new TextDecoderStream())) {
  parseEvents(chunk).forEach(appendText); // split on blank lines, read data:
}
```

**මෙය වැඩ කරන හැටි**

- **EventSource:** ලේසි පාර: reconnect වෙන එකයි Last-Event-ID එකයි ඇතුළෙම තියෙනවා. ඒත් ඒක යවන්නේ GET විතරයි, headers දාන්න බැහැ; ඒකේ එකම option එක, withCredentials, වෙන origin එකකට cookies යවනවා. Site එකේ cookie එකෙන් log in වෙන්න, නැත්නම් URL එකේ කෙටි කාලීන token එකක් (URLs logs වලට යනවා).
- **fetch streaming:** POST body එකකට, Authorization header එකකට, නැත්නම් එක පාරක උත්තරයකට. AI උත්තර තමයි සුලබම අවස්ථාව: උදාහරණයක් විදිහට Anthropic ගේ Messages API උත්තරේ server-sent events විදිහට stream කරනවා (message_start, content_block_delta, ping). Browser එක call කරන්නේ කඩේ තමන්ගෙම backend එකට, secret key එකක් එක්ක AI API එකට කවදාවත් නෙවෙයි. Stream එක parse කරන්න ඕනේ ඔයාමයි, reconnect කරන එකත් ඔයාට භාරයි.
- **Cleanup:** component එක unmount වුණාම EventSource එක වහන්න, නැත්නම් AbortController එකකින් fetch එක abort කරන්න.
- **තෝරන හැටි:** server එක page එකට දේවල් කියනකොට SSE (status, notifications, feeds, progress, AI උත්තර); දෙපැත්තම නිතර කතා කරනකොට WebSockets (chat, games, එකට edit කරන එක); ලේසිම දේ ඇති තැන්වල, අඩුවෙන් වෙනස් වෙන දේට polling.

**උදාහරණය**

_React cleanup, සහ stream කරපු උත්තරයක්_

```
useEffect(() => {
  const source = new EventSource(`/orders/${id}/events`);
  source.addEventListener("status", onStatus);
  return () => source.close();
}, [id]);

const res = await fetch("/assistant/answers", { method: "POST", body, signal });
for await (const chunk of res.body!.pipeThrough(new TextDecoderStream())) {
  parseEvents(chunk).forEach(appendText); // split on blank lines, read data:
}
```

_Words to know:_ fetch streaming, AbortController, withCredentials · _Message:_ The help box asks a question with POST

---

## Scenarios

## Scenario: No event ids · Event ids නැතුව

The stream never sent ids, so the reconnect can’t say what the page last saw. The update sent during the gap is lost.

Stream එක කවදාවත් ids යැව්වේ නැහැ, ඒ නිසා reconnect එකට page එක අන්තිමට දැක්කේ මොකක්ද කියලා කියන්න බැහැ. කැපිලා තිබ්බ වෙලාවේ ආපු update එක නැති වෙනවා.

### 1. The missed update · මඟ හැරුණු update එක

**Watch:** The same drop, but the stream never sent id: lines. The reconnect carries no Last-Event-ID, so Order updates can only send what happens from now on. “Out for delivery” is lost, and the page still says “shipped” (“1 missed”).

**බලන්න:** එකම කැපීම, ඒත් stream එක කවදාවත් id: lines යැව්වේ නැහැ. Reconnect එකේ Last-Event-ID එකක් නැහැ, ඒ නිසා Order updates ට යවන්න පුළුවන් දැන් ඉඳන් වෙන දේ විතරයි. “Out for delivery” නැති වෙනවා, page එක තාම කියන්නේ “shipped” (“1 ක් මඟ හැරුණා”).

#### Beginner

**In simple words**

When you ring back, you can’t say which note you got last, so the shop just carries on from now. The note that came while you were away is lost.

**Like in real life**

Coming back into the room, and nobody tells you what you missed.

**සරලව කිව්වොත්**

ඔයා ආයෙත් call කරනකොට, අන්තිමට ලැබුණේ කොයි note එකද කියලා කියන්න බැහැ, ඒ නිසා කඩේ දැන් ඉඳන් දිගටම යනවා. ඔයා නැති වෙලාවේ ආපු note එක නැති වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කාමරේට ආපහු එනවා, ඒත් ඔයාට මඟ හැරුණු දේ කවුරුත් කියන්නේ නැහැ.

#### Advanced

**How it works**

Without ids, EventSource has nothing to send, and the server can’t tell what the page has seen. It looks fine in testing, because tests rarely drop connections.

Fix: ids plus a log (step 4), or at least a snapshot of the current status every time a stream opens.

**Example**

_A reconnect without an id_

```
GET /orders/7731/events      ← no Last-Event-ID
→ only new events from now; "out-for-delivery" never arrives
```

**මෙය වැඩ කරන හැටි**

Ids නැත්නම් EventSource ට යවන්න දෙයක් නැහැ, page එක දැක්කේ මොනවද කියලා server එකට කියන්නත් බැහැ. Testing වලදී හරි වගේ පේනවා, මොකද tests වලදී connections කැපෙන්නේ කලාතුරකින්.

විසඳුම: ids සහ log එකක් (පියවර 4), නැත්නම් අඩුම තරමේ stream එකක් ඇරෙන හැම වෙලාවකම දැන් තියෙන status එකේ snapshot එකක්.

**උදාහරණය**

_Id එකක් නැති reconnect එකක්_

```
GET /orders/7731/events      ← no Last-Event-ID
→ only new events from now; "out-for-delivery" never arrives
```

_Words to know:_ Last-Event-ID, Snapshot · _Message:_ A reconnect with no Last-Event-ID

---

## Scenario: A proxy buffers the stream · Proxy එකක් stream එක buffer කරනවා

The proxy keeps buffering on. Events wait in its buffer and reach the page late, all at once.

Proxy එකේ buffering on වෙලාම තියෙනවා. Events එයාගේ buffer එකේ ඉඳලා page එකට එන්නේ පරක්කු වෙලා, එකපාරටම.

### 1. Events arrive late, all at once · Events පරක්කු වෙලා, එකපාරටම එනවා

**Watch:** The proxy keeps buffering on. Events 42 and 43 stop at its Buffer station (“buffered × 2”) and the page sees nothing. Much later they arrive together (“late × 2”).

**බලන්න:** Proxy එකේ buffering on වෙලාම තියෙනවා. Events 42 සහ 43 එයාගේ Buffer station එකේ නවතිනවා (“buffered × 2”), page එක මුකුත් දකින්නේ නැහැ. ගොඩක් වෙලාවකට පස්සේ ඒවා එකට එනවා (“පරක්කුයි × 2”).

#### Beginner

**In simple words**

The postman waits until his bag is full before he delivers anything, so two notes arrive at once, long after they were written.

**Like in real life**

Getting a whole week of post on Saturday.

**සරලව කිව්වොත්**

තැපැල්කාරයා මුකුත් දෙන්න කලින් බෑග් එක පිරෙනකම් ඉන්නවා, ඒ නිසා notes දෙකක් එකපාරටම එනවා, ලිව්වට ගොඩක් පස්සේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සතියකම තැපැල් සෙනසුරාදා එකපාරටම ලැබෙනවා.

#### Advanced

**How it works**

It often works on a laptop (no proxy) and fails in production. Symptoms: nothing for a long time, then several events in a burst, or nothing at all until the response ends. Heartbeats don’t help, because they’re buffered too.

Fix as in step 6: proxy_buffering off, or X-Accel-Buffering: no.

**Example**

_Illustrative timings_

```
14:02  event 42 (shipped)           → held in the proxy's buffer
14:20  event 43 (out-for-delivery)  → held in the proxy's buffer
14:41  buffer flushed               → both arrive at once
```

**මෙය වැඩ කරන හැටි**

Laptop එකක (proxy එකක් නැතුව) ගොඩක් වෙලාවට වැඩ කරනවා, production වලදී fail වෙනවා. ලක්ෂණ: ගොඩක් වෙලා මුකුත් නැහැ, ඊට පස්සේ events කිහිපයක් එකපාරටම, නැත්නම් response එක ඉවර වෙනකම් කිසිම දෙයක් නැහැ. Heartbeats වලින් උදව්වක් නැහැ, මොකද ඒවත් buffer වෙනවා.

පියවර 6 වගේ විසඳන්න: proxy_buffering off, නැත්නම් X-Accel-Buffering: no.

**උදාහරණය**

_උදාහරණ වේලාවන්_

```
14:02  event 42 (shipped)           → held in the proxy's buffer
14:20  event 43 (out-for-delivery)  → held in the proxy's buffer
14:41  buffer flushed               → both arrive at once
```

_Words to know:_ Buffering, Reverse proxy · _Message:_ Events 42 and 43, together and late

---

## Parts of the scene

### Shopper (shopper)

|                   | English                                                                                                                                                     | සිංහල                                                                                                                                                       |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                      | Client                                                                                                                                                     |
| Simple summary    | The order page in the shopper’s browser.                                                                                                                    | Shopper ගේ browser එකේ තියෙන order page එක.                                                                                                                 |
| Like in real life | Like a radio tuned to your parcel’s station.                                                                                                                | ඔයාගේ parcel එකේ station එකට tune කරපු radio එකක් වගේ.                                                                                                       |
| What it does      | Listens for news about the parcel; Shows each change straight away                                                                                          | Parcel එක ගැන news අහගෙන ඉන්නවා; හැම වෙනසක්ම එවෙලේම පෙන්නනවා                                                                                                  |
| Talks to          | Reverse proxy                                                                                                                                               | Reverse proxy                                                                                                                                              |
| Technical summary | Opens an EventSource for the order, listens to named events, and closes it when the order is delivered or the page unmounts. Streams AI answers with fetch. | Order එකට EventSource එකක් අරිනවා, නමක් තියෙන events අහනවා, order එක deliver වුණාම නැත්නම් page එක unmount වුණාම ඒක වහනවා. AI උත්තර fetch එකෙන් stream කරනවා.        |
| How it works      | The browser keeps one GET open per EventSource. After a drop it waits the reconnection time and reconnects, sending the last event id in Last-Event-ID.     | Browser එක EventSource එකකට එක GET එකක් ඇරලා තියාගන්නවා. කැපුණාම reconnection time එක ඉඳලා ආයෙත් connect වෙනවා, අන්තිම event id එක Last-Event-ID එකේ යවනවා.       |
| Responsibilities  | Open the stream once per order; Apply each event, ignoring one it has already applied; Close the stream when it isn’t needed; Show when it is reconnecting  | Order එකකට එක පාරක් stream එක අරින එක; හැම event එකක්ම apply කරන එක, කලින් apply කරපු එකක් නම් නොසලකා; ඕනේ නැති වුණාම stream එක වහන එක; Reconnect වෙනකොට ඒක පෙන්නන එක |
| Inputs            | Events on the stream; Pieces of a streamed answer                                                                                                           | Stream එකේ events; Stream කරපු උත්තරයක කෑලි                                                                                                                   |
| Outputs           | One GET per stream; A POST for each question                                                                                                                | Stream එකකට එක GET එකක්; හැම ප්‍රශ්නෙකටම POST එකක්                                                                                                             |
| Examples          | status: shipped; reconnecting in 5 s                                                                                                                        | status: shipped; reconnecting in 5 s                                                                                                                       |
| Advantages        | Reconnecting and resuming are built in; Works with the site’s cookies and proxies                                                                           | Reconnect වෙන එකයි resume කරන එකයි ඇතුළෙම තියෙනවා; Site එකේ cookies සහ proxies එක්කම වැඩ කරනවා                                                                  |
| Limitations       | EventSource only sends GET, with no custom headers; Six connections per site over HTTP/1.1                                                                  | EventSource යවන්නේ GET විතරයි, custom headers දාන්න බැහැ; HTTP/1.1 උඩ site එකකට connections 6 යි                                                                |
| Technologies      | EventSource, fetch + ReadableStream, TextDecoderStream                                                                                                      |                                                                                                                                                            |

### Reverse proxy (proxy)

|                   | English                                                                                                                                                                                                       | සිංහල                                                                                                                                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Edge component                                                                                                                                                                                                | Edge component                                                                                                                                                                                                  |
| Simple summary    | The postman in the middle who passes everything on.                                                                                                                                                           | මැද ඉඳන් හැමදේම ඉස්සරහට දෙන තැපැල්කාරයා.                                                                                                                                                                           |
| Like in real life | Like a postman who should hand over each letter at once.                                                                                                                                                      | හැම ලියුමක්ම එවෙලේම භාර දෙන්න ඕනේ තැපැල්කාරයෙක් වගේ.                                                                                                                                                                  |
| What it does      | Passes requests to the right server; Passes the answers back                                                                                                                                                  | Requests හරි server එකට දෙනවා; උත්තර ආපහු දෙනවා                                                                                                                                                                    |
| Talks to          | Shopper; Order updates; Help assistant                                                                                                                                                                        | Shopper; Order updates; Help assistant                                                                                                                                                                          |
| Technical summary | Terminates TLS and forwards requests. For streams it must not buffer, and its idle timeout must be longer than the heartbeat interval.                                                                        | TLS terminate කරලා requests ඉස්සරහට යවනවා. Streams වලට buffer කරන්න හොඳ නැහැ, idle timeout එක heartbeat interval එකට වඩා දිග වෙන්න ඕනේ.                                                                             |
| How it works      | By default NGINX reads the server’s response into buffers (proxy_buffering on) and closes a connection when nothing arrives for proxy_read_timeout (60 s). Streams need buffering off and regular heartbeats. | Default විදිහට NGINX server එකේ response එක buffers වලට කියවනවා (proxy_buffering on), proxy_read_timeout (60 s) එක ඇතුළත මුකුත් ආවේ නැත්නම් connection එක වහනවා. Streams වලට buffering off කරලා නිතර heartbeats යවන්න ඕනේ. |
| Responsibilities  | Forward requests and responses; Pass stream events on at once; Close connections that stay quiet too long                                                                                                     | Requests සහ responses ඉස්සරහට යවන එක; Stream events එවෙලේම ඉස්සරහට දෙන එක; ගොඩක් වෙලා නිහඬව තියෙන connections වහන එක                                                                                                 |
| Inputs            | Requests from browsers; Responses from servers                                                                                                                                                                | Browsers වලින් requests; Servers වලින් responses                                                                                                                                                                    |
| Outputs           | Requests to servers; Responses to browsers                                                                                                                                                                    | Servers වලට requests; Browsers වලට responses                                                                                                                                                                    |
| Examples          | passes straight through; buffered × 2                                                                                                                                                                         | passes straight through; buffered × 2                                                                                                                                                                           |
| Advantages        | One front door for every server; Handles TLS and routing                                                                                                                                                      | හැම server එකකටම එක ඉස්සරහ දොරක්; TLS සහ routing බලාගන්නවා                                                                                                                                                         |
| Limitations       | Buffering delays events unless it is turned off; Idle timeouts close quiet streams                                                                                                                            | Off කළේ නැත්නම් buffering නිසා events පරක්කු වෙනවා; Idle timeouts නිසා නිහඬ streams වැහෙනවා                                                                                                                            |
| Technologies      | NGINX, HAProxy, Envoy, Cloud load balancers, CDNs                                                                                                                                                             |                                                                                                                                                                                                                 |

### Order updates (updates)

|                   | English                                                                                                                                                                       | සිංහල                                                                                                                                                                                                |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                               | Backend service                                                                                                                                                                                     |
| Simple summary    | The shop’s desk that tells everyone about their parcels.                                                                                                                      | හැමෝටම එයාලගේ parcels ගැන කියන කඩේ මේසය.                                                                                                                                                             |
| Like in real life | Like a radio presenter reading out the latest news.                                                                                                                           | අලුත්ම news කියවන radio presenter කෙනෙක් වගේ.                                                                                                                                                           |
| What it does      | Hears from the courier; Tells every listener at once                                                                                                                          | Courier ගෙන් අහගන්නවා; අහගෙන ඉන්න හැමෝටම එකපාරටම කියනවා                                                                                                                                                 |
| Talks to          | Reverse proxy; Event log; Courier                                                                                                                                             | Reverse proxy; Event log; Courier                                                                                                                                                                   |
| Technical summary | Holds the open streams, writes events with ids, sends heartbeats, replays from the Event log on reconnect, and answers 204 when a client should stop.                         | ඇරලා තියෙන streams තියාගන්නවා, ids එක්ක events ලියනවා, heartbeats යවනවා, reconnect වුණාම Event log එකෙන් replay කරනවා, client එකක් නවතින්න ඕනේ නම් 204 උත්තර දෙනවා.                                             |
| How it works      | Each stream is a response kept open and flushed after every event. A courier update is stored in the Event log with the next id, then written to every stream for that order. | හැම stream එකක්ම ඇරලා තියාගෙන හැම event එකකටම පස්සේ flush කරන response එකක්. Courier update එකක් ඊළඟ id එක එක්ක Event log එකේ save කරලා, ඒ order එකේ හැම stream එකකටම ලියනවා.                              |
| Responsibilities  | Answer 200 with Content-Type: text/event-stream; Give events ordered ids; Send a heartbeat comment every 15 s; Replay after Last-Event-ID, or send a snapshot                 | Content-Type: text/event-stream එක්ක 200 උත්තර දෙන එක; Events වලට පිළිවෙළට ids දෙන එක; තත්පර 15 කට සැරයක් heartbeat comment එකක් යවන එක; Last-Event-ID න් පස්සේ ඒවා replay කරන එක, නැත්නම් snapshot එකක් යවන එක |
| Inputs            | Stream requests; Status updates from couriers                                                                                                                                 | Stream requests; Couriers ලගෙන් status updates                                                                                                                                                       |
| Outputs           | Events on open streams; Appends to the Event log                                                                                                                              | ඇරලා තියෙන streams වලට events; Event log එකට appends                                                                                                                                                 |
| Examples          | streams × 1; ping · every 15 s                                                                                                                                                | streams × 1; ping · every 15 s                                                                                                                                                                      |
| Advantages        | Plain HTTP, easy to run; Events reach the page at once                                                                                                                        | සාමාන්‍ය HTTP, run කරන්න ලේසියි; Events එවෙලේම page එකට එනවා                                                                                                                                            |
| Limitations       | Every open stream holds a connection; Needs a shared log to resume on any server                                                                                              | ඇරලා තියෙන හැම stream එකක්ම connection එකක් තියාගන්නවා; ඕනෑම server එකක resume කරන්න shared log එකක් ඕනේ                                                                                                   |
| Technologies      | Node.js, Go, ASP.NET Core, Spring, A managed service                                                                                                                          |                                                                                                                                                                                                     |

### Event log (log)

|                   | English                                                                                                                                                               | සිංහල                                                                                                                                                            |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Recent events                                                                                                                                                         | Recent events                                                                                                                                                   |
| Simple summary    | The shop’s notebook of everything that happened.                                                                                                                      | වෙච්ච හැමදේම ලියලා තියෙන කඩේ notebook එක.                                                                                                                          |
| Like in real life | Like a diary you can read back from any page.                                                                                                                         | ඕනෑම පිටුවක ඉඳන් ආපහු කියවන්න පුළුවන් diary එකක් වගේ.                                                                                                                     |
| What it does      | Writes down every event with its number; Reads back the ones you missed                                                                                               | හැම event එකක්ම අංකයත් එක්ක ලියනවා; ඔයාට මඟ හැරුණු ඒවා ආපහු කියවනවා                                                                                                     |
| Talks to          | Order updates                                                                                                                                                         | Order updates                                                                                                                                                   |
| Technical summary | Recent events per order with ordered ids, readable by every server copy, so any server can resume a stream.                                                           | Order එකකට අලුත් events පිළිවෙළට ids එක්ක, හැම server copy එකකටම කියවන්න පුළුවන් විදිහට; ඒ නිසා ඕනෑම server එකකට stream එකක් resume කරන්න පුළුවන්.                                |
| How it works      | Each event is appended with the next id. On reconnect the server reads everything after Last-Event-ID; if that id is older than the log, it sends a snapshot instead. | හැම event එකක්ම ඊළඟ id එක එක්ක append කරනවා. Reconnect වුණාම server එක Last-Event-ID න් පස්සේ හැමදේම කියවනවා; ඒ id එක log එකට වඩා පරණ නම්, ඒ වෙනුවට snapshot එකක් යවනවා. |
| Responsibilities  | Keep events in order with their ids; Keep them long enough to cover a gap; Return everything after a given id                                                         | Events ids එක්ක පිළිවෙළට තියාගන්න එක; කැපිලා තියෙන කාලයක් cover වෙන්න තරම් කාලයක් තියාගන්න එක; දීපු id එකකට පස්සේ හැමදේම දෙන එක                                                 |
| Inputs            | New events                                                                                                                                                            | අලුත් events                                                                                                                                                      |
| Outputs           | Events after a given id                                                                                                                                               | දීපු id එකකට පස්සේ events                                                                                                                                          |
| Examples          | stored · id 43; 24 hours of events                                                                                                                                    | stored · id 43; පැය 24 ක events                                                                                                                                 |
| Advantages        | Resuming works after any drop; Any server copy can read it                                                                                                            | ඕනෑම කැපීමකට පස්සේ resume වෙනවා; ඕනෑම server copy එකකට කියවන්න පුළුවන්                                                                                                 |
| Limitations       | Old events expire; One more system to run                                                                                                                             | පරණ events expire වෙනවා; Run කරන්න තව system එකක්                                                                                                                 |
| Technologies      | Redis Streams, A database table, Kafka                                                                                                                                |                                                                                                                                                                 |

### Courier (courier)

|                   | English                                                                                                        | සිංහල                                                                                                              |
| ----------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                         | Client                                                                                                            |
| Simple summary    | The courier’s phone.                                                                                           | Courier ගේ phone එක.                                                                                              |
| Like in real life | Like someone ringing the radio station on an ordinary phone.                                                   | සාමාන්‍ය phone එකකින් radio station එකට call කරන කෙනෙක් වගේ.                                                          |
| What it does      | Tells the shop when the parcel moves                                                                           | Parcel එක යනකොට කඩේට කියනවා                                                                                        |
| Talks to          | Order updates                                                                                                  | Order updates                                                                                                     |
| Technical summary | Sends status changes as ordinary POST requests. The stream never carries anything from a client.               | Status වෙනස්කම් සාමාන්‍ය POST requests විදිහට යවනවා. Stream එක කවදාවත් client එකකින් මුකුත් ගෙනියන්නේ නැහැ.                    |
| How it works      | Each tap is a normal request with its own answer. Order updates stores it and pushes it down the open streams. | හැම tap එකක්ම තමන්ගෙම උත්තරයක් තියෙන සාමාන්‍ය request එකක්. Order updates ඒක save කරලා ඇරලා තියෙන streams දිගේ push කරනවා. |
| Responsibilities  | Send each status change once; Retry safely if the request fails                                                | හැම status වෙනසක්ම එක පාරක් යවන එක; Request එක fail වුණොත් ආරක්ෂිතව retry කරන එක                                        |
| Inputs            | The courier’s taps                                                                                             | Courier ගේ taps                                                                                                   |
| Outputs           | POST /orders/7731/status                                                                                       | POST /orders/7731/status                                                                                          |
| Examples          | shipped; out for delivery                                                                                      | shipped; out for delivery                                                                                         |
| Advantages        | Plain requests, easy to retry                                                                                  | සාමාන්‍ය requests, retry කරන්න ලේසියි                                                                                 |
| Limitations       | Needs its own connection for each request                                                                      | හැම request එකකටම තමන්ගෙම connection එකක් ඕනේ                                                                       |
| Technologies      | A mobile app, fetch                                                                                            |                                                                                                                   |

### Help assistant (assistant)

|                   | English                                                                                                                                                                                               | සිංහල                                                                                                                                                                                                        |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                                                       | Backend service                                                                                                                                                                                             |
| Simple summary    | A helper who answers questions, word by word.                                                                                                                                                         | ප්‍රශ්න වලට වචනෙන් වචනෙ උත්තර දෙන උදව්කාරයෙක්.                                                                                                                                                                    |
| Like in real life | Like a friend reading you a story on the phone.                                                                                                                                                       | Phone එකෙන් ඔයාට කතාවක් කියවන යාළුවෙක් වගේ.                                                                                                                                                                      |
| What it does      | Answers the shopper’s question; Sends the answer as it is written                                                                                                                                     | Shopper ගේ ප්‍රශ්නෙට උත්තර දෙනවා; ලියවෙන ගමන්ම උත්තරේ යවනවා                                                                                                                                                       |
| Talks to          | Reverse proxy                                                                                                                                                                                         | Reverse proxy                                                                                                                                                                                               |
| Technical summary | The shop’s backend for AI help. It calls an AI API with its own key and streams the answer to the page as text/event-stream.                                                                          | AI help වලට කඩේ backend එක. තමන්ගෙම key එකෙන් AI API එකකට call කරලා, උත්තරේ text/event-stream විදිහට page එකට stream කරනවා.                                                                                      |
| How it works      | The page POSTs the question. The backend calls the AI API, which streams its answer as server-sent events, and passes each piece on as its own event. When the answer is finished, the response ends. | Page එක ප්‍රශ්නේ POST කරනවා. Backend එක AI API එකට call කරනවා, ඒක උත්තරේ server-sent events විදිහට stream කරනවා, backend එක හැම කෑල්ලක්ම තමන්ගෙම event එකක් විදිහට ඉස්සරහට දෙනවා. උත්තරේ ඉවර වුණාම response එක ඉවර වෙනවා. |
| Responsibilities  | Keep the AI API key on the server; Stream each piece as soon as it arrives; End the response when the answer is done                                                                                  | AI API key එක server එකේම තියාගන්න එක; හැම කෑල්ලක්ම ආපු ගමන් stream කරන එක; උත්තරේ ඉවර වුණාම response එක ඉවර කරන එක                                                                                                 |
| Inputs            | A POST with the question                                                                                                                                                                              | ප්‍රශ්නේ එක්ක POST එකක්                                                                                                                                                                                         |
| Outputs           | A stream of answer pieces                                                                                                                                                                             | උත්තරේ කෑලි stream එකක්                                                                                                                                                                                        |
| Examples          | pieces × 24; answer done                                                                                                                                                                              | pieces × 24; answer done                                                                                                                                                                                    |
| Advantages        | The answer starts showing at once; Secrets stay on the server                                                                                                                                         | උත්තරේ එවෙලේම පේන්න පටන් ගන්නවා; Secrets server එකේම තියෙනවා                                                                                                                                                     |
| Limitations       | One answer per response; no resuming; Long answers hold a connection                                                                                                                                  | Response එකකට එක උත්තරයයි; resume කරන්න බැහැ; දිග උත්තර connection එකක් තියාගන්නවා                                                                                                                                  |
| Technologies      | An AI API that streams with SSE, Node.js, Python                                                                                                                                                      |                                                                                                                                                                                                             |

## Words to know

| Term                | English                                                                                                                   | සිංහල                                                                                                             |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Server-Sent Events  | A way for a server to send events to a page over one HTTP response that stays open, in one direction only.                | ඇරලාම තියෙන එක HTTP response එකක් උඩින්, එක පැත්තකට විතරක්, server එකකට page එකකට events යවන්න පුළුවන් ක්‍රමයක්.              |
| EventSource         | The browser API that opens an event stream, reconnects by itself and fires an event for each message.                     | Event stream එකක් අරින, තනියම reconnect වෙන, හැම message එකකටම event එකක් fire කරන browser API එක.                   |
| Event stream        | The text/event-stream format: UTF-8 lines of field: value, with a blank line after each event.                            | text/event-stream format එක: field: value විදිහට UTF-8 lines, හැම event එකකටම පස්සේ හිස් line එකක්.                    |
| Event               | One message on the stream: a few field lines, then a blank line.                                                          | Stream එකේ එක message එකක්: field lines කිහිපයක්, ඊට පස්සේ හිස් line එකක්.                                               |
| Named event         | An event with an event: line. The page listens with addEventListener; without a name it is a message event.               | event: line එකක් තියෙන event එකක්. Page එක addEventListener එකෙන් අහනවා; නමක් නැත්නම් ඒක message event එකක්.             |
| Event id            | The id: line of an event. The browser remembers the last one it received.                                                 | Event එකක id: line එක. Browser එක අන්තිමට ලැබුණු එක මතක තියාගන්නවා.                                                    |
| Reconnection time   | How long EventSource waits before reconnecting. Browsers pick a default of a few seconds; the server sets it with retry:. | EventSource reconnect වෙන්න කලින් ඉන්න කාලය. Browsers තත්පර කිහිපයක default එකක් තෝරනවා; server එක retry: එකෙන් ඒක දානවා. |
| readyState          | The stream’s state: CONNECTING (0), OPEN (1) or CLOSED (2).                                                               | Stream එකේ තත්වය: CONNECTING (0), OPEN (1) නැත්නම් CLOSED (2).                                                      |
| Last-Event-ID       | The request header a reconnecting EventSource sends with the last event id it received.                                   | Reconnect වෙන EventSource එකක් අන්තිමට ලැබුණු event id එක එක්ක යවන request header එක.                                  |
| Resume              | Sending the events a client missed, from the id it last saw.                                                              | Client එක අන්තිමට දැක්ක id එකේ ඉඳන්, එයාට මඟ හැරුණු events යවන එක.                                                     |
| Snapshot            | The current state in one event, sent when the missed events are too old to replay.                                        | මඟ හැරුණු events replay කරන්න බැරි තරම් පරණ වුණාම යවන, දැන් තියෙන තත්වය එක event එකකින්.                                    |
| Heartbeat           | A small message sent regularly so a quiet connection isn’t closed, or so a dead one is noticed.                           | නිහඬ connection එකක් වැහෙන්නේ නැති වෙන්න, නැත්නම් මැරිච්ච එකක් දැනගන්න, නිතර යවන පොඩි message එකක්.                            |
| Idle timeout        | How long a proxy keeps a connection open with nothing passing through it.                                                 | මුකුත් යන්නේ නැතුව proxy එකක් connection එකක් ඇරලා තියාගන්න කාලය.                                                         |
| Comment line        | A line starting with a colon. EventSource ignores it; it fires no event.                                                  | Colon එකකින් පටන් ගන්න line එකක්. EventSource ඒක නොසලකනවා; event එකක් fire වෙන්නේ නැහැ.                                 |
| Reverse proxy       | A server in front of other servers that passes requests on to them and their answers back.                                | වෙන servers ඉස්සරහ ඉඳන් requests ඒවට දීලා, උත්තර ආපහු දෙන server එකක්.                                                 |
| Buffering           | Collecting data before passing it on. Good for ordinary pages, wrong for a stream.                                        | ඉස්සරහට දෙන්න කලින් data එකතු කරන එක. සාමාන්‍ය pages වලට හොඳයි, stream එකකට වැරදියි.                                      |
| Connection limit    | Over HTTP/1.1, browsers open at most 6 connections per site, shared by all its tabs.                                      | HTTP/1.1 උඩ, browsers site එකකට connections 6 ක් විතරයි අරින්නේ, ඒකේ හැම tab එකක්ම ඒවා share කරනවා.                    |
| HTTP/2 multiplexing | Carrying many requests and responses as streams on one connection.                                                        | එක connection එකක streams විදිහට requests සහ responses ගොඩක් ගෙනියන එක.                                              |
| SharedWorker        | A worker shared by all of a site’s tabs, so one EventSource can serve them all.                                           | Site එකක හැම tab එකක්ම share කරන worker එකක්, ඒ නිසා එක EventSource එකකට ඒ හැමෝටම සේවය කරන්න පුළුවන්.                   |
| fetch streaming     | Reading a fetch response’s body piece by piece as it arrives, for example an AI answer.                                   | Fetch response එකක body එක එන ගමන් කෑල්ලෙන් කෑල්ල කියවන එක, උදාහරණයක් විදිහට AI උත්තරයක්.                                  |
| AbortController     | Cancels a fetch, for example when the component that started it unmounts.                                                 | Fetch එකක් cancel කරනවා, උදාහරණයක් විදිහට ඒක පටන් ගත්ත component එක unmount වුණාම.                                      |
| withCredentials     | The one EventSource option: send cookies when the stream is on another origin.                                            | EventSource එකේ තියෙන එකම option එක: stream එක වෙන origin එකක නම් cookies යවනවා.                                   |

## Message captions

| Message            | English                                              | සිංහල                                               |
| ------------------ | ---------------------------------------------------- | -------------------------------------------------- |
| open               | The order page opens an event stream                 | Order page එක event stream එකක් අරිනවා               |
| opened             | 200, text/event-stream: the response stays open      | 200, text/event-stream: response එක ඇරලාම තියෙනවා   |
| packed             | Event 41: packed                                     | Event 41: packed                                   |
| post-shipped       | The Courier sends “shipped” as an ordinary request   | Courier “shipped” සාමාන්‍ය request එකක් විදිහට යවනවා   |
| courier-ok         | An ordinary answer, straight away                    | සාමාන්‍ය උත්තරයක්, එවෙලේම                             |
| log-42             | Order updates stores event 42                        | Order updates event 42 save කරනවා                  |
| shipped            | Event 42: shipped                                    | Event 42: shipped                                  |
| eta                | A named event: eta                                   | නමක් තියෙන event එකක්: eta                            |
| stream-ends        | The stream ends: a deploy                            | Stream එක ඉවර වෙනවා: deploy එකක්                    |
| reconnect          | The browser reconnects by itself, with Last-Event-ID | Browser එක තනියම reconnect වෙනවා, Last-Event-ID එක්ක |
| reopened           | 200 again: the stream is open                        | ආයෙත් 200: stream එක ඇරිලා                           |
| post-out           | The Courier sends “out for delivery”                 | Courier “out for delivery” යවනවා                   |
| log-43             | Order updates stores event 43                        | Order updates event 43 save කරනවා                  |
| read-log           | Read the log after id 42                             | Id 42 න් පස්සේ log එක කියවනවා                         |
| log-after-42       | One event after 42                                   | 42 න් පස්සේ event එකක්                                |
| replay-43          | Event 43, sent first after reconnecting              | Event 43, reconnect වුණාම මුලින්ම යවනවා                |
| ping               | A comment line: keeps the line busy                  | Comment line එකක්: line එක කාර්යබහුලව තියාගන්නවා        |
| post-delivered     | The Courier sends “delivered”                        | Courier “delivered” යවනවා                          |
| log-44             | Order updates stores event 44                        | Order updates event 44 save කරනවා                  |
| delivered          | Event 44: delivered                                  | Event 44: delivered                                |
| shipped-unbuffered | Event 42 passes the proxy straight away              | Event 42 එවෙලේම proxy එක පහු කරනවා                  |
| tab-open           | A tab opens its own stream                           | Tab එකක් තමන්ගෙම stream එකක් අරිනවා                    |
| tab-waiting        | Tab 7 waits for a free connection                    | Tab 7 නිදහස් connection එකක් එනකම් ඉන්නවා               |
| http2              | HTTP/2: every tab’s stream on one connection         | HTTP/2: හැම tab එකකම stream එක එක connection එකක   |
| ask                | The help box asks a question with POST               | Help box එක POST එකකින් ප්‍රශ්නයක් අහනවා                |
| piece              | A piece of the answer                                | උත්තරේ කෑල්ලක්                                        |
| answer-done        | The answer is finished                               | උත්තරේ ඉවරයි                                         |
| eta-today          | The order stream carries on                          | Order stream එක දිගටම යනවා                          |
| reconnect-no-id    | A reconnect with no Last-Event-ID                    | Last-Event-ID නැති reconnect එකක්                    |
| shipped-buffered   | Event 42, stuck in the proxy’s buffer                | Event 42, proxy එකේ buffer එකේ හිරවෙලා              |
| out-buffered       | Event 43, stuck in the proxy’s buffer                | Event 43, proxy එකේ buffer එකේ හිරවෙලා              |
| late-pair          | Events 42 and 43, together and late                  | Events 42 සහ 43, එකට සහ පරක්කු වෙලා                  |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge            | English                          | සිංහල                             |
| ---------------- | -------------------------------- | -------------------------------- |
| status-packed    | status: packed                   | status: packed                   |
| status-shipped   | status: shipped                  | status: shipped                  |
| eta              | status: shipped · eta 14:30      | shipped · eta 14:30              |
| status-out       | status: out for delivery         | status: out for delivery         |
| status-delivered | status: delivered                | status: delivered                |
| streams          | streams × {count}                | streams × {count}                |
| stored           | stored · id {count}              | save කළා · id {count}            |
| deploying        | restarting for a deploy          | deploy එකකට restart              |
| reconnecting     | reconnecting in {count} s        | තත්පර {count} කින් reconnect        |
| open-again       | open again                       | ආයෙත් ඇරිලා                        |
| caught-up        | caught up · 1 missed             | අල්ලගත්තා · 1 ක් මඟ හැරුණා           |
| ping-every       | ping · every 15 s                | ping · තත්පර 15 න් 15 ට            |
| idle-reset       | idle timer reset                 | idle timer reset                 |
| closed           | closed · done                    | වැහුවා · ඉවරයි                     |
| straight-through | passes straight through          | එවෙලේම පහු කරනවා                  |
| tabs             | tabs × {count}                   | tabs × {count}                   |
| tabs-waiting     | tabs × 7 · waiting × 1           | tabs × 7 · ඉන්නවා × 1             |
| http2            | 1 connection · streams × {count} | connection 1 · streams × {count} |
| pieces           | pieces × {count}                 | කෑලි × {count}                    |
| answer-done      | answer done · no reconnect       | උත්තරේ ඉවරයි · reconnect නැහැ      |
| no-id            | no Last-Event-ID                 | Last-Event-ID නැහැ               |
| missed           | status: shipped · 1 missed       | shipped · 1 ක් මඟ හැරුණා           |
| buffered         | buffered × {count}               | buffered × {count}               |
| nothing-yet      | nothing yet…                     | තාම මුකුත් නැහැ…                    |
| late             | late × {count}                   | පරක්කුයි × {count}                  |
