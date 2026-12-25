# Module script: Graceful Degradation, the fridge before the TV

- **Status:** Script approved (2026-12-25, all ten review items) and built (2026-12-25), Phase 7.
- **Plan approved** 2026-12-25, with all eight decisions:
  - eight steps, and two scenarios: "The switch was in the dark" (from step 5) and "On, off, on, off" (from step 8);
  - the example: Kai buys a kettle on a sale day. The analogy: a power cut at home, and one small battery;
  - a six-part scene, with no new shapes. The Switchboard is the switch box from Circuit Breaker;
  - one-line pointers, not lessons, for Fallback UI, Circuit Breaker, Rate Limiting and Timeout Handling, and for the future Feature Flags and Progressive Enhancement;
  - plain JavaScript in the code examples, for the page and for the server;
  - a fact check against downloaded pages, and a tryout on this computer only;
  - search words: "kill switch", "degraded mode" and "load shedding".
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **Node 22** and **Chromium 159**: `.playwright-mcp/gd-tryout/`. _(simulated)_ means worked out in a small model of a shop, not on real servers.
- **Fact check (2026-12-25)**, against eight pages saved in `.playwright-mcp/gd-facts/`:
  - _(Google SRE)_: the book _Site Reliability Engineering_, the chapters "Addressing Cascading Failures" and "Handling Overload".
  - _(AWS docs)_: Well-Architected Framework, REL05-BP01, "Implement graceful degradation to transform applicable hard dependencies into soft dependencies".
  - _(Amazon Builders' Library)_: "Avoiding fallback in distributed systems" and "Using load shedding to avoid overload".
  - _(MDN)_: the glossary's "Graceful degradation" and "Progressive enhancement".
  - _(martinfowler.com)_: "Feature Toggles", by Pete Hodgson.
- _(general)_ marks well-known practice without a saved source.

## Changes from the plan

- **"Off on purpose" is a plain badge, without a colour.** The plan had dimming as well, but the scene can only dim a part for a whole step. Broken parts are red, so the two still look different.
- **One extra wire,** from Checkout to Ideas, shows only in step 3. It's the hidden one.
- **Step 3 is about waiting, too.** An optional part that never answers did more harm than one that's down _(tried out)_.

---

## Changes made while building

- **Step 3:** "a gift idea" replaces "Goes well with your kettle" in the scene's description, because quotation marks there mean a badge in the scene.
- **Captions** for the code examples, and the two scenarios' one-line descriptions in the menu, are new.

---

## Learning objectives

After this module, the learner can:

1. Explain why one small part can stop a whole shop, and why it doesn't have to.
2. Sort features by what people came for, before anything breaks.
3. Find a must-have that secretly needs an extra, and cut that tie.
4. Plan the steps down from "everything" to "only what matters".
5. Switch a feature off by hand, without a new release.
6. Give up the extras first when there's too much work.
7. Keep the simple version working by using it regularly.
8. Bring features back slowly, and not forget any.

## The running example

| Thing        | Value (illustrative)                                                                                 |
| ------------ | ---------------------------------------------------------------------------------------------------- |
| The day      | A sale. Many more people than usual, and Kai wants a kettle                                          |
| The page     | The kettle, its price and a Buy button, with reviews, and with ideas ("You may also like")           |
| Must work    | Seeing the kettle and its price, and buying it                                                       |
| Can go       | First the ideas, and then the reviews                                                                |
| In the story | A power cut at home, and one small battery. The question is what stays on, and what waits till later |

## The scene

| Part        | Shape   | Label       | Role                                                       |
| ----------- | ------- | ----------- | ---------------------------------------------------------- |
| Kai's page  | mobile  | Kai's page  | What Kai sees                                              |
| Shop API    | gateway | Shop API    | Puts the page together, and decides what to leave out      |
| Switchboard | breaker | Switchboard | A switch for each extra, turned by people. Label below     |
| Checkout    | service | Checkout    | Must work: it sells the kettle                             |
| Ideas       | service | Ideas       | Nice to have: "You may also like"                          |
| Reviews     | service | Reviews     | Should work, but the shop can sell without it. Label below |

**Wires:** Kai's page → Shop API; Shop API → Switchboard, Checkout, Ideas and Reviews. One more wire, Checkout → Ideas, shows only in step 3. No wires cross.

**Layout** (look-dev screenshots: `.playwright-mcp/gd/`, with every wire and a badge of 24 characters on every part, in both themes and in Sinhala). The smallest gap to the edge is 18 px.

**No engine change and no new shapes.**

---

## Chapter 1: What must stay on

### Step 1. All or nothing

**Scene:** it's sale day, and Ideas is down (red, at Ideas: “down ✗”). The Shop API asks everybody, and one answer is missing, so it gives up (red, at the Shop API: “one missing: stop ✗”). Kai gets an error page (red, at Kai's page: “shop closed? ✗”), although Checkout is ready and has nothing to do (amber, at Checkout: “open, but nobody comes”). The next time, the Shop API carries on without the ideas (at the Shop API: “fine without ideas”), and Kai can buy the kettle (at Kai's page: “kettle and Buy ✓”).

#### Beginner

> The power's gone! There's one small battery at home, and it can't run everything. Do you sit in the dark because the TV won't work? No! You plug in a lamp and the fridge, and you have a nice evening.

> **Like in real life:** the lift is broken, but the library doesn't close. It has stairs.

#### Advanced

> - **Graceful degradation:** when a part fails, the rest does less, but it keeps doing what matters most.
> - **"All or nothing" adds up the bad luck.** If a page needs five services, and each of them works 99.9 % of the time, all five work together only 99.5 % of the time. That's about three and a half hours of errors a month, instead of 43 minutes _(general)_.
> - **Two questions for each part:** can people still do what they came for without it? And does the page know how to go on without it?
> - **AWS uses the same example:** if one system behind a shop's page fails, show everything else, and not an error page (AWS docs).
> - **It's not the same as a fallback.** Fallback UI is about what stands in the empty place. This module is about which places may be empty.

> **Example:**
>
> ```text
> // all or nothing
> const [kettle, ideas] =
>   await Promise.all([
>     getKettle(), getIdeas()]);
>
> // the kettle must come, the ideas may
> const [kettle, ideas] =
>   await Promise.all([
>     getKettle(),
>     getIdeas().catch(() => [])]);
> ```

**Terms:** Graceful degradation · Dependency

### Step 2. The fridge before the TV

**Scene:** on a quiet day, the shop's people look at the page and ask one question (at Kai's page: “what’s Kai here for?”). Kai is here to buy a kettle. So the Shop API and Checkout must always work (at the Shop API: “must work”; at Checkout: “must work”). The reviews help Kai to choose (at Reviews: “should work”). The ideas are nice (at Ideas: “nice to have”). They write it down, before anything's broken (at the Switchboard: “the list, for later”).

