# Module script: Distributed Tracing, "Paper strips on the wall"

- **Status:** approved (2026-12-28) at Checkpoint 1, with all ten review items, Phase 7. Built in English and Sinhala.
- **Plan approved** 2026-12-28, with all eight decisions:
  - the story is a family that builds a kite, with a paper strip on the wall for each job. The example is Mia's flower shop, where Kai orders a bouquet;
  - eight steps in three chapters, and two scenarios: "Two clocks" (from step 4) and "A staircase of small strips" (from step 5);
  - seven parts and nine wires, with no waterfall chart and no engine change;
  - step 3 is about the browser;
  - one-line pointers, not lessons, for Observability, Retry and Exponential Backoff, Timeout Handling and GraphQL. Message Queues and Real User Monitoring will come later;
  - a tryout on this computer only, with small servers, made-up orders and handmade spans. OpenTelemetry isn't installed;
  - more words to search for: "waterfall", "critical path", "span links", "root span" and "Jaeger";
  - a fact check against five public pages, and three pages that were saved for Observability.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **Node 22**: `.playwright-mcp/dt-tryout/`. The numbers are from two complete runs. If they differed, both are given.
- **Fact check done** (2026-12-28), against five public pages, and three pages that were saved for Observability:
  - _(OpenTelemetry)_: [Traces](https://opentelemetry.io/docs/concepts/signals/traces/), [Tracing API](https://opentelemetry.io/docs/specs/otel/trace/api/), [HTTP spans](https://opentelemetry.io/docs/specs/semconv/http/http-spans/), [Messaging spans](https://opentelemetry.io/docs/specs/semconv/messaging/messaging-spans/), and the saved "Observability primer" and "Sampling";
  - _(Jaeger)_: [Deployment, "Clock Skew Adjustment"](https://www.jaegertracing.io/docs/1.76/deployment/), for version 1.76;
  - _(W3C)_: the saved "Trace Context".
- _(general)_ marks well-known practice without a saved source. _(worked out)_ marks plain arithmetic.

---

## Changes from the plan

- **None in the steps, scenarios, parts or wires.**
- **The To-do box uses the bucket shape,** because there's no shape for a queue.
- **Corrected after reading the pages:**
  - a failed try is red twice, where it's asked and where it's answered. So the label "1 red strip" is gone;
  - "not found" isn't an error for the server, but it usually is for the one that asked.
- **Added from the pages:**
  - a page load is a span, and "now the page can be used" is an event;
  - a request that was cancelled on purpose isn't an error;
  - a parent may be finished before its children;
  - a single message may have a parent, but a batch needs links;
  - Jaeger shows a warning on each strip that it has moved.

---

## Learning objectives

After this module, the learner can:

1. Say what a span is, and what's written on it.
2. Read a trace as a family tree and as a waterfall.
3. Start a trace in the browser, and explain the time that the servers don't see.
4. Tell a part's own work from its waiting, and spot a gap.
5. Find the critical path, and leave everything else alone.
6. Find the failed span, and say if it mattered.
7. Follow work that's only done after the answer.
8. Choose good names, and a useful number of spans.

## The running example

| Thing        | Value (illustrative)                                                                      |
| ------------ | ----------------------------------------------------------------------------------------- |
| The shop     | Mia's flower shop. Kai orders a bouquet                                                   |
| The puzzle   | It takes 0.9 seconds. Which part should be made faster?                                   |
| The times    | Stock service: 0.3 s. Payment service: 0.4 s. Network and drawing: 0.2 s                  |
| In the story | You're building a kite with Mum and Grandpa. For each job, a paper strip goes on the wall |

## The scene

| Part            | Shape   | Label           | Role                                                 |
| --------------- | ------- | --------------- | ---------------------------------------------------- |
| Kai's page      | mobile  | Kai's page      | Orders a bouquet, and waits                          |
| Order service   | service | Order service   | Takes the order, and asks the others                 |
| Stock service   | service | Stock service   | Knows which flowers are there                        |
| Payment service | service | Payment service | Takes the money                                      |
| To-do box       | bucket  | To-do box       | Holds the work that can wait                         |
| Courier service | service | Courier service | Empties the box, and brings the bouquets             |
| Mia's desk      | widget  | Mia's desk      | Collects the strips, and shows them below each other |

**Wires:** Kai's page → Order service; Order service → Stock service, Payment service and To-do box; To-do box → Courier service; Order service, Stock service, Payment service and Courier service → Mia's desk. No wires cross.

**No engine change and no new shapes.**

---

## Chapter 1: Strips on the wall

### Step 1. One strip per job

**Scene:** Kai has ordered a bouquet, and that took nearly a second (amber, at Kai's page: “0.9 s! Why?”). Nobody can say what happened in that time (amber, at Mia's desk: “no idea”). So from now on, everybody writes a strip for each job, with its name, its start and its end (at the Stock service: “flowers there? 0.3 s”; at the Payment service: “taking the money: 0.4 s”; at the Order service: “the whole order: 0.7 s”). All the strips go to Mia's desk (at Mia's desk: “7 strips for one order ✓”). When Kai orders the next bouquet, Mia can see what's going on (at Kai's page: “bouquet ordered ✓”).

