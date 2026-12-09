# CDN Caching module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/cdn-caching/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [cdn-caching.md](cdn-caching.md).

---

## Main path

## Edges and misses · Edges සහ misses

### 1. A copy near you · ඔයා ළඟම copy එකක්

**Watch:** Kai opens the Kettle’s page. The Colombo edge has no copy yet (“MISS · asks the origin”), so it fetches one from the Shop server in Frankfurt, which allows CDNs to keep it (“s-maxage=600 for CDNs”). The edge keeps it (“stored · 600 s”). Two minutes later Kai’s browser copy is stale and he asks again (“2 min later: asks again”). This time the edge answers itself (“HIT · Age: 120”, “served from Colombo”).

**බලන්න:** Kai Kettle එකේ page එක අරිනවා. Colombo edge එකේ තාම copy එකක් නැහැ (“MISS · origin එකට යනවා”), ඉතින් ඒක Frankfurt වල Shop server එකෙන් එකක් ගේනවා, server එක CDNs වලට ඒක තියාගන්න ඉඩ දෙනවා (“CDN වලට s-maxage=600”). Edge එක ඒක තියාගන්නවා (“තියාගත්තා · 600 s”). විනාඩි දෙකකට පස්සේ Kai ගේ browser copy එක stale, එයා ආයෙත් අහනවා (“විනාඩි 2න් ආයෙත් අහනවා”). මේ පාර edge එක තනියම උත්තර දෙනවා (“HIT · Age: 120”, “Colombo එකෙන් ආවා”).

#### Beginner

**In simple words**

The big main library is far away, in another country. So the library opens a little branch in Kai’s town. The first time Kai asks for the kettle book, the branch doesn’t have it, so it orders a copy from the main library. That takes a while. Now the branch keeps that copy on its shelf. Next time, Kai gets it right away.

**Like in real life**

A supermarket chain’s local shop: the first time it orders a new product from the warehouse, then it keeps some on the shelf.

**සරලව කිව්වොත්**

ලොකු ප්‍රධාන library එක ගොඩක් ඈත, වෙන රටක. ඉතින් library එක Kai ගේ නගරයේ පොඩි branch එකක් අරිනවා. Kai පළවෙනි පාර kettle පොත ඉල්ලනකොට branch එකේ ඒක නැහැ, ඉතින් ඒක ප්‍රධාන library එකෙන් copy එකක් order කරනවා. ඒකට ටිකක් වෙලා යනවා. දැන් branch එක ඒ copy එක shelf එකේ තියාගන්නවා. ඊළඟ පාර Kai ට ඒක එකපාරටම ලැබෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Supermarket chain එකක ළඟම කඩේ: අලුත් භාණ්ඩයක් පළවෙනි පාර warehouse එකෙන් order කරනවා, ඊට පස්සේ ටිකක් shelf එකේ තියාගන්නවා.

#### Advanced

**How it works**

- **An edge:** a point of presence (PoP), one of the CDN’s locations, close to users. Requests go to a nearby edge, which answers from its cache or asks the origin (general; how users reach the nearest edge is category 6’s Content Delivery Networks).
- **MISS, then HIT:** the first request for a key at an edge goes to the origin. Later ones are answered from the edge’s copy while it’s fresh (RFC 9111).
- **Age:** how long the copy has been in the CDN. Cloudflare sets it on a HIT but not on a MISS (Cloudflare docs).
- **Recap:** s-maxage and shared caches are in HTTP Cache-Control (step 4). This module looks inside the CDN.
- **Seen:** a react file on cdnjs answered CF-Cache-Status: HIT from a Colombo location (CF-RAY: …-CMB), with Age: 3044361, about 35 days (seen 2026-12-09).

**Example**

_A miss, then a hit_

```
GET /api/products/42  (first)
→ 200, CF-Cache-Status: MISS

GET /api/products/42  (2 min later)
→ 200, CF-Cache-Status: HIT
  Age: 120
```

**මෙය වැඩ කරන හැටි**

- **Edge එකක්:** point of presence (PoP) එකක්, users ට ළඟින් තියෙන CDN එකේ තැනක්. Requests ළඟම edge එකට යනවා, ඒක තමන්ගේ cache එකෙන් උත්තර දෙනවා හෝ origin එකෙන් අහනවා (general; users ළඟම edge එකට යන හැටි category 6 එකේ Content Delivery Networks).
- **MISS, ඊට පස්සේ HIT:** edge එකක key එකකට එන පළවෙනි request එක origin එකට යනවා. පස්සේ එන ඒවට edge එකේ copy එක fresh අතරේ ඒකෙන් උත්තර දෙනවා (RFC 9111).
- **Age:** copy එක CDN එකේ කොච්චර කල් තිබ්බද කියලා. Cloudflare ඒක HIT එකකට දානවා, MISS එකකට නෙවෙයි (Cloudflare docs).
- **සාරාංශය:** s-maxage සහ shared caches HTTP Cache-Control එකේ (step 4). මේ module එක CDN එක ඇතුළට බලනවා.
- **දැක්කා:** cdnjs එකේ react file එකක් Colombo තැනකින් (CF-RAY: …-CMB) CF-Cache-Status: HIT එක්ක උත්තර දුන්නා, Age: 3044361, ඒ කියන්නේ දවස් 35 ක් විතර (2026-12-09 දැක්කා).

**උදාහරණය**

_Miss එකක්, ඊට පස්සේ hit එකක්_

```
GET /api/products/42  (first)
→ 200, CF-Cache-Status: MISS

GET /api/products/42  (2 min later)
→ 200, CF-Cache-Status: HIT
  Age: 120
```

_Words to know:_ Edge (PoP), Cache hit and miss, Age · _Message:_ The Kettle, from the edge’s copy (HIT)

---

### 2. Every edge on its own · හැම edge එකක්ම තනියම

**Watch:** Mia asks for the same product in London. The London edge has its own shelf, and it’s empty (“MISS · own shelf empty”), even though Colombo has a copy. So the Shop server is asked again (“2nd fetch of product 42”). London keeps its copy too (“stored · 600 s”, “HIT for later Londoners”). The origin sees one fetch per edge (“1 fetch per edge”).

**බලන්න:** Mia London වලදී එකම product එක ඉල්ලනවා. London edge එකට තමන්ගේම shelf එකක් තියෙනවා, ඒක හිස් (“MISS · තමන්ගේ shelf හිස්”), Colombo එකේ copy එකක් තිබ්බත්. ඉතින් Shop server එකෙන් ආයෙත් අහනවා (“product 42 දෙවෙනි fetch”). London එකත් තමන්ගේ copy එක තියාගන්නවා (“තියාගත්තා · 600 s”, “ඊළඟ London අයට HIT”). Origin එකට පේන්නේ edge එකකට fetch එක ගානේ (“edge එකකට fetch එකයි”).

#### Beginner

**In simple words**

The library has branches in lots of towns, and each branch has its own shelves. Kai’s branch has the kettle book now, but Mia’s branch in London doesn’t, so it orders its own copy from the main library. Every branch orders once.

**Like in real life**

Each supermarket in a chain orders its own stock, even if the shop in the next town has plenty.

**සරලව කිව්වොත්**

Library එකට ගොඩක් නගර වල branches තියෙනවා, හැම branch එකකටම තමන්ගේම shelves. Kai ගේ branch එකේ දැන් kettle පොත තියෙනවා, ඒත් London වල Mia ගේ branch එකේ නැහැ, ඉතින් ඒක ප්‍රධාන library එකෙන් තමන්ගේම copy එකක් order කරනවා. හැම branch එකක්ම එක පාරක් order කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Chain එකක හැම supermarket එකක්ම තමන්ගේම stock order කරනවා, ඊළඟ නගරයේ කඩේ ගොඩක් තිබ්බත්.

#### Advanced

**How it works**

- **Each location caches on its own:** a miss at one edge doesn’t use another edge’s copy. Fastly: “each POP acts independently”, so each one asks the origin (Fastly shielding docs).
- **More edges, more fetches:** with 300 edges, one popular file can mean up to 300 fetches from the origin, and again after each expiry (illustrative; step 5 fixes this).
- **Hit ratio is per edge:** a busy edge in a big city may answer 98% from cache, a quiet one far less, because its copies expire before anyone asks again (general).
- **The long tail:** rarely asked files are often a miss everywhere. Cached or not, they still travel through the CDN (general).

**Example**

_One fetch per edge_

```
Colombo  /api/products/42  MISS → HIT
London   /api/products/42  MISS → HIT
origin   2 fetches, one per edge
```

**මෙය වැඩ කරන හැටි**

- **හැම තැනක්ම තනියම cache කරනවා:** එක edge එකක miss එකක් වෙන edge එකක copy එක පාවිච්චි කරන්නේ නැහැ. Fastly: “each POP acts independently”, ඉතින් හැම එකක්ම origin එකෙන් අහනවා (Fastly shielding docs).
- **Edges වැඩි වෙනකොට fetches වැඩියි:** edges 300 ක් එක්ක, ජනප්‍රිය file එකකට origin එකෙන් fetches 300 ක් වෙන්න පුළුවන්, හැම expiry එකකටම පස්සේ ආයෙත් (උදාහරණයක්; step 5 මේක හදනවා).
- **Hit ratio edge එක අනුව:** ලොකු නගරයක කාර්යබහුල edge එකක් 98% ක් cache එකෙන් උත්තර දෙන්න පුළුවන්, ජනාකීර්ණ නැති එකක් ගොඩක් අඩුවෙන්, මොකද කවුරුහරි ආයෙත් අහන්න කලින් ඒකේ copies expire වෙනවා (general).
- **දිගු වලිගය:** කලාතුරකින් අහන files ගොඩක් වෙලාවට හැම තැනම miss. Cache වුණත් නැතත්, ඒවා තාමත් CDN එක හරහා යනවා (general).

**උදාහරණය**

_Edge එකකට fetch එකයි_

```
Colombo  /api/products/42  MISS → HIT
London   /api/products/42  MISS → HIT
origin   2 fetches, one per edge
```

_Words to know:_ Hit ratio · _Message:_ The Kettle, fetched from the origin (MISS)

---

### 3. The cache key · Cache key එක

**Watch:** The edge files each copy under a key (“key: host + path + query”). Kai opens a link with ?lang=en&cur=lkr; a friend’s link has the same two parameters the other way round. Different text, different key (“params swapped → MISS”). The shop tells the CDN to sort the query (“sorted query → HIT”). And Kai’s cookies aren’t part of the key (“cookies: not in the key”).

**බලන්න:** Edge එක හැම copy එකක්ම key එකක් යටතේ තියනවා (“key: host + path + query”). Kai ?lang=en&cur=lkr තියෙන link එකක් අරිනවා; යාළුවෙක්ගේ link එකේ එකම parameters දෙක අනිත් පැත්තට. වෙනස් text, වෙනස් key (“params මාරු → MISS”). Shop එක CDN එකට query එක sort කරන්න කියනවා (“query sort කළා → HIT”). තව, Kai ගේ cookies key එකේ කොටසක් නෙවෙයි (“cookies key එකේ නැහැ”).

#### Beginner

**In simple words**

The branch puts every book in a box with a label. To find a book, the librarian reads the exact label you asked for. If you say “English, rupees” and your friend says “rupees, English”, the librarian thinks those are two different books! So the library makes a rule: always say it in the same order.

**Like in real life**

A filing cabinet sorted by exact name: “Perera, Kai” and “Kai Perera” end up in different drawers.

**සරලව කිව්වොත්**

Branch එක හැම පොතක්ම label එකක් තියෙන පෙට්ටියක දානවා. පොතක් හොයන්න librarian ඔයා ඉල්ලපු හරියටම label එක කියවනවා. ඔයා “English, රුපියල්” කියලා ඔයාගේ යාළුවා “රුපියල්, English” කිව්වොත්, librarian හිතනවා ඒ පොත් දෙකක් කියලා! ඉතින් library එක නීතියක් දානවා: හැමවෙලේම එකම පිළිවෙළට කියන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හරියටම නම අනුව sort කරපු filing cabinet එකක්: “Perera, Kai” සහ “Kai Perera” වෙනස් drawers දෙකකට යනවා.

