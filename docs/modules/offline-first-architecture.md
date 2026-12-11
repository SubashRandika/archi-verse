# Module script: Offline-First Architecture, the notebook and the post

- **Status:** Script approved (2026-12-11, all ten review items) and built (2026-12-11), Phase 7.
- **Plan approved** 2026-12-11, with all eight decisions:
  - eight steps, and two scenarios: "The letter that blocks the post" (from step 4) and "The morning that vanished" (from step 8);
  - the example: Kai counts stock in the shop's basement, with no signal, and Mia counts upstairs. The analogy: a notebook and the post;
  - a new six-part scene, with no new shapes;
  - conflicts stay introductory. Offline Synchronization and CRDT will have the details;
  - code in the style of `idb`, a small library that makes IndexedDB readable. Nothing is added to the project's dependencies;
  - a fact check against saved and newly downloaded docs;
  - a tryout in Playwright's Chromium, against a server on this computer only;
  - one-line pointers, not lessons, for Service Worker Cache, Network-First Strategy, Idempotency, Retry and Exponential Backoff, ETag and Optimistic Updates.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- The caching modules are about _reading_ without a network. This module is about _working_ without one, and catching up later.
- **Fact check (2026-12-11)**, against sources saved in `.playwright-mcp/of-facts/` (and `sw-facts/` from earlier modules):
  - **MDN:** Using IndexedDB, Background Synchronization, `StorageManager.persist()`, `crypto.randomUUID()`, and storage quotas.
  - **Android docs:** "Build an offline-first app", from Android Developers. It's about phone apps, but the ideas are the same.
  - **Ink & Switch:** "Local-first software", an essay from 2019.
  - **web.dev:** persistent storage. **WebKit:** its storage time limits. **idb:** the library's README.
  - _(tried out)_ means checked here in **Chromium 159** (the one Playwright uses), against a small local server: `.playwright-mcp/of-tryout/`. Firefox and Safari weren't tried.
  - _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

## Changes made while building

No approved explanation was changed. These details are new since the script was approved:

- **With no signal** (step 8, and "All gone"), the wire between Sync and the Shop server is shown broken.
- **Step 5:** Sync's amber badge goes away once the answer arrives, because nothing's wrong any more.
- **"One bad letter"** also shows “3 letters waiting” after the first one has gone.
- **Captions** for the code examples, and the two scenarios' one-line descriptions in the menu.
- **The scenarios** play their messages a little faster than the steps, because they have more trips to show.

---

## Learning objectives

After this module, the learner can:

1. Explain why an app that asks the server first stops working without one.
2. Make a database on the device the one place the app reads and writes.
3. Queue changes in an outbox, so that neither the change nor its letter can be lost alone.
4. Send the queue safely: in order, from one place, as often as needed.
5. Make resending harmless with an ID made on the device.
6. Fetch other people's changes, including deletions.
7. Recognise a conflict, and choose between last-one-wins, merging and asking.
8. Decide what should work offline, and protect what hasn't been sent.

## The running example

| Thing        | Value (illustrative)                                                                                                                                         |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| The app      | A web app for counting the shop's stock, on Kai's phone and on Mia's                                                                                         |
| The place    | Kai counts in the basement, where there's no signal. Mia counts upstairs                                                                                     |
| The stock    | Ten mugs, to begin with, and some plates                                                                                                                     |
| In the story | Kai has a notebook (the local database) and a tray of letters (the outbox). The post (sync) takes the letters to the shop's office (the server), when it can |

## The scene

| Part           | Shape    | Label          | Shown  | Role                                                                                |
| -------------- | -------- | -------------- | ------ | ----------------------------------------------------------------------------------- |
| Kai's app      | mobile   | Kai's app      | always | What Kai sees and taps                                                              |
| Local database | database | Local database | always | The notebook: the stock, kept on Kai's phone                                        |
| Outbox         | document | Outbox         | always | The tray of letters: changes that haven't been sent. Label below                    |
| Sync           | gateway  | Sync           | always | The post: the part of the app that sends changes, and fetches new ones. Label below |
| Shop server    | service  | Shop server    | always | The shop's office, with everybody's stock                                           |
| Mia's app      | mobile   | Mia's app      | always | The same app, on Mia's phone. Dimmed except in steps 6 and 7. Label below           |

