# Reverse Proxy Caching module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/reverse-proxy-caching/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [reverse-proxy-caching.md](reverse-proxy-caching.md).

---

## Main path

## In front of your servers · ඔයාගේ servers ඉස්සරහින්

### 1. A counter in front of the kitchen · කුස්සිය ඉස්සරහ counter එකක්

**Watch:** Kai opens the shop. His request reaches one public address (“one address for the shop”), and the proxy passes it to an app server, which builds the Kettle’s page (“builds the page: 300 ms”). Mia opens the same page; the proxy takes turns (“sends to app 1, then 2”), and App server 2 builds it all over again (“and again: 300 ms”). The cache is still empty (“empty for now”).

**බලන්න:** Kai shop එක අරිනවා. එයාගේ request එක එක public address එකකට යනවා (“shop එකට එක address එකයි”), proxy එක ඒක app server එකකට දෙනවා, ඒක Kettle එකේ page එක හදනවා (“page එක හදනවා: 300 ms”). Mia එකම page එක අරිනවා; proxy එක මාරුවෙන් මාරුවට යවනවා (“app 1, ඊට පස්සේ 2 ට”), App server 2 ඒක ආයෙත් මුල ඉඳන් හදනවා (“ආයෙත්: 300 ms”). Cache එක තාම හිස් (“තාම හිස්”).

#### Beginner

**In simple words**

In a restaurant, you don’t walk into the kitchen. You talk to the person at the counter. They take your order to one of the cooks, and bring your food back. Right now, every bowl of soup is cooked fresh, even if ten people order the same soup.

**Like in real life**

The reception desk of a big office: you never need to know which room the person you want is in.

**සරලව කිව්වොත්**

Restaurant එකකදී ඔයා කුස්සියට යන්නේ නැහැ. ඔයා counter එකේ ඉන්න කෙනාත් එක්ක කතා කරනවා. එයා ඔයාගේ order එක කෝකියෙක්ට අරන් ගිහින් කෑම ආපහු ගේනවා. දැනට හැම soup bowl එකක්ම අලුතෙන්ම උයනවා, දහ දෙනෙක් එකම soup එක order කළත්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ලොකු office එකක reception desk එක: ඔයාට ඕනේ කෙනා ඉන්නේ මොන කාමරේද කියලා දැනගන්න ඕනෙම නැහැ.

#### Advanced

**How it works**

- **A reverse proxy:** it stands in front of your servers. Clients talk only to it, and it forwards each request to an app server (nginx’s proxy_pass). A forward proxy is the other way round, in front of clients (general).
- **Its other jobs:** ending TLS, spreading requests over servers (round robin by default in an nginx upstream), compressing, and caching (general; spreading load is Load Balancing).
- **Not a CDN:** it’s yours, in your data center, next to your servers. A CDN sits near users, in many places (CDN Caching).
- **Tried out:** two requests to the same address went to app 1 and then app 2 (nginx 1.30.8).

**Example**

_One address, two app servers_

```
upstream app {
  server 10.0.0.11:8080;
  server 10.0.0.12:8080;
}
server {
  listen 443 ssl;
  location / { proxy_pass http://app; }
}
```

**මෙය වැඩ කරන හැටි**

- **Reverse proxy එකක්:** ඒක ඔයාගේ servers ඉස්සරහින් ඉන්නවා. Clients කතා කරන්නේ ඒකත් එක්ක විතරයි, ඒක හැම request එකක්ම app server එකකට යවනවා (nginx ගේ proxy_pass). Forward proxy එකක් අනිත් පැත්තට, clients ඉස්සරහින් (general).
- **ඒකේ අනිත් වැඩ:** TLS ඉවර කරන එක, servers අතර requests බෙදන එක (nginx upstream එකක default විදිහට round robin), compress කරන එක, cache කරන එක (general; බර බෙදන එක Load Balancing).
- **CDN එකක් නෙවෙයි:** ඒක ඔයාගේ, ඔයාගේ data center එකේ, ඔයාගේ servers ළඟ. CDN එකක් users ළඟ, තැන් ගොඩක (CDN Caching).
- **Try කරලා බැලුවා:** එකම address එකට requests දෙකක් app 1 ට ඊට පස්සේ app 2 ට ගියා (nginx 1.30.8).

**උදාහරණය**

_එක address එකක්, app servers දෙකක්_

```
upstream app {
  server 10.0.0.11:8080;
  server 10.0.0.12:8080;
}
server {
  listen 443 ssl;
  location / { proxy_pass http://app; }
}
```

_Words to know:_ Reverse proxy, Upstream · _Message:_ Get the Kettle’s page

---

### 2. MISS, stored, HIT · MISS, තියාගත්තා, HIT

**Watch:** The shop turns on caching. Kai asks for the Kettle’s data; the proxy files it under a key (“key: scheme+host+URI”) and looks in its cache (“MISS · not stored yet”). App server 1 answers, with max-age=60, and the proxy keeps a copy (“stored for 60 s”, “X-Cache-Status: MISS”). Mia asks for the same thing; the proxy answers from its cache (“X-Cache-Status: HIT”), and no app server is asked (“not asked ✓”).

**බලන්න:** Shop එක caching on කරනවා. Kai Kettle එකේ data ඉල්ලනවා; proxy එක ඒක key එකක් යටතේ තියනවා (“key: scheme+host+URI”), තමන්ගේ cache එක බලනවා (“MISS · තාම තියාගෙන නැහැ”). App server 1 max-age=60 එක්ක උත්තර දෙනවා, proxy එක copy එකක් තියාගන්නවා (“තත්පර 60 තියාගත්තා”, “X-Cache-Status: MISS”). Mia එකම දේ ඉල්ලනවා; proxy එක තමන්ගේ cache එකෙන් උත්තර දෙනවා (“X-Cache-Status: HIT”), කිසිම app server එකකින් අහන්නේ නැහැ (“ඇහුවේ නැහැ ✓”).

#### Beginner

**In simple words**

Now the counter has a warming shelf. The first bowl of today’s soup comes from the kitchen, and the person at the counter puts a second bowl on the shelf, with a label. When the next person orders the same soup, they hand over the bowl from the shelf. The cooks don’t even look up.

**Like in real life**

A bakery that keeps the most popular bread on the shelf instead of baking each loaf to order.

**සරලව කිව්වොත්**

දැන් counter එකට warming shelf එකක් තියෙනවා. අද soup එකේ පළවෙනි bowl එක කුස්සියෙන් එනවා, counter එකේ කෙනා දෙවෙනි bowl එකක් label එකකුත් එක්ක shelf එකේ තියනවා. ඊළඟ කෙනා එකම soup එක order කළාම, එයා shelf එකේ තියෙන bowl එක දෙනවා. කෝකියෝ ඔළුව උස්සලා බලන්නෙවත් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම පාන් ගෙඩියක්ම order එකට පුච්චන්නේ නැතුව ජනප්‍රියම පාන් shelf එකේ තියාගන්න bakery එකක්.

#### Advanced

**How it works**

- **proxy_cache:** turns it on, with a zone from proxy_cache_path. The default key is $scheme$proxy_host$request_uri. The query is part of it, exactly as sent, so ?a=1&b=2 and ?b=2&a=1 were two misses (tried out).
- **Lifetimes come from the app’s headers:** X-Accel-Expires first, then Expires or Cache-Control (nginx docs). max-age=60 gave MISS, then HIT, with one app request (tried out).
- **See it:** add_header X-Cache-Status $upstream_cache_status shows MISS, HIT, BYPASS, EXPIRED, STALE, UPDATING or REVALIDATED (nginx caching guide).
- **Varnish:** does the same with its own language, VCL, and a key from the URL and host (general).

**Example**

_Caching on, with a status header_

```
proxy_cache_path /var/cache/nginx
  keys_zone=shop:10m;
location /api/ {
  proxy_cache shop;
  proxy_pass http://app;
  add_header X-Cache-Status
    $upstream_cache_status;
}
```

**මෙය වැඩ කරන හැටි**

- **proxy_cache:** proxy_cache_path එකේ zone එකක් එක්ක ඒක on කරනවා. Default key එක $scheme$proxy_host$request_uri. Query එක එවපු විදිහටම ඒකේ කොටසක්, ඉතින් ?a=1&b=2 සහ ?b=2&a=1 misses දෙකක් වුණා (try කරලා බැලුවා).
- **Lifetimes එන්නේ app එකේ headers වලින්:** මුලින්ම X-Accel-Expires, ඊට පස්සේ Expires හෝ Cache-Control (nginx docs). max-age=60 එකෙන් MISS, ඊට පස්සේ HIT, app request එකක් එක්ක (try කරලා බැලුවා).
- **ඒක බලන්න:** add_header X-Cache-Status $upstream_cache_status එකෙන් MISS, HIT, BYPASS, EXPIRED, STALE, UPDATING හෝ REVALIDATED පෙන්නනවා (nginx caching guide).
- **Varnish:** ඒකේම භාෂාව VCL එකෙන්, URL එකෙනුයි host එකෙනුයි හදන key එකක් එක්ක එකම දේ කරනවා (general).

**උදාහරණය**

_Caching on, status header එකක් එක්ක_

```
proxy_cache_path /var/cache/nginx
  keys_zone=shop:10m;
location /api/ {
  proxy_cache shop;
  proxy_pass http://app;
  add_header X-Cache-Status
    $upstream_cache_status;
}
```

_Words to know:_ Cache key, Cache status · _Message:_ Product 42, from the proxy’s cache (HIT)

---

### 3. One cache for every app server · හැම app server එකකටම එක cache එකක්

**Watch:** App server 2 builds the Kettle’s page once (“built once, by app 2”), and the proxy keeps it. When Kai asks, the proxy answers from its cache, though App server 1 never built that page (“HIT, app 1 not asked”). Then the shop deploys, and the app servers restart (“restarting for deploy”). The proxy keeps serving its copies (“HIT during the deploy”).

**බලන්න:** App server 2 Kettle එකේ page එක එක පාරක් හදනවා (“app 2 එක පාරක් හැදුවා”), proxy එක ඒක තියාගන්නවා. Kai ඉල්ලනකොට proxy එක cache එකෙන් උත්තර දෙනවා, App server 1 ඒ page එක කවදාවත් හැදුවේ නැති වුණත් (“HIT, app 1 ඇහුවේ නැහැ”). ඊට පස්සේ shop එක deploy කරනවා, app servers restart වෙනවා (“deploy නිසා restart”). Proxy එක දිගටම තමන්ගේ copies දෙනවා (“deploy අතරෙත් HIT”).

