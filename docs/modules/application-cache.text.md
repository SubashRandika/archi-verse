# Application Cache module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/application-cache/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [application-cache.md](application-cache.md).

---

## Main path

## Inside your app · ඔයාගේ app එක ඇතුළේ

### 1. The same work, twice · එකම වැඩේ, දෙපාරක්

**Watch:** Kai opens the Kettle’s page. The load balancer takes turns (“to app 1, then app 2”). App server 1 reads product 42 from the database (“reads product 42”, “query: 50 ms”). Mia opens the same page, and App server 2 runs the very same query (“same query again”). Both caches are unused (“not used yet”).

**බලන්න:** Kai Kettle එකේ page එක අරිනවා. Load balancer එක මාරුවෙන් මාරුවට යවනවා (“app 1, ඊට පස්සේ app 2”). App server 1 database එකෙන් product 42 කියවනවා (“product 42 කියවනවා”, “query: 50 ms”). Mia එකම page එක අරිනවා, App server 2 ආයෙත් ඒ query එකම දුවවනවා (“ආයෙත් එකම query එක”). Caches දෙකම පාවිච්චි වෙලා නැහැ (“තාම පාවිච්චි කරලා නැහැ”).

#### Beginner

**In simple words**

In the restaurant kitchen, each cook has their own station. Every time someone orders the Kettle soup, the cook walks all the way to the big storeroom for the same jar of sauce, and walks back. Two orders, two long walks, for the very same jar.

**Like in real life**

Going to the shop for milk every time you want a cup of tea, instead of keeping some in your fridge.

**සරලව කිව්වොත්**

Restaurant එකේ කුස්සියේ, හැම කෝකියෙක්ටම තමන්ගේම station එකක් තියෙනවා. කවුරු හරි Kettle soup එක order කරන හැම පාරම, කෝකියා එකම sauce jar එකට ලොකු storeroom එක වෙනකම්ම ඇවිදන් ගිහින් ආපහු එනවා. Orders දෙකයි, දුර ඇවිදීම් දෙකයි, එකම jar එකට.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Tea එකක් බොන්න ඕනේ හැම පාරම, ගෙදර fridge එකේ කිරි ටිකක් තියාගන්නේ නැතුව, කිරි ගන්න කඩේට යන එක.

#### Advanced

**How it works**

- **An application cache:** keeps results your code has already worked out (database rows, answers from other services, computed values) in the app’s own memory, so the next request can reuse them (general).
- **Not an HTTP cache:** browser, CDN and proxy caches store whole responses, and HTTP headers decide (HTTP Cache-Control, Reverse Proxy Caching). Here your code picks what to store, under which key, and for how long (general).
- **Where it sits:** after the browser cache, the CDN and the proxy have all missed, the request reaches your code. The application cache saves the trip from there to the database (general).
- **Not the old HTML5 “AppCache”:** a browser feature for offline pages. Chrome removed it by default in Chrome 85, and service workers replace it (web.dev; Service Worker Cache).

**Example**

_No cache yet_

```
async function getProduct(id) {
  // a database round trip, every call
  return db.find(id);
}
// Kai: 50 ms · Mia: 50 ms
```

**මෙය වැඩ කරන හැටි**

- **Application cache එකක්:** ඔයාගේ code එක දැනටමත් හදපු results (database rows, වෙන services වලින් ආපු උත්තර, ගණන් හදපු values) app එකේම memory එකේ තියාගන්නවා, ඊළඟ request එකට ඒවා ආයෙත් පාවිච්චි කරන්න (general).
- **HTTP cache එකක් නෙවෙයි:** browser, CDN සහ proxy caches මුළු responses තියාගන්නවා, HTTP headers තීරණය කරනවා (HTTP Cache-Control, Reverse Proxy Caching). මෙතන ඔයාගේ code එක මොනවා තියාගන්නවද, මොන key එක යටතේද, කොච්චර වෙලාවකටද කියලා තෝරනවා (general).
- **ඒක තියෙන තැන:** browser cache එක, CDN එක සහ proxy එක ඔක්කොම miss කළාට පස්සේ request එක ඔයාගේ code එකට එනවා. Application cache එක එතන ඉඳන් database එකට යන ගමන ඉතුරු කරනවා (general).
- **පරණ HTML5 “AppCache” එක නෙවෙයි:** ඒක offline pages වලට තිබ්බ browser feature එකක්. Chrome 85 දී Chrome ඒක default විදිහට අයින් කළා, service workers ඒක වෙනුවට ආවා (web.dev; Service Worker Cache).

**උදාහරණය**

_තාම cache එකක් නැහැ_

```
async function getProduct(id) {
  // a database round trip, every call
  return db.find(id);
}
// Kai: 50 ms · Mia: 50 ms
```

_Words to know:_ Application cache · _Message:_ Read product 42 from the database

---

### 2. Look, then load · බලන්න, ඊට පස්සේ load කරන්න

**Watch:** For now, both shoppers land on App server 1 (“both to app 1 for now”). Kai asks for the Kettle; App server 1 looks in its cache first (“MISS: product:42”), loads it from the database (“1 query”) and keeps a copy (“stored product:42”). Mia asks for the same thing, and the answer comes from memory (“HIT · 0 ms”). The database isn’t asked (“not asked ✓”).

**බලන්න:** දැනට shoppers දෙන්නම App server 1 ට යනවා (“දැනට දෙන්නම app 1 ට”). Kai Kettle එක ඉල්ලනවා; App server 1 මුලින්ම තමන්ගේ cache එක බලනවා (“MISS: product:42”), database එකෙන් ඒක load කරනවා (“query 1යි”), copy එකක් තියාගන්නවා (“product:42 තියාගත්තා”). Mia එකම දේ ඉල්ලනවා, උත්තරය memory එකෙන් එනවා (“HIT · 0 ms”). Database එකෙන් අහන්නේ නැහැ (“ඇහුවේ නැහැ ✓”).

#### Beginner

**In simple words**

Now every cook has a small fridge at their station. Before walking to the storeroom, the cook looks in the fridge. Empty? Walk to the storeroom, bring the jar back, and keep it in the fridge. The next order for the same soup, and the jar is right there.

**Like in real life**

Keeping milk in your fridge at home, so you only go to the shop when it runs out.

**සරලව කිව්වොත්**

දැන් හැම කෝකියෙක්ටම තමන්ගේ station එකේ පොඩි fridge එකක් තියෙනවා. Storeroom එකට ඇවිදින්න කලින්, කෝකියා fridge එක බලනවා. හිස්ද? Storeroom එකට ගිහින් jar එක ගෙනත්, ඒක fridge එකේ තියාගන්නවා. ඊළඟට එකම soup එකට order එකක් ආවම, jar එක එතනමයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගෙදර fridge එකේ කිරි තියාගන්න එක, ඉවර වුණාම විතරක් කඩේට යන්න.

#### Advanced

**How it works**

- **Cache-aside:** also called lazy loading. Look in the cache; on a miss, read from the database, put it in the cache, and return it (Azure, AWS).
- **Tried out:** a Map in front of the simulated 50 ms database gave a MISS in 59 ms, then a HIT in 0 ms, with one database call (tried out).
- **The key:** names one thing, like product:42. Everything that changes the answer belongs in it. Azure’s example uses MyEntity:{id} (Azure; general).
- **Only what’s asked for gets cached:** that keeps the cache small (AWS).

**Example**

_Cache-aside with a Map_

```
const cache = new Map();
async function getProduct(id) {
  const key = `product:${id}`;
  if (cache.has(key)) {
    return cache.get(key); // HIT
  }
  const p = await db.find(id); // MISS
  cache.set(key, p);
  return p;
}
```

**මෙය වැඩ කරන හැටි**

- **Cache-aside:** lazy loading කියලත් කියනවා. Cache එක බලන්න; miss එකක් නම් database එකෙන් කියවලා, cache එකේ දාලා, ඒක දෙන්න (Azure, AWS).
- **Try කරලා බැලුවා:** simulate කරපු 50 ms database එකක් ඉස්සරහ තිබ්බ Map එකක් 59 ms වලින් MISS එකක්, ඊට පස්සේ 0 ms වලින් HIT එකක් දුන්නා, database call එකයි (try කරලා බැලුවා).
- **Key එක:** එක දෙයකට නමක් දෙනවා, product:42 වගේ. උත්තරය වෙනස් කරන හැමදේම ඒකේ තියෙන්න ඕනේ. Azure ගේ example එක MyEntity:{id} පාවිච්චි කරනවා (Azure; general).
- **Cache වෙන්නේ ඉල්ලන දේ විතරයි:** ඒ නිසා cache එක පොඩියට තියෙනවා (AWS).

**උදාහරණය**

_Map එකක් එක්ක cache-aside_

```
const cache = new Map();
async function getProduct(id) {
  const key = `product:${id}`;
  if (cache.has(key)) {
    return cache.get(key); // HIT
  }
  const p = await db.find(id); // MISS
  cache.set(key, p);
  return p;
}
```

_Words to know:_ Cache-aside, Cache key · _Message:_ Product 42, from memory (HIT)

---

### 3. Memoization · Memoization

**Watch:** The page shows the price with tax, worked out by a function (“priceWithTax(100, 0.08)”). Calls with the same numbers reuse the answer (“3 calls, 2 runs”). A call with a new object that looks the same misses (“new {id:42}: MISS”).

**බලන්න:** Page එක tax එකත් එක්ක price එක පෙන්නනවා, ඒක function එකකින් හදනවා (“priceWithTax(100, 0.08)”). එකම ඉලක්කම් එක්ක එන calls උත්තරය ආයෙත් පාවිච්චි කරනවා (“calls 3, runs 2”). එක වගේ පේන අලුත් object එකක් එක්ක එන call එක miss වෙනවා (“අලුත් {id:42}: MISS”).

#### Beginner

**In simple words**

Some work isn’t fetching, it’s thinking. The cook works out how much salt goes in seven bowls, and writes the answer on a sticky note on the fridge door. Next time someone asks “salt for seven bowls?”, the cook just reads the note. It only helps for the very same question.

**Like in real life**

A times-table chart on the classroom wall.

**සරලව කිව්වොත්**

