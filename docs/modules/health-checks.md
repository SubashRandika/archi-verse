# Module script: Health Checks, "Are you okay?"

- **Status:** Script approved (2026-12-27, all ten review items) and built (2026-12-27), Phase 7.
- **Plan approved** 2026-12-27, with all eight decisions:
  - eight steps, and two scenarios: "The fastest shop" (from step 2) and "The polite goodbye" (from step 3);
  - the example: Kai buys a raincoat from a shop with two copies of its server. The analogy: a school trip, and a teacher who keeps asking, "Are you okay?";
  - a six-part scene, with no new shapes, and only two shops, because the wires of three would have to cross;
  - the Front door and the Caretaker are two parts: one leaves a shop out, the other one restarts it;
  - one-line pointers, not lessons, for Fault Tolerance, Redundancy, Circuit Breaker, Timeout Handling and Graceful Degradation, and only the basics of the future Load Balancing, Observability, Metrics and Containerization;
  - plain JavaScript for Node in the code examples, and one short Kubernetes configuration;
  - a fact check against five downloaded pages, and a tryout on this computer only;
  - search words: "heartbeat", "health endpoint" and "fail open", next to "liveness", "readiness" and "probes".
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **Node 22**, with small local servers and processes: `.playwright-mcp/hc-tryout/`. The numbers are from two complete runs. If they differed, both are given.
- **Fact check (2026-12-27)**, against pages saved in `.playwright-mcp/hc-facts/`:
  - _(Amazon Builders' Library)_: "Implementing health checks".
  - _(AWS docs)_: "Health checks for Application Load Balancer target groups".
  - _(Azure docs)_: "Health Endpoint Monitoring pattern".
  - _(Kubernetes docs)_: "Liveness, Readiness, and Startup Probes".
  - _(NGINX docs)_: "HTTP Health Checks".
- _(general)_ marks well-known practice without a saved source.

## Changes from the plan

- **Step 7 has a second half.** The plan only said that the check must go first. In the tryout, that alone didn't help. It helped together with a limit on how many may wait.
- **Step 8 shows only the real customers in the scene.** Checking from outside, and keeping details private, are in the Advanced text.

## Changes made while building

- **Captions** for the code examples, and the two scenarios' one-line descriptions in the menu, are new.
- **The nested lists** in steps 4 and 7 became sentences, because the panel has no lists inside lists.

---

## Learning objectives

After this module, the learner can:

1. Explain why somebody has to ask, because a broken server rarely says so.
2. Choose a question that shows whether a shop can really sell something.
3. Tell "restart me" from "don't send me anybody yet".
4. Choose how often to ask, how long to wait, and how many misses count.
5. Say what happens when every check asks the same database.
6. Decide what to do when everybody seems to be ill at once.
7. Keep checks working in a rush.
8. Combine asking with watching what happens to real customers.

## The running example

| Thing        | Value (illustrative)                                                                            |
| ------------ | ----------------------------------------------------------------------------------------------- |
| The shop     | Two copies of the same server. Kai looks at a raincoat, and buys it                             |
| The door     | A load balancer. It asks each shop, and leaves one out if it doesn't answer well                |
| Caretaker    | Restarts a shop that's stuck, like Kubernetes does                                              |
| In the story | A school trip. A teacher asks, "Are you okay?", and a helper wakes up whoever has fallen asleep |

## The scene

| Part       | Shape    | Label      | Role                                                 |
| ---------- | -------- | ---------- | ---------------------------------------------------- |
| Kai's page | mobile   | Kai's page | What Kai sees. Label below                           |
| Front door | gateway  | Front door | A load balancer: asks the shops, and hands out work  |
| Shop 1     | service  | Shop 1     | A copy of the shop's server. It's the one in trouble |
| Shop 2     | service  | Shop 2     | The same again. Label below                          |
| Caretaker  | identity | Caretaker  | Asks the shops as well, but restarts them            |
| Orders DB  | database | Orders DB  | Every order. Both shops need it for buying           |

**Wires:** Kai's page → Front door; Front door → Shop 1 and Shop 2; Caretaker → Shop 1 and Shop 2; Shop 1 and Shop 2 → Orders DB. No wires cross.

**Layout** (look-dev screenshots: `.playwright-mcp/hc/`, with every wire and a long badge on every part, in both themes and in Sinhala). The automatic label check passes in both languages.

**No engine change and no new shapes.** The Caretaker has the same shape as the Lookout in Fault Tolerance.

---

## Chapter 1: What to ask

### Step 1. Are you okay?

**Scene:** the Front door sends people to both shops in turn. Then Shop 1 gets stuck (amber, at Shop 1: “stuck…”). It doesn't tell anybody, so Kai is sent there all the same, and waits for nothing (red, at Kai's page: “no answer ✗”). From now on, the Front door asks both shops, again and again (at the Front door: “are you okay?”). Shop 2 answers (at Shop 2: “I’m okay ✓”). Shop 1 doesn't, twice in a row. So the Front door leaves it out (at the Front door: “a break for Shop 1”), and sends Kai to Shop 2 (at Kai's page: “bought ✓”).

