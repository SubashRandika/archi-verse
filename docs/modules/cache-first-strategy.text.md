# Cache-First Strategy module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/cache-first-strategy/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [cache-first-strategy.md](cache-first-strategy.md).

---

## Main path

## Look here first · මුලින්ම මෙතන බලන්න

### 1. Check the cupboard · Cupboard එක බලන්න

**Watch:** Kai’s page needs a file (“needs app.1a2b.js”). The service worker looks in the cache first (“cache first”), and finds it (“here it is: HIT”). Kai gets it at once (“there in 2 ms ✓”), and the Shop server hears nothing about it (“not asked”).

**බලන්න:** Kai ගේ page එකට file එකක් ඕනේ (“app.1a2b.js ඕනේ”). Service worker මුලින්ම cache එක බලනවා (“cache first”), ඒක හම්බෙනවා (“මෙන්න තියෙනවා: HIT”). Kai ට එවෙලේම ලැබෙනවා (“2 ms න් ආවා ✓”), Shop server එකට ඒ ගැන ආරංචියක්වත් නැහැ (“ඇහුවේ නැහැ”).

#### Beginner

**In simple words**

You’d like sugar in your tea. Do you run to the shop? No! You look in the cupboard first, and there it is. You only put your shoes on if the cupboard hasn’t got any.

**Like in real life**

Checking your pockets for your keys before you phone a locksmith.

**සරලව කිව්වොත්**

තේ එකට සීනි ඕනේ. කඩේට දුවනවද? නැහැ! මුලින්ම cupboard එක බලනවා, මෙන්න තියෙනවා. සපත්තු දාගන්නේ cupboard එකේ නැත්නම් විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

යතුර නැති වුණාම locksmith කෙනෙක්ට call කරන්න කලින් සාක්කු බලන එක.

#### Advanced

**How it works**

- **On a hit,** “the network will not be used at all” (Workbox docs). On a miss, cache-first asks the network, and usually keeps a copy.
- **It’s fast.** From a server that took 300 ms to answer, the first read took 325 ms and the next ones 1 or 2 ms. The server was asked once (tried out).
- **The price:** it never asks whether the copy is still right. The rest of this module is about paying that safely.
- **It usually lives in a service worker** (Service Worker Cache). Application Cache’s “look, then load” is the same idea on a server.

**Example**

_Cache-first, the short version_

```
async function cacheFirst(req) {
  const hit = await caches.match(req);
  return hit ?? fetch(req);
}
self.addEventListener("fetch", (e) =>
  e.respondWith(cacheFirst(e.request))
);
```

**මෙය වැඩ කරන හැටි**

- **Hit එකකදී:** “the network will not be used at all” (Workbox docs). Miss එකකදී cache-first network එකෙන් අහනවා, සාමාන්‍යයෙන් copy එකකුත් තියාගන්නවා.
- **වේගවත්:** උත්තර දෙන්න 300 ms යන server එකකින්, පළවෙනි read එකට 325 ms ගියා, ඊට පස්සේ ඒවාට 1–2 ms යි. Server එකෙන් ඇහුවේ එක පාරයි (try කරලා බැලුවා).
- **ඒකට ගෙවන මිල:** copy එක තාම හරිද කියලා කවදාවත් අහන්නේ නැහැ. මේ module එකේ ඉතුරු ටික ඒක ආරක්ෂිතව කරන හැටි ගැන.
- **සාමාන්‍යයෙන් මේක ඉන්නේ service worker එකක:** Service Worker Cache එකේ ඒ ගැන තියෙනවා. Application Cache එකේ “look, then load” කියන්නෙත් මේ අදහසම, server එකක.

**උදාහරණය**

_Cache-first, කෙටියෙන්_

```
async function cacheFirst(req) {
  const hit = await caches.match(req);
  return hit ?? fetch(req);
}
self.addEventListener("fetch", (e) =>
  e.respondWith(cacheFirst(e.request))
);
```

_Words to know:_ Cache-first · _Message:_ Is the app’s code in the cache?

---

### 2. The first time · පළවෙනි පාර

**Watch:** Kai opens a product whose picture has never been needed before (“needs kettle.png”). It isn’t in the cache (“not here: MISS”), so the service worker asks the Shop server (“asked, just once”). It keeps one copy and gives Kai the other (“one to keep, one to give”, “copy kept ✓”).

**බලන්න:** කලින් කවදාවත් ඕනේ නොවුණ picture එකක් තියෙන product එකක් Kai අරිනවා (“kettle.png ඕනේ”). ඒක cache එකේ නැහැ (“මෙතන නැහැ: MISS”), ඉතින් service worker Shop server එකෙන් අහනවා (“එක පාරක් ඇහුවා”). එක copy එකක් තියාගෙන අනිත් එක Kai ට දෙනවා (“එකක් තියලා, එකක් දෙනවා”, “copy එක තියාගත්තා ✓”).

#### Beginner

**In simple words**

Oh no, the cupboard has no jam! So you walk to the shop. And since you’re there, you get two jars: one to eat now, and one for the cupboard. Next time, no walk.

**Like in real life**

Buying a spare light bulb while you’re buying one anyway.

**සරලව කිව්වොත්**

අයියෝ, cupboard එකේ jam නැහැ! ඉතින් කඩේට යනවා. ගිය එකේ, බෝතල් දෙකක් ගන්නවා: දැන් කන්න එකයි, cupboard එකට එකයි. ඊළඟ පාර යන්න ඕනේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bulb එකක් ගන්න ගියාම අමතර එකකුත් ගන්න එක.

#### Advanced

**How it works**

- **Keep it as you go (runtime caching):** only the first visit waits for the network.
- **Or fill it in advance (precaching):** addAll() fetches a list of files while the service worker installs. It’s all or nothing: with one 404 in three files, nothing was stored (tried out), and the install fails (web.dev).
- **Use clone().** A body can be read only once, and put() reads it (MDN). Without clone(), the page got “Failed to fetch” (tried out).
- **Two misses at once ask twice.** The server got two requests (tried out). Request Deduplication has the fix.

**Example**

_One to keep, one to give_

```
const res = await fetch(req);
const cache = await caches.open(NAME);
// put() uses the body up, so copy it
await cache.put(req, res.clone());
return res;
```

**මෙය වැඩ කරන හැටි**

- **යන ගමන් තියාගන්න (runtime caching):** network එක එනකම් ඉන්නේ පළවෙනි පාර විතරයි.
- **නැත්නම් කලින්ම පුරවගන්න (precaching):** service worker install වෙනකොට addAll() එකෙන් files list එකක් ගේනවා. ඔක්කොම නැත්නම් මුකුත් නැහැ: files තුනෙන් එකක් 404 වුණාම මුකුත් store වුණේ නැහැ (try කරලා බැලුවා), install එකත් fail වෙනවා (web.dev).
- **clone() පාවිච්චි කරන්න:** body එකක් කියවන්න පුළුවන් එක පාරයි, put() ඒක කියවනවා (MDN). clone() නැතුව page එකට ආවේ “Failed to fetch” (try කරලා බැලුවා).
- **Misses දෙකක් එකපාර ආවොත් දෙපාරක් අහනවා:** server එකට requests දෙකක් ආවා (try කරලා බැලුවා). විසඳුම Request Deduplication එකේ.

**උදාහරණය**

_එකක් තියාගන්න, එකක් දෙන්න_

```
const res = await fetch(req);
const cache = await caches.open(NAME);
// put() uses the body up, so copy it
await cache.put(req, res.clone());
return res;
```

_Words to know:_ Runtime caching, Precaching · _Message:_ Keep a copy of the Kettle’s picture

---

### 3. Same name, same thing · එකම නම, එකම දේ

**Watch:** The shop changes how it looks, but keeps the file’s name (“style.css, changed”). The cache still has the old one, and keeps giving it out (“old style.css, forever ✗”). Then the shop puts a hash in the name (“style.8c1d.css”). The cache has nothing by that name (“new name: not here”), so it’s fetched, and Kai sees the new look (“new look ✓”).

**බලන්න:** Shop එක පෙනුම වෙනස් කරනවා, ඒත් file එකේ නම එහෙමම (“style.css, වෙනස් වුණා”). Cache එකේ තාම පරණ එක, දිගටම දෙන්නෙත් ඒක (“හැමදාම පරණ style.css ✗”). ඊට පස්සේ shop එක නමට hash එකක් දානවා (“style.8c1d.css”). Cache එකේ ඒ නමින් මුකුත් නැහැ (“අලුත් නමක්: මෙතන නැහැ”), ඉතින් ඒක ගේනවා, Kai ට අලුත් පෙනුම පේනවා (“අලුත් පෙනුම ✓”).

#### Beginner

**In simple words**

The cupboard goes by the label. The shop changes its biscuits, but the packet still says “biscuits”. You look in the cupboard: “I’ve already got biscuits!” So you never taste the new ones. But if the new packet says “biscuits 2”, you look, you haven’t got any of those, and off you go to the shop.

**Like in real life**

A page on the fridge that says “Timetable” could be from any year. “Timetable, spring 2027” couldn’t.

**සරලව කිව්වොත්**

