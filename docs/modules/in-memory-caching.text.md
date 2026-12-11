# In-Memory Caching module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/in-memory-caching/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [in-memory-caching.md](in-memory-caching.md).

---

## Main path

## One fridge for everyone · හැමෝටම එක fridge එකක්

### 1. A fridge everyone shares · හැමෝම share කරන fridge එකක්

**Watch:** The load balancer takes turns (“to app 1, then app 2”). Both app servers now connect to the same cache (“uses the shared cache”, “the same cache”), which holds one copy of everything (“one copy for everyone”). The database still holds the real data (“still the real data”).

**බලන්න:** Load balancer එක මාරුවෙන් මාරුවට යවනවා (“app 1, ඊට පස්සේ app 2”). App servers දෙකම දැන් එකම cache එකට connect වෙනවා (“shared cache පාවිච්චි”, “එකම cache එක”), ඒකේ හැමදේකම තියෙන්නේ එක copy එකයි (“හැමෝටම එක copy එකයි”). ඇත්ත data තාමත් database එකේ (“ඇත්ත data තාම මෙතන”).

#### Beginner

**In simple words**

Remember the cooks’ small fridges? Each cook kept their own jar of sauce, and after the recipe changed, the jars didn’t match. Now the restaurant builds one big walk-in fridge, just off the kitchen. Every cook uses the same one. There’s only one jar of each sauce, so there’s only one jar to keep right.

**Like in real life**

One shared fridge in the office kitchen, instead of a mini fridge under every desk.

**සරලව කිව්වොත්**

කෝකියන්ගේ පොඩි fridges මතකද? හැම කෝකියෙක්ම තමන්ගේම sauce jar එකක් තියාගත්තා, recipe එක වෙනස් වුණාම jars එකඟ වුණේ නැහැ. දැන් restaurant එක කුස්සියට ළඟින්ම එක ලොකු walk-in fridge එකක් හදනවා. හැම කෝකියෙක්ම පාවිච්චි කරන්නේ ඒකමයි. හැම sauce එකකම තියෙන්නේ jar එකයි, ඉතින් හරියට තියාගන්න ඕනෙත් jar එකයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම desk එකක් යටම mini fridge එකක් වෙනුවට, office kitchen එකේ හැමෝම share කරන එක fridge එකක්.

#### Advanced

**How it works**

- **An in-memory store:** keeps data in RAM on its own server, and every app server reaches it over the network. Redis and Memcached are the best known (Azure; Memcached docs).
- **Shared caching:** gives every app instance the same view of the cached data. That fixes the “copies disagree” problem from Application Cache step 6 (Azure).
- **It costs two things:** it’s slower than memory inside your own process, because it’s no longer local, and it’s one more service to run (Azure).
- **It lives in memory, not on disk:** fast, but if the server goes down, the data can be gone (Memcached docs). That’s step 8.

**Example**

_One client, one address_

```
import { createClient } from "redis";
// both app servers, one address
const cache = await createClient({
  url: "redis://cache:6379",
})
  .on("error", (e) => log.warn(e))
  .connect();
```

**මෙය වැඩ කරන හැටි**

- **In-memory store එකක්:** තමන්ගේම server එකක RAM එකේ data තියාගන්නවා, හැම app server එකක්ම network එක හරහා ඒකට යනවා. ගොඩක් ප්‍රසිද්ධ ඒවා Redis සහ Memcached (Azure; Memcached docs).
- **Shared caching:** හැම app instance එකකටම cache කරපු data ගැන එකම view එක දෙනවා. Application Cache step 6 එකේ “copies එකඟ නැහැ” ප්‍රශ්නෙ ඒකෙන් විසඳෙනවා (Azure).
- **ඒකට දේවල් දෙකක් වැය වෙනවා:** ඔයාගේම process එක ඇතුළේ memory එකට වඩා හෙමින්, මොකද ඒක තවදුරටත් local නෙවෙයි. ඒ වගේම run කරන්න තව service එකක් (Azure).
- **ඒක ඉන්නේ memory එකේ, disk එකේ නෙවෙයි:** වේගවත්, ඒත් server එක down වුණොත් data නැති වෙන්න පුළුවන් (Memcached docs). ඒක step 8.

**උදාහරණය**

_එක client එකක්, එක address එකක්_

```
import { createClient } from "redis";
// both app servers, one address
const cache = await createClient({
  url: "redis://cache:6379",
})
  .on("error", (e) => log.warn(e))
  .connect();
```

_Words to know:_ In-memory store, Shared cache · _Message:_ Is product 42 in the shared cache?

---

### 2. Look, then load, over the wire · බලන්න, ඊට පස්සේ load කරන්න, network එක හරහා

**Watch:** Kai’s request lands on App server 1. It asks the shared cache first (“MISS: product:42”), reads the database (“1 query · 50 ms”), and stores the answer for five minutes (“SET … EX 300”). Mia’s request lands on App server 2, and it’s already there (“HIT from app 1’s load”). The database isn’t asked again (“not asked ✓”).

**බලන්න:** Kai ගේ request එක App server 1 ට යනවා. ඒක මුලින්ම shared cache එකෙන් අහනවා (“MISS: product:42”), database එක කියවනවා (“query 1යි · 50 ms”), උත්තරය විනාඩි පහකට තියාගන්නවා (“SET … EX 300”). Mia ගේ request එක App server 2 ට යනවා, ඒක දැනටමත් එතන (“app 1 load කළ එක HIT”). Database එකෙන් ආයෙ අහන්නේ නැහැ (“ඇහුවේ නැහැ ✓”).

#### Beginner

**In simple words**

The first cook who needs the Kettle sauce checks the walk-in fridge: none there. They fetch it from the storeroom, and put a jar in the walk-in. When the second cook needs the same sauce, it’s already waiting, even though that cook never went to the storeroom.

**Like in real life**

One flatmate buys milk and puts it in the shared fridge, and everyone in the flat can use it.

**සරලව කිව්වොත්**

Kettle sauce එක ඕනේ වෙන පළවෙනි කෝකියා walk-in fridge එක බලනවා: නැහැ. Storeroom එකෙන් ඒක අරන් ඇවිත්, jar එකක් walk-in එකේ තියනවා. දෙවෙනි කෝකියාටත් එකම sauce එක ඕනේ වුණාම, ඒක දැනටමත් එතන, ඒ කෝකියා storeroom එකට ගියේම නැති වුණත්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක room-mate කෙනෙක් කිරි අරන් shared fridge එකේ තියනවා, ගෙදර හැමෝටම ඒක පාවිච්චි කරන්න පුළුවන්.

#### Advanced

**How it works**

- **The same cache-aside as before:** look in the cache; on a miss, read the database, store it with a lifetime, and return it (Azure). GET returns nothing (null in node-redis) when the key doesn’t exist (Redis docs; node-redis docs).
- **The win:** one server’s load serves every server. Kai’s load on App server 1 is a hit for Mia on App server 2 (general).
- **SET key value EX 300:** stores it for five minutes (Redis docs). A plain SET with no EX throws away the key’s old lifetime, so the key would never expire (Redis docs).
- **The key is the same idea as before:** product:42, with everything that changes the answer in it (Application Cache step 2).

**Example**

_Cache-aside with Redis_

```
async function getProduct(id) {
  const key = `product:${id}`;
  const hit = await cache.get(key);
  if (hit !== null) {
    return JSON.parse(hit); // HIT
  }
  const p = await db.find(id); // MISS
  const json = JSON.stringify(p);
  await cache.set(key, json, {
    expiration: {
      type: "EX",
      value: 300,
    },
  });
  return p;
}
```

**මෙය වැඩ කරන හැටි**

- **කලින් තිබ්බ cache-aside එකමයි:** cache එක බලන්න; miss එකක් නම් database එක කියවලා, lifetime එකක් එක්ක තියලා, ඒක දෙන්න (Azure). Key එක නැත්නම් GET මුකුත් දෙන්නේ නැහැ (node-redis වල null) (Redis docs; node-redis docs).
- **ලැබෙන වාසිය:** එක server එකක load එක හැම server එකකටම සේවය කරනවා. App server 1 එකේ Kai ගේ load එක App server 2 එකේ Mia ට hit එකක් (general).
- **SET key value EX 300:** ඒක විනාඩි පහකට තියනවා (Redis docs). EX නැති සාමාන්‍ය SET එකක් key එකේ පරණ lifetime එක අයින් කරනවා, ඉතින් key එක කවදාවත් expire වෙන්නේ නැහැ (Redis docs).
- **Key එකත් කලින් අදහසමයි:** product:42, උත්තරය වෙනස් කරන හැමදේම ඒකේ තියෙනවා (Application Cache step 2).

**උදාහරණය**

_Redis එක්ක cache-aside_

```
async function getProduct(id) {
  const key = `product:${id}`;
  const hit = await cache.get(key);
  if (hit !== null) {
    return JSON.parse(hit); // HIT
  }
  const p = await db.find(id); // MISS
  const json = JSON.stringify(p);
  await cache.set(key, json, {
    expiration: {
      type: "EX",
      value: 300,
    },
  });
  return p;
}
```

_Words to know:_ Cache-aside, TTL · _Message:_ Keep product 42 for five minutes

---

### 3. Strings in, strings out · Strings ඇතුළට, strings එළියට

**Watch:** App server 1 turns the Kettle into text before storing it (“JSON.stringify(p)”). The cache keeps only bytes (“bytes, not objects”). App server 2 reads it back, and the date has become text (“updatedAt is a string”).

**බලන්න:** App server 1 Kettle එක තියන්න කලින් text වලට හරවනවා (“JSON.stringify(p)”). Cache එක තියාගන්නේ bytes විතරයි (“objects නෙවෙයි, bytes”). App server 2 ඒක ආපහු කියවනවා, date එක text වෙලා (“updatedAt දැන් string”).

#### Beginner

**In simple words**

The walk-in fridge only takes closed boxes with a label on top. You can’t put a bowl of soup in as it is. You pour it into a box first, and pour it back out when you need it. A few things don’t come out quite the same: the cook’s kitchen timer comes back as a note that says the time, not a timer that ticks.

**Like in real life**

Packing your lunch into a lunch box in the morning, and unpacking it at lunchtime.

**සරලව කිව්වොත්**