සමහර වැඩ ගෙනෙන එක නෙවෙයි, හිතන එක. Bowls හතකට ලුණු කොච්චර දාන්න ඕනෙද කියලා කෝකියා හොයලා, උත්තරය fridge දොරේ sticky note එකක ලියනවා. ඊළඟ පාර කවුරු හරි “bowls හතකට ලුණු?” කියලා ඇහුවම, කෝකියා note එක කියවනවා විතරයි. ඒක උදව් වෙන්නේ එකම ප්‍රශ්නෙට විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පන්තියේ බිත්තියේ තියෙන ගුණ කිරීමේ වගුව.

#### Advanced

**How it works**

- **Memoization:** caches a function’s result by its arguments (React docs). It’s only safe for pure functions, which give the same result for the same arguments and change nothing else (React docs; general).
- **Tried out:** three calls, two of them with the same arguments, ran the function twice (tried out).
- **An impure function goes wrong:** a memoized tax function that read a global rate kept returning 10800 after the rate changed, instead of 11000 (tried out).
- **Objects as arguments compare by identity:** a Map key { id: 42 } didn’t match a new { id: 42 } (tried out; lru-cache README), and JSON.stringify keys changed with the field order (tried out). Use primitives, like the id.
- **In the UI:** useMemo does the same inside one component, and keeps only the last result (React docs).

**Example**

_A memoized function_

```
const memo = new Map();
function priceWithTax(c, r) {
  const key = `${c}|${r}`;
  if (!memo.has(key)) {
    memo.set(key, c * (1 + r));
  }
  return memo.get(key);
}
```

**මෙය වැඩ කරන හැටි**

- **Memoization:** function එකක result එක ඒකේ arguments වලින් cache කරනවා (React docs). ඒක safe වෙන්නේ pure functions වලට විතරයි, ඒවා එකම arguments වලට එකම result එක දෙනවා, වෙන මුකුත් වෙනස් කරන්නේ නැහැ (React docs; general).
- **Try කරලා බැලුවා:** calls තුනක්, ඒ දෙකක් එකම arguments එක්ක, function එක දෙපාරක් දුවෙව්වා (try කරලා බැලුවා).
- **Impure function එකක් වැරදෙනවා:** global rate එකක් කියවපු memoize කරපු tax function එකක් rate එක වෙනස් වුණාට පස්සෙත් 11000 වෙනුවට 10800 දිගටම දුන්නා (try කරලා බැලුවා).
- **Objects arguments විදිහට identity එකෙන් compare වෙනවා:** Map key එකක් වුණ { id: 42 } අලුත් { id: 42 } එකකට match වුණේ නැහැ (try කරලා බැලුවා; lru-cache README), JSON.stringify keys fields වල පිළිවෙළත් එක්ක වෙනස් වුණා (try කරලා බැලුවා). Id එක වගේ primitives පාවිච්චි කරන්න.
- **UI එකේ:** useMemo එක component එකක් ඇතුළේ මේකමයි කරන්නේ, අන්තිම result එක විතරක් තියාගන්නවා (React docs).

**උදාහරණය**

_Memoize කරපු function එකක්_

```
const memo = new Map();
function priceWithTax(c, r) {
  const key = `${c}|${r}`;
  if (!memo.has(key)) {
    memo.set(key, c * (1 + r));
  }
  return memo.get(key);
}
```

_Words to know:_ Memoization, Pure function · _Message:_ 108, from the memo

---

## Keeping it right · ඒක හරියට තියාගන්න එක

### 4. Lifetimes and limits · Lifetimes සහ limits

**Watch:** App server 1’s cache now has a lifetime and a size limit (“max 1,000 · TTL 5 min”). Lots of different searches arrive (“200,000 searches”); when the cache is full, the entry used least recently goes (“full? least used goes”). App server 2 still uses a plain Map with no limit, and it keeps growing (“no limit: +45 MB”).

**බලන්න:** දැන් App server 1 ගේ cache එකට lifetime එකකුයි size limit එකකුයි තියෙනවා (“max 1,000 · TTL 5 min”). වෙනස් searches ගොඩක් එනවා (“searches 200,000ක්”); cache එක පිරුණාම, අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු entry එක යනවා (“පිරුණා? අඩුම ඉල්ලුම යයි”). App server 2 තාම limit නැති සාමාන්‍ය Map එකක් පාවිච්චි කරනවා, ඒක දිගටම ලොකු වෙනවා (“limit නැහැ: +45 MB”).

#### Beginner

**In simple words**

The little fridge is small. Every jar gets a “use by” sticker, and when the fridge is full, the jar nobody has touched for the longest time goes back to the storeroom. A cook who never throws anything away ends up with a fridge that won’t close.

**Like in real life**

A fridge with “use by” dates, where you clear out whatever you haven’t touched in ages.

**සරලව කිව්වොත්**

පොඩි fridge එක පොඩියි. හැම jar එකකටම “use by” sticker එකක් තියෙනවා, fridge එක පිරුණාම, වැඩිම කාලයක් කවුරුත් අල්ලපු නැති jar එක ආපහු storeroom එකට යනවා. මුකුත් විසි නොකරන කෝකියෙක්ගේ fridge එක අන්තිමට වහන්න බැරි වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“use by” dates තියෙන fridge එකක්, ගොඩක් කල් අල්ලපු නැති දේවල් අයින් කරන.

#### Advanced

**How it works**

- **A lifetime (TTL):** makes each entry expire after a set time. AWS suggests one on every key, which also catches bugs where a key was never deleted (AWS). With ttl: 1000, the entry was gone after 1.1 s (tried out).
- **A size limit, LRU:** when the cache is full, the least recently used entry goes (Azure). With max: 3, setting a, b and c, reading a, then setting d removed b (tried out).
- **A plain Map has no limit:** 200,000 different search keys grew the heap by 45 MB, while an LRU with max: 1000 stayed at 1,000 entries (tried out). lru-cache won’t even start without a limit, and says “At least one of max, maxSize, or ttl is required” (tried out).
- **Pick lifetimes by how old the data may be:** a few seconds for fast-changing data, longer for data that rarely changes (AWS). More in Cache Expiration.

**Example**

_A limit and a lifetime_

```
import { LRUCache } from "lru-cache";
const cache = new LRUCache({
  max: 1000, // entries
  ttl: 5 * 60_000, // 5 minutes
});
```

**මෙය වැඩ කරන හැටි**

- **Lifetime එකක් (TTL):** හැම entry එකක්ම නියම වෙලාවකට පස්සේ expire කරනවා. AWS කියනවා හැම key එකකටම එකක් දාන්න කියලා, ඒකෙන් කවදාවත් delete නොකරපු key එකක bugs අල්ලගන්නත් පුළුවන් (AWS). ttl: 1000 එක්ක, entry එක 1.1 s කින් නැති වුණා (try කරලා බැලුවා).
- **Size limit එකක්, LRU:** cache එක පිරුණාම, අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු entry එක යනවා (Azure). max: 3 එක්ක, a, b, c දාලා, a කියවලා, ඊට පස්සේ d දැම්මම b අයින් වුණා (try කරලා බැලුවා).
- **සාමාන්‍ය Map එකකට limit එකක් නැහැ:** වෙනස් search keys 200,000ක් heap එක 45 MB කින් ලොකු කළා, max: 1000 තියෙන LRU එකක් entries 1,000 ට තිබ්බා (try කරලා බැලුවා). lru-cache limit එකක් නැතුව පටන් ගන්නෙවත් නැහැ, “At least one of max, maxSize, or ttl is required” කියනවා (try කරලා බැලුවා).
- **Data කොච්චර පරණ වෙන්න පුළුවන්ද කියලා බලලා lifetimes තෝරන්න:** ඉක්මනට වෙනස් වෙන data වලට තත්පර කීපයක්, කලාතුරකින් වෙනස් වෙන data වලට වැඩි කාලයක් (AWS). වැඩි විස්තර Cache Expiration එකේ.

**උදාහරණය**

_Limit එකක් සහ lifetime එකක්_

```
import { LRUCache } from "lru-cache";
const cache = new LRUCache({
  max: 1000, // entries
  ttl: 5 * 60_000, // 5 minutes
});
```

_Words to know:_ TTL, LRU eviction · _Message:_ Keep the search results (LRU)

---

### 5. Changing the data · Data වෙනස් කරන එක

**Watch:** The sale starts, and someone sets the Kettle’s price to 80 through App server 1 (“price 100 → 80”). App server 1 writes it to the database first (“price = 80”), then deletes its own copy (“deleted product:42”). Kai’s next look loads the new price (“80 ✓”). Mia’s request goes to App server 2, and its cache still has the old copy (“still 100”, “sees 100”).

**බලන්න:** Sale එක පටන් ගන්නවා, කවුරු හරි App server 1 හරහා Kettle එකේ price එක 80 කරනවා (“price 100 → 80”). App server 1 මුලින්ම ඒක database එකට ලියනවා (“price = 80”), ඊට පස්සේ තමන්ගේ copy එක delete කරනවා (“product:42 delete කළා”). Kai ගේ ඊළඟ බැලීම අලුත් price එක load කරනවා (“80 ✓”). Mia ගේ request එක App server 2 ට යනවා, ඒකේ cache එකේ තාම පරණ copy එක තියෙනවා (“තාමත් 100”, “100 පේනවා”).

#### Beginner

**In simple words**

The recipe changes in the storeroom. The cook who changed it throws the old jar out of their own fridge. But the other cook’s fridge still has the old jar, and nobody told them.

**Like in real life**

You get a new phone number and tell one friend. Everyone else still calls the old one.

**සරලව කිව්වොත්**

Storeroom එකේ recipe එක වෙනස් වෙනවා. ඒක වෙනස් කරපු කෝකියා තමන්ගේ fridge එකෙන් පරණ jar එක එළියට දානවා. ඒත් අනිත් කෝකියාගේ fridge එකේ තාම පරණ jar එක තියෙනවා, කවුරුත් එයාට කිව්වේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාට අලුත් phone number එකක් ලැබිලා, ඔයා ඒක එක යාළුවෙක්ට කියනවා. අනිත් හැමෝම තාම පරණ එකට call කරනවා.

#### Advanced

**How it works**

- **Write, then delete:** update the database first, then delete the cached copy, and the next read loads the new value (Azure). In one process, the price read 100, still 100 with the cache untouched, then 80 after cache.delete (tried out).
- **The order matters:** delete first, and a read in between can put the old value back in the cache (Azure).
- **When unsure, delete:** rather than update, and the next read refills it (AWS). Write-through, which updates the cache on every write, is the other way (AWS).
- **The other server doesn’t know:** its copy stays old until its lifetime ends (the next step). More in Cache Invalidation.