Cupboard එක බලන්නේ label එක විතරයි. කඩේ biscuits වෙනස් කරනවා, ඒත් packet එකේ තාම තියෙන්නේ “biscuits” කියලා. ඔයා cupboard එක බලනවා: “මගේ ළඟ biscuits තියෙනවනේ!” ඉතින් අලුත් ඒවා කවදාවත් කන්න ලැබෙන්නේ නැහැ. ඒත් අලුත් packet එකේ “biscuits 2” කියලා තිබ්බොත්, බලනවා, ඒවා නැහැ, ඉතින් කඩේට යනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Fridge එකේ ගහලා තියෙන “Timetable” කියන කොළේ ඕනෑම අවුරුද්දක එකක් වෙන්න පුළුවන්. “Timetable, 2027 පළවෙනි වාරේ” එහෙම නැහැ.

#### Advanced

**How it works**

- **The key is the URL** (and the Vary header, if there is one) (MDN). Cache-first trusts it completely.
- **So put a hash of the content in the name.** Workbox calls cache-first “useful for assets that have been revisioned” (Workbox docs). Build tools do it for you (HTTP Cache-Control, step 7).
- **It matters.** After a deploy, style.css was still version 1, and a hashed name got version 2 (tried out).
- **Query strings count too.** ?utm=1 and ?utm=2 were two copies of one file (tried out). ignoreSearch: true treats them as one (MDN).

**Example**

_The name is the key_

```
✗ /style.css       same name: old file
✓ /style.8c1d.css  new name: new file
/app.js?utm=1   two copies
/app.js?utm=2   of one file
```

**මෙය වැඩ කරන හැටි**

- **Key එක URL එක:** Vary header එකක් තියෙනවා නම් ඒකත් (MDN). Cache-first ඒක සම්පූර්ණයෙන්ම විශ්වාස කරනවා.
- **ඉතින් content එකේ hash එකක් නමට දාන්න:** Workbox කියන්නේ cache-first “useful for assets that have been revisioned” කියලා (Workbox docs). Build tools ඔයා වෙනුවෙන් ඒක කරනවා (HTTP Cache-Control, step 7).
- **ඒක වැදගත්:** deploy එකකට පස්සේ, style.css තාම version 1, hash එකක් තියෙන නමකට version 2 ආවා (try කරලා බැලුවා).
- **Query strings ත් ගණන් ගන්නවා:** ?utm=1 සහ ?utm=2 එකම file එකේ copies දෙකක් වුණා (try කරලා බැලුවා). ignoreSearch: true දැම්මම දෙකම එකක් වගේ ගන්නවා (MDN).

**උදාහරණය**

_නම තමයි key එක_

```
✗ /style.css       same name: old file
✓ /style.8c1d.css  new name: new file
/app.js?utm=1   two copies
/app.js?utm=2   of one file
```

_Words to know:_ Cache key, Content hash · _Message:_ Is there anything by the new name?

---

## Getting it right · හරියට කරන එක

### 4. What to keep · තියාගන්නේ මොනවද

**Watch:** Three answers come back, and the service worker looks at each one before keeping it. A picture is fine (“200 OK: keep it ✓”). The second is an error, so Kai gets it but the cache doesn’t (“500: don’t keep it”). The third is Kai’s own account, which isn’t for keeping either (“/api/me: don’t keep it”). The cache holds only the picture (“only good ones in here ✓”).

**බලන්න:** උත්තර තුනක් එනවා, service worker තියාගන්න කලින් එකින් එක බලනවා. Picture එක හොඳයි (“200 OK: තියාගන්න ✓”). දෙවෙනි එක error එකක්, ඉතින් Kai ට දෙනවා, ඒත් cache එකට දාන්නේ නැහැ (“500: තියාගන්න එපා”). තුන්වෙනි එක Kai ගේම account එක, ඒකත් තියාගන්න දෙයක් නෙවෙයි (“/api/me: තියාගන්න එපා”). Cache එකේ තියෙන්නේ picture එක විතරයි (“හොඳ ඒවා විතරයි ✓”).

#### Beginner

**In simple words**

Look at things before you put them in the cupboard! Is the milk sour? Don’t keep it, or you’ll have sour milk every morning. Is it somebody’s private letter? Don’t put it in there either, because other people open that cupboard too.

**Like in real life**

Checking the eggs for cracks before they go in the fridge.

**සරලව කිව්වොත්**

Cupboard එකට දාන්න කලින් බලන්න! කිරි නරක් වෙලාද? තියාගන්න එපා, නැත්නම් හැමදාම උදේට නරක් වුණ කිරි. කාගේහරි පෞද්ගලික ලියුමක්ද? ඒකත් දාන්න එපා, මොකද ඒ cupboard එක අනිත් අයත් අරිනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

බිත්තර fridge එකට දාන්න කලින් පිපිරිලාද කියලා බලන එක.

#### Advanced

**How it works**

- **An error is still an answer.** fetch() doesn’t fail on a 404 or a 500, and put() “lets you store any request/response pair” (MDN). So check response.ok first.
- **Cache Storage ignores HTTP’s rules** (MDN), even no-store and private. A cache-first /api/me showed the next person the first one’s data (tried out). Never do that with personal data.
- **Answers from other sites can be opaque:** status 0, so you can’t tell whether they worked. By default, Workbox’s CacheFirst keeps only a 200 (Workbox docs). And one of 100 bytes used up 9 MB of quota (tried out).
- **Some can’t be stored at all:** a POST, a 206, or Vary: \* (tried out).

**Example**

_Check before you keep_

```
const personal =
  req.url.includes("/api/");
if (res.ok && !personal) {
  await cache.put(req, res.clone());
}
return res;
```

**මෙය වැඩ කරන හැටි**

- **Error එකකුත් උත්තරයක්:** 404 එකකට හෝ 500 එකකට fetch() fail වෙන්නේ නැහැ, put() “lets you store any request/response pair” (MDN). ඉතින් මුලින්ම response.ok බලන්න.
- **Cache Storage HTTP rules ගණන් ගන්නේ නැහැ:** no-store සහ private වත් (MDN). Cache-first කරපු /api/me එකකින් ඊළඟ කෙනාට පළවෙනි කෙනාගේ data පෙනුණා (try කරලා බැලුවා). පෞද්ගලික data වලට කවදාවත් මේක කරන්න එපා.
- **වෙන sites වලින් එන උත්තර opaque වෙන්න පුළුවන්:** status එක 0, ඉතින් හරිද වැරදිද කියන්න බැහැ. Default විදිහට Workbox එකේ CacheFirst තියාගන්නේ 200 විතරයි (Workbox docs). Bytes 100ක එකක් quota එකෙන් 9 MB ගත්තා (try කරලා බැලුවා).
- **සමහර ඒවා store කරන්නම බැහැ:** POST එකක්, 206 එකක්, නැත්නම් Vary: \* (try කරලා බැලුවා).

**උදාහරණය**

_තියාගන්න කලින් බලන්න_

```
const personal =
  req.url.includes("/api/");
if (res.ok && !personal) {
  await cache.put(req, res.clone());
}
return res;
```

_Words to know:_ Opaque response · _Message:_ Kai’s account

---

### 5. A new version arrives · අලුත් version එකක් එනවා

**Watch:** The shop deploys version 2 (“version 2 is out”). A new service worker fills a new cache (“filling up…”), while the old one still serves Kai (“still in use”). When no page needs the old one any more, the new worker takes over (“version 2 takes over”), the old cache is deleted (“deleted”), and the new one answers (“in use now ✓”).

**බලන්න:** Shop එක version 2 deploy කරනවා (“version 2 ආවා”). අලුත් service worker කෙනෙක් අලුත් cache එකක් පුරවනවා (“පිරෙනවා…”), ඒ අතරේ Kai ට තාම පරණ එකෙන් (“තාම පාවිච්චි වෙනවා”). කිසිම page එකකට පරණ එක ඕනේ නැති වුණාම අලුත් worker භාරගන්නවා (“version 2 භාරගන්නවා”), පරණ cache එක delete වෙනවා (“delete කළා”), අලුත් එක උත්තර දෙනවා (“දැන් මේක ✓”).

#### Beginner

**In simple words**

It’s time for new things in the kitchen. You don’t swap the jars one at a time while you’re cooking. You fill a whole new cupboard first, and keep using the old one. When the new one’s ready and dinner’s over, you switch, and throw the old cupboard out.

**Like in real life**

Moving house. You get the new kitchen ready before you give back the keys to the old one.

**සරලව කිව්වොත්**

කුස්සියට අලුත් දේවල් ගේන්න වෙලාව. උයන ගමන් බෝතල් එකින් එක මාරු කරන්නේ නැහැ. මුලින්ම අලුත් cupboard එකක් සම්පූර්ණයෙන්ම පුරවනවා, ඒ වෙනකම් පරණ එක පාවිච්චි කරනවා. අලුත් එක ලෑස්ති වෙලා, කෑමත් කාලා ඉවර වුණාම, මාරු වෙලා පරණ cupboard එක විසි කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගෙයක් මාරු කරන එක. පරණ ගෙදර යතුර දෙන්න කලින් අලුත් ගෙදර කුස්සිය ලෑස්ති කරනවා.

#### Advanced

**How it works**

- **Put the version in the cache’s name.** The new worker fills shop-v2 while it installs, when the old version is still serving pages, and deletes shop-v1 when it activates (web.dev; Service Worker Cache, step 7).
- **Say which cache you mean.** caches.match() looks in all of them, the oldest first. With both there, it returned the old file (tried out). Use match() on the cache you opened.
- **Be careful what you delete.** Caches are shared by the whole origin (web.dev), so delete only names you know are yours.
- **Workbox’s precaching does all this** from a list of files with revisions (Workbox docs).