#### Beginner

> You're building a kite with Mum and Grandpa. It takes all afternoon! What took so long? Nobody knows. So next time, you put paper strips on the wall. A short job gets a short strip: cutting the string, snip! A long job gets a long one: waiting for the glue to dry. In the evening, you can see the whole afternoon.

> **Like in real life:** on the calendar in the kitchen, the holidays are a long line, and the visit to the dentist is just a dot.

#### Advanced

> - **A span is one piece of work,** with a name, its times, and more details (OpenTelemetry). In this lesson, it's a strip.
> - **A trace is all the spans of one request** on its way through the services (OpenTelemetry). What ties them together is the trace ID. See Observability.
> - **Details are called attributes,** such as the method and the address (OpenTelemetry). Short notes with a time can be on it, too: "bank asked again". They're called events (OpenTelemetry).
> - **One question often makes two spans:** one where it's asked (client), and one where it's answered (server) (OpenTelemetry). That's why one order made 7 strips in 4 parts _(tried out)_.
> - **It's sent when it's finished.** If a program crashes in the middle, the strip is often missing _(general)_.
> - **A log line is a point, and a span has a start and an end.** Otherwise, they're quite similar: a trace is like a collection of structured logs that know who belongs to whom (OpenTelemetry). See Logging.

> **Example:**
>
> ```text
> const strip = {
>   name: "check the stock",
>   start: 120, // ms
>   end: 427,
>   details: { flower: "rose" },
> };
>
> strip.end - strip.start; // 307
> ```

**Terms:** Span · Trace · Attribute

### Step 2. Who asked whom?

**Scene:** Kai has ordered again. Now there are seven strips on Mia's desk, all in a heap (amber, at Mia's desk: “which one belongs where?”). So everybody also writes down who asked (at the Order service: “Kai’s page asked me”; at the Stock service: “Order service asked me”; at the Payment service: “Order service asked too”). Nobody asked Kai's page, so its strip goes to the very top (at Kai's page: “I’m at the very top”). Mia hangs the others below it, and each one starts where its job started (at Mia's desk: “now it’s a family tree ✓”).

#### Beginner

> Who asked for that job? You said, "Let's build a kite!" So your strip goes at the top, and it's the longest one. Below it, there's Grandpa's strip, because you asked Grandpa for help. And below Grandpa's, there's Mum's, because Grandpa asked her for the glue. Now it looks like stairs going down the wall!

> **Like in real life:** in a photo of the family, Granny's at the top, then come her children, and at the bottom, there's you.

#### Advanced

> - **Each span knows its parent,** the span that asked for it. It has one at most (OpenTelemetry). The ID of the parent travels in the header `traceparent` (W3C). See Observability.
> - **The root span** has no parent, and there's one for each trace. It stands for the whole request (OpenTelemetry).
> - **A waterfall diagram** shows the spans below each other. A child is indented, and lies below its parent (OpenTelemetry). Its left edge is its start, and its length is how long it took _(general)_.
> - **Read it from top to bottom:** first the longest strip, then the longest one below it, and so on _(general)_.
> - **Don't add the strips up.** All 7 together made 3,969 and 4,017 ms. Really, it was 943 and 961, because a parent's time contains its children's _(tried out)_.
> - **If a parent is missing,** its children hang in the air. Then somebody didn't send a strip, or didn't pass the header on _(general)_.

> **Example:**
>
> ```text
> const strips = [
>   { id: 1, by: null, name: "page" },
>   { id: 2, by: 1, name: "order" },
>   { id: 3, by: 2, name: "stock" },
>   { id: 4, by: 2, name: "payment" },
> ];
> const askedBy = (id) => strips
>   .filter((s) => s.by === id)
>   .map((s) => s.name);
>
> askedBy(null); // ["page"], the root
> askedBy(2); // ["stock", "payment"]
> ```

**Terms:** Parent span · Root span · Waterfall diagram

### Step 3. It starts on Kai's phone

**Scene:** Kai says that it takes long (amber, at Kai's page: “I waited 0.9 s”). But the Order service disagrees (at the Order service: “I only took 0.7 s”). Mia wonders which one to believe (amber, at Mia's desk: “who’s right?”). Both are right! The Order service only starts counting when the order arrives. So from now on, Kai's page writes a strip as well (at Kai's page: “my own strip: 0.9 s ✓”). Now Mia can also see what the services know nothing about (at Mia's desk: “0.2 s: network, drawing”).

#### Beginner

> Grandpa says, "The glue only took ten minutes!" But you waited much longer. Who's right? Both of you! First you had to run down to the cellar to ask Grandpa, and then all the way up again. Grandpa didn't see you running. So hang up a strip of your own: from the moment you had the idea to the moment the kite's in your hands.

> **Like in real life:** the pizza baker says, "Ready in ten minutes." You're still hungry after ten minutes, because the pizza's on its way to you.

#### Advanced

> - **A server only sees its own part.** The page waited for 943 and 961 ms. The Order service's strip was 723 and 731 _(tried out)_.
> - **The rest** was the network with 139 and 138 ms, and drawing with 81 and 91 _(tried out)_. If the trace starts at the server, all of that is missing.
> - **So the page starts the trace:** it makes the root span, and sends `traceparent` along with its request _(general)_. Loading the page is a span as well, and "now it can be used" is an event on it (OpenTelemetry).
> - **Another address needs permission.** If the API has another origin, it has to allow the header with `Access-Control-Allow-Headers`. Otherwise, the request may fail (W3C). See Cross-Origin Resource Sharing.
> - **Don't trust it blindly.** Anybody can send you such a header, and make your tracing slow, wrong or expensive (W3C). At the border, a service may start a new trace instead (W3C).
> - **It costs your visitors something:** more JavaScript to load, and more to send. Measure it, and only do it for some of them _(general)_. How pages do for everybody is called Real User Monitoring.

> **Example:**
>
> ```text
> const page = { ask: 862, draw: 81 };
> const orderService = 723;
>
> page.ask + page.draw; // 943
> // on the way, there and back:
> page.ask - orderService; // 139
> ```

**Terms:** Root span · Network time · Real User Monitoring

---

## Chapter 2: Where did the time go?

### Step 4. Whose time is it?

**Scene:** Kai's waiting again (amber, at Kai's page: “still waiting…”). Of all the services, the Order service has the longest strip (amber, at the Order service: “mine is the longest”). So Mia thinks that's the one to blame (amber, at Mia's desk: “so it’s the slow one?”). No, it's hardly doing anything itself (at the Order service: “I’m only waiting”). The time belongs to the two that it asked (at the Stock service: “0.3 s of it is mine”; amber, at the Payment service: “0.4 s of it is mine”). So Mia doesn't look at how long a strip is, but at what isn't covered by the strips below it (at Mia's desk: “own work: almost none ✓”).