**Example**

_Write, then delete_

```
async function setPrice(id, price) {
  await db.update(id, { price });
  cache.delete(`product:${id}`);
}
```

**මෙය වැඩ කරන හැටි**

- **ලියන්න, ඊට පස්සේ delete කරන්න:** මුලින්ම database එක update කරලා, ඊට පස්සේ cache කරපු copy එක delete කරන්න, ඊළඟ read එක අලුත් value එක load කරනවා (Azure). එක process එකක, price එක 100 කියෙව්වා, cache එක අල්ලන්නේ නැතුව තාමත් 100, cache.delete එකට පස්සේ 80 (try කරලා බැලුවා).
- **පිළිවෙළ වැදගත්:** මුලින් delete කළොත්, අතරමැද read එකකට පරණ value එක ආපහු cache එකට දාන්න පුළුවන් (Azure).
- **විශ්වාස නැත්නම්, delete කරන්න:** update කරනවා වෙනුවට, ඊළඟ read එක ඒක ආපහු පුරවනවා (AWS). හැම write එකකදීම cache එක update කරන write-through අනිත් ක්‍රමය (AWS).
- **අනිත් server එක දන්නේ නැහැ:** ඒකේ copy එක lifetime එක ඉවර වෙනකම් පරණයි (ඊළඟ පියවර). වැඩි විස්තර Cache Invalidation එකේ.

**උදාහරණය**

_ලියන්න, ඊට පස්සේ delete කරන්න_

```
async function setPrice(id, price) {
  await db.update(id, { price });
  cache.delete(`product:${id}`);
}
```

_Words to know:_ Cache invalidation, Write-through · _Message:_ Delete product 42 from the cache

---

### 6. One copy per server · Server එකකට copy එකක්

**Watch:** The two caches disagree (“80, fresh”, “100 until TTL ends”). App server 1 now tells every server about the change (“delete sent to both”), App server 2 drops its copy too (“deleted too ✓”), and Mia sees the new price (“80 ✓”).

**බලන්න:** Caches දෙක එකඟ නැහැ (“80, අලුත්”, “TTL ඉවර වෙනකම් 100”). දැන් App server 1 වෙනස ගැන හැම server එකකටම කියනවා (“දෙකටම delete යැව්වා”), App server 2 ත් තමන්ගේ copy එක අයින් කරනවා (“මේකත් delete කළා ✓”), Mia ට අලුත් price එක පේනවා (“80 ✓”).

#### Beginner

**In simple words**

Two cooks, two fridges. Each fridge fills up on its own, so the storeroom gets twice the walks, and the two fridges can disagree. The fix is a bell that every cook hears when a recipe changes, so every cook throws the old jar away. Or the cooks could share one big fridge, which is the next lesson.

**Like in real life**

A family group chat, so everyone hears about the new phone number at once.

**සරලව කිව්වොත්**

කෝකියෝ දෙන්නයි, fridges දෙකයි. හැම fridge එකක්ම තනියම පිරෙනවා, ඉතින් storeroom එකට ඇවිදීම් දෙගුණයක්, fridges දෙක එකඟ නොවෙන්නත් පුළුවන්. විසඳුම, recipe එකක් වෙනස් වුණාම හැම කෝකියෙක්ටම ඇහෙන සීනුවක්, එතකොට හැම කෝකියෙක්ම පරණ jar එක එළියට දානවා. නැත්නම් කෝකියන්ට එක ලොකු fridge එකක් share කරගන්න පුළුවන්, ඒක ඊළඟ පාඩම.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පවුලේ group chat එකක්, එතකොට අලුත් phone number එක ගැන හැමෝටම එකපාර ඇහෙනවා.

#### Advanced

**How it works**

- **A local cache is private:** each app instance keeps its own copy, and the copies can quickly disagree (Azure). With two processes and a 3 s lifetime, app 1 deleted its copy and showed 80, while app 2 showed 100 until its lifetime ended (tried out).
- **Each server fills its own:** with N servers, every key can miss N times and sit in memory N times, and a deploy or restart starts every cache empty (general).
- **The fixes:** short lifetimes for local copies (Azure), sending the delete to every server, for example over pub/sub (general), or a shared cache (Azure; In-Memory Caching, Distributed Caching). With the delete sent to both processes, both showed the new price (tried out).
- **Two levels are common:** a small local cache in front of a shared one. It’s the fastest, and it still has this problem (general).

**Example**

_Tell every server_

```
// on every app server
bus.on("product-changed", (id) =>
  cache.delete(`product:${id}`),
);
// after a write
bus.publish("product-changed", 42);
```

**මෙය වැඩ කරන හැටි**

- **Local cache එකක් private:** හැම app instance එකක්ම තමන්ගේම copy එකක් තියාගන්නවා, copies ඉක්මනට එකඟ නොවෙන්න පුළුවන් (Azure). Processes දෙකක් සහ 3 s lifetime එකක් එක්ක, app 1 තමන්ගේ copy එක delete කරලා 80 පෙන්නුවා, app 2 lifetime එක ඉවර වෙනකම් 100 පෙන්නුවා (try කරලා බැලුවා).
- **හැම server එකක්ම තමන්ගේ එක පුරවනවා:** servers N ක් එක්ක, හැම key එකක්ම N පාරක් miss වෙන්නත්, memory එකේ N පාරක් තියෙන්නත් පුළුවන්, deploy එකක් හෝ restart එකක් හැම cache එකක්ම හිස් කරලා පටන් ගන්නවා (general).
- **විසඳුම්:** local copies වලට කෙටි lifetimes (Azure), delete එක හැම server එකකටම යවන එක, උදාහරණයක් විදිහට pub/sub හරහා (general), නැත්නම් shared cache එකක් (Azure; In-Memory Caching, Distributed Caching). Delete එක processes දෙකටම යැව්වම, දෙකම අලුත් price එක පෙන්නුවා (try කරලා බැලුවා).
- **Levels දෙකක් සාමාන්‍යයි:** shared එකක් ඉස්සරහින් පොඩි local cache එකක්. ඒක වේගවත්ම එක, ඒත් තාම මේ ප්‍රශ්නය තියෙනවා (general).

**උදාහරණය**

_හැම server එකකටම කියන්න_

```
// on every app server
bus.on("product-changed", (id) =>
  cache.delete(`product:${id}`),
);
// after a write
bus.publish("product-changed", 42);
```

_Words to know:_ Local cache, Shared cache · _Message:_ Product 42 at 100: the old copy (HIT)

---

## Using it well · ඒක හොඳට පාවිච්චි කරන එක

### 7. What not to cache · Cache නොකළ යුතු දේ

**Watch:** Kai’s cart is cached under a key without his name (“key: cart (no user!)”), and Mia gets it (“Kai’s cart ✗”). With the user in the key, each gets their own (“key: cart:kai ✓”, “her own cart ✓”). At checkout, the app reads the real price (“checkout reads here”).

**බලන්න:** Kai ගේ cart එක එයාගේ නම නැති key එකක් යටතේ cache වෙනවා (“key: cart (user නැහැ!)”), Mia ට ඒක ලැබෙනවා (“Kai ගේ cart එක ✗”). Key එකේ user ඉන්නකොට, හැමෝටම තමන්ගේම එක ලැබෙනවා (“key: cart:kai ✓”, “එයාගේම cart එක ✓”). Checkout එකේදී, app එක ඇත්ත price එක කියවනවා (“checkout මෙතනින් කියවයි”).

#### Beginner

**In simple words**

Some things don’t go in the shared jar. Kai’s special order goes in a box with his name on it. And when it’s time to pay, the cook checks the real price list in the storeroom, not the note on the fridge.

**Like in real life**

Lunchboxes with names on them.

**සරලව කිව්වොත්**

සමහර දේවල් share කරන jar එකට යන්නේ නැහැ. Kai ගේ special order එක එයාගේ නම තියෙන පෙට්ටියකට යනවා. සල්ලි ගෙවන වෙලාවට, කෝකියා fridge එකේ note එක නෙවෙයි, storeroom එකේ ඇත්ත price list එක බලනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

නම් ලියපු lunchboxes.

#### Advanced

**How it works**

- **Personal data needs the user in the key:** a cart cached as cart showed Kai’s cart to Mia, and cart:kai fixed it (tried out). Sensitive data may not belong in a cache at all (Azure).
- **Some reads need the real value:** at checkout, use the authoritative price; on other pages a few minutes old is fine (AWS).
- **Check with has, not “is it truthy”:** a missing product (null) checked with if (hit) went to the database on every read, 3 reads and 3 calls; with has() it was once (tried out). Azure’s example decides not to cache null at all. Either way, decide on purpose (Azure).
- **Sometimes it isn’t worth it:** when most requests would miss anyway, or the data changes all the time (Azure, AWS).

**Example**

_One cart per user_

```
// ✗ everyone shares one cart
cache.set("cart", cart);
// ✓ one per user
cache.set(`cart:${userId}`, cart);
```

**මෙය වැඩ කරන හැටි**

- **Personal data වලට key එකේ user ඉන්න ඕනේ:** cart කියලා cache කරපු cart එකක් Kai ගේ cart එක Mia ට පෙන්නුවා, cart:kai ඒක හැදුවා (try කරලා බැලුවා). Sensitive data cache එකක තියෙන්නම ඕනේ නැති වෙන්න පුළුවන් (Azure).
- **සමහර reads වලට ඇත්ත value එක ඕනේ:** checkout එකේදී authoritative price එක පාවිච්චි කරන්න; අනිත් pages වල මිනිත්තු කීපයක් පරණ වුණාට කමක් නැහැ (AWS).
- **Check කරන්න has එකෙන්, “truthy ද” කියලා නෙවෙයි:** if (hit) එකෙන් check කරපු නැති product එකක් (null) හැම read එකකටම database එකට ගියා, reads 3 යි calls 3 යි; has() එක්ක එක පාරයි (try කරලා බැලුවා). Azure ගේ example එක null කොහොමත් cache නොකරන්න තීරණය කරනවා. කොහොම වුණත්, හිතලා තීරණය කරන්න (Azure).
- **සමහර වෙලාවට ඒක වටින්නේ නැහැ:** ගොඩක් requests කොහොමත් miss වෙනවා නම්, නැත්නම් data හැමවෙලේම වෙනස් වෙනවා නම් (Azure, AWS).

