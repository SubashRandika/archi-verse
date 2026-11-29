# Request Cancellation module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/request-cancellation/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [request-cancellation.md](request-cancellation.md).

---

## Main path

## Requests nobody needs · කාටවත් ඕනේ නැති requests

### 1. One request per keystroke · Keystroke එකකට එක request එකක්

**Watch:** The shopper types “kettle”. Six searches leave the Search box, one per letter, and each goes through the API to the Shop DB and Pricing. Six answers reach Results; only the last one matters.

**බලන්න:** Shopper “kettle” කියලා type කරනවා. අකුරකට එක ගානේ searches හයක් Search box එකෙන් යනවා, හැම එකක්ම API එක හරහා Shop DB එකටයි Pricing ටයි යනවා. උත්තර හයක් Results ට එනවා; වැදගත් වෙන්නේ අන්තිම එක විතරයි.

#### Beginner

**In simple words**

You ask a friend for “k… ke… ket… kettle”, one sound at a time. Your friend runs to the shop six times, once for each sound, but you only wanted a kettle.

**Like in real life**

Shouting your order to a waiter one word at a time, and they bring something after every word.

**සරලව කිව්වොත්**

ඔයා යාළුවෙක්ගෙන් “k… ke… ket… kettle” කියලා එක ශබ්දයක් ගානේ ඉල්ලනවා. යාළුවා හැම ශබ්දෙකටම එක පාරක් ගානේ හය පාරක් කඩේට දුවනවා, ඒත් ඔයාට ඕනේ වුණේ kettle එකක් විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Waiter කෙනෙක්ට order එක එක වචනයක් ගානේ කියනවා, එයා හැම වචනයකටම පස්සේ මොකක් හරි ගේනවා.

#### Advanced

**How it works**

A search-as-you-type box usually fires a request on every change. Typing “kettle” sends six searches; five answer questions nobody is asking any more.

Each one still costs a database search, a downstream call, a connection and bandwidth.

**Example**

_The network panel after typing “kettle”_

```
Name               Status  Time
search?q=k         200     190 ms
search?q=ke        200     210 ms
search?q=ket       200     180 ms
search?q=kett      200     900 ms
search?q=kettl     200     220 ms
search?q=kettle    200     200 ms
```

**මෙය වැඩ කරන හැටි**

Search-as-you-type box එකක් සාමාන්‍යයෙන් හැම වෙනසකටම request එකක් යවනවා. “kettle” type කළාම searches හයක් යනවා; ඒවගෙන් පහක් කවුරුත් තවදුරටත් අහන්නේ නැති ප්‍රශ්න වලට උත්තර දෙනවා.

ඒ හැම එකකටම තවමත් database search එකක්, downstream call එකක්, connection එකක් සහ bandwidth වැය වෙනවා.

**උදාහරණය**

_“kettle” type කළාට පස්සේ network panel එක_

```
Name               Status  Time
search?q=k         200     190 ms
search?q=ke        200     210 ms
search?q=ket       200     180 ms
search?q=kett      200     900 ms
search?q=kettl     200     220 ms
search?q=kettle    200     200 ms
```

_Words to know:_ Search as you type, Stale request · _Message:_ The Search box searches for "kettle"

---

### 2. The race · Race එක

**Watch:** The same typing, but the “kett” search is slow. The “kettle” answer reaches Results first (“showing: kettle ✓”); then the slow “kett” answer arrives and replaces it (“showing: kett ✗”).

**බලන්න:** එකම typing එක, ඒත් “kett” search එක හෙමින්. “kettle” උත්තරේ මුලින්ම Results ට එනවා (“පෙන්නනවා: kettle ✓”); ඊට පස්සේ හෙමින් ආපු “kett” උත්තරේ ඇවිත් ඒක replace කරනවා (“පෙන්නනවා: kett ✗”).

#### Beginner

**In simple words**

Two answers are on the way. The answer to “kett” is slow, so it comes last, and the list shows it, even though you already typed “kettle”.

The newest question didn’t get the last word.

**Like in real life**

You change your coffee order, but the waiter brings the first order after the second, and that’s the one left on your table.

**සරලව කිව්වොත්**

උත්තර දෙකක් එන ගමන්. “kett” ගේ උත්තරේ හෙමින්, ඒ නිසා ඒක අන්තිමට එනවා, ඔයා “kettle” type කරලා ඉවර වුණත් list එක ඒක පෙන්නනවා.

අලුත්ම ප්‍රශ්නෙට අන්තිම වචනය ලැබුණේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා coffee order එක වෙනස් කරනවා, ඒත් waiter පළවෙනි order එක දෙවෙනි එකට පස්සේ ගේනවා, ඔයාගේ මේසේ ඉතුරු වෙන්නේ ඒක.

#### Advanced

**How it works**

Requests are answered in the order they finish, not the order they were sent. If the code simply shows “the latest answer to arrive”, a slow old answer overwrites a fast new one.

This is a race condition. It is invisible on a fast network and common on a slow one; here the “kett” search happened to hit a cold cache in the database.

**Example**

_The timeline_

```
0 ms     send "kett"
150 ms   send "kettl"
300 ms   send "kettle"
500 ms   "kettle" answers  → show kettle ✓
900 ms   "kett" answers    → show kett   ✗ (wrong list)
```

**මෙය වැඩ කරන හැටි**

Requests වලට උත්තර එන්නේ ඒවා යවපු පිළිවෙළට නෙවෙයි, ඒවා ඉවර වෙන පිළිවෙළට. Code එක “අන්තිමට ආපු උත්තරේ” පෙන්නනවා නම්, හෙමින් එන පරණ උත්තරයක් ඉක්මන් අලුත් එකක් උඩින් ලියවෙනවා.

මේක race condition එකක්. ඉක්මන් network එකක ඒක පේන්නේ නැහැ, හෙමින් එකක ඒක නිතර වෙනවා; මෙතනදී “kett” search එකට database එකේ cold cache එකක් හම්බුණා.

**උදාහරණය**

_Timeline එක_

```
0 ms     send "kett"
150 ms   send "kettl"
300 ms   send "kettle"
500 ms   "kettle" answers  → show kettle ✓
900 ms   "kett" answers    → show kett   ✗ (wrong list)
```

_Words to know:_ Race condition, Out-of-order responses · _Message:_ The results for "kett"

---

## Cancelling in the browser · Browser එකේදී cancel කරන එක

### 3. AbortController · AbortController

**Watch:** Each new keystroke aborts the previous search (a red pulse on its wire). The old answers vanish on the way, the Search box counts “aborted × 5”, and only “kettle” reaches Results.

**බලන්න:** හැම අලුත් keystroke එකක්ම කලින් search එක abort කරනවා (ඒකේ wire එකේ රතු pulse එකක්). පරණ උත්තර අතරමගදී නැති වෙනවා, Search box එක “abort කළා × 5” ගණන් කරනවා, Results ට එන්නේ “kettle” විතරයි.

#### Beginner

**In simple words**

Now, every time you say a new sound, you also say “forget the last one!”. Only “kettle” comes back.

**Like in real life**

“Actually, cancel that coffee, I’ll have tea.”

**සරලව කිව්වොත්**

දැන්, ඔයා අලුත් ශබ්දයක් කියන හැම පාරම “කලින් එක අමතක කරන්න!” කියලත් කියනවා. ආපහු එන්නේ “kettle” විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“ඇත්තටම, ඒ coffee එක cancel කරන්න, මට tea එකක් ඕනේ.”

#### Advanced

**How it works**

An AbortController cancels a fetch: pass controller.signal to fetch, and controller.abort() makes the fetch reject with an AbortError (or with the reason passed to abort()). The browser stops waiting, closes or resets the connection, and throws away anything still arriving. Use one controller per request; an aborted signal can’t be reused.

In React, abort in the effect’s cleanup, which runs before the effect runs again for the next query. Treat AbortError as “nothing to do”, not as an error to show.

TanStack Query does this for you if the queryFn passes on the signal it receives: when the query key changes, the old query becomes unused and is cancelled.

Debouncing (waiting until the typing pauses for, say, 300 ms) sends fewer requests in the first place. It is its own concept, “Debouncing and Throttling”; use it together with cancelling, because a pause can still leave a slow request in flight.

**Example**

_A hand-written effect_

```
useEffect(() => {
  const controller = new AbortController();
  fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: controller.signal })
    .then((r) => r.json())
    .then(setResults)
    .catch((error) => {
      if (error.name !== "AbortError") setError(error);
    });
  return () => controller.abort(); // the next keystroke cancels this one
}, [q]);
```

