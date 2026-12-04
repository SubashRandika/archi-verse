# HTTP Cache-Control module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/http-cache-control/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [http-cache-control.md](http-cache-control.md).

---

## Main path

## Fresh or stale · Fresh ද stale ද

### 1. No caching · Caching නැහැ

**Watch:** The laptop asks for product 42. The request passes through the browser cache to the Shop server, and the answer comes back with Cache-Control: no-store, so the browser cache keeps nothing (“no-store · nothing kept”). The shopper opens the page again, and the whole trip happens again (“visit 2 · downloaded again”). The CDN at the back stays dark: it joins in step 4.

**බලන්න:** Laptop එක product 42 ඉල්ලනවා. Request එක browser cache එක හරහා Shop server එකට යනවා, උත්තරය එන්නේ Cache-Control: no-store එක්ක, ඒ නිසා browser cache එක මුකුත් තියාගන්නේ නැහැ (“no-store · තියාගත්තේ නැහැ”). Shopper ආයෙත් page එක open කරනවා, මුළු ගමනම ආයෙත් වෙනවා (“දෙවෙනි පාර · ආයෙත් download”). පිටිපස්සේ තියෙන CDN එක අඳුරේ: ඒක එකතු වෙන්නේ පියවර 4දී.

#### Beginner

**In simple words**

Every time you want to read the shop’s catalogue, you walk all the way to the shop and get a brand-new copy, even if you got one five minutes ago. That’s slow, and the shop has to print a copy for everyone, every time.

**Like in real life**

Going to the library every evening for the same book, because you always give it back at the door.

**සරලව කිව්වොත්**

කඩේ catalogue එක කියවන්න ඕනේ හැම පාරම, ඔයා කඩේ වෙනකම්ම ඇවිදගෙන ගිහින් අලුත්ම copy එකක් ගන්නවා, විනාඩි පහකට කලින් එකක් ගත්තත්. ඒක හෙමින්, කඩේටත් හැමෝටම හැම පාරම copy එකක් print කරන්න වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම හවසම එකම පොත ගන්න library එකට යනවා වගේ, මොකද ඔයා හැමදාම ඒක දොරකඩදීම ආපහු දෙනවා.

#### Advanced

**How it works**

- **Cache-Control:** is the response header that tells every cache on the way what it may do with this response: store it or not, for how long, and who may share it (RFC 9111).
- **no-store:** really means nothing is kept: every visit costs a full round trip and the whole body, for the shopper and for the server.
- **No header isn’t the same as “don’t cache”.:** A response without Cache-Control can still be stored and reused for a while: heuristic caching. RFC 9111 suggests at most about 10% of the time since Last-Modified, so a file last changed a year ago may be reused for weeks. Always send an explicit Cache-Control.

**Example**

_Nothing may be kept_

```http
GET /api/products/42 HTTP/1.1

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: no-store

{"id":42,"name":"Kettle","price":3900}
```

**මෙය වැඩ කරන හැටි**

- **Cache-Control:** කියන්නේ පාරේ තියෙන හැම cache එකකටම මේ response එකට කරන්න පුළුවන් දේ කියන response header එක: තියාගන්නවද නැද්ද, කොච්චර කල්ද, කාටද share කරන්න පුළුවන් (RFC 9111).
- **no-store:** කියන්නේ ඇත්තටම මුකුත් තියාගන්නේ නැහැ: හැම visit එකකටම මුළු round trip එකක් සහ මුළු body එකම යනවා, shopper ටත් server එකටත්.
- **Header එකක් නැති එක “cache කරන්න එපා” කියන එක නෙවෙයි.:** Cache-Control නැති response එකක් වුණත් ටික කාලයක් තියාගෙන ආයෙ පාවිච්චි කරන්න පුළුවන්: heuristic caching. RFC 9111 යෝජනා කරන්නේ Last-Modified එකේ ඉඳන් ගිය කාලෙන් 10% වගේ උපරිමයක්, ඒ නිසා අවුරුද්දකට කලින් වෙනස් කරපු file එකක් සති ගාණකට ආයෙ පාවිච්චි වෙන්න පුළුවන්. හැමවෙලේම පැහැදිලි Cache-Control එකක් යවන්න.

**උදාහරණය**

_මුකුත් තියාගන්න බැහැ_

```http
GET /api/products/42 HTTP/1.1

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: no-store

{"id":42,"name":"Kettle","price":3900}
```

_Words to know:_ Cache-Control, Heuristic caching · _Message:_ Product 42, no-store

---

### 2. A copy with an expiry time · Expire වෙන වෙලාවක් තියෙන copy එකක්

**Watch:** This time the answer carries Cache-Control: max-age=600, and the browser cache keeps it (“stored · fresh for 600 s”). The shopper opens the page again: the request stops at the browser cache, which answers at once (“from cache · no request”). Nothing goes to the Shop server.

**බලන්න:** මේ පාර උත්තරයේ Cache-Control: max-age=600 තියෙනවා, browser cache එක ඒක තියාගන්නවා (“තියාගත්තා · තත්පර 600ක් fresh”). Shopper ආයෙත් page එක open කරනවා: request එක browser cache එකේදීම නවතිනවා, ඒක එතනම උත්තර දෙනවා (“cache එකෙන් · request නැහැ”). Shop server එකට මුකුත් යන්නේ නැහැ.

#### Beginner

**In simple words**

Now the shop says: “keep this copy, it’s good for ten minutes”. Your browser puts it in its own little cupboard. Next time, it takes the copy from the cupboard instead of walking to the shop.

**Like in real life**

Milk with a “best before” date: until then, you just take it from the fridge.

**සරලව කිව්වොත්**

දැන් කඩේ කියනවා: “මේ copy එක තියාගන්න, ඒක විනාඩි දහයකට හොඳයි”. ඔයාගේ browser එක ඒක තමන්ගේම පොඩි අල්මාරියේ දානවා. ඊළඟ පාර, කඩේට ඇවිදගෙන යනවා වෙනුවට අල්මාරියෙන් copy එක ගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“Best before” දවසක් තියෙන කිරි වගේ: ඒ වෙනකම් ඔයා fridge එකෙන්ම ගන්නවා.

#### Advanced

**How it works**

- **A private cache:** belongs to one user: the browser’s HTTP cache.
- **Fresh vs stale::** a stored response is fresh while its age is below max-age seconds, and may be reused without asking the server. After that it’s stale (step 3).
- **Zero requests::** a fresh hit sends nothing at all, which is faster than any server. The other side of it: until the copy goes stale, the server can’t take it back.
- **Expires:** is the older way to say the same thing with a date; when both are present, max-age wins.

**Example**

_Fresh for ten minutes_

```http
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: max-age=600
ETag: "v7"
```

_The copy’s life_

```
0 s     stored, fresh
590 s   still fresh: used straight from the cache, no request
600 s   stale: must be checked first
```

**මෙය වැඩ කරන හැටි**

- **Private cache එකක්:** අයිති එක user කෙනෙකුට: browser එකේ HTTP cache එක.
- **Fresh ද stale ද::** තියාගත්තු response එකක් fresh, ඒකේ age එක max-age තත්පර වලට අඩු වෙනකම්, server එකෙන් අහන්නේ නැතුව ආයෙ පාවිච්චි කරන්න පුළුවන්. ඊට පස්සේ ඒක stale (පියවර 3).
- **Requests බිංදුවයි::** fresh hit එකක් කිසිම දෙයක් යවන්නේ නැහැ, ඒක ඕනම server එකකට වඩා ඉක්මනයි. අනිත් පැත්ත: copy එක stale වෙනකම්, server එකට ඒක ආපහු ගන්න බැහැ.
- **Expires:** කියන්නේ දවසකින් එකම දේ කියන පරණ ක්‍රමය; දෙකම තියෙනවා නම්, දිනන්නේ max-age.

**උදාහරණය**

_විනාඩි දහයකට fresh_

```http
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: max-age=600
ETag: "v7"
```

_Copy එකේ ජීවිතේ_

```
0 s     stored, fresh
590 s   still fresh: used straight from the cache, no request
600 s   stale: must be checked first
```

_Words to know:_ Private cache, Fresh, max-age · _Message:_ Product 42, max-age=600

---

### 3. Stale, then checked · Stale, ඊට පස්සේ check කළා

**Watch:** Ten minutes later the copy is stale (“10 min later · stale”). The laptop asks again; the browser cache doesn’t throw its copy away but asks the Shop server whether version "v7" is still current (If-None-Match: "v7"). It is: 304 Not Modified, no body. The browser cache uses its copy and counts it fresh again (“304 · fresh for 600 s again”).

**බලන්න:** විනාඩි දහයකට පස්සේ copy එක stale (“විනාඩි 10කට පස්සේ · stale”). Laptop එක ආයෙත් අහනවා; browser cache එක ඒකේ copy එක විසි කරන්නේ නැහැ, version "v7" තාම අලුත්ම එකද කියලා Shop server එකෙන් අහනවා (If-None-Match: "v7"). ඔව්: 304 Not Modified, body එකක් නැහැ. Browser cache එක ඒකේ copy එක පාවිච්චි කරලා ආයෙත් fresh කියලා ගණන් කරනවා (“304 · ආයෙත් තත්පර 600ක් fresh”).

#### Beginner

**In simple words**