#### Beginner

> Before the next power cut, the family makes a list. The fridge? Yes, or the milk goes bad. A lamp? Yes, please. The TV? It can wait. It's much easier to decide while the lights are still on!

> **Like in real life:** a hospital's emergency power. It's for the operating room first, and not for the coffee machine.

#### Advanced

> - **Start with the people, not with the services.** What did they come to do? Everything on that path must work, also the parts that nobody sees, like signing in _(general)_.
> - **It depends on the page.** Reviews are an extra next to the Buy button. On the page "My reviews", they're the main thing _(general)_.
> - **Decide before you need it.** You can only do less if you know which work can be left out (Google SRE). In the middle of an outage, everything looks important _(general)_.
> - **Google writes it on each request:** four levels, from the most critical to the one that may be dropped first (Google SRE).
> - **If everything "must work", there's no list.** Ask what you'd switch off if you had to choose one thing now _(general)_.

> **Example:**
>
> ```text
>                without it…
> price, Buy     no sale      must
> signing in     no sale      must
> reviews        harder       should
> ideas          a bit dull   nice
> 3D kettle      a photo      nice
> ```

**Terms:** Core feature

### Step 3. The hidden wire

**Scene:** Ideas doesn't answer today (amber, at Ideas: “no answer…”). It's only nice to have, so nobody worries. Kai presses Buy (at Kai's page: “pressed Buy”). But somebody once added a gift idea to the receipt. So Checkout asks Ideas, and waits (amber, at Checkout: “waiting for Ideas…”). Kai can't buy anything (red, at Kai's page: “Buy is stuck ✗”). Then Checkout learns to wait for a moment only (at Checkout: “0.3 s, then go on”), and the kettle is sold without any ideas (at Kai's page: “it’s mine ✓”).

#### Beginner

> You switch off the TV to save the battery. Oh no, the lamp goes out as well! Somebody had plugged the lamp into the back of the TV. Nobody knew! So you give the lamp a plug of its own.

> **Like in real life:** you can't bake the cake because the recipe is on the phone, and the phone's battery is empty.

#### Advanced

> - **A list isn't enough.** The code decides what's really needed. If Buy waits for an extra, then the extra is a must-have, whatever the list says.
> - **Hard and soft.** With a hard dependency, you fail when it fails. With a soft one, you go on without it. The work is to turn hard ones into soft ones (AWS docs).
> - **Being silent is worse than being down.** With Ideas down, Buy took 0.02 seconds. With Ideas silent, it took 5, although the error was caught. A limit of 0.3 seconds fixed it _(tried out)_.
> - **Test both.** Switch each extra off, and then let it never answer. The main thing must still work (Google SRE).
> - **Even better:** sell the kettle first, and ask for the ideas afterwards _(general)_.

> **Example:**
>
> ```text
> async function buy(order) {
>   await pay(order); // must work
>
>   const ideas = await getIdeas({
>     signal: AbortSignal.timeout(300),
>   }).catch(() => []); // may fail
>
>   return { paid: true, ideas };
> }
> ```

**Terms:** Hard dependency · Soft dependency · Timeout

---

## Chapter 2: Switching off

### Step 4. One step down

**Scene:** on a good day, Ideas picks something for Kai (at Ideas: “chosen for Kai ✓”). Then it gets slow (amber, at Ideas: “too slow to choose”), and the Shop API takes what everybody likes (at the Shop API: “popular ones, then”). Then Ideas goes down (red, at Ideas: “down ✗”), and the Shop API leaves the box out (at the Shop API: “no ideas today”). Kai's old phone can't show the kettle in 3D, either, so it shows a photo (at Kai's page: “a photo, not 3D”). But the Buy button was there all the time (at Checkout: “selling all the time ✓”).

#### Beginner

> The battery's getting weaker. First, you turn the big lamp down a little. Then you use the small one. And then a torch. It gets less bright each time, but it's never quite dark.

> **Like in real life:** no bus today? Then you cycle. A flat tyre? Then you walk. You still get to school.

#### Advanced

> - **There's more than "on" and "off".** Give people something simpler that costs less, such as results that are less exact, but quick (Google SRE).
> - **Each step down has to need less than the one before.** A spare that needs the same broken service is no spare: see "The understudy's ill, too" in Fallback UI.
> - **The browser can be the weak part.** Ask whether it can do something (MDN), and not which browser it is _(general)_. With WebGL switched off, the test page showed the photo _(tried out)_. This app does the same: without 3D, each lesson has a flat drawing _(this app)_.
> - **Down or up?** Graceful degradation starts with everything and takes things away. Progressive enhancement starts with the simple page and adds to it. They often go well together (MDN).
> - **Keep the stairs short.** Every step has to be built and tested, and simple is easier to understand on a bad day (Google SRE).

> **Example:**
>
> ```text
>            ideas          kettle
> all well   for Kai        in 3D
> one down   popular ones   a photo
> two down   none           its name
>
> always:    the price and Buy
> ```

**Terms:** Degraded mode · Feature detection · Progressive enhancement

### Step 5. The switch on the wall

**Scene:** the ideas come out wrong today, and slow the whole shop down (amber, at Ideas: “kettle → 9 kettles?”; at the Shop API: “everything’s slow”). Nothing is down, so nothing goes off by itself. Somebody at the shop turns a switch (at the Switchboard: “ideas: off”). The Shop API sees it a few seconds later, and stops asking (at the Shop API: “OK, no ideas”). Now Ideas is off, but it isn't broken (at Ideas: “off, on purpose”), and Kai's page is quick again (at Kai's page: “quick again ✓”).

#### Beginner

> The TV isn't broken, but it's eating the battery. So Mum walks over and switches it off. Click! She doesn't have to call an electrician, and she doesn't have to build a new house.

> **Like in real life:** the red button on an escalator. Anybody can press it, and you don't need a tool.

#### Advanced

> - **A kill switch** turns a feature off while the shop is running. It's a kind of feature flag that stays for years, and nobody wants to make a new release first on a bad day (martinfowler.com). Feature Flags will show the other kinds.
> - **People or machines?** Decide for each switch whether it goes off by itself, or whether somebody has to do it (Google SRE). Circuit Breaker has the kind that works by itself.
> - **Switch the work off, not only the box.** If the page just hides the ideas, the servers still work them out _(general)_.
> - **Read it from memory.** Asking for the switches for each page meant 100 questions for 100 pages. With a copy that's renewed every few seconds, there were none in between _(tried out)_. So "off" takes a few seconds to arrive.

> **Example:**
>
> ```text
> let switches = { ideas: true };
>
> // every 10 s, not for every page
> setInterval(async () => {
>   switches = await readSwitches();
> }, 10_000);
>
> const ideas = switches.ideas
>   ? await getIdeas()
>   : []; // nobody asks Ideas
> ```

**Terms:** Kill switch · Feature flag

### Step 6. Too much for the battery

**Scene:** the sale starts, and everybody comes at once (amber, at the Shop API: “1.4 × too much”). Everyone gets the full page, so everyone waits, and nearly all of it is too late (red, at Checkout: “48 of 599 sold ✗”; at Kai's page: “still waiting ✗”). Then the shop tries it differently. When the line gets long, it leaves out the extras (at the Shop API: “long line: no extras”). Ideas and Reviews have a rest (at Ideas: “off for now”; at Reviews: “off for now”). Now there's time for everybody (at Checkout: “599 of 599 sold ✓”), and Kai has the kettle (at Kai's page: “got it ✓”).

#### Beginner

> All your friends come over, because you're the one with the battery! If everybody plugs something in, it's empty at once, and then nobody has any light. So you say: "Lamps only, please!" And there's enough for all of them.

> **Like in real life:** at lunchtime, the café sells only sandwiches and coffee. The line moves, and everybody gets something to eat.

#### Advanced

> - **Two ways to do less:** load shedding turns some requests away. Graceful degradation makes each one cheaper (Google SRE).
> - **What it did here:** with everything on, 48 of 599 purchases were in time. Turning away whoever came while the line was long saved 438. Leaving out the extras saved all 599 _(simulated)_.
> - **Only when it's needed.** About half of the pages lost their extras, and the others had them _(simulated)_.
> - **Know when to start.** Watch something that grows early: how long the line is, how long answers take, or how busy the processor is (Google SRE).
> - **Is it still too much?** Then say no to the least important requests first (Google SRE), and make sure that saying no costs very little (Amazon Builders' Library). Timeout Handling and Rate Limiting have more on that.

> **Example:**
>
> ```text
> 1.4 times too much work, 2 s limit
>
>                     bought in time
> everything on         48 of 599
> turn people away     438 of 599
> leave out extras     599 of 599
> ```

**Terms:** Overload · Load shedding · Queue

---

## Chapter 3: Lights back on

### Step 7. Practise in the dark

**Scene:** Ideas goes down (red, at Ideas: “down ✗”), but there's a plan: the list of popular things. The Shop API reaches for it. Nobody has used it for a year, and it isn't there any more (red, at the Shop API: “list? it’s gone ✗”). Kai gets an error page after all (red, at Kai's page: “error page ✗”). From now on, one page in a hundred uses the plan every day (at the Shop API: “1 in 100, every day”). So somebody notices on a quiet Tuesday, and mends it (at the Shop API: “list’s back ✓”). When Ideas goes down again, Kai can still buy (at Kai's page: “kettle and Buy ✓”).

#### Beginner

> There's a torch in the drawer for the next power cut. The lights go out, you find the torch, and… its batteries are empty! So now, on the first Sunday of every month, the family has supper by torchlight. It's fun, and the torch always works.

> **Like in real life:** a fire drill at school. Everybody knows the way out, because they've walked it.

#### Advanced

> - **"The code path you never use is the code path that (often) doesn't work"** (Google SRE).
> - **So use it.** Regularly run a few servers close to their limit, only to exercise that path (Google SRE). You could also give the simple page to a small share of visits, or for an hour each month _(general)_.
> - **Put it in the tests, too:** each extra down, each extra silent, and all of them off _(general)_.
> - **Count how often it happens.** If the simple page is shown every day, then it isn't an emergency any more, and something needs mending _(general)_.
> - **A spare plan can make it worse.** Around 2001, Amazon's website had one for showing delivery times. When it was needed, no page loaded at all. Now Amazon hardly ever uses spare plans, and runs the ones it can't do without as often as possible (Amazon Builders' Library).
> - **Leaving something out is the safest plan.** There's nothing in it that can break _(general)_.

> **Example:**
>
> ```text
> test("Buy works without Ideas",
>   async () => {
>     ideas.neverAnswers();
>
>     const order = await buy("kettle");
>
>     expect(order.paid).toBe(true);
>   });
> ```

**Terms:** Degraded mode

### Step 8. One lamp at a time

**Scene:** Ideas is well again (at Ideas: “back ✓”). Somebody switches it on for everybody at once (at the Switchboard: “ideas: on for all”). But its memory is empty, so each answer takes long, and it can't keep up (red, at Ideas: “2,517 turned away ✗”). So they try again, bit by bit (at the Switchboard: “10 %, 20 %, 30 %…”), and Ideas remembers more and more (at Ideas: “keeping up ✓”). Kai sees them again (at Kai's page: “ideas are back ✓”). But what about the reviews? They've been off since the sale (amber, at Reviews: “still off?”). So that switch is turned back, too (at the Switchboard: “all on ✓”).

#### Beginner

> The power's back! If everybody in the street switches everything on at the same time, it may go out again. So: first the fridge, then the lamps, and then the TV. And don't forget the clock in the kitchen. It's still blinking!

> **Like in real life:** after the flu, you don't run a race on the first day. You go for a walk.

#### Advanced

> - **A service that comes back is weak.** Its cache is empty, so every answer costs the full price. With everybody at once, it turned away 2,517 requests in the first 27 seconds. With a tenth more every 30 seconds, it turned away none _(simulated)_.
> - **Bring the load back gradually,** so that caches can fill up and connections can be made (Google SRE).
> - **Is it really mended?** If the cause is still there, it starts all over again (Google SRE).
> - **How does it end?** Find out before you need it: does the shop get out of its simple mode by itself, or does somebody have to do it (Google SRE)?
> - **Nobody misses what's quietly off.** Show every switch that's off in one place, with a name and a date, and send a reminder _(general)_. Some teams give their switches an expiry date (martinfowler.com).

> **Example:**
>
> ```text
> ideas     off since  10:04
>           by         Mia
>           because    wrong ideas
>           look again 12:00
>
> back:     10 % → 20 % → … → 100 %
>           30 s each, stop if it’s slow
> ```

**Terms:** Cold cache · Ramp-up

---

## Scenarios

### The switch was in the dark (branches from step 5)

This scenario has two steps.

1. **Nobody can find the switch.**
   - _Scene:_ the Switchboard itself is down (red, at the Switchboard: “down ✗”). The Shop API asks it before it makes a page, gets no answer, and stops (red, at the Shop API: “no switches: stop ✗”). Checkout is well, and so is Ideas (at Checkout: “I’m well!”; at Ideas: “me too!”). But Kai gets an error page (red, at Kai's page: “error page ✗”). The thing that was there to help has closed the shop.
   - _Beginner:_ The lights go out. Where's the torch? In the cupboard in the cellar. And where's the switch for the cellar's light? In the cellar. Oh dear!
   - _Advanced:_ **The switches are a dependency, too,** and every page needs them. When they were asked for each time, every page failed with them _(tried out)_. **One place for all servers** makes a change quick, but it can also make all of them fail together (Google SRE). **Can you still get in?** If the page with the switches needs the same sign-in or network as the shop, it goes down with the shop _(general)_.
   - _Example:_

     ```text
     app.get("/kettle", async () => {
       // no answer? then no page
       const s = await readSwitches();

       const ideas = s.ideas
         ? await getIdeas()
         : [];
     });
     ```

   - _Everyday example:_ the key to the first-aid box is locked in the first-aid box.
   - _Terms:_ Dependency · Kill switch

2. **Remember where they were.**
   - _Scene:_ the Switchboard is down again (red, at the Switchboard: “down ✗”). This time, the Shop API remembers how the switches were (at the Shop API: “as of 2 minutes ago”), and Kai gets the page (at Kai's page: “kettle and Buy ✓”). Then a new copy of the Shop API starts, and has nothing to remember. It has a safe answer built in (at the Shop API: “new here: no extras”), and people can still buy (at Checkout: “selling ✓”).
   - _Beginner:_ You know your way around at home, even in the dark, because you remember where everything was. And a visitor? A visitor gets a torch at the door.
   - _Advanced:_ **Keep the last good answer,** and don't throw it away because a new one didn't come (AWS docs). With the switches down, the pages came straight from memory _(tried out)_. **Have an answer for the first start as well:** a list that comes with the code, is kept up to date, and is tested (AWS docs). **Choose the safe side for each switch.** For an extra, that's usually "off". For Buy, it's "on" _(general)_. **Say so in the log,** or nobody will know that the switches don't work any more _(general)_.
   - _Example:_

     ```text
     const SAFE = { ideas: false };
     let switches = SAFE;

     async function refresh() {
       try {
         switches = await readSwitches();
       } catch (error) {
         report(error); // keep the old
       }
     }
     ```

   - _Everyday example:_ traffic lights that are off. There's a sign on the pole that still says who goes first.
   - _Terms:_ Safe default

### On, off, on, off (branches from step 8)

This scenario has two steps.

1. **One limit for both.**
   - _Scene:_ the shop has a rule: above 80 %, the ideas go off, and below 80 %, they come back. It gets busy (amber, at the Shop API: “95 %: ideas off”). Without them, there's room again (at the Shop API: “60 %: ideas on”). But with them, it's too much (amber, at the Shop API: “95 %: ideas off”). So it goes on like that (red, at the Shop API: “226 times an hour ✗”), and at Kai's page, the box comes and goes (red, at Kai's page: “there? gone? there? ✗”).
   - _Beginner:_ The lamp says, "It's dark, so I'll go on." Then it says, "It's bright, so I'll go off!" On, off, on, off, all night. Nobody can sleep!
   - _Advanced:_ **Switching off changes what you measure.** The ideas themselves are 35 of the 95 %. Without them, it looks as if the rush is over. **In an hour, the ideas were switched 226 times** _(simulated)_. **Each time costs something:** empty caches, new connections, and a page that jumps _(general)_. **A rule that's too clever can go round in circles.** Have a quick way to turn the rule itself off (Google SRE).
   - _Example:_

     ```text
     if (load > 80) ideas = false;
     if (load < 80) ideas = true;

     // 95 → off → 60 → on → 95 → off …
     ```

   - _Everyday example:_ a tap that's always too hot or too cold, because you keep turning it.
   - _Terms:_ Threshold

2. **Two limits.**
   - _Scene:_ now there are two rules. Above 80 %, the ideas go off (amber, at the Shop API: “95 %: ideas off”). At 60 %, nothing happens (at the Shop API: “60 %: still off”). They come back only when it's really quiet (at the Shop API: “under 45 %: ideas on”), and there's room for them (at the Shop API: “80 %, and it’s calm ✓”). Kai's page doesn't flicker any more (at Kai's page: “nice and steady ✓”).
   - _Beginner:_ "I go on when it's really dark," says the lamp, "and off when it's really bright. In between, I stay as I am." And everybody sleeps well.
   - _Advanced:_ **Off at 80, on at 45.** The gap has to be bigger than what the extras cost: 45 and 35 make 80. **The ideas were switched twice in that hour:** once off, and once on _(simulated)_. **Waiting helps as well, but less.** With one limit and at least five minutes between two changes, it was 8 times _(simulated)_. **Both came back for good at about the same time,** so nothing was lost by being patient _(simulated)_.
   - _Example:_

     ```text
     const COST = 35; // what ideas add

     if (load > 80) {
       ideas = false;
     } else if (load < 80 - COST) {
       ideas = true;
     } // in between: leave it
     ```

   - _Everyday example:_ the heating comes on at 19 degrees, and goes off at 21.
   - _Terms:_ Hysteresis · Threshold

---

## Components

### Kai's page (mobile)

- **Purpose:**
  - _Beginner:_ the living room on the evening of the power cut. Is there a light, or isn't there?
  - _Advanced:_ the kettle's page. It has one job that must always work, which is buying, and extras that may be missing.
- **Technologies:** HTML, CSS and JavaScript.

### Shop API (gateway)

- **Purpose:**
  - _Beginner:_ the grown-up who decides what gets plugged in.
  - _Advanced:_ puts the page together from several services. It knows which ones are optional, how long to wait for them, and when there's too much work.
- **Technologies:** Node.js; a Backend for Frontend; an API gateway.

### Switchboard (breaker)

- **Purpose:**
  - _Beginner:_ the switches on the wall, one for each thing, and anybody can see which ones are off.
  - _Advanced:_ holds one switch for each optional feature, which people can turn while the shop is running. The Shop API keeps a copy.
- **Technologies:** A feature flag service; a small table or file that every server reads.

### Checkout (service)

- **Purpose:**
  - _Beginner:_ the fridge. It stays on, whatever happens.
  - _Advanced:_ sells the kettle. It's on the path that must work, so it may not depend on anything optional.
- **Technologies:** A service with its own database, and a payment provider.

### Ideas (service)

- **Purpose:**
  - _Beginner:_ the TV. Lovely to have, and the first to go off.
  - _Advanced:_ works out "You may also like" for each person. It's a lot of work, and nobody comes to the shop for it.
- **Technologies:** A recommendation service, with a cache.

### Reviews (service)

- **Purpose:**
  - _Beginner:_ the radio. You'd miss it, but you can do without it for an evening.
  - _Advanced:_ has the stars and the reviews. They help people to choose, and so they go off after the ideas.
- **Technologies:** A service with its own database, and a cache.

## Glossary (all terms used above)

Graceful degradation · Dependency · Core feature · Hard dependency · Soft dependency · Timeout · Degraded mode · Feature detection · Progressive enhancement · Kill switch · Feature flag · Overload · Load shedding · Queue · Cold cache · Ramp-up · Safe default · Threshold · Hysteresis

## Measured (Node 22, Chromium 159, 2026-12-25)

| What                                                    | What happened                                                            |
| ------------------------------------------------------- | ------------------------------------------------------------------------ |
| Ideas down, Buy needs it                                | `500` after 0.02 s                                                       |
| Ideas down, the error is caught                         | `200` after 0.02 s                                                       |
| Ideas silent, Buy needs it, 5 s limit                   | `500` after 5.0 s                                                        |
| Ideas silent, the error is caught, 5 s limit            | `200` after 5.0 s                                                        |
| Ideas silent, the error is caught, 0.3 s limit          | `200` after 0.3 s                                                        |
| Switches asked for on each of 100 pages, or from memory | 100 questions, or none                                                   |
| Switches down: asked for each time, or from memory      | Every page fails, or the last ones are used                              |
| Switches down when the server starts                    | The built-in ones are used                                               |
| WebGL switched off in Chromium                          | The photo instead of the 3D kettle                                       |
| 1.4 times too much work, for 60 s _(simulated)_         | In time: 48 of 599 purchases; 438 if turned away; 599 without the extras |
| Ideas back at once, or a tenth more every 30 s _(sim.)_ | 2,517 of 120,000 turned away, all in the first 27 s; or none of 92,902   |
| One limit; plus a 5-minute wait; two limits _(sim.)_    | 226, 8 and 2 changes in an hour; steady from minute 38, 35 and 38        |

**The model for step 6:** ten workers, 100 requests a second, one in ten of them a purchase. A purchase or a plain page takes 60 ms, and the extras take 90 ms more. Nobody waits for longer than 2 seconds. People are turned away when 50 are waiting, and the extras go when 20 are. **For step 8:** ten workers, 200 requests a second, 2,000 products, and 200 ms for a new product or 5 ms for a known one. A request is turned away when it would wait for longer than a second. **For the last scenario:** the load falls from 70 to 30 % in an hour, the ideas add 35, and it's checked every 10 seconds.

## Review

1. **Sources.** Seven pages were downloaded, and read together with the Google SRE chapter saved for Timeout Handling. Every claim has a source, or is marked. Points marked _(general)_ are well-known practice, mostly in steps 1, 2, 5 and 7, and in the scenarios. _Recommended: keep them._

2. **Illustrative values:** the kettle, the sale, the 80 and 45 %, and the times on the Switchboard's list. The results marked _(simulated)_ come from a small model, and the text says so each time. A real shop would have other numbers, but the same order. _Recommended._

3. **The Switchboard is the switch box from Circuit Breaker.** Here, it really is a box with switches. _Recommended._

4. **"Off" is a plain badge, and "broken" is red.** _Recommended._ Alternative: teach the scene to dim one part in the middle of a step, which is a change to the 3D engine.

5. **Step 4 has two examples in one:** the ideas on the server, and the 3D kettle in the browser. "Graceful degradation" is used for both, so the learner should meet both. _Recommended._ Alternative: only the server, which is simpler.

6. **Step 6 has the closest neighbour.** Timeout Handling skips orders that are already too late. Here, every order is made cheaper. The numbers and the pictures are different. _Recommended._

7. **Beginner has "Mum" once,** in step 5, as in other modules. _Recommended._ Alternative: "somebody".

8. **Step 5 brings back Mia** only as a name on the list in step 8's example. _Recommended._

9. **Boundaries:** Fallback UI has what stands in the empty place; Error Boundaries has how errors are caught; Circuit Breaker has switches that work by themselves; Timeout Handling and Rate Limiting have saying no; Feature Flags and Progressive Enhancement will come later. _Recommended._

10. **Not covered** (one line at most, or not at all): how to build a page for old browsers, availability targets, chaos engineering, and what customers are told by email or on a status page. _Recommended._