Walk-in fridge එක ගන්නේ උඩින් label එකක් ගහපු වහපු boxes විතරයි. Soup bowl එකක් තියෙන විදිහටම ඇතුළට දාන්න බැහැ. මුලින් box එකකට වක්කරලා, ඕනේ වුණාම ආපහු වක්කරගන්නවා. සමහර දේවල් ආපහු එන්නේ එහෙමම නෙවෙයි: කෝකියාගේ kitchen timer එක ආපහු එන්නේ වෙලාව ලියපු note එකක් විදිහට, වැඩ කරන timer එකක් විදිහට නෙවෙයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

උදේට lunch box එකට කෑම දාලා, දවල්ට ආපහු අරින එක.

#### Advanced

**How it works**

- **The cache stores bytes:** a Redis string is “a sequence of bytes” (Redis docs). Memcached doesn’t understand data structures, so “you must upload data that is pre-serialized” (Memcached docs).
- **Serialize going in, parse coming out:** JSON is easy to read and works everywhere; MessagePack is smaller and quicker to process (Azure).
- **JSON changes some types:** a Date comes back as a string, and Map, Set, undefined and functions don’t survive the trip (general). Turn them back on the way out.
- **Keep values small:** Memcached’s item limit is 1 MB by default (Memcached docs), and every byte travels over the network on every read (general).

**Example**

_A date comes back as text_

```
const json = await cache.get(key);
const p = JSON.parse(json);
p.updatedAt instanceof Date; // false
p.updatedAt = new Date(p.updatedAt);
```

**මෙය වැඩ කරන හැටි**

- **Cache එක තියාගන්නේ bytes:** Redis string එකක් කියන්නේ “a sequence of bytes” (Redis docs). Memcached data structures තේරුම් ගන්නේ නැහැ, ඉතින් “you must upload data that is pre-serialized” (Memcached docs).
- **යනකොට serialize කරන්න, එනකොට parse කරන්න:** JSON කියවන්න ලේසියි, හැමතැනම වැඩ කරනවා; MessagePack පොඩියි, process කරන්න ඉක්මනයි (Azure).
- **JSON සමහර types වෙනස් කරනවා:** Date එකක් ආපහු එන්නේ string එකක් විදිහට, Map, Set, undefined සහ functions ගමනෙන් බේරෙන්නේ නැහැ (general). එළියට ගන්නකොට ඒවා ආපහු හරවන්න.
- **Values පොඩියට තියන්න:** Memcached ගේ item limit එක default විදිහට 1 MB (Memcached docs), හැම read එකකදීම හැම byte එකක්ම network එක හරහා යනවා (general).

**උදාහරණය**

_Date එකක් text විදිහට එනවා_

```
const json = await cache.get(key);
const p = JSON.parse(json);
p.updatedAt instanceof Date; // false
p.updatedAt = new Date(p.updatedAt);
```

_Words to know:_ Serialization · _Message:_ Product 42 as JSON text: the date is a string now

---

## Fast, but not free · වේගවත්, ඒත් නොමිලේ නෙවෙයි

### 4. Memory is fast, the trip isn’t · Memory වේගවත්, ගමන එහෙම නෙවෙයි

**Watch:** App server 1 compares three places (“in-process: ~0 ms”, “~0.2 ms a trip”, “about 50 ms”). Then the page needs three products. Asked one by one, that’s three trips (“3 keys, 3 trips”). Asked together, it’s one (“MGET: 1 trip”).

**බලන්න:** App server 1 තැන් තුනක් සසඳනවා (“in-process: ~0 ms”, “trip එකකට ~0.2 ms”, “50 ms විතර”). ඊට පස්සේ page එකට products තුනක් ඕනේ. එකින් එක ඇහුවොත් trips තුනයි (“keys 3, trips 3”). එකට ඇහුවොත් එකයි (“MGET: trip 1යි”).

#### Beginner

**In simple words**

The walk-in fridge is much closer than the storeroom, but it’s still a few steps away. A cook who walks to the walk-in for the cheese, then again for the butter, then again for the milk, wastes three walks. It’s better to take a list and bring everything back in one go.

**Like in real life**

Writing a shopping list, instead of going to the shop three times in one afternoon.

**සරලව කිව්වොත්**

Walk-in fridge එක storeroom එකට වඩා ගොඩක් ළඟයි, ඒත් තාමත් අඩි කීපයක් දුර. Cheese ගන්න walk-in එකට ගිහින්, ආයෙත් butter ගන්න, ආයෙත් කිරි ගන්න යන කෝකියා ගමන් තුනක් නාස්ති කරනවා. List එකක් අරන් ගිහින් ඔක්කොම එක පාරින් ගේන එක හොඳයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක හවසක කඩේට තුන් පාරක් යනවා වෙනුවට shopping list එකක් ලියන එක.

#### Advanced

**How it works**

- **Redis itself is quick:** its processing time is usually sub-microsecond. The network is the slow part: about 200 µs on a 1 Gbit/s network, and as low as 30 µs over a Unix socket (Redis docs).
- **Compared with the rest:** it’s far faster than a 50 ms database query (illustrative), but far slower than reading a Map inside your own process (general).
- **Trips add up:** each command waits for its reply. With a 250 ms round trip, a client sending one command at a time manages only four a second, however fast the server is (Redis docs).
- **Batch them:** MGET reads many keys in one command, and pipelining sends several commands without waiting for each reply (Redis docs). node-redis pipelines commands made in the same tick, so start them together with Promise.all (node-redis docs).
- **Two levels:** a small local cache in each app, checked before the shared one (Azure). Its copies can disagree again, as in Application Cache step 6 (general).

**Example**

_Three trips, or one_

```
// 3 round trips
for (const k of keys) {
  await cache.get(k);
}
// 1 round trip
const ps = await cache.mGet(keys);
```

**මෙය වැඩ කරන හැටි**

- **Redis තනියම ඉක්මනයි:** ඒකේ processing time එක සාමාන්‍යයෙන් microsecond එකකටත් අඩුයි. හෙමින් කොටස network එක: 1 Gbit/s network එකක 200 µs විතර, Unix socket එකක් හරහා 30 µs තරම් අඩුයි (Redis docs).
- **අනිත් ඒවා එක්ක සසඳනකොට:** 50 ms database query එකකට වඩා ගොඩක් වේගවත් (illustrative), ඒත් ඔයාගේම process එක ඇතුළේ Map එකක් කියවනවාට වඩා ගොඩක් හෙමින් (general).
- **Trips එකතු වෙනවා:** හැම command එකක්ම ඒකේ reply එකට බලන් ඉන්නවා. 250 ms round trip එකක් එක්ක, එක පාරට එක command එකක් යවන client එකකට තත්පරේට හතරයි, server එක කොච්චර වේගවත් වුණත් (Redis docs).
- **ඒවා batch කරන්න:** MGET එක command එකකින් keys ගොඩක් කියවනවා, pipelining එක එක reply එකට බලන් නොඉඳ commands කීපයක් යවනවා (Redis docs). node-redis එකම tick එකේ හදන commands pipeline කරනවා, ඉතින් ඒවා Promise.all එක්ක එකට පටන් ගන්න (node-redis docs).
- **Levels දෙකක්:** හැම app එකකම පොඩි local cache එකක්, shared එකට කලින් බලන (Azure). ඒකේ copies ආයෙත් එකඟ නොවෙන්න පුළුවන්, Application Cache step 6 වගේ (general).

**උදාහරණය**

_Trips තුනක්, නැත්නම් එකක්_

```
// 3 round trips
for (const k of keys) {
  await cache.get(k);
}
// 1 round trip
const ps = await cache.mGet(keys);
```

_Words to know:_ Round trip, Pipelining · _Message:_ Get products 42, 43 and 44 in one command

---

### 5. One write, one delete · එක write එකක්, එක delete එකක්

**Watch:** The sale starts. Someone sets the Kettle’s price through App server 1 (“price 100 → 80”). App server 1 writes the database first (“price = 80”), then deletes the one cached copy (“DEL product:42”). Mia’s next request lands on App server 2, which misses and loads the new price (“MISS → loads 80”, “80 ✓”).

**බලන්න:** Sale එක පටන් ගන්නවා. කවුරු හරි App server 1 හරහා Kettle එකේ price එක වෙනස් කරනවා (“price 100 → 80”). App server 1 මුලින්ම database එකට ලියනවා (“price = 80”), ඊට පස්සේ cache කරපු එකම copy එක delete කරනවා (“DEL product:42”). Mia ගේ ඊළඟ request එක App server 2 ට යනවා, ඒක miss වෙලා අලුත් price එක load කරනවා (“MISS → 80 load කරනවා”, “80 ✓”).

#### Beginner

**In simple words**

The recipe changes. The cook writes the new recipe in the big book in the storeroom first, then throws away the jar in the walk-in fridge. There’s only one walk-in, so there’s only one jar to throw away. The next cook who needs the sauce makes a fresh jar from the new recipe.

**Like in real life**

When the bus times change, there’s one board at the bus stop to update, not a copy in everyone’s pocket.

**සරලව කිව්වොත්**

Recipe එක වෙනස් වෙනවා. කෝකියා මුලින්ම storeroom එකේ ලොකු පොතේ අලුත් recipe එක ලියනවා, ඊට පස්සේ walk-in fridge එකේ jar එක විසි කරනවා. තියෙන්නේ එක walk-in එකයි, ඉතින් විසි කරන්න තියෙන්නෙත් jar එකයි. Sauce එක ඕනේ වෙන ඊළඟ කෝකියා අලුත් recipe එකෙන් අලුත් jar එකක් හදනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bus වෙලාවල් වෙනස් වුණාම, update කරන්න තියෙන්නේ bus stop එකේ එක board එකයි, හැමෝගෙම සාක්කුවේ copy එකක් නෙවෙයි.

#### Advanced

**How it works**

- **Write, then delete:** update the database, then DEL the key, and the next read loads the new value (Azure).
- **One delete reaches every server:** there’s only one copy to delete. In Application Cache step 6, every server had to be told (general).
- **Keep the lifetime anyway:** if a delete is ever missed, the old value still ends when its lifetime does (AWS).
- The details are in Cache Invalidation.

**Example**

_Write, then delete_

```
async function setPrice(id, price) {
  await db.update(id, { price });
  await cache.del(`product:${id}`);
}
// app 1 and app 2: both see 80
```