**Example**

_Delete the old versions_

```
// when version 2 activates
const names = await caches.keys();
for (const n of names) {
  const ours = n.startsWith("shop-");
  if (ours && n !== "shop-v2") {
    await caches.delete(n);
  }
}
```

**මෙය වැඩ කරන හැටි**

- **Version එක cache එකේ නමට දාන්න:** පරණ version එක තාම pages දෙන අතරේ, අලුත් worker install වෙන ගමන් shop-v2 පුරවනවා, activate වුණාම shop-v1 delete කරනවා (web.dev; Service Worker Cache, step 7).
- **කොයි cache එකද කියලා කියන්න:** caches.match() ඔක්කොම බලනවා, පරණම එකෙන් පටන් අරන්. දෙකම තියෙද්දි ආවේ පරණ file එක (try කරලා බැලුවා). ඔයා ඇරපු cache එකේම match() පාවිච්චි කරන්න.
- **Delete කරන දේ ගැන පරිස්සම් වෙන්න:** caches මුළු origin එකටම පොදුයි (web.dev), ඉතින් ඔයාගේ කියලා දන්න නම් විතරක් delete කරන්න.
- **Workbox එකේ precaching මේ ඔක්කොම කරනවා:** revisions තියෙන files list එකකින් (Workbox docs).

**උදාහරණය**

_පරණ versions delete කරන්න_

```
// when version 2 activates
const names = await caches.keys();
for (const n of names) {
  const ours = n.startsWith("shop-");
  if (ours && n !== "shop-v2") {
    await caches.delete(n);
  }
}
```

_Words to know:_ Versioned cache · _Message:_ Keep all of version 2’s files

---

### 6. The cupboard fills up · Cupboard එක පිරෙනවා

**Watch:** Kai looks at lots of products, and every picture is kept (“500 pictures, and rising”). Nothing is ever thrown out, until there’s no more room (“full ✗”). So the service worker sets a limit (“keep only 60”), and the pictures nobody has asked for lately go (“60 pictures ✓”).

**බලන්න:** Kai products ගොඩක් බලනවා, හැම picture එකක්ම තියාගන්නවා (“pictures 500, තව එනවා”). මුකුත් විසි වෙන්නේ නැහැ, ඉඩ ඉවර වෙනකම්ම (“පිරිලා ✗”). ඉතින් service worker සීමාවක් දානවා (“60ක් විතරක් තියාගන්න”), මේ ළඟදි කවුරුත් නොඉල්ලපු pictures යනවා (“pictures 60යි ✓”).

#### Beginner

**In simple words**

You keep every jar you’ve ever bought. One day, the cupboard door won’t shut! So you make a rule: sixty jars, and no more. When a new one comes in, the one nobody has touched for the longest time goes out.

**Like in real life**

Photos on your phone. You never delete any, until it says “Storage full” just when you want to take one.

**සරලව කිව්වොත්**

ඔයා ගත්තු හැම බෝතලයක්ම තියාගන්නවා. දවසක් cupboard එකේ දොර වහන්න බැහැ! ඉතින් rule එකක් දානවා: බෝතල් හැටයි, එච්චරයි. අලුත් එකක් එනකොට, වැඩිම කාලයක් කවුරුත් අත නොතියපු එක යනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Phone එකේ photos. කවදාවත් delete කරන්නේ නැහැ, photo එකක් ගන්න ඕනෙම වෙලාවට “Storage full” කියනකම්.

#### Advanced

**How it works**

- **Nothing leaves by itself.** Items “don’t expire unless deleted” (MDN). A copy sent with max-age=1 was still served two seconds later (tried out).
- **Set a limit.** Workbox’s ExpirationPlugin has maxEntries, which removes the least recently requested first, and maxAgeSeconds (Workbox docs).
- **Don’t let a full cache break the page.** put() can fail with a QuotaExceededError (MDN). Catch it, and return the answer anyway (general).
- **The cache can also vanish.** A browser short of space may delete everything a site has stored (MDN; Service Worker Cache, step 8). So a miss must always be survivable.

**Example**

_A limit, with Workbox_

```
new CacheFirst({
  cacheName: "shop-img",
  plugins: [
    new ExpirationPlugin({
      maxEntries: 60,
      purgeOnQuotaError: true,
    }),
  ],
});
```

**මෙය වැඩ කරන හැටි**

- **මුකුත් ඉබේ යන්නේ නැහැ:** items “don’t expire unless deleted” (MDN). max-age=1 එක්ක ආපු copy එකක් තත්පර දෙකකට පස්සෙත් දුන්නා (try කරලා බැලුවා).
- **සීමාවක් දාන්න:** Workbox එකේ ExpirationPlugin එකේ maxEntries තියෙනවා, ඒකෙන් ඉල්ලලා වැඩිම කාලයක් වෙච්ච එක මුලින්ම අයින් වෙනවා. maxAgeSeconds ත් තියෙනවා (Workbox docs).
- **Cache එක පිරුණා කියලා page එක කැඩෙන්න දෙන්න එපා:** put() QuotaExceededError එකකින් fail වෙන්න පුළුවන් (MDN). ඒක අල්ලගෙන, කොහොමත් උත්තරය දෙන්න (general).
- **Cache එක අතුරුදහන් වෙන්නත් පුළුවන්:** ඉඩ මදි browser එකක් site එකක් store කරපු හැමදේම delete කරන්න පුළුවන් (MDN; Service Worker Cache, step 8). ඉතින් miss එකක් වුණත් හැම වෙලේම වැඩේ යන්න ඕනේ.

**උදාහරණය**

_සීමාවක්, Workbox එක්ක_

```
new CacheFirst({
  cacheName: "shop-img",
  plugins: [
    new ExpirationPlugin({
      maxEntries: 60,
      purgeOnQuotaError: true,
    }),
  ],
});
```

_Words to know:_ Storage quota · _Message:_ Delete the pictures nobody has asked for lately

---

## In a real app · ඇත්ත app එකක

### 7. Not here, and no shop · මෙතනත් නැහැ, කඩෙත් නැහැ

**Watch:** Kai is on a train, with no signal: the wire to the Shop server breaks (“can’t be reached ✗”). The app’s own files still come from the cache (“app.1a2b.js: HIT”). But the Mug’s picture was never kept (“mug.png: MISS”), and there’s no network to ask. So the service worker gives Kai a stand-in (“use the stand-in”, “a blank picture ✓”).

**බලන්න:** Kai train එකක, signal නැහැ: Shop server එකට යන wire එක කැඩෙනවා (“යන්න බැහැ ✗”). App එකේම files තාම cache එකෙන් එනවා (“app.1a2b.js: HIT”). ඒත් Mug එකේ picture එක කවදාවත් තියාගෙන නැහැ (“mug.png: MISS”), අහන්න network එකකුත් නැහැ. ඉතින් service worker Kai ට ඒ වෙනුවට දෙයක් දෙනවා (“ඒ වෙනුවට මේක දෙන්න”, “හිස් picture එකක් ✓”).

#### Beginner

**In simple words**

There’s no jam in the cupboard, and the shop is shut! Do you go without breakfast? No, you have honey instead. It isn’t jam, but it’s much better than nothing. So always keep one pot of honey for emergencies.

**Like in real life**

A hotel that lends you a toothbrush when you’ve forgotten yours.

**සරලව කිව්වොත්**

Cupboard එකේ jam නැහැ, කඩෙත් වහලා! උදේට නොකා ඉන්නවද? නැහැ, මී පැණි තියෙනවනේ. ඒක jam නෙවෙයි, ඒත් මුකුත් නැතුව ඉන්නවට වඩා ගොඩක් හොඳයි. ඉතින් හදිස්සියකට හැම වෙලේම මී පැණි බෝතලයක් තියාගන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ එක අමතක වුණාම toothbrush එකක් දෙන hotel එකක්.

#### Advanced

**How it works**

- **A hit doesn’t notice.** With the server switched off, a kept file came back in 4 ms (tried out).
- **A miss fails.** The page got “Failed to fetch” (tried out). Workbox’s CacheFirst throws too (Workbox docs).
- **So keep a stand-in:** a small picture, or an offline.html page, saved during install. The Offline Cookbook calls it a generic fallback (web.dev).
- **Only where it makes sense.** A blank picture is fine. A made-up price isn’t, so let data fail, and let the page say so (general).

**Example**

_A stand-in for pictures_

```
try {
  return await fetch(req);
} catch (err) {
  if (req.destination === "image") {
    return caches.match("/blank.svg");
  }
  throw err;
}
```

**මෙය වැඩ කරන හැටි**

- **Hit එකකට ඒක දැනෙන්නෙවත් නැහැ:** server එක off කරලා තිබ්බත්, තියාගත්තු file එකක් 4 ms න් ආවා (try කරලා බැලුවා).
- **Miss එකක් fail වෙනවා:** page එකට ආවේ “Failed to fetch” (try කරලා බැලුවා). Workbox එකේ CacheFirst ත් error එකක් දෙනවා (Workbox docs).
- **ඉතින් ඒ වෙනුවට දෙන්න දෙයක් තියාගන්න:** install වෙනකොට save කරපු පොඩි picture එකක්, නැත්නම් offline.html page එකක්. Offline Cookbook එක ඒකට කියන්නේ generic fallback කියලා (web.dev).
- **තේරුමක් තියෙන තැන් වලට විතරයි:** හිස් picture එකක් කමක් නැහැ. හිතලු price එකක් එපා, ඉතින් data fail වෙන්න දීලා page එකට ඒක කියන්න දෙන්න (general).