#### Beginner

**In simple words**

There’s only one warming shelf, at the counter. It doesn’t matter which cook made the soup: the shelf is for everyone. And when the cooks change their aprons, the soup on the shelf is still there, still warm.

**Like in real life**

A shared fridge in an office kitchen: anyone’s lunch put in it can be found by anyone.

**සරලව කිව්වොත්**

Counter එකේ තියෙන්නේ එක warming shelf එකයි. Soup එක හැදුවේ මොන කෝකියාද කියන එක වැදගත් නැහැ: shelf එක හැමෝටම. කෝකියෝ apron මාරු කරනකොටත්, shelf එකේ soup එක තාම එතන, තාම රස්නෙට.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Office කුස්සියක shared fridge එකක්: ඒකේ දාපු කාගෙ හරි lunch එක ඕනම කෙනෙක්ට හොයාගන්න පුළුවන්.

#### Advanced

**How it works**

- **One cache, shared:** a copy made by any app server serves requests that would have gone to any other. A cache inside each app process fills separately on every server (Application Cache) (general).
- **It outlives app restarts:** the copies are files on the proxy’s disk, not in the app’s memory (nginx docs).
- **App servers down:** with both stopped, a fresh cached copy was still served as 200 HIT; an address that wasn’t cached got 502 (tried out). Serving stale copies when the app fails is proxy_cache_use_stale error timeout (Stale-While-Revalidate).
- **More app servers, same hit ratio:** adding servers doesn’t split the cache (general).

**Example**

_Any server’s copy, for everyone_

```
GET /products/42  → app 2  MISS
GET /products/42  → HIT (no app)
app 1, app 2 restarting …
GET /products/42  → HIT
```

**මෙය වැඩ කරන හැටි**

- **එක cache එකක්, share කරලා:** ඕනම app server එකක් හදපු copy එකක් අනිත් ඕනම එකකට යන්න තිබ්බ requests වලට සේවය කරනවා. හැම app process එකක් ඇතුළේම තියෙන cache එකක් හැම server එකකම වෙන වෙනම පිරෙනවා (Application Cache) (general).
- **ඒක app restarts වලින් බේරෙනවා:** copies තියෙන්නේ app එකේ memory එකේ නෙවෙයි, proxy එකේ disk එකේ files විදිහට (nginx docs).
- **App servers down:** දෙකම නවත්තලා තිබ්බත් fresh cache කරපු copy එකක් 200 HIT විදිහට දුන්නා; cache නොකරපු address එකකට 502 ආවා (try කරලා බැලුවා). App එක fail වුණාම stale copies දෙන එක proxy_cache_use_stale error timeout (Stale-While-Revalidate).
- **App servers වැඩි වුණත් hit ratio එකමයි:** servers එකතු කරන එකෙන් cache එක කැඩෙන්නේ නැහැ (general).

**උදාහරණය**

_ඕනම server එකක copy එක, හැමෝටම_

```
GET /products/42  → app 2  MISS
GET /products/42  → HIT (no app)
app 1, app 2 restarting …
GET /products/42  → HIT
```

_Words to know:_ Shared cache · _Message:_ The page, from the proxy’s cache (HIT)

---

## Rules in your config · ඔයාගේ config එකේ නීති

### 4. What the proxy won’t keep · Proxy එක තියාගන්නේ නැති දේවල්

**Watch:** Some answers aren’t kept. The cart sets a cookie (“Set-Cookie → not kept”), the account page says private (“private → not kept”), and an order is a POST (“POST → never cached”). The Kettle’s page has no caching headers at all, so the shop gives it a lifetime in the proxy’s config (“proxy_cache_valid 10m”, “kept 10 min by config”).

**බලන්න:** සමහර උත්තර තියාගන්නේ නැහැ. Cart එක cookie එකක් set කරනවා (“Set-Cookie → තියාගන්නෑ”), account page එක private කියනවා (“private → තියාගන්නෑ”), order එකක් POST එකක් (“POST → කවදාවත් cache නෑ”). Kettle එකේ page එකේ caching headers කොහෙත්ම නැහැ, ඉතින් shop එක proxy එකේ config එකේ ඒකට lifetime එකක් දෙනවා (“proxy_cache_valid 10m”, “config එකෙන් විනාඩි 10”).

#### Beginner

**In simple words**

Some things never go on the warming shelf. A dish with someone’s name on it. A dish the cook says is “just for this table”. And you can’t put a phone call on a shelf! If the cook forgets to say how long a dish may wait, the restaurant has its own rule: ten minutes, then it goes.

**Like in real life**

A café keeps sandwiches in the display, but your custom order with your name on the cup is made just for you.

**සරලව කිව්වොත්**

සමහර දේවල් කවදාවත් warming shelf එකට යන්නේ නැහැ. කෙනෙක්ගේ නම තියෙන කෑමක්. කෝකියා “මේ table එකට විතරයි” කියන කෑමක්. තව phone call එකක් shelf එකක තියන්න බැහැනේ! කෑමක් කොච්චර වෙලා ඉන්න පුළුවන්ද කියන්න කෝකියාට අමතක වුණොත්, restaurant එකට තමන්ගේම නීතියක් තියෙනවා: විනාඩි දහයයි, ඊට පස්සේ අයින්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Café එකක display එකේ sandwiches තියෙනවා, ඒත් ඔයාගේ නම cup එකේ තියෙන ඔයාගේම order එක හදන්නේ ඔයාට විතරයි.

#### Advanced

**How it works**

- **nginx won’t cache:** a response with Set-Cookie, or with Vary: \* (nginx docs); and, by default, responses with private, no-cache or no-store (nginx caching guide). Only GET and HEAD are cached by default (proxy_cache_methods). All five were tried, and none were stored (tried out).
- **No headers, no caching:** without Expires or Cache-Control: max-age, nginx doesn’t store the answer (caching guide). proxy_cache_valid 200 10m gives such answers a lifetime, and then it was MISS, then HIT (tried out).
- **Overriding is risky:** proxy_ignore_headers Set-Cookie Cache-Control makes nginx cache answers the app meant to keep personal (nginx docs; general).
- **Varnish is stricter about requests:** its built-in VCL doesn’t use the cache when the request has a cookie, or when the response sets one (Varnish docs).
- **Request cookies don’t change the nginx key:** so a personal answer without Set-Cookie or private would be shared (HTTP Cache-Control, scenario “Personal data in a shared cache”) (general).

**Example**

_Kept, or not_

```
Set-Cookie: cart=3       not cached
Cache-Control: private   not cached
Cache-Control: no-store  not cached
Vary: *                  not cached
POST /orders             not cached
(no headers)             not cached
  + proxy_cache_valid 10m  cached
```

**මෙය වැඩ කරන හැටි**

- **nginx cache කරන්නේ නැහැ:** Set-Cookie හෝ Vary: \* තියෙන response එකක් (nginx docs); default විදිහට private, no-cache හෝ no-store තියෙන responses (nginx caching guide). Default විදිහට cache කරන්නේ GET සහ HEAD විතරයි (proxy_cache_methods). පහම try කළා, එකක්වත් තියාගත්තේ නැහැ (try කරලා බැලුවා).
- **Headers නැත්නම් caching නැහැ:** Expires හෝ Cache-Control: max-age නැත්නම් nginx උත්තරය තියාගන්නේ නැහැ (caching guide). proxy_cache_valid 200 10m එහෙම උත්තර වලට lifetime එකක් දෙනවා, ඊට පස්සේ MISS, ඊළඟට HIT ආවා (try කරලා බැලුවා).
- **Override කරන එක අවදානම්:** proxy_ignore_headers Set-Cookie Cache-Control නිසා app එක පෞද්ගලිකව තියන්න හිතපු උත්තර nginx cache කරනවා (nginx docs; general).
- **Varnish requests ගැන තව තදයි:** request එකේ cookie එකක් තියෙනකොට, හෝ response එක cookie එකක් set කරනකොට ඒකේ built-in VCL cache එක පාවිච්චි කරන්නේ නැහැ (Varnish docs).
- **Request cookies nginx key එක වෙනස් කරන්නේ නැහැ:** ඉතින් Set-Cookie හෝ private නැති පෞද්ගලික උත්තරයක් share වෙනවා (HTTP Cache-Control, scenario “Shared cache එකක පෞද්ගලික data”) (general).

**උදාහරණය**

_තියාගන්නවා, නැත්නම් නැහැ_

```
Set-Cookie: cart=3       not cached
Cache-Control: private   not cached
Cache-Control: no-store  not cached
Vary: *                  not cached
POST /orders             not cached
(no headers)             not cached
  + proxy_cache_valid 10m  cached
```

_Words to know:_ proxy_cache_valid · _Message:_ Kai’s cart, setting a cookie: not kept

---

### 5. Logged-in users · Log in වෙච්ච users

**Watch:** Kai logs in. His requests carry a session cookie, so the proxy skips the cache for him (“session cookie → BYPASS”), and App server 1 builds his own page (“builds Kai’s own page”). Mia is a guest and still gets the cached page (“guest page: HIT”). Next, the shop caches one page for everyone and lets the browser fetch Kai’s name on its own (“shell cached, name live”).

**බලන්න:** Kai log in වෙනවා. එයාගේ requests වල session cookie එකක් තියෙනවා, ඉතින් proxy එක එයාට cache එක පහු කරනවා (“session cookie → BYPASS”), App server 1 එයාගේම page එක හදනවා (“Kai ගේම page එක හදනවා”). Mia guest කෙනෙක්, එයාට තාම cache කරපු page එක ලැබෙනවා (“guest page: HIT”). ඊළඟට shop එක හැමෝටම එක page එකක් cache කරලා, Kai ගේ නම browser එකට තනියම ගේන්න දෙනවා (“shell cache, නම live”).

#### Beginner

**In simple words**

Kai has a special order: no nuts! So his soup never comes from the shelf; a cook makes it just for him. Mia has no special order, so she gets the soup from the shelf. And the restaurant gets clever: everyone gets the same bowl from the shelf, and Kai’s name tag is added at the table.

**Like in real life**

A bakery sells the same cake to everyone, and writes your name on it with icing while you wait.

**සරලව කිව්වොත්**

