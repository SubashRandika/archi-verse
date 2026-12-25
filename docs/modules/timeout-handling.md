# Module script: Timeout Handling, waiting for a pizza

- **Status:** Script approved (2026-12-25, all ten review items) and built (2026-12-25), Phase 7.
- **Plan approved** 2026-12-25, with all eight decisions:
  - eight steps, and two scenarios: "The door that shut too soon" (from step 5) and "The day everything was a bit slow" (from step 3);
  - the example: Kai buys the kettle, and the order passes through several services. The analogy: waiting for a pizza;
  - a new six-part scene, with no new shapes;
  - one-line pointers, not lessons, for Request Cancellation, Retry and Exponential Backoff, Circuit Breaker, Idempotency and Network Resilience, and for the future Fallback UI and Load Balancing;
  - plain browser and Node.js code, and a few lines of nginx and SQL settings. Nothing is added to the project's dependencies;
  - a fact check against newly downloaded docs;
  - a tryout in Node.js and Playwright's Chromium, on this computer only. nginx and PostgreSQL weren't run;
  - search words in the catalog: "504" and "time budget", added to "timeouts" and "deadline".
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- Other modules use time limits. This one is about choosing them, making them fit together, and what to do when they run out.
- **Fact check (2026-12-25)**, against sources saved in `.playwright-mcp/th-facts/`:
  - **AWS:** the Builders' Library article "Timeouts, retries, and backoff with jitter", and the Application Load Balancer docs.
  - **Google SRE:** _Site Reliability Engineering_, the chapter "Addressing Cascading Failures".
  - **gRPC docs:** deadlines. **nginx docs:** the proxy module. **Node.js docs:** the HTTP module. **PostgreSQL docs:** client settings.
  - **MDN:** `AbortSignal.timeout()`, and the status codes 202, 408 and 504.
  - **NN/g:** Nielsen Norman Group's "Response Times: The 3 Important Limits".
- _(tried out)_ means checked here with **Node.js 22** and **Chromium 159**, against small servers on this computer: `.playwright-mcp/th-tryout/`.
- _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

---

## Changes made while building

- **Captions** for the code examples, and the two scenarios' one-line descriptions in the menu, are new.
- **Step 4:** the Shop API's badge ("3.5 s left") goes away once the budget has run out.
- **Step 7:** "It didn't work" is reworded without quotation marks, because in a step's description they mark a badge in the scene.

---

## Learning objectives

After this module, the learner can:

1. Explain what a missing time limit costs, and who pays for it.
2. Tell the waits apart: connecting, the first answer, silence, and the whole trip.
3. Choose a limit from real answer times.
4. Give a whole job one budget, instead of a limit for each call.
5. Put the limits of several layers in the right order.
6. Stop the work, not only the waiting.
7. Treat a timeout as "don't know", and find out what happened.
8. Tell people what's going on while they wait.

## The running example

| Thing        | Value (illustrative)                                                                                                       |
| ------------ | -------------------------------------------------------------------------------------------------------------------------- |
| The job      | Kai presses Buy on the kettle                                                                                              |
| The way      | Kai's page → Proxy → Shop API, which asks the Stock service, saves the order in the Shop database, and asks Payments       |
| The limits   | Kai's page 10 s, Proxy 8 s, Shop API 6 s, once they're in the right order (step 5)                                         |
| In the story | Kai's hungry, and has rung the pizza shop. The question is always the same: how long do you wait, and then what do you do? |

## The scene

| Part          | Shape    | Label         | Shown  | Role                                                           |
| ------------- | -------- | ------------- | ------ | -------------------------------------------------------------- |
| Kai's page    | mobile   | Kai's page    | always | The shop's page, on Kai's phone                                |
| Proxy         | gateway  | Proxy         | always | Stands in front of the Shop API, like nginx or a load balancer |
| Shop API      | service  | Shop API      | always | Does the job, and asks the others for help                     |
| Stock service | service  | Stock service | always | Knows how many kettles are left                                |
| Payments      | service  | Payments      | always | Takes the money                                                |
| Shop database | database | Shop database | always | Keeps the orders. Label below                                  |

