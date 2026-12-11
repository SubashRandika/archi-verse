# Offline-First Architecture module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/offline-first-architecture/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [offline-first-architecture.md](offline-first-architecture.md).

---

## Main path

## Write it down here first · මුලින්ම මෙතන ලියාගන්න

### 1. No signal, no work · Signal නැහැ, වැඩත් නැහැ

**Watch:** This app saves straight to the server. Kai counts some new mugs (“3 more mugs”) and presses Save. But there’s no signal in the basement (“can’t be reached ✗”). The app waits (“saving…”), and waits, and then gives up (“count lost ✗”).

**බලන්න:** මේ app එක save කරන්නේ කෙලින්ම server එකේ. Kai අලුත් mugs ටිකක් ගණන් කරලා (“තව mugs 3ක්”), Save ඔබනවා. ඒත් basement එකේ signal නැහැ (“යන්න බැහැ ✗”). App එක බලාගෙන ඉන්නවා (“save වෙනවා…”), තවත් බලාගෙන ඉන්නවා, අන්තිමට අතහරිනවා (“ගාණ නැති වුණා ✗”).

#### Beginner

**In simple words**

You’ve got something lovely to tell Granny, so you ring her up. But nobody answers! You ring, and ring, and ring. And by the time Granny’s home, you’ve forgotten what it was.

**Like in real life**

A shop where the till stops working when the internet does, so nobody can buy anything.

**සරලව කිව්වොත්**

ආච්චිට කියන්න හරිම ලස්සන දෙයක් තියෙනවා, ඉතින් ඔයා call එකක් ගන්නවා. ඒත් කවුරුත් උත්තර දෙන්නේ නැහැ! ආයෙත් ගන්නවා, ආයෙත් ගන්නවා. ආච්චි ගෙදර එනකොට, කියන්න තිබ්බේ මොකක්ද කියලා ඔයාට අමතක වෙලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Internet එක නැති වුණාම bill දාන machine එකත් වැඩ නොකරන කඩයක්, ඉතින් කාටවත් මුකුත් ගන්න බැහැ.

#### Advanced

**How it works**

- **The only real copy is on the server.** A change “must be sent to the server, otherwise it ‘didn’t happen’” (Ink & Switch).
- **So every tap waits.** With a server that took 300 ms, reading took 312 ms and saving took 309 (tried out). With no signal, neither one works.
- **It isn’t only basements.** Lifts, tunnels and busy networks do it too (Android docs).
- **A cache isn’t enough.** It lets Kai look without a network (Network-First Strategy). To save without one, a change needs somewhere to go.

**Example**

_Straight to the server_

```
async function save(change) {
  showSpinner();
  // no signal? then it’s gone
  await fetch("/api/stock", {
    method: "POST",
    body: JSON.stringify(change),
  });
  hideSpinner();
}
```

**මෙය වැඩ කරන හැටි**

- **ඇත්ත copy එක තියෙන්නේ server එකේ විතරයි:** වෙනසක් “must be sent to the server, otherwise it ‘didn’t happen’” (Ink & Switch).
- **ඉතින් හැම tap එකකටම බලාගෙන ඉන්න වෙනවා:** උත්තර දෙන්න 300 ms යන server එකකින් කියවන්න 312 ms ගියා, save කරන්න 309 (try කරලා බැලුවා). Signal නැත්නම් දෙකම බැහැ.
- **Basement විතරක් නෙවෙයි:** lifts, tunnels, කට්ටිය පිරුණු networks වලත් මේකම වෙනවා (Android docs).
- **Cache එකක් මදි:** ඒකෙන් Kai ට network නැතුව බලන්න පුළුවන් (Network-First Strategy). Network නැතුව save කරන්න නම්, වෙනසට යන්න තැනක් ඕනේ.

**උදාහරණය**

_කෙලින්ම server එකට_

```
async function save(change) {
  showSpinner();
  // no signal? then it’s gone
  await fetch("/api/stock", {
    method: "POST",
    body: JSON.stringify(change),
  });
  hideSpinner();
}
```

_Words to know:_ Online-first · _Message:_ Save three more mugs, on the server

---

### 2. The notebook · Notebook එක

**Watch:** Now there’s a database on Kai’s phone. Kai counts the mugs (“3 more mugs”), and the app writes it down there (“mugs: 13 ✓”). It’s done at once (“saved in 7 ms ✓”), and nobody had to ask the Shop server (“not asked”).

**බලන්න:** දැන් Kai ගේ phone එකේ database එකක් තියෙනවා. Kai mugs ගණන් කරනවා (“තව mugs 3ක්”), app එක ඒක එතන ලියාගන්නවා (“mugs: 13 ✓”). එවෙලේම ඉවරයි (“7 ms න් save ✓”), Shop server එකෙන් අහන්න ඕනේ වුණේවත් නැහැ (“ඇහුවේ නැහැ”).

#### Beginner

**In simple words**

Keep a notebook in your pocket! When you’ve got something to tell Granny, write it down straight away. It doesn’t matter whether she’s at home. And if you want to know what you wrote, just look in your notebook.

**Like in real life**

A waiter who writes your order down, instead of running to the kitchen after every dish.

**සරලව කිව්වොත්**

සාක්කුවේ notebook එකක් තියාගන්න! ආච්චිට කියන්න දෙයක් තියෙනවා නම්, එවෙලේම ඒකේ ලියන්න. ආච්චි ගෙදර හිටියත් නැතත් කමක් නැහැ. ලිව්වේ මොනවද කියලා දැනගන්න ඕනේ නම්, notebook එක බලන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම කෑමකටම kitchen එකට දුවන්නේ නැතුව, order එක ලියාගන්න waiter කෙනෙක්.

#### Advanced

**How it works**

- **The app talks to the local database, and to nothing else.** It’s “the canonical source of truth for the app” (Android docs). Reading and writing both happen there.
- **In a browser, that’s IndexedDB.** localStorage stops at 5 MiB (MDN), and makes the page wait while it works (general).
- **It’s quick.** Saving took 7 ms, and reading less than 1 (tried out).
- **It stays.** After closing the browser, with the server switched off, it was all still there (tried out). The app’s own files have to be kept as well (Service Worker Cache).

**Example**

_The notebook, in code_

```
const db = await openDB("stock", 1, {
  upgrade(db) {
    db.createObjectStore("items");
    db.createObjectStore("outbox", {
      keyPath: "n",
      autoIncrement: true,
    });
  },
});
await db.put("items", 13, "mugs");
```

**මෙය වැඩ කරන හැටි**

- **App එක කතා කරන්නේ local database එකත් එක්ක විතරයි:** ඒක තමයි “the canonical source of truth for the app” (Android docs). කියවන්නෙත් ලියන්නෙත් එතන.
- **Browser එකක නම් ඒක IndexedDB:** localStorage එකට 5 MiB විතරයි (MDN), ඒක වැඩ කරනකම් page එකට ඉන්න වෙනවා (general).
- **වේගවත්:** save කරන්න 7 ms, කියවන්න 1 ටත් අඩුයි (try කරලා බැලුවා).
- **නැති වෙන්නේ නැහැ:** server එක off කරලා, browser එක වහලා ආයෙත් ඇරියත්, ඔක්කොම එතන තිබ්බා (try කරලා බැලුවා). App එකේම files ටිකත් තියාගන්න ඕනේ (Service Worker Cache).

**උදාහරණය**

_Notebook එක, code එකෙන්_

```
const db = await openDB("stock", 1, {
  upgrade(db) {
    db.createObjectStore("items");
    db.createObjectStore("outbox", {
      keyPath: "n",
      autoIncrement: true,
    });
  },
});
await db.put("items", 13, "mugs");
```

_Words to know:_ Source of truth, IndexedDB · _Message:_ Write it down: 13 mugs

---

### 3. The outbox · Outbox එක

**Watch:** The shop has to find out, too. So each time Kai counts something, the app does two things at once. It writes the new number down (“mugs: 13 ✓”), and puts a letter in the outbox (“1 letter waiting”). Kai counts the plates as well (“2 letters waiting”). The app’s honest about it (“saved here, not sent yet”).

**බලන්න:** Shop එකත් මේක දැනගන්න ඕනේ. ඉතින් Kai මොනවා හරි ගණන් කරන හැම පාරම, app එක දේවල් දෙකක් එකපාර කරනවා. අලුත් ගාණ ලියාගන්නවා (“mugs: 13 ✓”), outbox එකට ලියුමක් දානවා (“ලියුම් 1ක් තියෙනවා”). Kai plates ටිකත් ගණන් කරනවා (“ලියුම් 2ක් තියෙනවා”). App එක ඇත්තම කියනවා (“මෙතන save, යවලා නැහැ”).

#### Beginner

**In simple words**

Writing it in your notebook isn’t enough, because Granny can’t see your notebook. So each time you write something down, you write her a letter too, and put it in a tray by the door. Always both! Never just one.

**Like in real life**

A raffle ticket in two halves. You keep one, and the other goes in the box.

**සරලව කිව්වොත්**

