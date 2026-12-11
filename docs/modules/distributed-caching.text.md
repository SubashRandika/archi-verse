# Distributed Caching module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/distributed-caching/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [distributed-caching.md](distributed-caching.md).

---

## Main path

## Splitting the fridge · Fridge එක බෙදන එක

### 1. One fridge isn’t enough · එක fridge එකක් මදි

**Watch:** Every read goes to one cache server, and it’s overwhelmed (“full, and busy”). Then the keys are split over three servers (“1/3 of the keys”, “another 1/3”, “the last 1/3”).

**බලන්න:** හැම read එකක්ම යන්නේ එක cache server එකකට, ඒකට දරාගන්න බැහැ (“පිරිලා, busy”). ඊට පස්සේ keys ටික servers තුනකට බෙදනවා (“keys වලින් 1/3”, “තව 1/3ක්”, “අන්තිම 1/3”).

#### Beginner

**In simple words**

The restaurant got famous! The one big walk-in fridge is packed full, and there’s a queue of cooks at its door. So the restaurant builds two more. Now there are three fridges, and each one holds some of the boxes. More room, and three doors instead of one.

**Like in real life**

A supermarket that opens more checkouts when the queue gets too long.

**සරලව කිව්වොත්**

Restaurant එක ප්‍රසිද්ධ වුණා! තියෙන එකම ලොකු walk-in fridge එක පිරිලා, දොර ළඟ කෝකියන්ගේ queue එකක්. ඉතින් restaurant එක තව දෙකක් හදනවා. දැන් fridges තුනයි, එක එක fridge එකේ boxes වලින් කොටසක්. ඉඩත් වැඩියි, දොරවල් එකක් වෙනුවට තුනක්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Queue එක දිග වැඩි වුණාම තව checkouts අරින supermarket එකක්.

#### Advanced

**How it works**

- **One server runs out of three things:** memory, the traffic it can answer, and luck. It’s a single point of failure (general).
- **A distributed cache:** splits the keys over several servers. Each key lives on one of them, which is called sharding (Redis docs). More in Sharding.
- **It adds up:** a Redis Cluster with N servers can be expected to perform like one server “multiplied by N” (Redis Cluster spec).
- **A bigger server helps for a while:** it’s still one server, and one day the biggest isn’t big enough (general).

**Example**

_Too big for one_

```
keys to cache: 30 GB
1 server of 16 GB:   ✗ doesn't fit
3 servers of 16 GB:  ✓ 10 GB each
```

**මෙය වැඩ කරන හැටි**

- **එක server එකකට දේවල් තුනක් ඉවර වෙනවා:** memory, උත්තර දෙන්න පුළුවන් traffic ප්‍රමාණය, ඒ වගේම වාසනාව. ඒක single point of failure එකක් (general).
- **Distributed cache එකක්:** keys ටික servers කීපයකට බෙදනවා. හැම key එකක්ම ඒවායින් එකක ඉන්නවා, ඒකට sharding කියනවා (Redis docs). වැඩි විස්තර Sharding එකේ.
- **ඒක එකතු වෙනවා:** servers N ක් තියෙන Redis Cluster එකක් එක server එකක් වගේ “multiplied by N” වැඩ කරයි කියලා බලාපොරොත්තු වෙන්න පුළුවන් (Redis Cluster spec).
- **ලොකු server එකක් ටික කාලෙකට උදව් වෙනවා:** තාමත් එක server එකයි, දවසක ලොකුම එකත් මදි වෙනවා (general).

**උදාහරණය**

_එකකට ලොකු වැඩියි_

```
keys to cache: 30 GB
1 server of 16 GB:   ✗ doesn't fit
3 servers of 16 GB:  ✓ 10 GB each
```

_Words to know:_ Distributed cache, Sharding · _Message:_ Is the Kettle in this cache?

---

### 2. Which fridge? · මොන fridge එකද?

**Watch:** Kai asks for the Kettle. The app server does a small sum on the key (“hash(product:42) → C”) and goes straight to Cache C (“the Kettle: HIT”). Another page needs the Toaster, and the same sum points somewhere else (“the Toaster: HIT”).

**බලන්න:** Kai Kettle එක ඉල්ලනවා. App server එක key එකට පොඩි ගණනක් හදලා (“hash(product:42) → C”) කෙලින්ම Cache C එකට යනවා (“Kettle එක: HIT”). තව page එකකට Toaster එක ඕනේ, ඒ ගණනම වෙන තැනක් පෙන්නනවා (“Toaster එක: HIT”).

#### Beginner

**In simple words**

Three fridges! How does a cook know which one to open? There’s a secret rule: do a little sum with the letters on the label. The sum for “Kettle” always comes out as fridge C. Every cook knows the rule, so nobody ever has to ask, and nobody has to look in all three.

**Like in real life**

School lockers given out by the first letter of your name. Anyone who knows your name can find your locker.

**සරලව කිව්වොත්**

Fridges තුනයි! කෝකියෙක් දන්නේ කොහොමද කොයි එකද අරින්නේ කියලා? රහස් rule එකක් තියෙනවා: label එකේ අකුරු වලින් පොඩි ගණනක් හදන්න. “Kettle” වලට ගණන හැම වෙලේම එන්නේ fridge C. හැම කෝකියෙක්ම rule එක දන්නවා, ඉතින් කවුරුත් අහන්න ඕනේ නැහැ, තුනම බලන්නත් ඕනේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ නමේ මුල් අකුරෙන් දෙන ඉස්කෝලේ lockers. ඔයාගේ නම දන්න ඕනෑම කෙනෙක්ට ඔයාගේ locker එක හොයාගන්න පුළුවන්.

#### Advanced

**How it works**

- **A hash function:** turns a key into a number, and always the same number for the same key (general).
- **The simplest rule:** hash(key) mod n, where n is the number of servers (AWS).
- **Nobody keeps a list:** every app server does the same sum and gets the same answer (general). That’s why this scene draws only one.
- **With Memcached, this is all there is:** the client picks the server, and the servers “are unaware of each other” (Memcached docs).
- **The keys spread evenly:** 100,000 product keys over three servers came out as 33.3%, 33.4% and 33.3% (tried out, with Redis’s own hash).

**Example**

_Picking a server_

```
const nodes = [cacheA, cacheB, …];
const i = hash(key) % nodes.length;
const p = await nodes[i].get(key);
```

**මෙය වැඩ කරන හැටි**

- **Hash function එකක්:** key එකක් ඉලක්කමකට හරවනවා, එකම key එකට හැම වෙලේම එකම ඉලක්කම (general).
- **සරලම rule එක:** hash(key) mod n, මෙතන n කියන්නේ servers ගාණ (AWS).
- **කවුරුත් list එකක් තියාගන්නේ නැහැ:** හැම app server එකක්ම එකම ගණන හදලා එකම උත්තරය ගන්නවා (general). මේ scene එකේ app server එකක් විතරක් ඇඳලා තියෙන්නේ ඒකයි.
- **Memcached වල තියෙන්නේ මෙච්චරයි:** server එක තෝරන්නේ client එක, servers “are unaware of each other” (Memcached docs).
- **Keys සමානව බෙදෙනවා:** servers තුනකට product keys 100,000ක් බෙදුණේ 33.3%, 33.4% සහ 33.3% විදිහට (Redis ගේම hash එකෙන් try කරලා බැලුවා).

**උදාහරණය**

_Server එකක් තෝරන එක_

```
const nodes = [cacheA, cacheB, …];
const i = hash(key) % nodes.length;
const p = await nodes[i].get(key);
```

_Words to know:_ Hash function · _Message:_ The Kettle, from the cache (HIT)

---

### 3. Adding a fridge · තව fridge එකක් එකතු කරන එක

**Watch:** The sale is coming, so a fourth server joins (“new, and empty”). With the simple rule, almost every key now belongs somewhere else (“% 4: 75% of keys move”), and the database gets the misses (“a flood of misses”). A better rule moves only what it must (“better: only 25% move”, “takes its 1/4”).

**බලන්න:** Sale එක ළඟයි, ඉතින් හතරවෙනි server එකක් එනවා (“අලුත්, හිස්”). සරල rule එකත් එක්ක, හැම key එකක්ම වගේ දැන් අයිති වෙන තැනකට (“% 4: keys 75% මාරුයි”), misses ඔක්කොම database එකට (“misses ගොඩක්!”). හොඳ rule එකක් මාරු කරන්නේ ඕනේම ටික විතරයි (“මේක හොඳයි: 25% විතරයි”, “1/4ක් ගන්නවා”).

#### Beginner

**In simple words**

The restaurant buys a fourth fridge. But now the secret sum comes out different for almost everything! The cooks open fridge A for the soup, and it isn’t there any more, so back to the storeroom they run. What a mess. A better rule: the new fridge takes a few boxes from each of the others, and everything else stays where it was.

**Like in real life**

When a new pupil joins the class, you don’t make everyone change seats. A few people shuffle up, and that’s it.

**සරලව කිව්වොත්**

Restaurant එක හතරවෙනි fridge එකක් ගන්නවා. ඒත් දැන් රහස් ගණන හැමදේකටම වගේ වෙනස් උත්තරයක් දෙනවා! කෝකියෝ soup එකට fridge A අරිනවා, ඒක එතන නැහැ, ආයෙත් storeroom එකට දුවනවා. මහා අවුලක්. හොඳ rule එකක්: අලුත් fridge එක අනිත් හැම එකකින්ම boxes ටිකක් ගන්නවා, අනිත් ඔක්කොම තිබ්බ තැනම.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පන්තියට අලුත් ළමයෙක් ආවම, හැමෝටම තැන් මාරු කරන්න කියන්නේ නැහැ. කීප දෙනෙක් පොඩ්ඩක් එහා මෙහා වෙනවා, එච්චරයි.

#### Advanced

**How it works**

- **hash(key) mod n breaks when n changes:** (n − 1)/n of the keys move, so 75% when going from three servers to four (AWS). It came out as 75.0% (tried out).
- **It hurts at the worst time:** you add servers because you’re busy, and the misses land on a database “which is already overloaded” (AWS).
- **Consistent hashing:** moves only about 1/n of the keys (AWS). Servers and keys sit around a ring, and each key belongs to the next server along, so a new server only takes keys from its neighbours (general). 24.5% moved, all of them to Cache D (tried out).
- **Check your client:** AWS recommends consistent hashing for Memcached, and some clients have it off by default (AWS).

