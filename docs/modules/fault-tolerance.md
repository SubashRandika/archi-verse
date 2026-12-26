# Module script: Fault Tolerance, a hole in the ship

- **Status:** Script approved (2026-12-26, all ten review items) and built (2026-12-26), Phase 7.
- **Plan approved** 2026-12-26, with all eight decisions:
  - eight steps, and two scenarios: "Two captains" (from step 5) and "The poison order" (from step 6);
  - the example: Kai buys a kettle, from a shop that runs two copies of its server. The analogy: a ship at sea;
  - a seven-part scene, with no new shapes;
  - one-line pointers, not lessons, for Retry, Circuit Breaker, Timeout Handling, Fallback UI, Error Boundaries, Graceful Degradation and Idempotency, and only the basics of the future Redundancy, Health Checks, Availability and Reliability, and Disaster Recovery;
  - plain JavaScript for Node in the code examples;
  - a fact check against downloaded pages, and a tryout on this computer only;
  - search words: "bulkhead", "single point of failure" and "chaos engineering".
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **Node 22**, with small local servers and processes: `.playwright-mcp/ft-tryout/`. It isn't a real data centre.
- **Fact check (2026-12-26)**, against pages saved in `.playwright-mcp/ft-facts/` and `gd-facts/`:
  - _(Azure docs)_: Azure Architecture Center, "Bulkhead pattern".
  - _(Amazon Builders' Library)_: "Minimizing correlated failures in distributed systems".
  - _(Principles of Chaos)_: "Principles of Chaos Engineering", March 2019.
  - _(Erlang docs)_: "Supervisor Behaviour".
  - _(Kubernetes docs)_: "Pod Lifecycle".
  - _(Wikipedia)_: "Fault tolerance".
  - _(Google SRE)_: the book _Site Reliability Engineering_, the chapter "Addressing Cascading Failures".
- _(general)_ marks well-known practice without a saved source.

## Changes from the plan

- **Step 1's fault is a comma in a price.** The plan didn't name one.
- **Steps 1 and 2 have one shop only.** Shop 2 is dimmed until step 3, where it opens.
- **Only Shop 1 has a wire to Reviews.** Shop 2 asks Reviews as well, but that wire would cross two others.

## Changes made while building

- **Step 3:** "more than half busy" replaces "half busy or more". At exactly half, one copy could still carry the load of two.
- **Captions** for the code examples, and the two scenarios' one-line descriptions in the menu, are new.

---

## Learning objectives

After this module, the learner can:

1. Tell a fault, an error and a failure apart, and say where the chain can be cut.
2. Find the single points of failure in a system.
3. Say when a second copy helps, and when it doesn't.
4. Keep one slow service from using up everything.
5. Name three ways to go wrong, and say why a wrong answer is the hardest to notice.
6. Restart a broken part, with growing pauses and a limit.
7. Save progress so that another copy can carry on.
8. Plan a small, safe experiment that breaks something on purpose.

## The running example

| Thing        | Value (illustrative)                                                                                          |
| ------------ | ------------------------------------------------------------------------------------------------------------- |
| The shop     | Two copies of the same server, one database, and a separate service for reviews                               |
| The order    | A kettle for 30 euros. Three steps: pay, pack and send                                                        |
| Mia          | Works at the shop, and is called when the machines can't help themselves                                      |
| In the story | A ship at sea. Things break out there, and nobody can stop and get off. So the ship is built to go on sailing |

## The scene

| Part       | Shape    | Label      | Role                                                             |
| ---------- | -------- | ---------- | ---------------------------------------------------------------- |
| Kai's page | mobile   | Kai's page | What Kai sees. Label below                                       |
| Front door | gateway  | Front door | A load balancer: hands each request to one of the shops          |
| Shop 1     | service  | Shop 1     | A copy of the shop's server                                      |
| Shop 2     | service  | Shop 2     | The same again, from step 3. Label below                         |
| Lookout    | identity | Lookout    | Watches the two shops, and starts them again. Label at the right |
| Reviews    | service  | Reviews    | The stars. Nice to have                                          |
| Orders DB  | database | Orders DB  | Every order, and how far it is. Both shops use it. Label below   |

**Wires:** Kai's page → Front door; Front door → Shop 1, Shop 2 and Lookout; Lookout → Shop 1 and Shop 2; Shop 1 → Reviews and Orders DB; Shop 2 → Orders DB. No wires cross.

**Layout** (look-dev screenshots: `.playwright-mcp/ft/`, with every wire and a long badge on every part, in both themes and in Sinhala). The smallest gap to the edge is 27 px.

**No engine change and no new shapes.**

---

## Chapter 1: Something always breaks

### Step 1. One small hole

**Scene:** somebody has typed a comma into a price (amber, at Shop 1: “price: 30,00”). Nobody notices. Then Kai wants two kettles, and Shop 1 works out the total (amber, at Shop 1: “2 × price = NaN”). It sends that to Kai (red, at Kai's page: “total: NaN ✗”). The next time, Shop 1 looks at the price before it uses it (at Shop 1: “comma? that means 30”), and Kai never hears about it (at Kai's page: “total: 60 ✓”).

#### Beginner

> A ship has a tiny hole. That's not so bad yet. Then water comes in. Hmm! And if nobody does anything, the ship sinks. Oh no! But you can stop it at any time: close the hole, or pump out the water.

> **Like in real life:** an open shoelace. It's only a problem if you step on it, and only then do you fall.

#### Advanced

> - **Fault, error, failure.** The fault is the cause: a comma. The error is something wrong inside: `NaN`. The failure is what people see: a wrong total. Each one can lead to the next, but it doesn't have to _(general)_.
> - **Fault tolerance** cuts that chain. There's a fault, and the system still does its job.
> - **How strict is the word?** Strictly, nobody notices anything at all. If people get a bit less for a while, it's called resilience or graceful degradation (Wikipedia). In everyday work, the words get mixed _(general)_.
> - **`NaN` is good at hiding.** It doesn't stop the program, and everything worked out from it is `NaN` as well _(tried out)_. Check what comes in, at the door.
> - **You can't prevent every fault.** Disks wear out, cables get cut, and people make mistakes. So plan for the day after, too _(general)_.

> **Example:**
>
> ```text
> // the fault: a comma, not a point
> const text = "30,00";
>
> // the error: NaN, and no alarm
> const price = Number(text);
>
> // cut the chain before Kai sees it
> const safe = Number.isFinite(price)
>   ? price
>   : Number(text.replace(",", "."));
> ```

**Terms:** Fault · Error · Failure · Fault tolerance

### Step 2. Which hole sinks the ship?

**Scene:** Mia goes from part to part and asks each the same question: what if you stop? Reviews isn't worried (at Reviews: “without me: fine”). But there's only one Shop 1 (amber, at Shop 1: “without me: no shop”), one Orders DB (amber, at the Orders DB: “without me: no orders”) and one Front door (amber, at the Front door: “without me: no way in”). Then Shop 1 really stops (red, at Shop 1: “stopped ✗”), and everything stops with it (red, at Kai's page: “error page ✗”).

#### Beginner

> The captain walks around the ship. "What if the flag falls down?" Then we sail without a flag. "What if the engine breaks?" Then we don't sail at all! So the captain writes it down: engine, only one. Look after it!

> **Like in real life:** there's only one key to the front door, and it's in somebody's pocket in another town.

#### Advanced

> - **A single point of failure** is a part that takes everything down with it when it stops.
> - **Ask about each part:** what happens if it stops? And if it's slow? And if its answer is wrong _(general)_?
> - **The helpers count, too.** A load balancer in front of ten servers is one part again. Amazon used to put two in a pair, and DNS moved everybody to the second one if the first failed (Amazon Builders' Library).
> - **Look further than the servers:** a certificate that runs out, one supplier, one cable, or one person who knows the password _(general)_.
> - **You don't have to double everything.** A second copy costs money and work. Start where a stop hurts most, and where it's likely _(general)_.

> **Example:**
>
> ```text
> if it stops…  then            how many
> Reviews       no stars        1, fine
> Shop          no shop         1 (!)
> Front door    no way in       1 (!)
> Orders DB     no orders       1 (!)
> Mia           nobody to call  1 (!)
> ```

**Terms:** Single point of failure · Load balancer

### Step 3. Two of everything?

**Scene:** a second copy opens (at Shop 2: “open, too ✓”). Shop 1 stops (red, at Shop 1: “stopped ✗”), the Front door goes to the other one (at the Front door: “then I’ll ask Shop 2”), and Kai gets the kettle (at Kai's page: “ordered ✓”). So everybody feels safe. Shop 1 comes back. Then the Orders DB stops (red, at the Orders DB: “stopped ✗”). Both shops need it (red, at Shop 1: “can’t sell ✗”; at Shop 2: “can’t sell ✗”), and two copies are no better than one (red, at Kai's page: “error page ✗”).

#### Beginner

> The ship gets a second engine. If one breaks, the other one goes on. Clever! But both drink from the same tank. And one day, the tank's empty. Now both engines are quiet.

> **Like in real life:** you have two torches, and both use the same kind of battery. There are none left in the drawer.

#### Advanced

> - **By chance, two rarely fail together.** If each server has a bad day once in 10,000 days, both have one on the same day only once in 100 million (Amazon Builders' Library).
> - **That's only true if they have nothing in common.** One cause that stops both is a correlated failure: the same power, the same network, or the same DNS (Amazon Builders' Library).
> - **The same program is something in common, too.** A bug that stops one copy can stop all of them (Amazon Builders' Library). See the scenario "The poison order".
> - **So are the people.** Don't change all copies at the same time. Then a mistake hits only some of them (Amazon Builders' Library).
> - **A second copy must be able to do it all alone.** If both are always more than half busy, one can't carry the load of two _(general)_. Redundancy will show the kinds of spares, for databases as well.

> **Example:**
>
> ```text
> a day without the shop, one in…
>
> one copy                      10,000
> two copies               100,000,000
> two copies, and one
>   database that fails
>   as often as a copy          10,000
> ```

**Terms:** Redundancy · Failover · Correlated failure

---

## Chapter 2: Keep it small

### Step 4. Walls inside the ship

**Scene:** Reviews doesn't answer today (amber, at Reviews: “no answer…”). Shop 1 can talk on ten lines at a time, and every page asks for the stars. Soon, all ten are waiting for Reviews (red, at Shop 1: “10 of 10 lines busy ✗”). Kai doesn't need any stars, only a kettle, but there's no line left to the Orders DB (red, at Kai's page: “can’t buy ✗”). Then Shop 1 gets a wall (at Shop 1: “3 lines for Reviews”). Three are stuck, and seven are free. Kai's page has no stars, but it has a Buy button that works (at Kai's page: “no stars, but bought ✓”).

#### Beginner

> Inside, a big ship has walls with thick doors. If there's a hole, only one room gets wet. The doors shut, and the water stays there. The other rooms are dry, and the ship swims on.

> **Like in real life:** a lunchbox with little boxes inside. If the yoghurt leaks, the biscuits stay crunchy.

#### Advanced

> - **A bulkhead** is one of those walls in a ship. In software, each service gets its own share of the connections, so a slow one can use up only its own (Azure docs).
> - **What it did here:** with ten lines for everything, 2 of 30 purchases worked. With at most three for Reviews, all 30 did, and most pages came without stars _(tried out)_.
> - **When it's full, say so at once.** Don't let people queue up for a line. Leave the stars out: see Fallback UI.
> - **It goes together with its neighbours.** Timeout Handling frees a line that's stuck. Circuit Breaker stops asking. But a wall helps from the first second, before anybody has noticed anything _(general)_.
> - **Walls can be bigger, too:** separate processes, containers or servers for each group of customers (Azure docs). The price is that free places on one side don't help the other side (Azure docs).

> **Example:**
>
> ```text
> let busy = 0; // calls to Reviews now
>
> async function getReviews() {
>   if (busy >= 3) return []; // full
>
>   busy++;
>   try {
>     return await askReviews();
>   } finally {
>     busy--;
>   }
> }
> ```

**Terms:** Bulkhead · Connection pool

### Step 5. The lookout

**Scene:** the Lookout calls the shops every few seconds. Shop 1 crashes (red, at Shop 1: “crashed ✗”), and that's easy to see (at the Lookout: “I saw that ✓”). The next day, Shop 1 is there, but it says nothing (amber, at Shop 1: “stuck…”). The Lookout has to guess (amber, at the Lookout: “3 calls, no answer”). And on the third day, both answer quickly, but not the same (at Shop 1: “kettle: 3 euros”; at Shop 2: “kettle: 30 euros”). Everything looks fine to the Lookout (at the Lookout: “both answer ✓”). But which one is right (amber, at the Front door: “3 or 30?”)?

#### Beginner

> Up on the mast sits the lookout. A loud bang? Easy, everybody heard that! No sound from the kitchen? Hmm, is the cook asleep? But what if two clocks show different times? You can't tell which one is right. With three clocks, you can: two of them will agree.

> **Like in real life:** a friend who shouts is easy to find in the woods. A friend who's quiet is harder. And a friend who points the wrong way is the hardest.

#### Advanced

> - **Three ways to go wrong:** stopping, being silent or late, and answering wrongly. Each is harder to notice than the one before _(general)_.
> - **Ask regularly, and don't panic.** A load balancer typically sends a small request to each server, and leaves a server out after several missing answers in a row (Amazon Builders' Library).
> - **How often?** With a check each second, 93 of 100 orders got through when a copy stopped. Without any check, it was 70 _(tried out)_. Asking more often notices sooner, but takes a short pause for a stop more easily.
> - **Silent can mean dead or only slow.** From outside, nobody can tell for sure _(general)_. See the scenario "Two captains".
> - **Two copies can only tell that something's wrong.** With three, the majority wins, and one wrong answer is outvoted (Wikipedia). Few shops go that far. Most check whether an answer makes sense _(general)_.
> - **Health Checks** will show what a good question is.

