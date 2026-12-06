# Stale-While-Revalidate module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/stale-while-revalidate/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [stale-while-revalidate.md](stale-while-revalidate.md).

---

## Main path

## In the browser · Browser එකේ

### 1. The wait at expiry · Expire වුණාම බලන් ඉන්න එක

**Watch:** The laptop’s browser cache holds product 42 with max-age=60. Seventy seconds later the copy is stale (“70 s later · stale”). The shopper opens the page: the browser cache asks the Shop server (If-None-Match: "v7"), the slow server takes 800 ms, and the answer is a 304 (“waited 800 ms for a 304”).

**බලන්න:** Laptop එකේ browser cache එකේ product 42 තියෙනවා max-age=60 එක්ක. තත්පර හැත්තෑවකට පස්සේ copy එක stale (“තත්පර 70කට පස්සේ · stale”). Shopper page එක open කරනවා: browser cache එක Shop server එකෙන් අහනවා (If-None-Match: "v7"), හෙමින් වැඩ කරන server එකට 800 ms යනවා, උත්තරය 304 එකක් (“304 එකකට 800 ms බලන් හිටියා”).

#### Beginner

**In simple words**

Your copy of the catalogue just went out of date. Before you can look at it, someone has to run to the shop and ask “is this still right?”, and you stand at the door until they’re back. The answer was “yes, nothing changed”, but you still had to wait.

**Like in real life**

A fridge that won’t open until someone has phoned the dairy to ask if the milk is still good.

**සරලව කිව්වොත්**

ඔයාගේ catalogue copy එක දැන් පරණයි. ඔයාට ඒක බලන්න කලින්, කවුරුහරි කඩේට දුවලා “මේක තාම හරිද?” කියලා අහන්න ඕනේ, එයා එනකම් ඔයා දොරකඩ ඉන්නවා. උත්තරය “ඔව්, මුකුත් වෙනස් වෙලා නැහැ”, හැබැයි ඔයාට තාමත් බලන් ඉන්න වුණා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කිරි තාම හොඳද කියලා කවුරුහරි කිරි කඩේට call කරලා අහනකම් open කරන්න බැරි fridge එකක් වගේ.

#### Advanced

**How it works**

- **With only max-age,:** a stale copy must be revalidated before it’s used (HTTP Cache-Control, step 3). The visitor who arrives first after expiry pays the whole round trip plus the server’s time.
- **A 304 saves bytes, not time::** the body doesn’t travel, but the wait is the same.
- **Who pays::** on a busy site, a few visitors in every max-age period; on a quiet one, almost every visitor.

**Example**

_Waiting for a 304_

```
0 s     200, Cache-Control: max-age=60        stored, fresh
70 s    stale → If-None-Match: "v7"           the page waits…
870 ms  304 Not Modified                      …800 ms for nothing new
```

**මෙය වැඩ කරන හැටි**

- **max-age විතරක් තියෙද්දී,:** stale copy එකක් පාවිච්චි කරන්න කලින් revalidate කරන්න ඕනේ (HTTP Cache-Control, පියවර 3). Expire වුණාට පස්සේ මුලින්ම එන visitor මුළු round trip එකටයි server එකේ කාලෙටයි ගෙවනවා.
- **304 එකක් ඉතුරු කරන්නේ bytes, කාලය නෙවෙයි::** body එක යන්නේ නැහැ, හැබැයි බලන් ඉන්න කාලය එකයි.
- **ගෙවන්නේ කවුද::** busy site එකක, හැම max-age කාලයකම visitors කිහිප දෙනෙක්; quiet site එකක, හැම visitor කෙනෙක්ම වගේ.

**උදාහරණය**

_304 එකකට බලන් ඉන්නවා_

```
0 s     200, Cache-Control: max-age=60        stored, fresh
70 s    stale → If-None-Match: "v7"           the page waits…
870 ms  304 Not Modified                      …800 ms for nothing new
```

_Words to know:_ Stale, Revalidation · _Message:_ 304 Not Modified, 800 ms later

---

### 2. Stale, but at once · Stale, හැබැයි එතනම

**Watch:** The answer now says Cache-Control: max-age=60, stale-while-revalidate=300. Seventy seconds later the shopper opens the page: the browser cache hands over its stale copy at once (“stale · shown at once”, price 39.00) and, at the same time, asks the Shop server in the background. The price has changed: a new 200 with 35.00 (ETag "v8") is stored (“refreshed · v8 for next time”). The page still shows 39.00 this time.

**බලන්න:** දැන් උත්තරයේ තියෙන්නේ Cache-Control: max-age=60, stale-while-revalidate=300. තත්පර හැත්තෑවකට පස්සේ shopper page එක open කරනවා: browser cache එක ඒකේ stale copy එක එතනම දෙනවා (“stale · එතනම පෙන්නුවා”, මිල 39.00), ඒ වෙලාවෙම background එකේ Shop server එකෙන් අහනවා. මිල වෙනස් වෙලා: 35.00 තියෙන අලුත් 200 එකක් (ETag "v8") තියාගන්නවා (“refresh කළා · v8 ඊළඟ පාරට”). මේ පාර page එකේ තාම 39.00.

#### Beginner

**In simple words**

Now the shop says: “if your copy is a bit old, use it anyway, and we’ll swap it for a new one while you read”. You start reading at once. While you read, a new copy arrives and goes in the cupboard. You’ll see it next time you look.

**Like in real life**

Reading yesterday’s newspaper over breakfast while today’s is being delivered to the doorstep.

**සරලව කිව්වොත්**

දැන් කඩේ කියනවා: “ඔයාගේ copy එක ටිකක් පරණ නම්, කමක් නැහැ ඒකම පාවිච්චි කරන්න, ඔයා කියවන ගමන් අපි අලුත් එකක් දාන්නම්”. ඔයා එතනම කියවන්න පටන් ගන්නවා. කියවන ගමන් අලුත් copy එකක් ඇවිත් අල්මාරියට යනවා. ඒක ඔයා දකින්නේ ඊළඟ පාර බලද්දී.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අද පත්තරේ දොරකඩට ගේන ගමන්, උදේ කෑම කන ගමන් ඊයේ පත්තරේ කියවනවා වගේ.

#### Advanced

**How it works**

- **stale-while-revalidate=N:** (RFC 5861) lets a cache serve a stale response for up to N seconds after it expires, provided it revalidates it in the background, without blocking.
- **In the browser, the refresh is for next time::** the response the page gets is the stale one; the background request only updates the stored copy (web.dev). The page doesn’t learn about 35.00 until its next request.
- **The budget::** max-age plus stale-while-revalidate is the longest a visitor may see an old copy: here 6 minutes.
- **Support::** Chrome 75, Firefox 68, Safari 14 (MDN). Browsers that don’t support it ignore it and fall back to max-age. RFC 5861 is Informational, not a standard, but it’s widely implemented.

**Example**

_The header_

```http
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: max-age=60, stale-while-revalidate=300
ETag: "v7"
```

_What happens 70 s later_

```
70 s   stale, inside the window → the page gets 39.00 at once
       in the background: If-None-Match: "v7" → 200, ETag "v8", price 35.00 (stored)
90 s   the next visit gets 35.00, fresh
```

**මෙය වැඩ කරන හැටි**

- **stale-while-revalidate=N:** (RFC 5861) cache එකකට stale response එකක් expire වුණාට පස්සේ තත්පර N ක් වෙනකම් දෙන්න ඉඩ දෙනවා, block නොකර background එකේ revalidate කරනවා නම්.
- **Browser එකේ, refresh එක ඊළඟ පාරට::** page එකට ලැබෙන response එක stale එක; background request එක update කරන්නේ තියාගත්තු copy එක විතරයි (web.dev). Page එක 35.00 ගැන දැනගන්නේ ඒකේ ඊළඟ request එකේදී.
- **Budget එක::** max-age සහ stale-while-revalidate එකතුව තමයි visitor කෙනෙකුට පරණ copy එකක් පේන්න පුළුවන් උපරිම කාලය: මෙතන විනාඩි 6යි.
- **Support::** Chrome 75, Firefox 68, Safari 14 (MDN). Support නැති browsers ඒක නොසලකා max-age එකට වැටෙනවා. RFC 5861 Informational එකක්, standard එකක් නෙවෙයි, හැබැයි ගොඩක් තැන් වල implement කරලා තියෙනවා.

**උදාහරණය**

_Header එක_

```http
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: max-age=60, stale-while-revalidate=300
ETag: "v7"
```

_තත්පර 70කට පස්සේ වෙන දේ_

```
70 s   stale, inside the window → the page gets 39.00 at once
       in the background: If-None-Match: "v7" → 200, ETag "v8", price 35.00 (stored)
90 s   the next visit gets 35.00, fresh
```