**Example**

_How many keys move_

```
3 → 4 servers, 100,000 keys
hash mod n:         75.0% move
consistent hashing: 24.5% move
hash slots:         25.0% move
```

**මෙය වැඩ කරන හැටි**

- **n වෙනස් වුණාම hash(key) mod n කැඩෙනවා:** keys වලින් (n − 1)/n ක් මාරු වෙනවා, ඉතින් servers තුනේ ඉඳන් හතරට යනකොට 75%ක් (AWS). අපිට ආවෙත් 75.0% (try කරලා බැලුවා).
- **ඒක රිදෙන්නේ නරකම වෙලාවට:** servers එකතු කරන්නේ busy නිසා, ඉතින් misses වැටෙන්නේ “which is already overloaded” database එකකට (AWS).
- **Consistent hashing:** මාරු කරන්නේ keys වලින් 1/n ක් විතර (AWS). Servers සහ keys රවුමක ඉන්නවා, හැම key එකක්ම අයිති ඊළඟට තියෙන server එකට, ඉතින් අලුත් server එකක් keys ගන්නේ අල්ලපු ඒවායින් විතරයි (general). 24.5%ක් මාරු වුණා, ඔක්කොම Cache D එකට (try කරලා බැලුවා).
- **ඔයාගේ client එක බලන්න:** Memcached වලට AWS consistent hashing නිර්දේශ කරනවා, සමහර clients වල ඒක default විදිහට off (AWS).

**උදාහරණය**

_Keys කීයක් මාරු වෙනවද_

```
3 → 4 servers, 100,000 keys
hash mod n:         75.0% move
consistent hashing: 24.5% move
hash slots:         25.0% move
```

_Words to know:_ Consistent hashing · _Message:_ Not in this cache (MISS)

---

## How Redis Cluster does it · Redis Cluster එක ඒක කරන විදිහ

### 4. 16,384 slots · Slots 16,384ක්

**Watch:** Back to three servers, this time as a Redis Cluster. Each one owns a range of numbered slots (“slots 0–5460”, “slots 5461–10922”, “slots 10923–16383”). The app server works out the Kettle’s slot (“product:42 → slot 12456”), sees on its map that Cache C has it, and asks there.

**බලන්න:** ආයෙත් servers තුනට, මේ පාර Redis Cluster එකක් විදිහට. එක එකාට අංක දාපු slots range එකක් අයිතියි (“slots 0–5460”, “slots 5461–10922”, “slots 10923–16383”). App server එක Kettle එකේ slot එක හොයාගෙන (“product:42 → slot 12456”), ඒක Cache C එකේ කියලා map එකෙන් බලලා, එතනින් අහනවා.

#### Beginner

**In simple words**

Now imagine 16,384 tiny numbered shelves, shared out between the fridges. The sum on the label gives a shelf number, and that never changes: the Kettle is always shelf 12456. A chart on the wall says which fridge has which shelves. If a new fridge comes, you move some shelves over, and fix the chart.

**Like in real life**

House numbers and post vans. Your house number never changes, even when a different van takes over your street.

**සරලව කිව්වොත්**

දැන් හිතන්න අංක දාපු පුංචි racks 16,384ක් fridges අතරේ බෙදලා කියලා. Label එකේ ගණනෙන් rack අංකයක් එනවා, ඒක කවදාවත් වෙනස් වෙන්නේ නැහැ: Kettle එක හැම වෙලේම rack 12456. කොයි fridge එකේ කොයි racks ද කියලා බිත්තියේ chart එකක තියෙනවා. අලුත් fridge එකක් ආවම, racks ටිකක් එහාට ගෙනිහින් chart එක හදනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගෙවල් අංකයි තැපැල් van එකයි. ඔයාගේ පාර වෙන van එකකට දුන්නත්, ඔයාගේ ගෙදර අංකය වෙනස් වෙන්නේ නැහැ.

#### Advanced

**How it works**

- **Two steps instead of one:** key → slot never changes, and slot → server can. Adding a server moves some slots to it, with no downtime (Redis docs).
- **The sum:** CRC16(key) mod 16384 (Redis Cluster spec). It isn’t consistent hashing, “but a different form of sharding” (Redis docs).
- **The client keeps the map:** it knows which server has which slots, so it normally asks the right one first time. There’s no proxy in between (Redis Cluster spec).
- **Real slots:** 42 is in 12456, 43 in 8329 and 44 in 4206, so these three live on three different servers (tried out). Step 6 needs that.

**Example**

_From key to server_

```
slot = CRC16(key) mod 16384
product:44 →  4206 → Cache A
product:43 →  8329 → Cache B
product:42 → 12456 → Cache C
```

**මෙය වැඩ කරන හැටි**

- **පියවර එකක් වෙනුවට දෙකක්:** key → slot කවදාවත් වෙනස් වෙන්නේ නැහැ, slot → server වෙනස් වෙන්න පුළුවන්. Server එකක් එකතු කළාම slots ටිකක් ඒකට යනවා, downtime එකක් නැතුව (Redis docs).
- **ගණන:** CRC16(key) mod 16384 (Redis Cluster spec). ඒක consistent hashing නෙවෙයි, “but a different form of sharding” (Redis docs).
- **Map එක තියාගන්නේ client එක:** කොයි server එකේ කොයි slots ද කියලා ඒක දන්නවා, ඉතින් සාමාන්‍යයෙන් පළවෙනි පාරම හරි එකෙන් අහනවා. මැද proxy එකක් නැහැ (Redis Cluster spec).
- **ඇත්ත slots:** 42 තියෙන්නේ 12456 එකේ, 43 8329 එකේ, 44 4206 එකේ, ඉතින් මේ තුන ඉන්නේ servers තුනක (try කරලා බැලුවා). Step 6 එකට ඒක ඕනේ.

**උදාහරණය**

_Key එකේ ඉඳන් server එකට_

```
slot = CRC16(key) mod 16384
product:44 →  4206 → Cache A
product:43 →  8329 → Cache B
product:42 → 12456 → Cache C
```

_Words to know:_ Hash slot, Redis Cluster · _Message:_ Is the Kettle in this cache?

---

### 5. Asking the wrong one · වැරදි එකෙන් අහන එක

**Watch:** Some of Cache B’s slots move to Cache D, and the Mug’s slot is one of them (“slot 8329 lives here”). The app server’s map is out of date, so it asks Cache B, which points the way (“MOVED 8329 → D”). The app server fixes its map (“map updated”) and asks Cache D (“the Mug: HIT”).

**බලන්න:** Cache B එකේ slots ටිකක් Cache D එකට යනවා, Mug එකේ slot එකත් ඒ අතරේ (“slot 8329 දැන් මෙතන”). App server එකේ map එක පරණයි, ඉතින් ඒක Cache B එකෙන් අහනවා, Cache B පාර පෙන්නනවා (“MOVED 8329 → D”). App server එක map එක හදාගෙන (“map එක update කළා”) Cache D එකෙන් අහනවා (“Mug එක: HIT”).

#### Beginner

**In simple words**

A cook opens fridge B for the Mug’s box. “Not here any more,” says a note on the shelf. “Shelf 8329 moved to fridge D!” The cook goes to fridge D, and fixes their copy of the chart, so next time they’ll go straight there.

**Like in real life**

A sign on a shop door that says “We’ve moved to number 12!”

**සරලව කිව්වොත්**

කෝකියෙක් Mug එකේ box එකට fridge B අරිනවා. “දැන් මෙතන නැහැ,” rack එකේ note එකක් තියෙනවා. “Rack 8329 fridge D එකට ගියා!” කෝකියා fridge D එකට ගිහින්, තමන්ගේ chart එකත් හදාගන්නවා, ඉතින් ඊළඟ පාර කෙලින්ම එතනට.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“අපි අංක 12ට ගියා!” කියලා කඩේ දොරේ ගහපු board එකක්.

#### Advanced

**How it works**

- **MOVED is a signpost:** the server doesn’t fetch the key for you. It answers with the slot and the right server, and the client asks again (Redis Cluster spec).
- **Then the client refreshes its whole map:** usually several slots moved at once (Redis Cluster spec).
- **node-redis does this for you:** createCluster finds every server from a few rootNodes, and follows up to 16 redirects (node-redis docs).
- **Nothing is lost:** moving a slot moves its keys too. While a slot is still on its way, a server may answer ASK, which means “ask there, just this once” (Redis Cluster spec).

**Example**

_A client for a whole cluster_

```
const cache = await createCluster({
  rootNodes: [
    { url: "redis://cache-a:6379" },
    { url: "redis://cache-b:6379" },
  ],
})
  .on("error", (e) => log.warn(e))
  .connect();
```

**මෙය වැඩ කරන හැටි**

- **MOVED කියන්නේ පාර පෙන්නන board එකක්:** server එක ඔයා වෙනුවෙන් key එක ගේන්නේ නැහැ. Slot එකයි හරි server එකයි කියනවා, client එක ආයෙත් අහනවා (Redis Cluster spec).
- **ඊට පස්සේ client එක මුළු map එකම අලුත් කරනවා:** සාමාන්‍යයෙන් slots කීපයක් එකපාර මාරු වෙලා (Redis Cluster spec).
- **node-redis ඔයා වෙනුවෙන් මේක කරනවා:** createCluster එක rootNodes කීපයකින් හැම server එකක්ම හොයාගන්නවා, redirects 16ක් වෙනකම් යනවා (node-redis docs).
- **මුකුත් නැති වෙන්නේ නැහැ:** slot එකක් මාරු වෙනකොට ඒකේ keys ත් යනවා. Slot එක තාම යන ගමන් නම්, server එක ASK කියන්න පුළුවන්, ඒ කියන්නේ “මේ පාර විතරක් එතනින් අහන්න” (Redis Cluster spec).

**උදාහරණය**

_මුළු cluster එකටම client එකක්_

```
const cache = await createCluster({
  rootNodes: [
    { url: "redis://cache-a:6379" },
    { url: "redis://cache-b:6379" },
  ],
})
  .on("error", (e) => log.warn(e))
  .connect();
```

_Words to know:_ Resharding, MOVED redirect · _Message:_ That slot is on Cache D now

---

### 6. Keys that belong together · එකට ඉන්න ඕනේ keys