After ten minutes the copy might be old, so your browser asks the shop: “I have version 7, is it still the latest?” The shop says “yes, still the same”, which is a very short answer. Your browser keeps using its copy for another ten minutes.

**Like in real life**

Phoning the cinema to ask whether the times in your old flyer are still right, instead of picking up a new flyer.

**සරලව කිව්වොත්**

විනාඩි දහයකට පස්සේ copy එක පරණ වෙලා ඇති, ඒ නිසා ඔයාගේ browser එක කඩෙන් අහනවා: “මා ළඟ version 7 තියෙනවා, ඒක තාම අලුත්ම එකද?” කඩේ කියනවා “ඔව්, තාම එහෙමමයි”, ඒක හරිම කෙටි උත්තරයක්. ඔයාගේ browser එක තව විනාඩි දහයකට ඒකේ copy එකම පාවිච්චි කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් flyer එකක් ගන්නවා වෙනුවට, ඔයාගේ පරණ flyer එකේ තියෙන වෙලාවල් තාම හරිද කියලා සිනමා හලට call කරලා අහනවා වගේ.

#### Advanced

**How it works**

- **Revalidation::** a stale copy with a validator (ETag or Last-Modified) becomes a conditional request (If-None-Match, If-Modified-Since). See HTTP Protocol, step 3.
- **A 304 freshens the stored response::** its headers update the stored ones, so the new max-age starts again from now. Only headers travel, not the body.
- **must-revalidate::** caches may sometimes serve a stale copy (for example when the server can’t be reached). must-revalidate forbids that: if the check fails, the cache answers with an error (usually 504) instead.
- **Serving stale on purpose:** while checking in the background is stale-while-revalidate, its own module.

**Example**

_A conditional request and its 304_

```http
GET /api/products/42 HTTP/1.1
If-None-Match: "v7"

HTTP/1.1 304 Not Modified
Cache-Control: max-age=600
ETag: "v7"
```

**මෙය වැඩ කරන හැටි**

- **Revalidation::** validator එකක් (ETag හරි Last-Modified හරි) තියෙන stale copy එකක් conditional request එකක් වෙනවා (If-None-Match, If-Modified-Since). HTTP Protocol, පියවර 3 බලන්න.
- **304 එකක් තියාගත්තු response එක fresh කරනවා::** ඒකේ headers තියාගත්තු ඒවා update කරනවා, ඒ නිසා අලුත් max-age එක දැන් ඉඳන් ආයෙ පටන් ගන්නවා. යන්නේ headers විතරයි, body එක නෙවෙයි.
- **must-revalidate::** සමහර වෙලාවට caches stale copy එකක් දෙන්න පුළුවන් (උදාහරණයක් විදිහට server එකට යන්න බැරි වෙලාවට). must-revalidate ඒක තහනම් කරනවා: check එක fail වුණොත්, cache එක ඒ වෙනුවට error එකකින් (සාමාන්‍යයෙන් 504) උත්තර දෙනවා.
- **හිතාමතාම stale දෙන එක:** background එකේ check කරන ගමන් කියන්නේ stale-while-revalidate, ඒක වෙනම module එකක්.

**උදාහරණය**

_Conditional request එකකුයි ඒකේ 304 එකයි_

```http
GET /api/products/42 HTTP/1.1
If-None-Match: "v7"

HTTP/1.1 304 Not Modified
Cache-Control: max-age=600
ETag: "v7"
```

_Words to know:_ Stale, Revalidation · _Message:_ 304 Not Modified: still v7

---

## Who may keep a copy · Copy එකක් තියාගන්න පුළුවන් කාටද

### 4. A shared cache: the CDN · Shared cache එකක්: CDN එක

**Watch:** The shop puts a CDN in front of its server. The product now comes with Cache-Control: max-age=60, s-maxage=600. The laptop’s request goes through the CDN to the Shop server; on the way back the CDN keeps a copy (“stored · shared for 600 s”) and the browser cache keeps one too (“browser keeps it 60 s”). Then the phone asks for the same product: the CDN answers from its copy with Age: 42 (“from the CDN · Age: 42”), and the Shop server isn’t asked at all (“1 request · 2 shoppers”).

**බලන්න:** කඩේ ඒකේ server එකට ඉස්සරහින් CDN එකක් දානවා. දැන් product එක එන්නේ Cache-Control: max-age=60, s-maxage=600 එක්ක. Laptop එකේ request එක CDN එක හරහා Shop server එකට යනවා; ආපහු එන ගමන් CDN එක copy එකක් තියාගන්නවා (“තියාගත්තා · තත්පර 600ක් share”), browser cache එකත් එකක් තියාගන්නවා (“browser එකේ තත්පර 60යි”). ඊට පස්සේ phone එක එකම product එක ඉල්ලනවා: CDN එක Age: 42 එක්ක ඒකේ copy එකෙන් උත්තර දෙනවා (“CDN එකෙන් · Age: 42”), Shop server එකෙන් කිසිම දෙයක් අහන්නේ නැහැ (“request 1 · shoppers 2”).

#### Beginner

**In simple words**

The shop opens a little kiosk near your street that keeps copies of the catalogue for everyone. The first person who asks makes the kiosk fetch one; everyone after that gets theirs from the kiosk, much closer and much faster. The shop only had to send one copy.

**Like in real life**

A newsstand: the newspaper is printed once, and everyone on your street buys their copy at the corner.

**සරලව කිව්වොත්**

කඩේ ඔයාගේ පාර ළඟ පොඩි kiosk එකක් අරිනවා, ඒක හැමෝටම catalogue එකේ copies තියාගන්නවා. මුලින්ම අහන කෙනා නිසා kiosk එක එකක් ගේනවා; ඊට පස්සේ හැමෝම තමන්ගේ copy එක kiosk එකෙන් ගන්නවා, ගොඩක් ළඟින්, ගොඩක් ඉක්මනින්. කඩේට යවන්න වුණේ එක copy එකයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පත්තර කඩේ වගේ: පත්තරේ print කරන්නේ එක පාරයි, ඔයාගේ පාරේ හැමෝම තමන්ගේ copy එක හන්දියෙන් ගන්නවා.

#### Advanced

**How it works**

- **A shared cache:** stores responses for many users: a CDN, a reverse proxy. A response with max-age is already shareable; public is only needed in special cases, such as a response to a request with Authorization.
- **s-maxage:** gives shared caches their own lifetime, overriding max-age for them only: here the CDN keeps the product 10 minutes, browsers 1 minute. It also means a stale copy at the CDN must be checked before reuse.
- **Age:** says how long the copy has been in shared caches. The phone’s browser counts it: with max-age=60 and Age: 42, its copy is fresh for only 18 more seconds.
- **The cache key:** is the URL (and method). Vary adds request headers to it: Vary: Accept-Language keeps the English and Sinhala versions apart. Avoid Vary: User-Agent (thousands of variants, so almost no hits).
- **More at the CDN::** identical requests arriving together may be collapsed into one; CDN-Cache-Control (RFC 9213) sets a lifetime for CDNs only; a CDN can usually be purged on demand (CDN Caching, Cache Invalidation). A successful POST, PUT or DELETE to a URL makes caches on the way drop their copy of it.

**Example**

_From the server, then from the CDN_

```http
HTTP/1.1 200 OK                         (from the Shop server)
Cache-Control: max-age=60, s-maxage=600
ETag: "v7"

HTTP/1.1 200 OK                         (to the phone, from the CDN)
Cache-Control: max-age=60, s-maxage=600
ETag: "v7"
Age: 42
```

**මෙය වැඩ කරන හැටි**

- **Shared cache එකක්:** users ගොඩකට responses තියාගන්නවා: CDN එකක්, reverse proxy එකක්. max-age තියෙන response එකක් දැනටමත් share කරන්න පුළුවන්; public ඕනේ විශේෂ අවස්ථා වලට විතරයි, Authorization තියෙන request එකකට එන response එකක් වගේ.
- **s-maxage:** shared caches වලට තමන්ගේම කාලයක් දෙනවා, ඒවට විතරක් max-age override කරලා: මෙතන CDN එක product එක විනාඩි 10ක් තියාගන්නවා, browsers විනාඩි 1ක්. ඒ වගේම CDN එකේ stale copy එකක් ආයෙ පාවිච්චි කරන්න කලින් check කරන්න ඕනේ.
- **Age:** කියන්නේ copy එක shared caches වල කොච්චර කල් තිබුණද කියලා. Phone එකේ browser එක ඒක ගණන් කරනවා: max-age=60 සහ Age: 42 එක්ක, ඒකේ copy එක fresh තව තත්පර 18ක් විතරයි.
- **Cache key එක:** URL එක (සහ method එක). Vary ඒකට request headers එකතු කරනවා: Vary: Accept-Language English සහ සිංහල versions වෙන් කරලා තියනවා. Vary: User-Agent එපා (variants දහස් ගාණක්, ඒ නිසා hits නැති තරම්).
- **CDN එකේ තව දේවල්::** එකම වෙලාවට එන එකම requests එකක් කරන්න පුළුවන්; CDN-Cache-Control (RFC 9213) CDNs වලට විතරක් කාලයක් දෙනවා; සාමාන්‍යයෙන් CDN එකක් ඕන වෙලාවක purge කරන්න පුළුවන් (CDN Caching, Cache Invalidation). URL එකකට සාර්ථක POST, PUT හරි DELETE හරි ආවොත්, පාරේ තියෙන caches ඒකේ copy එක අයින් කරනවා.