_Words to know:_ stale-while-revalidate, Background revalidation, Staleness budget · _Message:_ Product 42, stale, at once: 39.00

---

### 3. Past the window · Window එකෙන් පස්සේ

**Watch:** The shopper comes back seven minutes after the copy was stored: past max-age plus the window (“7 min later · past the window”). The browser cache may no longer use its copy, so the page waits for the Shop server again (“waited 800 ms”).

**බලන්න:** Copy එක තියාගෙන විනාඩි හතකට පස්සේ shopper ආපහු එනවා: max-age සහ window එක ඉවරයි (“විනාඩි 7 · window එක ඉවරයි”). Browser cache එකට තවදුරටත් ඒකේ copy එක පාවිච්චි කරන්න බැහැ, ඒ නිසා page එක ආයෙත් Shop server එකට බලන් ඉන්නවා (“800 ms බලන් හිටියා”).

#### Beginner

**In simple words**

The “use it anyway” promise has a time limit. If your copy is far too old, the shop wants you to wait for a new one, just like before.

**Like in real life**

Yesterday’s newspaper is fine with breakfast; last week’s isn’t.

**සරලව කිව්වොත්**

“කමක් නැහැ පාවිච්චි කරන්න” කියන පොරොන්දුවට කාල සීමාවක් තියෙනවා. ඔයාගේ copy එක ගොඩක්ම පරණ නම්, කඩේට ඕනේ ඔයා කලින් වගේම අලුත් එකකට බලන් ඉන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

උදේ කෑමට ඊයේ පත්තරේ කමක් නැහැ; ගිය සතියේ එක නම් හරි යන්නේ නැහැ.

#### Advanced

**How it works**

- **After max-age + stale-while-revalidate,:** the copy is “truly stale” (RFC 5861): the next request blocks and is handled normally.
- **The window and the traffic decide who waits.:** A background refresh only happens when a request arrives inside the window. On a quiet page, many visits fall outside it; a longer window helps them, at the cost of older content.
- **Choose both numbers together::** RFC 5861’s example is that with both set to 600, the server must accept a copy up to 20 minutes old.

**Example**

_Three states of one copy_

```
Cache-Control: max-age=60, stale-while-revalidate=300

0–60 s      fresh                  no request
60–360 s    stale, in the window   at once + background refresh
420 s       past the window        wait for the server
```

**මෙය වැඩ කරන හැටි**

- **max-age + stale-while-revalidate වලින් පස්සේ,:** copy එක “ඇත්තටම stale” (RFC 5861): ඊළඟ request එක block වෙලා සාමාන්‍ය විදිහට handle වෙනවා.
- **කවුද බලන් ඉන්නේ කියලා තීරණය කරන්නේ window එකයි traffic එකයි.:** Background refresh එකක් වෙන්නේ window එක ඇතුළේ request එකක් ආවොත් විතරයි. Quiet page එකක, ගොඩක් visits ඒකෙන් පිට වැටෙනවා; දිගු window එකක් ඒ අයට උදව් වෙනවා, පරණ content වල වියදමට.
- **Numbers දෙකම එකට තෝරන්න::** RFC 5861 එකේ උදාහරණය, දෙකම 600 නම්, server එකට විනාඩි 20ක් පරණ copy එකක් භාර ගන්න වෙනවා.

**උදාහරණය**

_එක copy එකක අවස්ථා තුනක්_

```
Cache-Control: max-age=60, stale-while-revalidate=300

0–60 s      fresh                  no request
60–360 s    stale, in the window   at once + background refresh
420 s       past the window        wait for the server
```

_Words to know:_ Staleness budget · _Message:_ 304 Not Modified, 800 ms later

---

## At the CDN · CDN එකේ

### 4. Many shoppers, one refresh · Shoppers ගොඩක්, එක refresh එකක්

**Watch:** The CDN holds the product with max-age=60, stale-while-revalidate=300. Seventy seconds later the laptop and the phone ask for it, both on their first visit today (“empty · first visit”). The CDN answers both at once from its stale copy (“stale · 2 shoppers at once”) and sends one request to the Shop server in the background (“1 refresh in the background”). The next shoppers get the new copy.

**බලන්න:** CDN එකේ product එක තියෙනවා max-age=60, stale-while-revalidate=300 එක්ක. තත්පර හැත්තෑවකට පස්සේ laptop එකයි phone එකයි ඒක ඉල්ලනවා, දෙන්නම අද පළවෙනි visit එකේ (“හිස් · පළවෙනි visit එක”). CDN එක දෙන්නටම ඒකේ stale copy එකෙන් එතනම උත්තර දෙනවා (“stale · shoppers 2ට එතනම”), background එකේ Shop server එකට එක request එකක් යවනවා (“background එකේ refresh 1ක්”). ඊළඟ shoppers ලට අලුත් copy එක ලැබෙනවා.

#### Beginner

**In simple words**

The kiosk’s copy of the catalogue just went out of date. Instead of making everyone in the queue wait, the kiosk hands out the old copy and sends one helper to fetch a new one. Nobody waits, and the shop only has to answer one helper.

**Like in real life**

A café that keeps serving from the pot while one fresh pot brews.

**සරලව කිව්වොත්**

Kiosk එකේ catalogue copy එක දැන් පරණයි. පෝලිමේ හැමෝටම බලන් ඉන්න කියනවා වෙනුවට, kiosk එක පරණ copy එක දීලා අලුත් එකක් ගේන්න එක උදව්කාරයෙක් යවනවා. කවුරුත් බලන් ඉන්නේ නැහැ, කඩේට උත්තර දෙන්න තියෙන්නේ එක උදව්කාරයෙකුට විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් කේතලයක් හැදෙනකම් තියෙන කේතලයෙන්ම දිගටම වත්කරන කෑම කඩයක් වගේ.

#### Advanced

**How it works**

- **At a CDN the gain multiplies::** every shopper inside the window gets an instant answer, and one revalidation refreshes the copy for all of them.
- **Asynchronous at the edge::** Cloudflare, for example, serves the first request after expiry stale with status UPDATING, keeps doing so until the origin answers, then serves HIT.
- **Use max-age with stale-while-revalidate, not s-maxage::** s-maxage forbids shared caches from serving stale (scenario “s-maxage turns it off”). For a longer lifetime at the edge than in browsers, set it in the CDN’s own settings.
- **The window doesn’t change correctness, only who waits::** content may be up to max-age + stale-while-revalidate old either way.

**Example**

_Two shoppers, one refresh_

```
CDN copy: Cache-Control: max-age=60, stale-while-revalidate=300

70 s   laptop → CDN   200, Age: 70   (stale, at once)
70 s   phone  → CDN   200, Age: 70   (stale, at once)
       CDN → Shop server: If-None-Match: "v7"   (one request, in the background)
72 s   anyone → CDN   200, Age: 1    (refreshed)
```

**මෙය වැඩ කරන හැටි**

- **CDN එකකදී වාසිය ගුණ වෙනවා::** window එක ඇතුළේ හැම shopper කෙනෙකුටම එතනම උත්තරයක් ලැබෙනවා, එක revalidation එකක් ඒ හැමෝටම copy එක refresh කරනවා.
- **Edge එකේ asynchronous::** උදාහරණයක් විදිහට Cloudflare expire වුණාට පස්සේ එන පළවෙනි request එකට UPDATING status එකත් එක්ක stale දෙනවා, origin එක උත්තර දෙනකම් ඒ විදිහටම කරනවා, ඊට පස්සේ HIT දෙනවා.
- **s-maxage නෙවෙයි, stale-while-revalidate එක්ක max-age පාවිච්චි කරන්න::** s-maxage shared caches වලට stale දෙන එක තහනම් කරනවා (scenario “s-maxage ඒක නවත්තනවා”). Browsers වලට වඩා edge එකේ දිගු කාලයක් ඕනේ නම්, ඒක CDN එකේම settings වල දාන්න.
- **Window එක වෙනස් කරන්නේ කවුද බලන් ඉන්නේ කියන එක විතරයි, නිවැරදිභාවය නෙවෙයි::** කොහොම වුණත් content max-age + stale-while-revalidate වෙනකම් පරණ වෙන්න පුළුවන්.

**උදාහරණය**

_Shoppers දෙන්නෙක්, එක refresh එකක්_

```
CDN copy: Cache-Control: max-age=60, stale-while-revalidate=300

70 s   laptop → CDN   200, Age: 70   (stale, at once)
70 s   phone  → CDN   200, Age: 70   (stale, at once)
       CDN → Shop server: If-None-Match: "v7"   (one request, in the background)
72 s   anyone → CDN   200, Age: 1    (refreshed)
```

