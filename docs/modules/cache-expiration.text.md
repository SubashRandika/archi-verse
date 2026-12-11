# Cache Expiration module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/cache-expiration/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [cache-expiration.md](cache-expiration.md).

---

## Main path

## How a use-by date works · Use-by date එකක් වැඩ කරන හැටි

### 1. A use-by date · Use-by date එකක්

**Watch:** Kai asks for the Kettle. The app server reads it from the database, and stores a copy with a lifetime (“300 s left”). Two minutes later (“180 s left”), Kai asks again, and the copy answers (“HIT: no trip”). Then time runs out (“0 s left: expired”). The next request goes to the database (“read again”), and a new lifetime starts (“a new 300 s”). The three copies live in one Redis server, drawn apart so you can see each clock.

**බලන්න:** Kai Kettle එක ඉල්ලනවා. App server එක ඒක database එකෙන් කියවලා, lifetime එකක් එක්ක copy එකක් තියාගන්නවා (“තව 300 s”). විනාඩි දෙකකට පස්සේ (“තව 180 s”) Kai ආයෙත් ඉල්ලනවා, copy එක උත්තර දෙනවා (“HIT: trip එකක් නැහැ”). ඊට පස්සේ කල් ඉවර වෙනවා (“0 s: කල් ඉවරයි”). ඊළඟ request එක database එකට යනවා (“ආයෙත් කියවනවා”), අලුත් lifetime එකක් පටන් ගන්නවා (“අලුත් 300 s”). Copies තුනම තියෙන්නේ එක Redis server එකක, එක එක clock එක පේන්න වෙන වෙනම ඇඳලා තියෙනවා.

#### Beginner

**In simple words**

When the cook puts soup in the fridge, a sticker goes on the box: “use by five past twelve”. Until then, anyone who wants Kettle soup gets it straight from the fridge. After that? Nobody eats it. The cook fetches fresh soup from the storeroom, and sticks on a new sticker.

**Like in real life**

A parking ticket. It’s good until the time printed on it, and then you need a new one.

**සරලව කිව්වොත්**

කෝකියා soup එක fridge එකට දානකොට box එකේ sticker එකක් ගහනවා: “12:05 වෙනකම් හරි”. ඒ වෙනකම් Kettle soup ඕනේ ඕනෑම කෙනෙක්ට කෙලින්ම fridge එකෙන් ගන්න පුළුවන්. ඊට පස්සේ? කවුරුත් ඒක කන්නේ නැහැ. කෝකියා storeroom එකෙන් අලුත් soup ගෙනල්ලා, අලුත් sticker එකක් ගහනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Parking ticket එකක්. ඒකේ තියෙන වෙලාව වෙනකම් හරි, ඊට පස්සේ අලුත් එකක් ඕනේ.

#### Advanced

**How it works**

- **A lifetime (TTL)** says how long a copy may be used. SET key value EX 300 sets one, and TTL key says how many seconds are left (Redis docs).
- **It’s a guess.** Nobody checks whether the real data has changed. A copy can be wrong before its time is up, or thrown away while it’s still right (general).
- **Without one, a key “will simply live forever”** (Redis docs). In TTL’s answer, -1 means no lifetime, and -2 means no such key.
- **So set one nearly always.** AWS says every key needs one, except those you update on every write (AWS).

**Example**

_A copy’s clock_

```
SET product:42 '{…}' EX 300
TTL product:42   → 300
  (two minutes later)
TTL product:42   → 180
  (three more minutes)
TTL product:42   → -2   it's gone
```

**මෙය වැඩ කරන හැටි**

- **Lifetime එකක් (TTL):** copy එකක් කොච්චර කල් පාවිච්චි කරන්න පුළුවන්ද කියලා කියනවා. SET key value EX 300 එකෙන් එකක් දානවා, TTL key එකෙන් තව තත්පර කීයක් තියෙනවද කියනවා (Redis docs).
- **ඒක අනුමානයක්:** ඇත්ත data වෙනස් වෙලාද කියලා කවුරුත් බලන්නේ නැහැ. කල් ඉවර වෙන්න කලින් copy එකක් වැරදි වෙන්න පුළුවන්, නැත්නම් හරි තියෙද්දිම විසි වෙන්න පුළුවන් (general).
- **Lifetime එකක් නැත්නම් key එක “will simply live forever”:** හැමදාම ඉන්නවා (Redis docs). TTL එකේ උත්තරය -1 නම් lifetime එකක් නැහැ, -2 නම් එහෙම key එකක් නැහැ.
- **ඉතින් හැම වෙලේම වගේ එකක් දාන්න:** AWS කියන්නේ හැම key එකකටම එකක් ඕනේ කියලා, හැම write එකකදීම update කරන ඒවා ඇරෙන්න (AWS).

**උදාහරණය**

_Copy එකක clock එක_

```
SET product:42 '{…}' EX 300
TTL product:42   → 300
  (two minutes later)
TTL product:42   → 180
  (three more minutes)
TTL product:42   → -2   it's gone
```

_Words to know:_ Time to live (TTL) · _Message:_ Keep the Kettle for five minutes

---

### 2. What happens at zero · බිංදුවට ආවම මොකද වෙන්නේ

**Watch:** All three copies run out (“0 s left: expired”, “expired, still here”, “this one too”). Kai asks for the Kettle, so Redis notices, and removes it (“touched: removed”). Nobody asks for the others. A sweep in the background finds the Mug’s copy (“swept away ✓”), and will find the Toaster’s later (“not found yet”).

**බලන්න:** Copies තුනේම කල් ඉවර වෙනවා (“0 s: කල් ඉවරයි”, “කල් ඉවරයි, තාම මෙතන”, “මේකත් එහෙමයි”). Kai Kettle එක ඉල්ලනවා, එතකොට Redis ට ඒක දැනිලා අයින් කරනවා (“ඇහුවා: අයින් කළා”). අනිත් ඒවා කවුරුත් ඉල්ලන්නේ නැහැ. Background එකේ දුවන sweep එකකට Mug එකේ copy එක හම්බෙනවා (“sweep එකෙන් ගියා ✓”), Toaster එකේ එක පස්සේ හම්බෙයි (“තාම හම්බුණේ නැහැ”).

#### Beginner

**In simple words**

Does old soup vanish the very second its sticker says so? No! The box just sits there. There are two ways it goes. A cook reaches for it, reads the sticker, says “Yuck, too old!” and bins it. Or a helper walks past now and then, checks a few boxes, and bins the old ones. Either way, nobody ever eats it.

**Like in real life**

Old coupons in a drawer. They’re no good any more, but they stay there until you reach for one, or have a tidy-up.

**සරලව කිව්වොත්**

Sticker එකේ වෙලාව ආපු ගමන්ම පරණ soup එක අතුරුදහන් වෙනවද? නැහැ! Box එක එතනම තියෙනවා. ඒක යන විදි දෙකක් තියෙනවා. කෝකියෙක් ඒක ගන්න යනකොට sticker එක කියවලා, “ඡී, පරණයි!” කියලා විසි කරනවා. නැත්නම් helper කෙනෙක් ඉඳලා හිටලා ඇවිත්, boxes ටිකක් බලලා පරණ ඒවා විසි කරනවා. කොහොම වුණත්, කවුරුත් ඒක කන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ලාච්චුවේ තියෙන පරණ coupons. දැන් වැඩක් නැහැ, ඒත් එකක් ගන්න යනකම්, නැත්නම් ලාච්චුව අස් කරනකම් එතනම තියෙනවා.

#### Advanced

**How it works**

- **When it’s touched (passive):** Redis removes an expired key when somebody asks for it (Redis docs). So you never get an expired value back.
- **In the background (active):** it regularly tests a few random keys that have a lifetime, and deletes the expired ones (Redis docs). By default, it tries to keep expired keys below about 10% (redis.conf).
- **So expired keys use memory for a while** (redis.conf).
- **Other caches are lazier.** lru-cache removes an expired item only when it’s next asked for, unless you set ttlAutopurge (lru-cache docs). ASP.NET Core’s memory cache has no timer either: it scans when it’s used (Microsoft docs).
- **Redis goes by the clock.** It stores the time a key ends, so lifetimes run on even while Redis is off, and a wrong clock can end them early (Redis docs).

**Example**

_Expired first, removed later_

```
12:00:00  SET product:43 '{…}' EX 300
12:05:00  expired, still in memory
          (a GET now returns nil)
12:05:02  a sweep finds it: removed
```

**මෙය වැඩ කරන හැටි**

- **ඉල්ලුවම (passive):** කවුරුහරි ඉල්ලනකොට Redis කල් ඉකුත් වුණ key එක අයින් කරනවා (Redis docs). ඉතින් කල් ඉකුත් වුණ value එකක් කවදාවත් ඔයාට එන්නේ නැහැ.
- **Background එකේදී (active):** lifetime එකක් තියෙන keys කීපයක් නිතරම random විදිහට බලලා, කල් ඉකුත් වුණ ඒවා delete කරනවා (Redis docs). Default විදිහට, කල් ඉකුත් වුණ keys 10%කට විතර වඩා අඩුවෙන් තියාගන්න හදනවා (redis.conf).
- **ඉතින් memory එක එවෙලේම නිදහස් වෙන්නේ නැහැ:** කල් ඉකුත් වුණ keys ටික වෙලාවක් memory ගන්නවා (redis.conf).
- **අනිත් caches මීටත් කම්මැලියි:** ttlAutopurge දැම්මේ නැත්නම්, lru-cache කල් ඉකුත් වුණ item එකක් අයින් කරන්නේ ඊළඟට ඉල්ලුවම විතරයි (lru-cache docs). ASP.NET Core එකේ memory cache එකටත් timer එකක් නැහැ: පාවිච්චි කරනකොට තමයි scan කරන්නේ (Microsoft docs).
- **Redis යන්නේ ඔරලෝසුවට:** key එකක් ඉවර වෙන වෙලාව තමයි තියාගන්නේ, ඉතින් Redis off වෙලා තිබ්බත් lifetimes ගෙවෙනවා, වැරදි ඔරලෝසුවකින් කලින් ඉවර වෙන්නත් පුළුවන් (Redis docs).

**උදාහරණය**

_කල් ඉවරයි, අයින් වෙන්නේ පස්සේ_

```
12:00:00  SET product:43 '{…}' EX 300
12:05:00  expired, still in memory
          (a GET now returns nil)
12:05:02  a sweep finds it: removed
```

_Words to know:_ Passive expiration, Active expiration · _Message:_ No copy (MISS)

---

### 3. What resets the clock · Clock එක ආයෙත් පටන් ගන්නේ මොකෙන්ද

**Watch:** Three changes, three different results. Storing the Kettle again with a lifetime starts a new one (“SET EX: a new 300 s”). Changing one field of the Mug’s copy keeps the old clock running (“HSET: still 120 s left”). And storing the Toaster without a lifetime wipes it off (“SET: no use-by ✗”).