Kai ට special order එකක් තියෙනවා: කජු එපා! ඉතින් එයාගේ soup එක කවදාවත් shelf එකෙන් එන්නේ නැහැ; කෝකියෙක් ඒක එයාට විතරක් හදනවා. Mia ට special order එකක් නැහැ, ඉතින් එයාට shelf එකෙන් soup ලැබෙනවා. Restaurant එක දක්ෂ වෙනවා: හැමෝටම shelf එකෙන් එකම bowl එක, Kai ගේ name tag එක table එකේදී එකතු කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bakery එකක් හැමෝටම එකම cake එක විකුණනවා, ඔයා ඉන්න ගමන් icing වලින් ඔයාගේ නම ලියනවා.

#### Advanced

**How it works**

- **Skip the cache for logged-in users:** proxy_cache_bypass $cookie_session sends their requests to the app, and proxy_no_cache $cookie_session stops their answers being stored. Guests got MISS, then HIT; with the cookie, both were BYPASS (tried out).
- **Hole-punching:** cache the page for everyone, and fill in the personal part separately. Varnish can build a page from fragments with their own cache rules (ESI, esi:include) (Varnish docs). Or the browser fetches /api/me and fills in the name (general).
- **Watch the hit ratio:** if most users are logged in, bypassing them leaves little to cache. Then cache the shared parts (general).

**Example**

_Bypass for a session cookie_

```
location / {
  proxy_cache shop;
  proxy_cache_valid 200 10m;
  proxy_cache_bypass $cookie_session;
  proxy_no_cache     $cookie_session;
  proxy_pass http://app;
}
```

**මෙය වැඩ කරන හැටි**

- **Log in වෙච්ච users ලට cache එක පහු කරන්න:** proxy_cache_bypass $cookie_session එයාලගේ requests app එකට යවනවා, proxy_no_cache $cookie_session එයාලගේ උත්තර තියාගන්න එක නවත්තනවා. Guests ට MISS, ඊට පස්සේ HIT; cookie එක එක්ක දෙපාරම BYPASS (try කරලා බැලුවා).
- **Hole-punching:** page එක හැමෝටම cache කරලා, පෞද්ගලික කොටස වෙනම පුරවන්න. Varnish ට තමන්ගේම cache නීති තියෙන කොටස් වලින් page එකක් හදන්න පුළුවන් (ESI, esi:include) (Varnish docs). නැත්නම් browser එක /api/me ගේනලා නම පුරවනවා (general).
- **Hit ratio එක බලන්න:** ගොඩක් users log in වෙලා නම්, එයාලව bypass කරනකොට cache කරන්න ඉතුරු වෙන්නේ ටිකයි. එතකොට share වෙන කොටස් cache කරන්න (general).

**උදාහරණය**

_Session cookie එකකට bypass_

```
location / {
  proxy_cache shop;
  proxy_cache_valid 200 10m;
  proxy_cache_bypass $cookie_session;
  proxy_no_cache     $cookie_session;
  proxy_pass http://app;
}
```

_Words to know:_ Cache bypass, Hole-punching · _Message:_ Kai’s own page, past the cache (BYPASS)

---

### 6. Microcaching · Microcaching

**Watch:** The flash sale starts, and the Kettle’s page gets about a thousand requests a second. The shop caches it for just one second (“page cached for 1 s”). Nearly every request is answered from the cache (“hits this second ×999”), while the app builds the page about once a second (“1 build per second”). The price on the page is at most a second old (“at most 1 s old”).

**බලන්න:** Flash sale එක පටන් ගන්නවා, Kettle එකේ page එකට තත්පරයට requests දාහක් විතර එනවා. Shop එක ඒක තත්පරයකට විතරක් cache කරනවා (“page එක තත්පර 1 cache”). හැම request එකකටම වගේ cache එකෙන් උත්තර දෙනවා (“මේ තත්පරේ hits ×999”), app එක page එක හදන්නේ තත්පරයට එක පාරක් විතර (“තත්පරයට build 1යි”). Page එකේ මිල උපරිම තත්පරයක් පරණයි (“උපරිම තත්පර 1 පරණයි”).

#### Beginner

**In simple words**

At lunchtime, everyone orders the soup of the day. So the counter keeps one bowl on the shelf for just one second at a time. Every second, the cook makes one new bowl, and everyone in that second gets a scoop. The soup is never more than a second old, and the cook isn’t run off their feet.

**Like in real life**

A news ticker that updates once a second, not once per person watching it.

**සරලව කිව්වොත්**

දවල් කෑම වෙලාවට හැමෝම අද soup එක order කරනවා. ඉතින් counter එක එක bowl එකක් එක පාරකට තත්පරයක් විතරක් shelf එකේ තියනවා. හැම තත්පරයකම කෝකියා අලුත් bowl එකක් හදනවා, ඒ තත්පරයේ ඉන්න හැමෝටම හැන්දක් ලැබෙනවා. Soup එක කවදාවත් තත්පරයකට වඩා පරණ නැහැ, කෝකියට හති වැටෙන්නෙත් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

බලන එක එක්කෙනාට නෙවෙයි, තත්පරයකට එක පාරක් update වෙන news ticker එකක්.

#### Advanced

**How it works**

- **Microcaching:** caching dynamic, non-personal content “for a very short period of time, perhaps as little as 1 second” (NGINX microcaching article). Updates show up within a second.
- **The effect:** 200 requests in 3 seconds reached the app 20 times with a 1-second lifetime, 10 of them in the first moment, before anything was cached (tried out). With a lock (scenario “Rush hour at expiry”), the first moment is 1 request.
- **Whole seconds:** nginx counts lifetimes in whole seconds, so “1 s” really means one to two seconds (general; seen in the tryout).
- **Only for non-personal pages:** with the bypass from step 5 for logged-in users (NGINX microcaching article).

**Example**

_A one-second lifetime_

```
location /products/ {
  proxy_cache shop;
  proxy_cache_valid 200 1s;
  proxy_pass http://app;
}
1000 req/s → ~1 app build/s
```

**මෙය වැඩ කරන හැටි**

- **Microcaching:** dynamic, පෞද්ගලික නොවන content “for a very short period of time, perhaps as little as 1 second” cache කරන එක (NGINX microcaching article). Updates තත්පරයක් ඇතුළත පේනවා.
- **ප්‍රතිඵලය:** තත්පර 1 lifetime එකක් එක්ක, තත්පර 3 කදී requests 200 ක් app එකට ගියේ 20 පාරයි, ඒවායින් 10 ක් පළවෙනි මොහොතේ, මුකුත් cache වෙන්න කලින් (try කරලා බැලුවා). Lock එකක් එක්ක (scenario “Expire වෙන වෙලාවේ rush hour එක”), පළවෙනි මොහොත request එකයි.
- **මුළු තත්පර:** nginx lifetimes ගණන් කරන්නේ මුළු තත්පර වලින්, ඉතින් “1 s” කියන්නේ ඇත්තටම තත්පර එකේ ඉඳන් දෙක දක්වා (general; tryout එකේ දැක්කා).
- **පෞද්ගලික නොවන pages වලට විතරයි:** log in වෙච්ච users ලට step 5 එකේ bypass එක එක්ක (NGINX microcaching article).

**උදාහරණය**

_තත්පරයක lifetime එකක්_

```
location /products/ {
  proxy_cache shop;
  proxy_cache_valid 200 1s;
  proxy_pass http://app;
}
1000 req/s → ~1 app build/s
```

_Words to know:_ Microcaching · _Message:_ The page, kept for one second

---

## Running it · ඒක දුවවන එක

### 7. Size, memory and disk · ප්‍රමාණය, memory සහ disk

**Watch:** The cache has two halves: keys in memory, pages on disk (“RAM: keys · disk: pages”). When the disk part is full, the least used pages go first (“full? least used goes”), and pages nobody asks for are cleared out (“unused 10 min → removed”). To drop a page on purpose, open-source nginx has no purge command (“purge: Varnish or Plus”).

**බලන්න:** Cache එකට කොටස් දෙකක් තියෙනවා: memory එකේ keys, disk එකේ pages (“RAM: keys · disk: pages”). Disk කොටස පිරුණාම අඩුවෙන්ම පාවිච්චි කරපු pages මුලින්ම යනවා (“පිරුණා? අඩුම ඉල්ලුම යයි”), කවුරුවත් නොඉල්ලන pages අයින් කරනවා (“විනාඩි 10 නැත්නම් අයින්”). Page එකක් හිතාමතාම අයින් කරන්න open-source nginx වල purge command එකක් නැහැ (“purge: Varnish හෝ Plus”).

#### Beginner

**In simple words**

The warming shelf has a little notebook that lists every bowl, and the bowls themselves sit on the shelf. When the shelf is full, the bowl nobody has asked for in the longest time is taken away first. And a bowl nobody wants for ten minutes is cleared away anyway.

**Like in real life**

A fridge where you throw out what’s been at the back longest when it’s full.

**සරලව කිව්වොත්**

Warming shelf එකට හැම bowl එකක්ම ලියපු පොඩි notebook එකක් තියෙනවා, bowls තියෙන්නේ shelf එකේ. Shelf එක පිරුණාම, වැඩිම වෙලාවක් කවුරුවත් නොඉල්ලපු bowl එක මුලින්ම අයින් කරනවා. තව, විනාඩි දහයක් කාටවත් ඕනේ නැති bowl එකක් කොහොමත් අයින් කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පිරුණාම පිටිපස්සේ වැඩිම කාලයක් තිබ්බ දේ අයින් කරන fridge එකක්.

#### Advanced

**How it works**

- **keys_zone=shop:10m:** keeps the keys and metadata in shared memory, where “one megabyte zone can store about 8 thousand keys” (nginx docs). The pages themselves are files on disk.
- **max_size:** when the cache grows past it, the cache manager “removes the least recently used data” (nginx docs).
- **inactive:** pages not requested for this long are removed, expired or not. “By default, inactive is set to 10 minutes” (nginx docs). Expired pages stay until then, ready to be refreshed (nginx caching guide).
- **Purging:** NGINX Plus has proxy_cache_purge; open-source nginx doesn’t (nginx caching guide). Varnish has PURGE (one object) and bans (a filter on many objects) (Varnish docs). Without either, use short lifetimes or new URLs (CDN Caching, step 6).

**Example**

_Sizing the cache_

```
proxy_cache_path /var/cache/nginx
  levels=1:2
  keys_zone=shop:10m   # ~80,000 keys
  max_size=1g          # then LRU
  inactive=10m;        # unused → gone
```