_Words to know:_ Background revalidation, Age · _Message:_ Product 42 from the CDN, stale: Age 70

---

### 5. When the server fails: stale-if-error · Server එක fail වුණාම: stale-if-error

**Watch:** The answer also says stale-if-error=3600. Fifteen minutes later, past the stale-while-revalidate window, the phone asks. The CDN tries the Shop server, which answers 500 (“500 · server error”). Instead of passing the error on, the CDN serves its old copy (“stale-if-error · Age: 900”), and the phone shows the product (“product shown · not an error”).

**බලන්න:** උත්තරයේ stale-if-error=3600 කියලත් තියෙනවා. විනාඩි පහළොවකට පස්සේ, stale-while-revalidate window එක ඉවර වෙලා, phone එක අහනවා. CDN එක Shop server එකට try කරනවා, ඒක 500 කියලා උත්තර දෙනවා (“500 · server error”). Error එක ඉස්සරහට යවනවා වෙනුවට, CDN එක ඒකේ පරණ copy එක දෙනවා (“stale-if-error · Age: 900”), phone එක product එක පෙන්නනවා (“product එක පේනවා · error නැහැ”).

#### Beginner

**In simple words**

The shop is closed for a while. Instead of telling you “sorry, nothing today”, the kiosk gives you its old copy of the catalogue. It’s a bit out of date, but much better than nothing.

**Like in real life**

The radio replays yesterday’s weather forecast when the weather station is off the air.

**සරලව කිව්වොත්**

කඩේ ටික වෙලාවකට වහලා. “සමාවෙන්න, අද මුකුත් නැහැ” කියනවා වෙනුවට, kiosk එක ඔයාට ඒකේ පරණ catalogue copy එක දෙනවා. ඒක ටිකක් පරණයි, හැබැයි මුකුත් නැති එකට වඩා ගොඩක් හොඳයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කාලගුණ මධ්‍යස්ථානය off air වුණාම radio එක ඊයේ කාලගුණ අනාවැකිය ආයෙ කියනවා වගේ.

#### Advanced

**How it works**

- **stale-if-error=N:** (RFC 5861): when revalidation meets an error, the cache may serve the stale copy for up to N seconds after it expired. Errors here are 500, 502, 503 and 504 (and a server it can’t reach); a 404 is a real answer and replaces the copy.
- **After N,:** the error goes through. Here: up to 60 + 3600 seconds after the copy was made.
- **Mostly a CDN feature::** MDN’s browser-compatibility data has no entry for it. Cloudflare documents it, and ignores it when s-maxage, must-revalidate or no-cache apply.
- **It hides outages from users, not from you::** watch the origin’s errors, or the CDN can quietly serve old content for an hour.

**Example**

_An error, answered with the old copy_

```http
Cache-Control: max-age=60, stale-while-revalidate=300, stale-if-error=3600

GET /api/products/42           (from the CDN to the Shop server, 900 s later)
HTTP/1.1 500 Internal Server Error

HTTP/1.1 200 OK                (from the CDN to the phone)
Age: 900
```

**මෙය වැඩ කරන හැටි**

- **stale-if-error=N:** (RFC 5861): revalidation එකට error එකක් ආවොත්, cache එකට stale copy එක expire වුණාට පස්සේ තත්පර N ක් වෙනකම් දෙන්න පුළුවන්. මෙතන errors කියන්නේ 500, 502, 503 සහ 504 (සහ යන්න බැරි server එකක්); 404 එකක් ඇත්ත උත්තරයක්, ඒක copy එක replace කරනවා.
- **N වලින් පස්සේ,:** error එක යනවා. මෙතන: copy එක හැදුවට පස්සේ තත්පර 60 + 3600 වෙනකම්.
- **ගොඩක්ම CDN feature එකක්::** MDN එකේ browser-compatibility data වල ඒකට entry එකක් නැහැ. Cloudflare ඒක document කරනවා, s-maxage, must-revalidate හරි no-cache හරි තියෙද්දී ඒක නොසලකා හරිනවා.
- **ඒක outages හංගන්නේ users ලගෙන්, ඔයාගෙන් නෙවෙයි::** origin එකේ errors බලාගෙන ඉන්න, නැත්නම් CDN එක පැයක් තිස්සේ නිහඬව පරණ content දෙන්න පුළුවන්.

**උදාහරණය**

_Error එකකට පරණ copy එකෙන් උත්තර_

```http
Cache-Control: max-age=60, stale-while-revalidate=300, stale-if-error=3600

GET /api/products/42           (from the CDN to the Shop server, 900 s later)
HTTP/1.1 500 Internal Server Error

HTTP/1.1 200 OK                (from the CDN to the phone)
Age: 900
```

_Words to know:_ stale-if-error · _Message:_ Product 42, stale-if-error: Age 900

---

## In the app · App එකේ

### 6. The same idea in a data library · Data library එකක එකම අදහස

**Watch:** The shopper comes back to the tab. The Product card already has the product in the library’s memory cache and shows it at once (“cached 39.00 · shown at once”). Because the data counts as stale, the card refetches through the browser cache and the CDN to the Shop server (the API is no-cache here, so the request goes all the way). The new price comes back and the card re-renders (“re-rendered · 35.00”), on the same visit.

**බලන්න:** Shopper tab එකට ආපහු එනවා. Product card එකේ library එකේ memory cache එකේ product එක දැනටමත් තියෙනවා, ඒක එතනම පෙන්නනවා (“cache 39.00 · එතනම පෙන්නුවා”). Data stale කියලා ගණන් කරන නිසා, card එක browser cache එකයි CDN එකයි හරහා Shop server එකට refetch කරනවා (මෙතන API එක no-cache, ඒ නිසා request එක මුළු පාරම යනවා). අලුත් මිල ඇවිත් card එක re-render වෙනවා (“re-render කළා · 35.00”), එකම visit එකේදී.

#### Beginner

**In simple words**

The card on the page remembers what it showed last time and shows it straight away. Then it quietly asks the shop again, and if anything changed, it updates itself while you watch. No blank card, no spinner.

**Like in real life**

A scoreboard that shows the last score at once, then changes the number when the new score comes in.

**සරලව කිව්වොත්**

Page එකේ card එකට කලින් පාර පෙන්නපු දේ මතකයි, ඒක එතනම පෙන්නනවා. ඊට පස්සේ ඒක නිහඬව ආයෙත් කඩෙන් අහනවා, මොනවා හරි වෙනස් වෙලා නම්, ඔයා බලන් ඉන්න ගමන්ම තමන්වම update කරනවා. හිස් card එකක් නැහැ, spinner එකක් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අන්තිම score එක එතනම පෙන්නලා, අලුත් score එක ආවාම number එක වෙනස් කරන scoreboard එකක් වගේ.

#### Advanced

**How it works**

- **SWR:** is named after the HTTP directive: it “first returns the data from cache (stale), then sends the request (revalidate), and finally comes with the up-to-date data again”. It revalidates on focus by default and dedupes identical requests within 2 seconds.
- **TanStack Query:** treats cached data as stale by default (staleTime: 0) and refetches stale queries in the background when a component mounts, the window is refocused or the network reconnects. Unused queries are dropped after 5 minutes (gcTime).
- **The difference from the HTTP directive::** the library updates the page on the same visit; the browser’s HTTP cache only updates its stored copy for next time.

**Example**

_SWR and TanStack Query_

```
// SWR
const { data } = useSWR("/api/products/42", fetcher);

// TanStack Query
const { data } = useQuery({
  queryKey: ["product", 42],
  queryFn: () => fetch("/api/products/42").then((r) => r.json()),
  staleTime: 0, // the default: stale at once, refetched on focus
});
```

**මෙය වැඩ කරන හැටි**

- **SWR:** නම ලැබුණේ HTTP directive එකෙන්: ඒක “first returns the data from cache (stale), then sends the request (revalidate), and finally comes with the up-to-date data again”. Default විදිහට focus වෙද්දී revalidate කරනවා, තත්පර 2ක් ඇතුළේ එකම requests dedupe කරනවා.
- **TanStack Query:** default විදිහට cache කරපු data stale කියලා සලකනවා (staleTime: 0), component එකක් mount වෙද්දී, window එක ආයෙ focus වෙද්දී හරි network එක reconnect වෙද්දී හරි stale queries background එකේ refetch කරනවා. පාවිච්චි නොකරන queries විනාඩි 5කට පස්සේ අයින් කරනවා (gcTime).
- **HTTP directive එකෙන් වෙනස::** library එක page එක එකම visit එකේදී update කරනවා; browser එකේ HTTP cache එක update කරන්නේ ඊළඟ පාරට තියාගත්තු copy එක විතරයි.

