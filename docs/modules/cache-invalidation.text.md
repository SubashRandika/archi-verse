# Cache Invalidation module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/cache-invalidation/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [cache-invalidation.md](cache-invalidation.md).

---

## Main path

## Copies everywhere · හැම තැනම copies

### 1. Where are the copies? · Copies තියෙන්නේ කොහෙද?

**Watch:** The shop manager lowers the price (“price 100 → 80”), and the app server saves it (“80: the real price”). But three copies don’t know: the shared cache (“still 100”), the CDN (“100 here too”) and the page’s own memory (“and 100 here”).

**බලන්න:** Shop manager price එක අඩු කරනවා (“price 100 → 80”), app server එක ඒක save කරනවා (“80: ඇත්ත price එක”). ඒත් copies තුනක් ඒක දන්නේ නැහැ: shared cache එක (“තාම 100”), CDN එක (“මෙතනත් 100”), page එකේම memory එක (“මේකෙත් තාම 100”).

#### Beginner

**In simple words**

The restaurant makes the Kettle soup cheaper. The owner writes the new price in the big price book. Job done? No! The cooks have a note with the old price. The board outside has the old price. And Kai is holding a menu with the old price. One change, and three places that are now wrong.

**Like in real life**

You move house. You tell the post office, but all your friends still have your old address.

**සරලව කිව්වොත්**

Restaurant එක Kettle soup එකේ ගාණ අඩු කරනවා. අයිතිකාරයා ලොකු price book එකේ අලුත් price එක ලියනවා. වැඩේ ඉවරද? නැහැ! කෝකියන්ගේ note එකේ තියෙන්නේ පරණ price එක. එළියේ board එකේත් පරණ price එක. Kai අතේ තියෙන menu එකේත් පරණ price එක. එක වෙනසයි, දැන් තැන් තුනක් වැරදියි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා ගෙයක් මාරු කරනවා. තැපැල් කන්තෝරුවට කිව්වා, ඒත් යාළුවෝ ඔක්කොම ළඟ තියෙන්නේ පරණ address එක.

#### Advanced

**How it works**

- **A cache is a copy,** and the database is the source of truth. When it changes, every copy is wrong until it’s removed, replaced, or runs out (general).
- **This one page has three copies:** in the shared cache, in the CDN, and in the memory of Kai’s open page. Real systems often have more, such as the browser’s HTTP cache and each app server’s own cache (general; HTTP Cache-Control, Application Cache).
- **Clearing a copy is easy. Finding them all is hard.** So draw the path from the database to the screen first (general).
- **It’s famously hard:** “There are only two hard things in Computer Science: cache invalidation and naming things” (Phil Karlton, quoted by Martin Fowler).

**Example**

_One change, three wrong copies_

```
Products DB                 80 ✓
shared cache: product:42   100 ✗
CDN: /api/products/42      100 ✗
Kai's page: products, 42   100 ✗
```

**මෙය වැඩ කරන හැටි**

- **Cache එකක් කියන්නේ copy එකක්:** source of truth එක database එක. ඒක වෙනස් වුණාම, අයින් කරනකම්, මාරු කරනකම්, නැත්නම් කල් ඉකුත් වෙනකම් හැම copy එකක්ම වැරදියි (general).
- **මේ එක page එකටම copies තුනක්:** shared cache එකේ, CDN එකේ, Kai ඇරලා තියෙන page එකේ memory එකේ. ඇත්ත systems වල මීට වැඩියි, browser එකේ HTTP cache එකයි හැම app server එකකම තමන්ගේ cache එකයි වගේ (general; HTTP Cache-Control, Application Cache).
- **Copy එකක් clear කරන එක ලේසියි. ඔක්කොම හොයාගන්න එක තමයි අමාරු:** ඉතින් මුලින්ම database එකේ ඉඳන් screen එකට යන පාර අඳින්න (general).
- **මේක ප්‍රසිද්ධ අමාරු වැඩක්:** “There are only two hard things in Computer Science: cache invalidation and naming things” (Phil Karlton, Martin Fowler උපුටලා දැක්වූ).

**උදාහරණය**

_එක වෙනසයි, වැරදි copies තුනයි_

```
Products DB                 80 ✓
shared cache: product:42   100 ✗
CDN: /api/products/42      100 ✗
Kai's page: products, 42   100 ✗
```

_Words to know:_ Cache invalidation, Source of truth · _Message:_ Save the price: 80

---

### 2. Wait, ask or tell · ඉන්න, අහන්න, නැත්නම් කියන්න

**Watch:** There are three ways to fix a copy. The shared cache waits for its copy to run out (“wait: up to 5 min”). The CDN asks the app server whether its copy is still right (“ask: still the same?”). Kai’s page is told that it has changed (“told: get it again”).

**බලන්න:** Copy එකක් හදන්න විදි තුනක් තියෙනවා. Shared cache එක තමන්ගේ copy එක කල් ඉකුත් වෙනකම් ඉන්නවා (“ඉන්න: විනාඩි 5ක් දක්වා”). CDN එක තමන්ගේ copy එක තාම හරිද කියලා app server එකෙන් අහනවා (“අහන්න: තාම ඒකමද?”). Kai ගේ page එකට වෙනස් වුණා කියලා කියනවා (“කිව්වා: ආයෙත් ගන්න”).

#### Beginner

**In simple words**

How can an old price get fixed? Three ways. Wait: the note says “good until Friday”, and on Friday it goes in the bin. Ask: before reading out the price, the waiter checks the book every time. Tell: the owner runs round shouting “New price!”, and everyone throws the old one away.

**Like in real life**

Milk in the fridge. You can wait for the date on the bottle, sniff it every time, or have the shop ring you when there’s a problem.

**සරලව කිව්වොත්**

පරණ price එකක් හරියන්නේ කොහොමද? විදි තුනක්. ඉන්න: note එකේ “සිකුරාදා වෙනකම් හරි” කියලා තියෙනවා, සිකුරාදාට ඒක කුණු බක්කියට. අහන්න: price එක කියන්න කලින් waiter හැම වෙලේම price book එක බලනවා. කියන්න: අයිතිකාරයා “අලුත් price එකක්!” කියලා කෑගගහ දුවනවා, හැමෝම පරණ එක විසි කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Fridge එකේ කිරි. Bottle එකේ date එක වෙනකම් ඉන්න පුළුවන්, හැම පාරම ඉඹලා බලන්න පුළුවන්, නැත්නම් ප්‍රශ්නයක් තියෙනකොට කඩෙන් call එකක් එනකම් ඉන්න පුළුවන්.

#### Advanced

**How it works**

- **Wait (expiration):** give each copy a lifetime. It’s simple, but the copy can be wrong for that long. More in Cache Expiration.
- **Ask (revalidation):** check with the source before using the copy. It’s right every time, but every time costs a trip (ETag, HTTP Cache-Control).
- **Tell (invalidation):** clear the copy when the data changes. It’s right almost at once, but you have to know where every copy is, and the message can get lost (general).
- **Most systems tell, and also wait.** AWS says to always set a lifetime, because it “catches application bugs, where you forget to update or delete a given cache key” (AWS).
- **Stale-While-Revalidate** mixes waiting and asking.

**Example**

_Three ways, and how wrong each can be_

```
wait: EX 300       wrong ≤ 5 min
ask:  ETag, 304    right, a trip each
tell: DEL, purge   wrong for a moment
```

**මෙය වැඩ කරන හැටි**

- **ඉන්න (expiration):** හැම copy එකකටම lifetime එකක් දෙන්න. සරලයි, ඒත් ඒ කාලේ ඉවර වෙනකම් copy එක වැරදි වෙන්න පුළුවන්. වැඩි විස්තර Cache Expiration එකේ.
- **අහන්න (revalidation):** copy එක පාවිච්චි කරන්න කලින් source එකෙන් අහන්න. හැම පාරම හරි, ඒත් හැම පාරම trip එකක් යනවා (ETag, HTTP Cache-Control).
- **කියන්න (invalidation):** data වෙනස් වෙනකොටම copy එක clear කරන්න. ඉක්මනටම හරියනවා, ඒත් හැම copy එකක්ම තියෙන තැන දැනගෙන ඉන්න ඕනේ, message එක නැති වෙන්නත් පුළුවන් (general).
- **Systems ගොඩක් කියනවා, ඒත් lifetime එකකුත් දානවා:** AWS කියන්නේ හැම වෙලේම lifetime එකක් දාන්න කියලා, මොකද ඒක “catches application bugs, where you forget to update or delete a given cache key” (AWS).
- **Stale-While-Revalidate:** ඉන්න එකයි අහන එකයි දෙකම එකට.

**උදාහරණය**

_විදි තුනයි, කොච්චර වැරදි වෙන්න පුළුවන්ද_

```
wait: EX 300       wrong ≤ 5 min
ask:  ETag, 304    right, a trip each
tell: DEL, purge   wrong for a moment
```

_Words to know:_ Expiration, Revalidation · _Message:_ Is my copy still right?

---

### 3. Change it, or throw it away? · වෙනස් කරනවද, විසි කරනවද?

**Watch:** The price changes twice, quickly: first to 90, then to 80 (“90, then 80”). The database ends up right (“price = 80”). But the two updates to the shared cache cross on the way, and the older one lands last (“left with 90 ✗”). Deleting instead can’t go wrong like that (“deleted, twice ✓”): the next read loads the real price (“loads 80”).

**බලන්න:** Price එක ඉක්මනට දෙපාරක් වෙනස් වෙනවා: මුලින් 90, ඊට පස්සේ 80 (“90, ඊට පස්සේ 80”). Database එක අන්තිමට හරි (“price = 80”). ඒත් shared cache එකට යන updates දෙක පාරේදී මාරු වෙනවා, පරණ එක අන්තිමට එනවා (“ඉතුරු වුණේ 90 ✗”). ඒ වෙනුවට delete කළොත් එහෙම වරදින්නේ නැහැ (“දෙපාරක් delete ✓”): ඊළඟ read එක ඇත්ත price එක ගන්නවා (“80 ගත්තා”).