**මෙය වැඩ කරන හැටි**

- **Write කරන්න, ඊට පස්සේ delete කරන්න:** database එක update කරලා key එක DEL කරන්න, ඊළඟ read එක අලුත් value එක load කරනවා (Azure).
- **එක delete එකක් හැම server එකකටම යනවා:** මොකද තියෙන්නේ එක copy එකයි. Application Cache step 6 එකේ හැම server එකකටම කියන්න වුණා (general).
- **Lifetime එකත් තියාගන්න:** කවදා හරි delete එකක් මඟ ඇරුණොත්, පරණ value එක ඒකේ lifetime එකත් එක්ක ඉවර වෙනවා (AWS).
- විස්තර තියෙන්නේ Cache Invalidation එකේ.

**උදාහරණය**

_Write කරන්න, ඊට පස්සේ delete කරන්න_

```
async function setPrice(id, price) {
  await db.update(id, { price });
  await cache.del(`product:${id}`);
}
// app 1 and app 2: both see 80
```

_Words to know:_ Cache invalidation · _Message:_ Delete product 42 from the shared cache

---

### 6. When memory is full · Memory පිරුණාම

**Watch:** Lots of different searches arrive (“200,000 searches”). The cache now has a size limit (“maxmemory 100mb”). When it fills up, the key used least recently goes (“allkeys-lru: old keys go”). A search that was removed is just loaded again (“gone? load it again”).

**බලන්න:** වෙනස් searches ගොඩක් එනවා (“searches 200,000”). Cache එකට දැන් size limit එකක් තියෙනවා (“maxmemory 100mb”). පිරුණාම, අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු key එක යනවා (“allkeys-lru: අයින් වෙනවා”). අයින් වුණ search එකක් ආයෙත් load කරනවා විතරයි (“ගියාද? ආයෙත් load”).

#### Beginner

**In simple words**

The walk-in fridge is big, but it isn’t endless. You tell it how much it may hold. When it’s full, it throws out the box nobody has opened for the longest time, to make room for the new one. Anything it throws out is still in the storeroom.

**Like in real life**

A library that moves the books nobody borrows to the basement when the shelves are full.

**සරලව කිව්වොත්**

Walk-in fridge එක ලොකුයි, ඒත් අනන්ත නෙවෙයි. ඒකට කොච්චර තියාගන්න පුළුවන්ද කියලා ඔයා කියනවා. පිරුණාම, අලුත් එකට ඉඩ හදන්න, වැඩිම කාලයක් කවුරුත් ඇරපු නැති box එක එළියට දානවා. එළියට දාන ඕනෑම දෙයක් තාමත් storeroom එකේ තියෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Shelves පිරුණාම කවුරුත් ගන්නේ නැති පොත් basement එකට යවන library එකක්.

#### Advanced

**How it works**

- **maxmemory:** sets the limit, like maxmemory 100mb. Zero means no limit, which is the default on 64-bit systems (Redis docs).
- **maxmemory-policy:** chooses what goes when it’s full. allkeys-lru removes the least recently used keys, and is “a good default option”; allkeys-lfu removes the least often used (Redis docs).
- **The volatile-\* policies:** only remove keys that have a lifetime, and act like noeviction if none do (Redis docs).
- **The default is noeviction:** nothing is removed. Commands that need more memory, like SET, return an error, while reads like GET still work (redis.conf; Redis docs). That’s the first scenario.
- **The LRU is approximate:** Redis checks a sample of keys (maxmemory-samples 5) and removes the best match among them (Redis docs). Memcached is an LRU cache by default, and “forgetting is a feature” (Memcached docs).

**Example**

_A limit and a policy_

```
# redis.conf
maxmemory 100mb
maxmemory-policy allkeys-lru
```

**මෙය වැඩ කරන හැටි**

- **maxmemory:** limit එක දානවා, maxmemory 100mb වගේ. බිංදුව කියන්නේ limit එකක් නැහැ, 64-bit systems වල default එක ඒකයි (Redis docs).
- **maxmemory-policy:** පිරුණාම මොකක්ද යන්නේ කියලා තෝරනවා. allkeys-lru අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු keys අයින් කරනවා, ඒක “a good default option”; allkeys-lfu අඩුවෙන්ම පාවිච්චි කරපු ඒවා අයින් කරනවා (Redis docs).
- **volatile-\* policies:** lifetime එකක් තියෙන keys විතරයි අයින් කරන්නේ, එහෙම එකක්වත් නැත්නම් noeviction වගේ වැඩ කරනවා (Redis docs).
- **Default එක noeviction:** මුකුත් අයින් කරන්නේ නැහැ. SET වගේ තව memory ඕනේ commands error එකක් දෙනවා, GET වගේ reads තාමත් වැඩ (redis.conf; Redis docs). ඒක පළවෙනි scenario එක.
- **LRU එක ආසන්න එකක්:** Redis keys sample එකක් බලලා (maxmemory-samples 5) ඒ අතරින් හොඳම match එක අයින් කරනවා (Redis docs). Memcached default විදිහට LRU cache එකක්, “forgetting is a feature” (Memcached docs).

**උදාහරණය**

_Limit එකකුයි policy එකකුයි_

```
# redis.conf
maxmemory 100mb
maxmemory-policy allkeys-lru
```

_Words to know:_ Eviction policy, LRU eviction · _Message:_ Keep the search results for five minutes

---

## Choosing and running it · තෝරන එකයි run කරන එකයි

### 7. Redis or Memcached · Redis ද Memcached ද

**Watch:** With the Kettle kept as a hash, App server 1 changes just one field (“HSET: just the price”), and App server 2 counts a page view (“INCR views:42”). The cache holds more than strings (“strings, hashes, sets…”). And the browsers can’t reach it at all, only the app servers can (“can’t reach the cache ✓”).

**බලන්න:** Kettle එක hash එකක් විදිහට තියාගෙන, App server 1 field එකක් විතරක් වෙනස් කරනවා (“HSET: price එක විතරයි”), App server 2 page view එකක් ගණන් කරනවා (“INCR views:42”). Cache එකේ strings වලට වඩා දේවල් තියෙනවා (“strings, hashes, sets…”). ඒ වගේම browsers වලට ඒකට යන්නම බැහැ, යන්න පුළුවන් app servers වලට විතරයි (“cache එකට යන්න බැහැ ✓”).

#### Beginner

**In simple words**

There are two famous kinds of walk-in fridge. One is plain: labelled boxes, and that’s it, but it’s very good at boxes. The other has shelves for different things: a list of orders, a tally counter on the door, a box with little compartments. Both have a lock on the door. Only the cooks have the key, never the customers.

**Like in real life**

A plain chest freezer, next to a fridge with shelves, drawers and an ice maker.

**සරලව කිව්වොත්**

ප්‍රසිද්ධ walk-in fridge වර්ග දෙකක් තියෙනවා. එකක් සරලයි: label ගහපු boxes, එච්චරයි, ඒත් boxes වලට ගොඩක් දක්ෂයි. අනිත් එකේ වෙනස් දේවල් වලට shelves තියෙනවා: orders list එකක්, දොරේ ගණන් කරන counter එකක්, පොඩි කොටස් තියෙන box එකක්. දෙකේම දොරට lock එකක් තියෙනවා. Key එක තියෙන්නේ කෝකියන්ට විතරයි, කවදාවත් customers ලට නෙවෙයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සරල chest freezer එකක් ළඟ, shelves, drawers සහ ice maker එකක් තියෙන fridge එකක්.

#### Advanced

**How it works**

- **Memcached:** stores keys and pre-serialized values, and uses several threads. Its servers don’t know about each other: the client picks a server by hashing the key (Memcached docs; AWS). AWS suggests it when you need “the simplest model possible” or want to cache objects (AWS).
- **Redis:** has data types: strings, hashes, lists, sets, sorted sets and more (Redis docs), counters with INCR, and optional saving to disk (step 8). It’s mostly single-threaded (Redis docs). It’s also used for session state (Azure) and rate-limit counters (see Rate Limiting).
- **One key, one type:** here the Kettle is kept as a hash, instead of the JSON string from before. GET on a key that holds a hash is an error (Redis docs).
- **Keep it private:** Redis is “designed to be accessed by trusted clients inside trusted environments”. Don’t expose its port to the internet: firewall it, use ACL users (Redis 6 and later) or a password, and TLS. Since 3.2, protected mode only answers local connections when no password is set (Redis docs).
- **Licences changed:** from 7.4 (March 2024), Redis moved from the BSD licence to RSALv2 or SSPLv1 (Redis). On 28 March 2024 the Linux Foundation launched Valkey, an open-source (BSD) fork (Linux Foundation; valkey.io). Redis 8 added AGPLv3 as an option in May 2025 (Redis). Check what your company allows (general).

**Example**

_A hash, a counter, a blob_

```
// Redis: fields and counters
await cache.hSet(
  "product:42", "price", "80",
);
await cache.incr("views:42");
// Memcached: one blob per key
// set product:42 0 300 <bytes>
```

**මෙය වැඩ කරන හැටි**

- **Memcached:** keys සහ කලින්ම serialize කරපු values තියාගන්නවා, threads කීපයක් පාවිච්චි කරනවා. ඒකේ servers එකිනෙකා ගැන දන්නේ නැහැ: client එක key එක hash කරලා server එකක් තෝරනවා (Memcached docs; AWS). ඔයාට “the simplest model possible” ඕනේ නම් හෝ objects cache කරන්න ඕනේ නම් AWS ඒක යෝජනා කරනවා (AWS).
- **Redis:** ඒකේ data types තියෙනවා: strings, hashes, lists, sets, sorted sets සහ තව (Redis docs), INCR එක්ක counters, disk එකට save කරන්න පුළුවන් option එකක් (step 8). ඒක ගොඩක් දුරට single-threaded (Redis docs). Session state වලට (Azure) සහ rate-limit counters වලටත් (Rate Limiting බලන්න) පාවිච්චි කරනවා.
- **එක key එකකට එක type එකයි:** මෙතන Kettle එක තියෙන්නේ hash එකක් විදිහට, කලින් තිබ්බ JSON string එක වෙනුවට. Hash එකක් තියෙන key එකකට GET කළොත් error එකක් එනවා (Redis docs).
- **ඒක private ව තියාගන්න:** Redis “designed to be accessed by trusted clients inside trusted environments”. ඒකේ port එක internet එකට open කරන්න එපා: firewall කරන්න, ACL users (Redis 6 සහ පස්සේ) හෝ password එකක්, ඒ වගේම TLS පාවිච්චි කරන්න. 3.2 ඉඳන්, password එකක් නැත්නම් protected mode එක local connections වලට විතරයි උත්තර දෙන්නේ (Redis docs).
- **Licences වෙනස් වුණා:** 7.4 ඉඳන් (2024 මාර්තු), Redis BSD licence එකෙන් RSALv2 හෝ SSPLv1 වලට මාරු වුණා (Redis). 2024 මාර්තු 28 Linux Foundation එක Valkey පටන් ගත්තා, open-source (BSD) fork එකක් (Linux Foundation; valkey.io). Redis 8 දී 2025 මැයි වල AGPLv3 option එකක් විදිහට එකතු කළා (Redis). ඔයාගේ company එක මොනවට ඉඩ දෙනවද කියලා බලන්න (general).

