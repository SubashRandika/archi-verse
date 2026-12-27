# Module script: Observability, "Who's been in the kitchen?"

- **Status:** approved (2026-12-27) at Checkpoint 1, with all ten review items, Phase 7. Built in English and Sinhala.
- **Plan approved** 2026-12-27, with all eight decisions:
  - the story is a detective who's looking for a missing cake, and the example is the ticket shop of Mia's cinema, where Kai orders a ticket;
  - eight steps in three chapters, and two scenarios: "The trail breaks off" (from step 3) and "One in a hundred" (from step 6);
  - the lesson is about how the clues work together. Logging, Metrics and Distributed Tracing get lessons of their own;
  - privacy has a step of its own;
  - one-line pointers, not lessons, for Health Checks, Availability and Reliability, and Timeout Handling. Real User Monitoring will come later;
  - a tryout on this computer only, with small servers and made-up orders;
  - more words to search for: "logs, metrics and traces", "trace ID", "sampling" and "alerts";
  - a fact check against five public pages.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **Node 22**, with small local servers: `.playwright-mcp/ob-tryout/`. The numbers are from two complete runs. If they differed, both are given.
- **Fact check: done** on 2026-12-27, against five public pages: OpenTelemetry's "Observability primer" and "Sampling" _(OpenTelemetry)_, the W3C's "Trace Context" _(W3C)_, chapter 6 of Google's SRE book, "Monitoring Distributed Systems" _(SRE book)_, and OWASP's "Logging Cheat Sheet" _(OWASP)_.
- _(general)_ marks well-known practice without a saved source. _(worked out)_ marks plain arithmetic, and _(simulated)_ marks dice rolls on the computer.

---

## Changes from the plan

- **The steps, scenarios, parts and wires are as planned.**
- **What the sources changed:**
  - "One in a hundred" no longer says that a shop with 10,000 orders a day needs sampling. OpenTelemetry advises against it when there's so little.
  - Step 7 has an exception now: you may wake somebody for a cause, if it's certain and about to hit.
  - Step 5 says "not as they are" instead of "never", because OWASP also allows scrambled values.
  - Step 3 says that the flag means "probably kept", because the W3C gives no guarantee.
- **One small addition:** step 3 also says where a program should keep the number, because the tryout showed how easily it gets mixed up.

---

## Learning objectives

After this module, the learner can:

1. Tell a prepared check from a question that's new.
2. Say what a metric, a trace and a log are each good for.
3. Tie all the clues of one order together with a trace ID.
4. Choose which details to write down.
5. Keep secrets and personal data out of the clues.
6. Collect clues without making customers wait.
7. Raise the alarm for what customers feel, and get from there to the cause.
8. Find a cause by comparing good and bad orders.

## The running example

| Thing        | Value (illustrative)                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------ |
| The shop     | The ticket shop of Mia's cinema. Kai orders a ticket                                                   |
| The puzzle   | About 3 orders in 100 use a voucher, and take 830 ms instead of 20                                     |
| The number   | Kai's order has the trace ID 4bf9…, shortened from 32 characters                                       |
| In the story | A detective is looking for a cake. There's a clicker on the door, footprints on the floor, and a diary |

## The scene

| Part            | Shape   | Label           | Role                                                   |
| --------------- | ------- | --------------- | ------------------------------------------------------ |
| Kai's page      | mobile  | Kai's page      | What Kai sees                                          |
| Front door      | gateway | Front door      | Takes every order, and gives it a number               |
| Ticket service  | service | Ticket service  | Books the seat                                         |
| Voucher service | service | Voucher service | Checks a voucher, if there is one                      |
| Collector       | hop     | Collector       | Collects the clues from all three, and passes them on  |
| Mia's desk      | widget  | Mia's desk      | Where Mia looks at the clues, and where the alarm goes |

**Wires:** Kai's page → Front door; Front door → Ticket service; Ticket service → Voucher service; Front door, Ticket service and Voucher service → Collector; Collector → Mia's desk. No wires cross.

**No engine change and no new shapes.**

---

## Chapter 1: Seeing inside

### Step 1. Everything's green, but Kai waits

