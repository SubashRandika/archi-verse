# Network-First Strategy module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/network-first-strategy/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [network-first-strategy.md](network-first-strategy.md).

---

## Main path

## Ask the shop first · මුලින්ම කඩෙන් අහන්න

### 1. Fresh from the shop · කඩෙන්ම, අලුතින්ම

**Watch:** Kai wants today’s deals (“needs today’s deals”). The service worker doesn’t look in the cache. It asks the Shop server (“network first”, “here are today’s deals”). It keeps a copy (“copy kept, just in case”) and gives Kai the answer (“today’s deals ✓”).

**බලන්න:** Kai ට අද deals බලන්න ඕනේ (“අද deals ඕනේ”). Service worker cache එක බලන්නේ නැහැ. Shop server එකෙන් අහනවා (“network first”, “මෙන්න අද deals”). Copy එකක් තියාගන්නවා (“copy එකකුත් තියාගත්තා”), Kai ට උත්තරය දෙනවා (“අද deals ✓”).

#### Beginner

**In simple words**

You want bread. There’s a loaf in the cupboard, but it’s yesterday’s. So your helper goes to the shop and gets you a fresh one! A second loaf goes in the cupboard, just in case the shop’s shut tomorrow.

**Like in real life**

Asking the driver where the bus goes, even though you’ve got an old timetable in your pocket.

**සරලව කිව්වොත්**

ඔයාට පාන් ඕනේ. Cupboard එකේ පාන් ගෙඩියක් තියෙනවා, ඒත් ඒක ඊයේ එකක්. ඉතින් ඔයාගේ helper කඩේට ගිහින් අලුත් එකක් ගේනවා! හෙට කඩේ වහලා තිබ්බොත් කියලා, තව ගෙඩියක් cupboard එකෙත් තියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සාක්කුවේ පරණ timetable එකක් තිබ්බත්, bus එක යන්නේ කොහෙටද කියලා driver ගෙන්ම අහන එක.

#### Advanced

**How it works**

- **Ask, keep, answer.** Try the network. If it works, keep a copy and pass the answer on. If it fails, use the copy (Workbox docs).
- **The copy is the newest one Kai has seen.** Each good answer replaces the last one, so after a change, the new version was the one kept (tried out).
- **It’s cache-first turned round.** Cache-first is fast, but may be old. Network-first is up to date, but only as fast as the network.
- **This short version isn’t finished.** It doesn’t handle a missing copy (step 2), a slow network (step 4) or an error (step 5).

**Example**

_Network-first, the short version_

```
async function networkFirst(req) {
  const c = await caches.open(NAME);
  try {
    const res = await fetch(req);
    await c.put(req, res.clone());
    return res;
  } catch (err) {
    return c.match(req);
  }
}
```

**මෙය වැඩ කරන හැටි**

- **අහන්න, තියාගන්න, දෙන්න:** network එකෙන් try කරන්න. ඒක හරිගියොත් copy එකක් තියාගෙන උත්තරය දෙන්න. Fail වුණොත් copy එක පාවිච්චි කරන්න (Workbox docs).
- **Copy එක කියන්නේ Kai දැකපු අලුත්ම එක:** හැම හොඳ උත්තරයක්ම කලින් එක උඩින් ලියවෙනවා. ඉතින් වෙනසකට පස්සේ තියාගෙන තිබ්බේ අලුත් version එක (try කරලා බැලුවා).
- **මේක cache-first වල අනිත් පැත්ත:** cache-first වේගවත්, ඒත් පරණ වෙන්න පුළුවන්. Network-first අලුත්, ඒත් network එකේ වේගෙන් තමයි යන්නේ.
- **මේ කෙටි version එක තාම ඉවර නැහැ:** copy එකක් නැති වෙලාවට (step 2), හෙමින් යන network එකකට (step 4), error එකකට (step 5) මේක ලෑස්ති නැහැ.

**උදාහරණය**

_Network-first, කෙටියෙන්_

```
async function networkFirst(req) {
  const c = await caches.open(NAME);
  try {
    const res = await fetch(req);
    await c.put(req, res.clone());
    return res;
  } catch (err) {
    return c.match(req);
  }
}
```

_Words to know:_ Network-first · _Message:_ Keep a copy of the deals

---

### 2. The shop is shut · කඩේ වහලා

**Watch:** Kai’s train goes into a tunnel, and the wire to the Shop server breaks (“can’t be reached ✗”). The service worker asks anyway, and fails. So it uses the copy (“/deals: HIT”), and Kai gets that (“the last deals, saved ✓”). Then Kai opens a page for the first time (“/returns: MISS”). There’s no copy, so the service worker gets the offline page from the other cache (“offline.html: HIT”, “a polite sorry ✓”).

**බලන්න:** Kai ගේ train එක tunnel එකකට යනවා, Shop server එකට යන wire එක කැඩෙනවා (“යන්න බැහැ ✗”). Service worker කොහොමත් අහලා බලනවා, ඒක fail වෙනවා. ඉතින් copy එක ගන්නවා (“/deals: HIT”), Kai ට ලැබෙන්නේ ඒක (“අන්තිමට ගත්තු deals ✓”). ඊට පස්සේ Kai පළවෙනි වතාවට page එකක් අරිනවා (“/returns: MISS”). ඒකේ copy එකක් නැහැ, ඉතින් service worker අනිත් cache එකෙන් offline page එක ගන්නවා (“offline.html: HIT”, “සමාවෙන්න page එක ✓”).

#### Beginner

**In simple words**

Oh no, the shop’s shut! Never mind, there’s yesterday’s loaf in the cupboard. It isn’t as nice, but it’s much better than being hungry. And if there’s no loaf? Then your helper says, “Sorry, no bread today”, which is better than saying nothing at all.

**Like in real life**

Your phone has no signal, so the map app shows you the map it saved this morning.

**සරලව කිව්වොත්**

අයියෝ, කඩේ වහලා! කමක් නැහැ, cupboard එකේ ඊයේ පාන් ගෙඩිය තියෙනවා. ඒක අලුත් එකක් තරම් රස නැහැ, ඒත් බඩගින්නේ ඉන්නවට වඩා ගොඩක් හොඳයි. පාන් ගෙඩියකුත් නැත්නම්? එතකොට helper කියනවා, “සමාවෙන්න, අද පාන් නැහැ” කියලා. ඒකත් මුකුත් නොකියා ඉන්නවට වඩා හොඳයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Phone එකට signal නැති වෙලාවට, map app එක උදේ save කරපු map එක පෙන්නනවා.

#### Advanced

**How it works**

- **The copy steps in.** With the server switched off, the kept answer came back in 3 ms (tried out).
- **Only what was opened before is there.** Anything else failed with “Failed to fetch” (tried out). Workbox’s NetworkFirst throws an error too (Workbox docs).
- **So keep an offline page,** saved while the worker installs, for pages that have no copy. Cache-First Strategy has more about stand-ins.
- **Don’t ask navigator.onLine first.** MDN calls it “inherently unreliable”, and it said true with the server switched off (tried out). Just try the network, and see.

**Example**

_The copy, or a polite sorry_

```
} catch (err) {
  const copy = await c.match(req);
  if (copy) return copy;
  if (req.mode === "navigate") {
    return caches.match(OFFLINE);
  }
  throw err;
}
```

**මෙය වැඩ කරන හැටි**

- **Copy එක ඉස්සරහට එනවා:** server එක off කරලා තියෙද්දි, තියාගත්තු උත්තරය 3 ms න් ආවා (try කරලා බැලුවා).
- **තියෙන්නේ කලින් ඇරපු දේවල් විතරයි:** අනිත් හැමදේම “Failed to fetch” කියලා fail වුණා (try කරලා බැලුවා). Workbox එකේ NetworkFirst ත් error එකක් දෙනවා (Workbox docs).
- **ඉතින් offline page එකක් තියාගන්න:** copy එකක් නැති pages වලට, worker install වෙනකොටම save කරගන්න. ඒ වෙනුවට දෙන දේවල් ගැන තව Cache-First Strategy එකේ තියෙනවා.
- **මුලින් navigator.onLine අහන්න එපා:** MDN ඒකට කියන්නේ “inherently unreliable” කියලා. Server එක off කරලා තියෙද්දිත් ඒක කිව්වේ true (try කරලා බැලුවා). Network එකෙන් අහලාම බලන්න.

**උදාහරණය**

_Copy එක, නැත්නම් සමාවෙන්න_

```
} catch (err) {
  const copy = await c.match(req);
  if (copy) return copy;
  if (req.mode === "navigate") {
    return caches.match(OFFLINE);
  }
  throw err;
}
```

_Words to know:_ Fallback · _Message:_ The network can’t be reached

---

### 3. The price of asking · අහන එකේ ගාණ

**Watch:** The signal’s back. Kai opens the deals three times, and every time, the request goes all the way to the Shop server (“asked every time”). There’s a copy close by, but it isn’t used (“a copy, not used”), so Kai always waits (“300 ms, every time”). A file that goes cache-first doesn’t wait (“app.1a2b.js: 1 ms”).

**බලන්න:** Signal එක ආපහු ඇවිත්. Kai තුන්පාරක් deals අරිනවා, හැම පාරම request එක Shop server එකටම යනවා (“හැම පාරම ඇහුවා”). ළඟම copy එකක් තියෙනවා, ඒත් පාවිච්චි වෙන්නේ නැහැ (“copy එක නිකම් තියෙනවා”), ඉතින් Kai හැම පාරම බලාගෙන ඉන්නවා (“හැම පාරම 300 ms”). Cache-first යන file එකකට එහෙම ඉන්න ඕනේ නැහැ (“app.1a2b.js: 1 ms”).

