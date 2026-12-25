import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Graceful Degradation module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/graceful-degradation.md (approved 2026-12-25).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: What must stay on -----
  "all-or-nothing": step(
    "All or nothing",
    "It’s sale day, and Ideas is down (“down ✗”). The Shop API asks everybody, and one answer is missing, so it gives up (“one missing: stop ✗”). Kai gets an error page (“shop closed? ✗”), although Checkout is ready and has nothing to do (“open, but nobody comes”). The next time, the Shop API carries on without the ideas (“fine without ideas”), and Kai can buy the kettle (“kettle and Buy ✓”).",
    {
      body: [
        p(
          "The power’s gone! There’s one small battery at home, and it can’t run everything. Do you sit in the dark because the TV won’t work? No! You plug in a lamp and the fridge, and you have a nice evening.",
        ),
      ],
      example: [p("The lift is broken, but the library doesn’t close. It has stairs.")],
    },
    {
      body: [
        leadInList(
          [
            "Graceful degradation:",
            "when a part fails, the rest does less, but it keeps doing what matters most.",
          ],
          [
            "“All or nothing” adds up the bad luck.",
            "If a page needs five services, and each of them works 99.9 % of the time, all five work together only 99.5 % of the time. That’s about three and a half hours of errors a month, instead of 43 minutes (general).",
          ],
          [
            "Two questions for each part:",
            "can people still do what they came for without it? And does the page know how to go on without it?",
          ],
          [
            "AWS uses the same example:",
            "if one system behind a shop’s page fails, show everything else, and not an error page (AWS docs).",
          ],
          [
            "It’s not the same as a fallback.",
            "Fallback UI is about what stands in the empty place. This module is about which places may be empty.",
          ],
        ),
      ],
      example: [code("text", "Must come, and may come", exampleCode.allOrNothing)],
    },
  ),

  "fridge-before-tv": step(
    "The fridge before the TV",
    "On a quiet day, the shop’s people look at the page and ask one question (“what’s Kai here for?”). Kai is here to buy a kettle. So the Shop API and Checkout must always work (“must work”). The reviews help Kai to choose (“should work”). The ideas are nice (“nice to have”). They write it down, before anything’s broken (“the list, for later”).",
    {
      body: [
        p(
          "Before the next power cut, the family makes a list. The fridge? Yes, or the milk goes bad. A lamp? Yes, please. The TV? It can wait. It’s much easier to decide while the lights are still on!",
        ),
      ],
      example: [
        p(
          "A hospital’s emergency power. It’s for the operating room first, and not for the coffee machine.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Start with the people, not with the services.",
            "What did they come to do? Everything on that path must work, also the parts that nobody sees, like signing in (general).",
          ],
          [
            "It depends on the page.",
            "Reviews are an extra next to the Buy button. On the page “My reviews”, they’re the main thing (general).",
          ],
          [
            "Decide before you need it.",
            "You can only do less if you know which work can be left out (Google SRE). In the middle of an outage, everything looks important (general).",
          ],
          [
            "Google writes it on each request:",
            "four levels, from the most critical to the one that may be dropped first (Google SRE).",
          ],
          [
            "If everything “must work”, there’s no list.",
            "Ask what you’d switch off if you had to choose one thing now (general).",
          ],
        ),
      ],
      example: [code("text", "The list, made on a quiet day", exampleCode.fridgeBeforeTv)],
    },
  ),

  "hidden-wire": step(
    "The hidden wire",
    "Ideas doesn’t answer today (“no answer…”). It’s only nice to have, so nobody worries. Kai presses Buy (“pressed Buy”). But somebody once added a gift idea to the receipt. So Checkout asks Ideas, and waits (“waiting for Ideas…”). Kai can’t buy anything (“Buy is stuck ✗”). Then Checkout learns to wait for a moment only (“0.3 s, then go on”), and the kettle is sold without any ideas (“it’s mine ✓”).",
    {
      body: [
        p(
          "You switch off the TV to save the battery. Oh no, the lamp goes out as well! Somebody had plugged the lamp into the back of the TV. Nobody knew! So you give the lamp a plug of its own.",
        ),
      ],
      example: [
        p(
          "You can’t bake the cake because the recipe is on the phone, and the phone’s battery is empty.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A list isn’t enough.",
            "The code decides what’s really needed. If Buy waits for an extra, then the extra is a must-have, whatever the list says.",
          ],
          [
            "Hard and soft.",
            "With a hard dependency, you fail when it fails. With a soft one, you go on without it. The work is to turn hard ones into soft ones (AWS docs).",
          ],
          [
            "Being silent is worse than being down.",
            "With Ideas down, Buy took 0.02 seconds. With Ideas silent, it took 5, although the error was caught. A limit of 0.3 seconds fixed it (tried out).",
          ],
          [
            "Test both.",
            "Switch each extra off, and then let it never answer. The main thing must still work (Google SRE).",
          ],
          ["Even better:", "sell the kettle first, and ask for the ideas afterwards (general)."],
        ),
      ],
      example: [code("text", "Buy doesn’t wait for the ideas", exampleCode.hiddenWire)],
    },
  ),

  // ----- Chapter 2: Switching off -----
  "one-step-down": step(
    "One step down",
    "On a good day, Ideas picks something for Kai (“chosen for Kai ✓”). Then it gets slow (“too slow to choose”), and the Shop API takes what everybody likes (“popular ones, then”). Then Ideas goes down (“down ✗”), and the Shop API leaves the box out (“no ideas today”). Kai’s old phone can’t show the kettle in 3D, either, so it shows a photo (“a photo, not 3D”). But the Buy button was there all the time (“selling all the time ✓”).",
    {
      body: [
        p(
          "The battery’s getting weaker. First, you turn the big lamp down a little. Then you use the small one. And then a torch. It gets less bright each time, but it’s never quite dark.",
        ),
      ],
      example: [
        p("No bus today? Then you cycle. A flat tyre? Then you walk. You still get to school."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "There’s more than “on” and “off”.",
            "Give people something simpler that costs less, such as results that are less exact, but quick (Google SRE).",
          ],
          [
            "Each step down has to need less than the one before.",
            "A spare that needs the same broken service is no spare: see “The understudy’s ill, too” in Fallback UI.",
          ],
          [
            "The browser can be the weak part.",
            "Ask whether it can do something (MDN), and not which browser it is (general). With WebGL switched off, the test page showed the photo (tried out). This app does the same: without 3D, each lesson has a flat drawing (this app).",
          ],
          [
            "Down or up?",
            "Graceful degradation starts with everything and takes things away. Progressive enhancement starts with the simple page and adds to it. They often go well together (MDN).",
          ],
          [
            "Keep the stairs short.",
            "Every step has to be built and tested, and simple is easier to understand on a bad day (Google SRE).",
          ],
        ),
      ],
      example: [code("text", "Three steps, and what’s always there", exampleCode.oneStepDown)],
    },
  ),

  "switch-on-the-wall": step(
    "The switch on the wall",
    "The ideas come out wrong today, and slow the whole shop down (“kettle → 9 kettles?”, “everything’s slow”). Nothing is down, so nothing goes off by itself. Somebody at the shop turns a switch (“ideas: off”). The Shop API sees it a few seconds later, and stops asking (“OK, no ideas”). Now Ideas is off, but it isn’t broken (“off, on purpose”), and Kai’s page is quick again (“quick again ✓”).",
    {
      body: [
        p(
          "The TV isn’t broken, but it’s eating the battery. So Mum walks over and switches it off. Click! She doesn’t have to call an electrician, and she doesn’t have to build a new house.",
        ),
      ],
      example: [
        p("The red button on an escalator. Anybody can press it, and you don’t need a tool."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A kill switch",
            "turns a feature off while the shop is running. It’s a kind of feature flag that stays for years, and nobody wants to make a new release first on a bad day (martinfowler.com). Feature Flags will show the other kinds.",
          ],
          [
            "People or machines?",
            "Decide for each switch whether it goes off by itself, or whether somebody has to do it (Google SRE). Circuit Breaker has the kind that works by itself.",
          ],
          [
            "Switch the work off, not only the box.",
            "If the page just hides the ideas, the servers still work them out (general).",
          ],
          [
            "Read it from memory.",
            "Asking for the switches for each page meant 100 questions for 100 pages. With a copy that’s renewed every few seconds, there were none in between (tried out). So “off” takes a few seconds to arrive.",
          ],
        ),
      ],
      example: [code("text", "A switch that the server looks at", exampleCode.switchOnTheWall)],
    },
  ),

  "too-much": step(
    "Too much for the battery",
    "The sale starts, and everybody comes at once (“1.4 × too much”). Everyone gets the full page, so everyone waits, and nearly all of it is too late (“48 of 599 sold ✗”, “still waiting ✗”). Then the shop tries it differently. When the line gets long, it leaves out the extras (“long line: no extras”). Ideas and Reviews have a rest (“off for now”). Now there’s time for everybody (“599 of 599 sold ✓”), and Kai has the kettle (“got it ✓”).",
    {
      body: [
        p(
          "All your friends come over, because you’re the one with the battery! If everybody plugs something in, it’s empty at once, and then nobody has any light. So you say: “Lamps only, please!” And there’s enough for all of them.",
        ),
      ],
      example: [
        p(
          "At lunchtime, the café sells only sandwiches and coffee. The line moves, and everybody gets something to eat.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Two ways to do less:",
            "load shedding turns some requests away. Graceful degradation makes each one cheaper (Google SRE).",
          ],
          [
            "What it did here:",
            "with everything on, 48 of 599 purchases were in time. Turning away whoever came while the line was long saved 438. Leaving out the extras saved all 599 (simulated).",
          ],
          [
            "Only when it’s needed.",
            "About half of the pages lost their extras, and the others had them (simulated).",
          ],
          [
            "Know when to start.",
            "Watch something that grows early: how long the line is, how long answers take, or how busy the processor is (Google SRE).",
          ],
          [
            "Is it still too much?",
            "Then say no to the least important requests first (Google SRE), and make sure that saying no costs very little (Amazon Builders’ Library). Timeout Handling and Rate Limiting have more on that.",
          ],
        ),
      ],
      example: [code("text", "The same minute, three ways (simulated)", exampleCode.tooMuch)],
    },
  ),

  // ----- Chapter 3: Lights back on -----
  "practise-in-the-dark": step(
    "Practise in the dark",
    "Ideas goes down (“down ✗”), but there’s a plan: the list of popular things. The Shop API reaches for it. Nobody has used it for a year, and it isn’t there any more (“list? it’s gone ✗”). Kai gets an error page after all (“error page ✗”). From now on, one page in a hundred uses the plan every day (“1 in 100, every day”). So somebody notices on a quiet Tuesday, and mends it (“list’s back ✓”). When Ideas goes down again, Kai can still buy (“kettle and Buy ✓”).",
    {
      body: [
        p(
          "There’s a torch in the drawer for the next power cut. The lights go out, you find the torch, and… its batteries are empty! So now, on the first Sunday of every month, the family has supper by torchlight. It’s fun, and the torch always works.",
        ),
      ],
      example: [
        p("A fire drill at school. Everybody knows the way out, because they’ve walked it."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "“The code path you never use is the code path that (often) doesn’t work”",
            "(Google SRE).",
          ],
          [
            "So use it.",
            "Regularly run a few servers close to their limit, only to exercise that path (Google SRE). You could also give the simple page to a small share of visits, or for an hour each month (general).",
          ],
          [
            "Put it in the tests, too:",
            "each extra down, each extra silent, and all of them off (general).",
          ],
          [
            "Count how often it happens.",
            "If the simple page is shown every day, then it isn’t an emergency any more, and something needs mending (general).",
          ],
          [
            "A spare plan can make it worse.",
            "Around 2001, Amazon’s website had one for showing delivery times. When it was needed, no page loaded at all. Now Amazon hardly ever uses spare plans, and runs the ones it can’t do without as often as possible (Amazon Builders’ Library).",
          ],
          [
            "Leaving something out is the safest plan.",
            "There’s nothing in it that can break (general).",
          ],
        ),
      ],
      example: [code("text", "A test with a silent extra", exampleCode.practise)],
    },
  ),

  "one-lamp-at-a-time": step(
    "One lamp at a time",
    "Ideas is well again (“back ✓”). Somebody switches it on for everybody at once (“ideas: on for all”). But its memory is empty, so each answer takes long, and it can’t keep up (“2,517 turned away ✗”). So they try again, bit by bit (“10 %, 20 %, 30 %…”), and Ideas remembers more and more (“keeping up ✓”). Kai sees them again (“ideas are back ✓”). But what about the reviews? They’ve been off since the sale (“still off?”). So that switch is turned back, too (“all on ✓”).",
    {
      body: [
        p(
          "The power’s back! If everybody in the street switches everything on at the same time, it may go out again. So: first the fridge, then the lamps, and then the TV. And don’t forget the clock in the kitchen. It’s still blinking!",
        ),
      ],
      example: [p("After the flu, you don’t run a race on the first day. You go for a walk.")],
    },
    {
      body: [
        leadInList(
          [
            "A service that comes back is weak.",
            "Its cache is empty, so every answer costs the full price. With everybody at once, it turned away 2,517 requests in the first 27 seconds. With a tenth more every 30 seconds, it turned away none (simulated).",
          ],
          [
            "Bring the load back gradually,",
            "so that caches can fill up and connections can be made (Google SRE).",
          ],
          [
            "Is it really mended?",
            "If the cause is still there, it starts all over again (Google SRE).",
          ],
          [
            "How does it end?",
            "Find out before you need it: does the shop get out of its simple mode by itself, or does somebody have to do it (Google SRE)?",
          ],
          [
            "Nobody misses what’s quietly off.",
            "Show every switch that’s off in one place, with a name and a date, and send a reminder (general). Some teams give their switches an expiry date (martinfowler.com).",
          ],
        ),
      ],
      example: [code("text", "What’s off, and how it comes back", exampleCode.oneLamp)],
    },
  ),

  // ----- Scenario: the switch was in the dark -----
  "no-switch": step(
    "Nobody can find the switch",
    "The Switchboard itself is down (“down ✗”). The Shop API asks it before it makes a page, gets no answer, and stops (“no switches: stop ✗”). Checkout is well, and so is Ideas (“I’m well!”, “me too!”). But Kai gets an error page (“error page ✗”). The thing that was there to help has closed the shop.",
    {
      body: [
        p(
          "The lights go out. Where’s the torch? In the cupboard in the cellar. And where’s the switch for the cellar’s light? In the cellar. Oh dear!",
        ),
      ],
      example: [p("The key to the first-aid box is locked in the first-aid box.")],
    },
    {
      body: [
        leadInList(
          [
            "The switches are a dependency, too,",
            "and every page needs them. When they were asked for each time, every page failed with them (tried out).",
          ],
          [
            "One place for all servers",
            "makes a change quick, but it can also make all of them fail together (Google SRE).",
          ],
          [
            "Can you still get in?",
            "If the page with the switches needs the same sign-in or network as the shop, it goes down with the shop (general).",
          ],
        ),
      ],
      example: [code("text", "Every page needs the switches", exampleCode.noSwitch)],
    },
  ),

  "remember-them": step(
    "Remember where they were",
    "The Switchboard is down again (“down ✗”). This time, the Shop API remembers how the switches were (“as of 2 minutes ago”), and Kai gets the page (“kettle and Buy ✓”). Then a new copy of the Shop API starts, and has nothing to remember. It has a safe answer built in (“new here: no extras”), and people can still buy (“selling ✓”).",
    {
      body: [
        p(
          "You know your way around at home, even in the dark, because you remember where everything was. And a visitor? A visitor gets a torch at the door.",
        ),
      ],
      example: [
        p(
          "Traffic lights that are off. There’s a sign on the pole that still says who goes first.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Keep the last good answer,",
            "and don’t throw it away because a new one didn’t come (AWS docs). With the switches down, the pages came straight from memory (tried out).",
          ],
          [
            "Have an answer for the first start as well:",
            "a list that comes with the code, is kept up to date, and is tested (AWS docs).",
          ],
          [
            "Choose the safe side for each switch.",
            "For an extra, that’s usually “off”. For Buy, it’s “on” (general).",
          ],
          [
            "Say so in the log,",
            "or nobody will know that the switches don’t work any more (general).",
          ],
        ),
      ],
      example: [code("text", "The last ones, or the safe ones", exampleCode.rememberThem)],
    },
  ),

  // ----- Scenario: on, off, on, off -----
  "one-limit": step(
    "One limit for both",
    "The shop has a rule: above 80 %, the ideas go off, and below 80 %, they come back. It gets busy (“95 %: ideas off”). Without them, there’s room again (“60 %: ideas on”). But with them, it’s too much (“95 %: ideas off”). So it goes on like that (“226 times an hour ✗”), and at Kai’s page, the box comes and goes (“there? gone? there? ✗”).",
    {
      body: [
        p(
          "The lamp says, “It’s dark, so I’ll go on.” Then it says, “It’s bright, so I’ll go off!” On, off, on, off, all night. Nobody can sleep!",
        ),
      ],
      example: [p("A tap that’s always too hot or too cold, because you keep turning it.")],
    },
    {
      body: [
        leadInList(
          [
            "Switching off changes what you measure.",
            "The ideas themselves are 35 of the 95 %. Without them, it looks as if the rush is over.",
          ],
          ["In an hour, the ideas were switched 226 times", "(simulated)."],
          [
            "Each time costs something:",
            "empty caches, new connections, and a page that jumps (general).",
          ],
          [
            "A rule that’s too clever can go round in circles.",
            "Have a quick way to turn the rule itself off (Google SRE).",
          ],
        ),
      ],
      example: [code("text", "One limit, two directions", exampleCode.oneLimit)],
    },
  ),

  "two-limits": step(
    "Two limits",
    "Now there are two rules. Above 80 %, the ideas go off (“95 %: ideas off”). At 60 %, nothing happens (“60 %: still off”). They come back only when it’s really quiet (“under 45 %: ideas on”), and there’s room for them (“80 %, and it’s calm ✓”). Kai’s page doesn’t flicker any more (“nice and steady ✓”).",
    {
      body: [
        p(
          "“I go on when it’s really dark,” says the lamp, “and off when it’s really bright. In between, I stay as I am.” And everybody sleeps well.",
        ),
      ],
      example: [p("The heating comes on at 19 degrees, and goes off at 21.")],
    },
    {
      body: [
        leadInList(
          [
            "Off at 80, on at 45.",
            "The gap has to be bigger than what the extras cost: 45 and 35 make 80.",
          ],
          ["The ideas were switched twice in that hour:", "once off, and once on (simulated)."],
          [
            "Waiting helps as well, but less.",
            "With one limit and at least five minutes between two changes, it was 8 times (simulated).",
          ],
          [
            "Both came back for good at about the same time,",
            "so nothing was lost by being patient (simulated).",
          ],
        ),
      ],
      example: [code("text", "A gap between off and on", exampleCode.twoLimits)],
    },
  ),
};
