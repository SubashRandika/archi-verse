# Module script: Availability and Reliability, "Fresh bread, every day?"

- **Status:** Script approved (2026-12-27, all ten review items) and built (2026-12-27), Phase 7.
- **Plan approved** 2026-12-27, with all eight decisions:
  - eight steps in three chapters, and two scenarios: "The budget runs out" (from step 5) and "Same outage, different hour" (from step 3);
  - the example and the story are the same: Mia's bakery takes orders online, and Kai orders bread;
  - "reliable" means that it does the right thing, whenever it's needed, over time, and the text says that sources differ;
  - a month always has 30 days;
  - counting requests is the main way to measure, and minutes are the simpler first picture;
  - one-line pointers, not lessons, for Redundancy, Health Checks, Timeout Handling and Graceful Degradation. Disaster Recovery, Observability and Metrics will come later;
  - a tryout on this computer only, and whole months are worked out, not measured;
  - a fact check against five downloaded pages.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **Node 22**, with small local servers: `.playwright-mcp/ar-tryout/`. The numbers are from two complete runs. If they differed, both are given.
- **Fact check (2026-12-27)**, against pages saved in `.playwright-mcp/ar-facts/`:
  - _(SRE book, SLOs)_: "Service Level Objectives".
  - _(SRE book, risk)_: "Embracing Risk".
  - _(SRE workbook)_: "Error Budget Policy".
  - _(AWS docs)_: "Availability", in the Reliability Pillar. The page says that it's kept for reference, and that newer advice is in the Well-Architected Framework.
  - _(AWS SLA)_: "Amazon Compute Service Level Agreement", last updated on 25 May 2022.
- _(general)_ marks well-known practice without a saved source. _(worked out)_ marks plain arithmetic.

## Changes from the plan

- **What the sources changed:** AWS already counts "does its job correctly" as part of _available_, so step 1 says that the words overlap. Orders that make no sense aren't counted at all in step 3. MTTR is "mean time to recover", as in the AWS docs.
- **Step 6 needs no spare part in the scene.** The second way to pay is cash at the counter, so the six approved parts are enough.

---

## Learning objectives

After this module, the learner can:

1. Tell "it's open" from "it does the right thing".
2. Turn a percentage into minutes per month.
3. Measure what customers get, instead of asking the server.
4. Tell a measurement (SLI), a goal (SLO) and a contract (SLA) apart.
5. Use an error budget to decide between new things and repairs.
6. Work out what parts in a row, and side by side, do to the number.
7. Choose between breaking less and mending faster.
8. Decide where one more nine is worth its price.

## The running example

| Thing        | Value (illustrative)                                                                   |
| ------------ | -------------------------------------------------------------------------------------- |
| The bakery   | Mia's bakery takes orders online. Kai orders a loaf of rye bread                       |
| The goal     | 99.9% of all orders are answered correctly within a second, over 30 days               |
| The month    | 1,000,000 orders in 30 days, so 1,000 may go wrong                                     |
| In the story | The same bakery, with a counter, an oven and a baker. The Scoreboard hangs on the wall |

## The scene

| Part            | Shape    | Label           | Role                                                 |
| --------------- | -------- | --------------- | ---------------------------------------------------- |
| Kai's page      | mobile   | Kai's page      | What Kai sees                                        |
| Front door      | gateway  | Front door      | Takes every order, and tells the Scoreboard about it |
| Order service   | service  | Order service   | Puts the order together                              |
| Payment service | service  | Payment service | Takes the money. It belongs to another company       |
| Orders DB       | database | Orders DB       | Every order                                          |
| Scoreboard      | document | Scoreboard      | Counts good and bad answers                          |

**Wires:** Kai's page → Front door; Front door → Scoreboard; Front door → Order service; Order service → Payment service; Order service → Orders DB. No wires cross.

**No engine change and no new shapes.**

---

## Chapter 1: What the words mean

### Step 1. Open, but wrong

