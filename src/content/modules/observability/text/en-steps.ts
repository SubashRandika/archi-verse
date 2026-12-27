import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Observability module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/observability.md (approved 2026-12-27).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Seeing inside -----
  "all-green": step(
    "Everything’s green, but Kai waits",
    "Mia’s desk asks every part if it’s all right, and they all say yes (“fine ✓”, “all green ✓”). But Kai has ordered a ticket, and nothing happens (“still waiting…”). Mia looks at the average, and that’s good as well (“average: 45 ms”). None of the prepared checks can say what’s wrong with Kai’s order (“but why?”). At last, the ticket’s there (“here’s your ticket ✓”). And tomorrow it’ll happen again.",
    {
      body: [
        p(
          "The cake’s gone! There’s a list on the fridge. Is the door shut? Yes. Is the light off? Yes. Is the oven off? Yes. Three ticks! But “Is the cake still there?” isn’t on the list. Nobody had thought of that. So you need a detective who can ask new questions, and a house that leaves clues.",
        ),
      ],
      example: [
        p("The light, the bell and the tyres of your bicycle are all right. But it squeaks."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Monitoring",
            "means collecting numbers about a system and showing them, such as how many errors there are, and how long things take (SRE book). It answers questions that you already had (general).",
          ],
          [
            "Observability",
            "means that you can understand a system from the outside, by asking it questions, even new ones, without knowing what it looks like inside (OpenTelemetry).",
          ],
          [
            "You need both.",
            "The prepared checks notice what you know. The new questions find what you don’t know yet (general).",
          ],
          [
            "All green all the time:",
            "285 of 285 health checks said “ok” in both runs. But 48 and 63 of 2,000 orders took longer than half a second (tried out). See Health Checks.",
          ],
          [
            "The average looked fine, too:",
            "41 and 49 ms. The order in the middle took 20 ms, but the slowest 1 in 100 took 830 ms or more (tried out). With an average of 100 ms, 1 in 100 can easily take 5 seconds (SRE book). See Timeout Handling.",
          ],
          [
            "A program has to say something by itself.",
            "The code that sends the clues is called instrumentation (OpenTelemetry).",
          ],
        ),
      ],
      example: [code("text", "The average, the middle, and Kai’s order", exampleCode.allGreen)],
    },
  ),

  "three-clues": step(
    "Three kinds of clue",
    "Kai’s order goes through the shop, and every part leaves a clue on the way. The Front door counts (“slow orders: one more”). The Ticket service notes how long it took (“815 ms in here”), and writes down what it was doing (“loading an old plan…”). Everything goes to the Collector, and on to Mia’s desk. The number says that something’s wrong (“metric: it’s slow”). The trail says where (“trace: Ticket service”). And the note says why (“log: old seating plan”). Now Mia knows enough. The plan is replaced (“new plan ✓”), and the next ticket’s there at once (“here’s your ticket ✓”).",
    {
      body: [
        p(
          "The detective looks round. There’s a clicker on the kitchen door, and it’s gone click five times. So somebody was here! On the floor, there are floury footprints. They go from the door to the table, and then to the stairs. So that’s where! And in the diary by the door, it says: “Three o’clock. I was so hungry.” That’s why! Three clues, and each one says something else.",
        ),
      ],
      example: [
        p(
          "The stream’s nearly dry. A stick with marks shows how low the water is. A walk along the bank shows where it stops. And there, a beaver shows you why.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A metric is a number over time,",
            "put together from many single ones, such as the share of errors (OpenTelemetry). It’s small and quick, so it’s good for alarms. But it doesn’t say whose order it was (general).",
          ],
          [
            "A trace is the way of one request",
            "through all the parts. It’s made of spans, and each span is one piece of work, with its name and its times (OpenTelemetry).",
          ],
          [
            "A log is a message with a time,",
            "written by one part. By itself, it often doesn’t say which request it belongs to, or who called (OpenTelemetry).",
          ],
          [
            "That, where and why:",
            "a metric shows that something’s wrong, a trace shows where, and a log often shows why (general).",
          ],
          [
            "They don’t cost the same.",
            "2,000 orders made more than 8,000 log lines (tried out). How many of them were slow is a single number.",
          ],
          [
            "All of it together",
            "is called telemetry (OpenTelemetry). Each kind will get a lesson of its own.",
          ],
        ),
      ],
      example: [code("text", "The same order, in three clues", exampleCode.threeClues)],
    },
  ),

  "one-number": step(
    "One number for the whole trip",
    "Mia wants to know what happened to Kai’s order. But hundreds of others came at the same time, and all their notes are mixed up (“677 lines. Which ones?”). So the Front door gives every order a number (“you’re number 4bf9”). The Ticket service writes it on all its clues, and passes it on (“4bf9: passed on ✓”). The Voucher service does the same (“4bf9: here, too ✓”). Now Mia only has to look for the number (“4bf9: only 6 lines ✓”), while Kai gets the ticket (“here’s your ticket ✓”).",
    {
      body: [
        p(
          "There are footprints everywhere! Yours, the dog’s, the plumber’s. Which ones belong together? The detective has an idea. At the front door, everybody gets a stamp under their shoes. You get a fish, and the plumber gets a moon. Now it’s easy: just follow the fish!",
        ),
      ],
      example: [
        p(
          "Your luggage at the airport has one number. It’s the same one on every belt and in every lorry.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The trace ID",
            "is one number for the whole trip (W3C). Write it on the log lines, too. That makes them far more useful (OpenTelemetry).",
          ],
          [
            "It travels in a header",
            "called traceparent: a version, the trace ID with 32 characters, the ID of the caller’s span with 16, and some flags (W3C).",
          ],
          [
            "Each part passes on the same trace ID, but puts in its own span ID",
            "(W3C). That’s how the family tree is made: who called whom.",
          ],
          [
            "What it saves:",
            "677 and 676 log lines were written while one slow order was on its way. With the trace ID, 6 were left (tried out).",
          ],
          [
            "Don’t keep it in one shared variable.",
            "With 500 orders in quick succession, the number was wrong for 499 of them after a short wait. With AsyncLocalStorage, it was never wrong (tried out).",
          ],
          [
            "Show it on the error page,",
            "and a customer can tell you exactly which order they mean (general).",
          ],
        ),
      ],
      example: [code("text", "What’s inside the header", exampleCode.oneNumber)],
    },
  ),

  // ----- Chapter 2: Leaving good clues -----
  "what-matters": step(
    "Write down what matters",
    "Something was slow, and the Voucher service has written that down (“something was slow”). That’s not much use to Mia (“what? For whom?”). So every part now writes down the details as well. The Front door knows the app and the cinema (“app 2.3, cinema 14”). The Ticket service knows how Kai pays (“card, with a voucher”). And the Voucher service knows how long it took (“took 812 ms”). Mia can ask questions now that nobody had thought of before (“now I can ask! ✓”), and Kai gets the ticket (“here’s your ticket ✓”).",
    {
      body: [
        p(
          "In the diary, it says: “Somebody was here.” Well, thanks a lot! Who? When? How long? A good diary says: “Three o’clock. Red socks. Came in from the garden. Stayed for four minutes.” The detective doesn’t know yet what’s going to be important. Perhaps it’s the socks!",
        ),
      ],
      example: [
        p(
          "A note on the lamp post says “Found something”. It’d be better if it said “Found a blue glove, left hand, next to the swings”.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Write details with names, and not only sentences.",
            "Then a machine can search, sort and compare them. That’s called a structured log (general), and JSON is a good format for it (OWASP). On a span, the details are called attributes (OpenTelemetry).",
          ],
          ["When, where, who and what:", "every line should say that (OWASP)."],
          [
            "Write down what’s different from order to order:",
            "the version of the app, the cinema, the way of paying, how long it took, and how it ended (general).",
          ],
          [
            "You’ve written down enough",
            "when nobody has to add anything to find a fault (OpenTelemetry). Step 8 only works because somebody wrote down the voucher (tried out).",
          ],
          [
            "Use the same names everywhere.",
            "If one part writes cinema and the other one cinema_id, they don’t come together. So agree on the names, and check them (OWASP). OpenTelemetry has ready-made ones, such as http.route (general).",
          ],
          [
            "Careful with metrics:",
            "each different value makes a new row of numbers. An order number as a label makes a million of them. That’s called high cardinality. Such details belong in traces and logs (general).",
          ],
        ),
      ],
      example: [code("text", "Which orders were slow?", exampleCode.whatMatters)],
    },
  ),

  "not-in-there": step(
    "What doesn’t belong in there",
    "Kai pays by card (“paying by card…”). The Ticket service wants to be thorough, and writes down everything (“card number noted ✗”). It goes to the Collector, and from there on into several copies (“already copied 3 times ✗”). Lots of people can look at Mia’s desk (“everybody can read it ✗”). So there’s a new rule. The Ticket service only writes down what’s on a short list (“only app and cinema ✓”). And if something does slip through, the Collector takes it out (“password removed ✓”). Now everybody may look (“nothing private ✓”), and Kai can pay without any worries (“paid ✓”).",
    {
      body: [
        p(
          "The detective writes everything down. Red socks? Yes. Three o’clock? Yes. And your secret hiding place? And what you whispered to your teddy? No! The notebook lies on the table, and everybody can read it. Only write down what you need to find the cake. “Somebody with small feet” is enough.",
        ),
      ],
      example: [
        p(
          "You can write “bread” and “milk” on the list on the fridge. But not where the spare money’s hidden.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Not as they are:",
            "passwords, access tokens, session IDs, card numbers and keys. Leave them out, or mask or scramble them first (OWASP).",
          ],
          [
            "Personal data:",
            "things like health or ID numbers should usually stay out. Names, e-mail addresses and phone numbers can need special care, too. And the law has to allow it (OWASP).",
          ],
          [
            "It mostly happens by accident.",
            "Somebody writes down the whole request or the whole error, and the password is in it (general).",
          ],
          [
            "A list of what’s allowed is safer",
            "than a list of what’s forbidden. It also keeps out what nobody had thought of (general).",
          ],
          [
            "If you have to recognize a session,",
            "write down a scrambled value (a hash) instead of the real one (OWASP).",
          ],
          [
            "Don’t trust text from outside.",
            "With a line break in it, a stranger can fake a log line. A structured format such as JSON helps against that (OWASP). That’s called log injection.",
          ],
          [
            "Look after the clues, too:",
            "decide who may read them, protect them from changes, and don’t keep them longer than agreed (OWASP).",
          ],
        ),
      ],
      example: [code("text", "Only what’s on the list", exampleCode.notInThere)],
    },
  ),

  "collect-it": step(
    "Somebody collects it all",
    "The Ticket service hands in its clues, and waits until they’ve arrived. But the Collector has a lot to do today (“slow today: 500 ms”). So the Ticket service waits (“waiting for a receipt”), and Kai waits, too (“still waiting…”). What for, really? From now on, the Ticket service puts its clues into a box, and goes on working at once (“sent in the background ✓”). Kai doesn’t have to wait any more (“here’s your ticket ✓”). The Collector empties the box when it has time (“50 at a time ✓”), and Mia gets nearly everything (“a few got lost”).",
    {
      body: [
        p(
          "You’ve written a clue on a slip of paper. Do you have to run to the detective with it, and wait until it’s been read? With every single slip? Then you’d never get to play! There’s a letterbox at the door. In goes the slip, and off you go. If the box is full, a slip lands on the floor. That’s a pity, but the game goes on.",
        ),
      ],
      example: [
        p(
          "You don’t take every banana skin to the dump yourself. It goes in the bin, and once a week, the lorry comes.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A collector",
            "takes in the clues from all the parts, cleans them up, bundles them, and passes them on (general).",
          ],
          [
            "OpenTelemetry",
            "is an open standard for this. Your programs speak one language, and you can change the tool behind it without writing them again (general).",
          ],
          [
            "Never let a customer wait for it.",
            "The collector needed 500 ms. An order that waited for it took 527 and 524 ms. If the clue was sent in the background, it was 16 ms (tried out).",
          ],
          [
            "The box needs an edge,",
            "or it fills up the memory. With room for 100, 449 of 1,000 clues were thrown away (tried out). So count what you throw away, too.",
          ],
          [
            "If the collector’s gone, the shop has to go on",
            "(OWASP). Orders that insisted on it failed 50 times out of 50. In the background, none did, but the clues were gone (tried out).",
          ],
          [
            "If the program crashes,",
            "the clues that are still in the box are lost. And those are often the most interesting ones (general).",
          ],
        ),
      ],
      example: [code("text", "A box with room for three", exampleCode.collectIt)],
    },
  ),

  // ----- Chapter 3: Finding the answer -----
  "alarm-to-cause": step(
    "From the alarm to the cause",
    "It’s the middle of the night. The Voucher service has a lot to do (“92% busy”), but nobody has to wait. So it can wait until the morning (“can wait till morning”). An hour later, Kai can’t buy a ticket (“order failed ✗”). Now the alarm goes off (“alarm: orders fail ✗”). Mia follows the trail of one of those orders. The Front door was quick (“5 ms ✓”), but the trail ends at the Ticket service (“it stops here ✗”). Only there does Mia read the notes (“log: the disk is full”). Mia makes some room (“room again ✓”), and Kai gets the ticket (“here’s your ticket ✓”).",
    {
      body: [
        p(
          "The alarm bell rings! But when should it ring? If it rings for every mouse, soon nobody gets up any more. It should ring when the cake’s gone. Then the detective starts. The clicker says: somebody was in the kitchen. The footprints go to the stairs. And only there does the detective open the diary, and not all the diaries in the whole house.",
        ),
      ],
      example: [
        p(
          "Water’s dripping from the ceiling. You don’t search the whole house. You go upstairs, and follow the wet patch.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A symptom is what’s broken, and a cause is why",
            "(SRE book). “Orders fail” is a symptom. “The disk is full” is a cause.",
          ],
          [
            "Wake people up for symptoms.",
            "Causes mostly help you when you’re already looking (SRE book). 92% busy can wait until the morning, as long as nobody else has to wait (general).",
          ],
          [
            "The exception",
            "is a cause that’s certain and about to hit, such as a disk that’ll be full in 4 hours (SRE book).",
          ],
          [
            "Four golden signals:",
            "how long it takes, how much is going on, how many errors there are, and how full it is (SRE book).",
          ],
          [
            "If an alarm goes off, there has to be something to do.",
            "Too many of them, and people don’t take any seriously, not even the real one (SRE book).",
          ],
          [
            "From big to small:",
            "the metric rings, the trace shows the part, and the log tells the rest. The trace ID leads from one to the next (general).",
          ],
          [
            "How quickly is it going wrong?",
            "That’s a better reason for an alarm than a single error (general). See Availability and Reliability.",
          ],
        ),
      ],
      example: [code("text", "Should anybody be woken up?", exampleCode.alarmToCause)],
    },
  ),

  "good-and-bad": step(
    "Compare good and bad",
    "There’s still that puzzle from step 1. Some orders are slow, and Kai’s is one of them again (“still waiting…”). One trail only shows one order. Is it the same for the others? So Mia puts all the slow orders next to all the good ones (“48 slow, 1,952 good”). Is it the app? The slow ones have all kinds (“the app? No”). Is it the cinema? No, either (“the cinema? No”). And the voucher? (“voucher? All of them! ✓”). Now it’s easy to find. For each voucher, the Voucher service reads through the whole list (“reads the whole list ✗”). It’s repaired (“looks it up at once ✓”), and Kai doesn’t have to wait any more (“here’s your ticket ✓”).",
    {
      body: [
        p(
          "The cake’s gone missing five times now. So the detective makes two heaps: days with cake, and days without. Did it rain? On some of both. Was it a Monday? On some of both. Was Grandpa visiting? Never on the days with cake, and always on the days without! Aha. And what’s that in Grandpa’s beard? Crumbs!",
        ),
      ],
      example: [
        p(
          "On some days, you itch all over. What’s different on those days? The new woolly jumper!",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Nobody had prepared this question.",
            "Being able to ask it all the same is what observability is about (OpenTelemetry).",
          ],
          [
            "How to do it:",
            "take one detail after the other, and compare how many are slow with it and without it (general).",
          ],
          [
            "It worked, because the detail was there.",
            "With a voucher, all 48 and all 63 orders were slow, and without one, none was. When the voucher wasn’t written down, the best suspect was a single cinema, with 9% and 7% slow orders (tried out).",
          ],
          [
            "Chance leaves clues, too.",
            "Out of 40 cinemas, one is always the worst. In the second run, it was a different one (tried out). So look again with new orders.",
          ],
          [
            "“Together” doesn’t mean “because”.",
            "The voucher only shows where to look. The trace and the code show the reason (general).",
          ],
          [
            "Ask the same question again after the repair.",
            "Then you’ll know if it helped (general).",
          ],
        ),
      ],
      example: [code("text", "How many are slow, with and without?", exampleCode.goodAndBad)],
    },
  ),

  // ----- Scenario: the trail breaks off -----
  "not-passed-on": step(
    "Somebody doesn’t pass it on",
    "Kai’s order gets its number (“you’re number 4bf9”). But the Ticket service forgets to pass it on (“4bf9… and then?”). The Voucher service gets an order without a number, so it makes up a new one (“new number: c07e”). Kai has to wait (“still waiting…”), and Mia can’t see why. There are two pieces, and nothing says that they belong together (“two halves of a trail ✗”).",
    {
      body: [
        p(
          "The detective follows the fish, through the hall and up the stairs. And there, the fish stops! Next to it, there are footprints with a boat. “So there were two of them,” thinks the detective. Wrong! Somebody only changed their shoes.",
        ),
      ],
      example: [
        p(
          "A path through the wood stops at the brook. It goes on at the other side, but there isn’t a sign.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Everybody has to pass the number on.",
            "That’s called context propagation, and one part that forgets it is enough (general).",
          ],
          ["Without a valid number, a part starts a new trace", "(W3C)."],
          [
            "This is what it looked like:",
            "600 orders made 624 and 623 trails instead of 600. 24 and 23 orders were slow, and not one of their trails showed the Voucher service (tried out).",
          ],
          [
            "How to recognize it:",
            "time that nobody can explain, and trails that start in the middle of nowhere (general).",
          ],
          [
            "It often happens",
            "at queues, at jobs that run later, in old programs, and at other companies (general).",
          ],
        ),
      ],
      example: [code("text", "One order, two trails", exampleCode.notPassedOn)],
    },
  ),

  "pass-it-on": step(
    "Pass the number on",
    "Now the Ticket service puts the number on every order that it passes on (“4bf9: passed on ✓”). The Voucher service takes the same one (“4bf9: here, too ✓”). On Mia’s desk, it’s all one trail (“one trail, 3 parts ✓”), and it shows where the time goes (“812 ms of 830”). Kai gets the ticket (“here’s your ticket ✓”).",
    {
      body: [
        p(
          "There’s a new rule in the house. If you change your shoes, you get the same stamp under the new ones. Now the fish goes through the hall, up the stairs, and right to the end. And what’s behind the door? A plate!",
        ),
      ],
      example: [p("You pour the salt into another tin, and stick the label on that one, too.")],
    },
    {
      body: [
        leadInList(
          [
            "It’s one line of code:",
            "send the same trace ID on, with your own span ID in it (W3C).",
          ],
          [
            "Mostly, you don’t have to write it.",
            "A library can do it for all calls. That’s called automatic instrumentation (general).",
          ],
          [
            "The same test again:",
            "600 orders made 600 trails, and all 33 and 22 slow ones showed the Voucher service (tried out).",
          ],
          [
            "At the border to strangers,",
            "you may start a new trace, because anybody can send you a header (W3C).",
          ],
          ["Test it:", "send one order, and count the parts in its trail (general)."],
        ),
      ],
      example: [code("text", "The same trace, a new span", exampleCode.passItOn)],
    },
  ),

  // ----- Scenario: one in a hundred -----
  "chosen-at-start": step(
    "Chosen at the start",
    "Mia’s shop now sells tickets for cinemas all over the world, and keeping all the trails is expensive (“so many trails…”). So the Front door rolls the dice for every order (“keep 1 in 100”). Kai’s isn’t kept (“4bf9: not this one”). And of all things, that’s the slow one (“still waiting…”). When Mia looks for slow orders later, there’s nothing there (“slow trails: none ✗”).",
    {
      body: [
        p(
          "The detective only has a little paper left. So everybody who comes in rolls the dice: you, no. You, no. You, yes! In the evening, the cake’s gone. The detective opens the notebook. And whose footprints are in it? Only the plumber’s!",
        ),
      ],
      example: [
        p(
          "You taste one cherry from the basket, and it’s sweet. That says nothing about the one with the worm.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          ["Sampling", "means that you only keep a part."],
          [
            "With head sampling, it’s decided at the start,",
            "before anybody knows how the trip will go (OpenTelemetry).",
          ],
          [
            "It’s easy to understand, easy to set up, and efficient",
            "(OpenTelemetry). A flag in traceparent tells the other parts (W3C).",
          ],
          [
            "For the big picture, it’s enough:",
            "if there’s a lot going on, 1 in 100 often shows very well what the others are like (OpenTelemetry).",
          ],
          [
            "But it misses what’s rare.",
            "If 10 of 10,000 orders are slow, and you keep 1 in 100, then 9 times out of 10 there’s no slow one among them (worked out). In 1,000 tries, that happened 902 and 928 times (simulated).",
          ],
          [
            "Count before you throw away:",
            "metrics should count every order, and not only the ones that you keep (general).",
          ],
        ),
      ],
      example: [code("text", "How often is every slow one lost?", exampleCode.chosenAtStart)],
    },
  ),

  "chosen-at-end": step(
    "Chosen at the end",
    "Now the Front door lets every trail through, and the Collector waits until the order’s finished (“let’s wait and see…”). Kai’s order took a long time (“still waiting…”), so it’s kept (“slow? Keep it! ✓”). Of the good ones, 1 in 100 is enough (“good ones: 1 in 100”). When Mia looks for it, it’s there (“4bf9: here it is ✓”). And Kai has got the ticket (“here’s your ticket ✓”).",
    {
      body: [
        p(
          "The detective has a better idea. Everybody gets a slip of paper, and the slips stay on the table until the evening. Is the cake still there? Then most of them go in the bin. Is it gone? Then every single slip is kept!",
        ),
      ],
      example: [
        p(
          "You take lots of photos on holiday, and choose the best ones in the evening. Not before you’ve taken them.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "With tail sampling, it’s decided at the end,",
            "when all or most of the trail is there (OpenTelemetry).",
          ],
          [
            "You can make rules:",
            "all errors, everything that’s slow, or more from a new version (OpenTelemetry).",
          ],
          [
            "In the simulation,",
            "110 of 10,000 trails were kept, and all 10 slow ones were among them (simulated).",
          ],
          [
            "It’s harder to run.",
            "The collector has to hold on to lots of trails until they’re finished, and somebody has to look after the rules (OpenTelemetry).",
          ],
          [
            "Don’t forget to count up again.",
            "If you’ve kept 1 in 100, each one stands for 100 (general).",
          ],
          [
            "A small shop can keep everything:",
            "think about it from about 1,000 trails a second, and not with a few dozen (OpenTelemetry).",
          ],
        ),
      ],
      example: [code("text", "Look at the trip, then decide", exampleCode.chosenAtEnd)],
    },
  ),
};
