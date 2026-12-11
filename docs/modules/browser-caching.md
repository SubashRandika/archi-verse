# Module script: Browser Caching, the desk, the bookshelf and the library

- **Status:** Script approved (2026-12-11, all ten review items) and built (2026-12-11), Phase 7.
- **Plan approved** 2026-12-11, with all eight decisions:
  - eight steps, and two scenarios. One of them has changed since the plan: see Review 4;
  - the analogy: homework. The desk is the memory cache, the bookshelf is the disk cache, and the library is the server;
  - a new six-part scene, with no new shapes;
  - the service worker mentioned in step 3's text, but not drawn;
  - code as HTTP headers and short browser JavaScript. Nothing is added to the project's dependencies;
  - a fact check against saved and newly downloaded docs;
  - a tryout in Playwright's Chromium, against servers on this computer only;
  - one-line pointers, not lessons, for HTTP Cache-Control, ETag, Service Worker Cache and Prefetching.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- HTTP Cache-Control teaches what a server's headers say. This module teaches what one browser does with them: which of its caches answers, and what the buttons do.
- **Fact check (2026-12-11)**, against sources saved in `.playwright-mcp/bc-facts/`:
  - **MDN:** HTTP caching, the back/forward cache, `pageshow`, `unload`, `transferSize` and `deliveryType`.
  - **web.dev:** the back/forward cache, and the HTTP cache guide.
  - **Chrome docs** (Chrome for Developers): cache partitioning, the end of `unload`, `no-store` with the back/forward cache, and the DevTools Network reference.
  - **Perf Calendar:** "A Tale of Four Caches" (2016).
  - _(tried out)_ means checked here in **Chromium 159** (the one Playwright uses) with a real profile on disk, against small local servers: `.playwright-mcp/bc-tryout/`. Firefox and Safari weren't tried.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

## Changes made while building

No approved explanation was changed. These details are new since the script was approved:

- **Step 4's example** is shown as plain text, because its comments were being coloured as HTTP.
- **"It's fine here"** opens by saying that Kai is a developer today, because the learner doesn't see the scenario's introduction.

---

## Learning objectives

After this module, the learner can:

1. Tell a browser's caches apart: memory, disk, and back/forward.
2. Say which one is asked first, and how long each one keeps things.
3. Explain what Reload and hard reload really ask for, and what they leave alone.
4. Keep the Back button instant, and refresh what might have changed.
5. Explain why two sites don't share a copy of the same file.
6. Plan for copies that disappear early.
7. Find out where a file came from, and test the way a returning visitor would.

## The running example

