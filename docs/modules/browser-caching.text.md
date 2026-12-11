# Browser Caching module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/browser-caching/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [browser-caching.md](browser-caching.md).

---

## Main path

## Three places to look · බලන්න තැන් තුනක්

### 1. The bookshelf · පොත් රාක්කය

**Watch:** Kai opens the shop for the first time (“needs app.1a2b.js”). The browser hasn’t got it (“not here: MISS”), so the Shop server sends it (“asked, just once”). A copy stays on the disk (“kept on disk ✓”). The next day, Kai comes back, and the copy’s still there (“here it is: HIT”, “there in 2 ms ✓”).

**බලන්න:** Kai පළවෙනි වතාවට shop එක අරිනවා (“app.1a2b.js ඕනේ”). Browser එකේ ඒක නැහැ (“මෙතන නැහැ: MISS”), ඉතින් Shop server එක ඒක එවනවා (“එක පාරක් ඇහුවා”). Copy එකක් disk එකේ ඉතුරු වෙනවා (“disk එකේ තිබ්බා ✓”). පහුවදා Kai ආයෙත් එනවා, copy එක තාම තියෙනවා (“මෙන්න තියෙනවා: HIT”, “2 ms න් ආවා ✓”).

#### Beginner

**In simple words**

You need the big atlas for your homework. The first time, you walk all the way to the library. Then you put it on your bookshelf at home. Tomorrow, you just reach out, and there it is. No walk!

**Like in real life**

Saving songs on your phone, so you don’t have to download them every time.

**සරලව කිව්වොත්**

Homework වලට ලොකු atlas එක ඕනේ. පළවෙනි පාර library එකටම ඇවිදන් යනවා. ඊට පස්සේ ඒක ගෙදර පොත් රාක්කේ තියනවා. හෙට අත දික් කළාම ඇති, මෙන්න තියෙනවා. ඇවිදින්න ඕනේ නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම පාරම download නොකර ඉන්න, සින්දු phone එකේ save කරගන්න එක.

#### Advanced

**How it works**

- **This is what people usually mean by “the browser cache”.** It’s the HTTP cache, kept on disk, and it follows Cache-Control (HTTP Cache-Control).
- **It lasts.** A file took 15 ms the first time. After closing the browser and opening it again, it took 2 ms, and the server had been asked once (tried out).
- **It keeps answers, not pages.** Each file is kept on its own, and found by its address.
- **With no Cache-Control, the browser guesses:** about a tenth of the time since the file last changed (MDN). The scenario “Works on my computer” shows what can go wrong.

**Example**

_Kept for a year_

```http
GET /app.1a2b.js HTTP/1.1

HTTP/1.1 200 OK
Cache-Control: max-age=31536000

(the next visit: no request at all)
```

**මෙය වැඩ කරන හැටි**

- **සාමාන්‍යයෙන් “browser cache” කියලා කියන්නේ මේකට:** මේ HTTP cache එක. ඒක තියෙන්නේ disk එකේ, Cache-Control කියන විදිහට වැඩ කරනවා (HTTP Cache-Control).
- **ගොඩක් කල් තියෙනවා:** file එකකට පළවෙනි පාර 15 ms ගියා. Browser එක වහලා ආයෙත් ඇරියම 2 ms යි, server එකෙන් අහලා තිබ්බේ එක පාරයි (try කරලා බැලුවා).
- **තියාගන්නේ උත්තර, pages නෙවෙයි:** හැම file එකක්ම තනියම තියාගෙන, address එකෙන් හොයාගන්නවා.
- **Cache-Control නැත්නම් browser එක අනුමාන කරනවා:** file එක අන්තිමට වෙනස් වෙලා ගිය කාලෙන් දහයෙන් එකක් විතර (MDN). ඒකෙන් වෙන්න පුළුවන් වැරැද්ද “මගේ computer එකේ නම් වැඩ” කියන scenario එකේ තියෙනවා.

**උදාහරණය**

_අවුරුද්දකට තියාගන්නවා_

```http
GET /app.1a2b.js HTTP/1.1

HTTP/1.1 200 OK
Cache-Control: max-age=31536000

(the next visit: no request at all)
```

_Words to know:_ Disk cache · _Message:_ The shop’s code

---

### 2. On the desk · මේසේ උඩ

**Watch:** Kai’s page shows the same logo in three places (“one logo, three times”). The first one comes from the Shop server (“asked, just once”), and now it’s in memory (“logo: on the desk now”). The other two come from there. Then Kai goes to a different site, and it’s cleared away (“gone with the page”).

**බලන්න:** Kai ගේ page එකේ තැන් තුනක එකම logo එක තියෙනවා (“එක logo එක තුන්පාරක්”). පළවෙනි එක එන්නේ Shop server එකෙන් (“එක පාරක් ඇහුවා”), දැන් ඒක memory එකේ (“logo: දැන් මේසේ උඩ”). අනිත් දෙක එන්නේ එතනින්. ඊට පස්සේ Kai වෙන site එකකට යනවා, ඒක අස් වෙනවා (“page එකත් එක්ක ගියා”).

#### Beginner

**In simple words**

While you’re doing your homework, the atlas stays open on your desk. Need it again? Just look down! You don’t even have to reach for the shelf. But when you’ve finished, the desk gets cleared.

**Like in real life**

Keeping the remote control next to you while you’re watching, and putting it away afterwards.

**සරලව කිව්වොත්**

Homework කරනකම් atlas එක මේසේ උඩ ඇරලා තියෙනවා. ආයෙත් ඕනෙද? පහළ බැලුවම ඇති! රාක්කෙට අත දික් කරන්නවත් ඕනේ නැහැ. ඒත් homework ඉවර වුණාම මේසේ අස් කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

TV බලනකම් remote එක ළඟින් තියාගෙන, ඉවර වුණාම අස් කරන එක.

#### Advanced

**How it works**

- **It holds what the page has already loaded** (Perf Calendar). Three \<img> tags with one address asked the server once. Another one, added later, took half a millisecond (tried out).
- **It ignores Cache-Control** (Perf Calendar). That picture said no-cache, and still wasn’t checked until the next page (tried out).
- **It’s soon gone.** In Chromium 159, it could still answer on the shop’s next page. After a visit to another site, or in a new tab, the disk answered instead (tried out).
- **You can’t control it.** Its rules are “not well-defined in specifications” (Perf Calendar), so browsers differ.

**Example**

_One logo, three times_

```
<img src="/logo.svg">
<img src="/logo.svg">
<img src="/logo.svg">

three pictures, one request
```

**මෙය වැඩ කරන හැටි**

- **Page එක දැනටමත් load කරපු දේවල් මෙතන:** ඒක කියන්නේ Perf Calendar එකේ. එකම address එක තියෙන \<img> tags තුනකට server එකෙන් ඇහුවේ එක පාරයි. පස්සේ දාපු තව එකකට millisecond බාගයයි ගියේ (try කරලා බැලුවා).
- **Cache-Control ගණන් ගන්නේ නැහැ:** ඒකත් Perf Calendar එකේ. ඒ picture එකේ no-cache කියලා තිබ්බත්, ඊළඟ page එක වෙනකම් අහලා බැලුවේ නැහැ (try කරලා බැලුවා).
- **ඉක්මනට නැති වෙනවා:** Chromium 159 එකේ, shop එකේ ඊළඟ page එකටත් ඒකෙන් උත්තර ආවා. වෙන site එකකට ගිහින් ආවම, නැත්නම් අලුත් tab එකක, උත්තර දුන්නේ disk එක (try කරලා බැලුවා).
- **ඔයාට පාලනය කරන්න බැහැ:** ඒකේ rules “not well-defined in specifications” (Perf Calendar), ඉතින් එක එක browser එකේ වෙනස්.

**උදාහරණය**

_එක logo එක, තුන්පාරක්_

```
<img src="/logo.svg">
<img src="/logo.svg">
<img src="/logo.svg">

three pictures, one request
```

_Words to know:_ Memory cache · _Message:_ The logo

---

### 3. Who’s asked first? · මුලින්ම අහන්නේ කාගෙන්ද?

**Watch:** Kai’s page needs three things. The logo’s on the desk (“1st: the logo, here”). The shop’s code isn’t, but it’s on the shelf (“2nd: app.1a2b.js, here”). Today’s deals aren’t in either, so only they go all the way to the Shop server (“3rd: only the deals”).

**බලන්න:** Kai ගේ page එකට දේවල් තුනක් ඕනේ. Logo එක මේසේ උඩ (“1: logo එක, මෙතන”). Shop එකේ code එක මේසේ නැහැ, ඒත් රාක්කේ තියෙනවා (“2: app.1a2b.js, මෙතන”). අද deals තැන් දෙකේම නැහැ, ඉතින් Shop server එකටම යන්නේ ඒවා විතරයි (“3: deals විතරයි”).