**උදාහරණය**

_Server එකෙන්, ඊට පස්සේ CDN එකෙන්_

```http
HTTP/1.1 200 OK                         (from the Shop server)
Cache-Control: max-age=60, s-maxage=600
ETag: "v7"

HTTP/1.1 200 OK                         (to the phone, from the CDN)
Cache-Control: max-age=60, s-maxage=600
ETag: "v7"
Age: 42
```

_Words to know:_ Shared cache, CDN, s-maxage, Age, Cache key, Vary · _Message:_ Product 42 from the CDN, Age: 42

---

### 5. Only for this browser: private · මේ browser එකට විතරයි: private

**Watch:** The laptop asks for the shopper’s own account (GET /api/me, with the session cookie). The answer is Cache-Control: private, max-age=60: the CDN passes it on without keeping it (“private · not stored here”), and the browser cache keeps it (“kept for this browser only”).

**බලන්න:** Laptop එක shopper ගේම account එක ඉල්ලනවා (GET /api/me, session cookie එක්ක). උත්තරය Cache-Control: private, max-age=60: CDN එක ඒක තියාගන්නේ නැතුව ඉස්සරහට යවනවා (“private · මෙතන තියාගන්නේ නැහැ”), browser cache එක ඒක තියාගන්නවා (“මේ browser එකට විතරයි”).

#### Beginner

**In simple words**

Your own shopping list is just for you. The kiosk passes it on to you but never keeps a copy for anyone else. Only your own cupboard at home may keep it.

**Like in real life**

A letter with your name on it: the post office delivers it, but doesn’t make copies for the neighbours.

**සරලව කිව්වොත්**

ඔයාගේම shopping list එක ඔයාට විතරයි. Kiosk එක ඒක ඔයාට දෙනවා, හැබැයි කවදාවත් වෙන කාටවත් copy එකක් තියාගන්නේ නැහැ. ඒක තියාගන්න පුළුවන් ගෙදර ඔයාගේම අල්මාරියට විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ නම තියෙන ලියුමක් වගේ: post office එක ඒක ගෙනත් දෙනවා, හැබැයි අල්ලපු ගෙවල් වලට copies හදන්නේ නැහැ.

#### Advanced

**How it works**

- **private::** shared caches must not store the response; the browser’s cache may.
- **Cookies don’t protect you.:** A cookie isn’t part of the cache key, and its presence doesn’t make a response private: without private, a CDN that follows the origin’s headers may store the account page and give it to the next shopper (scenario “Personal data in a shared cache”). Use private rather than Vary: Cookie.
- **private isn’t secrecy::** it only decides where copies may be stored; the content still needs HTTPS.
- **A common setting for personal pages::** Cache-Control: no-cache, private (step 6).

**Example**

_An account, kept only by the browser_

```http
GET /api/me HTTP/1.1
Cookie: session=a81f…

HTTP/1.1 200 OK
Cache-Control: private, max-age=60

{"name":"Shopper A","email":"a@example.com"}
```

**මෙය වැඩ කරන හැටි**

- **private::** shared caches වලට response එක තියාගන්න බැහැ; browser එකේ cache එකට පුළුවන්.
- **Cookies ඔයාව බේරගන්නේ නැහැ.:** Cookie එකක් cache key එකේ කොටසක් නෙවෙයි, ඒක තියෙන නිසා response එකක් private වෙන්නේත් නැහැ: private නැත්නම්, origin එකේ headers පිළිපදින CDN එකක් account page එක තියාගෙන ඊළඟ shopper ට දෙන්න පුළුවන් (scenario “Shared cache එකක පෞද්ගලික data”). Vary: Cookie වෙනුවට private පාවිච්චි කරන්න.
- **private කියන්නේ රහස්‍යභාවය නෙවෙයි::** ඒකෙන් තීරණය වෙන්නේ copies තියාගන්න පුළුවන් කොහේද කියන එක විතරයි; content එකට තාමත් HTTPS ඕනේ.
- **පෞද්ගලික pages වලට පොදු setting එකක්::** Cache-Control: no-cache, private (පියවර 6).

**උදාහරණය**

_Browser එක විතරක් තියාගන්න account එකක්_

```http
GET /api/me HTTP/1.1
Cookie: session=a81f…

HTTP/1.1 200 OK
Cache-Control: private, max-age=60

{"name":"Shopper A","email":"a@example.com"}
```

_Words to know:_ private (directive) · _Message:_ My account, private

---

### 6. no-cache vs no-store · no-cache සහ no-store

**Watch:** Two requests. The stock level comes with no-cache: the browser cache has a copy but must ask first. It checks through the CDN with the Shop server, gets 304, and uses its copy (“no-cache · asked · 304”). Then the saved cards come with no-store: the request goes all the way, the full answer comes back, and neither cache keeps it (“no-store · nothing kept”).

**බලන්න:** Requests දෙකක්. Stock level එක එන්නේ no-cache එක්ක: browser cache එකේ copy එකක් තියෙනවා, හැබැයි මුලින් අහන්න ඕනේ. ඒක CDN එක හරහා Shop server එකෙන් check කරලා, 304 අරගෙන, ඒකේ copy එක පාවිච්චි කරනවා (“no-cache · ඇහුවා · 304”). ඊට පස්සේ save කරපු cards එන්නේ no-store එක්ක: request එක මුළු පාරම යනවා, මුළු උත්තරයම එනවා, කිසිම cache එකක් ඒක තියාගන්නේ නැහැ (“no-store · තියාගත්තේ නැහැ”).

#### Beginner

**In simple words**

Two different rules. “Keep it, but call me before you use it” is no-cache: you keep the paper, and every time you ask the shop whether it’s still right. “Don’t keep it at all” is no-store: you get a new one every time and throw it away after.

**Like in real life**

no-cache is a train timetable you keep but check online before every trip; no-store is a receipt with your card number that you shred at once.

**සරලව කිව්වොත්**

නීති දෙකක්. “තියාගන්න, හැබැයි පාවිච්චි කරන්න කලින් මට call කරන්න” කියන්නේ no-cache: ඔයා කොළේ තියාගන්නවා, හැම පාරම ඒක තාම හරිද කියලා කඩෙන් අහනවා. “කොහෙත්ම තියාගන්න එපා” කියන්නේ no-store: හැම පාරම අලුත් එකක් අරගෙන පස්සේ ඒක විසි කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

no-cache කියන්නේ ඔයා තියාගෙන, හැම ගමනකටම කලින් online check කරන කෝච්චි timetable එකක්; no-store කියන්නේ ඔයාගේ card number එක තියෙන, එතනම ඉරලා දාන receipt එකක්.

#### Advanced

**How it works**

- **no-cache doesn’t mean “don’t cache”.:** Caches may store the response but must revalidate it before every reuse. With an ETag, most answers are a tiny 304.
- **no-store::** no cache may store it. Use it for sensitive data. It has costs: every visit downloads everything, and pages sent with no-store may not get the browser’s back/forward cache.
- **no-store doesn’t delete:** a copy stored earlier under the same URL; only no-cache makes the browser check every time.
- **Skip the “kitchen-sink” header:** (no-store, no-cache, max-age=0, must-revalidate, proxy-revalidate): MDN recommends no-cache (with private for personal data) instead.

**Example**

_Checked every time, and never kept_

```http
GET /api/products/42/stock HTTP/1.1
If-None-Match: "s3"

HTTP/1.1 304 Not Modified
Cache-Control: no-cache
ETag: "s3"

GET /api/payment-methods HTTP/1.1

HTTP/1.1 200 OK
Cache-Control: no-store
```

**මෙය වැඩ කරන හැටි**

- **no-cache කියන්නේ “cache කරන්න එපා” නෙවෙයි.:** Caches වලට response එක තියාගන්න පුළුවන්, හැබැයි හැම පාරම ආයෙ පාවිච්චි කරන්න කලින් revalidate කරන්න ඕනේ. ETag එකක් තියෙනවා නම්, ගොඩක් උත්තර පොඩි 304 එකක්.
- **no-store::** කිසිම cache එකකට ඒක තියාගන්න බැහැ. Sensitive data වලට පාවිච්චි කරන්න. ඒකට වියදමක් තියෙනවා: හැම visit එකකටම ඔක්කොම download වෙනවා, no-store එක්ක යවන pages වලට browser එකේ back/forward cache එක නොලැබෙන්න පුළුවන්.
- **no-store අයින් කරන්නේ නැහැ:** එකම URL එකට කලින් තියාගත්තු copy එකක්; හැම පාරම browser එකට check කරන්න කියන්නේ no-cache විතරයි.
- **“Kitchen-sink” header එක එපා:** (no-store, no-cache, max-age=0, must-revalidate, proxy-revalidate): MDN ඒ වෙනුවට no-cache (පෞද්ගලික data වලට private එක්ක) recommend කරනවා.

**උදාහරණය**

_හැම පාරම check කරනවා, කවදාවත් තියාගන්නේ නැහැ_

```http
GET /api/products/42/stock HTTP/1.1
If-None-Match: "s3"

HTTP/1.1 304 Not Modified
Cache-Control: no-cache
ETag: "s3"

GET /api/payment-methods HTTP/1.1

HTTP/1.1 200 OK
Cache-Control: no-store
```