#### Beginner

**In simple words**

Two helpers run to the kitchen with new notes. One note says 90, and a newer one says 80. But the helper with 90 is slow, gets there last, and sticks 90 on top of 80! Wrong price. So here’s a better plan: both helpers just tear the old note down. Whoever needs the price next looks in the price book.

**Like in real life**

Instead of texting everyone the new plan three times, you text “ignore the plan, check the calendar”.

**සරලව කිව්වොත්**

Helpers දෙන්නෙක් අලුත් notes අරන් කුස්සියට දුවනවා. එක note එකක 90, අලුත් එකේ 80. ඒත් 90 තියෙන helper හෙමින්, අන්තිමට ඇවිත් 80 උඩින් 90 අලවනවා! වැරදි price එක. ඉතින් මෙන්න හොඳ plan එකක්: දෙන්නම කරන්නේ පරණ note එක ඉරලා දාන එක විතරයි. ඊළඟට price එක ඕනේ කෙනා price book එක බලනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් plan එක හැමෝටම තුන් පාරක් text කරනවා වෙනුවට, “plan එක අමතක කරන්න, calendar එක බලන්න” කියලා යවනවා.

#### Advanced

**How it works**

- **Updates can cross.** Two changes can reach the database in one order and the cache in the other, and the copy stays wrong. The database had 80 and the cache 90 (tried out).
- **Deletes can’t.** Facebook wrote: “We choose to delete cached data instead of updating it because deletes are idempotent” (Facebook). Doing it twice, or in any order, gives the same result.
- **Deleting is also less work:** updating fills the cache with things nobody may ask for (AWS).
- **Updating (write-through) is right sometimes,** for data that will certainly be read, like a leaderboard. It saves the miss (AWS).

**Example**

_Delete it, don’t update it_

```
// ✗ two changes can cross
await db.update(42, { price });
await cache.set(key, json);
// ✓ the order can't matter
await db.update(42, { price });
await cache.del(key);
```

**මෙය වැඩ කරන හැටි**

- **Updates මාරු වෙන්න පුළුවන්:** වෙනස්කම් දෙකක් database එකට එක පිළිවෙළකටත් cache එකට අනිත් පිළිවෙළටත් යන්න පුළුවන්, එතකොට copy එක දිගටම වැරදියි. Database එකේ 80, cache එකේ 90 (try කරලා බැලුවා).
- **Deletes මාරු වුණාට කමක් නැහැ:** Facebook ලියපු විදිහට: “We choose to delete cached data instead of updating it because deletes are idempotent” (Facebook). දෙපාරක් කළත්, කොයි පිළිවෙළට කළත්, ප්‍රතිඵලය එකමයි.
- **Delete කරන එක වැඩත් අඩුයි:** update කළොත් කවුරුවත් ඉල්ලන්නේ නැති වෙන්න පුළුවන් දේවල් වලින් cache එක පිරෙනවා (AWS).
- **සමහර වෙලාවට update කරන එක (write-through) හරි:** අනිවාර්යයෙන්ම කියවන data වලට, leaderboard එකක් වගේ. Miss එකක් ඉතුරු වෙනවා (AWS).

**උදාහරණය**

_Update නෙවෙයි, delete කරන්න_

```
// ✗ two changes can cross
await db.update(42, { price });
await cache.set(key, json);
// ✓ the order can't matter
await db.update(42, { price });
await cache.del(key);
```

_Words to know:_ Idempotent, Write-through · _Message:_ Delete the Kettle’s copy

---

## Getting it right · හරියටම කරන එක

### 4. The slow reader · හෙමින් කියවන එක්කෙනා

**Watch:** Kai’s request misses, and the app server reads the old price, slowly (“read 100, slowly…”). Meanwhile the manager changes it (“price = 80”) and the copy is deleted (“deleted”). Then the slow read finishes, and stores what it had (“100 is back ✗”). With a ticket, it can’t (“ticket torn up”, “100 refused ✓”).

**බලන්න:** Kai ගේ request එක miss වෙනවා, app server එක පරණ price එක හෙමින් කියවනවා (“100 කියෙව්වා, හෙමින්…”). ඒ අතරේ manager ඒක වෙනස් කරනවා (“price = 80”), copy එකත් delete වෙනවා (“delete කළා”). ඊට පස්සේ හෙමින් කියවපු එක ඉවර වෙලා, තමන් ළඟ තිබ්බ එක තියනවා (“100 ආයෙත් ආවා ✗”). Ticket එකක් තියෙනවා නම් ඒක කරන්න බැහැ (“ticket එක ඉරුවා”, “100 බැහැ කිව්වා ✓”).

#### Beginner

**In simple words**

A waiter looks in the price book: 100. On the way back, the waiter stops to tie a shoelace. Meanwhile, the owner changes the price to 80 and tears down the old note. Then the waiter arrives, and pins up… 100! The old price is back. The fix: every waiter takes a ticket before looking. When the owner changes a price, the tickets are torn up. No ticket, no pinning.

**Like in real life**

A text message with no signal. “See you at 5” arrives an hour late, after everyone agreed on 6.

**සරලව කිව්වොත්**

Waiter කෙනෙක් price book එක බලනවා: 100. ආපහු එනකොට සපත්තුවේ lace එක ගැට ගහන්න නවතිනවා. ඒ අතරේ අයිතිකාරයා price එක 80 කරලා, පරණ note එක ඉරලා දානවා. ඊට පස්සේ waiter ඇවිත් අලවනවා… 100! පරණ price එක ආයෙත් ආවා. විසඳුම: බලන්න කලින් හැම waiter කෙනෙක්ම ticket එකක් ගන්නවා. අයිතිකාරයා price එකක් වෙනස් කරනකොට tickets ඉරලා දානවා. Ticket නැත්නම් අලවන්නත් බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Signal නැතුව යවපු text එකක්. හැමෝම 6ට එකඟ වුණාට පස්සේ, පැයක් පරක්කු වෙලා “5ට හම්බෙමු” කියලා එනවා.

#### Advanced

**How it works**

- **“Write, then delete” has one gap.** A reader that missed before the change can store its old value after the delete. Facebook calls that a stale set (Facebook).
- **It’s rare, but it lasts:** until the copy’s lifetime ends. That’s one more reason to set one (general).
- **The fix is a lease.** On a miss, the cache hands out a token. A delete cancels it, and storing with a cancelled token is refused (Facebook).
- **In Redis 8.4 and later,** SET … IFEQ can do it: leave a ticket on a miss, and store the value only if the ticket is still there. If the key was deleted, nothing is stored (Redis docs). Other readers treat a ticket as a miss. The old price was refused (tried out, without Redis).
- **Or compare versions,** and keep the newer one (general).

**Example**

_A ticket, in Redis_

```
a miss leaves a ticket for 10 s:
SET product:42 ticket:7 NX EX 10
the change deletes it:
DEL product:42
the slow reader is refused:
SET product:42 '{…}' IFEQ ticket:7
  EX 300
→ (nil)
```

**මෙය වැඩ කරන හැටි**

- **“ලියලා, පස්සේ delete කරන” එකේ එක හිඩැසක් තියෙනවා:** වෙනසට කලින් miss වුණ reader කෙනෙක්ට, delete එකට පස්සේ තමන්ගේ පරණ value එක තියන්න පුළුවන්. Facebook ඒකට කියන්නේ stale set කියලා (Facebook).
- **කලාතුරකින් වෙන්නේ, ඒත් වුණොත් ඉන්නවා:** copy එකේ lifetime එක ඉවර වෙනකම්. Lifetime එකක් දාන්න තව හේතුවක් (general).
- **විසඳුම lease එකක්:** miss එකකදී cache එක token එකක් දෙනවා. Delete එකකින් ඒක cancel වෙනවා, cancel කරපු token එකකින් store කරන්න දෙන්නේ නැහැ (Facebook).
- **Redis 8.4 සහ පස්සේ ඒවායේ:** SET … IFEQ වලින් ඒක කරන්න පුළුවන්: miss එකකදී ticket එකක් තියන්න, ticket එක තාම එතන නම් විතරක් value එක store කරන්න. Key එක delete කරලා නම් මුකුත් store වෙන්නේ නැහැ (Redis docs). අනිත් readers ලට ticket එකක් කියන්නේ miss එකක්. පරණ price එක ප්‍රතික්ෂේප වුණා (Redis නැතුව try කරලා බැලුවා).
- **නැත්නම් versions සසඳන්න:** අලුත් එක තියාගන්න (general).

**උදාහරණය**

_Redis වල ticket එකක්_

```
a miss leaves a ticket for 10 s:
SET product:42 ticket:7 NX EX 10
the change deletes it:
DEL product:42
the slow reader is refused:
SET product:42 '{…}' IFEQ ticket:7
  EX 300
→ (nil)
```

_Words to know:_ Race condition, Lease · _Message:_ Keep a copy at 100, if my ticket is still there

---

### 5. What else shows the price? · Price එක තව කොහෙද තියෙන්නේ?

**Watch:** The Kettle’s own copy is cleared (“product:42 gone ✓”), but the sale list is a separate copy, and it still has the old price (“sale list: still 100”). So the app server labels every answer with the products in it (“tag: product-42”), and one purge clears them all (“both gone ✓”).

**බලන්න:** Kettle එකේම copy එක clear කළා (“product:42 නැහැ ✓”), ඒත් sale list එක වෙනම copy එකක්, ඒකේ තාම පරණ price එක (“sale list: තාම 100”). ඉතින් app server එක හැම answer එකකම ඒකේ තියෙන products වල label එකක් ගහනවා (“tag: product-42”), එක purge එකකින් ඔක්කොම clear වෙනවා (“දෙකම ගියා ✓”).

#### Beginner

**In simple words**

The owner fixes the Kettle soup on the menu. But it’s also on the “Today’s specials” poster, and on the kids’ menu, and on the leaflet by the door! Here’s a trick: put a red sticker on everything that mentions Kettle soup. When the price changes, just shout, “Take down everything with a red sticker!”

**Like in real life**

You change your phone number, and need to find every form you ever wrote it on.