#### Beginner

**In simple words**

Where’s the atlas? First, you look on the desk. Not there? Look on the shelf. Not there either? All right then, shoes on, and off to the library!

**Like in real life**

Looking for your glasses. On your nose first, then on the table, then upstairs.

**සරලව කිව්වොත්**

Atlas එක කෝ? මුලින්ම මේසේ බලනවා. නැද්ද? රාක්කේ බලනවා. එතනත් නැද්ද? එහෙනම් සපත්තු දාගෙන, library එකට!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කණ්ණාඩි හොයන එක. මුලින්ම නහය උඩ, ඊට පස්සේ මේසේ, ඊට පස්සේ උඩ තට්ටුවේ.

#### Advanced

**How it works**

- **Memory, service worker, disk, network.** That’s the order (Perf Calendar). The service worker is only asked if the site has one (Service Worker Cache).
- **The first one that can answer, does.** A page used one picture three times, and its service worker was asked once (tried out).
- **The further away, the slower.** Memory took under 1 ms here, and the disk 2 ms (tried out). A real network takes tens or hundreds (general).
- **An address isn’t always enough.** In memory, the kind of request has to match too (Perf Calendar). The page had a no-cache picture, but fetch() still asked the server about it (tried out).

**Example**

_From near to far_

```
the page wants /logo.svg

1  memory cache    what’s loaded
2  service worker  your own rules
3  disk cache      Cache-Control
4  network         the server
```

**මෙය වැඩ කරන හැටි**

- **Memory, service worker, disk, network:** පිළිවෙල ඒක තමයි (Perf Calendar). Service worker ගෙන් අහන්නේ site එකේ එක් කෙනෙක් ඉන්නවා නම් විතරයි (Service Worker Cache).
- **උත්තර දෙන්න පුළුවන් පළවෙනි එක උත්තර දෙනවා:** page එකක් එකම picture එක තුන්පාරක් පාවිච්චි කළා, service worker ගෙන් ඇහුවේ එක පාරයි (try කරලා බැලුවා).
- **දුර වැඩි වෙන්න වැඩි වෙන්න හෙමින්:** මෙතන memory එකට 1 ms ටත් අඩුයි, disk එකට 2 ms (try කරලා බැලුවා). ඇත්ත network එකකට දස ගාණක් හෝ සිය ගාණක් යනවා (general).
- **හැම වෙලේම address එක විතරක් මදි:** memory එකේදී request වර්ගයත් ගැළපෙන්න ඕනේ (Perf Calendar). Page එකේ no-cache picture එකක් තිබ්බත්, fetch() ඒක ගැන server එකෙන් ඇහුවා (try කරලා බැලුවා).

**උදාහරණය**

_ළඟ ඉඳන් දුරට_

```
the page wants /logo.svg

1  memory cache    what’s loaded
2  service worker  your own rules
3  disk cache      Cache-Control
4  network         the server
```

_Words to know:_ Cache layers · _Message:_ Get the logo

---

## The buttons · Buttons

### 4. Reload, and really reload · Reload, සහ ඇත්තටම reload

**Watch:** Kai presses Reload (“reload”). The browser asks the Shop server whether the page has changed (“the page: no change”), and takes the files from the disk (“files: from here”). Then Kai presses hard reload (“hard reload”). Now the disk isn’t used (“skipped”), and the Shop server sends everything (“all of it, again”).

**බලන්න:** Kai Reload ඔබනවා (“reload”). Page එක වෙනස් වෙලාද කියලා browser එක Shop server එකෙන් අහනවා (“page: වෙනසක් නැහැ”), files ගන්නේ disk එකෙන් (“files: මෙතනින්”). ඊට පස්සේ Kai hard reload ඔබනවා (“hard reload”). දැන් disk එක පාවිච්චි වෙන්නේ නැහැ (“මගහැරියා”), Shop server එක හැමදේම එවනවා (“ඔක්කොම, ආයෙත්”).

#### Beginner

**In simple words**

Is your atlas still the right one? You phone the library: “Is mine still the newest?” “Yes!” That’s a reload. A hard reload is different. You forget all the books you’ve got, and go and fetch every one of them again. That takes much longer!

**Like in real life**

Asking the waiter whether your soup’s the right one. Or sending the whole meal back, and ordering it again.

**සරලව කිව්වොත්**

ඔයාගේ atlas එක තාම හරිද? Library එකට call කරලා අහනවා: “මගේ එක තාම අලුත්ම එකද?” “ඔව්!” ඒක reload එකක්. Hard reload එකක් වෙනස්. තියෙන පොත් ඔක්කොම අමතක කරලා, හැම එකක්ම ආයෙත් ගේන්න යනවා. ඒකට ගොඩක් වෙලා යනවා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Soup එක හරිද කියලා waiter ගෙන් අහන එක. නැත්නම් කෑම ඔක්කොම ආපහු යවලා, ආයෙත් order කරන එක.

#### Advanced

**How it works**

- **Reload checks the page.** It’s sent with max-age=0 and the page’s ETag, even if the copy was still fresh (tried out).
- **It doesn’t check fresh files.** The script wasn’t asked about (tried out). Chrome stopped doing that, but other browsers may still do it (MDN).
- **A hard reload** (Ctrl+Shift+R, or Cmd+Shift+R) asks for the page and its files again, with no-cache (tried out).
- **But not for everything.** A fetch() made after the page had loaded was still answered from the cache (tried out). So a hard reload doesn’t prove that your data is new.

**Example**

_What each one sends_

```
// reload
GET /deals HTTP/1.1
Cache-Control: max-age=0
If-None-Match: "v1"

// hard reload
GET /deals HTTP/1.1
Cache-Control: no-cache
```

**මෙය වැඩ කරන හැටි**

- **Reload එකෙන් page එක අහලා බලනවා:** copy එක තාම fresh වුණත්, max-age=0 එක්ක page එකේ ETag එකත් යවනවා (try කරලා බැලුවා).
- **Fresh files ගැන අහන්නේ නැහැ:** script එක ගැන ඇහුවේ නැහැ (try කරලා බැලුවා). Chrome ඒක නැවැත්තුවා, ඒත් අනිත් browsers තාම කරනවා වෙන්න පුළුවන් (MDN).
- **Hard reload (Ctrl+Shift+R, නැත්නම් Cmd+Shift+R):** page එකයි ඒකේ files ටිකයි no-cache එක්ක ආයෙත් ඉල්ලනවා (try කරලා බැලුවා).
- **ඒත් හැමදේම නෙවෙයි:** page එක load වුණාට පස්සේ කරපු fetch() එකකට තාම cache එකෙන් උත්තර ආවා (try කරලා බැලුවා). ඉතින් hard reload කළා කියලා data අලුත් කියලා කියන්න බැහැ.

**උදාහරණය**

_එක එකෙන් යවන දේ_

```
// reload
GET /deals HTTP/1.1
Cache-Control: max-age=0
If-None-Match: "v1"

// hard reload
GET /deals HTTP/1.1
Cache-Control: no-cache
```

_Words to know:_ Hard reload, Revalidation · _Message:_ Has the page changed?

---

### 5. The Back button · Back button එක

**Watch:** Kai’s choosing a kettle, and has picked a colour (“filter: red”). Kai opens one to look at it. The page isn’t thrown away. It’s paused, whole, in the back/forward cache (“paused, just as it was”). Kai presses Back, and there it is (“filter: still red ✓”), with nothing to load (“not asked”).

**බලන්න:** Kai kettle එකක් තෝරනවා, පාටකුත් තෝරලා (“filter: රතු”). බලන්න එකක් අරිනවා. කලින් page එක විසි වෙන්නේ නැහැ. ඒක එහෙම පිටින්ම pause වෙලා back/forward cache එකේ (“තිබ්බ විදිහටම pause”). Kai Back ඔබනවා, මෙන්න තියෙනවා (“filter: තාම රතු ✓”), load කරන්න දෙයක් නැහැ (“ඇහුවේ නැහැ”).

#### Beginner

**In simple words**

You’re doing a jigsaw, and somebody calls you for dinner. If you put it back in the box, you’ll have to start again. But if you leave it on the table, just as it is, you can come back and carry on from the very same piece!

**Like in real life**

Pausing a film. Press play, and it carries on from the same place.

**සරලව කිව්වොත්**

ඔයා jigsaw එකක් හදනවා, කවුරුහරි කෑමට කතා කරනවා. ඒක box එකට දැම්මොත් ආයෙත් මුල ඉඳන් පටන් ගන්න ඕනේ. ඒත් තියෙන විදිහටම මේසේ තියලා ගියොත්, ඇවිත් ඒ කෑල්ලෙන්ම දිගටම කරගෙන යන්න පුළුවන්!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Film එකක් pause කරන එක. Play ඔබපුවම, නැවතුණ තැනින්ම යනවා.

