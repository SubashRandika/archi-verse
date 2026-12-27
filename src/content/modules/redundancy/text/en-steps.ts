import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Redundancy module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/redundancy.md (approved 2026-12-27).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: How many spares? -----
  "one-more": step(
    "One more than you need",
    "Shop 1 is good at its job (“I can do 50 a second”), and so is Shop 2. Today, everybody wants a kettle (“rush: 70 a second”). Together, that’s easy. Then Shop 1 stops (“stopped ✗”), and Shop 2 gets everything (“70 for 50: too many ✗”). Kai waits and waits (“still waiting… ✗”). For the next rush, there’s a third shop (“one more ✓”). Shop 1 stops again, and the other two share the work (“35 for me ✓”, “35 for me, too ✓”). Kai doesn’t notice a thing (“ordered ✓”).",
    {
      body: [
        p(
          "Your football team needs five children. You bring exactly five. Then one gets a tummy ache, and now four have to run for five. Puff, puff! Next time, you bring six. Somebody’s got a tummy ache? Never mind, there are still five.",
        ),
      ],
      example: [
        p(
          "You’re making pancakes, and you buy one egg more than you need. One always falls on the floor.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "N+1:",
            "N is how many you need, and one more is the spare (Wikipedia). Count N at the busiest hour, not on a quiet morning (general).",
          ],
          [
            "Always count without the one that’s gone.",
            "Two servers that are each 60% busy look relaxed. If one fails, the other would have to do 120% (Azure docs).",
          ],
          [
            "Too few is worse than a bit slow.",
            "In a rush of 70 a second, one of two shops stopped. After that, only 101 of 259 orders were answered within a second. With three shops, all 259 were (tried out).",
          ],
          [
            "Have the spare before you need it.",
            "Starting new servers during an outage is less reliable, because you’d be reacting when something is already broken (Amazon Builders’ Library).",
          ],
          [
            "More copies make the spare cheaper.",
            "With three places, Amazon provides half as much again as it needs, and each place runs at 66% of what it was tested for (Amazon Builders’ Library). With two places, it would have to be double.",
          ],
        ),
      ],
      example: [code("text", "As many as you need, and one more", exampleCode.oneMore)],
    },
  ),

  "play-or-wait": step(
    "Play or wait?",
    "There are two ways to have a spare. In the first, everybody plays. The Front door hands out orders in turn (“one for each of you”), and all three are busy (“working ✓”). In the second, Shop 3 only waits (“I’m only waiting…”). Shop 1 stops (“stopped ✗”), and somebody has to call the spare first (“Shop 3, your turn!”). That takes a moment (“just a moment…”). Then Shop 3 joins in (“working ✓”), and Kai gets the kettle (“ordered ✓”).",
    {
      body: [
        p(
          "Do all six children run around on the field? Then nothing happens if one sits down. The others just go on. Or does one wait on the bench? Then somebody has to shout: “Come on, it’s your turn!” And the child on the bench has to put their juice down first.",
        ),
      ],
      example: [
        p(
          "Two tills are open at the supermarket. If one closes, you go to the other. If only one’s open, somebody has to be called first: “Till two, please!”",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Active-active:",
            "all copies work. If one goes, nothing has to be started. The load balancer sends the requests somewhere else (Amazon Builders’ Library).",
          ],
          [
            "Active-passive:",
            "one works, and the other one waits until the first one fails, or is being looked after (Azure docs). It’s also called active-standby.",
          ],
          [
            "A copy that works is a copy that’s known to work.",
            "With a waiting one, you find out on the bad day (general). Step 8 does something about that.",
          ],
          [
            "The trap in active-active:",
            "the spare isn’t visible. If all three get busier and busier, it’s used up one day, and nobody has noticed (general). So keep asking: would it be enough without one?",
          ],
          [
            "Waiting is right where only one may do the job,",
            "such as a database with a single place for all writes (Amazon Builders’ Library). That’s chapter 2.",
          ],
          [
            "Safe costs money.",
            "Copies that all work, with room to spare in each, are the most resilient design, and cost more to run (Azure docs).",
          ],
        ),
      ],
      example: [code("text", "The two kinds, side by side", exampleCode.playOrWait)],
    },
  ),

  "how-ready": step(
    "How ready is the spare?",
    "Shop 3 is the spare, and Shop 1 stops three times (“stopped ✗”). The first time, Shop 3 is off (“switched off”). It has to start, and learn all the prices (“start, read prices…”). Kai waits for ages (“waiting, waiting…”). The second time, it’s on, but it doesn’t know anything yet (“on, but no prices”). It’s quicker, but not quick (“waiting…”). The third time, it has read everything already (“on, prices ready ✓”), and Kai gets an answer at once (“ordered ✓”).",
    {
      body: [
        p(
          "One child is the spare, but still in bed at home. You ring! Then they have to get up, get dressed and come on their bike. That takes ages. Another one’s here already, but in slippers. And the third one has football boots on, and is hopping up and down: “Can I? Can I? Can I?”",
        ),
      ],
      example: [
        p(
          "At the fire station, the boots stand inside the trousers. Jump in, pull up, and off they go!",
        ),
      ],
    },
    {
      body: [
        leadInList(
          ["Cold, warm and hot:", "switched off, half ready, and completely ready (general)."],
          [
            "Here, the first answer took",
            "424 ms from switched off, 272 ms from half ready, and 7 ms from ready (tried out). Most of it was reading 300,000 prices. A real server has to boot as well, so cold can mean minutes (general).",
          ],
          [
            "You pay for waiting less.",
            "On Azure, a warm spare gives the shortest recovery of the designs that wait, and costs the most of them. A cold one is cheaper, and takes longer (Azure docs).",
          ],
          [
            "Ask what people mean.",
            "On Azure, a warm spare is running, but small, and has to grow first (Azure docs). In PostgreSQL, a warm standby has all the data, and is only moments away from taking over (PostgreSQL docs).",
          ],
          [
            "Cold needs luck, too.",
            "It has to start on the very day when everything’s going wrong, and when others may want new servers as well (general).",
          ],
        ),
      ],
      example: [code("text", "Read the prices before opening", exampleCode.howReady)],
    },
  ),

  // ----- Chapter 2: Two notebooks -----
  "copy-the-orders": step(
    "Copy the orders",
    "Shop 1 stops (“stopped ✗”), and it doesn’t matter. The shops don’t remember anything themselves (“I’ll ask the Orders DB”). But what if the Orders DB stops? Nobody else knows the orders! So it gets a partner (“I write it down, too”). Kai orders. The Orders DB writes it down (“order 7 ✓”), and tells the copy right away (“order 7, too ✓”). Now it’s in two places (“ordered ✓”).",
    {
      body: [
        p(
          "Two children write down the goals. “Goal!” The first one writes it in their book. The second one looks over, and writes it in theirs. Then the first book falls into a puddle. Oh no! But it’s all right. There’s still the other one.",
        ),
      ],
      example: [
        p(
          "You take a photo of the shopping list. If the paper gets lost, you still know that you need milk.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A shop that remembers nothing is easy to replace.",
            "Keep state out of the servers, because any of them may fail or be replaced at any time (Azure docs). See Session and Cookie Authentication for logins.",
          ],
          [
            "A database is hard to replace,",
            "because every change has to reach the copy. Usually, there’s one place for all the writing, the primary, and the replicas follow it (Amazon Builders’ Library).",
          ],
          [
            "How PostgreSQL does it:",
            "the primary writes a log of all its changes. The copy receives that log, and applies it all the time (PostgreSQL docs).",
          ],
          [
            "The copy can help out.",
            "It can answer reading questions, but it’s a little behind, typically by less than a second (PostgreSQL docs). So don’t ask it for the order that you’ve only just saved.",
          ],
          [
            "More than one place for writing",
            "is possible, but then somebody has to sort out changes that don’t fit together (general). Replication will show how.",
          ],
          [
            "A cache can lose its data,",
            "because you can fetch it again: see Distributed Caching. An order can’t be fetched again.",
          ],
        ),
      ],
      example: [code("text", "A PostgreSQL copy that follows", exampleCode.copyTheOrders)],
    },
  ),

  "yes-or-wait": step(
    "Say yes now, or wait?",
    "Kai orders, and the Orders DB answers at once (“yes! I’ll pass it on”). Kai’s happy (“ordered ✓”). Then the Orders DB stops, before it has passed anything on (“stopped ✗”). The copy has never heard of it (“order 8? What’s that? ✗”). And Kai waits for a kettle that nobody knows about (“where’s my kettle? ✗”). So next time, the Orders DB waits (“wait for the copy…”). Only when the copy has it, too (“I’ve got it ✓”), does Kai get a yes (“ordered, a bit later ✓”).",
    {
      body: [
        p(
          "“Goal!” The first child writes it down, and shouts: “Done!” But then the book falls into the puddle, and the other child hasn’t written it yet. Who scored? Nobody knows! So they make a rule: we shout “Done!” when it’s in both books. That takes a bit longer, but it’s really true.",
        ),
      ],
      example: [
        p(
          "Granny says on the phone: “Say it back to me!” Only then do you know that she’s got the right day.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Yes at once is asynchronous.",
            "It’s PostgreSQL’s default. If the primary crashes, orders that it had already confirmed can be gone. The longer the copy’s delay, the more of them (PostgreSQL docs).",
          ],
          [
            "Waiting is synchronous.",
            "Each save waits until it’s on both disks. An order is lost only if both crash at the same time (PostgreSQL docs).",
          ],
          [
            "Each yes costs a trip there and back.",
            "With a copy 100 ms away, a yes took 125 ms instead of 2. But no confirmed order was lost, instead of 3 or 4 of 64 (simulated).",
          ],
          [
            "And if only the copy stops?",
            "Then nobody got a yes any more: 0 of 20 orders. PostgreSQL also warns that saves may never finish then (PostgreSQL docs). With two copies, and waiting for either one, all 20 worked (simulated).",
          ],
          [
            "You can choose each time.",
            "An order waits. A chat message needn’t (PostgreSQL docs).",
          ],
        ),
      ],
      example: [code("text", "Wait for a copy, or don’t", exampleCode.yesOrWait)],
    },
  ),

  "changing-over": step(
    "Changing over",
    "The Orders DB stops (“stopped ✗”), and the copy takes over (“now I’m in charge ✓”). Everything’s fine! Or is it? Nobody has told the shops (“Orders DB? Hello? ✗”), and Kai can’t buy anything (“can’t buy ✗”). So Shop 3 learns to ask both (“who’s in charge?”). The copy answers, and saves the order (“ordered ✓”). Later, the Orders DB wakes up. It doesn’t take its old place back (“now I’m the copy”).",
    {
      body: [
        p(
          "The child with the book has to go home. “Now I’m the one who writes!” says the other. But the children on the field don’t know that. They still shout to the empty bench: “Goal! Hello? Did you write that down?” Somebody has to tell them who’s got the book now.",
        ),
      ],
      example: [
        p(
          "Your friend has moved house. The new house is lovely, but if you don’t know the address, you’ll ring at the wrong door.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A failover is three jobs:",
            "somebody notices, the copy takes charge, and everybody learns where to write. The third one is easy to forget (general).",
          ],
          [
            "Taking charge is called promotion.",
            "In PostgreSQL, pg_ctl promote or pg_promote() does it (PostgreSQL docs).",
          ],
          [
            "Do it without people.",
            "Automate the failover of a database (Azure docs). But two that both think they’re in charge are worse than none: see “Two captains” in Fault Tolerance.",
          ],
          [
            "How do the shops find out?",
            "Amazon’s database service points the same DNS name to the new primary (Amazon Builders’ Library). DNS answers are kept for a while, so keep that time short (general). Or the shops know both addresses, and ask.",
          ],
          [
            "What it did here:",
            "the copy took charge a second after the stop. With one fixed address, 17 of 66 orders worked. With both, 49 did (simulated).",
          ],
          [
            "There’s still a gap.",
            "Orders in that second have to be sent again. Give them an order number, so that none counts twice (general): see Idempotency.",
          ],
        ),
      ],
      example: [code("text", "Try both databases", exampleCode.changingOver)],
    },
  ),

  // ----- Chapter 3: Spares you can trust -----
  "not-one-bus": step(
    "Not on the same bus",
    "Three shops, two databases, and all of them in the same building. Then the lights go out there (“no power ✗”). Five parts, and none is left (“nobody’s there ✗”). So they move to three towns (“in the north”, “in the south”, “in the east”). The lights go out in the north again (“no power ✗”). This time, there’s enough left (“now I’m in charge ✓”), and Kai gets the kettle (“ordered ✓”). Only the Front door is thinking (“and who’s my spare?”).",
    {
      body: [
        p(
          "The whole team goes to the match on one bus, with the substitutes and both books. The bus breaks down. And now nobody’s on the field! Next time, they come in three cars. If one breaks down, there are still enough children to play.",
        ),
      ],
      example: [p("A spare key is a good idea. But not on the same key ring!")],
    },
    {
      body: [
        leadInList(
          [
            "Copies only help if they don’t fail together.",
            "Fault Tolerance shows the causes that stop several at once. Here, it’s about where you put them.",
          ],
          [
            "Availability zones",
            "are made for that. They don’t share power, and they’re far enough apart for one storm, but near enough for fast lines (Amazon Builders’ Library).",
          ],
          [
            "Further away is safer, and slower.",
            "A copy in another part of the country survives more, but each trip takes longer (Azure docs). If a yes waits for the copy, you feel it: see step 5.",
          ],
          [
            "Count again:",
            "if a whole place goes, is the rest enough? That’s step 1, with places instead of shops.",
          ],
          [
            "Don’t change them all on the same day.",
            "Amazon updates two zones on different days, so that a bad update stays in one (Amazon Builders’ Library).",
          ],
          [
            "The Front door needs a spare, too.",
            "Amazon used to have two load balancers in a pair, and DNS moved everybody to the second one if the first failed (Amazon Builders’ Library).",
          ],
          [
            "Look at where they really are.",
            "Two copies may have ended up on the same machine (general).",
          ],
        ),
      ],
      example: [code("text", "What’s in one place only?", exampleCode.notOneBus)],
    },
  ),

  "let-everyone-play": step(
    "Let everyone play",
    "The copy has waited for a year, and nobody has looked at it (“waiting for a year…”). The Orders DB stops (“stopped ✗”). The copy wants to take over, but it can’t (“old password ✗”). Kai can’t buy anything (“can’t buy ✗”). So there’s a new rule: they swap on the first Tuesday of each month, on purpose (“your turn today!”, “in charge ✓”). Kai buys a kettle, and doesn’t notice (“ordered ✓”). And when the Orders DB really stops one day (“stopped ✗”), nobody gets a fright (“I did that on Tuesday ✓”).",
    {
      body: [
        p(
          "One child sits on the bench all summer. Then, at last: “It’s your turn!” But the boots don’t fit any more, because feet grow. Ouch! So now everybody plays a bit in each match. And if the boots are too small, you notice in time.",
        ),
      ],
      example: [
        p("The spare tyre in the car. When did anybody last look at it? Oh dear, it’s flat."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A spare that nobody uses gets old:",
            "passwords, settings and versions change, and the disk becomes too small (general).",
          ],
          [
            "Copies that all work are checked all day long,",
            "by the people who use them (general).",
          ],
          [
            "For the others, there’s the switchover:",
            "a change-over on purpose, in a quiet hour. First wait until the copy has everything, and then swap. So nothing gets lost (general).",
          ],
          [
            "Leave them swapped",
            "until the next time. Then both have shown that they can do it (general).",
          ],
          [
            "When the spare’s in use, you don’t have one.",
            "Repair the other one soon, and let an alarm remind you (general).",
          ],
          [
            "Breaking something on purpose",
            "goes one step further: see the lifeboat drill in Fault Tolerance.",
          ],
        ),
      ],
      example: [code("text", "The plan for Tuesday", exampleCode.letEveryonePlay)],
    },
  ),

  // ----- Scenario: the copied mistake -----
  "the-copy-too": step(
    "The copy does it, too",
    "Somebody wants to delete one test order, and types the wrong thing (“delete all orders ✗”). The copy is quick, and does what it’s told (“deleted, too ✗”). There are two notebooks, and both are empty. Shop 2 looks for Kai’s order (“no orders at all ✗”), and Kai gets a fright (“where’s my order? ✗”).",
    {
      body: [
        p(
          "One child rubs out the whole page by mistake. The other one looks over, and rubs out theirs, too. “But I always do the same as you!”",
        ),
      ],
      example: [p("You delete a photo on the phone. Then it’s gone on the tablet, too.")],
    },
    {
      body: [
        leadInList(
          [
            "A copy helps when a machine is lost. It doesn’t help when somebody makes a mistake,",
            "because a wrong change is a change as well (general).",
          ],
          ["The better the copy follows, the less time you have", "to stop it."],
          [
            "It has happened:",
            "in 2017, somebody at GitLab emptied the folder of the wrong database, the primary. The copy had been emptied just before, to set it up again (GitLab).",
          ],
          [
            "Make it hard to do by accident,",
            "with a lock against deleting. But locks don’t replace backups (Azure docs).",
          ],
        ),
      ],
      example: [code("text", "The same change, twice", exampleCode.theCopyToo)],
    },
  ),

  "yesterdays-notebook": step(
    "Yesterday’s notebook",
    "Luckily, there’s a third notebook in a drawer (“last night’s backup”). It doesn’t know about today yet. But all of today’s changes are on a list, and they’re done again, one by one, up to just before the mistake (“+ today, until 14:59 ✓”). Then the copy gets everything, too (“order 7, too ✓”), and Kai can breathe again (“there it is ✓”).",
    {
      body: [
        p(
          "Every evening, the teacher takes a photo of the page, and puts it in a drawer. Nobody can rub it out there. So the children copy it from the photo, and add today’s goals.",
        ),
      ],
      example: [p("A saved game. You go back to the last good place, and play from there.")],
    },
    {
      body: [
        leadInList(
          [
            "A backup is from earlier, and lies somewhere else,",
            "where the same mistake can’t reach it (general).",
          ],
          [
            "Backup plus the list of changes",
            "lets you stop at any moment, such as a second before the mistake: that’s point-in-time recovery (general).",
          ],
          [
            "It takes longer than a change-over,",
            "so you need both. PostgreSQL’s documentation calls it a solution for disasters, not for high availability (PostgreSQL docs). At GitLab, copying the data back took around 18 hours (GitLab).",
          ],
          [
            "Try it out before you need it.",
            "GitLab’s daily backups weren’t there at all. They’d failed, and the warning mails had been rejected (GitLab).",
          ],
        ),
      ],
      example: [code("text", "A backup, and today’s changes", exampleCode.yesterdaysNotebook)],
    },
  ),

  // ----- Scenario: the notebook that stopped -----
  "weeks-behind": step(
    "Three weeks behind",
    "The line between the two breaks (“no news from there…”). The Orders DB goes on as always (“order 7, 8, 9… ✓”), and Kai can buy things (“ordered ✓”). So nobody notices. Three weeks later, the Orders DB stops (“stopped ✗”). The copy takes charge, but its last page is old (“three weeks old ✗”). Kai’s order isn’t in there (“my order’s gone? ✗”).",
    {
      body: [
        p(
          "The second child has fallen asleep on the bench. Nobody notices, because the first one’s still writing. Then you need the second book, and the last goal in it is from ages ago!",
        ),
      ],
      example: [
        p(
          "A tear-off calendar that still says March. It hangs there nicely, but nobody has torn off a page.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "If a yes doesn’t wait for the copy, everything goes on without it.",
            "So nothing hurts, and nobody looks (general).",
          ],
          [
            "Running isn’t the same as following.",
            "The copy still answers, only with old orders (general).",
          ],
          [
            "It happened at GitLab:",
            "there was too much work, the copy fell behind, and the changes that it still needed had been removed already (GitLab).",
          ],
          ["After that, it can’t just catch up.", "It needs a complete new copy (GitLab)."],
        ),
      ],
      example: [code("text", "Nobody looked", exampleCode.weeksBehind)],
    },
  ),

  "how-far-behind": step(
    "How far behind?",
    "Now somebody compares the two, every minute (“I’m at order 9”, “I’m at order 7”). That doesn’t match, so there’s an alarm (“2 behind: call Mia!”). Mia mends the line, and the copy catches up (“at order 9, too ✓”). When the Orders DB stops, that’s no trouble (“stopped ✗”), and Kai’s order is there (“there it is ✓”).",
    {
      body: [
        p(
          "Now and then, somebody asks: “How many goals have you got?” “Nine!” “And you?” “Seven!” Aha! Then they look what’s missing, and write it down quickly.",
        ),
      ],
      example: [
        p(
          "Two clocks in the kitchen. You look at both now and then, so you notice when one has stopped.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Measure the distance.",
            "In PostgreSQL, compare where the primary is in its log with what the copy has received (PostgreSQL docs). The view pg_stat_replication has a row for each copy that’s connected.",
          ],
          ["No row is an alarm, too:", "then nobody’s following (general)."],
          [
            "Test the alarm as well.",
            "GitLab’s warning mails about the backups never arrived (GitLab).",
          ],
          [
            "Is the copy far behind? Then don’t let it take charge by itself.",
            "A person should decide what’s worse: waiting, or losing orders (general).",
          ],
        ),
      ],
      example: [code("text", "How far is each copy?", exampleCode.howFarBehind)],
    },
  ),
};