**බලන්න:** වෙනස්කම් තුනක්, ප්‍රතිඵල තුනක්. Lifetime එකක් එක්ක Kettle එක ආයෙත් තිබ්බම අලුත් එකක් පටන් ගන්නවා (“SET EX: අලුත් 300 s”). Mug එකේ copy එකේ එක field එකක් වෙනස් කළාම පරණ clock එකම දිගටම යනවා (“HSET: තාම තව 120 s”). Lifetime එකක් නැතුව Toaster එක තිබ්බම ඒක මැකිලා යනවා (“SET: lifetime නැහැ ✗”).

#### Beginner

**In simple words**

A cook changes the soup in a box. What happens to the sticker? If it’s a whole new box with a new sticker, you get five fresh minutes. If the cook just adds a pinch of salt, the old sticker stays on. But if the cook swaps the box and forgets the sticker… uh-oh! With no sticker, nobody will ever throw it out.

**Like in real life**

Moving leftovers into a new tub, and forgetting to copy the date across.

**සරලව කිව්වොත්**

කෝකියෙක් box එකක soup එක වෙනස් කරනවා. Sticker එකට මොකද වෙන්නේ? අලුත් sticker එකක් එක්ක අලුත්ම box එකක් නම්, අලුත් විනාඩි පහක්. ලුණු චුට්ටක් විතරක් දැම්මා නම්, පරණ sticker එකම. ඒත් box එක මාරු කරලා sticker එක අමතක වුණොත්… අයියෝ! Sticker එකක් නැත්නම්, කවුරුත් කවදාවත් ඒක විසි කරන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඉතුරු කෑම අලුත් box එකකට දාලා, date එක ලියන්න අමතක වෙන එක.

#### Advanced

**How it works**

- **Replacing a value wipes its lifetime.** SET overwrites the key, and its lifetime goes too, unless the SET brings a new one (Redis docs).
- **Changing part of it doesn’t.** HSET, INCR and LPUSH leave the clock alone (Redis docs). The Mug is kept as a hash here, so HSET works.
- **To keep the clock,** use SET … KEEPTTL. To give a key a new one, use EXPIRE (Redis docs).
- **How to spot it:** TTL says -1. INFO shows keys and expires for each database, so if expires is smaller, some keys will live forever (Redis docs).

**Example**

_The TTL after each command_

```
SET product:42 '{…}' EX 300   → 300
HSET product:43 price 20      → 120
SET product:44 '{…}'          → -1 ✗
SET product:44 '{…}' KEEPTTL  → kept
```

**මෙය වැඩ කරන හැටි**

- **Value එකක් මාරු කළාම lifetime එක මැකෙනවා:** SET එකෙන් key එක උඩින් ලියනවා, lifetime එකත් යනවා, SET එකේම අලුත් එකක් නැත්නම් (Redis docs).
- **කොටසක් වෙනස් කළාට එහෙම වෙන්නේ නැහැ:** HSET, INCR සහ LPUSH clock එකට අත තියන්නේ නැහැ (Redis docs). මෙතන Mug එක තියාගෙන ඉන්නේ hash එකක් විදිහට, ඒකයි HSET වැඩ කරන්නේ.
- **Clock එක තියාගන්න:** SET … KEEPTTL පාවිච්චි කරන්න. Key එකකට අලුත් එකක් දෙන්න EXPIRE (Redis docs).
- **අඳුරගන්නේ කොහොමද:** TTL එක -1 කියනවා. INFO එකේ හැම database එකකම keys සහ expires පෙන්නනවා, ඉතින් expires අඩු නම්, සමහර keys හැමදාම ඉන්නවා (Redis docs).

**උදාහරණය**

_හැම command එකකටම පස්සේ TTL එක_

```
SET product:42 '{…}' EX 300   → 300
HSET product:43 price 20      → 120
SET product:44 '{…}'          → -1 ✗
SET product:44 '{…}' KEEPTTL  → kept
```

_Words to know:_ Volatile key · _Message:_ Change one field of the Mug’s copy

---

## Choosing a lifetime · Lifetime එකක් තෝරන එක

### 4. How long? · කොච්චර කල්ද?

**Watch:** Three lifetimes, for copies that are each read once a second (“10 s: 91% saved”, “1 min: 98% saved”, “1 h: 99.97% saved”). Then the sale starts (“sale: prices go down”), and every copy is wrong until its time is up (“wrong for ≤ 10 s”, “wrong for ≤ 1 min”, “wrong for ≤ 1 hour ✗”).

**බලන්න:** තත්පරේකට එක පාරක් කියවන copies තුනකට lifetimes තුනක් (“10 s: 91%ක් ඉතුරුයි”, “විනාඩි 1: 98%ක් ඉතුරුයි”, “පැය 1: 99.97%ක් ඉතුරුයි”). ඊට පස්සේ sale එක පටන් ගන්නවා (“sale: prices අඩු වුණා”), කල් ඉවර වෙනකම් හැම copy එකක්ම වැරදියි (“වැරදියි ≤ 10 s”, “වැරදියි ≤ විනාඩි 1”, “වැරදියි ≤ පැය 1 ✗”).

#### Beginner

**In simple words**

What time should go on the sticker? Too soon, and the cooks run to the storeroom all day long. Too late, and people eat old soup. So ask: how bad is it if this is a bit old? Salt is fine for ages. Fish isn’t!

**Like in real life**

Checking the weather. Every second is silly, and once a week is no use at all.

**සරලව කිව්වොත්**

Sticker එකේ මොන වෙලාවද ලියන්නේ? ඉක්මන් වැඩි නම්, කෝකියෝ දවස තිස්සේ storeroom එකට දුවනවා. පරක්කු වැඩි නම්, මිනිස්සු පරණ soup කනවා. ඉතින් අහන්න: මේක ටිකක් පරණ වුණොත් කොච්චර නරකද? ලුණු නම් ගොඩක් කල් තියෙනවා. මාළු එහෙම නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

වැස්සද කියලා බලන එක. හැම තත්පරේම බලන එක පිස්සුවක්, සතියකට සැරයක් බැලුවාම වැඩක් නැහැ.

#### Advanced

**How it works**

- **Start from how wrong it may be.** With one cache, the lifetime is the longest a copy can stay wrong (general; step 7 for more than one). A price might get a minute, a description an hour.
- **Longer helps less and less.** At one read a second, 10 seconds already saves 91% of the trips, and a minute saves 98% (tried out).
- **Rarely read copies gain little.** At one read a minute, 10 seconds saves only 14% (tried out).
- **So even a few seconds helps a busy key.** AWS suggests 5 seconds around a query that’s “getting hammered” (AWS).
- **Then measure.** A low hit rate with a high expired_keys count may mean the lifetime is too short (Redis docs).

**Example**

_What a longer lifetime saves_

```
one read a second, trips saved:
  1 second     50%
  10 seconds   91%
  1 minute     98%
  1 hour       99.97%
saved = reads / (reads + 1)
  (reads in one lifetime)
```

**මෙය වැඩ කරන හැටි**

- **කොච්චර වැරදි වුණාට කමක් නැද්ද කියන එකෙන් පටන් ගන්න:** එක cache එකක් නම්, copy එකක් වැරදියට තියෙන්න පුළුවන් උපරිම කාලය lifetime එක (general; කීපයක් නම් step 7). Price එකකට විනාඩියක්, description එකකට පැයක් වෙන්න පුළුවන්.
- **දිග කරන්න කරන්න වාසිය අඩුයි:** තත්පරේකට එක read එකකදී, තත්පර 10කින් දැනටමත් trips 91%ක් ඉතුරුයි, විනාඩියකින් 98%ක් (try කරලා බැලුවා).
- **කලාතුරකින් කියවන copies වලට වාසිය අඩුයි:** විනාඩියකට එක read එකකදී, තත්පර 10කින් ඉතුරු වෙන්නේ 14%යි (try කරලා බැලුවා).
- **ඉතින් busy key එකකට තත්පර කීපයක් වුණත් ලොකු උදව්වක්:** “getting hammered” වෙන query එකකට AWS තත්පර 5ක් යෝජනා කරනවා (AWS).
- **ඊට පස්සේ මැනලා බලන්න:** hit rate එක අඩුයි, expired_keys ගාණ වැඩියි නම්, lifetime එක කෙටි වැඩි වෙන්න පුළුවන් (Redis docs).

**උදාහරණය**

_දිග lifetime එකකින් ඉතුරු වෙන දේ_

```
one read a second, trips saved:
  1 second     50%
  10 seconds   91%
  1 minute     98%
  1 hour       99.97%
saved = reads / (reads + 1)
  (reads in one lifetime)
```

_Words to know:_ Hit rate, Staleness · _Message:_ The Kettle, from its copy (HIT)

---

### 5. Stored, or last used? · තිබ්බ වෙලාවද, අන්තිමට ගත්තු වෙලාවද?

**Watch:** Kai keeps opening the Kettle and the Mug. The Kettle’s clock runs down whatever happens (“fixed: 60 s left”). The Mug’s starts again at every read (“sliding: 300 s again”). The Toaster’s slides too, but nobody opens it, so it runs out (“unused: gone”).

**බලන්න:** Kai දිගටම Kettle එකයි Mug එකයි අරිනවා. මොනවා වුණත් Kettle එකේ clock එක ගෙවෙනවා (“fixed: තව 60 s”). Mug එකේ එක හැම read එකකදීම ආයෙත් පටන් ගන්නවා (“sliding: ආයෙත් 300 s”). Toaster එකෙත් sliding, ඒත් කවුරුත් ඒක අරින්නේ නැහැ, ඉතින් ඉවර වෙනවා (“කවුරුත් නැහැ: ගියා”).

#### Beginner

**In simple words**

There are two kinds of sticker. One says “bin this at five past twelve”, and that’s that. The other is an egg timer: whenever someone takes a spoonful, you turn it over, and it starts again. It only runs out when nobody touches the box.

**Like in real life**

A library book is due back on its date, however often you read it. A light with a motion sensor stays on as long as people keep walking past.

**සරලව කිව්වොත්**

Stickers වර්ග දෙකක් තියෙනවා. එකක් කියනවා “12:05 ට විසි කරන්න”, එච්චරයි. අනිත් එක වැලි ඔරලෝසුවක්: කවුරුහරි හැන්දක් ගත්තු ගමන් ඒක අනිත් පැත්ත හරවනවා, ආයෙත් මුල ඉඳන්. ඒක ඉවර වෙන්නේ කවුරුත් box එකට අත නොතියන කොට විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Library පොතක් කීපාරක් කියෙව්වත් දෙන්න ඕනේ දවස එකමයි. ඒත් motion sensor light එකක් මිනිස්සු යන එන තාක් කල් පත්තු වෙලා තියෙනවා.

#### Advanced

**How it works**