**උදාහරණය**

_User කෙනෙක්ට එක cart එකක්_

```
// ✗ everyone shares one cart
cache.set("cart", cart);
// ✓ one per user
cache.set(`cart:${userId}`, cart);
```

_Words to know:_ Negative caching · _Message:_ Keep Kai’s cart under “cart:kai”

---

### 8. Caching for one request · එක request එකකට cache කරන එක

**Watch:** One page render needs product 42 in three places (“3 parts ask for 42”). React’s cache() runs the lookup once for the request (“1 lookup per request”, “1 query”). The next request starts fresh (“new request: fresh”).

**බලන්න:** එක page render එකකට product 42 තැන් තුනක ඕනේ (“කොටස් 3ක් 42 ඉල්ලනවා”). React ගේ cache() request එකට lookup එක එක පාරයි දුවවන්නේ (“request එකට lookup 1යි”, “query 1යි”). ඊළඟ request එක මුල ඉඳන් පටන් ගන්නවා (“අලුත් request: මුල ඉඳන්”).

#### Beginner

**In simple words**

While cooking one order, the cook needs the same sauce for the soup, the bread and the dip. They fetch it once and use it for all three. When the order is done, the bowl is washed, and the next order starts clean.

**Like in real life**

Buying everything for one recipe in a single trip to the shop.

**සරලව කිව්වොත්**

එක order එකක් උයනකොට, කෝකියාට soup එකට, පාන් වලට, dip එකට එකම sauce එක ඕනේ. එයා ඒක එක පාරක් ගෙනත් තුනටම පාවිච්චි කරනවා. Order එක ඉවර වුණාම, bowl එක හෝදනවා, ඊළඟ order එක පිරිසිදුව පටන් ගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක recipe එකකට ඕනේ හැමදේම කඩේට එක පාරක් ගිහින් ගන්න එක.

#### Advanced

**How it works**

- **A request-scoped cache:** lives for one request only, so it can’t go stale between requests and can’t mix up users (DataLoader README; React docs).
- **React’s cache():** made for Server Components. React clears it for each server request (React docs). Three components asking for product 42 in one render ran the lookup once, and once again on the next request (tried out). Called outside a render, it doesn’t cache, so 2 calls made 2 runs (tried out).
- **Its arguments compare with Object.is:** so pass primitives like an id, not a new object each time (React docs).
- **DataLoader:** memoizes .load() for one request, and “does not replace Redis, Memcache, or any other shared application-level cache”. Make a new one for each request, so users never share it (DataLoader README). See Request Deduplication.

**Example**

_React’s cache()_

```
import { cache } from "react";
export const getProduct = cache(
  (id: number) => db.find(id),
);
// 3 components → 1 query
```

**මෙය වැඩ කරන හැටි**

- **Request-scoped cache එකක්:** එක request එකකට විතරක් ජීවත් වෙනවා, ඉතින් requests අතර පරණ වෙන්නත්, users පටලවන්නත් බැහැ (DataLoader README; React docs).
- **React ගේ cache():** Server Components වලට, React ඒක හැම server request එකකටම clear කරනවා (React docs). එක render එකක product 42 ඉල්ලපු components තුනක් lookup එක එක පාරයි දුවෙව්වේ, ඊළඟ request එකේ ආයෙත් එක පාරයි (try කරලා බැලුවා). Render එකකින් පිටත call කළොත් ඒක cache කරන්නේ නැහැ, ඉතින් calls 2 කට runs 2 යි (try කරලා බැලුවා).
- **ඒකේ arguments Object.is එකෙන් compare වෙනවා:** ඉතින් හැම පාරම අලුත් object එකක් නෙවෙයි, id එක වගේ primitives දෙන්න (React docs).
- **DataLoader:** එක request එකකට .load() memoize කරනවා, ඒක “does not replace Redis, Memcache, or any other shared application-level cache”. හැම request එකකටම අලුත් එකක් හදන්න, එතකොට users කවදාවත් ඒක share කරගන්නේ නැහැ (DataLoader README). Request Deduplication බලන්න.

**උදාහරණය**

_React ගේ cache()_

```
import { cache } from "react";
export const getProduct = cache(
  (id: number) => db.find(id),
);
// 3 components → 1 query
```

_Words to know:_ Request-scoped cache · _Message:_ Get product 42 (React cache)

---

## Scenarios

## Scenario: The shared object · Share වෙන object එක

One request changes the object it got from the cache, and every later visitor sees the change.

එක request එකක් cache එකෙන් ලැබුණු object එක වෙනස් කරනවා, පස්සේ එන හැම visitor කෙනෙක්ටම ඒ වෙනස පේනවා.

### 1. One change, everyone sees it · එක වෙනසක්, හැමෝටම පේනවා

**Watch:** Kai is a VIP. App server 1 takes the cached Kettle and lowers the price for him, right on the object it got back (“VIP: price × 0.8”). That changes the copy in the cache (“cached copy now 80”). Mia isn’t a VIP, but she gets 80 too (“80, not 100 ✗”).

**බලන්න:** Kai VIP කෙනෙක්. App server 1 cache කරපු Kettle එක අරන් එයාට price එක අඩු කරනවා, ආපහු ලැබුණු object එකේමයි (“VIP: price × 0.8”). ඒකෙන් cache එකේ තියෙන copy එක වෙනස් වෙනවා (“cache copy එක දැන් 80”). Mia VIP කෙනෙක් නෙවෙයි, ඒත් එයාටත් 80 ලැබෙනවා (“80, 100 නෙවෙයි ✗”).

#### Beginner

**In simple words**

To make Kai’s special soup, the cook pours extra water straight into the jar from the fridge. Now every bowl from that jar is watery, not just Kai’s.

**Like in real life**

Writing your notes in the library’s book instead of your own notebook.

**සරලව කිව්වොත්**

Kai ගේ special soup එක හදන්න, කෝකියා fridge එකේ jar එකටම කෙලින්ම වතුර දානවා. දැන් ඒ jar එකෙන් එන හැම bowl එකක්ම දියාරුයි, Kai ගේ එක විතරක් නෙවෙයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ notebook එකේ නෙවෙයි, library එකේ පොතේ notes ලියන එක.

#### Advanced

**How it works**

- **The cache hands out the same object:** a Map returns a reference, not a copy. One request set price = price \* 0.8 on what it got, and the next reader saw 80 (tried out).
- **It’s hard to find:** because what each user sees depends on who asked first (general).

**Example**

_A change to the cached object_

```
const p = await getProduct(42);
p.price = p.price * 0.8; // Kai only?
// Mia: (await getProduct(42)).price
//   → 80 ✗
```

**මෙය වැඩ කරන හැටි**

- **Cache එක එකම object එක දෙනවා:** Map එකක් දෙන්නේ copy එකක් නෙවෙයි, reference එකක්. එක request එකක් තමන්ට ලැබුණු එකේ price = price \* 0.8 කළා, ඊළඟට කියවපු කෙනාට 80 පෙනුනා (try කරලා බැලුවා).
- **ඒක හොයාගන්න අමාරුයි:** මොකද හැම user කෙනෙක්ටම පේන දේ මුලින්ම ඇහුවේ කවුද කියන එක මත රඳා පවතිනවා (general).

**උදාහරණය**

_Cache කරපු object එකට වෙනසක්_

```
const p = await getProduct(42);
p.price = p.price * 0.8; // Kai only?
// Mia: (await getProduct(42)).price
//   → 80 ✗
```

_Words to know:_ Shared reference · _Message:_ Lower the price, on the cached object

---

### 2. Hand out copies, or freeze · Copies දෙන්න, නැත්නම් freeze කරන්න

**Watch:** The cache now gives each request its own copy (“copy on every read”). Kai gets his VIP price (“VIP: 80”), and Mia gets the real one (“100 ✓”).

**බලන්න:** දැන් cache එක හැම request එකකටම තමන්ගේම copy එකක් දෙනවා (“හැම read එකටම copy”). Kai ට එයාගේ VIP price එක ලැබෙනවා (“VIP: 80”), Mia ට ඇත්ත එක ලැබෙනවා (“100 ✓”).

#### Beginner

**In simple words**

Now the cook pours some into a bowl first, and changes only the bowl. The jar stays just as it was.

**Like in real life**

Photocopying a page of the library book and writing on the copy.

**සරලව කිව්වොත්**

දැන් කෝකියා මුලින්ම ටිකක් bowl එකකට දාලා, bowl එක විතරක් වෙනස් කරනවා. Jar එක තිබ්බ විදිහටම තියෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Library පොතේ පිටුවක් photocopy කරලා copy එකේ ලියන එක.

#### Advanced

**How it works**

- **Copy on read:** structuredClone makes a deep copy (MDN). Kai got 80 and Mia 100 (tried out).
- **Or freeze it:** with Object.freeze, changing a property throws a TypeError in strict mode (MDN; tried out). It’s only one level deep, and tags.push() still worked (tried out).
- **Or never change what you get:** and make a new object instead, like { ...p, price: 80 } (general). Copies cost time and memory for big objects (general).

**Example**

_A copy, or a new object_

```
return structuredClone(
  cache.get(key),
);
// or never mutate:
const vip = { ...p, price: 80 };
```

**මෙය වැඩ කරන හැටි**

- **Read කරනකොට copy කරන්න:** structuredClone deep copy එකක් හදනවා (MDN). Kai ට 80 යි Mia ට 100 යි ලැබුණා (try කරලා බැලුවා).
- **නැත්නම් ඒක freeze කරන්න:** Object.freeze එක්ක, strict mode එකේදී property එකක් වෙනස් කළොත් TypeError එකක් එනවා (MDN; try කරලා බැලුවා). ඒක එක level එකක් විතරයි, tags.push() තාමත් වැඩ කළා (try කරලා බැලුවා).
- **නැත්නම් ලැබෙන දේ කවදාවත් වෙනස් කරන්න එපා:** ඒ වෙනුවට අලුත් object එකක් හදන්න, { ...p, price: 80 } වගේ (general). ලොකු objects වලට copies වලට වෙලාවයි memory යි යනවා (general).

**උදාහරණය**

_Copy එකක්, නැත්නම් අලුත් object එකක්_

```
return structuredClone(
  cache.get(key),
);
// or never mutate:
const vip = { ...p, price: 80 };
```