**උදාහරණය**

_SWR සහ TanStack Query_

```
// SWR
const { data } = useSWR("/api/products/42", fetcher);

// TanStack Query
const { data } = useQuery({
  queryKey: ["product", 42],
  queryFn: () => fetch("/api/products/42").then((r) => r.json()),
  staleTime: 0, // the default: stale at once, refetched on focus
});
```

_Words to know:_ Data library, staleTime, Refetch on focus · _Message:_ Product 42, no-cache: 35.00

---

### 7. Two caches stacked · එකට උඩින් එකක් caches දෙකක්

**Watch:** The API now sends max-age=60. Twenty seconds later the shopper refocuses the tab, and the Product card refetches. Its fetch() goes through the browser cache, which still has a fresh copy and answers it without any request (“answered by the HTTP cache”). The card “refetched”, but the price didn’t change (“refetch · same old 39.00”).

**බලන්න:** දැන් API එක max-age=60 යවනවා. තත්පර විස්සකට පස්සේ shopper tab එක ආයෙ focus කරනවා, Product card එක refetch කරනවා. ඒකේ fetch() එක browser cache එක හරහා යනවා, ඒකේ තාම fresh copy එකක් තියෙනවා, කිසිම request එකක් නැතුව ඒකෙන් උත්තර දෙනවා (“HTTP cache එකෙන් උත්තර”). Card එක “refetch කළා”, හැබැයි මිල වෙනස් වුණේ නැහැ (“refetch · තාම පරණ 39.00”).

#### Beginner

**In simple words**

The card asks for a new copy, but the cupboard says: “I’ve got one that’s still good, here you go”. The card thinks it got a fresh answer. Nobody actually asked the shop.

**Like in real life**

Asking a friend to check the train times online, and they read them off the screenshot they took a minute ago.

**සරලව කිව්වොත්**

Card එක අලුත් copy එකක් ඉල්ලනවා, හැබැයි අල්මාරිය කියනවා: “මා ළඟ තාම හොඳ එකක් තියෙනවා, මෙන්න”. Card එක හිතන්නේ ඒකට අලුත් උත්තරයක් ලැබුණා කියලා. ඇත්තටම කවුරුත් කඩෙන් ඇහුවේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

යාළුවෙකුට online කෝච්චි වෙලාවල් බලන්න කියනවා, එයා ඒවා කියවන්නේ විනාඩියකට කලින් ගත්තු screenshot එකෙන්.

#### Advanced

**How it works**

- **fetch() uses the HTTP cache by default,:** so a library’s refetch can be answered from a fresh HTTP copy without reaching the network. The library’s staleTime and the server’s max-age add up.
- **Pick one place to tune freshness::** for data a library manages, send no-cache (with an ETag, so most checks are a small 304) and set staleTime in the app; or pass { cache: "no-cache" } to fetch() in the query function.
- **In DevTools,:** a refetch answered from the HTTP cache shows “(disk cache)” or “(memory cache)” in Chrome’s Size column.

**Example**

_A refetch that never left the browser_

```
// The server: Cache-Control: max-age=60
// The app:    staleTime: 0 → a refetch on focus…
// …answered from the HTTP cache for up to 60 s, so nothing new appears.

queryFn: () => fetch("/api/products/42", { cache: "no-cache" }).then((r) => r.json()),
```

**මෙය වැඩ කරන හැටි**

- **fetch() default විදිහට HTTP cache එක පාවිච්චි කරනවා,:** ඒ නිසා library එකක refetch එකකට network එකට නොගිහින් fresh HTTP copy එකකින් උත්තර ලැබෙන්න පුළුවන්. Library එකේ staleTime එකයි server එකේ max-age එකයි එකතු වෙනවා.
- **Freshness tune කරන්න එක තැනක් තෝරන්න::** library එකක් manage කරන data වලට no-cache යවන්න (ETag එකක් එක්ක, එතකොට ගොඩක් checks පොඩි 304 එකක්) සහ app එකේ staleTime දාන්න; නැත්නම් query function එකේ fetch() එකට { cache: "no-cache" } දෙන්න.
- **DevTools වල,:** HTTP cache එකෙන් උත්තර දුන්න refetch එකක Chrome එකේ Size column එකේ “(disk cache)” හරි “(memory cache)” හරි පේනවා.

**උදාහරණය**

_කවදාවත් browser එකෙන් පිට නොගිය refetch එකක්_

```
// The server: Cache-Control: max-age=60
// The app:    staleTime: 0 → a refetch on focus…
// …answered from the HTTP cache for up to 60 s, so nothing new appears.

queryFn: () => fetch("/api/products/42", { cache: "no-cache" }).then((r) => r.json()),
```

_Words to know:_ Cache layers · _Message:_ Product 42 from the HTTP cache: 39.00

---

### 8. Choosing the windows · Windows තෝරන එක

**Watch:** The laptop opens the product page. The description, sent with max-age=3600, stale-while-revalidate=86400, comes straight from the browser cache although it’s stale (“description · stale is fine”). The price, sent with no-cache, is checked with the Shop server first (“price · checked · 304”).

**බලන්න:** Laptop එක product page එක open කරනවා. max-age=3600, stale-while-revalidate=86400 එක්ක ආපු description එක stale වුණත් කෙලින්ම browser cache එකෙන් එනවා (“description · stale කමක් නැහැ”). no-cache එක්ක ආපු මිල මුලින් Shop server එකෙන් check කරනවා (“මිල · check කළා · 304”).

#### Beginner

**In simple words**

Some things can be a bit old and nobody minds: the description of a kettle hardly ever changes. Other things must be right every time: the price you’ll pay. So the shop gives each one its own rule.

**Like in real life**

A printed menu can be a week old, but the waiter tells you today’s specials.

**සරලව කිව්වොත්**

සමහර දේවල් ටිකක් පරණ වුණාට කාටවත් ප්‍රශ්නයක් නැහැ: kettle එකක description එක වෙනස් වෙන්නේ නැති තරම්. අනිත් දේවල් හැම පාරම හරි වෙන්න ඕනේ: ඔයා ගෙවන මිල. ඒ නිසා කඩේ හැම එකකටම තමන්ගේම නීතියක් දෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Print කරපු menu එකක් සතියක් පරණ වෙන්න පුළුවන්, හැබැයි waiter අද specials කියනවා.

#### Advanced

**How it works**

- **Ask “how old may this be?”:** and set max-age + stale-while-revalidate to that. Good fits: descriptions, images, headlines, recommendations, weather.
- **Poor fits::** prices at checkout, stock levels, balances, anything a user has just changed. Use no-cache with an ETag, or keep the window short and confirm on the server (scenario “A price that’s too stale”).
- **Personal data:** still needs private; stale-while-revalidate doesn’t change who may store a copy.
- **In a service worker,:** the same strategy is Workbox’s StaleWhileRevalidate: you control the cache and can tell the page when a newer copy arrives (the Service Worker Cache module).

**Example**

_One rule per resource_

```http
GET /api/products/42/description
Cache-Control: max-age=3600, stale-while-revalidate=86400

GET /api/products/42/price
Cache-Control: no-cache
ETag: "p12"
```

**මෙය වැඩ කරන හැටි**

- **“මේක කොච්චර පරණ වෙන්න පුළුවන්ද?” කියලා අහන්න:** සහ max-age + stale-while-revalidate ඒකට දාන්න. හොඳට ගැළපෙන ඒවා: descriptions, images, headlines, recommendations, කාලගුණය.
- **නොගැළපෙන ඒවා::** checkout එකේ මිල, stock levels, balances, user කෙනෙක් දැන් වෙනස් කරපු ඕනම දෙයක්. ETag එකක් එක්ක no-cache පාවිච්චි කරන්න, නැත්නම් window එක කෙටි කරලා server එකේ confirm කරන්න (scenario “ගොඩක් පරණ මිලක්”).
- **පෞද්ගලික data වලට:** තාමත් private ඕනේ; copy එකක් තියාගන්න පුළුවන් කාටද කියන එක stale-while-revalidate වෙනස් කරන්නේ නැහැ.
- **Service worker එකක,:** එකම strategy එක Workbox එකේ StaleWhileRevalidate: cache එක ඔයාගේ පාලනයේ, අලුත් copy එකක් ආවාම page එකට කියන්නත් පුළුවන් (Service Worker Cache module එක).

**උදාහරණය**

_Resource එකකට එක නීතියක්_

```http
GET /api/products/42/description
Cache-Control: max-age=3600, stale-while-revalidate=86400

GET /api/products/42/price
Cache-Control: no-cache
ETag: "p12"
```

