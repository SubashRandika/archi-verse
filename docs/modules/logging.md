# Module script: Logging, "The hamster notebook"

- **Status:** approved (2026-12-27) at Checkpoint 1, with all ten review items, Phase 7. Built in English and Sinhala.
- **Plan approved** 2026-12-27, with all eight decisions:
  - the story is a hamster that three neighbours look after, with a notebook next to the cage. The example is Mia's bike rental, where Kai brought a bike back, but the shop says that Kai still has it;
  - eight steps in three chapters, and two scenarios: "The notebook is full" (from step 6) and "Only on Kai's phone" (from step 5);
  - the lesson is about writing good logs. Metrics and Distributed Tracing get lessons of their own;
  - errors in the browser have a scenario of their own;
  - one-line pointers, not lessons, for Observability, Error Boundaries and Disaster Recovery;
  - a tryout on this computer only, with small programs and made-up rentals;
  - more words to search for: "log levels", "JSON logs", "log rotation", "console.log" and "error tracking";
  - a fact check against five public pages, and the OWASP page that was saved for Observability.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **Node 22** and Chromium: `.playwright-mcp/lg-tryout/`. The numbers are from two complete runs. If they differed, both are given.
- **Fact check: done on 2026-12-27.** Every fact with a source was compared with the saved pages in `.playwright-mcp/lg-facts/`: The Twelve-Factor App, "Logs" _(12-factor)_; OpenTelemetry, "Logs Data Model" _(OpenTelemetry)_; Node.js, "Process" _(Node docs)_; Docker, "Configure logging drivers" _(Docker docs)_; and MDN, "Navigator: sendBeacon()" _(MDN)_. The OWASP Logging Cheat Sheet _(OWASP)_ was saved for Observability, in `.playwright-mcp/ob-facts/`.
- _(general)_ marks well-known practice without a saved source. _(worked out)_ marks plain arithmetic.

---

## Changes from the plan

- **None in the steps, scenarios, parts or wires.** The five pages corrected details inside the steps. They're listed in review item 1.
- **The two scenarios swapped places,** so that they follow the order of the steps (review item 2).

---

## Learning objectives

After this module, the learner can:

1. Say why a program needs notes, and what they're good for.
2. Write a log line with a time, an event name and named details.
3. Choose the right level, and decide which levels are kept.
4. Put a whole job into one line.
5. Write an error down once, together with its cause.
6. Get logs out of the program, so that they survive it.
7. Stop a flood of lines before it slows down the program.
8. Decide how long logs are kept, and why.

## The running example

| Thing        | Value (illustrative)                                                                           |
| ------------ | ---------------------------------------------------------------------------------------------- |
| The shop     | Mia rents out bikes. Each one stands in a lock that opens and closes by itself                 |
| The puzzle   | Kai brought bike 7 back yesterday at 18:42. The shop says that Kai still has it                |
| The number   | It's rental 42                                                                                 |
| In the story | Three neighbours look after Biscuit, the hamster. Everybody writes in the notebook by the cage |

## The scene

| Part          | Shape    | Label         | Role                                   |
| ------------- | -------- | ------------- | -------------------------------------- |
| Kai's page    | mobile   | Kai's page    | What Kai sees on the phone             |
| Bike shop     | service  | Bike shop     | Rents bikes out, and takes them back   |
| Lock service  | service  | Lock service  | Talks to the locks                     |
| Log collector | hop      | Log collector | Picks up the notes, and passes them on |
| Log store     | database | Log store     | Keeps the notes, and finds them again  |
| Mia's desk    | widget   | Mia's desk    | Where Mia reads them                   |

**Wires:** Kai's page → Bike shop; Bike shop → Lock service; Bike shop and Lock service → Log collector; Log collector → Log store; Log store → Mia's desk. No wires cross.

**No engine change and no new shapes.**

---

## Chapter 1: Notes worth reading

### Step 1. What happened yesterday?

**Scene:** yesterday evening, Kai brought a bike back (at Kai's page: “bringing it back…”). Today, the shop still wants money for it (red, at Kai's page: “you still have it ✗”). Mia asks the Bike shop, but the program has forgotten all about yesterday (amber, at the Bike shop: “yesterday? No idea”). Luckily, the Lock service wrote something down, and the Log store has kept it (at the Log store: “18:42: lock 7 jammed”). So the bike was there, and only the lock didn't close (at Mia's desk: “so it is back! ✓”). Kai doesn't have to pay any more (at Kai's page: “rental ended ✓”).

#### Beginner