#### Beginner

**In simple words**

Fresh bread is lovely, but you have to walk to the shop every single time. Even if you were there five minutes ago! Even if the bread hasn’t changed! That’s the price of always being fresh.

**Like in real life**

Getting up to look out of the window, to see if it’s still raining. You’re always right, but you have to get up.

**සරලව කිව්වොත්**

අලුත් පාන් හරිම රසයි, ඒත් හැම පාරම කඩේට ඇවිදන් යන්න ඕනේ. විනාඩි පහකට කලින් ගියත් ආයෙත් යන්න ඕනේ! පාන් වෙනස් වෙලා නැතත් යන්න ඕනේ! හැමදාම අලුත් එකක් කන්න නම් ගෙවන්න ඕනේ ගාණ ඒක තමයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

තාම වහිනවද කියලා බලන්න නැගිටලා ජනේලෙන් එළිය බලන එක. හැම වෙලේම හරි, ඒත් හැම පාරම නැගිටින්න ඕනේ.

#### Advanced

**How it works**

- **Every request waits.** From a server that took 300 ms, three reads took 321, 311 and 308 ms. Cache-first took 306, then 1 and 1 (tried out).
- **The server isn’t spared either.** It was asked three times, and once with cache-first (tried out). While the network’s working, the copy saves nothing.
- **A sleeping worker has to wake up first.** That’s usually about 50 ms, and “more like 250ms” on a phone (web.dev). Navigation preload sends a page’s request while the worker’s still starting (web.dev).
- **Some browsers do that anyway.** In Chromium 159, with the worker asleep and no preload, a page’s request reached the server within 10 ms (tried out).

**Example**

_Ask while the worker wakes up_

```
// when the worker activates
await self.registration
  .navigationPreload?.enable();

// when a page is asked for
const res =
  (await e.preloadResponse) ??
  (await fetch(e.request));
```

**මෙය වැඩ කරන හැටි**

- **හැම request එකක්ම බලාගෙන ඉන්නවා:** 300 ms යන server එකකින්, reads තුනකට 321, 311, 308 ms ගියා. Cache-first වලට 306 ms, ඊට පස්සේ 1 යි 1 යි (try කරලා බැලුවා).
- **Server එකටත් සහනයක් නැහැ:** ඒකෙන් තුන්පාරක් ඇහුවා, cache-first වලදී එක පාරයි (try කරලා බැලුවා). Network එක වැඩ කරනකම් copy එකෙන් මුකුත් ඉතුරු වෙන්නේ නැහැ.
- **නිදාගෙන ඉන්න worker කෙනෙක් මුලින් ඇහැරෙන්න ඕනේ:** සාමාන්‍යයෙන් 50 ms විතර, phone එකක “more like 250ms” (web.dev). Navigation preload කියන්නේ worker ඇහැරෙන ගමන්ම page එකේ request එක යවන එක (web.dev).
- **සමහර browsers කොහොමත් ඒක කරනවා:** Chromium 159 එකේ, worker නිදාගෙන, preload නැතුව තිබ්බත්, page එකක request එක 10 ms ඇතුළත server එකට ආවා (try කරලා බැලුවා).

**උදාහරණය**

_Worker ඇහැරෙන ගමන් අහන්න_

```
// when the worker activates
await self.registration
  .navigationPreload?.enable();

// when a page is asked for
const res =
  (await e.preloadResponse) ??
  (await fetch(e.request));
```

_Words to know:_ Navigation preload · _Message:_ Get the deals

---

## Getting it right · හරියට කරන එක

### 4. Slow is worse than shut · වහලා තියෙනවට වඩා හෙමින් යන එක නරකයි

**Watch:** Kai’s phone shows full signal, but hardly anything gets through. The request creeps along (“no answer yet…”), and Kai waits (“waiting, and waiting…”), with a good copy right there. So the service worker sets a time limit (“3 seconds, then give up”) and uses the copy (“the last deals, saved ✓”). The answer does arrive in the end, and it’s kept for next time (“late, but kept ✓”).

**බලන්න:** Kai ගේ phone එකේ signal එක සම්පූර්ණයි, ඒත් මුකුත් යන්නේ නැති තරම්. Request එක හෙමින් හෙමින් යනවා (“තාම උත්තර නැහැ…”), ළඟම හොඳ copy එකක් තියෙද්දි Kai බලාගෙන ඉන්නවා (“බලාගෙනම ඉන්නවා…”). ඉතින් service worker කාල සීමාවක් දානවා (“තත්පර 3යි, එච්චරයි”), copy එක දෙනවා (“අන්තිමට ගත්තු deals ✓”). අන්තිමට උත්තරය එනවා, ඒක ඊළඟ පාරට තියාගන්නවා (“පරක්කුයි, ඒත් තිබ්බා ✓”).

#### Beginner

**In simple words**

If the shop’s shut, your helper comes straight home. But what if there’s a huge queue? Your helper stands in it, all day, and you get hungrier and hungrier. And there’s a loaf in the cupboard! So you make a rule: “If you’re not back in three minutes, I’ll eat yesterday’s.”

**Like in real life**

Waiting on the phone to ask when a shop closes. After five minutes, you hang up and look at the leaflet on the fridge.

**සරලව කිව්වොත්**

කඩේ වහලා නම් helper කෙලින්ම ගෙදර එනවා. ඒත් ලොකු පෝලිමක් තිබ්බොත්? Helper දවස තිස්සේම පෝලිමේ, ඔයාට බඩගිනි වැඩි වෙනවා. Cupboard එකේ පාන් ගෙඩියකුත් තියෙනවා! ඉතින් rule එකක් දානවා: “විනාඩි තුනකින් ආවේ නැත්නම් මම ඊයේ එක කනවා.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩයක් වහන්නේ කීයටද කියලා අහන්න call කරලා, විනාඩි පහකට පස්සේ phone එක තියලා fridge එකේ ගහපු කොළේ බලන එක.

#### Advanced

**How it works**

- **A stuck request isn’t a failed one,** so catch never runs. With a server that never answered, and a copy in the cache, the page was still waiting after 45 seconds (tried out). This is often called lie-fi.
- **So race the network against a clock.** With a limit of 500 ms, the copy came after 507 ms (tried out). Workbox calls the limit networkTimeoutSeconds. With no copy, keep waiting.
- **Let the late answer finish.** Kept alive with waitUntil(), it still updated the copy (tried out).
- **Don’t cut it off instead.** AbortSignal.timeout() also stops an answer that’s arriving slowly: it began well, then broke off with an error (tried out).

**Example**

_The network against a clock_

```
const net = fetchAndKeep(req);
e.waitUntil(net.catch(() => {}));
const clock = sleep(3000)
  .then(() => cache.match(req));
try {
  const first =
    await Promise.race([net, clock]);
  return first ?? (await net);
} catch (err) {
  return cache.match(req);
}
```

**මෙය වැඩ කරන හැටි**

- **හිරවුණ request එකක් කියන්නේ fail වුණ එකක් නෙවෙයි:** ඉතින් catch එකට එන්නේම නැහැ. කවදාවත් උත්තර නොදෙන server එකක් එක්ක, cache එකේ copy එකක් තියෙද්දිත්, තත්පර 45කට පස්සෙත් page එක බලාගෙන හිටියා (try කරලා බැලුවා). මේකට ගොඩක් වෙලාවට කියන්නේ lie-fi කියලා.
- **ඉතින් network එකයි ඔරලෝසුවකුයි race කරන්න:** 500 ms සීමාවක් එක්ක, copy එක 507 ms න් ආවා (try කරලා බැලුවා). Workbox ඒ සීමාවට කියන්නේ networkTimeoutSeconds කියලා. Copy එකක් නැත්නම් දිගටම ඉන්න.
- **පරක්කු වුණ උත්තරයට ඉවර වෙන්න දෙන්න:** waitUntil() එකෙන් තියාගත්තම, ඒකෙන් copy එක update වුණා (try කරලා බැලුවා).
- **ඒ වෙනුවට request එක කපලා දාන්න එපා:** AbortSignal.timeout() හෙමින් එන උත්තරයකුත් නවත්තනවා: හොඳට පටන් ගත්තා, මැදදි error එකකින් නැවතුණා (try කරලා බැලුවා).

**උදාහරණය**

_Network එකයි ඔරලෝසුවයි_

```
const net = fetchAndKeep(req);
e.waitUntil(net.catch(() => {}));
const clock = sleep(3000)
  .then(() => cache.match(req));
try {
  const first =
    await Promise.race([net, clock]);
  return first ?? (await net);
} catch (err) {
  return cache.match(req);
}
```

_Words to know:_ Lie-fi, Timeout · _Message:_ The last deals, from the saved copy

---

### 5. A bad answer · නරක උත්තරයක්

**Watch:** The Shop server is in trouble (“500: something broke”). But it did answer, so the service worker carries on as usual: it keeps the error over the good copy (“good copy lost ✗”), and gives it to Kai (“an error page ✗”). Now the same again, done properly. The service worker looks at the answer first (“500: use the copy”). The copy’s safe (“good copy, untouched ✓”), and Kai gets that (“the last deals, saved ✓”).

**බලන්න:** Shop server එකේ මොකක් හරි අවුලක් (“500: කැඩිලා”). ඒත් ඒක උත්තරයක් දුන්නා, ඉතින් service worker සාමාන්‍ය විදිහටම කරනවා: හොඳ copy එක උඩින් error එක තියාගන්නවා (“හොඳ copy එක නැති වුණා ✗”), Kai ටත් ඒක දෙනවා (“error page එකක් ✗”). දැන් ආයෙත්, හරියට. Service worker මුලින්ම උත්තරය බලනවා (“500: copy එක දෙන්න”). Copy එක බේරුණා (“හොඳ copy එක එහෙමම ✓”), Kai ට ලැබෙන්නේ ඒක (“අන්තිමට ගත්තු deals ✓”).