_Words to know:_ Staleness budget, stale-while-revalidate · _Message:_ The description, stale, at once

---

## Scenarios

## Scenario: s-maxage turns it off · s-maxage ඒක නවත්තනවා

The server adds s-maxage for the CDN. Shared caches may then no longer serve stale, so at expiry every shopper waits again.

Server එක CDN එකට s-maxage එකතු කරනවා. එතකොට shared caches වලට stale දෙන්න බැහැ, ඒ නිසා expire වුණාම හැම shopper ම ආයෙත් බලන් ඉන්නවා.

### 1. Everyone waits · හැමෝම බලන් ඉන්නවා

**Watch:** The Shop server sends Cache-Control: s-maxage=60, stale-while-revalidate=300, meaning to give the CDN its own lifetime. Seventy seconds later the laptop and the phone ask. The CDN may not serve its stale copy, so both wait while it checks with the Shop server (“EXPIRED · everyone waits”; “waited 800 ms” on both shoppers).

**බලන්න:** Shop server එක Cache-Control: s-maxage=60, stale-while-revalidate=300 යවනවා, CDN එකට තමන්ගේම කාලයක් දෙන්න හිතාගෙන. තත්පර හැත්තෑවකට පස්සේ laptop එකයි phone එකයි අහනවා. CDN එකට ඒකේ stale copy එක දෙන්න බැහැ, ඒ නිසා ඒක Shop server එකෙන් check කරනකම් දෙන්නම බලන් ඉන්නවා (“EXPIRED · හැමෝම බලන් ඉන්නවා”; shoppers දෙන්නටම “800 ms බලන් හිටියා”).

#### Beginner

**In simple words**

The shop wrote “kiosk: keep it for one minute” on the catalogue, and that special kiosk rule also says “never hand out an old one”. So when it goes out of date, the whole queue waits again.

**Like in real life**

A café rule that says “throw the pot away the minute it’s old”: everyone waits for the next one to brew.

**සරලව කිව්වොත්**

කඩේ catalogue එකේ “kiosk: විනාඩියක් තියාගන්න” කියලා ලිව්වා, ඒ විශේෂ kiosk නීතියේ “කවදාවත් පරණ එකක් දෙන්න එපා” කියලත් තියෙනවා. ඒ නිසා ඒක පරණ වුණාම, මුළු පෝලිමම ආයෙත් බලන් ඉන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“කේතලය පරණ වුණු ගමන් විසි කරන්න” කියන කෑම කඩ නීතියක් වගේ: ඊළඟ එක හැදෙනකම් හැමෝම බලන් ඉන්නවා.

#### Advanced

**How it works**

- **s-maxage carries proxy-revalidate’s meaning::** a shared cache must not reuse a stale copy without revalidating it, and RFC 9111 §4.2.4 forbids serving stale when that applies.
- **Cloudflare lists:** s-maxage, must-revalidate, proxy-revalidate and no-cache as directives that turn stale serving off (EXPIRED instead of UPDATING).
- **The fix::** max-age=60, stale-while-revalidate=300, and the CDN’s own settings for a longer edge lifetime.

**Example**

_Off and on_

```
Cache-Control: s-maxage=60, stale-while-revalidate=300   ← stale serving off at the CDN
Cache-Control: max-age=60, stale-while-revalidate=300    ← works
```

**මෙය වැඩ කරන හැටි**

- **s-maxage එකට proxy-revalidate එකේ තේරුමත් තියෙනවා::** shared cache එකකට stale copy එකක් revalidate නොකර ආයෙ පාවිච්චි කරන්න බැහැ, ඒක අදාළ වෙද්දී RFC 9111 §4.2.4 stale දෙන එක තහනම් කරනවා.
- **Cloudflare list කරනවා:** s-maxage, must-revalidate, proxy-revalidate සහ no-cache stale දෙන එක නවත්තන directives විදිහට (UPDATING වෙනුවට EXPIRED).
- **විසඳුම::** max-age=60, stale-while-revalidate=300, සහ දිගු edge කාලයකට CDN එකේම settings.

**උදාහරණය**

_Off සහ on_

```
Cache-Control: s-maxage=60, stale-while-revalidate=300   ← stale serving off at the CDN
Cache-Control: max-age=60, stale-while-revalidate=300    ← works
```

_Words to know:_ stale-while-revalidate, Stale · _Message:_ Product 42, after the wait

---

## Scenario: A price that’s too stale · ගොඩක් පරණ මිලක්

A day-long window on the price. The price goes up, the page still shows the old one, and checkout charges the new one.

මිලට දවසක window එකක්. මිල වැඩි වෙනවා, page එක තාම පරණ එක පෙන්නනවා, checkout එක අලුත් එක අය කරනවා.

### 1. The page says 39.00, checkout charges 45.00 · Page එකේ 39.00, checkout එකේ 45.00

**Watch:** The price is sent with max-age=3600, stale-while-revalidate=86400. The shop raises the kettle to 45.00 (“price now 45.00”). Two hours later the shopper opens the page: the stale copy shows 39.00 at once (“page shows 39.00”), and the background refresh stores 45.00 for next time. The shopper checks out: POST /api/checkout isn’t cached, and the Shop server charges the real price (“charged 45.00”).

**බලන්න:** මිල යවන්නේ max-age=3600, stale-while-revalidate=86400 එක්ක. කඩේ kettle එකේ මිල 45.00 කරනවා (“දැන් මිල 45.00”). පැය දෙකකට පස්සේ shopper page එක open කරනවා: stale copy එක එතනම 39.00 පෙන්නනවා (“page එකේ 39.00”), background refresh එක 45.00 ඊළඟ පාරට තියාගන්නවා. Shopper checkout කරනවා: POST /api/checkout cache වෙන්නේ නැහැ, Shop server එක ඇත්ත මිල අය කරනවා (“45.00 අය කළා”).

#### Beginner

**In simple words**

The price tag on the shelf was from yesterday. At the till you pay today’s price, and that’s a nasty surprise.

**Like in real life**

A menu outside a café with old prices: you only find out at the till that they went up.

**සරලව කිව්වොත්**

Shelf එකේ තිබ්බ මිල tag එක ඊයේ එකක්. Till එකේදී ඔයා ගෙවන්නේ අද මිල, ඒක නරක surprise එකක්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩේ එළියේ පරණ මිල තියෙන menu එකක් වගේ: මිල වැඩි වුණා කියලා දැනගන්නේ till එකේදී.

#### Advanced

**How it works**

- **A day-long window on a price:** lets any visitor see a price up to 25 hours old.
- **The server must always use its own current price at checkout:** (it does here), and the page should show the price it will charge: a short or no window on prices, no-cache, or a “price changed” message when the checkout answer differs.

**Example**

_What the shopper sees and pays_

```
price: Cache-Control: max-age=3600, stale-while-revalidate=86400

the page (stale copy, at once)      39.00
POST /api/checkout (never cached)   charged 45.00
```

**මෙය වැඩ කරන හැටි**

- **මිලකට දවසක window එකක්:** ඕනම visitor කෙනෙකුට පැය 25ක් පරණ මිලක් බලන්න ඉඩ දෙනවා.
- **Checkout එකේදී server එක හැමවෙලේම තමන්ගේම දැනට තියෙන මිල පාවිච්චි කරන්න ඕනේ:** (මෙතන ඒක කරනවා), page එකත් අය කරන මිලම පෙන්නන්න ඕනේ: මිල වලට කෙටි window එකක් හරි window එකක් නැති එක හරි, no-cache, නැත්නම් checkout උත්තරය වෙනස් නම් “මිල වෙනස් වුණා” message එකක්.

**උදාහරණය**

_Shopper දකින දේයි ගෙවන දේයි_

```
price: Cache-Control: max-age=3600, stale-while-revalidate=86400

the page (stale copy, at once)      39.00
POST /api/checkout (never cached)   charged 45.00
```

_Words to know:_ Staleness budget · _Message:_ Order placed: charged 45.00

---

## Parts of the scene

### Laptop (laptop)

