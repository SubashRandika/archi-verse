# Module script: ETag, the version stickers

- **Status:** Script approved (2026-12-09, all ten review items) and built (2026-12-09), Phase 7.
- **Plan approved** 2026-12-09, with all five decisions:
  - the analogy: version stickers on the drawings on a classroom wall;
  - seven parts: Kai's browser, Browser cache, Mia's browser, CDN, Shop server, Shop server 2 and Products DB, with Shop server 2's wires drawn only in the scenario "Two servers, two labels";
  - two scenarios: "Two servers, two labels" (from step 3) and "Last write wins" (from step 7);
  - steps 1–2 as a short recap of HTTP Cache-Control (step 3) and HTTP Protocol, with pointers back to them;
  - downloading the docs, and trying the claims out against a local Node server.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- It's the second module of category 9 (Caching Architecture). It picks up HTTP Cache-Control's step 3 ("Stale, then checked") and uses the same shop and product (`/api/products/42`, the Kettle, `ETag: "v7"`). CDN Caching, Stale-While-Revalidate and Cache Invalidation stay their own modules.
- **Fact check (2026-12-09)**, against sources saved in `.playwright-mcp/etag-facts/`:
  - **RFC 9110** (HTTP Semantics): weak and strong validators (§8.8.1), `Last-Modified` (§8.8.2), `ETag`, how it's made and compared (§8.8.3), `If-Match` (§13.1.1), `If-None-Match` (§13.1.2), `If-Modified-Since` (§13.1.3), the order preconditions are checked in (§13.2.2), `304` (§15.4.5) and `412` (§15.5.13).
  - **RFC 9111** (HTTP Caching): sending and handling validation requests (§4.3.1, §4.3.2), freshening with a `304` (§4.3.4), and dropping copies after a write (§4.4).
  - **RFC 6585** §3: `428 Precondition Required`.
  - **The Fetch Standard:** the HTTP-cache fetch steps (revalidation, and a request with its own conditional headers switching to `no-store`).
  - **MDN:** `ETag`, `If-Match`, `If-None-Match`, `304`, `412`, `428`, `Access-Control-Expose-Headers`, and the conditional requests guide.
  - **Apache** `FileETag` (core docs), the **nginx** `etag` directive and the nginx changes file (1.7.3), the **`etag` npm package** README (jshttp), and the **Next.js** `generateEtags` page.
  - _(tried out)_ means checked here in Chromium 159 against a small Node server: `.playwright-mcp/etag-verify.mjs`, results in `etag-verify.log`. The server's own `412` and `428` answers follow RFC 9110 §13.2.2 as written in that script; they show the flow, not a browser behaviour.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

---

## Learning objectives

After this module, the learner can:

1. Say what an ETag is, and tell a strong ETag from a weak one (`W/`).
2. Follow a conditional `GET`: `If-None-Match`, then `304` or `200`, and say why `ETag` wins over `Last-Modified`.
3. Choose how a server makes its ETags (version, hash, file time and size), and see what goes wrong when servers disagree.
4. Handle compressed copies: one strong ETag per encoding, or a weak one.
5. Explain what a CDN does with ETags, and what `fetch()` shows the front end.
6. Stop two editors from overwriting each other with `If-Match`, `412` and `428`, and design the conflict screen.

## The running example

| Thing        | Value (illustrative)                                                                                        |
| ------------ | ----------------------------------------------------------------------------------------------------------- |
| The shop     | the same shop as HTTP Cache-Control. Kai and Mia both work there and edit its product pages                 |
| The product  | `/api/products/42`, the Kettle, price 3900, `ETag: "v7"`, `Cache-Control: max-age=600`                      |
| Version 8    | in step 2 the price changes to 3700, and the label becomes `"v8"`                                           |
| Two editors  | in step 7 Kai sets the price to 3500 (`"v9"`) while Mia renames it "Steel kettle" (`"v10"` after step 8)    |
| Labels       | `"v8"` from the database's version column, `"3f9a"` from a hash of the body, `"5f2-a1"` from file size+time |
| The API      | at `api.shop.example`, called from the shop's pages at `shop.example` (step 6)                              |
| In the story | the ETag is the sticker on a drawing, the cache is your photo of it, the server is the teacher              |