#### Beginner

**In simple words**

The shop’s open today, but the baker burnt the bread! Don’t put a burnt loaf in the cupboard, where yesterday’s good one was. Leave it at the shop, go home, and eat the good one.

**Like in real life**

Somebody tells you a wrong phone number. You don’t cross out the right one in your address book.

**සරලව කිව්වොත්**

අද කඩේ ඇරලා, ඒත් පාන් පිච්චිලා! පිච්චුණ ගෙඩියක් cupboard එකට දාලා ඊයේ හොඳ එක විසි කරන්න එපා. ඒක කඩේම තියලා, ගෙදර ඇවිත්, හොඳ එක කන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කවුරුහරි වැරදි phone number එකක් කිව්වම, address book එකේ තියෙන හරි එක කපලා දාන්නේ නැහැනේ.

#### Advanced

**How it works**

- **An error is still an answer.** fetch() “does not reject if the server responds with HTTP status codes that indicate errors” (MDN), so a 500 never reaches catch.
- **Never keep one.** Without a check, the 500 replaced the good copy, and was all Kai had offline (tried out). Workbox’s NetworkFirst keeps a 200, or an opaque answer (Workbox docs).
- **Then decide what to show.** Checking alone still gave the page the 500 (tried out), and so does Workbox (its source). When the server’s in trouble, the copy is usually better (general).
- **But not for every error.** A 404 says it’s gone, and a 401 says sign in again. An old copy would hide that (general).

**Example**

_Look before you keep, or show_

```
const res = await fetch(req);
if (res.status >= 500) {
  const copy = await c.match(req);
  return copy ?? res;
}
if (res.ok) {
  await c.put(req, res.clone());
}
return res;
```

**මෙය වැඩ කරන හැටි**

- **Error එකකුත් උත්තරයක්:** fetch() “does not reject if the server responds with HTTP status codes that indicate errors” (MDN), ඉතින් 500 එකක් catch එකට එන්නේම නැහැ.
- **කවදාවත් එකක් තියාගන්න එපා:** බලන්නේ නැතුව තියාගත්තම, 500 එක හොඳ copy එක උඩින් ලියවුණා, offline වුණාම Kai ට තිබ්බේ ඒක විතරයි (try කරලා බැලුවා). Workbox එකේ NetworkFirst තියාගන්නේ 200 එකක්, නැත්නම් opaque උත්තරයක් (Workbox docs).
- **ඊට පස්සේ පෙන්නන්නේ මොකක්ද කියලා තීරණය කරන්න:** බලලා තියාගත්තත් page එකට ආවේ 500 එකමයි (try කරලා බැලුවා), Workbox කරන්නෙත් ඒකම (ඒකේ source එක). Server එකේ අවුලක් නම් සාමාන්‍යයෙන් copy එක හොඳයි (general).
- **ඒත් හැම error එකකටම නෙවෙයි:** 404 කියන්නේ ඒක දැන් නැහැ කියලා, 401 කියන්නේ ආයෙත් sign in වෙන්න කියලා. පරණ copy එකකින් ඒක හැංගෙනවා (general).

**උදාහරණය**

_තියාගන්න, පෙන්නන්න කලින් බලන්න_

```
const res = await fetch(req);
if (res.status >= 500) {
  const copy = await c.match(req);
  return copy ?? res;
}
if (res.ok) {
  await c.put(req, res.clone());
}
return res;
```

_Words to know:_ 5xx error · _Message:_ An error

---

### 6. Fresh, or nearly? · අලුත්ද, අලුත් වගේද?

**Watch:** The shop has new deals (“new deals, just out”). The service worker asks the network, but the HTTP cache answers instead, with a copy it was told to keep for ten minutes (“mine’s still good”). Kai gets the old deals, and nothing looks wrong (“old deals, no warning”). Next time, the service worker asks for the answer to be checked (“check it first, please”). The HTTP cache asks the Shop server (“checking…”), and Kai gets the new ones (“new deals ✓”).

**බලන්න:** Shop එකේ අලුත් deals (“අලුත් deals ආවා”). Service worker network එකෙන් අහනවා, ඒත් උත්තර දෙන්නේ HTTP cache එක, විනාඩි දහයක් තියාගන්න කියපු copy එකකින් (“මගේ එක තාම හොඳයි”). Kai ට ලැබෙන්නේ පරණ deals, වැරැද්දක් පේන්නෙත් නැහැ (“පරණ deals, නොකියාම”). ඊළඟ පාර service worker කියනවා මුලින්ම අහලා බලන්න කියලා (“අහලා බලලා දෙන්න”). HTTP cache එක Shop server එකෙන් අහනවා (“අහලා බලනවා…”), Kai ට අලුත් ඒවා ලැබෙනවා (“අලුත් deals ✓”).

#### Beginner

**In simple words**

You send your helper for fresh bread. But there’s a little shelf by the front door, with a loaf from this morning. “That’ll do!” says your helper, and never goes out at all. You think it’s fresh from the shop, but it isn’t. So next time you say, “Ask the shop!”

**Like in real life**

Asking for today’s newspaper, and being handed one from the pile by the door.

**සරලව කිව්වොත්**

ඔයා helper ව අලුත් පාන් ගේන්න යවනවා. ඒත් ඉස්සරහ දොර ළඟ පොඩි රාක්කයක උදේ පාන් ගෙඩියක් තියෙනවා. “මේක ඇති!” කියලා helper කඩේට යන්නේම නැහැ. ඔයා හිතන්නේ ඒක කඩෙන් දැන්ම ගෙනාපු එකක් කියලා. ඉතින් ඊළඟ පාර කියන්න, “කඩෙන්ම අහලා එන්න!” කියලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අද පත්තරේ ඉල්ලුවම, දොර ළඟ තියෙන පරණ පත්තර ගොඩෙන් එකක් දෙන එක.

#### Advanced

**How it works**

- **A service worker’s fetch() goes through the HTTP cache** (web.dev). If that has a fresh copy, the server isn’t asked (MDN).
- **Nothing looks wrong.** With max-age=600, network-first gave the page version 1 while the server had version 2. The server was asked once in all (tried out).
- **Best: fix it at the server.** Send Cache-Control: no-cache with pages and changing data, so that every browser checks first (HTTP Cache-Control).
- **Or fix it in the worker.** fetch(req, { cache: "no-cache" }) gave version 2, for data and for whole pages (tried out).

**Example**

_Check first, in either place_

```
// at the server, for pages and data
Cache-Control: no-cache

// or in the service worker
const res = await fetch(req, {
  cache: "no-cache",
});
```

**මෙය වැඩ කරන හැටි**

- **Service worker කෙනෙක්ගේ fetch() යන්නේ HTTP cache එක හරහා:** ඒක web.dev කියනවා. එතන fresh copy එකක් තියෙනවා නම් server එකෙන් අහන්නේ නැහැ (MDN).
- **වැරැද්දක් පේන්නේ නැහැ:** max-age=600 එක්ක, server එකේ version 2 තියෙද්දි network-first page එකට දුන්නේ version 1. මුළු වෙලාවටම server එකෙන් ඇහුවේ එක පාරයි (try කරලා බැලුවා).
- **හොඳම විදිහ: server එකෙන් හදන්න:** pages එක්කයි වෙනස් වෙන data එක්කයි Cache-Control: no-cache යවන්න, එතකොට හැම browser එකක්ම මුලින් අහලා බලනවා (HTTP Cache-Control).
- **නැත්නම් worker එකෙන් හදන්න:** fetch(req, { cache: "no-cache" }) දැම්මම data වලටත් මුළු pages වලටත් version 2 ආවා (try කරලා බැලුවා).

**උදාහරණය**

_තැන් දෙකෙන් එකක, මුලින් අහලා බලන්න_

```
// at the server, for pages and data
Cache-Control: no-cache

// or in the service worker
const res = await fetch(req, {
  cache: "no-cache",
});
```

_Words to know:_ no-cache · _Message:_ The old deals, from the HTTP cache

---

## In a real app · ඇත්ත app එකක

### 7. Say how old it is · කොච්චර පරණද කියලා කියන්න

**Watch:** There’s no signal again (“can’t be reached ✗”). Kai gets the saved copy (“saved at 9:00”), and the page says so (“a copy, from 9:00”). Then the signal comes back (“back again ✓”). The page asks again by itself, and Kai’s up to date (“updated just now ✓”).

**බලන්න:** ආයෙත් signal නැහැ (“යන්න බැහැ ✗”). Kai ට ලැබෙන්නේ save කරපු copy එක (“9:00 ට තියාගත්තා”), page එක ඒක කියනවා (“copy එකක්, 9:00 එක”). ඊට පස්සේ signal එක එනවා (“ආපහු ආවා ✓”). Page එක ඉබේම ආයෙත් අහනවා, Kai ට දැන් අලුත්ම ඒවා (“දැන්ම update වුණා ✓”).

#### Beginner

**In simple words**

When you give somebody yesterday’s bread, tell them! “This is yesterday’s, the shop was shut.” Then they know why it’s a bit hard, and they won’t think that’s how fresh bread tastes. And when the shop opens again, go and get a new one.

**Like in real life**

Writing the date on the back of a photo.

**සරලව කිව්වොත්**