#### Beginner

> Grandpa's strip is very, very long. Is Grandpa slow? Look below it! Most of the time, Grandpa was only sitting there, and waiting for the glue to dry. So the glue is slow, and not Grandpa! But what's this? Between two strips, there's a bit of bare wall. What happened there? Nobody wrote it down. Hm, Grandpa has crumbs on his jumper...

> **Like in real life:** you're in the bath for an hour. Washing takes five minutes. The rest is playing with the duck.

#### Advanced

> - **Self time** is the part of a span that none of its children covers. That's what a service did itself _(general)_.
> - **A long span isn't always a slow service.** The Order service's strip was 723 and 731 ms long. Its own part of that was 1 and 0 ms _(tried out)_.
> - **A gap is work that nobody wrote down.** In one test, 255 of 285 ms, and 264 of 281, belonged to the Order service itself, and no strip said why _(tried out)_.
> - **What's often in a gap:** heavy computing, waiting for a free connection, a queue in front of the program, or a call to something that doesn't send spans _(general)_.
> - **What to do about it:** hang one more strip in the gap, and look again. If it's computing, a profiler shows which function it is _(general)_.
> - **Children may lie side by side.** Then don't subtract the same time twice _(general)_.

> **Example:**
>
> ```text
> const own = (strip, inside) => {
>   let at = strip.from, free = 0;
>   for (const s of inside) {
>     free += Math.max(0, s.from - at);
>     at = Math.max(at, s.to);
>   }
>   return free + strip.to - at;
> };
> const order = { from: 0, to: 723 };
> const stock = { from: 0, to: 307 };
> const pay = { from: 307, to: 722 };
>
> own(order, [stock, pay]); // 1
> own(order, [stock]); // 416, a gap
> ```

**Terms:** Self time · Gap · Profiler

### Step 5. One after the other, or together?