_Words to know:_ no-cache, no-store · _Message:_ My saved cards, no-store

---

## In practice · ප්‍රායෝගිකව

### 7. Hashed files and HTML that always checks · Hashed files සහ හැමවෙලේම check කරන HTML

**Watch:** The shop deploys a new version (“deployed · app.8c1d.js”). The laptop opens the shop: index.html is no-cache, so it’s checked through the CDN, and the new HTML comes back (“index.html checked · new”). It points to app.8c1d.js, which isn’t in any cache yet, so it’s downloaded once and kept for a year (“app.8c1d.js · kept a year”). The old app.3f9a.js simply isn’t asked for any more.

**බලන්න:** කඩේ අලුත් version එකක් deploy කරනවා (“deploy කළා · app.8c1d.js”). Laptop එක කඩේ open කරනවා: index.html no-cache, ඒ නිසා ඒක CDN එක හරහා check වෙනවා, අලුත් HTML එක එනවා (“index.html check කළා · අලුත්”). ඒක පෙන්නන්නේ app.8c1d.js, ඒක තාම කිසිම cache එකක නැහැ, ඒ නිසා එක පාරක් download කරලා අවුරුද්දකට තියාගන්නවා (“app.8c1d.js · අවුරුද්දකට”). පරණ app.3f9a.js ආයෙ කවුරුත් ඉල්ලන්නේ නැහැ.

#### Beginner

**In simple words**

The shop’s instructions page always gets checked, so you always know the latest version. The big pieces it points to have their version in their name: “app number 8c1d”. When the shop changes a piece, it gets a new name, so your browser can keep the old ones for a long time without ever getting confused.

**Like in real life**

A recipe book that says “use the sauce from jar 8c1d”: a new sauce gets a new jar number, so you never use the old one by mistake.

**සරලව කිව්වොත්**

කඩේ උපදෙස් page එක හැමවෙලේම check වෙනවා, ඒ නිසා ඔයා හැමවෙලේම අලුත්ම version එක දන්නවා. ඒකෙන් පෙන්නන ලොකු කෑලි වල නමේම ඒවායේ version එක තියෙනවා: “app number 8c1d”. කඩේ කෑල්ලක් වෙනස් කළාම, ඒකට අලුත් නමක් ලැබෙනවා, ඒ නිසා ඔයාගේ browser එකට පරණ ඒවා කවදාවත් පැටලෙන්නේ නැතුව ගොඩක් කල් තියාගන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“Jar 8c1d එකේ sauce එක පාවිච්චි කරන්න” කියන recipe පොතක් වගේ: අලුත් sauce එකකට අලුත් jar number එකක්, ඒ නිසා ඔයා කවදාවත් වැරදිලාවත් පරණ එක පාවිච්චි කරන්නේ නැහැ.

#### Advanced

**How it works**

- **Cache busting::** the build puts a content hash in each file name (app.8c1d.js). A changed file gets a new URL, so the old URL can safely be cached for a year: max-age=31536000, immutable.
- **immutable:** (RFC 8246) says the file won’t change while it’s fresh, so even a reload doesn’t revalidate it. (Chrome stopped revalidating subresources on reload anyway.)
- **The HTML can’t be renamed,:** so it gets no-cache (plus an ETag): every visit checks it, usually with a 304, and a deploy reaches users on their next visit.
- **Frameworks do this for you::** Next.js sends public, max-age=31536000, immutable for its hashed files and doesn’t let you override it; Vite’s docs ask for no-cache on the HTML.

**Example**

_The page, then its new bundle_

```http
GET /index.html HTTP/1.1
If-None-Match: "h41"

HTTP/1.1 200 OK
Cache-Control: no-cache
ETag: "h42"

GET /assets/app.8c1d.js HTTP/1.1

HTTP/1.1 200 OK
Cache-Control: max-age=31536000, immutable
```

**මෙය වැඩ කරන හැටි**

- **Cache busting::** build එක හැම file නමකටම content hash එකක් දානවා (app.8c1d.js). වෙනස් වුණු file එකකට අලුත් URL එකක්, ඒ නිසා පරණ URL එක අවුරුද්දකට safe විදිහට cache කරන්න පුළුවන්: max-age=31536000, immutable.
- **immutable:** (RFC 8246) කියන්නේ file එක fresh කාලේ වෙනස් වෙන්නේ නැහැ කියලා, ඒ නිසා reload එකකදීවත් ඒක revalidate වෙන්නේ නැහැ. (Chrome කොහොමත් reload එකේදී subresources revalidate කරන එක නැවැත්තුවා.)
- **HTML එකේ නම වෙනස් කරන්න බැහැ,:** ඒ නිසා ඒකට no-cache (ETag එකකුත් එක්ක): හැම visit එකකදීම ඒක check වෙනවා, සාමාන්‍යයෙන් 304 එකකින්, deploy එකක් users ලට ලැබෙන්නේ ඊළඟ visit එකේදී.
- **Frameworks ඔයා වෙනුවෙන් මේක කරනවා::** Next.js ඒකේ hashed files වලට public, max-age=31536000, immutable යවනවා, ඒක override කරන්න දෙන්නෙත් නැහැ; Vite docs HTML එකට no-cache ඉල්ලනවා.

**උදාහරණය**

_Page එක, ඊට පස්සේ ඒකේ අලුත් bundle එක_

```http
GET /index.html HTTP/1.1
If-None-Match: "h41"

HTTP/1.1 200 OK
Cache-Control: no-cache
ETag: "h42"

GET /assets/app.8c1d.js HTTP/1.1

HTTP/1.1 200 OK
Cache-Control: max-age=31536000, immutable
```

_Words to know:_ Cache busting, immutable · _Message:_ app.8c1d.js, kept for a year

---

### 8. The front end’s side · Front end එකේ පැත්ත

**Watch:** The shop’s code calls fetch("/api/products/42"). The copy is fresh, so the browser cache answers (“DevTools: (disk cache)”). Then the code asks with cache: "no-cache": the browser checks through the CDN with the Shop server and gets 304 (“cache: "no-cache" · 304”).

**බලන්න:** කඩේ code එක fetch("/api/products/42") call කරනවා. Copy එක fresh, ඒ නිසා browser cache එක උත්තර දෙනවා (“DevTools: (disk cache)”). ඊට පස්සේ code එක cache: "no-cache" එක්ක අහනවා: browser එක CDN එක හරහා Shop server එකෙන් check කරලා 304 ගන්නවා (“cache: "no-cache" · 304”).

#### Beginner

**In simple words**

The shop’s own code can say how it wants its copies: “use the cupboard if you can” or “check with the shop first, please”. And in the browser’s developer tools you can see where every answer came from: the shop, or the cupboard.

**Like in real life**

Telling your friend “if you’ve got today’s paper, give me that one, otherwise get a new one”.

**සරලව කිව්වොත්**

කඩේම code එකට කියන්න පුළුවන් ඒකට copies ඕනේ කොහොමද කියලා: “පුළුවන් නම් අල්මාරියෙන් ගන්න” හරි “කරුණාකරලා මුලින් කඩෙන් check කරන්න” හරි. Browser එකේ developer tools වල ඔයාට බලන්න පුළුවන් හැම උත්තරයක්ම ආවේ කොහෙන්ද කියලා: කඩෙන්ද, අල්මාරියෙන්ද.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

යාළුවෙකුට කියනවා වගේ “ඔයා ළඟ අද පත්තරේ තියෙනවා නම් ඒක දෙන්න, නැත්නම් අලුත් එකක් ගේන්න”.

#### Advanced

**How it works**

- **fetch() follows the HTTP cache:** by default. Its cache option changes that: no-cache (always revalidate), reload (skip the cache, then store), no-store, and force-cache (use any copy, even stale).
- **Reload vs force reload::** a reload revalidates the page (Cache-Control: max-age=0 with validators); a force reload asks for everything again (Cache-Control: no-cache, no validators).
- **DevTools::** Chrome’s Network panel shows “(disk cache)” or “(memory cache)” in the Size column for answers that never left the browser. “Disable cache” lets you test a first visit.
- **A data library’s cache is a different thing::** TanStack Query and SWR keep answers in memory by their own rules (in TanStack Query, staleTime), on top of the HTTP cache. Know which one you’re tuning.

**Example**

_fetch() and the HTTP cache_

```
// Fresh copy? Answered from the HTTP cache, no request.
await fetch("/api/products/42");

// Always check with the server first (a 304 if nothing changed).
await fetch("/api/products/42", { cache: "no-cache" });
```

**මෙය වැඩ කරන හැටි**

- **fetch() default විදිහට HTTP cache එක පිළිපදිනවා.:** ඒකේ cache option එක ඒක වෙනස් කරනවා: no-cache (හැමවෙලේම revalidate), reload (cache එක පනිනවා, ඊට පස්සේ තියාගන්නවා), no-store, සහ force-cache (ඕනම copy එකක්, stale වුණත්).
- **Reload සහ force reload::** reload එකක් page එක revalidate කරනවා (validators එක්ක Cache-Control: max-age=0); force reload එකක් ආයෙත් ඔක්කොම ඉල්ලනවා (Cache-Control: no-cache, validators නැහැ).
- **DevTools::** browser එකෙන් පිට නොගිය උත්තර වලට Chrome එකේ Network panel එකේ Size column එකේ “(disk cache)” හරි “(memory cache)” හරි පෙන්නනවා. “Disable cache” එකෙන් පළවෙනි visit එකක් test කරන්න පුළුවන්.
- **Data library එකක cache එක වෙනම දෙයක්::** TanStack Query සහ SWR උත්තර memory එකේ තියාගන්නේ තමන්ගේම නීති වලට (TanStack Query වල staleTime), HTTP cache එකට උඩින්. ඔයා tune කරන්නේ මොකක්ද කියලා දැනගන්න.