|                   | English                                                                                                                                                                         | සිංහල                                                                                                                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                                                          | Client                                                                                                                                                                              |
| Simple summary    | A shopper using the shop’s website on a laptop.                                                                                                                                 | Laptop එකකින් කඩේ website එක පාවිච්චි කරන shopper කෙනෙක්.                                                                                                                                 |
| Like in real life | Like you at home, opening the shop’s catalogue.                                                                                                                                 | ගෙදර ඉඳන් කඩේ catalogue එක open කරන ඔයා වගේ.                                                                                                                                         |
| What it does      | Opens the product page; Checks out                                                                                                                                              | Product page එක open කරනවා; Checkout කරනවා                                                                                                                                          |
| Talks to          | Browser cache                                                                                                                                                                   | Browser cache                                                                                                                                                                       |
| Technical summary | The browser; its requests go through the HTTP cache, which may answer with a stale copy and refresh it in the background.                                                       | Browser එක; ඒකේ requests HTTP cache එක හරහා යනවා, ඒකට stale copy එකකින් උත්තර දීලා background එකේ refresh කරන්න පුළුවන්.                                                                    |
| How it works      | Each request first meets the browser’s HTTP cache. Inside a stale-while-revalidate window the page gets the stale copy at once; the refreshed copy is used on the next request. | හැම request එකක්ම මුලින්ම browser එකේ HTTP cache එකට යනවා. stale-while-revalidate window එක ඇතුළේ page එකට stale copy එක එතනම ලැබෙනවා; refresh කරපු copy එක පාවිච්චි වෙන්නේ ඊළඟ request එකේදී. |
| Responsibilities  | Load pages and data; Send checkout requests, which are never cached                                                                                                             | Pages සහ data load කරන්න; කවදාවත් cache නොවෙන checkout requests යවන්න                                                                                                                  |
| Inputs            | Answers from the browser cache or the network                                                                                                                                   | Browser cache එකෙන් හරි network එකෙන් හරි එන උත්තර                                                                                                                                       |
| Outputs           | Requests, through the browser cache                                                                                                                                             | Browser cache එක හරහා යන requests                                                                                                                                                   |
| Examples          | stale · shown at once; waited 800 ms for a 304                                                                                                                                  | stale · එතනම පෙන්නුවා; 304 එකකට 800 ms බලන් හිටියා                                                                                                                                       |
| Advantages        | No wait inside the window                                                                                                                                                       | Window එක ඇතුළේ බලන් ඉන්න ඕනේ නැහැ                                                                                                                                                     |
| Limitations       | Sees the old copy on this visit; the new one only next time                                                                                                                     | මේ visit එකේදී පරණ copy එක පේනවා; අලුත් එක ඊළඟ පාර විතරයි                                                                                                                                |
| Technologies      | Chrome 75+, Firefox 68+ and Safari 14+ support stale-while-revalidate                                                                                                           |                                                                                                                                                                                     |

### Product card (card)

|                   | English                                                                                                                                                                                                                                   | සිංහල                                                                                                                                                                                                                                           |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Data hook                                                                                                                                                                                                                                 | Data hook                                                                                                                                                                                                                                      |
| Simple summary    | The box on the page that shows the kettle and its price.                                                                                                                                                                                  | Page එකේ kettle එකයි ඒකේ මිලයි පෙන්නන කොටුව.                                                                                                                                                                                                        |
| Like in real life | Like a scoreboard that shows the last score, then updates when a new one comes.                                                                                                                                                           | අන්තිම score එක පෙන්නලා, අලුත් එකක් ආවාම update වෙන scoreboard එකක් වගේ.                                                                                                                                                                              |
| What it does      | Shows what it had last time, at once; Asks again and updates itself                                                                                                                                                                       | කලින් පාර තිබ්බ දේ එතනම පෙන්නනවා; ආයෙ අහලා තමන්වම update කරනවා                                                                                                                                                                                       |
| Talks to          | Browser cache                                                                                                                                                                                                                             | Browser cache                                                                                                                                                                                                                                  |
| Technical summary | A component using a data library: it shows cached data at once, refetches stale data in the background, and re-renders with the result.                                                                                                   | Data library එකක් පාවිච්චි කරන component එකක්: cache කරපු data එතනම පෙන්නනවා, stale data background එකේ refetch කරනවා, ප්‍රතිඵලයත් එක්ක re-render වෙනවා.                                                                                                  |
| How it works      | The library keeps answers in memory by key. Stale queries refetch on mount, window focus and reconnect (TanStack Query) or on focus (SWR); the component re-renders when new data arrives. Its fetch() still goes through the HTTP cache. | Library එක උත්තර key එකෙන් memory එකේ තියාගන්නවා. Stale queries mount, window focus සහ reconnect වෙද්දී (TanStack Query) හරි focus වෙද්දී (SWR) refetch වෙනවා; අලුත් data ආවාම component එක re-render වෙනවා. ඒකේ fetch() එක තාමත් HTTP cache එක හරහා යනවා. |
| Responsibilities  | Show cached data without a spinner; Refetch stale data in the background; Re-render when the data changes                                                                                                                                 | Spinner එකක් නැතුව cache කරපු data පෙන්නන්න; Stale data background එකේ refetch කරන්න; Data වෙනස් වුණාම re-render වෙන්න                                                                                                                                  |
| Inputs            | The library’s memory cache; Answers to fetch()                                                                                                                                                                                            | Library එකේ memory cache එක; fetch() වලට එන උත්තර                                                                                                                                                                                               |
| Outputs           | Refetches, through the browser cache; A re-rendered card                                                                                                                                                                                  | Browser cache එක හරහා refetches; Re-render වුණු card එකක්                                                                                                                                                                                         |
| Examples          | cached 39.00 · shown at once; re-rendered · 35.00                                                                                                                                                                                         | cache 39.00 · එතනම පෙන්නුවා; re-render කළා · 35.00                                                                                                                                                                                               |
| Advantages        | Updates the page on the same visit; No loading spinner for known data                                                                                                                                                                     | එකම visit එකේදී page එක update කරනවා; දන්න data වලට loading spinner නැහැ                                                                                                                                                                         |
| Limitations       | A fresh HTTP copy can answer its refetch, so nothing new appears                                                                                                                                                                          | Fresh HTTP copy එකකට ඒකේ refetch එකට උත්තර දෙන්න පුළුවන්, එතකොට අලුත් මුකුත් පේන්නේ නැහැ                                                                                                                                                                  |
| Technologies      | SWR (useSWR), TanStack Query (useQuery)                                                                                                                                                                                                   |                                                                                                                                                                                                                                                |

### Browser cache (browser-cache)

|                   | English                                                                                                                                                      | සිංහල                                                                                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Private cache                                                                                                                                                | Private cache                                                                                                                                       |
| Simple summary    | The browser’s own cupboard of copies.                                                                                                                        | Browser එකේම copies අල්මාරිය.                                                                                                                         |
| Like in real life | Like a cupboard at home where you keep yesterday’s newspaper.                                                                                                | ඊයේ පත්තරේ තියාගන්න ගෙදර අල්මාරියක් වගේ.                                                                                                                  |
| What it does      | Hands over a slightly old copy at once; Fetches a new one while you read                                                                                     | ටිකක් පරණ copy එකක් එතනම දෙනවා; ඔයා කියවන ගමන් අලුත් එකක් ගේනවා                                                                                             |
| Talks to          | Laptop; Product card; CDN; Shop server                                                                                                                       | Laptop; Product card; CDN; Shop server                                                                                                              |
| Technical summary | A private HTTP cache that honours stale-while-revalidate: stale copies inside the window are served at once and refreshed in the background, for next time.  | stale-while-revalidate පිළිපදින private HTTP cache එකක්: window එක ඇතුළේ stale copies එතනම දීලා background එකේ refresh කරනවා, ඊළඟ පාරට.                   |
| How it works      | Fresh: answered at once. Stale inside the window: answered at once plus a background revalidation. Stale past the window: the request waits for the network. | Fresh: එතනම උත්තර දෙනවා. Window එක ඇතුළේ stale: එතනම උත්තරයක් සහ background revalidation එකක්. Window එකෙන් පස්සේ stale: request එක network එකට බලන් ඉන්නවා. |
| Responsibilities  | Serve fresh and in-window stale copies; Revalidate in the background; Wait for the network past the window                                                   | Fresh සහ window එක ඇතුළේ stale copies දෙන්න; Background එකේ revalidate කරන්න; Window එකෙන් පස්සේ network එකට බලන් ඉන්න                                     |
| Inputs            | Requests from the page and the data library; Responses with Cache-Control                                                                                    | Page එකෙනුයි data library එකෙනුයි එන requests; Cache-Control එක්ක responses                                                                              |
| Outputs           | Stored copies; Background revalidations                                                                                                                      | තියාගත්තු copies; Background revalidations                                                                                                             |
| Examples          | refreshed · v8 for next time; answered by the HTTP cache                                                                                                     | refresh කළා · v8 ඊළඟ පාරට; HTTP cache එකෙන් උත්තර                                                                                                     |
| Advantages        | Hides the server’s latency inside the window                                                                                                                 | Window එක ඇතුළේ server එකේ latency හංගනවා                                                                                                            |
| Limitations       | Only helps this one browser; Ignores the window in browsers without support                                                                                  | උදව් වෙන්නේ මේ browser එකට විතරයි; Support නැති browsers window එක නොසලකා හරිනවා                                                                          |
| Technologies      | The HTTP cache built into every browser                                                                                                                      |                                                                                                                                                     |