**සරලව කිව්වොත්**

අයිතිකාරයා menu එකේ Kettle soup එක හදනවා. ඒත් ඒක “අද විශේෂ” poster එකෙත් තියෙනවා, ළමයින්ගේ menu එකෙත්, දොර ළඟ leaflet එකෙත්! මෙන්න උපායක්: Kettle soup ගැන තියෙන හැමදේකම රතු sticker එකක් ගහන්න. Price එක වෙනස් වුණාම, “රතු sticker එක තියෙන ඔක්කොම ගලවන්න!” කියලා කෑගහන්න විතරයි තියෙන්නේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා phone number එක මාරු කරනවා, දැන් ඒක ලියපු හැම form එකක්ම හොයන්න ඕනේ.

#### Advanced

**How it works**

- **One change, many copies:** the product’s page, the lists it’s in, search results, totals (general).
- **Tags:** label each copy with what it’s made from, and clear by label. Cloudflare uses Cache-Tag and Fastly uses Surrogate-Key (CDN Caching); Next.js has cacheTag with revalidateTag or updateTag (Next.js docs).
- **Keys in levels do the same job in the page.** Clearing ["products"] in TanStack Query clears every key that starts with it (TanStack docs). The detail and the sale list were refreshed, and the cart was left alone (tried out).
- **Lists are the tricky part.** At 80, the Kettle may now belong in “under 90”, a list that never mentioned it. So clear all the product lists (general).
- **When in doubt,** AWS says, “just delete a cache key” (AWS).

**Example**

_One tag, one purge_

```
/api/products/42
  Cache-Tag: product-42
/api/sale
  Cache-Tag: product-42, product-43
purge tag product-42 → both gone
```

**මෙය වැඩ කරන හැටි**

- **එක වෙනසයි, copies ගොඩයි:** product එකේ page එක, ඒක තියෙන lists, search results, totals (general).
- **Tags:** හැම copy එකකම ඒක හැදිලා තියෙන දේවල් වල label එකක් ගහලා, label එකෙන් clear කරන්න. Cloudflare පාවිච්චි කරන්නේ Cache-Tag, Fastly පාවිච්චි කරන්නේ Surrogate-Key (CDN Caching); Next.js වල cacheTag එකයි, ඒත් එක්ක revalidateTag හෝ updateTag (Next.js docs).
- **Levels තියෙන keys වලින් page එක ඇතුළෙත් ඒ වැඩේම වෙනවා:** TanStack Query වල ["products"] clear කළාම, ඒකෙන් පටන් ගන්න හැම key එකක්ම clear වෙනවා (TanStack docs). Detail එකයි sale list එකයි අලුත් වුණා, cart එකට මුකුත් වුණේ නැහැ (try කරලා බැලුවා).
- **අමාරුම lists:** 80 ට ආවම, Kettle එක දැන් කවදාවත් තිබුණේ නැති “90 ට අඩු” list එකටත් අයිති වෙන්න පුළුවන්. ඉතින් product lists ඔක්කොම clear කරන්න (general).
- **සැක නම්:** AWS කියන්නේ “just delete a cache key” කියලා (AWS).

**උදාහරණය**

_එක tag එකයි, එක purge එකයි_

```
/api/products/42
  Cache-Tag: product-42
/api/sale
  Cache-Tag: product-42, product-43
purge tag product-42 → both gone
```

_Words to know:_ Cache tag · _Message:_ The sale list, with a tag for each product

---

### 6. In what order? · මොන පිළිවෙළටද?

**Watch:** The app server works from the inside out. It saves the price (“1. price = 80”), deletes the shared copy (“2. deleted”) and purges the CDN (“3. purged”). Then Kai’s page asks again, and every layer fills up with the new price (“4. asks again: 80 ✓”).

**බලන්න:** App server එක ඇතුළේ ඉඳන් එළියට වැඩ කරනවා. Price එක save කරනවා (“1. price = 80”), shared copy එක delete කරනවා (“2. delete කළා”), CDN එක purge කරනවා (“3. purge කළා”). ඊට පස්සේ Kai ගේ page එක ආයෙත් අහනවා, හැම තැනම අලුත් price එකෙන් පිරෙනවා (“4. ආයෙත් ඇහුවා: 80 ✓”).

#### Beginner

**In simple words**

Where do you start? At the price book, and then work outwards: first the book, then the cooks’ note, then the board outside, then the menus. If you wiped the board first, a waiter might copy the old price onto it from the cooks’ note!

**Like in real life**

Sweeping the stairs. Start at the top, or the dust just falls on the ones you’ve already cleaned.

**සරලව කිව්වොත්**

පටන් ගන්නේ කොහෙන්ද? Price book එකෙන්, ඊට පස්සේ එළියට: මුලින් book එක, ඊට පස්සේ කෝකියන්ගේ note එක, ඊට පස්සේ එළියේ board එක, අන්තිමට menus. මුලින්ම board එක මැකුවොත්, waiter කෙනෙක් කෝකියන්ගේ note එක බලලා ඒකේ ආයෙත් පරණ price එකම ලියන්න පුළුවන්!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පඩිපෙළ අතුගාන එක. උඩින් පටන් ගන්න, නැත්නම් දැනටමත් අතුගාපු පඩි වලට දූවිලි වැටෙනවා.

#### Advanced

**How it works**

- **Source first, then outwards.** Each layer refills from the one behind it, so clear the one behind first (general).
- **Database before cache:** clear the cache first, and a read in between puts the old value back (Azure). It did (tried out).
- **You can’t purge everyone’s browser.** Give those copies no-cache or a short lifetime (HTTP Cache-Control). In HTTP, a successful POST, PUT or DELETE clears the copies of that URL, but only in the caches it passes through (RFC 9111).
- **If a step fails, try it again.** Deleting twice does no harm (step 3).

**Example**

_From the inside out_

```
await db.update(42, { price: 80 });
await cache.del("product:42");
await cdn.purgeTag("product-42");
// and then the page asks again
```

**මෙය වැඩ කරන හැටි**

- **මුලින් source එක, ඊට පස්සේ එළියට:** හැම layer එකක්ම පිරෙන්නේ ඒකට පිටිපස්සේ එකෙන්, ඉතින් පිටිපස්සේ එක මුලින් clear කරන්න (general).
- **Cache එකට කලින් database එක:** මුලින් cache එක clear කළොත්, මැදින් එන read එකක් පරණ value එක ආයෙත් තියනවා (Azure). එහෙම වුණා (try කරලා බැලුවා).
- **හැමෝගෙම browsers purge කරන්න බැහැ:** ඒ copies වලට no-cache හෝ පොඩි lifetime එකක් දෙන්න (HTTP Cache-Control). HTTP වල, සාර්ථක POST, PUT හෝ DELETE එකකින් ඒ URL එකේ copies clear වෙනවා, ඒත් ඒක පහු කරගෙන යන caches වල විතරයි (RFC 9111).
- **පියවරක් fail වුණොත් ආයෙත් try කරන්න:** දෙපාරක් delete කළාට පාඩුවක් නැහැ (step 3).

**උදාහරණය**

_ඇතුළේ ඉඳන් එළියට_

```
await db.update(42, { price: 80 });
await cache.del("product:42");
await cdn.purgeTag("product-42");
// and then the page asks again
```

_Words to know:_ Purge · _Message:_ Drop every copy with this tag

---

## All the way to the screen · Screen එක වෙනකම්ම

### 7. Tell your own screen · ඔයාගේම screen එකට කියන්න

**Watch:** Kai posts a review (“posts a review”). The app server saves it and clears its copies (“saved and cleared”). But the copy in Kai’s own page doesn’t know, so the page marks it as out of date (“now out of date”) and gets it again (“1 review ✓”).

**බලන්න:** Kai review එකක් දානවා (“review එකක් දානවා”). App server එක ඒක save කරලා තමන්ගේ copies clear කරනවා (“save කරලා clear කළා”). ඒත් Kai ගේම page එකේ තියෙන copy එක ඒක දන්නේ නැහැ, ඉතින් page එක ඒක පරණයි කියලා mark කරලා (“දැන් පරණයි”) ආයෙත් ගන්නවා (“review 1ක් ✓”).

#### Beginner

**In simple words**

Kai writes “Yummy!” in the restaurant’s guest book. But the page in Kai’s hand is a copy from before, so it doesn’t show up! Kai knows it has changed, because Kai changed it. So Kai asks for a fresh page straight away.

**Like in real life**

You post a photo, and pull down to refresh, to see it there.

**සරලව කිව්වොත්**

Kai restaurant එකේ guest book එකේ “හරිම රසයි!” කියලා ලියනවා. ඒත් Kai අතේ තියෙන page එක ඊට කලින් ගත්තු copy එකක්, ඉතින් ඒක පේන්නේ නැහැ! වෙනස් වුණා කියලා Kai දන්නවා, මොකද වෙනස් කළේ Kai මයි. ඉතින් Kai එවෙලේම අලුත් page එකක් ඉල්ලනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා photo එකක් post කරලා, ඒක බලන්න පහළට ඇදලා refresh කරනවා.

#### Advanced

**How it works**

- **The page has its own cache.** Libraries like TanStack Query keep answers in the page’s memory. They can’t know about a change unless you tell them (general).
- **invalidateQueries** marks the matching answers as stale, even if their staleTime says they’re fresh, and refetches the ones on screen (TanStack docs). One that has left the screen is refetched when it comes back (tried out).
- **Do it in onSuccess,** and return the promise, so the button stays busy until the new data is in (TanStack docs).
- **Or use the answer.** If the server sends back the new product, setQueryData puts it straight in, with no extra request (TanStack docs). The lists still need invalidating (tried out).
- **On the server,** Next.js’s updateTag makes the next request wait for fresh data, so people see their own changes; revalidateTag may show the old data first (Next.js docs). Showing the change before the server confirms it is Optimistic Updates.

**Example**

_Post the review, then refresh the copy_

```
useMutation({
  mutationFn: postReview,
  onSuccess: () =>
    client.invalidateQueries({
      queryKey: ["products", 42],
    }),
});
```