> **Example:**
>
> ```text
> function vote(answers) {
>   return answers.find((a) =>
>     answers.filter((b) => b === a)
>       .length > answers.length / 2);
> }
>
> vote([3, 30]);     // undefined
> vote([3, 30, 30]); // 30
> ```

**Terms:** Failure detection · Health check · Majority vote

### Step 6. Start again, clean

**Scene:** Shop 1 has been running for weeks, and is all mixed up (red, at Shop 1: “all mixed up ✗”). Nobody knows why. The Lookout doesn't ask, and starts it again (at the Lookout: “start again, clean”). A moment later, Shop 1 is like new (at Shop 1: “like new ✓”). But the next day, it stops as soon as it starts (red, at Shop 1: “stopped ✗”). The Lookout tries again, and waits a little longer each time (amber, at the Lookout: “10 s, 20 s, 40 s…”). It doesn't help. So the Lookout calls a person (at the Lookout: “that’s enough: Mia!”).

#### Beginner

> The pump makes a funny noise. The sailor switches it off, counts to three, and switches it on again. It works! But if it stops again, and again, and again, then switching won't help. Then you fetch somebody who can mend it.

> **Like in real life:** you've lost your place while counting. So you start again at one.

#### Advanced

> - **A restart throws the bad state away,** and goes back to one that's known to work. It clears faults that come and go. It can't clear a bug that's there each time _(general)_.
> - **Somebody else has to do it.** In Erlang, a supervisor starts, stops and watches its children, and starts them again when they end (Erlang docs). Kubernetes does it for containers (Kubernetes docs).
> - **It's quick.** A small Node server answered again after about a quarter of a second _(tried out)_. A real one takes longer, because it also has to connect and load.
> - **Wait longer each time.** Kubernetes waits 10, 20, 40 seconds and so on, up to five minutes. After ten good minutes, it forgets the past (Kubernetes docs). That's what `CrashLoopBackOff` means.
> - **Know when to give up.** With Erlang's defaults, a second restart within five seconds is too many. The supervisor stops, and the one above it decides (Erlang docs).
> - **Write down why, before it's gone.** A restart also wipes away the traces _(general)_.