#### Advanced

**How it works**

- **The cache key:** it decides whether two requests share a copy. A key that’s too big splits the cache into many copies (more misses). One that’s too small mixes up answers that should differ (general).
- **Defaults differ:** Cloudflare’s default key includes the scheme, the host, and the path with the query string. CloudFront’s default key is the distribution’s domain and the path only (both docs).
- **Normalizing:** sort the query, drop parameters the origin ignores (like utm\_\*), and lower-case where it’s safe. Cloudflare can ignore the query string, or include and exclude parameters (Cloudflare docs).
- **Vary:** adds request headers to the key (HTTP Cache-Control, step 4). Cloudflare bypasses the cache for Vary: \* (Cloudflare docs).
- **Cookies aren’t in the key by default:** at either CDN, so a personal page must never be cached as shared (HTTP Cache-Control, scenario “Personal data in a shared cache”).
- **Seen:** cdnjs and jsDelivr returned the same cached copy, with the same Age, with or without a made-up query string. They’re set up to ignore it (seen 2026-12-09).

**Example**

_Same parameters, two keys_

```
/api/products/42?lang=en&cur=lkr
/api/products/42?cur=lkr&lang=en
  → two keys, two misses
sorted: ?cur=lkr&lang=en
  → one key
```

**මෙය වැඩ කරන හැටි**

- **Cache key එක:** requests දෙකක් copy එකක් share කරනවද කියලා ඒක තීරණය කරනවා. ලොකු වැඩි key එකක් cache එක copies ගොඩකට කඩනවා (තව misses). පොඩි වැඩි එකක් වෙනස් වෙන්න ඕනේ උත්තර පටලවනවා (general).
- **Defaults වෙනස්:** Cloudflare ගේ default key එකේ scheme, host, සහ query string එකත් එක්ක path එක තියෙනවා. CloudFront ගේ default key එක distribution එකේ domain එකයි path එකයි විතරයි (docs දෙකම).
- **Normalize කරන එක:** query එක sort කරන්න, origin එක නොසලකන parameters (utm\_\* වගේ) අයින් කරන්න, ආරක්ෂිත තැන් වල lower-case කරන්න. Cloudflare ට query string එක නොසලකන්න, නැත්නම් parameters ඇතුළත් කරන්න සහ අයින් කරන්න පුළුවන් (Cloudflare docs).
- **Vary:** request headers key එකට එකතු කරනවා (HTTP Cache-Control, step 4). Vary: \* වලට Cloudflare cache එක bypass කරනවා (Cloudflare docs).
- **Default විදිහට cookies key එකේ නැහැ:** CDNs දෙකේම, ඉතින් පුද්ගලික page එකක් කවදාවත් shared විදිහට cache කරන්න බැහැ (HTTP Cache-Control, scenario “Shared cache එකක පෞද්ගලික data”).
- **දැක්කා:** හදපු query string එකක් තිබ්බත් නැතත් cdnjs සහ jsDelivr එකම Age එක්ක එකම cache කරපු copy එක දුන්නා. ඒවා ඒක නොසලකන්න set කරලා (2026-12-09 දැක්කා).

**උදාහරණය**

_එකම parameters, keys දෙකක්_

```
/api/products/42?lang=en&cur=lkr
/api/products/42?cur=lkr&lang=en
  → two keys, two misses
sorted: ?cur=lkr&lang=en
  → one key
```

_Words to know:_ Cache key, Cache key normalization · _Message:_ Product 42, with ?cur=lkr&lang=en

---

## Rules at the edge · Edge එකේ නීති

### 4. What gets cached, and for how long · Cache වෙන්නේ මොනවද, කොච්චර කල්ද

**Watch:** The Shop server sends its page with two lifetimes (“CDN-Cache-Control: 3600”). The edge keeps it for an hour (“HTML kept 1 h at edge”), while Kai’s browser checks every time (“browser checks each time”). Then the cart answer sets a cookie (“Set-Cookie on /api/cart”), so the edge doesn’t keep it (“BYPASS · not stored”).

**බලන්න:** Shop server එක තමන්ගේ page එක lifetimes දෙකක් එක්ක යවනවා (“CDN-Cache-Control: 3600”). Edge එක ඒක පැයක් තියාගන්නවා (“HTML edge එකේ පැය 1”), Kai ගේ browser එක හැම වෙලේම check කරනවා (“browser හැම වෙලේම check”). ඊට පස්සේ cart උත්තරය cookie එකක් set කරනවා (“/api/cart Set-Cookie”), ඉතින් edge එක ඒක තියාගන්නේ නැහැ (“BYPASS · තියාගන්නේ නැහැ”).

#### Beginner

**In simple words**

The main library puts two notes in the book. One says “Branches may keep this for an hour.” The other says “Readers, please check it’s still the newest before you read it.” And some things the branch never keeps on the shelf at all, like your own library card.

**Like in real life**

A shop keeps newspapers on the rack all day, but your own reserved copy stays behind the counter with your name on it.

**සරලව කිව්වොත්**

ප්‍රධාන library එක පොතේ notes දෙකක් දානවා. එකක් කියනවා “Branches වලට මේක පැයක් තියාගන්න පුළුවන්.” අනිත් එක කියනවා “කියවන අය, කියවන්න කලින් මේක තාම අලුත්ම එකද කියලා check කරන්න.” තව, branch එක කවදාවත් shelf එකේ තියන්නේ නැති දේවලුත් තියෙනවා, ඔයාගේම library card එක වගේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩේකට දවස පුරාම පත්තර rack එකේ තියෙනවා, ඒත් ඔයා වෙන් කරපු copy එක ඔයාගේ නමත් එක්ක counter එක පිටිපස්සේ.

#### Advanced

**How it works**

- **Who sets the lifetime at the edge:** the origin’s Cache-Control (s-maxage beats max-age for shared caches), unless a CDN-only header or a rule says otherwise (RFC 9111).
- **CDN-Cache-Control:** works like Cache-Control but only for CDNs (RFC 9213). A CDN that uses it MUST ignore Cache-Control and Expires. The RFC’s example: Cache-Control: no-store with CDN-Cache-Control: max-age=600 lets only CDNs keep it. Cloudflare reads Cloudflare-CDN-Cache-Control, then CDN-Cache-Control, then Cache-Control (Cloudflare docs).
- **Edge TTL overrides:** CDN rules can set their own lifetime and ignore the origin’s headers (Cloudflare’s Edge Cache TTL, CloudFront’s minimum and maximum TTL).
- **Defaults to know:** Cloudflare doesn’t cache when the response has Set-Cookie, private, no-store, no-cache or max-age=0, or for methods other than GET. It caches by file extension, and “does not cache HTML or JSON by default”. Without a lifetime, it keeps a 200 for 120 minutes and a 404 for 3 (Cloudflare docs). CloudFront’s default TTL is 24 hours (CloudFront docs).
- **Age can look odd:** a copy with a long CDN lifetime can reach the browser already stale for it: RFC 9213 §2.3 shows Age: 1800 with max-age=600.

**Example**

_Two lifetimes for one page_

```http
HTTP/1.1 200 OK
Content-Type: text/html
Cache-Control: no-cache
CDN-Cache-Control: max-age=3600
Cache-Tag: html
```

**මෙය වැඩ කරන හැටි**

- **Edge එකේ lifetime එක set කරන්නේ කවුද:** origin එකේ Cache-Control (shared caches වලට s-maxage, max-age දිනනවා), CDN-only header එකක් හෝ rule එකක් වෙන දෙයක් නොකියනවා නම් (RFC 9111).
- **CDN-Cache-Control:** Cache-Control වගේම වැඩ කරනවා, ඒත් CDNs වලට විතරයි (RFC 9213). ඒක පාවිච්චි කරන CDN එකක් Cache-Control සහ Expires නොසලකන්නම ඕනේ (MUST). RFC එකේ උදාහරණය: Cache-Control: no-store සමඟ CDN-Cache-Control: max-age=600 නිසා CDNs වලට විතරක් තියාගන්න පුළුවන්. Cloudflare කියවන්නේ Cloudflare-CDN-Cache-Control, ඊට පස්සේ CDN-Cache-Control, ඊට පස්සේ Cache-Control (Cloudflare docs).
- **Edge TTL overrides:** CDN rules වලට තමන්ගේම lifetime එකක් set කරලා origin එකේ headers නොසලකන්න පුළුවන් (Cloudflare ගේ Edge Cache TTL, CloudFront ගේ minimum සහ maximum TTL).
- **දැනගන්න ඕනේ defaults:** response එකේ Set-Cookie, private, no-store, no-cache හෝ max-age=0 තියෙනවා නම්, නැත්නම් GET නොවන methods වලට Cloudflare cache කරන්නේ නැහැ. ඒක cache කරන්නේ file extension අනුව, “does not cache HTML or JSON by default”. Lifetime එකක් නැත්නම් 200 එකක් විනාඩි 120 ක්, 404 එකක් විනාඩි 3 ක් තියාගන්නවා (Cloudflare docs). CloudFront ගේ default TTL එක පැය 24 යි (CloudFront docs).
- **Age අමුතු වෙන්න පුළුවන්:** දිගු CDN lifetime එකක් තියෙන copy එකක් browser එකට එනකොටම ඒකට stale වෙලා තියෙන්න පුළුවන්: RFC 9213 §2.3 max-age=600 එක්ක Age: 1800 පෙන්නනවා.

**උදාහරණය**

_එක page එකකට lifetimes දෙකක්_

```http
HTTP/1.1 200 OK
Content-Type: text/html
Cache-Control: no-cache
CDN-Cache-Control: max-age=3600
Cache-Tag: html
```

_Words to know:_ CDN-Cache-Control, Edge TTL, Bypass · _Message:_ The page: browsers check, the CDN keeps it 1 hour

---

### 5. A shield in front of the origin · Origin එක ඉස්සරහින් shield එකක්

**Watch:** The shop turns on an origin shield. Kai asks for a new product. The Colombo edge misses and asks the shield, not the origin (“MISS → asks the shield”). The shield misses too and makes the one origin fetch (“MISS → 1 origin fetch”, “stored for all edges”). Then Mia asks in London. London misses and asks the shield, which has it (“HIT · origin not asked”). The Shop server saw one request for two edges (“1 request, 2 edges”).

**බලන්න:** Shop එක origin shield එකක් on කරනවා. Kai අලුත් product එකක් ඉල්ලනවා. Colombo edge එක miss වෙලා origin එකෙන් නෙවෙයි, shield එකෙන් අහනවා (“MISS → shield එකට යනවා”). Shield එකත් miss වෙලා origin fetch එක කරනවා (“MISS → origin fetch 1යි”, “හැම edge එකකටම තියාගත්තා”). ඊට පස්සේ Mia London වලදී අහනවා. London miss වෙලා shield එකෙන් අහනවා, ඒකේ ඒක තියෙනවා (“HIT · origin අහන්නේ නැහැ”). Shop server එකට පේන්නේ edges දෙකකට request එකයි (“edges 2ට request 1යි”).

#### Beginner

**In simple words**

Now the library builds a big depot between the branches and the main library. When a branch doesn’t have a book, it asks the depot first. Only the depot ever goes to the main library. So when Mia’s branch asks for the kettle book, the depot already has it from Kai’s branch, and the main library doesn’t even notice.

**Like in real life**

A supermarket’s regional warehouse. The shops order from the warehouse, and only the warehouse orders from the factory.

**සරලව කිව්වොත්**