### CDN (cdn)

|                   | English                                                                                                                                                                                                                  | සිංහල                                                                                                                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Shared cache                                                                                                                                                                                                             | Shared cache                                                                                                                                                                                                                |
| Simple summary    | The kiosk that keeps copies for everyone.                                                                                                                                                                                | හැමෝටම copies තියාගන්න kiosk එක.                                                                                                                                                                                              |
| Like in real life | Like a café that keeps pouring from the pot while a fresh one brews.                                                                                                                                                     | අලුත් කේතලයක් හැදෙනකම් තියෙන කේතලයෙන්ම වත්කරන කෑම කඩයක් වගේ.                                                                                                                                                                        |
| What it does      | Answers every shopper at once; Sends one helper for a fresh copy                                                                                                                                                         | හැම shopper කෙනෙකුටම එතනම උත්තර දෙනවා; අලුත් copy එකකට එක උදව්කාරයෙක් යවනවා                                                                                                                                                       |
| Talks to          | Browser cache; Phone; Shop server                                                                                                                                                                                        | Browser cache; Phone; Shop server                                                                                                                                                                                           |
| Technical summary | A shared cache that serves many shoppers stale while one revalidation runs, and can serve stale on origin errors (stale-if-error).                                                                                       | එක revalidation එකක් යන ගමන් shoppers ගොඩකට stale දෙන shared cache එකක්, origin errors වලදී stale දෙන්නත් පුළුවන් (stale-if-error).                                                                                                  |
| How it works      | Inside the window, requests get the stale copy at once while one request goes to the origin (Cloudflare marks them UPDATING, then HIT). On a 500–504 within stale-if-error, it serves the old copy instead of the error. | Window එක ඇතුළේ requests වලට stale copy එක එතනම ලැබෙනවා, origin එකට යන්නේ එක request එකයි (Cloudflare ඒවා UPDATING කියලා, ඊට පස්සේ HIT කියලා සලකුණු කරනවා). stale-if-error ඇතුළේ 500–504 එකක් ආවොත්, error එක වෙනුවට පරණ copy එක දෙනවා. |
| Responsibilities  | Serve stale inside the window; Revalidate once for all shoppers; Serve stale on origin errors, within stale-if-error                                                                                                     | Window එක ඇතුළේ stale දෙන්න; හැම shopper කෙනෙකුටම එක පාරක් revalidate කරන්න; stale-if-error ඇතුළේ origin errors වලදී stale දෙන්න                                                                                                    |
| Inputs            | Requests from many shoppers; Responses and errors from the Shop server                                                                                                                                                   | Shoppers ගොඩකගේ requests; Shop server එකේ responses සහ errors                                                                                                                                                               |
| Outputs           | Stale or fresh copies with Age; Background revalidations                                                                                                                                                                 | Age එක්ක stale හරි fresh හරි copies; Background revalidations                                                                                                                                                                  |
| Examples          | stale · 2 shoppers at once; stale-if-error · Age: 900                                                                                                                                                                    | stale · shoppers 2ට එතනම; stale-if-error · Age: 900                                                                                                                                                                         |
| Advantages        | Nobody waits inside the window; Keeps the site up through short outages                                                                                                                                                  | Window එක ඇතුළේ කවුරුත් බලන් ඉන්නේ නැහැ; කෙටි outages වලදී site එක දිගටම තියනවා                                                                                                                                                       |
| Limitations       | s-maxage, must-revalidate or no-cache turn stale serving off; Can hide an outage from you                                                                                                                                | s-maxage, must-revalidate හරි no-cache හරි stale දෙන එක නවත්තනවා; Outage එකක් ඔයාගෙන් හංගන්න පුළුවන්                                                                                                                                 |
| Technologies      | Cloudflare, Fastly, Akamai, Amazon CloudFront, NGINX or Varnish as a reverse proxy                                                                                                                                       |                                                                                                                                                                                                                             |

### Shop server (server)

|                   | English                                                                                                                                                          | සිංහල                                                                                                                                                                |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Origin server                                                                                                                                                    | Origin server                                                                                                                                                       |
| Simple summary    | The shop, which is sometimes slow and sometimes closed.                                                                                                          | සමහර වෙලාවට හෙමින්, සමහර වෙලාවට වහලා තියෙන කඩේ.                                                                                                                        |
| Like in real life | Like the dairy that delivers fresh milk, when it can.                                                                                                            | පුළුවන් වෙලාවට අලුත් කිරි ගෙනත් දෙන කිරි කඩේ වගේ.                                                                                                                             |
| What it does      | Says how old a copy may be; Answers checks, often with “still the same”                                                                                          | Copy එකක් කොච්චර පරණ වෙන්න පුළුවන්ද කියනවා; Checks වලට උත්තර දෙනවා, ගොඩක් වෙලාවට “තාම එහෙමමයි”                                                                                |
| Talks to          | Browser cache; CDN                                                                                                                                               | Browser cache; CDN                                                                                                                                                  |
| Technical summary | The origin: sets max-age, stale-while-revalidate and stale-if-error per resource, and answers revalidations (often with 304).                                    | Origin එක: හැම resource එකකටම max-age, stale-while-revalidate සහ stale-if-error දානවා, revalidations වලට උත්තර දෙනවා (ගොඩක් වෙලාවට 304).                              |
| How it works      | Chooses each resource’s staleness budget (max-age plus the window), keeps checkout and other writes uncached, and always uses its own current data when it acts. | හැම resource එකකම staleness budget එක (max-age සහ window එක) තෝරනවා, checkout සහ අනිත් writes cache නොකර තියනවා, වැඩක් කරද්දී හැමවෙලේම තමන්ගේම දැනට තියෙන data පාවිච්චි කරනවා. |
| Responsibilities  | Choose a staleness budget per resource; Answer revalidations, ideally with 304; Never trust a price the page showed                                              | හැම resource එකකටම staleness budget එකක් තෝරන්න; Revalidations වලට උත්තර දෙන්න, පුළුවන් නම් 304 එකකින්; Page එක පෙන්නපු මිලක් කවදාවත් විශ්වාස කරන්න එපා                               |
| Inputs            | Requests and revalidations                                                                                                                                       | Requests සහ revalidations                                                                                                                                           |
| Outputs           | Responses with Cache-Control and ETag; 304 Not Modified; Errors when down                                                                                        | Cache-Control සහ ETag එක්ක responses; 304 Not Modified; වැටුණාම errors                                                                                                |
| Examples          | 1 refresh in the background; charged 45.00                                                                                                                       | background එකේ refresh 1ක්; 45.00 අය කළා                                                                                                                             |
| Advantages        | Decides how stale each resource may be                                                                                                                           | හැම resource එකක්ම කොච්චර stale වෙන්න පුළුවන්ද කියලා තීරණය කරනවා                                                                                                            |
| Limitations       | Gets fewer requests, so sees fewer chances to send new data                                                                                                      | Requests අඩුවෙන් එන නිසා අලුත් data යවන්න අවස්ථා අඩුයි                                                                                                                       |
| Technologies      | Any web framework or host                                                                                                                                        |                                                                                                                                                                     |

### Phone (phone)

|                   | English                                                                                                                      | සිංහල                                                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                       | Client                                                                                                                     |
| Simple summary    | Another shopper, on a phone.                                                                                                 | Phone එකකින් එන තවත් shopper කෙනෙක්.                                                                                           |
| Like in real life | Like your neighbour in the same queue at the kiosk.                                                                          | Kiosk එකේ එකම පෝලිමේ ඉන්න ඔයාගේ අල්ලපු ගෙදර කෙනා වගේ.                                                                          |
| What it does      | Asks for the same product                                                                                                    | එකම product එක ඉල්ලනවා                                                                                                      |
| Talks to          | CDN                                                                                                                          | CDN                                                                                                                        |
| Technical summary | A second browser that shares the CDN’s copy with the laptop.                                                                 | Laptop එකත් එක්ක CDN එකේ copy එක share කරන දෙවෙනි browser එකක්.                                                                |
| How it works      | Its requests reach the CDN, which answers from the shared copy: fresh, stale inside the window, or stale on an origin error. | ඒකේ requests CDN එකට යනවා, CDN එක shared copy එකෙන් උත්තර දෙනවා: fresh, window එක ඇතුළේ stale, නැත්නම් origin error එකකදී stale. |
| Responsibilities  | Load the same pages as any other shopper                                                                                     | අනිත් ඕනම shopper කෙනෙක් වගේම pages load කරන්න                                                                                 |
| Inputs            | Answers from the CDN                                                                                                         | CDN එකේ උත්තර                                                                                                               |
| Outputs           | Requests to the CDN                                                                                                          | CDN එකට requests                                                                                                           |
| Examples          | product shown · not an error; waited 800 ms                                                                                  | product එක පේනවා · error නැහැ; 800 ms බලන් හිටියා                                                                             |
| Advantages        | Benefits from other shoppers’ requests                                                                                       | අනිත් shoppers ලගේ requests වලින් වාසි ගන්නවා                                                                                    |
| Limitations       | Gets whatever the CDN may serve                                                                                              | CDN එකට දෙන්න පුළුවන් ඕනම දෙයක් ගන්නවා                                                                                           |
| Technologies      | A mobile browser                                                                                                             |                                                                                                                            |