**උදාහරණය**

_Pictures වලට ඒ වෙනුවට දෙන එකක්_

```
try {
  return await fetch(req);
} catch (err) {
  if (req.destination === "image") {
    return caches.match("/blank.svg");
  }
  throw err;
}
```

_Words to know:_ Fallback · _Message:_ The network can’t be reached

---

### 8. Which files go first? · Cache first යන්නේ මොන files ද?

**Watch:** Kai’s page asks for three things. Its code never changes under the same name, so it comes from the cache (“app.1a2b.js: from here”). The page itself does change, so the Shop server is asked (“the page: from here”). And there’s another way: the HTTP cache can do cache-first with no service worker at all (“font: kept for a year”).

**බලන්න:** Kai ගේ page එක දේවල් තුනක් ඉල්ලනවා. ඒකේ code එක එකම නමින් කවදාවත් වෙනස් වෙන්නේ නැහැ, ඉතින් ඒක cache එකෙන් (“app.1a2b.js: මෙතනින්”). Page එකම වෙනස් වෙනවා, ඉතින් Shop server එකෙන් අහනවා (“page එක: මෙතනින්”). තව විදිහකුත් තියෙනවා: service worker කෙනෙක් නැතුවම HTTP cache එකට cache-first කරන්න පුළුවන් (“font: අවුරුද්දකට”).

#### Beginner

**In simple words**

Sugar from the cupboard? Yes! Yesterday’s newspaper from the cupboard? No, you want today’s. So ask of each thing: “Will it ever change?” If not, look in the cupboard first. If it will, go to the shop first.

**Like in real life**

Look up a word in the dictionary on your shelf, but look up today’s bus times at the bus stop.

**සරලව කිව්වොත්**

සීනි cupboard එකෙන්ද? ඔව්! ඊයේ පත්තරේ cupboard එකෙන්ද? නැහැ, අද එක ඕනේ. ඉතින් හැම දෙයක් ගැනම අහන්න: “මේක කවදාහරි වෙනස් වෙනවද?” නැත්නම් මුලින්ම cupboard එක බලන්න. වෙනස් වෙනවා නම් මුලින්ම කඩේට යන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

වචනයක තේරුම රාක්කේ තියෙන dictionary එකෙන් බලන්න, ඒත් අද bus වෙලාවල් bus stand එකෙන් බලන්න.

#### Advanced

**How it works**

- **Cache-first** suits files whose name changes with their content: hashed JavaScript and CSS, fonts and icons.
- **Other requests need other rules.** Pages suit Network-First. Avatars suit Stale-While-Revalidate. Sign-in and payments shouldn’t be cached at all (general).
- **Leave the rest alone.** If the worker doesn’t call respondWith(), the browser carries on as if it weren’t there (MDN).
- **You may not need a service worker.** With max-age=31536000, immutable, the HTTP cache is cache-first too. The server was asked once, even after a reload (tried out).
- **What a service worker adds:** files fetched before they’re needed, your own rules, and answers offline. The HTTP cache “is not reliable when the network is unstable or down” (web.dev).

**Example**

_A rule for each kind of request_

```
app.1a2b.js, fonts  cache first
the page (HTML)     network first
avatars             stale, refreshed
sign-in, payments   network only
anything else       leave it alone
```

**මෙය වැඩ කරන හැටි**

- **Cache-first හොඳ:** content එක එක්ක නම වෙනස් වෙන files වලට: hash තියෙන JavaScript සහ CSS, fonts, icons.
- **අනිත් requests වලට වෙන rules:** pages වලට Network-First. Avatars වලට Stale-While-Revalidate. Sign-in සහ payments cache කරන්නම එපා (general).
- **ඉතුරු ඒවාට අත තියන්න එපා:** worker respondWith() call කළේ නැත්නම්, browser එක worker කෙනෙක් නෑ වගේ දිගටම යනවා (MDN).
- **සමහරවිට service worker කෙනෙක් ඕනේම නැහැ:** max-age=31536000, immutable දැම්මම HTTP cache එකත් cache-first. Reload කළාට පස්සෙත් server එකෙන් ඇහුවේ එක පාරයි (try කරලා බැලුවා).
- **Service worker කෙනෙක්ගෙන් අමතරව ලැබෙන දේ:** ඕනේ වෙන්න කලින් ගෙනාපු files, ඔයාගේම rules, offline උත්තර. HTTP cache එක “is not reliable when the network is unstable or down” (web.dev).

**උදාහරණය**

_හැම request වර්ගයකටම rule එකක්_

```
app.1a2b.js, fonts  cache first
the page (HTML)     network first
avatars             stale, refreshed
sign-in, payments   network only
anything else       leave it alone
```

_Words to know:_ Immutable · _Message:_ The font, to keep for a year

---

## Scenarios

## Scenario: The error that stayed · ඉතුරු වුණ error එක

One bad answer is stored, and served long after the server is fixed.

එක නරක උත්තරයක් store වෙනවා, server එක හැදුවට පස්සෙත් ගොඩක් කල් දෙන්නේ ඒක.

### 1. One bad moment · එක නරක මොහොතක්

**Watch:** For one second, the shop is broken. The logo comes back as an error (“500, for a second”), and the service worker keeps it without looking (“the error, kept ✗”). The shop is fixed straight away (“fixed ✓”), but Kai never finds out (“no logo, for weeks ✗”).

**බලන්න:** තත්පරේකට shop එක කැඩෙනවා. Logo එක වෙනුවට error එකක් එනවා (“500, තත්පරේකට”), service worker බලන්නේ නැතුව ඒක තියාගන්නවා (“error එක තියාගත්තා ✗”). Shop එක එවෙලේම හැදෙනවා (“හැදුවා ✓”), ඒත් Kai ඒක දැනගන්නේම නැහැ (“සති ගාණක් logo නැහැ ✗”).

#### Beginner

**In simple words**

The shop sold you one bad egg, by accident. You put it in the cupboard. The next day the shop has lovely fresh eggs, but you never go and get one. Why would you? You’ve got an egg!

**Like in real life**

Writing down a wrong phone number. You never ask for it again, because you’ve got it written down.

**සරලව කිව්වොත්**

කඩෙන් වැරදිලා නරක් වුණ බිත්තරයක් දුන්නා. ඔයා ඒක cupboard එකට දානවා. පහුවදා කඩේ අලුත් හොඳ බිත්තර තියෙනවා, ඒත් ඔයා යන්නේ නැහැ. ඇයි යන්නේ? ඔයා ළඟ බිත්තරයක් තියෙනවනේ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

වැරදි phone number එකක් ලියාගන්න එක. ලියාගෙන තියෙන නිසා ආයෙත් කවදාවත් අහන්නේ නැහැ.

#### Advanced

**How it works**

- **One request is enough.** The error was stored, and came back after the server was fixed (tried out).
- **Cache-first makes it worse:** Workbox warns that the effects are “more severe” when the first response is reused indefinitely (Workbox docs).
- **It’s hard to find:** only some people have it, and the server’s logs look fine (general).

**Example**

_A second long, and still there_

```
10:00:00  /logo.svg → 500, kept
10:00:01  the shop is fixed
10:00:02  /logo.svg → 500, from cache
next week /logo.svg → 500, from cache
```

**මෙය වැඩ කරන හැටි**

- **එක request එකක් ඇති:** error එක store වුණා, server එක හැදුවට පස්සෙත් ආවේ ඒකමයි (try කරලා බැලුවා).
- **Cache-first නිසා තවත් නරකයි:** පළවෙනි response එකම දිගටම පාවිච්චි කරනකොට බලපෑම “more severe” කියලා Workbox අනතුරු අඟවනවා (Workbox docs).
- **හොයාගන්න අමාරුයි:** ඒක තියෙන්නේ සමහර අයට විතරයි, server එකේ logs හොඳයි වගේ පේනවා (general).

**උදාහරණය**

_තත්පරයයි, ඒත් තාම තියෙනවා_

```
10:00:00  /logo.svg → 500, kept
10:00:01  the shop is fixed
10:00:02  /logo.svg → 500, from cache
next week /logo.svg → 500, from cache
```

_Words to know:_ Cache-first · _Message:_ Keep a copy of the error, by mistake

---

### 2. Check before you keep · තියාගන්න කලින් බලන්න

**Watch:** This time, the service worker looks first. The error goes to Kai, but not into the cache (“500: not kept”). Next time, the Shop server is asked again (“asked again: 200 ✓”), and that answer is kept (“the real logo, kept ✓”). Kai’s logo is back (“logo’s back ✓”).

**බලන්න:** මේ පාර service worker මුලින්ම බලනවා. Error එක Kai ට දෙනවා, ඒත් cache එකට දාන්නේ නැහැ (“500: තියාගත්තේ නැහැ”). ඊළඟ පාර Shop server එකෙන් ආයෙත් අහනවා (“ආයෙත් ඇහුවා: 200 ✓”), ඒ උත්තරය තියාගන්නවා (“ඇත්ත logo එක තිබ්බා ✓”). Kai ගේ logo එක ආපහු (“logo එක ආවා ✓”).