දැන් library එක branches සහ ප්‍රධාන library එක අතර ලොකු depot එකක් හදනවා. Branch එකක පොතක් නැත්නම්, ඒක මුලින්ම depot එකෙන් අහනවා. ප්‍රධාන library එකට යන්නේ depot එක විතරයි. ඉතින් Mia ගේ branch එක kettle පොත ඉල්ලනකොට, Kai ගේ branch එක නිසා depot එකේ ඒක දැනටමත් තියෙනවා, ප්‍රධාන library එකට ඒක දැනෙන්නෙවත් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Supermarket එකක regional warehouse එක. කඩ order කරන්නේ warehouse එකෙන්, factory එකෙන් order කරන්නේ warehouse එක විතරයි.

#### Advanced

**How it works**

- **Tiered caching:** edges (the lower tier) ask an upper tier, and only the upper tier asks the origin. Cloudflare: this limits “the number of data centers that can ask the origin” (Tiered Cache docs). Fastly calls it shielding, CloudFront Origin Shield.
- **Fewer origin fetches:** CloudFront: requests not in Origin Shield’s cache “are consolidated”, with “as few as one request going to your origin” (CloudFront docs).
- **Pick the shield near the origin:** the shield’s own miss then has a short trip (Fastly, CloudFront docs).
- **The cost:** a miss at both tiers takes an extra hop, and hit-ratio dashboards can count an edge miss that the shield answered as a miss (Fastly docs).
- **Seen:** a jsDelivr response listed two caches, X-Served-By: cache-fra-…, cache-bom-… with X-Cache: HIT, HIT: Frankfurt and Mumbai, both hits (seen 2026-12-09).
- **Many requests at once:** for the same missing file can be collapsed into one, too (Stale-While-Revalidate, step 4).

**Example**

_Two edges, one origin fetch_

```
Kai → Colombo  MISS
  Colombo → shield  MISS
    shield → origin  1 fetch
Mia → London   MISS
  London → shield   HIT
origin: 1 request
```

**මෙය වැඩ කරන හැටි**

- **Tiered caching:** edges (පහළ tier එක) upper tier එකකින් අහනවා, origin එකෙන් අහන්නේ upper tier එක විතරයි. Cloudflare: මේකෙන් “the number of data centers that can ask the origin” සීමා කරනවා (Tiered Cache docs). Fastly ඒකට shielding කියනවා, CloudFront Origin Shield.
- **Origin fetches අඩුයි:** CloudFront: Origin Shield ගේ cache එකේ නැති requests “are consolidated”, “as few as one request going to your origin” (CloudFront docs).
- **Shield එක origin එකට ළඟින් තෝරන්න:** එතකොට shield එකේම miss එකකට තියෙන්නේ කෙටි ගමනක් (Fastly, CloudFront docs).
- **වියදම:** tiers දෙකේම miss එකකට තව hop එකක් යනවා, shield එක උත්තර දුන්න edge miss එකක් hit-ratio dashboards වල miss එකක් විදිහට ගණන් වෙන්න පුළුවන් (Fastly docs).
- **දැක්කා:** jsDelivr response එකක caches දෙකක් තිබ්බා, X-Cache: HIT, HIT එක්ක X-Served-By: cache-fra-…, cache-bom-…: Frankfurt සහ Mumbai, දෙකම hits (2026-12-09 දැක්කා).
- **එකපාර එන requests ගොඩක්:** නැති එකම file එකට, ඒවත් එකකට එකතු කරන්න පුළුවන් (Stale-While-Revalidate, step 4).

**උදාහරණය**

_Edges දෙකක්, origin fetch එකයි_

```
Kai → Colombo  MISS
  Colombo → shield  MISS
    shield → origin  1 fetch
Mia → London   MISS
  London → shield   HIT
origin: 1 request
```

_Words to know:_ Origin shield (tiered cache), Upper tier · _Message:_ Product 43: a miss in London, a hit at the shield

---

### 6. Purging · Purge කරන එක

**Watch:** The Kettle’s price changes (“price changed → 3700”). The deploy job asks the CDN to drop everything tagged with the product (“purge tag: product-42”). The purge reaches the shield and every edge (“product-42: dropped”). Kai’s next request misses and gets the new price straight away (“new price at once”). A new app file needs no purge, because its name is new (“app.9f2e.js: no purge”).

**බලන්න:** Kettle එකේ මිල වෙනස් වෙනවා (“මිල වෙනස් → 3700”). Deploy job එක CDN එකට කියනවා product එකේ tag එක තියෙන ඔක්කොම අයින් කරන්න (“purge tag: product-42”). Purge එක shield එකටයි හැම edge එකකටයි යනවා (“product-42: අයින් කළා”). Kai ගේ ඊළඟ request එක miss වෙලා එකපාරටම අලුත් මිල ලැබෙනවා (“අලුත් මිල එකපාරටම”). අලුත් app file එකකට purge එකක් ඕනේ නැහැ, මොකද ඒකේ නම අලුත් (“app.9f2e.js: purge නැහැ”).

#### Beginner

**In simple words**

The main library finds a mistake in the kettle book. It sends a recall notice to every branch: “Take the kettle books off the shelf!” The next reader gets the fixed book. But when the library prints a brand-new book with a new name, it doesn’t need a recall at all. Nobody has the new one yet.

**Like in real life**

A product recall: every shop takes the old batch off its shelves.

**සරලව කිව්වොත්**

ප්‍රධාන library එකට kettle පොතේ වැරැද්දක් හම්බ වෙනවා. ඒක හැම branch එකකටම recall notice එකක් යවනවා: “Kettle පොත් shelf එකෙන් අයින් කරන්න!” ඊළඟ කියවන කෙනාට හදපු පොත ලැබෙනවා. ඒත් library එක අලුත් නමක් තියෙන අලුත්ම පොතක් print කරනකොට recall එකක් ඕනෙම නැහැ. තාම කාටවත් අලුත් එක නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Product recall එකක්: හැම කඩේම පරණ batch එක shelves වලින් අයින් කරනවා.

#### Advanced

**How it works**

- **Purge by URL:** drop one address (and its variants).
- **Purge by tag:** the origin labels answers (Cache-Tag at Cloudflare, Surrogate-Key at Fastly), and one call drops everything with that label. Both CDNs remove the header before it reaches users. Cloudflare: up to 100 tags per purge (both docs).
- **Purge everything:** drops the whole cache. Every location then misses at once (scenario “Purge everything at noon”).
- **Soft purge:** Fastly marks copies stale instead of deleting them, so they can still be served while a new copy is fetched (Fastly docs; Stale-While-Revalidate).
- **Or don’t purge:** a versioned name (app.9f2e.js) is a new key. CloudFront recommends versioning for files that change often, partly because purging can’t reach copies in browsers or other caches (CloudFront docs).
- **Purges only reach the CDN:** browsers keep their copies until their own max-age runs out (general). More on choosing a strategy: Cache Invalidation.

**Example**

_A tag, then a purge by tag_

```http
HTTP/1.1 200 OK
Cache-Control: max-age=60, s-maxage=600
Cache-Tag: product-42, kitchen

POST purge  {"tags": ["product-42"]}
```

**මෙය වැඩ කරන හැටි**

- **URL එකෙන් purge කරන එක:** එක address එකක් (සහ ඒකේ variants) අයින් කරන්න.
- **Tag එකෙන් purge කරන එක:** origin එක උත්තර වලට labels දානවා (Cloudflare වල Cache-Tag, Fastly වල Surrogate-Key), එක call එකකින් ඒ label එක තියෙන ඔක්කොම අයින් වෙනවා. CDNs දෙකම header එක users ට යන්න කලින් අයින් කරනවා. Cloudflare: එක purge එකකට tags 100 ක් දක්වා (docs දෙකම).
- **ඔක්කොම purge කරන එක:** මුළු cache එකම අයින් කරනවා. ඊට පස්සේ හැම තැනක්ම එකපාරටම miss වෙනවා (scenario “දවල් 12ට ඔක්කොම purge කරන එක”).
- **Soft purge:** Fastly copies මකනවා වෙනුවට stale කියලා mark කරනවා, ඉතින් අලුත් copy එකක් ගේනකම් ඒවා දෙන්න පුළුවන් (Fastly docs; Stale-While-Revalidate).
- **නැත්නම් purge කරන්න එපා:** version කරපු නමක් (app.9f2e.js) අලුත් key එකක්. නිතර වෙනස් වෙන files වලට CloudFront versioning නිර්දේශ කරනවා, එක හේතුවක් තමයි purge එකකට browsers වල හෝ වෙනත් caches වල copies අල්ලන්න බැරි එක (CloudFront docs).
- **Purges යන්නේ CDN එකට විතරයි:** browsers තමන්ගේ copies ඒවයේම max-age ඉවර වෙනකම් තියාගන්නවා (general). Strategy එකක් තෝරන එක ගැන තව: Cache Invalidation.

**උදාහරණය**

_Tag එකක්, ඊට පස්සේ tag එකෙන් purge එකක්_

```http
HTTP/1.1 200 OK
Cache-Control: max-age=60, s-maxage=600
Cache-Tag: product-42, kitchen

POST purge  {"tags": ["product-42"]}
```

_Words to know:_ Purge, Cache tag (surrogate key), Soft purge · _Message:_ Purge everything tagged product-42

---

## In practice · ප්‍රායෝගිකව

### 7. Seeing what the CDN did · CDN එක කළේ මොකක්ද කියලා බලන එක

**Watch:** Kai opens DevTools and looks at the response headers. A file from one CDN says two caches answered (“x-cache: HIT, HIT”). Another says it had to ask the origin (“cf-cache-status: MISS”). The standard header would say it like this (“Cache-Status: CDN; hit”). The CDN’s dashboard shows how much traffic reaches the origin (“origin gets 6% of reqs”).

**බලන්න:** Kai DevTools අරින් response headers බලනවා. එක CDN එකක file එකක් කියනවා caches දෙකක් උත්තර දුන්නා කියලා (“x-cache: HIT, HIT”). තව එකක් කියනවා origin එකෙන් අහන්න වුණා කියලා (“cf-cache-status: MISS”). Standard header එක ඒක මෙහෙම කියයි (“Cache-Status: CDN; hit”). Origin එකට කොච්චර traffic යනවද කියලා CDN එකේ dashboard එක පෙන්නනවා (“origin එකට 6% විතරයි”).

#### Beginner

**In simple words**

Every book from the branch has a little stamp inside: “From our shelf” or “Ordered from the main library”. If you look at the stamp, you know where your book came from. And the library counts how many books it had to order.

**Like in real life**

The “made in” label on a product tells you where it came from.

**සරලව කිව්වොත්**

Branch එකෙන් එන හැම පොතකම ඇතුළේ පොඩි stamp එකක් තියෙනවා: “අපේ shelf එකෙන්” නැත්නම් “ප්‍රධාන library එකෙන් order කළා”. Stamp එක බැලුවොත් ඔයාගේ පොත ආවේ කොහෙන්ද කියලා දැනගන්න පුළුවන්. තව, library එක order කරන්න වුණු පොත් ගණන ගණන් කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

භාණ්ඩයක තියෙන “made in” label එක ඒක ආවේ කොහෙන්ද කියලා කියනවා.

#### Advanced

**How it works**

- **Vendor headers:** CF-Cache-Status at Cloudflare (HIT, MISS, EXPIRED, STALE, BYPASS, REVALIDATED, UPDATING, DYNAMIC), X-Cache and X-Served-By at Fastly, X-Cache at CloudFront (Cloudflare docs; general for the others).
- **BYPASS or DYNAMIC:** at Cloudflare, BYPASS means the origin’s answer said not to cache; DYNAMIC means it was never eligible, such as HTML by default (Cloudflare docs).
- **The standard, Cache-Status:** one entry per cache, the one nearest the origin first, with hit or fwd= and a reason such as uri-miss, vary-miss or stale (RFC 9211). None of the public files we read sent it (seen 2026-12-09).
- **Hit ratio:** the share of requests answered by the CDN. Watch the origin’s request count too, because a shield changes how hits are counted (Fastly docs).
- **Test from several places:** each edge has its own copy, so one HIT doesn’t mean everyone gets one (general).