**උදාහරණය**

_fetch() සහ HTTP cache එක_

```
// Fresh copy? Answered from the HTTP cache, no request.
await fetch("/api/products/42");

// Always check with the server first (a 304 if nothing changed).
await fetch("/api/products/42", { cache: "no-cache" });
```

_Words to know:_ Cache mode · _Message:_ fetch() with cache: "no-cache"

---

## Scenarios

## Scenario: HTML cached for a day · HTML දවසකට cache කළා

The page’s HTML was cached for a day. After a deploy deletes the old files, the old page opens from the cache and then fails to load a file that’s gone.

Page එකේ HTML එක දවසකට cache කළා. Deploy එකකින් පරණ files අයින් කළාම, පරණ page එක cache එකෙන් open වෙනවා, ඊට පස්සේ නැති වෙච්ච file එකක් load කරන්න බැරුව fail වෙනවා.

### 1. The old page, the new server · පරණ page එක, අලුත් server එක

**Watch:** index.html was served with max-age=86400 yesterday, so the browser cache still counts it fresh. Overnight the shop deployed: the old files were deleted from the server (“deploy · old files deleted”) and the CDN was purged (“purged on deploy”). The laptop opens the shop: the old HTML comes straight from the browser cache (“old index.html · fresh 1 day”). The shopper clicks Checkout: the page loads checkout.71ab.js, which was never loaded on this laptop. The request goes through the purged CDN to the Shop server, which no longer has it (“404 · checkout.71ab.js gone”).

**බලන්න:** ඊයේ index.html යැව්වේ max-age=86400 එක්ක, ඒ නිසා browser cache එක තාම ඒක fresh කියලා ගණන් කරනවා. රෑ කඩේ deploy කළා: පරණ files server එකෙන් අයින් කළා (“deploy · පරණ files අයින් කළා”), CDN එක purge කළා (“deploy එකේදී purge කළා”). Laptop එක කඩේ open කරනවා: පරණ HTML එක කෙලින්ම browser cache එකෙන් එනවා (“පරණ index.html · දවසක් fresh”). Shopper Checkout click කරනවා: page එක checkout.71ab.js load කරනවා, ඒක මේ laptop එකේ කවදාවත් load වෙලා නැහැ. Request එක purge කරපු CDN එක හරහා Shop server එකට යනවා, ඒක ළඟ දැන් ඒක නැහැ (“404 · checkout.71ab.js නැහැ”).

#### Beginner

**In simple words**

Your browser kept yesterday’s instructions page for a whole day. It still says “use the checkout from jar 71ab”, but the shop threw that jar away last night. You click Checkout and nothing happens.

**Like in real life**

An old shopping guide that sends you to a shop counter that closed last week: the guide still looks right, until you get there.

**සරලව කිව්වොත්**

ඔයාගේ browser එක ඊයේ උපදෙස් page එක මුළු දවසක්ම තියාගත්තා. ඒකේ තාම කියනවා “jar 71ab එකේ checkout එක පාවිච්චි කරන්න” කියලා, හැබැයි කඩේ ඒ jar එක ඊයේ රෑ විසි කළා. ඔයා Checkout click කරනවා, මුකුත් වෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගිය සතියේ වහපු කඩේ counter එකකට ඔයාව යවන පරණ shopping guide එකක් වගේ: එතනට යනකම් guide එක හරි වගේ පේනවා.

#### Advanced

**How it works**

- **A stored response can’t be called back::** the server never hears from that browser until the copy goes stale (Clear-Site-Data: "cache" only reaches a browser that makes some other request).
- **Lazily loaded chunks fail first,:** because they aren’t in the cache yet; the old main bundle still is, so the page opens. Vite’s docs describe exactly this after a deploy.
- **Fixes::** no-cache on the HTML (step 7), keeping the previous build’s files online for a while (which also helps tabs left open), and reloading on a failed chunk (vite:preloadError).

**Example**

_What the laptop sees_

```
index.html      Cache-Control: max-age=86400   ← stored yesterday, still fresh
app.3f9a.js     from the browser cache          ← the page opens
checkout.71ab.js  never loaded here → CDN (purged) → Shop server: 404

window.addEventListener("vite:preloadError", () => window.location.reload());
```

**මෙය වැඩ කරන හැටි**

- **තියාගත්තු response එකක් ආපහු ගන්න බැහැ::** copy එක stale වෙනකම් server එකට ඒ browser එකෙන් කිසිම දෙයක් අහන්න ලැබෙන්නේ නැහැ (Clear-Site-Data: "cache" යන්නේ වෙන request එකක් කරන browser එකකට විතරයි).
- **Lazy load කරන chunks මුලින්ම fail වෙනවා,:** මොකද ඒවා තාම cache එකේ නැහැ; පරණ main bundle එක තාම තියෙනවා, ඒ නිසා page එක open වෙනවා. Vite docs deploy එකකට පස්සේ හරියටම මේක විස්තර කරනවා.
- **විසඳුම්::** HTML එකට no-cache (පියවර 7), කලින් build එකේ files ටික කාලයක් online තියන එක (open කරලා තියන tabs වලටත් ඒක උදව් වෙනවා), සහ chunk එකක් fail වුණාම reload කරන එක (vite:preloadError).

**උදාහරණය**

_Laptop එකට පේන දේ_

```
index.html      Cache-Control: max-age=86400   ← stored yesterday, still fresh
app.3f9a.js     from the browser cache          ← the page opens
checkout.71ab.js  never loaded here → CDN (purged) → Shop server: 404

window.addEventListener("vite:preloadError", () => window.location.reload());
```

_Words to know:_ Cache busting, Fresh · _Message:_ 404 Not Found: deleted by the deploy

---

## Scenario: Personal data in a shared cache · Shared cache එකක පෞද්ගලික data

An account page is sent without private. The CDN keeps it and hands one shopper’s details to the next.

Account page එක private නැතුව යවනවා. CDN එක ඒක තියාගෙන එක shopper කෙනෙක්ගේ විස්තර ඊළඟ කෙනාට දෙනවා.

### 1. The wrong account · වැරදි account එක

**Watch:** The account page is sent with Cache-Control: max-age=60, without private. The laptop (Shopper A) asks first; the CDN keeps a copy (“stored · for everyone 60 s”). Twelve seconds later the phone (Shopper B, with a different cookie) asks for /api/me. Same URL, so the CDN answers from its copy with Age: 12, and the phone shows Shopper A’s name and email (“shows Shopper A’s account”).

**බලන්න:** Account page එක යවන්නේ Cache-Control: max-age=60 එක්ක, private නැතුව. Laptop එක (Shopper A) මුලින් අහනවා; CDN එක copy එකක් තියාගන්නවා (“තියාගත්තා · හැමෝටම තත්පර 60”). තත්පර දොළහකට පස්සේ phone එක (Shopper B, වෙනස් cookie එකක් එක්ක) /api/me ඉල්ලනවා. URL එක එකයි, ඒ නිසා CDN එක Age: 12 එක්ක ඒකේ copy එකෙන් උත්තර දෙනවා, phone එක Shopper A ගේ නමයි email එකයි පෙන්නනවා (“Shopper A ගේ account එක”).

#### Beginner

**In simple words**

The kiosk kept a copy of your shopping list as if it were the catalogue. When your neighbour asked for “my list”, the kiosk handed them yours.

**Like in real life**

A cloakroom that hands out coats by the hook number only: whoever asks for hook 12 gets the coat on it, whoever owns it.

**සරලව කිව්වොත්**

Kiosk එක ඔයාගේ shopping list එකේ copy එකක් catalogue එකක් වගේ තියාගත්තා. ඔයාගේ අල්ලපු ගෙදර කෙනා “මගේ list එක” ඉල්ලුවාම, kiosk එක එයාට දුන්නේ ඔයාගේ එක.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කොකු number එකෙන් විතරක් කබා දෙන cloakroom එකක් වගේ: කොකු 12 ඉල්ලන ඕනම කෙනෙකුට ඒකේ තියෙන කබාය ලැබෙනවා, ඒක කාගේ වුණත්.

#### Advanced

**How it works**

- **The cache key is the URL;:** the Cookie header isn’t part of it. RFC 9111 only stops shared caches from reusing responses to requests with Authorization (unless the response allows it), not with cookies.
- **The fix::** private (or no-cache, private) on anything personal, and check what your CDN does with cookies and Set-Cookie by default.

**Example**

_Two shoppers, one copy_

```
GET /api/me          Cookie: session=a81f…   (Shopper A)
← 200  Cache-Control: max-age=60             the CDN keeps it

GET /api/me          Cookie: session=7c2e…   (Shopper B, 12 s later)
← 200  Age: 12  {"name":"Shopper A",…}      same URL, same copy

Fix: Cache-Control: private, max-age=60
```