#### Beginner

**In simple words**

Now you crack each egg into a cup first. A bad one goes in the bin, and tomorrow you go back to the shop for another.

**Like in real life**

Checking your change before you leave the till.

**සරලව කිව්වොත්**

දැන් හැම බිත්තරයක්ම මුලින්ම කෝප්පෙකට කඩලා බලනවා. නරක් වුණ එකක් කුණු බක්කියට, හෙට තව එකකට කඩේට යනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩෙන් එළියට එන්න කලින් ඉතුරු සල්ලි ගණන් කරලා බලන එක.

#### Advanced

**How it works**

- **if (res.ok) is all it takes.** With the check, the answers were 500, then 200, then 200 (tried out).
- **Workbox’s CacheFirst does it for you:** it “will refuse to save a response unless it has a status code of 200” (Workbox docs).
- **To rescue people who already have the error,** change the cache’s name, so that the old one is deleted (step 5).

**Example**

_One line, and a new name_

```
if (res.ok) {
  await cache.put(req, res.clone());
}
// and, to clear errors already kept:
const NAME = "shop-v2"; // was shop-v1
```

**මෙය වැඩ කරන හැටි**

- **if (res.ok) විතරක් ඇති:** check එකත් එක්ක ආපු උත්තර 500, ඊට පස්සේ 200, ඊට පස්සේ 200 (try කරලා බැලුවා).
- **Workbox එකේ CacheFirst ඔයා වෙනුවෙන් ඒක කරනවා:** ඒක “will refuse to save a response unless it has a status code of 200” (Workbox docs).
- **දැනටමත් error එක තියෙන අයව බේරගන්න:** cache එකේ නම වෙනස් කරන්න, එතකොට පරණ එක delete වෙනවා (step 5).

**උදාහරණය**

_එක line එකයි, අලුත් නමකුයි_

```
if (res.ok) {
  await cache.put(req, res.clone());
}
// and, to clear errors already kept:
const NAME = "shop-v2"; // was shop-v1
```

_Words to know:_ Versioned cache · _Message:_ An error

---

## Scenario: Half old, half new · බාගයක් පරණ, බාගයක් අලුත්

Old styles meet new code, because the file names didn’t change.

File නම් වෙනස් නොවුණ නිසා පරණ styles අලුත් code එකත් එක්ක එකතු වෙනවා.

### 1. Two files that don’t match · නොගැළපෙන files දෙකක්

**Watch:** The shop has a new design, with the same file names as before (“new design, old names”). Kai already has the styles, so the cache gives out the old ones (“style.css: old”). But Kai has never opened the checkout, so its code is fetched, and it’s new (“checkout.js: new”). Together, they don’t work (“looks broken ✗”).

**බලන්න:** Shop එකට අලුත් design එකක්, file නම් කලින් තිබ්බ ඒවාම (“අලුත් design, පරණ නම්”). Kai ළඟ styles දැනටමත් තියෙනවා, ඉතින් cache එක දෙන්නේ පරණ ඒවා (“style.css: පරණ”). ඒත් Kai කවදාවත් checkout එක ඇරලා නැහැ, ඉතින් ඒකේ code එක ගේනවා, ඒක අලුත් (“checkout.js: අලුත්”). දෙක එකට වැඩ කරන්නේ නැහැ (“කැඩිලා වගේ ✗”).

#### Beginner

**In simple words**

You bought a new lid, but the pot in the cupboard is the old one. They’re different sizes, so the lid falls in!

**Like in real life**

Putting on one shoe from your old pair and one from the new pair.

**සරලව කිව්වොත්**

අලුත් පියනක් ගත්තා, ඒත් cupboard එකේ තියෙන්නේ පරණ හට්ටිය. Sizes දෙකක්, ඉතින් පියන ඇතුළට වැටෙනවා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පරණ සපත්තු දෙකෙන් එකකුයි අලුත් දෙකෙන් එකකුයි දාන එක.

#### Advanced

**How it works**

- **Each file is kept on its own,** so each can be a different age. After a deploy, the kept style.css was version 1 and a new file was version 2 (tried out).
- **It looks random:** what breaks depends on what each person had opened before (general).

**Example**

_Different ages_

```
/style.css     kept last week: old
/checkout.js   not kept: new
new code + old styles = broken
```

**මෙය වැඩ කරන හැටි**

- **හැම file එකක්ම තියාගන්නේ තනියම:** ඉතින් එක එකක වයස වෙනස් වෙන්න පුළුවන්. Deploy එකකට පස්සේ, තියාගත්තු style.css version 1, අලුත් file එක version 2 (try කරලා බැලුවා).
- **Random වගේ පේනවා:** කැඩෙන්නේ මොකක්ද කියන එක තීරණය වෙන්නේ එක එක කෙනා කලින් ඇරලා තිබ්බ දේවල් අනුව (general).

**උදාහරණය**

_වෙනස් වයස්_

```
/style.css     kept last week: old
/checkout.js   not kept: new
new code + old styles = broken
```

_Words to know:_ Cache key · _Message:_ Yes, here it is: the old one (HIT)

---

### 2. One set, all together · එක set එකයි, ඔක්කොම එකට

**Watch:** Now every file has a hash in its name, and each version is fetched as a whole set (“new set, complete”). The old set stays until then (“old set, still whole”). Kai gets one or the other, never a mix (“one set at a time”, “everything matches ✓”).

**බලන්න:** දැන් හැම file එකකම නමේ hash එකක් තියෙනවා, හැම version එකක්ම සම්පූර්ණ set එකක් විදිහට ගේනවා (“අලුත් set එක, සම්පූර්ණයි”). ඒ වෙනකම් පරණ set එක ඉන්නවා (“පරණ set එක, සම්පූර්ණයි”). Kai ට ලැබෙන්නේ එකක් හෝ අනිත් එක, කවදාවත් කලවමක් නෙවෙයි (“එකපාරට එක set එකයි”, “ඔක්කොම ගැළපෙනවා ✓”).

#### Beginner

**In simple words**

Buy the pot and the lid together, in one box. Use the old set until the new box is complete, and never mix them.

**Like in real life**

A jigsaw in one box, instead of pieces from two different puzzles.

**සරලව කිව්වොත්**

හට්ටියයි පියනයි දෙකම එක box එකකින් ගන්න. අලුත් box එක සම්පූර්ණ වෙනකම් පරණ set එක පාවිච්චි කරන්න, කවදාවත් කලවම් කරන්න එපා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Puzzles දෙකක කෑලි වෙනුවට, එක box එකක තියෙන jigsaw එකක්.

#### Advanced

**How it works**

- **Hashed names can’t mix.** A page asks for exactly the files it was built with (general).
- **All or nothing:** addAll() stores the whole set or none of it (tried out), and if the install fails, the old version carries on (web.dev).
- **Keep old files on the server for a while,** for pages that are still open (HTTP Cache-Control, “The old page, the new server”).

**Example**

_Both, or neither_

```
await cache.addAll([
  "/style.8c1d.css",
  "/checkout.2f9e.js",
]); // both, or neither
```

**මෙය වැඩ කරන හැටි**

- **Hash තියෙන නම් කලවම් වෙන්නේ නැහැ:** page එකක් ඉල්ලන්නේ ඒක හදද්දි තිබ්බ files මයි (general).
- **ඔක්කොම නැත්නම් මුකුත් නැහැ:** addAll() මුළු set එකම store කරනවා, නැත්නම් මුකුත් නැහැ (try කරලා බැලුවා). Install එක fail වුණොත් පරණ version එක දිගටම යනවා (web.dev).
- **පරණ files ටික කාලයක් server එකේ තියන්න:** තාම ඇරලා තියෙන pages වලට (HTTP Cache-Control, “The old page, the new server”).

**උදාහරණය**

_දෙකම, නැත්නම් එකක්වත් නැහැ_

```
await cache.addAll([
  "/style.8c1d.css",
  "/checkout.2f9e.js",
]); // both, or neither
```