කාටහරි ඊයේ පාන් දෙනවා නම් ඒක කියන්න! “මේක ඊයේ එකක්, කඩේ වහලා තිබ්බා” කියලා. එතකොට ඒක ටිකක් තද ඇයි කියලා ඒ අය දන්නවා, අලුත් පාන් මෙහෙමයි කියලා හිතන්නෙත් නැහැ. ආයෙත් කඩේ ඇරියම අලුත් එකක් ගේන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Photo එකක පිටිපස්සේ දවස ලියලා තියන එක.

#### Advanced

**How it works**

- **The page isn’t told.** A copy is a 200 like any other (tried out), so Kai could trust a price that’s gone.
- **The date’s inside.** A copy keeps its headers, so the page can read the Date the server sent (tried out).
- **Refresh when the network’s back.** The online event says when (MDN). It isn’t always right, so have a “Try again” button too (general).
- **Looking is fine, buying isn’t.** Never place an order from a saved copy without checking with the server (general).

**Example**

_Read the date, and say so_

```
const res = await fetch("/api/deals");
const at = Date.parse(
  res.headers.get("Date")
);
if (Date.now() - at > 60_000) {
  showNotice("Saved copy", at);
}
addEventListener("online", reload);
```

**මෙය වැඩ කරන හැටි**

- **Page එකට කවුරුත් කියන්නේ නැහැ:** copy එකකුත් අනිත් ඒවා වගේම 200 එකක් (try කරලා බැලුවා), ඉතින් දැන් නැති price එකක් Kai විශ්වාස කරන්න පුළුවන්.
- **දවසයි වෙලාවයි ඇතුළෙම තියෙනවා:** copy එකක headers එහෙමම තියෙනවා, ඉතින් server එක යවපු Date එක page එකට කියවන්න පුළුවන් (try කරලා බැලුවා).
- **Network එක ආවම refresh කරන්න:** ඒක කියන්නේ online event එක (MDN). හැම වෙලේම හරි නැහැ, ඉතින් “Try again” button එකකුත් තියන්න (general).
- **බලන එක කමක් නැහැ, ගන්න එක එපා:** server එකෙන් අහන්නේ නැතුව, save කරපු copy එකකින් කවදාවත් order එකක් දාන්න එපා (general).

**උදාහරණය**

_Date එක කියවලා, ඒක කියන්න_

```
const res = await fetch("/api/deals");
const at = Date.parse(
  res.headers.get("Date")
);
if (Date.now() - at > 60_000) {
  showNotice("Saved copy", at);
}
addEventListener("online", reload);
```

_Words to know:_ Stale copy · _Message:_ The last deals, from the saved copy

---

### 8. Which requests? · මොන requests වලටද?

**Watch:** Kai’s page asks for three things. The deals change every day, so the Shop server’s asked first (“deals: ask here first”). The app’s code never changes under the same name, so it comes from the cache (“app.1a2b.js: from here”). And a payment goes straight to the Shop server, and nothing is kept (“payment: never kept”).

**බලන්න:** Kai ගේ page එක දේවල් තුනක් ඉල්ලනවා. Deals හැමදාම වෙනස් වෙනවා, ඉතින් මුලින්ම Shop server එකෙන් අහනවා (“deals: මුලින් මෙතනින්”). App එකේ code එක එකම නමින් කවදාවත් වෙනස් වෙන්නේ නැහැ, ඉතින් ඒක cache එකෙන් (“app.1a2b.js: මෙතනින්”). Payment එකක් කෙලින්ම Shop server එකට, මුකුත් තියාගන්නේ නැහැ (“payment: තියාගන්නේ නැහැ”).

#### Beginner

**In simple words**

Bread should be today’s, so go to the shop first. Sugar never goes off, so look in the cupboard first. And paying? That only works at the till. You can’t pay a cupboard!

**Like in real life**

Check the weather every morning, but don’t check every morning when your birthday is.

**සරලව කිව්වොත්**

පාන් අද ඒවා වෙන්න ඕනේ, ඉතින් මුලින්ම කඩේට යන්න. සීනි නරක් වෙන්නේ නැහැ, ඉතින් මුලින්ම cupboard එක බලන්න. සල්ලි ගෙවන එක? ඒක කරන්න පුළුවන් cashier ළඟ විතරයි. Cupboard එකකට සල්ලි ගෙවන්න බැහැනේ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැමදාම උදේට weather එක බලන්න, ඒත් උපන්දිනේ කවදාද කියලා හැමදාම බලන්න ඕනේ නැහැ.

#### Advanced

**How it works**

- **Network-first suits things that change,** and are still useful when a bit old: pages, and data such as articles and timelines (Offline Cookbook, web.dev).
- **Not files named by their content.** They can’t be out of date, so waiting gains nothing. They go cache-first (Cache-First Strategy).
- **Not things that are only true now:** sign-in, payments, or the last one in stock. Those go to the network only (general).
- **Is a little old always all right?** Then Stale-While-Revalidate gives the copy at once, and refreshes it behind the scenes.

**Example**

_A rule for each kind of request_

```
pages, deals        network first, 3 s
app.1a2b.js, fonts  cache first
avatars             stale, refreshed
sign-in, payments   network only
```

**මෙය වැඩ කරන හැටි**

- **Network-first හොඳ, වෙනස් වෙන දේවල් වලට:** ටිකක් පරණ වුණත් වැඩක් ගන්න පුළුවන් ඒවා: pages, articles සහ timelines වගේ data (Offline Cookbook, web.dev).
- **Content එකෙන් නම හැදෙන files වලට එපා:** ඒවා පරණ වෙන්නේ නැහැ, ඉතින් බලාගෙන ඉඳලා වැඩක් නැහැ. ඒවා cache-first (Cache-First Strategy).
- **මේ මොහොතේ විතරක් ඇත්ත වෙන දේවල් වලට එපා:** sign-in, payments, stock එකේ අන්තිම එක. ඒවා network එකට විතරයි (general).
- **ටිකක් පරණ වුණාට හැම වෙලේම කමක් නැද්ද?** එහෙනම් Stale-While-Revalidate copy එක එවෙලේම දීලා, පිටිපස්සෙන් අලුත් කරනවා.

**උදාහරණය**

_හැම request වර්ගයකටම rule එකක්_

```
pages, deals        network first, 3 s
app.1a2b.js, fonts  cache first
avatars             stale, refreshed
sign-in, payments   network only
```

_Words to know:_ Network only · _Message:_ Pay

---

## Scenarios

## Scenario: The page without its code · Code එක නැති page එක

Offline, the saved page is new, but the code it needs was never saved.

Offline වුණාම, save කරපු page එක අලුත්, ඒත් ඒකට ඕනේ code එක save කරලා නැහැ.

### 1. A new page, an old list · අලුත් page එකක්, පරණ list එකක්

**Watch:** The shop puts out a new version (“version 2 is out”). Kai opens it, and the page is kept (“page 2, kept”). The page needs new code, but only the old code was kept (“only has app.1a2b.js”). It’s fetched, so all’s well, but it isn’t kept (“app.7e4d.js: not kept”). Then the signal goes (“can’t be reached ✗”). Kai gets the new page, and no code to run it (“a page, but no code ✗”).

**බලන්න:** Shop එක අලුත් version එකක් දානවා (“version 2 ආවා”). Kai ඒක අරිනවා, page එක තියාගන්නවා (“page 2 තියාගත්තා”). Page එකට අලුත් code එකක් ඕනේ, ඒත් තියාගෙන තියෙන්නේ පරණ එක විතරයි (“app.1a2b.js විතරයි”). ඒක ගේනවා, ඉතින් දැනට අවුලක් නැහැ, ඒත් තියාගන්නේ නැහැ (“app.7e4d.js: තිබ්බේ නැහැ”). ඊට පස්සේ signal එක යනවා (“යන්න බැහැ ✗”). Kai ට අලුත් page එක ලැබෙනවා, ඒත් ඒක දුවවන්න code එකක් නැහැ (“page එකයි, code නැහැ ✗”).

#### Beginner

**In simple words**

You kept the new toy in the cupboard, but its new batteries are still at the shop. All you’ve got is the old batteries, and they don’t fit!

**Like in real life**

Getting a new lock, and keeping only the old key.

**සරලව කිව්වොත්**

අලුත් toy එක cupboard එකේ තිබ්බා, ඒත් ඒකේ අලුත් batteries තාම කඩේ. ඔයා ළඟ තියෙන්නේ පරණ batteries විතරයි, ඒවා හරියන්නේ නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දොරට අලුත් ඉබ්බෙක් දාලා, පරණ යතුර විතරක් තියාගන්න එක.

#### Advanced

**How it works**

- **Two cupboards, two rules.** Pages are kept as Kai opens them. Files are kept from a list, written when the worker was made.
- **It works online, and breaks offline.** Version 2 of a page opened fine. With the server off, it came without its script (tried out).
- **If the app is drawn by JavaScript,** that’s an empty page (general).

**Example**

_A list nobody updated_

```
// sw.js: nobody updated the list
const FILES = ["/app.1a2b.js"];

kept page:  needs app.7e4d.js
kept files: app.1a2b.js
offline:    no app.7e4d.js ✗
```

**මෙය වැඩ කරන හැටි**

- **Cupboards දෙකයි, rules දෙකයි:** pages තියාගන්නේ Kai අරින ගමන්. Files තියාගන්නේ worker හදද්දි ලියපු list එකකින්.
- **Online වැඩ, offline කැඩෙනවා:** page එකක version 2 හොඳට ඇරුණා. Server එක off කළාම ඒක ආවේ script එක නැතුව (try කරලා බැලුවා).
- **App එක අඳින්නේ JavaScript වලින් නම්:** ඒ කියන්නේ හිස් page එකක් (general).