#### Advanced

**How it works**

- **It keeps the whole page, paused:** “a snapshot of the entire page in memory, including the JavaScript heap” (web.dev). After Back, a running counter carried on from 9, and the server wasn’t asked (tried out).
- **It’s worth having.** One page visit in ten on a computer, and one in five on a phone, is Back or Forward (web.dev).
- **Without it, the JavaScript starts again.** The page’s files still came from the disk, even though the page said no-cache. But the counter went back to 0 (tried out).
- **What can stop it:** a fetch() that isn’t finished, no-store, or in Firefox, an unload listener (web.dev). Chrome doesn’t run unload any more, so use pagehide. DevTools can test a page: Application, then Back/forward cache.

**Example**

_Notice, and don’t block it_

```
addEventListener("pageshow", (e) => {
  if (e.persisted) {
    // it was paused, and it’s back
  }
});

✗ addEventListener("unload", save);
✓ addEventListener("pagehide", save);
```

**මෙය වැඩ කරන හැටි**

- **මුළු page එකම pause කරලා තියාගන්නවා:** “a snapshot of the entire page in memory, including the JavaScript heap” (web.dev). Back එකෙන් පස්සේ, දුවන counter එකක් 9 ඉඳන් දිගටම ගියා, server එකෙන් ඇහුවේ නැහැ (try කරලා බැලුවා).
- **මේක වටිනවා:** computer එකක page visits දහයෙන් එකක්, phone එකක පහෙන් එකක්, Back හෝ Forward (web.dev).
- **මේක නැත්නම් JavaScript ආයෙත් මුල ඉඳන්:** page එකේ no-cache කියලා තිබ්බත්, files ආවේ disk එකෙන්මයි. ඒත් counter එක ආයෙත් 0 ඉඳන් (try කරලා බැලුවා).
- **මේක නවත්තන්න පුළුවන් දේවල්:** ඉවර නොවුණ fetch() එකක්, no-store, Firefox එකේ නම් unload listener එකක් (web.dev). Chrome දැන් unload run කරන්නේම නැහැ, ඉතින් pagehide පාවිච්චි කරන්න. DevTools වලින් page එකක් test කරන්න පුළුවන්: Application, ඊට පස්සේ Back/forward cache.

**උදාහරණය**

_දැනගන්න, ඒත් නවත්තන්න එපා_

```
addEventListener("pageshow", (e) => {
  if (e.persisted) {
    // it was paused, and it’s back
  }
});

✗ addEventListener("unload", save);
✓ addEventListener("pagehide", save);
```

_Words to know:_ Back/forward cache · _Message:_ The whole page, paused

---

## In a real app · ඇත්ත app එකක

### 6. A shelf for each site · හැම site එකකටම රාක්කයක්

**Watch:** The shop uses a library file, and there’s a copy on the disk (“lib.js, for the shop”). In another tab, Kai reads the news, and that site uses the very same file. But it may not have the shop’s copy (“not for the news: MISS”). The Shop server’s asked again (“asked again”), and the news gets its own (“its own copy ✓”).

**බලන්න:** Shop එක library file එකක් පාවිච්චි කරනවා, ඒකේ copy එකක් disk එකේ තියෙනවා (“lib.js, shop එකට”). තව tab එකක Kai news කියවනවා, ඒ site එකත් පාවිච්චි කරන්නේ ඒ file එකමයි. ඒත් shop එකේ copy එක ඒකට දෙන්නේ නැහැ (“news එකට නැහැ: MISS”). Shop server එකෙන් ආයෙත් අහනවා (“ආයෙත් ඇහුවා”), news එකට තමන්ගේම එකක් ලැබෙනවා (“තමන්ගේම copy එක ✓”).

#### Beginner

**In simple words**

Every school subject has its own shelf. The atlas on the history shelf isn’t for geography, so for geography, you fetch another one, exactly the same. It sounds silly! But this way, nobody can peep at your history shelf to find out what you’ve been reading.

**Like in real life**

Two people sharing a flat, each with their own milk in the fridge.

**සරලව කිව්වොත්**

ඉස්කෝලේ හැම විෂයකටම වෙනම රාක්කයක් තියෙනවා. History රාක්කේ තියෙන atlas එක geography වලට ගන්න බැහැ, ඉතින් geography වලට එහෙම්මම තව එකක් ගේනවා. මෝඩ වැඩක් වගේ නේද? ඒත් මේ නිසා, ඔයා මොනවද කියවන්නේ කියලා හොයාගන්න ඔයාගේ history රාක්කෙට කාටවත් හොරෙන් එබෙන්න බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක ගෙදර ඉන්න දෙන්නෙක්, එකම fridge එකේ තමතමන්ගේ කිරි වෙන වෙනම තියාගන්න එක.

#### Advanced

**How it works**

- **The site is part of the key.** In Chrome, a copy is found by the site in the address bar, the site of the frame, and the file’s address (Chrome docs).
- **It’s for privacy.** If sites shared copies, one could tell where you’d been by how fast a file arrived (Chrome docs).
- **So a popular library isn’t “already there”.** Loading it from a public CDN doesn’t save the download any more. Serving it yourself saves a connection, too (general).
- **What’s shared:** shop and www.shop used one copy. news fetched its own, and so did a frame of the shop inside the news (tried out, with Chrome’s setting switched on).

**Example**

_What a copy is found by_

```
address bar | frame | file

shop        | shop  | /lib.js
news        | news  | /lib.js
news        | shop  | /lib.js

one file, three copies
```

**මෙය වැඩ කරන හැටි**

- **Site එකත් key එකේ කොටසක්:** Chrome එකේ copy එකක් හොයන්නේ address bar එකේ site එකෙන්, frame එකේ site එකෙන්, file එකේ address එකෙන් (Chrome docs).
- **මේක privacy වලට:** sites අතරේ copies බෙදාගත්තොත්, file එකක් ආපු වේගෙන් ඔයා ගියේ කොහෙද කියලා තව site එකකට කියන්න පුළුවන් (Chrome docs).
- **ඉතින් ප්‍රසිද්ධ library එකක් “දැනටමත් තියෙන්නේ” නැහැ:** public CDN එකකින් ගත්තා කියලා download එක ඉතුරු වෙන්නේ නැහැ. තමන්ගේම server එකෙන් දුන්නොත් connection එකකුත් ඉතුරුයි (general).
- **බෙදාගන්නේ මොනවද:** shop එකයි www.shop එකයි එක copy එකක් පාවිච්චි කළා. news තමන්ගේම එකක් ගත්තා, news ඇතුළේ තිබ්බ shop frame එකත් එහෙමයි (try කරලා බැලුවා, Chrome එකේ setting එක on කරලා).

**උදාහරණය**

_Copy එකක් හොයන්නේ මේවායින්_

```
address bar | frame | file

shop        | shop  | /lib.js
news        | news  | /lib.js
news        | shop  | /lib.js

one file, three copies
```

_Words to know:_ Cache partitioning · _Message:_ Get the library file

---

### 7. The shelf is full · රාක්කය පිරිලා

**Watch:** Kai looks at page after page of pictures, and they’re all kept, until there’s no more room (“no more room ✗”). Something has to go (“app.1a2b.js: thrown out”). When Kai comes back to the shop, it isn’t there, although it was meant to be kept for a year (“app.1a2b.js: MISS”). So it’s fetched again (“asked again”). It takes longer, but nothing breaks (“slower, but it works ✓”).

**බලන්න:** Kai pictures තියෙන pages ගොඩක් බලනවා, ඉඩ ඉවර වෙනකම් ඔක්කොම තියාගන්නවා (“තව ඉඩ නැහැ ✗”). මොකක් හරි යන්න ඕනේ (“app.1a2b.js: අයින් කළා”). Kai ආයෙත් shop එකට එනකොට, අවුරුද්දක් තියාගන්න කියපු එක එතන නැහැ (“app.1a2b.js: MISS”). ඉතින් ආයෙත් ගේනවා (“ආයෙත් ඇහුවා”). වෙලා යනවා, ඒත් මුකුත් කැඩෙන්නේ නැහැ (“හෙමින්, ඒත් වැඩ ✓”).

#### Beginner

**In simple words**

The bookshelf’s full! To fit a new book in, an old one has to go back to the library, and you don’t get to choose which. So one day you reach for the atlas, and it’s gone. Never mind. You know the way to the library!

**Like in real life**

A full wardrobe. To fit in a new coat, an old one has to go.