**උදාහරණය**

_Hash එකක්, counter එකක්, blob එකක්_

```
// Redis: fields and counters
await cache.hSet(
  "product:42", "price", "80",
);
await cache.incr("views:42");
// Memcached: one blob per key
// set product:42 0 300 <bytes>
```

_Words to know:_ Hash, Access control list (ACL) · _Message:_ Change just the price field of product 42

---

### 8. When the cache goes away · Cache එක නැති වුණාම

**Watch:** The shared cache restarts, and comes back empty (“restarted: empty”). Every read misses (“MISS, MISS, MISS”), and the database takes them all (“every read, for now”). As pages load, cache-aside fills the cache again (“refilled by reads”).

**බලන්න:** Shared cache එක restart වෙලා, හිස්ව ආපහු එනවා (“restart වුණා: හිස්”). හැම read එකක්ම miss වෙනවා (“MISS, MISS, MISS”), database එක ඒ ඔක්කොම ගන්නවා (“දැනට හැම read එකම”). Pages load වෙනකොට cache-aside එක cache එක ආයෙ පුරවනවා (“reads එක්ක පිරෙනවා”).

#### Beginner

**In simple words**

One night the power goes out, and in the morning the walk-in fridge is empty. That’s all right, because everything is still in the storeroom. The cooks are slower until the walk-in fills up again. The one thing you must never do: keep something only in the walk-in.

**Like in real life**

The whiteboard in an office. It’s handy, but you wouldn’t keep the only copy of a contract on it.

**සරලව කිව්වොත්**

එක රෑක කරන්ට් යනවා, උදේ වෙනකොට walk-in fridge එක හිස්. ඒක කමක් නැහැ, මොකද හැමදේම තාමත් storeroom එකේ. Walk-in එක ආයෙ පිරෙනකම් කෝකියෝ ටිකක් හෙමින්. කවදාවත් කරන්න හොඳ නැති එකම දේ: මොකක් හරි walk-in එකේ විතරක් තියාගන්න එක.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Office එකේ whiteboard එක. ඒක ප්‍රයෝජනවත්, ඒත් contract එකක එකම copy එක ඔයා ඒකේ තියන්නේ නැහැ.

#### Advanced

**How it works**

- **Memcached is ephemeral:** after a crash, a reboot or “cloud burps”, the data is gone (Memcached docs). Since 1.5.18, a warm restart can keep it across a clean restart (Memcached docs).
- **Redis can save to disk:** with RDB snapshots or an AOF log, or not at all, which “is sometimes used when caching” (Redis docs). Even with snapshots, a crash can lose the last few minutes (Redis docs).
- **Never the only copy:** “think of the cache as a transient data store that could disappear at any time”, and keep the real data in the original store (Azure).
- **A cold cache:** sends every read to the database, which “could be swamped” while the cache fills again (Azure). The fixes for many misses at once are in Application Cache.

**Example**

_A copy, not the source_

```
// a copy, never the source
// DB:    product 42  (always there)
// cache: product:42  (maybe there)
```

**මෙය වැඩ කරන හැටි**

- **Memcached ephemeral:** crash එකක්, reboot එකක් හෝ “cloud burps” එකකට පස්සේ data නැහැ (Memcached docs). 1.5.18 ඉඳන්, warm restart එකකින් clean restart එකක් පුරා ඒක තියාගන්න පුළුවන් (Memcached docs).
- **Redis ට disk එකට save කරන්න පුළුවන්:** RDB snapshots හෝ AOF log එකක් එක්ක, නැත්නම් කොහෙත්ම නැතුව, ඒක “is sometimes used when caching” (Redis docs). Snapshots තිබුණත්, crash එකකින් අන්තිම විනාඩි කීපය නැති වෙන්න පුළුවන් (Redis docs).
- **කවදාවත් එකම copy එක නෙවෙයි:** “think of the cache as a transient data store that could disappear at any time”, ඇත්ත data මුල් store එකේ තියාගන්න (Azure).
- **Cold cache එකක්:** හැම read එකක්ම database එකට යවනවා, cache එක ආයෙ පිරෙනකම් ඒක “could be swamped” (Azure). එකපාර misses ගොඩකට විසඳුම් තියෙන්නේ Application Cache එකේ.

**උදාහරණය**

_Copy එකක්, මූලාශ්‍රය නෙවෙයි_

```
// a copy, never the source
// DB:    product 42  (always there)
// cache: product:42  (maybe there)
```

_Words to know:_ Ephemeral data, Cold cache · _Message:_ Not in the cache (MISS)

---

## Scenarios

## Scenario: The full fridge · පිරිච්ච fridge එක

The cache is full and has no rule for what to remove, so a cache write fails, and so does the page.

Cache එක පිරිලා, මොනවා අයින් කරන්නද කියලා rule එකක් නැහැ. ඉතින් cache write එකක් fail වෙනවා, page එකත් fail වෙනවා.

### 1. No room, and no rule · ඉඩ නැහැ, rule එකකුත් නැහැ

**Watch:** The cache has a limit but keeps the default policy (“noeviction: full”). App server 1 tries to store a new search, and the cache refuses (“SET → OOM error”). The code wasn’t expecting an error from the cache, so the whole page fails (“page failed ✗”). Reads still work (“GET still works”).

**බලන්න:** Cache එකට limit එකක් තියෙනවා, ඒත් default policy එකමයි (“noeviction: පිරිලා”). App server 1 අලුත් search එකක් තියන්න හදනවා, cache එක ප්‍රතික්ෂේප කරනවා (“SET → OOM error”). Code එක cache එකෙන් error එකක් බලාපොරොත්තු වුණේ නැහැ, ඉතින් මුළු page එකම fail වෙනවා (“page එක fail ✗”). Reads තාමත් වැඩ (“GET නම් වැඩ ✓”).

#### Beginner

**In simple words**

The walk-in is full, and nobody told it what to throw away, so it says “no room”. The cook wasn’t ready for that, and drops the whole order. Kai gets nothing, even though the soup was ready!

**Like in real life**

A full in-tray where the clerk hands back every new letter, and the sender gives up.

**සරලව කිව්වොත්**

Walk-in එක පිරිලා, මොනවා එළියට දාන්නද කියලා කවුරුත් ඒකට කිව්වේ නැහැ, ඉතින් ඒක “ඉඩ නැහැ” කියනවා. කෝකියා ඒකට ලෑස්ති නැහැ, මුළු order එකම අතෑරලා දානවා. Soup එක ලෑස්ති වෙලා තිබුණත්, Kai ට මුකුත් ලැබෙන්නේ නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පිරිච්ච in-tray එකක්, clerk හැම අලුත් ලියුමක්ම ආපහු දෙනවා, යවන කෙනා අත්හරිනවා.

#### Advanced

**How it works**

- **noeviction is the default:** once the limit is reached, Redis returns errors to commands that need more memory, like SET, and still answers GET (redis.conf; Redis docs).
- **A cache write that didn’t matter broke the request:** await cache.set(...) threw, and nothing caught it (general).
- **The same happens with a volatile-\* policy:** when no key has a lifetime (Redis docs).

**Example**

_An error from a cache write_

```
// noeviction (the default)
await cache.set(key, json);
// ✗ OOM error → page fails
```

**මෙය වැඩ කරන හැටි**

- **Default එක noeviction:** limit එකට ආවම, Redis තව memory ඕනේ SET වගේ commands වලට errors දෙනවා, GET වලට තාමත් උත්තර දෙනවා (redis.conf; Redis docs).
- **වැදගත් නැති cache write එකක් request එක කැඩුවා:** මොකද await cache.set(...) throw කළා, ඒක කවුරුත් catch කළේ නැහැ (general).
- **volatile-\* policy එකකදීත් එහෙමමයි:** කිසිම key එකකට lifetime එකක් නැත්නම් (Redis docs).

**උදාහරණය**

_Cache write එකකින් error එකක්_

```
// noeviction (the default)
await cache.set(key, json);
// ✗ OOM error → page fails
```

_Words to know:_ Out of memory (OOM) · _Message:_ Refused: the cache is out of memory

---

### 2. Make room, and don’t let it matter · ඉඩ හදන්න, ඒක ප්‍රශ්නයක් නොවෙන්න

**Watch:** The policy is now allkeys-lru (“allkeys-lru: room made”), and the app treats a failed cache write as a warning (“set failed? log, go on”). Kai’s page loads (“page loads ✓”).

**බලන්න:** Policy එක දැන් allkeys-lru (“allkeys-lru: ඉඩ හැදුණා”), app එක fail වුණ cache write එකක් warning එකක් විදිහට ගන්නවා (“set fail? log, දිගටම”). Kai ගේ page එක load වෙනවා (“page එක load වුණා ✓”).

#### Beginner

**In simple words**

Now the walk-in has a rule: throw out the box nobody has touched for the longest time. And the cook has a rule too: if the walk-in ever says “no room”, serve the soup anyway.

**Like in real life**

An in-tray where the oldest letters are filed away to make room.

**සරලව කිව්වොත්**

දැන් walk-in එකට rule එකක් තියෙනවා: වැඩිම කාලයක් කවුරුත් අල්ලපු නැති box එක එළියට දාන්න. කෝකියාටත් rule එකක් තියෙනවා: walk-in එක කවදා හරි “ඉඩ නැහැ” කිව්වොත්, කොහොමත් soup එක දෙන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඉඩ හදන්න පරණම ලියුම් file කරලා අයින් කරන in-tray එකක්.