**Example**

_Reading the headers_

```http
Cache-Status: OriginShield; hit,
  ColomboEdge; fwd=uri-miss

CF-Cache-Status: MISS
X-Cache: HIT, HIT
```

**මෙය වැඩ කරන හැටි**

- **Vendor headers:** Cloudflare වල CF-Cache-Status (HIT, MISS, EXPIRED, STALE, BYPASS, REVALIDATED, UPDATING, DYNAMIC), Fastly වල X-Cache සහ X-Served-By, CloudFront වල X-Cache (Cloudflare docs; අනිත් ඒවට general).
- **BYPASS හෝ DYNAMIC:** Cloudflare වල BYPASS කියන්නේ origin එකේ උත්තරය cache කරන්න එපා කිව්වා; DYNAMIC කියන්නේ ඒක කවදාවත් සුදුසු වුණේ නැහැ, default විදිහට HTML වගේ (Cloudflare docs).
- **Standard එක, Cache-Status:** cache එකකට එක entry එක ගානේ, origin එකට ළඟම එක මුලින්, hit හෝ fwd= එක්ක, uri-miss, vary-miss හෝ stale වගේ හේතුවක් එක්ක (RFC 9211). අපි කියවපු public files එකකින්වත් ඒක එව්වේ නැහැ (2026-12-09 දැක්කා).
- **Hit ratio:** CDN එක උත්තර දුන්න requests ප්‍රමාණය. Origin එකේ request ගණනත් බලන්න, මොකද shield එකක් hits ගණන් කරන විදිහ වෙනස් කරනවා (Fastly docs).
- **තැන් කීපයකින් test කරන්න:** හැම edge එකකටම තමන්ගේම copy එකක්, ඉතින් එක HIT එකක් කියන්නේ හැමෝටම එකක් ලැබෙනවා කියලා නෙවෙයි (general).

**උදාහරණය**

_Headers කියවන එක_

```http
Cache-Status: OriginShield; hit,
  ColomboEdge; fwd=uri-miss

CF-Cache-Status: MISS
X-Cache: HIT, HIT
```

_Words to know:_ Cache-Status, Hit ratio · _Message:_ The app file: a hit at both tiers

---

### 8. A front end on a CDN · CDN එකක front end එකක්

**Watch:** The shop deploys. The deploy job purges only the page (“deploy: purge tag html”). The new app file is a new name, kept for a year (“app.9f2e.js · 1 year”), and the page is fetched fresh once (“index.html · purged, new”). In London, Mia’s account page passes straight through (“/api/me → BYPASS”), and the Kettle’s photo comes in the format her phone reads (“kettle: avif or webp”).

**බලන්න:** Shop එක deploy කරනවා. Deploy job එක page එක විතරක් purge කරනවා (“deploy: html tag purge”). අලුත් app file එක අලුත් නමක්, අවුරුද්දක් තියාගන්නවා (“app.9f2e.js · අවුරුද්දක්”), page එක එක පාරක් අලුතෙන් ගේනවා (“index.html: purge, අලුත්”). London වලදී Mia ගේ account page එක කෙලින්ම යනවා (“/api/me → BYPASS”), Kettle එකේ photo එක එයාගේ phone එක කියවන format එකෙන් එනවා (“kettle: avif හෝ webp”).

#### Beginner

**In simple words**

When the library changes things, it’s clever about it. New books get new names, so they never get mixed up with old ones. Only the list of books on the front door gets recalled. Your own library card is never put on the shelf. And each reader gets the kettle picture on the kind of paper they can read best.

**Like in real life**

A shop changes the poster in the window on sale day, but the products on the shelves keep their barcodes.

**සරලව කිව්වොත්**

Library එක දේවල් වෙනස් කරනකොට ඒක හරි දක්ෂයි. අලුත් පොත් වලට අලුත් නම්, ඉතින් ඒවා කවදාවත් පරණ ඒවා එක්ක පටලැවෙන්නේ නැහැ. Recall කරන්නේ ඉස්සරහ දොරේ තියෙන පොත් list එක විතරයි. ඔයාගේම library card එක කවදාවත් shelf එකේ තියන්නේ නැහැ. තව, හැම කියවන කෙනාටම kettle පින්තූරය ලැබෙන්නේ එයාට හොඳටම කියවන්න පුළුවන් කඩදාසියෙන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Sale දවසේ කඩේ window එකේ poster එක මාරු කරනවා, ඒත් shelves වල තියෙන භාණ්ඩ වල barcodes එහෙමමයි.

#### Advanced

**How it works**

- **Hashed files:** max-age=31536000, immutable, never purged (HTTP Cache-Control, step 7).
- **HTML:** Cache-Control: no-cache for browsers, a CDN lifetime (CDN-Cache-Control or s-maxage), a Cache-Tag, and a purge by that tag in the deploy (general, built from steps 4 and 6). HTML usually needs a rule to be cached at all (Cloudflare docs).
- **API reads:** shared data (products, prices) can use s-maxage and tags. Anything personal is private and passes through (Cloudflare bypasses on Set-Cookie or private).
- **Images:** one URL, many formats with Vary: Accept, or a CDN image service that picks the format (general). Keep the key small: vary on what changes the answer, nothing else.
- **Platforms do some of this for you:** for example, Next.js sends a year-long immutable lifetime for its hashed files (HTTP Cache-Control, step 7). Check what your host’s CDN does with HTML and cookies (general).
- **Not here:** running code at the edge is Edge Computing; serving stale while refreshing is Stale-While-Revalidate.

**Example**

_One shop, four kinds of answer_

```
/assets/app.9f2e.js
  max-age=31536000, immutable
/index.html
  no-cache · CDN 1 h · tag html
/api/products/42
  s-maxage=600 · tag product-42
/api/me
  private (bypass)
```

**මෙය වැඩ කරන හැටි**

- **Hash කරපු files:** max-age=31536000, immutable, කවදාවත් purge කරන්නේ නැහැ (HTTP Cache-Control, step 7).
- **HTML:** browsers වලට Cache-Control: no-cache, CDN lifetime එකක් (CDN-Cache-Control හෝ s-maxage), Cache-Tag එකක්, deploy එකේදී ඒ tag එකෙන් purge එකක් (general, steps 4 සහ 6 ඇසුරෙන්). HTML cache කරන්නම සාමාන්‍යයෙන් rule එකක් ඕනේ (Cloudflare docs).
- **API reads:** shared data (products, මිල) වලට s-maxage සහ tags පාවිච්චි කරන්න පුළුවන්. පුද්ගලික ඕනම දෙයක් private, ඒක කෙලින්ම යනවා (Set-Cookie හෝ private වලට Cloudflare bypass කරනවා).
- **Images:** එක URL එකක්, Vary: Accept එක්ක formats ගොඩක්, නැත්නම් format එක තෝරන CDN image service එකක් (general). Key එක පොඩියට තියන්න: උත්තරය වෙනස් කරන දේට විතරක් vary කරන්න.
- **Platforms මේකෙන් සමහර දේවල් ඔයා වෙනුවෙන් කරනවා:** උදාහරණයක් විදිහට, Next.js ඒකේ hash කරපු files වලට අවුරුද්දක immutable lifetime එකක් යවනවා (HTTP Cache-Control, step 7). ඔයාගේ host එකේ CDN එක HTML සහ cookies එක්ක කරන්නේ මොකක්ද කියලා check කරන්න (general).
- **මෙතන නැහැ:** edge එකේ code run කරන එක Edge Computing; refresh කරන ගමන් stale දෙන එක Stale-While-Revalidate.

**උදාහරණය**

_එක shop එකක්, උත්තර වර්ග හතරක්_

```
/assets/app.9f2e.js
  max-age=31536000, immutable
/index.html
  no-cache · CDN 1 h · tag html
/api/products/42
  s-maxage=600 · tag product-42
/api/me
  private (bypass)
```

_Words to know:_ Versioned URL, Cache tag (surrogate key) · _Message:_ The photo, as AVIF

---

## Scenarios

## Scenario: Every link is new · හැම link එකක්ම අලුත්

A tracking code in every email link makes every click a cache miss.

හැම email link එකකම තියෙන tracking code එකක් නිසා හැම click එකක්ම cache miss එකක් වෙනවා.

### 1. A key for every email · හැම email එකකටම key එකක්

**Watch:** The shop emails 50,000 people, and each link has its own utm_id. The CDN’s key includes the query, so every click is a new key and a miss (“utm_id=8121 → MISS”, “utm_id=8122 → MISS”). Every click reaches the origin (“origin requests ×4”), and the edges stop helping (“hit ratio: 0%”).

**බලන්න:** Shop එක 50,000 දෙනෙක්ට email කරනවා, හැම link එකකටම තමන්ගේම utm_id එකක්. CDN එකේ key එකේ query එක තියෙනවා, ඉතින් හැම click එකක්ම අලුත් key එකක්, miss එකක් (“utm_id=8121 → MISS”, “utm_id=8122 → MISS”). හැම click එකක්ම origin එකට යනවා (“origin requests ×4”), edges උදව් කරන එක නවත්තනවා (“hit ratio: 0%”).

#### Beginner

**In simple words**

The library sends a letter to everyone, and each letter has a different code on it. When you bring your letter to the branch, the librarian looks for a box with your exact code. There isn’t one! So every single reader makes the branch order from the main library.

**Like in real life**

A coat check where every ticket has a new number, even for the same coat.

**සරලව කිව්වොත්**

Library එක හැමෝටම ලියුමක් යවනවා, හැම ලියුමකම වෙනස් code එකක් තියෙනවා. ඔයා ලියුම branch එකට ගෙනාවම librarian ඔයාගේ හරියටම code එක තියෙන පෙට්ටියක් හොයනවා. එහෙම එකක් නැහැ! ඉතින් හැම කියවන කෙනෙක්ම branch එකට ප්‍රධාන library එකෙන් order කරන්න සලස්සනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එකම coat එකට වුණත් හැම ticket එකකටම අලුත් අංකයක් තියෙන coat check එකක්.

#### Advanced

**How it works**

- **Tracking parameters split the cache:** with the query in the key (Cloudflare’s default), ?utm_id=8121 and ?utm_id=8122 are different keys, so each one misses and goes to the origin (Cloudflare docs; general).
- **The origin gets the campaign’s full traffic:** at the moment it’s busiest (general).
- **Analytics doesn’t need the edge to keep them:** the page’s script reads utm\_\* in the browser (general).

**Example**

_Every click, a new key_

```
/?utm_source=mail&utm_id=8121  MISS
/?utm_source=mail&utm_id=8122  MISS
/?utm_source=mail&utm_id=8123  MISS
hit ratio: 0%
```

**මෙය වැඩ කරන හැටි**

- **Tracking parameters cache එක කඩනවා:** key එකේ query එක තියෙනකොට (Cloudflare ගේ default එක), ?utm_id=8121 සහ ?utm_id=8122 වෙනස් keys, ඉතින් හැම එකක්ම miss වෙලා origin එකට යනවා (Cloudflare docs; general).
- **Campaign එකේ මුළු traffic එකම origin එකට:** ඒක වැඩිම කාර්යබහුල වෙලාවේ (general).
- **Analytics වලට edge එක ඒවා තියාගන්න ඕනේ නැහැ:** page එකේ script එක browser එකේදී utm\_\* කියවනවා (general).

**උදාහරණය**

_හැම click එකක්ම අලුත් key එකක්_

```
/?utm_source=mail&utm_id=8121  MISS
/?utm_source=mail&utm_id=8122  MISS
/?utm_source=mail&utm_id=8123  MISS
hit ratio: 0%
```

_Words to know:_ Cache key · _Message:_ The home page, from email link 8121

---

### 2. Leave utm out of the key · utm key එකෙන් එළියේ තියන්න

