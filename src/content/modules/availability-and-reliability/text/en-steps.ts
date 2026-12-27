import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Availability and Reliability module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/availability-and-reliability.md (approved 2026-12-27).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: What the words mean -----
  "open-but-wrong": step(
    "Open, but wrong",
    "Kai orders rye bread. The Front door is open, and passes the order on. The Order service answers at once (“here you are! ✓”). But it has mixed something up, and Kai gets white bread (“white bread?! ✗”). The Scoreboard only counts whether somebody answered (“answered: 100%”). So it looks as if everything’s fine. Then Mia changes the rule (“right bread: 95%”). Now you can see the problem. The mix-up is repaired, and Kai orders again (“rye bread ✓”).",
    {
      body: [
        p(
          "The bakery’s open. The light’s on, and the door goes ding! “One rye bread, please.” “Here you are!” But it’s a white one. Open? Yes! Right? No! A good bakery is open, and it gives you the bread you asked for. Every day, not only on Mondays.",
        ),
      ],
      example: [p("A pen that you can always find, but that only writes sometimes.")],
    },
    {
      body: [
        leadInList(
          [
            "The words overlap.",
            "Taken strictly, available means that it does its agreed job successfully when somebody needs it (AWS docs). Then the wrong bread doesn’t count, either. But many people only check if something answers (general).",
          ],
          [
            "Reliable",
            "means here: it does the right thing, whenever it’s needed, over time. If somebody uses one of the two words, ask what they count (general).",
          ],
          ["Was it the right answer?", "Every system should care about that (SRE book, SLOs)."],
          [
            "An answer isn’t always a good one.",
            "Every 20th order got the wrong bread. All 1,000 orders were answered with 200, but only 950 were right (tried out).",
          ],
          [
            "The other way round works, too.",
            "A shop that’s closed every night isn’t always available. But if it does everything right while it’s open, people rely on it (general).",
          ],
          [
            "The same percentage can feel different.",
            "A few errors all the time, or everything gone at once: the number can be the same, but the damage isn’t (SRE book, risk). See step 7.",
          ],
        ),
      ],
      example: [code("text", "Answered, and right", exampleCode.openButWrong)],
    },
  ),

  "counting-nines": step(
    "Counting the nines",
    "Mia wants to know how much trouble a percentage allows. The Scoreboard works it out for 30 days, one line at a time (“99%: 7 hours”, “99.9%: 43 minutes”, “99.99%: 4 minutes”). Then the Order service stops for a moment (“stopped ✗”), and Kai has to wait (“closed? How long?”). Ten minutes later, it’s back (“back after 10 min ✓”). That fits into three nines, but not into four (“99.98% this month”).",
    {
      body: [
        p(
          "“We’re nearly always open!” says the baker. Nearly? How much is nearly? With two nines, the bakery may be shut for a whole school day each month. With three nines, for one long cartoon. With four nines, only for as long as you brush your teeth, twice.",
        ),
      ],
      example: [p("“I’ll be there in a minute.” It helps to know which minute somebody means.")],
    },
    {
      body: [
        leadInList(
          [
            "What a percentage allows in 30 days",
            "(worked out): 99% is 7.2 hours, 99.9% is 43.2 minutes, 99.99% is 4.3 minutes, and 99.999% is 26 seconds.",
          ],
          [
            "People count the nines.",
            "99% is “2 nines”, and 99.999% is “5 nines” (SRE book, SLOs).",
          ],
          [
            "Each nine is ten times stricter,",
            "although the number hardly changes (SRE book, risk).",
          ],
          [
            "Always ask: in which time?",
            "43 minutes a month are about 8.8 hours a year. A yearly promise allows all of that on one day (worked out).",
          ],
          [
            "Four minutes are too short for people.",
            "Until somebody has woken up and found the laptop, they’re gone. So four nines need machines that notice and act by themselves (general). See Health Checks.",
          ],
          [
            "Do planned breaks count?",
            "Some leave them out. AWS advises against that, because customers may want to come at exactly that time (AWS docs).",
          ],
        ),
      ],
      example: [code("text", "How many minutes in 30 days?", exampleCode.countingNines)],
    },
  ),

  "ask-customers": step(
    "Ask the customers",
    "The Scoreboard asks the Front door if it’s open (“I’m open ✓”), and writes that down (“open: 100%”). At the same time, the Payment service is broken (“can’t take money ✗”). Kai can’t order anything (“order failed ✗”), but the Scoreboard still says 100%. So Mia has a better idea: the Front door reports how each order went (“good orders: 70%”). And an answer that takes forever isn’t a good one, either (“good and quick: 53%”). The Payment service is repaired (“works again ✓”), and Kai gets the bread (“ordered ✓”).",
    {
      body: [
        p(
          "“Is the bakery all right?” “Of course!” says the baker, behind the counter. But outside, there are children without any bread, because the till’s stuck. Who should you ask? The children! Count how many go home with bread. Then you know.",
        ),
      ],
      example: [p("A cook asks “Was it good?”, but looks at the plates. Empty ones don’t lie.")],
    },
    {
      body: [
        leadInList(
          [
            "SLI, a service level indicator,",
            "is a number that says how good the service is, for example how many requests go well (SRE book, SLOs).",
          ],
          [
            "The simplest form:",
            "good orders divided by all orders that make sense. Then you only have to say what “good” means (general).",
          ],
          [
            "What the wrong question hides:",
            "paying was broken for 3 of 10 seconds, and slow for 2 more. The front page was up 100% of the time. But only 70% of the orders were answered well, and only 53% within a second (tried out).",
          ],
          [
            "Measure near the customer.",
            "If you only measure at the server, you miss some of what goes wrong for people (SRE book, SLOs).",
          ],
          [
            "Not every error is yours.",
            "Only well-formed requests count (SRE book, SLOs). An order for “minus three loaves” gets a 400, and that’s right. So it’s left out.",
          ],
          [
            "No average for speed.",
            "An average hides the slow ones. Count how many are quick enough (SRE book, SLOs). See Timeout Handling.",
          ],
        ),
      ],
      example: [code("text", "Good orders, out of all that make sense", exampleCode.askCustomers)],
    },
  ),

  // ----- Chapter 2: Making a promise -----
  "goal-and-contract": step(
    "A goal and a contract",
    "Mia writes two numbers on the Scoreboard. The first one is only for the team (“our goal: 99.9%”). The second one is for the customers, and it’s a bit lower (“our promise: 99.5%”). In the third week, some orders go wrong (“some orders fail…”). The Scoreboard reports it (“99.7%: under our goal”). The promise isn’t broken yet, so there’s still time, and the Order service is repaired (“repaired ✓”). Without that gap, Kai would have been the first to notice. Now it’s a normal day for Kai (“ordered ✓”).",
    {
      body: [
        p(
          "The baker tells everybody: “Your bread’s ready at eight. If not, you get a bun for free!” But in the kitchen, it says: “Ready at half past seven!” Why? So that there’s time if something goes wrong. The kitchen has a goal. The customers have a promise. And the bun is for when the promise breaks.",
        ),
      ],
      example: [
        p("You tell Grandma that you’ll be there at three, but plan to be there at a quarter to."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "SLO, a service level objective,",
            "is the goal for an SLI. It should also say how it’s measured (SRE book, SLOs).",
          ],
          [
            "SLA, a service level agreement,",
            "is a contract with the customers, and it says what happens if you miss it. Nothing happens? Then it’s probably an SLO (SRE book, SLOs).",
          ],
          [
            "Keep a gap.",
            "A stricter goal inside gives you time to react before the promise breaks (SRE book, SLOs).",
          ],
          [
            "A real contract:",
            "Amazon promises 99.99% a month for servers that are spread over at least two data centre zones. Below that, you get 10% of the bill back as credit, below 99% it’s 30%, and below 95% it’s all of it. And you have to ask for it (AWS SLA, read on 27 December 2026).",
          ],
          [
            "It isn’t more than that.",
            "The credit is the only thing you get (AWS SLA). Nobody pays for the bread that you couldn’t sell.",
          ],
          [
            "Don’t be much better than your goal.",
            "People get used to it, and rely on more than you’ve promised (SRE book, SLOs).",
          ],
        ),
      ],
      example: [
        code("text", "What to do between the goal and the promise", exampleCode.goalAndContract),
      ],
    },
  ),

  "budget-for-mistakes": step(
    "A budget for mistakes",
    "Of a million orders, 99.9% have to go well. So 1,000 may go wrong, and the Scoreboard shows them as a budget (“1,000 mistakes left”). Mia wants to bring out something new, and there’s enough left (“new: birthday cakes!”). A few orders go wrong at first (“try again, please”), and that costs something (“800 mistakes left”). That’s all right, because that’s what the budget is for. Kai tries again, and gets a cake (“birthday cake ✓”).",
    {
      body: [
        p(
          "A baker who never wants to burn anything only ever bakes the same bread. How boring! So the baker gets ten biscuits a week that may go wrong. Now you can try something out. Star biscuits! Two are burnt, eight are left. And when they’re all gone, you only bake what you know, until next week.",
        ),
      ],
      example: [
        p(
          "A drawing pad with plenty of pages. You dare to draw more than on your very last sheet.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The error budget is what your goal leaves over:",
            "100% minus the SLO. With 99.9%, that’s 0.1%. Of a million orders, that’s 1,000 (SRE workbook).",
          ],
          [
            "100% is probably never the right goal.",
            "You can’t reach it, and it’s more than most people want or notice (SRE book, risk).",
          ],
          [
            "It ends an old quarrel.",
            "Some want new things, and others want peace and quiet. As long as there’s budget, new things may come out (SRE book, risk).",
          ],
          [
            "Watch how fast it goes.",
            "If 5% of the orders fail, that’s 50 times too fast. A budget for 30 days is then gone after 14.4 hours. That’s called the burn rate (worked out).",
          ],
          [
            "Bad luck counts, too.",
            "A network failure also uses up the budget (SRE book, risk). But what follows may depend on whose fault it was (SRE workbook).",
          ],
          [
            "Agree beforehand",
            "on what happens when it’s used up. In the middle of an outage, it’s too late for that (general).",
          ],
        ),
      ],
      example: [code("text", "The budget, and how fast it goes", exampleCode.budgetForMistakes)],
    },
  ),

  // ----- Chapter 3: Changing the number -----
  "row-or-side": step(
    "In a row, or side by side",
    "For an order, everything has to work: the Order service, the Orders DB and the Payment service (“99%”). But the Scoreboard shows less (“together: 97%”). Then the Payment service fails (“not now ✗”), and Kai gets nothing (“order failed ✗”). So Mia allows a second way to pay (“or pay at the counter”). The Payment service fails again. But now, Kai gets bread all the same (“ordered, pay later ✓”), and the number goes up (“together: 98%”).",
    {
      body: [
        p(
          "For bread, you need flour and water and an oven. If only one of them’s missing, there’s no bread. That’s “in a row”. And how do you pay? With a card or with coins. If the card doesn’t work, you take the coins. That’s “side by side”. “And” makes it harder. “Or” makes it easier.",
        ),
      ],
      example: [p("A chain breaks at its weakest link. But with two ropes, one may tear.")],
    },
    {
      body: [
        leadInList(
          [
            "In a row, you multiply",
            "(AWS docs). Three parts with 99% each make 97.03%. Measured: 97.0% in one run, 96.9% in the other (tried out).",
          ],
          [
            "Side by side, you multiply the failures",
            "(AWS docs). Two with 99% each, and one is enough: 1% of 1%, so 99.99%. Measured: 1 of 20,000 failed in one run, and none in the other (tried out).",
          ],
          [
            "But only if they’re independent",
            "(AWS docs). If the same thing broke both, the second one didn’t help at all: 99.1% and 99.0% (tried out). The same power, the same update, the same mistake: then two count as one. See Redundancy.",
          ],
          [
            "Hard or soft?",
            "What you can’t do without is a hard dependency. If your program can get around the failure, it’s a soft one (AWS docs).",
          ],
          [
            "So make hard ones soft.",
            "If paying can wait, it isn’t in the row any more. That’s often cheaper than a spare (general). See Graceful Degradation.",
          ],
        ),
      ],
      example: [code("text", "All of them, or one of them", exampleCode.rowOrSide)],
    },
  ),

  "break-or-mend": step(
    "Break less, or mend faster",
    "Once a month, the Order service stops (“stopped ✗”). Somebody has to notice, find out why, and repair it, and that takes an hour (“60 minutes gone”). Kai’s long gone by then (“I’ll go elsewhere ✗”). Mia thinks about it. Stopping less often would be good, but difficult. So Mia makes the way back shorter, with an alarm and a button for the old version (“back to yesterday’s”). Next month, it stops again (“stopped again ✗”). But this time, only ten minutes are gone (“10 minutes gone”), and Kai waits that long (“ordered ✓”).",
    {
      body: [
        p(
          "Crash! The tray’s on the floor. You can learn to carry it better. That’s good, but one day, it’ll fall down again. So the baker also puts a brush and new dough right next to it. Sweep, roll, bake, done! Falling down is bad. Lying on the floor for a long time is worse.",
        ),
      ],
      example: [
        p("A bicycle with a puncture. Good tyres help. And so does a repair kit in your bag."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Two numbers make the percentage:",
            "how long it runs between two failures (MTBF), and how long it takes to get back (MTTR). An estimate: 150 days between failures and 1 hour to get back make 99.97% (AWS docs). That’s MTBF divided by MTBF plus MTTR.",
          ],
          [
            "For one failure in 30 days",
            "(worked out): with 60 minutes for the repair, it’s 99.86%. With 10 minutes, it’s 99.98%.",
          ],
          [
            "Both ways help.",
            "In 20 seconds, a server broke twice for 2 seconds: 80% of the orders worked. Broken only once, it was 90%. Broken twice, but mended in half a second, it was 95% (tried out).",
          ],
          [
            "The repair starts with noticing.",
            "Then come finding the cause and repairing it. Often the last part is the shortest (general). See Health Checks.",
          ],
          [
            "First stop the damage, then look for the cause.",
            "About 70% of Google’s outages come from changes (SRE workbook). So going back to yesterday’s version often helps.",
          ],
          [
            "Averages hide a lot.",
            "Nine short outages and one long one have a nice average. The long one is what people remember (general).",
          ],
        ),
      ],
      example: [code("text", "One failure a month", exampleCode.breakOrMend)],
    },
  ),

  "price-of-a-nine": step(
    "The price of one more nine",
    "Somebody would like four nines for everything (“99.99% for all?”). Then come the bills: a second Orders DB, and somebody who’s awake at night (“a spare, please”, “somebody at night, too”). And Kai? Kai’s phone has no signal in the lift, and doesn’t notice any difference (“no signal…”). So Mia chooses for each thing (“orders: 99.95%”, “cake photos: 99%”). Kai gets the bread (“ordered ✓”). One photo is missing, and that isn’t so bad.",
    {
      body: [
        p(
          "The baker could buy a second oven. And a third one! And somebody who sits next to them all night. Then there’d always be bread. But one loaf would cost as much as a bicycle. So the baker asks: what’s really important? The bread! And the pretty picture in the window? If that’s missing for a day, nobody goes hungry.",
        ),
      ],
      example: [p("You put on a helmet for riding a bike, not for reading a book.")],
    },
    {
      body: [
        leadInList(
          [
            "The cost doesn’t rise evenly.",
            "One step up can cost a hundred times as much as the step before it (SRE book, risk).",
          ],
          [
            "What’s it worth?",
            "A shop sells for 1,000,000 a year. From 99.9% to 99.99% is 0.09%, so about 900 a year. If the nine costs more, leave it (SRE book, risk).",
          ],
          [
            "People can’t feel everything.",
            "With a phone that works 99% of the time, nobody can tell 99.99% from 99.999% (SRE book, risk).",
          ],
          [
            "Money isn’t everything.",
            "Trust, safety and laws can be worth more than the sales you’d lose (general).",
          ],
          [
            "One goal for each thing people do",
            "(general). Typical goals: 99.9% for tools inside a company, 99.95% for online shops, and 99.999% for cash machines (AWS docs).",
          ],
          [
            "Few goals, and loose at first.",
            "It’s better to make a goal stricter later than to have to take it back (SRE book, SLOs).",
          ],
        ),
      ],
      example: [code("text", "What is one more nine worth?", exampleCode.priceOfANine)],
    },
  ),

  // ----- Scenario: same outage, different hour -----
  "at-night": step(
    "Twenty minutes at night",
    "It’s three o’clock in the morning. The Order service stops for 20 minutes (“stopped ✗”). Nearly everybody’s asleep (“zzz…”). The Scoreboard has two ways to count. By the clock, 20 minutes of the day are gone (“by the clock: 98.6%”). By orders, hardly anything happened (“by orders: 99.8%”).",
    {
      body: [
        p(
          "The bakery’s door is stuck, at three o’clock at night. Outside, there’s one cat. It didn’t want any bread. In the morning, the door opens again, and nobody noticed a thing.",
        ),
      ],
      example: [
        p("The swing’s broken, but it’s winter, and it’s raining. Nobody’s in the playground."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Two ways to count:",
            "minutes that it worked, or requests that went well. Google counts requests, because some part of its services is always up somewhere in the world (SRE book, risk).",
          ],
          [
            "A day squeezed into 24 seconds,",
            "with few orders at night and many in the morning: 20 minutes without an answer at 3 a.m. lost 2 of about 915 orders. That’s 99.8% by orders, and 98.6% by the clock (tried out).",
          ],
          [
            "At night, few orders say little.",
            "If two of three fail, it looks terrible, but it’s two people (general). And with no requests at all, that time counts as 100% available (AWS docs).",
          ],
        ),
      ],
      example: [code("text", "By the clock, and by orders", exampleCode.atNight)],
    },
  ),

  "in-the-rush": step(
    "Twenty minutes in the rush",
    "The same again, but at eight in the morning, when everybody wants rolls (“everybody’s here!”). The Order service stops for 20 minutes (“stopped ✗”), and Kai goes to school without breakfast (“no rolls today ✗”). By the clock, it’s exactly the same as at night (“by the clock: 98.6%”). By orders, it isn’t (“by orders: 92.6%”).",
    {
      body: [
        p(
          "The door’s stuck again. But now it’s breakfast time! Outside there’s a long line, and everybody’s hungry. It’s just as long as at night. But this time, it’s really bad.",
        ),
      ],
      example: [
        p(
          "The only toilet is locked for 20 minutes. During the lesson, or in the break? Ask the children which was worse.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The same 20 minutes at 8 a.m.",
            "lost 67 of 917 orders in one run, and 69 of 918 in the other. That’s 92.7% and 92.5% by orders, and still 98.6% by the clock (tried out).",
          ],
          [
            "So the clock can make things look better or worse than they were.",
            "Orders show what people felt (general).",
          ],
          [
            "It helps with planning, too:",
            "risky changes belong in quiet hours, if somebody’s awake to watch (general).",
          ],
          [
            "What if there are no requests,",
            "as with a job that runs once a night? Then count the pieces of work that it got done (SRE book, risk).",
          ],
        ),
      ],
      example: [code("text", "The same 20 minutes, twice", exampleCode.inTheRush)],
    },
  ),

  // ----- Scenario: the budget runs out -----
  "all-at-once": step(
    "All at once, for everybody",
    "The new Order service goes out to everybody on the same day (“new version for all!”). It has a mistake in it, and one order in 20 fails (“order failed ✗”). Nobody looks at the Scoreboard. After a day, it’s all gone (“budget: 0 left ✗”). So now there’s a rule: nothing new until it’s better (“only repairs now”).",
    {
      body: [
        p(
          "The baker tries out a new recipe, with all the dough at once. Oh dear, too much salt! All the biscuits that may go wrong this week are gone. “Stop!” says the baker. “First we’ll find out why. Then we’ll try something new.”",
        ),
      ],
      example: [
        p(
          "Your pocket money’s gone by Monday. No sweets until Saturday, but you still get a plaster if you fall over.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "How quickly it goes:",
            "a million orders in 30 days are about 33,333 a day. If 5% of them fail for one day, that’s 1,667. The budget was 1,000 (worked out).",
          ],
          [
            "A rule that’s agreed beforehand:",
            "in Google’s example, if the budget of the last four weeks is used up, nothing comes out except the most urgent repairs and security fixes (SRE workbook).",
          ],
          [
            "It isn’t a punishment.",
            "It gives the team permission to work only on reliability (SRE workbook).",
          ],
          [
            "And afterwards, write down what happened.",
            "In that example, a single outage that costs more than 20% of the budget is enough for that (SRE workbook).",
          ],
        ),
      ],
      example: [code("text", "A day with 5% errors", exampleCode.allAtOnce)],
    },
  ),

  "small-tray": step(
    "First a small tray",
    "The next new version only goes to one customer in ten at first (“new version for 1 in 10”). It has a mistake, too (“try again, please”). But after an hour, the Scoreboard notices (“it’s going too fast!”). The Order service goes back to the old version (“back to yesterday’s ✓”). Kai can order again (“ordered ✓”), and nearly the whole budget is still there (“993 mistakes left”).",
    {
      body: [
        p(
          "This time, the baker bakes only one small tray. And tastes one! Bah, salty. One tray is gone, but there’s lots of dough left. The next one tastes wonderful. Now for the big trays!",
        ),
      ],
      example: [p("You put one toe in the water before you jump in.")],
    },
    {
      body: [
        leadInList(
          [
            "The same mistake, but smaller and shorter:",
            "1 in 10 customers, for one hour, with 5% errors. That’s about 7 orders instead of 1,667 (worked out).",
          ],
          [
            "Two things made it cheap:",
            "few people had it, and somebody noticed quickly (general).",
          ],
          [
            "An alarm on the burn rate",
            "calls you when the budget is going too fast. A single error doesn’t wake anybody up (general).",
          ],
          [
            "Trying something out on a few people first",
            "is called canarying (SRE book, risk). It’ll have a lesson of its own.",
          ],
        ),
      ],
      example: [code("text", "All for a day, or a few for an hour", exampleCode.smallTray)],
    },
  ),
};
