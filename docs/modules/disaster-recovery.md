# Module script: Disaster Recovery, "The whole castle is gone"

- **Status:** Script approved (2026-12-27, all ten review items) and built (2026-12-27), Phase 7.
- **Plan approved** 2026-12-27, with all eight decisions:
  - the story is a castle of building blocks, and the example is Mia's online shop, where Kai orders a lamp;
  - eight steps in three chapters, and two scenarios: "The locked files" (from step 4) and "The mistake nobody noticed" (from step 2);
  - how much may be lost, and how long it may take, come before any technology;
  - the attack is shown only from the defender's side;
  - one-line pointers, not lessons, for Redundancy, Health Checks, and Availability and Reliability. How databases copy data stays for Replication;
  - a tryout on this computer only, with a real SQLite database and made-up orders;
  - more words to search for: "restore", "failover site", "3-2-1" and "ransomware";
  - a fact check against five public pages, and the GitLab report that's already saved.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **Node 22** and its built-in SQLite: `.playwright-mcp/dr-tryout/`. The numbers are from two complete runs. If they differed, both are given.
- **Fact check (2026-12-27)**, against pages saved in `.playwright-mcp/dr-facts/`:
  - _(AWS docs)_: "Disaster recovery options in the cloud", and "Disaster Recovery (DR) objectives" in the Reliability Pillar. The second page says that it's kept for reference, and that newer advice is in the Well-Architected Framework.
  - _(SRE book)_: "Data Integrity: What You Read Is What You Wrote".
  - _(CISA)_: "#StopRansomware Guide".
  - _(SQLite docs)_: "How To Corrupt An SQLite Database File".
  - _(GitLab)_: the report about the outage on 31 January 2017, saved for an earlier lesson.
- _(general)_ marks well-known practice without a saved source. _(worked out)_ marks plain arithmetic.

## Changes from the plan

- **What the sources changed:** AWS's page shows the times for the four ways only in a picture, so step 6 marks them _(general)_. The CISA guide doesn't say that paying is no guarantee, so that's marked _(general)_, too. Two real cases from Google were added, in step 7 and in the second scenario.
- **GitLab's way of avoiding double numbers** is in step 8. It wasn't in the plan.

---

## Learning objectives

After this module, the learner can:

1. Tell an ordinary failure from a disaster.
2. Say how much data may be lost (RPO), and how often to copy it.
3. Say how long it may take to work again (RTO), and add up the parts.
4. Keep backups where the same disaster can't reach them.
5. Prove that a backup is any good, by restoring it.
6. Choose between four ways to be ready, by speed and price.
7. Write a plan that works in the middle of the night, and practise it.
8. Go back to the main site without losing the new orders.

## The running example

| Thing        | Value (illustrative)                                                                                       |
| ------------ | ---------------------------------------------------------------------------------------------------------- |
| The shop     | Mia's online shop. Kai orders a lamp                                                                       |
| The goals    | Lose 5 minutes of orders at most (RPO), and sell again within 4 hours (RTO)                                |
| The places   | A main site, a second site, and a backup store. Each is in a different town                                |
| In the story | A castle of building blocks. If it's gone, there are still a photo and the building instructions elsewhere |

## The scene

| Part         | Shape    | Label        | Role                                               |
| ------------ | -------- | ------------ | -------------------------------------------------- |
| Kai's page   | mobile   | Kai's page   | What Kai sees                                      |
| Front door   | gateway  | Front door   | The shop's address. It sends everybody to one site |
| Main site    | service  | Main site    | Where the shop normally runs                       |
| Second site  | service  | Second site  | Another place, with a database of its own          |
| Orders DB    | database | Orders DB    | Every order. It stands at the main site            |
| Backup store | bucket   | Backup store | Copies from earlier, far away from both            |

**Wires:** Kai's page → Front door; Front door → Main site; Front door → Second site; Main site → Orders DB; Orders DB → Backup store; Backup store → Second site. No wires cross.

**No engine change and no new shapes.**

---

## Chapter 1: What can be lost

### Step 1. The whole castle is gone