**Watch:** The shop tells the CDN to leave utm\_\* out of the key (“key ignores utm\_\*”). Now every click finds the same copy (“HIT · same key”), and the origin is quiet again (“origin quiet again”).

**බලන්න:** Shop එක CDN එකට කියනවා utm\_\* key එකෙන් එළියේ තියන්න (“utm\_\* key එකේ නැහැ”). දැන් හැම click එකකටම එකම copy එක හම්බ වෙනවා (“HIT · එකම key එක”), origin එක ආයෙත් සන්සුන් (“origin ආයෙත් සන්සුන්”).

#### Beginner

**In simple words**

Now the librarian ignores the code on the letter and just looks for the kettle book. Everyone gets the same book from the shelf.

**Like in real life**

A coat check that goes by the coat, not the ticket.

**සරලව කිව්වොත්**

දැන් librarian ලියුමේ code එක නොසලකා kettle පොත විතරක් හොයනවා. හැමෝටම shelf එකෙන් එකම පොත ලැබෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Ticket එක නෙවෙයි, coat එක අනුව යන coat check එකක්.

#### Advanced

**How it works**

- **Exclude what the origin ignores:** Cloudflare can ignore the query string or exclude chosen parameters from the key. CloudFront leaves the query out unless a cache policy adds it (both docs).
- **Check it:** cdnjs and jsDelivr returned the same copy with or without a made-up query (seen 2026-12-09).
- **Careful:** only drop parameters that really don’t change the answer, or two different pages share one copy (general).

**Example**

_One key for every click_

```
key: /  (utm_* ignored)
/?utm_id=8121  HIT
/?utm_id=8122  HIT
```

**මෙය වැඩ කරන හැටි**

- **Origin එක නොසලකන දේවල් අයින් කරන්න:** Cloudflare ට query string එක නොසලකන්න හෝ තෝරපු parameters key එකෙන් අයින් කරන්න පුළුවන්. Cache policy එකක් එකතු නොකරනවා නම් CloudFront query එක එළියේ තියනවා (docs දෙකම).
- **ඒක check කරන්න:** හදපු query එකක් තිබ්බත් නැතත් cdnjs සහ jsDelivr එකම copy එක දුන්නා (2026-12-09 දැක්කා).
- **පරිස්සමින්:** ඇත්තටම උත්තරය වෙනස් නොකරන parameters විතරක් අයින් කරන්න, නැත්නම් වෙනස් pages දෙකක් එක copy එකක් share කරනවා (general).

**උදාහරණය**

_හැම click එකකටම එක key එකක්_

```
key: /  (utm_* ignored)
/?utm_id=8121  HIT
/?utm_id=8122  HIT
```

_Words to know:_ Cache key normalization · _Message:_ The home page, from the edge’s copy (HIT)

---

## Scenario: Purge everything at noon · දවල් 12ට ඔක්කොම purge කරන එක

Purging the whole CDN at peak time sends all traffic to the origin at once.

වැඩිම වෙලාවේ මුළු CDN එකම purge කළාම, ඔක්කොම traffic එකපාරටම origin එකට යනවා.

### 1. Every shelf empty · හැම shelf එකක්ම හිස්

**Watch:** At noon, the busiest time, someone fixes a typo and presses “purge everything” (“purge everything, 12:00”). Every cache drops everything (“all dropped · MISS”). Every request now goes to the origin (“origin requests ×6000”). It can’t keep up (“503 Service Unavailable”).

**බලන්න:** දවල් 12ට, වැඩිම කාර්යබහුල වෙලාවේ, කවුරුහරි typo එකක් හදලා “ඔක්කොම purge” ඔබනවා (“12:00ට ඔක්කොම purge”). හැම cache එකක්ම ඔක්කොම අයින් කරනවා (“ඔක්කොම අයින් · MISS”). දැන් හැම request එකක්ම origin එකට යනවා (“origin requests ×6000”). ඒකට ඉවසගන්න බැහැ (“503 Service Unavailable”).

#### Beginner

**In simple words**

Someone at the main library sends a recall for every book, at lunchtime, when everyone is reading. Now every branch’s shelves are empty, and every branch phones the main library at the same moment. The phone lines jam, and nobody gets any book.

**Like in real life**

Every supermarket in the country emptying its shelves at once, then ordering from the factory at the same time.

**සරලව කිව්වොත්**

ප්‍රධාන library එකේ කෙනෙක් හැම පොතකටම recall එකක් යවනවා, දවල් කෑම වෙලාවේ, හැමෝම කියවන වෙලාවේ. දැන් හැම branch එකකම shelves හිස්, හැම branch එකක්ම එකම මොහොතේ ප්‍රධාන library එකට call කරනවා. Phone lines හිරවෙනවා, කාටවත් පොතක් ලැබෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

රටේ හැම supermarket එකක්ම එකපාරටම shelves හිස් කරලා, එකම වෙලාවේ factory එකෙන් order කරන එක.

#### Advanced

**How it works**

- **A purge of everything turns every request into a miss:** at every location at once (Cloudflare: purged content is forced to MISS). The origin suddenly sees the traffic the CDN was absorbing, which can be many times its normal load (general).
- **The shield helps:** by turning the edges’ misses into fewer origin fetches (step 5), but it was emptied too (general).

**Example**

_One button at noon_

```
11:59  hit ratio 94%  origin   6%
12:00  purge everything
12:01  hit ratio  0%  origin 100%
→ 503
```

**මෙය වැඩ කරන හැටි**

- **ඔක්කොම purge කරන එකෙන් හැම request එකක්ම miss එකක් වෙනවා:** හැම තැනකම එකපාරටම (Cloudflare: purge කරපු content MISS එකකට බල කරනවා). CDN එක අල්ලගත්ත traffic එක origin එකට එකපාරටම පේනවා, ඒක සාමාන්‍ය බරට වඩා ගොඩක් ගුණයක් වෙන්න පුළුවන් (general).
- **Shield එක උදව් කරනවා:** edges ගේ misses අඩු origin fetches වලට හරවලා (step 5), ඒත් ඒකත් හිස් කළා (general).

**උදාහරණය**

_දවල් 12ට එක button එකක්_

```
11:59  hit ratio 94%  origin   6%
12:00  purge everything
12:01  hit ratio  0%  origin 100%
→ 503
```

_Words to know:_ Purge · _Message:_ 503: the origin can’t keep up

---

### 2. Purge by tag, softly · Tag එකෙන්, හෙමින් purge කරන එක

**Watch:** Next time, the deploy job purges only the page’s tag, and softly (“soft purge: tag html”). The edges keep serving the old copy for a moment (“stale copy served”), while the shield fetches one new copy for everyone (“1 refresh for all”). The origin barely notices (“origin calm”).

**බලන්න:** ඊළඟ පාර deploy job එක page එකේ tag එක විතරක් purge කරනවා, හෙමින් (“soft purge: html tag”). Edges ටික වෙලාවක් පරණ copy එක දෙනවා (“stale copy එක දෙනවා”), shield එක හැමෝටම අලුත් copy එකක් ගේනවා (“හැමෝටම refresh 1යි”). Origin එකට ඒක දැනෙන්නෙවත් නැහැ (“origin සන්සුන්”).

#### Beginner

**In simple words**

This time the library only recalls the one book with the typo. And the branches may keep lending the old one for a few minutes while the new one is on its way. The main library only has to send one new copy, to the depot.

**Like in real life**

Swapping one poster in the window while the shop stays open.

**සරලව කිව්වොත්**

මේ පාර library එක recall කරන්නේ typo එක තියෙන එක පොත විතරයි. අලුත් එක එනකම් විනාඩි කීපයක් branches වලට පරණ එක දිගටම දෙන්න පුළුවන්. ප්‍රධාන library එකට යවන්න තියෙන්නේ අලුත් copy එකක් විතරයි, depot එකට.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩේ ඇරලා තියෙද්දිම window එකේ එක poster එකක් මාරු කරන එක.

#### Advanced

**How it works**

- **Purge only what changed:** tags (Cache-Tag, Surrogate-Key) keep everything else cached (step 6).
- **Soft purge:** marks copies stale instead of deleting them. With stale-while-revalidate, users get the old copy while one fetch refreshes it (Fastly docs; Stale-While-Revalidate).
- **Avoid purge-everything:** at peak times, and prefer versioned names, which need no purge (CloudFront docs; general).

**Example**

_A calm purge_

```
purge tag "html", soft
edges: stale copy, then new
origin: 1 fetch (via shield)
```

**මෙය වැඩ කරන හැටි**

- **වෙනස් වුණු දේ විතරක් purge කරන්න:** tags (Cache-Tag, Surrogate-Key) අනිත් ඔක්කොම cache කරලා තියනවා (step 6).
- **Soft purge:** copies මකනවා වෙනුවට stale කියලා mark කරනවා. stale-while-revalidate එක්ක, එක fetch එකකින් refresh වෙනකම් users ට පරණ copy එක ලැබෙනවා (Fastly docs; Stale-While-Revalidate).
- **ඔක්කොම purge කරන එක නවත්තන්න:** වැඩිම කාර්යබහුල වෙලාවල, purge එකක් ඕනේ නැති version කරපු නම් වලට කැමති වෙන්න (CloudFront docs; general).

**උදාහරණය**

_සන්සුන් purge එකක්_

```
purge tag "html", soft
edges: stale copy, then new
origin: 1 fetch (via shield)
```

_Words to know:_ Soft purge · _Message:_ Soft-purge everything tagged html

---

## Parts of the scene

### Kai’s browser (kai)

|                   | English                                                                                                                       | සිංහල                                                                                                                      |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                       | Browser                                                                                                                   |
| Simple summary    | Kai, reading books from his town’s branch.                                                                                    | එයාගේ නගරයේ branch එකෙන් පොත් කියවන Kai.                                                                                     |
| Like in real life | Like Kai at the counter of his local library branch.                                                                          | එයාගේ ළඟම library branch එකේ counter එක ළඟ ඉන්න Kai වගේ.                                                                   |
| What it does      | Asks for pages and files; Shows where each answer came from                                                                   | Pages සහ files ඉල්ලනවා; හැම උත්තරයක්ම ආවේ කොහෙන්ද කියලා පෙන්නනවා                                                                |
| Talks to          | Colombo edge                                                                                                                  | Colombo edge                                                                                                              |
| Technical summary | A shopper near the Colombo edge. Its DevTools show the CDN’s headers: Age, CF-Cache-Status, X-Cache, Cache-Status.            | Colombo edge එක ළඟ ඉන්න shopper කෙනෙක්. ඒකේ DevTools වල CDN එකේ headers පේනවා: Age, CF-Cache-Status, X-Cache, Cache-Status. |
| How it works      | Its requests reach the nearest edge, not the origin. It keeps its own copies by Cache-Control, which a CDN purge can’t reach. | ඒකේ requests යන්නේ origin එකට නෙවෙයි, ළඟම edge එකට. Cache-Control අනුව ඒකේම copies තියාගන්නවා, CDN purge එකකට ඒවා අල්ලන්න බැහැ.  |
| Responsibilities  | Send requests to the nearest edge; Keep its own copies by Cache-Control                                                       | ළඟම edge එකට requests යවන්න; Cache-Control අනුව තමන්ගේම copies තියාගන්න                                                        |
| Inputs            | Answers from the Colombo edge                                                                                                 | Colombo edge එකෙන් උත්තර                                                                                                    |
| Outputs           | Requests                                                                                                                      | Requests                                                                                                                  |
| Examples          | x-cache: HIT, HIT; cf-cache-status: MISS                                                                                      | x-cache: HIT, HIT; cf-cache-status: MISS                                                                                  |
| Advantages        | Fast answers from nearby                                                                                                      | ළඟ ඉඳන් ඉක්මන් උත්තර                                                                                                          |
| Limitations       | Its own copies stay until they expire, purge or not                                                                           | Purge කළත් නැතත්, ඒකේම copies expire වෙනකම් තියෙනවා                                                                           |
| Technologies      | Any modern browser, DevTools’ Network panel                                                                                   |                                                                                                                           |