**මෙය වැඩ කරන හැටි**

- **keys_zone=shop:10m:** keys සහ metadata shared memory එකේ තියනවා; “one megabyte zone can store about 8 thousand keys” (nginx docs). Pages තියෙන්නේ disk එකේ files විදිහට.
- **max_size:** cache එක ඒකට වඩා ලොකු වුණාම cache manager එක “removes the least recently used data” (nginx docs).
- **inactive:** මේ කාලය ඇතුළත ඉල්ලුවේ නැති pages expire වුණත් නැතත් අයින් කරනවා. “By default, inactive is set to 10 minutes” (nginx docs). Expire වුණු pages refresh කරන්න ලෑස්තියෙන් එතකම් තියෙනවා (nginx caching guide).
- **Purge කරන එක:** NGINX Plus වල proxy_cache_purge තියෙනවා; open-source nginx වල නැහැ (nginx caching guide). Varnish වල PURGE (එක object එකක්) සහ bans (objects ගොඩකට filter එකක්) තියෙනවා (Varnish docs). ඒ දෙකම නැත්නම්, කෙටි lifetimes හෝ අලුත් URLs පාවිච්චි කරන්න (CDN Caching, step 6).

**උදාහරණය**

_Cache එකේ ප්‍රමාණය_

```
proxy_cache_path /var/cache/nginx
  levels=1:2
  keys_zone=shop:10m   # ~80,000 keys
  max_size=1g          # then LRU
  inactive=10m;        # unused → gone
```

_Words to know:_ Cache zone, LRU eviction · _Message:_ Keep the page

---

### 8. The layers together · Layers එකට

**Watch:** Kai’s request first meets his browser cache (“browser cache: 60 s”), then the CDN, which misses (“via CDN: MISS”). It reaches the proxy, which has it (“CDN miss → proxy HIT”). The app servers only see what every cache missed (“sees only proxy misses”).

**බලන්න:** Kai ගේ request එක මුලින්ම එයාගේ browser cache එකට යනවා (“browser cache: 60 s”), ඊට පස්සේ miss වෙන CDN එකට (“CDN හරහා: MISS”). ඒක proxy එකට එනවා, ඒකේ ඒක තියෙනවා (“CDN miss → proxy HIT”). App servers දකින්නේ හැම cache එකක්ම miss කරපු දේ විතරයි (“proxy misses විතරයි”).

#### Beginner

**In simple words**

Before the counter, there’s your own lunchbox, and a food stall on your street. If your lunchbox is empty, you try the stall. If the stall has run out, you go to the restaurant counter. Only if the counter’s shelf is empty too does a cook start cooking.

**Like in real life**

Asking at home, then the corner shop, then the supermarket, before anything is ordered from the factory.

**සරලව කිව්වොත්**

Counter එකට කලින් ඔයාගේම lunchbox එකයි, ඔයාගේ පාරේ කෑම කඩයකුයි තියෙනවා. Lunchbox එක හිස් නම් ඔයා කඩේට යනවා. කඩේත් ඉවර නම් ඔයා restaurant counter එකට යනවා. Counter එකේ shelf එකත් හිස් නම් විතරයි කෝකියෙක් උයන්න පටන් ගන්නේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Factory එකෙන් මොනවහරි order කරන්න කලින් ගෙදර, ඊට පස්සේ කඩේ, ඊට පස්සේ supermarket එකේ අහන එක.

#### Advanced

**How it works**

- **Layers:** browser cache (private) → CDN (shared, near users) → reverse proxy (shared, near the app) → the app itself. Each layer only sees the misses of the one before (general).
- **Why keep the proxy if you have a CDN:** the CDN’s many edges each miss on their own, and the proxy turns those misses into one app request. It also caches what isn’t public on the CDN, like internal APIs, and protects the app when the CDN is bypassed (general).
- **Debugging:** read each layer’s header, the CDN’s (CF-Cache-Status, X-Cache) and the proxy’s (X-Cache-Status). Cache-Status (RFC 9211) can list them all (CDN Caching, step 7).
- **Keep lifetimes consistent:** a long lifetime at one layer and a short one at another make changes appear at odd times (general).

**Example**

_Four layers, one answer_

```
browser   (60 s)   miss
CDN       (600 s)  MISS
nginx     (60 s)   HIT
app                not asked
```

**මෙය වැඩ කරන හැටි**

- **Layers:** browser cache (private) → CDN (shared, users ළඟ) → reverse proxy (shared, app එක ළඟ) → app එකම. හැම layer එකක්ම දකින්නේ ඊට කලින් එකේ misses විතරයි (general).
- **CDN එකක් තිබ්බත් proxy එක තියාගන්නේ ඇයි:** CDN එකේ edges ගොඩක් එකින් එක miss වෙනවා, proxy එක ඒ misses app request එකකට හරවනවා. ඒක internal APIs වගේ CDN එකේ public නැති දේවලුත් cache කරනවා, CDN එක පහු කළාම app එක ආරක්ෂා කරනවා (general).
- **Debug කරන එක:** හැම layer එකකම header එක කියවන්න, CDN එකේ (CF-Cache-Status, X-Cache) සහ proxy එකේ (X-Cache-Status). Cache-Status (RFC 9211) ඒ ඔක්කොම list කරන්න පුළුවන් (CDN Caching, step 7).
- **Lifetimes එකඟව තියාගන්න:** එක layer එකක දිගු lifetime එකකුයි තව එකක කෙටි එකකුයි නිසා වෙනස්කම් අමුතු වෙලාවල පේනවා (general).

**උදාහරණය**

_Layers හතරක්, එක උත්තරයක්_

```
browser   (60 s)   miss
CDN       (600 s)  MISS
nginx     (60 s)   HIT
app                not asked
```

_Words to know:_ Cache layers · _Message:_ Product 42, from the proxy’s cache (HIT)

---

## Scenarios

## Scenario: An unkeyed header · Key එකේ නැති header එකක්

One odd request header changes a cached page, and every visitor gets it.

අමුතු request header එකක් cache කරපු page එකක් වෙනස් කරනවා, හැම visitor කෙනෙක්ටම ඒක ලැබෙනවා.

### 1. One odd request · අමුතු request එකක්

**Watch:** The app builds its links from the X-Forwarded-Host header, which isn’t in the cache key. One request arrives with an odd value in it (“someone’s odd request”, “odd X-Forwarded-Host”). The app writes that host into the page (“links to other.example”), and the proxy stores it under the normal key (“stored under normal key”). Now everyone gets that page (“same bad page: HIT”).

**බලන්න:** App එක තමන්ගේ links හදන්නේ X-Forwarded-Host header එකෙන්, ඒක cache key එකේ නැහැ. එක request එකක් ඒකේ අමුතු value එකක් එක්ක එනවා (“කවුරුහරි අමුතු request”, “අමුතු X-Forwarded-Host”). App එක ඒ host එක page එකේ ලියනවා (“other.example ට links”), proxy එක ඒක සාමාන්‍ය key එක යටතේ තියාගන්නවා (“සාමාන්‍ය key එකේ දැම්මා”). දැන් හැමෝටම ඒ page එක ලැබෙනවා (“එකම නරක page: HIT”).

#### Beginner

**In simple words**

Someone at the counter says “and write ‘Pizza Palace’ on the bowl!” The cook does, and the bowl goes on the shelf as plain “soup of the day”. Now everyone who orders soup gets a bowl that says “Pizza Palace”, and nobody knows why.

**Like in real life**

A misprinted batch of menus that every table gets until someone notices.

**සරලව කිව්වොත්**

Counter එකේ කෙනෙක් කියනවා “bowl එකේ ‘Pizza Palace’ කියලා ලියන්න!” කෝකියා ඒක කරනවා, bowl එක සාමාන්‍ය “අද soup එක” විදිහට shelf එකට යනවා. දැන් soup order කරන හැමෝටම “Pizza Palace” කියලා ලියපු bowl එකක් ලැබෙනවා, ඇයි කියලා කවුරුවත් දන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කවුරුහරි දකිනකම් හැම table එකකටම යන වැරදියට print කරපු menus batch එකක්.

#### Advanced

**How it works**

- **Unkeyed inputs:** request parts that aren’t in the cache key but change the answer. If one is reflected in a cached page, every later visitor with the same key gets it. This is web cache poisoning (PortSwigger, OWASP).
- **Tried out with a harmless value:** one request with X-Forwarded-Host: other.example made the next normal visitor get a link to https://other.example/products/42, as a HIT.
- **Why it matters:** broken links at best; at worst, pages that load scripts from somewhere else (PortSwigger).

**Example**

_One request, every visitor_

```
req 1: X-Forwarded-Host: other.example
  → MISS, page links to other.example
req 2: (normal)
  → HIT, same page ✗
```

**මෙය වැඩ කරන හැටි**

- **Unkeyed inputs:** උත්තරය වෙනස් කරන, ඒත් cache key එකේ නැති request කොටස්. ඒවායින් එකක් cache කරපු page එකක පෙනුනොත්, එකම key එක තියෙන පස්සේ එන හැම visitor කෙනෙක්ටම ඒක ලැබෙනවා. මේක තමයි web cache poisoning (PortSwigger, OWASP).
- **හානියක් නැති value එකකින් try කරලා බැලුවා:** X-Forwarded-Host: other.example තියෙන එක request එකක් නිසා ඊළඟ සාමාන්‍ය visitor ට https://other.example/products/42 ට link එකක් HIT එකක් විදිහට ලැබුණා.
- **ඒක වැදගත් ඇයි:** හොඳම අවස්ථාවේ කැඩුණු links; නරකම අවස්ථාවේ වෙන තැනකින් scripts load කරන pages (PortSwigger).

**උදාහරණය**

_එක request එකක්, හැම visitor කෙනෙක්ම_

```
req 1: X-Forwarded-Host: other.example
  → MISS, page links to other.example
req 2: (normal)
  → HIT, same page ✗
```

_Words to know:_ Unkeyed input, Cache poisoning · _Message:_ The page, with an odd X-Forwarded-Host

---

### 2. The proxy decides the host · Host එක තීරණය කරන්නේ proxy එක

**Watch:** The proxy now sets the header itself, from the real host (“sets X-Forwarded-Host”). The odd value has no effect (“odd header: no effect”), and everyone gets the right page (“correct links ✓”).