**සරලව කිව්වොත්**

පොත් රාක්කය පිරිලා! අලුත් පොතක් තියන්න නම් පරණ එකක් ආපහු library එකට යන්න ඕනේ, ඒ මොකක්ද කියලා තෝරන්නේ ඔයා නෙවෙයි. ඉතින් දවසක් atlas එකට අත දික් කරනකොට ඒක නැහැ. කමක් නැහැ, library එකට යන පාර දන්නවනේ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඇඳුම් අල්මාරිය පිරිලා. අලුත් coat එකක් දාන්න නම් පරණ එකක් යන්න ඕනේ.

#### Advanced

**How it works**

- **max-age is a maximum, not a promise.** A copy can be thrown out early, or the visitor can clear the cache (web.dev).
- **Files go one at a time,** when the cache needs the space (Perf Calendar). So part of your site may be there, and part of it not.
- **A private window starts empty.** After one was closed, the next one fetched everything again (tried out).
- **So a cache is a bonus.** Make sure that the site works, and is quick enough, for somebody who has nothing (general).

**Example**

_A maximum, not a promise_

```
Cache-Control: max-age=31536000

in theory   kept for a year
really      until there’s no room,
            or it’s cleared,
            or the window’s private
```

**මෙය වැඩ කරන හැටි**

- **max-age කියන්නේ උපරිමයක්, පොරොන්දුවක් නෙවෙයි:** copy එකක් කලින්ම අයින් වෙන්න පුළුවන්, නැත්නම් බලන කෙනා cache එක clear කරන්න පුළුවන් (web.dev).
- **Files එකින් එක යන්නේ:** cache එකට ඉඩ ඕනේ වුණාම (Perf Calendar). ඉතින් site එකෙන් කොටසක් තියෙන්නත්, කොටසක් නැති වෙන්නත් පුළුවන්.
- **Private window එකක් පටන් ගන්නේ හිස්ව:** එකක් වහලා ඊළඟ එක ඇරියම, හැමදේම ආයෙත් ගෙනාවා (try කරලා බැලුවා).
- **ඉතින් cache එකක් කියන්නේ වැඩිපුර ලැබෙන දෙයක්:** මුකුත් නැති කෙනෙක්ටත් site එක වැඩ කරන්න, සෑහෙන වේගෙන් යන්න ඕනේ (general).

**උදාහරණය**

_උපරිමයක්, පොරොන්දුවක් නෙවෙයි_

```
Cache-Control: max-age=31536000

in theory   kept for a year
really      until there’s no room,
            or it’s cleared,
            or the window’s private
```

_Words to know:_ Eviction · _Message:_ The shop’s code

---

### 8. See for yourself · ඔයාම බලන්න

**Watch:** Kai opens the browser’s developer tools (“DevTools: open”), which say where each file came from. The logo was in memory (“(memory cache)”), the code was on the disk (“(disk cache)”), and the deals have a size, because they were downloaded (“a size, such as 20 kB”).

**බලන්න:** Kai browser එකේ developer tools අරිනවා (“DevTools ඇරියා”), හැම file එකක්ම ආවේ කොහෙන්ද කියලා එතන තියෙනවා. Logo එක memory එකේ (“(memory cache)”), code එක disk එකේ (“(disk cache)”), deals download කරපු නිසා ඒවාට size එකක් තියෙනවා (“size එකක්: 20 kB”).

#### Beginner

**In simple words**

Every book has a little sticker on it: “from the desk”, “from the shelf” or “from the library”. Want to know why your homework took so long? Just look at the stickers!

**Like in real life**

The tracking page that shows you everywhere your parcel has been.

**සරලව කිව්වොත්**

හැම පොතකම පොඩි sticker එකක් තියෙනවා: “මේසෙන්”, “රාක්කෙන්”, නැත්නම් “library එකෙන්” කියලා. Homework වලට මෙච්චර වෙලා ගියේ ඇයි කියලා දැනගන්න ඕනෙද? Stickers බලන්න!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ parcel එක ගිය හැම තැනම පෙන්නන tracking page එක.

#### Advanced

**How it works**

- **In DevTools,** look at the Size column in the Network panel: “(memory cache)”, “(disk cache)”, or a size (HTTP Cache-Control).
- **In code,** transferSize is 0 for a copy from a cache, 300 for one that was checked, and more for a download (MDN). Here, those were 0, 300 and 20,304 (tried out).
- **Beware of other sites’ files.** They say 0 too, unless they send Timing-Allow-Origin (MDN).
- **Measure real visitors.** Your own browser has been everywhere before, or has its cache switched off (general).

**Example**

_Where did it come from?_

```
const all = performance
  .getEntriesByType("resource");

for (const e of all) {
  const n = e.transferSize;
  const how = n === 0 ? "cache"
    : n === 300 ? "checked"
    : "downloaded";
  console.log(e.name, how);
}
```

**මෙය වැඩ කරන හැටි**

- **DevTools වල:** Network panel එකේ Size column එක බලන්න: “(memory cache)”, “(disk cache)”, නැත්නම් size එකක් (HTTP Cache-Control).
- **Code එකෙන්:** cache එකකින් ආපු copy එකක transferSize එක 0, අහලා බලපු එකක 300, download කරපු එකක ඊට වැඩියි (MDN). මෙතන ආවේ 0, 300, 20,304 (try කරලා බැලුවා).
- **වෙන sites වල files ගැන පරිස්සම් වෙන්න:** Timing-Allow-Origin එව්වේ නැත්නම් ඒවත් කියන්නේ 0 කියලා (MDN).
- **ඇත්තටම site එක බලන අයගෙන් මනින්න:** ඔයාගේ browser එක දැනටමත් හැම තැනම ගිහින්, නැත්නම් ඒකේ cache එක off කරලා (general).

**උදාහරණය**

_ආවේ කොහෙන්ද?_

```
const all = performance
  .getEntriesByType("resource");

for (const e of all) {
  const n = e.transferSize;
  const how = n === 0 ? "cache"
    : n === 300 ? "checked"
    : "downloaded";
  console.log(e.name, how);
}
```

_Words to know:_ transferSize · _Message:_ Today’s deals

---

## Scenarios

## Scenario: The basket that went back · ආපස්සට ගිය basket එක

Back shows the page as it was paused, so the basket looks empty.

Back එකෙන් එන්නේ pause වුණ විදිහටම තියෙන page එක, ඉතින් basket එක හිස් වගේ.

### 1. Back to an old basket · ආපහු පරණ basket එකට

**Watch:** Kai’s page says that the basket’s empty (“basket: 0”). Kai opens the Mug, and the list is paused (“paused, just as it was”). Kai adds the Mug (“basket: 1”), and presses Back. The paused page comes back, just as it was. And that’s the trouble (“basket: 0 ✗”).

**බලන්න:** Basket එක හිස් කියලා Kai ගේ page එක කියනවා (“basket: 0”). Kai Mug එක අරිනවා, list එක pause වෙනවා (“තිබ්බ විදිහටම pause”). Kai Mug එක දානවා (“basket: 1”), Back ඔබනවා. Pause වුණ page එක තිබ්බ විදිහටම ආපහු එනවා. අවුල ඒකයි (“basket: 0 ✗”).

#### Beginner

**In simple words**

You left your jigsaw on the table, with a note: “No biscuits left.” While you were out, somebody bought some. But when you come back, the note still says there aren’t any!

**Like in real life**

Coming home from holiday to a calendar that still says it’s last month.

**සරලව කිව්වොත්**

ඔයා jigsaw එක මේසේ තියලා ගියා, ළඟ කොළයකුත් තියලා: “Biscuits ඉවරයි.” ඔයා නැති වෙලාවේ කවුරුහරි biscuits ගෙනාවා. ඒත් ඔයා එනකොට, කොළේ තාම කියන්නේ නැහැ කියලා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

නිවාඩුවක් ගිහින් ගෙදර එනකොට, calendar එක තාම පෙන්නන්නේ ගිය මාසේ.

#### Advanced

**How it works**

- **A paused page doesn’t know that time has passed.** With one thing in the basket, it still showed 0 (tried out).
- **no-cache doesn’t help.** The page comes from memory, so nothing is checked (web.dev).
- **It can be worse than a wrong number:** after signing out, Back might show a private page to the next person (web.dev).

**Example**

_What happened_

```
the list          basket: 0
open the Mug      the list is paused
add the Mug       server: 1
Back              the list: 0 ✗
```

**මෙය වැඩ කරන හැටි**

