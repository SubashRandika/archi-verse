# ETag module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/etag/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [etag.md](etag.md).

---

## Main path

## A label for each version · හැම version එකකටම label එකක්

### 1. A sticker on every version · හැම version එකකටම sticker එකක්

**Watch:** Kai opens the Kettle’s page. The request goes through the browser cache and the CDN to the Shop server, which reads the row (“Kettle · version 7”). The server labels its answer (“ETag: "v7" · strong”), and the browser cache keeps the copy with its label (“kept, labelled "v7"”). A weak label would carry a W/ (“W/ = same meaning only”). The CDN passes the request on; step 5 shows its side.

**බලන්න:** Kai Kettle එකේ page එක අරිනවා. Request එක browser cache එකයි CDN එකයි හරහා Shop server එකට යනවා, server එක row එක කියවනවා (“Kettle · version 7”). Server එක තමන්ගේ උත්තරයට label එකක් දානවා (“ETag: "v7" · strong”), browser cache එක copy එක label එකත් එක්කම තියාගන්නවා (“"v7" එක්ක තියාගත්තා”). Weak label එකක නම් W/ එකක් තියෙනවා (“W/ = තේරුම විතරයි සමාන”). CDN එක request එක ඉස්සරහට යවනවා විතරයි; ඒකේ පැත්ත step 5 එකේ පෙන්නනවා.

#### Beginner

**In simple words**

The teacher hangs drawings on the classroom wall, and every drawing has a little sticker with a number. When she draws a picture again, it gets a new sticker. You take a photo of drawing number 7, and you remember the number. Sometimes the teacher uses a special sticker with a “W” on it. It means “this looks the same, even if I traced it again”.

**Like in real life**

The version number on a printed timetable: “Edition 7”.

**සරලව කිව්වොත්**

ටීචර් පන්තියේ බිත්තියේ චිත්‍ර එල්ලනවා, හැම චිත්‍රයකටම අංකයක් තියෙන පොඩි sticker එකක් තියෙනවා. ටීචර් චිත්‍රයක් ආයෙත් අඳිනකොට ඒකට අලුත් sticker එකක් ලැබෙනවා. ඔයා චිත්‍රය අංක 7 ගේ photo එකක් අරන් අංකය මතක තියාගන්නවා. සමහර වෙලාවට ටීචර් “W” එකක් තියෙන විශේෂ sticker එකක් දානවා. ඒකේ තේරුම “මම ආයෙත් trace කළත් මේක එහෙමමයි වගේ පේන්නේ”.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Print කරපු timetable එකක version අංකය: “Edition 7”.

#### Advanced

**How it works**

- **An opaque label:** the server picks a quoted string. Clients store it and send it back, and never read anything into it (RFC 9110 §8.8.3).
- **Strong, the default:** it changes whenever the bytes of a 200 body would change (§8.8.1).
- **Weak, W/"v7":** it may stay the same for changes the server counts as equivalent. A server MUST mark a label W/ if it isn’t strong (§8.8.3).
- **Two ways to compare:** strong comparison needs two strong labels with the same text, weak comparison only the same text (§8.8.3.2). Cache checks use weak, edits use strong (steps 2 and 7).
- **Recap:** HTTP Protocol introduced ETag, and HTTP Cache-Control (step 3) showed the check. This module goes into the details.

**Example**

_Strong and weak comparison_

```
"v7"   vs "v7"     strong ✓ weak ✓
W/"v7" vs "v7"     strong ✗ weak ✓
W/"v7" vs W/"v7"   strong ✗ weak ✓
W/"v7" vs W/"v8"   strong ✗ weak ✗
```

**මෙය වැඩ කරන හැටි**

- **ඇතුළත නොපේන label එකක්:** server එක quotes ඇතුළේ string එකක් තෝරනවා. Clients ඒක තියාගෙන ආපහු යවනවා, ඒකේ තේරුමක් හොයන්නේ නැහැ (RFC 9110 §8.8.3).
- **Strong, default එක:** 200 body එකක bytes වෙනස් වෙන හැම වෙලාවකම වෙනස් වෙනවා (§8.8.1).
- **Weak, W/"v7":** server එක සමාන කියලා ගණන් ගන්න වෙනස්කම් වලදී එහෙමම තියෙන්න පුළුවන්. Label එකක් strong නැත්නම් server එක ඒකට W/ දාන්නම ඕනේ (MUST, §8.8.3).
- **සසඳන ක්‍රම දෙකක්:** strong comparison එකට එකම text එක තියෙන strong labels දෙකක් ඕනේ, weak comparison එකට එකම text එක විතරක් ඇති (§8.8.3.2). Cache checks weak පාවිච්චි කරනවා, edits strong (steps 2 සහ 7).
- **සාරාංශය:** HTTP Protocol එකේ ETag හඳුන්වලා දුන්නා, HTTP Cache-Control එකේ (step 3) check එක පෙන්නුවා. මේ module එක විස්තර වලට යනවා.

**උදාහරණය**

_Strong සහ weak comparison_

```
"v7"   vs "v7"     strong ✓ weak ✓
W/"v7" vs "v7"     strong ✗ weak ✓
W/"v7" vs W/"v7"   strong ✗ weak ✓
W/"v7" vs W/"v8"   strong ✗ weak ✗
```

_Words to know:_ Entity tag (ETag), Strong validator, Weak validator · _Message:_ The Kettle, labelled "v7"

---

### 2. Still the same? · තාම එකමද?

**Watch:** Ten minutes later the copy is stale (“10 min later · stale”). The browser cache asks with its label (“If-None-Match: "v7"”). The server compares (“"v7" matches → 304”), and only headers come back (“304 · no body · fresh”). Then the price changes (“price changed → v8”). At the next check the labels differ (“"v7" ≠ "v8" → 200”), and the whole new copy comes back (“new copy, "v8"”).

**බලන්න:** විනාඩි දහයකට පස්සේ copy එක stale (“විනාඩි 10 පස්සේ · stale”). Browser cache එක තමන්ගේ label එක එක්ක අහනවා (“If-None-Match: "v7"”). Server එක සසඳනවා (“"v7" ගැළපෙනවා → 304”), ආපහු එන්නේ headers විතරයි (“304 · body නැහැ · fresh”). ඊට පස්සේ මිල වෙනස් වෙනවා (“මිල වෙනස් → v8”). ඊළඟ check එකේදී labels වෙනස් (“"v7" ≠ "v8" → 200”), මුළු අලුත් copy එකම ආපහු එනවා (“අලුත් copy එක, "v8"”).

#### Beginner

**In simple words**

The next day you show the teacher your photo: “Is drawing 7 still the newest?” She looks at the wall: still sticker 7. “Yes, keep your photo!” That’s a very short answer. A week later she has drawn it again, with sticker 8. So you take a new photo.

**Like in real life**

Asking the bus driver “Is this still the 7 o’clock timetable?” instead of picking up a new one.

**සරලව කිව්වොත්**

පහුවදා ඔයා ටීචර්ට photo එක පෙන්නනවා: “චිත්‍රය 7 තාම අලුත්ම එකද?” ටීචර් බිත්තිය දිහා බලනවා: තාම sticker 7. “ඔව්, photo එක තියාගන්න!” ඒක හරිම කෙටි උත්තරයක්. සතියකට පස්සේ ටීචර් ඒක ආයෙත් ඇඳලා, sticker 8 දාලා. ඉතින් ඔයා අලුත් photo එකක් ගන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් timetable එකක් ගන්නේ නැතුව bus driver ගෙන් “මේ තාම 7 ට යන timetable එකද?” කියලා අහන එක.

#### Advanced

**How it works**

- **If-None-Match with "v7":** asks “send it only if it isn’t v7”. If it is, the server MUST answer 304 Not Modified for a GET (RFC 9110 §13.1.2), with headers only (§15.4.5).
- **No match:** a normal 200, with the new body and the new label.
- **What a 304 carries:** the ETag, Cache-Control, Date and Vary the 200 would have had (§15.4.5). The cache updates its stored headers with them (RFC 9111 §4.3.4).
- **Weak labels work here:** If-None-Match uses weak comparison, so W/"v7" still gets a 304 (§13.1.2).
- **Last-Modified and If-Modified-Since:** the same check with a date, to the second. When a request carries both, the server MUST ignore the date (§13.1.3). Chromium sends both if it stored both (tried out).

**Example**

_A check that matches_

```http
GET /api/products/42 HTTP/1.1
If-None-Match: "v7"

HTTP/1.1 304 Not Modified
ETag: "v7"
Cache-Control: max-age=600
```

**මෙය වැඩ කරන හැටි**

- **"v7" එක්ක If-None-Match:** අහන්නේ “v7 නෙවෙයි නම් විතරක් එවන්න” කියලා. ඒක v7 නම්, GET එකකට server එක 304 Not Modified දෙන්නම ඕනේ (MUST, RFC 9110 §13.1.2), headers විතරයි (§15.4.5).
- **ගැළපෙන්නේ නැත්නම්:** අලුත් body එකයි අලුත් label එකයි එක්ක සාමාන්‍ය 200 එකක්.
- **304 එකක යන දේ:** 200 එකේ තියෙන්න තිබ්බ ETag, Cache-Control, Date සහ Vary (§15.4.5). Cache එක ඒවයින් තමන් තියාගත්ත headers update කරනවා (RFC 9111 §4.3.4).
- **මෙතනට weak labels හරි:** If-None-Match weak comparison පාවිච්චි කරනවා, ඉතින් W/"v7" එකටත් 304 එකක් ලැබෙනවා (§13.1.2).
- **Last-Modified සහ If-Modified-Since:** දිනයක් එක්ක එකම check එක, තත්පරයට. Request එකක දෙකම තියෙනවා නම් server එක දිනය අමතක කරන්නම ඕනේ (MUST, §13.1.3). Chromium දෙකම තියාගෙන නම් දෙකම යවනවා (try කරලා බැලුවා).

**උදාහරණය**

_ගැළපෙන check එකක්_

```http
GET /api/products/42 HTTP/1.1
If-None-Match: "v7"

HTTP/1.1 304 Not Modified
ETag: "v7"
Cache-Control: max-age=600
```

_Words to know:_ Conditional request, 304 Not Modified, Last-Modified · _Message:_ Send it only if it isn’t "v7"

---

### 3. Making the label · Label එක හදන එක

**Watch:** The Shop server can make its label in different ways. From the database (“version column: 8”, “from DB: "v8"”). From the answer itself (“or hash of body: "3f9a"”). Or, for plain files, from the file’s time and size (“or file time + size”).

**බලන්න:** Shop server එකට තමන්ගේ label එක විවිධ විදිහට හදන්න පුළුවන්. Database එකෙන් (“version column: 8”, “DB එකෙන්: "v8"”). උත්තරයෙන්ම (“හෝ body hash: "3f9a"”). නැත්නම් සාමාන්‍ය files වලට, file එකේ time එකයි size එකයි වලින් (“හෝ file time + size”).

#### Beginner

**In simple words**

How does the teacher pick the number? She can count: drawing 7, drawing 8. Or she can look at the drawing very closely and write a code that only that exact drawing gets. Or she can write when she finished it and how big it is. The important thing: the same drawing always gets the same sticker, and a changed drawing always gets a new one.