> **Example:**
>
> ```text
> let delay = 10; // seconds
>
> function start() {
>   const shop = fork("shop.js");
>
>   shop.on("exit", () => {
>     if (delay >= 300) callMia();
>     setTimeout(start, delay * 1000);
>     delay = Math.min(delay * 2, 300);
>   });
> }
> ```

**Terms:** Supervisor · Crash loop · Exponential backoff

---

## Chapter 3: Ready for the next one

### Step 7. The logbook

**Scene:** Kai's order has three steps: pay, pack and send. Shop 1 does the first one, and writes it down (at the Orders DB: “1. paid”). Then it stops (red, at Shop 1: “stopped ✗”). Shop 2 takes over, and looks into the logbook first (at Shop 2: “what’s done already?”). Paying is done, so it goes on with packing (at Shop 2: “then I’ll pack it”), writes that down as well, and sends the parcel (at the Orders DB: “paid, packed, sent ✓”). Kai has paid once, and gets one kettle (at Kai's page: “one kettle, paid once ✓”).

#### Beginner

> The captain writes everything in a big book: where we are, and what's done. Then the captain gets a cold and has to go to bed. Another one comes, reads the last page, and sails on. Nobody has to go back to the harbour and start again!

> **Like in real life:** a bookmark. You stop reading, and tomorrow you go on from there.