> The family's on holiday, and the neighbours are looking after Biscuit, the hamster. Today, Biscuit won't eat. Is he ill? Ask him! But hamsters don't talk. Luckily, there's a notebook next to the cage: "This morning: three nuts, a slice of apple, and half my sandwich." Aha! Biscuit isn't ill. He's just full.

> **Like in real life:** Grandpa writes on the calendar when he watered the cactus. Otherwise, it gets water every day.

#### Advanced

> - **A log is a list of events, each with a time,** in the order in which they happened (12-factor).
> - **A program forgets.** What's in its memory is gone after a restart. It can't be asked about yesterday _(general)_.
> - **You can't stop a program that thousands of people are using,** just to look inside. So it has to tell you by itself _(general)_.
> - **Logs are for what has already happened:** finding faults, explaining a single case, and noticing attacks (OWASP).
> - **A log isn't the truth about your data.** Whether a bike is back belongs in the database. The log says how it came to that _(general)_.
> - **One of three kinds of clue:** metrics show that something's wrong, and traces show where _(general)_. See Observability.

> **Example:**
>
> ```text
> const log = [
>   { at: "18:40", what: "bike here" },
>   { at: "18:42", what: "jammed" },
>   { at: "18:43", what: "gave up" },
> ];
>
> // what happened after 18:41?
> log.filter((l) => l.at > "18:41")
>   .map((l) => l.what);
> // ["jammed", "gave up"]
> ```

**Terms:** Log · Event · Timestamp

### Step 2. A note with everything in it

**Scene:** a return goes wrong, and the Bike shop writes it down (amber, at the Bike shop: “didn’t work”). Mia reads that the next morning (amber, at Mia's desk: “what didn’t? Whose?”). So the notes get names for everything that matters (at the Bike shop: “rental 42, bike 7”). The Lock service does the same, with the same names (at the Lock service: “rental 42, lock 7”). Now the Log store can sort and search (at the Log store: “rental 42: 4 notes ✓”), and Mia sees the whole story (at Mia's desk: “now I get it ✓”).

#### Beginner

> In the notebook, it says: "Did it." Did what? Fed Biscuit? Cleaned the cage? Or did Biscuit do something on the carpet? And who wrote that, and when? A good note says: "Tuesday, 8 o'clock, Mrs Green: Biscuit's had two nuts." Then nobody feeds him twice.

> **Like in real life:** on the box in the attic, it says "things". But which things? And whose?

#### Advanced

> - **A name for the event, and named details,** instead of a sentence. A machine can search, count and sort that _(general)_. It's called a structured log, and it's often JSON. Nobody can sneak in a made-up line with a line break, either (OWASP).
> - **What it saves:** there were 4 notes for each of 1,000 rentals. Searching sentences for "42" found 207 and 186 lines, but only 3 were about rental 42, and the fourth was missed. With `rental = 42`, it was exactly 4 _(tried out)_.
> - **What belongs in a line:** the time, how important it is, what happened, and where it comes from. OpenTelemetry has fixed names for these, but doesn't make you fill them in (OpenTelemetry).
> - **Write the time in UTC,** such as `2026-10-25T00:30:00Z`. When the clocks go back, 2:30 comes twice in one night _(general)_.
> - **The trace ID, too.** Then the notes of all the parts belong together (OpenTelemetry). See Observability.
> - **No passwords, no card numbers** (OWASP). See Observability.

> **Example:**
>
> ```text
> const line = JSON.stringify({
>   time: "2026-10-25T00:30:00Z",
>   level: "warn",
>   event: "return_failed",
>   rental: 42, bike: 7,
>   reason: "lock doesn't answer",
> });
>
> JSON.parse(line).rental; // 42
> line.includes("\n");    // false
> ```

**Terms:** Structured log · Event · UTC

### Step 3. How loud?

**Scene:** the Bike shop writes down every little thing (amber, at the Bike shop: “debug: 12 notes each”). The Log store fills up (amber, at the Log store: “14,010 notes”), and Mia can't find what's important (amber, at Mia's desk: “where’s the error?”). So every note gets a level, and on normal days, only the louder ones are kept (at the Bike shop: “info and louder ✓”). The Log store has room again (at the Log store: “2,010 notes”). Now something really goes wrong (red, at the Lock service: “error: no answer ✗”), and Mia sees it straight away (at Mia's desk: “there it is ✓”).

#### Beginner

> "Biscuit's asleep." "Biscuit's still asleep." "Biscuit's turned over." "BISCUIT'S GONE!" "Biscuit's cage smells a bit." Did you see it? The important one was hidden in the middle! So there are colours now. Grey is for "nice to know", yellow's for "hm, strange", and red's for "come quickly!"