**Scene:** Kai orders rye bread. The Front door is open, and passes the order on. The Order service answers at once (at the Order service: “here you are! ✓”). But it has mixed something up, and Kai gets white bread (red, at Kai's page: “white bread?! ✗”). The Scoreboard only counts whether somebody answered (at the Scoreboard: “answered: 100%”). So it looks as if everything's fine. Then Mia changes the rule (amber, at the Scoreboard: “right bread: 95%”). Now you can see the problem. The mix-up is repaired, and Kai orders again (at Kai's page: “rye bread ✓”).

#### Beginner

> The bakery's open. The light's on, and the door goes ding! "One rye bread, please." "Here you are!" But it's a white one. Open? Yes! Right? No! A good bakery is open, and it gives you the bread you asked for. Every day, not only on Mondays.

> **Like in real life:** a pen that you can always find, but that only writes sometimes.

#### Advanced

> - **The words overlap.** Taken strictly, available means that it does its agreed job successfully when somebody needs it (AWS docs). Then the wrong bread doesn't count, either. But many people only check if something answers _(general)_.
> - **Reliable** means here: it does the right thing, whenever it's needed, over time. If somebody uses one of the two words, ask what they count _(general)_.
> - **Was it the right answer?** Every system should care about that (SRE book, SLOs).
> - **An answer isn't always a good one.** Every 20th order got the wrong bread. All 1,000 orders were answered with `200`, but only 950 were right _(tried out)_.
> - **The other way round works, too.** A shop that's closed every night isn't always available. But if it does everything right while it's open, people rely on it _(general)_.
> - **The same percentage can feel different.** A few errors all the time, or everything gone at once: the number can be the same, but the damage isn't (SRE book, risk). See step 7.

> **Example:**
>
> ```text
> const orders = [
>   { status: 200, want: "rye",
>     got: "rye" },
>   { status: 200, want: "rye",
>     got: "white" },
> ];
>
> const answered = orders.filter(
>   (o) => o.status === 200);
> const right = answered.filter(
>   (o) => o.got === o.want);
>
> answered.length; // 2
> right.length;    // 1
> ```

**Terms:** Availability · Reliability

### Step 2. Counting the nines

**Scene:** Mia wants to know how much trouble a percentage allows. The Scoreboard works it out for 30 days, one line at a time (red, at the Scoreboard: “99%: 7 hours”; amber, at the Scoreboard: “99.9%: 43 minutes”; at the Scoreboard: “99.99%: 4 minutes”). Then the Order service stops for a moment (red, at the Order service: “stopped ✗”), and Kai has to wait (amber, at Kai's page: “closed? How long?”). Ten minutes later, it's back (at the Order service: “back after 10 min ✓”). That fits into three nines, but not into four (amber, at the Scoreboard: “99.98% this month”).

#### Beginner

> "We're nearly always open!" says the baker. Nearly? How much is nearly? With two nines, the bakery may be shut for a whole school day each month. With three nines, for one long cartoon. With four nines, only for as long as you brush your teeth, twice.

> **Like in real life:** "I'll be there in a minute." It helps to know which minute somebody means.

#### Advanced

> - **What a percentage allows in 30 days** _(worked out)_: 99% is 7.2 hours, 99.9% is 43.2 minutes, 99.99% is 4.3 minutes, and 99.999% is 26 seconds.
> - **People count the nines.** 99% is "2 nines", and 99.999% is "5 nines" (SRE book, SLOs).
> - **Each nine is ten times stricter,** although the number hardly changes (SRE book, risk).
> - **Always ask: in which time?** 43 minutes a month are about 8.8 hours a year. A yearly promise allows all of that on one day _(worked out)_.
> - **Four minutes are too short for people.** Until somebody has woken up and found the laptop, they're gone. So four nines need machines that notice and act by themselves _(general)_. See Health Checks.
> - **Do planned breaks count?** Some leave them out. AWS advises against that, because customers may want to come at exactly that time (AWS docs).

> **Example:**
>
> ```text
> const minutes = (goal, days = 30) =>
>   days * 24 * 60 * (1 - goal / 100);
>
> minutes(99).toFixed(1);     // 432.0
> minutes(99.9).toFixed(1);   // 43.2
> minutes(99.99).toFixed(1);  // 4.3
> minutes(99.999).toFixed(1); // 0.4
> ```

**Terms:** Nines · Downtime · Uptime

### Step 3. Ask the customers

**Scene:** the Scoreboard asks the Front door if it's open (at the Front door: “I’m open ✓”), and writes that down (at the Scoreboard: “open: 100%”). At the same time, the Payment service is broken (red, at the Payment service: “can’t take money ✗”). Kai can't order anything (red, at Kai's page: “order failed ✗”), but the Scoreboard still says 100%. So Mia has a better idea: the Front door reports how each order went (amber, at the Scoreboard: “good orders: 70%”). And an answer that takes forever isn't a good one, either (amber, at the Scoreboard: “good and quick: 53%”). The Payment service is repaired (at the Payment service: “works again ✓”), and Kai gets the bread (at Kai's page: “ordered ✓”).

#### Beginner

> "Is the bakery all right?" "Of course!" says the baker, behind the counter. But outside, there are children without any bread, because the till's stuck. Who should you ask? The children! Count how many go home with bread. Then you know.

> **Like in real life:** a cook asks "Was it good?", but looks at the plates. Empty ones don't lie.

#### Advanced

> - **SLI, a service level indicator,** is a number that says how good the service is, for example how many requests go well (SRE book, SLOs).
> - **The simplest form:** good orders divided by all orders that make sense. Then you only have to say what "good" means _(general)_.
> - **What the wrong question hides:** paying was broken for 3 of 10 seconds, and slow for 2 more. The front page was up 100% of the time. But only 70% of the orders were answered well, and only 53% within a second _(tried out)_.
> - **Measure near the customer.** If you only measure at the server, you miss some of what goes wrong for people (SRE book, SLOs).
> - **Not every error is yours.** Only well-formed requests count (SRE book, SLOs). An order for "minus three loaves" gets a `400`, and that's right. So it's left out.
> - **No average for speed.** An average hides the slow ones. Count how many are quick enough (SRE book, SLOs). See Timeout Handling.

> **Example:**
>
> ```text
> const valid = (o) => o.status !== 400;
> const good = (o) =>
>   o.status === 200 && o.ms <= 1000;
>
> function sli(orders) {
>   const all = orders.filter(valid);
>   const ok = all.filter(good);
>   return ok.length / all.length;
> }
>
> sli([
>   { status: 200, ms: 90 },   // good
>   { status: 200, ms: 120 },  // good
>   { status: 200, ms: 4000 }, // slow
>   { status: 500, ms: 20 },   // error
>   { status: 400, ms: 15 },   // skip
> ]); // 0.5
> ```

**Terms:** SLI (service level indicator) · Uptime check

---

## Chapter 2: Making a promise

### Step 4. A goal and a contract

**Scene:** Mia writes two numbers on the Scoreboard. The first one is only for the team (at the Scoreboard: “our goal: 99.9%”). The second one is for the customers, and it's a bit lower (at the Scoreboard: “our promise: 99.5%”). In the third week, some orders go wrong (amber, at the Order service: “some orders fail…”). The Scoreboard reports it (amber, at the Scoreboard: “99.7%: under our goal”). The promise isn't broken yet, so there's still time, and the Order service is repaired (at the Order service: “repaired ✓”). Without that gap, Kai would have been the first to notice. Now it's a normal day for Kai (at Kai's page: “ordered ✓”).

#### Beginner

> The baker tells everybody: "Your bread's ready at eight. If not, you get a bun for free!" But in the kitchen, it says: "Ready at half past seven!" Why? So that there's time if something goes wrong. The kitchen has a goal. The customers have a promise. And the bun is for when the promise breaks.

> **Like in real life:** you tell Grandma that you'll be there at three, but plan to be there at a quarter to.

#### Advanced

> - **SLO, a service level objective,** is the goal for an SLI. It should also say how it's measured (SRE book, SLOs).
> - **SLA, a service level agreement,** is a contract with the customers, and it says what happens if you miss it. Nothing happens? Then it's probably an SLO (SRE book, SLOs).
> - **Keep a gap.** A stricter goal inside gives you time to react before the promise breaks (SRE book, SLOs).
> - **A real contract:** Amazon promises 99.99% a month for servers that are spread over at least two data centre zones. Below that, you get 10% of the bill back as credit, below 99% it's 30%, and below 95% it's all of it. And you have to ask for it (AWS SLA, read on 27 December 2026).
> - **It isn't more than that.** The credit is the only thing you get (AWS SLA). Nobody pays for the bread that you couldn't sell.
> - **Don't be much better than your goal.** People get used to it, and rely on more than you've promised (SRE book, SLOs).

> **Example:**
>
> ```text
> const goal = 99.9;    // SLO, for us
> const promise = 99.5; // SLA, contract
>
> function whatNow(sli) {
>   if (sli >= goal) return "all good";
>   if (sli >= promise)
>     return "repair it now";
>   return "repair, and pay back";
> }
>
> whatNow(99.95); // all good
> whatNow(99.7); // repair it now
> whatNow(99.1); // repair, and pay back
> ```

**Terms:** SLO (service level objective) · SLA (service level agreement) · Service credit

### Step 5. A budget for mistakes

**Scene:** of a million orders, 99.9% have to go well. So 1,000 may go wrong, and the Scoreboard shows them as a budget (at the Scoreboard: “1,000 mistakes left”). Mia wants to bring out something new, and there's enough left (at the Order service: “new: birthday cakes!”). A few orders go wrong at first (amber, at Kai's page: “try again, please”), and that costs something (amber, at the Scoreboard: “800 mistakes left”). That's all right, because that's what the budget is for. Kai tries again, and gets a cake (at Kai's page: “birthday cake ✓”).

#### Beginner

> A baker who never wants to burn anything only ever bakes the same bread. How boring! So the baker gets ten biscuits a week that may go wrong. Now you can try something out. Star biscuits! Two are burnt, eight are left. And when they're all gone, you only bake what you know, until next week.

> **Like in real life:** a drawing pad with plenty of pages. You dare to draw more than on your very last sheet.

#### Advanced

> - **The error budget is what your goal leaves over:** 100% minus the SLO. With 99.9%, that's 0.1%. Of a million orders, that's 1,000 (SRE workbook).
> - **100% is probably never the right goal.** You can't reach it, and it's more than most people want or notice (SRE book, risk).
> - **It ends an old quarrel.** Some want new things, and others want peace and quiet. As long as there's budget, new things may come out (SRE book, risk).
> - **Watch how fast it goes.** If 5% of the orders fail, that's 50 times too fast. A budget for 30 days is then gone after 14.4 hours. That's called the burn rate _(worked out)_.
> - **Bad luck counts, too.** A network failure also uses up the budget (SRE book, risk). But what follows may depend on whose fault it was (SRE workbook).
> - **Agree beforehand** on what happens when it's used up. In the middle of an outage, it's too late for that _(general)_.

> **Example:**
>
> ```text
> const orders = 1_000_000; // 30 days
> const goal = 0.999;
> const allowed = 1 - goal;
>
> // the budget
> Math.round(orders * allowed); // 1000
>
> // 5% are failing now: hours left?
> const burn = 0.05 / allowed;
> burn.toFixed(0);              // 50
> (30 * 24 / burn).toFixed(1); // 14.4
> ```

**Terms:** Error budget · Burn rate · SLO (service level objective)

---

## Chapter 3: Changing the number

### Step 6. In a row, or side by side

**Scene:** for an order, everything has to work: the Order service, the Orders DB and the Payment service (at the Order service: “99%”; at the Orders DB: “99%”; at the Payment service: “99%”). But the Scoreboard shows less (amber, at the Scoreboard: “together: 97%”). Then the Payment service fails (red, at the Payment service: “not now ✗”), and Kai gets nothing (red, at Kai's page: “order failed ✗”). So Mia allows a second way to pay (at the Order service: “or pay at the counter”). The Payment service fails again. But now, Kai gets bread all the same (at Kai's page: “ordered, pay later ✓”), and the number goes up (at the Scoreboard: “together: 98%”).

#### Beginner

> For bread, you need flour and water and an oven. If only one of them's missing, there's no bread. That's "in a row". And how do you pay? With a card or with coins. If the card doesn't work, you take the coins. That's "side by side". "And" makes it harder. "Or" makes it easier.

> **Like in real life:** a chain breaks at its weakest link. But with two ropes, one may tear.

#### Advanced

> - **In a row, you multiply** (AWS docs). Three parts with 99% each make 97.03%. Measured: 97.0% in one run, 96.9% in the other _(tried out)_.
> - **Side by side, you multiply the failures** (AWS docs). Two with 99% each, and one is enough: 1% of 1%, so 99.99%. Measured: 1 of 20,000 failed in one run, and none in the other _(tried out)_.
> - **But only if they're independent** (AWS docs). If the same thing broke both, the second one didn't help at all: 99.1% and 99.0% _(tried out)_. The same power, the same update, the same mistake: then two count as one. See Redundancy.
> - **Hard or soft?** What you can't do without is a hard dependency. If your program can get around the failure, it's a soft one (AWS docs).
> - **So make hard ones soft.** If paying can wait, it isn't in the row any more. That's often cheaper than a spare _(general)_. See Graceful Degradation.

> **Example:**
>
> ```text
> const row = (...parts) =>
>   parts.reduce((a, p) => a * p, 1);
> const side = (...parts) =>
>   1 - row(...parts.map((p) => 1 - p));
>
> row(0.99, 0.99, 0.99).toFixed(4);
> // 0.9703
> side(0.99, 0.99).toFixed(4);
> // 0.9999
>
> const pay = side(0.99, 0.99);
> row(0.99, 0.99, pay).toFixed(4);
> // 0.9800
> ```

**Terms:** Hard dependency · Soft dependency · Independent failures

### Step 7. Break less, or mend faster

**Scene:** once a month, the Order service stops (red, at the Order service: “stopped ✗”). Somebody has to notice, find out why, and repair it, and that takes an hour (amber, at the Scoreboard: “60 minutes gone”). Kai's long gone by then (red, at Kai's page: “I’ll go elsewhere ✗”). Mia thinks about it. Stopping less often would be good, but difficult. So Mia makes the way back shorter, with an alarm and a button for the old version (at the Order service: “back to yesterday’s”). Next month, it stops again (red, at the Order service: “stopped again ✗”). But this time, only ten minutes are gone (at the Scoreboard: “10 minutes gone”), and Kai waits that long (at Kai's page: “ordered ✓”).

#### Beginner

> Crash! The tray's on the floor. You can learn to carry it better. That's good, but one day, it'll fall down again. So the baker also puts a brush and new dough right next to it. Sweep, roll, bake, done! Falling down is bad. Lying on the floor for a long time is worse.

> **Like in real life:** a bicycle with a puncture. Good tyres help. And so does a repair kit in your bag.

#### Advanced

> - **Two numbers make the percentage:** how long it runs between two failures (MTBF), and how long it takes to get back (MTTR). An estimate: 150 days between failures and 1 hour to get back make 99.97% (AWS docs). That's MTBF divided by MTBF plus MTTR.
> - **For one failure in 30 days** _(worked out)_: with 60 minutes for the repair, it's 99.86%. With 10 minutes, it's 99.98%.
> - **Both ways help.** In 20 seconds, a server broke twice for 2 seconds: 80% of the orders worked. Broken only once, it was 90%. Broken twice, but mended in half a second, it was 95% _(tried out)_.
> - **The repair starts with noticing.** Then come finding the cause and repairing it. Often the last part is the shortest _(general)_. See Health Checks.
> - **First stop the damage, then look for the cause.** About 70% of Google's outages come from changes (SRE workbook). So going back to yesterday's version often helps.
> - **Averages hide a lot.** Nine short outages and one long one have a nice average. The long one is what people remember _(general)_.

> **Example:**
>
> ```text
> const up = (between, repair) =>
>   100 * between / (between + repair);
>
> const month = 30 * 24 * 60; // minutes
>
> up(month, 60).toFixed(2);     // 99.86
> up(month, 10).toFixed(2);     // 99.98
> up(2 * month, 60).toFixed(2); // 99.93
> // half as often, but just as long
> ```

**Terms:** MTBF (mean time between failures) · MTTR (mean time to recover) · Rollback

### Step 8. The price of one more nine

**Scene:** somebody would like four nines for everything (at the Scoreboard: “99.99% for all?”). Then come the bills: a second Orders DB, and somebody who's awake at night (amber, at the Orders DB: “a spare, please”; amber, at the Order service: “somebody at night, too”). And Kai? Kai's phone has no signal in the lift, and doesn't notice any difference (amber, at Kai's page: “no signal…”). So Mia chooses for each thing (at the Order service: “orders: 99.95%”; at the Front door: “cake photos: 99%”). Kai gets the bread (at Kai's page: “ordered ✓”). One photo is missing, and that isn't so bad.

#### Beginner

> The baker could buy a second oven. And a third one! And somebody who sits next to them all night. Then there'd always be bread. But one loaf would cost as much as a bicycle. So the baker asks: what's really important? The bread! And the pretty picture in the window? If that's missing for a day, nobody goes hungry.

> **Like in real life:** you put on a helmet for riding a bike, not for reading a book.

#### Advanced

> - **The cost doesn't rise evenly.** One step up can cost a hundred times as much as the step before it (SRE book, risk).
> - **What's it worth?** A shop sells for 1,000,000 a year. From 99.9% to 99.99% is 0.09%, so about 900 a year. If the nine costs more, leave it (SRE book, risk).
> - **People can't feel everything.** With a phone that works 99% of the time, nobody can tell 99.99% from 99.999% (SRE book, risk).
> - **Money isn't everything.** Trust, safety and laws can be worth more than the sales you'd lose _(general)_.
> - **One goal for each thing people do** _(general)_. Typical goals: 99.9% for tools inside a company, 99.95% for online shops, and 99.999% for cash machines (AWS docs).
> - **Few goals, and loose at first.** It's better to make a goal stricter later than to have to take it back (SRE book, SLOs).

> **Example:**
>
> ```text
> const worth = (sales, from, to) =>
>   Math.round(sales * (to - from));
>
> const sales = 1_000_000; // a year
>
> worth(sales, 0.99, 0.999);    // 9000
> worth(sales, 0.999, 0.9999);  // 900
> worth(sales, 0.9999, 0.99999); // 90
> // each nine costs more,
> // and brings in less
> ```

**Terms:** Nines · Diminishing returns · SLO (service level objective)

---

## Scenarios

### Same outage, different hour (branches from step 3)

This scenario has two steps.

1. **Twenty minutes at night.**
   - _Scene:_ it's three o'clock in the morning. The Order service stops for 20 minutes (red, at the Order service: “stopped ✗”). Nearly everybody's asleep (at Kai's page: “zzz…”). The Scoreboard has two ways to count. By the clock, 20 minutes of the day are gone (amber, at the Scoreboard: “by the clock: 98.6%”). By orders, hardly anything happened (at the Scoreboard: “by orders: 99.8%”).
   - _Beginner:_ The bakery's door is stuck, at three o'clock at night. Outside, there's one cat. It didn't want any bread. In the morning, the door opens again, and nobody noticed a thing.
   - _Advanced:_ **Two ways to count:** minutes that it worked, or requests that went well. Google counts requests, because some part of its services is always up somewhere in the world (SRE book, risk). **A day squeezed into 24 seconds,** with few orders at night and many in the morning: 20 minutes without an answer at 3 a.m. lost 2 of about 915 orders. That's 99.8% by orders, and 98.6% by the clock _(tried out)_. **At night, few orders say little.** If two of three fail, it looks terrible, but it's two people _(general)_. And with no requests at all, that time counts as 100% available (AWS docs).
   - _Example:_

     ```text
     const day = 24 * 60; // minutes
     const clock = (down) =>
       (100 * (1 - down / day)).toFixed(1);
     const byOrders = (all, lost) =>
       (100 * (1 - lost / all)).toFixed(1);

     clock(20);        // 98.6
     byOrders(915, 2); // 99.8
     ```

   - _Everyday example:_ the swing's broken, but it's winter, and it's raining. Nobody's in the playground.
   - _Terms:_ Request-based SLI · Time-based SLI

2. **Twenty minutes in the rush.**
   - _Scene:_ the same again, but at eight in the morning, when everybody wants rolls (amber, at the Front door: “everybody’s here!”). The Order service stops for 20 minutes (red, at the Order service: “stopped ✗”), and Kai goes to school without breakfast (red, at Kai's page: “no rolls today ✗”). By the clock, it's exactly the same as at night (at the Scoreboard: “by the clock: 98.6%”). By orders, it isn't (red, at the Scoreboard: “by orders: 92.6%”).
   - _Beginner:_ The door's stuck again. But now it's breakfast time! Outside there's a long line, and everybody's hungry. It's just as long as at night. But this time, it's really bad.
   - _Advanced:_ **The same 20 minutes at 8 a.m.** lost 67 of 917 orders in one run, and 69 of 918 in the other. That's 92.7% and 92.5% by orders, and still 98.6% by the clock _(tried out)_. **So the clock can make things look better or worse than they were.** Orders show what people felt _(general)_. **It helps with planning, too:** risky changes belong in quiet hours, if somebody's awake to watch _(general)_. **What if there are no requests,** as with a job that runs once a night? Then count the pieces of work that it got done (SRE book, risk).
   - _Example:_

     ```text
     at night     915 orders,  2 lost
     in the rush  917 orders, 67 lost

     by the clock  98.6%  and  98.6%
     by orders     99.8%  and  92.7%
     ```

   - _Everyday example:_ the only toilet is locked for 20 minutes. During the lesson, or in the break? Ask the children which was worse.
   - _Terms:_ Request-based SLI · Peak load

### The budget runs out (branches from step 5)

This scenario has two steps.

1. **All at once, for everybody.**
   - _Scene:_ the new Order service goes out to everybody on the same day (at the Order service: “new version for all!”). It has a mistake in it, and one order in 20 fails (red, at Kai's page: “order failed ✗”). Nobody looks at the Scoreboard. After a day, it's all gone (red, at the Scoreboard: “budget: 0 left ✗”). So now there's a rule: nothing new until it's better (amber, at the Order service: “only repairs now”).
   - _Beginner:_ The baker tries out a new recipe, with all the dough at once. Oh dear, too much salt! All the biscuits that may go wrong this week are gone. "Stop!" says the baker. "First we'll find out why. Then we'll try something new."
   - _Advanced:_ **How quickly it goes:** a million orders in 30 days are about 33,333 a day. If 5% of them fail for one day, that's 1,667. The budget was 1,000 _(worked out)_. **A rule that's agreed beforehand:** in Google's example, if the budget of the last four weeks is used up, nothing comes out except the most urgent repairs and security fixes (SRE workbook). **It isn't a punishment.** It gives the team permission to work only on reliability (SRE workbook). **And afterwards, write down what happened.** In that example, a single outage that costs more than 20% of the budget is enough for that (SRE workbook).
   - _Example:_

     ```text
     const aDay = 1_000_000 / 30;
     const failed =
       Math.round(aDay * 0.05);

     const left = 1000 - failed;
     const mayRelease = (kind) =>
       left > 0 || kind === "repair" ||
       kind === "security";

     failed;                 // 1667
     mayRelease("new cake"); // false
     mayRelease("repair");   // true
     ```

   - _Everyday example:_ your pocket money's gone by Monday. No sweets until Saturday, but you still get a plaster if you fall over.
   - _Terms:_ Error budget policy · Release freeze

2. **First a small tray.**
   - _Scene:_ the next new version only goes to one customer in ten at first (at the Order service: “new version for 1 in 10”). It has a mistake, too (amber, at Kai's page: “try again, please”). But after an hour, the Scoreboard notices (amber, at the Scoreboard: “it’s going too fast!”). The Order service goes back to the old version (at the Order service: “back to yesterday’s ✓”). Kai can order again (at Kai's page: “ordered ✓”), and nearly the whole budget is still there (at the Scoreboard: “993 mistakes left”).
   - _Beginner:_ This time, the baker bakes only one small tray. And tastes one! Bah, salty. One tray is gone, but there's lots of dough left. The next one tastes wonderful. Now for the big trays!
   - _Advanced:_ **The same mistake, but smaller and shorter:** 1 in 10 customers, for one hour, with 5% errors. That's about 7 orders instead of 1,667 _(worked out)_. **Two things made it cheap:** few people had it, and somebody noticed quickly _(general)_. **An alarm on the burn rate** calls you when the budget is going too fast. A single error doesn't wake anybody up _(general)_. **Trying something out on a few people first** is called canarying (SRE book, risk). It'll have a lesson of its own.
   - _Example:_

     ```text
     const perHour = 1_000_000 / 30 / 24;

     const lost = (share, hours) =>
       Math.round(
         perHour * hours * share * 0.05);

     lost(1, 24);  // 1667  all, a day
     lost(0.1, 1); // 7     a few, an hour
     ```

   - _Everyday example:_ you put one toe in the water before you jump in.
   - _Terms:_ Canary release · Burn rate · Rollback

---

## Components

### Kai's page (mobile)

- **Purpose:**
  - _Beginner:_ the child at the counter. Is the right bread in the bag? That's what counts.
  - _Advanced:_ the shop's page on Kai's phone. Good or bad is decided here, not on the server.
- **Technologies:** HTML, CSS and JavaScript.

### Front door (gateway)

- **Purpose:**
  - _Beginner:_ the door that goes ding! It sees everybody who comes in, and how they go out again.
  - _Advanced:_ every order comes through here, so it's a good place to count good and bad answers. It doesn't see orders that got lost on the way to it.
- **Technologies:** NGINX; HAProxy; a cloud load balancer.

### Order service (service)

- **Purpose:**
  - _Beginner:_ the baker, who puts everything together.
  - _Advanced:_ needs the Orders DB and a way to pay. Everything it can't do without lowers its own number.
- **Technologies:** Node.js; containers.

### Payment service (service)

- **Purpose:**
  - _Beginner:_ the machine for paying by card. The bakery can't repair it.
  - _Advanced:_ belongs to another company, which has its own SLA. Customers don't care whose fault it is.
- **Technologies:** a payment provider's API over HTTPS.

### Orders DB (database)

- **Purpose:**
  - _Beginner:_ the big book with all the orders.
  - _Advanced:_ without it, nobody can order. That makes it part of every row, so a spare is worth the most here.
- **Technologies:** PostgreSQL; MySQL; a managed cloud database.

### Scoreboard (document)

- **Purpose:**
  - _Beginner:_ the board on the wall, with a line for each child who went home with the right bread.
  - _Advanced:_ counts good orders and all orders, compares them with the goal, and shows how much of the error budget is left.
- **Technologies:** Prometheus; Grafana; a cloud's monitoring service.

## Glossary (all terms used above)

Availability · Reliability · Nines · Downtime · Uptime · SLI (service level indicator) · Uptime check · SLO (service level objective) · SLA (service level agreement) · Service credit · Error budget · Burn rate · Hard dependency · Soft dependency · Independent failures · MTBF (mean time between failures) · MTTR (mean time to recover) · Rollback · Diminishing returns · Request-based SLI · Time-based SLI · Peak load · Error budget policy · Release freeze · Canary release

## Measured (Node 22, 2026-12-27)

| What                                                        | What happened, in run 1 and run 2              |
| ----------------------------------------------------------- | ---------------------------------------------- |
| Every 20th order is the wrong bread                         | 1,000 of 1,000 answered, 950 right, both times |
| Paying broken for 3 of 10 s, slow for 2 more: front page up | 40 of 40, both times                           |
| The same: orders answered well                              | 349 of 499 and 350 of 500                      |
| The same: within a second                                   | 265 of 499 and 265 of 500                      |
| One part that's right 99% of the time                       | 19,780 and 19,784 of 20,000                    |
| Three in a row, all needed                                  | 19,393 and 19,387 of 20,000                    |
| Two side by side, one is enough                             | 19,999 and 20,000 of 20,000                    |
| Two side by side, but the same thing breaks both            | 19,825 and 19,791 of 20,000                    |
| Breaks twice in 20 s, mended in 2 s                         | 799 and 800 of 1,000                           |
| Breaks once, mended in 2 s                                  | 900 of 1,000, both times                       |
| Breaks twice, mended in 0.5 s                               | 947 of 999 and 950 of 1,000                    |
| A day in 24 s, down for 20 minutes at 3 a.m.                | 2 of 919 and 2 of 915 lost                     |
| The same at 8 a.m.                                          | 67 of 917 and 69 of 918 lost                   |

**How it was measured:** small servers in one program, on this computer. "Right 99% of the time" is a dice roll for each request. "Mended" means that the server gives good answers again. In the squeezed day, a second is an hour: 6 orders a second at night, 200 from 7 to 9 a.m., and 30 for the rest of the day.

## Review

1. **Sources.** The five pages that you approved were downloaded and read. Every claim has a source, was tried out here, was worked out, or is marked _(general)_. _Recommended: keep it._

2. **"Available" and "reliable" overlap.** AWS already counts doing the job correctly as part of _available_. Step 1 says so, and then explains how this lesson uses the two words. _Recommended._ Alternative: use _reliable_ only as "doesn't fail often".

3. **A real contract with real numbers** (Amazon's, in step 4), with the date on which it was read, because it can change. _Recommended._ Alternative: only say that you get a part back.

4. **The AWS page is an older one.** It says itself that it's kept for reference. The definitions and formulas used here are basic ones, and the arithmetic was checked. _Recommended._

5. **Failures were much more frequent in the tryout than in real life,** so that they could be counted within a minute. The text gives the real measured numbers, and works out whole months. _Recommended._

6. **"Pay at the counter" is the second way to pay** in step 6. So no part had to be added, and it also shows how to need less. _Recommended._

7. **Orders that make no sense aren't counted** in step 3, neither as good nor as bad, as in Google's definition. _Recommended._

8. **The bakery is both the example and the story.** In earlier lessons, those were two different things. Here, "is the right bread in the bag?" needs no second story. _Recommended._

9. **Boundaries:** Redundancy has the spares, Health Checks has noticing, Timeout Handling has slow answers and percentiles, and Graceful Degradation has doing without a part. Disaster Recovery, Observability, Metrics and Canary Deployment will come later. _Recommended._

10. **Not covered** (one line at most, or not at all): how to set up alarms on the burn rate, how safely data is kept (durability), several goals in one contract, how to work out a goal with statistics, and planned outages on purpose. _Recommended._