**උදාහරණය**

_කවුරුත් update නොකරපු list එකක්_

```
// sw.js: nobody updated the list
const FILES = ["/app.1a2b.js"];

kept page:  needs app.7e4d.js
kept files: app.1a2b.js
offline:    no app.7e4d.js ✗
```

_Words to know:_ Precaching · _Message:_ The page, version 2

---

### 2. Keep them together · දෙකම එකට තියාගන්න

**Watch:** This time, the service worker keeps the code as it goes past (“app.7e4d.js: keep it”, “app.7e4d.js: kept ✓”). Then the signal goes (“can’t be reached ✗”). The page and its code are both there (“page and code ✓”).

**බලන්න:** මේ පාර service worker, code එක යන ගමන්ම තියාගන්නවා (“app.7e4d.js: තියාගන්න”, “app.7e4d.js: තිබ්බා ✓”). ඊට පස්සේ signal එක යනවා (“යන්න බැහැ ✗”). Page එකයි ඒකේ code එකයි දෙකම තියෙනවා (“page එකයි code එකයි ✓”).

#### Beginner

**In simple words**

When you get the new toy, put its batteries in the cupboard too. Then it doesn’t matter if the shop’s shut!

**Like in real life**

Keeping the charger in the same bag as the camera.

**සරලව කිව්වොත්**

අලුත් toy එක ගත්තම, ඒකේ batteries ත් cupboard එකේම තියන්න. එතකොට කඩේ වහලා තිබ්බත් කමක් නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Camera එකයි charger එකයි එකම bag එකේ දාන එක.

#### Advanced

**How it works**

- **Keep files as they’re used.** Cache-first for the app’s files also saves the ones Kai has just needed.
- **Or let a tool write the list.** Workbox’s precaching builds it when the app is built, so a new version brings its own files (Workbox docs).
- **Don’t delete the old files too soon:** a kept page may still need them (general).
- **Then test it:** deploy, open it once, go offline, and reload.

**Example**

_Keep each file as it’s used_

```
const hit = await caches.match(req);
if (hit) return hit;
const res = await fetch(req);
if (res.ok) {
  await files.put(req, res.clone());
}
return res;
```

**මෙය වැඩ කරන හැටි**

- **Files පාවිච්චි වෙන ගමන් තියාගන්න:** app එකේ files වලට cache-first දැම්මම, Kai ට දැන්ම ඕනේ වුණ ඒවත් save වෙනවා.
- **නැත්නම් tool එකකට list එක ලියන්න දෙන්න:** app එක build කරද්දි Workbox එකේ precaching ඒක හදනවා, ඉතින් අලුත් version එකක් ඒකේම files අරගෙන එනවා (Workbox docs).
- **පරණ files ඉක්මන් වෙලා delete කරන්න එපා:** තියාගත්තු page එකකට තාම ඒවා ඕනේ වෙන්න පුළුවන් (general).
- **ඊට පස්සේ test කරන්න:** deploy කරලා, එක පාරක් අරින්න, offline ගිහින් reload කරන්න.

**උදාහරණය**

_පාවිච්චි වෙන හැම file එකක්ම තියාගන්න_

```
const hit = await caches.match(req);
if (hit) return hit;
const res = await fetch(req);
if (res.ok) {
  await files.put(req, res.clone());
}
return res;
```

_Words to know:_ Runtime caching, Precaching · _Message:_ Keep a copy of the new code

---

## Scenario: Someone else’s orders · වෙන කෙනෙක්ගේ orders

Kai signs out, and Kai’s saved orders turn up for Mia.

Kai sign out වෙනවා, ඒත් save කරපු Kai ගේ orders Mia ට පේනවා.

### 1. Kai signs out, Mia sits down · Kai sign out වෙනවා, Mia එනවා

**Watch:** Kai looks at their orders, and a copy is kept (“Kai’s orders, kept”). Kai signs out (“Kai signs out”), and lends Mia the laptop. There’s no signal (“can’t be reached ✗”). Mia opens the orders page, and the copy steps in (“Mia sees Kai’s orders ✗”).

**බලන්න:** Kai තමන්ගේ orders බලනවා, copy එකක් තියාගන්නවා (“Kai ගේ orders තිබ්බා”). Kai sign out වෙලා (“Kai sign out වෙනවා”), laptop එක Mia ට දෙනවා. Signal නැහැ (“යන්න බැහැ ✗”). Mia orders page එක අරිනවා, copy එක ඉස්සරහට එනවා (“Mia ට Kai ගේ orders ✗”).

#### Beginner

**In simple words**

Kai put a private letter in the cupboard, and went home. Then Mia came to stay, looked in the cupboard for some bread, and found Kai’s letter!

**Like in real life**

Leaving your letters in a hotel room drawer.

**සරලව කිව්වොත්**

Kai පෞද්ගලික ලියුමක් cupboard එකේ තියලා ගෙදර ගියා. ඊට පස්සේ ආපු Mia, පාන් හොයන්න cupboard එක ඇරියම, හම්බුණේ Kai ගේ ලියුම!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Hotel room එකක ලාච්චුවේ ඔයාගේ ලියුම් දාලා එන එක.

#### Advanced

**How it works**

- **The address is the same.** It’s /orders for both of them, and a copy is found by its address, not by who’s asking.
- **private, no-store didn’t stop it** (tried out), because Cache Storage ignores HTTP’s rules (MDN).
- **Signing out doesn’t clear it:** the cookie goes, but the copy stays (general).
- **It’s easy to miss in testing:** it only shows when the copy steps in (general).

**Example**

_Eleven minutes_

```
9:00  Kai opens /orders   copy kept
9:05  Kai signs out       copy stays
9:10  the signal goes
9:11  Mia opens /orders   Kai’s copy
```

**මෙය වැඩ කරන හැටි**

- **Address එක එකයි:** දෙන්නටම ඒක /orders. Copy එකක් හොයන්නේ address එකෙන්, ඉල්ලන්නේ කවුද කියන එකෙන් නෙවෙයි.
- **private, no-store දැම්මත් නැවතුණේ නැහැ:** ඒක try කරලා බැලුවා. Cache Storage, HTTP rules ගණන් ගන්නේ නැහැනේ (MDN).
- **Sign out වුණාට clear වෙන්නේ නැහැ:** cookie එක යනවා, ඒත් copy එක ඉතුරු වෙනවා (general).
- **Test කරද්දි මගහැරෙන්න ලේසියි:** පේන්නේ copy එක ඉස්සරහට එන වෙලාවට විතරයි (general).

**උදාහරණය**

_විනාඩි එකොළහයි_

```
9:00  Kai opens /orders   copy kept
9:05  Kai signs out       copy stays
9:10  the signal goes
9:11  Mia opens /orders   Kai’s copy
```

_Words to know:_ Cache key · _Message:_ Kai’s orders

---

### 2. Clear up at the door · යන්න කලින් අස් කරන්න

**Watch:** This time, signing out empties the cupboard first (“Kai signs out”, “clear private copies”, “Kai’s orders: gone ✓”). The signal goes (“can’t be reached ✗”), and Mia opens the orders page. There’s nothing to find, so Mia gets the offline page (“offline.html: HIT”, “a polite sorry ✓”).

**බලන්න:** මේ පාර sign out වෙද්දි මුලින්ම cupboard එක අස් කරනවා (“Kai sign out වෙනවා”, “පෞද්ගලික copies අයින්”, “Kai ගේ orders නැහැ ✓”). Signal එක යනවා (“යන්න බැහැ ✗”), Mia orders page එක අරිනවා. හම්බෙන්න දෙයක් නැහැ, ඉතින් Mia ට ලැබෙන්නේ offline page එක (“offline.html: HIT”, “සමාවෙන්න page එක ✓”).

#### Beginner

**In simple words**

Before you go home, take your letters out of the cupboard. Better still, never put them in there!

**Like in real life**

Checking the drawers before you leave a hotel.

**සරලව කිව්වොත්**

ගෙදර යන්න කලින් ඔයාගේ ලියුම් cupboard එකෙන් ගන්න. ඊටත් වඩා හොඳයි, මුලින්ම ඒවා එතන තියන්නේ නැතුව ඉන්න!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Hotel එකකින් එන්න කලින් ලාච්චු ඇරලා බලන එක.

#### Advanced

**How it works**

- **Best: don’t keep private answers.** Leave /orders to the network only.
- **Or give them a cache of their own,** and delete it at sign-out. Do it in the page first, because it works even when the server can’t be reached.
- **The server can help:** Clear-Site-Data: "storage" emptied every cache, but "cache" left the copy where it was (tried out).
- **Signing out has more to clear:** see Session and Cookie Authentication.

**Example**

_Delete first, then sign out_

```
async function signOut() {
  await caches.delete("private");
  await fetch("/logout", {
    method: "POST",
  });
}
```

**මෙය වැඩ කරන හැටි**

- **හොඳම විදිහ: පෞද්ගලික උත්තර තියාගන්න එපා:** /orders වගේ ඒවා network එකට විතරක් දෙන්න.
- **නැත්නම් ඒවාට වෙනම cache එකක් දෙන්න:** sign out වෙද්දි ඒක delete කරන්න. ඒක මුලින්ම page එකෙන් කරන්න, මොකද server එකට යන්න බැරි වෙලාවෙත් ඒක වැඩ.
- **Server එකටත් උදව් කරන්න පුළුවන්:** Clear-Site-Data: "storage" දැම්මම හැම cache එකක්ම හිස් වුණා, ඒත් "cache" දැම්මම copy එක එහෙමම තිබ්බා (try කරලා බැලුවා).
- **Sign out වෙද්දි අස් කරන්න තව දේවල් තියෙනවා:** Session and Cookie Authentication එක බලන්න.