- **Pause වුණ page එකක් වෙලාව ගියා කියලා දන්නේ නැහැ:** basket එකේ එකක් තියෙද්දිත් පෙන්නුවේ 0 (try කරලා බැලුවා).
- **no-cache දැම්මට වැඩක් නැහැ:** page එක එන්නේ memory එකෙන්, ඉතින් මුකුත් අහලා බලන්නේ නැහැ (web.dev).
- **වැරදි ගාණකට වඩා නරක වෙන්නත් පුළුවන්:** sign out වුණාට පස්සේ Back එබුවොත්, ඊළඟ කෙනාට පෞද්ගලික page එකක් පේන්න පුළුවන් (web.dev).

**උදාහරණය**

_වුණේ මෙහෙමයි_

```
the list          basket: 0
open the Mug      the list is paused
add the Mug       server: 1
Back              the list: 0 ✗
```

_Words to know:_ Back/forward cache, Stale copy · _Message:_ The whole page, just as it was

---

### 2. Check when you’re back · ආපහු ආවම බලන්න

**Watch:** This time, the page notices that it was paused (“I was paused: check!”). It asks the Shop server (“basket: 1”), and shows the right number (“basket: 1 ✓”).

**බලන්න:** මේ පාර, තමන් pause වෙලා හිටියා කියලා page එක දැනගන්නවා (“pause වෙලා: බලමු!”). Shop server එකෙන් අහලා (“basket: 1”), හරි ගාණ පෙන්නනවා (“basket: 1 ✓”).

#### Beginner

**In simple words**

When you come back to your jigsaw, look in the biscuit tin before you believe the note.

**Like in real life**

Reading your messages when you get back to your desk, before you carry on.

**සරලව කිව්වොත්**

Jigsaw එක ළඟට ආපහු ආවම, කොළේ විශ්වාස කරන්න කලින් biscuit tin එක ඇරලා බලන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

මේසෙට ආපහු ආවම, වැඩ පටන් ගන්න කලින් messages කියවන එක.

#### Advanced

**How it works**

- **Listen for pageshow.** If persisted is true, the page was paused, so ask again for anything that might have changed. Then it showed 1 (tried out).
- **If someone has signed out, reload the page** (web.dev).
- **Leave the rest alone.** Refresh a whole list, and people may lose the thing they were going back to (Chrome docs).

**Example**

_Check, when it’s been paused_

```
addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  if (signedOut()) location.reload();
  else refreshBasket();
});
```

**මෙය වැඩ කරන හැටි**

- **pageshow අහගෙන ඉන්න:** persisted එක true නම් page එක pause වෙලා හිටියේ, ඉතින් වෙනස් වුණා වෙන්න පුළුවන් දේවල් ආයෙත් අහන්න. එතකොට පෙන්නුවේ 1 (try කරලා බැලුවා).
- **කවුරුහරි sign out වෙලා නම්:** page එක reload කරන්න (web.dev).
- **ඉතුරු ඒවාට අත තියන්න එපා:** මුළු list එකම refresh කළොත්, ආපහු බලන්න ආපු දේ නැති වෙන්න පුළුවන් (Chrome docs).

**උදාහරණය**

_Pause වෙලා හිටියා නම් බලන්න_

```
addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  if (signedOut()) location.reload();
  else refreshBasket();
});
```

_Words to know:_ Back/forward cache · _Message:_ What’s in the basket?

---

## Scenario: Works on my computer · මගේ computer එකේ නම් වැඩ

Tested with the cache switched off, so nobody saw what visitors see.

Test කළේ cache එක off කරලා, ඉතින් visitors ලා දකින දේ කවුරුත් දැක්කේ නැහැ.

### 1. It’s fine here · මෙතන නම් හොඳයි

**Watch:** Today, Kai is one of the shop’s developers. The shop mends its style file, but keeps the name (“style.css, fixed”). Kai tests it with “Disable cache” ticked in DevTools (“switched off”), and it looks right (“cache off: looks right ✓”). Then Kai closes DevTools, and sees what everybody else sees. The disk still has the old one (“old style.css: HIT”, “the old style ✗”).

**බලන්න:** අද Kai shop එකේ developer කෙනෙක්. Shop එක style file එක හදනවා, ඒත් නම එහෙමම (“style.css, හැදුවා”). Kai DevTools වල “Disable cache” tick කරලා test කරනවා (“off කරලා”), හරියට පේනවා (“cache off: හරි ✓”). ඊට පස්සේ DevTools වහලා, අනිත් හැමෝම දකින දේ දකිනවා. Disk එකේ තාම පරණ එක (“පරණ style.css: HIT”, “පරණ style එක ✗”).

#### Beginner

**In simple words**

The library has a new book of sums, because the old one had a mistake. You go to the library every single time, so yours is right. But everyone else has the old one at home on the shelf, mistake and all!

**Like in real life**

A cook who only ever tastes the soup while it’s hot.

**සරලව කිව්වොත්**

පරණ ගණිත පොතේ වැරැද්දක් තිබ්බ නිසා library එකට අලුත් එකක් ඇවිත්. ඔයා හැම පාරම library එකට යන නිසා ඔයාගේ එක හරි. ඒත් අනිත් හැමෝගෙම ගෙදර රාක්කේ තියෙන්නේ වැරැද්දත් එක්කම පරණ එක!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Soup එක රස බලන්නේ රස්නෙට තියෙද්දි විතරක් නම්, ඒ උයන කෙනා.

#### Advanced

**How it works**

- **“Disable cache” shows you a first visit** (Chrome docs), so nobody has tested a second one. Over three visits, the server was asked three times. Without it, once (tried out).
- **No Cache-Control doesn’t mean no caching.** The browser guessed, because the file hadn’t changed for 100 days.
- **Your logs won’t show it:** a browser that doesn’t ask leaves no trace (general).

**Example**

_The same three visits_

```
style.css, with no Cache-Control,
last changed 100 days ago

cache off  3 visits, asked 3 times
cache on   3 visits, asked once
```

**මෙය වැඩ කරන හැටි**

- **“Disable cache” පෙන්නන්නේ පළවෙනි visit එක:** Chrome docs කියන්නේ එහෙමයි. ඉතින් දෙවෙනි එක කවුරුත් test කරලා නැහැ. Visits තුනකදී server එකෙන් තුන්පාරක් ඇහුවා. ඒක නැතුව, එක පාරයි (try කරලා බැලුවා).
- **Cache-Control නැහැ කියන්නේ cache වෙන්නේ නැහැ කියන එක නෙවෙයි:** file එක දවස් 100ක් වෙනස් වෙලා නැති නිසා browser එක අනුමාන කළා.
- **Logs වල පේන්නේ නැහැ:** නොඅහන browser එකක සලකුණක් ඉතුරු වෙන්නේ නැහැ (general).

**උදාහරණය**

_ඒ visits තුනම_

```
style.css, with no Cache-Control,
last changed 100 days ago

cache off  3 visits, asked 3 times
cache on   3 visits, asked once
```

_Words to know:_ Heuristic caching · _Message:_ The old styles

---

### 2. Test like a visitor · Visitor කෙනෙක් වගේ test කරන්න

**Watch:** Now the file’s name changes when it does (“style.8c1d.css”). Kai leaves the cache on, and opens the old version first, as a visitor would have. Then Kai opens the new one. The disk doesn’t have that name (“new name: MISS”), so it’s fetched (“the new style ✓”).

**බලන්න:** දැන් file එක වෙනස් වෙනකොට නමත් වෙනස් වෙනවා (“style.8c1d.css”). Kai cache එක on කරලාම, visitor කෙනෙක් වගේ මුලින්ම පරණ version එක අරිනවා. ඊට පස්සේ අලුත් එක. Disk එකේ ඒ නමින් එකක් නැහැ (“අලුත් නම: MISS”), ඉතින් ඒක ගේනවා (“අලුත් style එක ✓”).

#### Beginner

**In simple words**

Try it the way everyone else does. Put the old book on your shelf first, and then see which one you end up with. And if the new book has a new name on the cover, nobody will mix them up!

**Like in real life**

Trying your key from the outside, before you shut the door.

**සරලව කිව්වොත්**

අනිත් හැමෝම කරන විදිහටම කරලා බලන්න. මුලින්ම පරණ පොත රාක්කේ තියලා, අන්තිමට අතට එන්නේ මොකක්ද කියලා බලන්න. අලුත් පොතේ කවරේ අලුත් නමක් තියෙනවා නම්, කවුරුත් ඒ දෙක පටලවා ගන්නේ නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දොර වහන්න කලින්, එළියේ ඉඳන් යතුර දාලා බලන එක.

#### Advanced

**How it works**

- **Always send Cache-Control** (MDN): no-cache for the page, and a hash in the names of its files (HTTP Cache-Control, step 7).
- **Test twice:** once with the cache off, and once with the old version already in it.
- **The second time, use a link,** not a hard reload, which skips the very thing you’re testing (step 4).

