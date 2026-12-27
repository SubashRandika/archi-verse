import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Metrics module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/metrics.md (approved 2026-12-28).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Counting -----
  "how-many": step(
    "How many?",
    "The holidays are over, and everybody orders pictures (“everybody at once!”). Print server 1 writes a note about each order (“one note per order”). Mia only wants to know how many there were, and has to go through all the notes (“counting 100,000 notes…”). So from now on, both servers simply count (“one more ✓”). The Metrics store only has to fetch the numbers (“just two numbers ✓”), and Mia knows straight away (“100,000 today ✓”).",
    {
      body: [
        p(
          "You’ve got a lemonade stand. How many cups have you sold? You could draw a picture of everybody who comes: one with a hat, one with a dog, one with a very long beard. How nice! But in the evening, you have to count all the pictures. This is easier: for each cup, a marble goes into the jar. Clack! Only the beard, you can’t see that in a marble.",
        ),
      ],
      example: [
        p(
          "The turnstile at the swimming pool counts everybody who comes in. It doesn’t ask for their names.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A metric is a number over time,",
            "put together from many single events (OpenTelemetry).",
          ],
          [
            "It hardly grows when more happens.",
            "The notes about 100,000 orders were 11.8 MB. The numbers about them were 766 bytes for each visit (tried out).",
          ],
          [
            "Counting is cheap.",
            "The program adds 1 in its memory. In Java, that takes 12 to 17 nanoseconds (Prometheus).",
          ],
          [
            "What gets lost is the single case.",
            "Why was Kai’s order late? For that, you need a log or a trace (general). See Logging and Observability.",
          ],
          ["A time series", "is one number with all its values, each with a time (OpenTelemetry)."],
          [
            "You have to decide beforehand.",
            "A metric only counts what you’ve told it to count (general).",
          ],
        ),
      ],
      example: [code("text", "What a count can say, and what it can’t", exampleCode.howMany)],
    },
  ),

  "only-fuller": step(
    "The jar only gets fuller",
    "Print server 1 counts its orders, and the Metrics store looks in regularly (“first 300, now 500”). So Mia can see how much is going on (“200 more ✓”). Then Print server 1 starts again, and its number does, too (“restarted: back to 0”). At the next visit, the number’s smaller than before (“80? It was 500!”), and Mia’s a bit puzzled (“minus 420 orders?! ✗”). But this number can only grow. If it’s smaller, it must have started again (“a new jar: plus 80 ✓”). Now it’s right again (“80 more ✓”).",
    {
      body: [
        p(
          "Every quarter of an hour, your aunt comes to look at the jar. 30 marbles. Next time, 50. So you’ve sold 20 cups! The time after that, only 8. Huh? Did somebody bring back 42 cups of lemonade? Yuck, no! The dog knocked the jar over, and you started again with an empty one. So 8 new cups.",
        ),
      ],
      example: [
        p(
          "The number of kilometres in the car only ever goes up. You look at it before the trip and after it, and then you know how far it was.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A counter only goes up,",
            "or back to zero when the program starts again (Prometheus).",
          ],
          [
            "The number itself says little.",
            "What’s interesting is how fast it grows: the rate, such as orders per second (Prometheus).",
          ],
          [
            "A restart is noticed.",
            "If the value’s smaller than before, it started again. rate and increase in Prometheus take care of that (Prometheus).",
          ],
          [
            "A little gets lost all the same.",
            "The counter stood at 300, 500, 80 and 180. The last minus the first is −120. With the restart taken care of, it’s 380. Really, it was 405, because the 25 orders just before the restart were never fetched (tried out).",
          ],
          [
            "So don’t write bills with it.",
            "What increase says is partly an estimate, too, and not always a whole number (Prometheus). Exact amounts belong in the database (general).",
          ],
          [
            "With several servers, work out the rate first, and then add up.",
            "Otherwise, nobody notices when one of them starts again (Prometheus).",
          ],
        ),
      ],
      example: [code("text", "A restart is not a loss", exampleCode.onlyFuller)],
    },
  ),

  "up-and-down": step(
    "Up and down",
    "At Print server 2, orders are waiting in line (“3 waiting”). The Metrics store looks in, and writes that down (“right now: 3”). It’s hardly gone when lots of orders come at once (“40 waiting!”), and Kai has to wait (“still printing…”). A moment later, it’s over (“0 waiting”). The Metrics store comes back, and sees nothing (“right now: 0”). So Mia doesn’t know that anything happened (“all quiet?”). From now on, Print server 2 remembers the longest line as well (“longest line: 40 ✓”), and Mia sees the rush (“there was a rush ✓”).",
    {
      body: [
        p(
          "How many children are waiting in line? Marbles are no good for that, because the children go away again. So your aunt counts heads: three. A quarter of an hour later: nobody. “Quiet today,” she writes. But in between, the whole football team was there, and they were very, very thirsty!",
        ),
      ],
      example: [
        p(
          "You look out of the window twice, and both times, it’s dry. But the washing on the line is soaking wet.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A gauge can go up and down:",
            "temperature, memory in use, the length of a line (Prometheus).",
          ],
          [
            "It’s a snapshot.",
            "A line of 40 came up for 0.2 seconds, 25 and 26 times in half a minute. With a visit every 2 seconds, 3 and 0 of 15 visits saw one (tried out).",
          ],
          [
            "Remember the longest line",
            "since the last visit. Then all 15 visits knew about it (tried out). If several visitors come, keep it for a fixed time instead, or the first one takes it away from the others (general).",
          ],
          [
            "Or use a counter as well,",
            "and count everybody who had to wait. A counter misses nothing between two visits (general).",
          ],
          [
            "rate is for counters.",
            "For a gauge, it takes each step down for a restart (Prometheus).",
          ],
          [
            "Think before you add up.",
            "Two lines make one long line. Two temperatures don’t make a hotter one (general).",
          ],
        ),
      ],
      example: [code("text", "What two visits see, and what they miss", exampleCode.upAndDown)],
    },
  ),

  // ----- Chapter 2: Measuring well -----
  "how-long": step(
    "How long does it take?",
    "Kai’s pictures are taking ages (“still printing…”). Mia looks at the average, and that’s fine (“average: 0.14 s”). But at Print server 2, some orders take much longer (“this one: 2 s”). They’re hidden behind all the quick ones (“so who’s waiting?”). So both servers now sort the times into boxes (“quick, medium, slow ✓”). The Metrics store fetches how many are in each box (“slow: 6 in 100”), and now Mia can see them, too (“there they are ✓”).",
    {
      body: [
        p(
          "How long do the children have to wait? You put out three jars: “quick”, “all right” and “ages”. After each cup, a marble goes into the right one. In the evening, “quick” is nearly full. But there are six marbles in “ages”! With one number for everybody, nobody would have noticed. Except for six very thirsty children.",
        ),
      ],
      example: [
        p(
          "Two people and one pizza. On average, each of them had half of it. But one had the whole pizza, and the other one’s still hungry.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A histogram counts into boxes,",
            "called buckets: how many took at most 0.1 seconds, how many at most 0.5, and so on (Prometheus).",
          ],
          [
            "The average hides the slow ones.",
            "Of 10,000 orders, 6 in 100 were slow. The average was 144 and 148 ms, and the one in the middle took 52 ms. But 95 in 100 were only finished after 1.2 seconds (tried out). For percentiles, see Timeout Handling.",
          ],
          [
            "A percentile from boxes is an estimate.",
            "It can be off by as much as the box is wide (Prometheus). Really, 99 in 100 were finished after 1,957 and 1,977 ms. The boxes said 2,247 and 2,255 (tried out).",
          ],
          [
            "Put an edge where your goal is.",
            "If “at most half a second” is your goal, you need a box that ends there. Then the share is exact (Prometheus): 93.75% and 93.40%, just like in the full list (tried out).",
          ],
          [
            "In Prometheus, each box also contains the smaller ones.",
            "Its edge is in the label le, for “less than or equal” (Prometheus).",
          ],
          [
            "There are other kinds:",
            "summaries work out the percentile in the program itself, and newer (“native”) histograms choose their boxes by themselves. If your program can use those, Prometheus recommends them (Prometheus).",
          ],
        ),
      ],
      example: [code("text", "Three boxes, and the average", exampleCode.howLong)],
    },
  ),

  "each-kind": step(
    "A jar for each kind",
    "Some orders go wrong (“3 in 100 fail”). But which ones? One single number can’t say (“which ones?”). So both servers now count each kind on its own (“photos, posters ✓”). That’s only a few more numbers (“8 numbers, not 1 ✓”), and Mia sees at once what’s wrong (“only the posters ✓”). There’s new paper for the big printer, and Kai’s poster turns out well (“my poster’s here ✓”).",
    {
      body: [
        p(
          "Three children say “yuck!” today. Which lemonade was it? There’s lemon, and there’s raspberry, but you’ve only got one jar for “yuck”. So you put out more jars: “lemon, yum”, “lemon, yuck”, “raspberry, yum” and “raspberry, yuck”. In the evening, you know: it’s the raspberry! Somebody took the salt instead of the sugar.",
        ),
      ],
      example: [
        p("In the kitchen drawer, there’s a place for forks, one for knives, and one for spoons."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A label is a name with a value,",
            'such as kind="poster". Each combination of labels is a time series of its own (Prometheus).',
          ],
          ["They multiply:", "2 servers × 2 kinds × 2 results make 8 numbers (worked out)."],
          [
            "Good labels have few values:",
            "the kind, the result, the server, or a route such as /orders/{id} (general).",
          ],
          [
            "Bad ones never stop:",
            "customer numbers (Prometheus), e-mail addresses, or anything that somebody typed in (general). See the scenario “A million jars”.",
          ],
          [
            "You can always add up,",
            "by leaving out a label. The other way round doesn’t work: from one number for all, nobody can work out the kinds (general).",
          ],
          [
            "Start at 0.",
            "If a number only appears with the first failure, it’s missing until then, and that’s hard to work with (Prometheus).",
          ],
        ),
      ],
      example: [code("text", "A jar for each kind and result", exampleCode.eachKind)],
    },
  ),

  "comes-and-counts": step(
    "Somebody comes and counts",
    "The Metrics store goes round regularly (“every 15 seconds”), and both servers show their numbers (“here you are ✓”). Then Print server 2 breaks (“switched off ✗”). At the next visit, nobody answers there (“server 2: no answer ✗”). That isn’t a zero, that’s news (“server 2 is silent ✗”). Mia switches it on again (“back again ✓”), and at the next visit, both of them answer (“both answered ✓”).",
    {
      body: [
        p(
          "There are lots of lemonade stands in your street, and your aunt goes round all of them: “Show me your jars!” You don’t have to go anywhere. But at the twins’ stand, nobody’s there. No jars, no twins, only a sun hat. Does your aunt write down “0 cups”? No! She writes “Nobody there!”, and goes to look for them.",
        ),
      ],
      example: [
        p(
          "Grandpa rings every Sunday. If nobody answers, he doesn’t think, “So nothing’s happened.” He rings the neighbours.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Fetching:",
            "the program shows its numbers at an address such as /metrics, and Prometheus comes by regularly. That’s called scraping (general).",
          ],
          [
            "Sending",
            "works, too. Programs with OpenTelemetry often send their numbers to a collector (general).",
          ],
          [
            "Silence is news.",
            "If a server doesn’t answer, Prometheus writes down up = 0 for it (general).",
          ],
          [
            "“No errors” and “no answer” look alike.",
            "An alarm for “more than 10 errors” stays quiet when the server’s gone. So silence needs an alarm of its own (general).",
          ],
          [
            "How often?",
            "Every 15 seconds makes 5,760 values a day for each time series (worked out). More often shows more, and costs more (SRE book).",
          ],
          [
            "Some can’t be visited:",
            "a job that’s finished after two seconds sends its numbers itself (Prometheus). So does a page in Kai’s browser (general). For pages, that’s called Real User Monitoring.",
          ],
        ),
      ],
      example: [code("text", "Silent isn’t the same as zero", exampleCode.comesAndCounts)],
    },
  ),

  // ----- Chapter 3: Using the numbers -----
  "which-ones": step(
    "Which ones should I look at?",
    "Mia has a chart for everything (“97 charts…”). Kai’s order goes wrong (“order failed ✗”), and Mia doesn’t know where to look (“which one is it?”). So Mia tidies up, and only asks four questions. How many orders are there, and how long do they take? The Front door knows that (“20 a second, 0.1 s”). How many go wrong, and how full is it? The servers know that (“1 in 5 fails ✗”, “half full, all well ✓”). Now one look is enough (“server 1! ✓”), and soon Kai has the pictures (“my pictures ✓”).",
    {
      body: [
        p(
          "Your aunt has counted everything: cups, spoons, clouds, dogs, and how often you’ve yawned. Now Mum asks, “So, is the stand going well?” Er... Just a moment... Only four things really matter. How many cups? How long do people wait? How many said “yuck”? And how much lemonade is left?",
        ),
      ],
      example: [
        p(
          "In front of the driver, there’s the speed, the petrol, and a few little lamps. Not one lamp for each screw in the car.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The four golden signals:",
            "how long it takes, how much is going on, how many errors there are, and how full it is (SRE book). See Observability.",
          ],
          [
            "RED is the short form for services:",
            "rate, errors, duration (general). Prometheus names the same three for everything where somebody’s waiting for an answer (Prometheus).",
          ],
          [
            "USE is for things that can get full,",
            "such as disks and processors: utilization, saturation, errors (general).",
          ],
          [
            "Measure the time of failed orders separately.",
            "A quick error makes the times look better than they are (SRE book).",
          ],
          [
            "From big to small:",
            "at the top is what customers feel. The details come below, for when something’s wrong (general).",
          ],
          [
            "Nobody should have to stare at charts",
            "and wait for something to happen (SRE book). That’s what alarms are for.",
          ],
        ),
      ],
      example: [code("text", "How many, how many failed, how long", exampleCode.whichOnes)],
    },
  ),

  "when-to-ring": step(
    "When should it ring?",
    "It’s the middle of the night, and there are only two orders. One of them fails, and it rings at once (“alarm: half fail! ✗”). Mia jumps out of bed, but it was only one hiccup (“just one order…”). So there’s a new rule now: it has to last (“over 5%, for 5 minutes ✓”). At the next hiccup (“one hiccup”), nothing rings (“zzz… ✓”). But then something’s really broken (“1 in 5 fails ✗”). After five minutes, it rings, and this time for a good reason (“alarm: 1 in 5 fails ✗”). Soon it’s repaired (“repaired ✓”).",
    {
      body: [
        p(
          "Your little brother’s looking after the stand. “Shout if something’s wrong!” you say. “HEEELP! A wasp!” You run. It’s gone. “HEEELP! A cloud!” You run again. After the fifth time, you don’t run any more. So there’s a new rule: only shout if it’s still wrong after you’ve counted to a hundred. And only if I can do something about it!",
        ),
      ],
      example: [
        p(
          "The neighbours’ car alarm goes off in every gust of wind. By now, nobody even looks out of the window.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A good rule has three parts:",
            "what, how much and how long. “More than 5% of the orders fail, for 5 minutes” (general).",
          ],
          [
            "When little is going on, one hiccup is a lot.",
            "With 20 orders a minute, a rule without a waiting time rang 2 and 8 times in one day for nothing. With 5 minutes of waiting, it never did (tried out).",
          ],
          [
            "But waiting costs time.",
            "Real trouble was reported after 5 and 10 minutes instead of 1 (tried out).",
          ],
          [
            "Look at a longer stretch.",
            "With the average of 5 minutes, and 3 minutes of waiting, it rang after 4 minutes, and never for nothing (tried out).",
          ],
          [
            "Only ring for something that somebody has to do now",
            "(SRE book). If it rings too often, people stop listening (SRE book).",
          ],
          [
            "With a goal, it gets even better:",
            "ring when the error budget is running out too fast (general). See Availability and Reliability.",
          ],
        ),
      ],
      example: [code("text", "When does it ring?", exampleCode.whenToRing)],
    },
  ),

  // ----- Scenario: two averages -----
  "the-middle": step(
    "The middle of two numbers",
    "Each server works out by itself how long 95 in 100 orders take at most (“95 in 100: 0.08 s”, “95 in 100: 1.9 s”). The Metrics store simply takes the middle (“the middle: 1 s”), and Mia gets a fright (“a whole second?! ✗”). But Kai has had the pictures for ages, like nearly everybody else (“quick as always ✓”).",
    {
      body: [
        p(
          "At your stand, there were 90 children, and nearly all of them got their lemonade straight away. At the twins’ stand, there were only 10, and they waited for ages. Your aunt takes the middle: “In this street, you wait for half an age.” But nobody did! And most of them didn’t wait at all.",
        ),
      ],
      example: [
        p(
          "One foot in ice water, and the other one in hot soup. On average, that’s nice and warm.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "You can’t take the average of percentiles",
            "(Prometheus). The result doesn’t mean anything.",
          ],
          [
            "How wrong was it?",
            "Server 1 had 9,000 orders, and server 2 had 1,000. Their values were 78 ms, and 1,938 and 1,974. The average is about 1,010 ms, but really, 95 in 100 were finished after 79 ms (tried out).",
          ],
          [
            "It forgets how many there were.",
            "A server with 10 orders counts as much as one with 10,000 (general).",
          ],
          [
            "Percentages have the same problem:",
            "on average, 15% took more than half a second. Really, it was 3.9% (tried out).",
          ],
          ["It can also look too good,", "when the busy server is the slow one (general)."],
          [
            "The same goes for time:",
            "the average of 24 values for an hour each isn’t the value for the day (general).",
          ],
        ),
      ],
      example: [code("text", "The wrong middle, and the right one", exampleCode.theMiddle)],
    },
  ),

  "all-the-boxes": step(
    "All the boxes together",
    "Now both servers hand over their boxes instead (“here are my boxes ✓”). The boxes are the same size, so the Metrics store can put them together (“all in one ✓”). Mia sees how it really is (“really 0.1 s ✓”). And because each box says where it comes from, it’s easy to find the slow ones, too (“the slow ones? Me!”).",
    {
      body: [
        p(
          "Your aunt doesn’t take the middle any more. She tips your “quick” jar and the twins’ “quick” jar into one big jar. Then the “all right” jars, and then the “ages” jars. Now there are three big jars for the whole street, and she can simply look.",
        ),
      ],
      example: [
        p(
          "If you want to know how much pocket money you’ve got together, you tip out both money boxes. You don’t guess the middle.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          ["You can add up boxes,", "because they only contain how many there were (Prometheus)."],
          [
            "The edges have to be the same",
            "on all the servers, or they don’t fit together. The newer histograms always do (Prometheus).",
          ],
          [
            "From the added boxes,",
            "it was 99 ms. Really, it was 79 (tried out). That’s an estimate, but not nonsense.",
          ],
          [
            "Keep the server as a label.",
            "Then you can look at all of them together, or at one on its own (general).",
          ],
          [
            "Percentages:",
            "add up the slow ones, add up all of them, and only then divide (general).",
          ],
          [
            "A summary can’t do that,",
            "because it only hands over the finished percentile (Prometheus).",
          ],
        ),
      ],
      example: [code("text", "Adding up, box by box", exampleCode.allTheBoxes)],
    },
  ),

  // ----- Scenario: a million jars -----
  "one-for-everybody": step(
    "One for everybody",
    "Mia would like to know even more (“who orders what?”). So both servers now count each customer separately (“a jar per customer”). At each visit, the Metrics store has more to carry (“1,000,000 numbers…”), until it can’t take any more (“out of memory ✗”). Now Mia doesn’t know who orders what, and doesn’t know anything else, either (“no numbers at all ✗”).",
    {
      body: [
        p(
          "Every child gets a jar with a name on it. One for Ana, one for Ben, one for Zoe. At lunchtime, the whole garden’s full of jars, and in each of them, there’s one marble. You can’t get through to the lemonade any more. And how many cups was it? Nobody has the faintest idea.",
        ),
      ],
      example: [
        p("A drawer with a place of its own for each single spoon. It’d be as long as the street."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Each new value makes a new time series,",
            "and each one costs memory, computing time, disk space and network (Prometheus). How many there are is called cardinality.",
          ],
          [
            "How much room?",
            "In a very simple program, 100,000 took 26 MB, and a million took 154 MB. Each visit then had to carry 45 MB (tried out).",
          ],
          [
            "It hits both sides:",
            "the program has to keep all of them, and so does the store (general).",
          ],
          [
            "It often comes in quietly:",
            "addresses with a number in them, texts of errors, or exact browser versions (general).",
          ],
          [
            "From outside, too:",
            "if somebody makes up addresses, and each one becomes a label, they fill up your memory (general).",
          ],
          ["And it’s private.", "Names and e-mail addresses don’t belong in metrics (general)."],
        ),
      ],
      example: [code("text", "How many time series?", exampleCode.oneForEverybody)],
    },
  ),

  "back-to-a-few": step(
    "Back to a few",
    "Both servers take the names off again (“only the kind ✓”). The Front door does something similar, and counts all orders under one address (“/orders/{id} ✓”). The Metrics store has room again (“back to 8 numbers ✓”). And if Mia wants to know something about Kai’s order, there’s a better place for that (“for Kai: see the log ✓”).",
    {
      body: [
        p(
          "The jars with the names go back to the kitchen. There’s “lemon”, there’s “raspberry”, and there’s one for “something else”. And who had what? If you really want to know that, write it in your diary.",
        ),
      ],
      example: [p("There’s one hook for jackets, one for bags, and a basket for everything else.")],
    },
    {
      body: [
        leadInList(
          [
            "Few values, and all known beforehand.",
            "That’s a good label (general). As a rule of thumb, most metrics should have fewer than 10 time series. If it could be more than 100, look for another way (Prometheus).",
          ],
          ["Numbers out of addresses:", "/orders/42 becomes /orders/{id} (general)."],
          ["One jar for the rest.", "Everything that you don’t know goes under “other” (general)."],
          [
            "Set a limit.",
            "Then the store refuses a program that suddenly sends too many (general).",
          ],
          [
            "Single cases belong in logs and traces",
            "(general). An exemplar connects the two: next to the number, there’s the trace ID of one example (OpenTelemetry).",
          ],
          ["Look now and then", "which metric has the most time series (general)."],
        ),
      ],
      example: [code("text", "Few values, and all of them known", exampleCode.backToAFew)],
    },
  ),
};