**Like in real life**

A book’s edition number, or its ISBN.

**සරලව කිව්වොත්**

ටීචර් අංකය තෝරන්නේ කොහොමද? එයාට ගණන් කරන්න පුළුවන්: චිත්‍රය 7, චිත්‍රය 8. නැත්නම් චිත්‍රය හොඳට බලලා ඒ චිත්‍රයට විතරක් ලැබෙන code එකක් ලියන්න පුළුවන්. නැත්නම් ඒක ඉවර කළේ කවදාද, ඒක කොච්චර ලොකුද කියලා ලියන්න පුළුවන්. වැදගත්ම දේ: එකම චිත්‍රයට හැමවෙලේම එකම sticker එක, වෙනස් වුණු චිත්‍රයකට හැමවෙලේම අලුත් එකක්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පොතක edition අංකය, නැත්නම් ඒකේ ISBN එක.

#### Advanced

**How it works**

- **The server decides how:** a revision number, a hash of the content, file attributes, or a fine-grained timestamp (RFC 9110 §8.8.3.1).
- **A version column:** cheap, and the server can answer 304 without building the body (general).
- **A hash of the body:** always right, but the body has to be built first, so it saves bandwidth, not server work. The etag npm package makes strong labels from strings and weak ones from file stats (its README). Next.js makes ETags for every page by default (generateEtags).
- **File time and size:** what Apache (FileETag MTime Size, its default) and nginx use for files on disk. Cheap, but two copies of a file can get different labels (scenario “Two servers, two labels”).
- **The rule:** the same content gets the same label, changed content a new one. A label that changes too often wastes downloads. One that doesn’t change shows old data (general).

**Example**

_Three ways to make a label_

```
// version column
etag = `"v${row.version}"`  // "v8"
// hash of the body
etag = `"${sha1(body)}"`    // "3f9a…"
// Apache, a file on disk
ETag: "5f2-a1"   (size-time)
```

**මෙය වැඩ කරන හැටි**

- **කොහොමද කියලා තීරණය කරන්නේ server එක:** revision අංකයක්, content එකේ hash එකක්, file attributes, නැත්නම් හරියටම මනින timestamp එකක් (RFC 9110 §8.8.3.1).
- **Version column එකක්:** ලාභයි, body එක හදන්නේ නැතුවම server එකට 304 දෙන්න පුළුවන් (general).
- **Body එකේ hash එකක්:** හැමවෙලේම හරි, ඒත් body එක මුලින් හදන්න ඕනේ, ඉතින් ඉතුරු වෙන්නේ bandwidth, server එකේ වැඩ නෙවෙයි. etag npm package එක strings වලින් strong labels, file stats වලින් weak labels හදනවා (ඒකේ README). Next.js default විදිහට හැම page එකකටම ETags හදනවා (generateEtags).
- **File time එකයි size එකයි:** Apache (FileETag MTime Size, ඒකේ default) සහ nginx disk එකේ files වලට පාවිච්චි කරන්නේ මේක. ලාභයි, ඒත් file එකක copies දෙකකට වෙනස් labels ලැබෙන්න පුළුවන් (scenario “Servers දෙකක්, labels දෙකක්”).
- **නීතිය:** එකම content එකට එකම label එක, වෙනස් වුණු content එකට අලුත් එකක්. ඕනවට වඩා වෙනස් වෙන label එකක් downloads නාස්ති කරනවා. වෙනස් නොවෙන එකක් පරණ data පෙන්නනවා (general).

**උදාහරණය**

_Label එකක් හදන ක්‍රම තුනක්_

```
// version column
etag = `"v${row.version}"`  // "v8"
// hash of the body
etag = `"${sha1(body)}"`    // "3f9a…"
// Apache, a file on disk
ETag: "5f2-a1"   (size-time)
```

_Words to know:_ Hash, Version column · _Message:_ What version is product 42?

---

## Labels on the way · අතරමගදී labels

### 4. Compressed copies · Compress කරපු copies

**Watch:** Kai’s browser accepts compressed answers (“accepts br, gzip”). The server sends brotli bytes, which differ from the plain ones, so they get their own label (“br body: "v8-br"”). A browser that asks for plain text gets the other one (“plain body: "v8"”). The browser cache knows to keep the two apart (“Vary: Accept-Encoding”). Some servers mark the label weak instead (“gzip by nginx: W/"v8"”).

**බලන්න:** Kai ගේ browser එක compress කරපු උත්තර බාරගන්නවා (“br, gzip බාරගන්නවා”). Server එක brotli bytes යවනවා, ඒවා plain bytes වලින් වෙනස්, ඉතින් ඒවට වෙනම label එකක් (“br body: "v8-br"”). Plain text ඉල්ලන browser එකකට අනිත් එක ලැබෙනවා (“plain body: "v8"”). Browser cache එක දෙක වෙන් කරලා තියන්න දන්නවා (“Vary: Accept-Encoding”). සමහර servers ඒ වෙනුවට label එක weak කරනවා (“nginx gzip: W/"v8"”).

#### Beginner

**In simple words**

The teacher makes a tiny folded copy of drawing 8 for your pocket. It’s the same picture, but folded, so it isn’t exactly the same paper. She gives it its own sticker, “8-folded”. Or she uses a “W” sticker that means “same picture”.

**Like in real life**

The same film on a DVD and as a download. Same film, different files.

**සරලව කිව්වොත්**

ටීචර් ඔයාගේ සාක්කුවට චිත්‍රය 8 ගේ පොඩියට නවපු copy එකක් හදනවා. ඒ එකම පින්තූරය, ඒත් නවලා, ඉතින් හරියටම එකම කඩදාසිය නෙවෙයි. ටීචර් ඒකට වෙනම sticker එකක් දෙනවා, “8-නවපු”. නැත්නම් “එකම පින්තූරය” කියන “W” sticker එකක් දානවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

DVD එකකයි download එකකයි තියෙන එකම film එක. එකම film එක, වෙනස් files.

#### Advanced

**How it works**

- **A strong label means exact bytes:** compressed bytes differ, so each encoding needs its own strong label (RFC 9110 §8.8.1, and the example in §8.8.3.3 with "123-a" and "123-b").
- **Or call it weak:** a label shared by the gzip and the plain copy is weak by definition (§8.8.1). nginx changes strong labels to weak when it changes a response, for example with gzip (nginx 1.7.3).
- **The Vary header:** Vary: Accept-Encoding tells caches to keep the copies apart (HTTP Cache-Control, step 4).
- **Weak breaks edits:** If-Match uses strong comparison, so a weak label never matches and every edit gets 412 (§13.1.1). Compressing a response can break safe saves without anyone noticing (general).

**Example**

_A label for the brotli copy_

```http
GET /api/products/42 HTTP/1.1
Accept-Encoding: br, gzip

HTTP/1.1 200 OK
Content-Encoding: br
ETag: "v8-br"
Vary: Accept-Encoding
```

**මෙය වැඩ කරන හැටි**

- **Strong label එකක් කියන්නේ හරියටම එකම bytes:** compress කරපු bytes වෙනස්, ඉතින් හැම encoding එකකටම වෙනම strong label එකක් ඕනේ (RFC 9110 §8.8.1, සහ "123-a", "123-b" තියෙන §8.8.3.3 උදාහරණය).
- **නැත්නම් weak කියන්න:** gzip copy එකටයි plain copy එකටයි share කරන label එකක් අර්ථ දැක්වීම අනුවම weak (§8.8.1). nginx response එකක් වෙනස් කරනකොට strong labels weak කරනවා, උදාහරණයක් විදිහට gzip එක්ක (nginx 1.7.3).
- **Vary header එක:** Vary: Accept-Encoding caches වලට copies වෙන් කරලා තියන්න කියනවා (HTTP Cache-Control, step 4).
- **Weak නිසා edits කැඩෙනවා:** If-Match strong comparison පාවිච්චි කරනවා, ඉතින් weak label එකක් කවදාවත් ගැළපෙන්නේ නැහැ, හැම edit එකකටම 412 (§13.1.1). Response එකක් compress කරන එකෙන් කාටවත් නොදැනීම ආරක්ෂිත saves කැඩෙන්න පුළුවන් (general).

**උදාහරණය**

_Brotli copy එකට label එකක්_

```http
GET /api/products/42 HTTP/1.1
Accept-Encoding: br, gzip

HTTP/1.1 200 OK
Content-Encoding: br
ETag: "v8-br"
Vary: Accept-Encoding
```

_Words to know:_ Content coding, Vary · _Message:_ Brotli bytes, labelled "v8-br"

---

### 5. The CDN checks too · CDN එකත් check කරනවා

**Watch:** The shop now lets the CDN keep product 42 too (“CDN may keep: s-maxage”). Mia opens the page (“asks for product 42”). The CDN’s copy is stale, so it asks the server with its label (“stale · asks with "v8"”, “"v8" matches → 304”). It gives Mia the whole copy (“fresh again → Mia: 200”, “200 from the CDN”). Then Kai’s browser cache checks its own copy (“If-None-Match: "v8"”), and the CDN answers that itself (“answers 304 itself”).

**බලන්න:** දැන් shop එක CDN එකටත් product 42 තියාගන්න දෙනවා (“CDN තියාගන්න: s-maxage”). Mia page එක අරිනවා (“product 42 ඉල්ලනවා”). CDN එකේ copy එක stale, ඉතින් ඒක තමන්ගේ label එක එක්ක server එකෙන් අහනවා (“stale · "v8" එක්ක අහනවා”, “"v8" ගැළපෙනවා → 304”). ඒක Mia ට මුළු copy එකම දෙනවා (“ආයෙත් fresh → Mia: 200”, “CDN එකෙන් 200”). ඊට පස්සේ Kai ගේ browser cache එක තමන්ගේ copy එක check කරනවා (“If-None-Match: "v8"”), CDN එක ඒකට තනියම උත්තර දෙනවා (“තනියම 304 දෙනවා”).

#### Beginner

**In simple words**

Now there’s a helper with a big photo album in the hallway. When Mia wants drawing 8, the helper first asks the teacher “Is 8 still the newest?”, then shows Mia the whole photo. When you ask the helper about your own photo, he can say “Yes, 8 is still the newest” himself, without walking to the classroom.

**Like in real life**

A library that checks with the publisher for a new edition, so you only have to ask the library.

**සරලව කිව්වොත්**

දැන් hallway එකේ ලොකු photo album එකක් එක්ක උදව්කාරයෙක් ඉන්නවා. Mia ට චිත්‍රය 8 ඕනේ වුණාම, උදව්කාරයා මුලින්ම ටීචර්ගෙන් අහනවා “8 තාම අලුත්ම එකද?”, ඊට පස්සේ Mia ට මුළු photo එකම පෙන්නනවා. ඔයා ඔයාගේම photo එක ගැන උදව්කාරයාගෙන් ඇහුවොත්, පන්තිය ගාවට ඇවිදගෙන නොගිහින් එයාටම කියන්න පුළුවන් “ඔව්, 8 තාම අලුත්ම එක”.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් edition එකක් තියෙනවද කියලා publisher ගෙන් අහලා බලන library එකක්. ඔයාට අහන්න තියෙන්නේ library එකෙන් විතරයි.