**Example**

_A returning visitor’s test_

```
✓ open the old version
✓ deploy the new one
✓ open it again, from a link

✗ hard reload
✗ Disable cache
```

**මෙය වැඩ කරන හැටි**

- **හැම වෙලේම Cache-Control යවන්න:** ඒක MDN කියනවා. Page එකට no-cache, files වල නම් වලට hash එකක් (HTTP Cache-Control, step 7).
- **දෙපාරක් test කරන්න:** එක පාරක් cache එක off කරලා, තව පාරක් පරණ version එක ඒකේ තියෙද්දි.
- **දෙවෙනි පාර link එකකින් යන්න:** hard reload කරන්න එපා. ඒකෙන් මගහැරෙන්නේ test කරන්න හදන දේමයි (step 4).

**උදාහරණය**

_ආපහු එන visitor කෙනෙක්ගේ test එක_

```
✓ open the old version
✓ deploy the new one
✓ open it again, from a link

✗ hard reload
✗ Disable cache
```

_Words to know:_ Content hash · _Message:_ The new page, which uses the new name

---

## Parts of the scene

### Kai’s page (page)

|                   | English                                                                                                                                                               | සිංහල                                                                                                                                       |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Web page                                                                                                                                                              | Web page                                                                                                                                   |
| Simple summary    | Kai, doing homework at the desk.                                                                                                                                      | මේසේ ළඟ ඉඳන් homework කරන Kai.                                                                                                              |
| Like in real life | Like someone who needs a book, and looks in the nearest place first.                                                                                                  | පොතක් ඕනේ වුණාම, මුලින්ම ළඟම තැන බලන කෙනෙක් වගේ.                                                                                                 |
| What it does      | Asks for the files it needs; Can be paused, and brought back                                                                                                          | ඕනේ files ඉල්ලනවා; Pause කරලා, ආපහු ගේන්න පුළුවන්                                                                                                |
| Talks to          | Memory cache; Back/forward cache                                                                                                                                      | Memory cache; Back/forward cache                                                                                                           |
| Technical summary | The shop’s site, open in a tab. Each file it needs is looked for in the nearest cache first. It can be paused when Kai leaves, and brought back with the Back button. | Tab එකක ඇරලා තියෙන shop එකේ site එක. ඒකට ඕනේ හැම file එකක්ම මුලින්ම බලන්නේ ළඟම cache එකෙන්. Kai යනකොට pause කරලා, Back button එකෙන් ආපහු ගේන්න පුළුවන්. |
| How it works      | A request goes to the memory cache, then to the service worker if there is one, then to the disk cache, and only then to the network.                                 | Request එකක් මුලින්ම memory cache එකට යනවා. ඊට පස්සේ service worker කෙනෙක් ඉන්නවා නම් එතනට, ඊට පස්සේ disk cache එකට, අන්තිමටම network එකට.            |
| Responsibilities  | Ask for files; Check for changes after it’s been paused                                                                                                               | Files ඉල්ලන්න; Pause වෙලා ආපහු ආවම, වෙනස්කම් බලන්න                                                                                               |
| Inputs            | Files from the caches or the server                                                                                                                                   | Caches වලින් හෝ server එකෙන් එන files                                                                                                         |
| Outputs           | Requests                                                                                                                                                              | Requests                                                                                                                                   |
| Examples          | there in 2 ms ✓; basket: 0 ✗                                                                                                                                          | 2 ms න් ආවා ✓; basket: 0 ✗                                                                                                                  |
| Advantages        | Uses the caches without any code                                                                                                                                      | Code එකක් නැතුවම caches පාවිච්චි වෙනවා                                                                                                          |
| Limitations       | Isn’t told where a file came from, unless it looks                                                                                                                    | හොයලා බැලුවේ නැත්නම්, file එකක් ආවේ කොහෙන්ද කියලා දන්නේ නැහැ                                                                                      |
| Technologies      | Any modern browser                                                                                                                                                    |                                                                                                                                            |

### Memory cache (memory)

|                   | English                                                                                                                                     | සිංහල                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Kind              | Cache in memory                                                                                                                             | Memory එකේ cache එක                                                                                                    |
| Simple summary    | The desk. What you’re using now is lying open on it.                                                                                        | මේසේ. දැන් පාවිච්චි කරන දේවල් ඒක උඩ ඇරලා තියෙනවා.                                                                            |
| Like in real life | Like a desk that’s cleared when the homework’s done.                                                                                        | Homework ඉවර වුණාම අස් කරන මේසයක් වගේ.                                                                                    |
| What it does      | Keeps what this page has loaded; Forgets it soon after                                                                                      | මේ page එක load කරපු දේවල් තියාගන්නවා; ටිකකින් ඒවා අමතක කරනවා                                                                 |
| Talks to          | Kai’s page; Disk cache                                                                                                                      | Kai’s page; Disk cache                                                                                                 |
| Technical summary | Files that the page has already loaded, held in memory. It’s the fastest cache and the shortest-lived, and it doesn’t follow Cache-Control. | Page එක දැනටමත් load කරපු files, memory එකේ. වේගවත්ම cache එක, ඉක්මනටම නැති වෙන එකත් මේක. Cache-Control ගණන් ගන්නේ නැහැ.       |
| How it works      | When a page asks for something it has already loaded, the browser uses it again. The address and the kind of request both have to match.    | Page එකක් දැනටමත් load කරපු දෙයක් ආයෙත් ඉල්ලුවම, browser එක ඒකම ආයෙත් පාවිච්චි කරනවා. Address එකයි request වර්ගයයි දෙකම ගැළපෙන්න ඕනේ. |
| Responsibilities  | Answer repeats within a page                                                                                                                | එක page එකක් ඇතුළේ ආයෙත් ඉල්ලන දේවල් වලට උත්තර දෙන්න                                                                          |
| Inputs            | Files the page has loaded                                                                                                                   | Page එක load කරපු files                                                                                                 |
| Outputs           | The same file, at once                                                                                                                      | ඒ file එකම, එවෙලේම                                                                                                     |
| Examples          | logo: on the desk now; (memory cache)                                                                                                       | logo: දැන් මේසේ උඩ; (memory cache)                                                                                      |
| Advantages        | Answers in under a millisecond                                                                                                              | Millisecond එකකටත් අඩුවෙන් උත්තර                                                                                           |
| Limitations       | Soon gone, and can’t be controlled; Not defined in any standard                                                                             | ඉක්මනට නැති වෙනවා, පාලනය කරන්න බැහැ; කිසිම standard එකක විස්තර කරලා නැහැ                                                      |
| Technologies      | Built into every browser, each in its own way                                                                                               |                                                                                                                        |

### Disk cache (disk)

|                   | English                                                                                                                                                                    | සිංහල                                                                                                                                                        |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | The HTTP cache                                                                                                                                                             | HTTP cache එක                                                                                                                                               |
| Simple summary    | The bookshelf at home. Books stay on it until there’s no more room.                                                                                                        | ගෙදර පොත් රාක්කය. ඉඩ ඉවර වෙනකම් පොත් ඒකේ ඉන්නවා.                                                                                                                 |
| Like in real life | Like a bookshelf with a separate part for every school subject.                                                                                                            | ඉස්කෝලේ හැම විෂයකටම වෙනම තට්ටුවක් තියෙන පොත් රාක්කයක් වගේ.                                                                                                           |
| What it does      | Keeps files for next time; Throws some out when it’s full                                                                                                                  | ඊළඟ පාරට files තියාගන්නවා; පිරුණාම සමහර ඒවා අයින් කරනවා                                                                                                           |
| Talks to          | Memory cache; Shop server; News page                                                                                                                                       | Memory cache; Shop server; News page                                                                                                                        |
| Technical summary | The HTTP cache. It follows Cache-Control, survives closing the browser, and keeps each site’s copies apart.                                                                | HTTP cache එක. Cache-Control කියන විදිහට වැඩ කරනවා, browser එක වැහුවත් ඉන්නවා, හැම site එකකම copies වෙන වෙනම තියාගන්නවා.                                            |
| How it works      | It keeps each response on disk and finds it again by its address and by the site that asked. A fresh copy is used without asking the server. A stale one is checked first. | හැම response එකක්ම disk එකේ තියාගෙන, ඒකේ address එකෙනුයි ඉල්ලපු site එකෙනුයි ආයෙත් හොයාගන්නවා. Fresh copy එකක් server එකෙන් අහන්නේ නැතුව දෙනවා. Stale එකක් මුලින් අහලා බලනවා. |
| Responsibilities  | Follow Cache-Control; Keep each site’s copies apart                                                                                                                        | Cache-Control කියන දේ කරන්න; හැම site එකකම copies වෙන වෙනම තියන්න                                                                                               |
| Inputs            | Responses, with their headers                                                                                                                                              | Responses, ඒවායේ headers                                                                                                                                    |
| Outputs           | Fresh copies, or a request to the server                                                                                                                                   | Fresh copies, නැත්නම් server එකට request එකක්                                                                                                                  |
| Examples          | here it is: HIT; not for the news: MISS                                                                                                                                    | මෙන්න තියෙනවා: HIT; news එකට නැහැ: MISS                                                                                                                       |
| Advantages        | Lasts from one visit to the next; Needs only a header, and no code                                                                                                         | එක visit එකක ඉඳන් ඊළඟ එකට තියෙනවා; ඕනේ header එකක් විතරයි, code නැහැ                                                                                             |
| Limitations       | Can throw a copy out early; Guesses when there’s no Cache-Control                                                                                                          | Copy එකක් කලින්ම අයින් කරන්න පුළුවන්; Cache-Control නැති වුණාම අනුමාන කරනවා                                                                                             |
| Technologies      | The HTTP cache in every browser                                                                                                                                            |                                                                                                                                                             |