**Watch:** A page needs three products, so the app server asks for all three at once (“MGET 42, 43, 44”). They live on three different servers, so Cache C refuses (“CROSSSLOT ✗”). Three separate requests, sent together, work fine (“3 GETs, side by side”). Keys that share a tag do stay together (“{42}: one slot ✓”).

**බලන්න:** Page එකකට products තුනක් ඕනේ, ඉතින් app server එක තුනම එකපාර ඉල්ලනවා (“MGET 42, 43, 44”). ඒවා ඉන්නේ servers තුනක, ඉතින් Cache C ප්‍රතික්ෂේප කරනවා (“CROSSSLOT ✗”). වෙන වෙනම requests තුනක් එකපාර යැව්වම හරියනවා (“GET 3ක් එකපාර”). එකම tag එක තියෙන keys නම් එකට ඉන්නවා (“{42}: slot එකයි ✓”).

#### Beginner

**In simple words**

A cook wants the Kettle, the Mug and the Toaster boxes in one trip. But they’re in three different fridges, so one trip to one fridge can’t work! Instead, three helpers go at the same time. And for things that always go together, like a pot and its lid, you put the same sticker on both, so they’re always in the same fridge.

**Like in real life**

Asking for shoes, bread and stamps in one shop. You can’t, but three friends can each go to one.

**සරලව කිව්වොත්**

කෝකියෙක්ට Kettle, Mug, Toaster boxes තුනම එක ගමනින් ඕනේ. ඒත් ඒවා fridges තුනක, ඉතින් එක fridge එකකට එක ගමනක් ගියාට වැඩක් නැහැ! ඒ වෙනුවට helpers තුන්දෙනෙක් එකපාර යනවා. ඒ වගේම හැම වෙලේම එකට යන දේවල් වලට, වළඳකුයි පියනයි වගේ, දෙකේම එකම sticker එක ගහනවා, ඉතින් ඒවා හැම වෙලේම එකම fridge එකේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සපත්තු, පාන්, මුද්දර තුනම එක කඩේකින් ඉල්ලන එක. බැහැ, ඒත් යාළුවෝ තුන්දෙනෙක්ට එක එක කඩේට යන්න පුළුවන්.

#### Advanced

**How it works**

- **One command, one slot:** if the keys are in different slots, Redis answers “CROSSSLOT Keys in request don’t hash to the same slot” (Redis source). node-redis sends an MGET to the server of its first key (node-redis docs).
- **For unrelated keys:** send one GET each, all at once. It takes about as long as one trip (general).
- **Hash tags keep related keys together:** if a key has {…}, only that part is hashed (Redis Cluster spec). product:{42}:info and product:{42}:reviews are both in slot 8000 (tried out).
- **Don’t tag everything the same:** it would all land on one server, which undoes the whole point (general).

**Example**

_Many keys at once_

```
// ✗ different slots: CROSSSLOT
await cache.mGet([
  "product:42", "product:43",
]);
// ✓ one GET each, all at once
await Promise.all(
  keys.map((k) => cache.get(k)),
);
// ✓ same tag, same slot
await cache.mGet([
  "product:{42}:info",
  "product:{42}:reviews",
]);
```

**මෙය වැඩ කරන හැටි**

- **එක command එකකට එක slot එකයි:** keys තියෙන්නේ වෙනස් slots වල නම්, Redis දෙන උත්තරය “CROSSSLOT Keys in request don’t hash to the same slot” (Redis source). node-redis MGET එකක් යවන්නේ ඒකේ පළවෙනි key එකේ server එකට (node-redis docs).
- **සම්බන්ධයක් නැති keys වලට:** එකකට GET එකක් ගානේ, ඔක්කොම එකපාර යවන්න. එක trip එකක් තරම් වෙලාවක් තමයි යන්නේ (general).
- **Hash tags සම්බන්ධ keys එකට තියාගන්නවා:** key එකේ {…} තියෙනවා නම්, hash කරන්නේ ඒ කොටස විතරයි (Redis Cluster spec). product:{42}:info සහ product:{42}:reviews දෙකම slot 8000 එකේ (try කරලා බැලුවා).
- **හැමදේටම එකම tag එක ගහන්න එපා:** ඔක්කොම එක server එකකට යනවා, එතකොට බෙදපු එකේ තේරුමක් නැහැ (general).

**උදාහරණය**

_Keys ගොඩක් එකපාර_

```
// ✗ different slots: CROSSSLOT
await cache.mGet([
  "product:42", "product:43",
]);
// ✓ one GET each, all at once
await Promise.all(
  keys.map((k) => cache.get(k)),
);
// ✓ same tag, same slot
await cache.mGet([
  "product:{42}:info",
  "product:{42}:reviews",
]);
```

_Words to know:_ Hash tag · _Message:_ Refused: the keys are in different slots

---

## When a fridge breaks · Fridge එකක් කැඩුණාම

### 7. A spare copy · අමතර copy එකක්

**Watch:** A replica keeps a copy of everything in Cache C (“copies Cache C”). Cache C stops (“stopped ✗”). The other servers agree that it’s gone (“C is gone: agreed”), and the replica takes over (“in charge now ✓”). Kai’s Kettle comes from there.

**බලන්න:** Replica එකක් Cache C එකේ හැමදේකම copy එකක් තියාගන්නවා (“Cache C copy කරනවා”). Cache C නවතිනවා (“නැවතුණා ✗”). අනිත් servers ඒක නැහැ කියලා එකඟ වෙනවා (“C නැහැ: එකඟයි”), replica එක භාරගන්නවා (“දැන් භාරගත්තා ✓”). Kai ගේ Kettle එක එන්නේ එතනින්.

#### Beginner

**In simple words**

Next to fridge C stands a spare fridge, and a helper copies every box from C into it. One day fridge C breaks! The other fridges take a vote: “Is C really broken?” “Yes!” So the spare takes over, and the cooks hardly notice.

**Like in real life**

An understudy in a play, who has learnt all the lines and steps in when the actor is ill.

**සරලව කිව්වොත්**

Fridge C ළඟ අමතර fridge එකක් තියෙනවා, helper කෙනෙක් C එකේ හැම box එකක්ම ඒකට copy කරනවා. දවසක් fridge C කැඩෙනවා! අනිත් fridges ඡන්දයක් තියනවා: “C ඇත්තටම කැඩිලද?” “ඔව්!” ඉතින් අමතර එක භාරගන්නවා, කෝකියන්ට දැනෙන්නෙවත් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

නාට්‍යයක හැම line එකක්ම පාඩම් කරගෙන ඉන්න, නළුවා අසනීප වුණාම වේදිකාවට යන understudy කෙනෙක්.

#### Advanced

**How it works**

- **A replica:** copies its primary all the time. The Redis docs call the primary the “master” (Redis docs).
- **Failover:** when most of the primaries can’t reach one for the node timeout (15 seconds by default), one of its replicas is elected to replace it, usually within another second or two (redis.conf; Redis Cluster spec).
- **Until then, those keys can’t be read:** by default, the other servers may refuse for a moment too (redis.conf; the scenario “No spare fridge”). Treat it like any cache failure, with a fallback to the database (In-Memory Caching).
- **It takes a vote:** you need at least three primaries. Redis recommends six servers, three primaries with a replica each (Redis docs).
- **Without Redis Cluster:** Redis Sentinel does the same job (Redis docs). More in Replication.

**Example**

_Three primaries, three replicas_

```
# redis.conf, on all six servers
cluster-enabled yes
cluster-node-timeout 15000
# 3 primaries + 3 replicas
```

**මෙය වැඩ කරන හැටි**

- **Replica එකක්:** ඒකේ primary එක හැම වෙලේම copy කරනවා. Redis docs වල primary එකට කියන්නේ “master” කියලා (Redis docs).
- **Failover:** primaries වලින් වැඩි ගාණකට node timeout එක (default තත්පර 15) යනකම් එකකට කතා කරන්න බැරි වුණොත්, ඒකේ replica එකක් තෝරගෙන මාරු කරනවා, සාමාන්‍යයෙන් තව තත්පරයකින් දෙකකින් (redis.conf; Redis Cluster spec).
- **ඒ වෙනකම් ඒ keys කියවන්න බැහැ:** default විදිහට අනිත් servers ත් පොඩි වෙලාවකට ප්‍රතික්ෂේප කරන්න පුළුවන් (redis.conf; “අමතර fridge එකක් නැහැ” scenario එක). ඕනෑම cache failure එකක් වගේ ගන්න, database එකට fallback එකක් එක්ක (In-Memory Caching).
- **ඒකට ඡන්දයක් ඕනේ:** අඩුම ගානේ primaries තුනක් ඕනේ. Redis නිර්දේශ කරන්නේ servers හයක්, primaries තුනයි එකකට replica එක ගානෙයි (Redis docs).
- **Redis Cluster නැතුව:** Redis Sentinel ඒ වැඩේම කරනවා (Redis docs). වැඩි විස්තර Replication එකේ.

**උදාහරණය**

_Primaries තුනයි, replicas තුනයි_

```
# redis.conf, on all six servers
cluster-enabled yes
cluster-node-timeout 15000
# 3 primaries + 3 replicas
```

_Words to know:_ Replica, Failover · _Message:_ A copy of the Kettle, for the replica

---

### 8. What you can still lose · තාමත් නැති වෙන්න පුළුවන් දේ

**Watch:** The sale starts. The app server writes the new price (“price = 80”) and deletes the old copy (“DEL: OK”). Then Cache C stops before its replica hears about it (“stopped ✗”). The replica takes over with the old copy (“still has 100”), and Kai sees it (“100, until TTL ends”).

**බලන්න:** Sale එක පටන් ගන්නවා. App server එක අලුත් price එක ලියනවා (“price = 80”), පරණ copy එක delete කරනවා (“DEL: OK”). ඊට පස්සේ replica එකට ඒක දැනගන්න කලින් Cache C නවතිනවා (“නැවතුණා ✗”). Replica එක පරණ copy එකත් එක්ක භාරගන්නවා (“තාම 100”), Kai ට පේන්නෙත් ඒක (“100, TTL ඉවර වෙනකම්”).

#### Beginner

**In simple words**

A cook throws the old soup out of fridge C. But before the helper can throw it out of the spare fridge too, fridge C breaks! The spare takes over, and it still has the old soup. Luckily every box has a “use by” sticker, so the old soup doesn’t stay for long.

**Like in real life**