Notebook එකේ ලිව්වට මදි, ආච්චිට ඔයාගේ notebook එක පේන්නේ නැහැනේ. ඉතින් මොනවා හරි ලියන හැම පාරම, ආච්චිටත් ලියුමක් ලියලා, දොර ළඟ තියෙන tray එකට දාන්න. හැම වෙලේම දෙකම! එකක් විතරක් එපා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කෑලි දෙකක raffle ticket එකක්. එකක් ඔයා ළඟ, අනික box එකට.

#### Advanced

**How it works**

- **Both, or neither.** Put both in one transaction. When one was broken off halfway, nothing was saved (tried out).
- **With two transactions, you can lose the letter.** The page closed in between, so the count was saved but would never have been sent (tried out).
- **Don’t wait for the network inside one.** IndexedDB closes a transaction that’s waiting for something else (idb), so a fetch() in the middle broke it (tried out).
- **Write down what Kai did,** such as “+3 mugs”, not how many there are now. Step 7 shows why.

**Example**

_Two things, one transaction_

```
const tx = db.transaction(
  ["items", "outbox"], "readwrite");

tx.objectStore("items")
  .put(13, "mugs");
tx.objectStore("outbox").add({
  id: crypto.randomUUID(),
  item: "mugs", add: 3,
});

await tx.done; // both, or neither
```

**මෙය වැඩ කරන හැටි**

- **දෙකම, නැත්නම් එකක්වත් නැහැ:** දෙකම එක transaction එකකට දාන්න. එකක් මැදදී නැවැත්තුවම මුකුත් save වුණේ නැහැ (try කරලා බැලුවා).
- **Transactions දෙකක් නම් ලියුම නැති වෙන්න පුළුවන්:** දෙක අතරේදී page එක වැහුණා. ගාණ save වුණා, ඒත් ඒක කවදාවත් යවන්නේ නැහැ (try කරලා බැලුවා).
- **ඒක ඇතුළේ network එක එනකම් ඉන්න එපා:** වෙන දෙයක් එනකම් ඉන්න transaction එකක් IndexedDB වහලා දානවා (idb). ඉතින් මැදට fetch() එකක් දැම්මම ඒක කැඩුණා (try කරලා බැලුවා).
- **Kai කරපු දේ ලියන්න:** “+3 mugs” වගේ. දැන් කීයක් තියෙනවද කියලා නෙවෙයි. ඇයි කියලා step 7 එකේ තියෙනවා.

**උදාහරණය**

_දේවල් දෙකයි, transaction එකයි_

```
const tx = db.transaction(
  ["items", "outbox"], "readwrite");

tx.objectStore("items")
  .put(13, "mugs");
tx.objectStore("outbox").add({
  id: crypto.randomUUID(),
  item: "mugs", add: 3,
});

await tx.done; // both, or neither
```

_Words to know:_ Outbox, Transaction · _Message:_ A letter: three more mugs

---

## Get it there safely · පරිස්සමට යවන්න

### 4. When the post goes · තැපෑල යන වෙලාව

**Watch:** Kai comes back upstairs, where there’s a signal. Sync takes the letters out, one at a time (“oldest first”). The Shop server answers the first one (“+3 mugs: got it”), and only then does it leave the outbox (“1 letter waiting”). The second one goes the same way (“empty ✓”), and Kai can see that it’s done (“all sent ✓”).

**බලන්න:** Kai ආපහු signal තියෙන උඩ තට්ටුවට එනවා. Sync ලියුම් එකින් එක ගන්නවා (“පරණම එක මුලින්”). Shop server එක පළවෙනි එකට උත්තර දෙනවා (“+3 mugs: ලැබුණා”), ඒක outbox එකෙන් අයින් වෙන්නේ එතකොට විතරයි (“ලියුම් 1ක් තියෙනවා”). දෙවෙනි එකත් එහෙමමයි (“හිස් ✓”). ඉවරයි කියලා Kai ට පේනවා (“ඔක්කොම යැව්වා ✓”).

#### Beginner

**In simple words**

The post goes when it can. That might be soon, or it might be tomorrow. The letters go in the order you wrote them, one at a time. And you only take one out of the tray when Granny says, “I’ve got it!”

**Like in real life**

The queue at a post office. One at a time, and first come, first served.

**සරලව කිව්වොත්**

තැපෑල යන්නේ පුළුවන් වෙලාවක. ටිකකින් වෙන්නත් පුළුවන්, හෙට වෙන්නත් පුළුවන්. ලියුම් යන්නේ ඔයා ලියපු පිළිවෙලට, එකින් එක. Tray එකෙන් එකක් අයින් කරන්නේ “මට ලැබුණා!” කියලා ආච්චි කිව්වම විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Post office එකේ පෝලිම. එක පාරකට එක්කෙනයි, මුලින් ආපු කෙනා මුලින්.

#### Advanced

**How it works**

- **Try often:** when the app opens, after each change, on the online event, and now and then. If it doesn’t work, wait a bit longer each time (Retry and Exponential Backoff).
- **One at a time, in order.** Five changes sent all at once ended up wrong nine times out of ten. One after another, never (tried out).
- **From one place.** Two open tabs sent every letter twice. A lock, navigator.locks, stopped that (tried out).
- **Background Sync** can send things after the app’s been closed. But it’s still experimental (MDN), so think of it as a bonus.

**Example**

_Send them in order_

```
async function sendAll() {
  const all =
    await db.getAll("outbox");
  for (const c of all) {
    await send(c); // failed? stop
    await db.delete("outbox", c.n);
  }
}
navigator.locks.request(
  "sync", sendAll);
```

**මෙය වැඩ කරන හැටි**

- **නිතරම try කරන්න:** app එක අරිනකොට, හැම වෙනසකටම පස්සේ, online event එක ආවම, ඊට අමතරව විටින් විට. බැරි වුණොත්, හැම පාරම ටිකක් වැඩිපුර ඉඳලා try කරන්න (Retry and Exponential Backoff).
- **එකින් එක, පිළිවෙලට:** වෙනස්කම් පහක් එකපාර යැව්වම, දහ පාරෙන් නවයක් වැරදුණා. එකින් එක යැව්වම කවදාවත් නැහැ (try කරලා බැලුවා).
- **එක තැනකින්:** ඇරලා තිබ්බ tabs දෙකක් හැම ලියුමක්ම දෙපාරක් යැව්වා. navigator.locks කියන lock එකෙන් ඒක නැවතුණා (try කරලා බැලුවා).
- **Background Sync:** app එක වැහුවට පස්සෙත් යවන්න පුළුවන්. ඒත් ඒක තාම experimental (MDN), ඉතින් වැඩිපුර ලැබෙන දෙයක් කියලා හිතන්න.

**උදාහරණය**

_පිළිවෙලට යවන්න_

```
async function sendAll() {
  const all =
    await db.getAll("outbox");
  for (const c of all) {
    await send(c); // failed? stop
    await db.delete("outbox", c.n);
  }
}
navigator.locks.request(
  "sync", sendAll);
```

_Words to know:_ Sync, Background Sync · _Message:_ Three more mugs

---

### 5. Posted twice, counted once · දෙපාරක් යැව්වා, ගණන් කළේ එක පාරයි

**Watch:** Sync sends a letter, and the Shop server counts it (“+3 mugs: got it”). But the answer gets lost on the way back. Sync can’t tell the difference (“no answer: send again”), so it sends the same letter again. The Shop server has seen that letter’s number before (“seen it: still 13 ✓”), so it doesn’t count it twice. This time the answer arrives (“empty ✓”).

**බලන්න:** Sync ලියුමක් යවනවා, Shop server එක ඒක ගණන් කරනවා (“+3 mugs: ලැබුණා”). ඒත් උත්තරය එන ගමන් නැති වෙනවා. Sync එකට වෙනස තේරෙන්නේ නැහැ (“උත්තර නැහැ: ආයෙත්”), ඉතින් ඒ ලියුමම ආයෙත් යවනවා. ඒ ලියුමේ අංකය Shop server එක කලින් දැකලා තියෙනවා (“ආපු එකක්: තාම 13 ✓”), ඉතින් දෙපාරක් ගණන් කරන්නේ නැහැ. මේ පාර උත්තරය එනවා (“හිස් ✓”).

#### Beginner

**In simple words**

You post a letter: “Three more mugs!” But nobody answers. Did it get lost? You’d better send it again. But what if both of them get there? Then Granny thinks it’s six! So put a number on every letter. “Number seven? I’ve had that one already.”

**Like in real life**

An order number. However many times you ask about it, it’s still one pizza.

**සරලව කිව්වොත්**

ඔයා ලියුමක් දානවා: “තව mugs තුනක්!” ඒත් උත්තරයක් නැහැ. ඒක නැති වුණාද? ආයෙත් යවන එක හොඳයි නේද? ඒත් දෙකම ගියොත්? එතකොට ආච්චි හිතයි හයක් කියලා! ඉතින් හැම ලියුමකම අංකයක් දාන්න. “අංක හතද? ඒක නම් මට දැනටමත් ආවා.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Order අංකයක්. ඒ ගැන කී පාරක් ඇහුවත්, එන්නේ එක pizza එකයි.

