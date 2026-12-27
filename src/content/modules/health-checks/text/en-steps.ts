import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Health Checks module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/health-checks.md (approved 2026-12-27).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: What to ask -----
  "are-you-okay": step(
    "Are you okay?",
    "The Front door sends people to both shops in turn. Then Shop 1 gets stuck (“stuck…”). It doesn’t tell anybody, so Kai is sent there all the same, and waits for nothing (“no answer ✗”). From now on, the Front door asks both shops, again and again (“are you okay?”). Shop 2 answers (“I’m okay ✓”). Shop 1 doesn’t, twice in a row. So the Front door leaves it out (“a break for Shop 1”), and sends Kai to Shop 2 (“bought ✓”).",
    {
      body: [
        p(
          "The class is on a trip. Every few minutes, the teacher calls: “Is everybody okay?” “Yes!” “Yes!” “Yes!” And one child says nothing. Oh! That child is sitting on a stone, and can’t go on. It’s good that somebody asked, because the child didn’t say anything.",
        ),
      ],
      example: [p("A sleepover. “Are you still awake?” No answer is an answer, too.")],
    },
    {
      body: [
        leadInList(
          [
            "A health check is a small question",
            "that a load balancer asks each server regularly, to find out where it can send people (Amazon Builders’ Library).",
          ],
          [
            "Why ask?",
            "Broken servers often don’t simply stop. They stay, and do harm, sometimes more than you’d expect from one server (Amazon Builders’ Library).",
          ],
          [
            "What it’s worth:",
            "one of two shops was stuck for 9 of 10 seconds. Without a check, 110 of 200 requests were answered. With a check each second, it was 184 (tried out).",
          ],
          [
            "It has its own address,",
            "often /health (Azure docs). 200 means yes, and 503 means not now.",
          ],
          [
            "The way back:",
            "the load balancer goes on asking. Amazon’s takes a server out after 2 misses in a row, and back in after 5 good answers, unless you change that (AWS docs).",
          ],
          [
            "More about noticing",
            "is in Fault Tolerance. Here, it’s about the question, and what you do with the answer (general).",
          ],
        ),
      ],
      example: [code("text", "The question, and who asks it", exampleCode.areYouOkay)],
    },
  ),

  "a-nod": step(
    "A nod isn’t enough",
    "The disk of Shop 1 is broken, and it can’t read its prices any more. The Front door asks, and Shop 1 nods (“I’m okay ✓”). So Kai is sent there, to look at a raincoat, and gets an error (“error page ✗”). That was the wrong question. The Front door thinks of a better one (“what’s a raincoat?”). Shop 2 knows (“25 euros ✓”). Shop 1 doesn’t (“can’t read prices ✗”), and is left out. Now Kai gets an answer (“25 euros ✓”).",
    {
      body: [
        p(
          "“Are you okay?” asks the teacher. The child nods. But the child’s always nodding, because there’s music in those headphones! So the teacher asks something else: “Can you show me your lunchbox?” Now you can see who’s really listening, and who’s left the lunchbox on the bus.",
        ),
      ],
      example: [p("You try a torch in the shop. The click isn’t enough. You want to see light.")],
    },
    {
      body: [
        leadInList(
          [
            "A weak question gets a weak answer.",
            "One of two shops couldn’t read its prices. With a check that only says “I’m here”, 100 of 200 requests worked. With one that reads a price, 180 did (tried out).",
          ],
          [
            "Three depths",
            "(Amazon Builders’ Library): is it there at all (liveness)? Does everything work that belongs to this server alone, such as its disk (local)? And can it reach the others (dependency)? The third one is tricky: see step 5.",
          ],
          [
            "An open port says very little.",
            "In Kubernetes, a TCP check passes even if the server closes the connection again right away (Kubernetes docs).",
          ],
          [
            "It happened at Amazon.",
            "A bug made some web servers send empty error pages. The check saw that the program was running and answering, but not that the answers were wrong (Amazon Builders’ Library).",
          ],
          ["Only read.", "A check shouldn’t change any real data, or start anything (Azure docs)."],
          [
            "And keep it small.",
            "Checks that do a lot, very often, take away what the customers need (Azure docs).",
          ],
        ),
      ],
      example: [code("text", "A weak question, and a better one", exampleCode.aNod)],
    },
  ),

  "awake-or-ready": step(
    "Awake, or ready?",
    "Shop 1 has just started, and it’s reading its prices. Two are asking now. The Caretaker wants to know if it’s awake (“are you awake?”), and the Front door wants to know if it’s ready (“are you ready?”). Shop 1 answers both (“awake, not ready yet”). So nobody restarts it, and nobody sends it any customers. Kai goes to Shop 2 (“bought ✓”). A little later, Shop 1 has read everything (“ready ✓”). On another day, it’s stuck, and doesn’t answer at all (“stuck ✗”). Now the Caretaker does something (“I’ll restart you!”), and Shop 1 starts again (“ready ✓”).",
    {
      body: [
        p(
          "In the morning, there are two questions. “Are you awake?” “Yes…” “Are your shoes on?” “No!” Then the child’s awake, but can’t go out yet. So we wait a bit. Nobody has to wake that child again! You only do that with somebody who’s still snoring.",
        ),
      ],
      example: [
        p(
          "The oven’s on, but it isn’t hot yet. Don’t put the cake in. And don’t buy a new oven, either.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Two questions, two reactions",
            "(Kubernetes docs). Liveness: if not, the container is restarted. Readiness: if not, it gets no requests, but goes on running, and is asked again.",
          ],
          [
            "A third one for the start.",
            "Until the startup probe has passed once, the other two don’t run (Kubernetes docs).",
          ],
          [
            "Impatience is dangerous.",
            "A shop needed 3 seconds to get ready, and was restarted after 2. In 15 seconds, it was restarted 6 times, and never got ready. With time to start, it took 3.3 seconds (tried out).",
          ],
          [
            "Too early isn’t good, either.",
            "Customers were sent to a new shop at once, and 20 or 21 of 120 got an error. When it said itself that it was ready, it was none (tried out).",
          ],
          [
            "Restart only if that helps,",
            "for example if a program is stuck for good. Wrong liveness checks can make a failure spread (Kubernetes docs).",
          ],
          [
            "A common pattern:",
            "the same cheap address for both, but the restart needs more misses (Kubernetes docs). So the shop is left out first, and restarted only later.",
          ],
        ),
      ],
      example: [code("text", "Three questions in Kubernetes", exampleCode.awakeOrReady)],
    },
  ),

  // ----- Chapter 2: What to do with the answer -----
  "one-sneeze": step(
    "One sneeze isn’t the flu",
    "Shop 1 is tidying up its memory, and that takes a second (“a short pause…”). At that very moment, the Front door asks. It’s strict (“one miss: out! ✗”). Now Shop 2 has to do everything (“all of them? Phew!”), and Shop 1 doesn’t understand it (“I only sneezed!”). So the Front door learns to count. The next pause comes (“one miss… I’ll wait”), and Shop 1 is back in time (“here I am ✓”). But one day, Shop 1 really stops (“stopped ✗”). Then the Front door is sure (“three misses: out”), and Kai doesn’t notice much (“bought ✓”).",
    {
      body: [
        p(
          "Achoo! “Are you ill? Then you have to go home!” No, no, it was only one sneeze. The teacher waits a bit. One sneeze is nothing. But achoo, achoo, achoo, and a hot forehead? Then somebody calls Mum.",
        ),
      ],
      example: [
        p("You don’t cancel a picnic because of one cloud. If the whole sky’s grey, you do."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Three numbers decide:",
            "how often you ask, how long you wait for an answer, and how many misses in a row count (AWS docs).",
          ],
          [
            "Strict or calm?",
            "Asked every second, with half a second of patience (tried out). Out after 1 miss: a real stop was found in 0.5 to 1.5 seconds. But 6 or 7 of 10 shops were left out because of a pause of 1.2 seconds. Out after 3 misses: no false alarm in 10, but a real stop took 2.5 to 3.5 seconds.",
          ],
          [
            "Look at what’s set.",
            "Amazon’s load balancer asks every 30 seconds, and 2 misses count (AWS docs). Kubernetes asks every 10 seconds, and 3 count (Kubernetes docs). NGINX Plus asks every 5 seconds, and 1 counts (NGINX docs).",
          ],
          [
            "Work out the longest time:",
            "interval times misses, plus the patience. With Amazon’s settings, that’s 65 seconds in which people can still be sent to a stopped shop (general).",
          ],
          [
            "Come back gently.",
            "A shop that’s just recovered is easily overwhelmed. So NGINX Plus can give it a little more work each second, which is called slow start (NGINX docs).",
          ],
        ),
      ],
      example: [code("text", "How long until somebody notices?", exampleCode.oneSneeze)],
    },
  ),

  "bus-is-late": step(
    "The bus is late",
    "The Orders DB stops (“stopped ✗”). Both shops are fine. But their health check asks the database as well, so both say no (“no Orders DB ✗”). The Caretaker means well (“I’ll restart you!”), and restarts both, which doesn’t help at all. Kai only wanted to look at a raincoat (“shop closed ✗”). So the shops answer only for themselves from now on (“I’m okay ✓”). The Orders DB is still gone. But Kai can look around (“25 euros, buy later ✓”).",
    {
      body: [
        p(
          "The bus is late. “Is everybody okay?” “No! No! No!” shout all the children. So should they all go home, and come back again? That won’t make the bus any faster! The children are fine. So the teacher says: “We’re waiting for the bus. Who’d like to play until then?”",
        ),
      ],
      example: [p("The power’s out in the whole street. A new lamp won’t help.")],
    },
    {
      body: [
        leadInList(
          [
            "If everybody asks the same database, everybody fails together.",
            "The database was gone for 5 of 10 seconds. With a check that asks it, and a door that closes, 109 of 200 people could look at a raincoat. Without that question, all 200 could (tried out).",
          ],
          [
            "Restarting makes it worse.",
            "There were 4 restarts, and only 107 could look (tried out). A restart doesn’t repair a shared database, so liveness shouldn’t ask about others (Azure docs).",
          ],
          [
            "Nobody could buy in those seconds,",
            "whatever the check did. That’s what a database outage means, and no check changes it (tried out).",
          ],
          [
            "For readiness, the advice differs.",
            "Kubernetes and Azure say that it may ask for what the shop can’t work without. Amazon keeps its fast checks to what belongs to the server, and leaves deeper questions to a system that sees everybody (all three in their docs).",
          ],
          [
            "A rule of thumb:",
            "would another copy do better? If yes, leave this one out. If not, tell people (general).",
          ],
          [
            "Don’t make “sometimes” into “always”.",
            "A shop needs the database for buying, not for looking. A check that asks for it makes it necessary for everything (Amazon Builders’ Library).",
          ],
        ),
      ],
      example: [code("text", "Three answers, for three listeners", exampleCode.busIsLate)],
    },
  ),

  "everybody-ill": step(
    "Is everybody ill?",
    "Mia changes the question, and makes a typing mistake (“what’s a raincot?”). Neither shop has ever heard of that (“I don’t know that ✗”). So the Front door leaves out both, and nobody’s left (“nobody left: closed ✗”). Kai can’t get in (“shop closed ✗”), and both shops are bored. The next time, the Front door thinks first (“all ill? I doubt that”). It sends Kai to Shop 1 anyway, and that works (“bought ✓”). And it calls Mia, to have a look at the question (“Mia, please look!”).",
    {
      body: [
        p(
          "The teacher takes everybody’s temperature. 45 degrees! 45 degrees! 45 degrees! Goodness, does everybody have to go to hospital? But the children are hopping around and laughing. So the teacher has a look at the thermometer. It’s broken!",
        ),
      ],
      example: [
        p("The kitchen scales say that an apple weighs three kilos. You don’t doubt the apple."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "If one fails, it’s the server. If all fail at once, it’s probably something else:",
            "the question, the network, or something that they share (general).",
          ],
          [
            "Fail open:",
            "if no server is healthy, Amazon’s load balancer sends requests to all of them (AWS docs). Azure’s App Service doesn’t leave out all of them, either (Azure docs).",
          ],
          [
            "What it’s worth:",
            "the database outage from step 5, with the same strict check, but a door that stays open. Now all 200 people could look at a raincoat, instead of 109 (tried out).",
          ],
          [
            "It’s a safety net, not a plan.",
            "If the database only fails now and then, shops go in and out all the time, and never all at once. Then nothing opens (Amazon Builders’ Library).",
          ],
          [
            "Limit the machine.",
            "Automatic restarts need a limit. If it’s reached, they should stop, and call a person (Amazon Builders’ Library).",
          ],
          [
            "Not everywhere.",
            "If you can’t check whether somebody may come in, the door stays shut. That’s called fail closed (general).",
          ],
        ),
      ],
      example: [code("text", "If nobody’s well, take them all", exampleCode.everybodyIll)],
    },
  ),

  // ----- Chapter 3: Checks you can trust -----
  "too-busy": step(
    "Too busy to answer",
    "There’s a sale (“everybody at once!”). Both shops have a long line. The Front door asks Shop 1 if it’s okay, and the question has to wait in line, too (“40 before you…”). It takes too long, so Shop 1 is left out, in the middle of the rush (“no answer: out ✗”). Now all of them go to Shop 2 (“80 in line ✗”), and Kai waits and waits (“still waiting… ✗”). At the next sale, two things are different. The question goes first (“I’m okay, just busy ✓”), and each shop lets only 20 people wait (“20 in line, no more ✓”). Nobody’s left out, and Kai gets a raincoat (“bought ✓”).",
    {
      body: [
        p(
          "One child is carrying five bags. “Are you okay?” Puff, puff… no answer. “Then sit down!” says the teacher. And now the next child has to carry ten bags. Oh dear! It’s better if you always answer first: “I’m fine, only busy!” And nobody has to carry more than three.",
        ),
      ],
      example: [
        p(
          "A cashier with a long line. If you stand at the very back to ask how it’s going, you’ll have to wait for the answer.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A busy server isn’t a broken one.",
            "But it answers the check too late, and is left out, just when you need everybody. The others get more, and are next. It’s a downward spiral (Amazon Builders’ Library).",
          ],
          [
            "So the check goes first.",
            "Always let it in, and keep a few workers free for it (Amazon Builders’ Library).",
          ],
          [
            "That alone isn’t enough.",
            "130 requests a second, for two shops that manage 100 (tried out). The check waits in line: 318 of 520 were answered within a second, and shops were left out 3 times. The check goes first: nobody was left out, but only 292 or 296 were answered, because the lines got too long. The check goes first, and at most 20 wait: 411.",
          ],
          [
            "Saying no quickly is part of it.",
            "The others got a 503 at once, and could try again later. See Graceful Degradation (general).",
          ],
          [
            "Never restart because of a rush.",
            "Kubernetes warns about that: fewer servers, more work for the rest (Kubernetes docs).",
          ],
          [
            "Answer from memory.",
            "Do bigger checks in the background, and remember the result (Amazon Builders’ Library). But remember when it was, too. An old yes isn’t a yes.",
          ],
        ),
      ],
      example: [code("text", "The check goes first, and the line is short", exampleCode.tooBusy)],
    },
  ),

  "real-customers": step(
    "Look at real customers",
    "The Front door asks, and both shops give good answers (“both okay ✓”). But Shop 1 has an old password for the Orders DB. It can show prices, but it can’t save any orders. Kai wants to buy, and gets an error (“error page ✗”). And so does the next one, and the next. No check asks about that! But the Front door watches, too (“3 errors at Shop 1!”). It gives Shop 1 a break, without waiting for the next check (“having a break…”). Kai tries again, and gets to Shop 2 (“bought ✓”).",
    {
      body: [
        p(
          "“Are you okay?” “Yes!” says the child. But the teacher has eyes, too. That child is limping! So there’s a stone in that shoe. Asking is good. Asking and looking is better.",
        ),
      ],
      example: [
        p(
          "It says “complete” on the box with the jigsaw puzzle. You only know that when the last piece is in.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Active checks ask. Passive checks watch",
            "what happens to real requests. NGINX does that by itself: after one failed attempt, a server gets a break of 10 seconds (NGINX docs).",
          ],
          [
            "What it’s worth:",
            "a shop broke, and was asked every 5 seconds. 189 or 191 of 280 requests worked. With a break after 3 errors in a row, 277 did (tried out).",
          ],
          [
            "You need both.",
            "Watching costs a few people an error, and shows nothing at night, when nobody comes. Asking is free for them, but only finds what you ask for (general).",
          ],
          [
            "Compare them with each other.",
            "Is one shop slower than the others, or strangely fast? Then have a look at it, even if it says yes (Amazon Builders’ Library).",
          ],
          [
            "Ask from outside, too,",
            "from where your customers are. Then you’ll also notice a wrong address, or a certificate that’s run out (Azure docs).",
          ],
          [
            "Don’t tell strangers too much.",
            "In public, “yes” or “no” is enough. Details such as versions and names are only for people who are logged in (Azure docs).",
          ],
          ["Circuit Breaker", "is the same idea, on the caller’s side (general)."],
        ),
      ],
      example: [code("text", "Count the errors of real requests", exampleCode.realCustomers)],
    },
  ),

  // ----- Scenario: the fastest shop -----
  "errors-are-quick": step(
    "Errors are quick",
    "The Front door is clever, and sends people to the shop with the least to do (“who has the least?”). Shop 2 is working (“one moment, please”). Shop 1 is broken, and is done at once each time (“error! Next! Error! ✗”). So it’s always free, and gets nearly everybody (“Shop 1 is so quick!”). Kai’s one of them (“error page ✗”).",
    {
      body: [
        p(
          "The children are looking for ten different leaves. “Done!” calls one after a second. Great, then you can have the next basket! “Done!” And the next! Goodness, that’s quick. Then the teacher looks into the baskets. They’re all empty.",
        ),
      ],
      example: [
        p(
          "The shortest line at the ice cream stand. Everybody runs there. Then you find out why it’s so short: the ice cream’s all gone.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A broken server is often a fast one,",
            "because an error is less work than an answer. If the load balancer prefers whoever has the fewest open requests, the broken one attracts them all, like a black hole (Amazon Builders’ Library).",
          ],
          [
            "Measured with four shops, one of them broken:",
            "in turn, it got 125 of 500 requests. By fewest open requests, it got 288 or 289 (tried out).",
          ],
          [
            "It happened at Amazon,",
            "with the empty error pages from step 2 (Amazon Builders’ Library).",
          ],
        ),
      ],
      example: [code("text", "Who has the least to do?", exampleCode.errorsAreQuick)],
    },
  ),

  "quick-isnt-well": step(
    "Quick isn’t the same as well",
    "First, Shop 1 slows down its errors, so that they take as long as an answer (“error… slowly…”). Now it only gets its share. But the Front door can do more than that, and asks a real question (“what’s a raincoat?”). Shop 1 doesn’t know (“can’t read prices ✗”), and is left out. Kai gets to Shop 2 (“bought ✓”).",
    {
      body: [
        p(
          "Now the teacher looks into the basket before handing out the next one. No leaves? Then no new basket. “Come here, let’s look together at what’s wrong.”",
        ),
      ],
      example: [
        p(
          "Who hands in the maths test after a minute? A genius, or somebody who hasn’t turned the page over. So you look inside.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Slow errors take away the attraction.",
            "Amazon sometimes delays them until they take as long as a normal answer (Amazon Builders’ Library). Here, that brought the broken shop back from 288 or 289 requests to 125, its normal share (tried out).",
          ],
          [
            "But its share still fails.",
            "Only a check that does a small piece of work takes it out: see step 2.",
          ],
          ["Notice when a shop is too fast.", "Alarms usually only ring for slow (general)."],
        ),
      ],
      example: [code("text", "An error that takes its time", exampleCode.quickIsntWell)],
    },
  ),

  // ----- Scenario: the polite goodbye -----
  "just-switched-off": step(
    "Just switched off",
    "Shop 1 gets a new version today. Kai’s order is just being worked on there (“Kai’s order…”). Then somebody simply switches it off (“switched off ✗”). The order is lost (“no answer ✗”). And because the Front door hasn’t asked again yet, it sends the next ones there, too (“Shop 1? Hello?”).",
    {
      body: [
        p(
          "One child is holding the rope for the others who are climbing up. Then somebody calls: “Come, we’re going home!” And the child lets go. Oops! Everybody’s sitting on their bottoms.",
        ),
      ],
      example: [p("Somebody pulls the tablecloth away while you’re still eating.")],
    },
    {
      body: [
        leadInList(
          ["Most stops are on purpose.", "Every update stops each copy once (general)."],
          [
            "Two things go wrong:",
            "requests that it’s working on are cut off, and until the next check, new ones are still sent there (general).",
          ],
          [
            "Measured:",
            "both shops were replaced, one after the other. With simply switching off, 10 of 320 requests were lost in one run, and 34 in the other (tried out).",
          ],
        ),
      ],
      example: [code("text", "One second at the door", exampleCode.justSwitchedOff)],
    },
  ),

  "close-the-door": step(
    "First close the door",
    "This time, Shop 1 says early on that it’s leaving (“no new ones, please”). It isn’t stuck, and it goes on working. The Front door asks, and understands (“then to Shop 2”). Shop 1 finishes Kai’s order in peace (“bought ✓”). Only then does it stop (“all done, bye!”). A little later, the new version is there (“new, and ready ✓”).",
    {
      body: [
        p(
          "“I have to go soon!” says the child with the rope. So nobody new starts climbing. The last ones come up. “Everybody there? Bye then!” And nobody falls down.",
        ),
      ],
      example: [
        p(
          "The swimming pool. “We’re closing soon!” Nobody new gets in, but you may finish your length.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The right order:",
            "say that you’re not ready, go on working until the door has noticed, finish what you’ve started, and only then stop (general). This way, none of 320 requests was lost (tried out).",
          ],
          [
            "Kubernetes does the first part itself.",
            "If a pod is deleted, it’s marked as not ready, and gets no more normal requests (Kubernetes docs).",
          ],
          [
            "But it doesn’t wait forever.",
            "Unless you change it, it has 30 seconds to stop, and then it’s forced to (Kubernetes docs).",
          ],
          ["For load balancers,", "this is called draining (AWS docs)."],
        ),
      ],
      example: [code("text", "Goodbye, in the right order", exampleCode.closeTheDoor)],
    },
  ),
};