**බලන්න:** දැන් proxy එක ඇත්ත host එකෙන් header එක තමන්ම set කරනවා (“X-Forwarded-Host දානවා”). අමුතු value එකට බලපෑමක් නැහැ (“අමුතු header: බලපෑම නෑ”), හැමෝටම හරි page එක ලැබෙනවා (“හරි links ✓”).

#### Beginner

**In simple words**

Now the person at the counter writes the restaurant’s own name on every bowl, whatever customers shout. The shelf only ever holds the real soup.

**Like in real life**

The restaurant prints its own menus instead of using ones customers bring in.

**සරලව කිව්වොත්**

දැන් counter එකේ කෙනා customers මොනවා කෑගැහුවත් හැම bowl එකකම restaurant එකේම නම ලියනවා. Shelf එකේ තියෙන්නේ ඇත්ත soup එක විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Restaurant එක customers ගේනන menus වෙනුවට තමන්ගේම menus print කරනවා.

#### Advanced

**How it works**

- **Don’t pass on client headers the app trusts:** set them at the proxy (proxy_set_header X-Forwarded-Host $host) or drop them. With that, the odd request no longer changed the cached page (tried out).
- **If a header must change the answer, put it in the key:** or in Vary. And if a header isn’t needed, disable it (PortSwigger).
- **Test with a cache buster:** a unique query, so a test never reaches real users (PortSwigger).

**Example**

_The proxy sets the host_

```
proxy_set_header X-Forwarded-Host
  $host;
req 1: X-Forwarded-Host: other.example
  → page links to shop.example ✓
```

**මෙය වැඩ කරන හැටි**

- **App එක විශ්වාස කරන client headers ඉස්සරහට යවන්න එපා:** ඒවා proxy එකේ set කරන්න (proxy_set_header X-Forwarded-Host $host) හෝ අයින් කරන්න. එතකොට අමුතු request එක cache කරපු page එක වෙනස් කළේ නැහැ (try කරලා බැලුවා).
- **Header එකක් උත්තරය වෙනස් කරන්නම ඕනේ නම්, ඒක key එකට දාන්න:** නැත්නම් Vary එකට. Header එකක් ඕනේ නැත්නම් ඒක disable කරන්න (PortSwigger).
- **Cache buster එකකින් test කරන්න:** unique query එකක්, ඉතින් test එකක් කවදාවත් ඇත්ත users ලට යන්නේ නැහැ (PortSwigger).

**උදාහරණය**

_Host එක set කරන්නේ proxy එක_

```
proxy_set_header X-Forwarded-Host
  $host;
req 1: X-Forwarded-Host: other.example
  → page links to shop.example ✓
```

_Words to know:_ Cache key · _Message:_ The page, with the host set by the proxy

---

## Scenario: Rush hour at expiry · Expire වෙන වෙලාවේ rush hour එක

A busy one-second copy expires, and fifty requests reach the app at once.

කාර්යබහුල තත්පර එකේ copy එකක් expire වෙලා, requests පනහක් එකපාරටම app එකට යනවා.

### 1. Fifty at once · පනහක් එකපාරටම

**Watch:** The one-second copy expires in the middle of the sale, and fifty requests arrive in the same moment. Each one finds an expired copy (“EXPIRED ×50”), and each one goes to an app server (“25 builds at once”). The pages arrive late (“slow: waited for a build”).

**බලන්න:** Sale එක මැද තත්පර එකේ copy එක expire වෙනවා, requests පනහක් එකම මොහොතේ එනවා. හැම එකකටම expire වුණු copy එකක් හම්බ වෙනවා (“EXPIRED ×50”), හැම එකක්ම app server එකකට යනවා (“එකපාර builds 25”). Pages පරක්කුවෙලා එනවා (“හිමින්: build එකට ඉන්නා”).

#### Beginner

**In simple words**

The soup on the shelf is a second too old, and fifty people order at that exact moment. The counter sends all fifty orders to the kitchen! The cooks make fifty bowls of the same soup, and everyone waits.

**Like in real life**

A lift that arrives just as fifty people press the button, and fifty lifts are called.

**සරලව කිව්වොත්**

Shelf එකේ soup එක තත්පරයක් පරණයි, හරියටම ඒ මොහොතේ පනස් දෙනෙක් order කරනවා. Counter එක orders පනහම කුස්සියට යවනවා! කෝකියෝ එකම soup එකේ bowls පනහක් හදනවා, හැමෝම ඉන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පනස් දෙනෙක් button එක ඔබන හරියටම ඒ වෙලාවට එන lift එකක්, lifts පනහක් call වෙනවා.

#### Advanced

**How it works**

- **A stampede at expiry:** without a lock, every request that finds the copy expired goes to the app. 50 requests at once gave 50 EXPIRED and 50 app builds (tried out).
- **Worst for slow pages and short lifetimes:** which is exactly microcaching (general). The idea in general is in Stale-While-Revalidate.

**Example**

_An expiry under load_

```
12:00:01.000  copy expires
50 requests  → EXPIRED ×50
app builds   → 50
```

**මෙය වැඩ කරන හැටි**

- **Expire වෙනකොට stampede එකක්:** lock එකක් නැතුව, copy එක expire වෙලා හම්බ වෙන හැම request එකක්ම app එකට යනවා. එකපාර requests 50 කින් EXPIRED 50 කුයි app builds 50 කුයි ආවා (try කරලා බැලුවා).
- **හිමින් pages සහ කෙටි lifetimes වලට නරකම:** ඒ කියන්නේ හරියටම microcaching (general). සාමාන්‍ය අදහස Stale-While-Revalidate එකේ.

**උදාහරණය**

_බර යටතේ expiry එකක්_

```
12:00:01.000  copy expires
50 requests  → EXPIRED ×50
app builds   → 50
```

_Words to know:_ Cache stampede · _Message:_ The page, after waiting for a build (EXPIRED)

---

### 2. One refresh, the rest get the old copy · එක refresh එකක්, ඉතුරු අයට පරණ copy එක

**Watch:** The proxy now lets only one request refresh the page, and gives everyone else the old copy meanwhile (“lock + serve stale”). One request refreshes it (“STALE ×1 · UPDATING ×49”, “1 build”), and everyone gets an answer at once (“old copy, then new”).

**බලන්න:** දැන් proxy එක page එක refresh කරන්න එක request එකකට විතරක් ඉඩ දෙනවා, ඒ අතරේ අනිත් හැමෝටම පරණ copy එක දෙනවා (“lock + stale දෙනවා”). එක request එකක් ඒක refresh කරනවා (“STALE ×1 · UPDATING ×49”, “build 1යි”), හැමෝටම එකපාරටම උත්තරයක් ලැබෙනවා (“පරණ copy, ඊට පස්සේ අලුත්”).

#### Beginner

**In simple words**

Now the counter sends just one order to the kitchen. While the new bowl is cooking, everyone else gets a scoop from the old pot, which is only a second old. Then the new pot goes on the shelf.

**Like in real life**

One person goes to refill the coffee pot while everyone else finishes the last cups.

**සරලව කිව්වොත්**

දැන් counter එක කුස්සියට යවන්නේ එක order එකයි. අලුත් bowl එක උයන අතරේ අනිත් හැමෝටම තත්පරයක් විතරක් පරණ මුට්ටියෙන් හැන්දක් ලැබෙනවා. ඊට පස්සේ අලුත් මුට්ටිය shelf එකට යනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අනිත් හැමෝම අන්තිම cups ඉවර කරන අතරේ එක්කෙනෙක් coffee pot එක පුරවන්න යනවා.

#### Advanced

**How it works**

- **proxy_cache_lock on:** “only one request at a time will be allowed to populate a new cache element”; the others wait (nginx docs). With a cold cache and 50 at once, it was 1 MISS, 49 HIT and 1 app build (tried out).
- **Serving stale while updating:** proxy_cache_use_stale updating with proxy_cache_background_update on serves the stale copy while one request updates it in the background (nginx caching guide). With an expired copy and 50 at once, it was 1 STALE, 49 UPDATING and 1 app build (tried out).
- **Varnish does this by default:** it coalesces requests, and its grace mode serves stale copies while it fetches (Varnish docs).

**Example**

_A lock and a stale copy_

```
proxy_cache_lock on;
proxy_cache_use_stale updating;
proxy_cache_background_update on;
50 requests → STALE 1, UPDATING 49
app builds  → 1
```

**මෙය වැඩ කරන හැටි**

- **proxy_cache_lock on:** “only one request at a time will be allowed to populate a new cache element”; අනිත් ඒවා ඉන්නවා (nginx docs). හිස් cache එකකට එකපාර 50ක් ආවම MISS 1, HIT 49, app build 1 (try කරලා බැලුවා).
- **Update වෙන අතරේ stale දෙන එක:** proxy_cache_background_update on එක්ක proxy_cache_use_stale updating, එක request එකක් background එකේ update කරන අතරේ stale copy එක දෙනවා (nginx caching guide). Expire වුණ copy එකකට එකපාර 50ක් ආවම STALE 1, UPDATING 49, app build 1 (try කරලා බැලුවා).
- **Varnish default විදිහට මේක කරනවා:** ඒක requests එකතු කරනවා, ඒකේ grace mode එක fetch කරන අතරේ stale copies දෙනවා (Varnish docs).

**උදාහරණය**

_Lock එකක් සහ stale copy එකක්_

```
proxy_cache_lock on;
proxy_cache_use_stale updating;
proxy_cache_background_update on;
50 requests → STALE 1, UPDATING 49
app builds  → 1
```

_Words to know:_ Cache lock, Stale while updating · _Message:_ The one-second-old page, at once (UPDATING)

---

## Parts of the scene

### Kai’s browser (kai)