#### Advanced

**How it works**

- **For a pure cache, use allkeys-lru:** a good default (Redis docs).
- **Make cache writes optional:** catch the error, log it and return the data, because the app should keep working when the cache can’t help (Azure; general).

**Example**

_A cache write that may fail_

```
try {
  await cache.set(key, json, {
    expiration: {
      type: "EX",
      value: 300,
    },
  });
} catch (err) {
  log.warn("cache set failed", err);
}
return p;
```

**මෙය වැඩ කරන හැටි**

- **Pure cache එකකට allkeys-lru පාවිච්චි කරන්න:** ඒක හොඳ default එකක් (Redis docs).
- **Cache writes optional කරන්න:** error එක catch කරලා, log කරලා, data ටික දෙන්න, මොකද cache එකට උදව් කරන්න බැරි වුණත් app එක දිගටම වැඩ කරන්න ඕනේ (Azure; general).

**උදාහරණය**

_Fail වෙන්න පුළුවන් cache write එකක්_

```
try {
  await cache.set(key, json, {
    expiration: {
      type: "EX",
      value: 300,
    },
  });
} catch (err) {
  log.warn("cache set failed", err);
}
return p;
```

_Words to know:_ Eviction policy · _Message:_ Stored

---

## Scenario: The cache went down · Cache එක down වුණා

The shared cache stops answering, and every request waits for it, even though the database is fine.

Shared cache එක උත්තර දෙන එක නවත්තනවා. Database එක හොඳින් තිබුණත්, හැම request එකක්ම cache එක එනකම් බලන් ඉන්නවා.

### 1. Everyone waits for the cache · හැමෝම cache එකට බලන් ඉන්නවා

**Watch:** The shared cache stops answering (“not answering ✗”). Every request waits for it (“waits 5 s, then fails”), and the pages fail (“page timed out ✗”). The database is fine, but nobody asks it (“up, but not asked”).

**බලන්න:** Shared cache එක උත්තර දෙන එක නවත්තනවා (“උත්තර දෙන්නේ නැහැ ✗”). හැම request එකක්ම ඒකට බලන් ඉන්නවා (“5 s ඉඳලා fail වෙනවා”), pages fail වෙනවා (“page එක time out ✗”). Database එක හොඳින්, ඒත් කවුරුත් ඒකෙන් අහන්නේ නැහැ (“වැඩ, ඒත් අහන්නේ නැහැ”).

#### Beginner

**In simple words**

The walk-in fridge door is stuck. Every cook stands at the door, waiting. The storeroom is open and full of food, but nobody goes there, because the rule says “always check the walk-in first”. No one gets any food.

**Like in real life**

A shop that won’t sell anything because the card machine is down, even though you have cash.

**සරලව කිව්වොත්**

Walk-in fridge එකේ දොර හිරවෙලා. හැම කෝකියෙක්ම දොර ළඟ බලන් ඉන්නවා. Storeroom එක ඇරලා, කෑමෙන් පිරිලා, ඒත් කවුරුත් එතනට යන්නේ නැහැ, මොකද rule එක කියන්නේ “හැම වෙලේම මුලින්ම walk-in එක බලන්න” කියලා. කාටවත් කෑම ලැබෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා ළඟ සල්ලි තිබුණත්, card machine එක down නිසා මුකුත් විකුණන්නේ නැති කඩයක්.

#### Advanced

**How it works**

- **The cache has become a critical dependency:** Azure says the app “should be able to continue functioning if the shared cache is unavailable” (Azure).
- **What node-redis 6.4 does by default:** according to its docs, commands queue in memory while the connection is down, and each one fails after 5 s (commandOptions.timeout). A command that was already sent has no time limit: it waits for its reply (node-redis docs).
- **With no error listener:** a connection error is thrown, and the Node.js process exits (node-redis docs).

**Example**

_A read that waits_

```
const hit = await cache.get(key);
// cache down → waits, then throws
// → the whole page fails
```

**මෙය වැඩ කරන හැටි**

- **Cache එක critical dependency එකක් වෙලා:** Azure කියන විදිහට app එක “should be able to continue functioning if the shared cache is unavailable” (Azure).
- **node-redis 6.4 default විදිහට කරන දේ:** ඒකේ docs වලට අනුව, connection එක down වෙලා තියෙනකොට commands memory එකේ queue වෙනවා, හැම එකක්ම 5 s කින් fail වෙනවා (commandOptions.timeout). දැනටමත් යවපු command එකකට time limit එකක් නැහැ: ඒක reply එක එනකම් බලන් ඉන්නවා (node-redis docs).
- **Error listener එකක් නැත්නම්:** connection error එකක් throw වෙනවා, Node.js process එක exit වෙනවා (node-redis docs).

**උදාහරණය**

_බලන් ඉන්න read එකක්_

```
const hit = await cache.get(key);
// cache down → waits, then throws
// → the whole page fails
```

_Words to know:_ Critical dependency · _Message:_ Is product 42 in the shared cache?

---

### 2. A short wait, then the database · පොඩි වෙලාවක් බලලා, ඊට පස්සේ database එක

**Watch:** The app now gives the cache a short time and no queue (“cache: 50 ms, then DB”). The cache is still down, so the database serves the reads (“serving every read”). The pages load, a little slower (“page ✓, a bit slower”).

**බලන්න:** App එක දැන් cache එකට පොඩි වෙලාවක් දෙනවා, queue එකක් නැහැ (“cache: 50 ms, පස්සේ DB”). Cache එක තාමත් down, ඉතින් database එක reads වලට උත්තර දෙනවා (“හැම read එකම මෙතනින්”). Pages load වෙනවා, ටිකක් හෙමින් (“page ✓, ටිකක් හෙමින්”).

#### Beginner

**In simple words**

Now the rule is: try the walk-in door once, quickly. Stuck? Go to the storeroom. It’s a longer walk, but everyone gets their soup.

**Like in real life**

Paying with cash when the card machine is down.

**සරලව කිව්වොත්**

දැන් rule එක: walk-in දොර එක පාරක් ඉක්මනට try කරන්න. හිරවෙලාද? Storeroom එකට යන්න. ඒක දිග ගමනක්, ඒත් හැමෝටම soup එක ලැබෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Card machine එක down වුණාම සල්ලි වලින් ගෙවන එක.

#### Advanced

**How it works**

- **Treat a cache error like a miss:** give cache calls a short timeout, catch the error, and read the database (Azure; general).
- **Don’t queue while it’s down:** disableOfflineQueue: true makes commands fail at once instead (node-redis docs).
- **Time out slow replies too:** on its own, timeout only covers commands that haven’t been sent yet. rejectInFlight: true, still experimental, makes it cover the wait for a reply (node-redis docs).
- **A circuit breaker:** stops trying the cache for a while after repeated failures (Azure; see Circuit Breaker).
- **Watch the database:** while the cache is down, it gets every read (Azure).

**Example**

_A short wait, then a miss_

```
const cache = createClient({
  disableOfflineQueue: true,
  commandOptions: {
    timeout: 50,
    rejectInFlight: true,
  },
});
let hit = null;
try {
  hit = await cache.get(key);
} catch {
  // cache down: treat as a miss
}
```

**මෙය වැඩ කරන හැටි**

- **Cache error එකක් miss එකක් වගේ ගන්න:** cache calls වලට පොඩි timeout එකක් දීලා, error එක catch කරලා, database එක කියවන්න (Azure; general).
- **Down වෙලා තියෙනකොට queue කරන්න එපා:** disableOfflineQueue: true දැම්මම commands ඒ වෙනුවට එකපාරටම fail වෙනවා (node-redis docs).
- **හෙමින් එන replies වලටත් timeout දාන්න:** timeout එක තනියම වැඩ කරන්නේ තාම යවලා නැති commands වලට විතරයි. rejectInFlight: true (තාමත් experimental) දැම්මම, reply එක එනකම් ඉන්න වෙලාවටත් ඒක වැඩ කරනවා (node-redis docs).
- **Circuit breaker එකක්:** failures කීපයකට පස්සේ ටික වෙලාවකට cache එක try කරන එක නවත්තනවා (Azure; Circuit Breaker බලන්න).
- **Database එක ගැන අවධානෙන් ඉන්න:** cache එක down වෙලා තියෙනකොට, හැම read එකක්ම ඒකට එනවා (Azure).

**උදාහරණය**

_පොඩි wait එකක්, ඊට පස්සේ miss එකක්_

```
const cache = createClient({
  disableOfflineQueue: true,
  commandOptions: {
    timeout: 50,
    rejectInFlight: true,
  },
});
let hit = null;
try {
  hit = await cache.get(key);
} catch {
  // cache down: treat as a miss
}
```

_Words to know:_ Fallback, Circuit breaker · _Message:_ Read product 42 from the database

---

## Parts of the scene

### Kai’s browser (kai)

|                   | English                                                          | සිංහල                                                                           |
| ----------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Kind              | Browser                                                          | Browser                                                                        |
| Simple summary    | Kai, ordering the Kettle soup.                                   | Kettle soup එක order කරන Kai.                                                  |
| Like in real life | Like Kai at the restaurant counter, waiting for soup.            | Restaurant counter එකේ soup එකට බලන් ඉන්න Kai වගේ.                               |
| What it does      | Orders pages; Searches the shop                                  | Pages order කරනවා; Shop එකේ search කරනවා                                       |
| Talks to          | Load balancer                                                    | Load balancer                                                                  |
| Technical summary | A shopper. It talks to the load balancer, never to the cache.    | Shopper කෙනෙක්. ඒක කතා කරන්නේ load balancer එකත් එක්ක, කවදාවත් cache එකත් එක්ක නෙවෙයි. |
| How it works      | Its requests reach the load balancer, which picks an app server. | ඒකේ requests load balancer එකට එනවා, ඒක app server එකක් තෝරනවා.                 |
| Responsibilities  | Send requests to the shop                                        | Shop එකට requests යවන්න                                                         |
| Inputs            | Answers from the app servers                                     | App servers වලින් එන උත්තර                                                        |
| Outputs           | Requests                                                         | Requests                                                                       |
| Examples          | can’t reach the cache ✓; page loads ✓                            | cache එකට යන්න බැහැ ✓; page එක load වුණා ✓                                       |
| Advantages        | Gets answers faster when the shared cache hits                   | Shared cache එක hit වුණාම ඉක්මනට උත්තර ලැබෙනවා                                    |
| Limitations       | Waits too, if the app waits for a dead cache                     | App එක මැරිච්ච cache එකකට බලන් ඉන්නවා නම්, මේකත් බලන් ඉන්නවා                           |
| Technologies      | Any modern browser                                               |                                                                                |