#### Advanced

**How it works**

- **A lost answer looks just like a lost letter,** so you have to send it again.
- **Your browser may do it, even if you don’t.** When a connection dropped, the code sent a POST once, and the server got it twice. Chromium had sent it again by itself (tried out).
- **So give every change an ID, on the phone.** crypto.randomUUID() needs no server. Without one, +3 became +6. With one, it stayed +3 (tried out).
- **It’s the change’s ID, not the attempt’s.** Keep it in the outbox, and send the same one every time. Idempotency has the server’s side.

**Example**

_One change, one ID_

```http
POST /api/stock HTTP/1.1
Idempotency-Key: 36b8f84d-df4e-4d49

{ "item": "mugs", "add": 3 }

1st time   mugs: 13
2nd time   seen it, mugs: 13
```

**මෙය වැඩ කරන හැටි**

- **නැති වුණ උත්තරයයි නැති වුණ ලියුමයි එක වගේ පේන්නේ:** ඉතින් ආයෙත් යවන්න වෙනවා.
- **ඔයා නොයැව්වත්, browser එක යවන්න පුළුවන්:** connection එකක් කැඩුණම, code එක POST එක යැව්වේ එක පාරයි, ඒත් server එකට දෙපාරක් ආවා. Chromium ඒක තනියම ආයෙත් යවලා (try කරලා බැලුවා).
- **ඉතින් හැම වෙනසකටම ID එකක් දෙන්න, phone එකේදීම:** crypto.randomUUID() වලට server එකක් ඕනේ නැහැ. ID එක නැතුව +3 එක +6 වුණා. ID එකත් එක්ක +3 ම තිබ්බා (try කරලා බැලුවා).
- **ID එක වෙනසට, attempt එකට නෙවෙයි:** ඒක outbox එකේ තියාගෙන, හැම පාරම ඒකම යවන්න. Server පැත්තේ වැඩේ Idempotency module එකේ තියෙනවා.

**උදාහරණය**

_එක වෙනසකට එක ID එකයි_

```http
POST /api/stock HTTP/1.1
Idempotency-Key: 36b8f84d-df4e-4d49

{ "item": "mugs", "add": 3 }

1st time   mugs: 13
2nd time   seen it, mugs: 13
```

_Words to know:_ Idempotency key · _Message:_ Three more mugs

---

### 6. What did I miss? · මට මොනවද මගහැරුණේ?

**Watch:** While Kai was downstairs, Mia took the plates off the list (“plates: removed”). Kai’s phone doesn’t know (“plates: still here”). So Sync asks for everything since the last change it saw (“what’s new since 41?”). The Shop server sends only that, with a note to say that the plates have gone (“2 changes, now at 43”). Sync writes it all in the database (“up to date ✓”).

**බලන්න:** Kai යට ඉන්නකොට, Mia plates ටික list එකෙන් අයින් කළා (“plates: අයින් කළා”). Kai ගේ phone එක ඒක දන්නේ නැහැ (“plates: තාම තියෙනවා”). ඉතින් අන්තිමට දැකපු වෙනසෙන් පස්සේ වුණ දේවල් Sync අහනවා (“41 න් පස්සේ මොනවද?”). Shop server එක එවන්නේ ඒවා විතරයි, plates ගියා කියන note එකකුත් එක්ක (“වෙනස් 2යි, දැන් 43”). Sync ඔක්කොම database එකේ ලියනවා (“දැන් අලුත් ✓”).

#### Beginner

**In simple words**

While you were in the basement, things went on without you. So when you come up, ask: “What’s new?” And people have to tell you about things that have gone, too! Or your notebook will go on saying that there are plates.

**Like in real life**

Coming back to school after being ill, and asking what you’ve missed.

**සරලව කිව්වොත්**

ඔයා basement එකේ ඉන්නකොට, උඩ දිගටම වැඩ වුණා. ඉතින් උඩට ආවම අහන්න: “මොනවද අලුත්?” නැති වුණ දේවල් ගැනත් ඔයාට කියන්න ඕනේ! නැත්නම් ඔයාගේ notebook එක plates තියෙනවා කියලමයි කියන්නේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අසනීප වෙලා ඉඳලා ආපහු ඉස්කෝලේ ගිහින්, මගහැරුණේ මොනවද කියලා අහන එක.

#### Advanced

**How it works**

- **Ask for what’s changed, not for everything.** The server numbers each change. The phone keeps the last number it saw, and asks for the rest.
- **A deletion needs a note.** Something that isn’t there can’t tell you that it’s gone. Without a note, Kai’s phone kept the plates. With one, they went (tried out). The note’s called a tombstone.
- **Into the database first.** The screen shows what’s there, so it updates by itself (Android docs).
- **Send before you fetch,** so that what’s arriving can’t hide what Kai has just done (general).

**Example**

_What’s new since 41?_

```
GET /api/changes?since=41

{
  "now": 43,
  "changes": [
    { "id": "mugs", "count": 13 },
    { "id": "plates", "gone": true }
  ]
}
```

**මෙය වැඩ කරන හැටි**

- **ඔක්කොම නෙවෙයි, වෙනස් වුණ ඒවා අහන්න:** server එක හැම වෙනසකටම අංකයක් දෙනවා. Phone එක අන්තිමට දැකපු අංකය තියාගෙන, ඉතුරු ඒවා අහනවා.
- **Delete එකකට note එකක් ඕනේ:** නැති දෙයකට “මම නැහැ” කියලා කියන්න බැහැනේ. Note එක නැතුව, Kai ගේ phone එකේ plates තිබ්බා. Note එකත් එක්ක, ඒවා ගියා (try කරලා බැලුවා). ඒ note එකට කියන්නේ tombstone කියලා.
- **මුලින්ම database එකට:** screen එක පෙන්නන්නේ එතන තියෙන දේ, ඉතින් ඒක ඉබේම update වෙනවා (Android docs).
- **අලුත් ඒවා ගන්න කලින්, ඔයාගේ ඒවා යවන්න:** එතකොට Kai දැන්ම කරපු දේ, එන දේවල් වලින් වැහෙන්නේ නැහැ (general).

**උදාහරණය**

_41 න් පස්සේ මොනවද?_

```
GET /api/changes?since=41

{
  "now": 43,
  "changes": [
    { "id": "mugs", "count": 13 },
    { "id": "plates", "gone": true }
  ]
}
```

_Words to know:_ Tombstone · _Message:_ Two changes, up to number 43

---

## In a real app · ඇත්ත app එකක

### 7. Two people, one number · දෙන්නෙක්, එක ගාණක්

**Watch:** There were ten mugs. Kai finds two more (“10, so now 12”). Mia, upstairs, finds five more (“10, so now 15”). Both of them send the total. The Shop server keeps the last one it gets, and Kai’s two mugs are lost (“15, should be 17 ✗”). Then they do it again, but this time they send what they found (“+2”, “+5”). Now it doesn’t matter who’s first (“17 ✓”).

**බලන්න:** Mugs දහයක් තිබ්බා. Kai ට තව දෙකක් හම්බවෙනවා (“10යි, දැන් 12යි”). උඩ ඉන්න Mia ට තව පහක් හම්බවෙනවා (“10යි, දැන් 15යි”). දෙන්නම යවන්නේ මුළු ගාණ. Shop server එක තියාගන්නේ අන්තිමට ආපු එක, ඉතින් Kai ගේ mugs දෙක නැති වෙනවා (“15යි, 17 වෙන්න ඕනේ ✗”). ආයෙත් කරනවා, ඒත් මේ පාර යවන්නේ හම්බවුණ ගාණ (“+2”, “+5”). දැන් කවුරු මුලින් ආවත් කමක් නැහැ (“17 ✓”).

#### Beginner

**In simple words**

There were ten mugs. You find two more, so you write “twelve”. Mia finds five more, and writes “fifteen”. Granny gets both letters. Who’s right? Neither of you! There are seventeen. So don’t write how many there are. Write what you found: “two more!”

**Like in real life**

A shopping list that two people share. “Add milk” and “add eggs” both work. Two different whole lists don’t.

**සරලව කිව්වොත්**

Mugs දහයක් තිබ්බා. ඔයාට තව දෙකක් හම්බවෙලා “දොළහයි” කියලා ලියනවා. Mia ට තව පහක් හම්බවෙලා “පහළොවයි” කියලා ලියනවා. ආච්චිට ලියුම් දෙකම ලැබෙනවා. හරි කවුද? දෙන්නම නෙවෙයි! ඇත්තටම තියෙන්නේ දාහතක්. ඉතින් කීයක් තියෙනවද කියලා ලියන්න එපා. හම්බවුණ ගාණ ලියන්න: “තව දෙකක්!”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දෙන්නෙක් බෙදාගන්න shopping list එකක්. “කිරි දාන්න”, “බිත්තර දාන්න” කියන දෙකම හරි යනවා. වෙනස්ම lists දෙකක් නම් හරි යන්නේ නැහැ.

#### Advanced

**How it works**