**Scene:** Mia's desk asks every part if it's all right, and they all say yes (at the Front door: “fine ✓”; at the Ticket service: “fine ✓”; at the Voucher service: “fine ✓”; at Mia's desk: “all green ✓”). But Kai has ordered a ticket, and nothing happens (amber, at Kai's page: “still waiting…”). Mia looks at the average, and that's good as well (at Mia's desk: “average: 45 ms”). None of the prepared checks can say what's wrong with Kai's order (amber, at Mia's desk: “but why?”). At last, the ticket's there (at Kai's page: “here’s your ticket ✓”). And tomorrow it'll happen again.

#### Beginner

> The cake's gone! There's a list on the fridge. Is the door shut? Yes. Is the light off? Yes. Is the oven off? Yes. Three ticks! But "Is the cake still there?" isn't on the list. Nobody had thought of that. So you need a detective who can ask new questions, and a house that leaves clues.

> **Like in real life:** the light, the bell and the tyres of your bicycle are all right. But it squeaks.

#### Advanced

> - **Monitoring** means collecting numbers about a system and showing them, such as how many errors there are, and how long things take (SRE book). It answers questions that you already had _(general)_.
> - **Observability** means that you can understand a system from the outside, by asking it questions, even new ones, without knowing what it looks like inside (OpenTelemetry).
> - **You need both.** The prepared checks notice what you know. The new questions find what you don't know yet _(general)_.
> - **All green all the time:** 285 of 285 health checks said "ok" in both runs. But 48 and 63 of 2,000 orders took longer than half a second _(tried out)_. See Health Checks.
> - **The average looked fine, too:** 41 and 49 ms. The order in the middle took 20 ms, but the slowest 1 in 100 took 830 ms or more _(tried out)_. With an average of 100 ms, 1 in 100 can easily take 5 seconds (SRE book). See Timeout Handling.
> - **A program has to say something by itself.** The code that sends the clues is called instrumentation (OpenTelemetry).

> **Example:**
>
> ```text
> const ms = [20, 20, 20, 20, 20,
>   20, 20, 20, 20, 830];
> let sum = ms.reduce((a, b) => a + b);
>
> sum / ms.length; // 101  the average
> ms.toSorted((a, b) => a - b)[5]; // 20
> Math.max(...ms); // 830  Kai's order
> ```

**Terms:** Observability · Monitoring · Instrumentation

### Step 2. Three kinds of clue

**Scene:** Kai's order goes through the shop, and every part leaves a clue on the way. The Front door counts (at the Front door: “slow orders: one more”). The Ticket service notes how long it took (amber, at the Ticket service: “815 ms in here”), and writes down what it was doing (amber, at the Ticket service: “loading an old plan…”). Everything goes to the Collector, and on to Mia's desk. The number says that something's wrong (at Mia's desk: “metric: it’s slow”). The trail says where (at Mia's desk: “trace: Ticket service”). And the note says why (at Mia's desk: “log: old seating plan”). Now Mia knows enough. The plan is replaced (at the Ticket service: “new plan ✓”), and the next ticket's there at once (at Kai's page: “here’s your ticket ✓”).

#### Beginner

> The detective looks round. There's a clicker on the kitchen door, and it's gone click five times. So somebody was here! On the floor, there are floury footprints. They go from the door to the table, and then to the stairs. So that's where! And in the diary by the door, it says: "Three o'clock. I was so hungry." That's why! Three clues, and each one says something else.

> **Like in real life:** the stream's nearly dry. A stick with marks shows how low the water is. A walk along the bank shows where it stops. And there, a beaver shows you why.

#### Advanced

> - **A metric is a number over time,** put together from many single ones, such as the share of errors (OpenTelemetry). It's small and quick, so it's good for alarms. But it doesn't say whose order it was _(general)_.
> - **A trace is the way of one request** through all the parts. It's made of spans, and each span is one piece of work, with its name and its times (OpenTelemetry).
> - **A log is a message with a time,** written by one part. By itself, it often doesn't say which request it belongs to, or who called (OpenTelemetry).
> - **That, where and why:** a metric shows that something's wrong, a trace shows where, and a log often shows why _(general)_.
> - **They don't cost the same.** 2,000 orders made more than 8,000 log lines _(tried out)_. How many of them were slow is a single number.
> - **All of it together** is called telemetry (OpenTelemetry). Each kind will get a lesson of its own.

> **Example:**
>
> ```text
> metric  slow_orders_total  48
>
> trace   door     830 ms
>           tickets  825 ms
>
> log     09:14:07  tickets
>         "loading an old plan"
>         took 815 ms
> ```

**Terms:** Metric · Log · Trace · Span · Telemetry

### Step 3. One number for the whole trip

**Scene:** Mia wants to know what happened to Kai's order. But hundreds of others came at the same time, and all their notes are mixed up (amber, at Mia's desk: “677 lines. Which ones?”). So the Front door gives every order a number (at the Front door: “you’re number 4bf9”). The Ticket service writes it on all its clues, and passes it on (at the Ticket service: “4bf9: passed on ✓”). The Voucher service does the same (at the Voucher service: “4bf9: here, too ✓”). Now Mia only has to look for the number (at Mia's desk: “4bf9: only 6 lines ✓”), while Kai gets the ticket (at Kai's page: “here’s your ticket ✓”).