- **Fixed (absolute)** counts from when the copy was stored. Reading it changes nothing. SET … EX works like this (Redis docs).
- **Sliding** starts again at each read. In Redis, GETEX reads a key and sets its lifetime in one command (Redis docs).
- **They answer different questions.** Fixed asks, “Could this be out of date?” Sliding asks, “Is anyone still using this?” (general).
- **Sliding suits sessions,** where OWASP wants an idle timeout and an absolute one too (OWASP).
- **Sliding alone is risky for copies.** Such an item “is at risk of never expiring” (Microsoft docs). That’s the scenario.

**Example**

_Two ways to read_

```
# fixed: reading changes nothing
GET product:42
# sliding: reading starts it again
GETEX product:43 EX 300
```

**මෙය වැඩ කරන හැටි**

- **Fixed (absolute):** copy එක තිබ්බ වෙලාවේ ඉඳන් ගණන් කරනවා. කියෙව්වාට මුකුත් වෙනස් වෙන්නේ නැහැ. SET … EX වැඩ කරන්නේ මෙහෙම (Redis docs).
- **Sliding:** හැම read එකකදීම ආයෙත් පටන් ගන්නවා. Redis වල GETEX එක command එකකින් key එක කියවලා lifetime එකත් දානවා (Redis docs).
- **ඒ දෙක අහන්නේ වෙනස් ප්‍රශ්න දෙකක්:** Fixed අහන්නේ “මේක පරණ වෙලා වෙන්න පුළුවන්ද?” Sliding අහන්නේ “තාම කවුරුහරි මේක පාවිච්චි කරනවද?” (general).
- **Sessions වලට sliding හොඳයි:** OWASP එතනදී idle timeout එකකුයි absolute එකකුයි දෙකම ඕනේ කියනවා (OWASP).
- **Copies වලට sliding විතරක් දාන එක භයානකයි:** එහෙම item එකක් “is at risk of never expiring” (Microsoft docs). Scenario එක ඒ ගැන.

**උදාහරණය**

_කියවන විදි දෙකක්_

```
# fixed: reading changes nothing
GET product:42
# sliding: reading starts it again
GETEX product:43 EX 300
```

_Words to know:_ Absolute expiration, Sliding expiration · _Message:_ Read the Mug’s copy, and start its clock again

---

### 6. Not all at once · ඔක්කොම එකපාර එපා

**Watch:** The shop restarts, and fills its cache in one go, so every copy has the same time left (“300 s left”). Five minutes later, they all run out in the same second (“0 s left: expired”), and the database is swamped (“10,000 reads at once”). With a little randomness (“adds a random bit”), each ends at its own time (“312 s left”, “341 s left”, “327 s left”), and the database copes (“about 200 a second ✓”).

**බලන්න:** Shop එක restart වෙලා cache එක එකපාර පුරවනවා, ඉතින් හැම copy එකකටම එකම වෙලාව (“තව 300 s”). විනාඩි පහකට පස්සේ ඔක්කොම එකම තත්පරේ ඉවර වෙනවා (“0 s: කල් ඉවරයි”), database එකට දරාගන්න බැහැ (“එකපාර reads 10,000ක්”). Randomness ටිකක් දැම්මම (“random ටිකක් දානවා”) එක එකක් ඉවර වෙන්නේ වෙන වෙන වෙලාවල් වල (“තව 312 s”, “තව 341 s”, “තව 327 s”), database එකට ලේසියි (“තත්පරේට 200ක් විතර ✓”).

#### Beginner

**In simple words**

The cook fills the whole fridge at twelve, and puts the same sticker on every box: five past twelve. And at five past twelve, everything is too old at once! All the cooks run to the storeroom together, and get stuck in the door. So write a slightly different time on each box.

**Like in real life**

Schools that let classes out to lunch a few minutes apart, so the queue never gets too long.

**සරලව කිව්වොත්**

කෝකියා 12ට මුළු fridge එකම පුරවලා, හැම box එකකම එකම sticker එක ගහනවා: 12:05. 12:05 ට ඔක්කොම එකපාර පරණයි! කෝකියෝ ඔක්කොම එකට storeroom එකට දුවලා, දොරේ හිරවෙනවා. ඉතින් හැම box එකකම ටිකක් වෙනස් වෙලාවක් ලියන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කෑම වෙලාවට පන්ති විනාඩි කීපෙක පරතරයක් ඇතුව එළියට යවන ඉස්කෝල, එතකොට queue එක දිග වැඩි වෙන්නේ නැහැ.

#### Advanced

**How it works**

- **Copies stored together expire together:** after a restart, a deploy, or warming the cache (AWS; general).
- **Add some randomness,** called jitter. AWS’s example adds up to two minutes to an hour (AWS).
- **The difference is huge.** Of 10,000 copies stored together, all 10,000 ended in one second. With up to a minute extra, no second had more than 199 (tried out).
- **One very popular copy** is a different problem: many requests miss it together. See Application Cache (one load, shared) and Stale-While-Revalidate (an old copy while it’s refreshed).

**Example**

_A random lifetime_

```
// 5 minutes, plus up to 1 more
const extra = Math.random() * 60;
const ttl = 300 + Math.floor(extra);
await cache.set(key, json, {
  expiration: {
    type: "EX",
    value: ttl,
  },
});
```

**මෙය වැඩ කරන හැටි**

- **එකට තිබ්බ copies එකටම ඉවර වෙනවා:** restart එකකට, deploy එකකට, cache එක warm කළාට පස්සේ (AWS; general).
- **Randomness ටිකක් දාන්න:** ඒකට jitter කියනවා. AWS උදාහරණයේ පැයකට තව විනාඩි දෙකක් දක්වා එකතු කරනවා (AWS).
- **වෙනස ලොකුයි:** එකට තිබ්බ copies 10,000න් 10,000ම එක තත්පරේකදී ඉවර වුණා. තව විනාඩියක් දක්වා එකතු කළාම, කිසිම තත්පරේක 199ට වඩා ඉවර වුණේ නැහැ (try කරලා බැලුවා).
- **ගොඩක් ජනප්‍රිය එක copy එකක්:** වෙනම ප්‍රශ්නයක්: requests ගොඩක් එකට miss වෙනවා. Application Cache (එක load එකක්, බෙදාගෙන) සහ Stale-While-Revalidate (අලුත් වෙනකම් පරණ copy එක) බලන්න.

**උදාහරණය**

_Random lifetime එකක්_

```
// 5 minutes, plus up to 1 more
const extra = Math.random() * 60;
const ttl = 300 + Math.floor(extra);
await cache.set(key, json, {
  expiration: {
    type: "EX",
    value: ttl,
  },
});
```

_Words to know:_ Jitter · _Message:_ Keep the Kettle for 312 seconds

---

## In a real system · ඇත්ත system එකක

### 7. Lifetimes add up · Lifetimes එකතු වෙනවා

**Watch:** The Kettle’s copy is stored just before its price changes (“price 100 → 80”), so it’s old for its whole lifetime (“old, for up to 300 s”). Just before that ends, the CDN takes a copy, with its own 60 seconds (“+ 60 s”). Just before that ends, Kai’s page takes one, with 60 more (“+ 60 s: 7 min old ✗”). The fix: the app server says how much time is left (“passes on time left”), so nothing starts again from the full time (“5 min old at most ✓”).

**බලන්න:** Kettle එකේ price එක වෙනස් වෙන්න පොඩ්ඩකට කලින් (“price 100 → 80”) copy එක තියාගන්නවා, ඉතින් ඒක මුළු lifetime එකම පරණයි (“පරණයි, 300 s දක්වා”). ඒක ඉවර වෙන්න පොඩ්ඩකට කලින් CDN එක copy එකක් ගන්නවා, තමන්ගේම තත්පර 60ක් එක්ක (“+ 60 s”). ඒකත් ඉවර වෙන්න පොඩ්ඩකට කලින් Kai ගේ page එක එකක් ගන්නවා, තව 60ක් එක්ක (“+ 60 s: විනාඩි 7ක් ✗”). විසඳුම: තව කොච්චර වෙලා තියෙනවද කියලා app server එක කියනවා (“ඉතුරු වෙලාව යවනවා”), ඉතින් මුකුත් මුල ඉඳන් පටන් ගන්නේ නැහැ (“වැඩිම විනාඩි 5යි ✓”).

#### Beginner

**In simple words**

The soup sits in the fridge for five minutes. Just before it’s too old, someone moves it to the counter, and puts on a new sticker: one more minute. Just before that runs out, it goes to Kai’s table, with another new sticker: one more minute! Now it’s seven minutes old, and every sticker said it was fine. So never write a new time. Copy the old one across.

**Like in real life**

“The shop shuts in ten minutes!” If everyone who passes it on still says “ten minutes”, the last person gets there too late.

**සරලව කිව්වොත්**

Soup එක විනාඩි පහක් fridge එකේ. පරණ වෙන්න පොඩ්ඩකට කලින් කවුරුහරි ඒක counter එකට අරන් අලුත් sticker එකක් ගහනවා: තව විනාඩියක්. ඒකත් ඉවර වෙන්න පොඩ්ඩකට කලින් Kai ගේ මේසෙට, ආයෙත් අලුත් sticker එකක්: තව විනාඩියක්! දැන් ඒකට විනාඩි හතයි, ඒත් හැම sticker එකක්ම කිව්වේ හරි කියලා. ඉතින් අලුත් වෙලාවක් ලියන්න එපා. පරණ එකම copy කරන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“තව විනාඩි දහයකින් කඩේ වහනවා!” කටින් කට යනකොට හැමෝම “විනාඩි දහයක්” කියනවා නම්, අන්තිම කෙනා යනකොට කඩේ වහලා.

#### Advanced

**How it works**

- **Each cache starts its own clock,** so in the worst case the lifetimes add up: 300 + 60 + 60 seconds (general; about 7 minutes when tried out).
- **HTTP caches avoid this.** They send an Age header, and the next cache takes that off the lifetime (RFC 9111). Redis and the page’s memory aren’t HTTP caches.
- **So pass on the time left.** Ask Redis with TTL, and send that as the max-age, never more (general). The page can take its lifetime from the same number. The worst case was 5 minutes again (tried out).
- **In the page, there are two clocks.** In TanStack Query, staleTime is how long an answer is trusted (0 by default), and gcTime is how long it’s kept once nothing on screen uses it (5 minutes by default) (TanStack docs).
- **staleTime isn’t an alarm.** A page left open doesn’t refetch when it ends (tried out). It waits for a focus, a mount or a reconnect (TanStack docs; Cache Invalidation, step 8).

**Example**

_Added up, or passed on_

```
shared cache    300 s
CDN            + 60 s
Kai's page     + 60 s
worst case      420 s = 7 minutes

TTL product:42 → 12
Cache-Control: max-age=12
```

**මෙය වැඩ කරන හැටි**