- **Last write wins** is a common rule: keep whichever change is newest (Android docs). It’s simple, and it loses things. Here, it made 15 (tried out).
- **It also trusts everybody’s clock.** When Kai’s was a day fast, Kai’s older “12” beat Mia’s newer “15” (tried out).
- **So send what happened, not the result.** “+2” and “+5” made 17 (tried out), in either order.
- **Sometimes people really disagree,** such as two new names for one shelf. Then keep both, and ask (general). ETag shows how to notice. Offline Synchronization and CRDT will go further.

**Example**

_The total, or the change?_

```
both start at 10

“now it’s 12”, “now it’s 15”  → 15 ✗
“+2”, “+5”                    → 17 ✓
```

**මෙය වැඩ කරන හැටි**

- **Last write wins:** ගොඩක් තැන් වල තියෙන rule එකක්: අලුත්ම වෙනස තියාගන්න (Android docs). ලේසියි, ඒත් දේවල් නැති වෙනවා. මෙතන ආවේ 15 (try කරලා බැලුවා).
- **ඒක හැමෝගෙම ඔරලෝසු විශ්වාස කරනවා:** Kai ගේ ඔරලෝසුව දවසක් ඉස්සරහින් තිබ්බම, Kai ගේ පරණ “12” එක Mia ගේ අලුත් “15” එක පැරැද්දුවා (try කරලා බැලුවා).
- **ඉතින් යවන්න ඕනේ වුණ දේ, ප්‍රතිඵලය නෙවෙයි:** පිළිවෙල මොකක් වුණත්, “+2” සහ “+5” වලින් ආවේ 17 (try කරලා බැලුවා).
- **සමහර වෙලාවට දෙන්නා ඇත්තටම එකඟ නැහැ:** එක රාක්කෙකට අලුත් නම් දෙකක් වගේ. එතකොට දෙකම තියාගෙන අහන්න (general). ඒක අඳුරගන්න විදිහ ETag module එකේ. Offline Synchronization සහ CRDT modules වල තව විස්තර තියෙයි.

**උදාහරණය**

_මුළු ගාණද, වෙනසද?_

```
both start at 10

“now it’s 12”, “now it’s 15”  → 15 ✗
“+2”, “+5”                    → 17 ✓
```

_Words to know:_ Conflict, Last write wins · _Message:_ Kai: two more mugs

---

### 8. What should work offline? · Offline වැඩ කරන්න ඕනේ මොනවද?

**Watch:** Kai’s back in the basement. Looking at the stock works (“stock list: works”), and so does counting (“counts: sent later”). But paying for an order can’t wait for the post (“paying: needs a signal”), and the app says so (“pay when you’re upstairs”).

**බලන්න:** Kai ආයෙත් basement එකේ. Stock එක බලන්න පුළුවන් (“stock list: වැඩ”), ගණන් කරන්නත් පුළුවන් (“counts: පස්සේ යවනවා”). ඒත් order එකකට ගෙවන්න, තැපෑල යනකම් ඉන්න බැහැ (“ගෙවන්න: signal ඕනේ”). App එක ඒක කියනවා (“උඩට ගිහින් ගෙවන්න”).

#### Beginner

**In simple words**

You can read your notebook anywhere, and you can write a letter anywhere. But can you buy an ice cream by letter? No! For that, you have to be at the shop. So for each thing, ask: “Can this wait for the post?”

**Like in real life**

On a plane, you can write an email. You just can’t make a phone call.

**සරලව කිව්වොත්**

Notebook එක ඕනෑම තැනක කියවන්න පුළුවන්, ලියුමක් ඕනෑම තැනක ලියන්න පුළුවන්. ඒත් ලියුමකින් ice cream එකක් ගන්න පුළුවන්ද? බැහැ! ඒකට නම් කඩේටම යන්න ඕනේ. ඉතින් හැම දෙයක් ගැනම අහන්න: “මේකට තැපෑල යනකම් ඉන්න පුළුවන්ද?”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Plane එකේ ඉඳන් email එකක් ලියන්න පුළුවන්. Call එකක් ගන්න තමයි බැරි.

#### Advanced

**How it works**

- **Reading is the minimum.** An app doesn’t have to save changes offline to be offline-first (Android docs).
- **Some things have to be online:** a payment, or the last one in stock. Say so, or switch the button off (Android docs).
- **Show where each change is:** saved here, sent, or in need of help (general).
- **Decide early.** It’s “difficult to retrofit” (Ink & Switch). It’s worth it for notes, lists and work out of doors, but not for a page that people read once (general).

**Example**

_Can it wait?_

```
look at the stock  offline
count              offline, sent later
rename a shelf     offline, may clash
pay for an order   online only
```

**මෙය වැඩ කරන හැටි**

- **අඩුම ගාණේ කියවන්න පුළුවන් වෙන්න ඕනේ:** offline-first වෙන්න, වෙනස්කම් offline save කරන්නම ඕනේ නැහැ (Android docs).
- **සමහර දේවල් online වෙන්නම ඕනේ:** ගෙවීමක්, නැත්නම් stock එකේ ඉතුරු අන්තිම එක. ඒක කියන්න, නැත්නම් button එක off කරන්න (Android docs).
- **හැම වෙනසක්ම කොතනද කියලා පෙන්නන්න:** මෙතන save කරලද, යවලද, නැත්නම් උදව් ඕනෙද කියලා (general).
- **කලින්ම තීරණය කරන්න:** පස්සේ මේක දාන එක “difficult to retrofit” (Ink & Switch). Notes, lists, එළියේ ඉඳන් කරන වැඩ වලට මේක වටිනවා. එක පාරක් විතරක් කියවන page එකකට නම් නැහැ (general).

**උදාහරණය**

_බලාගෙන ඉන්න පුළුවන්ද?_

```
look at the stock  offline
count              offline, sent later
rename a shelf     offline, may clash
pay for an order   online only
```

_Words to know:_ Offline-first · _Message:_ The stock, from the phone

---

## Scenarios

## Scenario: The letter that blocks the post · තැපෑල හිර කරන ලියුම

One change that the server refuses holds up everything behind it.

Server එක භාරගන්නේ නැති එක වෙනසක් නිසා, පිටිපස්සේ තියෙන ඔක්කොම නවතිනවා.

### 1. One bad letter · එක නරක ලියුමක්

**Watch:** There are four letters waiting (“4 letters waiting”). The first one goes. But the second one’s for a shelf that’s been taken down, so the Shop server refuses it (“422: no such shelf”). Sync tries again (“again, and again…”), and it’s refused again. Everything behind it has to wait (“3 letters stuck ✗”).

**බලන්න:** යවන්න ලියුම් හතරක් තියෙනවා (“ලියුම් 4ක් තියෙනවා”). පළවෙනි එක යනවා. ඒත් දෙවෙනි එක, දැන් නැති රාක්කයක් ගැන. ඉතින් Shop server එක ඒක භාරගන්නේ නැහැ (“422: ඒ රාක්කේ නැහැ”). Sync ආයෙත් try කරනවා (“ආයෙත්, ආයෙත්…”), ආයෙත් භාරගන්නේ නැහැ. ඒකට පිටිපස්සේ තියෙන ඔක්කොටම ඉන්න වෙනවා (“ලියුම් 3ක් හිරවෙලා ✗”).

#### Beginner

**In simple words**

One letter has the wrong address. The post brings it back. You send it off again, and back it comes! And because the letters go in order, all the others wait behind it. For ever!

**Like in real life**

A car that’s broken down, at the front of a narrow street.

**සරලව කිව්වොත්**

එක ලියුමක address එක වැරදියි. තැපෑලෙන් ඒක ආපහු ගේනවා. ඔයා ආයෙත් යවනවා, ඒක ආයෙත් එනවා! ලියුම් යන්නේ පිළිවෙලට නිසා, අනිත් ඔක්කොම ඒකට පිටිපස්සේ බලාගෙන ඉන්නවා. හැමදාටම!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පටු පාරක, ඉස්සරහම තියෙන car එක කැඩිලා.

#### Advanced

**How it works**

- **A refusal isn’t a failure.** With no signal, it may work next time. A 422 never will.
- **Order makes it worse.** After five tries, one letter had gone, and three never would (tried out).
- **Nobody can see it.** To Kai, everything looks saved (general).

**Example**

_In the outbox_

```
1  +3 mugs         sent
2  +1 on shelf 9   422, 422, 422…
3  +2 plates       waiting
4  +5 forks        waiting
```

**මෙය වැඩ කරන හැටි**

- **භාරගන්නේ නැහැ කියන්නේ fail වුණා කියන එක නෙවෙයි:** signal නැති වුණා නම්, ඊළඟ පාර හරි යන්න පුළුවන්. 422 එකක් නම් කවදාවත් හරි යන්නේ නැහැ.
- **පිළිවෙල නිසා තවත් නරකයි:** පස් පාරක් try කළාට පස්සේ, ගිහින් තිබ්බේ එක ලියුමයි. අනිත් තුන කවදාවත් යන්නේ නැහැ (try කරලා බැලුවා).
- **කාටවත් පේන්නේ නැහැ:** Kai ට පේන්නේ ඔක්කොම save වෙලා වගේ (general).

**උදාහරණය**