_Words to know:_ Deep copy · _Message:_ A copy of the cached product

---

## Scenario: Many misses at once · එකපාර misses ගොඩක්

A popular entry expires, and fifty requests run the same query at the same moment.

ජනප්‍රිය entry එකක් expire වෙලා, requests පනහක් එකම මොහොතේ එකම query එක දුවවනවා.

### 1. Fifty loads of the same thing · එකම දේට loads පනහක්

**Watch:** In the middle of the sale, the Kettle’s entry expires, and fifty requests arrive at the same moment. Each one misses (“MISS ×50”), and each one runs the same query (“50 same queries”). The pages come back late (“slow: waited on DB”).

**බලන්න:** Sale එක මැද, Kettle එකේ entry එක expire වෙනවා, requests පනහක් එකම මොහොතේ එනවා. හැම එකක්ම miss වෙනවා (“MISS ×50”), හැම එකක්ම එකම query එක දුවවනවා (“එකම queries 50ක්”). Pages පරක්කු වෙලා එනවා (“හෙමින්: DB එකට හිටියා”).

#### Beginner

**In simple words**

The jar runs out just as fifty orders come in, and the cook sends fifty helpers to the storeroom for the very same jar!

**Like in real life**

Fifty people each phoning for a taxi to the same street at the same moment.

**සරලව කිව්වොත්**

Orders පනහක් එනකොටම jar එක ඉවර වෙනවා, කෝකියා එකම jar එකට storeroom එකට උදව්කාරයෝ පනහක් යවනවා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එකම පාරට එකම මොහොතේ taxi එකකට call කරන මිනිස්සු පනහක්.

#### Advanced

**How it works**

- **A thundering herd:** or dog piling. Many requests miss the same key at once, and each runs the same query (AWS). Lifetimes can cause it when a popular key expires (AWS).
- **Tried out:** with plain cache-aside, 50 requests at once on an empty key made 50 database calls (tried out). Reverse Proxy Caching showed the same thing at the proxy.

**Example**

_An expiry under load_

```
key expires
50 requests → MISS ×50
DB queries  → 50
```

**මෙය වැඩ කරන හැටි**

- **Thundering herd එකක්:** dog piling කියලත් කියනවා. Requests ගොඩක් එකම key එක එකපාර miss කරලා, හැම එකක්ම එකම query එක දුවවනවා (AWS). ජනප්‍රිය key එකක් expire වුණාම lifetimes ඒකට හේතු වෙන්න පුළුවන් (AWS).
- **Try කරලා බැලුවා:** සාමාන්‍ය cache-aside එක්ක, හිස් key එකකට එකපාර requests 50ක් database calls 50ක් කළා (try කරලා බැලුවා). Reverse Proxy Caching එකේ proxy එකේදීත් මේකමයි පෙන්නුවේ.

**උදාහරණය**

_Load එක යටතේ expire වෙන එකක්_

```
key expires
50 requests → MISS ×50
DB queries  → 50
```

_Words to know:_ Thundering herd · _Message:_ Read product 42 from the database

---

### 2. Wait for the same load · එකම load එකට ඉන්න

**Watch:** App server 1 now keeps the load that’s in progress in the cache (“share the pending load”). One query runs (“1 query”), and all fifty get the answer (“1 load, 50 answers”).

**බලන්න:** දැන් App server 1 යමින් තියෙන load එක cache එකේ තියාගන්නවා (“යන load එක share කරනවා”). Query එකක් විතරක් දුවනවා (“query 1යි”), පනහටම උත්තරය ලැබෙනවා (“load 1, උත්තර 50”).

#### Beginner

**In simple words**

Now the first helper goes to the storeroom, and everyone else waits for that helper to come back. One trip, fifty bowls.

**Like in real life**

One person goes out to buy pizza for the whole office.

**සරලව කිව්වොත්**

දැන් පළවෙනි උදව්කාරයා storeroom එකට යනවා, අනිත් හැමෝම එයා ආපහු එනකම් ඉන්නවා. එක ගමනයි, bowls පනහයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

මුළු office එකටම pizza ගන්න එක්කෙනෙක් යන එක.

#### Advanced

**How it works**

- **Cache the promise:** store the pending load under the key, so later callers wait for the same promise. 50 at once made 1 database call (tried out).
- **lru-cache’s fetch() does this for you:** calls for a key already being fetched resolve together (lru-cache docs), and 50 at once made 1 call (tried out).
- **Delete it if it fails:** a rejected promise kept in the cache failed every later call, and deleting it on rejection let the next call load again (tried out).
- **Also spread the lifetimes:** with a little randomness, so popular keys don’t all expire together, and warm the cache before new servers take traffic (AWS). Request Deduplication is the same idea for the browser’s requests.

**Example**

_One load, shared_

```
const loads = new Map();
function load(key: string) {
  let p = loads.get(key);
  if (!p) {
    p = db.find(key);
    p.catch(() => loads.delete(key));
    loads.set(key, p);
  }
  return p;
}
```

**මෙය වැඩ කරන හැටි**

- **Promise එක cache කරන්න:** යමින් තියෙන load එක key එක යටතේ තියාගන්න, එතකොට පස්සේ එන අය එකම promise එකට ඉන්නවා. එකපාර 50ක් database call එකයි කළේ (try කරලා බැලුවා).
- **lru-cache ගේ fetch() ඔයාට මේක කරලා දෙනවා:** දැනටමත් fetch වෙන key එකකට එන calls එකට resolve වෙනවා (lru-cache docs), එකපාර 50ක් call එකයි කළේ (try කරලා බැලුවා).
- **Fail වුණොත් ඒක delete කරන්න:** cache එකේ තිබ්බ reject වුණ promise එකක් පස්සේ එන හැම call එකක්ම fail කළා, reject වුණාම ඒක delete කළාම ඊළඟ call එකට ආයෙත් load කරන්න පුළුවන් වුණා (try කරලා බැලුවා).
- **Lifetimes ත් විසුරුවන්න:** පොඩි randomness එකක් එක්ක, ජනප්‍රිය keys ඔක්කොම එකපාර expire නොවෙන්න, අලුත් servers traffic ගන්න කලින් cache එක පුරවන්න (AWS). Browser එකේ requests වලට ඒ අදහසමයි Request Deduplication.

**උදාහරණය**

_එක load එකක්, share කරලා_

```
const loads = new Map();
function load(key: string) {
  let p = loads.get(key);
  if (!p) {
    p = db.find(key);
    p.catch(() => loads.delete(key));
    loads.set(key, p);
  }
  return p;
}
```

_Words to know:_ Request coalescing · _Message:_ Wait for the load already running

---

## Parts of the scene

### Kai’s browser (kai)

|                   | English                                                                                              | සිංහල                                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                              | Browser                                                                                                       |
| Simple summary    | Kai, ordering the Kettle soup.                                                                       | Kettle soup එක order කරන Kai.                                                                                 |
| Like in real life | Like Kai at the restaurant counter, waiting for soup.                                                | Restaurant counter එකේ soup එකට ඉන්න Kai වගේ.                                                                  |
| What it does      | Orders pages; Later shops as a VIP, with a cart                                                      | Pages order කරනවා; පස්සේ cart එකක් එක්ක VIP කෙනෙක් විදිහට shopping කරනවා                                            |
| Talks to          | Load balancer                                                                                        | Load balancer                                                                                                 |
| Technical summary | A shopper; later a VIP with a cart. Every request it sends has already missed its own browser cache. | Shopper කෙනෙක්; පස්සේ cart එකක් තියෙන VIP කෙනෙක්. ඒක යවන හැම request එකක්ම දැනටමත් තමන්ගේ browser cache එක miss කරලා. |
| How it works      | Its requests reach the load balancer, which picks an app server.                                     | ඒකේ requests load balancer එකට යනවා, ඒක app server එකක් තෝරනවා.                                                |
| Responsibilities  | Send requests to the shop                                                                            | Shop එකට requests යවන්න                                                                                        |
| Inputs            | Answers from the app servers                                                                         | App servers වලින් එන උත්තර                                                                                       |
| Outputs           | Requests, some with a session cookie                                                                 | Requests, සමහර ඒවා session cookie එකක් එක්ක                                                                     |
| Examples          | 80 ✓; VIP: 80                                                                                        | 80 ✓; VIP: 80                                                                                                 |
| Advantages        | Gets answers faster when the app’s cache hits                                                        | App එකේ cache එක hit වුණාම උත්තර ඉක්මනට ලැබෙනවා                                                                  |
| Limitations       | Can’t tell whether an answer came from a cache                                                       | උත්තරයක් cache එකකින් ආවද කියලා කියන්න බැහැ                                                                          |
| Technologies      | Any modern browser                                                                                   |                                                                                                               |

### Mia’s browser (mia)

|                   | English                                                                        | සිංහල                                                                   |
| ----------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| Kind              | Browser                                                                        | Browser                                                                |
| Simple summary    | Mia, ordering the same soup.                                                   | එකම soup එක order කරන Mia.                                             |
| Like in real life | Like the next person in the queue, ordering what everyone orders.              | හැමෝම order කරන දේම order කරන, queue එකේ ඊළඟ කෙනා වගේ.                 |
| What it does      | Orders the same pages                                                          | එකම pages order කරනවා                                                  |
| Talks to          | Load balancer                                                                  | Load balancer                                                          |
| Technical summary | A second shopper, who shows whether data cached for someone else leaks to her. | වෙන කෙනෙක්ට cache කරපු data එයාට ලැබෙනවද කියලා පෙන්නන දෙවෙනි shopper කෙනෙක්. |
| How it works      | Her requests may land on either app server, with either cache.                 | එයාගේ requests ඕනෑම app server එකකට, ඕනෑම cache එකකට යන්න පුළුවන්.         |
| Responsibilities  | Send requests to the shop                                                      | Shop එකට requests යවන්න                                                 |
| Inputs            | Answers from the app servers                                                   | App servers වලින් එන උත්තර                                                |
| Outputs           | Requests                                                                       | Requests                                                               |
| Examples          | sees 100; Kai’s cart ✗                                                         | 100 පේනවා; Kai ගේ cart එක ✗                                            |
| Advantages        | Fast answers from a warm cache                                                 | පිරිච්ච cache එකකින් ඉක්මන් උත්තර                                              |
| Limitations       | Sees whatever the cache holds: old, or someone else’s                          | Cache එකේ තියෙන දේ පේනවා: පරණ එකක් හරි, වෙන කෙනෙක්ගේ එකක් හරි                |
| Technologies      | Any modern browser                                                             |                                                                        |