> **Like in real life:** a cat has different meows. One means "I'm bored", and another one means "I'm stuck in the wardrobe".

#### Advanced

> - **The usual levels,** from quiet to loud: trace, debug, info, warn, error and fatal (OpenTelemetry).
> - **What they mean:** debug is for whoever's writing the program. Info says what normally happens. Warn means that something's strange, but it went on. Error means that something failed, and somebody should look at it _(general)_.
> - **A threshold decides what's written.** With 1,000 rentals, it was 14,010 lines from debug on, 2,010 from info on, and 10 from warn on. The 10 errors were always there _(tried out)_.
> - **Make it possible to change the level without a new release.** Then you can turn debug on for ten minutes when you need it _(general)_.
> - **A customer's typing mistake isn't an error of the shop.** If everything's an error, nobody looks any more _(general)_.
> - **Numbers behind the names:** in OpenTelemetry, info starts at 9 and error at 17. So different programs can be compared (OpenTelemetry).

> **Example:**
>
> ```text
> const LOUD = {
>   debug: 5, info: 9,
>   warn: 13, error: 17 };
> const keep = (level, from) =>
>   LOUD[level] >= LOUD[from];
>
> keep("debug", "info"); // false
> keep("info", "info");  // true
> keep("error", "warn"); // true
> ```

**Terms:** Log level · Threshold · Debug log

---

## Chapter 2: Good habits

### Step 4. One line for the whole job

**Scene:** Kai brings a bike back, and the Bike shop writes a note for each little thing that it does (amber, at the Bike shop: “20 little notes…”). Lots of others are doing the same right now, so they get all mixed up (amber, at the Log store: “50 returns, all mixed”). Mia has to pick them out one by one (amber, at Mia's desk: “reading 972 lines…”). From now on, the Bike shop collects everything about one return, and writes it down when it's finished (at the Bike shop: “one note at the end ✓”). There's exactly one for each return (at the Log store: “50 returns, 50 notes ✓”), and Mia only needs one look (at Mia's desk: “all in one line ✓”).

#### Beginner

> "Opened the cage." "Took a nut." "Biscuit's sniffing." "Biscuit's eating." "Closed the cage." That's five notes for one nut! And in between, somebody else wrote about the goldfish. Better wait until you've finished, and then write: "Fed Biscuit: one nut, two minutes, he was happy."

> **Like in real life:** after the holidays, you tell your friend about the whole trip. You don't ring up after every ice cream.

#### Advanced

> - **One wide line at the end of each job,** with everything that's known by then: who, what, how long, how it ended. It's sometimes called a canonical log line _(general)_.
> - **What it saves:** 50 jobs at the same time wrote 20 lines each. The 20 lines of one job were spread over 972 and 942 lines. With one line for each job, there were 50 in all _(tried out)_.
> - **It answers questions with one search:** all returns over 5 seconds, at lock 7, from app 2.3. No lines have to be put together first _(general)_.
> - **Collect the details on the way,** in an object that belongs to this one job. In Node, `AsyncLocalStorage` can hold it _(general)_. See Observability.
> - **Write it in `finally`,** so that it's written even if the job fails _(general)_.
> - **The weak spot:** if the program is killed in the middle, the line is never written. So one short line at the start is useful for long jobs _(general)_.

> **Example:**
>
> ```text
> const lines = [];
> function giveBack(bike) {
>   const note = { what: "back", bike };
>   try {
>     note.lock = bike === 7
>       ? "jammed" : "closed";
>     note.ok = note.lock === "closed";
>   } finally {
>     lines.push(JSON.stringify(note));
>   }
> }
>
> [7, 8].forEach(giveBack);
> lines.length; // 2
> lines[0].includes("jammed"); // true
> ```

**Terms:** Canonical log line · Structured log · AsyncLocalStorage

### Step 5. Write an error down once