Taking a photo of the whiteboard just before someone corrects it. Your photo still shows the mistake.

**සරලව කිව්වොත්**

කෝකියෙක් fridge C එකේ පරණ soup එක විසි කරනවා. ඒත් helper ට අමතර fridge එකෙනුත් ඒක විසි කරන්න කලින් fridge C කැඩෙනවා! අමතර එක භාරගන්නවා, ඒකේ තාමත් පරණ soup එක. වාසනාවට හැම box එකකම “use by” sticker එකක් තියෙනවා, ඉතින් පරණ soup එක වැඩි වෙලා තියෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Whiteboard එකේ වැරැද්දක් හදන්න පොඩ්ඩකට කලින් photo එකක් ගන්න එක. ඔයාගේ photo එකේ තාමත් වැරැද්ද.

#### Advanced

**How it works**

- **Copying happens afterwards:** the primary says OK first, and tells its replicas next. If it crashes in between, the change is gone, even though it was confirmed (Redis docs).
- **For a cache, that’s usually fine:** the real data is in the database, and the lifetime limits how long an old copy lasts (general). So always set one.
- **WAIT:** makes a loss less likely, by waiting for replicas to confirm. It doesn’t make it impossible (Redis docs).
- **A network split can lose changes too:** a primary that’s cut off from the rest may keep saying OK until the node timeout (Redis Cluster spec). More in CAP Theorem and Eventual Consistency.

**Example**

_Confirmed, and still lost_

```
app → C:  DEL product:42
C → app:  OK
          C crashes here ✗
replica:  product:42 = 100 (old)
EX 300:   gone within 5 minutes
```

**මෙය වැඩ කරන හැටි**

- **Copy කරන්නේ පස්සේ:** primary එක මුලින් OK කියනවා, ඊට පස්සේ replicas වලට කියනවා. මැදදී crash වුණොත්, confirm කරපු වෙනසත් නැති වෙනවා (Redis docs).
- **Cache එකකට නම් සාමාන්‍යයෙන් කමක් නැහැ:** ඇත්ත data database එකේ, පරණ copy එකක් තියෙන කාලේ lifetime එකෙන් සීමා වෙනවා (general). ඉතින් හැම වෙලේම lifetime එකක් දාන්න.
- **WAIT:** replicas confirm කරනකම් ඉන්න නිසා, නැති වෙන්න තියෙන ඉඩ අඩු වෙනවා. සම්පූර්ණයෙන්ම නවතින්නේ නැහැ (Redis docs).
- **Network split එකකිනුත් වෙනස්කම් නැති වෙන්න පුළුවන්:** අනිත් ඒවායින් වෙන් වුණ primary එකක් node timeout එක වෙනකම් OK කියන්න පුළුවන් (Redis Cluster spec). වැඩි විස්තර CAP Theorem සහ Eventual Consistency වල.

**උදාහරණය**

_Confirm කළා, ඒත් නැති වුණා_

```
app → C:  DEL product:42
C → app:  OK
          C crashes here ✗
replica:  product:42 = 100 (old)
EX 300:   gone within 5 minutes
```

_Words to know:_ Asynchronous replication · _Message:_ Delete the Kettle from the cache

---

## Scenarios

## Scenario: The hot key · Hot key එක

Everyone wants the same thing, so one cache server is swamped while the others sit idle.

හැමෝටම ඕනේ එකම දේ, ඉතින් එක cache server එකක් හිරවෙනවා, අනිත් ඒවා නිකන් ඉන්නවා.

### 1. Everyone wants the Kettle · හැමෝටම ඕනේ Kettle එක

**Watch:** The Kettle is on TV, and every request is for the same key (“the Kettle’s on TV!”). They all go to Cache C (“all for product:42”), while the other servers have nothing to do (“idle”, “idle too”).

**බලන්න:** Kettle එක TV එකේ, හැම request එකක්ම එකම key එකට (“Kettle එක TV එකේ!”). ඔක්කොම යන්නේ Cache C එකට (“ඔක්කොම product:42 ට”), අනිත් servers වලට කරන්න දෙයක් නැහැ (“වැඩ නැහැ”, “මෙතනත් වැඩ නැහැ”).

#### Beginner

**In simple words**

Suddenly everybody wants Kettle soup. There are four fridges, but the Kettle box is only in fridge C! So there’s a huge queue at C, and nobody at the others. Buying a fifth fridge won’t help one bit.

**Like in real life**

A theme park with ten rides, and everyone queuing for the new one.

**සරලව කිව්වොත්**

එකපාරටම හැමෝටම Kettle soup ඕනේ. Fridges හතරක් තියෙනවා, ඒත් Kettle box එක තියෙන්නේ fridge C එකේ විතරයි! ඉතින් C ළඟ මහා queue එකක්, අනිත් ඒවා ළඟ කවුරුත් නැහැ. පස්වෙනි fridge එකක් ගත්තත් කිසිම වැඩක් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Rides දහයක් තියෙන theme park එකක, හැමෝම අලුත් එකට queue එකේ.

#### Advanced

**How it works**

- **One key lives on one server:** all of its traffic goes there (Redis Cluster spec).
- **Adding servers doesn’t help:** splitting the keys can’t split one key (general).
- **How to spot one:** Redis 8.6 and later have HOTKEYS, which tracks keys by CPU time and network use (Redis docs). On any version, one busy server next to idle ones is the clue (general).

**Example**

_One key, one server_

```
product:42 → slot 12456 → Cache C
Cache C:     all of the rush ✗
Caches A, B, D: idle
```

**මෙය වැඩ කරන හැටි**

- **එක key එකක් ඉන්නේ එක server එකක:** ඒකේ traffic ඔක්කොම යන්නේ එතනට (Redis Cluster spec).
- **Servers එකතු කළාට වැඩක් නැහැ:** keys බෙදුවට එක key එකක් බෙදන්න බැහැ (general).
- **අඳුරගන්නේ කොහොමද:** Redis 8.6 සහ පස්සේ ඒවායේ HOTKEYS තියෙනවා, ඒක CPU time සහ network use අනුව keys track කරනවා (Redis docs). ඕනෑම version එකක, නිකන් ඉන්න servers ළඟ එක busy server එකක් ඉන්නවා නම් ඒක ඉඟියක් (general).

**උදාහරණය**

_එක key එකයි, එක server එකයි_

```
product:42 → slot 12456 → Cache C
Cache C:     all of the rush ✗
Caches A, B, D: idle
```

_Words to know:_ Hot key · _Message:_ Is the Kettle in this cache?

---

### 2. Share the rush · Rush එක බෙදාගන්න

**Watch:** Each app server now keeps its own copy of the Kettle for one second (“own copy, for 1 s”), so Cache C is hardly asked (“calm again ✓”). Its replica can answer some reads too (“answers reads too”).

**බලන්න:** හැම app server එකක්ම දැන් Kettle එකේ තමන්ගේම copy එකක් තත්පරයකට තියාගන්නවා (“තමන්ගේ copy, 1 s ට”), ඉතින් Cache C එකෙන් අහන්නේ කලාතුරකින් (“ආයෙ නිදහස් ✓”). ඒකේ replica එකටත් reads ටිකකට උත්තර දෙන්න පුළුවන් (“reads වලටත් උත්තර”).

#### Beginner

**In simple words**

Each cook now keeps a little pot of Kettle soup at their own station. They only go to fridge C when the pot is empty, so the queue disappears. And the spare fridge opens its door too.

**Like in real life**

A teacher who hands out copies of the page, instead of everyone crowding round one book.

**සරලව කිව්වොත්**

හැම කෝකියෙක්ම දැන් තමන්ගේ station එකේ Kettle soup පොඩි pot එකක් තියාගන්නවා. Fridge C එකට යන්නේ pot එක හිස් වුණාම විතරයි, ඉතින් queue එක නැති වෙනවා. අමතර fridge එකේ දොරත් අරිනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැමෝම එක පොතක් වටේ එකතු වෙනවා වෙනුවට, page එකේ copies බෙදන teacher කෙනෙක්.

#### Advanced

**How it works**

- **A tiny local cache:** in each app, checked first, with a lifetime of a second or so (Azure; general). It’s the small fridge from Application Cache, back again.
- **Read from replicas:** useReplicas: true spreads reads over replicas too (node-redis docs), if slightly old data is all right (Redis Cluster spec).
- **Or keep several copies:** under different keys, and read one at random. product:42:1, :2 and :3 land on Caches C, A and B (tried out). A change must then delete every copy (general).

**Example**

_Two ways to share_

```
// checked before the shared cache
const local = new LRUCache({
  max: 100,
  ttl: 1000, // one second
});
// and read from replicas too
createCluster({
  rootNodes,
  useReplicas: true,
});
```

**මෙය වැඩ කරන හැටි**

- **පුංචි local cache එකක්:** හැම app එකකම, මුලින්ම බලන, තත්පරයක විතර lifetime එකක් එක්ක (Azure; general). ඒක Application Cache එකේ පොඩි fridge එකමයි, ආයෙත් ආවා.
- **Replicas වලින් කියවන්න:** useReplicas: true දැම්මම reads replicas වලටත් බෙදෙනවා (node-redis docs), ටිකක් පරණ data කමක් නැත්නම් (Redis Cluster spec).
- **නැත්නම් copies කීපයක් තියාගන්න:** වෙනස් keys යටතේ, එකක් random විදිහට කියවන්න. product:42:1, :2 සහ :3 යන්නේ Caches C, A සහ B වලට (try කරලා බැලුවා). වෙනසක් වුණාම හැම copy එකක්ම delete කරන්න ඕනේ (general).

**උදාහරණය**

_බෙදාගන්න විදි දෙකක්_

```
// checked before the shared cache
const local = new LRUCache({
  max: 100,
  ttl: 1000, // one second
});
// and read from replicas too
createCluster({
  rootNodes,
  useReplicas: true,
});
```

_Words to know:_ Local cache · _Message:_ The Kettle, from the cache (HIT)

---

## Scenario: No spare fridge · අමතර fridge එකක් නැහැ

One server with no replica dies, and the whole cluster stops answering.

Replica එකක් නැති server එකක් නවතිනවා, මුළු cluster එකම උත්තර දෙන එක නවත්තනවා.

### 1. One breaks, and all of them stop · එකක් කැඩුණාම ඔක්කොම නවතිනවා