_Words to know:_ Content hash, Precaching · _Message:_ Keep all of version 2’s files

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                                                                           | සිංහල                                                                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web page                                                                                                                                          | Web page                                                                                                                                        |
| Simple summary    | Kai at home, who’d like something now.                                                                                                            | ගෙදර ඉන්න, දැන්ම දෙයක් ඕනේ Kai.                                                                                                                    |
| Like in real life | Like someone in the kitchen, calling out for sugar.                                                                                               | කුස්සියේ ඉඳන් සීනි ඉල්ලන කෙනෙක් වගේ.                                                                                                                    |
| What it does      | Asks for files, pictures and data                                                                                                                 | Files, pictures සහ data ඉල්ලනවා                                                                                                                  |
| Talks to          | Service worker                                                                                                                                    | Service worker                                                                                                                                  |
| Technical summary | The shop’s site, open in Kai’s browser. Its requests go to the service worker first, and it can’t tell where an answer came from unless it looks. | Kai ගේ browser එකේ ඇරලා තියෙන shop එකේ site එක. ඒකේ requests මුලින්ම යන්නේ service worker ට, උත්තරයක් ආවේ කොහෙන්ද කියලා හොයලා බැලුවේ නැත්නම් ඒකට කියන්න බැහැ. |
| How it works      | Every request the page makes, from a script tag to a fetch(), becomes a fetch event in the service worker that controls it.                       | Script tag එකක ඉඳන් fetch() එකක් වෙනකම්, page එක කරන හැම request එකක්ම ඒක control කරන service worker ට fetch event එකක් වෙනවා.                       |
| Responsibilities  | Ask for what it needs; Cope when an answer doesn’t come                                                                                           | ඕනේ දේවල් ඉල්ලන්න; උත්තරයක් ආවේ නැත්නම් ඒකට මුහුණ දෙන්න                                                                                                   |
| Inputs            | Answers from the service worker                                                                                                                   | Service worker ගෙන් එන උත්තර                                                                                                                      |
| Outputs           | Requests                                                                                                                                          | Requests                                                                                                                                        |
| Examples          | there in 2 ms ✓; looks broken ✗                                                                                                                   | 2 ms න් ආවා ✓; කැඩිලා වගේ ✗                                                                                                                       |
| Advantages        | Needs no changes to use cache-first                                                                                                               | Cache-first පාවිච්චි කරන්න මුකුත් වෙනස් කරන්න ඕනේ නැහැ                                                                                                   |
| Limitations       | Can be given an old file, and not know it                                                                                                         | පරණ file එකක් ලැබුණත් ඒක දන්නේ නැති වෙන්න පුළුවන්                                                                                                        |
| Technologies      | Any modern browser                                                                                                                                |                                                                                                                                                 |

### Service worker (worker)

|                   | English                                                                                                                                                       | සිංහල                                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Proxy in the browser                                                                                                                                          | Browser එකේ proxy එක                                                                                                                       |
| Simple summary    | The helper at home, who looks in the cupboard before going to the shop.                                                                                       | කඩේට යන්න කලින් cupboard එක බලන, ගෙදර ඉන්න helper.                                                                                             |
| Like in real life | Like someone who always checks the cupboard before putting their shoes on.                                                                                    | සපත්තු දාගන්න කලින් හැම වෙලේම cupboard එක බලන කෙනෙක් වගේ.                                                                                        |
| What it does      | Looks in the cupboard first; Goes to the shop when it must; Decides what to keep                                                                              | මුලින්ම cupboard එක බලනවා; බැරිම වුණොත් කඩේට යනවා; තියාගන්නේ මොනවද කියලා තීරණය කරනවා                                                                 |
| Talks to          | Kai’s page; shop-v1; shop-v2; HTTP cache                                                                                                                      | Kai’s page; shop-v1; shop-v2; HTTP cache                                                                                                   |
| Technical summary | A script the browser runs between the page and the network. It decides, for each request, where the answer comes from, and what’s kept.                       | Page එකටයි network එකටයි මැද browser එක දුවවන script එකක්. හැම request එකකටම උත්තරය කොහෙන්ද, තියාගන්නේ මොනවද කියලා තීරණය කරනවා.                      |
| How it works      | It listens for fetch events and answers them with respondWith(). For cache-first, it tries the cache, then the network, and keeps good answers for next time. | Fetch events අහගෙන ඉඳලා respondWith() එකෙන් උත්තර දෙනවා. Cache-first වලදී මුලින්ම cache එක, ඊට පස්සේ network එක බලලා, හොඳ උත්තර ඊළඟ පාරට තියාගන්නවා. |
| Responsibilities  | Choose a strategy for each request; Keep only good answers; Delete old versions                                                                               | හැම request එකකටම strategy එකක් තෝරන්න; හොඳ උත්තර විතරක් තියාගන්න; පරණ versions delete කරන්න                                                       |
| Inputs            | Requests from the page; Answers from the cache and the network                                                                                                | Page එකෙන් එන requests; Cache එකෙනුයි network එකෙනුයි එන උත්තර                                                                                   |
| Outputs           | Answers to the page; Copies for the cache                                                                                                                     | Page එකට උත්තර; Cache එකට copies                                                                                                            |
| Examples          | cache first; 500: don’t keep it                                                                                                                               | cache first; 500: තියාගන්න එපා                                                                                                               |
| Advantages        | Full control over what’s cached, and it works offline                                                                                                         | Cache වෙන දේ සම්පූර්ණයෙන්ම ඔයාගේ අතේ, offline ත් වැඩ                                                                                            |
| Limitations       | Mistakes stay on people’s devices until a new version fixes them                                                                                              | අලුත් version එකකින් හදනකම් වැරදි මිනිස්සුන්ගේ devices වල ඉතුරු වෙනවා                                                                                   |
| Technologies      | Service Worker API, Workbox                                                                                                                                   |                                                                                                                                            |

### shop-v1 (cache-v1)

|                   | English                                                                                                                                                                                   | සිංහල                                                                                                                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Cache in Cache Storage                                                                                                                                                                    | Cache Storage එකේ cache එකක්                                                                                                                                                                   |
| Simple summary    | The cupboard.                                                                                                                                                                             | Cupboard එක.                                                                                                                                                                                  |
| Like in real life | Like a kitchen cupboard, where everything is found by its label.                                                                                                                          | හැමදේම label එකෙන් හොයාගන්න කුස්සියේ cupboard එකක් වගේ.                                                                                                                                             |
| What it does      | Keeps what the helper puts in it; Never throws anything out by itself                                                                                                                     | Helper දාන දේවල් තියාගන්නවා; ඉබේ කවදාවත් මුකුත් විසි කරන්නේ නැහැ                                                                                                                                        |
| Talks to          | Service worker                                                                                                                                                                            | Service worker                                                                                                                                                                                |
| Technical summary | A cache in the browser’s Cache Storage, for version 1 of the site. It holds whatever the service worker puts in, for as long as it leaves it there.                                       | Site එකේ version 1 එකට, browser එකේ Cache Storage එකේ තියෙන cache එකක්. Service worker දාන ඕනෑම දෙයක්, අයින් කරනකම් තියාගන්නවා.                                                                       |
| How it works      | It stores pairs of requests and responses, found again by URL. It ignores Cache-Control, so an entry stays until the service worker deletes it, or the browser clears the site’s storage. | Requests සහ responses ජෝඩු විදිහට තියාගන්නවා, URL එකෙන් ආයෙත් හොයාගන්නවා. Cache-Control ගණන් ගන්නේ නැහැ, ඉතින් service worker delete කරනකම්, නැත්නම් browser එක site එකේ storage clear කරනකම් එකක් එතනම ඉන්නවා. |
| Responsibilities  | Hold copies of the site’s files; Give them back by URL                                                                                                                                    | Site එකේ files වල copies තියාගන්න; URL එකෙන් ඒවා ආපහු දෙන්න                                                                                                                                        |
| Inputs            | put(), addAll() and delete() from the service worker                                                                                                                                      | Service worker ගෙන් එන put(), addAll() සහ delete()                                                                                                                                             |
| Outputs           | A response, or undefined (a miss)                                                                                                                                                         | Response එකක්, නැත්නම් undefined (miss එකක්)                                                                                                                                                      |
| Examples          | here it is: HIT; the error, kept ✗                                                                                                                                                        | මෙන්න තියෙනවා: HIT; error එක තියාගත්තා ✗                                                                                                                                                          |
| Advantages        | Answers in a millisecond or two, with no network                                                                                                                                          | Network එකක් නැතුව, millisecond එකකින් දෙකකින් උත්තර                                                                                                                                                 |
| Limitations       | Never expires anything, and never checks whether a copy is still right; The browser may delete it when it’s short of space                                                                | කවදාවත් මුකුත් expire කරන්නේ නැහැ, copy එක තාම හරිද කියලා බලන්නෙත් නැහැ; ඉඩ මදි වුණාම browser එක delete කරන්න පුළුවන්                                                                                        |
| Technologies      | Cache Storage (the Cache API)                                                                                                                                                             |                                                                                                                                                                                               |

### shop-v2 (cache-v2)