**Wires:** Kai's page → Proxy → Shop API; Shop API → Stock service; Shop API → Payments; Shop API → Shop database. No wires cross.

**Layout** (look-dev screenshots: `.playwright-mcp/th/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): Kai's page, the Proxy, the Shop API and Payments from left to right, with the Stock service above and the Shop database below.

**No engine change and no new shapes:** packets, lost messages, statuses, badges and broken links.

---

## Chapter 1: How long to wait

### Step 1. Waiting for ever

**Scene:** Kai presses Buy (at Kai's page: “buying…”). The Shop API asks the Stock service, which is stuck today (red, at the Stock service: “stuck ✗”). Nobody told the Shop API when to stop waiting, so it waits, and everybody who comes after Kai waits too (red, at the Shop API: “50 waiting, no limit ✗”). Then it gets a limit (at the Shop API: “2 s, and that’s enough”), and Kai soon hears something (at Kai's page: “sorry, try later”).

#### Beginner

> You ring the pizza shop. It rings, and rings, and rings. If you never put the phone down, you'll be standing there all night, and nobody else at home can use the phone! So decide before you ring: "Ten rings. Then I'll make some toast."

> **Like in real life:** a bus that doesn't come. After a quarter of an hour, you start walking.

#### Advanced

> - **Many things wait for ever, unless you say otherwise.** gRPC sets no deadline by default (gRPC docs), and PostgreSQL sets no limit on a query (PostgreSQL docs). Nor does `fetch()` (Request Cancellation).
> - **Waiting isn't free.** Whoever's waiting holds on to a connection and some memory (Google SRE).
> - **It spreads to things that work.** Six stuck requests filled a browser's connections to one site, and a quick seventh was still waiting after 8 seconds. With a 2-second limit on the six, it got through after 2 _(tried out, with HTTP/1.1)_.
> - **So put a limit on every call to another program,** even on the same computer (AWS).

> **Example:**
>
> ```text
> // waits for ever
> await fetch("/stock/kettle");
>
> // waits for two seconds
> await fetch("/stock/kettle", {
>   signal: AbortSignal.timeout(2000),
> });
> ```

**Terms:** Timeout

### Step 2. Which wait?

**Scene:** the Shop API calls Payments, four times. The first time, nobody's there (at Payments: “nobody there”; at the Shop API: “connect: up to 1 s”). The second time, somebody is, but the answer doesn't come (at Payments: “thinking…”; at the Shop API: “first answer: up to 4 s”). The third time, the answer starts, and then stops (at Payments: “stopped halfway”; at the Shop API: “silence: up to 2 s”). The fourth time, it all arrives, a bit at a time, and there's a limit for that as well (at the Shop API: “all of it: up to 6 s”).

#### Beginner

> There are lots of ways to wait for a pizza. Nobody picks up the phone. Or they do, but no pizza comes. Or it comes one slice at a time, and after the third slice, nothing! You wouldn't wait the same time for each of those.

> **Like in real life:** a train. It may not come. It may come, and not open its doors. Or it may stop between two stations.

#### Advanced

> - **Connecting should be quick,** so its limit can be short. AWS sets one for connecting, and another for the request.
> - **Silence is different from slowness.** An answer that took 4.9 seconds, a bit at a time, got past a 1-second limit on silence, but not a 3-second limit on the whole trip _(tried out)_.
> - **Know what yours measures.** nginx's `proxy_read_timeout` counts the time between two reads, "not for the transmission of the whole response" (nginx docs). `AbortSignal.timeout()` counts the whole trip, and Node.js's `timeout` option counts silence _(tried out)_.
> - **Use two:** one for silence, to notice trouble early, and one for the whole trip, so that it ends _(general)_.

> **Example:**
>
> ```text
> # nginx, in front of the Shop API
>
> # to connect
> proxy_connect_timeout 1s;
>
> # between two reads,
> # not for the whole answer
> proxy_read_timeout 8s;
> ```

**Terms:** Connect timeout · Idle timeout

### Step 3. Not too short, not too long

**Scene:** the Stock service usually answers quickly (at the Stock service: “usually 0.12 s”), but now and then it takes longer. With a very short limit, the Shop API keeps giving up on answers that were nearly there (red, at the Shop API: “0.16 s: too short ✗”). With a very long one, a stuck answer holds it up (amber, at the Shop API: “30 s: too long”). Then somebody looks at how long the answers really take (at the Shop API: “1.2 s: just right ✓”).

#### Beginner

> How long does a pizza take? If you put the phone down after a minute, you'll never get one, even though it's in the oven! And if you wait until bedtime, you'll go to bed hungry. So think: how long does it nearly always take? Then wait a little longer than that.

> **Like in real life:** a friend who's usually five minutes late. You give them ten.

#### Advanced

> - **Start with real answer times.** Decide how many good answers you can bear to lose, such as 1 in 1,000, and look up that percentile: p99.9 (AWS).
> - **Never use the average.** Of 100,000 made-up times, a limit at the average cut off one in three. At p99.9, it was 1 in 1,000 _(tried out)_.
> - **Too short makes more work,** because people and programs try again (AWS). **Too long** keeps everybody waiting for something that's broken.
> - **Leave some room** if the times are all very alike, or a small slowdown will cut off a lot of them at once. Over the internet, allow for slow networks too (both AWS). Look again when the service changes _(general)_.

> **Example:**
>
> ```text
> 100,000 made-up answer times
>
> p50          120 ms
> average      160 ms
> p99          689 ms
> p99.9      1,200 ms  ← the limit
>
> limit at the average:
>   1 in 3 good answers lost
> ```

**Terms:** Percentile · False timeout

## Chapter 2: Limits that fit together

### Step 4. One budget

**Scene:** to sell a kettle, the Shop API makes three calls, one after another. Each has a limit of 5 seconds, and today, each takes 4.5. No limit's broken, but Kai has waited for ages (amber, at Kai's page: “14 seconds…”). So the next time, the whole job gets one budget (at the Shop API: “8 s for everything”). The first call spends some of it (at the Shop API: “3.5 s left”). When it's all gone, the Shop API stops, and says so (at Kai's page: “an answer after 8 s”).

#### Beginner

> The film starts at eight. If they take ages to pick up the phone, there's less time left for the pizza. If the oven's slow, there's even less time to eat it. But when it's eight o'clock, it's eight o'clock!

> **Like in real life:** pocket money. What you spend on sweets, you can't spend on a comic.

#### Advanced

> - **Limits add up.** Three calls of 4.5 seconds, each inside its own limit of 5, took 14 seconds together _(tried out, at a tenth of the size)_.
> - **Set one deadline at the start,** and give each call only what's left. If 7 of 30 seconds are gone, the next call gets 23 (Google SRE).
> - **Pass it on** (Request Cancellation). gRPC sends the time that's left, and not the time on the clock, because two computers' clocks may differ (gRPC docs).
> - **Retries spend the same budget** (Retry and Exponential Backoff). If there isn't enough left, don't start (Google SRE).

> **Example:**
>
> ```text
> const end = Date.now() + 8000;
>
> const left = () =>
>   AbortSignal.timeout(
>     Math.max(0, end - Date.now()));
>
> await checkStock({ signal: left() });
> await saveOrder({ signal: left() });
> await pay({ signal: left() });
> ```

**Terms:** Deadline · Time budget

### Step 5. The outside waits longest

**Scene:** Payments is stuck. Kai's page waits for 5 seconds, and the Shop API for 10. So the page gives up first, without knowing why (red, at Kai's page: “gave up: no idea why ✗”), while the Shop API goes on waiting for nobody (amber, at the Shop API: “still waiting…”). Then the limits are put in order (at Kai's page: “my limit: 10 s”; at the Proxy: “my limit: 8 s”; at the Shop API: “my limit: 6 s”). Now the Shop API gives up first, and there's still time to tell Kai (at the Shop API: “Payments is slow”; at Kai's page: “now I know why ✓”).

#### Beginner

> Dad's on the phone to the pizza shop, and you're waiting for Dad. If you wander off first, Dad comes to tell you, "No pizza tonight", and you're not there! So the one who's furthest from the pizza waits the longest.

> **Like in real life:** homework. You finish it before bedtime, so that somebody still has time to look at it.

#### Advanced

> - **The wrong way round, nobody learns anything.** The page only got a `TimeoutError`, and the API went on for twice as long. The right way round, the page got a `504` that said "Payments is slow" _(tried out)_.
> - **Work from the inside out,** and add a little at each layer, for the journey and the work (Google SRE).
> - **Look for limits that nobody chose.** nginx stops after 60 seconds of silence, and so does an AWS load balancer, unless you change them (nginx and AWS docs).
> - **A `504` comes from a layer in the middle.** It means that the server behind it didn't answer in time (MDN).

> **Example:**
>
> ```text
> ✓  Kai’s page       10 s
>      Proxy           8 s
>        Shop API      6 s
>
> ✗  Kai’s page        5 s
>      Shop API       10 s
> ```

**Terms:** 504 Gateway Timeout

### Step 6. Really stop

**Scene:** Kai looks for an old order. It's a big search, and Kai gives up (at Kai's page: “never mind”). But nobody tells the Shop database (amber, at the Shop database: “still searching…”), and soon it's full of searches that nobody wants (red, at the Shop database: “busy for nobody ✗”). The next time, the Shop API notices that Kai has gone, and passes it on (at the Shop API: “Kai’s gone: stop”). The database stops, and has time for somebody else (at the Shop database: “stopped ✓”).

#### Beginner

> You get tired of waiting, and make some toast. But did you tell the pizza shop? If you didn't, they're still making your pizza, and somebody else is waiting for theirs!

> **Like in real life:** leaving the bathroom, and leaving the tap running.

#### Advanced

> - **Giving up only stops the waiting.** The caller left after 5 of 20 pieces of work, and the server did all 20. When it listened for the connection closing, it stopped at 5 _(tried out)_.
> - **Give the database a limit, too.** `statement_timeout` stops a query that takes too long, and `lock_timeout` one that's waiting for somebody else's lock. Both are off by default (PostgreSQL docs).
> - **Set them for one connection or one kind of user,** not for the whole server, where they'd hit the nightly jobs too. PostgreSQL's docs advise against that.
> - **Some work should finish anyway,** such as a payment that has already started _(general)_.

> **Example:**
>
> ```text
> -- SQL, for this connection only
> SET statement_timeout = '3s';
> SET lock_timeout = '1s';
>
> // Node.js: has the caller gone?
> res.on("close", () => {
>   if (!res.writableFinished) stop();
> });
> ```

**Terms:** Statement timeout

## Chapter 3: When time runs out

### Step 7. "Too late" isn't "no"

**Scene:** the Shop API asks Payments for the money, and waits. Time runs out (amber, at the Shop API: “no answer in time”). A moment later, Payments finishes (at Payments: “paid ✓”). If the page said "It didn't work", Kai would pay again. So it says what it knows (amber, at Kai's page: “we’re checking…”). The Shop API asks what happened to order 42 (at Payments: “42? Paid, once ✓”), and now Kai can be told (at Kai's page: “it’s yours ✓”).

#### Beginner

> You put the phone down before they said, "OK!" Is a pizza coming, or isn't it? You don't know! If you just order again, you may get two. So ring them, and ask: "Is there a pizza for Kai?"

> **Like in real life:** a letter that nobody has answered. That doesn't mean it never arrived.

#### Advanced

> - **A timeout has three meanings:** it never arrived, it's still being done, or it's done and the answer got lost. "A timeout or failure doesn't necessarily mean that side effects haven't happened" (AWS).
> - **Ask more than once.** With a limit of 1 second and a payment that took 1.2, the page got a `TimeoutError`. Asked straight away, the server said "unknown". Asked again half a second later, it said "paid" _(tried out)_.
> - **So don't write "Payment failed".** Say that you're checking, and then check _(general)_.
> - **Give the order an ID first.** Then you can ask about it, and try again safely (Idempotency).

> **Example:**
>
> ```text
> try {
>   await pay(id, { signal });
> } catch (e) {
>   if (e.name !== "TimeoutError")
>     throw e;
>
>   // not “failed”: find out
>   showChecking();
>   await askUntilKnown(id);
> }
> ```

**Terms:** Unknown outcome

### Step 8. What Kai sees

**Scene:** Kai presses Buy, and the button changes at once (at Kai's page: “0.1 s: pressed”). After a second, the page says something (at Kai's page: “1 s: working on it…”). After five, it offers a way out (at Kai's page: “5 s: still going. Stop?”). This is going to take a while, so the Shop API doesn't keep Kai waiting at all. It writes the order down (at the Shop database: “order 42: paying”), and answers (at the Shop API: “202: I’m on it”). Kai can go and do something else (at Kai's page: “we’ll let you know ✓”).

#### Beginner

> Waiting's much easier when somebody talks to you. "It's in the oven!" "Five more minutes!" And if it's going to take ages, they say, "Go and play. We'll ring the bell."

> **Like in real life:** a lift with a light that shows which floor it's on.

#### Advanced

> - **0.1, 1 and 10 seconds.** Up to 0.1 feels instant. Up to 1, people don't lose their thread. After 10, they go and do something else (NN/g).
> - **So say more as time goes on.** Under a second, nothing special. After that, show that it's working. After 10, show how far it's got, and a way to stop (NN/g).
> - **For long jobs, don't hold the line.** Answer `202 Accepted`, which means "I've got it, but it isn't done" (MDN), and give an address where the page can ask how it's going.
> - **Say what to do next.** "Error 504" doesn't help Kai _(general)_. Fallback UI will go further.

> **Example:**
>
> ```text
> POST /orders
>   202 Accepted
>   Location: /orders/42
>
> GET /orders/42
>   { "state": "paying" }
>
> GET /orders/42
>   { "state": "paid" }
> ```

**Terms:** 202 Accepted

---

## Scenarios

### The door that shut too soon (branches from step 5)

This scenario has two steps.

1. **An error, now and then.**
   - _Scene:_ the Proxy keeps its connection to the Shop API open, so that it can use it again (at the Proxy: “kept, to use again”). The Shop API shuts it after 5 quiet seconds (at the Shop API: “5 s quiet: shutting”). And at that very moment, the Proxy sends Kai's order along it (red, at the Proxy: “502 ✗”). Kai sees an error, and nobody can say why (red, at Kai's page: “an error, just once ✗”).
   - _Beginner:_ The pizza shop's open, and you run to the door. And just as you reach for the handle, click! They've locked it. One second earlier, and you'd have been inside.
   - _Advanced:_ **Connections are kept open to save time,** and each side has a limit for a quiet one. **If the server's is shorter,** it sometimes shuts the connection just as a request sets off. An AWS load balancer then answers `502` (AWS docs). **The usual settings do this:** Node.js shuts a quiet connection after 5 seconds, and an AWS load balancer keeps it for 60 (Node.js and AWS docs). **It's rare, and hard to find.** With the worst possible timing, 60 of 3,000 requests failed _(tried out)_. The Shop API never saw them, so its logs say nothing _(general)_.
   - _Example:_

     ```text
     0.0 s  a request, and its answer
     5.0 s  Shop API: quiet. I’ll shut it
     5.0 s  Proxy: here’s another one!
            → 502

     Shop API   5 s  (Node.js default)
     Proxy     60 s  (AWS default)
     ```

   - _Everyday example:_ a lift whose doors close just as you get there.
   - _Terms:_ Keep-alive · 502 Bad Gateway

2. **Let the caller shut the door.**
   - _Scene:_ now the Shop API waits longer than the Proxy does (at the Shop API: “65 s quiet is fine”). So it's always the Proxy that shuts a quiet connection (at the Proxy: “60 s quiet: I’ll shut it”), and it never sends anything along one that it has shut. Kai's next order gets a new one (at Kai's page: “no more surprises ✓”).
   - _Beginner:_ Now you've got the key. The shop's door stays open until you've gone home.
   - _Advanced:_ **Whoever sends the requests should shut the connection.** So the server's limit has to be longer than the load balancer's (AWS docs). **That's the opposite of step 5.** There, the outside waits longest for an answer. Here, the inside keeps a quiet connection longest. **It worked:** when the server kept connections for longer, none of 3,000 requests failed _(tried out)_. **Newer versions of Node.js** wait one extra second by default, to make this rarer (Node.js docs). It doesn't replace the right order.
   - _Example:_

     ```text
     const server =
       http.createServer(app);

     // longer than the Proxy’s 60 s
     server.keepAliveTimeout = 65_000;
     ```

   - _Everyday example:_ a shopkeeper who locks up when the last customer has gone.
   - _Terms:_ Keep-alive

### The day everything was a bit slow (branches from step 3)

This scenario has two steps.

1. **Every answer's too late.**
   - _Scene:_ it's the day of the sale. Each order takes the Shop API a little longer than usual (amber, at the Shop API: “a bit slower today”), so a queue forms. Kai's page waits for one second, and gives up (red, at Kai's page: “1 s: gave up ✗”). But the Shop API doesn't know that. It works through the queue, in order, and every answer comes too late (red, at the Shop API: “busy, but too late ✗”).
   - _Beginner:_ It's the pizza shop's busiest night, and every pizza takes a little longer. So people give up, and go home, just before theirs is ready. The baker bakes all night long, and nobody eats!
   - _Advanced:_ **A little slower was enough.** With 10 workers, 100 orders a second and a limit of 1 second, nearly all of 2,000 orders were in time at 80 ms each. At 125 ms each, 267 were _(tried out, simulated)_. **It never stopped working.** It answered 1,491 orders, but 1,224 of them too late. That work "is then wasted" (Google SRE). **Trying again makes it worse,** because every retry joins the queue.
   - _Example:_

     ```text
     10 workers, 100 orders a second,
     limit 1 s, 2,000 orders

                    in time
     80 ms each       1,990
     125 ms each        267
     ```

   - _Everyday example:_ answering a birthday invitation the day after the party.
   - _Terms:_ Goodput

2. **Skip what's too late.**
   - _Scene:_ now the Shop API looks at each order before it starts. If nobody can still be waiting for it, it's left out (at the Shop API: “too old: skip it”). The others are done in time (at the Shop API: “2 in 3 in time ✓”), and Kai gets the kettle (at Kai's page: “it’s yours ✓”).
   - _Beginner:_ The baker looks at the names. "Mia? Gone home. Sam? Gone home. Kai? Still here!" So the baker makes Kai's pizza next, and Kai eats it while it's hot.
   - _Advanced:_ **Check before you start.** Is there enough time left to finish? If not, don't begin (Google SRE). **It made five times the difference:** 1,364 of the 2,000 orders were in time, instead of 267 _(tried out, simulated)_. **A longer limit doesn't help** when there's more work than anybody can do. The queue just grows until that's too short as well _(general)_. **It's kinder to say no at once,** with a `503`, than to say nothing for a second _(general)_.
   - _Example:_

     ```text
     const age = Date.now() - order.at;

     if (age + usualTime > limit) {
       skip(order); // nobody’s waiting
     } else {
       await handle(order);
     }
     ```

   - _Everyday example:_ a doctor's waiting room, where they call the people who are still there.
   - _Terms:_ Load shedding

---

## Components

### Kai's page (mobile)

- **Purpose:**
  - _Beginner:_ Kai, who's hungry, and has rung the pizza shop.
  - _Advanced:_ the shop's page. It's on the outside, so it waits longest, and it's the only part that can tell Kai what's going on.
- **Technologies:** any modern browser.

### Proxy (gateway)

- **Purpose:**
  - _Beginner:_ Dad, who's holding the phone for you.
  - _Advanced:_ passes requests on to the Shop API, and answers `504` or `502` when that goes wrong. It has time limits of its own, even if nobody chose them.
- **Technologies:** nginx, a load balancer, a CDN.

### Shop API (service)

- **Purpose:**
  - _Beginner:_ the person who takes your order, and shouts it to the kitchen.
  - _Advanced:_ does the job. It calls the other services, and decides how much of the time budget each one gets.
- **Technologies:** Node.js, or any web server.

### Stock service (service)

- **Purpose:**
  - _Beginner:_ the person who looks whether there's any cheese left.
  - _Advanced:_ says how many kettles are left. It's usually quick, and now and then it isn't, which is why its limit has to come from real answer times.
- **Technologies:** any web service.

### Payments (service)

- **Purpose:**
  - _Beginner:_ the person at the till.
  - _Advanced:_ takes the money. It can finish after everybody has stopped waiting, so a timeout here means "don't know", and not "no".
- **Technologies:** a payment provider's API.

### Shop database (database)

- **Purpose:**
  - _Beginner:_ the big book with everybody's orders in it.
  - _Advanced:_ keeps the orders. It goes on with a query until it's done, unless it has a limit, or somebody cancels it.
- **Technologies:** PostgreSQL, or any SQL database.

## Glossary (all terms used above)

202 Accepted · 502 Bad Gateway · 504 Gateway Timeout · Connect timeout · Deadline · False timeout · Goodput · Idle timeout · Keep-alive · Load shedding · Percentile · Statement timeout · Time budget · Timeout · Unknown outcome

## Review

1. **Sources.** All 12 pages were downloaded. Points marked _(general)_: using two limits (step 2), looking again when a service changes (step 3), work that should finish anyway (step 6), and what to say to people (steps 7 and 8), and some details in the scenarios. _Recommended: keep them._

2. **Illustrative values:** the kettle, order 42, and the limits of 10, 8 and 6 seconds. All the timings were measured or simulated on this computer. The answer times in step 3 are made up, and the text says so. _Recommended._

3. **nginx, PostgreSQL and AWS weren't run.** What's said about them comes from their docs. The rest was tried out in Node.js 22 and Chromium 159. _Recommended._

4. **"The door that shut too soon" was hard to reproduce.** Node.js's own client politely leaves such connections alone, so the test used one that doesn't, as many proxies don't. The "60 of 3,000" is from the worst possible timing, and the text says so. _Recommended._

5. **Step 5 and "The door that shut too soon" give opposite advice,** because they're about two different waits. The scenario says so outright. _Recommended._

6. **Step 2 shows four short calls in one step,** so its badges change quickly. _Recommended._ Alternative: only silence and the whole trip.

7. **Dad's the Proxy, and the Baker's the Shop API in the scenario.** The pizza shop has more people in it than the steps need, but each description stands on its own. _Recommended._

8. **Step 7 shows only the good way.** The double payment is already shown in Retry and Exponential Backoff, and in Idempotency. _Recommended._

9. **Boundaries:** Request Cancellation has `AbortSignal`, and passing a deadline on; Retry and Exponential Backoff has trying again; Circuit Breaker has not asking at all; Idempotency has the ID in step 7; Network Resilience has slow networks. Fallback UI and Load Balancing will have the rest. _Recommended._

10. **Not covered** (one line at most, or not at all): limits for TLS and DNS, limits on receiving slow requests (`408`), hedged requests, limits in message queues, and limits that adjust themselves. _Recommended._