**Scene:** the Order service asks the Stock service first, and only then the Payment service (amber, at the Order service: “first one, then another”). But neither of them needs the other's answer. So it asks both at the same time (at the Order service: “both at once ✓”). Mia would like it to be even faster, and speeds up the Stock service (at the Stock service: “twice as fast!”). But Kai doesn't notice anything (amber, at Kai's page: “just as long…”), because everybody's still waiting for the Payment service (amber, at the Payment service: “all wait for me”). On the wall, you could have seen that before (at Mia's desk: “the longest one counts ✓”). Mia speeds up the right one (at the Payment service: “now I’m faster ✓”), and Kai notices at once (at Kai's page: “that was quick! ✓”).

#### Beginner

> First you paint the kite, and then Mum knots the tail. But why one after the other? Mum can knot while you're painting! Now two strips hang side by side. The painting takes longer. What if Mum knots like lightning? No use at all! Mum's finished, and still has to wait for you. Only if you paint faster can the kite fly sooner.

> **Like in real life:** everybody's putting on their shoes. You can only leave when the slowest one's ready, and that's always the one with the laces.

#### Advanced

> - **Stairs or side by side?** If one strip only starts where the last one ends, the jobs run one after the other. That's the first thing to look for _(general)_.
> - **Together is faster:** 937 and 939 ms in a row, and 632 and 643 at the same time _(tried out)_. It only works if neither needs the other's answer.
> - **The critical path** is the chain of spans that decides when it's all finished. Only a change there makes the whole thing faster _(general)_.
> - **The wrong one:** with a Stock service twice as fast, it still took 637 ms, both times _(tried out)_. All that work for nothing!
> - **The right one:** with a Payment service twice as fast, it was 537 and 532 ms. After that, the Stock service was the longest _(tried out)_. So look again after each change.
> - **What if one of them fails?** If the flowers are gone, the money has to go back. So first only reserve it, and take it at the end _(general)_.
> - **One trace is one example.** Look at several slow ones before you rebuild anything _(general)_.

> **Example:**
>
> ```text
> const stock = 300, payment = 400;
>
> stock + payment; // 700, in a row
> Math.max(stock, payment); // 400
>
> // the Stock service twice as fast:
> Math.max(stock / 2, payment); // 400
> // the Payment service instead:
> Math.max(stock, payment / 2); // 300
> ```

**Terms:** Critical path · Parallel requests · Bottleneck

### Step 6. What went wrong, and where?

**Scene:** Kai orders a bouquet, but the Payment service can't reach the bank (red, at the Payment service: “the bank’s silent ✗”). The Order service doesn't give up at once (amber, at the Order service: “I’ll try once more”), and this time, it works (at the Payment service: “second try: paid ✓”). Kai doesn't notice any of that (at Kai's page: “bouquet ordered ✓”). On Mia's desk, the first try is red, but the order above it isn't (at Mia's desk: “a red try, order’s fine”). A strip for each try, that's how Mia can see that the bank sometimes doesn't answer (at the Order service: “2 tries, 2 strips ✓”).

#### Beginner

> Crack! The stick for the kite is broken. You hang up a red strip: "Stick, broken." Then Grandpa fetches a new one, and that one holds. Its strip is white. Does the kite fly? Yes! So the big strip at the top stays white, too. But the red one stays on the wall. If there are lots of red ones by the end of the summer, you need better sticks.

> **Like in real life:** a plaster on your knee shows where you fell. You got home all the same.

#### Advanced

> - **A span has a status.** If nobody sets it, that means: finished without an error (OpenTelemetry). Most tools show errors in red _(general)_.
> - **Look for the lowest red one.** An error often travels upwards, so its parents turn red, too. It usually started at the bottom _(general)_.
> - **Not every error matters to Kai.** The first try failed after 58 and 67 ms, and the second one worked after 410 and 412. The order was fine _(tried out)_. So the parent isn't an error.
> - **A span for each try.** That's what OpenTelemetry recommends (OpenTelemetry). With only one for all of them, you'd just see that it was slow. See Retry and Exponential Backoff.
> - **"Not found" isn't always an error.** For the server that answers 404, it isn't one. For the one that asked, it usually is, unless it only wanted to know if something's there (OpenTelemetry).
> - **Cancelled on purpose isn't an error, either** (OpenTelemetry). See Request Cancellation.
> - **If a span stops exactly at 1 or 5 seconds,** it was probably a timeout _(general)_. See Timeout Handling.
> - **Say what kind of error it was,** in few and fixed words, such as `timeout` or `500` (OpenTelemetry). Whole error messages can contain private things _(general)_.

> **Example:**
>
> ```text
> const tries = [
>   { ok: false, note: "bank silent" },
>   { ok: true },
> ];
> const order = { ok: tries[1].ok };
>
> order.ok; // true
> tries.filter((t) => !t.ok).length;
> // 1, and worth a look
> ```

**Terms:** Span status · Span event · Retry

---

## Chapter 3: Traces that help

### Step 7. Work that's done later

**Scene:** the bouquet still has to be delivered, but Kai doesn't have to wait for that. The Order service puts a slip into the To-do box (at the To-do box: “3 orders waiting”), and answers straight away (at Kai's page: “thanks, ordered ✓”). A bit later, the Courier service takes all three slips at once (at the Courier service: “3 bouquets, one trip”). It hangs up one strip for that. But Mia can't tell whose it is (amber, at Mia's desk: “whose strip is this?”). It belongs to all three orders! So there's a number on each slip (at the To-do box: “a number on each slip ✓”), and the Courier service copies all of them (at the Courier service: “tied to all 3 ✓”). Now Mia can get from Kai's order to the right trip (at Mia's desk: “Kai’s bouquet: trip 7 ✓”).

#### Beginner

> The kite's finished! You put a note in the box: "Please buy more string." Then you go and fly your kite. In the evening, Mum empties the box and goes shopping. String for the kite, milk, and a bulb for Granny. One trip for three notes! Which strip does it belong to? You take a piece of wool, and tie it to all three.

> **Like in real life:** one bus takes lots of children to school. It isn't your bus or Ben's bus. It's the bus for all of you.

#### Advanced

> - **The work goes on after the answer.** Kai only waited for 219 and 223 ms. The trip was finished 460 and 449 ms after the slip went into the box _(tried out)_. So the root span doesn't show everything. A span may end while its children are still running (OpenTelemetry).
> - **The IDs have to be in the message.** In a queue, there's no request that's still open. So the sender puts them next to the content. Without them, nobody can tell which order the trip belongs to (OpenTelemetry). See Observability.
> - **One trip for several orders** can only be tied to them with links, because a span has one parent at most (OpenTelemetry). In the tryout, up to 3 orders shared one _(tried out)_.
> - **A span link** ties a span to others, even in other traces, and says: this one happened because of that one (OpenTelemetry). If there's only a single message, it may be the parent instead (OpenTelemetry).
> - **If it takes hours or days,** a trace of its own with a link is a good idea, too, because nobody knows when the work will start (OpenTelemetry).
> - **Measure two things:** how long a slip was in the box, and how long the work took. If only the first one grows, you need more couriers _(general)_. Message Queues will get a lesson of its own.

> **Example:**
>
> ```text
> const box = [
>   { order: 1, trace: "4bf9" },
>   { order: 2, trace: "c07e" },
>   { order: 3, trace: "a911" },
> ];
> const trip = {
>   name: "deliver",
>   links: box.map((o) => o.trace),
> };
>
> trip.links.length; // 3
> trip.links.includes("4bf9"); // true
> ```

**Terms:** Span link · Context propagation · Batch

### Step 8. Good names, and not too many

**Scene:** the Order service has become very keen (amber, at the Order service: “a strip for every leaf”). Now Mia can't see anything any more (amber, at Mia's desk: “200 strips. Help!”). And the Stock service gives each strip a new name (amber, at the Stock service: “name: order 48213”), so nothing can be compared (amber, at Mia's desk: “10,000 different names”). They tidy up. There's only a strip for what can be slow or go wrong (at the Order service: “only what can be slow ✓”). The name says what kind of job it is (at the Stock service: “name: check the stock ✓”), and the number becomes a detail (at the Payment service: “number: in the details ✓”). Now one look is enough (at Mia's desk: “7 strips, all clear ✓”).

#### Beginner

> You've got so keen on strips that there's one for each blink. "Blinked." "Blinked." "Blinked again." Where's the strip for the glue? You can't find it any more! So only hang up what really takes time, or what can go wrong. And write "glued" on it, and not "glued on Tuesday with the blue tube when it was raining". That goes on the back, in small letters.

> **Like in real life:** the jars in the kitchen say "flour" and "sugar". Not "the flour that Dad bought on Friday".

#### Advanced

> - **A name says what kind of work it is,** such as `GET /orders/{id}`, and not which order it was (OpenTelemetry). 10,000 orders made 10,000 names with the number, and one without _(tried out)_.
> - **The number goes into an attribute.** There, you can still search for it (OpenTelemetry). For metrics, that would be a mistake. See Metrics.
> - **What gets a span?** The parts of the work that you want to see more closely (OpenTelemetry). That's mostly calls to others, the database, and whatever can be slow or fail. Not every little function _(general)_.
> - **What does it cost?** One strip took about 0.3 microseconds, but that's only making it. Written down, it was 361 bytes _(tried out)_. For 10,000 orders, 7 strips each are 25 MB, and 200 each are 722 MB _(worked out)_.
> - **Start with the automatic ones.** Libraries make spans for requests and databases by themselves. Then add a few of your own _(general)_.
> - **Still too much?** Then only keep some of the traces, and best of all the slow and the failed ones. That's sampling (OpenTelemetry). See Observability.
> - **No names, no card numbers, no passwords,** neither in the name nor in the attributes _(general)_. A password in a web address has to be taken out (OpenTelemetry).

> **Example:**
>
> ```text
> const paths = [
>   "/orders/48213",
>   "/orders/48214",
>   "/orders/48215" ];
> const name = (path) =>
>   path.replace(/\d+/g, "{id}");
>
> new Set(paths).size; // 3
> new Set(paths.map(name)).size; // 1
> name(paths[0]); // /orders/{id}
> ```

**Terms:** Span name · Attribute · Automatic instrumentation · Sampling

---

## Scenarios

### Two clocks (branches from step 4)

This scenario has two steps.

1. **Answered before it was asked.**
   - _Scene:_ the Order service asks the Stock service, and looks at its clock (at the Order service: “asked at 5.0 s”). The Stock service looks at its own one (amber, at the Stock service: “started at 4.8 s”). Kai doesn't notice anything (at Kai's page: “bouquet ordered ✓”). But on Mia's desk, it looks very strange (red, at Mia's desk: “answered before asked? ✗”). Can the Stock service see into the future? No, its clock is wrong (amber, at the Stock service: “my clock’s 0.2 s slow”).
   - _Beginner:_ Grandpa writes on a strip, "Started gluing at three o'clock." But you only asked at five past three! Can Grandpa read your mind? You look at Grandpa's old watch. It's ten minutes slow!
   - _Advanced:_ **Each computer has a clock of its own,** and they drift apart. That's called clock skew (Jaeger). **How it shows:** the answer seems to start before the question, and that's impossible (Jaeger). With a clock that was 200 ms slow, that happened in 50 of 50 orders _(tried out)_. **How big is it usually?** With clocks that are set over the network, often only a few milliseconds. But many spans aren't any longer than that _(general)_. **Phones are worse.** Somebody may have set the time by hand _(general)_. **The lengths are still right,** because each part measures them with one and the same clock _(general)_. **So don't measure between two computers:** "my end minus your start" contains the error of both clocks _(general)_.
   - _Example:_

     ```text
     const wrongBy = {
       order: 0, stock: -200 }; // ms
     const now = 5000;
     const asked = now + wrongBy.order;
     const start = now + wrongBy.stock;
     const end = start + 307;

     start - asked; // -200, impossible
     end - start; // 307, still right
     ```

   - _Everyday example:_ in the photo from your camera, it's Christmas Eve. But everybody's wearing swimming things.
   - _Terms:_ Clock skew · Span