#### Advanced

**How it works**

- **Shared caches check too:** with a stale copy, the CDN sends its own If-None-Match to the server (RFC 9111 §4.3.1). nginx’s proxy cache does this since 1.7.3.
- **A cache answers checks itself:** with a fresh copy, it compares the browser’s If-None-Match with its own label and can answer 304 (RFC 9111 §4.3.2).
- **If-Match isn’t for caches:** a cache passes it on to the origin server (§4.3.2).
- **One label for everyone:** the CDN passes the server’s label on unchanged, so every server behind it must make the same label for the same content (scenario “Two servers, two labels”).

**Example**

_Two checks, one CDN_

```
Mia → CDN    GET
CDN → shop   If-None-Match: "v8"
shop → CDN   304
CDN → Mia    200 + body
Kai → CDN    If-None-Match: "v8"
CDN → Kai    304, no trip
```

**මෙය වැඩ කරන හැටි**

- **Shared caches ත් check කරනවා:** stale copy එකක් තියෙනකොට CDN එක server එකට තමන්ගේම If-None-Match එකක් යවනවා (RFC 9111 §4.3.1). nginx ගේ proxy cache එක 1.7.3 ඉඳන් මේක කරනවා.
- **Cache එකක් checks වලට තනියම උත්තර දෙනවා:** fresh copy එකක් තියෙනකොට ඒක browser එකේ If-None-Match එක තමන්ගේ label එකත් එක්ක සසඳලා 304 දෙන්න පුළුවන් (RFC 9111 §4.3.2).
- **If-Match caches වලට නෙවෙයි:** cache එකක් ඒක origin server එකට යවනවා (§4.3.2).
- **හැමෝටම එක label එකක්:** CDN එක server එකේ label එක වෙනස් නොකර ඉස්සරහට දෙනවා, ඉතින් ඒකට පිටිපස්සේ ඉන්න හැම server එකක්ම එකම content එකට එකම label එක හදන්න ඕනේ (scenario “Servers දෙකක්, labels දෙකක්”).

**උදාහරණය**

_Checks දෙකක්, එක CDN එකක්_

```
Mia → CDN    GET
CDN → shop   If-None-Match: "v8"
shop → CDN   304
CDN → Mia    200 + body
Kai → CDN    If-None-Match: "v8"
CDN → Kai    304, no trip
```

_Words to know:_ Shared cache, Revalidation · _Message:_ 304: still "v8", no body

---

### 6. What the front end sees · Front end එකට පේන දේ

**Watch:** Kai’s code calls fetch(). The browser cache’s copy is stale, so it checks and gets a 304 (“304 on the wire”), but the code sees an ordinary answer (“fetch() saw 200 + body”). When the code sends If-None-Match itself, it sees the real thing (“own If-None-Match → 304”). From another origin the label is hidden (“cross-origin: etag null”) until the server allows it (“Expose-Headers: ETag”, “etag: "v8" ✓”).

**බලන්න:** Kai ගේ code එක fetch() call කරනවා. Browser cache එකේ copy එක stale, ඉතින් ඒක check කරලා 304 එකක් ගන්නවා (“wire එකේ 304”), ඒත් code එකට පේන්නේ සාමාන්‍ය උත්තරයක් (“fetch() දැක්කේ 200+body”). Code එකම If-None-Match යැව්වොත් ඇත්ත දේ පේනවා (“තමන්ම If-None-Match→304”). වෙනත් origin එකකින් label එක හැංගිලා (“cross-origin: etag null”), server එක ඉඩ දෙනකම් (“Expose-Headers: ETag”, “etag: "v8" ✓”).

#### Beginner

**In simple words**

When your mum checks the photo for you and the teacher says “still the same”, your mum just hands you the photo. You never hear about the check. If you want to hear the teacher’s answer yourself, you have to ask her yourself. And the teacher at another school only tells you the sticker number if she says that’s allowed.

**Like in real life**

A parent who renews your library book online. You just see the book stay on your shelf.

**සරලව කිව්වොත්**

ඔයාගේ අම්මා ඔයා වෙනුවෙන් photo එක check කරලා ටීචර් “තාම එකමයි” කිව්වොත්, අම්මා ඔයාට photo එක දෙනවා විතරයි. Check එක ගැන ඔයාට කවදාවත් අහන්න ලැබෙන්නේ නැහැ. ටීචර්ගේ උත්තරය ඔයාටම ඇහෙන්න ඕනේ නම්, ඔයාම අහන්න ඕනේ. තව, වෙන ඉස්කෝලෙක ටීචර් sticker අංකය කියන්නේ එයා ඒකට ඉඩ තියෙනවා කිව්වොත් විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ library පොත online renew කරන දෙමව්පියෙක්. ඔයාට පේන්නේ පොත තාම ඔයාගේ shelf එකේ තියෙන එක විතරයි.

#### Advanced

**How it works**

- **The browser hides its own 304:** when it checks a stale copy, fetch() gets the stored body with status 200 (Fetch Standard, HTTP-cache fetch; tried out).
- **Send If-None-Match yourself:** the request switches to no-store, so the code sees the real 304, with an empty body. It must keep its own copy (Fetch Standard; tried out).
- **Cross-origin, ETag is hidden:** unless the server sends Access-Control-Expose-Headers: ETag. Last-Modified is readable without it (MDN; tried out).
- **Your own If-None-Match or If-Match, cross-origin:** it triggers a preflight, and the server must list it in Access-Control-Allow-Headers (tried out).
- **Data libraries:** SWR and TanStack Query refetch with plain fetch(), so the browser turns a refetch of a stale copy into a check (general; the fetch() part tried out).

**Example**

_What the code sees_

```
const r = await fetch(url);
r.status  // 200, even after
          // a 304 on the wire
const r2 = await fetch(url, {
  headers: { "If-None-Match": tag },
});
r2.status // 304, empty body
```

**මෙය වැඩ කරන හැටි**

- **Browser එක තමන්ගේම 304 එක හංගනවා:** stale copy එකක් check කරනකොට fetch() ට ලැබෙන්නේ තියාගත්ත body එක status 200 එක්ක (Fetch Standard, HTTP-cache fetch; try කරලා බැලුවා).
- **If-None-Match ඔයාම යවන්න:** එතකොට request එක no-store වෙනවා. Code එකට ඇත්ත 304 එක හිස් body එකක් එක්ක පේනවා, ඉතින් ඒක තමන්ගේම copy එකක් තියාගන්න ඕනේ (Fetch Standard; try කරලා බැලුවා).
- **Cross-origin, ETag හැංගිලා:** server එක Access-Control-Expose-Headers: ETag යවනකම්. Last-Modified ඒක නැතුවත් කියවන්න පුළුවන් (MDN; try කරලා බැලුවා).
- **ඔයාගේම If-None-Match හෝ If-Match, cross-origin:** ඒකෙන් preflight එකක් පටන් ගන්නවා, server එක ඒක Access-Control-Allow-Headers එකේ list කරන්න ඕනේ (try කරලා බැලුවා).
- **Data libraries:** SWR සහ TanStack Query සාමාන්‍ය fetch() එකකින් refetch කරනවා, ඉතින් stale copy එකක refetch එකක් browser එක check එකක් බවට හරවනවා (general; fetch() කොටස try කරලා බැලුවා).

**උදාහරණය**

_Code එකට පේන දේ_

```
const r = await fetch(url);
r.status  // 200, even after
          // a 304 on the wire
const r2 = await fetch(url, {
  headers: { "If-None-Match": tag },
});
r2.status // 304, empty body
```

_Words to know:_ Exposed header, Cache mode · _Message:_ The answer, ETag exposed

---

## Writing safely · ආරක්ෂිතව ලියන එක

### 7. Two editors · Editors දෙන්නෙක්

**Watch:** Kai and Mia both open the Kettle’s edit form (“editing Kettle, "v8"”). Kai saves the price with his label (“PUT · If-Match: "v8"”). It matches (“"v8" matches → saved”, “price 3500 · version 9”). Then Mia saves her new name with the same old label. Now it doesn’t match (“"v8" ≠ "v9" → 412”), and her save is stopped (“412: changed by someone”).

**බලන්න:** Kai යි Mia යි දෙන්නම Kettle එකේ edit form එක අරිනවා (“Kettle edit කරනවා, "v8"”). Kai තමන්ගේ label එක එක්ක මිල save කරනවා (“PUT · If-Match: "v8"”). ඒක ගැළපෙනවා (“"v8" ගැළපෙනවා → save”, “මිල 3500 · version 9”). ඊට පස්සේ Mia එකම පරණ label එක එක්ක එයාගේ අලුත් නම save කරනවා. දැන් ඒක ගැළපෙන්නේ නැහැ (“"v8" ≠ "v9" → 412”), එයාගේ save එක නවත්තනවා (“412: කවුරුහරි වෙනස් කළා”).

#### Beginner

**In simple words**

You and your friend both want to colour drawing 8. You say “I’m colouring number 8”, finish first, and the teacher puts on sticker 9. Then your friend says “I’m colouring number 8”. The teacher says “Stop! That’s not number 8 any more. Look at the new one first.” Nobody’s colouring gets lost.

**Like in real life**

Two people editing the same shared document, where the app says “Someone changed this. Reload?”.

**සරලව කිව්වොත්**

ඔයාටයි ඔයාගේ යාළුවාටයි දෙන්නටම චිත්‍රය 8 පාට කරන්න ඕනේ. ඔයා කියනවා “මම අංක 8 පාට කරනවා”, ඉස්සෙල්ලාම ඉවර කරනවා, ටීචර් sticker 9 දානවා. ඊට පස්සේ ඔයාගේ යාළුවා කියනවා “මම අංක 8 පාට කරනවා”. ටීචර් කියනවා “නවතින්න! ඒක දැන් අංක 8 නෙවෙයි. මුලින්ම අලුත් එක බලන්න.” කාගෙවත් පාට කරපු දේ නැති වෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එකම shared document එක දෙන්නෙක් edit කරනකොට app එක “කවුරුහරි මේක වෙනස් කළා. Reload කරන්නද?” කියන එක.

#### Advanced

**How it works**

- **If-Match with "v8":** asks “only do this if it’s still v8”. If it isn’t, the server MUST NOT apply the change, and can answer 412 Precondition Failed (RFC 9110 §13.1.1, §15.5.13).
- **Strong comparison:** a weak label never matches If-Match (§13.1.1).
- **Checked first:** If-Match comes before every other condition (§13.2.2).
- **Optimistic concurrency:** no locks while people edit. The second save finds the clash (general).
- **Check and write in one go:** for example UPDATE … WHERE version = 8. Otherwise two saves can both pass the check (general).
- **Caches drop their copy:** after a successful PUT to that address (RFC 9111 §4.4).

**Example**

_The second save is stopped_

```
Kai  PUT If-Match "v8" → 200 "v9"
Mia  PUT If-Match "v8" → 412
```

**මෙය වැඩ කරන හැටි**