#### Beginner

> The class is on a trip. Every few minutes, the teacher calls: "Is everybody okay?" "Yes!" "Yes!" "Yes!" And one child says nothing. Oh! That child is sitting on a stone, and can't go on. It's good that somebody asked, because the child didn't say anything.

> **Like in real life:** a sleepover. "Are you still awake?" No answer is an answer, too.

#### Advanced

> - **A health check is a small question** that a load balancer asks each server regularly, to find out where it can send people (Amazon Builders' Library).
> - **Why ask?** Broken servers often don't simply stop. They stay, and do harm, sometimes more than you'd expect from one server (Amazon Builders' Library).
> - **What it's worth:** one of two shops was stuck for 9 of 10 seconds. Without a check, 110 of 200 requests were answered. With a check each second, it was 184 _(tried out)_.
> - **It has its own address,** often `/health` (Azure docs). `200` means yes, and `503` means not now.
> - **The way back:** the load balancer goes on asking. Amazon's takes a server out after 2 misses in a row, and back in after 5 good answers, unless you change that (AWS docs).
> - **More about noticing** is in Fault Tolerance. Here, it's about the question, and what you do with the answer _(general)_.

> **Example:**
>
> ```text
> // in the shop
> if (req.url === "/health")
>   return res.end("ok");
>
> // at the front door, every second
> async function check(shop) {
>   const ok =
>     await ask(shop, "/health");
>   if (ok) shop.misses = 0;
>   else shop.misses++;
>
>   shop.open = shop.misses < 2;
> }
> ```

**Terms:** Health check · Health endpoint · Load balancer

### Step 2. A nod isn't enough

**Scene:** the disk of Shop 1 is broken, and it can't read its prices any more. The Front door asks, and Shop 1 nods (at Shop 1: “I’m okay ✓”). So Kai is sent there, to look at a raincoat, and gets an error (red, at Kai's page: “error page ✗”). That was the wrong question. The Front door thinks of a better one (at the Front door: “what’s a raincoat?”). Shop 2 knows (at Shop 2: “25 euros ✓”). Shop 1 doesn't (red, at Shop 1: “can’t read prices ✗”), and is left out. Now Kai gets an answer (at Kai's page: “25 euros ✓”).

#### Beginner

> "Are you okay?" asks the teacher. The child nods. But the child's always nodding, because there's music in those headphones! So the teacher asks something else: "Can you show me your lunchbox?" Now you can see who's really listening, and who's left the lunchbox on the bus.

> **Like in real life:** you try a torch in the shop. The click isn't enough. You want to see light.

#### Advanced