## The scene

| Part          | Shape    | Label         | Shown                            | Role                                                                        |
| ------------- | -------- | ------------- | -------------------------------- | --------------------------------------------------------------------------- |
| Kai's browser | client   | Kai's browser | always                           | Kai's page and code (`fetch()`)                                             |
| Browser cache | cache    | Browser cache | always                           | Kai's browser's own cache. It stores the ETag and sends `If-None-Match`     |
| Mia's browser | client   | Mia's browser | always                           | A second person: shares the CDN's copy (step 5), edits at the same time (7) |
| CDN           | cache    | CDN           | always                           | A shared cache in front of the shop. Passes requests on until step 5        |
| Shop server   | service  | Shop server   | always                           | The origin server. Makes the ETag, answers `304`, `412` and `428`           |
| Shop server 2 | service  | Shop server 2 | always, wired only in a scenario | A second copy of the server, in "Two servers, two labels". Label below      |
| Products DB   | database | Products DB   | always                           | The product rows, with a version column                                     |

**Wires:** Kai's browser → Browser cache → CDN → Shop server → Products DB, and Mia's browser → CDN: always drawn. CDN → Shop server 2: drawn only in the scenario "Two servers, two labels".

**What you can see:** a check is a short trip. A `304` packet carries no body, and the badge says so. Writes go all the way to the Shop server, through both caches.

**Layout** (look-dev screenshots: `.playwright-mcp/etag/look-dark-end.png`, `look-light-mid.png`, with every wire and a badge of 24 characters on every part): Kai's browser and its cache on the left, Mia's browser below them; the CDN in the middle; the two Shop servers on the right of it, one above the other; the Products DB on the far right. Mia's and Shop server 2's labels sit below them. Nothing overlaps in either theme.

**No engine change and no new shapes:** packets, statuses, badges and hidden wires (as in Multi-Factor Authentication). One badge uses a count: "full download ×{count}".

---

## Chapter 1: A label for each version

### Step 1. A sticker on every version

**Scene:** Kai opens the Kettle's page. The request goes through the browser cache and the CDN to the Shop server, which reads the row (at the Products DB: “Kettle · version 7”). The server labels its answer (at the Shop server: “ETag: "v7" · strong”), and the browser cache keeps the copy with its label (at the Browser cache: “kept, labelled "v7"”). A weak label would carry a `W/` (at the Shop server: “W/ = same meaning only”). The CDN passes the request on; step 5 shows its side.

#### Beginner

> The teacher hangs drawings on the classroom wall, and every drawing has a little sticker with a number. When she draws a picture again, it gets a new sticker. You take a photo of drawing number 7, and you remember the number. Sometimes the teacher uses a special sticker with a “W” on it. It means “this looks the same, even if I traced it again”.

> **Like in real life:** the version number on a printed timetable: “Edition 7”.

#### Advanced

> - **An opaque label:** the server picks a quoted string. Clients store it and send it back, and never read anything into it (RFC 9110 §8.8.3).
> - **Strong, the default:** changes whenever the bytes of a `200` body would change (§8.8.1).
> - **Weak, `W/"v7"`:** may stay the same for changes the server counts as equivalent. A server MUST mark a label `W/` if it isn't strong (§8.8.3).
> - **Two ways to compare:** strong comparison needs two strong labels with the same text, weak comparison only the same text (§8.8.3.2). Cache checks use weak, edits use strong (steps 2 and 7).
> - **Recap:** HTTP Protocol introduced `ETag`, and HTTP Cache-Control (step 3) showed the check. This module goes into the details.

> **Example:**
>
> ```text
> "v7"   vs "v7"     strong ✓ weak ✓
> W/"v7" vs "v7"     strong ✗ weak ✓
> W/"v7" vs W/"v7"   strong ✗ weak ✓
> W/"v7" vs W/"v8"   strong ✗ weak ✗
> ```

**Terms:** Entity tag (ETag) · Strong validator · Weak validator

### Step 2. Still the same?