- **හැම cache එකක්ම තමන්ගේ clock එක පටන් ගන්නවා:** ඉතින් නරකම වෙලාවට lifetimes එකතු වෙනවා: තත්පර 300 + 60 + 60 (general; try කරලා බලද්දි විනාඩි 7ක් විතර).
- **HTTP caches වලට මේක වෙන්නේ නැහැ:** ඒවා Age header එකක් යවනවා, ඊළඟ cache එක ඒක lifetime එකෙන් අඩු කරනවා (RFC 9111). Redis සහ page එකේ memory එක HTTP caches නෙවෙයි.
- **ඉතින් ඉතුරු වෙලාව යවන්න:** TTL එකෙන් Redis ගෙන් අහලා, ඒක max-age විදිහට යවන්න, කවදාවත් ඊට වඩා නෙවෙයි (general). Page එකටත් ඒ ගාණම ගන්න පුළුවන්. නරකම වෙලාව ආයෙත් විනාඩි 5යි (try කරලා බැලුවා).
- **Page එක ඇතුළේ clocks දෙකක්:** TanStack Query වල, staleTime කියන්නේ answer එකක් විශ්වාස කරන කාලය (default 0), gcTime කියන්නේ screen එකේ මුකුත් ඒක පාවිච්චි නොකරන කොට තියාගන්න කාලය (default විනාඩි 5) (TanStack docs).
- **staleTime කියන්නේ alarm එකක් නෙවෙයි:** ඇරලා තියෙන page එකක් ඒක ඉවර වුණාම refetch කරන්නේ නැහැ (try කරලා බැලුවා). Focus එකක්, mount එකක් හෝ reconnect එකක් වෙනකම් ඉන්නවා (TanStack docs; Cache Invalidation, step 8).

**උදාහරණය**

_එකතු වෙලා, නැත්නම් ඉතුරු ටික යවලා_

```
shared cache    300 s
CDN            + 60 s
Kai's page     + 60 s
worst case      420 s = 7 minutes

TTL product:42 → 12
Cache-Control: max-age=12
```

_Words to know:_ staleTime, gcTime · _Message:_ The Kettle, to keep for the 12 seconds that are left

---

### 8. Full before its time · කල් ඉවර වෙන්න කලින් පිරිලා

**Watch:** The cache is full, and a new product needs room (“full: one must go”). Nothing has expired. The Kettle is read most, but not just now (“900 reads, 2 min ago”); the Mug less (“40 reads, 1 min ago”); the Toaster only once, but just now (“1 read, just now”). LRU removes the one used longest ago, which is everyone’s favourite (“LRU: this one goes ✗”). LFU removes the one used least often (“LFU: this one goes ✓”).

**බලන්න:** Cache එක පිරිලා, අලුත් product එකකට ඉඩ ඕනේ (“පිරිලා: එකක් යන්න ඕනේ”). කිසිම එකක කල් ඉවර නැහැ. වැඩිපුරම කියවන්නේ Kettle එක, ඒත් දැන් නෙවෙයි (“reads 900, 2 min කලින්”); Mug එක ඊට අඩුයි (“reads 40, 1 min කලින්”); Toaster එක එක පාරයි, ඒත් දැන්මයි (“read 1ක්, දැන්”). LRU අයින් කරන්නේ ගත්තේ ඉස්සරම එක, ඒක හැමෝගෙම ප්‍රියතම එක (“LRU: මේක යනවා ✗”). LFU අයින් කරන්නේ අඩුවෙන්ම ගන්න එක (“LFU: මේක යනවා ✓”).

#### Beginner

**In simple words**

The fridge is full, and a new box has to go in. Nothing is too old yet, but something has to go! Rule one: bin the box nobody has touched for the longest time. Rule two: bin the box that’s hardly ever opened. Kettle soup is everybody’s favourite, but nobody has had any for two minutes. Rule one would bin it!

**Like in real life**

Clearing out your wardrobe in summer. “Not worn lately” throws out your favourite winter coat. “Hardly ever worn” doesn’t.

**සරලව කිව්වොත්**

Fridge එක පිරිලා, අලුත් box එකක් දාන්න ඕනේ. තාම මුකුත් පරණ නැහැ, ඒත් එකක් යන්නම ඕනේ! පළවෙනි rule එක: වැඩිම වෙලාවක් කවුරුත් අත තියපු නැති box එක විසි කරන්න. දෙවෙනි rule එක: අරින්නේම නැති තරම් box එක විසි කරන්න. Kettle soup හැමෝගෙම ප්‍රියතම එක, ඒත් විනාඩි දෙකකින් කවුරුත් ගත්තේ නැහැ. පළවෙනි rule එකෙන් විසි වෙන්නේ ඒක!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අල්මාරිය අස් කරන එක. “මේ දවස් වල ඇන්දේ නැහැ” කිව්වොත් වෙසක් එකට අඳින ලස්සන ඇඳුමත් යනවා. “කවදාවත් වගේ අඳින්නේ නැහැ” කිව්වොත් ඒක ඉතුරු වෙනවා.

#### Advanced

**How it works**

- **Expired** means its time was up. Evicted means there was no room. Redis counts them apart, as expired_keys and evicted_keys (Redis docs). So a lifetime is a maximum, not a promise (general).
- **LRU** removes the least recently used, and allkeys-lru is “a good default option” (Redis docs). LFU removes the least often used.
- **LRU can be fooled.** There was room for 100 copies. After a crawler read 1,000 pages once each, LRU had kept none of the 80 popular ones, and LFU all 80 (tried out).
- **LFU can hold a grudge.** It kept yesterday’s favourites and got no hits on today’s (tried out). So Redis lets the counts fade (Redis docs).
- **Read the numbers.** Lots of evictions: the wrong policy, or too little memory. Lots of expiries and few hits: lifetimes too short (Redis docs; general). More on memory limits in In-Memory Caching.

**Example**

_Time was up, or no room?_

```
INFO stats
  keyspace_hits:9500
  keyspace_misses:500   → 95% hits
  expired_keys:480      time was up
  evicted_keys:3        no room
```

**මෙය වැඩ කරන හැටි**

- **Expired සහ evicted:** expired කියන්නේ කල් ඉවරයි. Evicted කියන්නේ ඉඩ නැහැ. Redis ඒ දෙක වෙන වෙනම ගණන් කරනවා, expired_keys සහ evicted_keys විදිහට (Redis docs). ඉතින් lifetime එකක් කියන්නේ උපරිමයක්, පොරොන්දුවක් නෙවෙයි (general).
- **LRU සහ LFU:** LRU අයින් කරන්නේ ගත්තේ ඉස්සරම එක, allkeys-lru “a good default option” (Redis docs). LFU අයින් කරන්නේ අඩුවෙන්ම ගන්න එක.
- **LRU රවට්ටන්න පුළුවන්:** copies 100කට ඉඩ තිබ්බා. Crawler එකක් pages 1,000ක් එක පාර ගානේ කියෙව්වට පස්සේ, ජනප්‍රිය 80න් එකක්වත් LRU ළඟ තිබ්බේ නැහැ, LFU ළඟ 80ම තිබ්බා (try කරලා බැලුවා).
- **LFU පරණ දේවල් අත අරින්නේ නැහැ:** ඒක ඊයේ ජනප්‍රිය ඒවා තියාගෙන, අද ඒවාට hits එකක්වත් ගත්තේ නැහැ (try කරලා බැලුවා). ඉතින් Redis counts ටික ටික අඩු කරනවා (Redis docs).
- **Numbers කියවන්න:** evictions ගොඩයි නම්: policy එක වැරදියි, නැත්නම් memory මදි. Expiries ගොඩයි hits අඩුයි නම්: lifetimes කෙටි වැඩියි (Redis docs; general). Memory limits ගැන වැඩි විස්තර In-Memory Caching එකේ.

**උදාහරණය**

_කල් ඉවරද, ඉඩ නැද්ද?_

```
INFO stats
  keyspace_hits:9500
  keyspace_misses:500   → 95% hits
  expired_keys:480      time was up
  evicted_keys:3        no room
```

_Words to know:_ Eviction, LRU, LFU · _Message:_ Keep a new product: one must make room

---

## Scenarios

## Scenario: The price that never changed · කවදාවත් වෙනස් නොවුණ price එක

Every read starts the clock again, so the most popular copy never expires.

හැම read එකකින්ම clock එක ආයෙත් පටන් ගන්නවා, ඉතින් ජනප්‍රියම copy එක ඉවර වෙන්නේම නැහැ.

### 1. Every read starts it again · හැම read එකකින්ම ආයෙත් පටන් ගන්නවා

**Watch:** The Kettle’s copy has only a sliding lifetime, and someone reads it every 20 seconds (“sliding: 300 s again”). The price changes (“price = 80”), but the copy never runs out (“a day later: still 100”), and Kai sees it (“sees 100 ✗”).

**බලන්න:** Kettle එකේ copy එකට තියෙන්නේ sliding lifetime එකක් විතරයි, තත්පර 20කට සැරයක් කවුරුහරි ඒක කියවනවා (“sliding: ආයෙත් 300 s”). Price එක වෙනස් වෙනවා (“price = 80”), ඒත් copy එක ඉවර වෙන්නේම නැහැ (“දවසකට පස්සේ: තාම 100”), Kai ට පේන්නෙත් ඒක (“පේන්නේ 100 ✗”).

#### Beginner

**In simple words**

Everybody loves Kettle soup. Each time someone takes a spoonful, the egg timer gets turned over, so it never runs out. Tomorrow, it’s still yesterday’s soup. The most popular soup is the oldest soup!

**Like in real life**

Hitting snooze every time the alarm rings, so you never get up.

**සරලව කිව්වොත්**

හැමෝම Kettle soup වලට ආසයි. කවුරුහරි හැන්දක් ගන්න හැම පාරම වැලි ඔරලෝසුව හරවනවා, ඉතින් ඒක ඉවර වෙන්නේම නැහැ. හෙටත් තියෙන්නේ ඊයේ soup එක. ජනප්‍රියම soup එක තමයි පරණම එක!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Alarm එක වදින හැම පාරම snooze ඔබන එක, ඉතින් කවදාවත් නැගිටින්නේ නැහැ.

#### Advanced

**How it works**

- **The busier the key, the older the copy.** Only quiet keys ever expire (general).
- **Nothing looks wrong:** there are no errors, and the hit rate is superb (general).
- **It really never ends:** read every 20 seconds for a day, the copy was loaded once and never saw the new price (tried out).

**Example**

_A clock that never runs down_

```
12:00:00  GETEX … EX 300  → 100
12:00:20  GETEX … EX 300  → 100
(4,320 reads a day)
the clock never gets below 280
```

**මෙය වැඩ කරන හැටි**