_Outbox එක ඇතුළේ_

```
1  +3 mugs         sent
2  +1 on shelf 9   422, 422, 422…
3  +2 plates       waiting
4  +5 forks        waiting
```

_Words to know:_ Outbox · _Message:_ No: there’s no shelf 9

---

### 2. Put it to one side · පැත්තකින් තියන්න

**Watch:** This time, Sync notices that it’s been refused (“422: put it aside”), and goes on with the others (“3 letters: got them ✓”). The bad one’s kept (“1 needs help”), and Kai’s asked about it (“please check one count”).

**බලන්න:** මේ පාර, ඒක භාරගත්තේ නැහැ කියලා Sync දැනගන්නවා (“422: පැත්තකින් තියමු”), අනිත් ඒවා දිගටම යවනවා (“ලියුම් 3ක් ලැබුණා ✓”). නරක එක තියාගන්නවා (“1කට උදව් ඕනේ”), ඒ ගැන Kai ගෙන් අහනවා (“එක ගාණක් බලන්න”).

#### Beginner

**In simple words**

If a letter comes back, don’t just send it off again. Put it in a special tray, post all the others, and then ask, “What’s wrong with this one?”

**Like in real life**

Putting the hard question to one side in a test, and going back to it.

**සරලව කිව්වොත්**

ලියුමක් ආපහු ආවොත්, නිකම්ම ආයෙත් යවන්න එපා. ඒක වෙනම tray එකකට දාලා, අනිත් ඔක්කොම යවලා, ඊට පස්සේ අහන්න: “මේකේ වැරැද්ද මොකක්ද?”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

විභාගෙදි අමාරු ප්‍රශ්නේ පැත්තකින් තියලා, පස්සේ ආපහු ඒකට එන එක.

#### Advanced

**How it works**

- **Sort the answers.** No answer, or a 5xx: stop, and try later. Most 4xx: put it aside, and carry on. That way, three of the four went, with one request each (tried out).
- **A 401 is different:** Kai has to sign in again, and then it can go.
- **Don’t throw it away quietly.** Keep it, and ask (general).
- **Be careful with the ones behind it.** They may need the one that failed (general).

**Example**

_Sort the answers_

```
const res = await send(c);

if (res.ok) await remove(c);
else if (tryLater(res)) break;
else await putAside(c, res);

// try later: 5xx, 401, 408 and 429
```

**මෙය වැඩ කරන හැටි**

- **උත්තර වෙන් කරන්න:** උත්තරයක් නැත්නම්, නැත්නම් 5xx එකක් නම්: නවත්තලා, පස්සේ try කරන්න. 4xx ගොඩකට: පැත්තකින් තියලා, දිගටම යන්න. එහෙම හතරෙන් තුනක් ගියා, එකකට එක request එක ගාණේ (try කරලා බැලුවා).
- **401 එක වෙනස්:** Kai ආයෙත් sign in වෙන්න ඕනේ, ඊට පස්සේ ඒක යවන්න පුළුවන්.
- **කාටවත් නොකියා විසි කරන්න එපා:** තියාගෙන, අහන්න (general).
- **පිටිපස්සේ තියෙන ඒවා ගැන පරිස්සම් වෙන්න:** ඒවාට, fail වුණ එක ඕනේ වෙන්න පුළුවන් (general).

**උදාහරණය**

_උත්තර වෙන් කරන්න_

```
const res = await send(c);

if (res.ok) await remove(c);
else if (tryLater(res)) break;
else await putAside(c, res);

// try later: 5xx, 401, 408 and 429
```

_Words to know:_ Dead-letter queue · _Message:_ Put this letter in the special tray

---

## Scenario: The morning that vanished · නැති වුණ උදේ වරුව

A whole morning’s counts are lost, because they were only on the phone.

උදේ වරුවක counts ඔක්කොම නැති වෙනවා, ඒවා තිබ්බේ phone එකේ විතරක් නිසා.

### 1. All gone · ඔක්කොම ගියා

**Watch:** Kai counts all morning in the basement, and nothing has been sent (“40 letters waiting”). At lunch, the phone’s short of space, so Kai clears the browser’s data. The stock’s gone (“all gone ✗”), and so are the letters (“all gone ✗”). And the shop never heard a thing (“heard nothing”).

**බලන්න:** Kai උදේ වරුව තිස්සේම basement එකේ ගණන් කරනවා, මුකුත් යවලා නැහැ (“ලියුම් 40ක් තියෙනවා”). දවල් වෙනකොට phone එකේ ඉඩ මදි, ඉතින් Kai browser එකේ data clear කරනවා. Stock එක නැහැ (“ඔක්කොම ගියා ✗”), ලියුම් ටිකත් නැහැ (“ඔක්කොම ගියා ✗”). Shop එක මේ කිසිම දෙයක් දන්නේ නැහැ (“මුකුත් දන්නේ නැහැ”).

#### Beginner

**In simple words**

You wrote in your notebook all morning, and filled your tray with letters. Then, before the post came, somebody tidied up, and threw it all away!

**Like in real life**

Writing a story all day, and never pressing Save.

**සරලව කිව්වොත්**

උදේ ඉඳන්ම notebook එකේ ලිව්වා, tray එක ලියුම් වලින් පිරෙව්වා. ඊට පස්සේ, තැපෑල එන්න කලින්, කවුරුහරි අස් කරලා ඔක්කොම විසි කළා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දවස තිස්සේම කතාවක් ලියලා, Save එබුවේම නැති එක.

#### Advanced

**How it works**

- **Until it’s sent, there’s only one copy.** Clearing the site’s data emptied the outbox too (tried out).
- **The browser may clear it itself:** when space runs out (web.dev), or in Safari, after seven days of use without a visit to the site (WebKit).
- **It’s rare, though.** People clear it themselves far more often (web.dev).
- **A private window** forgets it all when it’s closed (tried out).

**Example**

_Kai’s morning_

```
 9:00  Kai starts counting
12:00  40 changes, none sent
12:05  “Clear browsing data”
12:06  the phone has nothing,
       and neither has the shop
```

**මෙය වැඩ කරන හැටි**

- **යවනකම් තියෙන්නේ එක copy එකයි:** site එකේ data clear කළාම, outbox එකත් හිස් වුණා (try කරලා බැලුවා).
- **Browser එකට තනියමත් clear කරන්න පුළුවන්:** ඉඩ ඉවර වුණාම (web.dev), නැත්නම් Safari එකේ, site එකට යන්නේ නැතුව දවස් හතක් browser එක පාවිච්චි කළාම (WebKit).
- **ඒත් ඒක වෙන්නේ කලාතුරකින්:** මිනිස්සු තමන්ම clear කරන එක ඊට වඩා ගොඩක් වැඩියි (web.dev).
- **Private window එකක්:** වැහුවම ඔක්කොම අමතක කරනවා (try කරලා බැලුවා).

**උදාහරණය**

_Kai ගේ උදේ වරුව_

```
 9:00  Kai starts counting
12:00  40 changes, none sent
12:05  “Clear browsing data”
12:06  the phone has nothing,
       and neither has the shop
```

_Words to know:_ Best-effort storage · _Message:_ A letter: three more mugs

---

### 2. Don’t leave it in the tray · Tray එකේ තියාගෙන ඉන්න එපා

**Watch:** Now the app sends whenever there’s a bit of signal, even on the stairs (“38 letters: got them ✓”). It also asks the browser to keep its data (“asked to keep this”). When Kai tries to sign out with two letters left (“2 letters waiting”), it checks first (“2 not sent. Sign out?”).

**බලන්න:** දැන් app එක පොඩි signal එකක් ආපු ගමන් යවනවා, පඩිපෙළේදී වුණත් (“ලියුම් 38ක් ලැබුණා ✓”). Data තියාගන්න කියලා browser එකටත් කියනවා (“තියාගන්න කිව්වා”). තව ලියුම් දෙකක් තියෙද්දි (“ලියුම් 2ක් තියෙනවා”) Kai sign out වෙන්න හදනකොට, app එක මුලින් අහනවා (“2ක් ඉතුරුයි. Sign out?”).

#### Beginner

**In simple words**

Don’t wait until the evening. Post your letters every time you go past the postbox! And before you tidy up, look in the tray.

**Like in real life**

Copying your holiday photos to a computer every evening, not at the end.

**සරලව කිව්වොත්**

හවස් වෙනකම් ඉන්න එපා. තැපැල් පෙට්ටිය ළඟින් යන හැම පාරම ලියුම් දාන්න! අස් කරන්න කලින්, tray එක බලන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Trip එකේ photos අන්තිම දවසේ නෙවෙයි, හැමදාම හවසට computer එකට copy කරන එක.

#### Advanced

**How it works**

- **Send at every chance.** What’s been sent can’t be lost with the phone.
- **Ask to keep it:** navigator.storage.persist(), when Kai saves something, not when the page opens (web.dev). It may say no, as it did here (tried out), so don’t rely on it.
- **Check before you clear.** Count the outbox before signing out (general).

**Example**

_Ask, and check_