### Colombo edge (colombo)

|                   | English                                                                                                                                                                                                                                                                              | සිංහල                                                                                                                                                                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Edge cache                                                                                                                                                                                                                                                                           | Edge cache                                                                                                                                                                                                                                                   |
| Simple summary    | The library branch in Kai’s town.                                                                                                                                                                                                                                                    | Kai ගේ නගරයේ library branch එක.                                                                                                                                                                                                                              |
| Like in real life | Like the little library branch down the road from Kai.                                                                                                                                                                                                                               | Kai ගේ පාර අයිනේ තියෙන පොඩි library branch එක වගේ.                                                                                                                                                                                                              |
| What it does      | Keeps copies on its own shelf; Orders what it doesn’t have; Never shelves your library card                                                                                                                                                                                          | තමන්ගේම shelf එකේ copies තියාගන්නවා; නැති දේවල් order කරනවා; ඔයාගේ library card එක කවදාවත් shelf එකේ තියන්නේ නැහැ                                                                                                                                                    |
| Talks to          | Shop server; Origin shield                                                                                                                                                                                                                                                           | Shop server; Origin shield                                                                                                                                                                                                                                   |
| Technical summary | One of the CDN’s locations, near Kai. Answers from its cache when it has a fresh copy for the key, otherwise asks the origin (or, from step 5, the shield). Has its own copies, separate from every other edge.                                                                      | Kai ළඟ තියෙන CDN එකේ තැනක්. Key එකට fresh copy එකක් තියෙනවා නම් cache එකෙන් උත්තර දෙනවා, නැත්නම් origin එකෙන් (step 5 ඉඳන් shield එකෙන්) අහනවා. අනිත් හැම edge එකකින්ම වෙන්වුණු තමන්ගේම copies තියෙනවා.                                                                           |
| How it works      | It builds the cache key from the request (host, path, and by default at Cloudflare the query), looks it up, and answers HIT, or MISS and fetches. It follows the CDN’s lifetime (CDN-Cache-Control, s-maxage, or an edge rule) and bypasses answers that set cookies or are private. | Request එකෙන් cache key එක හදනවා (host, path, Cloudflare වල default විදිහට query එකත්), ඒක හොයලා HIT දෙනවා, නැත්නම් MISS වෙලා fetch කරනවා. CDN lifetime එක (CDN-Cache-Control, s-maxage, හෝ edge rule එකක්) අනුව යනවා, cookies set කරන හෝ private උත්තර bypass කරනවා. |
| Responsibilities  | Answer from its cache when it can; Fetch on a miss, and keep the copy; Pass personal answers straight through                                                                                                                                                                        | පුළුවන් වෙලාවට cache එකෙන් උත්තර දෙන්න; Miss එකකදී fetch කරලා copy එක තියාගන්න; පුද්ගලික උත්තර කෙලින්ම යවන්න                                                                                                                                                                 |
| Inputs            | Requests from nearby users; Answers from the origin or the shield; Purges                                                                                                                                                                                                            | ළඟ ඉන්න users ගෙන් requests; Origin එකෙන් හෝ shield එකෙන් උත්තර; Purges                                                                                                                                                                                           |
| Outputs           | Cached answers with Age; Requests to the origin or the shield                                                                                                                                                                                                                        | Age එක්ක cache කරපු උත්තර; Origin එකට හෝ shield එකට requests                                                                                                                                                                                                    |
| Examples          | MISS · asks the origin; HIT · Age: 120                                                                                                                                                                                                                                               | MISS · origin එකට යනවා; HIT · Age: 120                                                                                                                                                                                                                       |
| Advantages        | Answers from nearby, so pages load faster; Takes load off the origin                                                                                                                                                                                                                 | ළඟ ඉඳන් උත්තර දෙන නිසා pages ඉක්මනට load වෙනවා; Origin එකේ බර අඩු කරනවා                                                                                                                                                                                           |
| Limitations       | Its copies don’t help any other edge; A key that’s too big means more misses                                                                                                                                                                                                         | ඒකේ copies වෙන කිසිම edge එකකට උදව් වෙන්නේ නැහැ; ලොකු වැඩි key එකක් කියන්නේ තව misses                                                                                                                                                                                 |
| Technologies      | Cloudflare, Fastly, Amazon CloudFront, Akamai                                                                                                                                                                                                                                        |                                                                                                                                                                                                                                                              |

### Mia’s phone (mia)

|                   | English                                                                                                                    | සිංහල                                                                                                                                 |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Phone                                                                                                                      | Phone                                                                                                                                |
| Simple summary    | Mia, reading books from her town’s branch in London.                                                                       | London වල එයාගේ නගරයේ branch එකෙන් පොත් කියවන Mia.                                                                                      |
| Like in real life | Like Mia at her own library branch, far from Kai’s.                                                                        | Kai ගේ එකට ගොඩක් ඈතින්, එයාගේම library branch එකේ ඉන්න Mia වගේ.                                                                          |
| What it does      | Asks for pages and files; Gets pictures in a format it can show                                                            | Pages සහ files ඉල්ලනවා; පෙන්නන්න පුළුවන් format එකෙන් පින්තූර ගන්නවා                                                                            |
| Talks to          | London edge                                                                                                                | London edge                                                                                                                          |
| Technical summary | A shopper near the London edge. Shows that each edge fills its own cache, and gets images in the format her phone accepts. | London edge එක ළඟ ඉන්න shopper කෙනෙක්. හැම edge එකක්ම තමන්ගේම cache එක පුරවන හැටි පෙන්නනවා, එයාගේ phone එක බාරගන්න format එකෙන් images ගන්නවා. |
| How it works      | Its requests reach the London edge. Its Accept header says which image formats it reads.                                   | ඒකේ requests London edge එකට යනවා. ඒකේ Accept header එක කියනවා කියවන්න පුළුවන් image formats මොනවද කියලා.                                   |
| Responsibilities  | Send requests to the nearest edge                                                                                          | ළඟම edge එකට requests යවන්න                                                                                                           |
| Inputs            | Answers from the London edge                                                                                               | London edge එකෙන් උත්තර                                                                                                                |
| Outputs           | Requests                                                                                                                   | Requests                                                                                                                             |
| Examples          | /api/me → BYPASS; kettle: avif or webp                                                                                     | /api/me → BYPASS; kettle: avif හෝ webp                                                                                               |
| Advantages        | Fast answers from nearby                                                                                                   | ළඟ ඉඳන් ඉක්මන් උත්තර                                                                                                                     |
| Limitations       | The first visit to a quiet edge is a miss                                                                                  | ජනාකීර්ණ නැති edge එකකට පළවෙනි පාර යනකොට miss එකක්                                                                                        |
| Technologies      | Any mobile browser                                                                                                         |                                                                                                                                      |

### London edge (london)

|                   | English                                                                                                                                                                                                                                                                              | සිංහල                                                                                                                                                                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Edge cache                                                                                                                                                                                                                                                                           | Edge cache                                                                                                                                                                                                                                                   |
| Simple summary    | The library branch in Mia’s town.                                                                                                                                                                                                                                                    | Mia ගේ නගරයේ library branch එක.                                                                                                                                                                                                                              |
| Like in real life | Like the little library branch down the road from Mia.                                                                                                                                                                                                                               | Mia ගේ පාර අයිනේ තියෙන පොඩි library branch එක වගේ.                                                                                                                                                                                                              |
| What it does      | Keeps copies on its own shelf; Orders what it doesn’t have; Never shelves your library card                                                                                                                                                                                          | තමන්ගේම shelf එකේ copies තියාගන්නවා; නැති දේවල් order කරනවා; ඔයාගේ library card එක කවදාවත් shelf එකේ තියන්නේ නැහැ                                                                                                                                                    |
| Talks to          | Shop server; Origin shield                                                                                                                                                                                                                                                           | Shop server; Origin shield                                                                                                                                                                                                                                   |
| Technical summary | One of the CDN’s locations, near Mia. Answers from its cache when it has a fresh copy for the key, otherwise asks the origin (or, from step 5, the shield). Has its own copies, separate from every other edge.                                                                      | Mia ළඟ තියෙන CDN එකේ තැනක්. Key එකට fresh copy එකක් තියෙනවා නම් cache එකෙන් උත්තර දෙනවා, නැත්නම් origin එකෙන් (step 5 ඉඳන් shield එකෙන්) අහනවා. අනිත් හැම edge එකකින්ම වෙන්වුණු තමන්ගේම copies තියෙනවා.                                                                           |
| How it works      | It builds the cache key from the request (host, path, and by default at Cloudflare the query), looks it up, and answers HIT, or MISS and fetches. It follows the CDN’s lifetime (CDN-Cache-Control, s-maxage, or an edge rule) and bypasses answers that set cookies or are private. | Request එකෙන් cache key එක හදනවා (host, path, Cloudflare වල default විදිහට query එකත්), ඒක හොයලා HIT දෙනවා, නැත්නම් MISS වෙලා fetch කරනවා. CDN lifetime එක (CDN-Cache-Control, s-maxage, හෝ edge rule එකක්) අනුව යනවා, cookies set කරන හෝ private උත්තර bypass කරනවා. |
| Responsibilities  | Answer from its cache when it can; Fetch on a miss, and keep the copy; Pass personal answers straight through                                                                                                                                                                        | පුළුවන් වෙලාවට cache එකෙන් උත්තර දෙන්න; Miss එකකදී fetch කරලා copy එක තියාගන්න; පුද්ගලික උත්තර කෙලින්ම යවන්න                                                                                                                                                                 |
| Inputs            | Requests from nearby users; Answers from the origin or the shield; Purges                                                                                                                                                                                                            | ළඟ ඉන්න users ගෙන් requests; Origin එකෙන් හෝ shield එකෙන් උත්තර; Purges                                                                                                                                                                                           |
| Outputs           | Cached answers with Age; Requests to the origin or the shield                                                                                                                                                                                                                        | Age එක්ක cache කරපු උත්තර; Origin එකට හෝ shield එකට requests                                                                                                                                                                                                    |
| Examples          | MISS · own shelf empty; /api/me → BYPASS                                                                                                                                                                                                                                             | MISS · තමන්ගේ shelf හිස්; /api/me → BYPASS                                                                                                                                                                                                                      |
| Advantages        | Answers from nearby, so pages load faster; Takes load off the origin                                                                                                                                                                                                                 | ළඟ ඉඳන් උත්තර දෙන නිසා pages ඉක්මනට load වෙනවා; Origin එකේ බර අඩු කරනවා                                                                                                                                                                                           |
| Limitations       | Its copies don’t help any other edge; A key that’s too big means more misses                                                                                                                                                                                                         | ඒකේ copies වෙන කිසිම edge එකකට උදව් වෙන්නේ නැහැ; ලොකු වැඩි key එකක් කියන්නේ තව misses                                                                                                                                                                                 |
| Technologies      | Cloudflare, Fastly, Amazon CloudFront, Akamai                                                                                                                                                                                                                                        |                                                                                                                                                                                                                                                              |

### Origin shield (shield)