**මෙය වැඩ කරන හැටි**

- **Page එකට තමන්ගේම cache එකක් තියෙනවා:** TanStack Query වගේ libraries answers page එකේ memory එකේ තියාගන්නවා. ඔයා කියනකම් වෙනසක් ගැන ඒවා දන්නේ නැහැ (general).
- **invalidateQueries:** ගැළපෙන answers stale කියලා mark කරනවා, staleTime එකට අනුව fresh වුණත්. Screen එකේ තියෙන ඒවා ආයෙත් ගේනවා (TanStack docs). Screen එකෙන් ගිය එකක් ආපහු ආවම ගේනවා (try කරලා බැලුවා).
- **onSuccess එකේදී කරන්න:** promise එක return කරන්න, එතකොට අලුත් data එනකම් button එක busy (TanStack docs).
- **නැත්නම් answer එකම පාවිච්චි කරන්න:** server එක අලුත් product එක ආපහු එවනවා නම්, setQueryData එකෙන් ඒක කෙලින්ම දාන්න පුළුවන්, අමතර request එකක් නැතුව (TanStack docs). Lists තාමත් invalidate කරන්න ඕනේ (try කරලා බැලුවා).
- **Server එකේදී:** Next.js වල updateTag එක නිසා ඊළඟ request එක අලුත් data එනකම් ඉන්නවා, ඉතින් තමන් කරපු වෙනස තමන්ට පේනවා; revalidateTag මුලින් පරණ data පෙන්නන්න පුළුවන් (Next.js docs). Server එක confirm කරන්න කලින් වෙනස පෙන්නන එක Optimistic Updates.

**උදාහරණය**

_Review එක යවලා, copy එක අලුත් කරන්න_

```
useMutation({
  mutationFn: postReview,
  onSuccess: () =>
    client.invalidateQueries({
      queryKey: ["products", 42],
    }),
});
```

_Words to know:_ Query key, Read your own writes · _Message:_ Mark the page’s copy as out of date

---

### 8. Tell everyone else’s · අනිත් හැමෝගෙම screens වලට කියන්න

**Watch:** The manager changes the price again (“price 80 → 70”), and Kai’s page has been open for an hour (“old price: 80”). The app server sends a small message to every open page (“live: 42 changed”), Kai’s page gets the product again (“70 ✓”), and a lifetime covers any message that gets lost (“lifetime: 1 min”).

**බලන්න:** Manager ආයෙත් price එක වෙනස් කරනවා (“price 80 → 70”), Kai ගේ page එක ඇරලා පැයක් වෙනවා (“පරණ price: 80”). App server එක ඇරලා තියෙන හැම page එකකටම පොඩි message එකක් යවනවා (“live: 42 වෙනස් වුණා”), Kai ගේ page එක product එක ආයෙත් ගන්නවා (“70 ✓”), message එකක් නැති වුණොත් lifetime එක තියෙනවා (“lifetime: විනාඩි 1”).

#### Beginner

**In simple words**

Kai has been sitting with the same menu for an hour. How will Kai hear about the new price? Kai could look again after coming back to the table. Or ask the waiter every few minutes. Or the waiter could walk over and say, “New price!” That’s the quickest. And if Kai misses it, the date on the menu still helps.

**Like in real life**

A football score. You can check now and then, or turn on notifications.

**සරලව කිව්වොත්**

Kai පැයක් තිස්සේ එකම menu එක අතේ තියාගෙන ඉන්නවා. අලුත් price එක Kai දැනගන්නේ කොහොමද? මේසෙට ආපහු ආවම Kai ට ආයෙත් බලන්න පුළුවන්. නැත්නම් විනාඩි කීපෙකට සැරයක් waiter ගෙන් අහන්න පුළුවන්. නැත්නම් waiter ඇවිත් “අලුත් price එකක්!” කියන්න පුළුවන්. ඉක්මන්ම ඒකයි. Kai ට ඒක ඇහුණේ නැති වුණත්, menu එකේ date එක උදව් වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Cricket score එකක්. ඉඳලා හිටලා බලන්න පුළුවන්, නැත්නම් notifications දාගන්න පුළුවන්.

#### Advanced

**How it works**

- **Refetch on focus:** by default, TanStack Query refetches stale data when the tab is focused, a component mounts or the network comes back (TanStack docs).
- **Polling:** refetchInterval asks again every few seconds (TanStack docs). It’s simple, but it asks even when nothing has changed (general).
- **Push:** send “42 changed” over a WebSocket or Server-Sent Events, and let the page invalidate it. Sending the id instead of the data means one way to load it, with the same permission checks (general).
- **Messages get lost.** Redis Pub/Sub is “fire and forget”: anything sent while you’re disconnected is gone (Redis docs). So refetch after reconnecting, and keep a lifetime (general).
- **Decide how wrong is all right.** A list can be a minute old. A checkout reads the database (Application Cache, step 7). More in State Synchronization.

**Example**

_A message says what to refresh_

```
socket.onmessage = (e) => {
  const { id } = JSON.parse(e.data);
  client.invalidateQueries({
    queryKey: ["products", id],
  });
};
```

**මෙය වැඩ කරන හැටි**

- **Refetch on focus:** default විදිහට TanStack Query stale data ආයෙත් ගේනවා: tab එකට focus වුණාම, component එකක් mount වුණාම, නැත්නම් network එක ආපහු ආවම (TanStack docs).
- **Polling:** refetchInterval එකෙන් තත්පර කීපෙකට සැරයක් ආයෙත් අහනවා (TanStack docs). සරලයි, ඒත් මුකුත් වෙනස් වෙලා නැතත් අහනවා (general).
- **Push:** WebSocket එකකින් හෝ Server-Sent Events වලින් “42 වෙනස් වුණා” කියලා යවන්න, page එක ඒක invalidate කරයි. Data වෙනුවට id එක යැව්වම load කරන්න තියෙන්නේ එක විදිහයි, permission checks ත් එකමයි (general).
- **Messages නැති වෙනවා:** Redis Pub/Sub “fire and forget”: ඔයා disconnect වෙලා ඉන්නකොට යවපු දේවල් නැති වෙනවා (Redis docs). ඉතින් ආයෙත් connect වුණාම refetch කරන්න, lifetime එකකුත් තියාගන්න (general).
- **කොච්චර වැරදි වුණාට කමක් නැද්ද කියලා තීරණය කරන්න:** list එකක් විනාඩියක් පරණ වුණාට කමක් නැහැ. Checkout එකක් database එක කියවනවා (Application Cache, step 7). වැඩි විස්තර State Synchronization එකේ.

**උදාහරණය**

_අලුත් කරන්න ඕනේ මොකක්ද කියන message එකක්_

```
socket.onmessage = (e) => {
  const { id } = JSON.parse(e.data);
  client.invalidateQueries({
    queryKey: ["products", id],
  });
};
```

_Words to know:_ Polling, Refetch on focus · _Message:_ Product 42 has changed

---

## Scenarios

## Scenario: The wrong order · වැරදි පිළිවෙළ

The outside copy is cleared first, and fills up with the old price again.

එළියේ copy එක මුලින්ම clear කරනවා, ඒක ආයෙත් පරණ price එකෙන් පිරෙනවා.

### 1. The outside first · මුලින්ම එළියේ එක

**Watch:** The app server saves the price and purges the CDN first (“purged first”). Kai asks straight away. The shared cache hasn’t been cleared yet (“not cleared yet: 100”), so the CDN is filled with the old price again (“100 again ✗”), and Kai sees it (“sees 100 ✗”). Then the shared cache is cleared (“cleared, too late”).

**බලන්න:** App server එක price එක save කරලා, මුලින්ම CDN එක purge කරනවා (“මුලින්ම purge කළා”). Kai එවෙලේම ඉල්ලනවා. Shared cache එක තාම clear කරලා නැහැ (“තාම clear නැහැ: 100”), ඉතින් CDN එක ආයෙත් පරණ price එකෙන් පිරෙනවා (“ආයෙත් 100 ✗”), Kai ට පේන්නෙත් ඒක (“පේන්නේ 100 ✗”). ඊට පස්සේ තමයි shared cache එක clear කරන්නේ (“clear කළා, පරක්කුයි”).

#### Beginner

**In simple words**

The owner wipes the board outside first. Quick as a flash, a waiter fills it in again, from the cooks’ note that nobody has changed yet. So the board says 100 again! Then the owner fixes the note. But nobody looks at the board again.

**Like in real life**

Mopping the floor while the tap is still dripping.

**සරලව කිව්වොත්**

අයිතිකාරයා මුලින්ම එළියේ board එක මකනවා. ඇස් පිල්ලමක් ගහන්න කලින් waiter කෙනෙක් ඒක ආයෙත් පුරවනවා, තාම කවුරුත් වෙනස් කරපු නැති කෝකියන්ගේ note එක බලලා. ඉතින් board එකේ ආයෙත් 100! ඊට පස්සේ අයිතිකාරයා note එක හදනවා. ඒත් board එක ආයෙත් කවුරුත් බලන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Tap එකෙන් තාම වතුර වැටෙද්දි බිම mop කරන එක.

#### Advanced

**How it works**

- **The CDN refills from behind.** Its first miss goes to the app server, which answers from the shared cache, and that copy is still old. The CDN kept 100 (tried out).
- **And it stays,** because nothing purges it again. It’s wrong until its lifetime ends (general).
- **Clearing both at the same time isn’t safe either:** either one can finish first (general).

**Example**

_The old price comes back_

```
1. purge the CDN
2. Kai asks → CDN miss
   → shared cache: 100 → CDN: 100
3. delete from the shared cache
the CDN keeps 100 ✗
```

**මෙය වැඩ කරන හැටි**

- **CDN එක පිරෙන්නේ පිටිපස්සෙන්:** ඒකේ පළවෙනි miss එක app server එකට යනවා, ඒක shared cache එකෙන් උත්තර දෙනවා, ඒ copy එක තාම පරණ එක. CDN එක 100 තියාගත්තා (try කරලා බැලුවා).
- **ඒක එහෙමම ඉන්නවා:** ආයෙත් කවුරුත් ඒක purge කරන්නේ නැහැ. Lifetime එක ඉවර වෙනකම් වැරදියි (general).
- **දෙකම එකපාර clear කරන එකත් හරි නැහැ:** ඕනෑම එකක් මුලින් ඉවර වෙන්න පුළුවන් (general).