|                   | English                                                                                     | සිංහල                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                     | Browser                                                                                           |
| Simple summary    | Kai, ordering at the counter.                                                               | Counter එකේ order කරන Kai.                                                                        |
| Like in real life | Like Kai at the restaurant counter, waiting for soup.                                       | Restaurant counter එකේ soup එනකම් ඉන්න Kai වගේ.                                                     |
| What it does      | Orders pages; Later logs in, and gets special orders                                        | Pages order කරනවා; පස්සේ log in වෙලා special orders ගන්නවා                                          |
| Talks to          | Reverse proxy                                                                               | Reverse proxy                                                                                     |
| Technical summary | A shopper, later logged in with a session cookie. Its DevTools show X-Cache-Status.         | Shopper කෙනෙක්, පස්සේ session cookie එකක් එක්ක log in වෙනවා. ඒකේ DevTools වල X-Cache-Status පේනවා.    |
| How it works      | Its requests reach the proxy’s public address. With a session cookie they bypass the cache. | ඒකේ requests proxy එකේ public address එකට යනවා. Session cookie එකක් එක්ක ඒවා cache එක bypass කරනවා. |
| Responsibilities  | Send requests to the shop’s address                                                         | Shop එකේ address එකට requests යවන්න                                                                |
| Inputs            | Answers from the proxy                                                                      | Proxy එකෙන් උත්තර                                                                                   |
| Outputs           | Requests, some with a session cookie                                                        | Requests, සමහර ඒවා session cookie එකක් එක්ක                                                         |
| Examples          | X-Cache-Status: MISS; shell cached, name live                                               | X-Cache-Status: MISS; shell cache, නම live                                                        |
| Advantages        | Gets cached pages fast                                                                      | Cache කරපු pages ඉක්මනට ලැබෙනවා                                                                     |
| Limitations       | Gets whatever the cache holds, good or bad                                                  | Cache එකේ තියෙන දේ හොඳ වුණත් නරක වුණත් ලැබෙනවා                                                         |
| Technologies      | Any modern browser                                                                          |                                                                                                   |

### Mia’s browser (mia)

|                   | English                                                                            | සිංහල                                                                               |
| ----------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Kind              | Browser                                                                            | Browser                                                                            |
| Simple summary    | Mia, a guest, ordering the same soup.                                              | එකම soup එක order කරන guest කෙනෙක් වන Mia.                                          |
| Like in real life | Like the next person in the queue, ordering what everyone orders.                  | Queue එකේ ඊළඟට ඉන්න, හැමෝම order කරන දේ order කරන කෙනා වගේ.                         |
| What it does      | Orders pages as a guest                                                            | Guest කෙනෙක් විදිහට pages order කරනවා                                                 |
| Talks to          | Reverse proxy                                                                      | Reverse proxy                                                                      |
| Technical summary | A guest who gets cached pages, and who sees whatever the cache holds, good or bad. | Cache කරපු pages ලැබෙන guest කෙනෙක්, cache එකේ තියෙන දේ හොඳ වුණත් නරක වුණත් දකිනවා.        |
| How it works      | Her requests have no session cookie, so the proxy answers them from its cache.     | එයාගේ requests වල session cookie එකක් නැහැ, ඉතින් proxy එක ඒවට cache එකෙන් උත්තර දෙනවා. |
| Responsibilities  | Send requests to the shop’s address                                                | Shop එකේ address එකට requests යවන්න                                                 |
| Inputs            | Answers from the proxy                                                             | Proxy එකෙන් උත්තර                                                                    |
| Outputs           | Requests                                                                           | Requests                                                                           |
| Examples          | X-Cache-Status: HIT; guest page: HIT                                               | X-Cache-Status: HIT; guest page: HIT                                               |
| Advantages        | Fast pages from the cache                                                          | Cache එකෙන් ඉක්මන් pages                                                              |
| Limitations       | Sees a poisoned page if one was cached                                             | විෂ වුණු page එකක් cache වෙලා නම් ඒක දකිනවා                                              |
| Technologies      | Any modern browser                                                                 |                                                                                    |

### Reverse proxy (proxy)

|                   | English                                                                                                                                                                                                    | සිංහල                                                                                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Reverse proxy                                                                                                                                                                                              | Reverse proxy                                                                                                                                                                         |
| Simple summary    | The person at the restaurant counter.                                                                                                                                                                      | Restaurant counter එකේ ඉන්න කෙනා.                                                                                                                                                      |
| Like in real life | Like the counter person who takes every order and checks the warming shelf first.                                                                                                                          | හැම order එකක්ම ගන්න, මුලින්ම warming shelf එක බලන counter එකේ කෙනා වගේ.                                                                                                                   |
| What it does      | Takes every order; Checks the shelf first; Sends the rest to a cook                                                                                                                                        | හැම order එකක්ම ගන්නවා; මුලින්ම shelf එක බලනවා; ඉතුරු ඒවා කෝකියෙක්ට යවනවා                                                                                                                      |
| Talks to          | Kai’s browser; Mia’s browser; Proxy cache; App server 1; App server 2                                                                                                                                      | Kai’s browser; Mia’s browser; Proxy cache; App server 1; App server 2                                                                                                                 |
| Technical summary | The shop’s one public address. Ends TLS, picks an app server, looks in its cache first, decides what may be cached, and sets the headers the app trusts.                                                   | Shop එකේ එකම public address එක. TLS ඉවර කරනවා, app server එකක් තෝරනවා, මුලින්ම තමන්ගේ cache එක බලනවා, cache කරන්න පුළුවන් මොනවද තීරණය කරනවා, app එක විශ්වාස කරන headers set කරනවා.                |
| How it works      | For each request it builds the cache key ($scheme$proxy_host$request_uri), checks its cache, and on a miss passes the request to an app server from its upstream group. It stores answers the rules allow. | හැම request එකකටම cache key එක ($scheme$proxy_host$request_uri) හදලා, cache එක බලලා, miss එකකදී upstream group එකේ app server එකකට request එක යවනවා. නීති ඉඩ දෙන උත්තර තියාගන්නවා.          |
| Responsibilities  | Answer from the cache when it can; Bypass the cache for logged-in users; Set headers like X-Forwarded-Host itself; Let one request refresh an expired copy                                                 | පුළුවන් වෙලාවට cache එකෙන් උත්තර දෙන්න; Log in වෙච්ච users ලට cache එක bypass කරන්න; X-Forwarded-Host වගේ headers තමන්ම set කරන්න; Expire වුණු copy එකක් refresh කරන්න එක request එකකට විතරක් ඉඩ දෙන්න |
| Inputs            | Requests from browsers (or the CDN); Answers from the app servers                                                                                                                                          | Browsers ගෙන් (හෝ CDN එකෙන්) requests; App servers වලින් උත්තර                                                                                                                             |
| Outputs           | Answers with X-Cache-Status; Requests to the app servers                                                                                                                                                   | X-Cache-Status එක්ක උත්තර; App servers වලට requests                                                                                                                                     |
| Examples          | key: scheme+host+URI; session cookie → BYPASS                                                                                                                                                              | key: scheme+host+URI; session cookie → BYPASS                                                                                                                                         |
| Advantages        | One cache in front of every app server; Rules you control in config                                                                                                                                        | හැම app server එකක් ඉස්සරහම එක cache එකක්; ඔයා config එකේ පාලනය කරන නීති                                                                                                                   |
| Limitations       | Open-source nginx can’t purge single pages                                                                                                                                                                 | Open-source nginx ට තනි pages purge කරන්න බැහැ                                                                                                                                          |
| Technologies      | nginx, Varnish, HAProxy, Apache HTTP Server (mod_cache), Envoy                                                                                                                                             |                                                                                                                                                                                       |

### Proxy cache (pcache)

|                   | English                                                                                                                                            | සිංහල                                                                                                                                   |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Cache                                                                                                                                              | Cache                                                                                                                                  |
| Simple summary    | The warming shelf, with its notebook.                                                                                                              | Notebook එකත් එක්ක warming shelf එක.                                                                                                     |
| Like in real life | Like a warming shelf with a notebook listing every bowl on it.                                                                                     | ඒකේ තියෙන හැම bowl එකක්ම ලියපු notebook එකක් තියෙන warming shelf එකක් වගේ.                                                                    |
| What it does      | Keeps dishes warm; Remembers what’s on the shelf; Throws out what nobody wants                                                                     | කෑම රස්නෙට තියනවා; Shelf එකේ තියෙන දේ මතක තියාගන්නවා; කාටවත් ඕනේ නැති දේ අයින් කරනවා                                                            |
| Talks to          | Reverse proxy                                                                                                                                      | Reverse proxy                                                                                                                          |
| Technical summary | The proxy’s store: keys and metadata in shared memory (keys_zone), pages as files on disk, limited by max_size and inactive.                       | Proxy එකේ store එක: keys සහ metadata shared memory එකේ (keys_zone), pages disk එකේ files විදිහට, max_size සහ inactive වලින් සීමා කරලා.      |
| How it works      | The cache manager removes the least recently used pages when max_size is reached, and pages not requested within inactive (10 minutes by default). | max_size එකට ආවම cache manager එක අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු pages අයින් කරනවා, inactive (default විනාඩි 10) ඇතුළත ඉල්ලුවේ නැති pages ත් අයින් කරනවා. |
| Responsibilities  | Keep pages by key; Evict the least used; Forget unused pages                                                                                       | Key එක අනුව pages තියාගන්න; අඩුවෙන්ම පාවිච්චි කරපු ඒවා අයින් කරන්න; පාවිච්චි නොකරන pages අමතක කරන්න                                                    |
| Inputs            | Pages to store                                                                                                                                     | තියාගන්න pages                                                                                                                           |
| Outputs           | Pages for hits                                                                                                                                     | Hits වලට pages                                                                                                                         |
| Examples          | stored for 60 s; full? least used goes                                                                                                             | තත්පර 60 තියාගත්තා; පිරුණා? අඩුම ඉල්ලුම යයි                                                                                                     |
| Advantages        | Survives app restarts; About 8,000 keys per megabyte of zone                                                                                       | App restarts වලින් බේරෙනවා; Zone එකේ megabyte එකකට keys 8,000 ක් විතර                                                                      |
| Limitations       | Holds whatever it’s given, including a poisoned page                                                                                               | දෙන ඕනම දෙයක් තියාගන්නවා, විෂ වුණු page එකකුත්                                                                                                 |
| Technologies      | nginx proxy_cache_path, Varnish memory or file storage                                                                                             |                                                                                                                                        |

### App server 1 (app1)