**උදාහරණය**

_මුලින් delete, ඊට පස්සේ sign out_

```
async function signOut() {
  await caches.delete("private");
  await fetch("/logout", {
    method: "POST",
  });
}
```

_Words to know:_ Network only · _Message:_ Delete the copy of Kai’s orders

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                                                                                         | සිංහල                                                                                                                                                  |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web page                                                                                                                                                        | Web page                                                                                                                                              |
| Simple summary    | Kai at home, who’d like some fresh bread.                                                                                                                       | ගෙදර ඉන්න, අලුත් පාන් ඕනේ Kai.                                                                                                                            |
| Like in real life | Like someone at the breakfast table, asking what there is today.                                                                                                | උදේ කෑම මේසේ ඉඳන්, අද මොනවද තියෙන්නේ කියලා අහන කෙනෙක් වගේ.                                                                                                 |
| What it does      | Asks for pages, files and data; Says when something is yesterday’s                                                                                              | Pages, files සහ data ඉල්ලනවා; ඊයේ එකක් නම් ඒක කියනවා                                                                                                      |
| Talks to          | Service worker                                                                                                                                                  | Service worker                                                                                                                                        |
| Technical summary | The shop’s site, open in Kai’s browser. Its requests go to the service worker first, and it isn’t told whether an answer came from the network or from a copy.  | Kai ගේ browser එකේ ඇරලා තියෙන shop එකේ site එක. ඒකේ requests මුලින්ම යන්නේ service worker ට, උත්තරයක් ආවේ network එකෙන්ද copy එකකින්ද කියලා ඒකට කවුරුත් කියන්නේ නැහැ. |
| How it works      | Every request the page makes becomes a fetch event in the service worker that controls it. To find out how old an answer is, the page can read its Date header. | Page එක කරන හැම request එකක්ම ඒක control කරන service worker ට fetch event එකක් වෙනවා. උත්තරයක් කොච්චර පරණද කියලා බලන්න, page එකට Date header එක කියවන්න පුළුවන්.  |
| Responsibilities  | Ask for what it needs; Say when it’s showing a saved copy                                                                                                       | ඕනේ දේවල් ඉල්ලන්න; Save කරපු copy එකක් පෙන්නනවා නම් ඒක කියන්න                                                                                                  |
| Inputs            | Answers from the service worker                                                                                                                                 | Service worker ගෙන් එන උත්තර                                                                                                                            |
| Outputs           | Requests                                                                                                                                                        | Requests                                                                                                                                              |
| Examples          | today’s deals ✓; a copy, from 9:00                                                                                                                              | අද deals ✓; copy එකක්, 9:00 එක                                                                                                                         |
| Advantages        | Still shows something when the network’s gone                                                                                                                   | Network එක නැති වෙලාවටත් මොනවා හරි පෙන්නනවා                                                                                                               |
| Limitations       | Can show an old copy, and not know it                                                                                                                           | පරණ copy එකක් පෙන්නලා, ඒක දන්නේ නැති වෙන්න පුළුවන්                                                                                                            |
| Technologies      | Any modern browser                                                                                                                                              |                                                                                                                                                       |

### Service worker (worker)

|                   | English                                                                                                                                                                              | සිංහල                                                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Proxy in the browser                                                                                                                                                                 | Browser එකේ proxy එක                                                                                                                                          |
| Simple summary    | The helper at home, who goes to the shop first and only then looks in the cupboard.                                                                                                  | මුලින්ම කඩේට ගිහින්, ඊට පස්සේ විතරක් cupboard එක බලන, ගෙදර ඉන්න helper.                                                                                                 |
| Like in real life | Like someone who fetches fresh bread every day, and keeps a spare loaf.                                                                                                              | හැමදාම අලුත් පාන් ගෙනල්ලා, ගෙඩියක් වැඩිපුරත් තියාගන්න කෙනෙක් වගේ.                                                                                                         |
| What it does      | Goes to the shop first; Puts a spare in the cupboard; Comes home if the queue’s too long                                                                                             | මුලින්ම කඩේට යනවා; වැඩිපුර එකක් cupboard එකේ තියනවා; පෝලිම දිග වැඩි නම් ගෙදර එනවා                                                                                        |
| Talks to          | Kai’s page; shop-pages; shop-files; HTTP cache                                                                                                                                       | Kai’s page; shop-pages; shop-files; HTTP cache                                                                                                                |
| Technical summary | A script the browser runs between the page and the network. It asks the network first, decides when to stop waiting, and answers from a copy when it has to.                         | Page එකටයි network එකටයි මැද browser එක දුවවන script එකක්. මුලින්ම network එකෙන් අහනවා, බලාගෙන ඉන්න එක නවත්තන්නේ කවද්ද කියලා තීරණය කරනවා, බැරිම වුණොත් copy එකකින් උත්තර දෙනවා.   |
| How it works      | It listens for fetch events and answers them with respondWith(). For network-first, it tries the network with a time limit, keeps good answers, and falls back to the last one kept. | Fetch events අහගෙන ඉඳලා respondWith() එකෙන් උත්තර දෙනවා. Network-first වලදී, කාල සීමාවක් එක්ක network එකෙන් අහලා, හොඳ උත්තර තියාගන්නවා, බැරි වුණොත් අන්තිමට තියාගත්තු එක දෙනවා. |
| Responsibilities  | Ask the network first, with a time limit; Keep only good answers; Choose what to show when there’s no answer                                                                         | කාල සීමාවක් එක්ක, මුලින්ම network එකෙන් අහන්න; හොඳ උත්තර විතරක් තියාගන්න; උත්තරයක් නැති වෙලාවට පෙන්නන්නේ මොකක්ද කියලා තෝරන්න                                                       |
| Inputs            | Requests from the page; Answers from the network and the caches                                                                                                                      | Page එකෙන් එන requests; Network එකෙනුයි caches වලිනුයි එන උත්තර                                                                                                      |
| Outputs           | Answers to the page; Copies for the caches                                                                                                                                           | Page එකට උත්තර; Caches වලට copies                                                                                                                              |
| Examples          | network first; 500: use the copy                                                                                                                                                     | network first; 500: copy එක දෙන්න                                                                                                                              |
| Advantages        | Up to date online, and it still works offline                                                                                                                                        | Online නම් අලුත්ම එක, offline ත් වැඩ                                                                                                                              |
| Limitations       | Only as fast as the network, unless it’s given a time limit                                                                                                                          | කාල සීමාවක් දුන්නේ නැත්නම්, network එකේ වේගෙන් තමයි යන්නේ                                                                                                              |
| Technologies      | Service Worker API, Workbox                                                                                                                                                          |                                                                                                                                                               |

### shop-pages (pages)

|                   | English                                                                                                                                                                          | සිංහල                                                                                                                                                                      |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Cache in Cache Storage                                                                                                                                                           | Cache Storage එකේ cache එකක්                                                                                                                                               |
| Simple summary    | The bread cupboard. Yesterday’s loaf is in there, in case the shop’s shut.                                                                                                       | පාන් තියෙන cupboard එක. කඩේ වහලා තිබ්බොත් කියලා ඊයේ ගෙඩිය තියෙන්නේ මෙතන.                                                                                                           |
| Like in real life | Like a bread bin that always holds the last loaf you bought.                                                                                                                     | අන්තිමට ගත්තු පාන් ගෙඩිය හැම වෙලේම තියෙන පාන් පෙට්ටියක් වගේ.                                                                                                                         |
| What it does      | Keeps the last good answer; Steps in when the shop can’t help                                                                                                                    | අන්තිම හොඳ උත්තරය තියාගන්නවා; කඩෙන් බැරි වුණාම ඉස්සරහට එනවා                                                                                                                        |
| Talks to          | Service worker                                                                                                                                                                   | Service worker                                                                                                                                                            |
| Technical summary | A cache in the browser’s Cache Storage. It holds the last good answer for each page and piece of data Kai has opened.                                                            | Browser එකේ Cache Storage එකේ cache එකක්. Kai ඇරපු හැම page එකකම, data එකකම අන්තිම හොඳ උත්තරය මෙතන තියෙනවා.                                                                     |
| How it works      | After each good answer, the service worker puts a copy here under the request’s URL, over the one before. It’s only read when the network fails, is too slow, or sends an error. | හැම හොඳ උත්තරයකට පස්සෙම, service worker ඒකේ copy එකක් request එකේ URL එකෙන්, කලින් එක උඩින් මෙතන දානවා. මේක කියවන්නේ network එක fail වුණොත්, හෙමින් වැඩි නම්, නැත්නම් error එකක් එව්වොත් විතරයි. |
| Responsibilities  | Hold the newest copy Kai has seen; Give it back by URL                                                                                                                           | Kai දැකපු අලුත්ම copy එක තියාගන්න; URL එකෙන් ඒක ආපහු දෙන්න                                                                                                                        |
| Inputs            | put() and delete() from the service worker                                                                                                                                       | Service worker ගෙන් එන put() සහ delete()                                                                                                                                   |
| Outputs           | A response, or undefined (a miss)                                                                                                                                                | Response එකක්, නැත්නම් undefined (miss එකක්)                                                                                                                                  |
| Examples          | /deals: HIT; good copy, untouched ✓                                                                                                                                              | /deals: HIT; හොඳ copy එක එහෙමම ✓                                                                                                                                          |
| Advantages        | Something to show when there’s no network                                                                                                                                        | Network එකක් නැති වෙලාවට පෙන්නන්න දෙයක්                                                                                                                                        |
| Limitations       | Has only what was opened before; Ignores Cache-Control, so private answers stay until they’re deleted                                                                            | තියෙන්නේ කලින් ඇරපු දේවල් විතරයි; Cache-Control ගණන් ගන්නේ නැහැ, ඉතින් පෞද්ගලික උත්තර delete කරනකම් ඉන්නවා                                                                                 |
| Technologies      | Cache Storage (the Cache API)                                                                                                                                                    |                                                                                                                                                                           |