**Watch:** This cluster was set up with no replicas. Cache C stops (“stopped, no replica”). The app server asks Cache A for the Toaster, which is still there, but Cache A refuses (“CLUSTERDOWN ✗”). So does Cache B (“CLUSTERDOWN too ✗”), and Kai’s page fails (“page failed ✗”).

**බලන්න:** මේ cluster එක හැදුවේ replicas නැතුව. Cache C නවතිනවා (“නැවතුණා, replica නැහැ”). App server එක Cache A එකෙන් Toaster එක ඉල්ලනවා, ඒක තාම එතන, ඒත් Cache A ප්‍රතික්ෂේප කරනවා (“CLUSTERDOWN ✗”). Cache B ත් එහෙමයි (“CLUSTERDOWN මෙතනත් ✗”), Kai ගේ page එක fail වෙනවා (“page එක fail ✗”).

#### Beginner

**In simple words**

Fridge C breaks, and there’s no spare. But then something silly happens: fridges A and B lock their doors too! “If one of us is broken, nobody gets anything!” The Toaster box is right there, and no one can have it.

**Like in real life**

One broken light on an old string of fairy lights, and the whole string goes dark.

**සරලව කිව්වොත්**

Fridge C කැඩෙනවා, අමතර එකක් නැහැ. ඊට පස්සේ පිස්සු වැඩක් වෙනවා: fridges A යි B යි තමන්ගේ දොරවලුත් lock කරනවා! “අපෙන් එකෙක් කැඩුණා නම්, කාටවත් මුකුත් නැහැ!” Toaster box එක එතනමයි, ඒත් කාටවත් ගන්න බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පරණ වෙසක් bulb string එකක එක bulb එකක් පිච්චුණාම, මුළු string එකම නිවෙනවා.

#### Advanced

**How it works**

- **It’s the default:** if even one slot has no server, the whole Redis Cluster stops accepting queries (redis.conf, cluster-require-full-coverage yes). The error is “CLUSTERDOWN The cluster is down” (Redis source).
- **It makes sense for a database:** half an answer can be worse than none. For a cache, it’s harsh (general).
- **Memcached is different:** its servers don’t know about each other, so the rest carry on (Memcached docs; general).

**Example**

_The right server, and still an error_

```
Cache C down, no replica
GET product:44   (on Cache A)
→ CLUSTERDOWN The cluster is down
```

**මෙය වැඩ කරන හැටි**

- **Default එක ඒකයි:** එක slot එකකටවත් server එකක් නැත්නම්, මුළු Redis Cluster එකම queries ගන්න එක නවත්තනවා (redis.conf, cluster-require-full-coverage yes). Error එක “CLUSTERDOWN The cluster is down” (Redis source).
- **Database එකකට ඒක තේරුමක් තියෙනවා:** බාගෙට උත්තරයක් දෙනවාට වඩා නොදී ඉන්න එක හොඳ වෙන්න පුළුවන්. Cache එකකට නම් ඒක සැරයි (general).
- **Memcached වෙනස්:** ඒකේ servers එකිනෙකා ගැන දන්නේ නැහැ, ඉතින් ඉතුරු ඒවා දිගටම වැඩ (Memcached docs; general).

**උදාහරණය**

_හරි server එක, ඒත් error එකක්_

```
Cache C down, no replica
GET product:44   (on Cache A)
→ CLUSTERDOWN The cluster is down
```

_Words to know:_ Full coverage · _Message:_ Refused: the cluster is down

---

### 2. Keep going with what’s left · ඉතුරු ඒවායින් දිගටම යන්න

**Watch:** The setting is changed, so the other servers keep answering (“still answering ✓”, “here too ✓”). Only Cache C’s keys go to the database (“1/3 of the reads”). Kai’s page loads (“page loads ✓”).

**බලන්න:** Setting එක වෙනස් කරනවා, ඉතින් අනිත් servers දිගටම උත්තර දෙනවා (“තාම උත්තර දෙනවා ✓”, “මෙතනත් ✓”). Cache C එකේ keys විතරයි database එකට යන්නේ (“reads වලින් 1/3”). Kai ගේ page එක load වෙනවා (“page එක load වුණා ✓”).

#### Beginner

**In simple words**

New rule: if one fridge breaks, the others stay open. For the boxes that were in C, the cooks walk to the storeroom. It’s slower for some soups, but everyone gets to eat.

**Like in real life**

Modern fairy lights, where one broken bulb goes dark and the rest keep shining.

**සරලව කිව්වොත්**

අලුත් rule එකක්: එක fridge එකක් කැඩුණොත්, අනිත් ඒවා ඇරලා තියෙනවා. C එකේ තිබ්බ boxes වලට කෝකියෝ storeroom එකට යනවා. සමහර soups හෙමින්, ඒත් හැමෝටම කෑම ලැබෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක bulb එකක් පිච්චුණත් ඉතුරු ඔක්කොම පත්තු වෙන අලුත් bulb strings.

#### Advanced

**How it works**

- **cluster-require-full-coverage no:** keeps the covered slots working (redis.conf).
- **Or just for reads:** cluster-allow-reads-when-down yes, where redis.conf gives a cache as an example (redis.conf).
- **In the app, treat the error as a miss:** read the database instead (Azure; In-Memory Caching). Cache C held 33.3% of the keys, so the database must cope with that share (tried out).
- **Better still, add replicas:** it then rarely comes to this (Redis docs).

**Example**

_Serve what you can_

```
# redis.conf
cluster-require-full-coverage no
# and, better, a replica for each
```

**මෙය වැඩ කරන හැටි**

- **cluster-require-full-coverage no:** servers තියෙන slots දිගටම වැඩ කරනවා (redis.conf).
- **නැත්නම් reads වලට විතරක්:** cluster-allow-reads-when-down yes, redis.conf එකේ ඒකට cache එකක් උදාහරණයක් විදිහට දෙනවා (redis.conf).
- **App එකේ error එක miss එකක් වගේ ගන්න:** ඒ වෙනුවට database එක කියවන්න (Azure; In-Memory Caching). Cache C එකේ keys වලින් 33.3%ක් තිබ්බා, ඉතින් database එකට ඒ කොටස දරාගන්න පුළුවන් වෙන්න ඕනේ (try කරලා බැලුවා).
- **ඊටත් හොඳයි, replicas දාන්න:** එතකොට මෙතනට එන්නේ කලාතුරකින් (Redis docs).

**උදාහරණය**

_පුළුවන් ටික දෙන්න_

```
# redis.conf
cluster-require-full-coverage no
# and, better, a replica for each
```

_Words to know:_ Fallback · _Message:_ Read the Kettle from the database

---

## Parts of the scene

### Kai’s browser (kai)

|                   | English                                                                           | සිංහල                                                                              |
| ----------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Kind              | Browser                                                                           | Browser                                                                           |
| Simple summary    | Kai, ordering the Kettle soup.                                                    | Kettle soup එක order කරන Kai.                                                     |
| Like in real life | Like a customer who only sees the soup, never the fridges.                        | Soup එක විතරක් දකින, fridges කවදාවත් දකින්නේ නැති customer කෙනෙක් වගේ.                    |
| What it does      | Orders pages                                                                      | Pages order කරනවා                                                                 |
| Talks to          | App server                                                                        | App server                                                                        |
| Technical summary | A shopper. It talks to the app server, and never knows how many caches there are. | Shopper කෙනෙක්. ඒක කතා කරන්නේ app server එකත් එක්ක, caches කීයක් තියෙනවද කියලා දන්නේ නැහැ. |
| How it works      | It asks for a page, and the app server gathers what the page needs.               | ඒක page එකක් ඉල්ලනවා, app server එක page එකට ඕනේ දේවල් එකතු කරනවා.                    |
| Responsibilities  | Send requests to the shop                                                         | Shop එකට requests යවන්න                                                            |
| Inputs            | Pages from the app server                                                         | App server එකෙන් එන pages                                                          |
| Outputs           | Requests                                                                          | Requests                                                                          |
| Examples          | the Kettle’s on TV!; page loads ✓                                                 | Kettle එක TV එකේ!; page එක load වුණා ✓                                             |
| Advantages        | Nothing changes for it when the cache grows                                       | Cache එක ලොකු වුණාට මේකට මුකුත් වෙනස් වෙන්නේ නැහැ                                        |
| Limitations       | Can’t tell an old copy from a new one                                             | පරණ copy එකක්ද අලුත් එකක්ද කියලා කියන්න බැහැ                                             |
| Technologies      | Any modern browser                                                                |                                                                                   |

### App server (app)

|                   | English                                                                                                                                                                             | සිංහල                                                                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | App server                                                                                                                                                                          | App server                                                                                                                                       |
| Simple summary    | A cook, with the chart of fridges on the wall.                                                                                                                                      | බිත්තියේ fridges chart එක තියෙන කෝකියෙක්.                                                                                                              |
| Like in real life | Like a cook who reads the label, checks the chart, and opens the right fridge.                                                                                                      | Label එක කියවලා, chart එක බලලා, හරි fridge එක අරින කෝකියෙක් වගේ.                                                                                      |
| What it does      | Works out which fridge to open; Fixes the chart when a shelf moves                                                                                                                  | කොයි fridge එකද අරින්නේ කියලා හොයනවා; Rack එකක් මාරු වුණාම chart එක හදනවා                                                                               |
| Talks to          | Kai’s browser; Cache A; Cache B; Cache C; Cache D; Products DB                                                                                                                      | Kai’s browser; Cache A; Cache B; Cache C; Cache D; Products DB                                                                                   |
| Technical summary | The shop’s app, standing for all of its copies. Its cluster client works out each key’s slot, keeps the map of slots to servers, and follows redirects.                             | Shop එකේ app එක, ඒකේ හැම copy එකක් වෙනුවෙන්ම. Cluster client එක හැම key එකකම slot එක හොයනවා, slots සහ servers map එක තියාගන්නවා, redirects පස්සේ යනවා. |
| How it works      | For each key it calculates the slot, looks up which server holds it, and asks that server directly. If the answer is MOVED, it asks again in the right place and refreshes its map. | හැම key එකකටම slot එක ගණන් හදලා, ඒක තියෙන server එක බලලා, කෙලින්ම ඒකෙන් අහනවා. උත්තරය MOVED නම්, හරි තැනින් ආයෙත් අහලා map එක අලුත් කරනවා.                    |
| Responsibilities  | Pick the right cache server for each key; Keep the slot map up to date; Fall back to the database when a cache server fails                                                         | හැම key එකකටම හරි cache server එක තෝරන්න; Slot map එක අලුත් ව තියාගන්න; Cache server එකක් fail වුණාම database එකට යන්න                                    |
| Inputs            | Requests from browsers; Values and redirects from the caches                                                                                                                        | Browsers වලින් එන requests; Caches වලින් එන values සහ redirects                                                                                      |
| Outputs           | Commands to the cache servers; Queries for what they missed                                                                                                                         | Cache servers වලට commands; ඒවා miss කරපු දේවල් වලට queries                                                                                        |
| Examples          | hash(product:42) → C; map updated                                                                                                                                                   | hash(product:42) → C; map එක update කළා                                                                                                          |
| Advantages        | Goes straight to the right server, with no proxy in between                                                                                                                         | මැද proxy එකක් නැතුව කෙලින්ම හරි server එකට                                                                                                           |
| Limitations       | Its map can be out of date for a moment; Can’t use one command across slots                                                                                                         | Map එක පොඩි වෙලාවකට පරණ වෙන්න පුළුවන්; Slots කීපයකට එක command එකක් පාවිච්චි කරන්න බැහැ                                                                     |
| Technologies      | Node.js with node-redis’s createCluster, Cluster clients in most languages                                                                                                          |                                                                                                                                                  |

