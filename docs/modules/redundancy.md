# Module script: Redundancy, one more than you need

- **Status:** Script approved (2026-12-27, all ten review items) and built (2026-12-27), Phase 7.
- **Plan approved** 2026-12-27, with all eight decisions:
  - eight steps, and two scenarios: "The copied mistake" (from step 5) and "The notebook that stopped" (from step 4);
  - the example: Kai buys a kettle on a busy day, from a shop with three copies of its server and an orders database with a copy. The analogy: a football team with substitutes, and two children who write down the goals;
  - a seven-part scene, with no new shapes. In step 7, badges say which town a part is in;
  - one-line pointers, not lessons, for Fault Tolerance, Distributed Caching, and Session and Cookie Authentication, and only the basics of the future Health Checks, Availability and Reliability, Disaster Recovery, Replication, and Load Balancing;
  - plain JavaScript for Node in the code examples, and a few real PostgreSQL settings;
  - a fact check against downloaded pages, and a tryout on this computer only;
  - search words: "standby", "active-active" and "N+1", next to "replicas" and "failover".
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **Node 22**, with small local servers and processes: `.playwright-mcp/rd-tryout/`. _(simulated)_ means that a small program played the database. It isn't PostgreSQL, and it has no disk.
- **Fact check (2026-12-27)**, against pages saved in `.playwright-mcp/rd-facts/` and `ft-facts/`:
  - _(Amazon Builders' Library)_: "Static stability using Availability Zones", and "Minimizing correlated failures in distributed systems".
  - _(Azure docs)_: Azure Well-Architected Framework, "Architecture strategies for designing for redundancy".
  - _(PostgreSQL docs)_: version 19, sections 26.1 "Comparison of Different Solutions" and 26.2 "Log-Shipping Standby Servers".
  - _(GitLab)_: the report on the database outage of 31 January 2017.
  - _(Wikipedia)_: "N+1 redundancy". The page says itself that it needs more sources, so it's used only for the name.
- _(general)_ marks well-known practice without a saved source.

## Changes from the plan

- **Only Shop 3 has a wire to the Orders copy.** After the change-over, all shops write there, but the other two wires would cross something. The text says "the shops".
- **Step 3 measures getting ready, not booting a computer.** The spare is a small program here. A real server that's switched off takes longer.

## Changes made while building

- **Captions** for the code examples, and the two scenarios' one-line descriptions in the menu, are new.
- **Order 8 in step 5** is only named in the badge. The messages show a kettle without a number, because the same ones are used in several steps.

---

## Learning objectives

After this module, the learner can:

1. Work out how many copies are needed, counting without the one that fails.
2. Choose between copies that all work and copies that wait.
3. Say what a cold, a warm and a hot spare cost, and how long each takes.
4. Explain why a server is easy to replace, and a database isn't.
5. Decide when a "yes" should wait for the copy.
6. Name the three jobs of a change-over: notice, take charge, and tell everybody.
7. Put copies where one cause can't stop them all.
8. Keep a spare trustworthy: use it, measure it, and never mistake it for a backup.

## The running example

| Thing        | Value (illustrative)                                                                                  |
| ------------ | ----------------------------------------------------------------------------------------------------- |
| The shop     | Three copies of the same server. Each manages 50 orders a second                                      |
| The rush     | 70 orders a second, so it takes two shops                                                             |
| The orders   | One database that everybody writes to, and a copy that follows along                                  |
| In the story | A football team that needs five players, a bench, and two children who write down each goal in a book |

## The scene

| Part        | Shape    | Label       | Role                                                    |
| ----------- | -------- | ----------- | ------------------------------------------------------- |
| Kai's page  | mobile   | Kai's page  | What Kai sees. Label below                              |
| Front door  | gateway  | Front door  | A load balancer: hands each request to one of the shops |
| Shop 1      | service  | Shop 1      | A copy of the shop's server. It's the one that stops    |
| Shop 2      | service  | Shop 2      | The same again                                          |
| Shop 3      | service  | Shop 3      | The spare. Label below                                  |
| Orders DB   | database | Orders DB   | Every order. All shops write to it                      |
| Orders copy | database | Orders copy | Follows the Orders DB, from step 4. Label below         |

**Wires:** Kai's page → Front door; Front door → Shop 1, Shop 2 and Shop 3; each shop → Orders DB; Shop 3 → Orders copy; Orders DB → Orders copy. No wires cross.

**Layout** (look-dev screenshots: `.playwright-mcp/rd/`, with every wire and a long badge on every part, in both themes and in Sinhala). The automatic label check passes in both languages.

**No engine change and no new shapes.**

---

## Chapter 1: How many spares?

### Step 1. One more than you need

**Scene:** Shop 1 is good at its job (at Shop 1: “I can do 50 a second”), and so is Shop 2. Today, everybody wants a kettle (amber, at the Front door: “rush: 70 a second”). Together, that's easy. Then Shop 1 stops (red, at Shop 1: “stopped ✗”), and Shop 2 gets everything (red, at Shop 2: “70 for 50: too many ✗”). Kai waits and waits (red, at Kai's page: “still waiting… ✗”). For the next rush, there's a third shop (at Shop 3: “one more ✓”). Shop 1 stops again, and the other two share the work (at Shop 2: “35 for me ✓”; at Shop 3: “35 for me, too ✓”). Kai doesn't notice a thing (at Kai's page: “ordered ✓”).

#### Beginner

> Your football team needs five children. You bring exactly five. Then one gets a tummy ache, and now four have to run for five. Puff, puff! Next time, you bring six. Somebody's got a tummy ache? Never mind, there are still five.

> **Like in real life:** you're making pancakes, and you buy one egg more than you need. One always falls on the floor.

#### Advanced

> - **N+1:** N is how many you need, and one more is the spare (Wikipedia). Count N at the busiest hour, not on a quiet morning _(general)_.
> - **Always count without the one that's gone.** Two servers that are each 60% busy look relaxed. If one fails, the other would have to do 120% (Azure docs).
> - **Too few is worse than a bit slow.** In a rush of 70 a second, one of two shops stopped. After that, only 101 of 259 orders were answered within a second. With three shops, all 259 were _(tried out)_.
> - **Have the spare before you need it.** Starting new servers during an outage is less reliable, because you'd be reacting when something is already broken (Amazon Builders' Library).
> - **More copies make the spare cheaper.** With three places, Amazon provides half as much again as it needs, and each place runs at 66% of what it was tested for (Amazon Builders' Library). With two places, it would have to be double.

> **Example:**
>
> ```text
> const rush = 70;    // orders a second
> const oneShop = 50; // what one can do
>
> const n = Math.ceil(rush / oneShop);
> const shops = n + 1; // 2 + 1 = 3
> ```

**Terms:** Redundancy · N+1 · Overprovisioning

### Step 2. Play or wait?

**Scene:** there are two ways to have a spare. In the first, everybody plays. The Front door hands out orders in turn (at the Front door: “one for each of you”), and all three are busy (at Shop 1: “working ✓”; at Shop 2: “working ✓”; at Shop 3: “working ✓”). In the second, Shop 3 only waits (at Shop 3: “I’m only waiting…”). Shop 1 stops (red, at Shop 1: “stopped ✗”), and somebody has to call the spare first (amber, at the Front door: “Shop 3, your turn!”). That takes a moment (amber, at Kai's page: “just a moment…”). Then Shop 3 joins in (at Shop 3: “working ✓”), and Kai gets the kettle (at Kai's page: “ordered ✓”).

#### Beginner

> Do all six children run around on the field? Then nothing happens if one sits down. The others just go on. Or does one wait on the bench? Then somebody has to shout: "Come on, it's your turn!" And the child on the bench has to put their juice down first.

> **Like in real life:** two tills are open at the supermarket. If one closes, you go to the other. If only one's open, somebody has to be called first: "Till two, please!"

#### Advanced

> - **Active-active:** all copies work. If one goes, nothing has to be started. The load balancer sends the requests somewhere else (Amazon Builders' Library).
> - **Active-passive:** one works, and the other one waits until the first one fails, or is being looked after (Azure docs). It's also called active-standby.
> - **A copy that works is a copy that's known to work.** With a waiting one, you find out on the bad day _(general)_. Step 8 does something about that.
> - **The trap in active-active:** the spare isn't visible. If all three get busier and busier, it's used up one day, and nobody has noticed _(general)_. So keep asking: would it be enough without one?
> - **Waiting is right where only one may do the job,** such as a database with a single place for all writes (Amazon Builders' Library). That's chapter 2.
> - **Safe costs money.** Copies that all work, with room to spare in each, are the most resilient design, and cost more to run (Azure docs).

> **Example:**
>
> ```text
>                all work   one waits
> one stops      skip it    wake it up
> does it work?  we see it  we hope so
> the danger     no room    no practice
> good for       shops      databases
> ```

**Terms:** Active-active · Active-passive · Standby · Load balancer

### Step 3. How ready is the spare?

**Scene:** Shop 3 is the spare, and Shop 1 stops three times (red, at Shop 1: “stopped ✗”). The first time, Shop 3 is off (at Shop 3: “switched off”). It has to start, and learn all the prices (amber, at Shop 3: “start, read prices…”). Kai waits for ages (amber, at Kai's page: “waiting, waiting…”). The second time, it's on, but it doesn't know anything yet (at Shop 3: “on, but no prices”). It's quicker, but not quick (amber, at Kai's page: “waiting…”). The third time, it has read everything already (at Shop 3: “on, prices ready ✓”), and Kai gets an answer at once (at Kai's page: “ordered ✓”).

#### Beginner

> One child is the spare, but still in bed at home. You ring! Then they have to get up, get dressed and come on their bike. That takes ages. Another one's here already, but in slippers. And the third one has football boots on, and is hopping up and down: "Can I? Can I? Can I?"

> **Like in real life:** at the fire station, the boots stand inside the trousers. Jump in, pull up, and off they go!

#### Advanced

> - **Cold, warm and hot:** switched off, half ready, and completely ready _(general)_.
> - **Here, the first answer took** 424 ms from switched off, 272 ms from half ready, and 7 ms from ready _(tried out)_. Most of it was reading 300,000 prices. A real server has to boot as well, so cold can mean minutes _(general)_.
> - **You pay for waiting less.** On Azure, a warm spare gives the shortest recovery of the designs that wait, and costs the most of them. A cold one is cheaper, and takes longer (Azure docs).
> - **Ask what people mean.** On Azure, a warm spare is running, but small, and has to grow first (Azure docs). In PostgreSQL, a warm standby has all the data, and is only moments away from taking over (PostgreSQL docs).
> - **Cold needs luck, too.** It has to start on the very day when everything's going wrong, and when others may want new servers as well _(general)_.

> **Example:**
>
> ```text
> let prices;
>
> async function getPrices() {
>   prices ??= await readPrices();
>   return prices;
> }
>
> // half ready: the first buyer waits
> // ready: read them before opening
> await getPrices();
> server.listen(3000);
> ```

**Terms:** Cold standby · Warm standby · Hot standby

---

## Chapter 2: Two notebooks

### Step 4. Copy the orders

**Scene:** Shop 1 stops (red, at Shop 1: “stopped ✗”), and it doesn't matter. The shops don't remember anything themselves (at Shop 2: “I’ll ask the Orders DB”). But what if the Orders DB stops? Nobody else knows the orders! So it gets a partner (at the Orders copy: “I write it down, too”). Kai orders. The Orders DB writes it down (at the Orders DB: “order 7 ✓”), and tells the copy right away (at the Orders copy: “order 7, too ✓”). Now it's in two places (at Kai's page: “ordered ✓”).

#### Beginner

> Two children write down the goals. "Goal!" The first one writes it in their book. The second one looks over, and writes it in theirs. Then the first book falls into a puddle. Oh no! But it's all right. There's still the other one.

> **Like in real life:** you take a photo of the shopping list. If the paper gets lost, you still know that you need milk.

#### Advanced

> - **A shop that remembers nothing is easy to replace.** Keep state out of the servers, because any of them may fail or be replaced at any time (Azure docs). See Session and Cookie Authentication for logins.
> - **A database is hard to replace,** because every change has to reach the copy. Usually, there's one place for all the writing, the primary, and the replicas follow it (Amazon Builders' Library).
> - **How PostgreSQL does it:** the primary writes a log of all its changes. The copy receives that log, and applies it all the time (PostgreSQL docs).
> - **The copy can help out.** It can answer reading questions, but it's a little behind, typically by less than a second (PostgreSQL docs). So don't ask it for the order that you've only just saved.
> - **More than one place for writing** is possible, but then somebody has to sort out changes that don't fit together _(general)_. Replication will show how.
> - **A cache can lose its data,** because you can fetch it again: see Distributed Caching. An order can't be fetched again.

> **Example:**
>
> ```text
> # the copy's settings (PostgreSQL)
> primary_conninfo = 'host=orders-db'
>
> # and an empty file in its folder:
> # standby.signal = "I follow"
>
> -- who are you?
> SELECT pg_is_in_recovery();
> -- true: the copy, still following
> ```

**Terms:** Stateless service · Primary · Replica · Replication

### Step 5. Say yes now, or wait?

**Scene:** Kai orders, and the Orders DB answers at once (at the Orders DB: “yes! I’ll pass it on”). Kai's happy (at Kai's page: “ordered ✓”). Then the Orders DB stops, before it has passed anything on (red, at the Orders DB: “stopped ✗”). The copy has never heard of it (red, at the Orders copy: “order 8? What’s that? ✗”). And Kai waits for a kettle that nobody knows about (red, at Kai's page: “where’s my kettle? ✗”). So next time, the Orders DB waits (amber, at the Orders DB: “wait for the copy…”). Only when the copy has it, too (at the Orders copy: “I’ve got it ✓”), does Kai get a yes (at Kai's page: “ordered, a bit later ✓”).

#### Beginner

> "Goal!" The first child writes it down, and shouts: "Done!" But then the book falls into the puddle, and the other child hasn't written it yet. Who scored? Nobody knows! So they make a rule: we shout "Done!" when it's in both books. That takes a bit longer, but it's really true.

> **Like in real life:** Granny says on the phone: "Say it back to me!" Only then do you know that she's got the right day.

#### Advanced

> - **Yes at once is asynchronous.** It's PostgreSQL's default. If the primary crashes, orders that it had already confirmed can be gone. The longer the copy's delay, the more of them (PostgreSQL docs).
> - **Waiting is synchronous.** Each save waits until it's on both disks. An order is lost only if both crash at the same time (PostgreSQL docs).
> - **Each yes costs a trip there and back.** With a copy 100 ms away, a yes took 125 ms instead of 2. But no confirmed order was lost, instead of 3 or 4 of 64 _(simulated)_.
> - **And if only the copy stops?** Then nobody got a yes any more: 0 of 20 orders. PostgreSQL also warns that saves may never finish then (PostgreSQL docs). With two copies, and waiting for either one, all 20 worked _(simulated)_.
> - **You can choose each time.** An order waits. A chat message needn't (PostgreSQL docs).

> **Example:**
>
> ```text
> -- wait until one of two copies has it
> ALTER SYSTEM
>   SET synchronous_standby_names
>   = 'ANY 1 (copy1, copy2)';
> SELECT pg_reload_conf();
>
> -- a chat message needn't wait for it
> BEGIN;
> SET LOCAL synchronous_commit = local;
> INSERT INTO chat VALUES ('Hello!');
> COMMIT;
> ```

**Terms:** Asynchronous replication · Synchronous replication

### Step 6. Changing over

**Scene:** the Orders DB stops (red, at the Orders DB: “stopped ✗”), and the copy takes over (at the Orders copy: “now I’m in charge ✓”). Everything's fine! Or is it? Nobody has told the shops (red, at Shop 3: “Orders DB? Hello? ✗”), and Kai can't buy anything (red, at Kai's page: “can’t buy ✗”). So Shop 3 learns to ask both (at Shop 3: “who’s in charge?”). The copy answers, and saves the order (at Kai's page: “ordered ✓”). Later, the Orders DB wakes up. It doesn't take its old place back (at the Orders DB: “now I’m the copy”).

#### Beginner

> The child with the book has to go home. "Now I'm the one who writes!" says the other. But the children on the field don't know that. They still shout to the empty bench: "Goal! Hello? Did you write that down?" Somebody has to tell them who's got the book now.

> **Like in real life:** your friend has moved house. The new house is lovely, but if you don't know the address, you'll ring at the wrong door.

#### Advanced

> - **A failover is three jobs:** somebody notices, the copy takes charge, and everybody learns where to write. The third one is easy to forget _(general)_.
> - **Taking charge is called promotion.** In PostgreSQL, `pg_ctl promote` or `pg_promote()` does it (PostgreSQL docs).
> - **Do it without people.** Automate the failover of a database (Azure docs). But two that both think they're in charge are worse than none: see "Two captains" in Fault Tolerance.
> - **How do the shops find out?** Amazon's database service points the same DNS name to the new primary (Amazon Builders' Library). DNS answers are kept for a while, so keep that time short _(general)_. Or the shops know both addresses, and ask.
> - **What it did here:** the copy took charge a second after the stop. With one fixed address, 17 of 66 orders worked. With both, 49 did _(simulated)_.
> - **There's still a gap.** Orders in that second have to be sent again. Give them an order number, so that none counts twice _(general)_: see Idempotency.