**Scene:** ten minutes later the copy is stale (at the Browser cache: “10 min later · stale”). The browser cache asks with its label (at the Browser cache: “If-None-Match: "v7"”). The server compares (at the Shop server: “"v7" matches → 304”), and only headers come back (at the Browser cache: “304 · no body · fresh”). Then the price changes (at the Products DB: “price changed → v8”). At the next check the labels differ (at the Shop server: “"v7" ≠ "v8" → 200”), and the whole new copy comes back (at the Browser cache: “new copy, "v8"”).

#### Beginner

> The next day you show the teacher your photo: “Is drawing 7 still the newest?” She looks at the wall: still sticker 7. “Yes, keep your photo!” That's a very short answer. A week later she has drawn it again, with sticker 8. So you take a new photo.

> **Like in real life:** asking the bus driver “Is this still the 7 o'clock timetable?” instead of picking up a new one.

#### Advanced

> - **`If-None-Match: "v7"`** means “send it only if it isn't v7”. If it is, the server MUST answer `304 Not Modified` for a `GET` (RFC 9110 §13.1.2), with headers only (§15.4.5).
> - **No match:** a normal `200`, with the new body and the new label.
> - **What a `304` carries:** the `ETag`, `Cache-Control`, `Date` and `Vary` the `200` would have had (§15.4.5). The cache updates its stored headers with them (RFC 9111 §4.3.4).
> - **Weak labels work here:** `If-None-Match` uses weak comparison, so `W/"v7"` still gets a `304` (§13.1.2).
> - **`Last-Modified` and `If-Modified-Since`** do the same with a date, to the second. When a request carries both, the server MUST ignore the date (§13.1.3). Chromium sends both if it stored both _(tried out)_.

> **Example:**
>
> ```http
> GET /api/products/42 HTTP/1.1
> If-None-Match: "v7"
>
> HTTP/1.1 304 Not Modified
> ETag: "v7"
> Cache-Control: max-age=600
> ```

**Terms:** Conditional request · 304 Not Modified · Last-Modified

### Step 3. Making the label

**Scene:** the Shop server can make its label in different ways. From the database (at the Products DB: “version column: 8”; at the Shop server: “from DB: "v8"”). From the answer itself (at the Shop server: “or hash of body: "3f9a"”). Or, for plain files, from the file's time and size (at the Shop server: “or file time + size”).

#### Beginner

> How does the teacher pick the number? She can count: drawing 7, drawing 8. Or she can look at the drawing very closely and write a code that only that exact drawing gets. Or she can write when she finished it and how big it is. The important thing: the same drawing always gets the same sticker, and a changed drawing always gets a new one.

> **Like in real life:** a book's edition number, or its ISBN.

#### Advanced

> - **The server decides how** (RFC 9110 §8.8.3.1): a revision number, a hash of the content, file attributes, or a fine-grained timestamp.
> - **A version column:** cheap, and the server can answer `304` without building the body (general).
> - **A hash of the body:** always right, but the body has to be built first, so it saves bandwidth, not server work. The `etag` npm package makes strong labels from strings and weak ones from file stats (its README). Next.js makes ETags for every page by default (`generateEtags`).
> - **File time and size:** what Apache (`FileETag MTime Size`, its default) and nginx use for files on disk. Cheap, but two copies of a file can get different labels (scenario "Two servers, two labels").
> - **The rule:** the same content gets the same label, changed content a new one. A label that changes too often wastes downloads. One that doesn't change shows old data (general).

> **Example:**
>
> ```text
> // version column
> etag = `"v${row.version}"`  // "v8"
> // hash of the body
> etag = `"${sha1(body)}"`    // "3f9a…"
> // Apache, a file on disk
> ETag: "5f2-a1"   (size-time)
> ```

**Terms:** Hash · Version column

---

## Chapter 2: Labels on the way

### Step 4. Compressed copies

**Scene:** Kai's browser accepts compressed answers (at Kai's browser: “accepts br, gzip”). The server sends brotli bytes, which differ from the plain ones, so they get their own label (at the Shop server: “br body: "v8-br"”). A browser that asks for plain text gets the other one (at the Shop server: “plain body: "v8"”). The browser cache knows to keep the two apart (at the Browser cache: “Vary: Accept-Encoding”). Some servers mark the label weak instead (at the Shop server: “gzip by nginx: W/"v8"”).

