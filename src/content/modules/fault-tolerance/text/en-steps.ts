import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Fault Tolerance module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/fault-tolerance.md (approved 2026-12-26).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Something always breaks -----
  "one-small-hole": step(
    "One small hole",
    "Somebody has typed a comma into a price (“price: 30,00”). Nobody notices. Then Kai wants two kettles, and Shop 1 works out the total (“2 × price = NaN”). It sends that to Kai (“total: NaN ✗”). The next time, Shop 1 looks at the price before it uses it (“comma? that means 30”), and Kai never hears about it (“total: 60 ✓”).",
    {
      body: [
        p(
          "A ship has a tiny hole. That’s not so bad yet. Then water comes in. Hmm! And if nobody does anything, the ship sinks. Oh no! But you can stop it at any time: close the hole, or pump out the water.",
        ),
      ],
      example: [
        p("An open shoelace. It’s only a problem if you step on it, and only then do you fall."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Fault, error, failure.",
            "The fault is the cause: a comma. The error is something wrong inside: NaN. The failure is what people see: a wrong total. Each one can lead to the next, but it doesn’t have to (general).",
          ],
          [
            "Fault tolerance",
            "cuts that chain. There’s a fault, and the system still does its job.",
          ],
          [
            "How strict is the word?",
            "Strictly, nobody notices anything at all. If people get a bit less for a while, it’s called resilience or graceful degradation (Wikipedia). In everyday work, the words get mixed (general).",
          ],
          [
            "NaN is good at hiding.",
            "It doesn’t stop the program, and everything worked out from it is NaN as well (tried out). Check what comes in, at the door.",
          ],
          [
            "You can’t prevent every fault.",
            "Disks wear out, cables get cut, and people make mistakes. So plan for the day after, too (general).",
          ],
        ),
      ],
      example: [code("text", "A comma, and NaN", exampleCode.oneSmallHole)],
    },
  ),

  "which-hole": step(
    "Which hole sinks the ship?",
    "Mia goes from part to part and asks each the same question: what if you stop? Reviews isn’t worried (“without me: fine”). But there’s only one Shop 1 (“without me: no shop”), one Orders DB (“without me: no orders”) and one Front door (“without me: no way in”). Then Shop 1 really stops (“stopped ✗”), and everything stops with it (“error page ✗”).",
    {
      body: [
        p(
          "The captain walks around the ship. “What if the flag falls down?” Then we sail without a flag. “What if the engine breaks?” Then we don’t sail at all! So the captain writes it down: engine, only one. Look after it!",
        ),
      ],
      example: [
        p("There’s only one key to the front door, and it’s in somebody’s pocket in another town."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A single point of failure",
            "is a part that takes everything down with it when it stops.",
          ],
          [
            "Ask about each part:",
            "what happens if it stops? And if it’s slow? And if its answer is wrong (general)?",
          ],
          [
            "The helpers count, too.",
            "A load balancer in front of ten servers is one part again. Amazon used to put two in a pair, and DNS moved everybody to the second one if the first failed (Amazon Builders’ Library).",
          ],
          [
            "Look further than the servers:",
            "a certificate that runs out, one supplier, one cable, or one person who knows the password (general).",
          ],
          [
            "You don’t have to double everything.",
            "A second copy costs money and work. Start where a stop hurts most, and where it’s likely (general).",
          ],
        ),
      ],
      example: [code("text", "The same question for each part", exampleCode.whichHole)],
    },
  ),

  "two-of-everything": step(
    "Two of everything?",
    "A second copy opens (“open, too ✓”). Shop 1 stops (“stopped ✗”), the Front door goes to the other one (“then I’ll ask Shop 2”), and Kai gets the kettle (“ordered ✓”). So everybody feels safe. Shop 1 comes back. Then the Orders DB stops (“stopped ✗”). Both shops need it (“can’t sell ✗”), and two copies are no better than one (“error page ✗”).",
    {
      body: [
        p(
          "The ship gets a second engine. If one breaks, the other one goes on. Clever! But both drink from the same tank. And one day, the tank’s empty. Now both engines are quiet.",
        ),
      ],
      example: [
        p(
          "You have two torches, and both use the same kind of battery. There are none left in the drawer.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "By chance, two rarely fail together.",
            "If each server has a bad day once in 10,000 days, both have one on the same day only once in 100 million (Amazon Builders’ Library).",
          ],
          [
            "That’s only true if they have nothing in common.",
            "One cause that stops both is a correlated failure: the same power, the same network, or the same DNS (Amazon Builders’ Library).",
          ],
          [
            "The same program is something in common, too.",
            "A bug that stops one copy can stop all of them (Amazon Builders’ Library). See the scenario “The poison order”.",
          ],
          [
            "So are the people.",
            "Don’t change all copies at the same time. Then a mistake hits only some of them (Amazon Builders’ Library).",
          ],
          [
            "A second copy must be able to do it all alone.",
            "If both are always more than half busy, one can’t carry the load of two (general). Redundancy will show the kinds of spares, for databases as well.",
          ],
        ),
      ],
      example: [
        code("text", "Two copies, by chance and with one database", exampleCode.twoOfEverything),
      ],
    },
  ),

  // ----- Chapter 2: Keep it small -----
  "walls-inside": step(
    "Walls inside the ship",
    "Reviews doesn’t answer today (“no answer…”). Shop 1 can talk on ten lines at a time, and every page asks for the stars. Soon, all ten are waiting for Reviews (“10 of 10 lines busy ✗”). Kai doesn’t need any stars, only a kettle, but there’s no line left to the Orders DB (“can’t buy ✗”). Then Shop 1 gets a wall (“3 lines for Reviews”). Three are stuck, and seven are free. Kai’s page has no stars, but it has a Buy button that works (“no stars, but bought ✓”).",
    {
      body: [
        p(
          "Inside, a big ship has walls with thick doors. If there’s a hole, only one room gets wet. The doors shut, and the water stays there. The other rooms are dry, and the ship swims on.",
        ),
      ],
      example: [
        p("A lunchbox with little boxes inside. If the yoghurt leaks, the biscuits stay crunchy."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A bulkhead",
            "is one of those walls in a ship. In software, each service gets its own share of the connections, so a slow one can use up only its own (Azure docs).",
          ],
          [
            "What it did here:",
            "with ten lines for everything, 2 of 30 purchases worked. With at most three for Reviews, all 30 did, and most pages came without stars (tried out).",
          ],
          [
            "When it’s full, say so at once.",
            "Don’t let people queue up for a line. Leave the stars out: see Fallback UI.",
          ],
          [
            "It goes together with its neighbours.",
            "Timeout Handling frees a line that’s stuck. Circuit Breaker stops asking. But a wall helps from the first second, before anybody has noticed anything (general).",
          ],
          [
            "Walls can be bigger, too:",
            "separate processes, containers or servers for each group of customers (Azure docs). The price is that free places on one side don’t help the other side (Azure docs).",
          ],
        ),
      ],
      example: [code("text", "At most three calls to Reviews at a time", exampleCode.wallsInside)],
    },
  ),

  "the-lookout": step(
    "The lookout",
    "The Lookout calls the shops every few seconds. Shop 1 crashes (“crashed ✗”), and that’s easy to see (“I saw that ✓”). The next day, Shop 1 is there, but it says nothing (“stuck…”). The Lookout has to guess (“3 calls, no answer”). And on the third day, both answer quickly, but not the same (“kettle: 3 euros”, “kettle: 30 euros”). Everything looks fine to the Lookout (“both answer ✓”). But which one is right (“3 or 30?”)?",
    {
      body: [
        p(
          "Up on the mast sits the lookout. A loud bang? Easy, everybody heard that! No sound from the kitchen? Hmm, is the cook asleep? But what if two clocks show different times? You can’t tell which one is right. With three clocks, you can: two of them will agree.",
        ),
      ],
      example: [
        p(
          "A friend who shouts is easy to find in the woods. A friend who’s quiet is harder. And a friend who points the wrong way is the hardest.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Three ways to go wrong:",
            "stopping, being silent or late, and answering wrongly. Each is harder to notice than the one before (general).",
          ],
          [
            "Ask regularly, and don’t panic.",
            "A load balancer typically sends a small request to each server, and leaves a server out after several missing answers in a row (Amazon Builders’ Library).",
          ],
          [
            "How often?",
            "With a check each second, 93 of 100 orders got through when a copy stopped. Without any check, it was 70 (tried out). Asking more often notices sooner, but takes a short pause for a stop more easily.",
          ],
          [
            "Silent can mean dead or only slow.",
            "From outside, nobody can tell for sure (general). See the scenario “Two captains”.",
          ],
          [
            "Two copies can only tell that something’s wrong.",
            "With three, the majority wins, and one wrong answer is outvoted (Wikipedia). Few shops go that far. Most check whether an answer makes sense (general).",
          ],
          ["Health Checks", "will show what a good question is."],
        ),
      ],
      example: [code("text", "More than half have to agree", exampleCode.theLookout)],
    },
  ),

  "start-again": step(
    "Start again, clean",
    "Shop 1 has been running for weeks, and is all mixed up (“all mixed up ✗”). Nobody knows why. The Lookout doesn’t ask, and starts it again (“start again, clean”). A moment later, Shop 1 is like new (“like new ✓”). But the next day, it stops as soon as it starts (“stopped ✗”). The Lookout tries again, and waits a little longer each time (“10 s, 20 s, 40 s…”). It doesn’t help. So the Lookout calls a person (“that’s enough: Mia!”).",
    {
      body: [
        p(
          "The pump makes a funny noise. The sailor switches it off, counts to three, and switches it on again. It works! But if it stops again, and again, and again, then switching won’t help. Then you fetch somebody who can mend it.",
        ),
      ],
      example: [p("You’ve lost your place while counting. So you start again at one.")],
    },
    {
      body: [
        leadInList(
          [
            "A restart throws the bad state away,",
            "and goes back to one that’s known to work. It clears faults that come and go. It can’t clear a bug that’s there each time (general).",
          ],
          [
            "Somebody else has to do it.",
            "In Erlang, a supervisor starts, stops and watches its children, and starts them again when they end (Erlang docs). Kubernetes does it for containers (Kubernetes docs).",
          ],
          [
            "It’s quick.",
            "A small Node server answered again after about a quarter of a second (tried out). A real one takes longer, because it also has to connect and load.",
          ],
          [
            "Wait longer each time.",
            "Kubernetes waits 10, 20, 40 seconds and so on, up to five minutes. After ten good minutes, it forgets the past (Kubernetes docs). That’s what CrashLoopBackOff means.",
          ],
          [
            "Know when to give up.",
            "With Erlang’s defaults, a second restart within five seconds is too many. The supervisor stops, and the one above it decides (Erlang docs).",
          ],
          ["Write down why, before it’s gone.", "A restart also wipes away the traces (general)."],
        ),
      ],
      example: [code("text", "Start again, and wait longer each time", exampleCode.startAgain)],
    },
  ),

  // ----- Chapter 3: Ready for the next one -----
  "the-logbook": step(
    "The logbook",
    "Kai’s order has three steps: pay, pack and send. Shop 1 does the first one, and writes it down (“1. paid”). Then it stops (“stopped ✗”). Shop 2 takes over, and looks into the logbook first (“what’s done already?”). Paying is done, so it goes on with packing (“then I’ll pack it”), writes that down as well, and sends the parcel (“paid, packed, sent ✓”). Kai has paid once, and gets one kettle (“one kettle, paid once ✓”).",
    {
      body: [
        p(
          "The captain writes everything in a big book: where we are, and what’s done. Then the captain gets a cold and has to go to bed. Another one comes, reads the last page, and sails on. Nobody has to go back to the harbour and start again!",
        ),
      ],
      example: [p("A bookmark. You stop reading, and tomorrow you go on from there.")],
    },
    {
      body: [
        leadInList(
          [
            "What’s only in memory is gone after a crash.",
            "So a copy shouldn’t keep anything that matters to itself. Then any other copy can carry on (general).",
          ],
          [
            "Save after each step.",
            "Without that, the next copy started from the beginning, and Kai paid twice. With it, Kai paid once (tried out).",
          ],
          [
            "A small gap stays.",
            "If Shop 1 stops after paying, but before writing it down, Kai still pays twice (tried out). Writing first isn’t better: then it may say “paid” when nobody has.",
          ],
          [
            "So make it safe to do a step twice.",
            "Send the same order number each time, and the payment service knows it already. See Idempotency.",
          ],
          [
            "In the browser, too.",
            "Save a long form while people are filling it in, and a crash or a reload won’t cost them everything (general).",
          ],
        ),
      ],
      example: [code("text", "Skip what’s done, and write down each step", exampleCode.theLogbook)],
    },
  ),

  "lifeboat-drill": step(
    "The lifeboat drill",
    "It’s a quiet Tuesday, and Mia has a plan (“drill: stop Shop 1”). Shop 1 is stopped (“stopped on purpose”). Nobody should notice. But the Front door still sends every second order there (“still asking Shop 1”), and Kai notices (“error page ✗”). So Mia ends the drill at once (“stop the drill!”). Now the Front door learns something new (“no answer? ask Shop 2”). The next Tuesday, they do it again (“stopped on purpose”), and Kai just buys a kettle (“didn’t notice ✓”).",
    {
      body: [
        p(
          "The sun’s shining, and the captain rings the bell. “Everybody to the lifeboats!” It’s only practice. And look: one boat won’t come down, because its rope is stuck. Good that we know today, and not in a storm!",
        ),
      ],
      example: [p("You try on your raincoat at home, before it rains. Does it still fit?")],
    },
    {
      body: [
        leadInList(
          [
            "Chaos engineering:",
            "experiments on a system, to find out whether it really stands up to a bad day (Principles of Chaos).",
          ],
          [
            "It isn’t just breaking things.",
            "Say what normal looks like, say what you expect, break one thing that could really happen, and compare (Principles of Chaos).",
          ],
          [
            "What a drill can find:",
            "with two copies and no check, only 70 of 100 orders got through. With one more try at the other copy, all 100 did (tried out).",
          ],
          [
            "Only try again if it’s safe.",
            "An order that got no answer may have arrived. It needs its order number: see Idempotency.",
          ],
          [
            "Keep it small, and have a way to stop.",
            "The people who run it have to keep the harm small (Principles of Chaos). Start on a test system, in working hours, with everybody told (general).",
          ],
          [
            "And then for real, and regularly.",
            "Only the real system has real visitors, and it changes all the time (Principles of Chaos). Graceful Degradation has the same idea, for its simple mode.",
          ],
        ),
      ],
      example: [code("text", "Mia’s plan, and what came out", exampleCode.lifeboatDrill)],
    },
  ),

  // ----- Scenario: two captains -----
  "only-slow": step(
    "Not dead, only slow",
    "Shop 1 is about to send Kai’s kettle, and freezes (“frozen…”). The Lookout hears nothing, and makes a decision (“Shop 1 is gone”). Shop 2 takes over, and sends the kettle (“sent it ✓”). Then Shop 1 wakes up. It doesn’t know that it was away (“where was I? Sending!”). Now there are two parcels (“sent twice ✗”, “two kettles? ✗”).",
    {
      body: [
        p(
          "The captain falls asleep, so another one takes the wheel. “Left!” Then the first captain wakes up and calls: “Right!” Two captains, and nobody knows where to go.",
        ),
      ],
      example: [p("Two people both think that it’s their turn to feed the cat. Lucky cat!")],
    },
    {
      body: [
        leadInList(
          ["Two that both think they’re in charge:", "that’s called split brain."],
          [
            "A long pause is enough,",
            "for example when the program is tidying up its memory, or the computer is busy (general).",
          ],
          [
            "A time limit alone doesn’t help.",
            "Shop 1’s turn lasted one second, and it froze for two. When it went on, it didn’t look at the clock again, and both sent a kettle (tried out).",
          ],
          ["Looking first isn’t enough, either:", "it can freeze right after looking."],
        ),
      ],
      example: [code("text", "Frozen, right after looking", exampleCode.onlySlow)],
    },
  ),

  "newest-number": step(
    "The newest number wins",
    "Now each turn has a number, and it goes up each time. Shop 1 had number 1, and freezes again (“number 1, frozen…”). Shop 2 gets the next one (“I’m number 2 ✓”), and the Orders DB remembers it (“newest: 2”). When Shop 1 wakes up and wants to send, the Orders DB says no (“1 is too old: no ✓”). Kai gets one kettle (“one kettle ✓”).",
    {
      body: [
        p(
          "Each new captain gets a hat with a number on it. The sailors only listen to the highest number. “Sorry, you’re number one, and we have a number two!”",
        ),
      ],
      example: [p("A new timetable at the bus stop. The one with the latest date counts.")],
    },
    {
      body: [
        leadInList(
          [
            "A fencing token",
            "is a number that grows with each turn. Whoever does the work sends it along (general).",
          ],
          [
            "The one who receives it has to check it.",
            "With the check, the late one was refused, and one kettle was sent (tried out).",
          ],
          [
            "The numbers must come from one place",
            "that can’t have two captains itself: a database, or a small group that decides by majority (general).",
          ],
          [
            "A service outside may not know your numbers.",
            "Give it the order number instead, so that it does the job only once: see Idempotency.",
          ],
        ),
      ],
      example: [code("text", "An older number is refused", exampleCode.newestNumber)],
    },
  ),

  // ----- Scenario: the poison order -----
  "every-copy": step(
    "It breaks every copy",
    "Ten orders are waiting. Number 4 is strange: it has no item. Shop 1 takes it, and crashes (“order 4: crash ✗”). The Lookout starts Shop 1 again, and the order goes to Shop 2. It crashes as well (“order 4: crash ✗”). So the order goes back to the front of the line (“4 first, then 5 to 10”). The Lookout runs from one to the other (“again, and again…”), and Kai’s order, number 7, is stuck behind it (“where’s my kettle? ✗”).",
    {
      body: [
        p(
          "One sailor eats a bad fish, and gets a tummy ache. “Who wants the rest?” The next sailor eats it, too! Please, somebody throw away that fish.",
        ),
      ],
      example: [p("One page always jams the printer. You put it back on top, and print again.")],
    },
    {
      body: [
        leadInList(
          [
            "Google calls it a query of death:",
            "a request whose content crashes the server (Google SRE).",
          ],
          [
            "More copies don’t help,",
            "because all of them run the same program. That’s a correlated failure again.",
          ],
          [
            "Restarting doesn’t help, either.",
            "In five seconds, there were 67 crashes, and only 3 of 10 orders got done (tried out).",
          ],
          ["Trying again carries it around:", "each new try takes one more copy down."],
        ),
      ],
      example: [code("text", "The same order, for ever", exampleCode.everyCopy)],
    },
  ),

  "put-aside": step(
    "Put it aside",
    "Now the Orders DB counts the tries (“order 4: try 3 of 3”). One last crash (“order 4: crash ✗”), and the order goes to a place of its own (“order 4: put aside”). The others move up, and are done in no time (“5 to 10: done ✓”). Kai’s kettle is on its way (“there it is ✓”). And Mia gets a note (“Mia, see order 4”).",
    {
      body: [
        p(
          "The cook puts the bad fish into a box, and closes the lid. On it, the cook writes: “Don’t eat! Look at it later.” And everybody else gets soup.",
        ),
      ],
      example: [p("The one nut that won’t crack goes to the side, and you eat the others.")],
    },
    {
      body: [
        leadInList(
          [
            "Give each order a few tries, and then put it aside.",
            "With three tries, 9 of 10 orders got done, with 3 crashes (tried out). Many message queues can do that, and call the place a dead-letter queue (general).",
          ],
          ["Count before the work starts.", "After the crash, it’s too late to count."],
          [
            "Somebody has to look there.",
            "Without an alarm, it’s a drawer for lost orders (general).",
          ],
          [
            "Better still, check orders when they come in,",
            "as in step 1, so that a missing item is an error message and not a crash.",
          ],
        ),
      ],
      example: [code("text", "Count first, then work", exampleCode.putAside)],
    },
  ),
};