> - **A weak question gets a weak answer.** One of two shops couldn't read its prices. With a check that only says "I'm here", 100 of 200 requests worked. With one that reads a price, 180 did _(tried out)_.
> - **Three depths** (Amazon Builders' Library): is it there at all (liveness)? Does everything work that belongs to this server alone, such as its disk (local)? And can it reach the others (dependency)? The third one is tricky: see step 5.
> - **An open port says very little.** In Kubernetes, a TCP check passes even if the server closes the connection again right away (Kubernetes docs).
> - **It happened at Amazon.** A bug made some web servers send empty error pages. The check saw that the program was running and answering, but not that the answers were wrong (Amazon Builders' Library).
> - **Only read.** A check shouldn't change any real data, or start anything (Azure docs).
> - **And keep it small.** Checks that do a lot, very often, take away what the customers need (Azure docs).

> **Example:**
>
> ```text
> // weak: only says "I'm here"
> const nod = () => 200;
>
> // better: does a small piece of work
> async function health() {
>   try {
>     const p = await readPrice("coat");
>     return p > 0 ? 200 : 503;
>   } catch {
>     return 503;
>   }
> }
> ```

**Terms:** Liveness · Local health check · Dependency

### Step 3. Awake, or ready?

**Scene:** Shop 1 has just started, and it's reading its prices. Two are asking now. The Caretaker wants to know if it's awake (at the Caretaker: “are you awake?”), and the Front door wants to know if it's ready (at the Front door: “are you ready?”). Shop 1 answers both (amber, at Shop 1: “awake, not ready yet”). So nobody restarts it, and nobody sends it any customers. Kai goes to Shop 2 (at Kai's page: “bought ✓”). A little later, Shop 1 has read everything (at Shop 1: “ready ✓”). On another day, it's stuck, and doesn't answer at all (red, at Shop 1: “stuck ✗”). Now the Caretaker does something (at the Caretaker: “I’ll restart you!”), and Shop 1 starts again (at Shop 1: “ready ✓”).

#### Beginner

> In the morning, there are two questions. "Are you awake?" "Yes…" "Are your shoes on?" "No!" Then the child's awake, but can't go out yet. So we wait a bit. Nobody has to wake that child again! You only do that with somebody who's still snoring.

> **Like in real life:** the oven's on, but it isn't hot yet. Don't put the cake in. And don't buy a new oven, either.

#### Advanced

> - **Two questions, two reactions** (Kubernetes docs). Liveness: if not, the container is restarted. Readiness: if not, it gets no requests, but goes on running, and is asked again.
> - **A third one for the start.** Until the startup probe has passed once, the other two don't run (Kubernetes docs).
> - **Impatience is dangerous.** A shop needed 3 seconds to get ready, and was restarted after 2. In 15 seconds, it was restarted 6 times, and never got ready. With time to start, it took 3.3 seconds _(tried out)_.
> - **Too early isn't good, either.** Customers were sent to a new shop at once, and 20 or 21 of 120 got an error. When it said itself that it was ready, it was none _(tried out)_.
> - **Restart only if that helps,** for example if a program is stuck for good. Wrong liveness checks can make a failure spread (Kubernetes docs).
> - **A common pattern:** the same cheap address for both, but the restart needs more misses (Kubernetes docs). So the shop is left out first, and restarted only later.

> **Example:**
>
> ```text
> startupProbe:  # up to 5 minutes
>   httpGet: { path: /live, port: 80 }
>   periodSeconds: 10
>   failureThreshold: 30
>
> livenessProbe:  # no? restart
>   httpGet: { path: /live, port: 80 }
>   periodSeconds: 10
>
> readinessProbe: # no? no customers
>   httpGet: { path: /ready, port: 80 }
>   periodSeconds: 5
> ```

**Terms:** Liveness · Readiness · Startup probe

---

## Chapter 2: What to do with the answer

### Step 4. One sneeze isn't the flu

**Scene:** Shop 1 is tidying up its memory, and that takes a second (amber, at Shop 1: “a short pause…”). At that very moment, the Front door asks. It's strict (red, at the Front door: “one miss: out! ✗”). Now Shop 2 has to do everything (amber, at Shop 2: “all of them? Phew!”), and Shop 1 doesn't understand it (at Shop 1: “I only sneezed!”). So the Front door learns to count. The next pause comes (amber, at the Front door: “one miss… I’ll wait”), and Shop 1 is back in time (at Shop 1: “here I am ✓”). But one day, Shop 1 really stops (red, at Shop 1: “stopped ✗”). Then the Front door is sure (at the Front door: “three misses: out”), and Kai doesn't notice much (at Kai's page: “bought ✓”).

#### Beginner

> Achoo! "Are you ill? Then you have to go home!" No, no, it was only one sneeze. The teacher waits a bit. One sneeze is nothing. But achoo, achoo, achoo, and a hot forehead? Then somebody calls Mum.

> **Like in real life:** you don't cancel a picnic because of one cloud. If the whole sky's grey, you do.

#### Advanced

> - **Three numbers decide:** how often you ask, how long you wait for an answer, and how many misses in a row count (AWS docs).
> - **Strict or calm?** Asked every second, with half a second of patience _(tried out)_:
>   - out after 1 miss: a real stop was found in 0.5 to 1.5 seconds. But 6 or 7 of 10 shops were left out because of a pause of 1.2 seconds;
>   - out after 3 misses: no false alarm in 10, but a real stop took 2.5 to 3.5 seconds.
> - **Look at what's set.** Amazon's load balancer asks every 30 seconds, and 2 misses count (AWS docs). Kubernetes asks every 10 seconds, and 3 count (Kubernetes docs). NGINX Plus asks every 5 seconds, and 1 counts (NGINX docs).
> - **Work out the longest time:** interval times misses, plus the patience. With Amazon's settings, that's 65 seconds in which people can still be sent to a stopped shop _(general)_.
> - **Come back gently.** A shop that's just recovered is easily overwhelmed. So NGINX Plus can give it a little more work each second, which is called slow start (NGINX docs).