```
// after Kai’s first count
await navigator.storage.persist();

async function signOut() {
  const n = await db.count("outbox");
  if (n && !(await ask(n))) return;
  await clearEverything();
}
```

**මෙය වැඩ කරන හැටි**

- **පුළුවන් හැම වෙලාවකම යවන්න:** යවපු දේවල් phone එකත් එක්ක නැති වෙන්නේ නැහැ.
- **තියාගන්න කියලා ඉල්ලන්න:** navigator.storage.persist() දාන්න, page එක අරිනකොට නෙවෙයි, Kai මොනවා හරි save කරනකොට (web.dev). මෙතන වගේ බැහැ කියන්නත් පුළුවන් (try කරලා බැලුවා), ඉතින් ඒක විශ්වාස කරගෙන ඉන්න එපා.
- **Clear කරන්න කලින් බලන්න:** sign out වෙන්න කලින්, outbox එකේ කීයක් තියෙනවද කියලා ගණන් කරන්න (general).

**උදාහරණය**

_ඉල්ලන්න, බලන්න_

```
// after Kai’s first count
await navigator.storage.persist();

async function signOut() {
  const n = await db.count("outbox");
  if (n && !(await ask(n))) return;
  await clearEverything();
}
```

_Words to know:_ Persistent storage · _Message:_ Please keep this app’s data

---

## Parts of the scene

### Kai’s app (app)

|                   | English                                                                                                                    | සිංහල                                                                                                                 |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Kind              | Web app                                                                                                                    | Web app                                                                                                              |
| Simple summary    | Kai, with a lot to tell Granny, and no phone signal.                                                                       | ආච්චිට කියන්න ගොඩක් දේවල් තියෙන, ඒත් phone එකට signal නැති Kai.                                                               |
| Like in real life | Like someone who writes things down, instead of ringing up each time.                                                      | හැම පාරම call එකක් ගන්නේ නැතුව, දේවල් ලියාගන්න කෙනෙක් වගේ.                                                                  |
| What it does      | Shows what’s in the notebook; Writes new things in it                                                                      | Notebook එකේ තියෙන දේ පෙන්නනවා; අලුත් දේවල් ඒකේ ලියනවා                                                                     |
| Talks to          | Local database; Outbox                                                                                                     | Local database; Outbox                                                                                               |
| Technical summary | The screens Kai sees. They read from the local database and write to it, and never wait for the network.                   | Kai ට පේන screens. ඒවා කියවන්නෙත් ලියන්නෙත් local database එකේ, network එක එනකම් කවදාවත් ඉන්නේ නැහැ.                          |
| How it works      | Each change goes into the local database and the outbox, in one transaction. The screen then shows what’s in the database. | හැම වෙනසක්ම එක transaction එකකින් local database එකටයි outbox එකටයි යනවා. ඊට පස්සේ screen එක database එකේ තියෙන දේ පෙන්නනවා. |
| Responsibilities  | Show what’s stored; Say which changes haven’t been sent                                                                    | තියාගෙන තියෙන දේ පෙන්නන්න; තාම යවලා නැති වෙනස්කම් මොනවද කියන්න                                                                |
| Inputs            | Kai’s taps; The stock, from the local database                                                                             | Kai ගේ taps; Local database එකෙන් එන stock එක                                                                         |
| Outputs           | New numbers and letters                                                                                                    | අලුත් ගණන්, ලියුම්                                                                                                         |
| Examples          | 3 more mugs; saved here, not sent yet                                                                                      | තව mugs 3ක්; මෙතන save, යවලා නැහැ                                                                                     |
| Advantages        | Works anywhere, at once                                                                                                    | ඕනෑම තැනක, එවෙලේම වැඩ                                                                                                |
| Limitations       | Can show something that’s out of date; Can’t do everything offline                                                         | පරණ වෙච්ච දෙයක් පෙන්නන්න පුළුවන්; Offline හැමදේම කරන්න බැහැ                                                                  |
| Technologies      | Any web app, such as a Progressive Web App                                                                                 |                                                                                                                      |

### Local database (db)

|                   | English                                                                                                                             | සිංහල                                                                                                     |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Kind              | Database on the phone                                                                                                               | Phone එකේ database එක                                                                                    |
| Simple summary    | The notebook in your pocket. Everything’s in there, wherever you are.                                                               | සාක්කුවේ තියෙන notebook එක. ඔයා කොහේ හිටියත් ඔක්කොම ඒකේ.                                                        |
| Like in real life | Like a waiter’s order pad.                                                                                                          | Waiter කෙනෙක් orders ලියන පොත වගේ.                                                                         |
| What it does      | Keeps what Kai has counted; Can be read anywhere                                                                                    | Kai ගණන් කරපු ඒවා තියාගන්නවා; ඕනෑම තැනක කියවන්න පුළුවන්                                                           |
| Talks to          | Kai’s app; Sync                                                                                                                     | Kai’s app; Sync                                                                                          |
| Technical summary | The stock, kept on the phone in IndexedDB. It’s the only place the app reads from, so the app works with or without a network.      | Phone එකේ IndexedDB එකේ තියෙන stock එක. App එක කියවන්නේ මෙතනින් විතරයි, ඉතින් network එක තිබ්බත් නැතත් app එක වැඩ.    |
| How it works      | It keeps JavaScript objects in stores, and changes them in transactions. What it holds stays there after the browser’s been closed. | JavaScript objects stores වල තියාගෙන, transactions වලින් වෙනස් කරනවා. Browser එක වැහුවට පස්සෙත් ඒවා එතන තියෙනවා. |
| Responsibilities  | Be the app’s source of truth; Keep the stock between visits                                                                         | App එකේ source of truth එක වෙන්න; එක visit එකක ඉඳන් ඊළඟ එකට stock එක තියාගන්න                                |
| Inputs            | Kai’s changes; Other people’s changes, through Sync                                                                                 | Kai ගේ වෙනස්කම්; Sync එකෙන් එන, අනිත් අයගේ වෙනස්කම්                                                             |
| Outputs           | The stock, to Kai’s app                                                                                                             | Kai’s app එකට stock එක                                                                                   |
| Examples          | mugs: 13 ✓; up to date ✓                                                                                                            | mugs: 13 ✓; දැන් අලුත් ✓                                                                                    |
| Advantages        | Quick; Needs no signal                                                                                                              | වේගවත්; Signal ඕනේ නැහැ                                                                                   |
| Limitations       | Only on this phone, until it’s sent; The browser or Kai can clear it                                                                | යවනකම් තියෙන්නේ මේ phone එකේ විතරයි; Browser එකට හෝ Kai ට clear කරන්න පුළුවන්                                     |
| Technologies      | IndexedDB, idb, Dexie                                                                                                               |                                                                                                          |

### Outbox (outbox)

|                   | English                                                                                                                                                 | සිංහල                                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | List of unsent changes                                                                                                                                  | තාම නොයවපු වෙනස්කම්                                                                                                                           |
| Simple summary    | The tray by the door, with letters waiting for the post.                                                                                                | දොර ළඟ tray එක. තැපෑල එනකම් ලියුම් ඒකේ තියෙනවා.                                                                                                 |
| Like in real life | Like the half of a raffle ticket that goes in the box.                                                                                                  | Raffle ticket එකේ box එකට දාන කෑල්ල වගේ.                                                                                                    |
| What it does      | Keeps letters until Granny has them; Keeps them in order                                                                                                | ආච්චිට ලැබෙනකම් ලියුම් තියාගන්නවා; ඒවා පිළිවෙලට තියාගන්නවා                                                                                             |
| Talks to          | Kai’s app; Sync                                                                                                                                         | Kai’s app; Sync                                                                                                                            |
| Technical summary | The changes that haven’t reached the server yet, in order, each with its own ID. It’s filled in the same transaction as the data.                       | තාම server එකට ගිහින් නැති වෙනස්කම්, පිළිවෙලට, හැම එකකටම තමන්ගේම ID එකක් එක්ක. මේක පිරෙන්නේ data ලියන transaction එකෙන්මයි.                                |
| How it works      | It’s usually kept in the same database as the stock. It has its own place here because it has its own job. A change leaves only when the server has it. | සාමාන්‍යයෙන් මේක තියෙන්නේ stock එක තියෙන database එකේමයි. වෙනම වැඩක් තියෙන නිසා මෙතන වෙනම තැනක් දීලා තියෙනවා. Server එකට ලැබුණාම විතරයි වෙනසක් මෙතනින් යන්නේ. |
| Responsibilities  | Remember what still has to be sent; Keep the order                                                                                                      | තව යවන්න තියෙන දේ මතක තියාගන්න; පිළිවෙල තියාගන්න                                                                                                   |
| Inputs            | Kai’s changes                                                                                                                                           | Kai ගේ වෙනස්කම්                                                                                                                              |
| Outputs           | One change at a time, to Sync                                                                                                                           | Sync එකට, එක පාරකට එක වෙනසක්                                                                                                                |
| Examples          | 1 letter waiting; empty ✓                                                                                                                               | ලියුම් 1ක් තියෙනවා; හිස් ✓                                                                                                                        |
| Advantages        | A change can’t be forgotten                                                                                                                             | වෙනසක් අමතක වෙන්නේ නැහැ                                                                                                                      |
| Limitations       | One bad change can hold up the rest; Lost if the data’s cleared                                                                                         | එක නරක වෙනසකින් අනිත් ඒවා හිර වෙන්න පුළුවන්; Data clear කළොත් මේකත් නැති වෙනවා                                                                         |
| Technologies      | An IndexedDB object store                                                                                                                               |                                                                                                                                            |