|                   | English                                                                                                                                               | සිංහල                                                                                                                                                               |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | App server                                                                                                                                            | App server                                                                                                                                                         |
| Simple summary    | A cook in the kitchen.                                                                                                                                | කුස්සියේ ඉන්න කෝකියෙක්.                                                                                                                                                  |
| Like in real life | Like a cook who makes each dish from scratch, which takes a while.                                                                                    | හැම කෑමක්ම මුල ඉඳන් හදන, ඒකට ටිකක් වෙලා යන කෝකියෙක් වගේ.                                                                                                                  |
| What it does      | Cooks every order the counter sends; Says how long a dish may wait on the shelf                                                                       | Counter එක එවන හැම order එකක්ම උයනවා; කෑමක් shelf එකේ කොච්චර වෙලා තියන්න පුළුවන්ද කියනවා                                                                                    |
| Talks to          | Reverse proxy; Products DB                                                                                                                            | Reverse proxy; Products DB                                                                                                                                         |
| Technical summary | The shop’s app. Builds pages and API answers, and should say how long each may be cached.                                                             | Shop එකේ app එක. Pages සහ API උත්තර හදනවා, හැම එකක්ම කොච්චර වෙලා cache කරන්න පුළුවන්ද කියලා කියන්න ඕනේ.                                                                      |
| How it works      | It gets only the requests the proxy couldn’t answer from its cache. Its Cache-Control, Expires and Set-Cookie headers decide what the proxy may keep. | ඒකට ලැබෙන්නේ proxy එකට cache එකෙන් උත්තර දෙන්න බැරි වුණු requests විතරයි. ඒකේ Cache-Control, Expires සහ Set-Cookie headers තමයි proxy එකට තියාගන්න පුළුවන් මොනවද කියලා තීරණය කරන්නේ. |
| Responsibilities  | Build pages and answers; Send the right caching headers; Mark personal answers private                                                                | Pages සහ උත්තර හදන්න; හරි caching headers යවන්න; පෞද්ගලික උත්තර private කියලා mark කරන්න                                                                                    |
| Inputs            | Requests the cache missed or bypassed                                                                                                                 | Cache එක miss කරපු හෝ bypass කරපු requests                                                                                                                           |
| Outputs           | Answers with caching headers                                                                                                                          | Caching headers තියෙන උත්තර                                                                                                                                          |
| Examples          | builds the page: 300 ms; 1 build per second                                                                                                           | page එක හදනවා: 300 ms; තත්පරයට build 1යි                                                                                                                             |
| Advantages        | Spared most of the traffic when the cache works                                                                                                       | Cache එක වැඩ කරනකොට traffic එකෙන් වැඩි කොටසකින් බේරෙනවා                                                                                                                |
| Limitations       | Gets every request at once when a busy copy expires without a lock                                                                                    | Lock එකක් නැතුව කාර්යබහුල copy එකක් expire වුණාම හැම request එකක්ම එකපාරටම එනවා                                                                                           |
| Technologies      | Node.js, Next.js, Spring, Django, Rails                                                                                                               |                                                                                                                                                                    |

### App server 2 (app2)

|                   | English                                                                                                                                               | සිංහල                                                                                                                                                               |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | App server                                                                                                                                            | App server                                                                                                                                                         |
| Simple summary    | Another cook, making the same dishes.                                                                                                                 | එකම කෑම හදන තව කෝකියෙක්.                                                                                                                                             |
| Like in real life | Like a cook who makes each dish from scratch, which takes a while.                                                                                    | හැම කෑමක්ම මුල ඉඳන් හදන, ඒකට ටිකක් වෙලා යන කෝකියෙක් වගේ.                                                                                                                  |
| What it does      | Cooks every order the counter sends; Says how long a dish may wait on the shelf                                                                       | Counter එක එවන හැම order එකක්ම උයනවා; කෑමක් shelf එකේ කොච්චර වෙලා තියන්න පුළුවන්ද කියනවා                                                                                    |
| Talks to          | Reverse proxy; Products DB                                                                                                                            | Reverse proxy; Products DB                                                                                                                                         |
| Technical summary | A second copy of the app. Shares the proxy’s cache with App server 1.                                                                                 | App එකේ දෙවෙනි copy එකක්. App server 1 එක්ක proxy එකේ cache එක share කරගන්නවා.                                                                                         |
| How it works      | It gets only the requests the proxy couldn’t answer from its cache. Its Cache-Control, Expires and Set-Cookie headers decide what the proxy may keep. | ඒකට ලැබෙන්නේ proxy එකට cache එකෙන් උත්තර දෙන්න බැරි වුණු requests විතරයි. ඒකේ Cache-Control, Expires සහ Set-Cookie headers තමයි proxy එකට තියාගන්න පුළුවන් මොනවද කියලා තීරණය කරන්නේ. |
| Responsibilities  | Build pages and answers; Send the right caching headers; Mark personal answers private                                                                | Pages සහ උත්තර හදන්න; හරි caching headers යවන්න; පෞද්ගලික උත්තර private කියලා mark කරන්න                                                                                    |
| Inputs            | Requests the cache missed or bypassed                                                                                                                 | Cache එක miss කරපු හෝ bypass කරපු requests                                                                                                                           |
| Outputs           | Answers with caching headers                                                                                                                          | Caching headers තියෙන උත්තර                                                                                                                                          |
| Examples          | and again: 300 ms; not asked ✓                                                                                                                        | ආයෙත්: 300 ms; ඇහුවේ නැහැ ✓                                                                                                                                          |
| Advantages        | Spared most of the traffic when the cache works                                                                                                       | Cache එක වැඩ කරනකොට traffic එකෙන් වැඩි කොටසකින් බේරෙනවා                                                                                                                |
| Limitations       | Gets every request at once when a busy copy expires without a lock                                                                                    | Lock එකක් නැතුව කාර්යබහුල copy එකක් expire වුණාම හැම request එකක්ම එකපාරටම එනවා                                                                                           |
| Technologies      | Node.js, Next.js, Spring, Django, Rails                                                                                                               |                                                                                                                                                                    |

### Products DB (db)

|                   | English                                                                        | සිංහල                                                                     |
| ----------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| Kind              | Database                                                                       | Database                                                                 |
| Simple summary    | The pantry the cooks take ingredients from.                                    | කෝකියෝ අමුද්‍රව්‍ය ගන්න pantry එක.                                            |
| Like in real life | Like the pantry behind the kitchen.                                            | කුස්සිය පිටිපස්සේ තියෙන pantry එක වගේ.                                          |
| What it does      | Keeps the products                                                             | Products තියාගන්නවා                                                        |
| Talks to          | App server 1; App server 2                                                     | App server 1; App server 2                                               |
| Technical summary | The products the app reads. Every cache hit is a query it doesn’t have to run. | App එක කියවන products. හැම cache hit එකක්ම ඒකට run කරන්න ඕනේ නැති query එකක්. |
| How it works      | The app servers query it when they build a page or an answer.                  | App servers page එකක් හෝ උත්තරයක් හදනකොට ඒකෙන් query කරනවා.                  |
| Responsibilities  | Store the products; Answer the app’s queries                                   | Products ගබඩා කරන්න; App එකේ queries වලට උත්තර දෙන්න                        |
| Inputs            | Queries from the app servers                                                   | App servers වලින් queries                                                  |
| Outputs           | Product rows                                                                   | Product rows                                                             |
| Examples          | Kettle · 3900                                                                  | Kettle · 3900                                                            |
| Advantages        | Quiet when the cache works                                                     | Cache එක වැඩ කරනකොට නිශ්ශබ්දයි                                               |
| Limitations       | Feels every stampede the cache lets through                                    | Cache එක ඇතුළට එන හැම stampede එකක්ම දැනෙනවා                               |
| Technologies      | PostgreSQL, MySQL                                                              |                                                                          |

## Words to know

| Term                 | English                                                                                                                                 | සිංහල                                                                                                                                       |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Reverse proxy        | A server in front of your app servers: clients talk only to it, and it forwards requests to them.                                       | ඔයාගේ app servers ඉස්සරහින් තියෙන server එකක්: clients කතා කරන්නේ ඒකත් එක්ක විතරයි, ඒක requests ඒවට යවනවා.                                           |
| Upstream             | The group of app servers a proxy forwards requests to.                                                                                  | Proxy එකක් requests යවන app servers group එක.                                                                                               |
| Cache key            | What a cache files an answer under. In nginx, by default, the scheme, the host and the path with its query.                             | Cache එකක් උත්තරයක් තියාගන්න නම. nginx වල default විදිහට scheme එක, host එක, query එකත් එක්ක path එක.                                               |
| Cache status         | What the cache did with a request: MISS, HIT, BYPASS, EXPIRED, STALE, UPDATING or REVALIDATED. nginx puts it in $upstream_cache_status. | Cache එක request එකක් එක්ක කළේ මොකක්ද: MISS, HIT, BYPASS, EXPIRED, STALE, UPDATING හෝ REVALIDATED. nginx ඒක $upstream_cache_status එකේ දානවා. |
| Shared cache         | A cache whose copies serve many users, and here many app servers too.                                                                   | ඒකේ copies ගොඩක් users ලට, මෙතන ගොඩක් app servers වලටත් සේවය කරන cache එකක්.                                                                   |
| proxy_cache_valid    | An nginx setting that gives a lifetime to answers that don’t carry their own caching headers.                                           | තමන්ගේම caching headers නැති උත්තර වලට lifetime එකක් දෙන nginx setting එකක්.                                                                    |
| Cache bypass         | Sending a request straight to the app without using the cache, for example for logged-in users.                                         | Cache එක පාවිච්චි නොකර request එකක් කෙලින්ම app එකට යවන එක, උදාහරණයක් විදිහට log in වෙච්ච users ලට.                                                  |
| Hole-punching        | Caching a page for everyone and filling in its personal part separately (ESI, or a browser fetch).                                      | Page එකක් හැමෝටම cache කරලා, ඒකේ පෞද්ගලික කොටස වෙනම පුරවන එක (ESI, හෝ browser fetch එකක්).                                                      |
| Microcaching         | Caching dynamic, non-personal pages for a very short time, such as one second.                                                          | Dynamic, පෞද්ගලික නොවන pages තත්පරයක් වගේ හරිම කෙටි වෙලාවකට cache කරන එක.                                                                        |
| Cache zone           | The shared memory where nginx keeps the cache’s keys and metadata (keys_zone). The pages are on disk.                                   | nginx cache එකේ keys සහ metadata තියාගන්න shared memory එක (keys_zone). Pages තියෙන්නේ disk එකේ.                                               |
| LRU eviction         | When the cache is full, removing the least recently used entries first.                                                                 | Cache එක පිරුණාම, අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු entries මුලින්ම අයින් කරන එක.                                                                            |
| Cache layers         | Caches one behind another, such as browser, CDN and reverse proxy. Each only sees the misses of the one before.                         | Browser, CDN සහ reverse proxy වගේ, එකකට පිටිපස්සේ එකක් තියෙන caches. හැම එකක්ම දකින්නේ ඊට කලින් එකේ misses විතරයි.                                     |
| Unkeyed input        | A part of a request, often a header, that changes the answer but isn’t part of the cache key.                                           | උත්තරය වෙනස් කරන, ඒත් cache key එකේ කොටසක් නොවන request එකක කොටසක්, ගොඩක් වෙලාවට header එකක්.                                                     |
| Cache poisoning      | Getting a harmful or wrong answer stored in a shared cache, so every visitor receives it.                                               | හානිකර හෝ වැරදි උත්තරයක් shared cache එකක තියාගන්න සලස්වන එක, ඉතින් හැම visitor කෙනෙක්ටම ඒක ලැබෙනවා.                                                 |
| Cache stampede       | Many requests reaching the app at once when a busy cached copy expires or is missing.                                                   | කාර්යබහුල cache කරපු copy එකක් expire වුණාම හෝ නැති වුණාම, requests ගොඩක් එකපාරටම app එකට යන එක.                                                   |
| Cache lock           | Letting only one request fetch a missing copy, while the others wait for it.                                                            | නැති copy එකක් ගේන්න එක request එකකට විතරක් ඉඩ දීලා, අනිත් ඒවා ඒක එනකම් ඉන්න සලස්වන එක.                                                               |
| Stale while updating | Serving the old copy while one request fetches the new one in the background.                                                           | එක request එකක් background එකේ අලුත් එක ගේනකම් පරණ copy එක දෙන එක.                                                                             |