**උදාහරණය**

_පරණ price එක ආපහු එනවා_

```
1. purge the CDN
2. Kai asks → CDN miss
   → shared cache: 100 → CDN: 100
3. delete from the shared cache
the CDN keeps 100 ✗
```

_Words to know:_ Purge · _Message:_ The Kettle, from the shared cache, at 100 (HIT)

---

### 2. The inside first · මුලින්ම ඇතුළේ එක

**Watch:** Now the shared cache is cleared first (“1st: deleted”), and the CDN after it (“2nd: purged”). Kai’s request misses both, and loads the new price from the database (“loaded: 80”, “80 ✓”).

**බලන්න:** දැන් මුලින්ම shared cache එක clear කරනවා (“1: delete කළා”), ඊට පස්සේ CDN එක (“2: purge කළා”). Kai ගේ request එක දෙකේම miss වෙලා, database එකෙන් අලුත් price එක ගන්නවා (“ගත්තා: 80”, “80 ✓”).

#### Beginner

**In simple words**

This time the owner fixes the cooks’ note first, and then wipes the board. Now, when the waiter fills the board in, there’s only the new price to copy.

**Like in real life**

Turning off the tap, then mopping the floor.

**සරලව කිව්වොත්**

මේ පාර අයිතිකාරයා මුලින්ම කෝකියන්ගේ note එක හදලා, ඊට පස්සේ board එක මකනවා. දැන් waiter board එක පුරවනකොට, copy කරන්න තියෙන්නේ අලුත් price එක විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

මුලින් tap එක වහලා, ඊට පස්සේ බිම mop කරන එක.

#### Advanced

**How it works**

- **Wait for each step to finish** before starting the next: await them in order (general).
- **A tiny gap is left:** a request already on its way can still carry the old price to the CDN. A short CDN lifetime covers it, or a second purge a few seconds later (general).

**Example**

_One after the other_

```
await cache.del("product:42");
await cdn.purgeTag("product-42");
// not Promise.all: the order matters
```

**මෙය වැඩ කරන හැටි**

- **එක පියවරක් ඉවර වෙනකම් ඉන්න:** ඊට පස්සේ ඊළඟ එක පටන් ගන්න: පිළිවෙළට await කරන්න (general).
- **පුංචි හිඩැසක් ඉතුරුයි:** දැනටමත් යන ගමන් ඉන්න request එකකට පරණ price එක CDN එකට ගෙනියන්න පුළුවන්. CDN එකේ පොඩි lifetime එකකින්, නැත්නම් තත්පර කීපෙකට පස්සේ දෙවෙනි purge එකකින් ඒක හරියනවා (general).

**උදාහරණය**

_එකක් ඉවර වෙලා අනිත් එක_

```
await cache.del("product:42");
await cdn.purgeTag("product-42");
// not Promise.all: the order matters
```

_Words to know:_ Source of truth · _Message:_ Delete the Kettle’s copy

---

## Scenario: The back door · පිටිපස්සේ දොර

The price is changed straight in the database, and the app never hears about it.

Price එක කෙලින්ම database එකේ වෙනස් කරනවා, app එක ඒක දැනගන්නේම නැහැ.

### 1. Nobody told the app · App එකට කවුරුත් කිව්වේ නැහැ

**Watch:** The manager changes the price directly in the database (“UPDATE, by hand”, “price = 80”). The app server’s code never runs (“nobody told me”), so nothing is cleared (“still 100, for now”), and Kai sees the old price (“sees 100 ✗”).

**බලන්න:** Manager price එක කෙලින්ම database එකේ වෙනස් කරනවා (“UPDATE, අතින්”, “price = 80”). App server එකේ code එක run වෙන්නේම නැහැ (“මට කිව්වේ නැහැනේ”), ඉතින් මුකුත් clear වෙන්නේ නැහැ (“දැනට තාම 100”), Kai ට පේන්නේ පරණ price එක (“පේන්නේ 100 ✗”).

#### Beginner

**In simple words**

Late at night, the owner sneaks in through the back door and changes the price book. No waiter sees it. So nobody takes the old note down, and in the morning everyone is still saying 100.

**Like in real life**

Someone moves the meeting in the office calendar, but doesn’t tell anybody.

**සරලව කිව්වොත්**

රෑ වෙලා, අයිතිකාරයා පිටිපස්සේ දොරෙන් හොරෙන් ඇවිත් price book එක වෙනස් කරනවා. කිසිම waiter කෙනෙක් ඒක දකින්නේ නැහැ. ඉතින් කවුරුත් පරණ note එක ගලවන්නේ නැහැ, උදේට හැමෝම තාම කියන්නේ 100 කියලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කවුරු හරි office calendar එකේ meeting එක මාරු කරනවා, ඒත් කාටවත් කියන්නේ නැහැ.

#### Advanced

**How it works**

- **The clearing happens in the app’s code.** Anything that goes round it is invisible: a script, a migration, another service, someone at a database console (Debezium; general).
- **Only the lifetime saves you here.** That’s why to always set one (AWS).

**Example**

_A change the app never sees_

```
-- at a database console
UPDATE products SET price = 80
WHERE id = 42;
-- no app code ran: nothing cleared
```

**මෙය වැඩ කරන හැටි**

- **Clear කරන එක වෙන්නේ app එකේ code එකේ:** ඒකට නොකියා වෙන දේවල් ඒකට පේන්නේ නැහැ: script එකක්, migration එකක්, තව service එකක්, database console එකක ඉන්න කෙනෙක් (Debezium; general).
- **මෙතනදී ඔයාව බේරන්නේ lifetime එක විතරයි:** හැම වෙලේම එකක් දාන්න කියන්නේ ඒකයි (AWS).

**උදාහරණය**

_App එක කවදාවත් නොදකින වෙනසක්_

```
-- at a database console
UPDATE products SET price = 80
WHERE id = 42;
-- no app code ran: nothing cleared
```

_Words to know:_ Expiration · _Message:_ The price, changed by hand

---

### 2. Listen to the database · Database එකට ඇහුම්කන් දෙන්න

**Watch:** Now a small listener watches the database’s own list of changes (“log: 42 changed”). It tells the app server (“heard it: clear 42”), the copies go (“cleared ✓”, “purged ✓”), and Kai gets the new price (“80 at last ✓”).

**බලන්න:** දැන් පුංචි listener කෙනෙක් database එකේම වෙනස්කම් list එක බලාගෙන ඉන්නවා (“log: 42 වෙනස් වුණා”). ඒක app server එකට කියනවා (“ඇහුණා: 42 clear කරන්න”), copies අයින් වෙනවා (“clear කළා ✓”, “purge කළා ✓”), Kai ට අලුත් price එක ලැබෙනවා (“අන්තිමට 80 ✓”).

#### Beginner

**In simple words**

Now the price book has a bell. Whenever anyone writes in it, at any hour, through any door, the bell rings, and the waiters know to take the old notes down.

**Like in real life**

A calendar that sends everyone a message when anything in it changes.

**සරලව කිව්වොත්**

දැන් price book එකට bell එකක් තියෙනවා. කවුරු ලිව්වත්, මොන වෙලාවක වුණත්, මොන දොරෙන් ආවත්, bell එක වදිනවා, පරණ notes ගලවන්න ඕනේ කියලා waiters ලා දැනගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

මොනවා හරි වෙනස් වුණාම හැමෝටම message එකක් යවන calendar එකක්.

#### Advanced

**How it works**

- **Change data capture (CDC)** reads the database’s own transaction log, so it sees every change, whoever made it (Debezium).
- **Facebook did it too:** a program on every database watched what was committed, and sent out the deletes (Facebook).
- **It’s a moment late,** so the copies are right eventually, not instantly (Debezium).
- **The simpler rule:** let every change go through the app, and keep the lifetimes (general).

**Example**

_From the log to the caches_

```
the database's log says:
  products, id 42, updated
the listener does:
  cache.del("product:42")
  cdn.purgeTag("product-42")
```

**මෙය වැඩ කරන හැටි**

- **Change data capture (CDC):** database එකේම transaction log එක කියවනවා, ඉතින් කවුරු කළත් හැම වෙනසක්ම ඒකට පේනවා (Debezium).
- **Facebook කළෙත් ඒකයි:** හැම database එකකම program එකක් commit වුණ දේවල් බලාගෙන ඉඳලා deletes යැව්වා (Facebook).
- **පොඩ්ඩක් පරක්කුයි:** ඉතින් copies අන්තිමට හරියනවා, එවෙලේම නෙවෙයි (Debezium).
- **සරලම rule එක:** හැම වෙනසක්ම app එක හරහා යවන්න, lifetimes ත් තියාගන්න (general).

**උදාහරණය**

_Log එකේ ඉඳන් caches වලට_

```
the database's log says:
  products, id 42, updated
the listener does:
  cache.del("product:42")
  cdn.purgeTag("product-42")
```

_Words to know:_ Change data capture (CDC) · _Message:_ From the database’s log: product 42 changed

---

## Parts of the scene

### Kai’s browser (kai)