### Back/forward cache (bfcache)

|                   | English                                                                                                                                            | සිංහල                                                                                                                            |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Paused pages                                                                                                                                       | Pause කරපු pages                                                                                                                 |
| Simple summary    | The table where you leave your jigsaw, just as it is.                                                                                              | ඔයා jigsaw එක තියෙන විදිහටම තියලා යන මේසේ.                                                                                          |
| Like in real life | Like pressing pause on a film.                                                                                                                     | Film එකක් pause කරනවා වගේ.                                                                                                       |
| What it does      | Keeps a whole page, paused; Brings it back when you press Back                                                                                     | මුළු page එකම pause කරලා තියාගන්නවා; Back එබුවම ඒක ආපහු ගේනවා                                                                         |
| Talks to          | Kai’s page                                                                                                                                         | Kai’s page                                                                                                                      |
| Technical summary | Whole pages, paused in memory with their JavaScript, ready for the Back and Forward buttons. Also called the bfcache.                              | Back සහ Forward buttons වලට ලෑස්ති කරලා, JavaScript එක්කම memory එකේ pause කරපු සම්පූර්ණ pages. මේකට bfcache කියලත් කියනවා.               |
| How it works      | When Kai leaves, the browser freezes the page instead of throwing it away. Back wakes it up again, and a pageshow event says that it was restored. | Kai යනකොට, browser එක page එක විසි කරන්නේ නැතුව freeze කරනවා. Back එකෙන් ඒක ආයෙත් ඇහැරෙනවා, ආපහු ගෙනාවා කියලා pageshow event එකක් කියනවා. |
| Responsibilities  | Bring a page back exactly as it was                                                                                                                | Page එකක් තිබ්බ විදිහටම ආපහු ගේන්න                                                                                                     |
| Inputs            | A page that Kai has just left                                                                                                                      | Kai දැන්ම දාලා ගිය page එකක්                                                                                                       |
| Outputs           | The same page, still running                                                                                                                       | ඒ page එකම, තාම දුවනවා                                                                                                           |
| Examples          | paused, just as it was                                                                                                                             | තිබ්බ විදිහටම pause                                                                                                                 |
| Advantages        | Back is instant, and nothing is lost                                                                                                               | Back එවෙලේම, මුකුත් නැති වෙන්නේ නැහැ                                                                                                 |
| Limitations       | Can show something out of date; Some pages can’t be paused                                                                                         | පරණ වෙච්ච දෙයක් පෙන්නන්න පුළුවන්; සමහර pages pause කරන්න බැහැ                                                                           |
| Technologies      | Chrome (since version 96), Firefox, Safari                                                                                                         |                                                                                                                                 |

### Shop server (server)

|                   | English                                                                                                     | සිංහල                                                                                                |
| ----------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Kind              | Web server                                                                                                  | Web server                                                                                          |
| Simple summary    | The library. It’s a long walk, but it has every book.                                                       | Library එක. ගොඩක් දුරයි, ඒත් හැම පොතක්ම තියෙනවා.                                                          |
| Like in real life | Like a library on the other side of town.                                                                   | නගරේ අනිත් පැත්තේ තියෙන library එකක් වගේ.                                                                |
| What it does      | Has every file; Says how long you may keep it                                                               | හැම file එකක්ම තියෙනවා; කොච්චර කල් තියාගන්න පුළුවන්ද කියලා කියනවා                                              |
| Talks to          | Disk cache                                                                                                  | Disk cache                                                                                          |
| Technical summary | Where the files really come from. Its headers say how long a browser may keep them.                         | Files ඇත්තටම එන තැන. Browser එකකට ඒවා කොච්චර කල් තියාගන්න පුළුවන්ද කියලා මේකේ headers කියනවා.                 |
| How it works      | It answers what no cache could. Asked whether a copy is still right, it can say 304, and send nothing else. | කිසිම cache එකකට බැරි වුණ ඒවාට මේක උත්තර දෙනවා. Copy එකක් තාම හරිද කියලා ඇහුවම, වෙන මුකුත් නොඑවා 304 කියන්න පුළුවන්. |
| Responsibilities  | Serve the files; Send Cache-Control with each one                                                           | Files දෙන්න; හැම එකක් එක්කම Cache-Control යවන්න                                                         |
| Inputs            | Requests that missed every cache                                                                            | හැම cache එකකින්ම miss වුණ requests                                                                    |
| Outputs           | Files, or “no change”                                                                                       | Files, නැත්නම් “වෙනසක් නැහැ”                                                                           |
| Examples          | asked, just once; the page: no change                                                                       | එක පාරක් ඇහුවා; page: වෙනසක් නැහැ                                                                      |
| Advantages        | Always has the newest version                                                                               | හැම වෙලේම අලුත්ම version එක තියෙනවා                                                                    |
| Limitations       | Can’t see what’s in a browser’s caches, or change it                                                        | Browser එකක caches වල තියෙන දේ බලන්නවත් වෙනස් කරන්නවත් බැහැ                                               |
| Technologies      | Any web server, or a CDN                                                                                    |                                                                                                     |

### News page (news)

|                   | English                                                                                                         | සිංහල                                                                                                           |
| ----------------- | --------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Kind              | Another site’s page                                                                                             | වෙන site එකක page එකක්                                                                                          |
| Simple summary    | A different school subject, with a shelf of its own.                                                            | තමන්ගේම රාක්කයක් තියෙන, වෙන විෂයක්.                                                                                  |
| Like in real life | Like the other person in the flat, who has their own milk.                                                      | ගෙදර ඉන්න අනිත් කෙනා වගේ. ඒ කෙනාට තමන්ගේම කිරි තියෙනවා.                                                               |
| What it does      | Uses the same file as the shop; Fetches its own copy                                                            | Shop එකේ file එකම පාවිච්චි කරනවා; තමන්ගේම copy එකක් ගේනවා                                                           |
| Talks to          | Disk cache                                                                                                      | Disk cache                                                                                                     |
| Technical summary | A page from another site, in the same browser. It can use the same file as the shop, but not the shop’s copy.   | ඒ browser එකේම ඇරලා තියෙන, වෙන site එකක page එකක්. Shop එකේ file එකම පාවිච්චි කරන්න පුළුවන්, ඒත් shop එකේ copy එක නෙවෙයි. |
| How it works      | The disk cache’s key includes the site in the address bar, so the same address is a miss from a different site. | Disk cache එකේ key එකට address bar එකේ site එකත් අයිතියි, ඉතින් වෙන site එකකින් ඒ address එකම miss එකක්.                |
| Responsibilities  | Ask for its own files                                                                                           | තමන්ගේම files ඉල්ලන්න                                                                                             |
| Inputs            | Files from its own part of the disk cache                                                                       | Disk cache එකේ තමන්ගේ කොටසෙන් එන files                                                                           |
| Outputs           | Requests                                                                                                        | Requests                                                                                                       |
| Examples          | its own copy ✓                                                                                                  | තමන්ගේම copy එක ✓                                                                                               |
| Advantages        | Can’t find out which other sites Kai has visited                                                                | Kai ගිය අනිත් sites මොනවද කියලා හොයාගන්න බැහැ                                                                       |
| Limitations       | Downloads what the browser already has for another site                                                         | වෙන site එකකට දැනටමත් තියෙන දෙයක් ආයෙත් download කරනවා                                                             |
| Technologies      | Any modern browser                                                                                              |                                                                                                                |

## Words to know