2. **Trust the lengths.**
   - _Scene:_ Mia only uses what's certain. Each service has measured its length by itself, and that's right (at the Stock service: “my length: 0.3 s ✓”; at the Payment service: “my length: 0.4 s ✓”). And nobody can start before being asked. So the strip is moved below the one that asked (at Mia's desk: “moved into place ✓”). But that's a guess (amber, at Mia's desk: “a guess, so careful”). It's better if the clock's right in the first place (at the Stock service: “clock set again ✓”). Then nothing has to be moved (at Mia's desk: “all in order ✓”).
   - _Beginner:_ The gluing took ten minutes. That's right, even if the watch is wrong! So you take Grandpa's strip, and push it along a bit, until it's below yours. That fits. And then you set Grandpa's watch.
   - _Advanced:_ **Some tools move the strips.** Jaeger does, and shows a warning on each one that says how far it was moved (Jaeger). **Where to?** Into the middle of the strip that asked, as if the way there took as long as the way back (Jaeger). After that, the start was only 0 and 1 ms after the question, instead of 200 before it _(tried out)_. **It stays a guess,** and it can make a trace hard to understand. So you can limit it, or switch it off (Jaeger). **Set the clocks** with NTP, and raise the alarm if one runs away _(general)_. **Measure lengths with a clock that never jumps,** such as `performance.now()`. `Date.now()` can jump when the clock's being set _(general)_.
   - _Example:_

     ```text
     const order = { start: 5000,
       ms: 311 };
     const stock = { start: 4800,
       ms: 307 };

     // half the rest before it
     const rest = order.ms - stock.ms;
     const start = order.start + rest / 2;

     start; // 5002
     start + stock.ms
       <= order.start + order.ms; // true
     ```

   - _Everyday example:_ two clocks in the house show different times. You can still use either of them for boiling an egg.
   - _Terms:_ Clock skew · NTP · Monotonic clock

### A staircase of small strips (branches from step 5)

This scenario has two steps.

1. **40 small questions.**
   - _Scene:_ Kai would like a really big bouquet with 40 flowers. The Order service asks about each one separately (amber, at the Order service: “is there a rose? 1 of 40”). The Stock service is quick every time (at the Stock service: “0.01 s each. Quick! ✓”). Mia looks for a slow strip, and doesn't find one (amber, at Mia's desk: “no slow strip…”). But Kai's waiting (amber, at Kai's page: “still waiting…”). Only from a distance can Mia see it: 40 tiny strips, one below the other (red, at Mia's desk: “a staircase: 0.6 s ✗”).
   - _Beginner:_ You need 40 pegs for the kite's tail. You run to the cellar, fetch one, and run up again. Then you run down again... Fetching one peg is quick! But on the wall, there are 40 tiny strips now, like a staircase. And you've got very tired legs.
   - _Advanced:_ **Each one is harmless, and all of them together aren't.** 40 questions took 576 and 552 ms, although the longest was only 22 and 16 ms _(tried out)_. **So a list of the slowest spans doesn't show it.** Look at the shape: many equal strips, one after the other _(general)_. **Where it comes from:** a loop with an `await` in it, or a database library that fetches each item separately _(general)_. **It's called the N+1 problem.** See GraphQL. **It grows with the data.** With 3 flowers on your own computer, nobody notices _(general)_.
   - _Example:_

     ```text
     const strips = Array(40).fill(14);

     Math.max(...strips); // 14, harmless
     strips.reduce((a, b) => a + b);
     // 560, not harmless at all
     ```

   - _Everyday example:_ you carry the shopping in from the car, one apple at a time.
   - _Terms:_ N+1 problem · Span

2. **One question for all of them.**
   - _Scene:_ now the Order service collects first, and asks once (at the Order service: “40 roses? One question ✓”). The Stock service only has to look once (at the Stock service: “one look, one answer ✓”). The staircase is gone (at Mia's desk: “one strip: 0.02 s ✓”), and Kai's surprised (at Kai's page: “ordered already? ✓”).
   - _Beginner:_ This time, you take a basket along. Down to the cellar once, 40 pegs in, and up again. On the wall, there's one single strip. And you've still got plenty of puff for flying the kite!
   - _Advanced:_ **One question for all of them** took 19 and 10 ms, instead of 576 and 552 _(tried out)_. **That's called batching:** a list goes in, and a list comes out _(general)_. **Asking all 40 at the same time is quicker, too,** but it's still 40 requests, and the Stock service gets them all at once _(general)_. **Let the computer look for it:** the same name more than ten times below one parent is suspicious _(general)_. **Write a test** that counts the questions for one order. Then the staircase won't come back _(general)_.
   - _Example:_

     ```text
     const names = [
       "take the money",
       ...Array(40).fill("rose there?"),
     ];
     const count = {};
     names.forEach((n) => {
       count[n] = (count[n] ?? 0) + 1;
     });

     const often = Object.keys(count)
       .filter((n) => count[n] > 10);
     often; // ["rose there?"]
     ```

   - _Everyday example:_ you write a shopping list, and go to the shop once. Not once for each egg.
   - _Terms:_ N+1 problem · Batching

---

## Components

### Kai's page (mobile)

- **Purpose:**
  - _Beginner:_ that's you, with the idea for a kite. Your strip hangs at the very top.
  - _Advanced:_ starts the trace, and makes the root span. Only here can you see the network and the drawing as well. It sends its strip to Mia's desk, too, but there's no wire for that in the picture.
- **Technologies:** HTML, CSS and JavaScript; OpenTelemetry for browsers.

### Order service (service)

- **Purpose:**
  - _Beginner:_ Grandpa, who organizes everything, and mostly waits for the others.
  - _Advanced:_ takes the order, asks the Stock service and the Payment service, and puts the delivery into the To-do box. Its span is long, but its self time is short.
- **Technologies:** Node.js; OpenTelemetry; containers.

### Stock service (service)

- **Purpose:**
  - _Beginner:_ knows what's in the cellar: sticks, string and pegs.
  - _Advanced:_ knows which flowers are there. It's quick, but if somebody asks 40 times, that adds up.
- **Technologies:** Node.js; PostgreSQL; Redis.

### Payment service (service)

- **Purpose:**
  - _Beginner:_ the glue. Everybody has to wait until it's dry.
  - _Advanced:_ talks to the bank, and that takes the longest. So it's on the critical path. Sometimes the bank doesn't answer, and it has to be asked again.
- **Technologies:** a payment company's API; Node.js.

### To-do box (bucket)

- **Purpose:**
  - _Beginner:_ a box for notes about things that can wait until the evening.
  - _Advanced:_ a queue. It holds work that nobody has to wait for. The trace ID has to go into the message, or the trail ends here.
- **Technologies:** RabbitMQ; Amazon SQS; Apache Kafka.

### Courier service (service)

- **Purpose:**
  - _Beginner:_ Mum, who empties the box in the evening, and does everything in one trip.
  - _Advanced:_ fetches several orders from the queue at once. Its span has links to all of them, instead of one parent.
- **Technologies:** Node.js; a worker process; containers.

### Mia's desk (widget)

- **Purpose:**
  - _Beginner:_ the wall with all the strips on it.
  - _Advanced:_ collects the spans, puts them together by trace ID and parent, and draws the waterfall. Usually, there's a collector in between. See Observability.
- **Technologies:** Jaeger; Grafana Tempo; Zipkin.

## Glossary (all terms used above)

Span · Trace · Attribute · Parent span · Root span · Waterfall diagram · Network time · Real User Monitoring · Self time · Gap · Profiler · Critical path · Parallel requests · Bottleneck · Span status · Span event · Retry · Span link · Context propagation · Batch · Span name · Automatic instrumentation · Sampling · Clock skew · NTP · Monotonic clock · N+1 problem · Batching

## Measured (Node 22, 2026-12-28)

| What                                                                       | What happened, in run 1 and run 2                |
| -------------------------------------------------------------------------- | ------------------------------------------------ |
| One order: strips, and parts that wrote them                               | 7 strips from 4 parts, both times                |
| The page's strip, and the Order service's strip                            | 943 and 961 ms; 723 and 731 ms                   |
| Network, and drawing                                                       | 139 and 138 ms; 81 and 91 ms                     |
| The Order service's own time                                               | 1 and 0 ms                                       |
| All 7 strips added up                                                      | 3,969 and 4,017 ms                               |
| A gap: the whole strip, and the part that nothing explains                 | 285 and 281 ms; 255 and 264 ms                   |
| Stock (300 ms) and Payment (400 ms) in a row: Kai waits                    | 937 and 939 ms                                   |
| The same, at the same time                                                 | 632 and 643 ms                                   |
| At the same time, with the Stock service twice as fast                     | 637 ms, both times                               |
| At the same time, with the Payment service twice as fast                   | 537 and 532 ms                                   |
| A failed try, and the second one                                           | 58 and 67 ms; 410 and 412 ms. The order was fine |
| Work for later: Kai waits, and the trip is finished after the slip went in | 219 and 223 ms; 460 and 449 ms                   |
| Orders that shared one trip, at most                                       | 3, both times                                    |
| Clock 200 ms slow: strips that start before they were asked for            | 50 of 50, both times                             |
| The same, moved into the middle: start after the question                  | 1 and 0 ms                                       |
| 40 small questions, and the longest of them                                | 576 and 552 ms; 22 and 16 ms                     |
| One question instead                                                       | 19 and 10 ms                                     |
| Making one strip                                                           | 250 and 307 nanoseconds                          |
| One strip, written down                                                    | 361 bytes                                        |
| Names for 10,000 orders, with the number and without                       | 10,000 and 1                                     |

**How it was measured:** the page and the three services were small programs on this computer, and the spans were made by hand. All the waiting was set on purpose: 300 ms for the Stock service, 400 for the Payment service, 60 for each way through the network, 80 for drawing, and 5 for a small question. Timers on Windows are often a few milliseconds late, so most values are a bit higher. "In a row" and "at the same time" are the middle one of 9 orders. The wrong clock was made up, too: 200 ms were subtracted from the Stock service's time.

## Review

1. **Sources.** All five pages have been read. Two things were corrected, and five were added. They're listed under "Changes from the plan". What's still marked _(general)_ isn't on the pages: mainly self time, the critical path, gaps, batching, and how to set clocks. _Recommended._ Alternative: more pages, for one more approval.

2. **All the delays are made up.** They're set on purpose, so that the pictures are clear. The table says so. _Recommended._

3. **No real waterfall chart.** The scene shows it with short labels, and the text explains it. _Recommended._ Alternative: a chart in the scene. That'd be a new engine feature, with a plan of its own.

4. **Step 3 is about the browser,** with network time, drawing and CORS. _Recommended._

5. **"Strip" in the scene and for beginners, "span" in the Advanced text.** Step 1 connects the two. _Recommended._

6. **Kai's page has no wire to Mia's desk,** although it sends its strip there. The text about the part says so. A tenth wire would make the picture crowded. _Recommended._

7. **The staircase is the N+1 problem from GraphQL.** Here, it's only about how to spot it in a trace, and GraphQL gets a pointer. _Recommended._

8. **Asking for stock and money at the same time** needs a way back if the flowers are gone. Step 5 says that in one bullet. _Recommended._

9. **Boundaries:** Observability has the trace ID, `traceparent`, broken trails, the collector and sampling. Message Queues and Real User Monitoring will come later. _Recommended._

10. **Not covered** (one line at most, or not at all): setting up OpenTelemetry or Jaeger, prices, how traces are stored, baggage, and profiling. _Recommended._