### Cache A (cache-a)

|                   | English                                                                                                                                                                 | සිංහල                                                                                                                                            |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Cache server                                                                                                                                                            | Cache server                                                                                                                                    |
| Simple summary    | The first walk-in fridge.                                                                                                                                               | පළවෙනි walk-in fridge එක.                                                                                                                        |
| Like in real life | Like one fridge in a row, with its own share of the shelves.                                                                                                            | පේළියක තියෙන, තමන්ගේම racks කොටසක් තියෙන fridge එකක් වගේ.                                                                                             |
| What it does      | Keeps its share of the boxes; Points to the right fridge when a box isn’t its own                                                                                       | තමන්ගේ boxes කොටස තියාගන්නවා; Box එක තමන්ගේ නෙවෙයි නම් හරි fridge එක පෙන්නනවා                                                                           |
| Talks to          | App server                                                                                                                                                              | App server                                                                                                                                      |
| Technical summary | A primary with slots 0–5460, about a third of the keys. It also votes when another primary disappears.                                                                  | Slots 0–5460 තියෙන primary එකක්, keys වලින් තුනෙන් එකක් විතර. තව primary එකක් නැති වුණාම ඡන්දෙකුත් දෙනවා.                                                     |
| How it works      | It answers commands for the slots it holds, and replies MOVED for any other slot. The servers also talk to each other all the time, so they notice when one disappears. | තමන් ළඟ තියෙන slots වල commands වලට උත්තර දෙනවා, අනිත් slots වලට MOVED කියනවා. Servers හැම වෙලේම එකිනෙකා එක්ක කතා කරනවා, ඉතින් එකක් නැති වුණාම ඒවාට දැනෙනවා. |
| Responsibilities  | Hold the keys of its slots; Redirect clients to the right server; Help decide when another server is down                                                               | තමන්ගේ slots වල keys තියාගන්න; Clients ව හරි server එකට යවන්න; තව server එකක් down ද කියලා තීරණය කරන්න උදව් වෙන්න                                          |
| Inputs            | Commands from the app servers: GET, SET, DEL                                                                                                                            | App servers වලින් එන commands: GET, SET, DEL                                                                                                      |
| Outputs           | Values, nil (a miss), or a MOVED redirect                                                                                                                               | Values, nil (miss එකක්), නැත්නම් MOVED redirect එකක්                                                                                                |
| Examples          | 1/3 of the keys; C is gone: agreed                                                                                                                                      | keys වලින් 1/3; C නැහැ: එකඟයි                                                                                                                      |
| Advantages        | Holds only a share of the keys, and takes only a share of the traffic                                                                                                   | Keys වලිනුත් traffic වලිනුත් කොටසක් විතරයි ගන්නේ                                                                                                          |
| Limitations       | All the traffic for one key lands on one server; Without a replica, its keys are gone when it stops                                                                     | එක key එකක traffic ඔක්කොම එක server එකකට; Replica එකක් නැත්නම්, නැවතුණාම ඒකේ keys නැහැ                                                               |
| Technologies      | Redis Cluster, Valkey Cluster, Memcached, Amazon ElastiCache, Azure Managed Redis                                                                                       |                                                                                                                                                 |

### Cache B (cache-b)

|                   | English                                                                                                                                                                 | සිංහල                                                                                                                                            |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Cache server                                                                                                                                                            | Cache server                                                                                                                                    |
| Simple summary    | The second walk-in fridge.                                                                                                                                              | දෙවෙනි walk-in fridge එක.                                                                                                                        |
| Like in real life | Like the middle fridge in the row, which hands some shelves to the new one.                                                                                             | අලුත් එකට racks ටිකක් දෙන, පේළියේ මැද fridge එක වගේ.                                                                                                 |
| What it does      | Keeps its share of the boxes; Points to the right fridge when a box isn’t its own                                                                                       | තමන්ගේ boxes කොටස තියාගන්නවා; Box එක තමන්ගේ නෙවෙයි නම් හරි fridge එක පෙන්නනවා                                                                           |
| Talks to          | App server                                                                                                                                                              | App server                                                                                                                                      |
| Technical summary | A primary with slots 5461–10922, until some of them move to Cache D.                                                                                                    | Slots 5461–10922 තියෙන primary එකක්, ඒවායින් සමහරක් Cache D එකට යනකම්.                                                                                |
| How it works      | It answers commands for the slots it holds, and replies MOVED for any other slot. The servers also talk to each other all the time, so they notice when one disappears. | තමන් ළඟ තියෙන slots වල commands වලට උත්තර දෙනවා, අනිත් slots වලට MOVED කියනවා. Servers හැම වෙලේම එකිනෙකා එක්ක කතා කරනවා, ඉතින් එකක් නැති වුණාම ඒවාට දැනෙනවා. |
| Responsibilities  | Hold the keys of its slots; Redirect clients to the right server; Help decide when another server is down                                                               | තමන්ගේ slots වල keys තියාගන්න; Clients ව හරි server එකට යවන්න; තව server එකක් down ද කියලා තීරණය කරන්න උදව් වෙන්න                                          |
| Inputs            | Commands from the app servers: GET, SET, DEL                                                                                                                            | App servers වලින් එන commands: GET, SET, DEL                                                                                                      |
| Outputs           | Values, nil (a miss), or a MOVED redirect                                                                                                                               | Values, nil (miss එකක්), නැත්නම් MOVED redirect එකක්                                                                                                |
| Examples          | another 1/3; MOVED 8329 → D                                                                                                                                             | තව 1/3ක්; MOVED 8329 → D                                                                                                                         |
| Advantages        | Holds only a share of the keys, and takes only a share of the traffic                                                                                                   | Keys වලිනුත් traffic වලිනුත් කොටසක් විතරයි ගන්නේ                                                                                                          |
| Limitations       | All the traffic for one key lands on one server; Without a replica, its keys are gone when it stops                                                                     | එක key එකක traffic ඔක්කොම එක server එකකට; Replica එකක් නැත්නම්, නැවතුණාම ඒකේ keys නැහැ                                                               |
| Technologies      | Redis Cluster, Valkey Cluster, Memcached, Amazon ElastiCache, Azure Managed Redis                                                                                       |                                                                                                                                                 |

### Cache C (cache-c)

|                   | English                                                                                                                                                                 | සිංහල                                                                                                                                            |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Cache server                                                                                                                                                            | Cache server                                                                                                                                    |
| Simple summary    | The third walk-in fridge, where the Kettle lives.                                                                                                                       | තුන්වෙනි walk-in fridge එක, Kettle එක ඉන්න තැන.                                                                                                     |
| Like in real life | Like the fridge with everyone’s favourite soup in it.                                                                                                                   | හැමෝගෙම ප්‍රියතම soup එක තියෙන fridge එක වගේ.                                                                                                      |
| What it does      | Keeps its share of the boxes; Points to the right fridge when a box isn’t its own                                                                                       | තමන්ගේ boxes කොටස තියාගන්නවා; Box එක තමන්ගේ නෙවෙයි නම් හරි fridge එක පෙන්නනවා                                                                           |
| Talks to          | App server; Cache C replica                                                                                                                                             | App server; Cache C replica                                                                                                                     |
| Technical summary | A primary with slots 10923–16383, including the Kettle’s. It’s the one that gets the rush, and the one that breaks.                                                     | Slots 10923–16383 තියෙන primary එකක්, Kettle එකේ එකත් ඒ අතරේ. Rush එක එන්නෙත් මේකට, කැඩෙන්නෙත් මේක.                                                    |
| How it works      | It answers commands for the slots it holds, and replies MOVED for any other slot. The servers also talk to each other all the time, so they notice when one disappears. | තමන් ළඟ තියෙන slots වල commands වලට උත්තර දෙනවා, අනිත් slots වලට MOVED කියනවා. Servers හැම වෙලේම එකිනෙකා එක්ක කතා කරනවා, ඉතින් එකක් නැති වුණාම ඒවාට දැනෙනවා. |
| Responsibilities  | Hold the keys of its slots; Redirect clients to the right server; Help decide when another server is down                                                               | තමන්ගේ slots වල keys තියාගන්න; Clients ව හරි server එකට යවන්න; තව server එකක් down ද කියලා තීරණය කරන්න උදව් වෙන්න                                          |
| Inputs            | Commands from the app servers: GET, SET, DEL                                                                                                                            | App servers වලින් එන commands: GET, SET, DEL                                                                                                      |
| Outputs           | Values, nil (a miss), or a MOVED redirect                                                                                                                               | Values, nil (miss එකක්), නැත්නම් MOVED redirect එකක්                                                                                                |
| Examples          | the Kettle: HIT; all for product:42                                                                                                                                     | Kettle එක: HIT; ඔක්කොම product:42 ට                                                                                                              |
| Advantages        | Holds only a share of the keys, and takes only a share of the traffic                                                                                                   | Keys වලිනුත් traffic වලිනුත් කොටසක් විතරයි ගන්නේ                                                                                                          |
| Limitations       | All the traffic for one key lands on one server; Without a replica, its keys are gone when it stops                                                                     | එක key එකක traffic ඔක්කොම එක server එකකට; Replica එකක් නැත්නම්, නැවතුණාම ඒකේ keys නැහැ                                                               |
| Technologies      | Redis Cluster, Valkey Cluster, Memcached, Amazon ElastiCache, Azure Managed Redis                                                                                       |                                                                                                                                                 |