### Load balancer (lb)

|                   | English                                                                                                                         | සිංහල                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Load balancer                                                                                                                   | Load balancer                                                                                                              |
| Simple summary    | The person at the counter, sending each order to one of the cooks.                                                              | හැම order එකක්ම කෝකියෙක්ට යවන counter එකේ කෙනා.                                                                               |
| Like in real life | Like the counter person who hands orders to the cooks in turn.                                                                  | Orders මාරුවෙන් මාරුවට කෝකියන්ට දෙන counter එකේ කෙනා වගේ.                                                                       |
| What it does      | Takes every order; Hands it to a cook, taking turns                                                                             | හැම order එකක්ම ගන්නවා; මාරුවෙන් මාරුවට කෝකියෙක්ට දෙනවා                                                                           |
| Talks to          | Kai’s browser; Mia’s browser; App server 1; App server 2                                                                        | Kai’s browser; Mia’s browser; App server 1; App server 2                                                                   |
| Technical summary | Spreads requests over the app servers, so two requests for the same thing can land on different servers, with different caches. | App servers අතර requests බෙදනවා, ඉතින් එකම දේට එන requests දෙකක් වෙනස් cache තියෙන වෙනස් servers වලට යන්න පුළුවන්.                   |
| How it works      | It forwards each request to one app server, here in turn (round robin). It doesn’t cache anything itself in this module.        | ඒක හැම request එකක්ම එක app server එකකට යවනවා, මෙතන මාරුවෙන් මාරුවට (round robin). මේ module එකේ ඒක තනියම මුකුත් cache කරන්නේ නැහැ. |
| Responsibilities  | Spread the load; Skip servers that are down                                                                                     | බර බෙදන්න; Down වෙලා තියෙන servers මඟ අරින්න                                                                                   |
| Inputs            | Requests from browsers                                                                                                          | Browsers වලින් එන requests                                                                                                   |
| Outputs           | Requests to the app servers                                                                                                     | App servers වලට requests                                                                                                   |
| Examples          | to app 1, then app 2                                                                                                            | app 1, ඊට පස්සේ app 2                                                                                                       |
| Advantages        | More servers, more capacity                                                                                                     | Servers වැඩි වුණාම, capacity වැඩියි                                                                                            |
| Limitations       | Each server it adds brings another separate cache                                                                               | ඒක එකතු කරන හැම server එකක්ම තව වෙනම cache එකක් ගේනවා                                                                         |
| Technologies      | nginx, HAProxy, AWS Application Load Balancer, Envoy                                                                            |                                                                                                                            |

### App server 1 (app1)

|                   | English                                                                                                                                                             | සිංහල                                                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | App server                                                                                                                                                          | App server                                                                                                                                                             |
| Simple summary    | A cook at their station.                                                                                                                                            | තමන්ගේ station එකේ ඉන්න කෝකියෙක්.                                                                                                                                          |
| Like in real life | Like a cook who checks their own little fridge before walking to the storeroom.                                                                                     | Storeroom එකට යන්න කලින් තමන්ගේ පොඩි fridge එක බලන කෝකියෙක් වගේ.                                                                                                              |
| What it does      | Cooks every order sent to them; Looks in their own fridge first                                                                                                     | තමන්ට එවන හැම order එකක්ම උයනවා; මුලින්ම තමන්ගේ fridge එක බලනවා                                                                                                              |
| Talks to          | App 1 cache; Load balancer; Products DB                                                                                                                             | App 1 cache; Load balancer; Products DB                                                                                                                                |
| Technical summary | The shop’s app. Runs the cache code: look, load, store, and delete on write.                                                                                        | Shop එකේ app එක. Cache code එක දුවවනවා: බලනවා, load කරනවා, තියාගන්නවා, write එකකට පස්සේ delete කරනවා.                                                                      |
| How it works      | For each lookup it checks its in-process cache first. On a miss it reads the database, keeps a copy under a key, and returns it. After a write it deletes the copy. | හැම lookup එකකදීම ඒක මුලින්ම තමන්ගේ in-process cache එක බලනවා. Miss එකක් නම් database එක කියවලා, key එකක් යටතේ copy එකක් තියාගෙන, ඒක දෙනවා. Write එකකට පස්සේ copy එක delete කරනවා. |
| Responsibilities  | Pick the keys and the lifetimes; Delete cached copies after a write; Hand out copies, or data nobody changes                                                        | Keys සහ lifetimes තෝරන්න; Write එකකට පස්සේ cache කරපු copies delete කරන්න; Copies දෙන්න, නැත්නම් කවුරුත් වෙනස් නොකරන data දෙන්න                                                    |
| Inputs            | Requests from the load balancer                                                                                                                                     | Load balancer එකෙන් එන requests                                                                                                                                         |
| Outputs           | Answers; Lookups in its own cache; Queries for what the cache missed                                                                                                | උත්තර; තමන්ගේ cache එකේ lookups; Cache එක miss කරපු දේවල් වලට queries                                                                                                      |
| Examples          | reads product 42; price 100 → 80                                                                                                                                    | product 42 කියවනවා; price 100 → 80                                                                                                                                      |
| Advantages        | Answers from memory, with no trip to the database                                                                                                                   | Database එකට යන්නේ නැතුව memory එකෙන් උත්තර දෙනවා                                                                                                                          |
| Limitations       | Its cache is private: other servers can hold different copies                                                                                                       | ඒකේ cache එක private: අනිත් servers වල වෙනස් copies තියෙන්න පුළුවන්                                                                                                            |
| Technologies      | Node.js, Next.js, Spring, ASP.NET Core, Django                                                                                                                      |                                                                                                                                                                        |

### App 1 cache (cache1)

|                   | English                                                                                                                                                           | සිංහල                                                                                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | In-process cache                                                                                                                                                  | In-process cache                                                                                                                                                 |
| Simple summary    | The cook’s own small fridge.                                                                                                                                      | කෝකියාගේම පොඩි fridge එක.                                                                                                                                          |
| Like in real life | Like a small fridge at a cook’s station: quick to open, but only that cook uses it.                                                                               | කෝකියෙක්ගේ station එකේ තියෙන පොඩි fridge එකක් වගේ: ඉක්මනට අරින්න පුළුවන්, ඒත් ඒක පාවිච්චි කරන්නේ ඒ කෝකියා විතරයි.                                                                   |
| What it does      | Keeps jars close at hand; Throws out old or unused jars                                                                                                           | Jars අතළඟ තියාගන්නවා; පරණ හෝ පාවිච්චි නොකරන jars එළියට දානවා                                                                                                           |
| Talks to          | App server 1                                                                                                                                                      | App server 1                                                                                                                                                     |
| Technical summary | Memory inside App server 1’s process: a Map, or an LRU with a lifetime. Fast, but private to this server.                                                         | App server 1 ගේ process එක ඇතුළේ memory: Map එකක්, නැත්නම් lifetime එකක් තියෙන LRU එකක්. වේගවත්, ඒත් මේ server එකට විතරයි.                                                  |
| How it works      | A key–value store in the app’s memory. Entries leave when their lifetime ends, when the cache is full (least recently used first), or when the code deletes them. | App එකේ memory එකේ තියෙන key–value store එකක්. Entries අයින් වෙන්නේ lifetime එක ඉවර වුණාම, cache එක පිරුණාම (අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු එක මුලින්ම), නැත්නම් code එක delete කළාම. |
| Responsibilities  | Keep values by key; Expire them; Stay within a size limit                                                                                                         | Key එකෙන් values තියාගන්න; ඒවා expire කරන්න; Size limit එක ඇතුළේ ඉන්න                                                                                                  |
| Inputs            | get, set and delete calls from its app server                                                                                                                     | තමන්ගේ app server එකෙන් එන get, set, delete calls                                                                                                                  |
| Outputs           | A cached value, or nothing (a miss)                                                                                                                               | Cache කරපු value එකක්, නැත්නම් මුකුත් නැහැ (miss එකක්)                                                                                                                   |
| Examples          | stored product:42; HIT · 0 ms                                                                                                                                     | product:42 තියාගත්තා; HIT · 0 ms                                                                                                                                   |
| Advantages        | No network hop: an answer in microseconds                                                                                                                         | Network hop එකක් නැහැ: microseconds වලින් උත්තරයක්                                                                                                                    |
| Limitations       | One per server, so copies can disagree; Empty after every deploy or restart; Uses the app’s own memory                                                            | Server එකකට එකයි, ඉතින් copies එකඟ නොවෙන්න පුළුවන්; හැම deploy එකකටම, restart එකකටම පස්සේ හිස්; App එකේම memory පාවිච්චි කරනවා                                                |
| Technologies      | lru-cache (Node), Caffeine (Java), IMemoryCache (.NET), functools.lru_cache (Python)                                                                              |                                                                                                                                                                  |

### App server 2 (app2)