#### Beginner

> The teacher makes a tiny folded copy of drawing 8 for your pocket. It's the same picture, but folded, so it isn't exactly the same paper. She gives it its own sticker, “8-folded”. Or she uses a “W” sticker that means “same picture”.

> **Like in real life:** the same film on a DVD and as a download. Same film, different files.

#### Advanced

> - **A strong label means exact bytes,** and compressed bytes differ. So each encoding needs its own strong label (RFC 9110 §8.8.1, and the example in §8.8.3.3 with `"123-a"` and `"123-b"`).
> - **Or call it weak:** a label shared by the gzip and the plain copy is weak by definition (§8.8.1). nginx changes strong labels to weak when it changes a response, for example with gzip (nginx 1.7.3).
> - **`Vary: Accept-Encoding`** tells caches to keep the copies apart (HTTP Cache-Control, step 4).
> - **Weak breaks edits:** `If-Match` uses strong comparison, so a weak label never matches and every edit gets `412` (§13.1.1). Compressing a response can break safe saves without anyone noticing (general).

> **Example:**
>
> ```http
> GET /api/products/42 HTTP/1.1
> Accept-Encoding: br, gzip
>
> HTTP/1.1 200 OK
> Content-Encoding: br
> ETag: "v8-br"
> Vary: Accept-Encoding
> ```

**Terms:** Content coding · Vary

### Step 5. The CDN checks too