- **Key එක busy වෙන්න වෙන්න copy එක පරණයි:** ඉවර වෙන්නේ කවුරුත් නොගන්න keys විතරයි (general).
- **වැරැද්දක් පේන්නේ නැහැ:** errors නැහැ, hit rate එකත් නියමයි (general).
- **ඇත්තටම ඉවර වෙන්නේ නැහැ:** දවසක් තිස්සේ තත්පර 20කට සැරයක් කියෙව්වා, copy එක load වුණේ එක පාරයි, අලුත් price එක කවදාවත් දැක්කේ නැහැ (try කරලා බැලුවා).

**උදාහරණය**

_කවදාවත් ඉවර නොවෙන clock එකක්_

```
12:00:00  GETEX … EX 300  → 100
12:00:20  GETEX … EX 300  → 100
(4,320 reads a day)
the clock never gets below 280
```

_Words to know:_ Sliding expiration, Staleness · _Message:_ Read the Kettle’s copy, and start its clock again

---

### 2. A sliding lifetime with an end · අවසානයක් තියෙන sliding lifetime එකක්

**Watch:** Now the copy may slide, but only up to an hour (“1 hour at most”). When the hour is up (“1 hour: time’s up”), the next read loads the new price (“loads 80”), and Kai sees it (“sees 80 ✓”).

**බලන්න:** දැන් copy එකට slide වෙන්න පුළුවන්, ඒත් පැයක් දක්වා විතරයි (“වැඩිම පැය 1යි”). පැය ඉවර වුණාම (“පැය 1: කල් ඉවරයි”), ඊළඟ read එක අලුත් price එක ගන්නවා (“80 ගත්තා”), Kai ට ඒක පේනවා (“පේන්නේ 80 ✓”).

#### Beginner

**In simple words**

Put two stickers on the box: the egg timer, and one that says “bin this at one o’clock, whatever happens”.

**Like in real life**

A parking meter you can keep topping up, but never past two hours.

**සරලව කිව්වොත්**

Box එකේ stickers දෙකක් ගහන්න: වැලි ඔරලෝසුවයි, “මොනවා වුණත් 1ට විසි කරන්න” කියන එකයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දිගටම සල්ලි දාන්න පුළුවන්, ඒත් පැය දෙකකට වඩා බැරි parking meter එකක්.

#### Advanced

**How it works**

- **Set both.** A fixed limit “sets an upper bound on how long the item can be cached” (Microsoft docs). With a limit of an hour, the new price was seen after an hour (tried out).
- **Redis has no single command for both,** so store the end time in the copy, and never slide past it (general).
- **Simpler still:** use a fixed lifetime for copies, and keep sliding for sessions (general).

**Example**

_Slide, but not past the end_

```
// the copy remembers when to end
const left = copy.endsAt - now;
if (left <= 0) return load();
const ttl = Math.min(300, left);
```

**මෙය වැඩ කරන හැටි**

- **දෙකම දාන්න:** fixed limit එකක් “sets an upper bound on how long the item can be cached” (Microsoft docs). පැයක limit එකක් එක්ක, අලුත් price එක පැයකින් දැක්කා (try කරලා බැලුවා).
- **Redis වල දෙකටම එක command එකක් නැහැ:** ඉතින් ඉවර වෙන වෙලාව copy එකේම තියාගෙන, ඒක පහු කරගෙන slide වෙන්න දෙන්න එපා (general).
- **මීටත් සරලයි:** copies වලට fixed lifetime එකක්, sliding තියාගන්න sessions වලට (general).

**උදාහරණය**

_Slide වෙන්න, ඒත් අවසානය වෙනකම් විතරයි_

```
// the copy remembers when to end
const left = copy.endsAt - now;
if (left <= 0) return load();
const ttl = Math.min(300, left);
```

_Words to know:_ Absolute expiration · _Message:_ Keep the Kettle, at its new price

---

## Scenario: The product that isn’t there · එතන නැති product එක

A product that doesn’t exist is never cached, so every lookup hits the database.

නැති product එකක් කවදාවත් cache වෙන්නේ නැහැ, ඉතින් හැම lookup එකක්ම database එකට.

### 1. Every lookup is a miss · හැම lookup එකක්ම miss එකක්

**Watch:** The shop has stopped selling the Mug, but old links still point to it. There’s no copy (“nothing here: MISS”), and it isn’t in the database either, so every request makes the whole trip (“600 reads for nothing”). Kai gets nothing (“404 Not Found”).

**බලන්න:** Shop එක Mug එක විකුණන එක නැවැත්තුවා, ඒත් පරණ links තාම ඒකට යනවා. Copy එකක් නැහැ (“මෙතන නැහැ: MISS”), database එකෙත් නැහැ, ඉතින් හැම request එකක්ම මුළු ගමනම යනවා (“නිකන්ම reads 600ක්”). Kai ට මුකුත් ලැබෙන්නේ නැහැ (“404 Not Found”).

#### Beginner

**In simple words**

“Mug soup, please!” It’s not in the fridge, so the cook runs to the storeroom. It’s not there either: it’s off the menu. “Sorry!” Then the next customer wants Mug soup, and the cook runs again. And again. All day, for nothing.

**Like in real life**

Walking to the letterbox every five minutes on a Sunday.

**සරලව කිව්වොත්**

“Mug soup එකක් දෙන්න!” Fridge එකේ නැහැ, ඉතින් කෝකියා storeroom එකට දුවනවා. එතනත් නැහැ: menu එකෙන් අයින් කරලා. “සමාවෙන්න!” ඊළඟ customer ටත් Mug soup ඕනේ, කෝකියා ආයෙත් දුවනවා. ආයෙත්. දවස තිස්සේ, නිකන්ම.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඉරිදා දවසක විනාඩි පහකට සැරයක් ලියුම් පෙට්ටිය බලන්න යන එක.

#### Advanced

**How it works**

- **A “no” is never stored.** Look-then-load code usually keeps only what it finds; Azure’s sample skips empty values on purpose (Azure).
- **So it never becomes a hit:** at ten lookups a second, that’s 600 database reads a minute (tried out).
- **Anyone can cause it:** broken links, or bots guessing ids. It’s called cache penetration (general).

**Example**

_Only what’s found is stored_

```
const p = await db.find(id); // null
if (p) await cache.set(key, json);
return p; // nothing was stored
```

**මෙය වැඩ කරන හැටි**

- **“නැහැ” කියන එක කවදාවත් තියාගන්නේ නැහැ:** සාමාන්‍ය look-then-load code එකක් තියාගන්නේ හම්බුණ දේවල් විතරයි; Azure උදාහරණයේ හිස් values ඕනෑකමින්ම මඟ අරිනවා (Azure).
- **ඉතින් ඒක කවදාවත් hit එකක් වෙන්නේ නැහැ:** තත්පරේට lookups දහයක් නම්, විනාඩියකට database reads 600ක් (try කරලා බැලුවා).
- **ඕනෑම කෙනෙක්ට මේක කරන්න පුළුවන්:** කැඩුණ links, නැත්නම් ids අනුමාන කරන bots. මේකට cache penetration කියනවා (general).

**උදාහරණය**

_තියාගන්නේ හම්බුණ දේවල් විතරයි_

```
const p = await db.find(id); // null
if (p) await cache.set(key, json);
return p; // nothing was stored
```

_Words to know:_ Cache penetration · _Message:_ Nothing found

---

### 2. Remember the “no” · “නැහැ” කියන එකත් මතක තියාගන්න

**Watch:** Now the app server stores the “no” too, but not for long (“no Mug, for 30 s”). The database is hardly asked (“2 reads a minute ✓”), and Kai still gets a quick answer (“404, but quick ✓”).

**බලන්න:** දැන් app server එක “නැහැ” කියන එකත් තියාගන්නවා, ඒත් වැඩි වෙලාවකට නෙවෙයි (“Mug නැහැ, 30 s ට”). Database එකෙන් අහන්නේ කලාතුරකින් (“විනාඩියට reads 2යි ✓”), Kai ට ඉක්මන් උත්තරයක් ලැබෙනවා (“404, ඒත් ඉක්මනට ✓”).

#### Beginner

**In simple words**

The cook puts an empty box in the fridge, with a note: “No Mug soup. Ask again soon.” Now nobody has to run.

**Like in real life**

A “Sold out” sign in the shop window, taken down every evening.

**සරලව කිව්වොත්**

කෝකියා fridge එකට හිස් box එකක් දානවා, note එකක් එක්ක: “Mug soup නැහැ. ටිකකින් ආයෙත් අහන්න.” දැන් කවුරුත් දුවන්න ඕනේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩේ වීදුරුවේ ගහපු “Sold out” board එකක්, හැම හවසම ගලවනවා.

#### Advanced

**How it works**

- **Negative caching** stores the “no” as a value of its own, so it can’t be mistaken for a miss (general).
- **Keep it short:** if the Mug comes back, the “no” is wrong. 30 seconds turned 600 reads a minute into 2 (tried out).
- **CDNs do it too:** Google’s Cloud CDN has a default of two minutes for a 404 (Google docs).
- **Made-up ids still get through,** because each one is new. Check ids first, and limit requests (general; Rate Limiting).

**Example**

_Store the “no”, but briefly_

```
const p = await db.find(id);
const json = JSON.stringify(p);
// null is stored too, as "null"
const value = p ? 300 : 30;
await cache.set(key, json, {
  expiration: { type: "EX", value },
});
```

**මෙය වැඩ කරන හැටි**

- **Negative caching:** “නැහැ” කියන එක වෙනම value එකක් විදිහට තියාගන්නවා, ඉතින් miss එකක් එක්ක පටලැවෙන්නේ නැහැ (general).
- **කෙටියෙන් තියාගන්න:** Mug එක ආපහු ආවොත් “නැහැ” කියන එක වැරදියි. තත්පර 30කින් විනාඩියට reads 600, 2ක් වුණා (try කරලා බැලුවා).
- **CDNs ත් මේක කරනවා:** Google ගේ Cloud CDN එකේ 404 එකකට default විනාඩි දෙකක් (Google docs).
- **හිතලු ids තාමත් යනවා:** හැම එකක්ම අලුත් නිසා. මුලින් ids check කරන්න, requests සීමා කරන්න (general; Rate Limiting).

**උදාහරණය**

_“නැහැ” තියාගන්න, ඒත් ටික වෙලාවකට_

```
const p = await db.find(id);
const json = JSON.stringify(p);
// null is stored too, as "null"
const value = p ? 300 : 30;
await cache.set(key, json, {
  expiration: { type: "EX", value },
});
```

_Words to know:_ Negative caching · _Message:_ Remember for 30 seconds that there’s no Mug

---

## Parts of the scene

### Kai’s browser (kai)