- **"v8" එක්ක If-Match:** අහන්නේ “තාම v8 නම් විතරක් මේක කරන්න” කියලා. එහෙම නැත්නම් server එක වෙනස දාන්නම බැහැ (MUST NOT), 412 Precondition Failed දෙන්න පුළුවන් (RFC 9110 §13.1.1, §15.5.13).
- **Strong comparison:** weak label එකක් කවදාවත් If-Match එකට ගැළපෙන්නේ නැහැ (§13.1.1).
- **මුලින්ම check කරනවා:** If-Match අනිත් හැම කොන්දේසියකටම කලින් (§13.2.2).
- **Optimistic concurrency:** අය edit කරද්දී locks නැහැ. දෙවෙනි save එක ගැටුම හොයාගන්නවා (general).
- **එකපාරටම check කරලා ලියන්න:** උදාහරණයක් විදිහට UPDATE … WHERE version = 8. නැත්නම් saves දෙකම check එක පාස් වෙන්න පුළුවන් (general).
- **Caches තමන්ගේ copy එක අයින් කරනවා:** ඒ address එකට සාර්ථක PUT එකකට පස්සේ (RFC 9111 §4.4).

**උදාහරණය**

_දෙවෙනි save එක නවත්තනවා_

```
Kai  PUT If-Match "v8" → 200 "v9"
Mia  PUT If-Match "v8" → 412
```

_Words to know:_ Lost update, Optimistic concurrency, 412 Precondition Failed · _Message:_ 412: it changed since you loaded it

---

### 8. Rules for writers · ලියන අයට නීති

**Watch:** An old admin script tries to save without a label (“PUT · no If-Match”), and the server refuses (“no If-Match → 428”). Mia’s screen shows the clash. She reloads the latest copy and puts her name change on top (“reloads "v9", reapplies”), then saves with the new label (“PUT · If-Match: "v9"”, “"v9" matches → saved”). Both changes are in (“Steel kettle · v10”, “saved ✓ "v10"”).

**බලන්න:** පරණ admin script එකක් label එකක් නැතුව save කරන්න හදනවා (“PUT · If-Match නැහැ”), server එක ප්‍රතික්ෂේප කරනවා (“If-Match නැහැ → 428”). Mia ගේ screen එක ගැටුම පෙන්නනවා. එයා අලුත්ම copy එක reload කරලා, එයාගේ නම වෙනස ඒක උඩින් දානවා (“"v9" reload, ආයෙත් දානවා”), ඊට පස්සේ අලුත් label එක එක්ක save කරනවා (“PUT · If-Match: "v9"”, “"v9" ගැළපෙනවා → save”). වෙනස්කම් දෙකම ඇතුළේ (“Steel kettle · v10”, “save වුණා ✓ "v10"”).

#### Beginner

**In simple words**

The teacher makes a new rule: “Tell me the sticker number before you colour, or you can’t colour at all.” And when your friend hears “Stop! It changed”, she looks at the new drawing, adds her colours to it, and says the new number. Now both of you have coloured it.

**Like in real life**

A shared calendar that says “This event was changed. Here’s the new version. Save your changes on top?”.

**සරලව කිව්වොත්**

ටීචර් අලුත් නීතියක් දානවා: “පාට කරන්න කලින් sticker අංකය මට කියන්න, නැත්නම් පාට කරන්නම බැහැ.” තව, ඔයාගේ යාළුවාට “නවතින්න! ඒක වෙනස් වුණා” කියලා ඇහුණාම, එයා අලුත් චිත්‍රය බලලා, ඒකට එයාගේ පාට එකතු කරලා, අලුත් අංකය කියනවා. දැන් ඔයා දෙන්නම ඒක පාට කරලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“මේ event එක වෙනස් කළා. මෙන්න අලුත් version එක. ඔයාගේ වෙනස්කම් ඒක උඩින් save කරන්නද?” කියන shared calendar එකක්.

#### Advanced

**How it works**

- **Require the check:** answer 428 Precondition Required to a write without If-Match, and explain how to retry (RFC 6585 §3). A 428 MUST NOT be cached.
- **Create safely:** If-None-Match: \* on a PUT means “only if nothing is there yet” (RFC 9110 §13.1.2). If something is, 412.
- **The conflict screen:** on a 412, fetch the latest copy, show what changed, and let the person merge, overwrite or cancel. Then save with the new label (general).
- **Already done?** if the same change was already applied, the server MAY answer with a success instead of 412 (§13.1.1).
- **Keep the label with the form’s data:** for example in the query cache, and send it back on save (general).

**Example**

_Saving with the label_

```
const res = await fetch(url, {
  method: "PUT",
  headers: { "If-Match": etag },
  body,
});
// 412 → reload, show the diff
// 428 → If-Match is missing
```

**මෙය වැඩ කරන හැටි**

- **Check එක අනිවාර්ය කරන්න:** If-Match නැති write එකකට 428 Precondition Required දීලා, ආයෙත් try කරන්නේ කොහොමද කියලා පැහැදිලි කරන්න (RFC 6585 §3). 428 එකක් cache කරන්නම බැහැ (MUST NOT).
- **ආරක්ෂිතව හදන්න:** PUT එකක If-None-Match: \* කියන්නේ “තාම මුකුත් නැත්නම් විතරක්” (RFC 9110 §13.1.2). මොනවහරි තියෙනවා නම් 412.
- **Conflict screen එක:** 412 එකකදී අලුත්ම copy එක ගෙනල්ලා, වෙනස් වුණු දේ පෙන්නලා, merge, overwrite හෝ cancel කරන්න ඉඩ දෙන්න. ඊට පස්සේ අලුත් label එක එක්ක save කරන්න (general).
- **දැනටමත් කරලාද?** එකම වෙනස දැනටමත් දාලා නම්, server එකට 412 වෙනුවට සාර්ථක උත්තරයක් දෙන්න පුළුවන් (MAY, §13.1.1).
- **Label එක form එකේ data එක්ක තියාගන්න:** උදාහරණයක් විදිහට query cache එකේ, save කරද්දී ඒක ආපහු යවන්න (general).

**උදාහරණය**

_Label එක එක්ක save කරන එක_

```
const res = await fetch(url, {
  method: "PUT",
  headers: { "If-Match": etag },
  body,
});
// 412 → reload, show the diff
// 428 → If-Match is missing
```

_Words to know:_ 428 Precondition Required, Conflict resolution · _Message:_ 428: send If-Match

---

## Scenarios

## Scenario: Two servers, two labels · Servers දෙකක්, labels දෙකක්

Two servers label the same file differently, so every check becomes a download.

Servers දෙකක් එකම file එකට වෙනස් labels දෙනවා, ඉතින් හැම check එකක්ම මුළු download එකක් වෙනවා.

### 1. Different labels · වෙනස් labels

**Watch:** The shop adds Shop server 2 behind the CDN, and the CDN takes turns between them. The Kettle’s photo /img/kettle.jpg was copied to each server at a different moment, so the file times differ (“time + size: "5f2-a1"”, “time + size: "5f2-c7"”). Kai’s browser cache checks with the first label (“If-None-Match: "5f2-a1"”), and the check lands on Shop server 2 (“no match → 200 again”). Every check means a full download (“full download ×3”).

**බලන්න:** Shop එක CDN එකට පිටිපස්සේ Shop server 2 දානවා, CDN එක දෙකටම මාරුවෙන් මාරුවට යවනවා. Kettle එකේ photo එක /img/kettle.jpg එක එක server එකට වෙනස් වෙලාවල copy කළේ, ඉතින් file times වෙනස් (“time + size: "5f2-a1"”, “time + size: "5f2-c7"”). Kai ගේ browser cache එක පළවෙනි label එක එක්ක check කරනවා (“If-None-Match: "5f2-a1"”), check එක Shop server 2 ට යනවා (“ගැළපෙන්නේ නැහැ → 200”). හැම check එකක්ම මුළු download එකක් (“මුළු download ×3”).

#### Beginner

**In simple words**

Two teachers hang the same drawing in two classrooms. But they write the time they hung it on the sticker, and they hung it at different times. When you ask the other teacher “Is it still 10:00?”, she says “No, mine says 10:02!” and gives you a whole new photo, every time.

**Like in real life**

Two shops that write the date they put an item on the shelf on its price tag. The same kettle has two different tags.

**සරලව කිව්වොත්**

ටීචර්ලා දෙන්නෙක් එකම චිත්‍රය පන්ති දෙකක එල්ලනවා. ඒත් එයාලා ඒක එල්ලපු වෙලාව sticker එකේ ලියනවා, එයාලා ඒක එල්ලුවේ වෙනස් වෙලාවල. ඔයා අනිත් ටීචර්ගෙන් “ඒක තාම 10:00 ද?” කියලා ඇහුවම, එයා කියනවා “නැහැ, මගේ එකේ 10:02!”, හැමවෙලේම ඔයාට මුළු අලුත් photo එකක්ම දෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

භාණ්ඩයක් shelf එකට දාපු දිනය price tag එකේ ලියන කඩ දෙකක්. එකම kettle එකට වෙනස් tags දෙකක්.

#### Advanced

**How it works**

- **A label from file time and size:** it belongs to one copy of the file, not to the content. Two servers with copies made at different moments give two labels, and a check that lands on the other server never matches: 200 and a full download each time (general, from RFC 9110 §8.8.1).
- **Apache’s default used to include the inode:** “INode MTime Size” in 2.3.14 and earlier; 2.4 uses MTime Size. An inode number is different on every machine (general).
- **Even one server can disagree with itself:** the etag package warns that Node can round file times differently, so the same file can get different labels (its README).
- **Fixes:** label by content (FileETag Digest, or a hash), copy files with the same times, or use hashed file names with a long max-age (HTTP Cache-Control, step 7).

**Example**

_A check that can’t match_

```
server 1  "5f2-a1"  (copied 10:00)
server 2  "5f2-c7"  (copied 10:02)
If-None-Match "5f2-a1" → server 2
→ 200, full download
```

**මෙය වැඩ කරන හැටි**

- **File time එකයි size එකයි වලින් label එකක්:** ඒක අයිති file එකේ එක copy එකකට, content එකට නෙවෙයි. වෙනස් වෙලාවල copies හදපු servers දෙකක් labels දෙකක් දෙනවා, අනිත් server එකට යන check එකක් කවදාවත් ගැළපෙන්නේ නැහැ: හැම වෙලේම 200 යි මුළු download එකකුයි (general, RFC 9110 §8.8.1 ඇසුරෙන්).
- **Apache ගේ default එකේ කලින් inode එක තිබ්බා:** 2.3.14 සහ ඊට කලින් “INode MTime Size”; 2.4 පාවිච්චි කරන්නේ MTime Size. Inode අංකය හැම machine එකකම වෙනස් (general).
- **එක server එකක් පවා තමන් එක්කම එකඟ නොවෙන්න පුළුවන්:** Node ට file times වෙනස් විදිහට round කරන්න පුළුවන් නිසා එකම file එකට වෙනස් labels ලැබෙන්න පුළුවන් කියලා etag package එක අනතුරු අඟවනවා (ඒකේ README).
- **විසඳුම්:** content එකෙන් label කරන්න (FileETag Digest, හෝ hash එකක්), එකම times එක්ක files copy කරන්න, නැත්නම් දිගු max-age එකක් එක්ක hash කරපු file names පාවිච්චි කරන්න (HTTP Cache-Control, step 7).