### Sync (sync)

|                   | English                                                                                                                                  | සිංහල                                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Kind              | Part of the app                                                                                                                          | App එකේ කොටසක්                                                                                                 |
| Simple summary    | The post. It takes your letters to Granny, and brings hers back.                                                                         | තැපෑල. ඔයාගේ ලියුම් ආච්චිට ගෙනියනවා, ආච්චිගේ ඒවා ගේනවා.                                                               |
| Like in real life | Like a post office queue: one at a time, in order.                                                                                       | Post office එකක පෝලිමක් වගේ: එකින් එක, පිළිවෙලට.                                                                    |
| What it does      | Takes the letters when it can; Asks what’s new                                                                                           | පුළුවන් වෙලාවට ලියුම් ගෙනියනවා; අලුත් මොනවද කියලා අහනවා                                                                 |
| Talks to          | Outbox; Shop server; Local database                                                                                                      | Outbox; Shop server; Local database                                                                           |
| Technical summary | The part of the app that talks to the server. It sends the outbox, one change at a time, and fetches what others have changed.           | Server එකත් එක්ක කතා කරන, app එකේ කොටස. Outbox එක එකින් එක යවලා, අනිත් අය වෙනස් කරපු ඒවා ගේනවා.                       |
| How it works      | It tries when the app opens, after each change, and when the network comes back. It removes a change only after the server has answered. | App එක අරිනකොට, හැම වෙනසකටම පස්සේ, network එක ආපහු ආවම try කරනවා. වෙනසක් අයින් කරන්නේ server එක උත්තර දුන්නට පස්සේ විතරයි. |
| Responsibilities  | Send in order, from one place; Fetch changes, with deletions                                                                             | එක තැනකින්, පිළිවෙලට යවන්න; Deletes එක්කම වෙනස්කම් ගේන්න                                                               |
| Inputs            | The outbox; Changes from the server                                                                                                      | Outbox එක; Server එකෙන් එන වෙනස්කම්                                                                              |
| Outputs           | Requests to the server; Changes to the local database                                                                                    | Server එකට requests; Local database එකට වෙනස්කම්                                                                |
| Examples          | oldest first; what’s new since 41?                                                                                                       | පරණම එක මුලින්; 41 න් පස්සේ මොනවද?                                                                                 |
| Advantages        | The rest of the app never waits for the network                                                                                          | App එකේ අනිත් කොටස් network එක එනකම් ඉන්නේ නැහැ                                                                    |
| Limitations       | Can’t tell a lost answer from a lost request                                                                                             | නැති වුණේ උත්තරයද request එකද කියලා කියන්න බැහැ                                                                     |
| Technologies      | fetch(), Web Locks, Background Sync                                                                                                      |                                                                                                               |

### Shop server (server)

|                   | English                                                                                                                                     | සිංහල                                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Kind              | Web server                                                                                                                                  | Web server                                                                                                        |
| Simple summary    | Granny’s house, where all the letters go.                                                                                                   | හැම ලියුමක්ම යන, ආච්චිගේ ගෙදර.                                                                                         |
| Like in real life | Like someone who reads every letter, and puts it all together.                                                                              | හැම ලියුමක්ම කියවලා, ඔක්කොම එකට එකතු කරන කෙනෙක් වගේ.                                                                     |
| What it does      | Gets everybody’s letters; Tells everybody what’s new                                                                                        | හැමෝගෙම ලියුම් ගන්නවා; අලුත් මොනවද කියලා හැමෝටම කියනවා                                                                    |
| Talks to          | Sync; Mia’s app                                                                                                                             | Sync; Mia’s app                                                                                                   |
| Technical summary | Everybody’s stock, put together. It remembers which changes it has seen, and numbers them, so that each phone can ask for what it’s missed. | හැමෝගෙම stock එක, එකට එකතු කරලා. දැකපු වෙනස්කම් මතක තියාගෙන, ඒවාට අංක දානවා, ඉතින් හැම phone එකකටම මගහැරුණ ඒවා අහන්න පුළුවන්. |
| How it works      | It checks each change’s ID, and counts a new one only once. It keeps a tombstone for anything that’s been deleted.                          | හැම වෙනසකම ID එක බලලා, අලුත් එකක් ගණන් කරන්නේ එක පාරයි. Delete කරපු දේකට tombstone එකක් තියාගන්නවා.                         |
| Responsibilities  | Count each change once; Number the changes                                                                                                  | හැම වෙනසක්ම එක පාරක් ගණන් කරන්න; වෙනස්කම් වලට අංක දාන්න                                                                  |
| Inputs            | Changes from every phone                                                                                                                    | හැම phone එකකින්ම එන වෙනස්කම්                                                                                         |
| Outputs           | Answers; What’s changed since a number                                                                                                      | උත්තර; අංකයකට පස්සේ වෙනස් වුණ දේවල්                                                                                    |
| Examples          | seen it: still 13 ✓; 2 changes, now at 43                                                                                                   | ආපු එකක්: තාම 13 ✓; වෙනස් 2යි, දැන් 43                                                                                 |
| Advantages        | Puts everybody’s changes together                                                                                                           | හැමෝගෙම වෙනස්කම් එකට එකතු කරනවා                                                                                      |
| Limitations       | Hears nothing until a phone has a signal                                                                                                    | Phone එකකට signal එනකම් මුකුත් දන්නේ නැහැ                                                                              |
| Technologies      | Any web server with a database                                                                                                              |                                                                                                                   |

### Mia’s app (mia)

|                   | English                                                                                                    | සිංහල                                                                                                               |
| ----------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Kind              | Web app                                                                                                    | Web app                                                                                                            |
| Simple summary    | Somebody else who writes to Granny.                                                                        | ආච්චිට ලියන තව කෙනෙක්.                                                                                                 |
| Like in real life | Like the other person with the shopping list.                                                              | Shopping list එක බෙදාගන්න අනිත් කෙනා වගේ.                                                                             |
| What it does      | Changes the same list; Can disagree with Kai                                                               | ඒ list එකම වෙනස් කරනවා; Kai ත් එක්ක එකඟ නොවෙන්න පුළුවන්                                                                   |
| Talks to          | Shop server                                                                                                | Shop server                                                                                                        |
| Technical summary | The same app on another phone, with a database and an outbox of its own. Its changes can clash with Kai’s. | තව phone එකක තියෙන, මේ app එකම. ඒකට තමන්ගේම database එකකුත් outbox එකකුත් තියෙනවා. ඒකේ වෙනස්කම් Kai ගේ ඒවත් එක්ක ගැටෙන්න පුළුවන්. |
| How it works      | It works just like Kai’s app. Neither phone knows what the other one has done until both have synced.      | Kai ගේ app එක වගේමයි. දෙකම sync වෙනකම්, එක phone එකක් කරපු දේ අනික දන්නේ නැහැ.                                           |
| Responsibilities  | Keep and send Mia’s changes                                                                                | Mia ගේ වෙනස්කම් තියාගෙන, යවන්න                                                                                         |
| Inputs            | Mia’s taps; Changes from the server                                                                        | Mia ගේ taps; Server එකෙන් එන වෙනස්කම්                                                                                 |
| Outputs           | Mia’s changes                                                                                              | Mia ගේ වෙනස්කම්                                                                                                      |
| Examples          | plates: removed; +5                                                                                        | plates: අයින් කළා; +5                                                                                                |
| Advantages        | Two people can work at the same time                                                                       | දෙන්නෙක්ට එකම වෙලාවේ වැඩ කරන්න පුළුවන්                                                                                   |
| Limitations       | Two people can change the same thing                                                                       | දෙන්නෙක්ට එකම දේ වෙනස් කරන්නත් පුළුවන්                                                                                     |
| Technologies      | Any web app, such as a Progressive Web App                                                                 |                                                                                                                    |

## Words to know

