import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Disaster Recovery module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/disaster-recovery.md (approved 2026-12-27).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: What can be lost -----
  "whole-castle": step(
    "The whole castle is gone",
    "A machine at the Main site breaks (“one machine broke…”). A spare takes over (“the spare took over ✓”), and Kai doesn’t notice a thing. But then water comes into the building (“under water ✗”). The Orders DB stood right there (“gone, too ✗”), and so did all the spares. The Front door can’t reach anybody (“shop not found ✗”). What’s left? In another town, there’s a copy (“last night’s copy ✓”), and a dry room with nothing in it (“empty, but dry”). How does that become a shop again?",
    {
      body: [
        p(
          "Oops, a tower’s fallen off the castle! Never mind, there are more blocks. Up it goes again. But then somebody tips over the paddling pool. Splash! The whole room’s under water. The castle’s gone, and so are all the spare blocks. What have you still got? A photo at Grandma’s house, and the building instructions.",
        ),
      ],
      example: [
        p(
          "A button’s come off your coat. That’s a pity. But it isn’t the same as the whole coat being gone.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A failure or a disaster?",
            "If one machine breaks, a spare takes over. A disaster takes the whole place, together with its spares (general). See Redundancy.",
          ],
          [
            "It needn’t be a flood.",
            "Large technical failures, attacks and mistakes count, too (AWS docs). In 2017, somebody at GitLab wanted to empty a folder on the second database server, but did it on the main one. After a second or two, about 300 GB were gone (GitLab).",
          ],
          [
            "A backup of the data is only one part.",
            "Programs, settings and the way that machines are set up have to come back, too (AWS docs). And so do passwords, and people who know how (general).",
          ],
          [
            "What can you make again?",
            "Programs are in the source code store, and machines can be bought. But an order exists only once, so it’s the first thing to protect (general).",
          ],
          [
            "Without any backup,",
            "a shop that sold for 5.7 seconds lost all 285 orders (tried out).",
          ],
        ),
      ],
      example: [code("text", "What can’t be made again?", exampleCode.wholeCastle)],
    },
  ),

  "how-much-lost": step(
    "How much may you lose?",
    "Every night, a copy of all orders goes to the Backup store (“copy from midnight”). At five in the afternoon, Kai orders a lamp (“Kai’s lamp: saved ✓”). At six, the Main site is gone (“gone ✗”). The copy’s still there, but it’s from midnight, so 18 hours are missing (“18 hours missing”). Nobody knows about the lamp any more (“what lamp? ✗”). So Mia decides how much may be lost next time (“5 minutes, no more”), and that’s how often it’s copied now (“copy every 5 min ✓”). When it happens again, Kai’s lamp is in the copy (“lamp: on its way ✓”).",
    {
      body: [
        p(
          "Every evening, you take a photo of the castle. Today, you’ve built a dragon’s tower. And then, splash! You look at the photo. It’s from yesterday, and there’s no dragon’s tower on it. If you’d taken a photo every time you finished a tower, only the last one would be missing. So ask first: how much am I ready to build again?",
        ),
      ],
      example: [
        p("You’re painting on a tablet, and the battery dies. When did you last tap on “Save”?"),
      ],
    },
    {
      body: [
        leadInList(
          [
            "RPO, the recovery point objective,",
            "says how much time may lie between the last copy and the disaster. So it’s the most that you may lose, in minutes (AWS docs).",
          ],
          [
            "It’s a goal, and not a measurement.",
            "The organization sets it (AWS docs), because it knows what an hour of orders is worth.",
          ],
          [
            "How often you copy decides",
            "(AWS docs). 50 orders a second, and then everything’s gone. With a copy every 2.5 seconds, 39 and 38 orders were lost. With one every half second, it was 7 and 5. If each order was sent on at once, none was (tried out).",
          ],
          [
            "Add the time for copying.",
            "A copy only counts when it’s arrived. If it starts every hour and takes ten minutes, you can lose 70 minutes (worked out).",
          ],
          [
            "Not everything needs the same goal.",
            "Orders: a few minutes. Product photos: a day will do (general).",
          ],
        ),
      ],
      example: [code("text", "The most you can lose, in minutes", exampleCode.howMuchLost)],
    },
  ),

  "how-long": step(
    "How long may it take?",
    "The Main site is gone (“gone ✗”), but the copy is fine. So everything’s all right? Kai can’t buy anything (“closed. How long?”). First somebody has to notice, and decide (“30 min: what now?”). Then all the data has to be fetched (“2 h: fetching it all”). Then the shop is built up again (“1 h: building it up”), and somebody checks it (“30 min: checking it”). Now it’s open (“back at work after 4 h ✓”), and Kai buys the lamp (“ordered ✓”).",
    {
      body: [
        p(
          "The photo’s still there. Hooray! But you can’t play in a photo. You’ve got to find blocks, carry them up the stairs, build, and see if the gate opens. “How long will it take?” ask the knights. They want to go to bed! So agree on it before anything happens: by dinner time, the castle’s up again.",
        ),
      ],
      example: [
        p(
          "Your ice cream’s fallen into the sand. There’s more at the kiosk, but you’ve still got to walk there and stand in line.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "RTO, the recovery time objective,",
            "says how long it may take, at most, from the moment it stops until it works again (AWS docs).",
          ],
          [
            "The clock’s running before anybody does anything.",
            "Noticing and deciding count, too (general). See Health Checks.",
          ],
          [
            "Checking can take longer than fetching.",
            "For a million orders (55 MB), copying the file took 21 and 23 ms. The database’s check took 171 and 167 ms (tried out).",
          ],
          [
            "Large data takes its time.",
            "2 TB over a line with 1 Gbit/s take at least 4.4 hours. Then a goal of 4 hours can’t be met, however good the plan is (worked out).",
          ],
          [
            "It’s happened.",
            "After its outage, GitLab needed about 18 hours only to copy the data back, because it was on slow disks (GitLab).",
          ],
          [
            "RPO and RTO are two different questions.",
            "You can lose nothing and still be closed for a day (general).",
          ],
        ),
      ],
      example: [code("text", "Fetching 2 TB, and everything around it", exampleCode.howLong)],
    },
  ),

  // ----- Chapter 2: Backups you can trust -----
  "somewhere-else": step(
    "Keep one somewhere else",
    "There’s a copy, but it’s in the same building (“backup: in the cellar”). Then the water comes (“under water ✗”). The Orders DB is gone (“gone, too ✗”), and so is the copy (“backup: wet, too ✗”). Kai’s order can’t be found anywhere (“what lamp? ✗”). From now on, each copy goes to the Backup store in another town (“far away and dry ✓”). When the water comes back, the Second site gets everything from there (“all orders are here ✓”), and Kai gets the lamp (“lamp: on its way ✓”).",
    {
      body: [
        p(
          "You took a photo of the castle. Clever! And where did you put it? In the castle, under the king’s bed. Splash! Now the photo’s gone as well. So give one to Grandma. Grandma lives far away, and nobody’s paddling pool reaches that far.",
        ),
      ],
      example: [
        p("The tin opener is inside the tin. It’s very safe there, and no use to anybody."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The 3-2-1 rule:",
            "three copies of the data, on two kinds of storage, and one of them somewhere else. The original counts as one (general).",
          ],
          [
            "“Somewhere else” isn’t only a place.",
            "Use another account, too. That helps if somebody gets into the shop’s own one (AWS docs). See the scenario “The locked files”.",
          ],
          [
            "Don’t just copy the database’s file.",
            "We copied it 20 times while orders were changing, and all 20 copies were damaged. The database’s own backup worked 20 times out of 20 (tried out). SQLite explains why: such a copy can be partly old and partly new (SQLite docs).",
          ],
          [
            "Lock the contents.",
            "A backup holds every customer’s address. So encrypt it (CISA), and keep the password for it somewhere else, too. If that’s lost, so is the backup (general).",
          ],
          [
            "The same region isn’t far away.",
            "Two buildings in one town can have the same flood and the same power cut (general).",
          ],
        ),
      ],
      example: [code("text", "Three copies, two kinds, one far away", exampleCode.somewhereElse)],
    },
  ),

  "try-rebuild": step(
    "Try to rebuild it",
    "Every night, the Backup store says the same thing (“backup done ✓”). Everybody’s pleased, and nobody looks. Then the Orders DB is gone (“gone ✗”), and the copy is opened for the first time (“0 orders inside ✗”). Kai’s order is lost (“what lamp? ✗”). After that, Mia does it differently. Every week, the Second site builds a shop from the newest copy (“trying it out…”), counts the orders (“9,214 orders ✓”), and looks at how old the newest one is (“newest: 5 min old ✓”). Next time, it’s just one more try, and Kai’s order is there (“lamp: on its way ✓”).",
    {
      body: [
        p(
          "Click! Every evening, the camera says: “Photo taken!” Then the castle’s gone, and you get out the photos. All black! The lens cap was on, all the time. And nobody ever looked. So every Sunday, build a tiny castle from the newest photo. If that works, it’s a good photo.",
        ),
      ],
      example: [
        p(
          "Before you go on the boat, you put on the life jacket once. In the water, it’s too late to find out that the strap’s missing.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          ["Nobody wants backups. What people want is a restore", "(SRE book)."],
          [
            "“Done” only means that a program has finished.",
            "It says nothing about what’s in the file (general).",
          ],
          [
            "Which check finds a bad backup?",
            "We made five: empty, cut in half, damaged inside, nine days old, and without any orders. “There’s a file” found none of them. “It isn’t empty” found one. The database’s own check found two, and called the empty file “ok”. Restoring it, counting, and looking at the newest order found all five (tried out).",
          ],
          [
            "It’s happened.",
            "GitLab’s nightly backup used the wrong version of a program and stopped with an error. The storage was empty. The warnings had been sent by email, and were rejected (GitLab).",
          ],
          [
            "Let a machine do it,",
            "all the time, and raise the alarm if it doesn’t report a success. You only know that you can restore something if you really do it (SRE book).",
          ],
          [
            "You get a real number, too:",
            "how long a restore takes. Compare it with your RTO (general).",
          ],
        ),
      ],
      example: [code("text", "Three questions for every restored copy", exampleCode.tryRebuild)],
    },
  ),

  // ----- Chapter 3: Getting going again -----
  "four-ways": step(
    "Four ways to be ready",
    "How ready should the Second site be? There are four ways, and each one is faster than the one before it. With only a copy in the Backup store, it takes hours (“only a copy: hours”). If the data’s already there, it takes about half an hour (“data ready: 30 minutes”). If a small shop is always running there, it takes minutes (“small, but on: minutes”). And if both shops are always open, it hardly takes any time (“both open: seconds”). But that costs nearly twice as much (“paying for two shops”). Mia chooses the third way. Then the Main site is gone (“gone ✗”), the Front door sends everybody to the Second site (“now to the second site”), and Kai only waits for a few minutes (“ordered ✓”).",
    {
      body: [
        p(
          "The knights need a second castle. One: Grandma has a photo, and the blocks are still in the shop. Two: Grandma has a box with all the blocks. Three: Grandma has a small castle that’s already standing. Four: Grandma has one just as big as yours, and you play in both. With number four, the knights just walk across. But you need twice as many blocks!",
        ),
      ],
      example: [
        p(
          "A garden party, and it might rain. Do you know the phone number of a hall, or are the tables already set in there?",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Backup and restore:",
            "only the data is somewhere else. Everything else is built up after the disaster. It costs the least (AWS docs), and takes hours (general).",
          ],
          [
            "Pilot light:",
            "the data’s already there and up to date, but the shop is switched off. So it can’t answer anybody until it’s switched on (AWS docs). That takes tens of minutes (general).",
          ],
          [
            "Warm standby:",
            "a small shop is always running. It can answer at once, but not everybody, so it has to get bigger (AWS docs). That takes minutes (general).",
          ],
          [
            "Multi-site active/active:",
            "both serve customers all the time. There’s hardly any wait, but it’s the most expensive and the most complicated (AWS docs).",
          ],
          [
            "The same order in a small test,",
            "with a million orders: the first new order came after 377 and 361 ms with only a backup, after 179 and 182 ms with the data ready, and after 37 and 33 ms with a shop that was running (tried out). Real shops need longer, because machines, networks and people are involved.",
          ],
          [
            "Even the fourth way needs backups,",
            "because deleted or damaged data is deleted or damaged at both sites (AWS docs).",
          ],
        ),
      ],
      example: [code("text", "The cheapest way that’s fast enough", exampleCode.fourWays)],
    },
  ),

  "plan-and-practice": step(
    "A plan, and practice",
    "In the middle of the night, the Main site is gone (“gone ✗”). The Second site is ready (“I’m ready…”), but nobody knows who may send the customers there (“who may switch over?”). And where are the instructions? (“the plan was in here ✗”). Kai waits (“still closed…”). The next day, Mia writes a new plan, and puts a copy somewhere else (“the plan’s here, too ✓”). On a quiet Tuesday, everybody practises (“practice: 3 steps wrong”), and once more (“practice: 40 minutes ✓”). Then it happens again. This time, it’s clear who decides (“Mia says: switch! ✓”), and Kai can buy the lamp (“ordered ✓”).",
    {
      body: [
        p(
          "Splash! Everybody shouts. You run for a towel. Your sister runs for a towel, too. And nobody rings Grandma! So now there’s a list on the kitchen door. One: towels, that’s you. Two: ring Grandma, that’s your sister. Three: carry blocks, that’s Dad. And on Sundays, you all play “Splash!”, but without any water.",
        ),
      ],
      example: [
        p("Before a play, everybody rehearses. On the big night, you know where to stand."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A runbook has all the steps in order,",
            "so exact that somebody else can do it, tired, at three in the morning (general).",
          ],
          [
            "Write down who decides.",
            "Switching over costs some time and some data, even if it was a false alarm. So often a person decides, and a machine does all the steps, like at the push of a button (AWS docs).",
          ],
          [
            "What comes first?",
            "The shop needs a login and data, and both need a network. Start in that order, and leave the nice extras for later (general).",
          ],
          [
            "The plan mustn’t be lost, too.",
            "Keep a copy on paper and one that works offline (CISA). That goes for passwords and phone numbers as well (general).",
          ],
          [
            "Practice pays off.",
            "In 2011, Gmail lost a lot of mail, and got it back from tape. The team could say beforehand how long it would take, and was only a few hours out, because they’d practised it many times (SRE book).",
          ],
          [
            "After each practice, repair the plan.",
            "Things change: last year’s server names are no help today (general).",
          ],
        ),
      ],
      example: [code("text", "What has to start first?", exampleCode.planAndPractice)],
    },
  ),

  "way-home": step(
    "The way back home",
    "This time, it was only the power, and the Second site has been selling since yesterday (“selling since yesterday”). Now the lights are on again (“power’s back!”). Straight home, then? No! The Orders DB only knows the old orders (“I stop at order 300”). And order 301 exists twice, once from just before the power cut and once from the Second site (“two orders are 301 ✗”). So Mia gives each site a letter (“mine start with B ✓”). First, all the new orders are carried home (“carrying them home…”), until nothing’s missing (“all orders are here ✓”). Only then does the Front door switch back (“to the main site again”), and Kai’s lamp isn’t lost on the way (“lamp: on its way ✓”).",
    {
      body: [
        p(
          "The room’s dry again. Let’s go home! But wait: at Grandma’s, you’ve built a new dragon’s tower. If you just run home and go on playing, it isn’t there. So first, take a photo at Grandma’s. Then build the dragon’s tower at home. And when nothing’s missing any more, Grandma puts the blocks away.",
        ),
      ],
      example: [
        p(
          "At the end of the holiday, you pack what you brought with you, and also the shells that you found there.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Going back is called failback.",
            "It’s a move of its own, and needs a plan of its own (general).",
          ],
          [
            "The direction has turned round.",
            "During the disaster, the Second site has the truth, and the Main site has to catch up. Whoever copies the wrong way round deletes the new orders (general).",
          ],
          [
            "The same number twice:",
            "20 orders hadn’t reached the second site yet, and both sites went on counting. 20 numbers were used twice, and only 280 of 300 orders got home. With a letter for each site, all 300 did (tried out).",
          ],
          [
            "GitLab made a gap instead.",
            "Before opening again, it moved all counters up by 100,000, so that no number could come twice (GitLab).",
          ],
          [
            "Only one site may sell.",
            "Make sure that the old one doesn’t wake up and take orders, too (general). See Redundancy.",
          ],
          [
            "There’s no hurry now.",
            "Choose a quiet hour, and practise this way as well (general).",
          ],
        ),
      ],
      example: [code("text", "The same number twice, and with a letter", exampleCode.wayHome)],
    },
  ),

  // ----- Scenario: the locked files -----
  "every-copy": step(
    "Every copy within reach",
    "A stranger has got into the Main site (“a stranger’s in here ✗”), and locks up all the orders (“locked. Pay up! ✗”). There are copies, luckily. But the Main site may delete them, so the stranger can as well (“all copies deleted ✗”). Kai can’t buy anything (“shop’s closed ✗”). At least Mia pulls out the plug to all the others at once, so that it doesn’t spread (“cut off from the rest”).",
    {
      body: [
        p(
          "A cheeky raven has put your castle into a big box, and is sitting on the lid. “Bring me all your sweets, or you won’t get it back!” And the photo? It was hanging next to the castle, so the raven’s got that, too. A photo that the raven can reach doesn’t help you at all.",
        ),
      ],
      example: [p("You hide your sweets from your brother, and then you tell him where they are.")],
    },
    {
      body: [
        leadInList(
          ["Ransomware", "makes files unreadable, and then somebody demands money (CISA)."],
          [
            "It looks for the backups, too,",
            "and tries to delete them or lock them up (CISA). So whatever the shop’s own account may delete isn’t safe (general).",
          ],
          [
            "First cut the affected machines off from the network,",
            "so that it doesn’t spread (CISA).",
          ],
          ["Paying is no guarantee", "that you’ll get your data back (general)."],
          [
            "Report it and get help.",
            "If data was taken, there may also be laws about whom you have to tell (CISA).",
          ],
        ),
      ],
      example: [code("text", "If the shop may delete its copies", exampleCode.everyCopy)],
    },
  ),

  "locked-copy": step(
    "One copy that nobody can change",
    "The same thing again. But now, the Main site can only add new copies (“adding: yes. Delete: no”). The orders are locked up (“locked. Pay up! ✗”). The stranger tries to delete the copies, and can’t (“not for 30 days ✓”). Mia doesn’t pay. At the Second site, everything’s built new, from a copy that’s older than the break-in (“clean and new ✓”). All the passwords are changed (“new passwords ✓”). Then Kai gets the lamp (“ordered ✓”).",
    {
      body: [
        p(
          "This time, the photo’s behind thick glass at Grandma’s. Everybody may put in a new one, but nobody can take one out. Not even you! “Bring me your sweets!” says the raven. “No, thank you,” you say, and start building. The raven sits on its box, and is rather bored.",
        ),
      ],
      example: [
        p(
          "A tattoo on Grandpa’s arm. You can put another one next to it, but you can’t rub it out.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Immutable",
            "means that the storage refuses to change or delete a copy until its time is up, no matter who asks (general). Some clouds offer that. But set it up carefully, because a mistake in it can get expensive (CISA).",
          ],
          ["Offline works, too:", "what isn’t connected can’t be reached (CISA)."],
          [
            "Which copy is clean?",
            "The stranger may have been there for weeks before anybody noticed. So look for what they left behind before you use a copy (CISA), and take one from before it began.",
          ],
          [
            "Build the machines new from a clean template,",
            "the most important ones first. Change the passwords, close the hole that the stranger came through, and only connect clean machines (CISA).",
          ],
        ),
      ],
      example: [code("text", "Locked for 30 days", exampleCode.lockedCopy)],
    },
  ),

  // ----- Scenario: the mistake nobody noticed -----
  "every-new-copy": step(
    "Every new copy has it, too",
    "A small change to the shop mixes up the prices (“lamp: 4 instead of 40”). Nobody notices. Every night, there’s a new copy (“copy done ✓”), and it’s kept for seven days. Three weeks later, Kai wonders (“a lamp for only 4?!”). Mia opens the copies, one by one (“7 copies, all wrong ✗”). The right prices aren’t in any of them.",
    {
      body: [
        p(
          "Somebody’s put the castle gate in upside down. Every evening, there’s a new photo, and the oldest one goes in the bin. After three weeks, a knight bumps into it. Ouch! “What did the gate look like before?” You look at all seven photos. It’s upside down in every one!",
        ),
      ],
      example: [
        p("The kitchen clock is ten minutes slow. And you set all the other clocks by it."),
      ],
    },
    {
      body: [
        leadInList(
          ["A backup copies mistakes as well,", "because it copies everything (general)."],
          [
            "A spare or a second site is no help here.",
            "It gets the mistake as well, probably before you can stop it (SRE book). See Redundancy.",
          ],
          [
            "Retention",
            "says how long copies are kept. It has to be longer than the time that you need to notice something. After 21 days, seven daily copies are all wrong (worked out).",
          ],
          [
            "Slow damage is the hardest kind.",
            "At Google, some of it was only found after weeks or months. So many of its services keep backups for 30 to 90 days (SRE book).",
          ],
          [
            "It’s happened:",
            "in 2012, a clean-up job at Google Music deleted about 600,000 songs by mistake. It came out a month later, because a user complained (SRE book).",
          ],
          [
            "Going far back needn’t cost much.",
            "Keep 14 daily, 8 weekly and 12 monthly copies: that’s 34 copies, and they go back about a year (worked out).",
          ],
        ),
      ],
      example: [code("text", "Does any copy go back far enough?", exampleCode.everyNewCopy)],
    },
  ),

  "only-broken": step(
    "Take back only what’s broken",
    "Now Mia also keeps some older copies (“4 weeks old: lamp 40 ✓”). Should the whole copy go back? Then all orders since that day would be gone (“5,000 orders gone? ✗”). So the old copy is opened next to it, at the Second site (“just looking…”). Only the prices are taken from it (“40 prices repaired ✓”), and all the orders stay. The lamp costs 40 again (“lamp: 40. That’s fair ✓”).",
    {
      body: [
        p(
          "This time, there’s an older photo as well, and the gate’s the right way up. Do you tear down the whole castle and start again? No! Everything that you’ve built since then would be gone. You just look closely at the gate in the photo, and turn the gate round. Done!",
        ),
      ],
      example: [
        p(
          "Juice on one page of your exercise book. You copy that page from a friend, and not the whole book.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Don’t restore over the top.",
            "Put the old copy next to it, compare, and take only what you need (general).",
          ],
          [
            "Everything or only the prices?",
            "Restoring everything would have lost 5,000 orders. Taking only the prices repaired 40 of 40, and kept all 6,000 orders (tried out).",
          ],
          [
            "Find the cause, too.",
            "As long as it isn’t repaired, everything can go wrong again tomorrow (SRE book).",
          ],
          [
            "Look at what followed from it, too:",
            "bills and emails with the wrong price don’t repair themselves (general).",
          ],
          [
            "Two things make it easier next time:",
            "things are only marked as deleted at first, often for 15 to 60 days. And a job checks every day if the data makes sense (SRE book).",
          ],
        ),
      ],
      example: [code("text", "The old price, and the new rug stays", exampleCode.onlyBroken)],
    },
  ),
};