_TanStack Query_

```
useQuery({
  queryKey: ["search", q],
  queryFn: ({ signal }) => fetch(`/api/search?q=${q}`, { signal }).then((r) => r.json()),
});
```

**මෙය වැඩ කරන හැටි**

AbortController එකක් fetch එකක් cancel කරනවා: controller.signal එක fetch එකට දෙන්න, controller.abort() එකෙන් fetch එක AbortError එකකින් (නැත්නම් abort() එකට දුන්න reason එකෙන්) reject වෙනවා. Browser එක බලාගෙන ඉන්න එක නවත්වලා, connection එක වහනවා නැත්නම් reset කරනවා, තවම එන දේවල් විසි කරනවා. Request එකකට එක controller එකක් පාවිච්චි කරන්න; abort කරපු signal එකක් ආයෙත් පාවිච්චි කරන්න බැහැ.

React වල, effect එකේ cleanup එකේදී abort කරන්න, ඒක ඊළඟ query එකට effect එක ආයෙත් run වෙන්න කලින් run වෙනවා. AbortError එක පෙන්නන්න ඕනේ error එකක් විදිහට නෙවෙයි, “කරන්න දෙයක් නැහැ” විදිහට සලකන්න.

queryFn එකට ලැබෙන signal එක ඒක fetch එකට දුන්නොත් TanStack Query ඔයා වෙනුවෙන් මේක කරනවා: query key එක වෙනස් වුණාම, පරණ query එක පාවිච්චි නොවෙන එකක් වෙලා cancel වෙනවා.

Debouncing (typing එක, උදාහරණයක් විදිහට 300 ms ක් නවතිනකම් ඉන්න එක) මුලින්ම යවන requests ගාණ අඩු කරනවා. ඒක වෙනම concept එකක්, “Debouncing and Throttling”; cancel කරන එකත් එක්කම ඒක පාවිච්චි කරන්න, මොකද නැවතීමකින් පස්සෙත් හෙමින් යන request එකක් ඉතුරු වෙන්න පුළුවන්.

**උදාහරණය**

_අතින් ලියපු effect එකක්_

```
useEffect(() => {
  const controller = new AbortController();
  fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: controller.signal })
    .then((r) => r.json())
    .then(setResults)
    .catch((error) => {
      if (error.name !== "AbortError") setError(error);
    });
  return () => controller.abort(); // the next keystroke cancels this one
}, [q]);
```

_TanStack Query_

```
useQuery({
  queryKey: ["search", q],
  queryFn: ({ signal }) => fetch(`/api/search?q=${q}`, { signal }).then((r) => r.json()),
});
```

_Words to know:_ AbortController, AbortSignal, AbortError · _Message:_ The browser aborts the request

---

### 4. Leaving the page · Page එකෙන් යන එක

**Watch:** A search for “kettle” is in flight. The shopper goes to another page: Results closes, the cleanup aborts the request, and its answer vanishes on the way.

**බලන්න:** “kettle” search එකක් යන ගමන්. Shopper වෙන page එකකට යනවා: Results වැහෙනවා, cleanup එක request එක abort කරනවා, ඒකේ උත්තරේ අතරමගදී නැති වෙනවා.

#### Beginner

**In simple words**

You walk out of the shop while your friend is still fetching the kettle. You shout “never mind!” so they don’t carry it to an empty room.

**Like in real life**

Hanging up the phone tells the other person to stop talking.

**සරලව කිව්වොත්**

යාළුවා තවම kettle එක ගේන ගමන් ඉද්දී ඔයා කඩෙන් එළියට යනවා. හිස් කාමරයකට ඒක අරන් එන්නේ නැති වෙන්න ඔයා “කමක් නැහැ!” කියලා කෑ ගහනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Phone එක තියන එකෙන් අනිත් කෙනාට කතා කරන එක නවත්වන්න කියනවා.

#### Advanced

**How it works**

When a component unmounts, its effect cleanup runs, so the same abort() covers navigation. Without it, the answer still downloads and the code tries to update a component that no longer exists.

Routers can do this for whole pages: React Router cancels a page’s in-flight data requests when a new navigation interrupts them. Its docs add the catch that chapter 3 is about: the server still processes the cancelled requests.

**Example**

_What the network panel shows_

```
search?q=kettle    (canceled)    navigated away after 120 ms
```

**මෙය වැඩ කරන හැටි**

Component එකක් unmount වුණාම ඒකේ effect cleanup එක run වෙනවා, ඒ නිසා එකම abort() එකෙන් navigation එකත් cover වෙනවා. ඒක නැත්නම්, උත්තරේ තවමත් download වෙනවා, code එක තවදුරටත් නැති component එකක් update කරන්න හදනවා.

Routers වලට මුළු pages වලටම මේක කරන්න පුළුවන්: අලුත් navigation එකක් බාධා කළාම React Router page එකක යන ගමන් තියෙන data requests cancel කරනවා. ඒකේ docs වල තුන්වෙනි පරිච්ඡේදය ගැන තියෙන අවවාදයත් තියෙනවා: server එක තවමත් cancel කරපු requests process කරනවා.

**උදාහරණය**

_Network panel එකේ පේන දේ_

```
search?q=kettle    (canceled)    navigated away after 120 ms
```

_Words to know:_ Effect cleanup, Unmount · _Message:_ The browser aborts the request

---

### 5. Timeouts are cancellations too · Timeouts ත් cancellations

**Watch:** The Shop DB is overloaded. The “kettle” search takes too long, so after 5 seconds its timeout aborts it. Results shows “timed out · retry”; the late answer vanishes on the way.

**බලන්න:** Shop DB එක overloaded. “kettle” search එකට ගොඩක් වෙලා යනවා, ඒ නිසා තත්පර 5කට පස්සේ ඒකේ timeout එක ඒක abort කරනවා. Results “time out · retry” පෙන්නනවා; පරක්කු වෙච්ච උත්තරේ අතරමගදී නැති වෙනවා.

#### Beginner

**In simple words**

You tell your friend: “if you’re not back in five minutes, forget it”. After five minutes you stop waiting and try something else.

**Like in real life**

A kitchen timer that rings when it’s time to give up.

**සරලව කිව්වොත්**

ඔයා යාළුවාට කියනවා: “විනාඩි පහකින් ආවේ නැත්නම් අමතක කරන්න”. විනාඩි පහකට පස්සේ ඔයා බලාගෙන ඉන්න එක නවත්වලා වෙන දෙයක් try කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අත්හරින්න වෙලාව ආවම නාද වෙන kitchen timer එකක්.

#### Advanced

**How it works**

AbortSignal.timeout(5000) returns a signal that aborts itself after 5 seconds, with a TimeoutError instead of an AbortError. That lets the UI tell “the user changed their mind” (show nothing) from “it took too long” (offer a retry).

To have both, combine the signals: AbortSignal.any([controller.signal, AbortSignal.timeout(5000)]) aborts when either one does. It reached the major browsers in 2023–2024 (Chrome 116, Firefox 124, Safari 17.4). fetch has no timeout of its own; without a signal it waits as long as the network does.

**Example**

_A timeout and a user abort together_

```
const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(5000)]);
try {
  const response = await fetch(url, { signal });
} catch (error) {
  if (error.name === "TimeoutError") showRetry(); // too slow
  else if (error.name === "AbortError") return; // replaced or left: nothing to do
  else throw error;
}
```

**මෙය වැඩ කරන හැටි**

AbortSignal.timeout(5000) තත්පර 5කට පස්සේ තනියම abort වෙන signal එකක් දෙනවා, AbortError එකක් වෙනුවට TimeoutError එකක් එක්ක. ඒ නිසා UI එකට “user ගේ හිත වෙනස් වුණා” (මුකුත් පෙන්නන්න එපා) සහ “ගොඩක් වෙලා ගියා” (retry එකක් දෙන්න) වෙන් කරලා අඳුනගන්න පුළුවන්.

දෙකම ඕනේ නම්, signals එකතු කරන්න: AbortSignal.any([controller.signal, AbortSignal.timeout(5000)]) ඕනෑම එකක් abort වුණාම abort වෙනවා. ඒක ප්‍රධාන browsers වලට ආවේ 2023–2024 (Chrome 116, Firefox 124, Safari 17.4). fetch එකට තමන්ගේම timeout එකක් නැහැ; signal එකක් නැත්නම් network එක ඉන්නකම් ඒකත් ඉන්නවා.