**මෙය වැඩ කරන හැටි**

- **Cache key එක URL එක;:** Cookie header එක ඒකේ කොටසක් නෙවෙයි. RFC 9111 shared caches නවත්තන්නේ Authorization තියෙන requests වලට responses ආයෙ පාවිච්චි කරන එක විතරයි (response එක අවසර දෙන්නේ නැත්නම්), cookies තියෙන ඒවා නෙවෙයි.
- **විසඳුම::** පෞද්ගලික ඕනම දෙයකට private (හරි no-cache, private), සහ ඔයාගේ CDN එක default විදිහට cookies සහ Set-Cookie එක්ක මොකද කරන්නේ කියලා check කරන්න.

**උදාහරණය**

_Shoppers දෙන්නෙක්, එක copy එකක්_

```
GET /api/me          Cookie: session=a81f…   (Shopper A)
← 200  Cache-Control: max-age=60             the CDN keeps it

GET /api/me          Cookie: session=7c2e…   (Shopper B, 12 s later)
← 200  Age: 12  {"name":"Shopper A",…}      same URL, same copy

Fix: Cache-Control: private, max-age=60
```

_Words to know:_ private (directive), Cache key · _Message:_ Shopper A’s account, given to Shopper B

---

## Parts of the scene

### Laptop (laptop)

|                   | English                                                                                                                                                                                  | සිංහල                                                                                                                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Client                                                                                                                                                                                   | Client                                                                                                                                                                                     |
| Simple summary    | A shopper using the shop’s website on a laptop.                                                                                                                                          | Laptop එකකින් කඩේ website එක පාවිච්චි කරන shopper කෙනෙක්.                                                                                                                                        |
| Like in real life | Like you at home, wanting to read the shop’s catalogue.                                                                                                                                  | ගෙදර ඉඳන් කඩේ catalogue එක කියවන්න ඕනේ ඔයා වගේ.                                                                                                                                               |
| What it does      | Opens the shop’s pages; Asks for products and the shopper’s account                                                                                                                      | කඩේ pages open කරනවා; Products සහ shopper ගේ account එක ඉල්ලනවා                                                                                                                             |
| Talks to          | Browser cache                                                                                                                                                                            | Browser cache                                                                                                                                                                              |
| Technical summary | The browser: the page and its fetch() calls. Every request goes through the browser’s HTTP cache first.                                                                                  | Browser එක: page එකයි ඒකේ fetch() calls එකයි. හැම request එකක්ම මුලින්ම යන්නේ browser එකේ HTTP cache එකට.                                                                                         |
| How it works      | Navigations and fetch() calls go to the HTTP cache, which answers fresh copies itself and sends the rest to the network. fetch()’s cache option and reload change what the cache may do. | Navigations සහ fetch() calls HTTP cache එකට යනවා. Fresh copies cache එකම උත්තර දෙනවා, ඉතුරු ඒවා network එකට යවනවා. fetch() එකේ cache option එකයි reload එකයි cache එකට කරන්න පුළුවන් දේ වෙනස් කරනවා. |
| Responsibilities  | Load pages and their files; Choose a cache mode when the default isn’t right; Recover when a file from an old deploy is gone                                                             | Pages සහ ඒවායේ files load කරන්න; Default එක හරි නැති වෙලාවට cache mode එකක් තෝරන්න; පරණ deploy එකක file එකක් නැති වුණාම recover වෙන්න                                                               |
| Inputs            | Answers from the browser cache or the network                                                                                                                                            | Browser cache එකෙන් හරි network එකෙන් හරි එන උත්තර                                                                                                                                              |
| Outputs           | Requests, through the browser cache                                                                                                                                                      | Browser cache එක හරහා යන requests                                                                                                                                                          |
| Examples          | from cache · no request; DevTools: (disk cache)                                                                                                                                          | cache එකෙන් · request නැහැ; DevTools: (disk cache)                                                                                                                                          |
| Advantages        | Gets fresh copies with no request at all                                                                                                                                                 | Fresh copies ගන්නවා කිසිම request එකක් නැතුව                                                                                                                                                    |
| Limitations       | Can’t see or clear what a CDN keeps                                                                                                                                                      | CDN එක තියාගන්න දේ බලන්නවත් clear කරන්නවත් බැහැ                                                                                                                                                  |
| Technologies      | Any browser, fetch() and its cache option, DevTools’ Network panel                                                                                                                       |                                                                                                                                                                                            |

### Browser cache (browser-cache)

|                   | English                                                                                                                                                                                           | සිංහල                                                                                                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Private cache                                                                                                                                                                                     | Private cache                                                                                                                                                                                                 |
| Simple summary    | The browser’s own cupboard of copies, just for this shopper.                                                                                                                                      | Browser එකේම copies අල්මාරිය, මේ shopper ට විතරයි.                                                                                                                                                                |
| Like in real life | Like a cupboard at home where you keep things you’ll need again.                                                                                                                                  | ආයෙ ඕනේ වෙන දේවල් තියාගන්න ගෙදර අල්මාරියක් වගේ.                                                                                                                                                                     |
| What it does      | Keeps copies the shop says it may keep; Checks old copies with the shop                                                                                                                           | කඩේ තියාගන්න කියන copies තියාගන්නවා; පරණ copies ගැන කඩෙන් අහනවා                                                                                                                                                     |
| Talks to          | Laptop; CDN; Shop server                                                                                                                                                                          | Laptop; CDN; Shop server                                                                                                                                                                                      |
| Technical summary | A private cache: stores responses by URL (and Vary), reuses fresh ones, revalidates stale ones, and may store private responses.                                                                  | Private cache එකක්: responses URL එකෙන් (සහ Vary එකෙන්) තියාගන්නවා, fresh ඒවා ආයෙ පාවිච්චි කරනවා, stale ඒවා revalidate කරනවා, private responses තියාගන්නත් පුළුවන්.                                                         |
| How it works      | For each request it looks up a stored response by method and URL. Fresh: answered at once. Stale with a validator: a conditional request, and a 304 freshens the copy. no-store: nothing is kept. | හැම request එකකටම method එකෙනුයි URL එකෙනුයි තියාගත්තු response එකක් හොයනවා. Fresh නම්: එතනම උත්තර දෙනවා. Validator එකක් එක්ක stale නම්: conditional request එකක්, 304 එකක් copy එක fresh කරනවා. no-store: මුකුත් තියාගන්නේ නැහැ. |
| Responsibilities  | Store what Cache-Control allows; Count each copy’s age against max-age; Revalidate stale and no-cache copies                                                                                      | Cache-Control අවසර දෙන දේ තියාගන්න; හැම copy එකකම age එක max-age එක්ක ගණන් කරන්න; Stale සහ no-cache copies revalidate කරන්න                                                                                         |
| Inputs            | Requests from the page; Responses with Cache-Control, ETag and Age                                                                                                                                | Page එකෙන් එන requests; Cache-Control, ETag සහ Age එක්ක responses                                                                                                                                               |
| Outputs           | Stored copies; Conditional requests (If-None-Match)                                                                                                                                               | තියාගත්තු copies; Conditional requests (If-None-Match)                                                                                                                                                           |
| Examples          | stored · fresh for 600 s; 304 · fresh for 600 s again                                                                                                                                             | තියාගත්තා · තත්පර 600ක් fresh; 304 · ආයෙත් තත්පර 600ක් fresh                                                                                                                                                         |
| Advantages        | Zero requests for fresh copies; Allowed to keep private answers                                                                                                                                   | Fresh copies වලට requests බිංදුවයි; Private උත්තර තියාගන්න අවසර තියෙනවා                                                                                                                                              |
| Limitations       | The server can’t take a stored copy back; Only helps this one browser                                                                                                                             | තියාගත්තු copy එකක් server එකට ආපහු ගන්න බැහැ; උදව් වෙන්නේ මේ browser එකට විතරයි                                                                                                                                        |
| Technologies      | The HTTP cache built into every browser, on disk and in memory                                                                                                                                    |                                                                                                                                                                                                               |

### CDN (cdn)