### shop-files (files)

|                   | English                                                                                                                                                             | සිංහල                                                                                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Cache in Cache Storage                                                                                                                                              | Cache Storage එකේ cache එකක්                                                                                                                          |
| Simple summary    | The other cupboard, for things that never go off, like sugar.                                                                                                       | සීනි වගේ, කවදාවත් නරක් නොවෙන දේවල් තියෙන අනිත් cupboard එක.                                                                                                  |
| Like in real life | Like a shelf of tins that you fill once.                                                                                                                            | එක පාරක් පුරවලා තියන, tin කෑම රාක්කයක් වගේ.                                                                                                               |
| What it does      | Keeps the app’s own files; Keeps a page that says sorry                                                                                                             | App එකේම files තියාගන්නවා; සමාවෙන්න කියන page එක තියාගන්නවා                                                                                                |
| Talks to          | Service worker                                                                                                                                                      | Service worker                                                                                                                                       |
| Technical summary | A second cache in Cache Storage. It holds the app’s own files and the offline page, saved in advance and used cache-first.                                          | Cache Storage එකේ දෙවෙනි cache එකක්. App එකේම files සහ offline page එක මෙතන, කලින්ම save කරලා cache-first විදිහට පාවිච්චි කරනවා.                              |
| How it works      | The service worker fills it from a list while it installs. The files’ names include a hash of their content, so a copy can’t be out of date (Cache-First Strategy). | Service worker install වෙන ගමන් list එකකින් මේක පුරවනවා. Files වල නම් වල content එකේ hash එකක් තියෙනවා, ඉතින් copy එකක් පරණ වෙන්නේ නැහැ (Cache-First Strategy). |
| Responsibilities  | Hold the app’s files; Hold the offline page                                                                                                                         | App එකේ files තියාගන්න; Offline page එක තියාගන්න                                                                                                         |
| Inputs            | addAll() and put() from the service worker                                                                                                                          | Service worker ගෙන් එන addAll() සහ put()                                                                                                              |
| Outputs           | A response, or undefined (a miss)                                                                                                                                   | Response එකක්, නැත්නම් undefined (miss එකක්)                                                                                                             |
| Examples          | offline.html: HIT; app.1a2b.js: 1 ms                                                                                                                                | offline.html: HIT; app.1a2b.js: 1 ms                                                                                                                 |
| Advantages        | Answers in a millisecond or two, with no network                                                                                                                    | Network එකක් නැතුව, millisecond එකකින් දෙකකින් උත්තර                                                                                                        |
| Limitations       | A list nobody updates leaves new pages without their code                                                                                                           | කවුරුත් update නොකරන list එකක් නිසා, අලුත් pages වල code එක නැති වෙනවා                                                                                       |
| Technologies      | Cache Storage (the Cache API)                                                                                                                                       |                                                                                                                                                      |

### HTTP cache (http)

|                   | English                                                                                                                                                   | සිංහල                                                                                                                                           |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | The browser’s own cache                                                                                                                                   | Browser එකේම cache එක                                                                                                                          |
| Simple summary    | A little shelf by the front door. The helper passes it on the way to the shop.                                                                            | ඉස්සරහ දොර ළඟ තියෙන පොඩි රාක්කයක්. කඩේට යන ගමන් helper ඒක පහු කරගෙන යනවා.                                                                             |
| Like in real life | Like a shelf where this morning’s bread might still be lying.                                                                                             | උදේ පාන් තාම තියෙන්න පුළුවන් රාක්කයක් වගේ.                                                                                                             |
| What it does      | Keeps things for as long as it was told to                                                                                                                | කියපු කල් දේවල් තියාගන්නවා                                                                                                                           |
| Talks to          | Service worker; Shop server                                                                                                                               | Service worker; Shop server                                                                                                                    |
| Technical summary | The browser’s own cache, which follows Cache-Control. The service worker’s requests go through it, so it can answer before the server’s asked.            | Cache-Control කියන විදිහට වැඩ කරන, browser එකේම cache එක. Service worker ගේ requests මේක හරහා යනවා, ඉතින් server එකෙන් අහන්න කලින් මේකට උත්තර දෙන්න පුළුවන්. |
| How it works      | A response that’s still fresh is given back without asking the server. With no-cache, from the server or in the request, it checks with the server first. | තාම fresh response එකක් server එකෙන් අහන්නේ නැතුවම දෙනවා. Server එකෙන් හෝ request එකෙන් no-cache ආවොත්, මුලින්ම server එකෙන් අහලා බලනවා.                  |
| Responsibilities  | Follow Cache-Control; Answer what’s still fresh                                                                                                           | Cache-Control කියන දේ කරන්න; තාම fresh දේවල් වලින් උත්තර දෙන්න                                                                                        |
| Inputs            | Requests, and the server’s headers                                                                                                                        | Requests, server එකේ headers                                                                                                                   |
| Outputs           | Fresh copies, or a request to the server                                                                                                                  | Fresh copies, නැත්නම් server එකට request එකක්                                                                                                     |
| Examples          | mine’s still good; checking…                                                                                                                              | මගේ එක තාම හොඳයි; අහලා බලනවා…                                                                                                                   |
| Advantages        | Saves trips to the server, with no code                                                                                                                   | Code නැතුව, server එකට යන ගමන් ඉතුරු කරනවා                                                                                                         |
| Limitations       | Can make network-first give an old answer, with no warning                                                                                                | Network-first වලට, නොකියාම පරණ උත්තරයක් දෙන්න පුළුවන්                                                                                                 |
| Technologies      | Built into every browser                                                                                                                                  |                                                                                                                                                |

### Shop server (server)

|                   | English                                                                                                                                | සිංහල                                                                                                                                     |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server                                                                                                                             | Web server                                                                                                                               |
| Simple summary    | The shop, which always has the freshest bread.                                                                                         | අලුත්ම පාන් හැම වෙලේම තියෙන කඩේ.                                                                                                             |
| Like in real life | Like a bakery that’s a walk away, sometimes busy, and sometimes shut.                                                                  | ඇවිදන් යන්න ඕනේ, සමහර වෙලාවට සෙනඟ වැඩි, සමහර වෙලාවට වහලා තියෙන bakery එකක් වගේ.                                                                |
| What it does      | Has today’s bread                                                                                                                      | අද පාන් තියෙන්නේ මෙතන                                                                                                                       |
| Talks to          | HTTP cache                                                                                                                             | HTTP cache                                                                                                                               |
| Technical summary | Where the newest answers come from. With network-first, it’s asked every time.                                                         | අලුත්ම උත්තර එන තැන. Network-first එක්ක, හැම පාරම මෙතනින් අහනවා.                                                                               |
| How it works      | It answers each request with the newest page or data. Its Cache-Control header decides whether the HTTP cache may answer in its place. | හැම request එකකටම අලුත්ම page එක, නැත්නම් data දෙනවා. මේක වෙනුවට HTTP cache එකට උත්තර දෙන්න පුළුවන්ද කියලා තීරණය කරන්නේ මේකේ Cache-Control header එක. |
| Responsibilities  | Give the newest answer; Send no-cache with what changes                                                                                | අලුත්ම උත්තරය දෙන්න; වෙනස් වෙන දේවල් එක්ක no-cache යවන්න                                                                                         |
| Inputs            | Every network-first request                                                                                                            | හැම network-first request එකක්ම                                                                                                           |
| Outputs           | Pages, data and, now and then, errors                                                                                                  | Pages, data, ඉඳලා හිටලා errors                                                                                                            |
| Examples          | asked every time; 500: something broke                                                                                                 | හැම පාරම ඇහුවා; 500: කැඩිලා                                                                                                                |
| Advantages        | Everyone online sees a change straight away                                                                                            | Online ඉන්න හැමෝටම වෙනසක් එවෙලේම පේනවා                                                                                                     |
| Limitations       | Gets no fewer requests, unlike with cache-first                                                                                        | Cache-first වගේ නෙවෙයි, requests අඩු වෙන්නේ නැහැ                                                                                            |
| Technologies      | Any web server or API                                                                                                                  |                                                                                                                                          |

## Words to know