|                   | English                                                                                                                     | සිංහල                                                                                                                            |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                     | Browser                                                                                                                         |
| Simple summary    | Kai, who’d like some soup.                                                                                                  | Soup එකක් ඕනේ Kai.                                                                                                               |
| Like in real life | Like a customer at the table, who can’t see any of the stickers.                                                            | කිසිම sticker එකක් නොපෙනෙන, මේසේ ඉන්න customer කෙනෙක් වගේ.                                                                           |
| What it does      | Asks for products                                                                                                           | Products ඉල්ලනවා                                                                                                                 |
| Talks to          | CDN                                                                                                                         | CDN                                                                                                                             |
| Technical summary | A shopper with a product’s page open. In step 7, the page keeps a copy in its own memory, with its own lifetime.            | Product එකක page එකක් ඇරගෙන ඉන්න shopper කෙනෙක්. Step 7 එකේදී page එක තමන්ගේම memory එකේ copy එකක් තියාගන්නවා, තමන්ගේම lifetime එකක් එක්ක. |
| How it works      | It asks for a product through the CDN. A data library in the page, such as TanStack Query, can keep the answer for a while. | CDN එක හරහා product එකක් ඉල්ලනවා. TanStack Query වගේ page එකේ තියෙන data library එකකට answer එක ටික වෙලාවක් තියාගන්න පුළුවන්.             |
| Responsibilities  | Show the product; Keep its own copy no longer than it should                                                                | Product එක පෙන්නන්න; තමන්ගේ copy එක ඕනෑවට වඩා තියාගන්නේ නැතුව ඉන්න                                                                     |
| Inputs            | Answers, and how long they may be kept                                                                                      | Answers, ඒවා කොච්චර කල් තියාගන්න පුළුවන්ද කියලත්                                                                                         |
| Outputs           | Requests                                                                                                                    | Requests                                                                                                                        |
| Examples          | sees 100 ✗; 5 min old at most ✓                                                                                             | පේන්නේ 100 ✗; වැඩිම විනාඩි 5යි ✓                                                                                                     |
| Advantages        | With a copy of its own, it needs no request at all                                                                          | තමන්ගේම copy එකක් තියෙනවා නම් request එකක් ඕනේම නැහැ                                                                                 |
| Limitations       | Can’t tell how old an answer is, unless it’s told                                                                           | කියන්නේ නැත්නම්, answer එකක් කොච්චර පරණද කියලා දන්නේ නැහැ                                                                               |
| Technologies      | Any modern browser                                                                                                          |                                                                                                                                 |

### CDN (cdn)

|                   | English                                                                                                                                                                 | සිංහල                                                                                                                                            |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Edge cache                                                                                                                                                              | Edge cache                                                                                                                                      |
| Simple summary    | The counter at the front, where soup can wait for a minute.                                                                                                             | Soup එක විනාඩියක් තියන්න පුළුවන්, ඉස්සරහ counter එක.                                                                                                     |
| Like in real life | Like the shelf between the kitchen and the tables.                                                                                                                      | කුස්සියටයි මේස වලටයි මැද තියෙන rack එක වගේ.                                                                                                           |
| What it does      | Passes requests on; Keeps a copy in step 7                                                                                                                              | Requests එහාට යවනවා; Step 7 එකේදී copy එකක් තියාගන්නවා                                                                                              |
| Talks to          | Kai’s browser; App server                                                                                                                                               | Kai’s browser; App server                                                                                                                       |
| Technical summary | Passes requests on to the app server. In step 7 it keeps a copy too, for as long as Cache-Control says.                                                                 | Requests app server එකට යවනවා. Step 7 එකේදී Cache-Control එකේ කියන කාලයක් copy එකකුත් තියාගන්නවා.                                                      |
| How it works      | It keeps an answer for its max-age, counted from when the answer arrived, less any Age that came with it. To keep the story simple, it keeps nothing here until step 7. | Answer එකක් max-age එක වෙනකම් තියාගන්නවා, ගණන් කරන්නේ ඒක ආපු වෙලාවේ ඉඳන්, ඒකත් එක්ක ආපු Age එක අඩු කරලා. කතාව සරල කරන්න, step 7 වෙනකම් මෙතන මුකුත් තියාගන්නේ නැහැ. |
| Responsibilities  | Pass requests on; Keep copies no longer than Cache-Control says                                                                                                         | Requests එහාට යවන්න; Cache-Control එකේ කියනවට වඩා copies තියාගන්නේ නැතුව ඉන්න                                                                         |
| Inputs            | Requests from browsers; Answers from the app server                                                                                                                     | Browsers වලින් එන requests; App server එකෙන් එන answers                                                                                            |
| Outputs           | Answers, with the Age of any copy                                                                                                                                       | Answers, copy එකක් නම් ඒකේ Age එකත් එක්ක                                                                                                            |
| Examples          | + 60 s                                                                                                                                                                  | + 60 s                                                                                                                                          |
| Advantages        | Answers close to the shopper                                                                                                                                            | Shopper ළඟින්ම උත්තර දෙනවා                                                                                                                         |
| Limitations       | One more clock to count when you work out how old data can be                                                                                                           | Data කොච්චර පරණ වෙන්න පුළුවන්ද බලනකොට ගණන් කරන්න තව clock එකක්                                                                                          |
| Technologies      | Cloudflare, Fastly, Amazon CloudFront, Google Cloud CDN                                                                                                                 |                                                                                                                                                 |

### App server (app)

|                   | English                                                                                                                                          | සිංහල                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| Kind              | App server                                                                                                                                       | App server                                                                                                                  |
| Simple summary    | The cook, who writes the stickers.                                                                                                               | Stickers ලියන කෝකියා.                                                                                                         |
| Like in real life | Like a cook who decides how long each soup will keep.                                                                                            | හැම soup එකක්ම කොච්චර කල් තියාගන්න පුළුවන්ද කියලා තීරණය කරන කෝකියෙක් වගේ.                                                               |
| What it does      | Fetches soup from the storeroom; Writes a sticker for every box                                                                                  | Storeroom එකෙන් soup ගේනවා; හැම box එකකටම sticker එකක් ලියනවා                                                                  |
| Talks to          | CDN; Kettle’s copy; Mug’s copy; Toaster’s copy; Products DB                                                                                      | CDN; Kettle’s copy; Mug’s copy; Toaster’s copy; Products DB                                                                 |
| Technical summary | Loads the copies, and chooses every lifetime. Redis only does what it’s told.                                                                    | Copies load කරනවා, හැම lifetime එකක්ම තෝරනවා. Redis කරන්නේ කියපු දේ විතරයි.                                                       |
| How it works      | It looks for a copy first. On a miss it reads the database, and stores the answer with a lifetime that suits the data, plus a little randomness. | මුලින්ම copy එකක් හොයනවා. Miss එකක් නම් database එක කියවලා, data එකට ගැළපෙන lifetime එකක් සහ randomness ටිකක් එක්ක answer එක තියාගන්නවා. |
| Responsibilities  | Choose a lifetime for each kind of data; Set one on every write to the cache; Pass on the time left to the next cache                            | හැම data වර්ගයකටම lifetime එකක් තෝරන්න; Cache එකට ලියන හැම පාරම එකක් දාන්න; ඉතුරු වෙලාව ඊළඟ cache එකට යවන්න                          |
| Inputs            | Requests from the CDN; Copies from Redis, rows from the database                                                                                 | CDN එකෙන් එන requests; Redis වලින් එන copies, database එකෙන් එන rows                                                            |
| Outputs           | Answers; Copies, each with a lifetime                                                                                                            | Answers; Lifetime එකක් එක්ක copies                                                                                            |
| Examples          | HIT: no trip; adds a random bit                                                                                                                  | HIT: trip එකක් නැහැ; random ටිකක් දානවා                                                                                        |
| Advantages        | All the lifetimes are chosen in one place                                                                                                        | Lifetimes ඔක්කොම තෝරන්නේ එක තැනකදී                                                                                             |
| Limitations       | One SET that forgets the lifetime leaves a copy forever                                                                                          | Lifetime එක අමතක වුණ එක SET එකකින් copy එකක් හැමදාම ඉතුරු වෙනවා                                                                   |
| Technologies      | Node.js with node-redis, Spring, ASP.NET Core, Django                                                                                            |                                                                                                                             |

### Kettle’s copy (kettle)

|                   | English                                                                                                                                                                                                                                | සිංහල                                                                                                                                                                                                     |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Copy in the shared cache                                                                                                                                                                                                               | Shared cache එකේ copy එකක්                                                                                                                                                                                |
| Simple summary    | A box of Kettle soup in the fridge, with its own sticker.                                                                                                                                                                              | තමන්ගේම sticker එකක් තියෙන, fridge එකේ Kettle soup box එකක්.                                                                                                                                                 |
| Like in real life | Like the box everyone keeps opening.                                                                                                                                                                                                   | හැමෝම දිගටම අරින box එක වගේ.                                                                                                                                                                               |
| What it does      | Answers quickly, until its sticker says it’s too old                                                                                                                                                                                   | Sticker එකේ වෙලාව ඉවර වෙනකම් ඉක්මනට උත්තර දෙනවා                                                                                                                                                             |
| Talks to          | App server                                                                                                                                                                                                                             | App server                                                                                                                                                                                               |
| Technical summary | The key product:42 in the shared Redis server, with its own clock. It’s the popular one, so it’s the one that a sliding lifetime never lets go.                                                                                        | Shared Redis server එකේ product:42 key එක, තමන්ගේම clock එකක් එක්ක. මේක තමයි ජනප්‍රිය එක, ඉතින් sliding lifetime එකකින් කවදාවත් අත නොහරින්නෙත් මේක.                                                                    |
| How it works      | It’s stored with a lifetime, and Redis remembers when that ends. After that, it’s removed when it’s next asked for, or by a sweep in the background. The three copies are drawn apart, but they share one Redis server and its memory. | Lifetime එකක් එක්ක තියාගන්නවා, ඒක ඉවර වෙන්නේ කොයි වෙලේද කියලා Redis මතක තියාගන්නවා. ඊට පස්සේ, ඊළඟට ඉල්ලුවම හෝ background sweep එකකින් අයින් වෙනවා. Copies තුන වෙන වෙනම ඇන්දත්, තියෙන්නේ එකම Redis server එකේ, එකම memory එකේ. |
| Responsibilities  | Hold one product; Stop being used when its time is up                                                                                                                                                                                  | එක product එකක් තියාගන්න; කල් ඉවර වුණාම පාවිච්චි වෙන එක නවත්තන්න                                                                                                                                                   |
| Inputs            | SET, HSET and GETEX from the app server                                                                                                                                                                                                | App server එකෙන් එන SET, HSET සහ GETEX                                                                                                                                                                    |
| Outputs           | The product, or nil (a miss)                                                                                                                                                                                                           | Product එක, නැත්නම් nil (miss එකක්)                                                                                                                                                                         |
| Examples          | 180 s left; a day later: still 100                                                                                                                                                                                                     | තව 180 s; දවසකට පස්සේ: තාම 100                                                                                                                                                                            |
| Advantages        | Saves a trip to the database                                                                                                                                                                                                           | Database එකට යන trip එකක් ඉතුරු කරනවා                                                                                                                                                                       |
| Limitations       | Can be out of date until its lifetime ends; Can be removed early, when memory is full                                                                                                                                                  | Lifetime එක ඉවර වෙනකම් පරණ වෙලා තියෙන්න පුළුවන්; Memory පිරුණාම කලින් අයින් වෙන්න පුළුවන්                                                                                                                                |
| Technologies      | Redis, Valkey, Memcached                                                                                                                                                                                                               |                                                                                                                                                                                                          |