|                   | English                                                                                                                                                                                          | සිංහල                                                                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Shared cache                                                                                                                                                                                     | Shared cache                                                                                                                                                                           |
| Simple summary    | The kiosk near your street that keeps copies for everyone.                                                                                                                                       | හැමෝටම copies තියාගන්න, ඔයාගේ පාර ළඟ තියෙන kiosk එක.                                                                                                                                      |
| Like in real life | Like a newsstand: the paper is printed once, and everyone buys it at the corner.                                                                                                                 | පත්තර කඩේ වගේ: පත්තරේ print කරන්නේ එක පාරයි, හැමෝම ඒක හන්දියෙන් ගන්නවා.                                                                                                                        |
| What it does      | Keeps copies everyone may share; Passes private answers on without keeping them                                                                                                                  | හැමෝටම share කරන්න පුළුවන් copies තියාගන්නවා; Private උත්තර තියාගන්නේ නැතුව ඉස්සරහට යවනවා                                                                                                         |
| Talks to          | Browser cache; Phone; Shop server                                                                                                                                                                | Browser cache; Phone; Shop server                                                                                                                                                      |
| Technical summary | A shared, managed cache in front of the origin: follows s-maxage, private and no-store (unless it’s set up to do otherwise), adds Age, collapses identical requests and can be purged on demand. | Origin එකට ඉස්සරහින් තියෙන shared, managed cache එකක්: s-maxage, private සහ no-store පිළිපදිනවා (වෙනස් විදිහට set කරලා නැත්නම්), Age එකතු කරනවා, එකම requests එකතු කරනවා, ඕන වෙලාවක purge කරන්නත් පුළුවන්. |
| How it works      | Many edge servers close to users. Each keeps responses by URL (and Vary) for s-maxage, or max-age if there’s none; misses and revalidations go to the origin.                                    | Users ලට ළඟින් edge servers ගොඩක්. හැම එකක්ම responses URL එකෙන් (සහ Vary එකෙන්) s-maxage එකට, නැත්නම් max-age එකට තියාගන්නවා; misses සහ revalidations origin එකට යනවා.                          |
| Responsibilities  | Serve shared copies close to users; Never keep private or no-store answers; Tell clients a copy’s age (Age)                                                                                      | Users ලට ළඟින් shared copies දෙන්න; Private හරි no-store හරි උත්තර කවදාවත් තියාගන්නේ නැතුව ඉන්න; Copy එකක age එක clients ලට කියන්න (Age)                                                            |
| Inputs            | Requests from many users; Responses from the Shop server                                                                                                                                         | Users ගොඩකගේ requests; Shop server එකේ responses                                                                                                                                       |
| Outputs           | Shared copies with Age; Fewer requests to the origin                                                                                                                                             | Age එක්ක shared copies; Origin එකට අඩු requests                                                                                                                                          |
| Examples          | stored · shared for 600 s; private · not stored here                                                                                                                                             | තියාගත්තා · තත්පර 600ක් share; private · මෙතන තියාගන්නේ නැහැ                                                                                                                                 |
| Advantages        | One download serves many users; Faster answers from nearby                                                                                                                                       | එක download එකක් users ගොඩකට; ළඟින් එන නිසා ඉක්මන් උත්තර                                                                                                                                      |
| Limitations       | A missing private can leak personal data; Copies it keeps can only be removed by expiry or a purge                                                                                               | private අමතක වුණොත් පෞද්ගලික data leak වෙන්න පුළුවන්; තියාගත්තු copies අයින් වෙන්නේ expire වුණාම හරි purge කළාම හරි විතරයි                                                                                |
| Technologies      | Cloudflare, Fastly, Akamai, Amazon CloudFront, NGINX or Varnish as a reverse proxy                                                                                                               |                                                                                                                                                                                        |

### Shop server (server)

|                   | English                                                                                                                                                                                  | සිංහල                                                                                                                                                              |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Origin server                                                                                                                                                                            | Origin server                                                                                                                                                     |
| Simple summary    | The shop itself, which makes the pages and decides how long copies are good for.                                                                                                         | Pages හදන, copies කොච්චර කල් හොඳද කියලා තීරණය කරන කඩේම.                                                                                                               |
| Like in real life | Like the printing house that prints the catalogue and its “best before” date.                                                                                                            | Catalogue එකයි ඒකේ “best before” දවසයි print කරන printing press එක වගේ.                                                                                             |
| What it does      | Makes pages and answers; Says how long each copy may be kept                                                                                                                             | Pages සහ උත්තර හදනවා; හැම copy එකක්ම කොච්චර කල් තියාගන්න පුළුවන්ද කියනවා                                                                                                    |
| Talks to          | Browser cache; CDN                                                                                                                                                                       | Browser cache; CDN                                                                                                                                                |
| Technical summary | The origin server: sets Cache-Control, ETag and Vary on every response and answers conditional requests with 304.                                                                        | Origin server එක: හැම response එකකටම Cache-Control, ETag සහ Vary දානවා, conditional requests වලට 304 කියලා උත්තර දෙනවා.                                             |
| How it works      | Every response gets an explicit Cache-Control: long-lived for hashed files, no-cache for HTML and data that must be current, private for anything personal, no-store for sensitive data. | හැම response එකකටම පැහැදිලි Cache-Control එකක්: hashed files වලට දිගු කාලයක්, HTML සහ අලුත්ම වෙන්න ඕනේ data වලට no-cache, පෞද්ගලික දේට private, sensitive data වලට no-store. |
| Responsibilities  | Choose a Cache-Control for every response; Send validators (ETag) and answer 304; Keep old hashed files online for a while after a deploy                                                | හැම response එකකටම Cache-Control එකක් තෝරන්න; Validators (ETag) යවලා 304 උත්තර දෙන්න; Deploy එකකට පස්සේ පරණ hashed files ටික කාලයක් online තියන්න                          |
| Inputs            | Requests and conditional requests                                                                                                                                                        | Requests සහ conditional requests                                                                                                                                  |
| Outputs           | Responses with Cache-Control, ETag and Vary; 304 Not Modified                                                                                                                            | Cache-Control, ETag සහ Vary එක්ක responses; 304 Not Modified                                                                                                       |
| Examples          | deployed · app.8c1d.js; 1 request · 2 shoppers                                                                                                                                           | deploy කළා · app.8c1d.js; request 1 · shoppers 2                                                                                                                  |
| Advantages        | Decides caching for every cache on the way                                                                                                                                               | පාරේ තියෙන හැම cache එකකම caching තීරණය කරනවා                                                                                                                       |
| Limitations       | Can’t change a copy once it’s stored, until it goes stale                                                                                                                                | Copy එකක් තියාගත්තට පස්සේ, stale වෙනකම් ඒක වෙනස් කරන්න බැහැ                                                                                                              |
| Technologies      | Any web framework or static host, Next.js and Vite builds (long-lived hashed files)                                                                                                      |                                                                                                                                                                   |

### Phone (phone)

|                   | English                                                                                                                                              | සිංහල                                                                                                                                               |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Client                                                                                                                                               | Client                                                                                                                                             |
| Simple summary    | Another shopper, on a phone.                                                                                                                         | Phone එකකින් එන තවත් shopper කෙනෙක්.                                                                                                                   |
| Like in real life | Like your neighbour, asking the same kiosk for the same catalogue.                                                                                   | එකම kiosk එකෙන් එකම catalogue එක ඉල්ලන ඔයාගේ අල්ලපු ගෙදර කෙනා වගේ.                                                                                     |
| What it does      | Asks for the same product; Asks for their own account                                                                                                | එකම product එක ඉල්ලනවා; තමන්ගේම account එක ඉල්ලනවා                                                                                                    |
| Talks to          | CDN                                                                                                                                                  | CDN                                                                                                                                                |
| Technical summary | A second browser with its own (here empty) cache; it shows what a shared cache gives other users, for better and for worse.                          | තමන්ගේම (මෙතන හිස්) cache එකක් තියෙන දෙවෙනි browser එකක්; shared cache එකක් අනිත් users ලට දෙන දේ, හොඳටත් නරකටත්, පෙන්නනවා.                                     |
| How it works      | Its requests reach the CDN, which answers from a shared copy when it has a fresh one and adds Age. Its own browser cache counts Age against max-age. | ඒකේ requests CDN එකට යනවා, CDN එක fresh shared copy එකක් තියෙනවා නම් ඒකෙන් උත්තර දීලා Age එකතු කරනවා. ඒකේම browser cache එක Age එක max-age එක්ක ගණන් කරනවා. |
| Responsibilities  | Load the same pages as any other shopper                                                                                                             | අනිත් ඕනම shopper කෙනෙක් වගේම pages load කරන්න                                                                                                         |
| Inputs            | Answers from the CDN                                                                                                                                 | CDN එකේ උත්තර                                                                                                                                       |
| Outputs           | Requests with its own cookie                                                                                                                         | තමන්ගේම cookie එක්ක requests                                                                                                                         |
| Examples          | from the CDN · Age: 42; shows Shopper A’s account                                                                                                    | CDN එකෙන් · Age: 42; Shopper A ගේ account එක                                                                                                        |
| Advantages        | Gets copies another shopper already caused                                                                                                           | වෙන shopper කෙනෙක් නිසා CDN එකට ආපු copies ගන්නවා                                                                                                      |
| Limitations       | Gets whatever the CDN stored under that URL                                                                                                          | ඒ URL එකට CDN එක තියාගත්තු ඕනම දෙයක් ගන්නවා                                                                                                             |
| Technologies      | A mobile browser                                                                                                                                     |                                                                                                                                                    |

## Words to know