| Term               | English                                                                                      | සිංහල                                                                       |
| ------------------ | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Network-first      | Asking the network for an answer, and using a saved copy only if that doesn’t work.          | මුලින්ම network එකෙන් අහලා, ඒක බැරි වුණොත් විතරක් save කරපු copy එකක් දෙන එක.         |
| Fallback           | What you show when there’s no real answer, such as an offline page.                          | ඇත්ත උත්තරයක් නැති වුණාම, ඒ වෙනුවට පෙන්නන දේ. Offline page එකක් වගේ.               |
| Navigation preload | A browser feature that sends a page’s request while the service worker is still starting up. | Service worker ඇහැරෙන ගමන්ම page එකක request එක යවන browser feature එකක්.    |
| Lie-fi             | A connection that looks fine, but lets hardly anything through.                              | හොඳයි වගේ පේන, ඒත් මුකුත් යන්නේ නැති තරම් connection එකක්.                          |
| Timeout            | The longest you’ll wait for something before you stop waiting.                               | බලාගෙන ඉන්න එක නවත්තන්න කලින්, දෙයක් එනකම් ඉන්න උපරිම කාලය.                         |
| 5xx error          | An answer such as 500 or 503, which says that the server couldn’t do what was asked.         | ඉල්ලපු දේ කරන්න server එකට බැරි වුණා කියලා කියන, 500, 503 වගේ උත්තරයක්.             |
| no-cache           | A rule that lets a copy be kept, but says to check with the server before using it.          | Copy එකක් තියාගන්න දෙන, ඒත් පාවිච්චි කරන්න කලින් server එකෙන් අහලා බලන්න කියන rule එකක්. |
| Stale copy         | A saved answer that may have changed on the server since.                                    | තියාගත්තට පස්සේ server එකේ වෙනස් වුණා වෙන්න පුළුවන් උත්තරයක්.                         |
| Network only       | Always asking the network, and never keeping or using a copy.                                | හැම වෙලේම network එකෙන් අහන, copy එකක් තියාගන්නෙත් පාවිච්චි කරන්නෙත් නැති එක.         |
| Precaching         | Fetching and keeping files in advance, before anyone asks for them.                          | කවුරුත් ඉල්ලන්න කලින්ම files ගෙනල්ලා තියාගන්න එක.                                    |
| Runtime caching    | Keeping copies of files as they’re used.                                                     | Files පාවිච්චි වෙන ගමන් ඒවායේ copies තියාගන්න එක.                                |
| Cache key          | What a copy is found by. In Cache Storage, it’s mostly the URL.                              | Copy එකක් හොයාගන්න පාවිච්චි කරන දේ. Cache Storage එකේ ඒක ගොඩක් වෙලාවට URL එක.    |

## Message captions

| Message         | English                                        | සිංහල                                      |
| --------------- | ---------------------------------------------- | ----------------------------------------- |
| get-deals       | Get the deals                                  | Deals දෙන්න                                |
| get-deals-check | Get the deals, but check with the server first | Deals දෙන්න, ඒත් මුලින්ම server එකෙන් අහලා බලන්න |
| get-returns     | Get the returns page                           | Returns page එක දෙන්න                      |
| get-app         | Get the app’s code                             | App එකේ code එක දෙන්න                      |
| get-app-new     | Get the app’s new code                         | App එකේ අලුත් code එක දෙන්න                  |
| get-orders      | Get my orders                                  | මගේ orders දෙන්න                           |
| post-pay        | Pay                                            | සල්ලි ගෙවන්න                                 |
| post-logout     | Sign out                                       | Sign out                                  |
| ok-deals        | Today’s deals                                  | අද deals                                  |
| ok-deals-new    | The newest deals                               | අලුත්ම deals                                |
| ok-deals-copy   | The last deals, from the saved copy            | Save කරපු copy එකෙන්, අන්තිමට ගත්තු deals       |
| ok-deals-old    | The old deals, from the HTTP cache             | HTTP cache එකෙන්, පරණ deals                |
| ok-offline      | The offline page                               | Offline page එක                           |
| ok-app          | The app’s code                                 | App එකේ code එක                           |
| ok-app-new      | The app’s code, version 2                      | App එකේ code එක, version 2                |
| ok-page-new     | The page, version 2                            | Page එක, version 2                        |
| ok-orders       | Kai’s orders                                   | Kai ගේ orders                             |
| ok-pay          | Paid                                           | ගෙව්වා                                     |
| ok-logout       | Signed out                                     | Sign out වුණා                              |
| err-500         | An error                                       | Error එකක්                                 |
| failed          | The network can’t be reached                   | Network එකට යන්න බැහැ                      |
| match-deals     | Is there a copy of the deals?                  | Deals වල copy එකක් තියෙනවද?                 |
| match-returns   | Is there a copy of the returns page?           | Returns page එකේ copy එකක් තියෙනවද?         |
| match-offline   | Get the offline page                           | Offline page එක ගන්න                       |
| match-app       | Is the app’s code in the cache?                | App එකේ code එක cache එකේ තියෙනවද?         |
| match-app-new   | Is version 2’s code in the cache?              | Version 2 එකේ code එක cache එකේ තියෙනවද?   |
| match-orders    | Is there a copy of the orders?                 | Orders වල copy එකක් තියෙනවද?                |
| hit             | Yes, here it is (HIT)                          | ඔව්, මෙන්න (HIT)                            |
| hit-deals       | Yes, the last deals (HIT)                      | ඔව්, අන්තිමට ගත්තු deals (HIT)                 |
| hit-orders      | Yes, Kai’s orders (HIT)                        | ඔව්, Kai ගේ orders (HIT)                   |
| none            | No, it isn’t here (MISS)                       | නැහැ, මෙතන නැහැ (MISS)                    |
| put-deals       | Keep a copy of the deals                       | Deals වල copy එකක් තියාගන්න                  |
| put-500         | Keep a copy of the error, by mistake           | වැරදිලා error එකේ copy එකක් තියාගන්න          |
| put-page-new    | Keep a copy of the new page                    | අලුත් page එකේ copy එකක් තියාගන්න              |
| put-app-new     | Keep a copy of the new code                    | අලුත් code එකේ copy එකක් තියාගන්න              |
| put-orders      | Keep a copy of Kai’s orders                    | Kai ගේ orders වල copy එකක් තියාගන්න          |
| delete-orders   | Delete the copy of Kai’s orders                | Kai ගේ orders වල copy එක delete කරන්න      |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge         | English                 | සිංහල                   |
| ------------- | ----------------------- | ---------------------- |
| needs-deals   | needs today’s deals     | අද deals ඕනේ           |
| network-first | network first           | network first          |
| here-deals    | here are today’s deals  | මෙන්න අද deals          |
| copy-kept     | copy kept, just in case | copy එකකුත් තියාගත්තා      |
| got-deals     | today’s deals ✓         | අද deals ✓             |
| unreachable   | can’t be reached ✗      | යන්න බැහැ ✗             |
| deals-hit     | /deals: HIT             | /deals: HIT            |
| saved         | the last deals, saved ✓ | අන්තිමට ගත්තු deals ✓      |
| returns-miss  | /returns: MISS          | /returns: MISS         |
| offline-hit   | offline.html: HIT       | offline.html: HIT      |
| sorry         | a polite sorry ✓        | සමාවෙන්න page එක ✓      |
| asked-every   | asked every time        | හැම පාරම ඇහුවා          |
| unused        | a copy, not used        | copy එක නිකම් තියෙනවා     |
| wait-300      | 300 ms, every time      | හැම පාරම 300 ms        |
| app-quick     | app.1a2b.js: 1 ms       | app.1a2b.js: 1 ms      |
| no-answer     | no answer yet…          | තාම උත්තර නැහැ…         |
| waiting       | waiting, and waiting…   | බලාගෙනම ඉන්නවා…         |
| limit         | 3 seconds, then give up | තත්පර 3යි, එච්චරයි         |
| late-kept     | late, but kept ✓        | පරක්කුයි, ඒත් තිබ්බා ✓       |
| broke         | 500: something broke    | 500: කැඩිලා             |
| copy-lost     | good copy lost ✗        | හොඳ copy එක නැති වුණා ✗  |
| error-page    | an error page ✗         | error page එකක් ✗       |
| use-copy      | 500: use the copy       | 500: copy එක දෙන්න      |
| untouched     | good copy, untouched ✓  | හොඳ copy එක එහෙමම ✓    |
| new-out       | new deals, just out     | අලුත් deals ආවා          |
| still-good    | mine’s still good       | මගේ එක තාම හොඳයි        |
| old-deals     | old deals, no warning   | පරණ deals, නොකියාම      |
| check-first   | check it first, please  | අහලා බලලා දෙන්න         |
| checking      | checking…               | අහලා බලනවා…            |
| new-deals     | new deals ✓             | අලුත් deals ✓            |
| saved-nine    | saved at 9:00           | 9:00 ට තියාගත්තා         |
| from-nine     | a copy, from 9:00       | copy එකක්, 9:00 එක      |
| back          | back again ✓            | ආපහු ආවා ✓              |
| updated       | updated just now ✓      | දැන්ම update වුණා ✓      |
| deals-here    | deals: ask here first   | deals: මුලින් මෙතනින්       |
| app-here      | app.1a2b.js: from here  | app.1a2b.js: මෙතනින්     |
| pay-never     | payment: never kept     | payment: තියාගන්නේ නැහැ  |
| new-version   | version 2 is out        | version 2 ආවා          |
| page-kept     | page 2, kept            | page 2 තියාගත්තා         |
| only-old      | only has app.1a2b.js    | app.1a2b.js විතරයි       |
| app-not-kept  | app.7e4d.js: not kept   | app.7e4d.js: තිබ්බේ නැහැ |
| no-code       | a page, but no code ✗   | page එකයි, code නැහැ ✗  |
| keep-app      | app.7e4d.js: keep it    | app.7e4d.js: තියාගන්න    |
| app-kept      | app.7e4d.js: kept ✓     | app.7e4d.js: තිබ්බා ✓    |
| page-code     | page and code ✓         | page එකයි code එකයි ✓    |
| orders-kept   | Kai’s orders, kept      | Kai ගේ orders තිබ්බා     |
| signs-out     | Kai signs out           | Kai sign out වෙනවා     |
| mia-sees      | Mia sees Kai’s orders ✗ | Mia ට Kai ගේ orders ✗  |
| clear         | clear private copies    | පෞද්ගලික copies අයින්      |
| orders-gone   | Kai’s orders: gone ✓    | Kai ගේ orders නැහැ ✓   |
