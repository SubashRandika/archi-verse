import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Timeout Handling module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/timeout-handling.md (approved 2026-12-25).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: How long to wait ------------------------------------------------------------
  "waiting-for-ever": step(
    "Waiting for ever",
    "Kai presses Buy (“buying…”). The Shop API asks the Stock service, which is stuck today (“stuck ✗”). Nobody told the Shop API when to stop waiting, so it waits, and everybody who comes after Kai waits too (“50 waiting, no limit ✗”). Then it gets a limit (“2 s, and that’s enough”), and Kai soon hears something (“sorry, try later”).",
    {
      body: [
        p(
          "You ring the pizza shop. It rings, and rings, and rings. If you never put the phone down, you’ll be standing there all night, and nobody else at home can use the phone! So decide before you ring: “Ten rings. Then I’ll make some toast.”",
        ),
      ],
      example: [p("A bus that doesn’t come. After a quarter of an hour, you start walking.")],
    },
    {
      body: [
        leadInList(
          [
            "Many things wait for ever, unless you say otherwise.",
            "gRPC sets no deadline by default (gRPC docs), and PostgreSQL sets no limit on a query (PostgreSQL docs). Nor does fetch() (Request Cancellation).",
          ],
          [
            "Waiting isn’t free.",
            "Whoever’s waiting holds on to a connection and some memory (Google SRE).",
          ],
          [
            "It spreads to things that work.",
            "Six stuck requests filled a browser’s connections to one site, and a quick seventh was still waiting after 8 seconds. With a 2-second limit on the six, it got through after 2 (tried out, with HTTP/1.1).",
          ],
          ["So put a limit on every call to another program,", "even on the same computer (AWS)."],
        ),
      ],
      example: [code("text", "Without a limit, and with one", exampleCode.waitingForEver)],
    },
  ),

  "which-wait": step(
    "Which wait?",
    "The Shop API calls Payments, four times. The first time, nobody’s there (“nobody there”, “connect: up to 1 s”). The second time, somebody is, but the answer doesn’t come (“thinking…”, “first answer: up to 4 s”). The third time, the answer starts, and then stops (“stopped halfway”, “silence: up to 2 s”). The fourth time, it all arrives, a bit at a time, and there’s a limit for that as well (“all of it: up to 6 s”).",
    {
      body: [
        p(
          "There are lots of ways to wait for a pizza. Nobody picks up the phone. Or they do, but no pizza comes. Or it comes one slice at a time, and after the third slice, nothing! You wouldn’t wait the same time for each of those.",
        ),
      ],
      example: [
        p(
          "A train. It may not come. It may come, and not open its doors. Or it may stop between two stations.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Connecting should be quick,",
            "so its limit can be short. AWS sets one for connecting, and another for the request.",
          ],
          [
            "Silence is different from slowness.",
            "An answer that took 4.9 seconds, a bit at a time, got past a 1-second limit on silence, but not a 3-second limit on the whole trip (tried out).",
          ],
          [
            "Know what yours measures.",
            "nginx’s proxy_read_timeout counts the time between two reads, “not for the transmission of the whole response” (nginx docs). AbortSignal.timeout() counts the whole trip, and Node.js’s timeout option counts silence (tried out).",
          ],
          [
            "Use two:",
            "one for silence, to notice trouble early, and one for the whole trip, so that it ends (general).",
          ],
        ),
      ],
      example: [code("text", "Two different waits", exampleCode.whichWait)],
    },
  ),

  "not-too-short": step(
    "Not too short, not too long",
    "The Stock service usually answers quickly (“usually 0.12 s”), but now and then it takes longer. With a very short limit, the Shop API keeps giving up on answers that were nearly there (“0.16 s: too short ✗”). With a very long one, a stuck answer holds it up (“30 s: too long”). Then somebody looks at how long the answers really take (“1.2 s: just right ✓”).",
    {
      body: [
        p(
          "How long does a pizza take? If you put the phone down after a minute, you’ll never get one, even though it’s in the oven! And if you wait until bedtime, you’ll go to bed hungry. So think: how long does it nearly always take? Then wait a little longer than that.",
        ),
      ],
      example: [p("A friend who’s usually five minutes late. You give them ten.")],
    },
    {
      body: [
        leadInList(
          [
            "Start with real answer times.",
            "Decide how many good answers you can bear to lose, such as 1 in 1,000, and look up that percentile: p99.9 (AWS).",
          ],
          [
            "Never use the average.",
            "Of 100,000 made-up times, a limit at the average cut off one in three. At p99.9, it was 1 in 1,000 (tried out).",
          ],
          [
            "Too short makes more work,",
            "because people and programs try again (AWS). Too long keeps everybody waiting for something that’s broken.",
          ],
          [
            "Leave some room",
            "if the times are all very alike, or a small slowdown will cut off a lot of them at once. Over the internet, allow for slow networks too (both AWS). Look again when the service changes (general).",
          ],
        ),
      ],
      example: [code("text", "Choosing the number", exampleCode.notTooShort)],
    },
  ),

  // ----- Chapter 2: Limits that fit together ----------------------------------------------------
  "one-budget": step(
    "One budget",
    "To sell a kettle, the Shop API makes three calls, one after another. Each has a limit of 5 seconds, and today, each takes 4.5. No limit’s broken, but Kai has waited for ages (“14 seconds…”). So the next time, the whole job gets one budget (“8 s for everything”). The first call spends some of it (“3.5 s left”). When it’s all gone, the Shop API stops, and says so (“an answer after 8 s”).",
    {
      body: [
        p(
          "The film starts at eight. If they take ages to pick up the phone, there’s less time left for the pizza. If the oven’s slow, there’s even less time to eat it. But when it’s eight o’clock, it’s eight o’clock!",
        ),
      ],
      example: [p("Pocket money. What you spend on sweets, you can’t spend on a comic.")],
    },
    {
      body: [
        leadInList(
          [
            "Limits add up.",
            "Three calls of 4.5 seconds, each inside its own limit of 5, took 14 seconds together (tried out, at a tenth of the size).",
          ],
          [
            "Set one deadline at the start,",
            "and give each call only what’s left. If 7 of 30 seconds are gone, the next call gets 23 (Google SRE).",
          ],
          [
            "Pass it on",
            "(Request Cancellation). gRPC sends the time that’s left, and not the time on the clock, because two computers’ clocks may differ (gRPC docs).",
          ],
          [
            "Retries spend the same budget",
            "(Retry and Exponential Backoff). If there isn’t enough left, don’t start (Google SRE).",
          ],
        ),
      ],
      example: [code("text", "Eight seconds for all three", exampleCode.oneBudget)],
    },
  ),

  "outside-longest": step(
    "The outside waits longest",
    "Payments is stuck. Kai’s page waits for 5 seconds, and the Shop API for 10. So the page gives up first, without knowing why (“gave up: no idea why ✗”), while the Shop API goes on waiting for nobody (“still waiting…”). Then the limits are put in order (“my limit: 10 s”, “my limit: 8 s”, “my limit: 6 s”). Now the Shop API gives up first, and there’s still time to tell Kai (“Payments is slow”, “now I know why ✓”).",
    {
      body: [
        p(
          "Dad’s on the phone to the pizza shop, and you’re waiting for Dad. If you wander off first, Dad comes to tell you, “No pizza tonight”, and you’re not there! So the one who’s furthest from the pizza waits the longest.",
        ),
      ],
      example: [
        p("Homework. You finish it before bedtime, so that somebody still has time to look at it."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The wrong way round, nobody learns anything.",
            "The page only got a TimeoutError, and the API went on for twice as long. The right way round, the page got a 504 that said “Payments is slow” (tried out).",
          ],
          [
            "Work from the inside out,",
            "and add a little at each layer, for the journey and the work (Google SRE).",
          ],
          [
            "Look for limits that nobody chose.",
            "nginx stops after 60 seconds of silence, and so does an AWS load balancer, unless you change them (nginx and AWS docs).",
          ],
          [
            "A 504 comes from a layer in the middle.",
            "It means that the server behind it didn’t answer in time (MDN).",
          ],
        ),
      ],
      example: [code("text", "The right order, and the wrong one", exampleCode.outsideLongest)],
    },
  ),

  "really-stop": step(
    "Really stop",
    "Kai looks for an old order. It’s a big search, and Kai gives up (“never mind”). But nobody tells the Shop database (“still searching…”), and soon it’s full of searches that nobody wants (“busy for nobody ✗”). The next time, the Shop API notices that Kai has gone, and passes it on (“Kai’s gone: stop”). The database stops, and has time for somebody else (“stopped ✓”).",
    {
      body: [
        p(
          "You get tired of waiting, and make some toast. But did you tell the pizza shop? If you didn’t, they’re still making your pizza, and somebody else is waiting for theirs!",
        ),
      ],
      example: [p("Leaving the bathroom, and leaving the tap running.")],
    },
    {
      body: [
        leadInList(
          [
            "Giving up only stops the waiting.",
            "The caller left after 5 of 20 pieces of work, and the server did all 20. When it listened for the connection closing, it stopped at 5 (tried out).",
          ],
          [
            "Give the database a limit, too.",
            "statement_timeout stops a query that takes too long, and lock_timeout one that’s waiting for somebody else’s lock. Both are off by default (PostgreSQL docs).",
          ],
          [
            "Set them for one connection or one kind of user,",
            "not for the whole server, where they’d hit the nightly jobs too. PostgreSQL’s docs advise against that.",
          ],
          [
            "Some work should finish anyway,",
            "such as a payment that has already started (general).",
          ],
        ),
      ],
      example: [code("text", "Stop the work, too", exampleCode.reallyStop)],
    },
  ),

  // ----- Chapter 3: When time runs out ----------------------------------------------------------
  "too-late": step(
    "“Too late” isn’t “no”",
    "The Shop API asks Payments for the money, and waits. Time runs out (“no answer in time”). A moment later, Payments finishes (“paid ✓”). If the page said that it didn’t work, Kai would pay again. So it says what it knows (“we’re checking…”). The Shop API asks what happened to order 42 (“42? Paid, once ✓”), and now Kai can be told (“it’s yours ✓”).",
    {
      body: [
        p(
          "You put the phone down before they said, “OK!” Is a pizza coming, or isn’t it? You don’t know! If you just order again, you may get two. So ring them, and ask: “Is there a pizza for Kai?”",
        ),
      ],
      example: [p("A letter that nobody has answered. That doesn’t mean it never arrived.")],
    },
    {
      body: [
        leadInList(
          [
            "A timeout has three meanings:",
            "it never arrived, it’s still being done, or it’s done and the answer got lost. “A timeout or failure doesn’t necessarily mean that side effects haven’t happened” (AWS).",
          ],
          [
            "Ask more than once.",
            "With a limit of 1 second and a payment that took 1.2, the page got a TimeoutError. Asked straight away, the server said “unknown”. Asked again half a second later, it said “paid” (tried out).",
          ],
          [
            "So don’t write “Payment failed”.",
            "Say that you’re checking, and then check (general).",
          ],
          [
            "Give the order an ID first.",
            "Then you can ask about it, and try again safely (Idempotency).",
          ],
        ),
      ],
      example: [code("text", "Find out, don’t guess", exampleCode.tooLate)],
    },
  ),

  "what-kai-sees": step(
    "What Kai sees",
    "Kai presses Buy, and the button changes at once (“0.1 s: pressed”). After a second, the page says something (“1 s: working on it…”). After five, it offers a way out (“5 s: still going. Stop?”). This is going to take a while, so the Shop API doesn’t keep Kai waiting at all. It writes the order down (“order 42: paying”), and answers (“202: I’m on it”). Kai can go and do something else (“we’ll let you know ✓”).",
    {
      body: [
        p(
          "Waiting’s much easier when somebody talks to you. “It’s in the oven!” “Five more minutes!” And if it’s going to take ages, they say, “Go and play. We’ll ring the bell.”",
        ),
      ],
      example: [p("A lift with a light that shows which floor it’s on.")],
    },
    {
      body: [
        leadInList(
          [
            "0.1, 1 and 10 seconds.",
            "Up to 0.1 feels instant. Up to 1, people don’t lose their thread. After 10, they go and do something else (NN/g).",
          ],
          [
            "So say more as time goes on.",
            "Under a second, nothing special. After that, show that it’s working. After 10, show how far it’s got, and a way to stop (NN/g).",
          ],
          [
            "For long jobs, don’t hold the line.",
            "Answer 202 Accepted, which means “I’ve got it, but it isn’t done” (MDN), and give an address where the page can ask how it’s going.",
          ],
          [
            "Say what to do next.",
            "“Error 504” doesn’t help Kai (general). Fallback UI will go further.",
          ],
        ),
      ],
      example: [code("text", "A job that takes a while", exampleCode.whatKaiSees)],
    },
  ),

  // ----- Scenario: the door that shut too soon --------------------------------------------------
  "now-and-then": step(
    "An error, now and then",
    "The Proxy keeps its connection to the Shop API open, so that it can use it again (“kept, to use again”). The Shop API shuts it after 5 quiet seconds (“5 s quiet: shutting”). And at that very moment, the Proxy sends Kai’s order along it (“502 ✗”). Kai sees an error, and nobody can say why (“an error, just once ✗”).",
    {
      body: [
        p(
          "The pizza shop’s open, and you run to the door. And just as you reach for the handle, click! They’ve locked it. One second earlier, and you’d have been inside.",
        ),
      ],
      example: [p("A lift whose doors close just as you get there.")],
    },
    {
      body: [
        leadInList(
          [
            "Connections are kept open to save time,",
            "and each side has a limit for a quiet one. If the server’s is shorter, it sometimes shuts the connection just as a request sets off. An AWS load balancer then answers 502 (AWS docs).",
          ],
          [
            "The usual settings do this:",
            "Node.js shuts a quiet connection after 5 seconds, and an AWS load balancer keeps it for 60 (Node.js and AWS docs).",
          ],
          [
            "It’s rare, and hard to find.",
            "With the worst possible timing, 60 of 3,000 requests failed (tried out). The Shop API never saw them, so its logs say nothing (general).",
          ],
        ),
      ],
      example: [code("text", "Both at the same moment", exampleCode.nowAndThen)],
    },
  ),

  "caller-shuts": step(
    "Let the caller shut the door",
    "Now the Shop API waits longer than the Proxy does (“65 s quiet is fine”). So it’s always the Proxy that shuts a quiet connection (“60 s quiet: I’ll shut it”), and it never sends anything along one that it has shut. Kai’s next order gets a new one (“no more surprises ✓”).",
    {
      body: [p("Now you’ve got the key. The shop’s door stays open until you’ve gone home.")],
      example: [p("A shopkeeper who locks up when the last customer has gone.")],
    },
    {
      body: [
        leadInList(
          [
            "Whoever sends the requests should shut the connection.",
            "So the server’s limit has to be longer than the load balancer’s (AWS docs).",
          ],
          [
            "That’s the opposite of step 5.",
            "There, the outside waits longest for an answer. Here, the inside keeps a quiet connection longest.",
          ],
          [
            "It worked:",
            "when the server kept connections for longer, none of 3,000 requests failed (tried out).",
          ],
          [
            "Newer versions of Node.js",
            "wait one extra second by default, to make this rarer (Node.js docs). It doesn’t replace the right order.",
          ],
        ),
      ],
      example: [code("text", "In the Shop API", exampleCode.callerShuts)],
    },
  ),

  // ----- Scenario: the day everything was a bit slow --------------------------------------------
  "every-answer-late": step(
    "Every answer’s too late",
    "It’s the day of the sale. Each order takes the Shop API a little longer than usual (“a bit slower today”), so a queue forms. Kai’s page waits for one second, and gives up (“1 s: gave up ✗”). But the Shop API doesn’t know that. It works through the queue, in order, and every answer comes too late (“busy, but too late ✗”).",
    {
      body: [
        p(
          "It’s the pizza shop’s busiest night, and every pizza takes a little longer. So people give up, and go home, just before theirs is ready. The baker bakes all night long, and nobody eats!",
        ),
      ],
      example: [p("Answering a birthday invitation the day after the party.")],
    },
    {
      body: [
        leadInList(
          [
            "A little slower was enough.",
            "With 10 workers, 100 orders a second and a limit of 1 second, nearly all of 2,000 orders were in time at 80 ms each. At 125 ms each, 267 were (tried out, simulated).",
          ],
          [
            "It never stopped working.",
            "It answered 1,491 orders, but 1,224 of them too late. That work “is then wasted” (Google SRE).",
          ],
          ["Trying again makes it worse,", "because every retry joins the queue."],
        ),
      ],
      example: [code("text", "The same shop, a little slower", exampleCode.everyAnswerLate)],
    },
  ),

  "skip-late": step(
    "Skip what’s too late",
    "Now the Shop API looks at each order before it starts. If nobody can still be waiting for it, it’s left out (“too old: skip it”). The others are done in time (“2 in 3 in time ✓”), and Kai gets the kettle (“it’s yours ✓”).",
    {
      body: [
        p(
          "The baker looks at the names. “Mia? Gone home. Sam? Gone home. Kai? Still here!” So the baker makes Kai’s pizza next, and Kai eats it while it’s hot.",
        ),
      ],
      example: [p("A doctor’s waiting room, where they call the people who are still there.")],
    },
    {
      body: [
        leadInList(
          [
            "Check before you start.",
            "Is there enough time left to finish? If not, don’t begin (Google SRE).",
          ],
          [
            "It made five times the difference:",
            "1,364 of the 2,000 orders were in time, instead of 267 (tried out, simulated).",
          ],
          [
            "A longer limit doesn’t help",
            "when there’s more work than anybody can do. The queue just grows until that’s too short as well (general).",
          ],
          [
            "It’s kinder to say no at once,",
            "with a 503, than to say nothing for a second (general).",
          ],
        ),
      ],
      example: [code("text", "Is anybody still waiting?", exampleCode.skipLate)],
    },
  ),
};