### Cache D (cache-d)

|                   | English                                                                                                                                                                 | සිංහල                                                                                                                                            |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Cache server                                                                                                                                                            | Cache server                                                                                                                                    |
| Simple summary    | The new fridge.                                                                                                                                                         | අලුත් fridge එක.                                                                                                                                  |
| Like in real life | Like a new fridge that takes over a few shelves from each of the others.                                                                                                | අනිත් හැම එකකින්ම racks ටිකක් ගන්න අලුත් fridge එකක් වගේ.                                                                                                 |
| What it does      | Keeps its share of the boxes; Points to the right fridge when a box isn’t its own                                                                                       | තමන්ගේ boxes කොටස තියාගන්නවා; Box එක තමන්ගේ නෙවෙයි නම් හරි fridge එක පෙන්නනවා                                                                           |
| Talks to          | App server                                                                                                                                                              | App server                                                                                                                                      |
| Technical summary | A primary added later. It starts empty, and takes a quarter of the slots from the others.                                                                               | පස්සේ එකතු කරපු primary එකක්. හිස්ව පටන් අරන්, අනිත් ඒවායින් slots හතරෙන් එකක් ගන්නවා.                                                                         |
| How it works      | It answers commands for the slots it holds, and replies MOVED for any other slot. The servers also talk to each other all the time, so they notice when one disappears. | තමන් ළඟ තියෙන slots වල commands වලට උත්තර දෙනවා, අනිත් slots වලට MOVED කියනවා. Servers හැම වෙලේම එකිනෙකා එක්ක කතා කරනවා, ඉතින් එකක් නැති වුණාම ඒවාට දැනෙනවා. |
| Responsibilities  | Hold the keys of its slots; Redirect clients to the right server; Help decide when another server is down                                                               | තමන්ගේ slots වල keys තියාගන්න; Clients ව හරි server එකට යවන්න; තව server එකක් down ද කියලා තීරණය කරන්න උදව් වෙන්න                                          |
| Inputs            | Commands from the app servers: GET, SET, DEL                                                                                                                            | App servers වලින් එන commands: GET, SET, DEL                                                                                                      |
| Outputs           | Values, nil (a miss), or a MOVED redirect                                                                                                                               | Values, nil (miss එකක්), නැත්නම් MOVED redirect එකක්                                                                                                |
| Examples          | new, and empty; slot 8329 lives here                                                                                                                                    | අලුත්, හිස්; slot 8329 දැන් මෙතන                                                                                                                     |
| Advantages        | Holds only a share of the keys, and takes only a share of the traffic                                                                                                   | Keys වලිනුත් traffic වලිනුත් කොටසක් විතරයි ගන්නේ                                                                                                          |
| Limitations       | All the traffic for one key lands on one server; Without a replica, its keys are gone when it stops                                                                     | එක key එකක traffic ඔක්කොම එක server එකකට; Replica එකක් නැත්නම්, නැවතුණාම ඒකේ keys නැහැ                                                               |
| Technologies      | Redis Cluster, Valkey Cluster, Memcached, Amazon ElastiCache, Azure Managed Redis                                                                                       |                                                                                                                                                 |

### Cache C replica (replica)

|                   | English                                                                                                                                                  | සිංහල                                                                                                                                              |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Replica                                                                                                                                                  | Replica                                                                                                                                           |
| Simple summary    | The spare fridge that copies fridge C.                                                                                                                   | Fridge C එක copy කරන අමතර fridge එක.                                                                                                              |
| Like in real life | Like an understudy who learns every line, ready to step in.                                                                                              | හැම line එකක්ම පාඩම් කරගෙන, වේදිකාවට යන්න ලෑස්ති වෙලා ඉන්න understudy කෙනෙක් වගේ.                                                                         |
| What it does      | Copies every box in fridge C; Takes over when fridge C breaks                                                                                            | Fridge C එකේ හැම box එකක්ම copy කරනවා; Fridge C කැඩුණාම භාරගන්නවා                                                                                    |
| Talks to          | Cache C; App server                                                                                                                                      | Cache C; App server                                                                                                                               |
| Technical summary | A replica of Cache C. It copies every change a moment later, can answer reads, and takes over if Cache C disappears.                                     | Cache C එකේ replica එකක්. හැම වෙනසක්ම පොඩ්ඩකට පස්සේ copy කරනවා, reads වලට උත්තර දෙන්න පුළුවන්, Cache C නැති වුණාම භාරගන්නවා.                                  |
| How it works      | Cache C sends it every change after answering the client. If most primaries agree that Cache C is gone, the replica is elected and takes over its slots. | Cache C client එකට උත්තර දීලා, ඊට පස්සේ හැම වෙනසක්ම මේකට යවනවා. Cache C නැහැ කියලා primaries වලින් වැඩි ගාණක් එකඟ වුණොත්, replica එක තෝරගෙන ඒකේ slots දෙනවා. |
| Responsibilities  | Stay up to date with Cache C; Take over its slots in a failover                                                                                          | Cache C එක්ක අලුත් ව ඉන්න; Failover එකකදී ඒකේ slots භාරගන්න                                                                                             |
| Inputs            | Changes from Cache C                                                                                                                                     | Cache C එකෙන් එන වෙනස්කම්                                                                                                                            |
| Outputs           | Reads, if clients allow slightly old data; Everything, once it’s in charge                                                                               | ටිකක් පරණ data කමක් නැත්නම් reads; භාරගත්තට පස්සේ හැමදේම                                                                                                 |
| Examples          | copies Cache C; in charge now ✓                                                                                                                          | Cache C copy කරනවා; දැන් භාරගත්තා ✓                                                                                                                 |
| Advantages        | The cache survives losing a server; Can share the reading                                                                                                | Server එකක් නැති වුණත් cache එක ඉන්නවා; කියවන වැඩේ බෙදාගන්න පුළුවන්                                                                                         |
| Limitations       | Always slightly behind, so a failover can lose the newest changes; Another server to pay for                                                             | හැම වෙලේම පොඩ්ඩක් පිටිපස්සෙන්, ඉතින් failover එකකදී අලුත්ම වෙනස්කම් නැති වෙන්න පුළුවන්; සල්ලි ගෙවන්න තව server එකක්                                                     |
| Technologies      | Redis Cluster, Valkey Cluster, Amazon ElastiCache, Azure Managed Redis                                                                                   |                                                                                                                                                   |

### Products DB (db)

|                   | English                                                                                                                   | සිංහල                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Kind              | Database                                                                                                                  | Database                                                                                         |
| Simple summary    | The big storeroom, a long walk away.                                                                                      | ගොඩක් ඈතින් තියෙන ලොකු storeroom එක.                                                                  |
| Like in real life | Like the storeroom at the back, where everything really is.                                                               | ඔක්කොම ඇත්තටම තියෙන, පිටිපස්සේ තියෙන storeroom එක වගේ.                                                  |
| What it does      | Keeps the real products and prices                                                                                        | ඇත්ත products සහ prices තියාගන්නවා                                                                  |
| Talks to          | App server                                                                                                                | App server                                                                                       |
| Technical summary | Where the products really live. It gets the misses when keys move, and the share of reads a broken server used to answer. | Products ඇත්තටම තියෙන තැන. Keys මාරු වෙනකොට misses මේකට එනවා, කැඩුණ server එකක් උත්තර දීපු reads ත් මේකට. |
| How it works      | The app servers query it on a cache miss, and write to it on a change.                                                    | Cache miss එකකදී app servers ඒකෙන් query කරනවා, වෙනසක් වුණාම ඒකට ලියනවා.                              |
| Responsibilities  | Store the products; Answer the app’s queries; Take the writes                                                             | Products තියාගන්න; App එකේ queries වලට උත්තර දෙන්න; Writes ගන්න                                       |
| Inputs            | Queries and updates from the app servers                                                                                  | App servers වලින් එන queries සහ updates                                                            |
| Outputs           | Product rows                                                                                                              | Product rows                                                                                     |
| Examples          | a flood of misses; 1/3 of the reads                                                                                       | misses ගොඩක්!; reads වලින් 1/3                                                                      |
| Advantages        | Always has the real value                                                                                                 | හැම වෙලේම ඇත්ත value එක තියෙනවා                                                                    |
| Limitations       | Can be swamped when many keys miss at once                                                                                | Keys ගොඩක් එකපාර miss වුණොත් හිරවෙන්න පුළුවන්                                                            |
| Technologies      | PostgreSQL, MySQL                                                                                                         |                                                                                                  |

## Words to know