|                   | English                                                                                                                 | සිංහල                                                                                               |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                 | Browser                                                                                            |
| Simple summary    | Kai, reading the menu.                                                                                                  | Menu එක කියවන Kai.                                                                                  |
| Like in real life | Like a customer who only knows the price that’s on the menu.                                                            | Menu එකේ තියෙන price එක විතරක් දන්න customer කෙනෙක් වගේ.                                                |
| What it does      | Shows the price; Posts Kai’s reviews                                                                                    | Price එක පෙන්නනවා; Kai ගේ reviews දානවා                                                             |
| Talks to          | Query cache; CDN                                                                                                        | Query cache; CDN                                                                                   |
| Technical summary | A shopper with the Kettle’s page open. What it shows comes from the page’s own memory first.                            | Kettle එකේ page එක ඇරගෙන ඉන්න shopper කෙනෙක්. පේන දේ මුලින්ම එන්නේ page එකේම memory එකෙන්.                |
| How it works      | The page reads from its Query cache. When that has nothing, or is out of date, it asks for the product through the CDN. | Page එක කියවන්නේ තමන්ගේ Query cache එකෙන්. ඒකේ මුකුත් නැත්නම්, නැත්නම් පරණ නම්, CDN එක හරහා product එක ඉල්ලනවා. |
| Responsibilities  | Show the product; Refresh its own copy after Kai changes something                                                      | Product එක පෙන්නන්න; Kai මොනවා හරි වෙනස් කළාම තමන්ගේ copy එක අලුත් කරන්න                                   |
| Inputs            | Answers from the CDN; Live messages from the app server                                                                 | CDN එකෙන් එන answers; App server එකෙන් එන live messages                                              |
| Outputs           | Requests; Kai’s changes, such as a review                                                                               | Requests; Kai කරන වෙනස්කම්, review එකක් වගේ                                                           |
| Examples          | posts a review; 70 ✓                                                                                                    | review එකක් දානවා; 70 ✓                                                                             |
| Advantages        | Knows at once about the changes that Kai makes                                                                          | Kai කරන වෙනස්කම් ගැන එවෙලේම දන්නවා                                                                    |
| Limitations       | Can’t tell that someone else changed the price, unless it’s told or asks                                                | වෙන කෙනෙක් price එක වෙනස් කළාම, කියනකම් හෝ අහනකම් දන්නේ නැහැ                                             |
| Technologies      | Any modern browser                                                                                                      |                                                                                                    |

### Query cache (page)

|                   | English                                                                                                                                              | සිංහල                                                                                                                                                         |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Cache in the page                                                                                                                                    | Page එකේ cache එක                                                                                                                                            |
| Simple summary    | The menu in Kai’s hand.                                                                                                                              | Kai අතේ තියෙන menu එක.                                                                                                                                        |
| Like in real life | Like a printed menu: quick to look at, but it can’t change by itself.                                                                                | Print කරපු menu එකක් වගේ: ඉක්මනට බලන්න පුළුවන්, ඒත් ඉබේ වෙනස් වෙන්නේ නැහැ.                                                                                             |
| What it does      | Remembers what the page has loaded                                                                                                                   | Page එක load කරපු දේවල් මතක තියාගන්නවා                                                                                                                           |
| Talks to          | Kai’s browser                                                                                                                                        | Kai’s browser                                                                                                                                                |
| Technical summary | Answers kept in the memory of Kai’s open page, by key. Nothing on the server can reach in and clear it: the page has to be told, or to ask.          | Kai ඇරලා තියෙන page එකේ memory එකේ, key එකෙන් තියාගත්තු answers. Server එකේ කිසිම දෙයකට ඒක ඇතුළට ඇවිත් clear කරන්න බැහැ: page එකට කියන්න ඕනේ, නැත්නම් page එක අහන්න ඕනේ.     |
| How it works      | Each answer is stored under a query key, such as ["products", 42]. Invalidating a key marks the answer as stale, and refetches it if it’s on screen. | හැම answer එකක්ම තියෙන්නේ query key එකක් යටතේ, ["products", 42] වගේ. Key එකක් invalidate කළාම ඒ answer එක stale කියලා mark වෙනවා, screen එකේ තියෙනවා නම් ආයෙත් ගේනවා. |
| Responsibilities  | Keep answers so the page doesn’t ask twice; Mark them as stale when the page says so                                                                 | Page එක දෙපාරක් අහන්නේ නැති වෙන්න answers තියාගන්න; Page එක කිව්වම ඒවා stale කියලා mark කරන්න                                                                          |
| Inputs            | Answers the page has loaded; invalidateQueries and setQueryData calls                                                                                | Page එක load කරපු answers; invalidateQueries සහ setQueryData calls                                                                                            |
| Outputs           | Data for the screen; A refetch, when a copy is stale                                                                                                 | Screen එකට data; Copy එකක් stale නම් refetch එකක්                                                                                                               |
| Examples          | now out of date; lifetime: 1 min                                                                                                                     | දැන් පරණයි; lifetime: විනාඩි 1                                                                                                                                   |
| Advantages        | No network at all for what it already has                                                                                                            | දැනටමත් තියෙන දේවල් වලට network එක ඕනේම නැහැ                                                                                                                    |
| Limitations       | Every open page has its own, and each one can be out of date; It’s gone when the page is closed or reloaded                                          | ඇරලා තියෙන හැම page එකකටම තමන්ගේ එකක්, ඕනෑම එකක් පරණ වෙන්න පුළුවන්; Page එක වැහුවම හෝ reload කළාම නැති වෙනවා                                                           |
| Technologies      | TanStack Query, SWR, Apollo Client, RTK Query                                                                                                        |                                                                                                                                                              |

### CDN (cdn)

|                   | English                                                                                                                                                            | සිංහල                                                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Edge cache                                                                                                                                                         | Edge cache                                                                                                                                       |
| Simple summary    | The board outside the restaurant.                                                                                                                                  | Restaurant එකෙන් එළියේ තියෙන board එක.                                                                                                              |
| Like in real life | Like a board that saves everyone from going in to ask.                                                                                                             | ඇතුළට ගිහින් අහන්න ඕනේ නැති වෙන්න තියෙන board එකක් වගේ.                                                                                                   |
| What it does      | Shows the prices to people outside; Gets filled in again after it’s wiped                                                                                          | එළියේ ඉන්න අයට prices පෙන්නනවා; මැකුවට පස්සේ ආයෙත් පිරෙනවා                                                                                              |
| Talks to          | Kai’s browser; App server                                                                                                                                          | Kai’s browser; App server                                                                                                                        |
| Technical summary | Copies of the shop’s answers close to the shoppers, cleared by URL or by tag. Anything it has lost, it fetches from the app server again.                          | Shoppers ළඟින්ම තියෙන shop එකේ answers වල copies, URL එකෙන් හෝ tag එකෙන් clear කරන්න පුළුවන්. නැති වුණ දේවල් app server එකෙන් ආයෙත් ගන්නවා.                     |
| How it works      | It stores answers with the tags the app server gave them. A purge drops every copy with a tag, and the next request for one is a miss that goes to the app server. | App server එක දාපු tags එක්ක answers තියාගන්නවා. Purge එකකින් ඒ tag එක තියෙන හැම copy එකක්ම අයින් වෙනවා, ඊළඟ request එක miss එකක් වෙලා app server එකට යනවා. |
| Responsibilities  | Answer close to the shopper; Drop copies when it’s told to                                                                                                         | Shopper ළඟින්ම උත්තර දෙන්න; කිව්වම copies අයින් කරන්න                                                                                                     |
| Inputs            | Requests from browsers; Answers and purges from the app server                                                                                                     | Browsers වලින් එන requests; App server එකෙන් එන answers සහ purges                                                                                   |
| Outputs           | Answers; Misses, to the app server                                                                                                                                 | Answers; App server එකට යන misses                                                                                                                |
| Examples          | ask: still the same?; both gone ✓                                                                                                                                  | අහන්න: තාම ඒකමද?; දෙකම ගියා ✓                                                                                                                      |
| Advantages        | One purge clears its copies for every shopper                                                                                                                      | එක purge එකකින් හැම shopper කෙනෙක්ටම තියෙන copies clear වෙනවා                                                                                        |
| Limitations       | It refills from behind, so an old copy there comes straight back                                                                                                   | පිරෙන්නේ පිටිපස්සෙන්, ඉතින් එතන පරණ copy එකක් තිබ්බොත් ඒක ආපහු එනවා                                                                                           |
| Technologies      | Cloudflare, Fastly, Amazon CloudFront                                                                                                                              |                                                                                                                                                  |

### App server (app)

|                   | English                                                                                                                                | සිංහල                                                                                                                                |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | App server                                                                                                                             | App server                                                                                                                          |
| Simple summary    | The waiter, who carries prices around and takes down the old ones.                                                                     | Prices එහාට මෙහාට ගෙනියන, පරණ ඒවා ගලවන waiter.                                                                                       |
| Like in real life | Like a waiter who knows every place where a price is written.                                                                          | Price එකක් ලියලා තියෙන හැම තැනක්ම දන්න waiter කෙනෙක් වගේ.                                                                                 |
| What it does      | Carries new prices to the book; Takes down the old ones, in the right order                                                            | අලුත් prices price book එකට ගෙනියනවා; පරණ ඒවා හරි පිළිවෙළට ගලවනවා                                                                         |
| Talks to          | CDN; Shared cache; Products DB; Shop manager                                                                                           | CDN; Shared cache; Products DB; Shop manager                                                                                        |
| Technical summary | The only place that knows both what changed and where the copies are. It saves the change, then clears the copies from the inside out. | වෙනස් වුණේ මොකක්ද, copies තියෙන්නේ කොහෙද කියලා දෙකම දන්න එකම තැන. වෙනස save කරලා, ඇතුළේ ඉඳන් එළියට copies clear කරනවා.                        |
| How it works      | It updates the database, deletes the shared cache’s copy, purges the CDN, and tells open pages what changed.                           | Database එක update කරනවා, shared cache එකේ copy එක delete කරනවා, CDN එක purge කරනවා, ඇරලා තියෙන pages වලට වෙනස් වුණේ මොකක්ද කියලා කියනවා. |
| Responsibilities  | Save every change; Clear the copies, starting with the one nearest the database; Label its answers with tags                           | හැම වෙනසක්ම save කරන්න; Database එකට ළඟම එකෙන් පටන් අරන් copies clear කරන්න; තමන්ගේ answers වලට tags දාන්න                                  |
| Inputs            | Requests from the CDN; Changes from the shop manager                                                                                   | CDN එකෙන් එන requests; Shop manager ගෙන් එන වෙනස්කම්                                                                                    |
| Outputs           | Queries and updates; Deletes, purges and live messages                                                                                 | Queries සහ updates; Deletes, purges සහ live messages                                                                                |
| Examples          | tag: product-42; live: 42 changed                                                                                                      | tag: product-42; live: 42 වෙනස් වුණා                                                                                                  |
| Advantages        | One place to get invalidation right                                                                                                    | Invalidation හරියට කරන්න එක තැනයි                                                                                                      |
| Limitations       | Doesn’t see a change that goes round it, like one made in the database                                                                 | ඒක හරහා නොයන වෙනසක් දකින්නේ නැහැ, database එකේම කරපු එකක් වගේ                                                                            |
| Technologies      | Node.js, Next.js, Spring, ASP.NET Core, Django                                                                                         |                                                                                                                                     |