**උදාහරණය**

_ගැළපෙන්න බැරි check එකක්_

```
server 1  "5f2-a1"  (copied 10:00)
server 2  "5f2-c7"  (copied 10:02)
If-None-Match "5f2-a1" → server 2
→ 200, full download
```

_Words to know:_ File ETag · _Message:_ Send it only if it isn’t "5f2-a1"

---

### 2. Label by content · Content එකෙන් label එක

**Watch:** Both servers now make the label from the file’s content (“hash: "3f9a"”). The next check lands on Shop server 2 again (“"3f9a" matches → 304”), and nothing is downloaded (“304 · nothing downloaded”).

**බලන්න:** දැන් servers දෙකම label එක හදන්නේ file එකේ content එකෙන් (“hash: "3f9a"”). ඊළඟ check එකත් Shop server 2 ට යනවා (“"3f9a" ගැළපෙනවා → 304”), මුකුත් download වෙන්නේ නැහැ (“304 · download නැහැ”).

#### Beginner

**In simple words**

Now both teachers write a code that comes from the drawing itself. Same drawing, same code, in both classrooms. “Still the same!”

**Like in real life**

A barcode. The same product has the same barcode in every shop.

**සරලව කිව්වොත්**

දැන් ටීචර්ලා දෙන්නම ලියන්නේ චිත්‍රයෙන්ම එන code එකක්. එකම චිත්‍රය, එකම code එක, පන්ති දෙකේම. “තාම එකමයි!”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Barcode එකක්. එකම භාණ්ඩයට හැම කඩේකම එකම barcode එක.

#### Advanced

**How it works**

- **Same bytes, same hash:** whichever server answers.
- **For files and for APIs:** Apache’s FileETag Digest hashes the file; for API answers, use a version column or a hash of the body (step 3).
- **Check after each deploy:** two servers should give the same label for the same address (general).

**Example**

_The same label everywhere_

```
server 1  "3f9a"
server 2  "3f9a"
If-None-Match "3f9a" → server 2
→ 304
```

**මෙය වැඩ කරන හැටි**

- **එකම bytes, එකම hash:** මොන server එක උත්තර දුන්නත්.
- **Files වලටයි APIs වලටයි:** Apache ගේ FileETag Digest file එක hash කරනවා; API උත්තර වලට version column එකක් හෝ body එකේ hash එකක් පාවිච්චි කරන්න (step 3).
- **හැම deploy එකකටම පස්සේ check කරන්න:** servers දෙකක් එකම address එකට එකම label එක දෙන්න ඕනේ (general).

**උදාහරණය**

_හැම තැනම එකම label එක_

```
server 1  "3f9a"
server 2  "3f9a"
If-None-Match "3f9a" → server 2
→ 304
```

_Words to know:_ Hash · _Message:_ Send it only if it isn’t "3f9a"

---

## Scenario: Last write wins · අන්තිමට save කරපු කෙනා දිනනවා

Without If-Match, Mia’s save quietly replaces Kai’s new price.

If-Match නැතුව, Mia ගේ save එක Kai ගේ අලුත් මිල නිකන්ම මකලා දානවා.

### 1. Nobody checks · කවුරුවත් check කරන්නේ නැහැ

**Watch:** The shop’s editor doesn’t send labels. Kai saves his new price (“PUT price 3500, no check”, “price 3500 · saved”). Mia, still looking at the old copy, saves her new name, and her form sends the whole product, old price included (“PUT old copy, no check”). The server takes it (“price 3700 again ✗”). Kai’s change is gone, and nobody was told (“Kai’s change: lost”).

**බලන්න:** Shop එකේ editor එක labels යවන්නේ නැහැ. Kai එයාගේ අලුත් මිල save කරනවා (“PUT මිල 3500, check නැහැ”, “මිල 3500 · save වුණා”). තාම පරණ copy එක බලන් ඉන්න Mia එයාගේ අලුත් නම save කරනවා, එයාගේ form එක පරණ මිලත් එක්කම මුළු product එකම යවනවා (“PUT පරණ copy, check නැහැ”). Server එක ඒක බාරගන්නවා (“ආයෙත් මිල 3700 ✗”). Kai ගේ වෙනස නැති වුණා, කාටවත් කිව්වෙත් නැහැ (“Kai ගේ වෙනස නැති වුණා”).

#### Beginner

**In simple words**

You colour the drawing red. Then your friend, who still has an old copy, glues her copy right over yours. Your red is gone, and nobody even noticed!

**Like in real life**

Two people saving the same spreadsheet file from email attachments. The second one saved wins.

**සරලව කිව්වොත්**

ඔයා චිත්‍රය රතු පාට කරනවා. ඊට පස්සේ තාම පරණ copy එකක් තියෙන ඔයාගේ යාළුවා එයාගේ copy එක ඔයාගේ එක උඩින්ම අලවනවා. ඔයාගේ රතු පාට නැති වුණා, කවුරුවත් දැක්කෙත් නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Email attachments වලින් ගත්ත එකම spreadsheet file එක දෙන්නෙක් save කරන එක. දෙවෙනියට save කරපු කෙනා දිනනවා.

#### Advanced

**How it works**

- **The lost update:** a client reads, changes, and writes back, while someone else changed it in between (RFC 6585 §3). Without a condition, the last PUT wins and silently replaces the first.
- **Fix:** If-Match (step 7), and 428 for writes without it (step 8).
- **PATCH with only the changed fields:** makes clashes rarer, but two changes to the same field still clash (general).

**Example**

_The last save wins_

```
Kai  PUT {price: 3500}         ✓
Mia  PUT {name: "Steel kettle",
          price: 3700}         ✓
→ price 3700, Kai’s change lost
```

**මෙය වැඩ කරන හැටි**

- **Lost update එක:** client කෙනෙක් කියවලා, වෙනස් කරලා, ආපහු ලියනවා, ඒ අතරේ වෙන කෙනෙක් ඒක වෙනස් කරලා (RFC 6585 §3). කොන්දේසියක් නැත්නම් අන්තිම PUT එක දිනනවා, පළවෙනි එක නිකන්ම මකලා දානවා.
- **විසඳුම:** If-Match (step 7), ඒක නැති writes වලට 428 (step 8).
- **වෙනස් වුණු fields විතරක් තියෙන PATCH:** ගැටුම් අඩු කරනවා, ඒත් එකම field එකට වෙනස්කම් දෙකක් තාමත් ගැටෙනවා (general).

**උදාහරණය**

_අන්තිම save එක දිනනවා_

```
Kai  PUT {price: 3500}         ✓
Mia  PUT {name: "Steel kettle",
          price: 3700}         ✓
→ price 3700, Kai’s change lost
```

_Words to know:_ Lost update · _Message:_ Save the old copy with the new name, no check

---

## Parts of the scene

### Kai’s browser (kai)

|                   | English                                                                                                                                                                | සිංහල                                                                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                                                                | Browser                                                                                                                                                               |
| Simple summary    | You, looking at the drawing.                                                                                                                                           | චිත්‍රය දිහා බලන් ඉන්න ඔයා.                                                                                                                                                |
| Like in real life | Like you, with your photo of drawing 7 in your pocket.                                                                                                                 | චිත්‍රය 7 ගේ photo එක සාක්කුවේ තියාගෙන ඉන්න ඔයා වගේ.                                                                                                                        |
| What it does      | Opens the Kettle’s page; Edits the Kettle; Sends the label back when saving                                                                                            | Kettle එකේ page එක අරිනවා; Kettle එක edit කරනවා; Save කරද්දී label එක ආපහු යවනවා                                                                                          |
| Talks to          | Browser cache                                                                                                                                                          | Browser cache                                                                                                                                                         |
| Technical summary | The shop’s page and its code. Calls fetch(), reads the ETag (if exposed), and sends it back with If-Match when saving.                                                 | Shop එකේ page එකයි ඒකේ code එකයි. fetch() call කරනවා, ETag එක කියවනවා (expose කරලා නම්), save කරද්දී ඒක If-Match එකේ ආපහු යවනවා.                                             |
| How it works      | Its requests go through the browser cache, which adds If-None-Match by itself when a stored copy is stale. When saving, the code sends the ETag it loaded in If-Match. | එයාගේ requests browser cache එක හරහා යනවා. තියාගත්ත copy එකක් stale නම් browser cache එක තනියම If-None-Match දානවා. Save කරද්දී code එක load කරපු ETag එක If-Match එකේ යවනවා. |
| Responsibilities  | Keep the ETag with the form’s data; Send If-Match on every save; Show a conflict screen on 412                                                                         | ETag එක form එකේ data එක්ක තියාගන්න; හැම save එකකදීම If-Match යවන්න; 412 ආවොත් conflict screen එකක් පෙන්නන්න                                                                   |
| Inputs            | Answers and their ETags                                                                                                                                                | උත්තර සහ ඒවයේ ETags                                                                                                                                                    |
| Outputs           | GET requests; PUT requests with If-Match                                                                                                                               | GET requests; If-Match එක්ක PUT requests                                                                                                                               |
| Examples          | fetch() saw 200 + body; PUT · If-Match: "v8"                                                                                                                           | fetch() දැක්කේ 200+body; PUT · If-Match: "v8"                                                                                                                          |
| Advantages        | Doesn’t need to know how the label is made                                                                                                                             | Label එක හදන්නේ කොහොමද කියලා දැනගන්න ඕනේ නැහැ                                                                                                                            |
| Limitations       | fetch() hides the browser cache’s 304; Can’t read ETag cross-origin unless it’s exposed                                                                                | fetch() browser cache එකේ 304 එක හංගනවා; Expose කරලා නැත්නම් cross-origin ETag එක කියවන්න බැහැ                                                                            |
| Technologies      | Any modern browser, A Next.js page with fetch(), SWR or TanStack Query                                                                                                 |                                                                                                                                                                       |

### Browser cache (browser-cache)