**Wires:** Kai's app → Local database; Kai's app → Outbox → Sync → Shop server; Shop server → Mia's app. Sync → Local database and Kai's app → Shop server are hidden until a step uses them.

**Kai's app, the local database, the outbox and sync are all on Kai's phone.** In real life, the outbox is usually kept in the same database. It has its own place in the scene because it has its own job.

**Layout** (look-dev screenshots: `.playwright-mcp/of/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): Kai's app on the left, its database above, the outbox and sync below, and the Shop server on the right, with Mia's app under it. The only two wires that cross are never shown together.

**No engine change and no new shapes:** packets, lost messages, statuses, badges and broken links.

---

## Chapter 1: Write it down here first

### Step 1. No signal, no work

**Scene:** this app saves straight to the server. Kai counts some new mugs (at Kai's app: “3 more mugs”) and presses Save. But there's no signal in the basement (red, at the Shop server: “can’t be reached ✗”). The app waits (amber, at Kai's app: “saving…”), and waits, and then gives up (red, at Kai's app: “count lost ✗”).

#### Beginner

> You've got something lovely to tell Granny, so you ring her up. But nobody answers! You ring, and ring, and ring. And by the time Granny's home, you've forgotten what it was.

> **Like in real life:** a shop where the till stops working when the internet does, so nobody can buy anything.

#### Advanced

> - **The only real copy is on the server.** A change "must be sent to the server, otherwise it 'didn't happen'" (Ink & Switch).
> - **So every tap waits.** With a server that took 300 ms, reading took 312 ms and saving took 309 _(tried out)_. With no signal, neither one works.
> - **It isn't only basements.** Lifts, tunnels and busy networks do it too (Android docs).
> - **A cache isn't enough.** It lets Kai _look_ without a network (Network-First Strategy). To _save_ without one, a change needs somewhere to go.

> **Example:**
>
> ```text
> async function save(change) {
>   showSpinner();
>   // no signal? then it's gone
>   await fetch("/api/stock", {
>     method: "POST",
>     body: JSON.stringify(change),
>   });
>   hideSpinner();
> }
> ```

**Terms:** Online-first

### Step 2. The notebook

**Scene:** now there's a database on Kai's phone. Kai counts the mugs (at Kai's app: “3 more mugs”), and the app writes it down there (at the Local database: “mugs: 13 ✓”). It's done at once (at Kai's app: “saved in 7 ms ✓”), and nobody had to ask the Shop server (at the Shop server: “not asked”).

#### Beginner

> Keep a notebook in your pocket! When you've got something to tell Granny, write it down straight away. It doesn't matter whether she's at home. And if you want to know what you wrote, just look in your notebook.

> **Like in real life:** a waiter who writes your order down, instead of running to the kitchen after every dish.

#### Advanced

> - **The app talks to the local database, and to nothing else.** It's "the canonical source of truth for the app" (Android docs). Reading and writing both happen there.
> - **In a browser, that's IndexedDB.** `localStorage` stops at 5 MiB (MDN), and makes the page wait while it works (general).
> - **It's quick.** Saving took 7 ms, and reading less than 1 _(tried out)_.
> - **It stays.** After closing the browser, with the server switched off, it was all still there _(tried out)_. The app's own files have to be kept as well (Service Worker Cache).

> **Example:**
>
> ```text
> const db = await openDB("stock", 1, {
>   upgrade(db) {
>     db.createObjectStore("items");
>     db.createObjectStore("outbox", {
>       keyPath: "n",
>       autoIncrement: true,
>     });
>   },
> });
> await db.put("items", 13, "mugs");
> ```

**Terms:** Source of truth · IndexedDB

### Step 3. The outbox

**Scene:** the shop has to find out, too. So each time Kai counts something, the app does two things at once. It writes the new number down (at the Local database: “mugs: 13 ✓”), and puts a letter in the outbox (at the Outbox: “1 letter waiting”). Kai counts the plates as well (at the Outbox: “2 letters waiting”). The app's honest about it (at Kai's app: “saved here, not sent yet”).

#### Beginner

> Writing it in your notebook isn't enough, because Granny can't see your notebook. So each time you write something down, you write her a letter too, and put it in a tray by the door. Always both! Never just one.

> **Like in real life:** a raffle ticket in two halves. You keep one, and the other goes in the box.

#### Advanced

> - **Both, or neither.** Put both in one transaction. When one was broken off halfway, nothing was saved _(tried out)_.
> - **With two transactions, you can lose the letter.** The page closed in between, so the count was saved but would never have been sent _(tried out)_.
> - **Don't wait for the network inside one.** IndexedDB closes a transaction that's waiting for something else (idb), so a `fetch()` in the middle broke it _(tried out)_.
> - **Write down what Kai did,** such as "+3 mugs", not how many there are now. Step 7 shows why.

> **Example:**
>
> ```text
> const tx = db.transaction(
>   ["items", "outbox"], "readwrite");
>
> tx.objectStore("items")
>   .put(13, "mugs");
> tx.objectStore("outbox").add({
>   id: crypto.randomUUID(),
>   item: "mugs", add: 3,
> });
>
> await tx.done; // both, or neither
> ```

**Terms:** Outbox · Transaction

## Chapter 2: Get it there safely

### Step 4. When the post goes

**Scene:** Kai comes back upstairs, where there's a signal. Sync takes the letters out, one at a time (at Sync: “oldest first”). The Shop server answers the first one (at the Shop server: “+3 mugs: got it”), and only then does it leave the outbox (at the Outbox: “1 letter waiting”). The second one goes the same way (at the Outbox: “empty ✓”), and Kai can see that it's done (at Kai's app: “all sent ✓”).

#### Beginner

> The post goes when it can. That might be soon, or it might be tomorrow. The letters go in the order you wrote them, one at a time. And you only take one out of the tray when Granny says, "I've got it!"

> **Like in real life:** the queue at a post office. One at a time, and first come, first served.

#### Advanced

> - **Try often:** when the app opens, after each change, on the `online` event, and now and then. If it doesn't work, wait a bit longer each time (Retry and Exponential Backoff).
> - **One at a time, in order.** Five changes sent all at once ended up wrong nine times out of ten. One after another, never _(tried out)_.
> - **From one place.** Two open tabs sent every letter twice. A lock, `navigator.locks`, stopped that _(tried out)_.
> - **Background Sync** can send things after the app's been closed. But it's still experimental (MDN), so think of it as a bonus.

> **Example:**
>
> ```text
> async function sendAll() {
>   const all =
>     await db.getAll("outbox");
>   for (const c of all) {
>     await send(c); // failed? stop
>     await db.delete("outbox", c.n);
>   }
> }
> navigator.locks.request(
>   "sync", sendAll);
> ```

**Terms:** Sync · Background Sync

### Step 5. Posted twice, counted once

**Scene:** Sync sends a letter, and the Shop server counts it (at the Shop server: “+3 mugs: got it”). But the answer gets lost on the way back. Sync can't tell the difference (amber, at Sync: “no answer: send again”), so it sends the same letter again. The Shop server has seen that letter's number before (at the Shop server: “seen it: still 13 ✓”), so it doesn't count it twice. This time the answer arrives (at the Outbox: “empty ✓”).

#### Beginner

> You post a letter: "Three more mugs!" But nobody answers. Did it get lost? You'd better send it again. But what if both of them get there? Then Granny thinks it's six! So put a number on every letter. "Number seven? I've had that one already."

> **Like in real life:** an order number. However many times you ask about it, it's still one pizza.

#### Advanced

> - **A lost answer looks just like a lost letter,** so you have to send it again.
> - **Your browser may do it, even if you don't.** When a connection dropped, the code sent a POST once, and the server got it twice. Chromium had sent it again by itself _(tried out)_.
> - **So give every change an ID, on the phone.** `crypto.randomUUID()` needs no server. Without one, +3 became +6. With one, it stayed +3 _(tried out)_.
> - **It's the change's ID, not the attempt's.** Keep it in the outbox, and send the same one every time. Idempotency has the server's side.

> **Example:**
>
> ```http
> POST /api/stock HTTP/1.1
> Idempotency-Key: 36b8f84d-df4e-4d49
>
> { "item": "mugs", "add": 3 }
>
> 1st time   mugs: 13
> 2nd time   seen it, mugs: 13
> ```

**Terms:** Idempotency key

### Step 6. What did I miss?

**Scene:** while Kai was downstairs, Mia took the plates off the list (at Mia's app: “plates: removed”). Kai's phone doesn't know (amber, at the Local database: “plates: still here”). So Sync asks for everything since the last change it saw (at Sync: “what’s new since 41?”). The Shop server sends only that, with a note to say that the plates have gone (at the Shop server: “2 changes, now at 43”). Sync writes it all in the database (at the Local database: “up to date ✓”).

#### Beginner

> While you were in the basement, things went on without you. So when you come up, ask: "What's new?" And people have to tell you about things that have gone, too! Or your notebook will go on saying that there are plates.

> **Like in real life:** coming back to school after being ill, and asking what you've missed.

#### Advanced

> - **Ask for what's changed, not for everything.** The server numbers each change. The phone keeps the last number it saw, and asks for the rest.
> - **A deletion needs a note.** Something that isn't there can't tell you that it's gone. Without a note, Kai's phone kept the plates. With one, they went _(tried out)_. The note's called a tombstone.
> - **Into the database first.** The screen shows what's there, so it updates by itself (Android docs).
> - **Send before you fetch,** so that what's arriving can't hide what Kai has just done (general).

> **Example:**
>
> ```text
> GET /api/changes?since=41
>
> {
>   "now": 43,
>   "changes": [
>     { "id": "mugs", "count": 13 },
>     { "id": "plates", "gone": true }
>   ]
> }
> ```

**Terms:** Tombstone

## Chapter 3: In a real app

### Step 7. Two people, one number

**Scene:** there were ten mugs. Kai finds two more (at Kai's app: “10, so now 12”). Mia, upstairs, finds five more (at Mia's app: “10, so now 15”). Both of them send the total. The Shop server keeps the last one it gets, and Kai's two mugs are lost (red, at the Shop server: “15, should be 17 ✗”). Then they do it again, but this time they send what they found (at Kai's app: “+2”; at Mia's app: “+5”). Now it doesn't matter who's first (at the Shop server: “17 ✓”).

#### Beginner

> There were ten mugs. You find two more, so you write "twelve". Mia finds five more, and writes "fifteen". Granny gets both letters. Who's right? Neither of you! There are seventeen. So don't write how many there are. Write what you found: "two more!"

> **Like in real life:** a shopping list that two people share. "Add milk" and "add eggs" both work. Two different whole lists don't.

#### Advanced

> - **Last write wins** is a common rule: keep whichever change is newest (Android docs). It's simple, and it loses things. Here, it made 15 _(tried out)_.
> - **It also trusts everybody's clock.** When Kai's was a day fast, Kai's older "12" beat Mia's newer "15" _(tried out)_.
> - **So send what happened, not the result.** "+2" and "+5" made 17 _(tried out)_, in either order.
> - **Sometimes people really disagree,** such as two new names for one shelf. Then keep both, and ask (general). ETag shows how to notice. Offline Synchronization and CRDT will go further.

> **Example:**
>
> ```text
> both start at 10
>
> "now it's 12", "now it's 15"  → 15 ✗
> "+2", "+5"                    → 17 ✓
> ```

**Terms:** Conflict · Last write wins

### Step 8. What should work offline?

**Scene:** Kai's back in the basement. Looking at the stock works (at the Local database: “stock list: works”), and so does counting (at the Outbox: “counts: sent later”). But paying for an order can't wait for the post (amber, at the Shop server: “paying: needs a signal”), and the app says so (amber, at Kai's app: “pay when you’re upstairs”).

#### Beginner

> You can read your notebook anywhere, and you can write a letter anywhere. But can you buy an ice cream by letter? No! For that, you have to be at the shop. So for each thing, ask: "Can this wait for the post?"

> **Like in real life:** on a plane, you can write an email. You just can't make a phone call.

#### Advanced

> - **Reading is the minimum.** An app doesn't have to save changes offline to be offline-first (Android docs).
> - **Some things have to be online:** a payment, or the last one in stock. Say so, or switch the button off (Android docs).
> - **Show where each change is:** saved here, sent, or in need of help (general).
> - **Decide early.** It's "difficult to retrofit" (Ink & Switch). It's worth it for notes, lists and work out of doors, but not for a page that people read once (general).

> **Example:**
>
> ```text
> look at the stock  offline
> count              offline, sent later
> rename a shelf     offline, may clash
> pay for an order   online only
> ```

**Terms:** Offline-first

---

## Scenarios

### The letter that blocks the post (branches from step 4)

This scenario has two steps.

1. **One bad letter.**
   - _Scene:_ there are four letters waiting (at the Outbox: “4 letters waiting”). The first one goes. But the second one's for a shelf that's been taken down, so the Shop server refuses it (red, at the Shop server: “422: no such shelf”). Sync tries again (amber, at Sync: “again, and again…”), and it's refused again. Everything behind it has to wait (red, at the Outbox: “3 letters stuck ✗”).
   - _Beginner:_ One letter has the wrong address. The post brings it back. You send it off again, and back it comes! And because the letters go in order, all the others wait behind it. For ever!
   - _Advanced:_ **A refusal isn't a failure.** With no signal, it may work next time. A 422 never will. **Order makes it worse.** After five tries, one letter had gone, and three never would _(tried out)_. **Nobody can see it.** To Kai, everything looks saved (general).
   - _Example:_

     ```text
     1  +3 mugs         sent
     2  +1 on shelf 9   422, 422, 422…
     3  +2 plates       waiting
     4  +5 forks        waiting
     ```

   - _Everyday example:_ a car that's broken down, at the front of a narrow street.
   - _Terms:_ Outbox

2. **Put it to one side.**
   - _Scene:_ this time, Sync notices that it's been refused (at Sync: “422: put it aside”), and goes on with the others (at the Shop server: “3 letters: got them ✓”). The bad one's kept (amber, at the Outbox: “1 needs help”), and Kai's asked about it (amber, at Kai's app: “please check one count”).
   - _Beginner:_ If a letter comes back, don't just send it off again. Put it in a special tray, post all the others, and then ask, "What's wrong with this one?"
   - _Advanced:_ **Sort the answers.** No answer, or a 5xx: stop, and try later. Most 4xx: put it aside, and carry on. That way, three of the four went, with one request each _(tried out)_. **A 401 is different:** Kai has to sign in again, and then it can go. **Don't throw it away quietly.** Keep it, and ask (general). **Be careful with the ones behind it.** They may need the one that failed (general).
   - _Example:_

     ```text
     const res = await send(c);

     if (res.ok) await remove(c);
     else if (tryLater(res)) break;
     else await putAside(c, res);

     // try later: 5xx, 401, 408 and 429
     ```

   - _Everyday example:_ putting the hard question to one side in a test, and going back to it.
   - _Terms:_ Dead-letter queue

### The morning that vanished (branches from step 8)

This scenario has two steps.

1. **All gone.**
   - _Scene:_ Kai counts all morning in the basement, and nothing has been sent (at the Outbox: “40 letters waiting”). At lunch, the phone's short of space, so Kai clears the browser's data. The stock's gone (red, at the Local database: “all gone ✗”), and so are the letters (red, at the Outbox: “all gone ✗”). And the shop never heard a thing (amber, at the Shop server: “heard nothing”).
   - _Beginner:_ You wrote in your notebook all morning, and filled your tray with letters. Then, before the post came, somebody tidied up, and threw it all away!
   - _Advanced:_ **Until it's sent, there's only one copy.** Clearing the site's data emptied the outbox too _(tried out)_. **The browser may clear it itself:** when space runs out (web.dev), or in Safari, after seven days of use without a visit to the site (WebKit). **It's rare, though.** People clear it themselves far more often (web.dev). **A private window** forgets it all when it's closed _(tried out)_.
   - _Example:_

     ```text
      9:00  Kai starts counting
     12:00  40 changes, none sent
     12:05  "Clear browsing data"
     12:06  the phone has nothing,
            and neither has the shop
     ```

   - _Everyday example:_ writing a story all day, and never pressing Save.
   - _Terms:_ Best-effort storage

2. **Don't leave it in the tray.**
   - _Scene:_ now the app sends whenever there's a bit of signal, even on the stairs (at the Shop server: “38 letters: got them ✓”). It also asks the browser to keep its data (at the Local database: “asked to keep this”). When Kai tries to sign out with two letters left (at the Outbox: “2 letters waiting”), it checks first (amber, at Kai's app: “2 not sent. Sign out?”).
   - _Beginner:_ Don't wait until the evening. Post your letters every time you go past the postbox! And before you tidy up, look in the tray.
   - _Advanced:_ **Send at every chance.** What's been sent can't be lost with the phone. **Ask to keep it:** `navigator.storage.persist()`, when Kai saves something, not when the page opens (web.dev). It may say no, as it did here _(tried out)_, so don't rely on it. **Check before you clear.** Count the outbox before signing out (general).
   - _Example:_

     ```text
     // after Kai's first count
     await navigator.storage.persist();

     async function signOut() {
       const n = await db.count("outbox");
       if (n && !(await ask(n))) return;
       await clearEverything();
     }
     ```

   - _Everyday example:_ copying your holiday photos to a computer every evening, not at the end.
   - _Terms:_ Persistent storage

---

## Components

### Kai's app (mobile)

- **Purpose:**
  - _Beginner:_ Kai, with a lot to tell Granny, and no phone signal.
  - _Advanced:_ the screens Kai sees. They read from the local database and write to it, and never wait for the network.
- **Technologies:** any web app, such as a Progressive Web App.

### Local database (database)

- **Purpose:**
  - _Beginner:_ the notebook in your pocket. Everything's in there, wherever you are.
  - _Advanced:_ the stock, kept on the phone in IndexedDB. It's the only place the app reads from, so the app works with or without a network.
- **Technologies:** IndexedDB, idb, Dexie.

### Outbox (document)

- **Purpose:**
  - _Beginner:_ the tray by the door, with letters waiting for the post.
  - _Advanced:_ the changes that haven't reached the server yet, in order, each with its own ID. It's filled in the same transaction as the data.
- **Technologies:** an IndexedDB object store.

### Sync (gateway)

- **Purpose:**
  - _Beginner:_ the post. It takes your letters to Granny, and brings hers back.
  - _Advanced:_ the part of the app that talks to the server. It sends the outbox, one change at a time, and fetches what others have changed.
- **Technologies:** `fetch()`, Web Locks, Background Sync.

### Shop server (service)

- **Purpose:**
  - _Beginner:_ Granny's house, where all the letters go.
  - _Advanced:_ everybody's stock, put together. It remembers which changes it has seen, and numbers them, so that each phone can ask for what it's missed.
- **Technologies:** any web server with a database.

### Mia's app (mobile)

- **Purpose:**
  - _Beginner:_ somebody else who writes to Granny.
  - _Advanced:_ the same app on another phone, with a database and an outbox of its own. Its changes can clash with Kai's.
- **Technologies:** any web app, such as a Progressive Web App.

## Glossary (all terms used above)

Background Sync · Best-effort storage · Conflict · Dead-letter queue · Idempotency key · IndexedDB · Last write wins · Offline-first · Online-first · Outbox · Persistent storage · Source of truth · Sync · Tombstone · Transaction

## Review

1. **Sources.** All ten pages were downloaded. Points marked _(general)_: `localStorage` making the page wait (step 2), sending before fetching (step 6), asking when people disagree (step 7), what's worth it (step 8), and some details in the scenarios. _Recommended: keep them._

2. **Illustrative values:** the mugs and plates, change numbers 41 to 43, the 40 letters and the times of day. The "7 ms", and all the other times, were measured on this computer. _Recommended._

3. **Most behaviour was tried out in Chromium 159.** The text says _(tried out)_, and other browsers aren't claimed unless a source says so. _Recommended._

4. **The story is told with Granny.** The plan's analogy was a notebook and the post to the shop. For a five-year-old, letters to Granny are easier to picture. The scene and the Advanced text still talk about the shop. _Recommended._ Alternative: letters to the shop.

5. **Step 5 says that a browser can send a POST twice by itself.** It's surprising, so it was checked again, separately. It happened when a connection that was already open dropped. _Recommended._

6. **Background Sync wasn't tried.** It's switched off in Playwright's Chromium, so step 4 relies on MDN, and calls it a bonus. _Recommended._

7. **The outbox has its own place in the scene,** although it usually lives in the same database. The script and its description say so. _Recommended._

8. **"The morning that vanished" starts with Kai clearing the data,** rather than the browser doing it, because the docs say that's far more common. _Recommended._

9. **Boundaries:** Service Worker Cache has the app's own files; Idempotency has the server's side of step 5; Retry and Exponential Backoff has waiting longer each time; ETag has noticing a conflict; Offline Synchronization and CRDT will have merging; Optimistic Updates will have showing a change before it's confirmed. _Recommended._

10. **Not covered** (one line at most, or not at all): changing the database's structure in a new version, encryption, files and photos, syncing between phones without a server, and ready-made sync services. _Recommended._