### Shared cache (shared)

|                   | English                                                                                                                                         | සිංහල                                                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Cache server                                                                                                                                    | Cache server                                                                                                                     |
| Simple summary    | The cooks’ note with the prices.                                                                                                                | Prices තියෙන කෝකියන්ගේ note එක.                                                                                                     |
| Like in real life | Like a note on the kitchen wall, so nobody has to walk to the price book.                                                                       | Price book එක ළඟට යන්න ඕනේ නැති වෙන්න කුස්සියේ බිත්තියේ ගහපු note එකක් වගේ.                                                                 |
| What it does      | Keeps prices close to the cooks; Gets torn down when a price changes                                                                            | කෝකියන් ළඟින් prices තියාගන්නවා; Price එකක් වෙනස් වුණාම ගලවලා දානවා                                                                       |
| Talks to          | App server                                                                                                                                      | App server                                                                                                                       |
| Technical summary | One Redis server next to the app. It’s the first copy to clear, because the CDN refills from it.                                                | App එක ළඟ තියෙන Redis server එකක්. මුලින්ම clear කරන්න ඕනේ copy එක මේක, මොකද CDN එක පිරෙන්නේ මේකෙන්.                                      |
| How it works      | It holds the Kettle under product:42 for up to five minutes. A delete makes the next read a miss, which loads the real value from the database. | Kettle එක product:42 යටතේ විනාඩි පහක් වෙනකම් තියාගන්නවා. Delete එකකට පස්සේ ඊළඟ read එක miss එකක්, ඒකෙන් ඇත්ත value එක database එකෙන් ගන්නවා. |
| Responsibilities  | Answer reads quickly; Forget a key when it’s deleted                                                                                            | Reads වලට ඉක්මනට උත්තර දෙන්න; Delete කළාම key එක අමතක කරන්න                                                                          |
| Inputs            | GET, SET and DEL from the app server                                                                                                            | App server එකෙන් එන GET, SET සහ DEL                                                                                               |
| Outputs           | Values, or nil (a miss)                                                                                                                         | Values, නැත්නම් nil (miss එකක්)                                                                                                     |
| Examples          | deleted, twice ✓; 100 refused ✓                                                                                                                 | දෙපාරක් delete ✓; 100 බැහැ කිව්වා ✓                                                                                                 |
| Advantages        | One delete clears it for every app server                                                                                                       | එක delete එකකින් හැම app server එකකටම clear වෙනවා                                                                                  |
| Limitations       | A slow reader can put an old value back                                                                                                         | හෙමින් කියවන කෙනෙක්ට පරණ value එකක් ආපහු තියන්න පුළුවන්                                                                                     |
| Technologies      | Redis, Valkey, Memcached                                                                                                                        |                                                                                                                                  |

### Products DB (db)

|                   | English                                                                                                                   | සිංහල                                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Database                                                                                                                  | Database                                                                                                                     |
| Simple summary    | The owner’s big price book.                                                                                               | අයිතිකාරයාගේ ලොකු price book එක.                                                                                                |
| Like in real life | Like the one book that’s always right.                                                                                    | හැම වෙලේම හරි තියෙන එකම පොත වගේ.                                                                                               |
| What it does      | Keeps the real prices                                                                                                     | ඇත්ත prices තියාගන්නවා                                                                                                          |
| Talks to          | App server; Shop manager                                                                                                  | App server; Shop manager                                                                                                     |
| Technical summary | The source of truth. Its log of changes is the one place that sees every change, whoever made it.                         | Source of truth එක. කවුරු කළත් හැම වෙනසක්ම පේන එකම තැන මේකේ වෙනස්කම් log එක.                                                       |
| How it works      | It writes every change to its transaction log, which a listener can read. The app server queries it when the caches miss. | හැම වෙනසක්ම තමන්ගේ transaction log එකේ ලියනවා, listener කෙනෙක්ට ඒක කියවන්න පුළුවන්. Caches miss වුණාම app server එක මේකෙන් query කරනවා. |
| Responsibilities  | Store the products and reviews; Record every change in its log                                                            | Products සහ reviews තියාගන්න; හැම වෙනසක්ම log එකේ ලියන්න                                                                          |
| Inputs            | Queries and updates                                                                                                       | Queries සහ updates                                                                                                           |
| Outputs           | Rows; Its log of changes                                                                                                  | Rows; තමන්ගේ වෙනස්කම් log එක                                                                                                    |
| Examples          | 80: the real price; log: 42 changed                                                                                       | 80: ඇත්ත price එක; log: 42 වෙනස් වුණා                                                                                           |
| Advantages        | Always has the real value                                                                                                 | හැම වෙලේම ඇත්ත value එක තියෙනවා                                                                                                |
| Limitations       | Slower to ask than a copy; Doesn’t know where the copies are                                                              | Copy එකකට වඩා හෙමින්; Copies තියෙන්නේ කොහෙද කියලා දන්නේ නැහැ                                                                       |
| Technologies      | PostgreSQL, MySQL                                                                                                         |                                                                                                                              |

### Shop manager (boss)

|                   | English                                                                                                | සිංහල                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| Kind              | Admin page                                                                                             | Admin page                                                                                  |
| Simple summary    | The owner, who decides the prices.                                                                     | Prices තීරණය කරන අයිතිකාරයා.                                                                   |
| Like in real life | Like the one person who’s allowed to change the price book.                                            | Price book එක වෙනස් කරන්න අවසර තියෙන එකම කෙනා වගේ.                                             |
| What it does      | Changes the prices                                                                                     | Prices වෙනස් කරනවා                                                                           |
| Talks to          | App server; Products DB                                                                                | App server; Products DB                                                                     |
| Technical summary | Changes prices on an admin page, through the app server. In “The back door”, straight in the database. | Admin page එකක, app server එක හරහා prices වෙනස් කරනවා. “පිටිපස්සේ දොර” එකේදී කෙලින්ම database එකේ. |
| How it works      | The admin page sends each change to the app server, whose code saves it and clears the copies.         | Admin page එක හැම වෙනසක්ම app server එකට යවනවා, ඒකේ code එක ඒක save කරලා copies clear කරනවා. |
| Responsibilities  | Decide what things cost                                                                                | දේවල් වල ගාණ තීරණය කරන්න                                                                       |
| Inputs            | The prices shown on the admin page                                                                     | Admin page එකේ පෙන්නන prices                                                                 |
| Outputs           | Price changes                                                                                          | Price වෙනස්කම්                                                                                |
| Examples          | price 100 → 80; UPDATE, by hand                                                                        | price 100 → 80; UPDATE, අතින්                                                                 |
| Advantages        | Through the app, every change clears its copies                                                        | App එක හරහා නම්, හැම වෙනසකින්ම ඒකේ copies clear වෙනවා                                          |
| Limitations       | Straight in the database, nothing is cleared                                                           | කෙලින්ම database එකේ නම්, මුකුත් clear වෙන්නේ නැහැ                                                 |
| Technologies      | An admin page, A script, A database console                                                            |                                                                                             |

## Words to know

| Term                      | English                                                                                                                                                 | සිංහල                                                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Cache invalidation        | Removing or replacing a cached copy when the real data changes.                                                                                         | ඇත්ත data වෙනස් වුණාම cache කරපු copy එක අයින් කරන එක හෝ මාරු කරන එක.                                                                            |
| Source of truth           | The one place where the data is always right. Everything else is a copy of it.                                                                          | Data හැම වෙලේම හරි තියෙන එකම තැන. අනිත් ඔක්කොම ඒකේ copies.                                                                                     |
| Expiration                | Giving a copy a lifetime. When it ends, the copy isn’t used any more.                                                                                   | Copy එකකට lifetime එකක් දෙන එක. ඒක ඉවර වුණාම copy එක තවදුරටත් පාවිච්චි කරන්නේ නැහැ.                                                               |
| Revalidation              | Asking the source whether a copy is still right, before using it.                                                                                       | Copy එකක් පාවිච්චි කරන්න කලින්, ඒක තාම හරිද කියලා source එකෙන් අහන එක.                                                                              |
| Idempotent                | Doing it twice has the same effect as doing it once, like deleting a key.                                                                               | දෙපාරක් කළත් එක පාරක් කළා වගේම ප්‍රතිඵලයක් එන එක, key එකක් delete කරනවා වගේ.                                                                     |
| Write-through             | Updating the cache in the same step as the database, on every write.                                                                                    | හැම write එකකදීම database එකත් එක්කම එකම පියවරේදී cache එකත් update කරන එක.                                                                     |
| Race condition            | A bug that depends on which of two things happens first.                                                                                                | දේවල් දෙකෙන් මුලින්ම වෙන්නේ මොකක්ද කියන එක මත තීරණය වෙන bug එකක්.                                                                                   |
| Lease                     | A ticket a cache gives to a reader that missed. If the data changes in the meantime, the ticket is cancelled, and the reader can’t store its old value. | Miss වුණ reader කෙනෙක්ට cache එක දෙන ticket එකක්. ඒ අතරේ data වෙනස් වුණොත් ticket එක cancel වෙනවා, reader ට තමන්ගේ පරණ value එක store කරන්න බැහැ. |
| Cache tag                 | A label on a copy that says what it’s made from, so one command can clear every copy with that label.                                                   | Copy එකක් හැදිලා තියෙන්නේ මොනවයින්ද කියන label එකක්, ඉතින් එක command එකකින් ඒ label එක තියෙන හැම copy එකක්ම clear කරන්න පුළුවන්.                           |
| Purge                     | Telling the CDN to drop copies before they expire: by URL, by tag, or everything.                                                                       | Copies expire වෙන්න කලින් අයින් කරන්න CDN එකට කියන එක: URL එකෙන්, tag එකෙන්, හෝ ඔක්කොම.                                                             |
| Query key                 | The name of an answer in the page’s cache, such as ["products", 42]. Clearing a shorter key clears every key that starts with it.                       | Page එකේ cache එකේ answer එකක නම, ["products", 42] වගේ. කෙටි key එකක් clear කළාම, ඒකෙන් පටන් ගන්න හැම key එකක්ම clear වෙනවා.                    |
| Read your own writes      | Whoever makes a change sees it straight away, even if others see it a bit later.                                                                        | වෙනසක් කරපු කෙනාට එවෙලේම ඒක පේන එක, අනිත් අයට ටිකක් පස්සේ පෙනුණත්.                                                                                 |
| Polling                   | Asking again every so often, in case something has changed.                                                                                             | මොනවා හරි වෙනස් වෙලාද කියලා ඉඳලා හිටලා ආයෙත් අහන එක.                                                                                           |
| Refetch on focus          | Loading the data again when someone comes back to the browser tab.                                                                                      | කෙනෙක් browser tab එකට ආපහු ආවම data ආයෙත් load කරන එක.                                                                                      |
| Change data capture (CDC) | Watching the database’s own log to hear about every change, whoever made it.                                                                            | කවුරු කළත් හැම වෙනසක්ම දැනගන්න, database එකේම log එක බලාගෙන ඉන්න එක.                                                                            |