|                   | English                                                                                                                                                                                                             | සිංහල                                                                                                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Cache                                                                                                                                                                                                               | Cache                                                                                                                                                                                                     |
| Simple summary    | Your photo of the drawing, with its sticker number.                                                                                                                                                                 | Sticker අංකයත් එක්ක ඔයා ගත්ත චිත්‍රයේ photo එක.                                                                                                                                                                |
| Like in real life | Like a photo album where every photo has the sticker number written under it.                                                                                                                                       | හැම photo එකකටම යටින් sticker අංකය ලියපු photo album එකක් වගේ.                                                                                                                                                 |
| What it does      | Keeps copies and their labels; Asks “still the same?”; Uses its copy on a 304                                                                                                                                       | Copies සහ labels තියාගන්නවා; “තාම එකමද?” කියලා අහනවා; 304 ආවොත් තමන්ගේ copy එක දෙනවා                                                                                                                           |
| Talks to          | Kai’s browser; CDN                                                                                                                                                                                                  | Kai’s browser; CDN                                                                                                                                                                                        |
| Technical summary | The browser’s private HTTP cache. Stores each copy with its ETag, sends If-None-Match when the copy is stale, and freshens it on a 304.                                                                             | Browser එකේම private HTTP cache එක. හැම copy එකක්ම ETag එකත් එක්ක තියාගන්නවා, copy එක stale වුණාම If-None-Match යවනවා, 304 ආවොත් ඒක fresh කරනවා.                                                                 |
| How it works      | A stale copy with an ETag becomes a conditional request. On a 304 it updates the stored headers and hands the stored body to the page with status 200. It sends If-Modified-Since too if it stored a Last-Modified. | ETag එකක් තියෙන stale copy එකක් conditional request එකක් වෙනවා. 304 ආවොත් තියාගත්ත headers update කරලා, තියාගත්ත body එක status 200 එක්ක page එකට දෙනවා. Last-Modified එකකුත් තියාගෙන නම් If-Modified-Since එකකුත් යවනවා. |
| Responsibilities  | Store copies with their validators; Revalidate stale copies; Keep copies apart by Vary                                                                                                                              | Copies validators එක්ක තියාගන්න; Stale copies revalidate කරන්න; Vary අනුව copies වෙන් කරලා තියන්න                                                                                                                 |
| Inputs            | Kai’s requests; 200 and 304 answers                                                                                                                                                                                 | Kai ගේ requests; 200 සහ 304 උත්තර                                                                                                                                                                          |
| Outputs           | Conditional requests; Stored copies for the page                                                                                                                                                                    | Conditional requests; Page එකට තියාගත්ත copies                                                                                                                                                              |
| Examples          | If-None-Match: "v7"; 304 · no body · fresh                                                                                                                                                                          | If-None-Match: "v7"; 304 · body නැහැ · fresh                                                                                                                                                              |
| Advantages        | A check costs headers, not the whole body                                                                                                                                                                           | Check එකකට යන්නේ headers විතරයි, මුළු body එක නෙවෙයි                                                                                                                                                            |
| Limitations       | Private: only Kai’s browser benefits                                                                                                                                                                                | Private: වාසිය Kai ගේ browser එකට විතරයි                                                                                                                                                                     |
| Technologies      | The HTTP cache built into every browser, DevTools’ Network panel shows its answers                                                                                                                                  |                                                                                                                                                                                                           |

### Mia’s browser (mia)

|                   | English                                                                                                                  | සිංහල                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| Kind              | Browser                                                                                                                  | Browser                                                                                                          |
| Simple summary    | Your friend, who wants to see and colour the same drawing.                                                               | එකම චිත්‍රය බලන්නයි පාට කරන්නයි ඕනේ ඔයාගේ යාළුවා.                                                                       |
| Like in real life | Like your friend, who has her own photo of the same drawing.                                                             | එකම චිත්‍රයේ තමන්ගේම photo එකක් තියෙන ඔයාගේ යාළුවා වගේ.                                                                |
| What it does      | Opens the Kettle’s page; Edits the Kettle at the same time as Kai                                                        | Kettle එකේ page එක අරිනවා; Kai එක්කම එකම වෙලාවේ Kettle එක edit කරනවා                                               |
| Talks to          | CDN                                                                                                                      | CDN                                                                                                              |
| Technical summary | A second user. Shares the CDN’s copy (step 5) and edits the same product at the same time as Kai (step 7).               | දෙවෙනි user කෙනෙක්. CDN එකේ copy එක share කරගන්නවා (step 5), Kai එක්කම එකම product එක edit කරනවා (step 7).           |
| How it works      | Her requests go to the CDN. When she saves with an old label, the server answers 412, and her screen asks her to reload. | එයාගේ requests CDN එකට යනවා. පරණ label එකක් එක්ක save කළොත් server එක 412 දෙනවා, එයාගේ screen එක reload කරන්න කියනවා. |
| Responsibilities  | Send the label she loaded; Handle 412 by reloading                                                                       | Load කරපු label එක යවන්න; 412 ආවොත් reload කරන්න                                                                     |
| Inputs            | Answers from the CDN                                                                                                     | CDN එකෙන් එන උත්තර                                                                                                 |
| Outputs           | GET and PUT requests                                                                                                     | GET සහ PUT requests                                                                                              |
| Examples          | 200 from the CDN; 412: changed by someone                                                                                | CDN එකෙන් 200; 412: කවුරුහරි වෙනස් කළා                                                                                |
| Advantages        | Shows that a shared cache serves more than one person                                                                    | Shared cache එකක් එක්කෙනෙක්ට වඩා සේවය කරන හැටි පෙන්නනවා                                                               |
| Limitations       | Without If-Match, her save can overwrite Kai’s                                                                           | If-Match නැත්නම් එයාගේ save එකට Kai ගේ එක මකන්න පුළුවන්                                                                |
| Technologies      | Any modern browser                                                                                                       |                                                                                                                  |

### CDN (cdn)

|                   | English                                                                                                                                                              | සිංහල                                                                                                                                                                             |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Shared cache                                                                                                                                                         | Shared cache                                                                                                                                                                     |
| Simple summary    | The helper with the photo album in the hallway.                                                                                                                      | Hallway එකේ photo album එකත් එක්ක ඉන්න උදව්කාරයා.                                                                                                                                    |
| Like in real life | Like a helper who checks with the teacher, so you don’t have to walk all the way.                                                                                    | ඔයාට ඒ හැම දුරම යන්න ඕනේ නැති වෙන්න ටීචර්ගෙන් අහලා බලන උදව්කාරයෙක් වගේ.                                                                                                                   |
| What it does      | Keeps copies for everyone; Checks with the server; Answers checks itself                                                                                             | හැමෝටම copies තියාගන්නවා; Server එකෙන් අහලා බලනවා; Checks වලට තනියම උත්තර දෙනවා                                                                                                       |
| Talks to          | Browser cache; Mia’s browser; Shop server; Shop server 2                                                                                                             | Browser cache; Mia’s browser; Shop server; Shop server 2                                                                                                                         |
| Technical summary | A shared cache. Checks its own stale copies with If-None-Match, answers browsers’ checks itself, passes If-Match on to the server, and drops its copy after a write. | Shared cache එකක්. තමන්ගේ stale copies If-None-Match එකෙන් check කරනවා, browsers ගේ checks වලට තනියම උත්තර දෙනවා, If-Match server එකට යවනවා, write එකකට පස්සේ තමන්ගේ copy එක අයින් කරනවා. |
| How it works      | Until step 5 it passes requests on. From step 5 it keeps product 42 (s-maxage), revalidates it when stale, and compares browsers’ If-None-Match with its fresh copy. | Step 5 වෙනකම් requests ඉස්සරහට යවනවා විතරයි. Step 5 ඉඳන් product 42 තියාගන්නවා (s-maxage), stale වුණාම revalidate කරනවා, browsers ගේ If-None-Match තමන්ගේ fresh copy එකත් එක්ක සසඳනවා.      |
| Responsibilities  | Revalidate its copies; Answer conditional requests from fresh copies; Pass the server’s ETag on unchanged                                                            | තමන්ගේ copies revalidate කරන්න; Fresh copies වලින් conditional requests වලට උත්තර දෙන්න; Server එකේ ETag එක වෙනස් නොකර ඉස්සරහට දෙන්න                                                      |
| Inputs            | Requests from browsers; 200 and 304 from the server                                                                                                                  | Browsers ගෙන් requests; Server එකෙන් 200 සහ 304                                                                                                                                    |
| Outputs           | Copies and 304s for browsers; Conditional requests to the server                                                                                                     | Browsers වලට copies සහ 304; Server එකට conditional requests                                                                                                                      |
| Examples          | stale · asks with "v8"; answers 304 itself                                                                                                                           | stale · "v8" එක්ක අහනවා; තනියම 304 දෙනවා                                                                                                                                           |
| Advantages        | Saves trips to the server for everyone                                                                                                                               | හැමෝටම server එකට යන ගමන් ඉතුරු කරනවා                                                                                                                                               |
| Limitations       | Needs every server behind it to make the same label                                                                                                                  | පිටිපස්සේ ඉන්න හැම server එකක්ම එකම label එක හදන්න ඕනේ                                                                                                                                 |
| Technologies      | Cloudflare, Fastly, Amazon CloudFront, Akamai, nginx as a caching proxy                                                                                              |                                                                                                                                                                                  |

### Shop server (server)

|                   | English                                                                                                                                                                      | සිංහල                                                                                                                                                                              |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Origin server                                                                                                                                                                | Origin server                                                                                                                                                                     |
| Simple summary    | The teacher, who puts the stickers on.                                                                                                                                       | Stickers අලවන ටීචර්.                                                                                                                                                                |
| Like in real life | Like the teacher, who knows which drawing on the wall is the newest.                                                                                                         | බිත්තියේ තියෙන අලුත්ම චිත්‍රය මොකක්ද කියලා දන්න ටීචර් වගේ.                                                                                                                                     |
| What it does      | Puts a label on every answer; Says “still the same”; Stops saves on old copies                                                                                               | හැම උත්තරයකටම label එකක් දානවා; “තාම එකමයි” කියනවා; පරණ copies වල saves නවත්තනවා                                                                                                       |
| Talks to          | CDN; Products DB                                                                                                                                                             | CDN; Products DB                                                                                                                                                                  |
| Technical summary | The origin server. Makes the ETag, answers 304 to a matching If-None-Match, checks If-Match before writing, and answers 412 or 428.                                          | Origin server එක. ETag එක හදනවා, ගැළපෙන If-None-Match එකකට 304 දෙනවා, ලියන්න කලින් If-Match check කරනවා, 412 හෝ 428 දෙනවා.                                                            |
| How it works      | It builds the label from the version column, a hash of the body, or a file’s time and size. It checks preconditions in RFC 9110’s order: If-Match first, then If-None-Match. | Label එක හදන්නේ version column එකෙන්, body එකේ hash එකකින්, නැත්නම් file එකක time එකයි size එකයි වලින්. Preconditions check කරන්නේ RFC 9110 ගේ පිළිවෙළට: මුලින්ම If-Match, ඊට පස්සේ If-None-Match. |
| Responsibilities  | Make a label that changes exactly when the content does; Answer 304 with the right headers; Refuse writes on old copies                                                      | Content එක වෙනස් වෙනකොට විතරක් වෙනස් වෙන label එකක් හදන්න; හරි headers එක්ක 304 දෙන්න; පරණ copies වල writes ප්‍රතික්ෂේප කරන්න                                                                  |
| Inputs            | Requests with If-None-Match or If-Match                                                                                                                                      | If-None-Match හෝ If-Match තියෙන requests                                                                                                                                           |
| Outputs           | 200 with ETag; 304; 412 and 428                                                                                                                                              | ETag එක්ක 200; 304; 412 සහ 428                                                                                                                                                     |
| Examples          | "v7" matches → 304; "v8" ≠ "v9" → 412                                                                                                                                        | "v7" ගැළපෙනවා → 304; "v8" ≠ "v9" → 412                                                                                                                                            |
| Advantages        | Only the server knows when the content changes                                                                                                                               | Content එක වෙනස් වෙන්නේ කවදාද කියලා දන්නේ server එකට විතරයි                                                                                                                             |
| Limitations       | A weak label can’t protect writes                                                                                                                                            | Weak label එකකට writes ආරක්ෂා කරන්න බැහැ                                                                                                                                            |
| Technologies      | Node.js (Express, Fastify, the etag package), Next.js route handlers, Spring, ASP.NET Core, Apache or nginx for files                                                        |                                                                                                                                                                                   |