### Mug’s copy (mug)

|                   | English                                                                                                                                                                                                                                | සිංහල                                                                                                                                                                                                     |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Copy in the shared cache                                                                                                                                                                                                               | Shared cache එකේ copy එකක්                                                                                                                                                                                |
| Simple summary    | A box of Mug soup in the fridge, with its own sticker.                                                                                                                                                                                 | තමන්ගේම sticker එකක් තියෙන, fridge එකේ Mug soup box එකක්.                                                                                                                                                    |
| Like in real life | Like a box with an egg timer on the lid.                                                                                                                                                                                               | පියන උඩ වැලි ඔරලෝසුවක් තියෙන box එකක් වගේ.                                                                                                                                                                     |
| What it does      | Answers quickly, until its sticker says it’s too old                                                                                                                                                                                   | Sticker එකේ වෙලාව ඉවර වෙනකම් ඉක්මනට උත්තර දෙනවා                                                                                                                                                             |
| Talks to          | App server                                                                                                                                                                                                                             | App server                                                                                                                                                                                               |
| Technical summary | The key product:43 in the shared Redis server, with its own clock. It’s the one that slides in step 5, and goes off sale in “The product that isn’t there”.                                                                            | Shared Redis server එකේ product:43 key එක, තමන්ගේම clock එකක් එක්ක. Step 5 එකේදී slide වෙන්නේ මේක, “එතන නැති product එක” scenario එකේ විකුණන එක නවත්තන්නෙත් මේක.                                                    |
| How it works      | It’s stored with a lifetime, and Redis remembers when that ends. After that, it’s removed when it’s next asked for, or by a sweep in the background. The three copies are drawn apart, but they share one Redis server and its memory. | Lifetime එකක් එක්ක තියාගන්නවා, ඒක ඉවර වෙන්නේ කොයි වෙලේද කියලා Redis මතක තියාගන්නවා. ඊට පස්සේ, ඊළඟට ඉල්ලුවම හෝ background sweep එකකින් අයින් වෙනවා. Copies තුන වෙන වෙනම ඇන්දත්, තියෙන්නේ එකම Redis server එකේ, එකම memory එකේ. |
| Responsibilities  | Hold one product; Stop being used when its time is up                                                                                                                                                                                  | එක product එකක් තියාගන්න; කල් ඉවර වුණාම පාවිච්චි වෙන එක නවත්තන්න                                                                                                                                                   |
| Inputs            | SET, HSET and GETEX from the app server                                                                                                                                                                                                | App server එකෙන් එන SET, HSET සහ GETEX                                                                                                                                                                    |
| Outputs           | The product, or nil (a miss)                                                                                                                                                                                                           | Product එක, නැත්නම් nil (miss එකක්)                                                                                                                                                                         |
| Examples          | sliding: 300 s again; no Mug, for 30 s                                                                                                                                                                                                 | sliding: ආයෙත් 300 s; Mug නැහැ, 30 s ට                                                                                                                                                                    |
| Advantages        | Saves a trip to the database                                                                                                                                                                                                           | Database එකට යන trip එකක් ඉතුරු කරනවා                                                                                                                                                                       |
| Limitations       | Can be out of date until its lifetime ends; Can be removed early, when memory is full                                                                                                                                                  | Lifetime එක ඉවර වෙනකම් පරණ වෙලා තියෙන්න පුළුවන්; Memory පිරුණාම කලින් අයින් වෙන්න පුළුවන්                                                                                                                                |
| Technologies      | Redis, Valkey, Memcached                                                                                                                                                                                                               |                                                                                                                                                                                                          |

### Toaster’s copy (toaster)

|                   | English                                                                                                                                                                                                                                | සිංහල                                                                                                                                                                                                     |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Copy in the shared cache                                                                                                                                                                                                               | Shared cache එකේ copy එකක්                                                                                                                                                                                |
| Simple summary    | A box of Toaster soup in the fridge, with its own sticker.                                                                                                                                                                             | තමන්ගේම sticker එකක් තියෙන, fridge එකේ Toaster soup box එකක්.                                                                                                                                                |
| Like in real life | Like the box at the back that hardly anybody opens.                                                                                                                                                                                    | කවුරුත් වගේ අරින්නේ නැති, පිටිපස්සේම තියෙන box එක වගේ.                                                                                                                                                             |
| What it does      | Answers quickly, until its sticker says it’s too old                                                                                                                                                                                   | Sticker එකේ වෙලාව ඉවර වෙනකම් ඉක්මනට උත්තර දෙනවා                                                                                                                                                             |
| Talks to          | App server                                                                                                                                                                                                                             | App server                                                                                                                                                                                               |
| Technical summary | The key product:44 in the shared Redis server, with its own clock. Hardly anybody reads it, so it shows what happens to copies nobody asks for.                                                                                        | Shared Redis server එකේ product:44 key එක, තමන්ගේම clock එකක් එක්ක. කවුරුත් වගේ කියවන්නේ නැහැ, ඉතින් කවුරුත් නොඉල්ලන copies වලට වෙන දේ මේකෙන් පේනවා.                                                                    |
| How it works      | It’s stored with a lifetime, and Redis remembers when that ends. After that, it’s removed when it’s next asked for, or by a sweep in the background. The three copies are drawn apart, but they share one Redis server and its memory. | Lifetime එකක් එක්ක තියාගන්නවා, ඒක ඉවර වෙන්නේ කොයි වෙලේද කියලා Redis මතක තියාගන්නවා. ඊට පස්සේ, ඊළඟට ඉල්ලුවම හෝ background sweep එකකින් අයින් වෙනවා. Copies තුන වෙන වෙනම ඇන්දත්, තියෙන්නේ එකම Redis server එකේ, එකම memory එකේ. |
| Responsibilities  | Hold one product; Stop being used when its time is up                                                                                                                                                                                  | එක product එකක් තියාගන්න; කල් ඉවර වුණාම පාවිච්චි වෙන එක නවත්තන්න                                                                                                                                                   |
| Inputs            | SET, HSET and GETEX from the app server                                                                                                                                                                                                | App server එකෙන් එන SET, HSET සහ GETEX                                                                                                                                                                    |
| Outputs           | The product, or nil (a miss)                                                                                                                                                                                                           | Product එක, නැත්නම් nil (miss එකක්)                                                                                                                                                                         |
| Examples          | unused: gone; SET: no use-by ✗                                                                                                                                                                                                         | කවුරුත් නැහැ: ගියා; SET: lifetime නැහැ ✗                                                                                                                                                                     |
| Advantages        | Saves a trip to the database                                                                                                                                                                                                           | Database එකට යන trip එකක් ඉතුරු කරනවා                                                                                                                                                                       |
| Limitations       | Can be out of date until its lifetime ends; Can be removed early, when memory is full                                                                                                                                                  | Lifetime එක ඉවර වෙනකම් පරණ වෙලා තියෙන්න පුළුවන්; Memory පිරුණාම කලින් අයින් වෙන්න පුළුවන්                                                                                                                                |
| Technologies      | Redis, Valkey, Memcached                                                                                                                                                                                                               |                                                                                                                                                                                                          |

### Products DB (db)

|                   | English                                                                                                 | සිංහල                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                | Database                                                                                                                |
| Simple summary    | The storeroom, where the soup really comes from.                                                        | Soup ඇත්තටම එන storeroom එක.                                                                                             |
| Like in real life | Like a storeroom that’s a long walk away.                                                               | ගොඩක් දුර ඇවිදන් යන්න ඕනේ storeroom එකක් වගේ.                                                                                 |
| What it does      | Keeps the real products and prices                                                                      | ඇත්ත products සහ prices තියාගන්නවා                                                                                         |
| Talks to          | App server                                                                                              | App server                                                                                                              |
| Technical summary | Where the products really live. Every expired copy costs it a read, so lifetimes decide how busy it is. | Products ඇත්තටම තියෙන තැන. කල් ඉකුත් වෙන හැම copy එකකටම මේකෙන් read එකක් යනවා, ඉතින් මේක කොච්චර busy ද කියලා තීරණය කරන්නේ lifetimes. |
| How it works      | The app server queries it whenever there’s no copy to use.                                              | පාවිච්චි කරන්න copy එකක් නැති හැම වෙලේම app server එක මේකෙන් query කරනවා.                                                      |
| Responsibilities  | Store the products; Answer the misses                                                                   | Products තියාගන්න; Misses වලට උත්තර දෙන්න                                                                                   |
| Inputs            | Queries from the app server                                                                             | App server එකෙන් එන queries                                                                                              |
| Outputs           | Product rows, or none                                                                                   | Product rows, නැත්නම් මුකුත් නැහැ                                                                                            |
| Examples          | 10,000 reads at once; 2 reads a minute ✓                                                                | එකපාර reads 10,000ක්; විනාඩියට reads 2යි ✓                                                                                  |
| Advantages        | Always has the real value                                                                               | හැම වෙලේම ඇත්ත value එක තියෙනවා                                                                                           |
| Limitations       | Swamped when lots of copies expire together                                                             | Copies ගොඩක් එකපාර ඉවර වුණාම හිරවෙනවා                                                                                      |
| Technologies      | PostgreSQL, MySQL                                                                                       |                                                                                                                         |

## Words to know