> **Example:**
>
> ```text
> // seconds until a stop is noticed
> const longest = (every, n, wait) =>
>   every * n + wait;
>
> longest(1, 1, 0.5); // 1.5  strict
> longest(1, 3, 0.5); // 3.5  calm
> longest(10, 3, 1);  // 31   Kubernetes
> longest(30, 2, 5);  // 65   Amazon
> ```

**Terms:** Interval · Timeout · Failure threshold · False alarm

### Step 5. The bus is late

**Scene:** the Orders DB stops (red, at the Orders DB: “stopped ✗”). Both shops are fine. But their health check asks the database as well, so both say no (red, at Shop 1: “no Orders DB ✗”; at Shop 2: “no Orders DB ✗”). The Caretaker means well (at the Caretaker: “I’ll restart you!”), and restarts both, which doesn't help at all. Kai only wanted to look at a raincoat (red, at Kai's page: “shop closed ✗”). So the shops answer only for themselves from now on (at Shop 1: “I’m okay ✓”; at Shop 2: “I’m okay ✓”). The Orders DB is still gone. But Kai can look around (at Kai's page: “25 euros, buy later ✓”).

#### Beginner

> The bus is late. "Is everybody okay?" "No! No! No!" shout all the children. So should they all go home, and come back again? That won't make the bus any faster! The children are fine. So the teacher says: "We're waiting for the bus. Who'd like to play until then?"

> **Like in real life:** the power's out in the whole street. A new lamp won't help.

#### Advanced

> - **If everybody asks the same database, everybody fails together.** The database was gone for 5 of 10 seconds. With a check that asks it, and a door that closes, 109 of 200 people could look at a raincoat. Without that question, all 200 could _(tried out)_.
> - **Restarting makes it worse.** There were 4 restarts, and only 107 could look _(tried out)_. A restart doesn't repair a shared database, so liveness shouldn't ask about others (Azure docs).
> - **Nobody could buy in those seconds,** whatever the check did. That's what a database outage means, and no check changes it _(tried out)_.
> - **For readiness, the advice differs.** Kubernetes and Azure say that it may ask for what the shop can't work without. Amazon keeps its fast checks to what belongs to the server, and leaves deeper questions to a system that sees everybody (all three in their docs).
> - **A rule of thumb:** would another copy do better? If yes, leave this one out. If not, tell people _(general)_.
> - **Don't make "sometimes" into "always".** A shop needs the database for buying, not for looking. A check that asks for it makes it necessary for everything (Amazon Builders' Library).

> **Example:**
>
> ```text
> // for the Caretaker: is it stuck?
> const live = () => 200;
>
> // for the Front door: only about me
> const ready = () =>
>   pricesRead ? 200 : 503;
>
> // for Mia: everything, and an alarm
> const report = async () => ({
>   prices: pricesRead,
>   ordersDb: await reach("orders-db"),
> });
> ```

**Terms:** Dependency · Deep check · Cascading failure

### Step 6. Is everybody ill?

**Scene:** Mia changes the question, and makes a typing mistake (at the Front door: “what’s a raincot?”). Neither shop has ever heard of that (red, at Shop 1: “I don’t know that ✗”; at Shop 2: “I don’t know that ✗”). So the Front door leaves out both, and nobody's left (red, at the Front door: “nobody left: closed ✗”). Kai can't get in (red, at Kai's page: “shop closed ✗”), and both shops are bored. The next time, the Front door thinks first (amber, at the Front door: “all ill? I doubt that”). It sends Kai to Shop 1 anyway, and that works (at Kai's page: “bought ✓”). And it calls Mia, to have a look at the question (amber, at the Front door: “Mia, please look!”).

#### Beginner

> The teacher takes everybody's temperature. 45 degrees! 45 degrees! 45 degrees! Goodness, does everybody have to go to hospital? But the children are hopping around and laughing. So the teacher has a look at the thermometer. It's broken!

> **Like in real life:** the kitchen scales say that an apple weighs three kilos. You don't doubt the apple.

#### Advanced

> - **If one fails, it's the server. If all fail at once, it's probably something else:** the question, the network, or something that they share _(general)_.
> - **Fail open:** if no server is healthy, Amazon's load balancer sends requests to all of them (AWS docs). Azure's App Service doesn't leave out all of them, either (Azure docs).
> - **What it's worth:** the database outage from step 5, with the same strict check, but a door that stays open. Now all 200 people could look at a raincoat, instead of 109 _(tried out)_.
> - **It's a safety net, not a plan.** If the database only fails now and then, shops go in and out all the time, and never all at once. Then nothing opens (Amazon Builders' Library).
> - **Limit the machine.** Automatic restarts need a limit. If it's reached, they should stop, and call a person (Amazon Builders' Library).
> - **Not everywhere.** If you can't check whether somebody may come in, the door stays shut. That's called fail closed _(general)_.