### Shop server 2 (server-2)

|                   | English                                                                                                                                         | සිංහල                                                                                                                                         |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Origin server                                                                                                                                   | Origin server                                                                                                                                |
| Simple summary    | A second teacher with the same drawing in another classroom.                                                                                    | වෙන පන්තියක එකම චිත්‍රය තියෙන දෙවෙනි ටීචර්.                                                                                                          |
| Like in real life | Like a second classroom with a copy of the same drawing.                                                                                        | එකම චිත්‍රයේ copy එකක් තියෙන දෙවෙනි පන්තියක් වගේ.                                                                                                    |
| What it does      | Serves the same files as the Shop server                                                                                                        | Shop server එකේ තියෙන files ම දෙනවා                                                                                                           |
| Talks to          | CDN                                                                                                                                             | CDN                                                                                                                                          |
| Technical summary | A second copy of the origin server behind the CDN. Shown only in “Two servers, two labels”, where it makes a different label for the same file. | CDN එකට පිටිපස්සේ තියෙන origin server එකේ දෙවෙනි copy එකක්. පේන්නේ “Servers දෙකක්, labels දෙකක්” එකේ විතරයි, එතනදී ඒක එකම file එකට වෙනස් label එකක් හදනවා. |
| How it works      | With labels from file time and size, its copy of kettle.jpg gets its own label. With labels from the content, both servers agree.               | File time එකයි size එකයි වලින් labels හදනකොට, ඒකේ kettle.jpg copy එකට වෙනම label එකක් ලැබෙනවා. Content එකෙන් labels හදනකොට servers දෙකම එකඟයි.      |
| Responsibilities  | Make the same label as the Shop server for the same content                                                                                     | එකම content එකට Shop server එකේ label එකම හදන්න                                                                                               |
| Inputs            | Requests from the CDN                                                                                                                           | CDN එකෙන් requests                                                                                                                            |
| Outputs           | 200 or 304                                                                                                                                      | 200 හෝ 304                                                                                                                                   |
| Examples          | time + size: "5f2-c7"; "3f9a" matches → 304                                                                                                     | time + size: "5f2-c7"; "3f9a" ගැළපෙනවා → 304                                                                                                 |
| Advantages        | More servers, more capacity                                                                                                                     | Servers වැඩි වෙනකොට capacity එකත් වැඩියි                                                                                                         |
| Limitations       | Labels from file times don’t match across servers                                                                                               | File times වලින් හදපු labels servers අතර ගැළපෙන්නේ නැහැ                                                                                          |
| Technologies      | The same as the Shop server                                                                                                                     |                                                                                                                                              |

### Products DB (db)

|                   | English                                                                                                                                                   | සිංහල                                                                                                                                                                     |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Database                                                                                                                                                  | Database                                                                                                                                                                 |
| Simple summary    | The box where the teacher keeps the real drawings and counts the versions.                                                                                | ටීචර් ඇත්ත චිත්‍ර තියාගෙන versions ගණන් කරන පෙට්ටිය.                                                                                                                              |
| Like in real life | Like the teacher’s folder, with a number on every drawing.                                                                                                | හැම චිත්‍රයකටම අංකයක් තියෙන ටීචර්ගේ folder එක වගේ.                                                                                                                             |
| What it does      | Keeps the products; Counts each change                                                                                                                    | Products තියාගන්නවා; හැම වෙනසක්ම ගණන් කරනවා                                                                                                                                  |
| Talks to          | Shop server                                                                                                                                               | Shop server                                                                                                                                                              |
| Technical summary | The product rows, each with a version column that goes up on every change. The server builds the label from it, and checks it when writing.               | Product rows, හැම එකකටම හැම වෙනසකදීම එකකින් වැඩි වෙන version column එකක් එක්ක. Server එක label එක හදන්නෙත්, ලියද්දී check කරන්නෙත් ඒකෙන්.                                              |
| How it works      | Every update adds one to the version. A safe save is one statement: UPDATE … WHERE id = 42 AND version = 8, which changes nothing if someone saved first. | හැම update එකකදීම version එකට එකක් එකතු වෙනවා. ආරක්ෂිත save එකක් කියන්නේ එක statement එකක්: UPDATE … WHERE id = 42 AND version = 8. කවුරුහරි කලින් save කළොත් ඒකෙන් මුකුත් වෙනස් වෙන්නේ නැහැ. |
| Responsibilities  | Keep the version up to date; Check and write in one statement                                                                                             | Version එක update කරලා තියන්න; එක statement එකකින් check කරලා ලියන්න                                                                                                           |
| Inputs            | Reads and updates from the server                                                                                                                         | Server එකෙන් reads සහ updates                                                                                                                                             |
| Outputs           | Rows and their versions                                                                                                                                   | Rows සහ ඒවයේ versions                                                                                                                                                    |
| Examples          | version column: 8; price 3500 · version 9                                                                                                                 | version column: 8; මිල 3500 · version 9                                                                                                                                   |
| Advantages        | A cheap, exact label without building the body                                                                                                            | Body එක හදන්නේ නැතුව ලාභ, හරියටම හරි label එකක්                                                                                                                               |
| Limitations       | Every change must go through it, or the version is wrong                                                                                                  | හැම වෙනසක්ම ඒක හරහා යන්න ඕනේ, නැත්නම් version එක වැරදියි                                                                                                                       |
| Technologies      | PostgreSQL, MySQL, An ORM’s optimistic locking (a version column)                                                                                         |                                                                                                                                                                          |

## Words to know

| Term                      | English                                                                                                               | සිංහල                                                                                                        |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Entity tag (ETag)         | A label the server puts on each version of an answer, sent in the ETag header and sent back to ask “still the same?”. | Server එක උත්තරයක හැම version එකකටම දාන label එකක්. ETag header එකේ එනවා, “තාම එකමද?” කියලා අහන්න ආපහු යවනවා.    |
| Strong validator          | A label that changes whenever the bytes of the answer change.                                                         | උත්තරයේ bytes වෙනස් වෙන හැම වෙලාවකම වෙනස් වෙන label එකක්.                                                       |
| Weak validator            | A label, marked W/, that may stay the same for changes the server counts as equivalent.                               | W/ දාපු label එකක්. Server එක සමාන කියලා ගණන් ගන්න වෙනස්කම් වලදී ඒක වෙනස් නොවී තියෙන්න පුළුවන්.                            |
| Conditional request       | A request that only runs if a condition holds, such as If-None-Match or If-Match.                                     | If-None-Match හෝ If-Match වගේ කොන්දේසියක් ඇත්ත නම් විතරක් වැඩ කරන request එකක්.                                     |
| 304 Not Modified          | “Your copy is still current”: an answer with headers and no body.                                                     | “ඔයාගේ copy එක තාම අලුත්”: headers තියෙන, body නැති උත්තරයක්.                                                     |
| Last-Modified             | A date label, checked with If-Modified-Since. Less exact than an ETag: it counts in whole seconds.                    | දිනයක් තියෙන label එකක්, If-Modified-Since එකෙන් check කරනවා. ETag එකකට වඩා අඩුවෙන් හරියි: ඒක ගණන් කරන්නේ මුළු තත්පර වලින්. |
| Hash                      | A short code worked out from content. The same content always gives the same hash.                                    | Content එකකින් හදන කෙටි code එකක්. එකම content එකට හැමවෙලේම එකම hash එක.                                        |
| Version column            | A number in a database row that goes up by one on every change.                                                       | හැම වෙනසකදීම එකකින් වැඩි වෙන, database row එකක තියෙන අංකයක්.                                                      |
| Content coding            | A way the body is compressed on the way, such as gzip or br (brotli), named in Content-Encoding.                      | gzip හෝ br (brotli) වගේ, අතරමගදී body එක compress කරන ක්‍රමයක්. Content-Encoding එකේ නම තියෙනවා.                |
| Vary                      | A header that tells caches which request headers pick the copy, such as Accept-Encoding.                              | Copy එක තෝරන්නේ මොන request headers වලින්ද කියලා caches වලට කියන header එකක්, උදාහරණයක් විදිහට Accept-Encoding.      |
| Shared cache              | A cache that keeps copies for many people, such as a CDN.                                                             | CDN එකක් වගේ, ගොඩක් අයට copies තියාගන්න cache එකක්.                                                              |
| Revalidation              | Asking the server whether a stored copy is still current.                                                             | තියාගත්ත copy එකක් තාම අලුත්ද කියලා server එකෙන් අහන එක.                                                           |
| Exposed header            | A response header that a page from another origin may read, listed in Access-Control-Expose-Headers.                  | වෙනත් origin එකක page එකකට කියවන්න පුළුවන් response header එකක්. Access-Control-Expose-Headers එකේ list කරනවා.     |
| Cache mode                | fetch()’s cache option, such as no-cache or no-store. Setting your own If-None-Match switches it to no-store.         | no-cache හෝ no-store වගේ fetch() ගේ cache option එක. ඔයාම If-None-Match දැම්මොත් ඒක no-store වෙනවා.           |
| Lost update               | When one person’s save quietly replaces another’s, because both edited the same old copy.                             | දෙන්නම එකම පරණ copy එක edit කරපු නිසා, එක්කෙනෙක්ගේ save එක අනිත් කෙනාගේ එක නිකන්ම මකලා දාන එක.                       |
| Optimistic concurrency    | No locks while people edit. Each save says which version it started from, and a clash is found when saving.           | Edit කරද්දී locks නැහැ. හැම save එකක්ම පටන් ගත්තේ මොන version එකෙන්ද කියනවා, ගැටුමක් තියෙනවා නම් save කරද්දී හොයාගන්නවා.  |
| 412 Precondition Failed   | The condition in the request, such as If-Match, didn’t hold, so nothing was done.                                     | If-Match වගේ request එකේ තිබ්බ කොන්දේසිය ඇත්ත වුණේ නැහැ, ඉතින් මුකුත් කළේ නැහැ.                                        |
| 428 Precondition Required | The server only accepts this request with a condition, such as If-Match.                                              | Server එක මේ request එක බාරගන්නේ If-Match වගේ කොන්දේසියක් එක්ක විතරයි.                                             |
| Conflict resolution       | What happens after a clash: reload the latest copy, show what changed, then merge, overwrite or cancel.               | ගැටුමකට පස්සේ වෙන දේ: අලුත්ම copy එක reload කරලා, වෙනස් වුණු දේ පෙන්නලා, merge, overwrite හෝ cancel කරන එක.         |
| File ETag                 | A label made from a file’s size and modification time, as Apache and nginx do for files on disk.                      | Apache සහ nginx disk එකේ files වලට කරනවා වගේ, file එකක size එකෙනුයි modification time එකෙනුයි හදන label එකක්.    |