| Term                | English                                                                                                  | සිංහල                                                                                  |
| ------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Time to live (TTL)  | How long a copy may be used, usually in seconds. When it ends, the copy expires.                         | Copy එකක් පාවිච්චි කරන්න පුළුවන් කාලය, සාමාන්‍යයෙන් තත්පර වලින්. ඒක ඉවර වුණාම copy එක expire වෙනවා. |
| Passive expiration  | Removing an expired copy when somebody asks for it.                                                      | කල් ඉකුත් වුණ copy එකක් කවුරුහරි ඉල්ලනකොට අයින් කරන එක.                                          |
| Active expiration   | Looking for expired copies in the background, and removing them.                                         | කල් ඉකුත් වුණ copies background එකේදී හොයලා අයින් කරන එක.                                    |
| Volatile key        | Redis’s name for a key that has a lifetime.                                                              | Lifetime එකක් තියෙන key එකකට Redis කියන නම.                                              |
| Hit rate            | The share of lookups that a cache can answer itself.                                                     | Cache එකටම උත්තර දෙන්න පුළුවන් lookups වල ප්‍රතිශතය.                                         |
| Staleness           | How out of date a copy is, compared with the real data.                                                  | ඇත්ත data එක්ක බලනකොට copy එකක් කොච්චර පරණද කියන එක.                                       |
| Absolute expiration | A lifetime counted from when the copy was stored, however often it’s read.                               | කීපාරක් කියෙව්වත්, copy එක තිබ්බ වෙලාවේ ඉඳන් ගණන් කරන lifetime එකක්.                            |
| Sliding expiration  | A lifetime that starts again every time the copy is read.                                                | Copy එක කියවන හැම පාරම ආයෙත් පටන් ගන්න lifetime එකක්.                                      |
| Jitter              | A little randomness added to a time, so that things don’t all happen together.                           | ඔක්කොම එකපාර වෙන්නේ නැති වෙන්න වෙලාවකට එකතු කරන randomness ටිකක්.                            |
| staleTime           | In TanStack Query, how long an answer is trusted before it may be fetched again.                         | TanStack Query වල, answer එකක් ආයෙත් ගේන්න කලින් විශ්වාස කරන කාලය.                           |
| gcTime              | In TanStack Query, how long an answer is kept in memory once nothing on screen uses it.                  | TanStack Query වල, screen එකේ මුකුත් පාවිච්චි නොකරන කොට answer එකක් memory එකේ තියාගන්න කාලය.  |
| Eviction            | Removing a copy early, to make room for another.                                                         | තව එකකට ඉඩ ගන්න copy එකක් කලින්ම අයින් කරන එක.                                              |
| LRU                 | Least recently used: when there’s no room, remove the copy used longest ago.                             | Least recently used: ඉඩ නැති වුණාම, ගත්තේ ඉස්සරම copy එක අයින් කරනවා.                       |
| LFU                 | Least frequently used: when there’s no room, remove the copy used least often.                           | Least frequently used: ඉඩ නැති වුණාම, අඩුවෙන්ම ගන්න copy එක අයින් කරනවා.                     |
| Cache penetration   | When lookups for something that doesn’t exist go straight through the cache to the database, every time. | නැති දෙයක් හොයන lookups හැම පාරම cache එක හරහා කෙලින්ම database එකට යන එක.                |
| Negative caching    | Keeping a “not found” answer for a short time, so nobody has to look again.                              | කවුරුත් ආයෙත් හොයන්න ඕනේ නැති වෙන්න, “නැහැ” කියන උත්තරය ටික වෙලාවක් තියාගන්න එක.                   |

## Message captions

| Message       | English                                              | සිංහල                                            |
| ------------- | ---------------------------------------------------- | ----------------------------------------------- |
| get-kettle    | Get the Kettle                                       | Kettle එක දෙන්න                                  |
| get-mug       | Get the Mug                                          | Mug එක දෙන්න                                     |
| ok-100        | The Kettle, at 100                                   | Kettle එක, 100 ට                                |
| ok-80         | The Kettle, at 80                                    | Kettle එක, 80 ට                                 |
| ok-60         | The Kettle, to keep for 60 seconds                   | Kettle එක, තත්පර 60ක් තියාගන්න                      |
| ok-12         | The Kettle, to keep for the 12 seconds that are left | Kettle එක, ඉතුරු තත්පර 12 තියාගන්න                   |
| not-found     | There’s no such product                              | එහෙම product එකක් නැහැ                           |
| get-42        | Is there a copy of the Kettle?                       | Kettle එකේ copy එකක් තියෙනවද?                     |
| get-43        | Is there a copy of the Mug?                          | Mug එකේ copy එකක් තියෙනවද?                        |
| get-44        | Is there a copy of the Toaster?                      | Toaster එකේ copy එකක් තියෙනවද?                    |
| getex-42      | Read the Kettle’s copy, and start its clock again    | Kettle එකේ copy එක කියවලා, clock එක ආයෙත් පටන් ගන්න |
| getex-43      | Read the Mug’s copy, and start its clock again       | Mug එකේ copy එක කියවලා, clock එක ආයෙත් පටන් ගන්න    |
| hit-42        | The Kettle, from its copy (HIT)                      | Kettle එක, copy එකෙන් (HIT)                      |
| nil           | No copy (MISS)                                       | Copy එකක් නැහැ (MISS)                            |
| set-42        | Keep the Kettle for five minutes                     | Kettle එක විනාඩි පහක් තියාගන්න                       |
| set-43        | Keep the Mug for five minutes                        | Mug එක විනාඩි පහක් තියාගන්න                          |
| set-44        | Keep the Toaster for five minutes                    | Toaster එක විනාඩි පහක් තියාගන්න                      |
| set-42-80     | Keep the Kettle, at its new price                    | Kettle එක තියාගන්න, අලුත් price එකට                 |
| set-42-random | Keep the Kettle for 312 seconds                      | Kettle එක තත්පර 312ක් තියාගන්න                      |
| set-43-random | Keep the Mug for 341 seconds                         | Mug එක තත්පර 341ක් තියාගන්න                         |
| set-44-random | Keep the Toaster for 327 seconds                     | Toaster එක තත්පර 327ක් තියාගන්න                     |
| set-44-plain  | Keep the Toaster, with no lifetime                   | Toaster එක තියාගන්න, lifetime එකක් නැතුව            |
| set-45        | Keep a new product: one must make room               | අලුත් product එකක් තියාගන්න: එකක් යන්න ඕනේ             |
| hset-43       | Change one field of the Mug’s copy                   | Mug එකේ copy එකේ එක field එකක් වෙනස් කරන්න         |
| ttl-42        | How long has the Kettle’s copy got left?             | Kettle එකේ copy එකට තව කොච්චර වෙලා තියෙනවද?       |
| ttl-12        | 12 seconds                                           | තත්පර 12ක්                                        |
| set-no        | Remember for 30 seconds that there’s no Mug          | Mug එකක් නැහැ කියලා තත්පර 30ක් මතක තියාගන්න           |
| hit-no        | The stored “no” (HIT)                                | තියාගත්තු “නැහැ” එක (HIT)                          |
| read-42       | Read the Kettle from the database                    | Database එකෙන් Kettle එක කියවන්න                   |
| read-43       | Look for the Mug in the database                     | Database එකේ Mug එක හොයන්න                       |
| read-any      | Read one product from the database                   | Database එකෙන් එක product එකක් කියවන්න              |
| row-100       | The Kettle, price 100                                | Kettle එක, price 100                            |
| row-80        | The Kettle, price 80                                 | Kettle එක, price 80                             |
| row-none      | Nothing found                                        | මුකුත් හම්බුණේ නැහැ                                  |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge        | English                | සිංහල                 |
| ------------ | ---------------------- | -------------------- |
| left         | {count} s left         | තව {count} s         |
| hit          | HIT: no trip           | HIT: trip එකක් නැහැ   |
| expired      | 0 s left: expired      | 0 s: කල් ඉවරයි         |
| read-again   | read again             | ආයෙත් කියවනවා          |
| new-300      | a new 300 s            | අලුත් 300 s            |
| still-here   | expired, still here    | කල් ඉවරයි, තාම මෙතන    |
| this-too     | this one too           | මේකත් එහෙමයි           |
| touched      | touched: removed       | ඇහුවා: අයින් කළා        |
| swept        | swept away ✓           | sweep එකෙන් ගියා ✓     |
| not-yet      | not found yet          | තාම හම්බුණේ නැහැ       |
| set-ex       | SET EX: a new 300 s    | SET EX: අලුත් 300 s    |
| hset         | HSET: still 120 s left | HSET: තාම තව 120 s   |
| no-use-by    | SET: no use-by ✗       | SET: lifetime නැහැ ✗ |
| ten-s        | 10 s: 91% saved        | 10 s: 91%ක් ඉතුරුයි      |
| one-min      | 1 min: 98% saved       | විනාඩි 1: 98%ක් ඉතුරුයි    |
| one-h        | 1 h: 99.97% saved      | පැය 1: 99.97%ක් ඉතුරුයි  |
| sale         | sale: prices go down   | sale: prices අඩු වුණා  |
| wrong-10s    | wrong for ≤ 10 s       | වැරදියි ≤ 10 s         |
| wrong-1min   | wrong for ≤ 1 min      | වැරදියි ≤ විනාඩි 1       |
| wrong-1h     | wrong for ≤ 1 hour ✗   | වැරදියි ≤ පැය 1 ✗      |
| fixed        | fixed: {count} s left  | fixed: තව {count} s  |
| sliding      | sliding: 300 s again   | sliding: ආයෙත් 300 s  |
| unused       | unused: gone           | කවුරුත් නැහැ: ගියා       |
| flood        | 10,000 reads at once   | එකපාර reads 10,000ක්  |
| random       | adds a random bit      | random ටිකක් දානවා     |
| copes        | about 200 a second ✓   | තත්පරේට 200ක් විතර ✓    |
| price-100-80 | price 100 → 80         | price 100 → 80       |
| old-300      | old, for up to 300 s   | පරණයි, 300 s දක්වා     |
| plus-60      | + 60 s                 | + 60 s               |
| seven-min    | + 60 s: 7 min old ✗    | + 60 s: විනාඩි 7ක් ✗    |
| time-left    | passes on time left    | ඉතුරු වෙලාව යවනවා      |
| five-min     | 5 min old at most ✓    | වැඩිම විනාඩි 5යි ✓       |
| full         | full: one must go      | පිරිලා: එකක් යන්න ඕනේ    |
| reads-900    | 900 reads, 2 min ago   | reads 900, 2 min කලින් |
| reads-40     | 40 reads, 1 min ago    | reads 40, 1 min කලින්  |
| reads-1      | 1 read, just now       | read 1ක්, දැන්         |
| lru          | LRU: this one goes ✗   | LRU: මේක යනවා ✗      |
| lfu          | LFU: this one goes ✓   | LFU: මේක යනවා ✓      |
| price-80     | price = 80             | price = 80           |
| day-later    | a day later: still 100 | දවසකට පස්සේ: තාම 100  |
| sees-100     | sees 100 ✗             | පේන්නේ 100 ✗          |
| hour-most    | 1 hour at most         | වැඩිම පැය 1යි          |
| hour-up      | 1 hour: time’s up      | පැය 1: කල් ඉවරයි       |
| loads-80     | loads 80               | 80 ගත්තා              |
| sees-80      | sees 80 ✓              | පේන්නේ 80 ✓           |
| nothing      | nothing here: MISS     | මෙතන නැහැ: MISS      |
| for-nothing  | 600 reads for nothing  | නිකන්ම reads 600ක්      |
| code-404     | 404 Not Found          | 404 Not Found        |
| no-mug       | no Mug, for 30 s       | Mug නැහැ, 30 s ට     |
| two-reads    | 2 reads a minute ✓     | විනාඩියට reads 2යි ✓    |
| quick-404    | 404, but quick ✓       | 404, ඒත් ඉක්මනට ✓      |