**උදාහරණය**

_Timeout එකකුයි user abort එකකුයි එකට_

```
const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(5000)]);
try {
  const response = await fetch(url, { signal });
} catch (error) {
  if (error.name === "TimeoutError") showRetry(); // too slow
  else if (error.name === "AbortError") return; // replaced or left: nothing to do
  else throw error;
}
```

_Words to know:_ Timeout, TimeoutError · _Message:_ The 5-second timeout aborts the request

---

## Cancelling on the server · Server එකේදී cancel කරන එක

### 6. The server keeps working · Server එක දිගටම වැඩ කරනවා

**Watch:** The typing from step 3, watched from the server. The browser aborted five searches, yet the Shop DB runs all six and Pricing gets six calls. Five answers leave the API for nobody and vanish.

**බලන්න:** 3 වෙනි step එකේ typing එක, server එකේ ඉඳන් බලනවා. Browser එක searches පහක් abort කළා, ඒත් Shop DB එක හයම run කරනවා, Pricing ට calls හයක් එනවා. උත්තර පහක් කාටවත් නැතුව API එකෙන් ගිහින් නැති වෙනවා.

#### Beginner

**In simple words**

You said “forget it!”, but the helpers at the shop didn’t hear. They keep looking for every word and bring back things nobody wants.

**Like in real life**

You cancel a pizza by hanging up, but the kitchen already started and keeps baking.

**සරලව කිව්වොත්**

ඔයා “අමතක කරන්න!” කිව්වා, ඒත් කඩේ ඉන්න උදව්කාරයන්ට ඇහුණේ නැහැ. එයාලා හැම වචනයක් ගැනම දිගටම හොයලා කාටවත් ඕනේ නැති දේවල් ගේනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා phone එක තියලා pizza එකක් cancel කරනවා, ඒත් කුස්සිය දැනටමත් පටන් අරන් දිගටම පුච්චනවා.

#### Advanced

**How it works**

Aborting is a client-side act. On the wire, the browser closes the connection on HTTP/1.1, or resets just that stream on HTTP/2 and HTTP/3. The server finds out only if it is watching.

Many handlers aren’t: they finish the search, call Pricing, render JSON and write it to a connection nobody is reading. For a search box, that is most of the server’s work.

**Example**

_The server log_

```
GET /search?q=k        200  190 ms   client gone (wrote to a closed connection)
GET /search?q=ke       200  210 ms   client gone
…
GET /search?q=kettle   200  200 ms
```

**මෙය වැඩ කරන හැටි**

Abort කරන්නේ client පැත්තෙන්. Wire එකේ, HTTP/1.1 වල browser එක connection එක වහනවා, HTTP/2 සහ HTTP/3 වල ඒ stream එක විතරක් reset කරනවා. Server එකට ඒක දැනගන්න පුළුවන් ඒක බලාගෙන ඉන්නවා නම් විතරයි.

ගොඩක් handlers එහෙම බලන්නේ නැහැ: search එක ඉවර කරලා, Pricing call කරලා, JSON හදලා කවුරුත් කියවන්නේ නැති connection එකකට ලියනවා. Search box එකක් නම්, ඒක server එකේ වැඩ වලින් වැඩි කොටසම.

**උදාහරණය**

_Server log එක_

```
GET /search?q=k        200  190 ms   client gone (wrote to a closed connection)
GET /search?q=ke       200  210 ms   client gone
…
GET /search?q=kettle   200  200 ms
```

_Words to know:_ Client disconnect, Wasted work · _Message:_ An answer nobody is waiting for

---

### 7. Passing the cancellation on · Cancellation එක ඉස්සරහට යවන එක

**Watch:** The same typing. This time the API notices each disconnect and cancels the search it started: the Shop DB counts “1 search · 5 cancelled”, and Pricing is called only once.

**බලන්න:** එකම typing එක. මේ පාර API එක හැම disconnect එකක්ම දැනගෙන ඒක පටන් ගත්ත search එක cancel කරනවා: Shop DB එක “search 1 · cancel කළා 5” ගණන් කරනවා, Pricing call කරන්නේ එක පාරයි.

#### Beginner

**In simple words**

Now your friend has a walkie-talkie. When you say “forget it!”, they radio the helpers, and everyone stops looking for the old word.

**Like in real life**

The waiter runs to the kitchen and says “table 4 cancelled”, and the cook stops.

**සරලව කිව්වොත්**

දැන් ඔයාගේ යාළුවා ළඟ walkie-talkie එකක් තියෙනවා. ඔයා “අමතක කරන්න!” කිව්වම, එයා උදව්කාරයන්ට radio කරනවා, හැමෝම පරණ වචනය හොයන එක නවත්වනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Waiter කුස්සියට දුවලා “table 4 cancel” කියනවා, කෝකියා නවතිනවා.

#### Advanced

**How it works**

The server turns the disconnect into a cancellation signal and passes it to everything the request started:

- **Node.js:** listen for the response’s close event and check res.writableFinished; if the response wasn’t finished, the client left, so abort an AbortController whose signal went to the database query and the downstream fetch. (Since Node 16 the request’s own close event fires when its body has been read, so it is the wrong event to watch.)
- **Go:** r.Context() is cancelled when the client’s connection closes, when an HTTP/2 stream is cancelled, or when the handler returns. Pass it to db.QueryContext and to outgoing requests. What the database driver does with it varies: pgx, for example, interrupts the connection by default, and sends PostgreSQL a cancel request only when configured to.

The rule is the same as for timeouts and deadlines: every call takes the request’s cancellation signal. Then one abort in the browser stops the whole chain.

**Example**

_Go_

```
func search(w http.ResponseWriter, r *http.Request) {
    ctx := r.Context() // cancelled when the shopper's browser goes away
    rows, err := db.QueryContext(ctx, searchSQL, r.URL.Query().Get("q"))
    if err != nil {
        return // context canceled: nobody to answer
    }
    prices, err := pricing.Get(ctx, ids(rows)) // the same ctx goes downstream
    ...
}
```

_Node.js_

```
const controller = new AbortController();
res.on("close", () => {
  if (!res.writableFinished) controller.abort(); // the client left early
});
const rows = await searchProducts(q, { signal: controller.signal });
const prices = await fetch(pricingUrl, { signal: controller.signal });
```

**මෙය වැඩ කරන හැටි**

Server එක disconnect එක cancellation signal එකක් බවට හරවලා, request එක පටන් ගත්ත හැම දේකටම ඒක යවනවා:

- **Node.js:** response එකේ close event එකට ඇහුම්කන් දීලා res.writableFinished බලන්න; response එක ඉවර වෙලා නැත්නම් client ගියා, ඒ නිසා database query එකටයි downstream fetch එකටයි signal එක ගිය AbortController එක abort කරන්න. (Node 16 ඉඳන් request එකේම close event එක body එක කියවලා ඉවර වුණාම fire වෙනවා, ඒ නිසා ඒක බලන්න හරි event එක නෙවෙයි.)
- **Go:** client ගේ connection එක වැහුණාම, HTTP/2 stream එකක් cancel වුණාම, නැත්නම් handler එක return වුණාම r.Context() cancel වෙනවා. ඒක db.QueryContext එකටයි යන requests වලටයි දෙන්න. Database driver එක ඒක එක්ක කරන දේ වෙනස් වෙනවා: උදාහරණයක් විදිහට pgx default විදිහට connection එක කඩනවා, PostgreSQL ට cancel request එකක් යවන්නේ එහෙම configure කළොත් විතරයි.

නීතිය timeouts සහ deadlines වලට වගේමයි: හැම call එකක්ම request එකේ cancellation signal එක ගන්නවා. එතකොට browser එකේ එක abort එකකින් මුළු දාමයම නවතිනවා.

**උදාහරණය**

_Go_

```
func search(w http.ResponseWriter, r *http.Request) {
    ctx := r.Context() // cancelled when the shopper's browser goes away
    rows, err := db.QueryContext(ctx, searchSQL, r.URL.Query().Get("q"))
    if err != nil {
        return // context canceled: nobody to answer
    }
    prices, err := pricing.Get(ctx, ids(rows)) // the same ctx goes downstream
    ...
}
```

_Node.js_

```
const controller = new AbortController();
res.on("close", () => {
  if (!res.writableFinished) controller.abort(); // the client left early
});
const rows = await searchProducts(q, { signal: controller.signal });
const prices = await fetch(pricingUrl, { signal: controller.signal });
```