|                   | English                                                                                                                                                                                                        | සිංහල                                                                                                                                                                                   |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Upper tier                                                                                                                                                                                                     | Upper tier                                                                                                                                                                             |
| Simple summary    | The big depot between the branches and the main library.                                                                                                                                                       | Branches සහ ප්‍රධාන library එක අතර තියෙන ලොකු depot එක.                                                                                                                                   |
| Like in real life | Like a regional warehouse that every shop orders from.                                                                                                                                                         | හැම කඩේම order කරන regional warehouse එකක් වගේ.                                                                                                                                         |
| What it does      | Answers the branches’ orders; Is the only one that asks the main library                                                                                                                                       | Branches ගේ orders වලට උත්තර දෙනවා; ප්‍රධාන library එකෙන් අහන්නේ ඒක විතරයි                                                                                                                   |
| Talks to          | Colombo edge; London edge; Shop server                                                                                                                                                                         | Colombo edge; London edge; Shop server                                                                                                                                                 |
| Technical summary | An upper tier near the origin. Edges ask it on a miss, so the origin gets one fetch per file instead of one per edge. Called Tiered Cache, shielding or Origin Shield.                                         | Origin එක ළඟ තියෙන upper tier එකක්. Miss එකකදී edges ඒකෙන් අහනවා, ඉතින් origin එකට එන්නේ edge එකකට fetch එකක් නෙවෙයි, file එකකට fetch එකයි. Tiered Cache, shielding හෝ Origin Shield කියලා කියනවා. |
| How it works      | A miss at an edge goes to the shield. A hit there is sent back to the edge, which keeps it too. A miss at the shield is the only request that reaches the origin, and requests for the same file are combined. | Edge එකක miss එකක් shield එකට යනවා. එතන hit එකක් edge එකට ආපහු යවනවා, edge එකත් ඒක තියාගන්නවා. Shield එකේ miss එකක් විතරයි origin එකට යන request එක, එකම file එකට එන requests එකතු කරනවා.        |
| Responsibilities  | Answer the edges’ misses; Make the one origin fetch per file; Combine requests for the same file                                                                                                               | Edges ගේ misses වලට උත්තර දෙන්න; File එකකට origin fetch එකක් කරන්න; එකම file එකට එන requests එකතු කරන්න                                                                                      |
| Inputs            | Misses from every edge                                                                                                                                                                                         | හැම edge එකකින්ම misses                                                                                                                                                                  |
| Outputs           | Copies for the edges; Requests to the origin                                                                                                                                                                   | Edges වලට copies; Origin එකට requests                                                                                                                                                  |
| Examples          | MISS → 1 origin fetch; HIT · origin not asked                                                                                                                                                                  | MISS → origin fetch 1යි; HIT · origin අහන්නේ නැහැ                                                                                                                                        |
| Advantages        | Much less load on the origin; More hits for quiet edges                                                                                                                                                        | Origin එකේ බර ගොඩක් අඩුයි; ජනාකීර්ණ නැති edges වලට තව hits                                                                                                                                   |
| Limitations       | One more hop on a miss at both tiers                                                                                                                                                                           | Tiers දෙකේම miss එකකදී තව hop එකක්                                                                                                                                                       |
| Technologies      | Cloudflare Tiered Cache, Fastly shielding, Amazon CloudFront Origin Shield                                                                                                                                     |                                                                                                                                                                                        |

### Shop server (server)

|                   | English                                                                                                                                                                    | සිංහල                                                                                                                                                              |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Origin server                                                                                                                                                              | Origin server                                                                                                                                                     |
| Simple summary    | The main library, far away.                                                                                                                                                | ඈත තියෙන ප්‍රධාන library එක.                                                                                                                                        |
| Like in real life | Like the main library, where every book is first made.                                                                                                                     | හැම පොතක්ම මුලින්ම හදන ප්‍රධාන library එක වගේ.                                                                                                                         |
| What it does      | Has every original; Says how long branches may keep things; Labels books for recalls                                                                                       | හැම original එකක්ම ළඟ තියෙනවා; Branches වලට කොච්චර කල් තියාගන්න පුළුවන්ද කියනවා; Recalls වලට පොත් වලට labels දානවා                                                           |
| Talks to          | Colombo edge; London edge; Origin shield                                                                                                                                   | Colombo edge; London edge; Origin shield                                                                                                                          |
| Technical summary | The origin. Decides what the CDN may keep and for how long (s-maxage, CDN-Cache-Control), labels answers with tags, and must cope with the traffic the CDN doesn’t absorb. | Origin එක. CDN එකට මොනවා කොච්චර කල් තියාගන්න පුළුවන්ද තීරණය කරනවා (s-maxage, CDN-Cache-Control), උත්තර වලට tags දානවා, CDN එක අල්ලගන්නේ නැති traffic එකට මුහුණ දෙන්න ඕනේ.        |
| How it works      | It answers the CDN’s misses with headers that set the CDN’s lifetime and tags. Personal answers are marked private or set cookies, so the CDN passes them through.         | CDN එකේ misses වලට, CDN lifetime එකයි tags ටයි set කරන headers එක්ක උත්තර දෙනවා. පුද්ගලික උත්තර private කියලා mark කරනවා හෝ cookies set කරනවා, ඉතින් CDN එක ඒවා කෙලින්ම යවනවා. |
| Responsibilities  | Set lifetimes for browsers and for the CDN; Tag answers for purging; Keep personal answers out of shared caches                                                            | Browsers වලටයි CDN එකටයි lifetimes set කරන්න; Purge කරන්න උත්තර වලට tags දාන්න; පුද්ගලික උත්තර shared caches වලින් එළියේ තියන්න                                                  |
| Inputs            | Misses from the edges or the shield                                                                                                                                        | Edges වලින් හෝ shield එකෙන් misses                                                                                                                                   |
| Outputs           | Answers with Cache-Control, CDN-Cache-Control and Cache-Tag                                                                                                                | Cache-Control, CDN-Cache-Control සහ Cache-Tag තියෙන උත්තර                                                                                                           |
| Examples          | s-maxage=600 for CDNs; CDN-Cache-Control: 3600                                                                                                                             | CDN වලට s-maxage=600; CDN-Cache-Control: 3600                                                                                                                     |
| Advantages        | Decides the caching rules for every file                                                                                                                                   | හැම file එකකටම caching නීති තීරණය කරනවා                                                                                                                              |
| Limitations       | Gets the full load when the CDN can’t help                                                                                                                                 | CDN එකට උදව් කරන්න බැරි වුණාම මුළු බරම එයාට                                                                                                                             |
| Technologies      | Any web server or framework, Object storage for files                                                                                                                      |                                                                                                                                                                   |

### Deploy job (deploy)

|                   | English                                                                                                                                               | සිංහල                                                                                                                                                              |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Deploy pipeline                                                                                                                                       | Deploy pipeline                                                                                                                                                   |
| Simple summary    | The person who sends recall notices.                                                                                                                  | Recall notices යවන කෙනා.                                                                                                                                          |
| Like in real life | Like the librarian who sends a recall to every branch.                                                                                                | හැම branch එකකටම recall එකක් යවන librarian වගේ.                                                                                                                    |
| What it does      | Puts new books out with new names; Sends recalls for what changed                                                                                     | අලුත් පොත් අලුත් නම් එක්ක එළියට දානවා; වෙනස් වුණු දේවල් වලට recalls යවනවා                                                                                                     |
| Talks to          | Origin shield                                                                                                                                         | Origin shield                                                                                                                                                     |
| Technical summary | The shop’s deploy pipeline. Uploads new files with new names and calls the CDN’s purge API for the tags that changed.                                 | Shop එකේ deploy pipeline එක. අලුත් files අලුත් නම් එක්ක upload කරලා, වෙනස් වුණු tags වලට CDN එකේ purge API එක call කරනවා.                                                  |
| How it works      | After a deploy, it purges by tag (html), not everything. Hashed files need no purge. A soft purge keeps old copies usable while new ones are fetched. | Deploy එකකට පස්සේ ඒක tag එකෙන් (html) purge කරනවා, ඔක්කොම නෙවෙයි. Hash කරපු files වලට purge එකක් ඕනේ නැහැ. Soft purge එකක් අලුත් copies ගේනකම් පරණ ඒවා පාවිච්චි කරන්න ඉඩ දෙනවා. |
| Responsibilities  | Upload versioned files; Purge only the tags that changed                                                                                              | Version කරපු files upload කරන්න; වෙනස් වුණු tags විතරක් purge කරන්න                                                                                                       |
| Inputs            | A new build                                                                                                                                           | අලුත් build එකක්                                                                                                                                                     |
| Outputs           | Purge requests to the CDN                                                                                                                             | CDN එකට purge requests                                                                                                                                            |
| Examples          | purge tag: product-42; deploy: purge tag html                                                                                                         | purge tag: product-42; deploy: html tag purge                                                                                                                     |
| Advantages        | Changes show up at once, everywhere                                                                                                                   | වෙනස්කම් හැම තැනම එකපාරටම පේනවා                                                                                                                                     |
| Limitations       | A purge of everything can flood the origin                                                                                                            | ඔක්කොම purge කරන එකෙන් origin එක පිරිලා යන්න පුළුවන්                                                                                                                      |
| Technologies      | GitHub Actions or another CI, The CDN’s purge API                                                                                                     |                                                                                                                                                                   |

## Words to know

| Term                         | English                                                                                                                       | සිංහල                                                                                                                      |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Edge (PoP)                   | One of a CDN’s locations, close to users, with its own cache.                                                                 | Users ට ළඟින් තියෙන, තමන්ගේම cache එකක් තියෙන CDN එකක තැනක්.                                                                     |
| Cache hit and miss           | A hit is answered from the cache’s copy. A miss has to be fetched from further up: the shield or the origin.                  | Hit එකකට cache එකේ copy එකෙන් උත්තර දෙනවා. Miss එකක් ඉහළින් ගේන්න ඕනේ: shield එකෙන් හෝ origin එකෙන්.                              |
| Age                          | A response header: how many seconds the copy has been in the cache.                                                           | Response header එකක්: copy එක cache එකේ තත්පර කීයක් තිබ්බද කියලා.                                                                |
| Hit ratio                    | The share of requests a cache answers itself, without asking further up.                                                      | Cache එකක් ඉහළින් අහන්නේ නැතුව තනියම උත්තර දෙන requests ප්‍රමාණය.                                                                 |
| Cache key                    | What a cache files a copy under, usually the host, path and query, plus any Vary headers. Same key, same copy.                | Cache එකක් copy එකක් තියාගන්න නම, සාමාන්‍යයෙන් host, path සහ query, තව Vary headers. එකම key, එකම copy.                         |
| Cache key normalization      | Making equal requests share a key: sorting the query, dropping parameters such as utm\_\* that don’t change the answer.       | සමාන requests වලට එකම key එක දෙන එක: query එක sort කරලා, utm\_\* වගේ උත්තරය වෙනස් නොකරන parameters අයින් කරලා.                |
| CDN-Cache-Control            | A header like Cache-Control that only CDNs follow (RFC 9213), so the CDN and the browser can keep a copy for different times. | CDNs විතරක් අනුගමනය කරන Cache-Control වගේ header එකක් (RFC 9213), ඉතින් CDN එකටයි browser එකටයි copy එකක් වෙනස් කාලයක් තියාගන්න පුළුවන්.  |
| Edge TTL                     | A lifetime set in the CDN’s own rules, which can override the origin’s headers.                                               | CDN එකේම නීති වල set කරන lifetime එකක්, ඒකට origin එකේ headers override කරන්න පුළුවන්.                                           |
| Bypass                       | The CDN passes the answer through without keeping it, for example because it sets a cookie or is private.                     | CDN එක උත්තරය තියාගන්නේ නැතුව කෙලින්ම යවනවා, උදාහරණයක් විදිහට ඒක cookie එකක් set කරන නිසා හෝ private නිසා.                            |
| Origin shield (tiered cache) | An extra cache layer near the origin. Edges ask it on a miss, so the origin gets one request instead of one per edge.         | Origin එක ළඟ තියෙන අමතර cache layer එකක්. Miss එකකදී edges ඒකෙන් අහනවා, ඉතින් origin එකට එන්නේ edge එකකට එකක් නෙවෙයි, request එකයි. |
| Upper tier                   | The cache layer that edges ask before the origin, such as the shield.                                                         | Shield එක වගේ, origin එකට කලින් edges අහන cache layer එක.                                                                   |
| Purge                        | Telling the CDN to drop copies before they expire: by URL, by tag, or everything.                                             | Copies expire වෙන්න කලින් අයින් කරන්න CDN එකට කියන එක: URL එකෙන්, tag එකෙන්, හෝ ඔක්කොම.                                             |
| Cache tag (surrogate key)    | A label the origin puts on answers (Cache-Tag, Surrogate-Key), so one purge can drop everything with that label.              | Origin එක උත්තර වලට දාන label එකක් (Cache-Tag, Surrogate-Key), ඉතින් එක purge එකකින් ඒ label එක තියෙන ඔක්කොම අයින් කරන්න පුළුවන්.       |
| Soft purge                   | Marking copies stale instead of deleting them, so they can still be served while a new copy is fetched.                       | Copies මකනවා වෙනුවට stale කියලා mark කරන එක, ඉතින් අලුත් copy එකක් ගේනකම් ඒවා දෙන්න පුළුවන්.                                          |
| Cache-Status                 | A standard response header (RFC 9211) in which each cache on the way says whether it was a hit, and if not, why it went on.   | අතරමග තියෙන හැම cache එකක්ම hit එකක්ද, නැත්නම් ඉස්සරහට ගියේ ඇයි කියලා කියන standard response header එකක් (RFC 9211).                 |
| Versioned URL                | A file name that changes when the file does, such as app.9f2e.js, so it never needs a purge.                                  | app.9f2e.js වගේ, file එක වෙනස් වෙනකොට වෙනස් වෙන file නමක්, ඉතින් ඒකට කවදාවත් purge එකක් ඕනේ නැහැ.                                |