#### Beginner

> There are footprints everywhere! Yours, the dog's, the plumber's. Which ones belong together? The detective has an idea. At the front door, everybody gets a stamp under their shoes. You get a fish, and the plumber gets a moon. Now it's easy: just follow the fish!

> **Like in real life:** your luggage at the airport has one number. It's the same one on every belt and in every lorry.

#### Advanced

> - **The trace ID** is one number for the whole trip (W3C). Write it on the log lines, too. That makes them far more useful (OpenTelemetry).
> - **It travels in a header** called `traceparent`: a version, the trace ID with 32 characters, the ID of the caller's span with 16, and some flags (W3C).
> - **Each part passes on the same trace ID, but puts in its own span ID** (W3C). That's how the family tree is made: who called whom.
> - **What it saves:** 677 and 676 log lines were written while one slow order was on its way. With the trace ID, 6 were left _(tried out)_.
> - **Don't keep it in one shared variable.** With 500 orders in quick succession, the number was wrong for 499 of them after a short wait. With `AsyncLocalStorage`, it was never wrong _(tried out)_.
> - **Show it on the error page,** and a customer can tell you exactly which order they mean _(general)_.

> **Example:**
>
> ```text
> const header = [
>   "00", // version
>   "4bf92f3577b34da6a3ce929d0e0e4736",
>   "00f067aa0ba902b7",
>   "01", // flags
> ].join("-");
>
> const [, trace, parent, flags] =
>   header.split("-");
>
> trace.length;  // 32
> parent.length; // 16
> flags;         // 01, probably kept
> ```

**Terms:** Trace ID · Trace context · Span

---

## Chapter 2: Leaving good clues

### Step 4. Write down what matters

**Scene:** something was slow, and the Voucher service has written that down (amber, at the Voucher service: “something was slow”). That's not much use to Mia (amber, at Mia's desk: “what? For whom?”). So every part now writes down the details as well. The Front door knows the app and the cinema (at the Front door: “app 2.3, cinema 14”). The Ticket service knows how Kai pays (at the Ticket service: “card, with a voucher”). And the Voucher service knows how long it took (at the Voucher service: “took 812 ms”). Mia can ask questions now that nobody had thought of before (at Mia's desk: “now I can ask! ✓”), and Kai gets the ticket (at Kai's page: “here’s your ticket ✓”).

#### Beginner

> In the diary, it says: "Somebody was here." Well, thanks a lot! Who? When? How long? A good diary says: "Three o'clock. Red socks. Came in from the garden. Stayed for four minutes." The detective doesn't know yet what's going to be important. Perhaps it's the socks!

> **Like in real life:** a note on the lamp post says "Found something". It'd be better if it said "Found a blue glove, left hand, next to the swings".

#### Advanced

> - **Write details with names, and not only sentences.** Then a machine can search, sort and compare them. That's called a structured log _(general)_, and JSON is a good format for it (OWASP). On a span, the details are called attributes (OpenTelemetry).
> - **When, where, who and what:** every line should say that (OWASP).
> - **Write down what's different from order to order:** the version of the app, the cinema, the way of paying, how long it took, and how it ended _(general)_.
> - **You've written down enough** when nobody has to add anything to find a fault (OpenTelemetry). Step 8 only works because somebody wrote down the voucher _(tried out)_.
> - **Use the same names everywhere.** If one part writes `cinema` and the other one `cinema_id`, they don't come together. So agree on the names, and check them (OWASP). OpenTelemetry has ready-made ones, such as `http.route` _(general)_.
> - **Careful with metrics:** each different value makes a new row of numbers. An order number as a label makes a million of them. That's called high cardinality. Such details belong in traces and logs _(general)_.

> **Example:**
>
> ```text
> const line = {
>   time: "09:14:07", part: "vouchers",
>   trace: "4bf9", ms: 812, ok: true,
>   app: "2.3", cinema: 14, card: true,
> };
> const other = { ...line,
>   trace: "77aa", ms: 12 };
>
> [line, other]
>   .filter((l) => l.ms > 500)
>   .map((l) => l.trace); // ["4bf9"]
> ```

**Terms:** Structured log · Attribute · Cardinality

### Step 5. What doesn't belong in there