|                   | English                                                                                                                                                                                   | සිංහල                                                                                                                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Cache in Cache Storage                                                                                                                                                                    | Cache Storage එකේ cache එකක්                                                                                                                                                                   |
| Simple summary    | The new cupboard, which will replace the old one.                                                                                                                                         | පරණ එක වෙනුවට එන අලුත් cupboard එක.                                                                                                                                                              |
| Like in real life | Like a new kitchen that’s being stocked before you move in.                                                                                                                               | පදිංචි වෙන්න කලින් බඩු පුරවන අලුත් කුස්සියක් වගේ.                                                                                                                                                          |
| What it does      | Keeps what the helper puts in it; Never throws anything out by itself                                                                                                                     | Helper දාන දේවල් තියාගන්නවා; ඉබේ කවදාවත් මුකුත් විසි කරන්නේ නැහැ                                                                                                                                        |
| Talks to          | Service worker                                                                                                                                                                            | Service worker                                                                                                                                                                                |
| Technical summary | A cache for version 2 of the site. The new service worker fills it while it installs, and it isn’t used until version 2 takes over.                                                       | Site එකේ version 2 එකට තියෙන cache එක. අලුත් service worker install වෙන ගමන් ඒක පුරවනවා, version 2 භාරගන්නකම් පාවිච්චි වෙන්නේ නැහැ.                                                                      |
| How it works      | It stores pairs of requests and responses, found again by URL. It ignores Cache-Control, so an entry stays until the service worker deletes it, or the browser clears the site’s storage. | Requests සහ responses ජෝඩු විදිහට තියාගන්නවා, URL එකෙන් ආයෙත් හොයාගන්නවා. Cache-Control ගණන් ගන්නේ නැහැ, ඉතින් service worker delete කරනකම්, නැත්නම් browser එක site එකේ storage clear කරනකම් එකක් එතනම ඉන්නවා. |
| Responsibilities  | Hold copies of the site’s files; Give them back by URL                                                                                                                                    | Site එකේ files වල copies තියාගන්න; URL එකෙන් ඒවා ආපහු දෙන්න                                                                                                                                        |
| Inputs            | put(), addAll() and delete() from the service worker                                                                                                                                      | Service worker ගෙන් එන put(), addAll() සහ delete()                                                                                                                                             |
| Outputs           | A response, or undefined (a miss)                                                                                                                                                         | Response එකක්, නැත්නම් undefined (miss එකක්)                                                                                                                                                      |
| Examples          | filling up…; new set, complete                                                                                                                                                            | පිරෙනවා…; අලුත් set එක, සම්පූර්ණයි                                                                                                                                                                   |
| Advantages        | Answers in a millisecond or two, with no network                                                                                                                                          | Network එකක් නැතුව, millisecond එකකින් දෙකකින් උත්තර                                                                                                                                                 |
| Limitations       | Never expires anything, and never checks whether a copy is still right; The browser may delete it when it’s short of space                                                                | කවදාවත් මුකුත් expire කරන්නේ නැහැ, copy එක තාම හරිද කියලා බලන්නෙත් නැහැ; ඉඩ මදි වුණාම browser එක delete කරන්න පුළුවන්                                                                                        |
| Technologies      | Cache Storage (the Cache API)                                                                                                                                                             |                                                                                                                                                                                               |

### HTTP cache (http)

|                   | English                                                                                                                                 | සිංහල                                                                                                                     |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Kind              | The browser’s own cache                                                                                                                 | Browser එකේම cache එක                                                                                                    |
| Simple summary    | A little shelf by the front door. The helper passes it on the way to the shop.                                                          | ඉස්සරහ දොර ළඟ තියෙන පොඩි රාක්කයක්. කඩේට යන ගමන් helper ඒක පහු කරගෙන යනවා.                                                       |
| Like in real life | Like a shelf where the postman leaves things with a date on.                                                                            | Date එකක් ගහපු දේවල් postman තියලා යන රාක්කයක් වගේ.                                                                            |
| What it does      | Keeps things for as long as their date says                                                                                             | Date එකේ කියන කල් දේවල් තියාගන්නවා                                                                                            |
| Talks to          | Service worker; Shop server                                                                                                             | Service worker; Shop server                                                                                              |
| Technical summary | The browser’s own cache, which follows Cache-Control. The service worker’s requests go through it.                                      | Cache-Control කියන විදිහට වැඩ කරන, browser එකේම cache එක. Service worker ගේ requests මේක හරහා යනවා.                         |
| How it works      | It keeps a response for as long as its headers allow. A service worker’s fetch() can be answered from here without reaching the server. | Headers වලින් ඉඩ දෙන කාලයක් response එකක් තියාගන්නවා. Service worker ගේ fetch() එකකට server එකට යන්නේ නැතුව මෙතනින් උත්තර එන්න පුළුවන්. |
| Responsibilities  | Follow Cache-Control; Answer what’s still fresh                                                                                         | Cache-Control කියන දේ කරන්න; තාම fresh දේවල් වලින් උත්තර දෙන්න                                                                  |
| Inputs            | Requests, and the server’s headers                                                                                                      | Requests, server එකේ headers                                                                                             |
| Outputs           | Fresh copies, or a request to the server                                                                                                | Fresh copies, නැත්නම් server එකට request එකක්                                                                               |
| Examples          | font: kept for a year                                                                                                                   | font: අවුරුද්දකට                                                                                                            |
| Advantages        | Cache-first with one header, and no code                                                                                                | එක header එකකින් cache-first, code නැහැ                                                                                    |
| Limitations       | Not reliable when the network is unstable or down (web.dev)                                                                             | Network එක අවුල් හෝ නැති වෙලාවට විශ්වාස කරන්න බැහැ (web.dev)                                                                   |
| Technologies      | Built into every browser                                                                                                                |                                                                                                                          |

### Shop server (server)

|                   | English                                                                                          | සිංහල                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| Kind              | Web server                                                                                       | Web server                                                                |
| Simple summary    | The shop, which always has the newest of everything.                                             | හැමදේකම අලුත්ම එක හැම වෙලේම තියෙන කඩේ.                                       |
| Like in real life | Like a shop that’s a walk away, and sometimes shut.                                              | ඇවිදන් යන්න ඕනේ, සමහර වෙලාවට වහලා තියෙන කඩයක් වගේ.                             |
| What it does      | Has the real files                                                                               | ඇත්ත files තියෙන්නේ මෙතන                                                     |
| Talks to          | HTTP cache                                                                                       | HTTP cache                                                                |
| Technical summary | Where the files really come from. With cache-first, it’s only asked for what isn’t in the cache. | Files ඇත්තටම එන තැන. Cache-first එක්ක, මේකෙන් අහන්නේ cache එකේ නැති දේවල් විතරයි. |
| How it works      | It serves each version’s files, best of all under names that include a hash of their content.    | හැම version එකකම files දෙනවා, හොඳම විදිහ content එකේ hash එකක් තියෙන නම් වලින්.  |
| Responsibilities  | Serve the files; Give changed files new names                                                    | Files දෙන්න; වෙනස් වුණ files වලට අලුත් නම් දෙන්න                                 |
| Inputs            | Requests that missed every cache                                                                 | හැම cache එකකින්ම miss වුණ requests                                          |
| Outputs           | Files, data and, now and then, errors                                                            | Files, data, ඉඳලා හිටලා errors                                             |
| Examples          | not asked; style.8c1d.css                                                                        | ඇහුවේ නැහැ; style.8c1d.css                                                 |
| Advantages        | Fewer requests, because copies answer most of them                                               | ගොඩක් ඒවාට copies උත්තර දෙන නිසා requests අඩුයි                                |
| Limitations       | Can’t take back a copy that’s already on someone’s device                                        | කාගේහරි device එකක දැනටමත් තියෙන copy එකක් ආපහු ගන්න බැහැ                       |
| Technologies      | Any web server, or a CDN                                                                         |                                                                           |

## Words to know

| Term            | English                                                                                                         | සිංහල                                                                                                     |
| --------------- | --------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Cache-first     | Answering from a saved copy if there is one, and asking the network only if not.                                | Copy එකක් තියෙනවා නම් ඒකෙන් උත්තර දීලා, නැත්නම් විතරක් network එකෙන් අහන එක.                                        |
| Runtime caching | Keeping copies as they’re needed, so only the first request waits.                                              | ඕනේ වෙන වෙලාවට copies තියාගන්න එක, ඉතින් බලාගෙන ඉන්නේ පළවෙනි request එක විතරයි.                                  |
| Precaching      | Fetching and keeping files in advance, before anyone asks for them.                                             | කවුරුත් ඉල්ලන්න කලින්ම files ගෙනල්ලා තියාගන්න එක.                                                                  |
| Cache key       | What a copy is found by. In Cache Storage, it’s mostly the URL.                                                 | Copy එකක් හොයාගන්න පාවිච්චි කරන දේ. Cache Storage එකේ ඒක ගොඩක් වෙලාවට URL එක.                                  |
| Content hash    | A short code worked out from a file’s content and put in its name, so a changed file gets a new name.           | File එකක content එකෙන් හදලා නමට දාන කෙටි code එකක්, ඉතින් වෙනස් වුණ file එකකට අලුත් නමක් ලැබෙනවා.                  |
| Opaque response | An answer from another site that your code may use but not look inside, so it can’t tell whether it’s an error. | ඔයාගේ code එකට පාවිච්චි කරන්න පුළුවන්, ඒත් ඇතුළ බලන්න බැරි, වෙන site එකකින් ආපු උත්තරයක්. ඉතින් error එකක්ද කියලා කියන්න බැහැ. |
| Versioned cache | A cache with a version in its name, so a new version starts with an empty one.                                  | නමේ version එකක් තියෙන cache එකක්, ඉතින් අලුත් version එකක් පටන් ගන්නේ හිස් එකකින්.                                    |
| Storage quota   | The most a browser will let one site store.                                                                     | එක site එකකට store කරන්න browser එකක් ඉඩ දෙන උපරිම ප්‍රමාණය.                                                 |
| Fallback        | A stand-in answer, for when neither the cache nor the network has a real one.                                   | Cache එකෙත් network එකෙත් ඇත්ත උත්තරයක් නැති වුණාම, ඒ වෙනුවට දෙන උත්තරයක්.                                         |
| Immutable       | A Cache-Control value that promises a file will never change, so there’s no need to check it.                   | File එකක් කවදාවත් වෙනස් වෙන්නේ නැහැ කියලා පොරොන්දු වෙන Cache-Control value එකක්, ඉතින් ආයෙත් බලන්න ඕනේ නැහැ.         |

## Message captions