**Scene:** lock 7 doesn't answer, and the Lock service writes that down (red, at the Lock service: “lock 7: no answer ✗”). It tells the Bike shop, which writes it down as well, twice even (red, at the Bike shop: “return failed ✗”). So one jammed lock has become three errors (amber, at the Log store: “3 errors”), and Mia thinks that everything's broken (amber, at Mia's desk: “3 things broken?!”). So now, the Lock service only passes it on (at the Lock service: “I’ll pass it on”). The Bike shop writes it down once, with the reason (at the Bike shop: “once, with its cause ✓”). There's one problem and one error (at the Log store: “1 error ✓”), and Mia knows what to do (at Mia's desk: “lock 7 needs oil ✓”).

#### Beginner

> Biscuit's wheel squeaks. Mrs Green writes: "It squeaks!" She tells Mr Brown, and he writes: "It squeaks!" He tells the twins, and they write: "IT SQUEAKS!" In the evening, the family reads it on the phone: three broken wheels! No, just one. Whoever fetches the oil writes it down.

> **Like in real life:** one person rings the fire brigade, and tells them everything. Not all the neighbours one after the other.

#### Advanced

> - **Either write it down, or pass it on.** If you do both on every floor, 100 failures become 300 error lines _(tried out)_.
> - **Write it down where it's decided what happens next:** where the customer gets an answer, or where it's tried again _(general)_.
> - **Add what you know when you pass it on:** `new Error("return failed", { cause: error })`. So nothing of the first error is lost _(general)_.
> - **Careful with JSON:** `JSON.stringify(error)` gives `{}`. The message, the cause and the stack trace are missing _(tried out)_. So take them out yourself, or let a library such as Pino do it _(general)_.
> - **The stack trace** shows the way through the program to the spot where it happened. Keep it in the log, and don't show it to customers _(general)_.
> - **Errors that nobody catches** should be written down, too. After that, it's safest to let the program stop and start again (Node docs).

> **Example:**
>
> ```text
> const first = new Error("no answer");
> const error = new Error(
>   "return failed", { cause: first });
>
> JSON.stringify(error); // {}
>
> const note = (e) => e && {
>   message: e.message,
>   cause: note(e.cause),
> };
> note(error).message; // return failed
> note(error).cause;
> // { message: "no answer" }
> ```

**Terms:** Stack trace · Error cause · Uncaught error

### Step 6. Out of the program

**Scene:** the Bike shop keeps its notes in a file of its own (amber, at the Bike shop: “notes stay with me”). At night, its machine is replaced by a new one, and the file's gone with the old one (red, at the Bike shop: “machine replaced ✗”). Kai's question comes the next morning, and there's nothing left (red, at Mia's desk: “no notes at all ✗”). So now, the Bike shop just says what it's doing, and doesn't care who's listening (at the Bike shop: “I just say it ✓”). The Log collector picks up every line (at the Log collector: “I’m listening ✓”), and takes it to the Log store (at the Log store: “kept safe ✓”). The next time a machine's replaced, everything's still there (at Mia's desk: “all still here ✓”).

#### Beginner

> The notebook lies in the cage. That's handy, isn't it? Until Biscuit's hungry. Crunch, crunch, and Tuesday's gone! So the notebook doesn't stay in the cage any more. Whoever has something to say says it out loud, and Grandma writes it down in the next room. Biscuit can't get at it there.

> **Like in real life:** an umbrella in the car is no help when the car's gone.

#### Advanced

> - **The program only writes to standard output,** usually one event for each line, and straight away. It doesn't care about files, or where the lines end up (12-factor).
> - **Whatever runs the program collects the lines,** and takes them to where they're kept (12-factor). That's Docker, Kubernetes or a cloud, for example _(general)_.
> - **While you're developing,** you simply see the same lines in your terminal (12-factor).
> - **The last lines are in danger,** and often they're the important ones. A program wrote 5,000 lines in one go through a buffer, and stopped at once with `process.exit()`. None of them arrived. When it wrote bit by bit, the last 50 were missing _(tried out)_.
> - **Let it finish.** With `process.exitCode = 1` instead, all 5,000 arrived _(tried out)_. The Node docs recommend that, too (Node docs).
> - **`console.log` doesn't always wait.** Into a file, it does. Into a pipe, it waits on Windows, but not on Linux. So there, `process.exit()` can cut off the last lines (Node docs).

> **Example:**
>
> ```text
> const arrived = [];
> let box = [];
> const flush = () => {
>   arrived.push(...box); box = []; };
> const write = (line) => {
>   box.push(line);
>   if (box.length === 50) flush();
> };
>
> const all = Array(120).fill("line");
> all.forEach(write);
> // and now it crashes
> arrived.length; // 100
> box.length;     // 20 are lost
> ```

**Terms:** Standard output · Log collector · Buffer

---

## Chapter 3: Too many notes

### Step 7. When writing gets in the way