### Mia’s browser (mia)

|                   | English                                                                      | සිංහල                                                                            |
| ----------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Kind              | Browser                                                                      | Browser                                                                         |
| Simple summary    | Mia, ordering the same soup.                                                 | එකම soup එක order කරන Mia.                                                      |
| Like in real life | Like the next person in the queue, ordering what everyone orders.            | Queue එකේ ඊළඟට ඉන්න, හැමෝම order කරන දේම order කරන කෙනෙක් වගේ.                    |
| What it does      | Orders the same pages                                                        | එකම pages order කරනවා                                                           |
| Talks to          | Load balancer                                                                | Load balancer                                                                   |
| Technical summary | A second shopper, who shows that a load on one server is a hit on the other. | දෙවෙනි shopper කෙනෙක්. එක server එකක load එකක් අනිත් එකේ hit එකක් වෙනවා කියලා පෙන්නනවා. |
| How it works      | Her requests may land on either app server; both use the same cache.         | එයාගේ requests ඕනෑම app server එකකට යන්න පුළුවන්; දෙකම එකම cache එක පාවිච්චි කරනවා.    |
| Responsibilities  | Send requests to the shop                                                    | Shop එකට requests යවන්න                                                          |
| Inputs            | Answers from the app servers                                                 | App servers වලින් එන උත්තර                                                         |
| Outputs           | Requests                                                                     | Requests                                                                        |
| Examples          | 80 ✓; page timed out ✗                                                       | 80 ✓; page එක time out ✗                                                        |
| Advantages        | Fast answers from a warm cache, whichever server she lands on                | මොන server එකට ගියත්, warm cache එකකින් ඉක්මන් උත්තර                                   |
| Limitations       | Gets nothing, if the app waits for a dead cache                              | App එක මැරිච්ච cache එකකට බලන් ඉන්නවා නම්, මුකුත් ලැබෙන්නේ නැහැ                          |
| Technologies      | Any modern browser                                                           |                                                                                 |

### Load balancer (lb)

|                   | English                                                                                                                  | සිංහල                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Kind              | Load balancer                                                                                                            | Load balancer                                                                                                           |
| Simple summary    | The person at the counter, sending each order to one of the cooks.                                                       | හැම order එකක්ම කෝකියෙක්ට යවන counter එකේ ඉන්න කෙනා.                                                                        |
| Like in real life | Like the counter person who hands orders to the cooks in turn.                                                           | Orders මාරුවෙන් මාරුවට කෝකියන්ට දෙන counter එකේ කෙනා වගේ.                                                                    |
| What it does      | Takes every order; Hands it to a cook, taking turns                                                                      | හැම order එකක්ම ගන්නවා; මාරුවෙන් මාරුවට කෝකියෙක්ට දෙනවා                                                                        |
| Talks to          | Kai’s browser; Mia’s browser; App server 1; App server 2                                                                 | Kai’s browser; Mia’s browser; App server 1; App server 2                                                                |
| Technical summary | Spreads requests over the app servers. With a shared cache, it no longer matters which server a request lands on.        | Requests app servers අතරේ බෙදනවා. Shared cache එකක් එක්ක, request එක මොන server එකට ගියත් කමක් නැහැ.                         |
| How it works      | It forwards each request to one app server, here in turn (round robin). It doesn’t cache anything itself in this module. | හැම request එකක්ම එක app server එකකට යවනවා, මෙතන මාරුවෙන් මාරුවට (round robin). මේ module එකේ ඒක තනියම මුකුත් cache කරන්නේ නැහැ. |
| Responsibilities  | Spread the load; Skip servers that are down                                                                              | Load එක බෙදන්න; Down වෙලා තියෙන servers මඟහරින්න                                                                            |
| Inputs            | Requests from browsers                                                                                                   | Browsers වලින් එන requests                                                                                                |
| Outputs           | Requests to the app servers                                                                                              | App servers වලට requests                                                                                                |
| Examples          | to app 1, then app 2                                                                                                     | app 1, ඊට පස්සේ app 2                                                                                                    |
| Advantages        | More servers, more capacity, and one cache for all of them                                                               | Servers වැඩියි, capacity වැඩියි, ඒ ඔක්කොටම එක cache එකයි                                                                      |
| Limitations       | Doesn’t know whether the cache behind the apps is up                                                                     | Apps පිටිපස්සේ තියෙන cache එක up ද කියලා දන්නේ නැහැ                                                                           |
| Technologies      | nginx, HAProxy, AWS Application Load Balancer, Envoy                                                                     |                                                                                                                         |

### App server 1 (app1)

|                   | English                                                                                                                                                                                          | සිංහල                                                                                                                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | App server                                                                                                                                                                                       | App server                                                                                                                                                                               |
| Simple summary    | A cook at their station.                                                                                                                                                                         | තමන්ගේ station එකේ ඉන්න කෝකියෙක්.                                                                                                                                                            |
| Like in real life | Like a cook who checks the walk-in fridge before walking to the storeroom.                                                                                                                       | Storeroom එකට යන්න කලින් walk-in fridge එක බලන කෝකියෙක් වගේ.                                                                                                                                  |
| What it does      | Cooks every order sent to them; Checks the walk-in fridge first                                                                                                                                  | තමන්ට එවන හැම order එකක්ම උයනවා; මුලින්ම walk-in fridge එක බලනවා                                                                                                                              |
| Talks to          | Load balancer; Shared cache; Products DB                                                                                                                                                         | Load balancer; Shared cache; Products DB                                                                                                                                                 |
| Technical summary | The shop’s app. Runs the cache code: get, load on a miss, set with a lifetime, delete after a write, and carry on when the cache fails.                                                          | Shop එකේ app එක. Cache code එක දුවවනවා: get කරනවා, miss එකකදී load කරනවා, lifetime එකක් එක්ක set කරනවා, write එකකට පස්සේ delete කරනවා, cache එක fail වුණත් දිගටම වැඩ කරනවා.                      |
| How it works      | For each lookup it sends GET to the shared cache over the network. On a miss it reads the database, stores the answer as JSON with a lifetime, and returns it. After a write it deletes the key. | හැම lookup එකකටම ඒක network එක හරහා shared cache එකට GET එකක් යවනවා. Miss එකක් නම් database එක කියවලා, උත්තරය lifetime එකක් එක්ක JSON විදිහට තියලා, ඒක දෙනවා. Write එකකට පස්සේ key එක delete කරනවා. |
| Responsibilities  | Pick the keys and the lifetimes; Turn objects into strings and back; Delete the key after a write; Keep working when the cache fails                                                             | Keys සහ lifetimes තෝරන්න; Objects strings වලට හරවලා ආපහු ගන්න; Write එකකට පස්සේ key එක delete කරන්න; Cache එක fail වුණත් දිගටම වැඩ කරන්න                                                          |
| Inputs            | Requests from the load balancer                                                                                                                                                                  | Load balancer එකෙන් එන requests                                                                                                                                                           |
| Outputs           | Answers; Commands to the shared cache; Queries for what the cache missed                                                                                                                         | උත්තර; Shared cache එකට commands; Cache එක miss කරපු දේවල් වලට queries                                                                                                                      |
| Examples          | uses the shared cache; price 100 → 80; SET → OOM error                                                                                                                                           | shared cache පාවිච්චි; price 100 → 80; SET → OOM error                                                                                                                                      |
| Advantages        | Gets hits on data that another server loaded                                                                                                                                                     | වෙන server එකක් load කරපු data වලට HIT ලැබෙනවා                                                                                                                                             |
| Limitations       | Every cache read is a trip over the network                                                                                                                                                      | හැම cache read එකක්ම network එක හරහා ගමනක්                                                                                                                                                 |
| Technologies      | Node.js with node-redis, Spring, ASP.NET Core, Django                                                                                                                                            |                                                                                                                                                                                          |

### App server 2 (app2)

|                   | English                                                                                                                                                                                          | සිංහල                                                                                                                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | App server                                                                                                                                                                                       | App server                                                                                                                                                                               |
| Simple summary    | Another cook, using the same walk-in fridge.                                                                                                                                                     | එකම walk-in fridge එක පාවිච්චි කරන තව කෝකියෙක්.                                                                                                                                               |
| Like in real life | Like a second cook who opens the same walk-in fridge, and finds what the first cook put there.                                                                                                   | එකම walk-in fridge එක අරින, පළවෙනි කෝකියා දාපු දේ හොයාගන්න දෙවෙනි කෝකියෙක් වගේ.                                                                                                                  |
| What it does      | Cooks every order sent to them; Checks the walk-in fridge first                                                                                                                                  | තමන්ට එවන හැම order එකක්ම උයනවා; මුලින්ම walk-in fridge එක බලනවා                                                                                                                              |
| Talks to          | Load balancer; Shared cache; Products DB                                                                                                                                                         | Load balancer; Shared cache; Products DB                                                                                                                                                 |
| Technical summary | A second copy of the app. It reads the same cache as App server 1, so it sees the same data.                                                                                                     | App එකේ දෙවෙනි copy එකක්. ඒක App server 1 කියවන cache එකමයි කියවන්නේ, ඉතින් ඒකටත් එකම data පේනවා.                                                                                                 |
| How it works      | For each lookup it sends GET to the shared cache over the network. On a miss it reads the database, stores the answer as JSON with a lifetime, and returns it. After a write it deletes the key. | හැම lookup එකකටම ඒක network එක හරහා shared cache එකට GET එකක් යවනවා. Miss එකක් නම් database එක කියවලා, උත්තරය lifetime එකක් එක්ක JSON විදිහට තියලා, ඒක දෙනවා. Write එකකට පස්සේ key එක delete කරනවා. |
| Responsibilities  | Pick the keys and the lifetimes; Turn objects into strings and back; Delete the key after a write; Keep working when the cache fails                                                             | Keys සහ lifetimes තෝරන්න; Objects strings වලට හරවලා ආපහු ගන්න; Write එකකට පස්සේ key එක delete කරන්න; Cache එක fail වුණත් දිගටම වැඩ කරන්න                                                          |
| Inputs            | Requests from the load balancer                                                                                                                                                                  | Load balancer එකෙන් එන requests                                                                                                                                                           |
| Outputs           | Answers; Commands to the shared cache; Queries for what the cache missed                                                                                                                         | උත්තර; Shared cache එකට commands; Cache එක miss කරපු දේවල් වලට queries                                                                                                                      |
| Examples          | HIT from app 1’s load; updatedAt is a string                                                                                                                                                     | app 1 load කළ එක HIT; updatedAt දැන් string                                                                                                                                               |
| Advantages        | Gets hits on data that another server loaded                                                                                                                                                     | වෙන server එකක් load කරපු data වලට HIT ලැබෙනවා                                                                                                                                             |
| Limitations       | Every cache read is a trip over the network                                                                                                                                                      | හැම cache read එකක්ම network එක හරහා ගමනක්                                                                                                                                                 |
| Technologies      | Node.js with node-redis, Spring, ASP.NET Core, Django                                                                                                                                            |                                                                                                                                                                                          |