> **Example:**
>
> ```text
> const both = ["orders-db", "copy"];
>
> async function save(order) {
>   for (const db of both) {
>     try {
>       // gives up after a second
>       return await write(db, order);
>     } catch {} // gone, or only a copy
>   }
>   throw new Error("try again later");
> }
> ```

**Terms:** Failover · Promotion

---

## Chapter 3: Spares you can trust

### Step 7. Not on the same bus

**Scene:** three shops, two databases, and all of them in the same building. Then the lights go out there (red, at Shop 1: “no power ✗”; at Shop 2: “no power ✗”; at Shop 3: “no power ✗”; at the Orders DB: “no power ✗”; at the Orders copy: “no power ✗”). Five parts, and none is left (red, at Kai's page: “nobody’s there ✗”). So they move to three towns (at Shop 1: “in the north”; at Shop 2: “in the south”; at Shop 3: “in the east”; at the Orders DB: “in the north”; at the Orders copy: “in the south”). The lights go out in the north again (red, at Shop 1: “no power ✗”; at the Orders DB: “no power ✗”). This time, there's enough left (at the Orders copy: “now I’m in charge ✓”), and Kai gets the kettle (at Kai's page: “ordered ✓”). Only the Front door is thinking (amber, at the Front door: “and who’s my spare?”).

#### Beginner

> The whole team goes to the match on one bus, with the substitutes and both books. The bus breaks down. And now nobody's on the field! Next time, they come in three cars. If one breaks down, there are still enough children to play.

> **Like in real life:** a spare key is a good idea. But not on the same key ring!

#### Advanced

> - **Copies only help if they don't fail together.** Fault Tolerance shows the causes that stop several at once. Here, it's about where you put them.
> - **Availability zones** are made for that. They don't share power, and they're far enough apart for one storm, but near enough for fast lines (Amazon Builders' Library).
> - **Further away is safer, and slower.** A copy in another part of the country survives more, but each trip takes longer (Azure docs). If a yes waits for the copy, you feel it: see step 5.
> - **Count again:** if a whole place goes, is the rest enough? That's step 1, with places instead of shops.
> - **Don't change them all on the same day.** Amazon updates two zones on different days, so that a bad update stays in one (Amazon Builders' Library).
> - **The Front door needs a spare, too.** Amazon used to have two load balancers in a pair, and DNS moved everybody to the second one if the first failed (Amazon Builders' Library).
> - **Look at where they really are.** Two copies may have ended up on the same machine _(general)_.

> **Example:**
>
> ```text
> const where = {
>   shops: ["north", "south", "east"],
>   orders: ["north", "south"],
>   frontDoor: ["north"],
> };
>
> for (const part in where) {
>   const places = new Set(where[part]);
>   if (places.size < 2)
>     console.log(part, "has no spare");
> }
> // frontDoor has no spare
> ```

**Terms:** Availability zone · Correlated failure · Single point of failure

### Step 8. Let everyone play

**Scene:** the copy has waited for a year, and nobody has looked at it (at the Orders copy: “waiting for a year…”). The Orders DB stops (red, at the Orders DB: “stopped ✗”). The copy wants to take over, but it can't (red, at the Orders copy: “old password ✗”). Kai can't buy anything (red, at Kai's page: “can’t buy ✗”). So there's a new rule: they swap on the first Tuesday of each month, on purpose (at the Orders DB: “your turn today!”; at the Orders copy: “in charge ✓”). Kai buys a kettle, and doesn't notice (at Kai's page: “ordered ✓”). And when the Orders DB really stops one day (red, at the Orders DB: “stopped ✗”), nobody gets a fright (at the Orders copy: “I did that on Tuesday ✓”).

#### Beginner

> One child sits on the bench all summer. Then, at last: "It's your turn!" But the boots don't fit any more, because feet grow. Ouch! So now everybody plays a bit in each match. And if the boots are too small, you notice in time.

> **Like in real life:** the spare tyre in the car. When did anybody last look at it? Oh dear, it's flat.

#### Advanced

> - **A spare that nobody uses gets old:** passwords, settings and versions change, and the disk becomes too small _(general)_.
> - **Copies that all work are checked all day long,** by the people who use them _(general)_.
> - **For the others, there's the switchover:** a change-over on purpose, in a quiet hour. First wait until the copy has everything, and then swap. So nothing gets lost _(general)_.
> - **Leave them swapped** until the next time. Then both have shown that they can do it _(general)_.
> - **When the spare's in use, you don't have one.** Repair the other one soon, and let an alarm remind you _(general)_.
> - **Breaking something on purpose** goes one step further: see the lifeboat drill in Fault Tolerance.

> **Example:**
>
> ```text
> first Tuesday of the month, 10:00
>
> 1  has the copy got everything?
> 2  no new orders for a moment
> 3  the copy takes charge
> 4  the shops write there
> 5  the other one follows
>
> found   the copy has an old password
> to do   change it in both, each time
> ```

**Terms:** Switchover · Standby

---

## Scenarios

### The copied mistake (branches from step 5)

This scenario has two steps.

1. **The copy does it, too.**
   - _Scene:_ somebody wants to delete one test order, and types the wrong thing (red, at the Orders DB: “delete all orders ✗”). The copy is quick, and does what it's told (red, at the Orders copy: “deleted, too ✗”). There are two notebooks, and both are empty. Shop 2 looks for Kai's order (red, at Shop 2: “no orders at all ✗”), and Kai gets a fright (red, at Kai's page: “where’s my order? ✗”).
   - _Beginner:_ One child rubs out the whole page by mistake. The other one looks over, and rubs out theirs, too. "But I always do the same as you!"
   - _Advanced:_ **A copy helps when a machine is lost. It doesn't help when somebody makes a mistake,** because a wrong change is a change as well _(general)_. **The better the copy follows, the less time you have** to stop it. **It has happened:** in 2017, somebody at GitLab emptied the folder of the wrong database, the primary. The copy had been emptied just before, to set it up again (GitLab). **Make it hard to do by accident,** with a lock against deleting. But locks don't replace backups (Azure docs).
   - _Example:_

     ```text
     const db = new Map([[7, "kettle"]]);
     const copy = new Map(db);

     function run(change) {
       change(db);
       change(copy); // the same, at once
     }

     run((orders) => orders.clear());
     copy.size; // 0
     ```

   - _Everyday example:_ you delete a photo on the phone. Then it's gone on the tablet, too.
   - _Terms:_ Replication · Backup

2. **Yesterday's notebook.**
   - _Scene:_ luckily, there's a third notebook in a drawer (at the Orders DB: “last night’s backup”). It doesn't know about today yet. But all of today's changes are on a list, and they're done again, one by one, up to just before the mistake (at the Orders DB: “+ today, until 14:59 ✓”). Then the copy gets everything, too (at the Orders copy: “order 7, too ✓”), and Kai can breathe again (at Kai's page: “there it is ✓”).
   - _Beginner:_ Every evening, the teacher takes a photo of the page, and puts it in a drawer. Nobody can rub it out there. So the children copy it from the photo, and add today's goals.
   - _Advanced:_ **A backup is from earlier, and lies somewhere else,** where the same mistake can't reach it _(general)_. **Backup plus the list of changes** lets you stop at any moment, such as a second before the mistake: that's point-in-time recovery _(general)_. **It takes longer than a change-over,** so you need both. PostgreSQL's documentation calls it a solution for disasters, not for high availability (PostgreSQL docs). At GitLab, copying the data back took around 18 hours (GitLab). **Try it out before you need it.** GitLab's daily backups weren't there at all. They'd failed, and the warning mails had been rejected (GitLab).
   - _Example:_

     ```text
     // last night
     const orders = new Map(backup);

     // and today, up to the mistake
     for (const c of changes) {
       if (c.time >= "15:00") break;
       orders.set(c.id, c.item);
     }
     ```

   - _Everyday example:_ a saved game. You go back to the last good place, and play from there.
   - _Terms:_ Backup · Point-in-time recovery

### The notebook that stopped (branches from step 4)

This scenario has two steps.

1. **Three weeks behind.**
   - _Scene:_ the line between the two breaks (amber, at the Orders copy: “no news from there…”). The Orders DB goes on as always (at the Orders DB: “order 7, 8, 9… ✓”), and Kai can buy things (at Kai's page: “ordered ✓”). So nobody notices. Three weeks later, the Orders DB stops (red, at the Orders DB: “stopped ✗”). The copy takes charge, but its last page is old (red, at the Orders copy: “three weeks old ✗”). Kai's order isn't in there (red, at Kai's page: “my order’s gone? ✗”).
   - _Beginner:_ The second child has fallen asleep on the bench. Nobody notices, because the first one's still writing. Then you need the second book, and the last goal in it is from ages ago!
   - _Advanced:_ **If a yes doesn't wait for the copy, everything goes on without it.** So nothing hurts, and nobody looks _(general)_. **Running isn't the same as following.** The copy still answers, only with old orders _(general)_. **It happened at GitLab:** there was too much work, the copy fell behind, and the changes that it still needed had been removed already (GitLab). **After that, it can't just catch up.** It needs a complete new copy (GitLab).
   - _Example:_

     ```text
     day   orders   in the copy
      1      1000          1000
      2      1080          1000  (!)
      3      1150          1000  (!)
     21      2600          1000  (!)

     the shop works, so nobody looks
     ```

   - _Everyday example:_ a tear-off calendar that still says March. It hangs there nicely, but nobody has torn off a page.
   - _Terms:_ Replication lag · Asynchronous replication

2. **How far behind?**
   - _Scene:_ now somebody compares the two, every minute (at the Orders DB: “I’m at order 9”; amber, at the Orders copy: “I’m at order 7”). That doesn't match, so there's an alarm (amber, at the Orders DB: “2 behind: call Mia!”). Mia mends the line, and the copy catches up (at the Orders copy: “at order 9, too ✓”). When the Orders DB stops, that's no trouble (red, at the Orders DB: “stopped ✗”), and Kai's order is there (at Kai's page: “there it is ✓”).
   - _Beginner:_ Now and then, somebody asks: "How many goals have you got?" "Nine!" "And you?" "Seven!" Aha! Then they look what's missing, and write it down quickly.
   - _Advanced:_ **Measure the distance.** In PostgreSQL, compare where the primary is in its log with what the copy has received (PostgreSQL docs). The view `pg_stat_replication` has a row for each copy that's connected. **No row is an alarm, too:** then nobody's following _(general)_. **Test the alarm as well.** GitLab's warning mails about the backups never arrived (GitLab). **Is the copy far behind? Then don't let it take charge by itself.** A person should decide what's worse: waiting, or losing orders _(general)_.
   - _Example:_

     ```text
     -- how many bytes behind?
     SELECT application_name,
       pg_wal_lsn_diff(
         pg_current_wal_lsn(),
         replay_lsn
       ) AS behind
     FROM pg_stat_replication;

     -- no row? Then nobody follows!
     ```

   - _Everyday example:_ two clocks in the kitchen. You look at both now and then, so you notice when one has stopped.
   - _Terms:_ Replication lag · Replica

---

## Components

### Kai's page (mobile)

- **Purpose:**
  - _Beginner:_ watches the match. If the substitutes are good, nobody up here notices anything.
  - _Advanced:_ the shop's page in the browser. It shows whether a spare took over in time, and it can send an order again if it has a number.
- **Technologies:** HTML, CSS and JavaScript.

### Front door (gateway)

- **Purpose:**
  - _Beginner:_ the coach. Says who plays, and calls the next one.
  - _Advanced:_ hands requests to the shops that work, and leaves out the one that doesn't. It needs a spare in another place itself.
- **Technologies:** NGINX; HAProxy; a cloud load balancer.

### Shop 1 (service)

- **Purpose:**
  - _Beginner:_ a player. In this story, always the one with the tummy ache.
  - _Advanced:_ one copy of the shop's server. It keeps no orders itself, so the others can go on without it.
- **Technologies:** Node.js; containers.

### Shop 2 (service)

- **Purpose:**
  - _Beginner:_ another player, who can do just the same.
  - _Advanced:_ the same program. Without room to spare, it's overloaded as soon as Shop 1 is gone.
- **Technologies:** Node.js; containers.

### Shop 3 (service)

- **Purpose:**
  - _Beginner:_ one more than you need. That's the whole trick.
  - _Advanced:_ the +1 in N+1. It either works all the time, or waits: cold, warm or hot.
- **Technologies:** Node.js; containers; an auto-scaling group.

### Orders DB (database)

- **Purpose:**
  - _Beginner:_ the child with the book. Everybody calls their goals to this one.
  - _Advanced:_ the primary: the only place for writing. It passes each change on to the copy.
- **Technologies:** PostgreSQL; MySQL; a managed cloud database.

### Orders copy (database)

- **Purpose:**
  - _Beginner:_ the child with the second book, who writes everything down as well.
  - _Advanced:_ a replica. It follows the primary, can take over, and must be measured and tried out. It isn't a backup.
- **Technologies:** PostgreSQL streaming replication; a standby in another zone.

## Glossary (all terms used above)

Redundancy · N+1 · Overprovisioning · Active-active · Active-passive · Standby · Load balancer · Cold standby · Warm standby · Hot standby · Stateless service · Primary · Replica · Replication · Asynchronous replication · Synchronous replication · Failover · Promotion · Availability zone · Correlated failure · Single point of failure · Switchover · Backup · Point-in-time recovery · Replication lag

## Measured (Node 22, 2026-12-27)

| What                                                                           | What happened                       |
| ------------------------------------------------------------------------------ | ----------------------------------- |
| A rush of 70 a second, two shops, none stops: the last 259 orders              | 259 answered, about 0.1 s each      |
| The same, and one of the two shops stops                                       | 101 answered within a second        |
| The same with three shops, and one stops                                       | 259 answered, about 0.1 s each      |
| A spare that's off, half ready, or ready: time to the first answer (5 times)   | 424 ms, 272 ms, or 7 ms (median)    |
| Yes at once, the copy 20 ms away, then a stop (5 times, 64 orders each)        | 0 or 1 lost each time; 3 ms per yes |
| Waiting for the copy, 20 ms away                                               | None lost; 33 ms per yes            |
| Yes at once, the copy 100 ms away                                              | 3 or 4 lost each time; 2 ms per yes |
| Waiting for the copy, 100 ms away                                              | None lost; 125 ms per yes           |
| Waiting for the only copy, and it's gone                                       | 0 of 20 orders get a yes            |
| Two copies, waiting for either one, and one's gone                             | 20 of 20                            |
| A change-over that takes a second, for 4 s of orders: the shop knows 1 address | 17 of 66 orders                     |
| The same, and the shop knows both                                              | 49 of 66                            |

**How it was measured:** each shop and each database is a process of its own, and "stopped" means killed. A shop does five orders at a time, and takes 100 ms for each. In the rush, the Front door notices the stop at once, so that only the lack of room counts. An order gets a second. The databases keep the orders in memory, and "20 ms away" is a waiting time for the trip there and back.

## Review

1. **Sources.** Six pages were downloaded, and read together with an Amazon article saved earlier. Every claim has a source, was tried out here, or is marked _(general)_. Step 8 is almost completely _(general)_: it's common practice, but none of the saved pages describes swapping on purpose. _Recommended: keep it._

2. **The database numbers come from a small model,** and are marked _(simulated)_. They show the order of things. _Recommended._ Alternative: install PostgreSQL, and measure there.

3. **The PostgreSQL examples weren't run,** because it isn't installed here. The settings and functions are from its documentation, except for `ALTER SYSTEM`, `pg_is_in_recovery`, `pg_wal_lsn_diff`, `pg_reload_conf` and the value `local`, which are _(general)_. _Recommended._

4. **Only Shop 3 has a wire to the Orders copy.** The other two write there as well after a change-over, but those wires would cross something. _Recommended._ Alternative: draw them, with crossings.

5. **Step 7 has the most badges:** five at a time, twice, with short texts. It's the only step where everything happens at once, and that's the point. _Recommended._ Alternative: only two parts per town.

6. **The Front door's spare stays an open question** in the scene. The text answers it. An eighth part would only be needed for this one step. _Recommended._

7. **GitLab's outage is mentioned by name.** The company published the report itself, and no person is named. _Recommended,_ because a true story says more than a made-up one.

8. **The football team tells the whole story,** and the two children with the books tell the part about the database. _Recommended._

9. **Boundaries:** Fault Tolerance has the causes that stop several copies, and two in charge; Distributed Caching has copies of a cache; Idempotency has sending an order twice. Health Checks, Availability and Reliability, Disaster Recovery, Replication, and Load Balancing will come later. _Recommended._

10. **Not covered** (one line at most, or not at all): how a group of databases chooses a new primary, several primaries at once, splitting data up (sharding), how much data and time you may lose (RPO and RTO), how to work out availability in percent, and hardware such as double power supplies. _Recommended._