**Scene:** lock 7 is jammed again, and the Lock service keeps trying (amber, at the Lock service: “lock 7: again, again…”). Each time, the Bike shop writes a line (amber, at the Bike shop: “1,000 lines each time”). It's so busy writing that Kai has to wait (amber, at Kai's page: “slow today…”), and all that's left in the Log store is lock 7 (amber, at the Log store: “lock 7, lock 7, lock 7”). So from now on, the Bike shop counts instead of repeating itself (at the Bike shop: “same again: 999 times ✓”). Kai gets an answer quickly (at Kai's page: “quick again ✓”), and Mia finds something that nobody had noticed (at Mia's desk: “oh, a flat tyre! ✓”).

#### Beginner

> The twins are looking after Biscuit today, and they write down everything: "He's running." "He's running." "He's running." Page after page! Biscuit's hungry, but the twins have no time. They're writing. And that the water bottle's empty? That's on page 40, right at the bottom. "He ran for an hour" would've been enough.

> **Like in real life:** next door's dog barks at every leaf. When somebody really comes over the fence, nobody gets up.

#### Advanced

> - **Writing takes time, too.** With 1 line for each request, the answer took 0.6 and 2.1 ms. With 1,000 lines, it was 4.6 and 8.8 ms _(tried out)_. While Node waits for a line to be written, it can't do anything else (Node docs).
> - **Count repeated lines:** "the same again, 999 times". 300 requests then wrote 600 lines instead of 300,000, and took no longer than with one line _(tried out)_.
> - **Limit how many lines of one kind** are written each minute, and say how many were left out _(general)_.
> - **Keep only a part of what's normal,** but every error _(general)_. See "One in a hundred" in Observability.
> - **Decide what happens if nobody picks the lines up.** Normally, Docker lets the program wait. It can also put the lines in a box of 1 MB. When that's full, new lines are thrown away (Docker docs).
> - **No line for each turn of a loop.** One line after the loop is nearly always enough _(general)_.

> **Example:**
>
> ```text
> const lines = [];
> let last, times = 0;
> function note(text) {
>   if (text === last) return times++;
>   if (times) lines.push(
>     `same again: ${times} times`);
>   lines.push(text);
>   last = text; times = 0;
> }
> const all = [..."77777", "flat tyre"];
> all.forEach(note);
>
> lines.length; // 3 instead of 6
> lines[1];     // same again: 4 times
> ```

**Terms:** Log flood · Rate limit · Back pressure

### Step 8. Find it, and throw it away

**Scene:** the Log store has never thrown anything away (amber, at the Log store: “three years of notes”). When Mia looks for something, it takes ages (amber, at Mia's desk: “searching…”), and it costs more every month. Who needs to know which bike was rented three years ago on a Tuesday? So Mia makes a rule (at the Log store: “14 days, then gone ✓”). Only the bills are kept for longer, and somewhere else. Kai asks about yesterday (at Kai's page: “which bike was mine?”), and Mia finds it at once (at Mia's desk: “found it at once ✓”).

#### Beginner

> There are 47 full notebooks next to the cage now. Where does it say what Biscuit weighed last week? You'd have to look through a whole mountain! And who still wants to know what he ate three years ago? So: this week's notebook stays by the cage. The one from last week goes on the shelf. And the old ones go in the paper bin. Or to Biscuit, for his nest!

> **Like in real life:** you keep the receipt for your new shoes for as long as you could take them back. Not the one for every bread roll.

#### Advanced

> - **How long you keep logs is called retention.** Decide it on purpose: long enough for what you need, and for what the law asks. And no longer (OWASP).
> - **Different kinds, different times.** Debug lines for days, normal ones for weeks, and security events for longer _(general)_.
> - **It adds up:** 500 lines a second with 200 bytes each are 8.6 GB a day, and 260 GB in 30 days _(worked out)_.
> - **Old logs can be cheap.** They repeat themselves, so they get very small: 260 KB became 31 KB _(tried out)_. Slow, cheap storage is enough for them _(general)_.
> - **An index makes searching quick,** but it needs room, too. Some log stores only index a few details, and read through the rest _(general)_.
> - **Not everybody may read everything.** Write down who has looked, and protect logs from being changed (OWASP).

> **Example:**
>
> ```text
> const days = {
>   debug: 3, info: 14, warn: 14,
>   error: 90 };
> const keep = (line) =>
>   line.age <= days[line.level];
>
> keep({ level: "debug", age: 5 });
> // false
> keep({ level: "error", age: 60 });
> // true
>
> const gb = 500 * 200 * 86400 / 1e9;
> gb.toFixed(1); // 8.6 GB a day
> ```

**Terms:** Retention · Index · Log store

---

## Scenarios

### Only on Kai's phone (branches from step 5)

This scenario has two steps.

1. **Nobody hears about it.**
   - _Scene:_ Kai taps on a bike, but nothing happens (amber, at Kai's page: “nothing happens…”). Something's broken in the page, and it only says so in Kai's own browser (red, at Kai's page: “error: no map ✗”). The Bike shop never gets a request (at the Bike shop: “nobody’s asked me”), so there's no error in the Log store, either (at the Log store: “0 errors ✓”). Mia thinks that it's a quiet day (at Mia's desk: “all quiet today”).
   - _Beginner:_ Biscuit's staying at your cousin's for a day. There, he gets hiccups! But the notebook's at your house. So there's nothing in it. "He had a lovely day," says Grandma, and shuts the notebook.
   - _Advanced:_ **What's written to the console in the browser stays there.** Only the person with that phone could see it _(general)_. **The page runs on other people's devices,** with other browsers, old versions and bad connections. Much of what goes wrong there never happens at your desk _(general)_. **A silent page looks like a quiet day.** If the request never leaves, the server can't log anything _(general)_. **Two events tell you what nobody caught:** `error` and `unhandledrejection`. In the tryout, both of them reported an error, but one that had been caught didn't turn up _(tried out)_. **What the page shows then** is another question. See Error Boundaries.
   - _Example:_

     ```text
     const seenAtHome = (error) =>
       error.where === "server" ||
       error.sentHome === true;

     seenAtHome({ where: "server" });
     // true
     seenAtHome({ where: "browser",
       sentHome: false }); // false
     ```

   - _Everyday example:_ you're stuck in the lift, and press the button with the bell. But it isn't connected to anything.
   - _Terms:_ Uncaught error · Console

2. **The page sends it home.**
   - _Scene:_ now Kai's page reports its errors itself (at Kai's page: “error: sent home ✓”). The Bike shop takes the report, with the version of the app (at the Bike shop: “from app 2.3, thanks ✓”). It goes to the Log store with all the others (at the Log store: “12 times since noon”), and Mia sees what they've got in common (at Mia's desk: “only in app 2.3 ✓”). The map's repaired (at Kai's page: “the map’s back ✓”).
   - _Beginner:_ Your cousin gets a postcard with a stamp on it, ready to post. If anything happens, they write: "Biscuit had hiccups. It was the cucumber." Into the letterbox it goes, even if they're just on their way out. Now it's in the notebook, too!
   - _Advanced:_ **Send it even when the page is being left.** `navigator.sendBeacon()` hands the report to the browser, which sends it on its own. There's room for 64 KiB (MDN). **Waiting a moment first was too late:** when somebody moved on to another page, 0 of 40 reports arrived. With `sendBeacon`, it was 40 of 40 _(tried out)_. **A plain `fetch` mostly works, but not always:** when the connections were busy, 14 and 20 of 20 arrived. With `keepalive: true`, it was all 20 _(tried out)_. **Send it when the page is hidden** (`visibilitychange`), because phones often don't announce the end of a page (MDN). **Send the version, the browser and the page as well,** and keep the source maps, so that the lines can be read again _(general)_. **Be careful with what comes in.** Anybody can send you something, so never trust it (OWASP). Limit the size and the number, too _(general)_.
   - _Example:_

     ```text
     const report = (error, app) =>
       JSON.stringify({
         event: "page_error",
         message: error.message, app,
       });
     const text = report(
       new Error("no map"), "2.3");

     // navigator.sendBeacon("/log", text)
     JSON.parse(text).app; // 2.3
     ```

   - _Everyday example:_ now the button in the lift rings somebody up, and tells them which lift it is.
   - _Terms:_ sendBeacon · Error tracking · Source map