### Shared cache (redis)

|                   | English                                                                                                                                                                                         | සිංහල                                                                                                                                                                                                    |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | In-memory store                                                                                                                                                                                 | In-memory store                                                                                                                                                                                         |
| Simple summary    | The walk-in fridge that every cook shares.                                                                                                                                                      | හැම කෝකියෙක්ම share කරන walk-in fridge එක.                                                                                                                                                                |
| Like in real life | Like a walk-in fridge just off the kitchen: closer than the storeroom, the same for every cook, but empty after a power cut.                                                                    | කුස්සියට ළඟින්ම තියෙන walk-in fridge එකක් වගේ: storeroom එකට වඩා ළඟයි, හැම කෝකියෙක්ටම එකයි, ඒත් කරන්ට් ගියාම හිස් වෙනවා.                                                                                                 |
| What it does      | Keeps labelled boxes for every cook; Throws out old boxes when it’s full                                                                                                                        | හැම කෝකියෙක්ටම label ගහපු boxes තියාගන්නවා; පිරුණාම පරණ boxes එළියට දානවා                                                                                                                                       |
| Talks to          | App server 1; App server 2                                                                                                                                                                      | App server 1; App server 2                                                                                                                                                                              |
| Technical summary | An in-memory store on its own server. One copy of each key for every app server; a trip over the network; a memory limit and an eviction policy; empty after a restart unless it saves to disk. | තමන්ගේම server එකක තියෙන in-memory store එකක්. හැම app server එකටම හැම key එකකම එක copy එකයි; network එක හරහා ගමනක්; memory limit එකකුයි eviction policy එකකුයි; disk එකට save කරන්නේ නැත්නම් restart එකකට පස්සේ හිස්. |
| How it works      | It keeps keys and values in RAM and answers commands over TCP. Keys leave when their lifetime ends, when memory is full (by the eviction policy), or when the app deletes them.                 | ඒක keys සහ values RAM එකේ තියාගෙන, TCP හරහා commands වලට උත්තර දෙනවා. Keys අයින් වෙන්නේ lifetime එක ඉවර වුණාම, memory පිරුණාම (eviction policy එක අනුව), නැත්නම් app එක delete කළාම.                               |
| Responsibilities  | Keep values by key, with a lifetime; Stay within maxmemory; Answer only trusted clients                                                                                                         | Lifetime එකක් එක්ක key එකෙන් values තියාගන්න; maxmemory ඇතුළේ ඉන්න; විශ්වාස කරන clients වලට විතරක් උත්තර දෙන්න                                                                                                       |
| Inputs            | Commands from the app servers: GET, SET, DEL, MGET                                                                                                                                              | App servers වලින් එන commands: GET, SET, DEL, MGET                                                                                                                                                        |
| Outputs           | Values as strings, or nil (a miss)                                                                                                                                                              | Strings විදිහට values, නැත්නම් nil (miss එකක්)                                                                                                                                                               |
| Examples          | HIT from app 1’s load; allkeys-lru: old keys go                                                                                                                                                 | app 1 load කළ එක HIT; allkeys-lru: අයින් වෙනවා                                                                                                                                                            |
| Advantages        | One copy for every server: one delete reaches them all; Much faster than the database                                                                                                           | හැම server එකටම එක copy එකයි: එක delete එකක් ඔක්කොටම යනවා; Database එකට වඩා ගොඩක් වේගවත්                                                                                                                     |
| Limitations       | A trip over the network on every read; Another service to run, secure and watch; Memory only: a restart can empty it                                                                            | හැම read එකකටම network එක හරහා ගමනක්; Run කරන්න, secure කරන්න, බලාගන්න තව service එකක්; Memory විතරයි: restart එකකින් හිස් වෙන්න පුළුවන්                                                                               |
| Technologies      | Redis, Valkey, Memcached, Amazon ElastiCache, Azure Managed Redis                                                                                                                               |                                                                                                                                                                                                         |

### Products DB (db)

|                   | English                                                                                                                              | සිංහල                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Database                                                                                                                             | Database                                                                                                                       |
| Simple summary    | The big storeroom, a long walk away.                                                                                                 | ගොඩක් ඈතින් තියෙන ලොකු storeroom එක.                                                                                                |
| Like in real life | Like the storeroom at the back, where everything really is.                                                                          | ඔක්කොම ඇත්තටම තියෙන, පිටිපස්සේ තියෙන storeroom එක වගේ.                                                                                |
| What it does      | Keeps the real products and prices                                                                                                   | ඇත්ත products සහ prices තියාගන්නවා                                                                                                |
| Talks to          | App server 1; App server 2                                                                                                           | App server 1; App server 2                                                                                                     |
| Technical summary | Where the products really live, and the copy that always wins. It serves the misses, and every read while the cache is cold or down. | Products ඇත්තටම තියෙන තැන, හැම වෙලේම දිනන copy එක. ඒක misses වලට උත්තර දෙනවා, cache එක cold හෝ down වෙලා තියෙන කාලේ හැම read එකකටම. |
| How it works      | The app servers query it on a cache miss, and write to it on a change.                                                               | Cache miss එකකදී app servers ඒකෙන් query කරනවා, වෙනසක් වුණාම ඒකට ලියනවා.                                                            |
| Responsibilities  | Store the products; Answer the app’s queries; Take the writes                                                                        | Products තියාගන්න; App එකේ queries වලට උත්තර දෙන්න; Writes ගන්න                                                                     |
| Inputs            | Queries and updates from the app servers                                                                                             | App servers වලින් එන queries සහ updates                                                                                          |
| Outputs           | Product rows                                                                                                                         | Product rows                                                                                                                   |
| Examples          | 1 query · 50 ms; serving every read                                                                                                  | query 1යි · 50 ms; හැම read එකම මෙතනින්                                                                                           |
| Advantages        | Always has the real value                                                                                                            | හැම වෙලේම ඇත්ත value එක තියෙනවා                                                                                                  |
| Limitations       | Gets every read when the cache is empty or down                                                                                      | Cache එක හිස් හෝ down නම් හැම read එකක්ම මෙතනට                                                                                     |
| Technologies      | PostgreSQL, MySQL                                                                                                                    |                                                                                                                                |

## Words to know

| Term                      | English                                                                                                                 | සිංහල                                                                                                                      |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| In-memory store           | A server that keeps data in RAM and answers over the network, such as Redis or Memcached.                               | Data RAM එකේ තියාගෙන network එක හරහා උත්තර දෙන server එකක්, Redis හෝ Memcached වගේ.                                          |
| Shared cache              | One cache that every app instance uses, so they all see the same copy.                                                  | හැම app instance එකක්ම පාවිච්චි කරන එක cache එකක්, ඉතින් ඔක්කොටම එකම copy එක පේනවා.                                               |
| Cache-aside               | Look in the cache; on a miss, load from the database, keep a copy, and return it. Also called lazy loading.             | Cache එක බලන්න; miss එකක් නම් database එකෙන් load කරලා, copy එකක් තියාගෙන, ඒක දෙන්න. Lazy loading කියලත් කියනවා.                    |
| TTL                       | Time to live: how long a cached entry may be used before it expires.                                                    | Time to live: cache කරපු entry එකක් expire වෙන්න කලින් කොච්චර වෙලා පාවිච්චි කරන්න පුළුවන්ද කියන එක.                                     |
| Serialization             | Turning an object into text or bytes to store or send it, and parsing it back later, for example with JSON.             | Object එකක් තියාගන්න හෝ යවන්න text හෝ bytes වලට හරවන එක, පස්සේ ආපහු parse කරන එක, උදාහරණයක් විදිහට JSON එක්ක.                       |
| Round trip                | A request going to a server and its reply coming back. Every cache command costs one.                                   | Request එකක් server එකකට ගිහින් ඒකේ reply එක ආපහු එන එක. හැම cache command එකකටම එකක් යනවා.                                     |
| Pipelining                | Sending several commands without waiting for each reply, so they share one round trip.                                  | හැම reply එකකටම බලන් නොඉඳ commands කීපයක් යවන එක, ඉතින් ඒවා එක round trip එකක් share කරනවා.                                     |
| Cache invalidation        | Removing or replacing a cached copy when the real data changes.                                                         | ඇත්ත data වෙනස් වුණාම cache කරපු copy එක අයින් කරන එක හෝ මාරු කරන එක.                                                            |
| Eviction policy           | The rule for what a full cache removes to make room, such as allkeys-lru. Redis’s default, noeviction, removes nothing. | පිරිච්ච cache එකක් ඉඩ හදන්න මොනවා අයින් කරනවද කියන rule එක, allkeys-lru වගේ. Redis ගේ default එක, noeviction, මුකුත් අයින් කරන්නේ නැහැ. |
| LRU eviction              | When the cache is full, removing the least recently used entries first.                                                 | Cache එක පිරුණාම, අඩුවෙන්ම මෑතකදී පාවිච්චි කරපු entries මුලින්ම අයින් කරන එක.                                                           |
| Hash                      | A Redis value made of field–value pairs, like a small object, so one field can change on its own.                       | Field–value pairs වලින් හැදිච්ච Redis value එකක්, පොඩි object එකක් වගේ, ඉතින් එක field එකක් තනියම වෙනස් කරන්න පුළුවන්.                    |
| Access control list (ACL) | Named users with their own passwords and allowed commands. Redis’s recommended way to authenticate, since Redis 6.      | තමන්ගේම passwords සහ අවසර තියෙන commands එක්ක නම් තියෙන users. Redis 6 ඉඳන් authenticate කරන්න Redis නිර්දේශ කරන විදිහ.              |
| Ephemeral data            | Data that can disappear at any time, such as a cache’s contents after a restart.                                        | ඕනෑම වෙලාවක නැති වෙන්න පුළුවන් data, restart එකකට පස්සේ cache එකක තියෙන දේවල් වගේ.                                                |
| Cold cache                | An empty cache, after a restart or a deploy. Every read misses until it fills again.                                    | Restart එකකට හෝ deploy එකකට පස්සේ හිස් cache එකක්. ආයෙ පිරෙනකම් හැම read එකක්ම miss වෙනවා.                                       |
| Out of memory (OOM)       | Redis’s error when a command needs more memory than maxmemory allows and nothing can be removed.                        | Command එකකට maxmemory ඉඩ දෙනවට වඩා memory ඕනේ වෙලා, අයින් කරන්න මුකුත් නැති වුණාම Redis දෙන error එක.                            |
| Critical dependency       | Something the app can’t work without. A cache shouldn’t be one: the real data is still in the database.                 | App එකට නැතුව වැඩ කරන්න බැරි දෙයක්. Cache එකක් එහෙම වෙන්න හොඳ නැහැ: ඇත්ත data තාමත් database එකේ තියෙනවා.                          |
| Fallback                  | What the app does when something fails, like reading the database when the cache doesn’t answer.                        | මොකක් හරි fail වුණාම app එක කරන දේ, cache එක උත්තර නොදෙනකොට database එක කියවනවා වගේ.                                           |
| Circuit breaker           | After repeated failures, stop calling a service for a while and use the fallback straight away.                         | Failures කීපයකට පස්සේ, service එකක් ටික වෙලාවකට call කරන එක නවත්තලා කෙලින්ම fallback එක පාවිච්චි කරන එක.                            |