_Words to know:_ Cancellation propagation, Context · _Message:_ The API cancels the search it started

---

### 8. Writes can’t be taken back · Writes ආපහු ගන්න බැහැ

**Watch:** The shopper presses Buy now, then Cancel straight away. The order reaches the API anyway and the Shop DB shows “order 1043 · placed”, while Results only knows “cancelled?”. Asking again with the same key finds the order.

**බලන්න:** Shopper Buy now ඔබලා, එකපාරටම Cancel ඔබනවා. Order එක කොහොමත් API එකට යනවා, Shop DB එක “order 1043 · දැම්මා” පෙන්නනවා, Results දන්නේ “cancel වුණාද?” කියලා විතරයි. එකම key එකෙන් ආයෙත් ඇහුවම order එක හම්බවෙනවා.

#### Beginner

**In simple words**

You post a letter, then change your mind. Saying “cancel!” at the post box doesn’t bring the letter back; it may already be on its way. The only way to know is to ask.

**Like in real life**

Pressing “stop” on a microwave after the popcorn already popped.

**සරලව කිව්වොත්**

ඔයා ලියුමක් post කරලා, ඊට පස්සේ හිත වෙනස් කරනවා. Post box එක ළඟ “cancel!” කිව්වට ලියුම ආපහු එන්නේ නැහැ; ඒක දැනටමත් යන ගමන් වෙන්න පුළුවන්. දැනගන්න තියෙන එකම විදිහ අහන එක.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Popcorn පුපුරලා ඉවර වුණාට පස්සේ microwave එකේ “stop” ඔබනවා වගේ.

#### Advanced

**How it works**

Aborting only stops waiting. A write that reached the server may have been committed, may be half-done, or may never have arrived, and the client can’t tell which. So an aborted POST is “unknown”, not “cancelled”.

- Don’t offer a cancel button for writes as if it were an undo; undoing is a separate action, such as cancelling the order.
- Send writes with an idempotency key. After an abort, a timeout or a lost answer, retry with the same key (or ask for the status) and the server replays what happened. See the Idempotency module.

**Example**

_The order_

```http
POST /orders HTTP/1.1
Host: api.shop.example
Content-Type: application/json
Idempotency-Key: 5d0c71e2-9a4b-4c1e-8f3d-6b2a90e4c715

{"productId":42,"quantity":1}
```

_After the abort_

```
abort after 80 ms   → the UI doesn't know
retry, same key     → 201 Created (replayed)  {"id":1043,"status":"placed"}
```

**මෙය වැඩ කරන හැටි**

Abort කරන එකෙන් නවතින්නේ බලාගෙන ඉන්න එක විතරයි. Server එකට ගිය write එකක් commit වෙලා තියෙන්න, බාගෙට වෙලා තියෙන්න, නැත්නම් කවදාවත් ඇවිත් නැති වෙන්න පුළුවන්, client එකට ඒ මොකක්ද කියලා කියන්න බැහැ. ඒ නිසා abort කරපු POST එකක් “cancel වුණා” නෙවෙයි, “නොදන්නා” එකක්.

- Writes වලට undo එකක් වගේ cancel button එකක් දෙන්න එපා; undo කරන එක order එක cancel කරනවා වගේ වෙනම ක්‍රියාවක්.
- Writes idempotency key එකක් එක්ක යවන්න. Abort එකකින්, timeout එකකින්, නැත්නම් නැති වෙච්ච උත්තරයකින් පස්සේ එකම key එකෙන් retry කරන්න (නැත්නම් status එක අහන්න), server එක වුණ දේ ආයෙත් කියනවා. Idempotency module එක බලන්න.

**උදාහරණය**

_Order එක_

```http
POST /orders HTTP/1.1
Host: api.shop.example
Content-Type: application/json
Idempotency-Key: 5d0c71e2-9a4b-4c1e-8f3d-6b2a90e4c715

{"productId":42,"quantity":1}
```

_Abort එකෙන් පස්සේ_

```
abort after 80 ms   → the UI doesn't know
retry, same key     → 201 Created (replayed)  {"id":1043,"status":"placed"}
```

_Words to know:_ Unknown outcome, Idempotency key · _Message:_ Results places an order (Buy now)

---

## Scenarios

## Scenario: Just ignore the old answer · පරණ උත්තරේ නොසලකා හරින්න

The ignore flag shows the right list, but every search still runs on the server and every answer still downloads.

Ignore flag එකෙන් හරි list එක පෙන්නනවා, ඒත් හැම search එකක්ම server එකේ දිගටම run වෙනවා, හැම උත්තරයක්ම download වෙනවා.

### 1. Right answer, same traffic · හරි උත්තරේ, එකම traffic

**Watch:** The typing from step 3, but the effect only sets an ignore flag. Every search runs to the end: the Shop DB counts 6 searches and Pricing 6 calls. Results shows “kettle” and ignores the other five answers, including the slow “kett”.

**බලන්න:** 3 වෙනි step එකේ typing එක, ඒත් effect එක ignore flag එකක් විතරයි දාන්නේ. හැම search එකක්ම අන්තිම වෙනකම් යනවා: Shop DB එක searches 6ක්, Pricing calls 6ක් ගණන් කරනවා. Results “kettle” පෙන්නලා, හෙමින් ආපු “kett” එකත් එක්ක අනිත් උත්තර පහ නොසලකා හරිනවා.

#### Beginner

**In simple words**

This time you don’t say “forget it!”; you just don’t listen to the old answers. You get the kettle, but your friend still ran to the shop six times.

**Like in real life**

Letting the phone ring instead of telling people to stop calling.

**සරලව කිව්වොත්**

මේ පාර ඔයා “අමතක කරන්න!” කියන්නේ නැහැ; ඔයා පරණ උත්තර වලට ඇහුම්කන් දෙන්නේ නැහැ විතරයි. ඔයාට kettle එක ලැබෙනවා, ඒත් ඔයාගේ යාළුවා තවමත් හය පාරක් කඩේට දිව්වා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Call කරන එක නවත්වන්න කියනවා වෙනුවට phone එකට නාද වෙන්න ඉඩ දෙනවා වගේ.

#### Advanced

**How it works**

The ignore flag (from the React docs) fixes the race: a stale answer arrives but isn’t used. It saves no work: every request still runs to the end and every answer is downloaded.

Use it when the call can’t be cancelled, such as an SDK function without a signal. Otherwise abort, which fixes both the race and the waste.

**Example**

_The ignore flag_

```
useEffect(() => {
  let ignore = false;
  search(q).then((results) => {
    if (!ignore) setResults(results);
  });
  return () => {
    ignore = true; // the request still runs; its answer is ignored
  };
}, [q]);
```

**මෙය වැඩ කරන හැටි**

Ignore flag එක (React docs වලින්) race එක හදනවා: පරණ උත්තරයක් එනවා, ඒත් ඒක පාවිච්චි කරන්නේ නැහැ. ඒකෙන් වැඩ ඉතුරු වෙන්නේ නැහැ: හැම request එකක්ම අන්තිම වෙනකම් run වෙනවා, හැම උත්තරයක්ම download වෙනවා.

Call එක cancel කරන්න බැරි වෙලාවට, signal එකක් නැති SDK function එකක් වගේ, ඒක පාවිච්චි කරන්න. නැත්නම් abort කරන්න, ඒකෙන් race එකයි නාස්තියයි දෙකම හදනවා.

**උදාහරණය**

_Ignore flag එක_

```
useEffect(() => {
  let ignore = false;
  search(q).then((results) => {
    if (!ignore) setResults(results);
  });
  return () => {
    ignore = true; // the request still runs; its answer is ignored
  };
}, [q]);
```

_Words to know:_ Race condition, Wasted work · _Message:_ The results for "kett"

---

## Scenario: The deadline runs out · Deadline එක ඉවර වෙනවා

Pricing is too slow, so the API answers without prices. Then the deadline is passed down, so Pricing stops too.

Pricing හරිම හෙමින්, ඒ නිසා API එක prices නැතුව උත්තර දෙනවා. ඊට පස්සේ deadline එක පහළට යවනවා, ඒ නිසා Pricing ත් නවතිනවා.

### 1. Pricing is slow · Pricing හෙමින්

**Watch:** Pricing is slow. The API gave its call a 2-second deadline: when it passes, the API stops waiting and answers without prices (“prices unavailable”). Pricing doesn’t know, so it finishes for nobody.