## Message captions

| Message       | English                                         | සිංහල                                               |
| ------------- | ----------------------------------------------- | -------------------------------------------------- |
| get-42        | Get the Kettle                                  | Kettle එක දෙන්න                                     |
| ok-100        | The Kettle, at 100                              | Kettle එක, 100 ට                                   |
| ok-80         | The Kettle, at 80                               | Kettle එක, 80 ට                                    |
| ok-70         | The Kettle, at 70                               | Kettle එක, 70 ට                                    |
| if-none-match | Is my copy still right?                         | මගේ copy එක තාම හරිද?                               |
| not-modified  | Yes, it hasn’t changed                          | ඔව්, වෙනස් වෙලා නැහැ                                 |
| tagged-42     | The Kettle, with its tag                        | Kettle එක, ඒකේ tag එකත් එක්ක                         |
| tagged-sale   | The sale list, with a tag for each product      | Sale list එක, හැම product එකකටම tag එකක් එක්ක        |
| purge-42      | Drop every copy with this tag                   | මේ tag එක තියෙන හැම copy එකක්ම අයින් කරන්න              |
| live-42       | Product 42 has changed                          | Product 42 වෙනස් වුණා                                |
| page-100      | The page’s copy of the Kettle, at 100           | Page එකේ තියෙන Kettle copy එක, 100 ට                |
| page-80       | The page’s new copy, at 80                      | Page එකේ අලුත් copy එක, 80 ට                         |
| page-70       | The page’s new copy, at 70                      | Page එකේ අලුත් copy එක, 70 ට                         |
| page-review   | The page’s new copy, with the review            | Page එකේ අලුත් copy එක, review එකත් එක්ක               |
| invalidate    | Mark the page’s copy as out of date             | Page එකේ copy එක පරණයි කියලා mark කරන්න               |
| patch-90      | Set the Kettle’s price to 90                    | Kettle එකේ price එක 90 කරන්න                        |
| patch-80      | Set the Kettle’s price to 80                    | Kettle එකේ price එක 80 කරන්න                        |
| patch-70      | Set the Kettle’s price to 70                    | Kettle එකේ price එක 70 කරන්න                        |
| hand-sql      | The price, changed by hand                      | අතින් වෙනස් කරපු price එක                              |
| update-90     | Save the price: 90                              | Price එක save කරන්න: 90                             |
| update-80     | Save the price: 80                              | Price එක save කරන්න: 80                             |
| update-70     | Save the price: 70                              | Price එක save කරන්න: 70                             |
| read-42       | Read the Kettle from the database               | Database එකෙන් Kettle එක කියවන්න                      |
| row-100       | The Kettle, price 100                           | Kettle එක, price 100                               |
| row-80        | The Kettle, price 80                            | Kettle එක, price 80                                |
| row-70        | The Kettle, price 70                            | Kettle එක, price 70                                |
| row-review    | The Kettle, with one review                     | Kettle එක, review එකක් එක්ක                          |
| insert-review | Save Kai’s review                               | Kai ගේ review එක save කරන්න                         |
| change-log    | From the database’s log: product 42 changed     | Database එකේ log එකෙන්: product 42 වෙනස් වුණා         |
| get-key       | Is the Kettle in the shared cache?              | Kettle එක shared cache එකේ තියෙනවද?                 |
| nil           | Not in the shared cache (MISS)                  | Shared cache එකේ නැහැ (MISS)                       |
| hit-100       | The Kettle, from the shared cache, at 100 (HIT) | Kettle එක, shared cache එකෙන්, 100 ට (HIT)          |
| set-100       | Keep a copy, at 100                             | Copy එකක් තියාගන්න, 100 ට                             |
| set-90        | Change the copy to 90                           | Copy එක 90 කරන්න                                    |
| set-80        | Keep a copy, at 80                              | Copy එකක් තියාගන්න, 80 ට                              |
| del-42        | Delete the Kettle’s copy                        | Kettle එකේ copy එක delete කරන්න                     |
| take-ticket   | Leave a ticket, if there’s no copy              | Copy එකක් නැත්නම් ticket එකක් තියන්න                     |
| set-if-ticket | Keep a copy at 100, if my ticket is still there | මගේ ticket එක තාම තියෙනවා නම්, 100 ට copy එකක් තියාගන්න |
| refused       | Refused: the ticket is gone                     | ප්‍රතික්ෂේප කළා: ticket එක නැහැ                       |
| post-review   | Kai’s review                                    | Kai ගේ review එක                                   |
| review-saved  | Review saved                                    | Review එක save කළා                                 |
| ok-review     | The Kettle, with one review                     | Kettle එක, review එකක් එක්ක                          |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge        | English              | සිංහල                |
| ------------ | -------------------- | ------------------- |
| price-100-80 | price 100 → 80       | price 100 → 80      |
| real-80      | 80: the real price   | 80: ඇත්ත price එක    |
| still-100    | still 100            | තාම 100             |
| here-too     | 100 here too         | මෙතනත් 100           |
| page-100     | and 100 here         | මේකෙත් තාම 100       |
| wait-5       | wait: up to 5 min    | ඉන්න: විනාඩි 5ක් දක්වා   |
| ask-same     | ask: still the same? | අහන්න: තාම ඒකමද?     |
| told         | told: get it again   | කිව්වා: ආයෙත් ගන්න      |
| two-prices   | 90, then 80          | 90, ඊට පස්සේ 80      |
| price-80     | price = 80           | price = 80          |
| left-90      | left with 90 ✗       | ඉතුරු වුණේ 90 ✗        |
| twice        | deleted, twice ✓     | දෙපාරක් delete ✓     |
| loads-80     | loads 80             | 80 ගත්තා             |
| slow-100     | read 100, slowly…    | 100 කියෙව්වා, හෙමින්…   |
| deleted      | deleted              | delete කළා          |
| back-100     | 100 is back ✗        | 100 ආයෙත් ආවා ✗      |
| torn         | ticket torn up       | ticket එක ඉරුවා      |
| refused      | 100 refused ✓        | 100 බැහැ කිව්වා ✓     |
| gone-42      | product:42 gone ✓    | product:42 නැහැ ✓   |
| sale-old     | sale list: still 100 | sale list: තාම 100  |
| tag-42       | tag: product-42      | tag: product-42     |
| both-gone    | both gone ✓          | දෙකම ගියා ✓          |
| first-price  | 1. price = 80        | 1. price = 80       |
| second-del   | 2. deleted           | 2. delete කළා       |
| third-purge  | 3. purged            | 3. purge කළා        |
| fourth-ask   | 4. asks again: 80 ✓  | 4. ආයෙත් ඇහුවා: 80 ✓  |
| posts        | posts a review       | review එකක් දානවා    |
| saved        | saved and cleared    | save කරලා clear කළා |
| stale        | now out of date      | දැන් පරණයි            |
| review-1     | 1 review ✓           | review 1ක් ✓         |
| price-80-70  | price 80 → 70        | price 80 → 70       |
| old-80       | old price: 80        | පරණ price: 80       |
| live         | live: 42 changed     | live: 42 වෙනස් වුණා   |
| seventy      | 70 ✓                 | 70 ✓                |
| lifetime     | lifetime: 1 min      | lifetime: විනාඩි 1    |
| purged-first | purged first         | මුලින්ම purge කළා      |
| not-cleared  | not cleared yet: 100 | තාම clear නැහැ: 100 |
| again-100    | 100 again ✗          | ආයෙත් 100 ✗          |
| sees-100     | sees 100 ✗           | පේන්නේ 100 ✗         |
| too-late     | cleared, too late    | clear කළා, පරක්කුයි    |
| in-first     | 1st: deleted         | 1: delete කළා       |
| in-second    | 2nd: purged          | 2: purge කළා        |
| loaded       | loaded: 80           | ගත්තා: 80            |
| eighty       | 80 ✓                 | 80 ✓                |
| by-hand      | UPDATE, by hand      | UPDATE, අතින්         |
| nobody       | nobody told me       | මට කිව්වේ නැහැනේ      |
| for-now      | still 100, for now   | දැනට තාම 100        |
| log          | log: 42 changed      | log: 42 වෙනස් වුණා    |
| heard        | heard it: clear 42   | ඇහුණා: 42 clear කරන්න |
| cleared      | cleared ✓            | clear කළා ✓         |
| purged       | purged ✓             | purge කළා ✓         |
| at-last      | 80 at last ✓         | අන්තිමට 80 ✓          |