|                   | English                                                                                                                                                             | සිංහල                                                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | App server                                                                                                                                                          | App server                                                                                                                                                             |
| Simple summary    | Another cook, making the same dishes.                                                                                                                               | එකම කෑම හදන තව කෝකියෙක්.                                                                                                                                                 |
| Like in real life | Like a second cook with a fridge of their own, who doesn’t know what’s in the first one.                                                                            | තමන්ගේම fridge එකක් තියෙන, පළවෙනි එකේ මොනවා තියෙනවද කියලා දන්නේ නැති දෙවෙනි කෝකියෙක් වගේ.                                                                                         |
| What it does      | Cooks every order sent to them; Looks in their own fridge first                                                                                                     | තමන්ට එවන හැම order එකක්ම උයනවා; මුලින්ම තමන්ගේ fridge එක බලනවා                                                                                                              |
| Talks to          | App 2 cache; Load balancer; Products DB                                                                                                                             | App 2 cache; Load balancer; Products DB                                                                                                                                |
| Technical summary | A second copy of the app, with its own cache. It doesn’t see App server 1’s cache.                                                                                  | App එකේ දෙවෙනි copy එකක්, තමන්ගේම cache එකක් එක්ක. ඒකට App server 1 ගේ cache එක පේන්නේ නැහැ.                                                                                 |
| How it works      | For each lookup it checks its in-process cache first. On a miss it reads the database, keeps a copy under a key, and returns it. After a write it deletes the copy. | හැම lookup එකකදීම ඒක මුලින්ම තමන්ගේ in-process cache එක බලනවා. Miss එකක් නම් database එක කියවලා, key එකක් යටතේ copy එකක් තියාගෙන, ඒක දෙනවා. Write එකකට පස්සේ copy එක delete කරනවා. |
| Responsibilities  | Pick the keys and the lifetimes; Delete cached copies after a write; Hand out copies, or data nobody changes                                                        | Keys සහ lifetimes තෝරන්න; Write එකකට පස්සේ cache කරපු copies delete කරන්න; Copies දෙන්න, නැත්නම් කවුරුත් වෙනස් නොකරන data දෙන්න                                                    |
| Inputs            | Requests from the load balancer                                                                                                                                     | Load balancer එකෙන් එන requests                                                                                                                                         |
| Outputs           | Answers; Lookups in its own cache; Queries for what the cache missed                                                                                                | උත්තර; තමන්ගේ cache එකේ lookups; Cache එක miss කරපු දේවල් වලට queries                                                                                                      |
| Examples          | same query again                                                                                                                                                    | ආයෙත් එකම query එක                                                                                                                                                      |
| Advantages        | Answers from memory, with no trip to the database                                                                                                                   | Database එකට යන්නේ නැතුව memory එකෙන් උත්තර දෙනවා                                                                                                                          |
| Limitations       | Its cache is private: other servers can hold different copies                                                                                                       | ඒකේ cache එක private: අනිත් servers වල වෙනස් copies තියෙන්න පුළුවන්                                                                                                            |
| Technologies      | Node.js, Next.js, Spring, ASP.NET Core, Django                                                                                                                      |                                                                                                                                                                        |

### App 2 cache (cache2)

|                   | English                                                                                                                                                           | සිංහල                                                                                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | In-process cache                                                                                                                                                  | In-process cache                                                                                                                                                 |
| Simple summary    | The other cook’s fridge.                                                                                                                                          | අනිත් කෝකියාගේ fridge එක.                                                                                                                                           |
| Like in real life | Like a small fridge at a cook’s station: quick to open, but only that cook uses it.                                                                               | කෝකියෙක්ගේ station එකේ තියෙන පොඩි fridge එකක් වගේ: ඉක්මනට අරින්න පුළුවන්, ඒත් ඒක පාවිච්චි කරන්නේ ඒ කෝකියා විතරයි.                                                                   |
| What it does      | Keeps jars close at hand; Throws out old or unused jars                                                                                                           | Jars අතළඟ තියාගන්නවා; පරණ හෝ පාවිච්චි නොකරන jars එළියට දානවා                                                                                                           |
| Talks to          | App server 2                                                                                                                                                      | App server 2                                                                                                                                                     |
| Technical summary | App server 2’s own in-process cache. It fills, expires and goes out of date separately.                                                                           | App server 2 ගේම in-process cache එක. ඒක වෙනම පිරෙනවා, expire වෙනවා, පරණ වෙනවා.                                                                                   |
| How it works      | A key–value store in the app’s memory. Entries leave when their lifetime ends, when the cache is full (least recently used first), or when the code deletes them. | App එකේ memory එකේ තියෙන key–value store එකක්. Entries අයින් වෙන්නේ lifetime එක ඉවර වුණාම, cache එක පිරුණාම (අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු එක මුලින්ම), නැත්නම් code එක delete කළාම. |
| Responsibilities  | Keep values by key; Expire them; Stay within a size limit                                                                                                         | Key එකෙන් values තියාගන්න; ඒවා expire කරන්න; Size limit එක ඇතුළේ ඉන්න                                                                                                  |
| Inputs            | get, set and delete calls from its app server                                                                                                                     | තමන්ගේ app server එකෙන් එන get, set, delete calls                                                                                                                  |
| Outputs           | A cached value, or nothing (a miss)                                                                                                                               | Cache කරපු value එකක්, නැත්නම් මුකුත් නැහැ (miss එකක්)                                                                                                                   |
| Examples          | still 100; no limit: +45 MB                                                                                                                                       | තාමත් 100; limit නැහැ: +45 MB                                                                                                                                     |
| Advantages        | No network hop: an answer in microseconds                                                                                                                         | Network hop එකක් නැහැ: microseconds වලින් උත්තරයක්                                                                                                                    |
| Limitations       | One per server, so copies can disagree; Empty after every deploy or restart; Uses the app’s own memory                                                            | Server එකකට එකයි, ඉතින් copies එකඟ නොවෙන්න පුළුවන්; හැම deploy එකකටම, restart එකකටම පස්සේ හිස්; App එකේම memory පාවිච්චි කරනවා                                                |
| Technologies      | lru-cache (Node), Caffeine (Java), IMemoryCache (.NET), functools.lru_cache (Python)                                                                              |                                                                                                                                                                  |

### Products DB (db)

|                   | English                                                                                                                | සිංහල                                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Kind              | Database                                                                                                               | Database                                                                                               |
| Simple summary    | The big storeroom, a long walk away.                                                                                   | ගොඩක් දුර තියෙන ලොකු storeroom එක.                                                                         |
| Like in real life | Like the storeroom at the back, where everything really is.                                                            | හැමදේම ඇත්තටම තියෙන, පිටිපස්සේ තියෙන storeroom එක වගේ.                                                       |
| What it does      | Keeps the real products and prices                                                                                     | ඇත්ත products සහ prices තියාගන්නවා                                                                        |
| Talks to          | App server 1; App server 2                                                                                             | App server 1; App server 2                                                                             |
| Technical summary | Where the products really live. Every cache hit is a query it doesn’t have to run, and checkout still reads from here. | Products ඇත්තටම ඉන්න තැන. හැම cache hit එකක්ම ඒකට දුවවන්න ඕනේ නැති query එකක්, checkout එක තාමත් මෙතනින් කියවනවා. |
| How it works      | The app servers query it on a cache miss, and write to it on a change.                                                 | App servers cache miss එකකදී ඒකෙන් query කරනවා, වෙනසක් වුණාම ඒකට ලියනවා.                                    |
| Responsibilities  | Store the products; Answer the app’s queries; Take the writes                                                          | Products තියාගන්න; App එකේ queries වලට උත්තර දෙන්න; Writes ගන්න                                             |
| Inputs            | Queries and updates from the app servers                                                                               | App servers වලින් එන queries සහ updates                                                                  |
| Outputs           | Product rows                                                                                                           | Product rows                                                                                           |
| Examples          | query: 50 ms; price = 80                                                                                               | query: 50 ms; price = 80                                                                               |
| Advantages        | Always has the real value                                                                                              | හැමවෙලේම ඇත්ත value එක තියෙනවා                                                                           |
| Limitations       | Gets every miss, including fifty at once                                                                               | හැම miss එකක්ම එනවා, එකපාර පනහක් වුණත්                                                                     |
| Technologies      | PostgreSQL, MySQL                                                                                                      |                                                                                                        |

## Words to know

| Term                 | English                                                                                                     | සිංහල                                                                                                          |
| -------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Application cache    | A cache your own code manages, in the app’s memory, for data it has already loaded or worked out.           | App එකේ memory එකේ, දැනටමත් load කරපු හෝ හදපු data වලට ඔයාගේම code එක manage කරන cache එකක්.                      |
| Cache-aside          | Look in the cache; on a miss, load from the database, keep a copy, and return it. Also called lazy loading. | Cache එක බලන්න; miss එකක් නම් database එකෙන් load කරලා, copy එකක් තියාගෙන, ඒක දෙන්න. Lazy loading කියලත් කියනවා.        |
| Cache key            | The name a value is kept under, like product:42. Everything that changes the answer belongs in it.          | Value එකක් තියාගන්න නම, product:42 වගේ. උත්තරය වෙනස් කරන හැමදේම ඒකේ තියෙන්න ඕනේ.                                     |
| Memoization          | Caching a function’s result by its arguments, so the same call isn’t worked out twice.                      | Function එකක result එක ඒකේ arguments වලින් cache කරන එක, එකම call එක දෙපාරක් හදන්නේ නැති වෙන්න.                     |
| Pure function        | A function that always gives the same result for the same arguments, and changes nothing else.              | එකම arguments වලට හැමවෙලේම එකම result එක දෙන, වෙන මුකුත් වෙනස් නොකරන function එකක්.                                |
| TTL                  | Time to live: how long a cached entry may be used before it expires.                                        | Time to live: cache කරපු entry එකක් expire වෙන්න කලින් කොච්චර වෙලා පාවිච්චි කරන්න පුළුවන්ද කියන එක.                         |
| LRU eviction         | When the cache is full, removing the least recently used entries first.                                     | Cache එක පිරුණාම, අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු entries මුලින්ම අයින් කරන එක.                                               |
| Cache invalidation   | Removing or replacing a cached copy when the real data changes.                                             | ඇත්ත data වෙනස් වුණාම cache කරපු copy එකක් අයින් කරන එක හෝ මාරු කරන එක.                                               |
| Write-through        | Updating the cache in the same step as the database, on every write.                                        | හැම write එකකදීම database එකත් එක්කම එකම පියවරේදී cache එකත් update කරන එක.                                         |
| Local cache          | A cache inside one app instance’s memory. Each instance has its own, and they can disagree.                 | එක app instance එකක memory එක ඇතුළේ තියෙන cache එකක්. හැම instance එකකටම තමන්ගේම එකක් තියෙනවා, ඒවා එකඟ නොවෙන්න පුළුවන්. |
| Shared cache         | One cache that every app instance uses, such as Redis, so they all see the same copy.                       | හැම app instance එකක්ම පාවිච්චි කරන එක cache එකක්, Redis වගේ, ඉතින් හැමෝටම එකම copy එක පේනවා.                        |
| Negative caching     | Caching the answer “not found” too, so a missing item doesn’t send every request to the database.           | “හම්බුණේ නැහැ” කියන උත්තරයත් cache කරන එක, නැති item එකක් නිසා හැම request එකක්ම database එකට යන එක නවත්තන්න.            |
| Request-scoped cache | A cache that lives for one request only, such as React’s cache() or a DataLoader made per request.          | එක request එකකට විතරක් ජීවත් වෙන cache එකක්, React ගේ cache() හෝ request එකකට හදන DataLoader එකක් වගේ.              |
| Shared reference     | Two parts of the code holding the same object, so a change made by one is seen by the other.                | Code එකේ කොටස් දෙකක් එකම object එක අල්ලන් ඉන්න එක, ඉතින් එකක් කරන වෙනසක් අනිත් එකටත් පේනවා.                               |
| Deep copy            | A copy of an object and everything inside it, such as structuredClone() makes.                              | Object එකක සහ ඒක ඇතුළේ තියෙන හැමදේකම copy එකක්, structuredClone() හදනවා වගේ.                                     |
| Thundering herd      | Many requests missing the same key at once, and each running the same query. Also called dog piling.        | Requests ගොඩක් එකපාර එකම key එක miss කරලා, හැම එකක්ම එකම query එක දුවවන එක. Dog piling කියලත් කියනවා.               |
| Request coalescing   | Letting callers who ask for the same key at once share one load, instead of each starting their own.        | එකම key එක එකපාර ඉල්ලන අයට, හැමෝම තමන්ගේම එකක් පටන් ගන්නේ නැතුව, එක load එකක් share කරගන්න දෙන එක.                    |

