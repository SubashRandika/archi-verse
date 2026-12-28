import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Distributed Tracing module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/distributed-tracing.md (approved 2026-12-28).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Strips on the wall -----
  "one-per-job": step(
    "One strip per job",
    "Kai has ordered a bouquet, and that took nearly a second (“0.9 s! Why?”). Nobody can say what happened in that time (“no idea”). So from now on, everybody writes a strip for each job, with its name, its start and its end (“flowers there? 0.3 s”, “taking the money: 0.4 s”, “the whole order: 0.7 s”). All the strips go to Mia’s desk (“7 strips for one order ✓”). When Kai orders the next bouquet, Mia can see what’s going on (“bouquet ordered ✓”).",
    {
      body: [
        p(
          "You’re building a kite with Mum and Grandpa. It takes all afternoon! What took so long? Nobody knows. So next time, you put paper strips on the wall. A short job gets a short strip: cutting the string, snip! A long job gets a long one: waiting for the glue to dry. In the evening, you can see the whole afternoon.",
        ),
      ],
      example: [
        p(
          "On the calendar in the kitchen, the holidays are a long line, and the visit to the dentist is just a dot.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A span is one piece of work,",
            "with a name, its times, and more details (OpenTelemetry). In this lesson, it’s a strip.",
          ],
          [
            "A trace is all the spans of one request",
            "on its way through the services (OpenTelemetry). What ties them together is the trace ID. See Observability.",
          ],
          [
            "Details are called attributes,",
            "such as the method and the address (OpenTelemetry). Short notes with a time can be on it, too: “bank asked again”. They’re called events (OpenTelemetry).",
          ],
          [
            "One question often makes two spans:",
            "one where it’s asked (client), and one where it’s answered (server) (OpenTelemetry). That’s why one order made 7 strips in 4 parts (tried out).",
          ],
          [
            "It’s sent when it’s finished.",
            "If a program crashes in the middle, the strip is often missing (general).",
          ],
          [
            "A log line is a point, and a span has a start and an end.",
            "Otherwise, they’re quite similar: a trace is like a collection of structured logs that know who belongs to whom (OpenTelemetry). See Logging.",
          ],
        ),
      ],
      example: [code("text", "One strip", exampleCode.onePerJob)],
    },
  ),

  "who-asked": step(
    "Who asked whom?",
    "Kai has ordered again. Now there are seven strips on Mia’s desk, all in a heap (“which one belongs where?”). So everybody also writes down who asked (“Kai’s page asked me”, “Order service asked me”, “Order service asked too”). Nobody asked Kai’s page, so its strip goes to the very top (“I’m at the very top”). Mia hangs the others below it, and each one starts where its job started (“now it’s a family tree ✓”).",
    {
      body: [
        p(
          "Who asked for that job? You said, “Let’s build a kite!” So your strip goes at the top, and it’s the longest one. Below it, there’s Grandpa’s strip, because you asked Grandpa for help. And below Grandpa’s, there’s Mum’s, because Grandpa asked her for the glue. Now it looks like stairs going down the wall!",
        ),
      ],
      example: [
        p(
          "In a photo of the family, Granny’s at the top, then come her children, and at the bottom, there’s you.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Each span knows its parent,",
            "the span that asked for it. It has one at most (OpenTelemetry). The ID of the parent travels in the header traceparent (W3C). See Observability.",
          ],
          [
            "The root span",
            "has no parent, and there’s one for each trace. It stands for the whole request (OpenTelemetry).",
          ],
          [
            "A waterfall diagram",
            "shows the spans below each other. A child is indented, and lies below its parent (OpenTelemetry). Its left edge is its start, and its length is how long it took (general).",
          ],
          [
            "Read it from top to bottom:",
            "first the longest strip, then the longest one below it, and so on (general).",
          ],
          [
            "Don’t add the strips up.",
            "All 7 together made 3,969 and 4,017 ms. Really, it was 943 and 961, because a parent’s time contains its children’s (tried out).",
          ],
          [
            "If a parent is missing,",
            "its children hang in the air. Then somebody didn’t send a strip, or didn’t pass the header on (general).",
          ],
        ),
      ],
      example: [code("text", "Who asked whom?", exampleCode.whoAsked)],
    },
  ),

  "on-kais-phone": step(
    "It starts on Kai’s phone",
    "Kai says that it takes long (“I waited 0.9 s”). But the Order service disagrees (“I only took 0.7 s”). Mia wonders which one to believe (“who’s right?”). Both are right! The Order service only starts counting when the order arrives. So from now on, Kai’s page writes a strip as well (“my own strip: 0.9 s ✓”). Now Mia can also see what the services know nothing about (“0.2 s: network, drawing”).",
    {
      body: [
        p(
          "Grandpa says, “The glue only took ten minutes!” But you waited much longer. Who’s right? Both of you! First you had to run down to the cellar to ask Grandpa, and then all the way up again. Grandpa didn’t see you running. So hang up a strip of your own: from the moment you had the idea to the moment the kite’s in your hands.",
        ),
      ],
      example: [
        p(
          "The pizza baker says, “Ready in ten minutes.” You’re still hungry after ten minutes, because the pizza’s on its way to you.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A server only sees its own part.",
            "The page waited for 943 and 961 ms. The Order service’s strip was 723 and 731 (tried out).",
          ],
          [
            "The rest",
            "was the network with 139 and 138 ms, and drawing with 81 and 91 (tried out). If the trace starts at the server, all of that is missing.",
          ],
          [
            "So the page starts the trace:",
            "it makes the root span, and sends traceparent along with its request (general). Loading the page is a span as well, and “now it can be used” is an event on it (OpenTelemetry).",
          ],
          [
            "Another address needs permission.",
            "If the API has another origin, it has to allow the header with Access-Control-Allow-Headers. Otherwise, the request may fail (W3C). See Cross-Origin Resource Sharing.",
          ],
          [
            "Don’t trust it blindly.",
            "Anybody can send you such a header, and make your tracing slow, wrong or expensive (W3C). At the border, a service may start a new trace instead (W3C).",
          ],
          [
            "It costs your visitors something:",
            "more JavaScript to load, and more to send. Measure it, and only do it for some of them (general). How pages do for everybody is called Real User Monitoring.",
          ],
        ),
      ],
      example: [code("text", "What the server doesn’t see", exampleCode.onKaisPhone)],
    },
  ),

  // ----- Chapter 2: Where did the time go? -----
  "whose-time": step(
    "Whose time is it?",
    "Kai’s waiting again (“still waiting…”). Of all the services, the Order service has the longest strip (“mine is the longest”). So Mia thinks that’s the one to blame (“so it’s the slow one?”). No, it’s hardly doing anything itself (“I’m only waiting”). The time belongs to the two that it asked (“0.3 s of it is mine”, “0.4 s of it is mine”). So Mia doesn’t look at how long a strip is, but at what isn’t covered by the strips below it (“own work: almost none ✓”).",
    {
      body: [
        p(
          "Grandpa’s strip is very, very long. Is Grandpa slow? Look below it! Most of the time, Grandpa was only sitting there, and waiting for the glue to dry. So the glue is slow, and not Grandpa! But what’s this? Between two strips, there’s a bit of bare wall. What happened there? Nobody wrote it down. Hm, Grandpa has crumbs on his jumper...",
        ),
      ],
      example: [
        p(
          "You’re in the bath for an hour. Washing takes five minutes. The rest is playing with the duck.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Self time",
            "is the part of a span that none of its children covers. That’s what a service did itself (general).",
          ],
          [
            "A long span isn’t always a slow service.",
            "The Order service’s strip was 723 and 731 ms long. Its own part of that was 1 and 0 ms (tried out).",
          ],
          [
            "A gap is work that nobody wrote down.",
            "In one test, 255 of 285 ms, and 264 of 281, belonged to the Order service itself, and no strip said why (tried out).",
          ],
          [
            "What’s often in a gap:",
            "heavy computing, waiting for a free connection, a queue in front of the program, or a call to something that doesn’t send spans (general).",
          ],
          [
            "What to do about it:",
            "hang one more strip in the gap, and look again. If it’s computing, a profiler shows which function it is (general).",
          ],
          ["Children may lie side by side.", "Then don’t subtract the same time twice (general)."],
        ),
      ],
      example: [code("text", "Its own time, and a gap", exampleCode.whoseTime)],
    },
  ),

  "one-or-together": step(
    "One after the other, or together?",
    "The Order service asks the Stock service first, and only then the Payment service (“first one, then another”). But neither of them needs the other’s answer. So it asks both at the same time (“both at once ✓”). Mia would like it to be even faster, and speeds up the Stock service (“twice as fast!”). But Kai doesn’t notice anything (“just as long…”), because everybody’s still waiting for the Payment service (“all wait for me”). On the wall, you could have seen that before (“the longest one counts ✓”). Mia speeds up the right one (“now I’m faster ✓”), and Kai notices at once (“that was quick! ✓”).",
    {
      body: [
        p(
          "First you paint the kite, and then Mum knots the tail. But why one after the other? Mum can knot while you’re painting! Now two strips hang side by side. The painting takes longer. What if Mum knots like lightning? No use at all! Mum’s finished, and still has to wait for you. Only if you paint faster can the kite fly sooner.",
        ),
      ],
      example: [
        p(
          "Everybody’s putting on their shoes. You can only leave when the slowest one’s ready, and that’s always the one with the laces.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Stairs or side by side?",
            "If one strip only starts where the last one ends, the jobs run one after the other. That’s the first thing to look for (general).",
          ],
          [
            "Together is faster:",
            "937 and 939 ms in a row, and 632 and 643 at the same time (tried out). It only works if neither needs the other’s answer.",
          ],
          [
            "The critical path",
            "is the chain of spans that decides when it’s all finished. Only a change there makes the whole thing faster (general).",
          ],
          [
            "The wrong one:",
            "with a Stock service twice as fast, it still took 637 ms, both times (tried out). All that work for nothing!",
          ],
          [
            "The right one:",
            "with a Payment service twice as fast, it was 537 and 532 ms. After that, the Stock service was the longest (tried out). So look again after each change.",
          ],
          [
            "What if one of them fails?",
            "If the flowers are gone, the money has to go back. So first only reserve it, and take it at the end (general).",
          ],
          [
            "One trace is one example.",
            "Look at several slow ones before you rebuild anything (general).",
          ],
        ),
      ],
      example: [code("text", "Only the longest one counts", exampleCode.oneOrTogether)],
    },
  ),

  "what-went-wrong": step(
    "What went wrong, and where?",
    "Kai orders a bouquet, but the Payment service can’t reach the bank (“the bank’s silent ✗”). The Order service doesn’t give up at once (“I’ll try once more”), and this time, it works (“second try: paid ✓”). Kai doesn’t notice any of that (“bouquet ordered ✓”). On Mia’s desk, the first try is red, but the order above it isn’t (“a red try, order’s fine”). A strip for each try, that’s how Mia can see that the bank sometimes doesn’t answer (“2 tries, 2 strips ✓”).",
    {
      body: [
        p(
          "Crack! The stick for the kite is broken. You hang up a red strip: “Stick, broken.” Then Grandpa fetches a new one, and that one holds. Its strip is white. Does the kite fly? Yes! So the big strip at the top stays white, too. But the red one stays on the wall. If there are lots of red ones by the end of the summer, you need better sticks.",
        ),
      ],
      example: [p("A plaster on your knee shows where you fell. You got home all the same.")],
    },
    {
      body: [
        leadInList(
          [
            "A span has a status.",
            "If nobody sets it, that means: finished without an error (OpenTelemetry). Most tools show errors in red (general).",
          ],
          [
            "Look for the lowest red one.",
            "An error often travels upwards, so its parents turn red, too. It usually started at the bottom (general).",
          ],
          [
            "Not every error matters to Kai.",
            "The first try failed after 58 and 67 ms, and the second one worked after 410 and 412. The order was fine (tried out). So the parent isn’t an error.",
          ],
          [
            "A span for each try.",
            "That’s what OpenTelemetry recommends (OpenTelemetry). With only one for all of them, you’d just see that it was slow. See Retry and Exponential Backoff.",
          ],
          [
            "“Not found” isn’t always an error.",
            "For the server that answers 404, it isn’t one. For the one that asked, it usually is, unless it only wanted to know if something’s there (OpenTelemetry).",
          ],
          [
            "Cancelled on purpose isn’t an error, either",
            "(OpenTelemetry). See Request Cancellation.",
          ],
          [
            "If a span stops exactly at 1 or 5 seconds,",
            "it was probably a timeout (general). See Timeout Handling.",
          ],
          [
            "Say what kind of error it was,",
            "in few and fixed words, such as timeout or 500 (OpenTelemetry). Whole error messages can contain private things (general).",
          ],
        ),
      ],
      example: [code("text", "One failed try, and a good order", exampleCode.whatWentWrong)],
    },
  ),

  // ----- Chapter 3: Traces that help -----
  "done-later": step(
    "Work that’s done later",
    "The bouquet still has to be delivered, but Kai doesn’t have to wait for that. The Order service puts a slip into the To-do box (“3 orders waiting”), and answers straight away (“thanks, ordered ✓”). A bit later, the Courier service takes all three slips at once (“3 bouquets, one trip”). It hangs up one strip for that. But Mia can’t tell whose it is (“whose strip is this?”). It belongs to all three orders! So there’s a number on each slip (“a number on each slip ✓”), and the Courier service copies all of them (“tied to all 3 ✓”). Now Mia can get from Kai’s order to the right trip (“Kai’s bouquet: trip 7 ✓”).",
    {
      body: [
        p(
          "The kite’s finished! You put a note in the box: “Please buy more string.” Then you go and fly your kite. In the evening, Mum empties the box and goes shopping. String for the kite, milk, and a bulb for Granny. One trip for three notes! Which strip does it belong to? You take a piece of wool, and tie it to all three.",
        ),
      ],
      example: [
        p(
          "One bus takes lots of children to school. It isn’t your bus or Ben’s bus. It’s the bus for all of you.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The work goes on after the answer.",
            "Kai only waited for 219 and 223 ms. The trip was finished 460 and 449 ms after the slip went into the box (tried out). So the root span doesn’t show everything. A span may end while its children are still running (OpenTelemetry).",
          ],
          [
            "The IDs have to be in the message.",
            "In a queue, there’s no request that’s still open. So the sender puts them next to the content. Without them, nobody can tell which order the trip belongs to (OpenTelemetry). See Observability.",
          ],
          [
            "One trip for several orders",
            "can only be tied to them with links, because a span has one parent at most (OpenTelemetry). In the tryout, up to 3 orders shared one (tried out).",
          ],
          [
            "A span link",
            "ties a span to others, even in other traces, and says: this one happened because of that one (OpenTelemetry). If there’s only a single message, it may be the parent instead (OpenTelemetry).",
          ],
          [
            "If it takes hours or days,",
            "a trace of its own with a link is a good idea, too, because nobody knows when the work will start (OpenTelemetry).",
          ],
          [
            "Measure two things:",
            "how long a slip was in the box, and how long the work took. If only the first one grows, you need more couriers (general). Message Queues will get a lesson of its own.",
          ],
        ),
      ],
      example: [code("text", "One trip, tied to three orders", exampleCode.doneLater)],
    },
  ),

  "good-names": step(
    "Good names, and not too many",
    "The Order service has become very keen (“a strip for every leaf”). Now Mia can’t see anything any more (“200 strips. Help!”). And the Stock service gives each strip a new name (“name: order 48213”), so nothing can be compared (“10,000 different names”). They tidy up. There’s only a strip for what can be slow or go wrong (“only what can be slow ✓”). The name says what kind of job it is (“name: check the stock ✓”), and the number becomes a detail (“number: in the details ✓”). Now one look is enough (“7 strips, all clear ✓”).",
    {
      body: [
        p(
          "You’ve got so keen on strips that there’s one for each blink. “Blinked.” “Blinked.” “Blinked again.” Where’s the strip for the glue? You can’t find it any more! So only hang up what really takes time, or what can go wrong. And write “glued” on it, and not “glued on Tuesday with the blue tube when it was raining”. That goes on the back, in small letters.",
        ),
      ],
      example: [
        p(
          "The jars in the kitchen say “flour” and “sugar”. Not “the flour that Dad bought on Friday”.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A name says what kind of work it is,",
            "such as GET /orders/{id}, and not which order it was (OpenTelemetry). 10,000 orders made 10,000 names with the number, and one without (tried out).",
          ],
          [
            "The number goes into an attribute.",
            "There, you can still search for it (OpenTelemetry). For metrics, that would be a mistake. See Metrics.",
          ],
          [
            "What gets a span?",
            "The parts of the work that you want to see more closely (OpenTelemetry). That’s mostly calls to others, the database, and whatever can be slow or fail. Not every little function (general).",
          ],
          [
            "What does it cost?",
            "One strip took about 0.3 microseconds, but that’s only making it. Written down, it was 361 bytes (tried out). For 10,000 orders, 7 strips each are 25 MB, and 200 each are 722 MB (worked out).",
          ],
          [
            "Start with the automatic ones.",
            "Libraries make spans for requests and databases by themselves. Then add a few of your own (general).",
          ],
          [
            "Still too much?",
            "Then only keep some of the traces, and best of all the slow and the failed ones. That’s sampling (OpenTelemetry). See Observability.",
          ],
          [
            "No names, no card numbers, no passwords,",
            "neither in the name nor in the attributes (general). A password in a web address has to be taken out (OpenTelemetry).",
          ],
        ),
      ],
      example: [code("text", "Three names, or just one", exampleCode.goodNames)],
    },
  ),

  // ----- Scenario: two clocks -----
  "answered-before": step(
    "Answered before it was asked",
    "The Order service asks the Stock service, and looks at its clock (“asked at 5.0 s”). The Stock service looks at its own one (“started at 4.8 s”). Kai doesn’t notice anything (“bouquet ordered ✓”). But on Mia’s desk, it looks very strange (“answered before asked? ✗”). Can the Stock service see into the future? No, its clock is wrong (“my clock’s 0.2 s slow”).",
    {
      body: [
        p(
          "Grandpa writes on a strip, “Started gluing at three o’clock.” But you only asked at five past three! Can Grandpa read your mind? You look at Grandpa’s old watch. It’s ten minutes slow!",
        ),
      ],
      example: [
        p(
          "In the photo from your camera, it’s Christmas Eve. But everybody’s wearing swimming things.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Each computer has a clock of its own,",
            "and they drift apart. That’s called clock skew (Jaeger).",
          ],
          [
            "How it shows:",
            "the answer seems to start before the question, and that’s impossible (Jaeger). With a clock that was 200 ms slow, that happened in 50 of 50 orders (tried out).",
          ],
          [
            "How big is it usually?",
            "With clocks that are set over the network, often only a few milliseconds. But many spans aren’t any longer than that (general).",
          ],
          ["Phones are worse.", "Somebody may have set the time by hand (general)."],
          [
            "The lengths are still right,",
            "because each part measures them with one and the same clock (general).",
          ],
          [
            "So don’t measure between two computers:",
            "“my end minus your start” contains the error of both clocks (general).",
          ],
        ),
      ],
      example: [code("text", "A wrong clock, but the right length", exampleCode.answeredBefore)],
    },
  ),

  "trust-lengths": step(
    "Trust the lengths",
    "Mia only uses what’s certain. Each service has measured its length by itself, and that’s right (“my length: 0.3 s ✓”, “my length: 0.4 s ✓”). And nobody can start before being asked. So the strip is moved below the one that asked (“moved into place ✓”). But that’s a guess (“a guess, so careful”). It’s better if the clock’s right in the first place (“clock set again ✓”). Then nothing has to be moved (“all in order ✓”).",
    {
      body: [
        p(
          "The gluing took ten minutes. That’s right, even if the watch is wrong! So you take Grandpa’s strip, and push it along a bit, until it’s below yours. That fits. And then you set Grandpa’s watch.",
        ),
      ],
      example: [
        p(
          "Two clocks in the house show different times. You can still use either of them for boiling an egg.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Some tools move the strips.",
            "Jaeger does, and shows a warning on each one that says how far it was moved (Jaeger).",
          ],
          [
            "Where to?",
            "Into the middle of the strip that asked, as if the way there took as long as the way back (Jaeger). After that, the start was only 0 and 1 ms after the question, instead of 200 before it (tried out).",
          ],
          [
            "It stays a guess,",
            "and it can make a trace hard to understand. So you can limit it, or switch it off (Jaeger).",
          ],
          ["Set the clocks", "with NTP, and raise the alarm if one runs away (general)."],
          [
            "Measure lengths with a clock that never jumps,",
            "such as performance.now(). Date.now() can jump when the clock’s being set (general).",
          ],
        ),
      ],
      example: [code("text", "Moved into the middle", exampleCode.trustLengths)],
    },
  ),

  // ----- Scenario: a staircase of small strips -----
  "forty-questions": step(
    "40 small questions",
    "Kai would like a really big bouquet with 40 flowers. The Order service asks about each one separately (“is there a rose? 1 of 40”). The Stock service is quick every time (“0.01 s each. Quick! ✓”). Mia looks for a slow strip, and doesn’t find one (“no slow strip…”). But Kai’s waiting (“still waiting…”). Only from a distance can Mia see it: 40 tiny strips, one below the other (“a staircase: 0.6 s ✗”).",
    {
      body: [
        p(
          "You need 40 pegs for the kite’s tail. You run to the cellar, fetch one, and run up again. Then you run down again... Fetching one peg is quick! But on the wall, there are 40 tiny strips now, like a staircase. And you’ve got very tired legs.",
        ),
      ],
      example: [p("You carry the shopping in from the car, one apple at a time.")],
    },
    {
      body: [
        leadInList(
          [
            "Each one is harmless, and all of them together aren’t.",
            "40 questions took 576 and 552 ms, although the longest was only 22 and 16 ms (tried out).",
          ],
          [
            "So a list of the slowest spans doesn’t show it.",
            "Look at the shape: many equal strips, one after the other (general).",
          ],
          [
            "Where it comes from:",
            "a loop with an await in it, or a database library that fetches each item separately (general).",
          ],
          ["It’s called the N+1 problem.", "See GraphQL."],
          [
            "It grows with the data.",
            "With 3 flowers on your own computer, nobody notices (general).",
          ],
        ),
      ],
      example: [code("text", "Small strips add up", exampleCode.fortyQuestions)],
    },
  ),

  "one-question": step(
    "One question for all of them",
    "Now the Order service collects first, and asks once (“40 roses? One question ✓”). The Stock service only has to look once (“one look, one answer ✓”). The staircase is gone (“one strip: 0.02 s ✓”), and Kai’s surprised (“ordered already? ✓”).",
    {
      body: [
        p(
          "This time, you take a basket along. Down to the cellar once, 40 pegs in, and up again. On the wall, there’s one single strip. And you’ve still got plenty of puff for flying the kite!",
        ),
      ],
      example: [p("You write a shopping list, and go to the shop once. Not once for each egg.")],
    },
    {
      body: [
        leadInList(
          [
            "One question for all of them",
            "took 19 and 10 ms, instead of 576 and 552 (tried out).",
          ],
          ["That’s called batching:", "a list goes in, and a list comes out (general)."],
          [
            "Asking all 40 at the same time is quicker, too,",
            "but it’s still 40 requests, and the Stock service gets them all at once (general).",
          ],
          [
            "Let the computer look for it:",
            "the same name more than ten times below one parent is suspicious (general).",
          ],
          [
            "Write a test",
            "that counts the questions for one order. Then the staircase won’t come back (general).",
          ],
        ),
      ],
      example: [code("text", "Finding a staircase", exampleCode.oneQuestion)],
    },
  ),
};