## Message captions

| Message          | English                                           | සිංහල                                              |
| ---------------- | ------------------------------------------------- | ------------------------------------------------- |
| get-page         | Get the Kettle’s page                             | Kettle එකේ page එක දෙන්න                           |
| read-product     | Read product 42 from the database                 | Database එකෙන් product 42 කියවන්න                    |
| product-row      | The Kettle, price 100                             | Kettle එක, price 100                              |
| product-row-80   | The Kettle, price 80                              | Kettle එක, price 80                               |
| ok-page          | The Kettle’s page, at 100                         | Kettle එකේ page එක, 100 ට                         |
| ok-page-80       | The Kettle’s page, at 80                          | Kettle එකේ page එක, 80 ට                          |
| redis-ping       | Is the cache there?                               | Cache එක ඉන්නවද?                                   |
| redis-pong       | Yes: the cache answers                            | ඔව්: cache එක උත්තර දෙනවා                           |
| redis-get        | Is product 42 in the shared cache?                | Product 42 shared cache එකේ තියෙනවද?               |
| redis-nil        | Not in the cache (MISS)                           | Cache එකේ නැහැ (MISS)                             |
| redis-set        | Keep product 42 for five minutes                  | Product 42 විනාඩි පහකට තියාගන්න                       |
| redis-ok         | Stored                                            | තියාගත්තා                                           |
| redis-hit        | Product 42, as a string (HIT)                     | Product 42, string එකක් විදිහට (HIT)                 |
| redis-set-json   | Keep product 42, turned into JSON text            | Product 42 JSON text වලට හරවලා තියාගන්න             |
| redis-json       | Product 42 as JSON text: the date is a string now | Product 42 JSON text විදිහට: date එක දැන් string එකක් |
| redis-get-43     | Is product 43 in the cache?                       | Product 43 cache එකේ තියෙනවද?                      |
| redis-hit-43     | Product 43 (HIT)                                  | Product 43 (HIT)                                  |
| redis-get-44     | Is product 44 in the cache?                       | Product 44 cache එකේ තියෙනවද?                      |
| redis-hit-44     | Product 44 (HIT)                                  | Product 44 (HIT)                                  |
| redis-mget       | Get products 42, 43 and 44 in one command         | Products 42, 43, 44 එක command එකකින් ගන්න           |
| redis-mget-reply | All three products, in one reply                  | Products තුනම, එක reply එකක                        |
| patch-price      | Set the Kettle’s price to 80                      | Kettle එකේ price එක 80 කරන්න                       |
| update-price     | Write the new price                               | අලුත් price එක ලියන්න                                 |
| updated          | Price written                                     | Price එක ලිව්වා                                     |
| redis-del        | Delete product 42 from the shared cache           | Shared cache එකෙන් product 42 delete කරන්න          |
| redis-del-1      | Deleted: one key                                  | Delete කළා: key එකක්                               |
| ok-updated       | Price changed                                     | Price එක වෙනස් කළා                                 |
| redis-set-80     | Keep product 42 at 80 for five minutes            | 80 ට තියෙන product 42 විනාඩි පහකට තියාගන්න             |
| get-search       | Search the shop                                   | Shop එකේ search කරන්න                              |
| read-search      | Find the matching products                        | ගැළපෙන products හොයන්න                             |
| search-rows      | The matching products                             | ගැළපෙන products                                   |
| redis-get-search | Are these search results in the cache?            | මේ search results cache එකේ තියෙනවද?               |
| redis-set-search | Keep the search results for five minutes          | Search results විනාඩි පහකට තියාගන්න                   |
| ok-search        | The search results                                | Search results                                    |
| redis-hset       | Change just the price field of product 42         | Product 42 ගේ price field එක විතරක් වෙනස් කරන්න       |
| redis-hset-reply | Field updated                                     | Field එක update කළා                               |
| redis-incr       | Add one to the Kettle’s view count                | Kettle එකේ view count එකට එකක් එකතු කරන්න            |
| redis-incr-reply | The new count: 1013                               | අලුත් count එක: 1013                                |
| redis-oom        | Refused: the cache is out of memory               | ප්‍රතික්ෂේප කළා: cache එකේ memory ඉවරයි               |
| err-500          | The page failed, because the cache write threw    | Cache write එක throw කරපු නිසා page එක fail වුණා     |
| err-timeout      | The page failed, after waiting for the cache      | Cache එක එනකම් බලන් ඉඳලා page එක fail වුණා           |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge         | English                  | සිංහල                   |
| ------------- | ------------------------ | ---------------------- |
| turns         | to app 1, then app 2     | app 1, ඊට පස්සේ app 2   |
| uses-shared   | uses the shared cache    | shared cache පාවිච්චි     |
| same-cache    | the same cache           | එකම cache එක           |
| one-copy      | one copy for everyone    | හැමෝටම එක copy එකයි     |
| real-data     | still the real data      | ඇත්ත data තාම මෙතන      |
| miss-42       | MISS: product:42         | MISS: product:42       |
| query-50      | 1 query · 50 ms          | query 1යි · 50 ms       |
| set-ex        | SET … EX 300             | SET … EX 300           |
| hit-from-app1 | HIT from app 1’s load    | app 1 load කළ එක HIT   |
| not-asked     | not asked ✓              | ඇහුවේ නැහැ ✓            |
| stringify     | JSON.stringify(p)        | JSON.stringify(p)      |
| bytes         | bytes, not objects       | objects නෙවෙයි, bytes   |
| date-string   | updatedAt is a string    | updatedAt දැන් string   |
| in-process    | in-process: ~0 ms        | in-process: ~0 ms      |
| trip          | ~0.2 ms a trip           | trip එකකට ~0.2 ms      |
| db-50         | about 50 ms              | 50 ms විතර              |
| three-trips   | 3 keys, 3 trips          | keys 3, trips 3        |
| mget          | MGET: 1 trip             | MGET: trip 1යි          |
| price-change  | price 100 → 80           | price 100 → 80         |
| price-80      | price = 80               | price = 80             |
| del-42        | DEL product:42           | DEL product:42         |
| loads-80      | MISS → loads 80          | MISS → 80 load කරනවා   |
| eighty-ok     | 80 ✓                     | 80 ✓                   |
| searches      | 200,000 searches         | searches 200,000       |
| maxmemory     | maxmemory 100mb          | maxmemory 100mb        |
| lru-goes      | allkeys-lru: old keys go | allkeys-lru: අයින් වෙනවා |
| load-again    | gone? load it again      | ගියාද? ආයෙත් load        |
| hset          | HSET: just the price     | HSET: price එක විතරයි    |
| incr          | INCR views:42            | INCR views:42          |
| types         | strings, hashes, sets…   | strings, hashes, sets… |
| no-reach      | can’t reach the cache ✓  | cache එකට යන්න බැහැ ✓   |
| restarted     | restarted: empty         | restart වුණා: හිස්        |
| misses        | MISS, MISS, MISS         | MISS, MISS, MISS       |
| every-read    | every read, for now      | දැනට හැම read එකම      |
| refilled      | refilled by reads        | reads එක්ක පිරෙනවා       |
| noeviction    | noeviction: full         | noeviction: පිරිලා       |
| oom           | SET → OOM error          | SET → OOM error        |
| page-failed   | page failed ✗            | page එක fail ✗         |
| get-works     | GET still works          | GET නම් වැඩ ✓           |
| room-made     | allkeys-lru: room made   | allkeys-lru: ඉඩ හැදුණා  |
| log-go-on     | set failed? log, go on   | set fail? log, දිගටම    |
| page-loads    | page loads ✓             | page එක load වුණා ✓     |
| not-answering | not answering ✗          | උත්තර දෙන්නේ නැහැ ✗      |
| waits-5s      | waits 5 s, then fails    | 5 s ඉඳලා fail වෙනවා    |
| timed-out     | page timed out ✗         | page එක time out ✗     |
| up-not-asked  | up, but not asked        | වැඩ, ඒත් අහන්නේ නැහැ     |
| short-wait    | cache: 50 ms, then DB    | cache: 50 ms, පස්සේ DB  |
| serving-all   | serving every read       | හැම read එකම මෙතනින්     |
| slower        | page ✓, a bit slower     | page ✓, ටිකක් හෙමින්       |