**Scene:** Kai pays by card (at Kai's page: “paying by card…”). The Ticket service wants to be thorough, and writes down everything (red, at the Ticket service: “card number noted ✗”). It goes to the Collector, and from there on into several copies (red, at the Collector: “already copied 3 times ✗”). Lots of people can look at Mia's desk (red, at Mia's desk: “everybody can read it ✗”). So there's a new rule. The Ticket service only writes down what's on a short list (at the Ticket service: “only app and cinema ✓”). And if something does slip through, the Collector takes it out (at the Collector: “password removed ✓”). Now everybody may look (at Mia's desk: “nothing private ✓”), and Kai can pay without any worries (at Kai's page: “paid ✓”).

#### Beginner

> The detective writes everything down. Red socks? Yes. Three o'clock? Yes. And your secret hiding place? And what you whispered to your teddy? No! The notebook lies on the table, and everybody can read it. Only write down what you need to find the cake. "Somebody with small feet" is enough.

> **Like in real life:** you can write "bread" and "milk" on the list on the fridge. But not where the spare money's hidden.

#### Advanced

> - **Not as they are:** passwords, access tokens, session IDs, card numbers and keys. Leave them out, or mask or scramble them first (OWASP).
> - **Personal data:** things like health or ID numbers should usually stay out. Names, e-mail addresses and phone numbers can need special care, too. And the law has to allow it (OWASP).
> - **It mostly happens by accident.** Somebody writes down the whole request or the whole error, and the password is in it _(general)_.
> - **A list of what's allowed is safer** than a list of what's forbidden. It also keeps out what nobody had thought of _(general)_.
> - **If you have to recognize a session,** write down a scrambled value (a hash) instead of the real one (OWASP).
> - **Don't trust text from outside.** With a line break in it, a stranger can fake a log line. A structured format such as JSON helps against that (OWASP). That's called log injection.
> - **Look after the clues, too:** decide who may read them, protect them from changes, and don't keep them longer than agreed (OWASP).

> **Example:**
>
> ```text
> const allowed = ["cinema", "app"];
> const clean = (order) =>
>   Object.fromEntries(
>     Object.entries(order).filter(
>       ([k]) => allowed.includes(k)));
>
> const kept = clean({
>   cinema: 14, app: "2.3",
>   card: "4242 4242 4242 4242" });
>
> Object.keys(kept); // ["cinema","app"]
> ```

**Terms:** Redaction · Allow list · Log injection

### Step 6. Somebody collects it all

**Scene:** the Ticket service hands in its clues, and waits until they've arrived. But the Collector has a lot to do today (amber, at the Collector: “slow today: 500 ms”). So the Ticket service waits (amber, at the Ticket service: “waiting for a receipt”), and Kai waits, too (amber, at Kai's page: “still waiting…”). What for, really? From now on, the Ticket service puts its clues into a box, and goes on working at once (at the Ticket service: “sent in the background ✓”). Kai doesn't have to wait any more (at Kai's page: “here’s your ticket ✓”). The Collector empties the box when it has time (at the Collector: “50 at a time ✓”), and Mia gets nearly everything (at Mia's desk: “a few got lost”).

#### Beginner

> You've written a clue on a slip of paper. Do you have to run to the detective with it, and wait until it's been read? With every single slip? Then you'd never get to play! There's a letterbox at the door. In goes the slip, and off you go. If the box is full, a slip lands on the floor. That's a pity, but the game goes on.

> **Like in real life:** you don't take every banana skin to the dump yourself. It goes in the bin, and once a week, the lorry comes.

#### Advanced

> - **A collector** takes in the clues from all the parts, cleans them up, bundles them, and passes them on _(general)_.
> - **OpenTelemetry** is an open standard for this. Your programs speak one language, and you can change the tool behind it without writing them again _(general)_.
> - **Never let a customer wait for it.** The collector needed 500 ms. An order that waited for it took 527 and 524 ms. If the clue was sent in the background, it was 16 ms _(tried out)_.
> - **The box needs an edge,** or it fills up the memory. With room for 100, 449 of 1,000 clues were thrown away _(tried out)_. So count what you throw away, too.
> - **If the collector's gone, the shop has to go on** (OWASP). Orders that insisted on it failed 50 times out of 50. In the background, none did, but the clues were gone _(tried out)_.
> - **If the program crashes,** the clues that are still in the box are lost. And those are often the most interesting ones _(general)_.

> **Example:**
>
> ```text
> const box = [];
> let lost = 0;
> const clue = (text) => {
>   if (box.length < 3) box.push(text);
>   else lost++; // never wait
> };
>
> [1, 2, 3, 4, 5].forEach(clue);
> box.length; // 3
> lost;       // 2
> ```

**Terms:** Collector · OpenTelemetry · Buffer

---

## Chapter 3: Finding the answer

### Step 7. From the alarm to the cause

**Scene:** it's the middle of the night. The Voucher service has a lot to do (amber, at the Voucher service: “92% busy”), but nobody has to wait. So it can wait until the morning (at Mia's desk: “can wait till morning”). An hour later, Kai can't buy a ticket (red, at Kai's page: “order failed ✗”). Now the alarm goes off (red, at Mia's desk: “alarm: orders fail ✗”). Mia follows the trail of one of those orders. The Front door was quick (at the Front door: “5 ms ✓”), but the trail ends at the Ticket service (red, at the Ticket service: “it stops here ✗”). Only there does Mia read the notes (amber, at Mia's desk: “log: the disk is full”). Mia makes some room (at the Ticket service: “room again ✓”), and Kai gets the ticket (at Kai's page: “here’s your ticket ✓”).

#### Beginner

> The alarm bell rings! But when should it ring? If it rings for every mouse, soon nobody gets up any more. It should ring when the cake's gone. Then the detective starts. The clicker says: somebody was in the kitchen. The footprints go to the stairs. And only there does the detective open the diary, and not all the diaries in the whole house.

> **Like in real life:** water's dripping from the ceiling. You don't search the whole house. You go upstairs, and follow the wet patch.

#### Advanced

> - **A symptom is what's broken, and a cause is why** (SRE book). "Orders fail" is a symptom. "The disk is full" is a cause.
> - **Wake people up for symptoms.** Causes mostly help you when you're already looking (SRE book). 92% busy can wait until the morning, as long as nobody else has to wait _(general)_.
> - **The exception** is a cause that's certain and about to hit, such as a disk that'll be full in 4 hours (SRE book).
> - **Four golden signals:** how long it takes, how much is going on, how many errors there are, and how full it is (SRE book).
> - **If an alarm goes off, there has to be something to do.** Too many of them, and people don't take any seriously, not even the real one (SRE book).
> - **From big to small:** the metric rings, the trace shows the part, and the log tells the rest. The trace ID leads from one to the next _(general)_.
> - **How quickly is it going wrong?** That's a better reason for an alarm than a single error _(general)_. See Availability and Reliability.

> **Example:**
>
> ```text
> const wakeUp = (now) =>
>   now.failed > 0.01 ||
>   now.slow > 0.05;
>
> // very busy, but nobody's waiting
> wakeUp({ failed: 0, slow: 0.01,
>   cpu: 0.92 }); // false
>
> // not busy at all, but broken
> wakeUp({ failed: 0.2, slow: 0,
>   cpu: 0.03 }); // true
> ```

**Terms:** Symptom · Golden signals · Alert

### Step 8. Compare good and bad

**Scene:** there's still that puzzle from step 1. Some orders are slow, and Kai's is one of them again (amber, at Kai's page: “still waiting…”). One trail only shows one order. Is it the same for the others? So Mia puts all the slow orders next to all the good ones (at Mia's desk: “48 slow, 1,952 good”). Is it the app? The slow ones have all kinds (amber, at Mia's desk: “the app? No”). Is it the cinema? No, either (amber, at Mia's desk: “the cinema? No”). And the voucher? (at Mia's desk: “voucher? All of them! ✓”). Now it's easy to find. For each voucher, the Voucher service reads through the whole list (red, at the Voucher service: “reads the whole list ✗”). It's repaired (at the Voucher service: “looks it up at once ✓”), and Kai doesn't have to wait any more (at Kai's page: “here’s your ticket ✓”).

#### Beginner

> The cake's gone missing five times now. So the detective makes two heaps: days with cake, and days without. Did it rain? On some of both. Was it a Monday? On some of both. Was Grandpa visiting? Never on the days with cake, and always on the days without! Aha. And what's that in Grandpa's beard? Crumbs!

> **Like in real life:** on some days, you itch all over. What's different on those days? The new woolly jumper!

#### Advanced

> - **Nobody had prepared this question.** Being able to ask it all the same is what observability is about (OpenTelemetry).
> - **How to do it:** take one detail after the other, and compare how many are slow with it and without it _(general)_.
> - **It worked, because the detail was there.** With a voucher, all 48 and all 63 orders were slow, and without one, none was. When the voucher wasn't written down, the best suspect was a single cinema, with 9% and 7% slow orders _(tried out)_.
> - **Chance leaves clues, too.** Out of 40 cinemas, one is always the worst. In the second run, it was a different one _(tried out)_. So look again with new orders.
> - **"Together" doesn't mean "because".** The voucher only shows where to look. The trace and the code show the reason _(general)_.
> - **Ask the same question again after the repair.** Then you'll know if it helped _(general)_.

> **Example:**
>
> ```text
> const orders = [
>   { app: 2, voucher: 1, slow: 1 },
>   { app: 3, voucher: 1, slow: 1 },
>   { app: 2, voucher: 0, slow: 0 },
>   { app: 3, voucher: 0, slow: 0 },
> ];
> const slow = (key, value) => {
>   const some = orders.filter(
>     (o) => o[key] === value);
>   return some.filter((o) => o.slow)
>     .length / some.length;
> };
>
> slow("app", 2);     // 0.5
> slow("app", 3);     // 0.5
> slow("voucher", 1); // 1
> slow("voucher", 0); // 0
> ```

**Terms:** Correlation · Unknown unknowns · Attribute

---

## Scenarios

### The trail breaks off (branches from step 3)

This scenario has two steps.

1. **Somebody doesn't pass it on.**
   - _Scene:_ Kai's order gets its number (at the Front door: “you’re number 4bf9”). But the Ticket service forgets to pass it on (amber, at the Ticket service: “4bf9… and then?”). The Voucher service gets an order without a number, so it makes up a new one (amber, at the Voucher service: “new number: c07e”). Kai has to wait (amber, at Kai's page: “still waiting…”), and Mia can't see why. There are two pieces, and nothing says that they belong together (red, at Mia's desk: “two halves of a trail ✗”).
   - _Beginner:_ The detective follows the fish, through the hall and up the stairs. And there, the fish stops! Next to it, there are footprints with a boat. "So there were two of them," thinks the detective. Wrong! Somebody only changed their shoes.
   - _Advanced:_ **Everybody has to pass the number on.** That's called context propagation, and one part that forgets it is enough _(general)_. **Without a valid number, a part starts a new trace** (W3C). **This is what it looked like:** 600 orders made 624 and 623 trails instead of 600. 24 and 23 orders were slow, and not one of their trails showed the Voucher service _(tried out)_. **How to recognize it:** time that nobody can explain, and trails that start in the middle of nowhere _(general)_. **It often happens** at queues, at jobs that run later, in old programs, and at other companies _(general)_.
   - _Example:_

     ```text
     trail 4bf9  door      830 ms
                   tickets   825 ms
                     ?  812 ms missing

     trail c07e  vouchers  812 ms
                 called by: nobody
     ```

   - _Everyday example:_ a path through the wood stops at the brook. It goes on at the other side, but there isn't a sign.
   - _Terms:_ Context propagation · Trace context

2. **Pass the number on.**
   - _Scene:_ now the Ticket service puts the number on every order that it passes on (at the Ticket service: “4bf9: passed on ✓”). The Voucher service takes the same one (at the Voucher service: “4bf9: here, too ✓”). On Mia's desk, it's all one trail (at Mia's desk: “one trail, 3 parts ✓”), and it shows where the time goes (amber, at the Voucher service: “812 ms of 830”). Kai gets the ticket (at Kai's page: “here’s your ticket ✓”).
   - _Beginner:_ There's a new rule in the house. If you change your shoes, you get the same stamp under the new ones. Now the fish goes through the hall, up the stairs, and right to the end. And what's behind the door? A plate!
   - _Advanced:_ **It's one line of code:** send the same trace ID on, with your own span ID in it (W3C). **Mostly, you don't have to write it.** A library can do it for all calls. That's called automatic instrumentation _(general)_. **The same test again:** 600 orders made 600 trails, and all 33 and 22 slow ones showed the Voucher service _(tried out)_. **At the border to strangers,** you may start a new trace, because anybody can send you a header (W3C). **Test it:** send one order, and count the parts in its trail _(general)_.
   - _Example:_

     ```text
     // shortened numbers
     const next = (header, mySpan) => {
       const [v, trace, , flags] =
         header.split("-");
       return [v, trace, mySpan, flags]
         .join("-");
     };

     next("00-4bf9-00f0-01", "b7ad");
     // 00-4bf9-b7ad-01
     ```

   - _Everyday example:_ you pour the salt into another tin, and stick the label on that one, too.
   - _Terms:_ Context propagation · Automatic instrumentation

### One in a hundred (branches from step 6)

This scenario has two steps.

1. **Chosen at the start.**
   - _Scene:_ Mia's shop now sells tickets for cinemas all over the world, and keeping all the trails is expensive (amber, at the Collector: “so many trails…”). So the Front door rolls the dice for every order (at the Front door: “keep 1 in 100”). Kai's isn't kept (amber, at the Front door: “4bf9: not this one”). And of all things, that's the slow one (amber, at Kai's page: “still waiting…”). When Mia looks for slow orders later, there's nothing there (red, at Mia's desk: “slow trails: none ✗”).
   - _Beginner:_ The detective only has a little paper left. So everybody who comes in rolls the dice: you, no. You, no. You, yes! In the evening, the cake's gone. The detective opens the notebook. And whose footprints are in it? Only the plumber's!
   - _Advanced:_ **Sampling** means that you only keep a part. **With head sampling, it's decided at the start,** before anybody knows how the trip will go (OpenTelemetry). **It's easy to understand, easy to set up, and efficient** (OpenTelemetry). A flag in `traceparent` tells the other parts (W3C). **For the big picture, it's enough:** if there's a lot going on, 1 in 100 often shows very well what the others are like (OpenTelemetry). **But it misses what's rare.** If 10 of 10,000 orders are slow, and you keep 1 in 100, then 9 times out of 10 there's no slow one among them _(worked out)_. In 1,000 tries, that happened 902 and 928 times _(simulated)_. **Count before you throw away:** metrics should count every order, and not only the ones that you keep _(general)_.
   - _Example:_

     ```text
     // chance that no slow one is kept
     const none = (keep, slow) =>
       (1 - keep) ** slow;

     none(0.01, 10).toFixed(2);  // 0.90
     none(0.1, 10).toFixed(2);   // 0.35
     none(0.01, 500).toFixed(2); // 0.01
     ```

   - _Everyday example:_ you taste one cherry from the basket, and it's sweet. That says nothing about the one with the worm.
   - _Terms:_ Sampling · Head sampling

2. **Chosen at the end.**
   - _Scene:_ now the Front door lets every trail through, and the Collector waits until the order's finished (amber, at the Collector: “let’s wait and see…”). Kai's order took a long time (amber, at Kai's page: “still waiting…”), so it's kept (at the Collector: “slow? Keep it! ✓”). Of the good ones, 1 in 100 is enough (at the Collector: “good ones: 1 in 100”). When Mia looks for it, it's there (at Mia's desk: “4bf9: here it is ✓”). And Kai has got the ticket (at Kai's page: “here’s your ticket ✓”).
   - _Beginner:_ The detective has a better idea. Everybody gets a slip of paper, and the slips stay on the table until the evening. Is the cake still there? Then most of them go in the bin. Is it gone? Then every single slip is kept!
   - _Advanced:_ **With tail sampling, it's decided at the end,** when all or most of the trail is there (OpenTelemetry). **You can make rules:** all errors, everything that's slow, or more from a new version (OpenTelemetry). **In the simulation,** 110 of 10,000 trails were kept, and all 10 slow ones were among them _(simulated)_. **It's harder to run.** The collector has to hold on to lots of trails until they're finished, and somebody has to look after the rules (OpenTelemetry). **Don't forget to count up again.** If you've kept 1 in 100, each one stands for 100 _(general)_. **A small shop can keep everything:** think about it from about 1,000 trails a second, and not with a few dozen (OpenTelemetry).
   - _Example:_

     ```text
     const keep = (trip, dice) =>
       trip.failed || trip.ms > 500 ||
       dice < 0.01;

     keep({ ms: 830 }, 0.7);  // true
     keep({ ms: 20 }, 0.7);   // false
     keep({ ms: 20 }, 0.003); // true
     ```

   - _Everyday example:_ you take lots of photos on holiday, and choose the best ones in the evening. Not before you've taken them.
   - _Terms:_ Tail sampling · Sampling

---

## Components

### Kai's page (mobile)

- **Purpose:**
  - _Beginner:_ the child who's looking forward to the cake. Is it there, or isn't it?
  - _Advanced:_ the shop's page on Kai's phone. What Kai feels here is the symptom, and everything else is a clue.
- **Technologies:** HTML, CSS and JavaScript.

### Front door (gateway)

- **Purpose:**
  - _Beginner:_ it puts a stamp under everybody's shoes.
  - _Advanced:_ starts a trace for every order, and counts orders, errors and time. So it's the best place for the first metric.
- **Technologies:** NGINX; Envoy; an API gateway.

### Ticket service (service)

- **Purpose:**
  - _Beginner:_ looks for a seat for you, and writes in the diary what it's doing.
  - _Advanced:_ books the seat, and asks the Voucher service if there's a voucher. It has to pass the trace ID on, or the trail breaks off here.
- **Technologies:** Node.js; containers.

### Voucher service (service)

- **Purpose:**
  - _Beginner:_ checks if your voucher's real. Hardly anybody has one, so hardly anybody notices when it's slow.
  - _Advanced:_ only 3 orders in 100 come here. That's why the average looks fine, although every one of them is slow.
- **Technologies:** Node.js; containers.

### Collector (hop)

- **Purpose:**
  - _Beginner:_ the letterbox for clues. Somebody empties it, sorts everything, and takes it to the detective.
  - _Advanced:_ takes telemetry from all the parts, removes what's private, chooses what to keep, and passes it on in bundles.
- **Technologies:** OpenTelemetry Collector; Fluent Bit; Vector.

### Mia's desk (widget)

- **Purpose:**
  - _Beginner:_ the detective's table, with all the clues on it.
  - _Advanced:_ shows metrics, traces and logs next to each other, and leads from one to the next by trace ID. This is where the alarm goes off.
- **Technologies:** Grafana; Jaeger; a cloud's monitoring service.

## Glossary (all terms used above)

Observability · Monitoring · Instrumentation · Metric · Log · Trace · Span · Telemetry · Trace ID · Trace context · Structured log · Attribute · Cardinality · Redaction · Allow list · Log injection · Collector · OpenTelemetry · Buffer · Symptom · Golden signals · Alert · Correlation · Unknown unknowns · Context propagation · Automatic instrumentation · Sampling · Head sampling · Tail sampling

## Measured (Node 22, 2026-12-27)

| What                                                             | What happened, in run 1 and run 2                 |
| ---------------------------------------------------------------- | ------------------------------------------------- |
| Health checks of all three parts, while 2,000 orders came        | 285 of 285 "ok", both times                       |
| 2,000 orders: longer than half a second                          | 48 and 63                                         |
| The same: average, middle, slowest 1 in 100                      | 41, 20 and 830 ms; 49, 20 and 830 ms              |
| Log lines for 2,000 orders                                       | 8,096 and 8,126                                   |
| Lines written while one slow order was on its way                | 677 and 676                                       |
| Lines with that order's trace ID                                 | 6, both times                                     |
| 500 orders in quick succession, number in one shared variable    | wrong for 499, both times                         |
| The same with `AsyncLocalStorage`                                | wrong for 0, both times                           |
| Best suspect, if the voucher isn't written down                  | cinema 3 with 9%, and cinema 23 with 7%           |
| Best suspect, if it is                                           | the voucher with 100%, both times                 |
| 600 orders, number not passed on                                 | 624 and 623 trails; 0 of 24 and 0 of 23 explained |
| 600 orders, number passed on                                     | 600 trails; 33 of 33 and 22 of 22 explained       |
| Collector needs 500 ms: the order waits for it                   | 527 and 524 ms                                    |
| The same, sent in the background                                 | 16 ms, both times                                 |
| Room for 100 clues, and 1,000 come within 5 seconds              | 551 arrive and 449 are thrown away, both times    |
| Collector gone: orders that insist on it                         | 50 of 50 fail, both times                         |
| Collector gone: sent in the background                           | 0 of 50 fail, 50 clues lost, both times           |
| Simulated: 10 of 10,000 slow, 1 in 100 kept, chosen at the start | no slow one in 902 and 928 of 1,000 tries         |
| Simulated: chosen at the end                                     | 110 kept on average, all 10 slow ones, both times |

**How it was measured:** the three parts are small servers in one program on this computer. The Voucher service waits for 800 ms on purpose, and about 3 orders in 100 have a voucher. 200 orders came each second, or 300 with the trails. OpenTelemetry wasn't installed: the header and the spans were made by hand. "One slow order" is the middle one of all the slow orders.

## Review

1. **Sources.** The five pages that you approved were downloaded and read. Every claim has a source, was tried out here, was worked out, was simulated, or is marked _(general)_. "Changes from the plan" says what the pages changed. _Recommended: keep it._

2. **The three kinds of clue only get a bullet each** (step 2). Log levels, kinds of metrics and the details of spans stay for the next three lessons. _Recommended._ Alternative: more detail here, and shorter lessons later.

3. **"A metric says that, a trace says where, and a log often says why"** is a rule of thumb. In step 8, comparing the traces finds the cause without any log. The text says "often". _Recommended._

4. **Privacy has a step of its own** (step 5). It names what doesn't belong in a log, but it isn't legal advice. _Recommended._

5. **The slow voucher service is made up.** It waits for 800 ms on purpose, so "all of them with a voucher, none without" is much clearer than in real life. The table says so. _Recommended._

6. **OpenTelemetry is explained, but wasn't installed.** The tryout made the header and the spans by hand. The lesson doesn't say how fast OpenTelemetry itself is. _Recommended._

7. **The numbers for sampling are simulated** with dice, and worked out as well. Both agree. They're small on purpose (10,000 orders, 10 of them slow), and a real shop of that size wouldn't need sampling. The text says from when it's worth it. _Recommended._

8. **Two slow causes in one lesson:** an old seating plan in step 2, and the vouchers in steps 1, 3 and 8. Step 2 needs a cause that a log can tell. _Recommended._ Alternative: use the vouchers in step 2 as well, but then step 8 has nothing left to find.

9. **Boundaries:** Health Checks has the prepared checks, Availability and Reliability has goals and error budgets, and Timeout Handling has the slowest 1 in 100. Each gets one line. Real User Monitoring will come later. _Recommended._

10. **Not covered** (one line at most, or not at all): prices of tools, how to build a dashboard, who's on call, profiling, and anything about watching people instead of programs. _Recommended._