## Message captions

| Message          | English                                       | සිංහල                                         |
| ---------------- | --------------------------------------------- | -------------------------------------------- |
| get-42           | Get product 42                                | Product 42 දෙන්න                              |
| read-row         | Read product 42                               | Product 42 කියවන්න                             |
| row-v7           | The Kettle, version 7                         | Kettle එක, version 7                         |
| ok-v7            | The Kettle, labelled "v7"                     | Kettle එක, "v7" label එකත් එක්ක                |
| inm-v7           | Send it only if it isn’t "v7"                 | "v7" නෙවෙයි නම් විතරක් එවන්න                      |
| not-modified-v7  | 304: still "v7", no body                      | 304: තාම "v7", body නැහැ                     |
| read-version     | What version is product 42?                   | Product 42 මොන version එකද?                  |
| version-8        | Version 8                                     | Version 8                                    |
| ok-v8            | The Kettle, labelled "v8"                     | Kettle එක, "v8" label එකත් එක්ක                |
| get-br           | Get product 42, compressed if you can         | Product 42 දෙන්න, පුළුවන් නම් compress කරලා       |
| ok-br            | Brotli bytes, labelled "v8-br"                | Brotli bytes, "v8-br" label එකත් එක්ක          |
| inm-v8           | Send it only if it isn’t "v8"                 | "v8" නෙවෙයි නම් විතරක් එවන්න                      |
| not-modified-v8  | 304: still "v8", no body                      | 304: තාම "v8", body නැහැ                     |
| fetch-plain      | Kai’s code calls fetch()                      | Kai ගේ code එක fetch() call කරනවා            |
| seen-200         | The code sees 200 and the stored body         | Code එකට පේන්නේ 200 යි තියාගත්ත body එකයි         |
| fetch-own-inm    | fetch() with If-None-Match set by the code    | Code එකම If-None-Match දාපු fetch()           |
| seen-304         | The code sees 304 and an empty body           | Code එකට පේන්නේ 304 යි හිස් body එකයි             |
| x-origin-get     | Get product 42 from the API’s own origin      | API එකේම origin එකෙන් product 42 දෙන්න         |
| x-origin-hidden  | The answer, ETag not exposed                  | උත්තරය, ETag expose කරලා නැහැ                 |
| x-origin-exposed | The answer, ETag exposed                      | උත්තරය, ETag expose කරලා                      |
| put-kai          | Save price 3500, if it’s still "v8"           | මිල 3500 save කරන්න, තාම "v8" නම්               |
| update-v9        | Update, only if the row is still version 8    | Update කරන්න, row එක තාම version 8 නම් විතරක්    |
| updated-v9       | Updated: version 9                            | Update වුණා: version 9                        |
| ok-v9            | Saved, now "v9"                               | Save වුණා, දැන් "v9"                           |
| put-mia          | Save “Steel kettle”, if it’s still "v8"       | “Steel kettle” save කරන්න, තාම "v8" නම්        |
| failed-412       | 412: it changed since you loaded it           | 412: ඔයා load කළාට පස්සේ ඒක වෙනස් වුණා          |
| put-no-check     | Save, without a label                         | Label එකක් නැතුව save කරන්න                     |
| required-428     | 428: send If-Match                            | 428: If-Match එවන්න                           |
| row-v9           | The Kettle, version 9                         | Kettle එක, version 9                         |
| put-mia-v9       | Save “Steel kettle”, if it’s still "v9"       | “Steel kettle” save කරන්න, තාම "v9" නම්        |
| update-v10       | Update, only if the row is still version 9    | Update කරන්න, row එක තාම version 9 නම් විතරක්    |
| updated-v10      | Updated: version 10                           | Update වුණා: version 10                       |
| ok-v10           | Saved, now "v10"                              | Save වුණා, දැන් "v10"                          |
| get-img          | Get the Kettle’s photo                        | Kettle එකේ photo එක දෙන්න                     |
| ok-img-a1        | The photo, labelled "5f2-a1"                  | Photo එක, "5f2-a1" label එකත් එක්ක             |
| ok-img-c7        | The photo, labelled "5f2-c7"                  | Photo එක, "5f2-c7" label එකත් එක්ක             |
| inm-a1           | Send it only if it isn’t "5f2-a1"             | "5f2-a1" නෙවෙයි නම් විතරක් එවන්න                  |
| inm-c7           | Send it only if it isn’t "5f2-c7"             | "5f2-c7" නෙවෙයි නම් විතරක් එවන්න                  |
| inm-hash         | Send it only if it isn’t "3f9a"               | "3f9a" නෙවෙයි නම් විතරක් එවන්න                    |
| not-modified-img | 304: still "3f9a", no body                    | 304: තාම "3f9a", body නැහැ                   |
| img-from-cache   | The photo, from the browser cache             | Photo එක, browser cache එකෙන්                 |
| put-kai-no-check | Save price 3500, no check                     | මිල 3500 save කරන්න, check නැහැ                |
| update-blind-kai | Set the price to 3500                         | මිල 3500 කරන්න                                 |
| updated          | Updated                                       | Update වුණා                                   |
| ok-saved         | Saved                                         | Save වුණා                                     |
| put-mia-no-check | Save the old copy with the new name, no check | අලුත් නම එක්ක පරණ copy එක save කරන්න, check නැහැ |
| update-blind-mia | Set the name, and the old price 3700          | නම දාන්න, පරණ මිල 3700 එකත් එක්ක                 |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge             | English                  | සිංහල                     |
| ----------------- | ------------------------ | ------------------------ |
| kettle-v7         | Kettle · version 7       | Kettle · version 7       |
| etag-v7-strong    | ETag: "v7" · strong      | ETag: "v7" · strong      |
| kept-v7           | kept, labelled "v7"      | "v7" එක්ක තියාගත්තා         |
| weak-same-meaning | W/ = same meaning only   | W/ = තේරුම විතරයි සමාන      |
| stale-10-min      | 10 min later · stale     | විනාඩි 10 පස්සේ · stale     |
| inm-v7            | If-None-Match: "v7"      | If-None-Match: "v7"      |
| v7-matches-304    | "v7" matches → 304       | "v7" ගැළපෙනවා → 304      |
| 304-fresh         | 304 · no body · fresh    | 304 · body නැහැ · fresh  |
| price-changed-v8  | price changed → v8       | මිල වෙනස් → v8             |
| v7-not-v8-200     | "v7" ≠ "v8" → 200        | "v7" ≠ "v8" → 200        |
| new-copy-v8       | new copy, "v8"           | අලුත් copy එක, "v8"        |
| version-column    | version column: 8        | version column: 8        |
| from-db-v8        | from DB: "v8"            | DB එකෙන්: "v8"            |
| or-hash           | or hash of body: "3f9a"  | හෝ body hash: "3f9a"     |
| or-file-time      | or file time + size      | හෝ file time + size      |
| accepts-br        | accepts br, gzip         | br, gzip බාරගන්නවා        |
| br-body           | br body: "v8-br"         | br body: "v8-br"         |
| plain-body        | plain body: "v8"         | plain body: "v8"         |
| vary-encoding     | Vary: Accept-Encoding    | Vary: Accept-Encoding    |
| nginx-weak        | gzip by nginx: W/"v8"    | nginx gzip: W/"v8"       |
| cdn-may-keep      | CDN may keep: s-maxage   | CDN තියාගන්න: s-maxage     |
| asks-for-42       | asks for product 42      | product 42 ඉල්ලනවා        |
| cdn-stale-asks    | stale · asks with "v8"   | stale · "v8" එක්ක අහනවා   |
| v8-matches-304    | "v8" matches → 304       | "v8" ගැළපෙනවා → 304      |
| fresh-mia-200     | fresh again → Mia: 200   | ආයෙත් fresh → Mia: 200    |
| 200-from-cdn      | 200 from the CDN         | CDN එකෙන් 200             |
| inm-v8            | If-None-Match: "v8"      | If-None-Match: "v8"      |
| cdn-304-itself    | answers 304 itself       | තනියම 304 දෙනවා           |
| 304-on-wire       | 304 on the wire          | wire එකේ 304             |
| fetch-saw-200     | fetch() saw 200 + body   | fetch() දැක්කේ 200+body   |
| own-inm-304       | own If-None-Match → 304  | තමන්ම If-None-Match→304   |
| etag-null         | cross-origin: etag null  | cross-origin: etag null  |
| expose-etag       | Expose-Headers: ETag     | Expose-Headers: ETag     |
| etag-readable     | etag: "v8" ✓             | etag: "v8" ✓             |
| editing-v8        | editing Kettle, "v8"     | Kettle edit කරනවා, "v8"  |
| put-if-match-v8   | PUT · If-Match: "v8"     | PUT · If-Match: "v8"     |
| v8-matches-saved  | "v8" matches → saved     | "v8" ගැළපෙනවා → save     |
| price-3500-v9     | price 3500 · version 9   | මිල 3500 · version 9      |
| v8-not-v9-412     | "v8" ≠ "v9" → 412        | "v8" ≠ "v9" → 412        |
| 412-changed       | 412: changed by someone  | 412: කවුරුහරි වෙනස් කළා      |
| put-no-if-match   | PUT · no If-Match        | PUT · If-Match නැහැ      |
| no-if-match-428   | no If-Match → 428        | If-Match නැහැ → 428      |
| reloads-v9        | reloads "v9", reapplies  | "v9" reload, ආයෙත් දානවා  |
| put-if-match-v9   | PUT · If-Match: "v9"     | PUT · If-Match: "v9"     |
| v9-matches-saved  | "v9" matches → saved     | "v9" ගැළපෙනවා → save     |
| steel-kettle-v10  | Steel kettle · v10       | Steel kettle · v10       |
| saved-v10         | saved ✓ "v10"            | save වුණා ✓ "v10"         |
| time-size-a1      | time + size: "5f2-a1"    | time + size: "5f2-a1"    |
| time-size-c7      | time + size: "5f2-c7"    | time + size: "5f2-c7"    |
| inm-a1            | If-None-Match: "5f2-a1"  | If-None-Match: "5f2-a1"  |
| no-match-200      | no match → 200 again     | ගැළපෙන්නේ නැහැ → 200      |
| full-download     | full download ×{count}   | මුළු download ×{count}     |
| hash-3f9a         | hash: "3f9a"             | hash: "3f9a"             |
| 3f9a-matches-304  | "3f9a" matches → 304     | "3f9a" ගැළපෙනවා → 304    |
| 304-nothing       | 304 · nothing downloaded | 304 · download නැහැ      |
| put-3500-no-check | PUT price 3500, no check | PUT මිල 3500, check නැහැ  |
| price-3500-saved  | price 3500 · saved       | මිල 3500 · save වුණා       |
| put-old-no-check  | PUT old copy, no check   | PUT පරණ copy, check නැහැ |
| price-3700-again  | price 3700 again ✗       | ආයෙත් මිල 3700 ✗           |
| kai-change-lost   | Kai’s change: lost       | Kai ගේ වෙනස නැති වුණා      |