**බලන්න:** Pricing හෙමින්. API එක ඒකේ call එකට තත්පර 2 deadline එකක් දුන්නා: ඒක ඉවර වුණාම API එක බලාගෙන ඉන්න එක නවත්වලා prices නැතුව උත්තර දෙනවා (“prices නැහැ”). Pricing ඒක දන්නේ නැහැ, ඒ නිසා ඒක කාටවත් නැතුව ඉවර කරනවා.

#### Beginner

**In simple words**

Your friend waits for the price-checker for two minutes, then comes back with the kettle and says “I don’t know the price yet”.

**Like in real life**

A restaurant serving the main course while the side dish is still cooking.

**සරලව කිව්වොත්**

ඔයාගේ යාළුවා මිල බලන කෙනා එනකම් විනාඩි දෙකක් ඉඳලා, kettle එකත් අරන් ඇවිත් “තවම මිල දන්නේ නැහැ” කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Side dish එක තවම උයන අතරේ restaurant එකක main course එක දෙනවා වගේ.

#### Advanced

**How it works**

A deadline is a cancellation decided by time. The API sets a budget for each downstream call (AbortSignal.timeout(2000), or context.WithTimeout in Go) and degrades gracefully: a partial answer now instead of a full one too late, as in the BFF module.

**Example**

_A deadline on the Pricing call_

```
const prices = await fetch(pricingUrl, { signal: AbortSignal.timeout(2000) })
  .then((r) => r.json())
  .catch(() => null); // no prices: show the results anyway
```

**මෙය වැඩ කරන හැටි**

Deadline එකක් කියන්නේ වෙලාවෙන් තීරණය කරන cancellation එකක්. API එක හැම downstream call එකකටම budget එකක් දානවා (AbortSignal.timeout(2000), නැත්නම් Go වල context.WithTimeout), ලස්සනට අඩු කරනවා: ගොඩක් පරක්කු වෙච්ච සම්පූර්ණ උත්තරයක් වෙනුවට දැන්ම partial උත්තරයක්, BFF module එකේ වගේ.

**උදාහරණය**

_Pricing call එකට deadline එකක්_

```
const prices = await fetch(pricingUrl, { signal: AbortSignal.timeout(2000) })
  .then((r) => r.json())
  .catch(() => null); // no prices: show the results anyway
```

_Words to know:_ Deadline, Partial response · _Message:_ The 2-second deadline: the API stops waiting for Pricing

---

### 2. Passing the deadline down · Deadline එක පහළට යවන එක

**Watch:** The same search, but the API tells Pricing how much time is left. When the time is up, Pricing stops its own work (“stopped · time’s up”) instead of finishing for nobody.

**බලන්න:** එකම search එක, ඒත් API එක තව කොච්චර වෙලා තියෙනවද කියලා Pricing ට කියනවා. වෙලාව ඉවර වුණාම, Pricing කාටවත් නැතුව ඉවර කරනවා වෙනුවට තමන්ගේ වැඩේ නවත්වනවා (“නැවැත්තුවා · වෙලාව ඉවරයි”).

#### Beginner

**In simple words**

This time your friend tells the price-checker “you have two minutes”. When the time is up, the price-checker stops looking too.

**Like in real life**

A kitchen ticket that says “needed by 7:30”, so the cook knows when to give up.

**සරලව කිව්වොත්**

මේ පාර ඔයාගේ යාළුවා මිල බලන කෙනාට කියනවා “ඔයාට විනාඩි දෙකක් තියෙනවා”. වෙලාව ඉවර වුණාම මිල බලන කෙනාත් හොයන එක නවත්වනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“7:30 ට ඕනේ” කියලා තියෙන kitchen ticket එකක්, ඒ නිසා කෝකියා දන්නවා කවද්ද අත්හරින්න ඕනේ කියලා.

#### Advanced

**How it works**

A deadline only helps if the next service knows it. gRPC sends it with every call (the grpc-timeout header), and each server’s context ends when it expires. Over HTTP, services pass the remaining time in a header (Envoy sets x-envoy-expected-rq-timeout-ms) and set their own timeouts from it.

**Example**

_The deadline, passed down_

```
API      deadline 2 s → calls Pricing with "1.8 s left"
Pricing  stops at 1.8 s → no work after the API has given up
```

**මෙය වැඩ කරන හැටි**

Deadline එකක් උදව් වෙන්නේ ඊළඟ service එක ඒක දන්නවා නම් විතරයි. gRPC ඒක හැම call එකක් එක්කම යවනවා (grpc-timeout header එක), ඒක expire වුණාම හැම server එකකම context එක ඉවර වෙනවා. HTTP හරහා, services ඉතුරු වෙලාව header එකක යවනවා (Envoy x-envoy-expected-rq-timeout-ms දානවා), ඒකෙන් තමන්ගේම timeouts හදාගන්නවා.

**උදාහරණය**

_Deadline එක, පහළට යවලා_

```
API      deadline 2 s → calls Pricing with "1.8 s left"
Pricing  stops at 1.8 s → no work after the API has given up
```

_Words to know:_ Deadline, Deadline propagation · _Message:_ The API asks Pricing, saying how much time is left

---

## Parts of the scene

### Search box (search-box)

|                   | English                                                                                                                                                                                    | සිංහල                                                                                                                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | UI component                                                                                                                                                                               | UI component                                                                                                                                                                                      |
| Simple summary    | Where you type what you're looking for. It asks for results as you type.                                                                                                                   | ඔයා හොයන දේ type කරන තැන. ඔයා type කරන ගමන් ඒක results ඉල්ලනවා.                                                                                                                                     |
| Like in real life | Like telling a friend what to fetch from the shop, one word at a time.                                                                                                                     | කඩෙන් ගේන්න ඕනේ දේ යාළුවෙක්ට එක වචනයක් ගානේ කියනවා වගේ.                                                                                                                                                 |
| What it does      | Sends a search for each thing you type; Says “forget it!” to the old search when you type more                                                                                             | ඔයා type කරන හැම දේකටම search එකක් යවනවා; ඔයා තව type කරනකොට පරණ search එකට “අමතක කරන්න!” කියනවා                                                                                                     |
| Talks to          | API                                                                                                                                                                                        | API                                                                                                                                                                                               |
| Technical summary | Sends a search per change, aborts the previous one, and treats AbortError as nothing to do.                                                                                                | වෙනස් වෙන හැම පාරම search එකක් යවනවා, කලින් එක abort කරනවා, AbortError එක කරන්න දෙයක් නැති එකක් විදිහට සලකනවා.                                                                                              |
| How it works      | Each search gets its own AbortController. The effect's cleanup calls abort() before the next search starts and when the page is left. AbortSignal.any combines that signal with a timeout. | හැම search එකකටම තමන්ගේම AbortController එකක් තියෙනවා. ඊළඟ search එක පටන් ගන්න කලින් සහ page එකෙන් යනකොට effect එකේ cleanup එක abort() call කරනවා. AbortSignal.any ඒ signal එක timeout එකක් එක්ක එකතු කරනවා. |
| Responsibilities  | One request per query, with its own signal; Abort the previous request when the query changes; Tell a timeout (retry) from an abort (ignore)                                               | Query එකකට තමන්ගේම signal එකක් එක්ක එක request එකක්; Query එක වෙනස් වුණාම කලින් request එක abort කරනවා; Timeout එකක් (retry) abort එකකින් (ignore) වෙන් කරලා අඳුනගන්නවා                                         |
| Inputs            | What the shopper types                                                                                                                                                                     | Shopper type කරන දේ                                                                                                                                                                               |
| Outputs           | GET /search?q=…; Aborts (connection closed or stream reset)                                                                                                                                | GET /search?q=…; Aborts (connection එක වහනවා, නැත්නම් stream එක reset කරනවා)                                                                                                                        |
| Examples          | fetch(url, { signal: controller.signal })                                                                                                                                                  | fetch(url, { signal: controller.signal })                                                                                                                                                         |
| Advantages        | No race: old answers never arrive; Less work for the network                                                                                                                               | Race එකක් නැහැ: පරණ උත්තර කවදාවත් එන්නේ නැහැ; Network එකට වැඩ අඩුයි                                                                                                                                     |
| Limitations       | The server only stops if it listens for the disconnect; Aborting a write doesn't undo it                                                                                                   | Server එක නවතින්නේ ඒක disconnect එකට ඇහුම්කන් දෙනවා නම් විතරයි; Write එකක් abort කළාට ඒක undo වෙන්නේ නැහැ                                                                                                   |
| Technologies      | AbortController, AbortSignal.timeout / any, TanStack Query                                                                                                                                 |                                                                                                                                                                                                   |