> **Example:**
>
> ```text
> function whoGetsWork(shops) {
>   const well =
>     shops.filter((s) => s.ok);
>   if (well.length > 0) return well;
>
>   callMia("Are all of them ill?");
>   return shops; // better than nobody
> }
> ```

**Terms:** Fail open · Fail closed · False alarm

---

## Chapter 3: Checks you can trust

### Step 7. Too busy to answer

**Scene:** there's a sale (amber, at the Front door: “everybody at once!”). Both shops have a long line. The Front door asks Shop 1 if it's okay, and the question has to wait in line, too (amber, at Shop 1: “40 before you…”). It takes too long, so Shop 1 is left out, in the middle of the rush (red, at the Front door: “no answer: out ✗”). Now all of them go to Shop 2 (red, at Shop 2: “80 in line ✗”), and Kai waits and waits (red, at Kai's page: “still waiting… ✗”). At the next sale, two things are different. The question goes first (at Shop 1: “I’m okay, just busy ✓”), and each shop lets only 20 people wait (at Shop 2: “20 in line, no more ✓”). Nobody's left out, and Kai gets a raincoat (at Kai's page: “bought ✓”).

#### Beginner

> One child is carrying five bags. "Are you okay?" Puff, puff… no answer. "Then sit down!" says the teacher. And now the next child has to carry ten bags. Oh dear! It's better if you always answer first: "I'm fine, only busy!" And nobody has to carry more than three.

> **Like in real life:** a cashier with a long line. If you stand at the very back to ask how it's going, you'll have to wait for the answer.

#### Advanced

> - **A busy server isn't a broken one.** But it answers the check too late, and is left out, just when you need everybody. The others get more, and are next. It's a downward spiral (Amazon Builders' Library).
> - **So the check goes first.** Always let it in, and keep a few workers free for it (Amazon Builders' Library).
> - **That alone isn't enough.** 130 requests a second, for two shops that manage 100 _(tried out)_:
>   - the check waits in line: 318 of 520 were answered within a second, and shops were left out 3 times;
>   - the check goes first: nobody was left out, but only 292 or 296 were answered, because the lines got too long;
>   - the check goes first, and at most 20 wait: 411.
> - **Saying no quickly is part of it.** The others got a `503` at once, and could try again later. See Graceful Degradation _(general)_.
> - **Never restart because of a rush.** Kubernetes warns about that: fewer servers, more work for the rest (Kubernetes docs).
> - **Answer from memory.** Do bigger checks in the background, and remember the result (Amazon Builders' Library). But remember when it was, too. An old yes isn't a yes.

> **Example:**
>
> ```text
> let inLine = 0;
>
> async function handle(req, res) {
>   if (req.url === "/live")
>     return res.end("ok"); // first
>
>   if (inLine >= 20) {
>     res.statusCode = 503;
>     return res.end("try again later");
>   }
>   inLine++;
>   try {
>     await sell(req, res);
>   } finally {
>     inLine--;
>   }
> }
> ```

**Terms:** Overload · Load shedding · Cascading failure

### Step 8. Look at real customers

**Scene:** the Front door asks, and both shops give good answers (at the Front door: “both okay ✓”). But Shop 1 has an old password for the Orders DB. It can show prices, but it can't save any orders. Kai wants to buy, and gets an error (red, at Kai's page: “error page ✗”). And so does the next one, and the next. No check asks about that! But the Front door watches, too (amber, at the Front door: “3 errors at Shop 1!”). It gives Shop 1 a break, without waiting for the next check (amber, at Shop 1: “having a break…”). Kai tries again, and gets to Shop 2 (at Kai's page: “bought ✓”).

#### Beginner

> "Are you okay?" "Yes!" says the child. But the teacher has eyes, too. That child is limping! So there's a stone in that shoe. Asking is good. Asking and looking is better.

> **Like in real life:** it says "complete" on the box with the jigsaw puzzle. You only know that when the last piece is in.

#### Advanced

> - **Active checks ask. Passive checks watch** what happens to real requests. NGINX does that by itself: after one failed attempt, a server gets a break of 10 seconds (NGINX docs).
> - **What it's worth:** a shop broke, and was asked every 5 seconds. 189 or 191 of 280 requests worked. With a break after 3 errors in a row, 277 did _(tried out)_.
> - **You need both.** Watching costs a few people an error, and shows nothing at night, when nobody comes. Asking is free for them, but only finds what you ask for _(general)_.
> - **Compare them with each other.** Is one shop slower than the others, or strangely fast? Then have a look at it, even if it says yes (Amazon Builders' Library).
> - **Ask from outside, too,** from where your customers are. Then you'll also notice a wrong address, or a certificate that's run out (Azure docs).
> - **Don't tell strangers too much.** In public, "yes" or "no" is enough. Details such as versions and names are only for people who are logged in (Azure docs).
> - **Circuit Breaker** is the same idea, on the caller's side _(general)_.

> **Example:**
>
> ```text
> // after each real request
> function watch(shop, worked) {
>   if (worked) shop.errors = 0;
>   else shop.errors++;
>
>   if (shop.errors < 3) return;
>   shop.open = false;
>   setTimeout(() => {
>     shop.errors = 0;
>     shop.open = true; // another try
>   }, 10_000);
> }
> ```

**Terms:** Active health check · Passive health check · Anomaly detection

---

## Scenarios

### The fastest shop (branches from step 2)

This scenario has two steps.

1. **Errors are quick.**
   - _Scene:_ the Front door is clever, and sends people to the shop with the least to do (at the Front door: “who has the least?”). Shop 2 is working (at Shop 2: “one moment, please”). Shop 1 is broken, and is done at once each time (red, at Shop 1: “error! Next! Error! ✗”). So it's always free, and gets nearly everybody (amber, at the Front door: “Shop 1 is so quick!”). Kai's one of them (red, at Kai's page: “error page ✗”).
   - _Beginner:_ The children are looking for ten different leaves. "Done!" calls one after a second. Great, then you can have the next basket! "Done!" And the next! Goodness, that's quick. Then the teacher looks into the baskets. They're all empty.
   - _Advanced:_ **A broken server is often a fast one,** because an error is less work than an answer. If the load balancer prefers whoever has the fewest open requests, the broken one attracts them all, like a black hole (Amazon Builders' Library). **Measured with four shops, one of them broken:** in turn, it got 125 of 500 requests. By fewest open requests, it got 288 or 289 _(tried out)_. **It happened at Amazon,** with the empty error pages from step 2 (Amazon Builders' Library).
   - _Example:_

     ```text
     const leastBusy = (shops) =>
       shops.reduce((a, b) =>
         b.open < a.open ? b : a);

     // 50 ms for an answer: 4 are open
     // 1 ms for an error: none is open
     leastBusy([
       { name: "well", open: 4 },
       { name: "broken", open: 0 },
     ]).name; // broken
     ```

   - _Everyday example:_ the shortest line at the ice cream stand. Everybody runs there. Then you find out why it's so short: the ice cream's all gone.
   - _Terms:_ Least requests · Black hole

2. **Quick isn't the same as well.**
   - _Scene:_ first, Shop 1 slows down its errors, so that they take as long as an answer (amber, at Shop 1: “error… slowly…”). Now it only gets its share. But the Front door can do more than that, and asks a real question (at the Front door: “what’s a raincoat?”). Shop 1 doesn't know (red, at Shop 1: “can’t read prices ✗”), and is left out. Kai gets to Shop 2 (at Kai's page: “bought ✓”).
   - _Beginner:_ Now the teacher looks into the basket before handing out the next one. No leaves? Then no new basket. "Come here, let's look together at what's wrong."
   - _Advanced:_ **Slow errors take away the attraction.** Amazon sometimes delays them until they take as long as a normal answer (Amazon Builders' Library). Here, that brought the broken shop back from 288 or 289 requests to 125, its normal share _(tried out)_. **But its share still fails.** Only a check that does a small piece of work takes it out: see step 2. **Notice when a shop is too fast.** Alarms usually only ring for slow _(general)_.
   - _Example:_

     ```text
     const usual = 50; // ms for an answer

     async function fail(res, started) {
       const took = Date.now() - started;
       await wait(usual - took);
       res.statusCode = 500;
       res.end("error");
     }
     ```

   - _Everyday example:_ who hands in the maths test after a minute? A genius, or somebody who hasn't turned the page over. So you look inside.
   - _Terms:_ Black hole · Anomaly detection

### The polite goodbye (branches from step 3)

This scenario has two steps.

1. **Just switched off.**
   - _Scene:_ Shop 1 gets a new version today. Kai's order is just being worked on there (at Shop 1: “Kai’s order…”). Then somebody simply switches it off (red, at Shop 1: “switched off ✗”). The order is lost (red, at Kai's page: “no answer ✗”). And because the Front door hasn't asked again yet, it sends the next ones there, too (amber, at the Front door: “Shop 1? Hello?”).
   - _Beginner:_ One child is holding the rope for the others who are climbing up. Then somebody calls: "Come, we're going home!" And the child lets go. Oops! Everybody's sitting on their bottoms.
   - _Advanced:_ **Most stops are on purpose.** Every update stops each copy once _(general)_. **Two things go wrong:** requests that it's working on are cut off, and until the next check, new ones are still sent there _(general)_. **Measured:** both shops were replaced, one after the other. With simply switching off, 10 of 320 requests were lost in one run, and 34 in the other _(tried out)_.
   - _Example:_

     ```text
     10:00:00.0  Kai's order arrives
     10:00:00.1  switched off    (lost!)
     10:00:00.2  the next one    (lost!)
     10:00:01.0  the door asks: no answer
                 now it knows
     ```

   - _Everyday example:_ somebody pulls the tablecloth away while you're still eating.
   - _Terms:_ Deployment · Connection draining

2. **First close the door.**
   - _Scene:_ this time, Shop 1 says early on that it's leaving (amber, at Shop 1: “no new ones, please”). It isn't stuck, and it goes on working. The Front door asks, and understands (at the Front door: “then to Shop 2”). Shop 1 finishes Kai's order in peace (at Kai's page: “bought ✓”). Only then does it stop (at Shop 1: “all done, bye!”). A little later, the new version is there (at Shop 1: “new, and ready ✓”).
   - _Beginner:_ "I have to go soon!" says the child with the rope. So nobody new starts climbing. The last ones come up. "Everybody there? Bye then!" And nobody falls down.
   - _Advanced:_ **The right order:** say that you're not ready, go on working until the door has noticed, finish what you've started, and only then stop _(general)_. This way, none of 320 requests was lost _(tried out)_. **Kubernetes does the first part itself.** If a pod is deleted, it's marked as not ready, and gets no more normal requests (Kubernetes docs). **But it doesn't wait forever.** Unless you change it, it has 30 seconds to stop, and then it's forced to (Kubernetes docs). **For load balancers,** this is called draining (AWS docs).
   - _Example:_

     ```text
     process.on("SIGTERM", async () => {
       ready = false;    // 1. say so
       await wait(5000); // 2. door asks
       server.close(() => // 3. finish
         process.exit(0)); // 4. goodbye
     });
     ```

   - _Everyday example:_ the swimming pool. "We're closing soon!" Nobody new gets in, but you may finish your length.
   - _Terms:_ Graceful shutdown · Connection draining · Readiness

---

## Components

### Kai's page (mobile)

- **Purpose:**
  - _Beginner:_ wants a raincoat. If the asking works well, Kai doesn't notice any of it.
  - _Advanced:_ the shop's page in the browser. What happens here is what counts in the end, whatever the checks say.
- **Technologies:** HTML, CSS and JavaScript.

### Front door (gateway)

- **Purpose:**
  - _Beginner:_ the teacher. Asks everybody, and looks as well.
  - _Advanced:_ sends requests only to shops that are ready. It asks regularly, watches real requests, and stays open if all of them seem ill.
- **Technologies:** NGINX; HAProxy; a cloud load balancer.

### Shop 1 (service)

- **Purpose:**
  - _Beginner:_ a child on the trip. In this story, always the one with the stone in the shoe.
  - _Advanced:_ one copy of the shop's server. It answers whether it's alive and whether it's ready, and speaks only for itself.
- **Technologies:** Node.js; containers.

### Shop 2 (service)

- **Purpose:**
  - _Beginner:_ the other child, who has to carry more if the first one sits down.
  - _Advanced:_ the same program. It takes over the work when Shop 1 is left out, so every false alarm costs it something.
- **Technologies:** Node.js; containers.

### Caretaker (identity)

- **Purpose:**
  - _Beginner:_ the helper, who wakes up whoever has fallen asleep. But not somebody who's only tying their shoes!
  - _Advanced:_ asks each shop if it's alive, and restarts it if it isn't. In Kubernetes, that's the kubelet's job.
- **Technologies:** Kubernetes; systemd; a cloud's auto-scaling group.

### Orders DB (database)

- **Purpose:**
  - _Beginner:_ the bus that everybody is waiting for. If it's late, that isn't the children's fault.
  - _Advanced:_ something that both shops share. If their checks ask for it, both fail together.
- **Technologies:** PostgreSQL; MySQL; a managed cloud database.

## Glossary (all terms used above)

Health check · Health endpoint · Load balancer · Liveness · Local health check · Dependency · Readiness · Startup probe · Interval · Timeout · Failure threshold · False alarm · Deep check · Cascading failure · Fail open · Fail closed · Overload · Load shedding · Active health check · Passive health check · Anomaly detection · Least requests · Black hole · Deployment · Connection draining · Graceful shutdown

## Measured (Node 22, 2026-12-27)

| What                                                                     | What happened, in run 1 and run 2                        |
| ------------------------------------------------------------------------ | -------------------------------------------------------- |
| One of two shops stuck for 9 of 10 s, no check                           | 110 of 200 answered, both times                          |
| The same, asked every second, out after 2 misses                         | 184 of 200, both times                                   |
| One of two shops can't read prices, the check says "I'm here"            | 100 of 200, both times                                   |
| The same, the check reads a price                                        | 180 of 200, both times                                   |
| A new shop gets customers at once, but needs 3 s                         | 100 and 99 of 120                                        |
| Only when it says that it's ready                                        | 120 of 120, both times                                   |
| Restarted after 2 misses, but needs 3 s                                  | 6 restarts in 15 s, never ready, both times              |
| First given time to start                                                | Ready after 3.3 s, both times                            |
| A pause of 1.2 s, out after 1 miss (10 shops)                            | 6 and 7 false alarms; a real stop found in 0.5 to 1.5 s  |
| The same, out after 3 misses                                             | No false alarm; a real stop found in 2.5 to 3.5 s        |
| The database is gone for 5 of 10 s, the check doesn't ask it             | 200 of 200 looked, 100 of 200 bought                     |
| The check asks it, and the door closes                                   | 109 of 200 looked; 93 and 92 bought                      |
| The check asks it, and the door stays open                               | 200 of 200 looked, 100 of 200 bought                     |
| The check asks it, and the shop is restarted                             | 107 of 200 looked; 98 and 96 bought; 4 restarts          |
| 130 a second for two shops that manage 100, the check waits in line      | 318 of 520 within a second, left out 3 times, both times |
| The check goes first                                                     | 296 and 292 of 520; nobody left out                      |
| The check goes first, and at most 20 wait                                | 411 of 520, both times; nobody left out                  |
| A shop breaks after 1 of 14 s, asked every 5 s                           | 189 and 191 of 280                                       |
| The same, and a break after 3 errors in a row                            | 277 of 280, both times                                   |
| Four shops, one broken: requests to the broken one, in turn / least busy | 125 of 500 / 288 and 289 of 500                          |
| Least busy, with errors as slow as answers                               | 125 of 500, both times                                   |
| Both shops replaced, one after the other, by switching off               | 34 and 10 of 320 lost                                    |
| The same with "not ready", finish, stop                                  | None lost, both times                                    |

**How it was measured:** each shop is a process of its own, and the front door is a small program. "Stuck" means that a shop accepts requests, and never answers. A request gets a second. A check gets half a second, or a bit less. The database only says "ok", and "gone" means that its process is stopped. In the rush, a shop does five things at a time, and takes 100 ms for each.

## Review

1. **Sources.** The five pages that you approved were downloaded and read. Every claim has a source, was tried out here, or is marked _(general)_. _Recommended: keep it._

2. **Step 5 doesn't give one rule for everybody,** because the sources differ on whether a readiness check should ask the database. The text says so, and gives a rule of thumb, marked _(general)_. _Recommended._ Alternative: only follow Amazon, and never ask it.

3. **Step 7 says something uncomfortable:** letting the check go first didn't help by itself here. A line that's too long is the bigger problem. _Recommended,_ because it's what was measured, twice.

4. **The Kubernetes example wasn't run,** because it isn't installed here. The fields and defaults are from its documentation. _Recommended._

5. **The Caretaker restarts both shops in step 5, on screen.** It's the wrong thing to do, and the scene shows that it doesn't help. _Recommended._

6. **Step 6 uses a typing mistake,** so that it's clear that the shops are fine. The number in the text comes from the database outage in step 5, and the text says so. _Recommended._ Alternative: use the outage in the scene as well.

7. **Amazon's story about the empty error pages** appears twice, in step 2 and in "The fastest shop". It fits both, and the second time is one sentence. The person who told it isn't named. _Recommended._

8. **The school trip tells the whole story,** with a teacher who asks, and a helper who wakes people up. The children never have names. _Recommended._

9. **Boundaries:** Fault Tolerance has noticing in general, and starting again; Redundancy has the spares; Circuit Breaker has the caller's side; Timeout Handling has how long to wait; Graceful Degradation has what to do in a rush. Load Balancing, Observability, Metrics and Containerization will come later. _Recommended._

10. **Not covered** (one line at most, or not at all): gRPC health checks, how servers in a group watch each other (heartbeats and gossip), health checks for programs that take work from a queue, checking the version of a server, and how to set up alarms for people. _Recommended._