**Scene:** the shop now lets the CDN keep product 42 too (at the Shop server: “CDN may keep: s-maxage”). Mia opens the page (at Mia's browser: “asks for product 42”). The CDN's copy is stale, so it asks the server with its label (at the CDN: “stale · asks with "v8"”; at the Shop server: “"v8" matches → 304”). It gives Mia the whole copy (at the CDN: “fresh again → Mia: 200”; at Mia's browser: “200 from the CDN”). Then Kai's browser cache checks its own copy (at the Browser cache: “If-None-Match: "v8"”), and the CDN answers that itself (at the CDN: “answers 304 itself”).

#### Beginner

> Now there's a helper with a big photo album in the hallway. When Mia wants drawing 8, the helper first asks the teacher “Is 8 still the newest?”, then shows Mia the whole photo. When you ask the helper about your own photo, he can say “Yes, 8 is still the newest” himself, without walking to the classroom.

> **Like in real life:** a library that checks with the publisher for a new edition, so you only have to ask the library.

#### Advanced

> - **Shared caches check too:** with a stale copy, the CDN sends its own `If-None-Match` to the server (RFC 9111 §4.3.1). nginx's proxy cache does this since 1.7.3.
> - **A cache answers checks itself:** with a fresh copy, it compares the browser's `If-None-Match` with its own label and can answer `304` (RFC 9111 §4.3.2).
> - **`If-Match` isn't for caches:** a cache passes it on to the origin server (§4.3.2).
> - **One label for everyone:** the CDN passes the server's label on unchanged, so every server behind it must make the same label for the same content (scenario "Two servers, two labels").

> **Example:**
>
> ```text
> Mia → CDN    GET
> CDN → shop   If-None-Match: "v8"
> shop → CDN   304
> CDN → Mia    200 + body
> Kai → CDN    If-None-Match: "v8"
> CDN → Kai    304, no trip
> ```

**Terms:** Shared cache · Revalidation

### Step 6. What the front end sees

**Scene:** Kai's code calls `fetch()`. The browser cache's copy is stale, so it checks and gets a `304` (at the Browser cache: “304 on the wire”), but the code sees an ordinary answer (at Kai's browser: “fetch() saw 200 + body”). When the code sends `If-None-Match` itself, it sees the real thing (at Kai's browser: “own If-None-Match → 304”). From another origin the label is hidden (at Kai's browser: “cross-origin: etag null”) until the server allows it (at the Shop server: “Expose-Headers: ETag”; at Kai's browser: “etag: "v8" ✓”).

#### Beginner

> When your mum checks the photo for you and the teacher says “still the same”, your mum just hands you the photo. You never hear about the check. If you want to hear the teacher's answer yourself, you have to ask her yourself. And the teacher at another school only tells you the sticker number if she says that's allowed.

> **Like in real life:** a parent who renews your library book online. You just see the book stay on your shelf.

#### Advanced

> - **The browser hides its own `304`:** when it checks a stale copy, `fetch()` gets the stored body with status `200` (Fetch Standard, HTTP-cache fetch; _tried out_).
> - **Send `If-None-Match` yourself,** and the request switches to `no-store`. The code sees the real `304`, with an empty body, so it must keep its own copy (Fetch Standard; _tried out_).
> - **Cross-origin, `ETag` is hidden** unless the server sends `Access-Control-Expose-Headers: ETag`. `Last-Modified` is readable without it (MDN; _tried out_).
> - **Your own `If-None-Match` or `If-Match` cross-origin** triggers a preflight, and the server must list it in `Access-Control-Allow-Headers` _(tried out)_.
> - **Data libraries** such as SWR and TanStack Query refetch with plain `fetch()`, so the browser turns a refetch of a stale copy into a check (general; the `fetch()` part _tried out_).

> **Example:**
>
> ```text
> const r = await fetch(url);
> r.status  // 200, even after
>           // a 304 on the wire
> const r2 = await fetch(url, {
>   headers: { "If-None-Match": tag },
> });
> r2.status // 304, empty body
> ```

**Terms:** Exposed header · Cache mode

---

## Chapter 3: Writing safely

### Step 7. Two editors

**Scene:** Kai and Mia both open the Kettle's edit form (at Kai's browser and at Mia's browser: “editing Kettle, "v8"”). Kai saves the price with his label (at Kai's browser: “PUT · If-Match: "v8"”). It matches (at the Shop server: “"v8" matches → saved”; at the Products DB: “price 3500 · version 9”). Then Mia saves her new name with the same old label (at Mia's browser: “PUT · If-Match: "v8"”). Now it doesn't match (at the Shop server: “"v8" ≠ "v9" → 412”), and her save is stopped (amber, at Mia's browser: “412: changed by someone”).

#### Beginner

> You and your friend both want to colour drawing 8. You say “I'm colouring number 8”, finish first, and the teacher puts on sticker 9. Then your friend says “I'm colouring number 8”. The teacher says “Stop! That's not number 8 any more. Look at the new one first.” Nobody's colouring gets lost.

> **Like in real life:** two people editing the same shared document, where the app says “Someone changed this. Reload?”.

#### Advanced

> - **`If-Match: "v8"`** means “only do this if it's still v8”. If it isn't, the server MUST NOT apply the change, and can answer `412 Precondition Failed` (RFC 9110 §13.1.1, §15.5.13).
> - **Strong comparison:** a weak label never matches `If-Match` (§13.1.1).
> - **Checked first:** `If-Match` comes before every other condition (§13.2.2).
> - **Optimistic concurrency:** no locks while people edit. The second save finds the clash (general).
> - **Check and write in one go,** for example `UPDATE … WHERE version = 8`. Otherwise two saves can both pass the check (general).
> - **Caches drop their copy** after a successful `PUT` to that address (RFC 9111 §4.4).

> **Example:**
>
> ```text
> Kai  PUT If-Match "v8" → 200 "v9"
> Mia  PUT If-Match "v8" → 412
> ```

**Terms:** Lost update · Optimistic concurrency · 412 Precondition Failed

### Step 8. Rules for writers

**Scene:** an old admin script tries to save without a label (at Kai's browser: “PUT · no If-Match”), and the server refuses (at the Shop server: “no If-Match → 428”). Mia's screen shows the clash. She reloads the latest copy and puts her name change on top (at Mia's browser: “reloads "v9", reapplies”), then saves with the new label (at Mia's browser: “PUT · If-Match: "v9"”; at the Shop server: “"v9" matches → saved”). Both changes are in (at the Products DB: “Steel kettle · v10”; at Mia's browser: “saved ✓ "v10"”).

#### Beginner

> The teacher makes a new rule: “Tell me the sticker number before you colour, or you can't colour at all.” And when your friend hears “Stop! It changed”, she looks at the new drawing, adds her colours to it, and says the new number. Now both of you have coloured it.

> **Like in real life:** a shared calendar that says “This event was changed. Here's the new version. Save your changes on top?”.

#### Advanced

> - **Require the check:** answer `428 Precondition Required` to a write without `If-Match`, and explain how to retry (RFC 6585 §3). A `428` MUST NOT be cached.
> - **Create safely:** `If-None-Match: *` on a `PUT` means “only if nothing is there yet” (RFC 9110 §13.1.2). If something is, `412`.
> - **The conflict screen:** on a `412`, fetch the latest copy, show what changed, and let the person merge, overwrite or cancel. Then save with the new label (general).
> - **Already done?** If the same change was already applied, the server MAY answer with a success instead of `412` (§13.1.1).
> - **Keep the label with the form's data,** for example in the query cache, and send it back on save (general).

> **Example:**
>
> ```text
> const res = await fetch(url, {
>   method: "PUT",
>   headers: { "If-Match": etag },
>   body,
> });
> // 412 → reload, show the diff
> // 428 → If-Match is missing
> ```

**Terms:** 428 Precondition Required · Conflict resolution

---

## Scenarios

### Two servers, two labels (branches from step 3)

This scenario has two steps.

1. **Different labels.**
   - _Scene:_ the shop adds Shop server 2 behind the CDN, and the CDN takes turns between them (both wires appear). The Kettle's photo `/img/kettle.jpg` was copied to each server at a different moment, so the file times differ (at the Shop server: “time + size: "5f2-a1"”; at Shop server 2: “time + size: "5f2-c7"”). Kai's browser cache checks with the first label, and the check lands on Shop server 2 (at the Browser cache: “If-None-Match: "5f2-a1"”; amber, at Shop server 2: “no match → 200 again”). Every check means a full download (amber, at the Browser cache: “full download ×{count}”, counting to 3).
   - _Beginner:_ Two teachers hang the same drawing in two classrooms. But they write the time they hung it on the sticker, and they hung it at different times. When you ask the other teacher “Is it still 10:00?”, she says “No, mine says 10:02!” and gives you a whole new photo, every time.
   - _Advanced:_ **A label from file time and size** belongs to one copy of the file, not to the content. Two servers with copies made at different moments give two labels, and a check that lands on the other server never matches: `200` and a full download each time (general, from RFC 9110 §8.8.1). **Apache's default used to include the inode** ("INode MTime Size" in 2.3.14 and earlier); 2.4 uses `MTime Size`. An inode number is different on every machine (general). **Even one server can disagree with itself:** the `etag` package warns that Node can round file times differently, so the same file can get different labels (its README). **Fixes:** label by content (`FileETag Digest`, or a hash), copy files with the same times, or use hashed file names with a long `max-age` (HTTP Cache-Control, step 7).
   - _Example:_

     ```text
     server 1  "5f2-a1"  (copied 10:00)
     server 2  "5f2-c7"  (copied 10:02)
     If-None-Match "5f2-a1" → server 2
     → 200, full download
     ```

   - _Everyday example:_ two shops that write the date they put an item on the shelf on its price tag. The same kettle has two different tags.
   - _Terms:_ File ETag

2. **Label by content.**
   - _Scene:_ both servers now make the label from the file's content (at the Shop server and at Shop server 2: “hash: "3f9a"”). The next check lands on Shop server 2 again (at Shop server 2: “"3f9a" matches → 304”), and nothing is downloaded (at the Browser cache: “304 · nothing downloaded”).
   - _Beginner:_ Now both teachers write a code that comes from the drawing itself. Same drawing, same code, in both classrooms. “Still the same!”
   - _Advanced:_ **Same bytes, same hash,** whichever server answers. Apache's `FileETag Digest` hashes the file; for API answers, use a version column or a hash of the body (step 3). Check after each deploy that two servers give the same label for the same address (general).
   - _Example:_

     ```text
     server 1  "3f9a"
     server 2  "3f9a"
     If-None-Match "3f9a" → server 2
     → 304
     ```

   - _Everyday example:_ a barcode. The same product has the same barcode in every shop.
   - _Terms:_ Hash

### Last write wins (branches from step 7)

This scenario has one step.

1. **Nobody checks.**
   - _Scene:_ the shop's editor doesn't send labels. Kai saves his new price (at Kai's browser: “PUT price 3500, no check”; at the Products DB: “price 3500 · saved”). Mia, still looking at the old copy, saves her new name, and her form sends the whole product, old price included (at Mia's browser: “PUT old copy, no check”). The server takes it (red, at the Products DB: “price 3700 again ✗”). Kai's change is gone, and nobody was told (red, at Kai's browser: “Kai's change: lost”).
   - _Beginner:_ You colour the drawing red. Then your friend, who still has an old copy, glues her copy right over yours. Your red is gone, and nobody even noticed!
   - _Advanced:_ **The lost update:** a client reads, changes, and writes back, while someone else changed it in between (RFC 6585 §3). Without a condition, the last `PUT` wins and silently replaces the first. **Fix:** `If-Match` (step 7), and `428` for writes without it (step 8). **`PATCH` with only the changed fields** makes clashes rarer, but two changes to the same field still clash (general).
   - _Example:_

     ```text
     Kai  PUT {price: 3500}         ✓
     Mia  PUT {name: "Steel kettle",
               price: 3700}         ✓
     → price 3700, Kai's change lost
     ```

   - _Everyday example:_ two people saving the same spreadsheet file from email attachments. The second one saved wins.
   - _Terms:_ Lost update

---

## Components

### Kai's browser (client)

- **Purpose:**
  - _Beginner:_ you, looking at the drawing.
  - _Advanced:_ the shop's page and its code. Calls `fetch()`, reads the `ETag` (if exposed), and sends it back with `If-Match` when saving.
- **Technologies:** any modern browser; a Next.js page with `fetch()`, SWR or TanStack Query.

### Browser cache (cache)

- **Purpose:**
  - _Beginner:_ your photo of the drawing, with its sticker number.
  - _Advanced:_ the browser's private HTTP cache. Stores each copy with its `ETag`, sends `If-None-Match` when the copy is stale, and freshens it on a `304`.
- **Technologies:** the HTTP cache built into every browser; DevTools' Network panel shows its answers.

### Mia's browser (client)

- **Purpose:**
  - _Beginner:_ your friend, who wants to see and colour the same drawing.
  - _Advanced:_ a second user. Shares the CDN's copy (step 5) and edits the same product at the same time (step 7).
- **Technologies:** any modern browser.

### CDN (cache)

- **Purpose:**
  - _Beginner:_ the helper with the photo album in the hallway.
  - _Advanced:_ a shared cache. Checks its own stale copies with `If-None-Match`, answers browsers' checks itself, passes `If-Match` on to the server, and drops its copy after a write.
- **Technologies:** Cloudflare, Fastly, Amazon CloudFront, Akamai; nginx as a caching proxy.

### Shop server (service)

- **Purpose:**
  - _Beginner:_ the teacher, who puts the stickers on.
  - _Advanced:_ the origin server. Makes the `ETag`, answers `304` to matching `If-None-Match`, checks `If-Match` before writing, and answers `412` or `428`.
- **Technologies:** Node.js (Express, Fastify, the `etag` package), Next.js route handlers, Spring, ASP.NET Core; Apache or nginx for files.

### Shop server 2 (service)

- **Purpose:**
  - _Beginner:_ a second teacher with the same drawing in another classroom.
  - _Advanced:_ a second copy of the origin server behind the CDN. Shown only in "Two servers, two labels", where it makes a different label for the same file.
- **Technologies:** the same as the Shop server.

### Products DB (database)

- **Purpose:**
  - _Beginner:_ the box where the teacher keeps the real drawings and counts the versions.
  - _Advanced:_ the product rows, each with a version column that goes up on every change. The server builds the label from it, and checks it when writing (`UPDATE … WHERE version = 8`).
- **Technologies:** PostgreSQL, MySQL; an ORM's optimistic locking (a version column).

## Glossary (all terms used above)

304 Not Modified · 412 Precondition Failed · 428 Precondition Required · Cache mode · Conditional request · Conflict resolution · Content coding · Entity tag (ETag) · Exposed header · File ETag · Hash · Last-Modified · Lost update · Optimistic concurrency · Revalidation · Shared cache · Strong validator · Vary · Version column · Weak validator

## Review

1. **All the planned sources were downloaded.** Express's own docs couldn't be fetched (the site has been restructured), so the hash-label point cites the `etag` package's README instead and doesn't name Express. Points marked _(general)_: answering `304` without building the body (step 3), compressing silently breaking saves (step 4), data libraries (step 6), optimistic concurrency and "check and write in one go" (step 7), the conflict screen and keeping the label with the form (step 8), `PATCH` (second scenario), and checking labels after a deploy (first scenario). _Recommended: keep them._

2. **Illustrative values:** the versions `"v7"` to `"v10"`, the prices 3900, 3700 and 3500, "Steel kettle", `"3f9a"`, `"v8-br"`, `"5f2-a1"` and `"5f2-c7"`, the 10 minutes, `api.shop.example`, and "×3" downloads. _Recommended._

3. **Version stickers run through all the steps:** the ETag is the sticker, the browser cache is your photo, the CDN is the helper with the album, the server is the teacher, `If-Match` is “I'm colouring number 8”. _Recommended._

4. **The version moves on:** the price changes in step 2, so steps 3–6 use `"v8"`, and the two editors in step 7 start from `"v8"` (the plan said `"v7"`). Kai's save makes `"v9"`, Mia's makes `"v10"` in step 8. _Recommended: one story, no rewinding._

5. **The CDN only passes requests on until step 5,** where the shop lets it keep product 42 (`s-maxage`). Steps 1–4 stay about the browser and the server. _Recommended._

6. **What trying things out confirmed** (Chromium 159): a stale copy is checked with `If-None-Match` and `fetch()` still sees `200` with the body; your own `If-None-Match` shows the `304` with an empty body; `cache: "no-cache"` checks too; with both labels stored, Chromium sends both `If-None-Match` and `If-Modified-Since`; a weak label is sent back as it was (`W/"v7"`); cross-origin, `ETag` is `null` without `Access-Control-Expose-Headers` but `Last-Modified` is readable. **A surprise:** sending `If-None-Match` or `If-Match` yourself cross-origin needs a preflight, and fails without `Access-Control-Allow-Headers`. _Recommended: say so in steps 6 and 8, as written._

7. **The first scenario uses a file** (`/img/kettle.jpg`), not product 42, because labels from file time and size only exist for files on disk. _Recommended._

8. **Step 4 shows both ways** to label compressed copies: one strong label per encoding (RFC 9110's own example), and nginx's weak label. The warning that weak labels break `If-Match` is in the Advanced text. _Recommended._

9. **The front end** gets step 6 and the save code in step 8. Code is trimmed: no types, no error handling. _Recommended._

10. **Not covered** (one line at most, or not at all): `Range` and `If-Range` (resuming downloads), `If-Unmodified-Since` in detail, WebDAV locks, ETags used for tracking, sub-second file times, and JSON Patch. _Recommended._

## Changes made while building

- **Shop server 2 has one wire, not two.** The scenario serves a file from disk, so Shop server 2 never talks to the Products DB; that wire was dropped. Shop server 2 is always drawn, dimmed when not in focus, because the engine hides wires, not parts. Every step frames all seven parts, so the camera never jumps.
- **The CDN takes turns in "Different labels":** each check carries the label the other server gave, so all three checks miss, and the badge counts "full download ×1" to "×3".
- **After a `304`, Kai's browser gets the stored copy:** the last hop of a check carries the `200` with the stored body, as in step 6.
- **Some Advanced headings were reworded,** because the panel puts a colon after each heading. "`If-None-Match: "v7"`" and "`If-Match: "v8"`" would have read with two colons, so they became "If-None-Match with "v7"" and "If-Match with "v8"". "Vary: Accept-Encoding" became "The Vary header". Two bodies that started with "and…" now start with the fact: "Send If-None-Match yourself: the request switches to no-store, so…" and "A strong label means exact bytes: compressed bytes differ, so…".
- **The parts keep their English names in Sinhala,** as in the other modules.
- **Two Sinhala badges were changed to fit 24 characters:** "fetch() saw 200 + body" became "fetch() දැක්කේ 200+body", and "own If-None-Match → 304" became "තමන්ම If-None-Match→304" (a first draft used "INM", which the module never explains).