### Results (results)

|                   | English                                                                                                                                                                                              | සිංහල                                                                                                                                                                                     |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | UI component                                                                                                                                                                                         | UI component                                                                                                                                                                             |
| Simple summary    | The list of things that match what you typed. It also has a Buy now button.                                                                                                                          | ඔයා type කරපු දේට ගැලපෙන දේවල් list එක. ඒකේ Buy now button එකකුත් තියෙනවා.                                                                                                                    |
| Like in real life | Like the table where your friend puts what they brought back from the shop.                                                                                                                          | යාළුවා කඩෙන් ගෙනාපු දේවල් තියන මේසය වගේ.                                                                                                                                                      |
| What it does      | Shows the answer to the newest search; Places an order when you press Buy now                                                                                                                        | අලුත්ම search එකේ උත්තරේ පෙන්නනවා; Buy now එබුවාම order එකක් දානවා                                                                                                                             |
| Talks to          | API                                                                                                                                                                                                  | API                                                                                                                                                                                      |
| Technical summary | Shows the answer to the current query only. Its unmount cleanup aborts what is in flight; its Buy now sends a write with an idempotency key.                                                         | දැන් තියෙන query එකේ උත්තරේ විතරයි පෙන්නන්නේ. Unmount වෙද්දී ඒකේ cleanup එක යන ගමන් තියෙන දේ abort කරනවා; Buy now එක idempotency key එකක් එක්ක write එකක් යවනවා.                                       |
| How it works      | It renders the search state. When it unmounts (navigation), the cleanup aborts the request. For orders, an abort leaves the outcome unknown, so it checks by retrying with the same idempotency key. | ඒක search state එක render කරනවා. Unmount වුණාම (navigation), cleanup එක request එක abort කරනවා. Orders වලදී abort එකකින් පස්සේ ප්‍රතිඵලය නොදන්නා නිසා, එකම idempotency key එකෙන් retry කරලා බලනවා. |
| Responsibilities  | Show the answer for the current query; Show a retry after a timeout; Treat an aborted write as unknown, not cancelled                                                                                | දැන් තියෙන query එකේ උත්තරේ පෙන්නනවා; Timeout එකකින් පස්සේ retry එකක් පෙන්නනවා; Abort කරපු write එකක් cancel වුණා නෙවෙයි, නොදන්නා දෙයක් විදිහට සලකනවා                                                     |
| Inputs            | Search answers; Order answers                                                                                                                                                                        | Search උත්තර; Order උත්තර                                                                                                                                                                  |
| Outputs           | POST /orders with an Idempotency-Key                                                                                                                                                                 | Idempotency-Key එකක් එක්ක POST /orders                                                                                                                                                     |
| Examples          | showing: kettle ✓; order 1043 placed                                                                                                                                                                 | showing: kettle ✓; order 1043 placed                                                                                                                                                     |
| Advantages        | Never shows a stale list                                                                                                                                                                             | කවදාවත් පරණ list එකක් පෙන්නන්නේ නැහැ                                                                                                                                                         |
| Limitations       | Can't take back an order that reached the server                                                                                                                                                     | Server එකට ගිය order එකක් ආපහු ගන්න බැහැ                                                                                                                                                     |
| Technologies      | React, TanStack Query mutations, crypto.randomUUID()                                                                                                                                                 |                                                                                                                                                                                          |

### API (api)

|                   | English                                                                                                                                                                                                                              | සිංහල                                                                                                                                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Backend service                                                                                                                                                                                                                      | Backend service                                                                                                                                                                                                                           |
| Simple summary    | The helper that searches the shop and checks the prices.                                                                                                                                                                             | කඩේ හොයලා prices බලන උදව්කාරයා.                                                                                                                                                                                                            |
| Like in real life | Like a shop assistant who fetches things from the store room.                                                                                                                                                                        | Store room එකෙන් බඩු ගේන shop assistant කෙනෙක් වගේ.                                                                                                                                                                                          |
| What it does      | Searches the products; Asks Pricing for prices; Stops the work when nobody is waiting any more                                                                                                                                       | Products හොයනවා; Prices ගැන Pricing ගෙන් අහනවා; කවුරුත් බලාගෙන නැති වුණාම වැඩේ නවත්වනවා                                                                                                                                                          |
| Talks to          | Search box; Results; Shop DB; Pricing                                                                                                                                                                                                | Search box; Results; Shop DB; Pricing                                                                                                                                                                                                     |
| Technical summary | Serves /search and /orders. In chapter 3 it watches for disconnects and passes cancellation and deadlines on to the Shop DB and Pricing.                                                                                             | /search සහ /orders දෙනවා. තුන්වෙනි පරිච්ඡේදයේදී disconnects ගැන බලාගෙන ඉඳලා cancellation සහ deadlines Shop DB එකටයි Pricing ටයි යවනවා.                                                                                                            |
| How it works      | Each request gets a cancellation signal (Go: r.Context(); Node.js: an AbortController aborted when the response closes before it finished). Every call it makes takes that signal, and calls to Pricing also get their own deadline. | හැම request එකකටම cancellation signal එකක් ලැබෙනවා (Go: r.Context(); Node.js: response එක ඉවර වෙන්න කලින් වැහුණොත් abort වෙන AbortController එකක්). ඒක කරන හැම call එකකටම ඒ signal එක යනවා, Pricing ට යන calls වලට තමන්ගේම deadline එකකුත් ලැබෙනවා. |
| Responsibilities  | Notice when the client goes away; Pass the cancellation to the database query and downstream calls; Set deadlines on downstream calls and answer with what it has                                                                    | Client යනකොට ඒක දැනගන්නවා; Cancellation එක database query එකටයි downstream calls වලටයි යවනවා; Downstream calls වලට deadlines දාලා, තියෙන දේ එක්ක උත්තර දෙනවා                                                                                    |
| Inputs            | GET /search; POST /orders                                                                                                                                                                                                            | GET /search; POST /orders                                                                                                                                                                                                                 |
| Outputs           | Search queries; Pricing calls; Answers                                                                                                                                                                                               | Search queries; Pricing calls; උත්තර                                                                                                                                                                                                       |
| Examples          | db.QueryContext(r.Context(), …)                                                                                                                                                                                                      | db.QueryContext(r.Context(), …)                                                                                                                                                                                                           |
| Advantages        | No work for requests nobody is waiting for                                                                                                                                                                                           | කවුරුත් බලාගෙන නැති requests වලට වැඩ නැහැ                                                                                                                                                                                                     |
| Limitations       | Only effective if every call it makes accepts the signal; What the database driver does with a cancellation varies                                                                                                                   | ඒක කරන හැම call එකක්ම signal එක ගන්නවා නම් විතරයි වැඩ කරන්නේ; Database driver එක cancellation එකක් එක්ක කරන දේ වෙනස් වෙනවා                                                                                                                         |
| Technologies      | Go context, Node.js AbortController, gRPC deadlines, Envoy timeouts                                                                                                                                                                  |                                                                                                                                                                                                                                           |

### Shop DB (shop-db)

|                   | English                                                                                                                                                               | සිංහල                                                                                                                                                                |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                                                              | Database                                                                                                                                                            |
| Simple summary    | The shop's shelves and order book.                                                                                                                                    | කඩේ රාක්ක සහ order පොත.                                                                                                                                              |
| Like in real life | Like the store room: finding things there takes time.                                                                                                                 | Store room එක වගේ: එතන දේවල් හොයන්න වෙලාව යනවා.                                                                                                                       |
| What it does      | Finds the products that match; Keeps the orders                                                                                                                       | ගැලපෙන products හොයනවා; Orders තියාගන්නවා                                                                                                                             |
| Talks to          | API                                                                                                                                                                   | API                                                                                                                                                                 |
| Technical summary | PostgreSQL with full-text search over the products, and the orders table. Searches are the expensive part of every request.                                           | Products වලට full-text search එක්ක PostgreSQL, සහ orders table එක. හැම request එකකම වියදම් වැඩිම කොටස searches.                                                         |
| How it works      | Each search is a full-text query ranked by relevance. A query can be stopped when its connection is interrupted or when the driver sends PostgreSQL a cancel request. | හැම search එකක්ම relevance එකෙන් rank කරපු full-text query එකක්. Query එකක connection එක කැඩුණාම, නැත්නම් driver එක PostgreSQL ට cancel request එකක් යැව්වාම ඒක නවත්වන්න පුළුවන්. |
| Responsibilities  | Search products; Store orders with their idempotency keys                                                                                                             | Products හොයනවා; Orders ඒවගේ idempotency keys එක්ක තියාගන්නවා                                                                                                          |
| Inputs            | SQL from the API                                                                                                                                                      | API එකෙන් SQL                                                                                                                                                        |
| Outputs           | Rows                                                                                                                                                                  | Rows                                                                                                                                                                |
| Examples          | WHERE search @@ to_tsquery('english', 'kettle:*')                                                                                                                     | WHERE search @@ to_tsquery('english', 'kettle:*')                                                                                                                   |
| Advantages        | One place for products and orders                                                                                                                                     | Products සහ orders වලට එක තැනක්                                                                                                                                      |
| Limitations       | Slow searches pile up when nobody cancels them                                                                                                                        | කවුරුත් cancel නොකළොත් හෙමින් යන searches ගොඩ ගැහෙනවා                                                                                                                     |
| Technologies      | PostgreSQL full-text search, pgx, node-postgres                                                                                                                       |                                                                                                                                                                     |