| Term                | English                                                                                                              | සිංහල                                                                                   |
| ------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Online-first        | An app that asks the server first, so it stops working without a network.                                            | මුලින්ම server එකෙන් අහන app එකක්, ඉතින් network එක නැත්නම් වැඩ කරන්නේ නැහැ.                     |
| Source of truth     | The one place that’s believed when copies of something differ.                                                       | Copies අතරේ වෙනසක් තියෙනවා නම්, හරි කියලා පිළිගන්න තැන.                                        |
| IndexedDB           | A database built into every browser, for keeping an app’s data on the device.                                        | App එකක data device එකේම තියාගන්න, හැම browser එකකම තියෙන database එකක්.                   |
| Outbox              | A list of changes that have been saved here, but not sent yet.                                                       | මෙතන save කරලා, ඒත් තාම යවලා නැති වෙනස්කම් list එකක්.                                       |
| Transaction         | Several changes that all happen together, or not at all.                                                             | වෙනස්කම් කිහිපයක්: ඔක්කොම එකට වෙනවා, නැත්නම් එකක්වත් වෙන්නේ නැහැ.                                 |
| Sync                | Sending your changes and fetching other people’s, so that copies match again.                                        | Copies ආයෙත් ගැළපෙන්න, තමන්ගේ වෙනස්කම් යවලා අනිත් අයගේ ඒවා ගේන එක.                            |
| Background Sync     | A browser feature that can send things when the network returns, even if the app’s closed. Not every browser has it. | App එක වහලා තිබ්බත්, network එක ආවම යවන්න පුළුවන් browser feature එකක්. හැම browser එකකම නැහැ. |
| Idempotency key     | An ID that stays the same when a change is sent again, so it’s counted once.                                         | වෙනසක් ආයෙත් යැව්වත් වෙනස් නොවෙන ID එකක්, ඉතින් ගණන් කරන්නේ එක පාරයි.                             |
| Tombstone           | A note saying that something has been deleted, so that other copies find out.                                        | අනිත් copies වලටත් දැනගන්න, දෙයක් delete කළා කියලා තියන note එකක්.                             |
| Conflict            | Two changes to the same thing, made without knowing about each other.                                                | එකක් ගැන අනික දන්නේ නැතුව, එකම දේට කරපු වෙනස්කම් දෙකක්.                                        |
| Last write wins     | A rule for conflicts: keep the newest change, and lose the other one.                                                | Conflicts වලට rule එකක්: අලුත්ම වෙනස තියාගන්නවා, අනික නැති වෙනවා.                             |
| Offline-first       | An app that works from the device first, and catches up with the server later.                                       | මුලින්ම device එකෙන් වැඩ කරලා, පස්සේ server එකත් එක්ක ගැළපෙන app එකක්.                         |
| Dead-letter queue   | A separate place for messages that can’t be delivered, so they don’t block others.                                   | අනිත් ඒවා හිර නොවෙන්න, යවන්න බැරි messages වෙනම තියන තැනක්.                                    |
| Best-effort storage | The usual kind: the browser may clear it if it runs out of space.                                                    | සාමාන්‍ය storage එක: ඉඩ ඉවර වුණොත් browser එකට clear කරන්න පුළුවන්.                           |
| Persistent storage  | Storage that the browser has agreed not to clear by itself.                                                          | තනියම clear කරන්නේ නැහැ කියලා browser එක එකඟ වුණ storage එකක්.                              |

## Message captions

| Message       | English                             | සිංහල                              |
| ------------- | ----------------------------------- | --------------------------------- |
| save-now      | Save three more mugs, on the server | තව mugs තුනක්, server එකේ save කරන්න |
| put-mugs      | Write it down: 13 mugs              | ලියාගන්න: mugs 13                   |
| put-plates    | Write it down: 8 plates             | ලියාගන්න: plates 8                  |
| saved         | It’s written down                   | ලියාගත්තා                           |
| read-stock    | What’s in stock?                    | Stock එකේ මොනවද තියෙන්නේ?           |
| stock-list    | The stock, from the phone           | Stock එක, phone එකෙන්              |
| put-changes   | Write down what’s new               | අලුත් දේවල් ලියාගන්න                   |
| persist       | Please keep this app’s data         | මේ app එකේ data තියාගන්න            |
| letter-mugs   | A letter: three more mugs           | ලියුමක්: තව mugs තුනක්                 |
| letter-shelf  | A letter: one more, on shelf 9      | ලියුමක්: අංක 9 රාක්කෙට තව එකක්         |
| letter-plates | A letter: two more plates           | ලියුමක්: තව plates දෙකක්              |
| letter-forks  | A letter: five more forks           | ලියුමක්: තව forks පහක්                |
| remove        | It’s there: take the letter out     | ඒක ගියා: ලියුම අයින් කරන්න              |
| aside         | Put this letter in the special tray | මේ ලියුම වෙනම tray එකට දාන්න         |
| post-mugs     | Three more mugs                     | තව mugs තුනක්                       |
| post-shelf    | One more, on shelf 9                | අංක 9 රාක්කෙට තව එකක්               |
| post-plates   | Two more plates                     | තව plates දෙකක්                    |
| post-forks    | Five more forks                     | තව forks පහක්                      |
| total-12      | Kai: there are 12 mugs now          | Kai: දැන් mugs 12යි                 |
| total-15      | Mia: there are 15 mugs now          | Mia: දැන් mugs 15යි                 |
| add-2         | Kai: two more mugs                  | Kai: තව mugs දෙකක්                 |
| add-5         | Mia: five more mugs                 | Mia: තව mugs පහක්                  |
| delete-plates | Take the plates off the list        | Plates ටික list එකෙන් අයින් කරන්න      |
| get-changes   | What’s new since change 41?         | 41 වෙනි වෙනසෙන් පස්සේ මොනවද අලුත්?     |
| ok-mugs       | Got it: 13 mugs                     | ලැබුණා: mugs 13                    |
| ok-again      | I’ve had that one: still 13 mugs    | ඒක නම් දැනටමත් ආවා: තාම mugs 13     |
| ok-plates     | Got it: 8 plates                    | ලැබුණා: plates 8                   |
| ok-forks      | Got it: 5 forks                     | ලැබුණා: forks 5                    |
| refused       | No: there’s no shelf 9              | බැහැ: අංක 9 රාක්කයක් නැහැ           |
| ok-changes    | Two changes, up to number 43        | වෙනස්කම් දෙකයි, දැන් අංකය 43          |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge          | English                     | සිංහල                 |
| -------------- | --------------------------- | -------------------- |
| three-mugs     | 3 more mugs                 | තව mugs 3ක්           |
| unreachable    | can’t be reached ✗          | යන්න බැහැ ✗           |
| saving         | saving…                     | save වෙනවා…          |
| count-lost     | count lost ✗                | ගාණ නැති වුණා ✗        |
| mugs-13        | mugs: 13 ✓                  | mugs: 13 ✓           |
| saved-7        | saved in 7 ms ✓             | 7 ms න් save ✓        |
| not-asked      | not asked                   | ඇහුවේ නැහැ            |
| one-letter     | 1 letter waiting            | ලියුම් 1ක් තියෙනවා        |
| letters        | {count} letters waiting     | ලියුම් {count}ක් තියෙනවා  |
| not-sent       | saved here, not sent yet    | මෙතන save, යවලා නැහැ |
| oldest-first   | oldest first                | පරණම එක මුලින්          |
| got-mugs       | +3 mugs: got it             | +3 mugs: ලැබුණා       |
| empty          | empty ✓                     | හිස් ✓                 |
| all-sent       | all sent ✓                  | ඔක්කොම යැව්වා ✓        |
| send-again     | no answer: send again       | උත්තර නැහැ: ආයෙත්      |
| seen-it        | seen it: still 13 ✓         | ආපු එකක්: තාම 13 ✓     |
| plates-removed | plates: removed             | plates: අයින් කළා      |
| plates-here    | plates: still here          | plates: තාම තියෙනවා   |
| since-41       | what’s new since 41?        | 41 න් පස්සේ මොනවද?     |
| two-changes    | 2 changes, now at 43        | වෙනස් 2යි, දැන් 43      |
| up-to-date     | up to date ✓                | දැන් අලුත් ✓            |
| kai-total      | 10, so now 12               | 10යි, දැන් 12යි         |
| mia-total      | 10, so now 15               | 10යි, දැන් 15යි         |
| should-17      | 15, should be 17 ✗          | 15යි, 17 වෙන්න ඕනේ ✗   |
| plus-2         | +2                          | +2                   |
| plus-5         | +5                          | +5                   |
| seventeen      | 17 ✓                        | 17 ✓                 |
| list-works     | stock list: works           | stock list: වැඩ      |
| sent-later     | counts: sent later          | counts: පස්සේ යවනවා   |
| needs-signal   | paying: needs a signal      | ගෙවන්න: signal ඕනේ    |
| pay-upstairs   | pay when you’re upstairs    | උඩට ගිහින් ගෙවන්න        |
| no-shelf       | 422: no such shelf          | 422: ඒ රාක්කේ නැහැ    |
| again          | again, and again…           | ආයෙත්, ආයෙත්…          |
| stuck          | 3 letters stuck ✗           | ලියුම් 3ක් හිරවෙලා ✗      |
| put-aside      | 422: put it aside           | 422: පැත්තකින් තියමු      |
| got-letters    | {count} letters: got them ✓ | ලියුම් {count}ක් ලැබුණා ✓ |
| needs-help     | 1 needs help                | 1කට උදව් ඕනේ          |
| check-one      | please check one count      | එක ගාණක් බලන්න         |
| all-gone       | all gone ✗                  | ඔක්කොම ගියා ✗          |
| heard-nothing  | heard nothing               | මුකුත් දන්නේ නැහැ        |
| keep-this      | asked to keep this          | තියාගන්න කිව්වා          |
| two-not-sent   | 2 not sent. Sign out?       | 2ක් ඉතුරුයි. Sign out?   |