**Scene:** a machine at the Main site breaks (amber, at the Main site: “one machine broke…”). A spare takes over (at the Main site: “the spare took over ✓”), and Kai doesn't notice a thing. But then water comes into the building (red, at the Main site: “under water ✗”). The Orders DB stood right there (red, at the Orders DB: “gone, too ✗”), and so did all the spares. The Front door can't reach anybody (red, at Kai's page: “shop not found ✗”). What's left? In another town, there's a copy (at the Backup store: “last night’s copy ✓”), and a dry room with nothing in it (amber, at the Second site: “empty, but dry”). How does that become a shop again?

#### Beginner

> Oops, a tower's fallen off the castle! Never mind, there are more blocks. Up it goes again. But then somebody tips over the paddling pool. Splash! The whole room's under water. The castle's gone, and so are all the spare blocks. What have you still got? A photo at Grandma's house, and the building instructions.

> **Like in real life:** a button's come off your coat. That's a pity. But it isn't the same as the whole coat being gone.

#### Advanced

> - **A failure or a disaster?** If one machine breaks, a spare takes over. A disaster takes the whole place, together with its spares _(general)_. See Redundancy.
> - **It needn't be a flood.** Large technical failures, attacks and mistakes count, too (AWS docs). In 2017, somebody at GitLab wanted to empty a folder on the second database server, but did it on the main one. After a second or two, about 300 GB were gone (GitLab).
> - **A backup of the data is only one part.** Programs, settings and the way that machines are set up have to come back, too (AWS docs). And so do passwords, and people who know how _(general)_.
> - **What can you make again?** Programs are in the source code store, and machines can be bought. But an order exists only once, so it's the first thing to protect _(general)_.
> - **Without any backup,** a shop that sold for 5.7 seconds lost all 285 orders _(tried out)_.

> **Example:**
>
> ```text
> const parts = [
>   { what: "program", again: true },
>   { what: "machine", again: true },
>   { what: "orders", again: false },
> ];
>
> // what can't be made again?
> parts.filter((p) => !p.again)
>   .map((p) => p.what); // ["orders"]
> ```

**Terms:** Disaster · Disaster recovery (DR) · Backup

### Step 2. How much may you lose?

**Scene:** every night, a copy of all orders goes to the Backup store (at the Backup store: “copy from midnight”). At five in the afternoon, Kai orders a lamp (at the Orders DB: “Kai’s lamp: saved ✓”). At six, the Main site is gone (red, at the Main site: “gone ✗”). The copy's still there, but it's from midnight, so 18 hours are missing (amber, at the Backup store: “18 hours missing”). Nobody knows about the lamp any more (red, at Kai's page: “what lamp? ✗”). So Mia decides how much may be lost next time (at the Orders DB: “5 minutes, no more”), and that's how often it's copied now (at the Backup store: “copy every 5 min ✓”). When it happens again, Kai's lamp is in the copy (at Kai's page: “lamp: on its way ✓”).

#### Beginner

> Every evening, you take a photo of the castle. Today, you've built a dragon's tower. And then, splash! You look at the photo. It's from yesterday, and there's no dragon's tower on it. If you'd taken a photo every time you finished a tower, only the last one would be missing. So ask first: how much am I ready to build again?

> **Like in real life:** you're painting on a tablet, and the battery dies. When did you last tap on "Save"?

#### Advanced

> - **RPO, the recovery point objective,** says how much time may lie between the last copy and the disaster. So it's the most that you may lose, in minutes (AWS docs).
> - **It's a goal, and not a measurement.** The organization sets it (AWS docs), because it knows what an hour of orders is worth.
> - **How often you copy decides** (AWS docs). 50 orders a second, and then everything's gone. With a copy every 2.5 seconds, 39 and 38 orders were lost. With one every half second, it was 7 and 5. If each order was sent on at once, none was _(tried out)_.
> - **Add the time for copying.** A copy only counts when it's arrived. If it starts every hour and takes ten minutes, you can lose 70 minutes _(worked out)_.
> - **Not everything needs the same goal.** Orders: a few minutes. Product photos: a day will do _(general)_.

> **Example:**
>
> ```text
> // the most you can lose, in minutes
> const worst = (every, takes) =>
>   every + takes;
>
> worst(24 * 60, 30); // 1470
> worst(60, 10);      // 70
> worst(5, 1);        // 6
> // so 5 minutes at most needs
> // a copy every 4 minutes
> worst(4, 1);        // 5
> ```

**Terms:** RPO (recovery point objective) · Backup

### Step 3. How long may it take?

**Scene:** the Main site is gone (red, at the Main site: “gone ✗”), but the copy is fine. So everything's all right? Kai can't buy anything (amber, at Kai's page: “closed. How long?”). First somebody has to notice, and decide (amber, at the Front door: “30 min: what now?”). Then all the data has to be fetched (amber, at the Backup store: “2 h: fetching it all”). Then the shop is built up again (amber, at the Second site: “1 h: building it up”), and somebody checks it (amber, at the Second site: “30 min: checking it”). Now it's open (at the Second site: “back at work after 4 h ✓”), and Kai buys the lamp (at Kai's page: “ordered ✓”).

#### Beginner

> The photo's still there. Hooray! But you can't play in a photo. You've got to find blocks, carry them up the stairs, build, and see if the gate opens. "How long will it take?" ask the knights. They want to go to bed! So agree on it before anything happens: by dinner time, the castle's up again.

> **Like in real life:** your ice cream's fallen into the sand. There's more at the kiosk, but you've still got to walk there and stand in line.

#### Advanced

> - **RTO, the recovery time objective,** says how long it may take, at most, from the moment it stops until it works again (AWS docs).
> - **The clock's running before anybody does anything.** Noticing and deciding count, too _(general)_. See Health Checks.
> - **Checking can take longer than fetching.** For a million orders (55 MB), copying the file took 21 and 23 ms. The database's check took 171 and 167 ms _(tried out)_.
> - **Large data takes its time.** 2 TB over a line with 1 Gbit/s take at least 4.4 hours. Then a goal of 4 hours can't be met, however good the plan is _(worked out)_.
> - **It's happened.** After its outage, GitLab needed about 18 hours only to copy the data back, because it was on slow disks (GitLab).
> - **RPO and RTO are two different questions.** You can lose nothing and still be closed for a day _(general)_.

> **Example:**
>
> ```text
> const hours = (tb, gbit) =>
>   tb * 8000 / gbit / 3600;
>
> hours(2, 1).toFixed(1);  // 4.4
> hours(2, 10).toFixed(1); // 0.4
>
> // decide, fetch, build, check
> const total = (fetch) =>
>   0.5 + fetch + 1 + 0.5;
>
> total(hours(2, 1)).toFixed(1);  // 6.4
> total(hours(2, 10)).toFixed(1); // 2.4
> ```

**Terms:** RTO (recovery time objective) · Restore

---

## Chapter 2: Backups you can trust

### Step 4. Keep one somewhere else

**Scene:** there's a copy, but it's in the same building (at the Main site: “backup: in the cellar”). Then the water comes (red, at the Main site: “under water ✗”). The Orders DB is gone (red, at the Orders DB: “gone, too ✗”), and so is the copy (red, at the Main site: “backup: wet, too ✗”). Kai's order can't be found anywhere (red, at Kai's page: “what lamp? ✗”). From now on, each copy goes to the Backup store in another town (at the Backup store: “far away and dry ✓”). When the water comes back, the Second site gets everything from there (at the Second site: “all orders are here ✓”), and Kai gets the lamp (at Kai's page: “lamp: on its way ✓”).

#### Beginner

> You took a photo of the castle. Clever! And where did you put it? In the castle, under the king's bed. Splash! Now the photo's gone as well. So give one to Grandma. Grandma lives far away, and nobody's paddling pool reaches that far.

> **Like in real life:** the tin opener is inside the tin. It's very safe there, and no use to anybody.

#### Advanced

> - **The 3-2-1 rule:** three copies of the data, on two kinds of storage, and one of them somewhere else. The original counts as one _(general)_.
> - **"Somewhere else" isn't only a place.** Use another account, too. That helps if somebody gets into the shop's own one (AWS docs). See the scenario "The locked files".
> - **Don't just copy the database's file.** We copied it 20 times while orders were changing, and all 20 copies were damaged. The database's own backup worked 20 times out of 20 _(tried out)_. SQLite explains why: such a copy can be partly old and partly new (SQLite docs).
> - **Lock the contents.** A backup holds every customer's address. So encrypt it (CISA), and keep the password for it somewhere else, too. If that's lost, so is the backup _(general)_.
> - **The same region isn't far away.** Two buildings in one town can have the same flood and the same power cut _(general)_.

> **Example:**
>
> ```text
> const copies = [ // original included
>   { on: "disk", at: "main site" },
>   { on: "tape", at: "main site" },
>   { on: "cloud", at: "far away" },
> ];
> const kinds = (key) => new Set(
>   copies.map((c) => c[key])).size;
>
> copies.length >= 3; // true
> kinds("on") >= 2;   // true
> kinds("at") >= 2;   // true
> ```

**Terms:** 3-2-1 rule · Offsite backup · Encryption at rest

### Step 5. Try to rebuild it

**Scene:** every night, the Backup store says the same thing (at the Backup store: “backup done ✓”). Everybody's pleased, and nobody looks. Then the Orders DB is gone (red, at the Orders DB: “gone ✗”), and the copy is opened for the first time (red, at the Backup store: “0 orders inside ✗”). Kai's order is lost (red, at Kai's page: “what lamp? ✗”). After that, Mia does it differently. Every week, the Second site builds a shop from the newest copy (amber, at the Second site: “trying it out…”), counts the orders (at the Second site: “9,214 orders ✓”), and looks at how old the newest one is (at the Second site: “newest: 5 min old ✓”). Next time, it's just one more try, and Kai's order is there (at Kai's page: “lamp: on its way ✓”).

#### Beginner

> Click! Every evening, the camera says: "Photo taken!" Then the castle's gone, and you get out the photos. All black! The lens cap was on, all the time. And nobody ever looked. So every Sunday, build a tiny castle from the newest photo. If that works, it's a good photo.

> **Like in real life:** before you go on the boat, you put on the life jacket once. In the water, it's too late to find out that the strap's missing.

#### Advanced

> - **Nobody wants backups. What people want is a restore** (SRE book).
> - **"Done" only means that a program has finished.** It says nothing about what's in the file _(general)_.
> - **Which check finds a bad backup?** We made five: empty, cut in half, damaged inside, nine days old, and without any orders. "There's a file" found none of them. "It isn't empty" found one. The database's own check found two, and called the empty file "ok". Restoring it, counting, and looking at the newest order found all five _(tried out)_.
> - **It's happened.** GitLab's nightly backup used the wrong version of a program and stopped with an error. The storage was empty. The warnings had been sent by email, and were rejected (GitLab).
> - **Let a machine do it,** all the time, and raise the alarm if it doesn't report a success. You only know that you can restore something if you really do it (SRE book).
> - **You get a real number, too:** how long a restore takes. Compare it with your RTO _(general)_.

> **Example:**
>
> ```text
> function look(copy) {
>   if (!copy.opens) return "broken";
>   if (copy.orders < 1000)
>     return "too few";
>   if (copy.age > 60) // minutes
>     return "too old";
>   return "good";
> }
> const ok = {
>   opens: true, orders: 9214, age: 5 };
>
> look(ok);                   // good
> look({ ...ok, orders: 0 }); // too few
> look({ ...ok, age: 900 });  // too old
> ```

**Terms:** Restore test · Restore · Integrity check

---

## Chapter 3: Getting going again

### Step 6. Four ways to be ready

**Scene:** how ready should the Second site be? There are four ways, and each one is faster than the one before it. With only a copy in the Backup store, it takes hours (amber, at the Second site: “only a copy: hours”). If the data's already there, it takes about half an hour (amber, at the Second site: “data ready: 30 minutes”). If a small shop is always running there, it takes minutes (at the Second site: “small, but on: minutes”). And if both shops are always open, it hardly takes any time (at the Second site: “both open: seconds”). But that costs nearly twice as much (amber, at the Main site: “paying for two shops”). Mia chooses the third way. Then the Main site is gone (red, at the Main site: “gone ✗”), the Front door sends everybody to the Second site (at the Front door: “now to the second site”), and Kai only waits for a few minutes (at Kai's page: “ordered ✓”).

#### Beginner

> The knights need a second castle. One: Grandma has a photo, and the blocks are still in the shop. Two: Grandma has a box with all the blocks. Three: Grandma has a small castle that's already standing. Four: Grandma has one just as big as yours, and you play in both. With number four, the knights just walk across. But you need twice as many blocks!

> **Like in real life:** a garden party, and it might rain. Do you know the phone number of a hall, or are the tables already set in there?

#### Advanced

> - **Backup and restore:** only the data is somewhere else. Everything else is built up after the disaster. It costs the least (AWS docs), and takes hours _(general)_.
> - **Pilot light:** the data's already there and up to date, but the shop is switched off. So it can't answer anybody until it's switched on (AWS docs). That takes tens of minutes _(general)_.
> - **Warm standby:** a small shop is always running. It can answer at once, but not everybody, so it has to get bigger (AWS docs). That takes minutes _(general)_.
> - **Multi-site active/active:** both serve customers all the time. There's hardly any wait, but it's the most expensive and the most complicated (AWS docs).
> - **The same order in a small test,** with a million orders: the first new order came after 377 and 361 ms with only a backup, after 179 and 182 ms with the data ready, and after 37 and 33 ms with a shop that was running _(tried out)_. Real shops need longer, because machines, networks and people are involved.
> - **Even the fourth way needs backups,** because deleted or damaged data is deleted or damaged at both sites (AWS docs).

> **Example:**
>
> ```text
> // name, minutes, price per month
> // made-up numbers, cheapest first
> const ways = [
>   ["backup and restore", 240, 50],
>   ["pilot light", 30, 300],
>   ["warm standby", 5, 900],
>   ["active/active", 0, 2000],
> ];
> const cheapest = (rto) =>
>   ways.find((w) => w[1] <= rto)[0];
>
> cheapest(480); // backup and restore
> cheapest(60);  // pilot light
> cheapest(10);  // warm standby
> ```

**Terms:** Backup and restore · Pilot light · Warm standby · Multi-site active/active

### Step 7. A plan, and practice

**Scene:** in the middle of the night, the Main site is gone (red, at the Main site: “gone ✗”). The Second site is ready (at the Second site: “I’m ready…”), but nobody knows who may send the customers there (amber, at the Front door: “who may switch over?”). And where are the instructions? (red, at the Main site: “the plan was in here ✗”). Kai waits (amber, at Kai's page: “still closed…”). The next day, Mia writes a new plan, and puts a copy somewhere else (at the Backup store: “the plan’s here, too ✓”). On a quiet Tuesday, everybody practises (amber, at the Second site: “practice: 3 steps wrong”), and once more (at the Second site: “practice: 40 minutes ✓”). Then it happens again. This time, it's clear who decides (at the Front door: “Mia says: switch! ✓”), and Kai can buy the lamp (at Kai's page: “ordered ✓”).

#### Beginner

> Splash! Everybody shouts. You run for a towel. Your sister runs for a towel, too. And nobody rings Grandma! So now there's a list on the kitchen door. One: towels, that's you. Two: ring Grandma, that's your sister. Three: carry blocks, that's Dad. And on Sundays, you all play "Splash!", but without any water.

> **Like in real life:** before a play, everybody rehearses. On the big night, you know where to stand.

#### Advanced

> - **A runbook has all the steps in order,** so exact that somebody else can do it, tired, at three in the morning _(general)_.
> - **Write down who decides.** Switching over costs some time and some data, even if it was a false alarm. So often a person decides, and a machine does all the steps, like at the push of a button (AWS docs).
> - **What comes first?** The shop needs a login and data, and both need a network. Start in that order, and leave the nice extras for later _(general)_.
> - **The plan mustn't be lost, too.** Keep a copy on paper and one that works offline (CISA). That goes for passwords and phone numbers as well _(general)_.
> - **Practice pays off.** In 2011, Gmail lost a lot of mail, and got it back from tape. The team could say beforehand how long it would take, and was only a few hours out, because they'd practised it many times (SRE book).
> - **After each practice, repair the plan.** Things change: last year's server names are no help today _(general)_.

> **Example:**
>
> ```text
> const needs = {
>   shop: ["data", "login"],
>   login: ["network"],
>   data: ["network"],
>   network: [],
> };
> const order = [];
> function start(part) {
>   needs[part].forEach(start);
>   if (!order.includes(part))
>     order.push(part);
> }
> const all = start("shop");
>
> order.join(", ");
> // network, data, login, shop
> ```

**Terms:** Runbook · Failover · Disaster recovery drill

### Step 8. The way back home

**Scene:** this time, it was only the power, and the Second site has been selling since yesterday (at the Second site: “selling since yesterday”). Now the lights are on again (at the Main site: “power’s back!”). Straight home, then? No! The Orders DB only knows the old orders (amber, at the Orders DB: “I stop at order 300”). And order 301 exists twice, once from just before the power cut and once from the Second site (red, at the Orders DB: “two orders are 301 ✗”). So Mia gives each site a letter (at the Second site: “mine start with B ✓”). First, all the new orders are carried home (amber, at the Backup store: “carrying them home…”), until nothing's missing (at the Orders DB: “all orders are here ✓”). Only then does the Front door switch back (at the Front door: “to the main site again”), and Kai's lamp isn't lost on the way (at Kai's page: “lamp: on its way ✓”).

#### Beginner

> The room's dry again. Let's go home! But wait: at Grandma's, you've built a new dragon's tower. If you just run home and go on playing, it isn't there. So first, take a photo at Grandma's. Then build the dragon's tower at home. And when nothing's missing any more, Grandma puts the blocks away.

> **Like in real life:** at the end of the holiday, you pack what you brought with you, and also the shells that you found there.

#### Advanced

> - **Going back is called failback.** It's a move of its own, and needs a plan of its own _(general)_.
> - **The direction has turned round.** During the disaster, the Second site has the truth, and the Main site has to catch up. Whoever copies the wrong way round deletes the new orders _(general)_.
> - **The same number twice:** 20 orders hadn't reached the second site yet, and both sites went on counting. 20 numbers were used twice, and only 280 of 300 orders got home. With a letter for each site, all 300 did _(tried out)_.
> - **GitLab made a gap instead.** Before opening again, it moved all counters up by 100,000, so that no number could come twice (GitLab).
> - **Only one site may sell.** Make sure that the old one doesn't wake up and take orders, too _(general)_. See Redundancy.
> - **There's no hurry now.** Choose a quiet hour, and practise this way as well _(general)_.

> **Example:**
>
> ```text
> // order 2 never reached site B
> const a = { 1: "lamp", 2: "chair" };
> const b = { 1: "lamp", 2: "clock" };
> Object.values({ ...a, ...b })
>   .join(", "); // lamp, clock
>
> // with a letter for each site
> const A = { a1: "lamp", a2: "chair" };
> const B = { a1: "lamp", b1: "clock" };
> Object.values({ ...A, ...B })
>   .join(", "); // lamp, chair, clock
> ```

**Terms:** Failback · Failover · Split brain

---

## Scenarios

### The locked files (branches from step 4)

This scenario has two steps.

1. **Every copy within reach.**
   - _Scene:_ a stranger has got into the Main site (red, at the Main site: “a stranger’s in here ✗”), and locks up all the orders (red, at the Orders DB: “locked. Pay up! ✗”). There are copies, luckily. But the Main site may delete them, so the stranger can as well (red, at the Backup store: “all copies deleted ✗”). Kai can't buy anything (red, at Kai's page: “shop’s closed ✗”). At least Mia pulls out the plug to all the others at once, so that it doesn't spread (amber, at the Main site: “cut off from the rest”).
   - _Beginner:_ A cheeky raven has put your castle into a big box, and is sitting on the lid. "Bring me all your sweets, or you won't get it back!" And the photo? It was hanging next to the castle, so the raven's got that, too. A photo that the raven can reach doesn't help you at all.
   - _Advanced:_ **Ransomware** makes files unreadable, and then somebody demands money (CISA). **It looks for the backups, too,** and tries to delete them or lock them up (CISA). So whatever the shop's own account may delete isn't safe _(general)_. **First cut the affected machines off from the network,** so that it doesn't spread (CISA). **Paying is no guarantee** that you'll get your data back _(general)_. **Report it and get help.** If data was taken, there may also be laws about whom you have to tell (CISA).
   - _Example:_

     ```text
     const shopMay = ["add", "delete"];
     const copies = ["Mon", "Tue", "Wed"];

     // a stranger has the shop's password
     const left = (may) =>
       may.includes("delete")
         ? [] : copies;

     left(shopMay).length; // 0
     left(["add"]).length; // 3
     ```

   - _Everyday example:_ you hide your sweets from your brother, and then you tell him where they are.
   - _Terms:_ Ransomware · Containment

2. **One copy that nobody can change.**
   - _Scene:_ the same thing again. But now, the Main site can only add new copies (at the Backup store: “adding: yes. Delete: no”). The orders are locked up (red, at the Orders DB: “locked. Pay up! ✗”). The stranger tries to delete the copies, and can't (at the Backup store: “not for 30 days ✓”). Mia doesn't pay. At the Second site, everything's built new, from a copy that's older than the break-in (at the Second site: “clean and new ✓”). All the passwords are changed (at the Front door: “new passwords ✓”). Then Kai gets the lamp (at Kai's page: “ordered ✓”).
   - _Beginner:_ This time, the photo's behind thick glass at Grandma's. Everybody may put in a new one, but nobody can take one out. Not even you! "Bring me your sweets!" says the raven. "No, thank you," you say, and start building. The raven sits on its box, and is rather bored.
   - _Advanced:_ **Immutable** means that the storage refuses to change or delete a copy until its time is up, no matter who asks _(general)_. Some clouds offer that. But set it up carefully, because a mistake in it can get expensive (CISA). **Offline works, too:** what isn't connected can't be reached (CISA). **Which copy is clean?** The stranger may have been there for weeks before anybody noticed. So look for what they left behind before you use a copy (CISA), and take one from before it began. **Build the machines new from a clean template,** the most important ones first. Change the passwords, close the hole that the stranger came through, and only connect clean machines (CISA).
   - _Example:_

     ```text
     const today = 100;
     const keep = 30; // days
     const remove = (made) =>
       today - made < keep
         ? "refused" : "removed";

     remove(99); // refused
     remove(80); // refused
     remove(60); // removed
     ```

   - _Everyday example:_ a tattoo on Grandpa's arm. You can put another one next to it, but you can't rub it out.
   - _Terms:_ Immutable backup · Offline backup

### The mistake nobody noticed (branches from step 2)

This scenario has two steps.

1. **Every new copy has it, too.**
   - _Scene:_ a small change to the shop mixes up the prices (amber, at the Orders DB: “lamp: 4 instead of 40”). Nobody notices. Every night, there's a new copy (at the Backup store: “copy done ✓”), and it's kept for seven days. Three weeks later, Kai wonders (amber, at Kai's page: “a lamp for only 4?!”). Mia opens the copies, one by one (red, at the Backup store: “7 copies, all wrong ✗”). The right prices aren't in any of them.
   - _Beginner:_ Somebody's put the castle gate in upside down. Every evening, there's a new photo, and the oldest one goes in the bin. After three weeks, a knight bumps into it. Ouch! "What did the gate look like before?" You look at all seven photos. It's upside down in every one!
   - _Advanced:_ **A backup copies mistakes as well,** because it copies everything _(general)_. **A spare or a second site is no help here.** It gets the mistake as well, probably before you can stop it (SRE book). See Redundancy. **Retention** says how long copies are kept. It has to be longer than the time that you need to notice something. After 21 days, seven daily copies are all wrong _(worked out)_. **Slow damage is the hardest kind.** At Google, some of it was only found after weeks or months. So many of its services keep backups for 30 to 90 days (SRE book). **It's happened:** in 2012, a clean-up job at Google Music deleted about 600,000 songs by mistake. It came out a month later, because a user complained (SRE book). **Going far back needn't cost much.** Keep 14 daily, 8 weekly and 12 monthly copies: that's 34 copies, and they go back about a year _(worked out)_.
   - _Example:_

     ```text
     const wrongFor = 21; // days
     const good = (ages) =>
       ages.filter((a) => a > wrongFor);

     const daily = [1, 2, 3, 4, 5, 6, 7];
     good(daily).length; // 0

     const thin = [1, 2, 3, 7, 14, 28];
     good(thin); // [28]
     ```

   - _Everyday example:_ the kitchen clock is ten minutes slow. And you set all the other clocks by it.
   - _Terms:_ Retention · Data corruption

2. **Take back only what's broken.**
   - _Scene:_ now Mia also keeps some older copies (at the Backup store: “4 weeks old: lamp 40 ✓”). Should the whole copy go back? Then all orders since that day would be gone (red, at the Orders DB: “5,000 orders gone? ✗”). So the old copy is opened next to it, at the Second site (amber, at the Second site: “just looking…”). Only the prices are taken from it (at the Orders DB: “40 prices repaired ✓”), and all the orders stay. The lamp costs 40 again (at Kai's page: “lamp: 40. That’s fair ✓”).
   - _Beginner:_ This time, there's an older photo as well, and the gate's the right way up. Do you tear down the whole castle and start again? No! Everything that you've built since then would be gone. You just look closely at the gate in the photo, and turn the gate round. Done!
   - _Advanced:_ **Don't restore over the top.** Put the old copy next to it, compare, and take only what you need _(general)_. **Everything or only the prices?** Restoring everything would have lost 5,000 orders. Taking only the prices repaired 40 of 40, and kept all 6,000 orders _(tried out)_. **Find the cause, too.** As long as it isn't repaired, everything can go wrong again tomorrow (SRE book). **Look at what followed from it, too:** bills and emails with the wrong price don't repair themselves _(general)_. **Two things make it easier next time:** things are only marked as deleted at first, often for 15 to 60 days. And a job checks every day if the data makes sense (SRE book).
   - _Example:_

     ```text
     const old = { lamp: 40, cup: 8 };
     const now = { lamp: 4, rug: 90 };

     // the old price, if there was one
     const price = (what) =>
       old[what] ?? now[what];

     price("lamp"); // 40
     price("rug");  // 90
     ```

   - _Everyday example:_ juice on one page of your exercise book. You copy that page from a friend, and not the whole book.
   - _Terms:_ Soft delete · Data validation

---

## Components

### Kai's page (mobile)

- **Purpose:**
  - _Beginner:_ the knight who wants to go home. Is there a castle, or isn't there?
  - _Advanced:_ the shop's page on Kai's phone. It only knows an address, and not which site answers.
- **Technologies:** HTML, CSS and JavaScript.

### Front door (gateway)

- **Purpose:**
  - _Beginner:_ the signpost. It shows everybody the way to the castle that's standing.
  - _Advanced:_ the shop's address, which can point to either site. Some devices remember an old address for a while, so switching over isn't instant for everybody.
- **Technologies:** DNS; a global load balancer; a CDN.

### Main site (service)

- **Purpose:**
  - _Beginner:_ the castle where everybody normally plays.
  - _Advanced:_ a data centre or a cloud region with the whole shop in it, including its spares. In a disaster, all of that is gone at once.
- **Technologies:** containers; virtual machines; a cloud region.

### Second site (service)

- **Purpose:**
  - _Beginner:_ the corner at Grandma's where a castle can stand, too.
  - _Advanced:_ another region, with a database of its own. How much is already running there decides how quickly it can take over, and what it costs.
- **Technologies:** another cloud region; infrastructure as code.

### Orders DB (database)

- **Purpose:**
  - _Beginner:_ the big book with all the orders. There's only one of it.
  - _Advanced:_ the only part that can't be made again. So its copies decide how much is lost.
- **Technologies:** PostgreSQL; MySQL; SQLite.

### Backup store (bucket)

- **Purpose:**
  - _Beginner:_ Grandma's photo album, far away from any paddling pool.
  - _Advanced:_ keeps copies from different days, in another place and under another account. Nobody should be able to change or delete them before their time is up.
- **Technologies:** object storage with a lock; tape; pgBackRest.

## Glossary (all terms used above)

Disaster · Disaster recovery (DR) · Backup · RPO (recovery point objective) · RTO (recovery time objective) · Restore · 3-2-1 rule · Offsite backup · Encryption at rest · Restore test · Integrity check · Backup and restore · Pilot light · Warm standby · Multi-site active/active · Runbook · Failover · Disaster recovery drill · Failback · Split brain · Ransomware · Containment · Immutable backup · Offline backup · Retention · Data corruption · Soft delete · Data validation

## Measured (Node 22 with SQLite, 2026-12-27)

| What                                                    | What happened, in run 1 and run 2          |
| ------------------------------------------------------- | ------------------------------------------ |
| 50 orders a second, then all gone: a copy every 2.5 s   | 39 of 288 and 38 of 287 lost               |
| The same: a copy every 0.5 s                            | 7 of 286 and 5 of 285 lost                 |
| The same: each order is sent on at once                 | 0 of 286 lost, both times                  |
| The same: no backup                                     | all 285 lost, both times                   |
| Fetch and check 10,000 orders (0.6 MB)                  | 2 + 2 ms and 3 + 2 ms                      |
| Fetch and check 100,000 orders (5.6 MB)                 | 4 + 17 ms and 3 + 19 ms                    |
| Fetch and check 1,000,000 orders (55.5 MB)              | 21 + 171 ms and 23 + 167 ms                |
| 20 copies of the file while orders were changing        | 20 of 20 damaged, both times               |
| 20 backups with the database's own backup               | 20 of 20 fine, both times                  |
| 5 bad backups: "there's a file"                         | found 0 of 5, both times                   |
| 5 bad backups: "it isn't empty"                         | found 1 of 5, both times                   |
| 5 bad backups: the database's own check                 | found 2 of 5, both times                   |
| 5 bad backups: restore, count, look at the newest order | found 5 of 5, both times                   |
| First new order, only a backup                          | after 377 and 361 ms                       |
| First new order, the data is ready                      | after 179 and 182 ms                       |
| First new order, a shop is running                      | after 37 and 33 ms                         |
| Way home, both sites go on counting                     | 280 of 300 brought home, both times        |
| Way home, each site has a letter                        | 300 of 300 brought home, both times        |
| Prices wrong: restore everything, or only the prices    | 5,000 orders lost, or none. 40 of 40 fixed |

**How it was measured:** a small shop program writes orders into a real SQLite database, and then it's stopped and its folder is deleted. The "second site" is another folder on the same computer, so nothing travelled through a network. For "first new order", it's the middle one of five tries, with a million orders. The files were copied in 8 pieces, with 200 changes between the pieces: a busy database, squeezed into a moment.

## Review

1. **Sources.** The five pages that you approved were downloaded and read, together with the saved GitLab report. Every claim has a source, was tried out here, was worked out, or is marked _(general)_. _Recommended: keep it._

2. **The attack is shown only from the defender's side.** The scenario says what protects the copies and how to get going again, and nothing about how somebody gets in. _Recommended: keep it._

3. **A person decides about switching over, and a machine does the steps** (step 7). That's what AWS describes as the usual way, because a false alarm costs time and data. _Recommended._ Alternative: only list both ways, without saying which one is usual.

4. **The prices of the four ways are made up** (step 6), and the example says so. Real prices differ too much from shop to shop. _Recommended._

5. **The milliseconds are from one computer.** They show the order of the ways, and not how long a real recovery takes. The text says that, and gives the usual times next to them. Those are marked _(general)_, because the AWS page only shows them in a picture. _Recommended._

6. **Copying the file 20 times was a hard test:** 200 changes between the pieces. With a quiet database, some copies would've been fine. The table says so. _Recommended._

7. **The Main site and its Orders DB are lost together** in most steps. That's the difference from Redundancy, where only one part fails. _Recommended._

8. **The story is about knights, a castle and Grandma,** and the shop is the example. The four ways in step 6 use both. _Recommended._

9. **Boundaries:** Redundancy has spares and point-in-time recovery, Health Checks has noticing, and Availability and Reliability has goals in percent. Replication will have how databases copy data. _Recommended._

10. **Not covered** (one line at most, or not at all): laws about reporting an attack, insurance, how tape works, backups of phones and laptops, and how to work out in money what an hour costs. _Recommended._