| Thing        | Value (illustrative)                                                                                                         |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| The page     | Kai has the shop's site open in a browser                                                                                    |
| The files    | `app.1a2b.js` (the shop's code), `logo.svg`, `lib.js` (a library that a news site uses too) and `style.css`                  |
| In the story | Kai's homework. The atlas (a file) can be open on the desk (memory), on the bookshelf (disk), or at the library (the server) |

## The scene

| Part               | Shape   | Label              | Shown  | Role                                                           |
| ------------------ | ------- | ------------------ | ------ | -------------------------------------------------------------- |
| Kai's page         | client  | Kai's page         | always | The shop's site, open in Kai's browser. Label below            |
| Memory cache       | cache   | Memory cache       | always | The desk: what this page has already loaded                    |
| Disk cache         | cache   | Disk cache         | always | The bookshelf: the HTTP cache, kept on disk                    |
| Shop server        | service | Shop server        | always | The library: where the files really come from                  |
| Back/forward cache | cache   | Back/forward cache | always | Whole pages, paused. Dimmed except in step 5 and its scenario  |
| News page          | client  | News page          | always | A page from another site. Dimmed except in step 6. Label below |

**Wires:** Kai's page → Memory cache → Disk cache → Shop server, in the order they're asked. Kai's page → Back/forward cache and News page → Disk cache are hidden until a step uses them.

**Layout** (look-dev screenshots: `.playwright-mcp/bc/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): the four main parts run left to right, from near to far. The back/forward cache is above Kai's page, and the news page is below the disk cache. No wires cross and nothing overlaps.

**No engine change and no new shapes:** packets, statuses and badges.

---

## Chapter 1: Three places to look

### Step 1. The bookshelf

**Scene:** Kai opens the shop for the first time (at Kai's page: “needs app.1a2b.js”). The browser hasn't got it (amber, at the Disk cache: “not here: MISS”), so the Shop server sends it (at the Shop server: “asked, just once”). A copy stays on the disk (at the Disk cache: “kept on disk ✓”). The next day, Kai comes back, and the copy's still there (at the Disk cache: “here it is: HIT”; at Kai's page: “there in 2 ms ✓”).

#### Beginner

> You need the big atlas for your homework. The first time, you walk all the way to the library. Then you put it on your bookshelf at home. Tomorrow, you just reach out, and there it is. No walk!

> **Like in real life:** saving songs on your phone, so you don't have to download them every time.

#### Advanced

> - **This is what people usually mean by "the browser cache".** It's the HTTP cache, kept on disk, and it follows `Cache-Control` (HTTP Cache-Control).
> - **It lasts.** A file took 15 ms the first time. After closing the browser and opening it again, it took 2 ms, and the server had been asked once _(tried out)_.
> - **It keeps answers, not pages.** Each file is kept on its own, and found by its address.
> - **With no `Cache-Control`, the browser guesses:** about a tenth of the time since the file last changed (MDN). The scenario "Works on my computer" shows what can go wrong.

> **Example:**
>
> ```http
> GET /app.1a2b.js HTTP/1.1
>
> HTTP/1.1 200 OK
> Cache-Control: max-age=31536000
>
> (the next visit: no request at all)
> ```

**Terms:** Disk cache

### Step 2. On the desk

**Scene:** Kai's page shows the same logo in three places (at Kai's page: “one logo, three times”). The first one comes from the Shop server (at the Shop server: “asked, just once”), and now it's in memory (at the Memory cache: “logo: on the desk now”). The other two come from there. Then Kai goes to a different site, and it's cleared away (at the Memory cache: “gone with the page”).

#### Beginner

> While you're doing your homework, the atlas stays open on your desk. Need it again? Just look down! You don't even have to reach for the shelf. But when you've finished, the desk gets cleared.

> **Like in real life:** keeping the remote control next to you while you're watching, and putting it away afterwards.

#### Advanced

> - **It holds what the page has already loaded** (Perf Calendar). Three `<img>` tags with one address asked the server once. Another one, added later, took half a millisecond _(tried out)_.
> - **It ignores `Cache-Control`** (Perf Calendar). That picture said `no-cache`, and still wasn't checked until the next page _(tried out)_.
> - **It's soon gone.** In Chromium 159, it could still answer on the shop's next page. After a visit to another site, or in a new tab, the disk answered instead _(tried out)_.
> - **You can't control it.** Its rules are "not well-defined in specifications" (Perf Calendar), so browsers differ.

> **Example:**
>
> ```text
> <img src="/logo.svg">
> <img src="/logo.svg">
> <img src="/logo.svg">
>
> three pictures, one request
> ```

**Terms:** Memory cache

### Step 3. Who's asked first?

**Scene:** Kai's page needs three things. The logo's on the desk (at the Memory cache: “1st: the logo, here”). The shop's code isn't, but it's on the shelf (at the Disk cache: “2nd: app.1a2b.js, here”). Today's deals aren't in either, so only they go all the way to the Shop server (at the Shop server: “3rd: only the deals”).

#### Beginner

> Where's the atlas? First, you look on the desk. Not there? Look on the shelf. Not there either? All right then, shoes on, and off to the library!

> **Like in real life:** looking for your glasses. On your nose first, then on the table, then upstairs.

#### Advanced

> - **Memory, service worker, disk, network.** That's the order (Perf Calendar). The service worker is only asked if the site has one (Service Worker Cache).
> - **The first one that can answer, does.** A page used one picture three times, and its service worker was asked once _(tried out)_.
> - **The further away, the slower.** Memory took under 1 ms here, and the disk 2 ms _(tried out)_. A real network takes tens or hundreds (general).
> - **An address isn't always enough.** In memory, the kind of request has to match too (Perf Calendar). The page had a `no-cache` picture, but `fetch()` still asked the server about it _(tried out)_.

> **Example:**
>
> ```text
> the page wants /logo.svg
>
> 1  memory cache    what's loaded
> 2  service worker  your own rules
> 3  disk cache      Cache-Control
> 4  network         the server
> ```

**Terms:** Cache layers

## Chapter 2: The buttons

### Step 4. Reload, and really reload

**Scene:** Kai presses Reload (at Kai's page: “reload”). The browser asks the Shop server whether the page has changed (at the Shop server: “the page: no change”), and takes the files from the disk (at the Disk cache: “files: from here”). Then Kai presses hard reload (at Kai's page: “hard reload”). Now the disk isn't used (amber, at the Disk cache: “skipped”), and the Shop server sends everything (at the Shop server: “all of it, again”).

#### Beginner

> Is your atlas still the right one? You phone the library: "Is mine still the newest?" "Yes!" That's a reload. A hard reload is different. You forget all the books you've got, and go and fetch every one of them again. That takes much longer!

> **Like in real life:** asking the waiter whether your soup's the right one. Or sending the whole meal back, and ordering it again.

#### Advanced

> - **Reload checks the page.** It's sent with `max-age=0` and the page's ETag, even if the copy was still fresh _(tried out)_.
> - **It doesn't check fresh files.** The script wasn't asked about _(tried out)_. Chrome stopped doing that, but other browsers may still do it (MDN).
> - **A hard reload** (Ctrl+Shift+R, or Cmd+Shift+R) asks for the page and its files again, with `no-cache` _(tried out)_.
> - **But not for everything.** A `fetch()` made after the page had loaded was still answered from the cache _(tried out)_. So a hard reload doesn't prove that your data is new.

> **Example:**
>
> ```http
> // reload
> GET /deals HTTP/1.1
> Cache-Control: max-age=0
> If-None-Match: "v1"
>
> // hard reload
> GET /deals HTTP/1.1
> Cache-Control: no-cache
> ```

**Terms:** Hard reload · Revalidation

### Step 5. The Back button

**Scene:** Kai's choosing a kettle, and has picked a colour (at Kai's page: “filter: red”). Kai opens one to look at it. The page isn't thrown away. It's paused, whole, in the back/forward cache (at the Back/forward cache: “paused, just as it was”). Kai presses Back, and there it is (at Kai's page: “filter: still red ✓”), with nothing to load (at the Shop server: “not asked”).

#### Beginner

> You're doing a jigsaw, and somebody calls you for dinner. If you put it back in the box, you'll have to start again. But if you leave it on the table, just as it is, you can come back and carry on from the very same piece!

> **Like in real life:** pausing a film. Press play, and it carries on from the same place.

#### Advanced

> - **It keeps the whole page, paused:** "a snapshot of the entire page in memory, including the JavaScript heap" (web.dev). After Back, a running counter carried on from 9, and the server wasn't asked _(tried out)_.
> - **It's worth having.** One page visit in ten on a computer, and one in five on a phone, is Back or Forward (web.dev).
> - **Without it, the JavaScript starts again.** The page's files still came from the disk, even though the page said `no-cache`. But the counter went back to 0 _(tried out)_.
> - **What can stop it:** a `fetch()` that isn't finished, `no-store`, or in Firefox, an `unload` listener (web.dev). Chrome doesn't run `unload` any more, so use `pagehide`. DevTools can test a page: Application, then Back/forward cache.

> **Example:**
>
> ```text
> addEventListener("pageshow", (e) => {
>   if (e.persisted) {
>     // it was paused, and it's back
>   }
> });
>
> ✗ addEventListener("unload", save);
> ✓ addEventListener("pagehide", save);
> ```

**Terms:** Back/forward cache

## Chapter 3: In a real app

### Step 6. A shelf for each site

**Scene:** the shop uses a library file, and there's a copy on the disk (at the Disk cache: “lib.js, for the shop”). In another tab, Kai reads the news, and that site uses the very same file. But it may not have the shop's copy (amber, at the Disk cache: “not for the news: MISS”). The Shop server's asked again (at the Shop server: “asked again”), and the news gets its own (at the News page: “its own copy ✓”).

#### Beginner

> Every school subject has its own shelf. The atlas on the history shelf isn't for geography, so for geography, you fetch another one, exactly the same. It sounds silly! But this way, nobody can peep at your history shelf to find out what you've been reading.

> **Like in real life:** two people sharing a flat, each with their own milk in the fridge.

#### Advanced

> - **The site is part of the key.** In Chrome, a copy is found by the site in the address bar, the site of the frame, and the file's address (Chrome docs).
> - **It's for privacy.** If sites shared copies, one could tell where you'd been by how fast a file arrived (Chrome docs).
> - **So a popular library isn't "already there".** Loading it from a public CDN doesn't save the download any more. Serving it yourself saves a connection, too (general).
> - **What's shared:** `shop` and `www.shop` used one copy. `news` fetched its own, and so did a frame of the shop inside the news _(tried out, with Chrome's setting switched on)_.

> **Example:**
>
> ```text
> address bar | frame | file
>
> shop        | shop  | /lib.js
> news        | news  | /lib.js
> news        | shop  | /lib.js
>
> one file, three copies
> ```

**Terms:** Cache partitioning

### Step 7. The shelf is full

**Scene:** Kai looks at page after page of pictures, and they're all kept, until there's no more room (red, at the Disk cache: “no more room ✗”). Something has to go (amber, at the Disk cache: “app.1a2b.js: thrown out”). When Kai comes back to the shop, it isn't there, although it was meant to be kept for a year (amber, at the Disk cache: “app.1a2b.js: MISS”). So it's fetched again (at the Shop server: “asked again”). It takes longer, but nothing breaks (at Kai's page: “slower, but it works ✓”).

#### Beginner

> The bookshelf's full! To fit a new book in, an old one has to go back to the library, and you don't get to choose which. So one day you reach for the atlas, and it's gone. Never mind. You know the way to the library!

> **Like in real life:** a full wardrobe. To fit in a new coat, an old one has to go.

#### Advanced

> - **`max-age` is a maximum, not a promise.** A copy can be thrown out early, or the visitor can clear the cache (web.dev).
> - **Files go one at a time,** when the cache needs the space (Perf Calendar). So part of your site may be there, and part of it not.
> - **A private window starts empty.** After one was closed, the next one fetched everything again _(tried out)_.
> - **So a cache is a bonus.** Make sure that the site works, and is quick enough, for somebody who has nothing (general).

> **Example:**
>
> ```text
> Cache-Control: max-age=31536000
>
> in theory   kept for a year
> really      until there's no room,
>             or it's cleared,
>             or the window's private
> ```

**Terms:** Eviction

### Step 8. See for yourself

**Scene:** Kai opens the browser's developer tools (at Kai's page: “DevTools: open”), which say where each file came from. The logo was in memory (at the Memory cache: “(memory cache)”), the code was on the disk (at the Disk cache: “(disk cache)”), and the deals have a size, because they were downloaded (at the Shop server: “a size, such as 20 kB”).

#### Beginner

> Every book has a little sticker on it: "from the desk", "from the shelf" or "from the library". Want to know why your homework took so long? Just look at the stickers!

> **Like in real life:** the tracking page that shows you everywhere your parcel has been.

#### Advanced

> - **In DevTools,** look at the Size column in the Network panel: "(memory cache)", "(disk cache)", or a size (HTTP Cache-Control).
> - **In code,** `transferSize` is 0 for a copy from a cache, 300 for one that was checked, and more for a download (MDN). Here, those were 0, 300 and 20,304 _(tried out)_.
> - **Beware of other sites' files.** They say 0 too, unless they send `Timing-Allow-Origin` (MDN).
> - **Measure real visitors.** Your own browser has been everywhere before, or has its cache switched off (general).

> **Example:**
>
> ```text
> const all = performance
>   .getEntriesByType("resource");
>
> for (const e of all) {
>   const n = e.transferSize;
>   const how = n === 0 ? "cache"
>     : n === 300 ? "checked"
>     : "downloaded";
>   console.log(e.name, how);
> }
> ```

**Terms:** transferSize

---

## Scenarios

### The basket that went back (branches from step 5)

This scenario has two steps.

1. **Back to an old basket.**
   - _Scene:_ Kai's page says that the basket's empty (at Kai's page: “basket: 0”). Kai opens the Mug, and the list is paused (at the Back/forward cache: “paused, just as it was”). Kai adds the Mug (at the Shop server: “basket: 1”), and presses Back. The paused page comes back, just as it was. And that's the trouble (red, at Kai's page: “basket: 0 ✗”).
   - _Beginner:_ You left your jigsaw on the table, with a note: "No biscuits left." While you were out, somebody bought some. But when you come back, the note still says there aren't any!
   - _Advanced:_ **A paused page doesn't know that time has passed.** With one thing in the basket, it still showed 0 _(tried out)_. **`no-cache` doesn't help.** The page comes from memory, so nothing is checked (web.dev). **It can be worse than a wrong number:** after signing out, Back might show a private page to the next person (web.dev).
   - _Example:_

     ```text
     the list          basket: 0
     open the Mug      the list is paused
     add the Mug       server: 1
     Back              the list: 0 ✗
     ```

   - _Everyday example:_ coming home from holiday to a calendar that still says it's last month.
   - _Terms:_ Back/forward cache · Stale copy

2. **Check when you're back.**
   - _Scene:_ this time, the page notices that it was paused (at Kai's page: “I was paused: check!”). It asks the Shop server (at the Shop server: “basket: 1”), and shows the right number (at Kai's page: “basket: 1 ✓”).
   - _Beginner:_ When you come back to your jigsaw, look in the biscuit tin before you believe the note.
   - _Advanced:_ **Listen for `pageshow`.** If `persisted` is true, the page was paused, so ask again for anything that might have changed. Then it showed 1 _(tried out)_. **If someone has signed out, reload the page** (web.dev). **Leave the rest alone.** Refresh a whole list, and people may lose the thing they were going back to (Chrome docs).
   - _Example:_

     ```text
     addEventListener("pageshow", (e) => {
       if (!e.persisted) return;
       if (signedOut()) location.reload();
       else refreshBasket();
     });
     ```

   - _Everyday example:_ reading your messages when you get back to your desk, before you carry on.
   - _Terms:_ Back/forward cache

### Works on my computer (branches from step 8)

This scenario has two steps. Today, Kai is one of the shop's developers.

1. **It's fine here.**
   - _Scene:_ the shop mends its style file, but keeps the name (at the Shop server: “style.css, fixed”). Kai tests it with "Disable cache" ticked in DevTools (at the Disk cache: “switched off”), and it looks right (at Kai's page: “cache off: looks right ✓”). Then Kai closes DevTools, and sees what everybody else sees. The disk still has the old one (red, at the Disk cache: “old style.css: HIT”; at Kai's page: “the old style ✗”).
   - _Beginner:_ The library has a new book of sums, because the old one had a mistake. You go to the library every single time, so yours is right. But everyone else has the old one at home on the shelf, mistake and all!
   - _Advanced:_ **"Disable cache" shows you a first visit** (Chrome docs), so nobody has tested a second one. Over three visits, the server was asked three times. Without it, once _(tried out)_. **No `Cache-Control` doesn't mean no caching.** The browser guessed, because the file hadn't changed for 100 days. **Your logs won't show it:** a browser that doesn't ask leaves no trace (general).
   - _Example:_

     ```text
     style.css, with no Cache-Control,
     last changed 100 days ago

     cache off  3 visits, asked 3 times
     cache on   3 visits, asked once
     ```

   - _Everyday example:_ a cook who only ever tastes the soup while it's hot.
   - _Terms:_ Heuristic caching

2. **Test like a visitor.**
   - _Scene:_ now the file's name changes when it does (at the Shop server: “style.8c1d.css”). Kai leaves the cache on, and opens the old version first, as a visitor would have. Then Kai opens the new one. The disk doesn't have that name (at the Disk cache: “new name: MISS”), so it's fetched (at Kai's page: “the new style ✓”).
   - _Beginner:_ Try it the way everyone else does. Put the old book on your shelf first, and then see which one you end up with. And if the new book has a new name on the cover, nobody will mix them up!
   - _Advanced:_ **Always send `Cache-Control`** (MDN): `no-cache` for the page, and a hash in the names of its files (HTTP Cache-Control, step 7). **Test twice:** once with the cache off, and once with the old version already in it. **The second time, use a link,** not a hard reload, which skips the very thing you're testing (step 4).
   - _Example:_

     ```text
     ✓ open the old version
     ✓ deploy the new one
     ✓ open it again, from a link

     ✗ hard reload
     ✗ Disable cache
     ```

   - _Everyday example:_ trying your key from the outside, before you shut the door.
   - _Terms:_ Content hash

---

## Components

### Kai's page (client)

- **Purpose:**
  - _Beginner:_ Kai, doing homework at the desk.
  - _Advanced:_ the shop's site, open in a tab. Each file it needs is looked for in the nearest cache first. It can be paused when Kai leaves, and brought back with the Back button.
- **Technologies:** any modern browser.

### Memory cache (cache)

- **Purpose:**
  - _Beginner:_ the desk. What you're using now is lying open on it.
  - _Advanced:_ files that the page has already loaded, held in memory. It's the fastest cache and the shortest-lived, and it doesn't follow `Cache-Control`.
- **Technologies:** built into every browser, each in its own way.

### Disk cache (cache)

- **Purpose:**
  - _Beginner:_ the bookshelf at home. Books stay on it until there's no more room.
  - _Advanced:_ the HTTP cache. It follows `Cache-Control`, survives closing the browser, and keeps each site's copies apart.
- **Technologies:** the HTTP cache in every browser.

### Back/forward cache (cache)

- **Purpose:**
  - _Beginner:_ the table where you leave your jigsaw, just as it is.
  - _Advanced:_ whole pages, paused in memory with their JavaScript, ready for the Back and Forward buttons. Also called the bfcache.
- **Technologies:** Chrome (since version 96), Firefox and Safari.

### Shop server (service)

- **Purpose:**
  - _Beginner:_ the library. It's a long walk, but it has every book.
  - _Advanced:_ where the files really come from. Its headers say how long a browser may keep them.
- **Technologies:** any web server, or a CDN.

### News page (client)

- **Purpose:**
  - _Beginner:_ a different school subject, with a shelf of its own.
  - _Advanced:_ a page from another site, in the same browser. It can use the same file as the shop, but not the shop's copy.
- **Technologies:** any modern browser.

## Glossary (all terms used above)

Back/forward cache · Cache layers · Cache partitioning · Content hash · Disk cache · Eviction · Hard reload · Heuristic caching · Memory cache · Revalidation · Stale copy · transferSize

## Review

1. **Sources.** All 13 pages were downloaded. Points marked _(general)_: real network times (step 3), serving your own libraries (step 6), planning for an empty cache (step 7), measuring real visitors (step 8), and logs (a scenario). _Recommended: keep them._

2. **Illustrative values:** the file names, the red filter, the basket and the 20 kB. The times were measured on this computer, where the server is very close, so the real difference between disk and network is much bigger. _Recommended._

3. **Most behaviour was tried out in Chromium 159.** The text says _(tried out)_, and other browsers aren't claimed unless a source says so. _Recommended._

4. **One scenario has changed.** The plan had "The page that forgot", where an old `unload` listener stops Back from working. But Chrome finished retiring `unload` in October 2026, and in the tryout it no longer stopped anything. "The basket that went back" replaces it: it's a problem in every browser, and both its halves were tried out. `unload` keeps one bullet, in step 5. _Recommended._

5. **"Works on my computer" has no Mia.** Kai is the developer, and sees both sides on one laptop, because the scene has no second visitor. _Recommended._

6. **Cache partitioning was switched off in this Chromium,** so the tryout switched it on, as Chrome's own docs explain. Chrome has had it since version 86, and the text says what was done. _Recommended._

7. **The memory cache's source is from 2016,** because nobody specifies it. It says the cache ends with the page. Today's Chromium kept it a little longer, and step 2 says so. _Recommended._

8. **Nothing could be made to leave a full cache** in the tryout, even with a size limit, so step 7's throwing-out rests on the docs. The private window was tried out. _Recommended._

9. **Boundaries:** HTTP Cache-Control has the headers, guessing and file names; ETag has checking; Service Worker Cache has a site's own rules and its storage limits; Prefetching will have fetching early. _Recommended._

10. **Not covered** (one line at most, or not at all): preload and prefetch, the old HTTP/2 push cache, the JavaScript code cache, `localStorage`, IndexedDB, and how each browser decides what to throw out. _Recommended._