## Message captions

| Message          | English                                          | සිංහල                                              |
| ---------------- | ------------------------------------------------ | ------------------------------------------------- |
| get-page         | Get the Kettle’s page                            | Kettle එකේ page එක දෙන්න                           |
| read-product     | Read product 42 from the database                | Database එකෙන් product 42 කියවන්න                    |
| product-row      | The Kettle, price 100                            | Kettle එක, price 100                              |
| product-row-80   | The Kettle, price 80                             | Kettle එක, price 80                               |
| ok-page          | The Kettle’s page, at 100                        | Kettle එකේ page එක, 100 ට                         |
| ok-page-80       | The Kettle’s page, at 80                         | Kettle එකේ page එක, 80 ට                          |
| ok-page-100      | The Kettle’s page, at 100                        | Kettle එකේ page එක, 100 ට                         |
| cache-get        | Is product 42 in the cache?                      | Product 42 cache එකේ තියෙනවද?                      |
| cache-miss       | Not in the cache (MISS)                          | Cache එකේ නැහැ (MISS)                             |
| cache-set        | Keep product 42                                  | Product 42 තියාගන්න                                 |
| cache-hit        | Product 42, from memory (HIT)                    | Product 42, memory එකෙන් (HIT)                     |
| memo-lookup      | Is the answer for 100 at 8% noted?               | 100 ට 8% උත්තරය ලියලා තියෙනවද?                       |
| memo-lookup-15   | Is the answer for 100 at 15% noted?              | 100 ට 15% උත්තරය ලියලා තියෙනවද?                      |
| memo-miss        | Not noted: work it out                           | ලියලා නැහැ: හදලා බලන්න                              |
| memo-store       | Note it down: 108                                | ලියලා තියන්න: 108                                    |
| memo-store-15    | Note it down: 115                                | ලියලා තියන්න: 115                                    |
| memo-hit         | 108, from the memo                               | 108, memo එකෙන්                                    |
| memo-object      | Look up with a new object that looks the same    | එක වගේ පේන අලුත් object එකකින් හොයන්න                  |
| get-search       | Search the shop                                  | Shop එකේ search කරන්න                              |
| cache-set-search | Keep the search results (LRU)                    | Search results තියාගන්න (LRU)                       |
| map-set-search   | Keep the search results (a Map with no limit)    | Search results තියාගන්න (limit නැති Map එකක)         |
| patch-price      | Set the Kettle’s price to 80                     | Kettle එකේ price එක 80 කරන්න                       |
| update-price     | Write the new price                              | අලුත් price එක ලියන්න                                 |
| updated          | Price written                                    | Price එක ලිව්වා                                     |
| cache-delete     | Delete product 42 from the cache                 | Product 42 cache එකෙන් delete කරන්න                 |
| ok-updated       | Price changed                                    | Price එක වෙනස් කළා                                 |
| cache-hit-100    | Product 42 at 100: the old copy (HIT)            | 100 ට product 42: පරණ copy එක (HIT)               |
| get-cart         | Get Kai’s cart                                   | Kai ගේ cart එක දෙන්න                               |
| get-cart-mia     | Get Mia’s cart                                   | Mia ගේ cart එක දෙන්න                               |
| set-cart-bad     | Keep the cart under “cart”                       | Cart එක “cart” යටතේ තියාගන්න                        |
| get-cart-bad     | Get “cart”                                       | “cart” දෙන්න                                       |
| cart-kai         | Kai’s cart                                       | Kai ගේ cart එක                                    |
| ok-cart-kai      | Kai’s cart                                       | Kai ගේ cart එක                                    |
| ok-cart-wrong    | Kai’s cart, sent to Mia                          | Kai ගේ cart එක, Mia ට යැව්වා                       |
| set-cart-kai     | Keep Kai’s cart under “cart:kai”                 | Kai ගේ cart එක “cart:kai” යටතේ තියාගන්න             |
| get-cart-mia-key | Get “cart:mia”                                   | “cart:mia” දෙන්න                                   |
| ok-cart-mia      | Mia’s own cart                                   | Mia ගේම cart එක                                   |
| post-checkout    | Check out                                        | Checkout කරන්න                                     |
| read-price       | Read the real price for checkout                 | Checkout එකට ඇත්ත price එක කියවන්න                   |
| price-80         | The price: 80                                    | Price එක: 80                                      |
| ok-checkout      | Order placed                                     | Order එක දැම්මා                                    |
| rcache-call      | Get product 42 (React cache)                     | Product 42 දෙන්න (React cache)                     |
| rcache-hit       | The same result, for this request                | එකම result එක, මේ request එකට                     |
| get-page-vip     | Get the page, as a VIP                           | VIP කෙනෙක් විදිහට page එක දෙන්න                       |
| cache-ref        | The cached object itself, not a copy             | Cache කරපු object එකමයි, copy එකක් නෙවෙයි             |
| mutate           | Lower the price, on the cached object            | Cache කරපු object එකේම price එක අඩු කරන්න            |
| ok-page-vip      | The page at the VIP price, 80                    | VIP price එකට page එක, 80                         |
| cache-hit-80     | Product 42 at 80: changed by Kai’s request (HIT) | 80 ට product 42: Kai ගේ request එක වෙනස් කළා (HIT) |
| cache-copy       | A copy of the cached product                     | Cache කරපු product එකේ copy එකක්                    |
| ok-page-slow     | The page, after waiting for the database         | Database එකට ඉඳලා ආපු page එක                      |
| load-shared      | Wait for the load already running                | දැනටමත් යන load එකට ඉන්න                            |
| load-done        | The load is done: 50 answers                     | Load එක ඉවරයි: උත්තර 50                             |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English                 | සිංහල                    |
| --------------- | ----------------------- | ----------------------- |
| turns           | to app 1, then app 2    | app 1, ඊට පස්සේ app 2    |
| reads-42        | reads product 42        | product 42 කියවනවා       |
| query-50        | query: 50 ms            | query: 50 ms            |
| same-query      | same query again        | ආයෙත් එකම query එක       |
| not-used        | not used yet            | තාම පාවිච්චි කරලා නැහැ     |
| both-app1       | both to app 1 for now   | දැනට දෙන්නම app 1 ට      |
| miss-42         | MISS: product:42        | MISS: product:42        |
| one-query       | 1 query                 | query 1යි                |
| stored-42       | stored product:42       | product:42 තියාගත්තා      |
| hit-0ms         | HIT · 0 ms              | HIT · 0 ms              |
| not-asked       | not asked ✓             | ඇහුවේ නැහැ ✓             |
| ptax            | priceWithTax(100, 0.08) | priceWithTax(100, 0.08) |
| three-two       | 3 calls, 2 runs         | calls 3, runs 2         |
| new-object-miss | new {id:42}: MISS       | අලුත් {id:42}: MISS       |
| max-ttl         | max 1,000 · TTL 5 min   | max 1,000 · TTL 5 min   |
| searches        | 200,000 searches        | searches 200,000ක්       |
| full-least-used | full? least used goes   | පිරුණා? අඩුම ඉල්ලුම යයි       |
| no-limit        | no limit: +45 MB        | limit නැහැ: +45 MB      |
| price-change    | price 100 → 80          | price 100 → 80          |
| price-80        | price = 80              | price = 80              |
| deleted-42      | deleted product:42      | product:42 delete කළා   |
| eighty-ok       | 80 ✓                    | 80 ✓                    |
| still-100       | still 100               | තාමත් 100                |
| sees-100        | sees 100                | 100 පේනවා               |
| eighty-fresh    | 80, fresh               | 80, අලුත්                 |
| until-ttl       | 100 until TTL ends      | TTL ඉවර වෙනකම් 100       |
| delete-both     | delete sent to both     | දෙකටම delete යැව්වා      |
| deleted-too     | deleted too ✓           | මේකත් delete කළා ✓       |
| key-cart-bad    | key: cart (no user!)    | key: cart (user නැහැ!)  |
| kais-cart       | Kai’s cart ✗            | Kai ගේ cart එක ✗        |
| key-cart-kai    | key: cart:kai ✓         | key: cart:kai ✓         |
| own-cart        | her own cart ✓          | එයාගේම cart එක ✓        |
| checkout-db     | checkout reads here     | checkout මෙතනින් කියවයි     |
| three-parts     | 3 parts ask for 42      | කොටස් 3ක් 42 ඉල්ලනවා       |
| one-lookup      | 1 lookup per request    | request එකට lookup 1යි   |
| new-request     | new request: fresh      | අලුත් request: මුල ඉඳන්     |
| vip-x08         | VIP: price × 0.8        | VIP: price × 0.8        |
| cached-now-80   | cached copy now 80      | cache copy එක දැන් 80    |
| eighty-not-100  | 80, not 100 ✗           | 80, 100 නෙවෙයි ✗         |
| copy-read       | copy on every read      | හැම read එකටම copy      |
| vip-80          | VIP: 80                 | VIP: 80                 |
| hundred-ok      | 100 ✓                   | 100 ✓                   |
| miss-count      | MISS ×{count}           | MISS ×{count}           |
| fifty-queries   | 50 same queries         | එකම queries 50ක්         |
| slow-db         | slow: waited on DB      | හෙමින්: DB එකට හිටියා       |
| share-pending   | share the pending load  | යන load එක share කරනවා  |
| one-load-fifty  | 1 load, 50 answers      | load 1, උත්තර 50         |