## Words to know

| Term                    | English                                                                                                               | සිංහල                                                                                                         |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Stale                   | A stored copy older than its max-age.                                                                                 | max-age එකට වඩා පරණ තියාගත්තු copy එකක්.                                                                         |
| Revalidation            | Asking the server whether a stored copy is still current; a 304 means yes.                                            | තියාගත්තු copy එක තාම අලුත්ම එකද කියලා server එකෙන් අහන එක; 304 කියන්නේ ඔව්.                                           |
| stale-while-revalidate  | A Cache-Control directive: for N seconds after expiry, serve the stale copy at once and refresh it in the background. | Cache-Control directive එකක්: expire වුණාට පස්සේ තත්පර N කට, stale copy එක එතනම දීලා background එකේ refresh කරන්න. |
| Background revalidation | A check with the server that runs without making anyone wait for it.                                                  | කවුරුවත් බලන් ඉන්න නොකර යන, server එකත් එක්ක check එකක්.                                                             |
| Staleness budget        | The oldest a copy may be when someone sees it: max-age plus stale-while-revalidate.                                   | කෙනෙක් දකිද්දී copy එකක් වෙන්න පුළුවන් උපරිම පරණ ගාණ: max-age සහ stale-while-revalidate එකතුව.                          |
| Age                     | A header from shared caches: how many seconds the copy has been stored.                                               | Shared caches දාන header එකක්: copy එක තත්පර කීයක් තියාගෙන හිටියද කියන එක.                                           |
| stale-if-error          | A Cache-Control directive: for N seconds after expiry, serve the stale copy if the server fails.                      | Cache-Control directive එකක්: expire වුණාට පස්සේ තත්පර N කට, server එක fail වුණොත් stale copy එක දෙන්න.             |
| Data library            | A front-end library, such as SWR or TanStack Query, that fetches, caches and refreshes data for components.           | Components වලට data fetch, cache සහ refresh කරන SWR හරි TanStack Query හරි වගේ front-end library එකක්.          |
| staleTime               | TanStack Query’s setting for how long data counts as fresh; 0 by default, so it’s stale at once.                      | Data කොච්චර කල් fresh ද කියන TanStack Query setting එක; default එක 0, ඒ නිසා එතනම stale.                         |
| Refetch on focus        | Fetching stale data again when the user comes back to the tab.                                                        | User tab එකට ආපහු ආවාම stale data ආයෙ fetch කරන එක.                                                           |
| Cache layers            | Caches stacked on each other, such as a data library’s memory cache over the HTTP cache.                              | එකිනෙකට උඩින් තියෙන caches, HTTP cache එකට උඩින් data library එකක memory cache එක වගේ.                             |

## Message captions

| Message                | English                                | සිංහල                                |
| ---------------------- | -------------------------------------- | ----------------------------------- |
| get-product            | GET product 42                         | Product 42 GET කරනවා                |
| revalidate-v7          | Is version v7 still current?           | Version v7 තාම අලුත්ම එකද?            |
| not-modified-v7        | 304 Not Modified, 800 ms later         | 304 Not Modified, 800 ms කට පස්සේ    |
| product-v7             | Product 42, after the wait             | Product 42, බලන් ඉඳලා                |
| product-stale-v7       | Product 42, stale, at once: 39.00      | Product 42, stale, එතනම: 39.00      |
| product-v8             | Product 42, version v8: 35.00          | Product 42, version v8: 35.00       |
| revalidate-v8          | Is version v8 still current?           | Version v8 තාම අලුත්ම එකද?            |
| not-modified-v8        | 304 Not Modified, 800 ms later         | 304 Not Modified, 800 ms කට පස්සේ    |
| product-cdn-stale      | Product 42 from the CDN, stale: Age 70 | CDN එකෙන් Product 42, stale: Age 70  |
| error-500              | 500 Internal Server Error              | 500 Internal Server Error           |
| product-stale-900      | Product 42, stale-if-error: Age 900    | Product 42, stale-if-error: Age 900 |
| refetch-product        | Refetch product 42                     | Product 42 ආයෙ fetch කරනවා          |
| product-v8-no-cache    | Product 42, no-cache: 35.00            | Product 42, no-cache: 35.00         |
| product-fresh-http     | Product 42 from the HTTP cache: 39.00  | HTTP cache එකෙන් Product 42: 39.00   |
| get-description        | GET the description                    | Description එක GET කරනවා            |
| description-stale      | The description, stale, at once        | Description එක, stale, එතනම         |
| revalidate-description | Is description d3 still current?       | Description d3 තාම අලුත්ම එකද?        |
| description-fresh      | 304 Not Modified: still d3             | 304 Not Modified: තාම d3            |
| get-price              | GET the price                          | මිල GET කරනවා                        |
| revalidate-price       | Is price p12 still current?            | මිල p12 තාම අලුත්ම එකද?                |
| price-304              | 304 Not Modified: still p12            | 304 Not Modified: තාම p12           |
| price-from-cache       | The price, checked: 35.00              | මිල, check කළා: 35.00                |
| not-modified-s-maxage  | 304 Not Modified, 800 ms later         | 304 Not Modified, 800 ms කට පස්සේ    |
| product-s-maxage       | Product 42, after the wait             | Product 42, බලන් ඉඳලා                |
| price-stale-39         | The price, stale, at once: 39.00       | මිල, stale, එතනම: 39.00              |
| revalidate-price-old   | Is price p12 still current?            | මිල p12 තාම අලුත්ම එකද?                |
| price-45               | The new price: 45.00                   | අලුත් මිල: 45.00                       |
| checkout               | POST checkout                          | Checkout POST කරනවා                 |
| charged-45             | Order placed: charged 45.00            | Order එක දැම්මා: 45.00 අය කළා        |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English                       | සිංහල                          |
| --------------- | ----------------------------- | ----------------------------- |
| stale-70        | 70 s later · stale            | තත්පර 70කට පස්සේ · stale        |
| waited-304      | waited 800 ms for a 304       | 304 එකකට 800 ms බලන් හිටියා      |
| shown-at-once   | stale · shown at once         | stale · එතනම පෙන්නුවා           |
| refreshed-v8    | refreshed · v8 for next time  | refresh කළා · v8 ඊළඟ පාරට     |
| past-window     | 7 min later · past the window | විනාඩි 7 · window එක ඉවරයි       |
| waited          | waited 800 ms                 | 800 ms බලන් හිටියා               |
| first-visit     | empty · first visit           | හිස් · පළවෙනි visit එක           |
| stale-two       | stale · 2 shoppers at once    | stale · shoppers 2ට එතනම      |
| one-refresh     | 1 refresh in the background   | background එකේ refresh 1ක්     |
| server-500      | 500 · server error            | 500 · server error            |
| stale-if-error  | stale-if-error · Age: 900     | stale-if-error · Age: 900     |
| shown-not-error | product shown · not an error  | product එක පේනවා · error නැහැ |
| cached-shown    | cached 39.00 · shown at once  | cache 39.00 · එතනම පෙන්නුවා     |
| re-rendered     | re-rendered · 35.00           | re-render කළා · 35.00         |
| answered-http   | answered by the HTTP cache    | HTTP cache එකෙන් උත්තර          |
| same-old        | refetch · same old 39.00      | refetch · තාම පරණ 39.00       |
| description-ok  | description · stale is fine   | description · stale කමක් නැහැ  |
| price-checked   | price · checked · 304         | මිල · check කළා · 304          |
| expired         | EXPIRED · everyone waits      | EXPIRED · හැමෝම බලන් ඉන්නවා     |
| price-raised    | price now 45.00               | දැන් මිල 45.00                  |
| page-39         | page shows 39.00              | page එකේ 39.00                |
| charged-45      | charged 45.00                 | 45.00 අය කළා                  |