### The notebook is full (branches from step 6)

This scenario has two steps.

1. **The file grows and grows.**
   - _Scene:_ the Bike shop's notes are collected, but they stay in a file on its machine as well. Nobody has thought about that (amber, at the Bike shop: “log file: 40 GB”). One night, there's no room left (red, at the Bike shop: “disk full ✗”). Now it can't save anything else, either, not even a rental (red, at Kai's page: “can’t rent a bike ✗”). And the notes stop as well, just when Mia needs them (red, at Mia's desk: “last note: 03:12 ✗”).
   - _Beginner:_ The notebooks are piling up around the cage. One more, and another one. One evening, the door of the cage won't open any more, because the pile's in the way. Biscuit gets nothing to eat, because there's so much written about him!
   - _Advanced:_ **A log that nobody shortens takes all the room at some point.** Then other things fail that need the same disk: the database, uploads, temporary files _(general)_. **Containers aren't safe from it, either.** By default, Docker writes the output of each container to a file, and doesn't limit its size (Docker docs). **How quickly?** 500 lines a second with 200 bytes each fill 40 GB in less than 5 days _(worked out)_. **The log goes quiet just then,** because it can't be written, either _(general)_. **An attacker can do it on purpose,** by making your program write a lot (OWASP).
   - _Example:_

     ```text
     const bytes = 500 * 200; // a second
     const day = bytes * 86400 / 1e9;

     day;                  // 8.64 GB
     (40 / day).toFixed(1); // 4.6 days
     // the same with debug on: 7 times
     (40 / day / 7).toFixed(1); // 0.7
     ```

   - _Everyday example:_ the attic's so full that you can't get in any more. And that's where the Christmas tree is.
   - _Terms:_ Disk space · Log rotation

2. **Always a fresh page.**
   - _Scene:_ from now on, the Bike shop starts a new file when the old one's big enough (at the Bike shop: “new file every 10 MB ✓”). The Log collector has already taken the lines away (at the Log collector: “already collected ✓”), so the oldest file can go (at the Bike shop: “oldest one: deleted ✓”). There are never more than three (at Mia's desk: “3 files, no more ✓”), and Kai can rent a bike again (at Kai's page: “bike rented ✓”).
   - _Beginner:_ By the cage, there's room for three notebooks now. If a new one comes, the oldest one goes. But only after Grandma has copied the important things! So there's always room, and the cage opens again.
   - _Advanced:_ **That's called log rotation.** A new file starts at a certain size or time, and the oldest one is deleted _(general)_. **In the tryout,** 20 MB were written with 3 files of 1 MB. There were never more than 3 MB on the disk _(tried out)_. **With Docker,** you set `max-size` and `max-file`. Or you use the `local` driver, which does it by itself (Docker docs). **Collect first, then delete.** If the collector's too slow, lines are lost _(general)_. **Raise the alarm before the disk is full,** for example if it'll be full in four hours. See Observability. **Put logs on a disk of their own.** A log that can't be written mustn't stop the shop (OWASP).
   - _Example:_

     ```text
     let files = [];
     const write = (mb) => {
       const now = files[0];
       if (!now || now.mb + mb > 10)
         files.unshift({ mb });
       else now.mb += mb;
       files = files.slice(0, 3);
     };
     const all = Array(100).fill(1);
     all.forEach((mb) => write(mb));

     files.length; // 3, and not 10
     files.reduce((a, f) => a + f.mb, 0);
     // 30 MB, and not 100
     ```

   - _Everyday example:_ there's room for ten drawings on the string in the classroom. When a new one's hung up, the oldest one goes home.
   - _Terms:_ Log rotation · Retention

---

## Components

### Kai's page (mobile)

- **Purpose:**
  - _Beginner:_ your cousin's house. Whatever happens there, nobody at home knows about it, unless somebody writes a postcard.
  - _Advanced:_ the page on Kai's phone. Its errors stay in Kai's browser, unless the page sends them to the shop.
- **Technologies:** HTML, CSS and JavaScript; `sendBeacon`; Sentry.

### Bike shop (service)

- **Purpose:**
  - _Beginner:_ the neighbour who feeds Biscuit, and writes down what happened.
  - _Advanced:_ rents out bikes and takes them back. It writes one structured line for each job to standard output, and doesn't care where that goes.
- **Technologies:** Node.js; Pino; Winston.

### Lock service (service)

- **Purpose:**
  - _Beginner:_ knows if the cage door is really shut.
  - _Advanced:_ talks to the locks. It passes its errors on with their cause, and uses the same names for details as the Bike shop.
- **Technologies:** Node.js; containers.

### Log collector (hop)

- **Purpose:**
  - _Beginner:_ Grandma in the next room, who listens and writes everything down.
  - _Advanced:_ picks up the output of all the programs, adds where it comes from, and passes it on in bundles.
- **Technologies:** Fluent Bit; Vector; OpenTelemetry Collector.

### Log store (database)

- **Purpose:**
  - _Beginner:_ the shelf with the notebooks, sorted by day.
  - _Advanced:_ keeps the lines, finds them again by time and by details, and deletes them when their time is up.
- **Technologies:** Elasticsearch; Grafana Loki; a cloud's logging service.

### Mia's desk (widget)

- **Purpose:**
  - _Beginner:_ the family on holiday, who want to know how Biscuit is.
  - _Advanced:_ where Mia searches the lines, filters by level, and follows one rental through all the parts.
- **Technologies:** Kibana; Grafana; a terminal.

## Glossary (all terms used above)

Log · Event · Timestamp · Structured log · UTC · Log level · Threshold · Debug log · Canonical log line · AsyncLocalStorage · Stack trace · Error cause · Uncaught error · Standard output · Log collector · Buffer · Log flood · Rate limit · Back pressure · Retention · Index · Log store · Console · sendBeacon · Error tracking · Source map · Disk space · Log rotation

## Measured (Node 22 and Chromium, 2026-12-27)

| What                                                              | What happened, in run 1 and run 2                  |
| ----------------------------------------------------------------- | -------------------------------------------------- |
| 4,000 sentences about 1,000 rentals, searched for "42"            | 207 and 186 found, 3 of them about rental 42       |
| The same with named details, `rental = 42`                        | 4, both times                                      |
| 1,000 rentals, kept from debug on, from info on, from warn on     | 14,010, 2,010 and 10 lines; 10 errors in all three |
| 50 jobs with 20 lines each: one job is spread over                | 972 and 942 lines                                  |
| 100 failures, written down on each of three floors                | 300 error lines                                    |
| `JSON.stringify(error)`                                           | `{}`                                               |
| 5,000 lines in one go through a buffer, then `process.exit()`     | 0 arrive, both times                               |
| The same, then an error that nobody catches                       | 0 arrive, both times                               |
| 5,000 lines bit by bit, then `process.exit()`                     | 4,951 and 4,950 arrive                             |
| 5,000 lines, then `process.exitCode = 1`                          | 5,000 arrive, both times                           |
| 5,000 lines, each one written directly, then `process.exit()`     | 5,000 arrive, both times                           |
| A request that writes 1 line, 1,000 lines, repeated ones counted  | 0.64, 4.64 and 0.46 ms; 2.07, 8.75 and 1.40 ms     |
| Lines for 300 of those requests                                   | 300, 300,000 and 600                               |
| 4,000 JSON lines, compressed with gzip                            | 260 KB become 31 KB                                |
| 20 MB written into 3 files of 1 MB                                | never more than 3 MB on the disk                   |
| Page left for another one: report after a short wait              | 0 of 40, both times                                |
| The same with `fetch`, `fetch` with `keepalive`, and `sendBeacon` | 40 of 40 each, both times                          |
| The same while six connections are busy                           | `fetch` 14 and 20 of 20; the other two 20 of 20    |
| Tab closed                                                        | 40 of 40 in every way, both times                  |

**How it was measured:** small programs on this computer, with Windows. The times for writing depend a lot on the disk, so only compare them within one run. The pages were in Chromium without a window, with the server on the same computer. A phone with a bad connection will lose more. When the tab was closed, even the report after a short wait arrived. A real phone that closes the whole browser wasn't tried out.

## Review

1. **What the five pages changed.** No step had to change. These details did:
   - OpenTelemetry has fixed names for what's in a line, but nearly all of them are optional (step 2);
   - a structured line also protects against made-up entries (step 2);
   - it depends on the system whether `console.log` waits. The tryout ran on Windows, where a pipe does wait. On Linux, it doesn't, so the lesson warns about that (step 6);
   - normally, Docker lets the program wait. Only if you ask for it does it drop lines, and then it's the new ones (step 7);
   - `sendBeacon` has room for 64 KiB (scenario "Only on Kai's phone").

   _Recommended._

2. **The scenarios are in the order of their steps:** first "Only on Kai's phone" (step 5), then "The notebook is full" (step 6). The plan had them the other way round. _Recommended._

3. **"One line for the whole job"** (step 4) is a habit that not every team shares. The step also names its weak spot. _Recommended._

4. **"Write an error down once"** (step 5) is a rule of thumb. Across several services, each one may still need a line of its own. _Recommended._

5. **The speed test writes directly to a file.** Libraries such as Pino are built to avoid that, but none was installed or measured. _Recommended._

6. **The times in the browser test are the best case,** because everything ran on one computer. The text only says what arrived, and the table says what wasn't tried out. _Recommended._

7. **14 days, 10 MB and the other limits are examples,** not advice. How long you must keep something depends on the law and on the shop. _Recommended._

8. **Secrets in logs get one line,** because Observability has a whole step about them. _Recommended._

9. **Boundaries:** Observability has trace IDs, the collector and sampling. Error Boundaries has what a broken page shows. Metrics and Distributed Tracing come next. _Recommended._

10. **Not covered** (one line at most, or not at all): log files of web servers and databases, prices of tools, how to set up Elasticsearch or Loki, search languages, logs for the law such as an audit trail, and recording what customers do on the page. _Recommended._