| Term                     | English                                                                                                         | සිංහල                                                                                                                          |
| ------------------------ | --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Distributed cache        | One cache spread over several servers, which the app uses as if it were one.                                    | Servers කීපයකට බෙදපු, app එකට එකක් වගේ පේන එක cache එකක්.                                                                         |
| Sharding                 | Splitting data over several servers, so each one holds only a part of it.                                       | Data servers කීපයකට බෙදන එක, එතකොට එක එකා තියාගන්නේ කොටසක් විතරයි.                                                                  |
| Hash function            | A sum that turns a key into a number. The same key always gives the same number.                                | Key එකක් ඉලක්කමකට හරවන ගණනක්. එකම key එකට හැම වෙලේම එකම ඉලක්කම එනවා.                                                              |
| Consistent hashing       | A way to pick a server for each key that moves only a small share of the keys when a server joins or leaves.    | හැම key එකකටම server එකක් තෝරන විදිහක්. Server එකක් ආවත් ගියත් මාරු වෙන්නේ keys ටිකක් විතරයි.                                               |
| Hash slot                | One of Redis Cluster’s 16,384 numbered places for keys. A key never changes slot, but a slot can change server. | Redis Cluster එකේ keys වලට තියෙන අංක දාපු තැන් 16,384න් එකක්. Key එකක් slot එක මාරු කරන්නේ නැහැ, ඒත් slot එකක් server එක මාරු කරන්න පුළුවන්. |
| Redis Cluster            | Redis’s way of running as many servers: it splits the keys into slots, and replaces servers that fail.          | Redis servers ගොඩක් විදිහට දුවවන විදිහ: keys slots වලට බෙදනවා, fail වෙන servers මාරු කරනවා.                                          |
| Resharding               | Moving slots, and the keys in them, from one cache server to another.                                           | Slots, ඒවායේ keys ත් එක්කම, එක cache server එකක ඉඳන් තව එකකට ගෙනියන එක.                                                           |
| MOVED redirect           | A Redis Cluster server’s way of saying “not here”, with the address of the server that has the key.             | Redis Cluster server එකක් “මෙතන නැහැ” කියන විදිහ, key එක තියෙන server එකේ address එකත් එක්ක.                                         |
| Hash tag                 | The part of a key inside {…}. Only that part is hashed, so keys with the same tag share a slot.                 | Key එකක {…} ඇතුළේ තියෙන කොටස. Hash කරන්නේ ඒ කොටස විතරයි, ඉතින් එකම tag එක තියෙන keys එකම slot එකේ.                                    |
| Replica                  | A server that keeps a copy of another one, ready to take over from it.                                          | තව server එකක copy එකක් තියාගෙන, ඒක භාරගන්න ලෑස්ති වෙලා ඉන්න server එකක්.                                                            |
| Failover                 | Replacing a server that has failed with its replica, automatically.                                             | Fail වුණ server එකක් ඉබේම ඒකේ replica එකෙන් මාරු කරන එක.                                                                          |
| Asynchronous replication | Confirming a change first and copying it to the replicas afterwards. Fast, but the newest changes can be lost.  | මුලින් වෙනස confirm කරලා, පස්සේ replicas වලට copy කරන එක. වේගවත්, ඒත් අලුත්ම වෙනස්කම් නැති වෙන්න පුළුවන්.                                    |
| Hot key                  | One key that gets so much traffic that it overloads the server it lives on.                                     | තමන් ඉන්න server එකට දරාගන්න බැරි තරම් traffic එන එක key එකක්.                                                                      |
| Local cache              | A cache inside one app instance’s memory. Each instance has its own, and they can disagree.                     | එක app instance එකක memory එක ඇතුළේ තියෙන cache එකක්. හැම instance එකකටම තමන්ගේ එකක්, ඒවා එකඟ නොවෙන්න පුළුවන්.                         |
| Full coverage            | When every slot has a server. By default, a Redis Cluster without it stops answering altogether.                | හැම slot එකකටම server එකක් තියෙන එක. ඒක නැත්නම් Redis Cluster එකක් default විදිහට සම්පූර්ණයෙන්ම උත්තර දෙන එක නවත්තනවා.                     |
| Fallback                 | What the app does when something fails, like reading the database when the cache doesn’t answer.                | මොකක් හරි fail වුණාම app එක කරන දේ, cache එක උත්තර නොදෙනකොට database එක කියවනවා වගේ.                                               |

## Message captions

| Message      | English                                       | සිංහල                                                  |
| ------------ | --------------------------------------------- | ----------------------------------------------------- |
| get-kettle   | Get the Kettle’s page                         | Kettle එකේ page එක දෙන්න                               |
| get-mug      | Get the Mug’s page                            | Mug එකේ page එක දෙන්න                                  |
| get-toaster  | Get the Toaster’s page                        | Toaster එකේ page එක දෙන්න                              |
| get-three    | Compare three products                        | Products තුනක් සසඳන්න                                    |
| ok-kettle    | The Kettle’s page, at 100                     | Kettle එකේ page එක, 100 ට                             |
| ok-mug       | The Mug’s page                                | Mug එකේ page එක                                       |
| ok-toaster   | The Toaster’s page                            | Toaster එකේ page එක                                   |
| ok-three     | The comparison page                           | සසඳන page එක                                          |
| read-42      | Read the Kettle from the database             | Database එකෙන් Kettle එක කියවන්න                         |
| row-42       | The Kettle, price 100                         | Kettle එක, price 100                                  |
| read-44      | Read the Toaster from the database            | Database එකෙන් Toaster එක කියවන්න                        |
| row-44       | The Toaster, price 60                         | Toaster එක, price 60                                  |
| get-42       | Is the Kettle in this cache?                  | Kettle එක මේ cache එකේ තියෙනවද?                        |
| hit-42       | The Kettle, from the cache (HIT)              | Kettle එක, cache එකෙන් (HIT)                           |
| get-43       | Is the Mug in this cache?                     | Mug එක මේ cache එකේ තියෙනවද?                           |
| hit-43       | The Mug, from the cache (HIT)                 | Mug එක, cache එකෙන් (HIT)                              |
| get-44       | Is the Toaster in this cache?                 | Toaster එක මේ cache එකේ තියෙනවද?                       |
| hit-44       | The Toaster, from the cache (HIT)             | Toaster එක, cache එකෙන් (HIT)                          |
| get-50       | Is product 50 in this cache?                  | Product 50 මේ cache එකේ තියෙනවද?                       |
| hit-50       | Product 50, from the cache (HIT)              | Product 50, cache එකෙන් (HIT)                          |
| nil          | Not in this cache (MISS)                      | මේ cache එකේ නැහැ (MISS)                              |
| set-key      | Keep a copy on Cache D                        | Cache D එකේ copy එකක් තියාගන්න                           |
| moved-43     | That slot is on Cache D now                   | ඒ slot එක දැන් Cache D එකේ                             |
| mget-three   | Get three products in one command             | Products තුනක් එක command එකකින් ගන්න                      |
| crossslot    | Refused: the keys are in different slots      | ප්‍රතික්ෂේප කළා: keys තියෙන්නේ වෙනස් slots වල               |
| mget-tag     | Get two keys with the same tag                | එකම tag එක තියෙන keys දෙකක් ගන්න                         |
| hit-tag      | Both values, in one reply                     | Values දෙකම, එක reply එකක                             |
| copy-42      | A copy of the Kettle, for the replica         | Replica එකට Kettle එකේ copy එකක්                       |
| patch-price  | Set the Kettle’s price to 80                  | Kettle එකේ price එක 80 කරන්න                           |
| update-price | Write the new price                           | අලුත් price එක ලියන්න                                     |
| updated      | Price written                                 | Price එක ලිව්වා                                         |
| del-42       | Delete the Kettle from the cache              | Cache එකෙන් Kettle එක delete කරන්න                      |
| del-1        | Deleted: one key                              | Delete කළා: key එකක්                                   |
| ok-updated   | Price changed                                 | Price එක වෙනස් කළා                                     |
| clusterdown  | Refused: the cluster is down                  | ප්‍රතික්ෂේප කළා: cluster එක down                         |
| err-500      | The page failed: no cache server would answer | Page එක fail වුණා: කිසිම cache server එකක් උත්තර දුන්නේ නැහැ |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge        | English                 | සිංහල                    |
| ------------ | ----------------------- | ----------------------- |
| full-busy    | full, and busy          | පිරිලා, busy              |
| third-a      | 1/3 of the keys         | keys වලින් 1/3            |
| third-b      | another 1/3             | තව 1/3ක්                 |
| third-c      | the last 1/3            | අන්තිම 1/3                |
| hash-c       | hash(product:42) → C    | hash(product:42) → C    |
| kettle-hit   | the Kettle: HIT         | Kettle එක: HIT          |
| toaster-hit  | the Toaster: HIT        | Toaster එක: HIT         |
| new-empty    | new, and empty          | අලුත්, හිස්                 |
| mod-4        | % 4: 75% of keys move   | % 4: keys 75% මාරුයි      |
| flood        | a flood of misses       | misses ගොඩක්!            |
| better       | better: only 25% move   | මේක හොඳයි: 25% විතරයි      |
| takes        | takes its 1/4           | 1/4ක් ගන්නවා              |
| slots-a      | slots 0–5460            | slots 0–5460            |
| slots-b      | slots 5461–10922        | slots 5461–10922        |
| slots-c      | slots 10923–16383       | slots 10923–16383       |
| slot-42      | product:42 → slot 12456 | product:42 → slot 12456 |
| slot-moved   | slot 8329 lives here    | slot 8329 දැන් මෙතන      |
| moved        | MOVED 8329 → D          | MOVED 8329 → D          |
| map          | map updated             | map එක update කළා       |
| mug-hit      | the Mug: HIT            | Mug එක: HIT             |
| mget         | MGET 42, 43, 44         | MGET 42, 43, 44         |
| crossslot    | CROSSSLOT ✗             | CROSSSLOT ✗             |
| three-gets   | 3 GETs, side by side    | GET 3ක් එකපාර            |
| tag          | {42}: one slot ✓        | {42}: slot එකයි ✓        |
| copies       | copies Cache C          | Cache C copy කරනවා      |
| stopped      | stopped ✗               | නැවතුණා ✗                |
| agreed       | C is gone: agreed       | C නැහැ: එකඟයි            |
| in-charge    | in charge now ✓         | දැන් භාරගත්තා ✓           |
| price-80     | price = 80              | price = 80              |
| del-ok       | DEL: OK                 | DEL: OK                 |
| old-100      | still has 100           | තාම 100                 |
| until-ttl    | 100, until TTL ends     | 100, TTL ඉවර වෙනකම්      |
| on-tv        | the Kettle’s on TV!     | Kettle එක TV එකේ!       |
| all-42       | all for product:42      | ඔක්කොම product:42 ට      |
| idle         | idle                    | වැඩ නැහැ                |
| idle-too     | idle too                | මෙතනත් වැඩ නැහැ          |
| own-copy     | own copy, for 1 s       | තමන්ගේ copy, 1 s ට       |
| calm         | calm again ✓            | ආයෙ නිදහස් ✓              |
| reads-too    | answers reads too       | reads වලටත් උත්තර         |
| stopped-none | stopped, no replica     | නැවතුණා, replica නැහැ    |
| down-a       | CLUSTERDOWN ✗           | CLUSTERDOWN ✗           |
| down-b       | CLUSTERDOWN too ✗       | CLUSTERDOWN මෙතනත් ✗     |
| failed       | page failed ✗           | page එක fail ✗          |
| answering    | still answering ✓       | තාම උත්තර දෙනවා ✓        |
| here-too     | here too ✓              | මෙතනත් ✓                 |
| third-reads  | 1/3 of the reads        | reads වලින් 1/3           |
| loads        | page loads ✓            | page එක load වුණා ✓      |