### Pricing (pricing)

|                   | English                                                                                                                                                                                        | සිංහල                                                                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Downstream service                                                                                                                                                                             | Downstream service                                                                                                                                                    |
| Simple summary    | The price-checker: it knows what everything costs and how many are left.                                                                                                                       | මිල බලන කෙනා: හැම දේකම මිලයි ඉතුරු ගාණයි එයා දන්නවා.                                                                                                                         |
| Like in real life | Like a shop assistant who has to look up every price in a book.                                                                                                                                | හැම මිලක්ම පොතක බලන්න ඕනේ shop assistant කෙනෙක් වගේ.                                                                                                                      |
| What it does      | Finds prices and stock for the search results                                                                                                                                                  | Search results වලට prices සහ stock හොයනවා                                                                                                                             |
| Talks to          | API                                                                                                                                                                                            | API                                                                                                                                                                   |
| Technical summary | A downstream service called for every search. It stops its work when its deadline or its caller's cancellation arrives.                                                                        | හැම search එකකටම call කරන downstream service එකක්. ඒකේ deadline එක හරි caller ගේ cancellation එක හරි ආවම ඒක වැඩේ නවත්වනවා.                                                |
| How it works      | It reads the remaining time from the request (for example Envoy's x-envoy-expected-rq-timeout-ms) and sets its own deadline from it, so it doesn't keep working after the caller has given up. | ඒක request එකෙන් ඉතුරු වෙලාව කියවනවා (උදාහරණයක් විදිහට Envoy's x-envoy-expected-rq-timeout-ms), ඒකෙන් තමන්ගේම deadline එක හදාගන්නවා, ඒ නිසා caller අත්හැරියාට පස්සේ වැඩ කරන්නේ නැහැ. |
| Responsibilities  | Return prices and stock; Stop when the time is up                                                                                                                                              | Prices සහ stock දෙනවා; වෙලාව ඉවර වුණාම නවතිනවා                                                                                                                          |
| Inputs            | GET /prices?ids=…                                                                                                                                                                              | GET /prices?ids=…                                                                                                                                                     |
| Outputs           | Prices and stock                                                                                                                                                                               | Prices සහ stock                                                                                                                                                       |
| Examples          | x-envoy-expected-rq-timeout-ms: 1800                                                                                                                                                           | x-envoy-expected-rq-timeout-ms: 1800                                                                                                                                  |
| Advantages        | No work after the caller has given up                                                                                                                                                          | Caller අත්හැරියාට පස්සේ වැඩ නැහැ                                                                                                                                         |
| Limitations       | Only stops early if it knows the deadline                                                                                                                                                      | කලින් නවතින්නේ deadline එක දන්නවා නම් විතරයි                                                                                                                                  |
| Technologies      | gRPC deadlines, Envoy, HTTP timeouts                                                                                                                                                           |                                                                                                                                                                       |

## Words to know

| Term                     | English                                                                                                              | සිංහල                                                                                                                         |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Search as you type       | A search box that asks for results while the user is still typing.                                                   | User තවම type කරන ගමන් results ඉල්ලන search box එකක්.                                                                           |
| Stale request            | A request whose answer nobody needs any more, because the question changed.                                          | ප්‍රශ්නේ වෙනස් වුණ නිසා, කාටවත් තවදුරටත් උත්තරේ ඕනේ නැති request එකක්.                                                                  |
| Race condition           | A bug that depends on timing: here, a slow old answer arriving last and replacing the right one.                     | වෙලාව මත රඳා පවතින bug එකක්: මෙතනදී, හෙමින් එන පරණ උත්තරයක් අන්තිමට ඇවිත් හරි එක replace කරන එක.                                         |
| Out-of-order responses   | Answers arrive in the order they finish, not the order the requests were sent.                                       | උත්තර එන්නේ requests යවපු පිළිවෙළට නෙවෙයි, ඒවා ඉවර වෙන පිළිවෙළට.                                                                     |
| AbortController          | The browser object that cancels things: its signal goes to fetch, and abort() cancels the fetch.                     | දේවල් cancel කරන browser object එක: ඒකේ signal එක fetch එකට යනවා, abort() එකෙන් fetch එක cancel වෙනවා.                         |
| AbortSignal              | The signal an AbortController (or AbortSignal.timeout) hands out; once aborted, it can't be reused.                  | AbortController එකක් (නැත්නම් AbortSignal.timeout) දෙන signal එක; abort වුණාට පස්සේ ආයෙත් පාවිච්චි කරන්න බැහැ.                         |
| AbortError               | The error a fetch rejects with when its signal is aborted. Usually not an error to show.                             | Signal එක abort වුණාම fetch එකක් reject වෙන error එක. සාමාන්‍යයෙන් පෙන්නන්න ඕනේ error එකක් නෙවෙයි.                                   |
| Effect cleanup           | The function a React effect returns. It runs before the effect runs again and when the component unmounts.           | React effect එකක් return කරන function එක. Effect එක ආයෙත් run වෙන්න කලින් සහ component එක unmount වෙද්දී ඒක run වෙනවා.              |
| Unmount                  | When a component leaves the page, for example after a navigation.                                                    | Component එකක් page එකෙන් අයින් වෙන එක, උදාහරණයක් විදිහට navigation එකකින් පස්සේ.                                                      |
| Timeout                  | A limit on how long to wait. fetch has none of its own; a signal adds one.                                           | කොච්චර වෙලා ඉන්නවද කියන සීමාවක්. fetch එකට තමන්ගේම එකක් නැහැ; signal එකකින් ඒක දානවා.                                                 |
| TimeoutError             | The error a fetch rejects with when an AbortSignal.timeout() signal fires, so it can be told apart from AbortError.  | AbortSignal.timeout() signal එකක් ක්‍රියාත්මක වුණාම fetch එකක් reject වෙන error එක, ඒ නිසා ඒක AbortError එකෙන් වෙන් කරලා අඳුනගන්න පුළුවන්. |
| Client disconnect        | The client closing its connection (HTTP/1.1) or resetting its stream (HTTP/2, HTTP/3) before the answer is complete. | උත්තරේ ඉවර වෙන්න කලින් client එක තමන්ගේ connection එක වහන එක (HTTP/1.1) නැත්නම් stream එක reset කරන එක (HTTP/2, HTTP/3).            |
| Wasted work              | Server work for requests nobody is waiting for any more.                                                             | කවුරුත් තවදුරටත් බලාගෙන නැති requests වලට server එක කරන වැඩ.                                                                       |
| Cancellation propagation | Passing one request's cancellation to everything it started: database queries and downstream calls.                  | එක request එකක cancellation එක ඒක පටන් ගත්ත හැම දේකටම යවන එක: database queries සහ downstream calls.                            |
| Context                  | Go's context.Context: carries a request's cancellation and deadline through every call it makes.                     | Go's context.Context: request එකක cancellation එකයි deadline එකයි ඒක කරන හැම call එකක් හරහාම අරන් යනවා.                          |
| Unknown outcome          | A write that was aborted, timed out or lost its answer: it may or may not have happened.                             | Abort කරපු, time out වෙච්ච, නැත්නම් උත්තරේ නැති වෙච්ච write එකක්: ඒක වුණාද නැද්ද කියලා දන්නේ නැහැ.                                       |
| Idempotency key          | A unique value sent with a write, so a retry or a status check can find out what happened without doing it twice.    | Write එකක් එක්ක යවන unique value එකක්, ඒ නිසා retry එකකින් හරි status check එකකින් හරි දෙපාරක් නොකර මොකද වුණේ කියලා හොයාගන්න පුළුවන්.         |
| Deadline                 | A point in time after which a request's answer is no longer useful.                                                  | ඊට පස්සේ request එකක උත්තරේ තවදුරටත් ප්‍රයෝජනවත් නැති වෙලාවක්.                                                                       |
| Partial response         | An answer with what is available, such as results without prices.                                                    | තියෙන දේ එක්ක උත්තරයක්, prices නැති results වගේ.                                                                                  |
| Deadline propagation     | Telling the next service how much time is left, so it stops when its caller has given up.                            | ඊළඟ service එකට ඉතුරු වෙලාව කියන එක, ඒ නිසා caller අත්හැරියාම ඒකත් නවතිනවා.                                                          |

## Message captions

| Message             | English                                                  | සිංහල                                                   |
| ------------------- | -------------------------------------------------------- | ------------------------------------------------------ |
| search-k            | The Search box searches for "k"                          | Search box එක "k" හොයනවා                               |
| search-ke           | The Search box searches for "ke"                         | Search box එක "ke" හොයනවා                              |
| search-ket          | The Search box searches for "ket"                        | Search box එක "ket" හොයනවා                             |
| search-kett         | The Search box searches for "kett"                       | Search box එක "kett" හොයනවා                            |
| search-kettl        | The Search box searches for "kettl"                      | Search box එක "kettl" හොයනවා                           |
| search-kettle       | The Search box searches for "kettle"                     | Search box එක "kettle" හොයනවා                          |
| query-k             | The API searches the products for "k"                    | API එක "k" ට products හොයනවා                           |
| query-ke            | The API searches the products for "ke"                   | API එක "ke" ට products හොයනවා                          |
| query-ket           | The API searches the products for "ket"                  | API එක "ket" ට products හොයනවා                         |
| query-kett          | The API searches the products for "kett"                 | API එක "kett" ට products හොයනවා                        |
| query-kettl         | The API searches the products for "kettl"                | API එක "kettl" ට products හොයනවා                       |
| query-kettle        | The API searches the products for "kettle"               | API එක "kettle" ට products හොයනවා                      |
| rows-k              | The products that match "k"                              | "k" ට ගැලපෙන products                                  |
| rows-ke             | The products that match "ke"                             | "ke" ට ගැලපෙන products                                 |
| rows-ket            | The products that match "ket"                            | "ket" ට ගැලපෙන products                                |
| rows-kett           | The products that match "kett"                           | "kett" ට ගැලපෙන products                               |
| rows-kettl          | The products that match "kettl"                          | "kettl" ට ගැලපෙන products                              |
| rows-kettle         | The products that match "kettle"                         | "kettle" ට ගැලපෙන products                             |
| results-k           | The results for "k"                                      | "k" ගේ results                                         |
| results-ke          | The results for "ke"                                     | "ke" ගේ results                                        |
| results-ket         | The results for "ket"                                    | "ket" ගේ results                                       |
| results-kett        | The results for "kett"                                   | "kett" ගේ results                                      |
| results-kettl       | The results for "kettl"                                  | "kettl" ගේ results                                     |
| results-kettle      | The results for "kettle"                                 | "kettle" ගේ results                                    |
| get-prices          | The API asks Pricing for prices and stock                | API එක Pricing ගෙන් prices සහ stock ඉල්ලනවා              |
| prices-ok           | Prices and stock                                         | Prices සහ stock                                        |
| abort               | The browser aborts the request                           | Browser එක request එක abort කරනවා                      |
| cancel-query        | The API cancels the search it started                    | API එක තමන් පටන් ගත්ත search එක cancel කරනවා              |
| answer-for-nobody   | An answer nobody is waiting for                          | කවුරුත් බලාගෙන නැති උත්තරයක්                                 |
| timeout             | The 5-second timeout aborts the request                  | තත්පර 5 timeout එක request එක abort කරනවා               |
| post-order          | Results places an order (Buy now)                        | Results order එකක් දානවා (Buy now)                      |
| abort-order         | The shopper presses Cancel: the browser aborts           | Shopper Cancel ඔබනවා: browser එක abort කරනවා           |
| insert-order        | The API saves the order                                  | API එක order එක save කරනවා                             |
| order-row           | The order is saved                                       | Order එක save වුණා                                      |
| order-created       | Order placed (nobody hears it)                           | Order එක දැම්මා (කාටවත් ඇහෙන්නේ නැහැ)                     |
| post-order-retry    | Results asks again, with the same key                    | Results එකම key එකෙන් ආයෙත් අහනවා                        |
| key-lookup          | The API looks the key up                                 | API එක key එක හොයනවා                                   |
| key-found           | Found: order 1043                                        | හම්බුණා: order 1043                                      |
| order-replayed      | Order placed (the saved answer)                          | Order එක දැම්මා (save කරපු උත්තරේ)                        |
| get-prices-deadline | The API asks Pricing, saying how much time is left       | API එක තව කොච්චර වෙලා තියෙනවද කියලා Pricing ගෙන් අහනවා     |
| results-no-prices   | The results, without prices                              | Prices නැති results                                     |
| cancel-pricing      | The 2-second deadline: the API stops waiting for Pricing | තත්පර 2 deadline එක: API එක Pricing එනකම් ඉන්න එක නවත්වනවා |
| prices-late         | Pricing's late answer, for nobody                        | Pricing ගේ පරක්කු වෙච්ච උත්තරේ, කාටවත් නැහැ                 |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge                | English                      | සිංහල                          |
| -------------------- | ---------------------------- | ----------------------------- |
| typed-k              | typed: k                     | type කළා: k                   |
| typed-ke             | typed: ke                    | type කළා: ke                  |
| typed-ket            | typed: ket                   | type කළා: ket                 |
| typed-kett           | typed: kett                  | type කළා: kett                |
| typed-kettl          | typed: kettl                 | type කළා: kettl               |
| typed-kettle         | typed: kettle                | type කළා: kettle              |
| showing-k            | showing: k                   | පෙන්නනවා: k                    |
| showing-ke           | showing: ke                  | පෙන්නනවා: ke                   |
| showing-ket          | showing: ket                 | පෙන්නනවා: ket                  |
| showing-kett         | showing: kett                | පෙන්නනවා: kett                 |
| showing-kettl        | showing: kettl               | පෙන්නනවා: kettl                |
| showing-ok           | showing: kettle ✓            | පෙන්නනවා: kettle ✓             |
| showing-wrong        | showing: kett ✗              | පෙන්නනවා: kett ✗               |
| aborted              | aborted × {count}            | abort කළා × {count}           |
| searches             | searches × {count}           | searches {count}              |
| calls                | calls × {count}              | calls {count}                 |
| for-nobody           | answers for nobody × {count} | කාටවත් නැති උත්තර {count}        |
| cancelled            | cancelled × {count}          | cancel කළා {count}            |
| one-search-cancelled | 1 search · {count} cancelled | search 1 · cancel කළා {count} |
| one-call             | 1 call                       | call 1                        |
| ignored              | answers ignored × {count}    | නොසලකපු උත්තර {count}           |
| closed               | closed                       | වැහුවා                         |
| page-left            | page left · aborted          | page එකෙන් ගියා · abort         |
| overloaded           | slow · overloaded            | හෙමින් · overloaded             |
| timed-out            | 5 s · timed out · retry      | තත්පර 5 · time out · retry     |
| buy-now              | Buy now · kettle             | Buy now · kettle              |
| cancel-pressed       | Cancel pressed               | Cancel එබුවා                   |
| cancelled-unknown    | cancelled?                   | cancel වුණාද?                  |
| order-placed         | order 1043 · placed          | order 1043 · දැම්මා            |
| checking             | same key · checking          | එකම key · බලනවා               |
| order-placed-ok      | order 1043 placed ✓          | order 1043 දැම්මා ✓            |
| slow                 | slow                         | හෙමින්                          |
| deadline             | deadline 2 s                 | deadline තත්පර 2               |
| deadline-passed      | 2 s · deadline passed        | තත්පර 2 · deadline ඉවරයි        |
| prices-unavailable   | prices unavailable           | prices නැහැ                   |
| finished-for-nobody  | finished for nobody          | කාටවත් නැතුව ඉවර කළා            |
| stopped              | stopped · time's up          | නැවැත්තුවා · වෙලාව ඉවරයි         |