| Message             | English                                         | සිංහල                                       |
| ------------------- | ----------------------------------------------- | ------------------------------------------ |
| get-app             | Get the app’s code                              | App එකේ code එක දෙන්න                       |
| get-app-new         | Get the app’s new code                          | App එකේ අලුත් code එක දෙන්න                   |
| get-kettle          | Get the Kettle’s picture                        | Kettle එකේ picture එක දෙන්න                 |
| get-mug             | Get the Mug’s picture                           | Mug එකේ picture එක දෙන්න                    |
| get-style           | Get the styles                                  | Styles දෙන්න                                |
| get-style-hash      | Get the new styles, by their new name           | අලුත් styles දෙන්න, අලුත් නමින්                   |
| get-checkout        | Get the checkout’s code                         | Checkout එකේ code එක දෙන්න                  |
| get-checkout-hash   | Get the checkout’s code, by its new name        | Checkout එකේ code එක දෙන්න, අලුත් නමින්         |
| get-logo            | Get the logo                                    | Logo එක දෙන්න                               |
| get-me              | Get Kai’s account                               | Kai ගේ account එක දෙන්න                     |
| get-page            | Get the page itself                             | Page එකම දෙන්න                              |
| get-font            | Get the font                                    | Font එක දෙන්න                               |
| get-files           | Get all of version 2’s files                    | Version 2 එකේ files ඔක්කොම දෙන්න             |
| ok-app              | The app’s code                                  | App එකේ code එක                            |
| ok-app-new          | The app’s code, version 2                       | App එකේ code එක, version 2                 |
| ok-kettle           | The Kettle’s picture                            | Kettle එකේ picture එක                      |
| ok-pic              | Another picture                                 | තව picture එකක්                             |
| ok-blank            | A blank picture, as a stand-in                  | ඒ වෙනුවට හිස් picture එකක්                     |
| ok-style-old        | The old styles                                  | පරණ styles                                 |
| ok-style-new        | The new styles                                  | අලුත් styles                                 |
| ok-checkout         | The checkout’s new code                         | Checkout එකේ අලුත් code එක                   |
| ok-logo             | The logo                                        | Logo එක                                    |
| ok-me               | Kai’s account                                   | Kai ගේ account එක                          |
| ok-files            | All of version 2’s files                        | Version 2 එකේ files ඔක්කොම                  |
| ok-page             | The page, fresh from the server                 | Page එක, server එකෙන්ම අලුතින්                 |
| ok-font             | The font, to keep for a year                    | Font එක, අවුරුද්දක් තියාගන්න                     |
| err-500             | An error                                        | Error එකක්                                  |
| failed              | The network can’t be reached                    | Network එකට යන්න බැහැ                       |
| match-app           | Is the app’s code in the cache?                 | App එකේ code එක cache එකේ තියෙනවද?          |
| match-app-new       | Is version 2’s code in the cache?               | Version 2 එකේ code එක cache එකේ තියෙනවද?    |
| match-kettle        | Is the Kettle’s picture in the cache?           | Kettle එකේ picture එක cache එකේ තියෙනවද?    |
| match-mug           | Is the Mug’s picture in the cache?              | Mug එකේ picture එක cache එකේ තියෙනවද?       |
| match-blank         | Get the stand-in picture                        | ඒ වෙනුවට දෙන picture එක ගන්න                 |
| match-style         | Are the styles in the cache?                    | Styles cache එකේ තියෙනවද?                   |
| match-style-hash    | Is there anything by the new name?              | අලුත් නමින් මොනවා හරි තියෙනවද?                   |
| match-checkout      | Is the checkout’s code in the cache?            | Checkout එකේ code එක cache එකේ තියෙනවද?     |
| match-checkout-hash | Is the checkout’s new code in the cache?        | Checkout එකේ අලුත් code එක cache එකේ තියෙනවද? |
| match-logo          | Is the logo in the cache?                       | Logo එක cache එකේ තියෙනවද?                  |
| hit                 | Yes, here it is (HIT)                           | ඔව්, මෙන්න (HIT)                             |
| hit-old             | Yes, here it is: the old one (HIT)              | ඔව්, මෙන්න: පරණ එක (HIT)                     |
| hit-500             | Yes, here it is: the error (HIT)                | ඔව්, මෙන්න: error එක (HIT)                   |
| none                | No, it isn’t here (MISS)                        | නැහැ, මෙතන නැහැ (MISS)                     |
| put-kettle          | Keep a copy of the Kettle’s picture             | Kettle එකේ picture එකේ copy එකක් තියාගන්න     |
| put-pic             | Keep another picture                            | තව picture එකක් තියාගන්න                      |
| put-style-hash      | Keep a copy, under the new name                 | අලුත් නමින් copy එකක් තියාගන්න                    |
| put-logo            | Keep a copy of the logo                         | Logo එකේ copy එකක් තියාගන්න                   |
| put-500             | Keep a copy of the error, by mistake            | වැරදිලා error එකේ copy එකක් තියාගන්න           |
| put-files           | Keep all of version 2’s files                   | Version 2 එකේ files ඔක්කොම තියාගන්න           |
| delete-v1           | Delete version 1’s cache                        | Version 1 එකේ cache එක delete කරන්න         |
| delete-old          | Delete the pictures nobody has asked for lately | මේ ළඟදි කවුරුත් නොඉල්ලපු pictures delete කරන්න    |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge         | English                  | සිංහල                   |
| ------------- | ------------------------ | ---------------------- |
| needs-app     | needs app.1a2b.js        | app.1a2b.js ඕනේ        |
| cache-first   | cache first              | cache first            |
| hit           | here it is: HIT          | මෙන්න තියෙනවා: HIT       |
| two-ms        | there in 2 ms ✓          | 2 ms න් ආවා ✓           |
| not-asked     | not asked                | ඇහුවේ නැහැ              |
| needs-kettle  | needs kettle.png         | kettle.png ඕනේ         |
| miss          | not here: MISS           | මෙතන නැහැ: MISS        |
| asked-once    | asked, just once         | එක පාරක් ඇහුවා           |
| one-each      | one to keep, one to give | එකක් තියලා, එකක් දෙනවා    |
| kept          | copy kept ✓              | copy එක තියාගත්තා ✓      |
| style-changed | style.css, changed       | style.css, වෙනස් වුණා    |
| old-forever   | old style.css, forever ✗ | හැමදාම පරණ style.css ✗ |
| style-hash    | style.8c1d.css           | style.8c1d.css         |
| new-name      | new name: not here       | අලුත් නමක්: මෙතන නැහැ     |
| new-look      | new look ✓               | අලුත් පෙනුම ✓             |
| keep-200      | 200 OK: keep it ✓        | 200 OK: තියාගන්න ✓       |
| skip-500      | 500: don’t keep it       | 500: තියාගන්න එපා        |
| skip-me       | /api/me: don’t keep it   | /api/me: තියාගන්න එපා    |
| good-only     | only good ones in here ✓ | හොඳ ඒවා විතරයි ✓         |
| v2-out        | version 2 is out         | version 2 ආවා          |
| filling       | filling up…              | පිරෙනවා…                |
| in-use        | still in use             | තාම පාවිච්චි වෙනවා        |
| takes-over    | version 2 takes over     | version 2 භාරගන්නවා     |
| deleted       | deleted                  | delete කළා             |
| now-in-use    | in use now ✓             | දැන් මේක ✓              |
| rising        | 500 pictures, and rising | pictures 500, තව එනවා  |
| full          | full ✗                   | පිරිලා ✗                 |
| limit         | keep only 60             | 60ක් විතරක් තියාගන්න        |
| sixty         | 60 pictures ✓            | pictures 60යි ✓         |
| unreachable   | can’t be reached ✗       | යන්න බැහැ ✗             |
| app-hit       | app.1a2b.js: HIT         | app.1a2b.js: HIT       |
| mug-miss      | mug.png: MISS            | mug.png: MISS          |
| stand-in      | use the stand-in         | ඒ වෙනුවට මේක දෙන්න       |
| blank         | a blank picture ✓        | හිස් picture එකක් ✓       |
| from-cache    | app.1a2b.js: from here   | app.1a2b.js: මෙතනින්     |
| from-server   | the page: from here      | page එක: මෙතනින්         |
| year          | font: kept for a year    | font: අවුරුද්දකට          |
| oops          | 500, for a second        | 500, තත්පරේකට           |
| error-kept    | the error, kept ✗        | error එක තියාගත්තා ✗     |
| fixed         | fixed ✓                  | හැදුවා ✓                |
| no-logo       | no logo, for weeks ✗     | සති ගාණක් logo නැහැ ✗    |
| not-kept      | 500: not kept            | 500: තියාගත්තේ නැහැ      |
| again-200     | asked again: 200 ✓       | ආයෙත් ඇහුවා: 200 ✓       |
| logo-kept     | the real logo, kept ✓    | ඇත්ත logo එක තිබ්බා ✓     |
| logo-back     | logo’s back ✓            | logo එක ආවා ✓          |
| new-design    | new design, old names    | අලුත් design, පරණ නම්     |
| style-old     | style.css: old           | style.css: පරණ         |
| checkout-new  | checkout.js: new         | checkout.js: අලුත්       |
| broken        | looks broken ✗           | කැඩිලා වගේ ✗            |
| old-set       | old set, still whole     | පරණ set එක, සම්පූර්ණයි     |
| new-set       | new set, complete        | අලුත් set එක, සම්පූර්ණයි     |
| one-set       | one set at a time        | එකපාරට එක set එකයි      |
| matches       | everything matches ✓     | ඔක්කොම ගැළපෙනවා ✓       |