## Message captions

| Message          | English                                           | සිංහල                                                |
| ---------------- | ------------------------------------------------- | --------------------------------------------------- |
| get-42           | Get product 42                                    | Product 42 දෙන්න                                     |
| ok-42-origin     | The Kettle, with a CDN lifetime and a tag         | Kettle එක, CDN lifetime එකක් සහ tag එකක් එක්ක          |
| ok-42-miss       | The Kettle, fetched from the origin (MISS)        | Kettle එක, origin එකෙන් ගෙනාවා (MISS)                |
| ok-42-hit        | The Kettle, from the edge’s copy (HIT)            | Kettle එක, edge එකේ copy එකෙන් (HIT)                 |
| get-q1           | Product 42, with ?lang=en&cur=lkr                 | Product 42, ?lang=en&cur=lkr එක්ක                    |
| get-q2           | Product 42, with ?cur=lkr&lang=en                 | Product 42, ?cur=lkr&lang=en එක්ක                    |
| get-42-cookie    | Product 42, with Kai’s cookie                     | Product 42, Kai ගේ cookie එක්ක                       |
| get-html         | Get the page                                      | Page එක දෙන්න                                        |
| ok-html-origin   | The page: browsers check, the CDN keeps it 1 hour | Page එක: browsers check කරනවා, CDN එක පැයක් තියාගන්නවා |
| ok-html          | The page, for the browser                         | Page එක, browser එකට                                |
| get-cart         | Get Kai’s cart                                    | Kai ගේ cart එක දෙන්න                                 |
| ok-cart-origin   | Kai’s cart, setting a cookie                      | Kai ගේ cart එක, cookie එකක් set කරනවා                |
| ok-cart          | Kai’s cart, not stored (BYPASS)                   | Kai ගේ cart එක, තියාගත්තේ නැහැ (BYPASS)               |
| get-43           | Get product 43                                    | Product 43 දෙන්න                                     |
| ok-43-origin     | Product 43, from the origin                       | Product 43, origin එකෙන්                             |
| ok-43-miss       | Product 43: a miss at both tiers                  | Product 43: tiers දෙකේම miss                        |
| ok-43-shield-hit | Product 43: a miss in London, a hit at the shield | Product 43: London එකේ miss, shield එකේ hit         |
| purge-tag-42     | Purge everything tagged product-42                | product-42 tag එක තියෙන ඔක්කොම purge කරන්න             |
| drop-tag-42      | Drop everything tagged product-42                 | product-42 tag එක තියෙන ඔක්කොම අයින් කරන්න               |
| ok-42-new        | The Kettle, at its new price                      | Kettle එක, අලුත් මිලට                                  |
| get-app          | Get the app file                                  | App file එක දෙන්න                                    |
| ok-app           | The app file, kept for a year                     | App file එක, අවුරුද්දක් තියාගන්න                          |
| ok-app-hit-hit   | The app file: a hit at both tiers                 | App file එක: tiers දෙකේම hit                        |
| get-44           | Get product 44                                    | Product 44 දෙන්න                                     |
| ok-44-origin     | Product 44, from the origin                       | Product 44, origin එකෙන්                             |
| ok-44-miss       | Product 44: fetched from the origin (MISS)        | Product 44: origin එකෙන් ගෙනාවා (MISS)               |
| purge-tag-html   | Purge everything tagged html                      | html tag එක තියෙන ඔක්කොම purge කරන්න                   |
| drop-tag-html    | Drop everything tagged html                       | html tag එක තියෙන ඔක්කොම අයින් කරන්න                     |
| get-app-new      | Get the new app file                              | අලුත් app file එක දෙන්න                                |
| ok-app-new       | The new app file, kept for a year                 | අලුත් app file එක, අවුරුද්දක් තියාගන්න                      |
| get-me           | Get Mia’s account                                 | Mia ගේ account එක දෙන්න                              |
| ok-me            | Mia’s account, private                            | Mia ගේ account එක, private                          |
| get-img          | Get the Kettle’s photo, AVIF or WebP welcome      | Kettle එකේ photo එක දෙන්න, AVIF හෝ WebP හරි           |
| ok-img           | The photo, as AVIF                                | Photo එක, AVIF විදිහට                                 |
| get-utm-a        | The home page, from email link 8121               | Home page එක, email link 8121 එකෙන්                  |
| get-utm-b        | The home page, from email link 8122               | Home page එක, email link 8122 එකෙන්                  |
| get-utm-c        | The home page, from email link 8123               | Home page එක, email link 8123 එකෙන්                  |
| get-utm-d        | The home page, from email link 8124               | Home page එක, email link 8124 එකෙන්                  |
| ok-home-origin   | The home page, from the origin                    | Home page එක, origin එකෙන්                           |
| ok-home-miss     | The home page, fetched again (MISS)               | Home page එක, ආයෙත් ගෙනාවා (MISS)                    |
| ok-home-hit      | The home page, from the edge’s copy (HIT)         | Home page එක, edge එකේ copy එකෙන් (HIT)              |
| purge-all        | Purge everything                                  | ඔක්කොම purge කරන්න                                    |
| drop-all         | Drop everything                                   | ඔක්කොම අයින් කරන්න                                      |
| get-home         | Get the home page                                 | Home page එක දෙන්න                                   |
| unavailable-503  | 503: the origin can’t keep up                     | 503: origin එකට ඉවසගන්න බැහැ                         |
| soft-purge-html  | Soft-purge everything tagged html                 | html tag එක තියෙන ඔක්කොම soft purge කරන්න              |
| mark-stale-html  | Mark everything tagged html as stale              | html tag එක තියෙන ඔක්කොම stale කියලා mark කරන්න         |
| ok-html-stale    | The old page, while a new one is fetched          | අලුත් එකක් ගේනකම් පරණ page එක                           |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge                  | English                  | සිංහල                     |
| ---------------------- | ------------------------ | ------------------------ |
| 503                    | 503 Service Unavailable  | 503 Service Unavailable  |
| miss-asks-origin       | MISS · asks the origin   | MISS · origin එකට යනවා   |
| s-maxage-cdns          | s-maxage=600 for CDNs    | CDN වලට s-maxage=600     |
| stored-600             | stored · 600 s           | තියාගත්තා · 600 s          |
| two-min-later          | 2 min later: asks again  | විනාඩි 2න් ආයෙත් අහනවා       |
| hit-age-120            | HIT · Age: 120           | HIT · Age: 120           |
| served-from-colombo    | served from Colombo      | Colombo එකෙන් ආවා         |
| miss-own-shelf         | MISS · own shelf empty   | MISS · තමන්ගේ shelf හිස්    |
| second-fetch           | 2nd fetch of product 42  | product 42 දෙවෙනි fetch   |
| hit-later-londoners    | HIT for later Londoners  | ඊළඟ London අයට HIT       |
| one-per-edge           | 1 fetch per edge         | edge එකකට fetch එකයි      |
| key-host-path-query    | key: host + path + query | key: host + path + query |
| params-swapped-miss    | params swapped → MISS    | params මාරු → MISS        |
| sorted-query-hit       | sorted query → HIT       | query sort කළා → HIT     |
| cookies-not-in-key     | cookies: not in the key  | cookies key එකේ නැහැ     |
| cdn-cache-control-3600 | CDN-Cache-Control: 3600  | CDN-Cache-Control: 3600  |
| html-1h                | HTML kept 1 h at edge    | HTML edge එකේ පැය 1      |
| browser-checks         | browser checks each time | browser හැම වෙලේම check  |
| set-cookie-cart        | Set-Cookie on /api/cart  | /api/cart Set-Cookie     |
| bypass-not-stored      | BYPASS · not stored      | BYPASS · තියාගන්නේ නැහැ    |
| miss-asks-shield       | MISS → asks the shield   | MISS → shield එකට යනවා   |
| miss-one-fetch         | MISS → 1 origin fetch    | MISS → origin fetch 1යි   |
| stored-for-all         | stored for all edges     | හැම edge එකකටම තියාගත්තා   |
| hit-origin-not-asked   | HIT · origin not asked   | HIT · origin අහන්නේ නැහැ  |
| one-request-two-edges  | 1 request, 2 edges       | edges 2ට request 1යි      |
| price-changed          | price changed → 3700     | මිල වෙනස් → 3700           |
| purge-tag-42           | purge tag: product-42    | purge tag: product-42    |
| dropped-42             | product-42: dropped      | product-42: අයින් කළා      |
| new-price              | new price at once        | අලුත් මිල එකපාරටම           |
| no-purge-versioned     | app.9f2e.js: no purge    | app.9f2e.js: purge නැහැ  |
| x-cache-hit-hit        | x-cache: HIT, HIT        | x-cache: HIT, HIT        |
| cf-miss                | cf-cache-status: MISS    | cf-cache-status: MISS    |
| cache-status-hit       | Cache-Status: CDN; hit   | Cache-Status: CDN; hit   |
| origin-6               | origin gets 6% of reqs   | origin එකට 6% විතරයි       |
| deploy-purge-html      | deploy: purge tag html   | deploy: html tag purge   |
| app-1-year             | app.9f2e.js · 1 year     | app.9f2e.js · අවුරුද්දක්     |
| html-purged-new        | index.html · purged, new | index.html: purge, අලුත්   |
| me-bypass              | /api/me → BYPASS         | /api/me → BYPASS         |
| kettle-format          | kettle: avif or webp     | kettle: avif හෝ webp     |
| utm-8121-miss          | utm_id=8121 → MISS       | utm_id=8121 → MISS       |
| utm-8122-miss          | utm_id=8122 → MISS       | utm_id=8122 → MISS       |
| origin-requests        | origin requests ×{count} | origin requests ×{count} |
| hit-ratio-0            | hit ratio: 0%            | hit ratio: 0%            |
| key-ignores-utm        | key ignores utm\_\*      | utm\_\* key එකේ නැහැ     |
| hit-same-key           | HIT · same key           | HIT · එකම key එක         |
| origin-quiet           | origin quiet again       | origin ආයෙත් සන්සුන්         |
| purge-everything       | purge everything, 12:00  | 12:00ට ඔක්කොම purge       |
| all-dropped            | all dropped · MISS       | ඔක්කොම අයින් · MISS         |
| soft-purge-html        | soft purge: tag html     | soft purge: html tag     |
| stale-served           | stale copy served        | stale copy එක දෙනවා      |
| one-refresh            | 1 refresh for all        | හැමෝටම refresh 1යි        |
| origin-calm            | origin calm              | origin සන්සුන්              |