| Term               | English                                                                                               | සිංහල                                                                                        |
| ------------------ | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Disk cache         | The browser’s HTTP cache. It keeps files on disk for the next visit, as long as their headers allow.  | Browser එකේ HTTP cache එක. Headers ඉඩ දෙන කල්, ඊළඟ visit එකට files disk එකේ තියාගන්නවා.        |
| Memory cache       | Files a page has just used, kept in memory so it can use them again at once.                          | Page එකක් දැන්ම පාවිච්චි කරපු files, එවෙලේම ආයෙත් ගන්න memory එකේ තියාගන්න එක.                        |
| Cache layers       | Several caches, asked one after another, from the nearest to the furthest.                            | ළඟම එකේ ඉඳන් දුරම එකට, එකින් එක අහගෙන යන caches කිහිපයක්.                                          |
| Hard reload        | A reload that asks for the page and its files again, instead of using copies.                         | Copies පාවිච්චි කරන්නේ නැතුව, page එකයි ඒකේ files ටිකයි ආයෙත් ඉල්ලන reload එකක්.                       |
| Revalidation       | Asking the server whether a copy is still right, before using it.                                     | Copy එකක් පාවිච්චි කරන්න කලින්, ඒක තාම හරිද කියලා server එකෙන් අහන එක.                                |
| Back/forward cache | Whole pages, paused in memory, so that Back and Forward are instant.                                  | Back සහ Forward එවෙලේම වෙන්න, memory එකේ pause කරලා තියෙන සම්පූර්ණ pages.                        |
| Cache partitioning | Keeping each site’s copies apart, so that sites can’t share or spy on them.                           | Sites වලට copies බෙදාගන්නවත් ඒවායින් ඔත්තු බලන්නවත් බැරි වෙන්න, හැම site එකකම copies වෙන වෙනම තියන එක. |
| Eviction           | Throwing a copy out of a cache to make room.                                                          | ඉඩ හදන්න, cache එකකින් copy එකක් අයින් කරන එක.                                                    |
| transferSize       | A number the browser gives for each file: how much was downloaded, or 0 if it came from a cache.      | Browser එක හැම file එකකටම දෙන ගාණක්: කොච්චර download වුණාද කියලා, cache එකකින් ආවා නම් 0.          |
| Stale copy         | A saved answer that may have changed on the server since.                                             | තියාගත්තට පස්සේ server එකේ වෙනස් වුණා වෙන්න පුළුවන් උත්තරයක්.                                          |
| Heuristic caching  | The browser’s own guess at how long to keep a file, when the server doesn’t say.                      | Server එක නොකියපුවම, file එකක් කොච්චර කල් තියාගන්නවද කියලා browser එක කරන අනුමානය.                   |
| Content hash       | A short code worked out from a file’s content and put in its name, so a changed file gets a new name. | File එකක content එකෙන් හදලා නමට දාන කෙටි code එකක්, ඉතින් වෙනස් වුණ file එකකට අලුත් නමක් ලැබෙනවා.     |

## Message captions

| Message         | English                                      | සිංහල                                        |
| --------------- | -------------------------------------------- | ------------------------------------------- |
| get-app         | Get the shop’s code                          | Shop එකේ code එක දෙන්න                       |
| get-app-hard    | Get the shop’s code, whatever’s in the cache | Cache එකේ මොනවා තිබ්බත්, shop එකේ code එක දෙන්න |
| get-logo        | Get the logo                                 | Logo එක දෙන්න                                |
| get-deals       | Get today’s deals                            | අද deals දෙන්න                               |
| get-deals-check | Has the page changed?                        | Page එක වෙනස් වෙලාද?                         |
| get-deals-hard  | Get the page, whatever’s in the cache        | Cache එකේ මොනවා තිබ්බත්, page එක දෙන්න          |
| get-kettle      | Get the Kettle’s page                        | Kettle එකේ page එක දෙන්න                     |
| get-lib         | Get the library file                         | Library file එක දෙන්න                        |
| get-css         | Get the styles                               | Styles දෙන්න                                 |
| get-css-hash    | Get the styles, by their new name            | Styles දෙන්න, අලුත් නමින්                        |
| get-basket      | What’s in the basket?                        | Basket එකේ මොනවද තියෙන්නේ?                    |
| post-basket     | Put the Mug in the basket                    | Mug එක basket එකට දාන්න                      |
| ok-app          | The shop’s code                              | Shop එකේ code එක                            |
| ok-logo         | The logo                                     | Logo එක                                     |
| ok-deals        | Today’s deals                                | අද deals                                    |
| ok-kettle       | The Kettle’s page                            | Kettle එකේ page එක                          |
| ok-lib          | The library file                             | Library file එක                             |
| ok-pic          | A picture                                    | Picture එකක්                                 |
| ok-basket       | One thing in the basket                      | Basket එකේ එකක් තියෙනවා                       |
| ok-css-new      | The new styles                               | අලුත් styles                                  |
| ok-css-old      | The old styles                               | පරණ styles                                  |
| ok-page-new     | The new page, which uses the new name        | අලුත් නම පාවිච්චි කරන, අලුත් page එක               |
| not-modified    | No, it hasn’t changed                        | නැහැ, වෙනස් වෙලා නැහැ                        |
| pause           | The whole page, paused                       | මුළු page එකම, pause කරලා                     |
| restore         | The whole page, just as it was               | මුළු page එකම, තිබ්බ විදිහටම                      |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge        | English                  | සිංහල                 |
| ------------ | ------------------------ | -------------------- |
| needs-app    | needs app.1a2b.js        | app.1a2b.js ඕනේ      |
| miss         | not here: MISS           | මෙතන නැහැ: MISS      |
| asked-once   | asked, just once         | එක පාරක් ඇහුවා         |
| kept         | kept on disk ✓           | disk එකේ තිබ්බා ✓      |
| hit          | here it is: HIT          | මෙන්න තියෙනවා: HIT     |
| two-ms       | there in 2 ms ✓          | 2 ms න් ආවා ✓         |
| three-logos  | one logo, three times    | එක logo එක තුන්පාරක්    |
| on-desk      | logo: on the desk now    | logo: දැන් මේසේ උඩ    |
| gone         | gone with the page       | page එකත් එක්ක ගියා     |
| first        | 1st: the logo, here      | 1: logo එක, මෙතන     |
| second       | 2nd: app.1a2b.js, here   | 2: app.1a2b.js, මෙතන |
| third        | 3rd: only the deals      | 3: deals විතරයි        |
| reload       | reload                   | reload               |
| no-change    | the page: no change      | page: වෙනසක් නැහැ     |
| files-here   | files: from here         | files: මෙතනින්         |
| hard-reload  | hard reload              | hard reload          |
| skipped      | skipped                  | මගහැරියා              |
| all-again    | all of it, again         | ඔක්කොම, ආයෙත්          |
| filter       | filter: red              | filter: රතු           |
| paused       | paused, just as it was   | තිබ්බ විදිහටම pause      |
| filter-still | filter: still red ✓      | filter: තාම රතු ✓     |
| not-asked    | not asked                | ඇහුවේ නැහැ            |
| lib-shop     | lib.js, for the shop     | lib.js, shop එකට     |
| not-news     | not for the news: MISS   | news එකට නැහැ: MISS  |
| asked-again  | asked again              | ආයෙත් ඇහුවා            |
| own-copy     | its own copy ✓           | තමන්ගේම copy එක ✓     |
| no-room      | no more room ✗           | තව ඉඩ නැහැ ✗         |
| thrown-out   | app.1a2b.js: thrown out  | app.1a2b.js: අයින් කළා |
| app-miss     | app.1a2b.js: MISS        | app.1a2b.js: MISS    |
| slower       | slower, but it works ✓   | හෙමින්, ඒත් වැඩ ✓       |
| devtools     | DevTools: open           | DevTools ඇරියා        |
| in-memory    | (memory cache)           | (memory cache)       |
| in-disk      | (disk cache)             | (disk cache)         |
| size         | a size, such as 20 kB    | size එකක්: 20 kB      |
| basket-empty | basket: 0                | basket: 0            |
| basket-one   | basket: 1                | basket: 1            |
| basket-wrong | basket: 0 ✗              | basket: 0 ✗          |
| basket-right | basket: 1 ✓              | basket: 1 ✓          |
| check        | I was paused: check!     | pause වෙලා: බලමු!     |
| css-fixed    | style.css, fixed         | style.css, හැදුවා     |
| switched-off | switched off             | off කරලා             |
| looks-right  | cache off: looks right ✓ | cache off: හරි ✓      |
| old-hit      | old style.css: HIT       | පරණ style.css: HIT   |
| old-style    | the old style ✗          | පරණ style එක ✗       |
| css-hash     | style.8c1d.css           | style.8c1d.css       |
| new-name     | new name: MISS           | අලුත් නම: MISS         |
| new-style    | the new style ✓          | අලුත් style එක ✓       |