#### Advanced

> - **What's only in memory is gone after a crash.** So a copy shouldn't keep anything that matters to itself. Then any other copy can carry on _(general)_.
> - **Save after each step.** Without that, the next copy started from the beginning, and Kai paid twice. With it, Kai paid once _(tried out)_.
> - **A small gap stays.** If Shop 1 stops after paying, but before writing it down, Kai still pays twice _(tried out)_. Writing first isn't better: then it may say "paid" when nobody has.
> - **So make it safe to do a step twice.** Send the same order number each time, and the payment service knows it already. See Idempotency.
> - **In the browser, too.** Save a long form while people are filling it in, and a crash or a reload won't cost them everything _(general)_.

> **Example:**
>
> ```text
> const steps = { pay, pack, send };
>
> async function work(order) {
>   for (const name in steps) {
>     if (order.done.includes(name))
>       continue;
>
>     await steps[name](order);
>     order.done.push(name);
>     await save(order); // the logbook
>   }
> }
> ```

**Terms:** Checkpoint · Stateless service · Idempotency key

### Step 8. The lifeboat drill

**Scene:** it's a quiet Tuesday, and Mia has a plan (at the Lookout: “drill: stop Shop 1”). Shop 1 is stopped (at Shop 1: “stopped on purpose”). Nobody should notice. But the Front door still sends every second order there (amber, at the Front door: “still asking Shop 1”), and Kai notices (red, at Kai's page: “error page ✗”). So Mia ends the drill at once (at the Lookout: “stop the drill!”). Now the Front door learns something new (at the Front door: “no answer? ask Shop 2”). The next Tuesday, they do it again (at Shop 1: “stopped on purpose”), and Kai just buys a kettle (at Kai's page: “didn’t notice ✓”).

#### Beginner

> The sun's shining, and the captain rings the bell. "Everybody to the lifeboats!" It's only practice. And look: one boat won't come down, because its rope is stuck. Good that we know today, and not in a storm!

> **Like in real life:** you try on your raincoat at home, before it rains. Does it still fit?

#### Advanced

> - **Chaos engineering:** experiments on a system, to find out whether it really stands up to a bad day (Principles of Chaos).
> - **It isn't just breaking things.** Say what normal looks like, say what you expect, break one thing that could really happen, and compare (Principles of Chaos).
> - **What a drill can find:** with two copies and no check, only 70 of 100 orders got through. With one more try at the other copy, all 100 did _(tried out)_.
> - **Only try again if it's safe.** An order that got no answer may have arrived. It needs its order number: see Idempotency.
> - **Keep it small, and have a way to stop.** The people who run it have to keep the harm small (Principles of Chaos). Start on a test system, in working hours, with everybody told _(general)_.
> - **And then for real, and regularly.** Only the real system has real visitors, and it changes all the time (Principles of Chaos). Graceful Degradation has the same idea, for its simple mode.

> **Example:**
>
> ```text
> normal     99 of 100 orders work
> we expect  no change
> we do      stop Shop 1, for 5 minutes
> we stop    if it’s under 90 of 100
>
> result     70 of 100: stopped
> to do      try the other copy
> again      next Tuesday
> ```

**Terms:** Chaos engineering · Steady state · Blast radius

---

## Scenarios

### Two captains (branches from step 5)

This scenario has two steps.

1. **Not dead, only slow.**
   - _Scene:_ Shop 1 is about to send Kai's kettle, and freezes (amber, at Shop 1: “frozen…”). The Lookout hears nothing, and makes a decision (at the Lookout: “Shop 1 is gone”). Shop 2 takes over, and sends the kettle (at Shop 2: “sent it ✓”). Then Shop 1 wakes up. It doesn't know that it was away (amber, at Shop 1: “where was I? Sending!”). Now there are two parcels (red, at the Orders DB: “sent twice ✗”; at Kai's page: “two kettles? ✗”).
   - _Beginner:_ The captain falls asleep, so another one takes the wheel. "Left!" Then the first captain wakes up and calls: "Right!" Two captains, and nobody knows where to go.
   - _Advanced:_ **Two that both think they're in charge:** that's called split brain. **A long pause is enough,** for example when the program is tidying up its memory, or the computer is busy _(general)_. **A time limit alone doesn't help.** Shop 1's turn lasted one second, and it froze for two. When it went on, it didn't look at the clock again, and both sent a kettle _(tried out)_. **Looking first isn't enough, either:** it can freeze right after looking.
   - _Example:_

     ```text
     if (await myTurn("order 7")) {
       // Shop 1 freezes here, for 2 s.
       // Its turn ends, and it doesn't
       // know that.
       await sendKettle();
     }
     ```

   - _Everyday example:_ two people both think that it's their turn to feed the cat. Lucky cat!
   - _Terms:_ Split brain · Lease

2. **The newest number wins.**
   - _Scene:_ now each turn has a number, and it goes up each time. Shop 1 had number 1, and freezes again (amber, at Shop 1: “number 1, frozen…”). Shop 2 gets the next one (at Shop 2: “I’m number 2 ✓”), and the Orders DB remembers it (at the Orders DB: “newest: 2”). When Shop 1 wakes up and wants to send, the Orders DB says no (at the Orders DB: “1 is too old: no ✓”). Kai gets one kettle (at Kai's page: “one kettle ✓”).
   - _Beginner:_ Each new captain gets a hat with a number on it. The sailors only listen to the highest number. "Sorry, you're number one, and we have a number two!"
   - _Advanced:_ **A fencing token** is a number that grows with each turn. Whoever does the work sends it along _(general)_. **The one who receives it has to check it.** With the check, the late one was refused, and one kettle was sent _(tried out)_. **The numbers must come from one place** that can't have two captains itself: a database, or a small group that decides by majority _(general)_. **A service outside may not know your numbers.** Give it the order number instead, so that it does the job only once: see Idempotency.
   - _Example:_

     ```text
     let newest = 0;

     function send(turn, order) {
       if (turn < newest) {
         throw new Error("old turn");
       }
       newest = turn;
       parcels.push(order);
     }
     ```

   - _Everyday example:_ a new timetable at the bus stop. The one with the latest date counts.
   - _Terms:_ Fencing token · Split brain

### The poison order (branches from step 6)

This scenario has two steps.

1. **It breaks every copy.**
   - _Scene:_ ten orders are waiting. Number 4 is strange: it has no item. Shop 1 takes it, and crashes (red, at Shop 1: “order 4: crash ✗”). The Lookout starts Shop 1 again, and the order goes to Shop 2. It crashes as well (red, at Shop 2: “order 4: crash ✗”). So the order goes back to the front of the line (amber, at the Orders DB: “4 first, then 5 to 10”). The Lookout runs from one to the other (amber, at the Lookout: “again, and again…”), and Kai's order, number 7, is stuck behind it (red, at Kai's page: “where’s my kettle? ✗”).
   - _Beginner:_ One sailor eats a bad fish, and gets a tummy ache. "Who wants the rest?" The next sailor eats it, too! Please, somebody throw away that fish.
   - _Advanced:_ **Google calls it a query of death:** a request whose content crashes the server (Google SRE). **More copies don't help,** because all of them run the same program. That's a correlated failure again. **Restarting doesn't help, either.** In five seconds, there were 67 crashes, and only 3 of 10 orders got done _(tried out)_. **Trying again carries it around:** each new try takes one more copy down.
   - _Example:_

     ```text
     while (true) {
       const order = await queue.first();

       // order 4 has no item: crash
       pack(order.item.name);

       await queue.remove(order);
     }
     ```

   - _Everyday example:_ one page always jams the printer. You put it back on top, and print again.
   - _Terms:_ Query of death · Crash loop

2. **Put it aside.**
   - _Scene:_ now the Orders DB counts the tries (at the Orders DB: “order 4: try 3 of 3”). One last crash (red, at Shop 1: “order 4: crash ✗”), and the order goes to a place of its own (at the Orders DB: “order 4: put aside”). The others move up, and are done in no time (at Shop 2: “5 to 10: done ✓”). Kai's kettle is on its way (at Kai's page: “there it is ✓”). And Mia gets a note (at the Lookout: “Mia, see order 4”).
   - _Beginner:_ The cook puts the bad fish into a box, and closes the lid. On it, the cook writes: "Don't eat! Look at it later." And everybody else gets soup.
   - _Advanced:_ **Give each order a few tries, and then put it aside.** With three tries, 9 of 10 orders got done, with 3 crashes _(tried out)_. Many message queues can do that, and call the place a dead-letter queue _(general)_. **Count before the work starts.** After the crash, it's too late to count. **Somebody has to look there.** Without an alarm, it's a drawer for lost orders _(general)_. **Better still, check orders when they come in,** as in step 1, so that a missing item is an error message and not a crash.
   - _Example:_

     ```text
     const order = await queue.first();
     order.tries++;
     await save(order); // before the work

     if (order.tries > 3) {
       await putAside(order); // for Mia
     } else {
       pack(order.item.name);
       await queue.remove(order);
     }
     ```

   - _Everyday example:_ the one nut that won't crack goes to the side, and you eat the others.
   - _Terms:_ Dead-letter queue · Query of death

---

## Components

### Kai's page (mobile)

- **Purpose:**
  - _Beginner:_ a passenger on the ship. If all goes well, they don't notice anything.
  - _Advanced:_ the shop's page in the browser. A fault becomes a failure only when it shows up here.
- **Technologies:** HTML, CSS and JavaScript.

### Front door (gateway)

- **Purpose:**
  - _Beginner:_ shows everybody the way to a room that's open.
  - _Advanced:_ hands each request to one of the copies, and leaves out the ones that don't answer. It's a single point of failure itself, unless there are two.
- **Technologies:** NGINX; HAProxy; a cloud load balancer.

### Shop 1 (service)

- **Purpose:**
  - _Beginner:_ the first engine.
  - _Advanced:_ a copy of the shop's server. It keeps nothing important to itself, so it can stop at any time.
- **Technologies:** Node.js; containers.

### Shop 2 (service)

- **Purpose:**
  - _Beginner:_ the second engine, for when the first one stops.
  - _Advanced:_ the same program as Shop 1. It helps against everything that hits only one copy, and not against a bug that both have.
- **Technologies:** Node.js; containers.

### Lookout (identity)

- **Purpose:**
  - _Beginner:_ sits up on the mast, looks around, and rings the bell.
  - _Advanced:_ checks whether the copies are alive, starts them again with growing pauses, and calls a person when that doesn't help.
- **Technologies:** Kubernetes; systemd; Erlang supervisors.

### Reviews (service)

- **Purpose:**
  - _Beginner:_ the flag. Pretty, but the ship sails without it.
  - _Advanced:_ a service of its own for the stars. When it's slow, it may use up only its own share of the connections.
- **Technologies:** A service with its own database.

### Orders DB (database)

- **Purpose:**
  - _Beginner:_ the logbook.
  - _Advanced:_ holds each order and how far it is, so that any copy can carry on. Both shops share it, and that makes it the next part to double.
- **Technologies:** PostgreSQL; MySQL; a managed cloud database.

## Glossary (all terms used above)

Fault · Error · Failure · Fault tolerance · Single point of failure · Load balancer · Redundancy · Failover · Correlated failure · Bulkhead · Connection pool · Failure detection · Health check · Majority vote · Supervisor · Crash loop · Exponential backoff · Checkpoint · Stateless service · Idempotency key · Chaos engineering · Steady state · Blast radius · Split brain · Lease · Fencing token · Query of death · Dead-letter queue

## Measured (Node 22, 2026-12-26)

| What                                                                 | What happened                                      |
| -------------------------------------------------------------------- | -------------------------------------------------- |
| `Number("30,00")`, and a total worked out from it                    | `NaN`, both                                        |
| 100 orders, a copy is stopped after 40: one copy, no restart         | 40 get through                                     |
| The same, and the copy is started again after a second               | 78                                                 |
| Two copies, nobody checks                                            | 70                                                 |
| Two copies, checked each second, or five times a second              | 93, or 98. Noticed after 0.7 s, or 0.2 s           |
| Two copies, and one more try at the other one                        | 100                                                |
| Reviews silent, ten lines for everything                             | 2 of 30 purchases                                  |
| Reviews silent, at most three lines for it                           | 30 of 30 purchases; 108 of 120 pages without stars |
| A vote about 3 and 30, or about 3, 30 and 30                         | No answer, or 30                                   |
| A small Node server, started again (5 times)                         | Answers after 208 to 236 ms                        |
| An order interrupted after paying: nothing saved, or saved each step | Paid twice, or once                                |
| Saved each step, but stopped between paying and saving               | Paid twice                                         |
| A turn of 1 s, and a pause of 2 s: without numbers, or with numbers  | Two kettles, or one and a refusal                  |
| Ten orders, number 4 crashes the copy: always tried again, for 5 s   | 3 done, 67 crashes                                 |
| The same, put aside after three tries                                | 9 done, 3 crashes, 1 aside                         |

**How it was measured:** each copy is a process of its own, and "stopped" means killed. Orders come every 50 ms, and an order gets half a second. For the lines, 20 pages and 5 purchases a second come for 6 seconds. Reviews is given up after 2 seconds, and a purchase waits for a line for 1 second at most. The turns were tried out inside one program, with timers.

## Review

1. **Sources.** Six pages were downloaded, and read together with a Google SRE chapter saved earlier. Every claim has a source, was tried out here, or is marked _(general)_. The terms fault, error and failure, and the fencing token, are _(general)_: they're standard, but none of the saved pages explains them. _Recommended: keep them._

2. **The numbers are from this computer.** They show the order of things, and a real shop would have others. The text says _(tried out)_ each time. _Recommended._

3. **Seven parts, and one wire left out:** Shop 2 also asks Reviews, but the scene doesn't show it, because that wire would cross two others. _Recommended._ Alternative: draw it only in step 4, crossing.

4. **Step 1's fault is a typing mistake,** and not a broken machine. That's closer to front-end work, and it shows all three words in one small sum. _Recommended._ Alternative: a broken disk.

5. **The problem in step 3 stays open.** Both shops still share one database at the end. The step says that Redundancy will solve it. _Recommended,_ because it's honest, and copying a database needs a module of its own.

6. **Step 4 has the closest neighbour.** Circuit Breaker shows the same trouble, and names bulkheads in one line. Here, the wall is the lesson, with its own numbers. _Recommended._

7. **Voting is in step 5's text, and not in the scene,** because there are only two shops. The scene ends with the question. _Recommended._ Alternative: an eighth part, only for this step.

8. **The ship tells the whole story,** with a new piece in each step. In step 8, the lifeboats are a drill, and nobody gets hurt. _Recommended._

9. **Boundaries:** Retry has when to try again; Circuit Breaker has when to stop asking; Timeout Handling has how long to wait; Graceful Degradation has what to leave out; Idempotency has doing something twice. Redundancy, Health Checks, Availability and Reliability, and Disaster Recovery will come later. _Recommended._

10. **Not covered** (one line at most, or not at all): how a group agrees by majority (consensus), copies that lie on purpose (Byzantine faults), several data centres, backups, and hardware such as double power supplies. _Recommended._