| Term                | English                                                                                                      | සිංහල                                                                                                    |
| ------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| Cache-Control       | The header that tells every cache whether, how long and where to keep a copy.                                | Copy එකක් තියාගන්න පුළුවන්ද, කොච්චර කල්ද, කොහේද කියලා හැම cache එකකටම කියන header එක.                             |
| Heuristic caching   | Caching a response that has no Cache-Control, for a guessed time (often 10% of its age since Last-Modified). | Cache-Control නැති response එකක් අනුමාන කරපු කාලයකට cache කරන එක (Last-Modified එකේ ඉඳන් ගිය කාලෙන් 10% වගේ).  |
| Private cache       | A cache for one user only, such as the browser’s HTTP cache.                                                 | එක user කෙනෙකුට විතරක් තියෙන cache එකක්, browser එකේ HTTP cache එක වගේ.                                      |
| Fresh               | A stored copy younger than its max-age: it may be used without asking.                                       | max-age එකට වඩා අලුත් තියාගත්තු copy එකක්: අහන්නේ නැතුව පාවිච්චි කරන්න පුළුවන්.                                        |
| max-age             | How many seconds a copy stays fresh after it was made.                                                       | Copy එකක් හැදුවට පස්සේ තත්පර කීයක් fresh ද කියන එක.                                                            |
| Stale               | A stored copy older than its max-age: it must be checked before reuse.                                       | max-age එකට වඩා පරණ තියාගත්තු copy එකක්: ආයෙ පාවිච්චි කරන්න කලින් check කරන්න ඕනේ.                                 |
| Revalidation        | Asking the server whether a stored copy is still current; a 304 means yes, no body.                          | තියාගත්තු copy එක තාම අලුත්ම එකද කියලා server එකෙන් අහන එක; 304 කියන්නේ ඔව්, body එකක් නැහැ.                       |
| Shared cache        | A cache that serves many users, such as a CDN or a reverse proxy.                                            | Users ගොඩකට සේවය කරන cache එකක්, CDN එකක් හරි reverse proxy එකක් හරි වගේ.                                    |
| CDN                 | Content delivery network: servers near users that keep shared copies of a site’s responses.                  | Content delivery network: site එකක responses වල shared copies තියාගන්න, users ලට ළඟ තියෙන servers.         |
| s-maxage            | max-age for shared caches only; it overrides max-age there.                                                  | Shared caches වලට විතරක් max-age; එතනදී ඒක max-age එක override කරනවා.                                      |
| Age                 | A header from shared caches: how many seconds the copy has been stored.                                      | Shared caches දාන header එකක්: copy එක තත්පර කීයක් තියාගෙන හිටියද කියන එක.                                      |
| Cache key           | What a cache files a copy under: the method and URL, plus any headers named in Vary.                         | Cache එකක් copy එකක් file කරන්නේ මොකෙන්ද කියන එක: method එකයි URL එකයි, Vary එකේ නම් කරපු headers එක්ක.           |
| Vary                | A header naming request headers that are part of the cache key.                                              | Cache key එකට අයිති request headers නම් කරන header එකක්.                                                    |
| private (directive) | Only the user’s own browser may keep this response, never a shared cache.                                    | මේ response එක තියාගන්න පුළුවන් user ගේම browser එකට විතරයි, shared cache එකකට කවදාවත් නැහැ.                    |
| no-cache            | Keep a copy if you like, but check it with the server before every use.                                      | ඕන නම් copy එකක් තියාගන්න, හැබැයි හැම පාරම පාවිච්චි කරන්න කලින් server එකෙන් check කරන්න.                            |
| no-store            | No cache may keep any copy of this response.                                                                 | මේ response එකේ කිසිම copy එකක් කිසිම cache එකකට තියාගන්න බැහැ.                                                |
| Cache busting       | Putting a version or content hash in a file’s name, so a changed file gets a new URL.                        | File එකක නමට version එකක් හරි content hash එකක් හරි දාන එක, ඒ නිසා වෙනස් වුණු file එකකට අලුත් URL එකක්.            |
| immutable           | This file never changes while it’s fresh, so don’t even check it on reload.                                  | මේ file එක fresh කාලේ කවදාවත් වෙනස් වෙන්නේ නැහැ, ඒ නිසා reload එකේදීවත් check කරන්න එපා.                       |
| Cache mode          | fetch()’s cache option: how a request may use the HTTP cache, such as no-cache or reload.                    | fetch() එකේ cache option එක: request එකකට HTTP cache එක පාවිච්චි කරන්න පුළුවන් විදිහ, no-cache හරි reload හරි වගේ. |

## Message captions

| Message                  | English                                        | සිංහල                                      |
| ------------------------ | ---------------------------------------------- | ----------------------------------------- |
| get-product              | GET product 42                                 | Product 42 GET කරනවා                      |
| product-no-store         | Product 42, no-store                           | Product 42, no-store                      |
| product-max-age          | Product 42, max-age=600                        | Product 42, max-age=600                   |
| product-from-cache       | Product 42, from the browser cache             | Product 42, browser cache එකෙන්            |
| revalidate-v7            | Is version v7 still current?                   | Version v7 තාම අලුත්ම එකද?                  |
| not-modified-v7          | 304 Not Modified: still v7                     | 304 Not Modified: තාම v7                  |
| product-shared           | Product 42, s-maxage=600 for the CDN           | Product 42, CDN එකට s-maxage=600          |
| product-age-42           | Product 42 from the CDN, Age: 42               | CDN එකෙන් Product 42, Age: 42              |
| get-me                   | GET my account, with my cookie                 | මගේ account එක GET කරනවා, මගේ cookie එක්ක  |
| me-private               | My account, private                            | මගේ account එක, private                   |
| get-stock                | GET the stock level                            | Stock level එක GET කරනවා                  |
| revalidate-stock         | Is stock version s3 still current?             | Stock version s3 තාම අලුත්ම එකද?            |
| stock-not-modified       | 304 Not Modified: still s3                     | 304 Not Modified: තාම s3                  |
| stock-from-cache         | The stock level, from the browser cache        | Stock level එක, browser cache එකෙන්        |
| get-payment-methods      | GET my saved cards                             | මගේ save කරපු cards GET කරනවා              |
| payment-methods-no-store | My saved cards, no-store                       | මගේ save කරපු cards, no-store              |
| get-index                | GET index.html                                 | index.html GET කරනවා                      |
| revalidate-index         | Is index.html version h41 still current?       | index.html version h41 තාම අලුත්ම එකද?      |
| index-new                | The new index.html: version h42                | අලුත් index.html: version h42               |
| get-app-new              | GET app.8c1d.js                                | app.8c1d.js GET කරනවා                     |
| app-immutable            | app.8c1d.js, kept for a year                   | app.8c1d.js, අවුරුද්දකට තියාගන්නවා             |
| fetch-product            | fetch(): product 42                            | fetch(): product 42                       |
| fetch-no-cache           | fetch() with cache: "no-cache"                 | cache: "no-cache" එක්ක fetch()             |
| index-old-cached         | Yesterday’s index.html, from the browser cache | ඊයේ index.html, browser cache එකෙන්        |
| get-checkout-chunk       | GET checkout.71ab.js                           | checkout.71ab.js GET කරනවා                |
| chunk-404                | 404 Not Found: deleted by the deploy           | 404 Not Found: deploy එක අයින් කළා          |
| get-me-a                 | GET /api/me, Shopper A’s cookie                | GET /api/me, Shopper A ගේ cookie එක       |
| me-shared                | Shopper A’s account, max-age=60                | Shopper A ගේ account එක, max-age=60       |
| get-me-b                 | GET /api/me, Shopper B’s cookie                | GET /api/me, Shopper B ගේ cookie එක       |
| me-a-age-12              | Shopper A’s account, given to Shopper B        | Shopper A ගේ account එක, Shopper B ට දුන්නා |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge             | English                      | සිංහල                        |
| ----------------- | ---------------------------- | --------------------------- |
| not-stored        | no-store · nothing kept      | no-store · තියාගත්තේ නැහැ     |
| downloaded-again  | visit 2 · downloaded again   | දෙවෙනි පාර · ආයෙත් download   |
| stored-fresh      | stored · fresh for 600 s     | තියාගත්තා · තත්පර 600ක් fresh   |
| from-cache        | from cache · no request      | cache එකෙන් · request නැහැ   |
| stale             | 10 min later · stale         | විනාඩි 10කට පස්සේ · stale      |
| fresh-again       | 304 · fresh for 600 s again  | 304 · ආයෙත් තත්පර 600ක් fresh  |
| cdn-stored        | stored · shared for 600 s    | තියාගත්තා · තත්පර 600ක් share   |
| browser-60        | browser keeps it 60 s        | browser එකේ තත්පර 60යි        |
| from-cdn          | from the CDN · Age: 42       | CDN එකෙන් · Age: 42          |
| one-request       | 1 request · 2 shoppers       | request 1 · shoppers 2      |
| private-skipped   | private · not stored here    | private · මෙතන තියාගන්නේ නැහැ |
| private-kept      | kept for this browser only   | මේ browser එකට විතරයි         |
| no-cache-checked  | no-cache · asked · 304       | no-cache · ඇහුවා · 304       |
| deployed          | deployed · app.8c1d.js       | deploy කළා · app.8c1d.js    |
| index-checked     | index.html checked · new     | index.html check කළා · අලුත්  |
| kept-a-year       | app.8c1d.js · kept a year    | app.8c1d.js · අවුරුද්දකට       |
| disk-cache        | DevTools: (disk cache)       | DevTools: (disk cache)      |
| fetch-no-cache    | cache: "no-cache" · 304      | cache: "no-cache" · 304     |
| old-files-deleted | deploy · old files deleted   | deploy · පරණ files අයින් කළා  |
| purged            | purged on deploy             | deploy එකේදී purge කළා       |
| old-html          | old index.html · fresh 1 day | පරණ index.html · දවසක් fresh |
| chunk-404         | 404 · checkout.71ab.js gone  | 404 · checkout.71ab.js නැහැ |
| stored-for-all    | stored · for everyone 60 s   | තියාගත්තා · හැමෝටම තත්පර 60    |
| wrong-account     | shows Shopper A’s account    | Shopper A ගේ account එක     |