## Message captions

| Message           | English                                       | සිංහල                                               |
| ----------------- | --------------------------------------------- | -------------------------------------------------- |
| get-page          | Get the Kettle’s page                         | Kettle එකේ page එක දෙන්න                            |
| read-product      | Read product 42                               | Product 42 කියවන්න                                   |
| product-row       | The Kettle, 3900                              | Kettle එක, 3900                                    |
| ok-page           | The page, with no caching headers             | Page එක, caching headers නැතුව                      |
| ok-page-cacheable | The page                                      | Page එක                                            |
| ok-page-miss      | The page, built by the app (MISS)             | Page එක, app එක හැදුවා (MISS)                       |
| ok-page-hit       | The page, from the proxy’s cache (HIT)        | Page එක, proxy එකේ cache එකෙන් (HIT)                |
| lookup-page       | Is the page in the cache?                     | Page එක cache එකේ තියෙනවද?                          |
| store-page        | Keep the page                                 | Page එක තියාගන්න                                     |
| not-found         | Not in the cache                              | Cache එකේ නැහැ                                     |
| get-42            | Get product 42                                | Product 42 දෙන්න                                    |
| lookup-42         | Is product 42 in the cache?                   | Product 42 cache එකේ තියෙනවද?                       |
| ok-42-app         | Product 42, keep for 60 s                     | Product 42, තත්පර 60 තියාගන්න                         |
| store-42          | Keep product 42 for 60 s                      | Product 42 තත්පර 60 තියාගන්න                          |
| ok-42-miss        | Product 42, from the app (MISS)               | Product 42, app එකෙන් (MISS)                        |
| ok-42-hit         | Product 42, from the proxy’s cache (HIT)      | Product 42, proxy එකේ cache එකෙන් (HIT)             |
| get-42-via-cdn    | Product 42, after a CDN miss                  | Product 42, CDN miss එකකට පස්සේ                     |
| get-cart          | Get Kai’s cart                                | Kai ගේ cart එක දෙන්න                                |
| ok-cart           | Kai’s cart, setting a cookie: not kept        | Kai ගේ cart එක, cookie එකක් set කරනවා: තියාගන්නේ නැහැ |
| get-account       | Get Kai’s account page                        | Kai ගේ account page එක දෙන්න                        |
| ok-account        | Kai’s account page, private: not kept         | Kai ගේ account page එක, private: තියාගන්නේ නැහැ      |
| post-order        | Place an order                                | Order එකක් දාන්න                                     |
| ok-order          | Order placed: never cached                    | Order එක දැම්මා: කවදාවත් cache කරන්නේ නැහැ            |
| get-page-session  | Get the page, logged in                       | Page එක දෙන්න, log in වෙලා                          |
| ok-page-kai       | Kai’s own page, past the cache (BYPASS)       | Kai ගේම page එක, cache එක පහු කරලා (BYPASS)         |
| get-shell         | Get the page shell                            | Page shell එක දෙන්න                                 |
| lookup-shell      | Is the shell in the cache?                    | Shell එක cache එකේ තියෙනවද?                         |
| ok-shell-hit      | The shell, the same for everyone (HIT)        | Shell එක, හැමෝටම එකම එක (HIT)                      |
| get-me            | Get Kai’s name                                | Kai ගේ නම දෙන්න                                     |
| ok-me             | Kai’s name, private                           | Kai ගේ නම, private                                 |
| ok-page-1s        | The page, kept for one second                 | Page එක, තත්පරයක් තියාගත්තා                            |
| get-page-odd      | The page, with an odd X-Forwarded-Host        | Page එක, අමුතු X-Forwarded-Host එකක් එක්ක              |
| ok-page-bad       | A page linking to other.example               | other.example ට links තියෙන page එකක්                |
| store-bad         | Keep the odd page under the normal key        | අමුතු page එක සාමාන්‍ය key එක යටතේ තියාගන්න             |
| ok-page-bad-hit   | The odd page, for everyone (HIT)              | අමුතු page එක, හැමෝටම (HIT)                          |
| get-page-fixed    | The page, with the host set by the proxy      | Page එක, proxy එක දාපු host එක එක්ක                  |
| ok-page-good      | A page linking to shop.example                | shop.example ට links තියෙන page එකක්                 |
| ok-page-slow      | The page, after waiting for a build (EXPIRED) | Page එක, build එකකට ඉඳලා (EXPIRED)                 |
| ok-page-stale     | The one-second-old page, at once (UPDATING)   | තත්පරයක් පරණ page එක, එකපාරටම (UPDATING)             |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge               | English                   | සිංහල                    |
| ------------------- | ------------------------- | ----------------------- |
| one-address         | one address for the shop  | shop එකට එක address එකයි |
| builds-300          | builds the page: 300 ms   | page එක හදනවා: 300 ms   |
| takes-turns         | sends to app 1, then 2    | app 1, ඊට පස්සේ 2 ට      |
| and-again           | and again: 300 ms         | ආයෙත්: 300 ms            |
| empty               | empty for now             | තාම හිස්                  |
| key                 | key: scheme+host+URI      | key: scheme+host+URI    |
| miss-not-stored     | MISS · not stored yet     | MISS · තාම තියාගෙන නැහැ  |
| stored-60           | stored for 60 s           | තත්පර 60 තියාගත්තා         |
| xcs-miss            | X-Cache-Status: MISS      | X-Cache-Status: MISS    |
| xcs-hit             | X-Cache-Status: HIT       | X-Cache-Status: HIT     |
| not-asked           | not asked ✓               | ඇහුවේ නැහැ ✓             |
| built-once-app2     | built once, by app 2      | app 2 එක පාරක් හැදුවා     |
| hit-app1-not-asked  | HIT, app 1 not asked      | HIT, app 1 ඇහුවේ නැහැ    |
| restarting          | restarting for deploy     | deploy නිසා restart      |
| hit-during-deploy   | HIT during the deploy     | deploy අතරෙත් HIT        |
| set-cookie-not-kept | Set-Cookie → not kept     | Set-Cookie → තියාගන්නෑ    |
| private-not-kept    | private → not kept        | private → තියාගන්නෑ       |
| post-never          | POST → never cached       | POST → කවදාවත් cache නෑ  |
| valid-10m           | proxy_cache_valid 10m     | proxy_cache_valid 10m   |
| kept-10-min         | kept 10 min by config     | config එකෙන් විනාඩි 10     |
| session-bypass      | session cookie → BYPASS   | session cookie → BYPASS |
| builds-kai-page     | builds Kai’s own page     | Kai ගේම page එක හදනවා   |
| guest-hit           | guest page: HIT           | guest page: HIT         |
| shell-name-live     | shell cached, name live   | shell cache, නම live    |
| cached-1s           | page cached for 1 s       | page එක තත්පර 1 cache    |
| hits-second         | hits this second ×{count} | මේ තත්පරේ hits ×{count}  |
| one-build-per-sec   | 1 build per second        | තත්පරයට build 1යි         |
| at-most-1s-old      | at most 1 s old           | උපරිම තත්පර 1 පරණයි        |
| ram-keys-disk-pages | RAM: keys · disk: pages   | RAM: keys · disk: pages |
| full-least-used     | full? least used goes     | පිරුණා? අඩුම ඉල්ලුම යයි       |
| unused-removed      | unused 10 min → removed   | විනාඩි 10 නැත්නම් අයින්       |
| purge-varnish-plus  | purge: Varnish or Plus    | purge: Varnish හෝ Plus  |
| browser-cache-60    | browser cache: 60 s       | browser cache: 60 s     |
| via-cdn-miss        | via CDN: MISS             | CDN හරහා: MISS          |
| cdn-miss-proxy-hit  | CDN miss → proxy HIT      | CDN miss → proxy HIT    |
| only-proxy-misses   | sees only proxy misses    | proxy misses විතරයි       |
| odd-request         | someone’s odd request     | කවුරුහරි අමුතු request       |
| odd-xfh             | odd X-Forwarded-Host      | අමුතු X-Forwarded-Host    |
| links-other         | links to other.example    | other.example ට links   |
| stored-normal-key   | stored under normal key   | සාමාන්‍ය key එකේ දැම්මා   |
| same-bad-page       | same bad page: HIT        | එකම නරක page: HIT       |
| sets-xfh            | sets X-Forwarded-Host     | X-Forwarded-Host දානවා  |
| odd-no-effect       | odd header: no effect     | අමුතු header: බලපෑම නෑ    |
| correct-links       | correct links ✓           | හරි links ✓              |
| expired             | EXPIRED ×{count}          | EXPIRED ×{count}        |
| builds-25           | 25 builds at once         | එකපාර builds 25         |
| slow-waited         | slow: waited for a build  | හිමින්: build එකට ඉන්නා     |
| lock-stale          | lock + serve stale        | lock + stale දෙනවා      |
| stale-updating      | STALE ×1 · UPDATING ×49   | STALE ×1 · UPDATING ×49 |
| one-build           | 1 build                   | build 1යි                |
| old-then-new        | old copy, then new        | පරණ copy, ඊට පස්සේ අලුත්   |
