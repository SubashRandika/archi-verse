import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Logging module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/logging.md (approved 2026-12-27).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Notes worth reading -----
  "what-happened": step(
    "What happened yesterday?",
    "Yesterday evening, Kai brought a bike back (“bringing it back…”). Today, the shop still wants money for it (“you still have it ✗”). Mia asks the Bike shop, but the program has forgotten all about yesterday (“yesterday? No idea”). Luckily, the Lock service wrote something down, and the Log store has kept it (“18:42: lock 7 jammed”). So the bike was there, and only the lock didn’t close (“so it is back! ✓”). Kai doesn’t have to pay any more (“rental ended ✓”).",
    {
      body: [
        p(
          "The family’s on holiday, and the neighbours are looking after Biscuit, the hamster. Today, Biscuit won’t eat. Is he ill? Ask him! But hamsters don’t talk. Luckily, there’s a notebook next to the cage: “This morning: three nuts, a slice of apple, and half my sandwich.” Aha! Biscuit isn’t ill. He’s just full.",
        ),
      ],
      example: [
        p(
          "Grandpa writes on the calendar when he watered the cactus. Otherwise, it gets water every day.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A log is a list of events, each with a time,",
            "in the order in which they happened (12-factor).",
          ],
          [
            "A program forgets.",
            "What’s in its memory is gone after a restart. It can’t be asked about yesterday (general).",
          ],
          [
            "You can’t stop a program that thousands of people are using,",
            "just to look inside. So it has to tell you by itself (general).",
          ],
          [
            "Logs are for what has already happened:",
            "finding faults, explaining a single case, and noticing attacks (OWASP).",
          ],
          [
            "A log isn’t the truth about your data.",
            "Whether a bike is back belongs in the database. The log says how it came to that (general).",
          ],
          [
            "One of three kinds of clue:",
            "metrics show that something’s wrong, and traces show where (general). See Observability.",
          ],
        ),
      ],
      example: [code("text", "What was written down after 18:41?", exampleCode.whatHappened)],
    },
  ),

  "all-in-it": step(
    "A note with everything in it",
    "A return goes wrong, and the Bike shop writes it down (“didn’t work”). Mia reads that the next morning (“what didn’t? Whose?”). So the notes get names for everything that matters (“rental 42, bike 7”). The Lock service does the same, with the same names (“rental 42, lock 7”). Now the Log store can sort and search (“rental 42: 4 notes ✓”), and Mia sees the whole story (“now I get it ✓”).",
    {
      body: [
        p(
          "In the notebook, it says: “Did it.” Did what? Fed Biscuit? Cleaned the cage? Or did Biscuit do something on the carpet? And who wrote that, and when? A good note says: “Tuesday, 8 o’clock, Mrs Green: Biscuit’s had two nuts.” Then nobody feeds him twice.",
        ),
      ],
      example: [p("On the box in the attic, it says “things”. But which things? And whose?")],
    },
    {
      body: [
        leadInList(
          [
            "A name for the event, and named details,",
            "instead of a sentence. A machine can search, count and sort that (general). It’s called a structured log, and it’s often JSON. Nobody can sneak in a made-up line with a line break, either (OWASP).",
          ],
          [
            "What it saves:",
            "there were 4 notes for each of 1,000 rentals. Searching sentences for “42” found 207 and 186 lines, but only 3 were about rental 42, and the fourth was missed. With rental = 42, it was exactly 4 (tried out).",
          ],
          [
            "What belongs in a line:",
            "the time, how important it is, what happened, and where it comes from. OpenTelemetry has fixed names for these, but doesn’t make you fill them in (OpenTelemetry).",
          ],
          [
            "Write the time in UTC,",
            "such as 2026-10-25T00:30:00Z. When the clocks go back, 2:30 comes twice in one night (general).",
          ],
          [
            "The trace ID, too.",
            "Then the notes of all the parts belong together (OpenTelemetry). See Observability.",
          ],
          ["No passwords, no card numbers", "(OWASP). See Observability."],
        ),
      ],
      example: [code("text", "One line, full of named details", exampleCode.allInIt)],
    },
  ),

  "how-loud": step(
    "How loud?",
    "The Bike shop writes down every little thing (“debug: 12 notes each”). The Log store fills up (“14,010 notes”), and Mia can’t find what’s important (“where’s the error?”). So every note gets a level, and on normal days, only the louder ones are kept (“info and louder ✓”). The Log store has room again (“2,010 notes”). Now something really goes wrong (“error: no answer ✗”), and Mia sees it straight away (“there it is ✓”).",
    {
      body: [
        p(
          "“Biscuit’s asleep.” “Biscuit’s still asleep.” “Biscuit’s turned over.” “BISCUIT’S GONE!” “Biscuit’s cage smells a bit.” Did you see it? The important one was hidden in the middle! So there are colours now. Grey is for “nice to know”, yellow’s for “hm, strange”, and red’s for “come quickly!”",
        ),
      ],
      example: [
        p(
          "A cat has different meows. One means “I’m bored”, and another one means “I’m stuck in the wardrobe”.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The usual levels,",
            "from quiet to loud: trace, debug, info, warn, error and fatal (OpenTelemetry).",
          ],
          [
            "What they mean:",
            "debug is for whoever’s writing the program. Info says what normally happens. Warn means that something’s strange, but it went on. Error means that something failed, and somebody should look at it (general).",
          ],
          [
            "A threshold decides what’s written.",
            "With 1,000 rentals, it was 14,010 lines from debug on, 2,010 from info on, and 10 from warn on. The 10 errors were always there (tried out).",
          ],
          [
            "Make it possible to change the level without a new release.",
            "Then you can turn debug on for ten minutes when you need it (general).",
          ],
          [
            "A customer’s typing mistake isn’t an error of the shop.",
            "If everything’s an error, nobody looks any more (general).",
          ],
          [
            "Numbers behind the names:",
            "in OpenTelemetry, info starts at 9 and error at 17. So different programs can be compared (OpenTelemetry).",
          ],
        ),
      ],
      example: [code("text", "Which notes are kept?", exampleCode.howLoud)],
    },
  ),

  // ----- Chapter 2: Good habits -----
  "one-line": step(
    "One line for the whole job",
    "Kai brings a bike back, and the Bike shop writes a note for each little thing that it does (“20 little notes…”). Lots of others are doing the same right now, so they get all mixed up (“50 returns, all mixed”). Mia has to pick them out one by one (“reading 972 lines…”). From now on, the Bike shop collects everything about one return, and writes it down when it’s finished (“one note at the end ✓”). There’s exactly one for each return (“50 returns, 50 notes ✓”), and Mia only needs one look (“all in one line ✓”).",
    {
      body: [
        p(
          "“Opened the cage.” “Took a nut.” “Biscuit’s sniffing.” “Biscuit’s eating.” “Closed the cage.” That’s five notes for one nut! And in between, somebody else wrote about the goldfish. Better wait until you’ve finished, and then write: “Fed Biscuit: one nut, two minutes, he was happy.”",
        ),
      ],
      example: [
        p(
          "After the holidays, you tell your friend about the whole trip. You don’t ring up after every ice cream.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "One wide line at the end of each job,",
            "with everything that’s known by then: who, what, how long, how it ended. It’s sometimes called a canonical log line (general).",
          ],
          [
            "What it saves:",
            "50 jobs at the same time wrote 20 lines each. The 20 lines of one job were spread over 972 and 942 lines. With one line for each job, there were 50 in all (tried out).",
          ],
          [
            "It answers questions with one search:",
            "all returns over 5 seconds, at lock 7, from app 2.3. No lines have to be put together first (general).",
          ],
          [
            "Collect the details on the way,",
            "in an object that belongs to this one job. In Node, AsyncLocalStorage can hold it (general). See Observability.",
          ],
          ["Write it in finally,", "so that it’s written even if the job fails (general)."],
          [
            "The weak spot:",
            "if the program is killed in the middle, the line is never written. So one short line at the start is useful for long jobs (general).",
          ],
        ),
      ],
      example: [code("text", "One note for each bike", exampleCode.oneLine)],
    },
  ),

  "only-once": step(
    "Write an error down once",
    "Lock 7 doesn’t answer, and the Lock service writes that down (“lock 7: no answer ✗”). It tells the Bike shop, which writes it down as well, twice even (“return failed ✗”). So one jammed lock has become three errors (“3 errors”), and Mia thinks that everything’s broken (“3 things broken?!”). So now, the Lock service only passes it on (“I’ll pass it on”). The Bike shop writes it down once, with the reason (“once, with its cause ✓”). There’s one problem and one error (“1 error ✓”), and Mia knows what to do (“lock 7 needs oil ✓”).",
    {
      body: [
        p(
          "Biscuit’s wheel squeaks. Mrs Green writes: “It squeaks!” She tells Mr Brown, and he writes: “It squeaks!” He tells the twins, and they write: “IT SQUEAKS!” In the evening, the family reads it on the phone: three broken wheels! No, just one. Whoever fetches the oil writes it down.",
        ),
      ],
      example: [
        p(
          "One person rings the fire brigade, and tells them everything. Not all the neighbours one after the other.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Either write it down, or pass it on.",
            "If you do both on every floor, 100 failures become 300 error lines (tried out).",
          ],
          [
            "Write it down where it’s decided what happens next:",
            "where the customer gets an answer, or where it’s tried again (general).",
          ],
          [
            "Add what you know when you pass it on:",
            'new Error("return failed", { cause: error }). So nothing of the first error is lost (general).',
          ],
          [
            "Careful with JSON:",
            "JSON.stringify(error) gives {}. The message, the cause and the stack trace are missing (tried out). So take them out yourself, or let a library such as Pino do it (general).",
          ],
          [
            "The stack trace",
            "shows the way through the program to the spot where it happened. Keep it in the log, and don’t show it to customers (general).",
          ],
          [
            "Errors that nobody catches",
            "should be written down, too. After that, it’s safest to let the program stop and start again (Node docs).",
          ],
        ),
      ],
      example: [code("text", "An error, together with its cause", exampleCode.onlyOnce)],
    },
  ),

  "out-of-the-program": step(
    "Out of the program",
    "The Bike shop keeps its notes in a file of its own (“notes stay with me”). At night, its machine is replaced by a new one, and the file’s gone with the old one (“machine replaced ✗”). Kai’s question comes the next morning, and there’s nothing left (“no notes at all ✗”). So now, the Bike shop just says what it’s doing, and doesn’t care who’s listening (“I just say it ✓”). The Log collector picks up every line (“I’m listening ✓”), and takes it to the Log store (“kept safe ✓”). The next time a machine’s replaced, everything’s still there (“all still here ✓”).",
    {
      body: [
        p(
          "The notebook lies in the cage. That’s handy, isn’t it? Until Biscuit’s hungry. Crunch, crunch, and Tuesday’s gone! So the notebook doesn’t stay in the cage any more. Whoever has something to say says it out loud, and Grandma writes it down in the next room. Biscuit can’t get at it there.",
        ),
      ],
      example: [p("An umbrella in the car is no help when the car’s gone.")],
    },
    {
      body: [
        leadInList(
          [
            "The program only writes to standard output,",
            "usually one event for each line, and straight away. It doesn’t care about files, or where the lines end up (12-factor).",
          ],
          [
            "Whatever runs the program collects the lines,",
            "and takes them to where they’re kept (12-factor). That’s Docker, Kubernetes or a cloud, for example (general).",
          ],
          [
            "While you’re developing,",
            "you simply see the same lines in your terminal (12-factor).",
          ],
          [
            "The last lines are in danger,",
            "and often they’re the important ones. A program wrote 5,000 lines in one go through a buffer, and stopped at once with process.exit(). None of them arrived. When it wrote bit by bit, the last 50 were missing (tried out).",
          ],
          [
            "Let it finish.",
            "With process.exitCode = 1 instead, all 5,000 arrived (tried out). The Node docs recommend that, too (Node docs).",
          ],
          [
            "console.log doesn’t always wait.",
            "Into a file, it does. Into a pipe, it waits on Windows, but not on Linux. So there, process.exit() can cut off the last lines (Node docs).",
          ],
        ),
      ],
      example: [code("text", "What’s still in the box", exampleCode.outOfTheProgram)],
    },
  ),

  // ----- Chapter 3: Too many notes -----
  "too-busy-writing": step(
    "When writing gets in the way",
    "Lock 7 is jammed again, and the Lock service keeps trying (“lock 7: again, again…”). Each time, the Bike shop writes a line (“1,000 lines each time”). It’s so busy writing that Kai has to wait (“slow today…”), and all that’s left in the Log store is lock 7 (“lock 7, lock 7, lock 7”). So from now on, the Bike shop counts instead of repeating itself (“same again: 999 times ✓”). Kai gets an answer quickly (“quick again ✓”), and Mia finds something that nobody had noticed (“oh, a flat tyre! ✓”).",
    {
      body: [
        p(
          "The twins are looking after Biscuit today, and they write down everything: “He’s running.” “He’s running.” “He’s running.” Page after page! Biscuit’s hungry, but the twins have no time. They’re writing. And that the water bottle’s empty? That’s on page 40, right at the bottom. “He ran for an hour” would’ve been enough.",
        ),
      ],
      example: [
        p(
          "Next door’s dog barks at every leaf. When somebody really comes over the fence, nobody gets up.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Writing takes time, too.",
            "With 1 line for each request, the answer took 0.6 and 2.1 ms. With 1,000 lines, it was 4.6 and 8.8 ms (tried out). While Node waits for a line to be written, it can’t do anything else (Node docs).",
          ],
          [
            "Count repeated lines:",
            "“the same again, 999 times”. 300 requests then wrote 600 lines instead of 300,000, and took no longer than with one line (tried out).",
          ],
          [
            "Limit how many lines of one kind",
            "are written each minute, and say how many were left out (general).",
          ],
          [
            "Keep only a part of what’s normal,",
            "but every error (general). See “One in a hundred” in Observability.",
          ],
          [
            "Decide what happens if nobody picks the lines up.",
            "Normally, Docker lets the program wait. It can also put the lines in a box of 1 MB. When that’s full, new lines are thrown away (Docker docs).",
          ],
          [
            "No line for each turn of a loop.",
            "One line after the loop is nearly always enough (general).",
          ],
        ),
      ],
      example: [code("text", "Counting instead of repeating", exampleCode.tooBusyWriting)],
    },
  ),

  "throw-away": step(
    "Find it, and throw it away",
    "The Log store has never thrown anything away (“three years of notes”). When Mia looks for something, it takes ages (“searching…”), and it costs more every month. Who needs to know which bike was rented three years ago on a Tuesday? So Mia makes a rule (“14 days, then gone ✓”). Only the bills are kept for longer, and somewhere else. Kai asks about yesterday (“which bike was mine?”), and Mia finds it at once (“found it at once ✓”).",
    {
      body: [
        p(
          "There are 47 full notebooks next to the cage now. Where does it say what Biscuit weighed last week? You’d have to look through a whole mountain! And who still wants to know what he ate three years ago? So: this week’s notebook stays by the cage. The one from last week goes on the shelf. And the old ones go in the paper bin. Or to Biscuit, for his nest!",
        ),
      ],
      example: [
        p(
          "You keep the receipt for your new shoes for as long as you could take them back. Not the one for every bread roll.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "How long you keep logs is called retention.",
            "Decide it on purpose: long enough for what you need, and for what the law asks. And no longer (OWASP).",
          ],
          [
            "Different kinds, different times.",
            "Debug lines for days, normal ones for weeks, and security events for longer (general).",
          ],
          [
            "It adds up:",
            "500 lines a second with 200 bytes each are 8.6 GB a day, and 260 GB in 30 days (worked out).",
          ],
          [
            "Old logs can be cheap.",
            "They repeat themselves, so they get very small: 260 KB became 31 KB (tried out). Slow, cheap storage is enough for them (general).",
          ],
          [
            "An index makes searching quick,",
            "but it needs room, too. Some log stores only index a few details, and read through the rest (general).",
          ],
          [
            "Not everybody may read everything.",
            "Write down who has looked, and protect logs from being changed (OWASP).",
          ],
        ),
      ],
      example: [code("text", "How long is a line kept?", exampleCode.throwAway)],
    },
  ),

  // ----- Scenario: only on Kai’s phone -----
  "nobody-hears": step(
    "Nobody hears about it",
    "Kai taps on a bike, but nothing happens (“nothing happens…”). Something’s broken in the page, and it only says so in Kai’s own browser (“error: no map ✗”). The Bike shop never gets a request (“nobody’s asked me”), so there’s no error in the Log store, either (“0 errors ✓”). Mia thinks that it’s a quiet day (“all quiet today”).",
    {
      body: [
        p(
          "Biscuit’s staying at your cousin’s for a day. There, he gets hiccups! But the notebook’s at your house. So there’s nothing in it. “He had a lovely day,” says Grandma, and shuts the notebook.",
        ),
      ],
      example: [
        p(
          "You’re stuck in the lift, and press the button with the bell. But it isn’t connected to anything.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "What’s written to the console in the browser stays there.",
            "Only the person with that phone could see it (general).",
          ],
          [
            "The page runs on other people’s devices,",
            "with other browsers, old versions and bad connections. Much of what goes wrong there never happens at your desk (general).",
          ],
          [
            "A silent page looks like a quiet day.",
            "If the request never leaves, the server can’t log anything (general).",
          ],
          [
            "Two events tell you what nobody caught:",
            "error and unhandledrejection. In the tryout, both of them reported an error, but one that had been caught didn’t turn up (tried out).",
          ],
          ["What the page shows then", "is another question. See Error Boundaries."],
        ),
      ],
      example: [code("text", "What does the shop hear about?", exampleCode.nobodyHears)],
    },
  ),

  "sent-home": step(
    "The page sends it home",
    "Now Kai’s page reports its errors itself (“error: sent home ✓”). The Bike shop takes the report, with the version of the app (“from app 2.3, thanks ✓”). It goes to the Log store with all the others (“12 times since noon”), and Mia sees what they’ve got in common (“only in app 2.3 ✓”). The map’s repaired (“the map’s back ✓”).",
    {
      body: [
        p(
          "Your cousin gets a postcard with a stamp on it, ready to post. If anything happens, they write: “Biscuit had hiccups. It was the cucumber.” Into the letterbox it goes, even if they’re just on their way out. Now it’s in the notebook, too!",
        ),
      ],
      example: [
        p("Now the button in the lift rings somebody up, and tells them which lift it is."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Send it even when the page is being left.",
            "navigator.sendBeacon() hands the report to the browser, which sends it on its own. There’s room for 64 KiB (MDN).",
          ],
          [
            "Waiting a moment first was too late:",
            "when somebody moved on to another page, 0 of 40 reports arrived. With sendBeacon, it was 40 of 40 (tried out).",
          ],
          [
            "A plain fetch mostly works, but not always:",
            "when the connections were busy, 14 and 20 of 20 arrived. With keepalive: true, it was all 20 (tried out).",
          ],
          [
            "Send it when the page is hidden",
            "(visibilitychange), because phones often don’t announce the end of a page (MDN).",
          ],
          [
            "Send the version, the browser and the page as well,",
            "and keep the source maps, so that the lines can be read again (general).",
          ],
          [
            "Be careful with what comes in.",
            "Anybody can send you something, so never trust it (OWASP). Limit the size and the number, too (general).",
          ],
        ),
      ],
      example: [code("text", "A report, ready to send", exampleCode.sentHome)],
    },
  ),

  // ----- Scenario: the notebook is full -----
  "disk-full": step(
    "The file grows and grows",
    "The Bike shop’s notes are collected, but they stay in a file on its machine as well. Nobody has thought about that (“log file: 40 GB”). One night, there’s no room left (“disk full ✗”). Now it can’t save anything else, either, not even a rental (“can’t rent a bike ✗”). And the notes stop as well, just when Mia needs them (“last note: 03:12 ✗”).",
    {
      body: [
        p(
          "The notebooks are piling up around the cage. One more, and another one. One evening, the door of the cage won’t open any more, because the pile’s in the way. Biscuit gets nothing to eat, because there’s so much written about him!",
        ),
      ],
      example: [
        p(
          "The attic’s so full that you can’t get in any more. And that’s where the Christmas tree is.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A log that nobody shortens takes all the room at some point.",
            "Then other things fail that need the same disk: the database, uploads, temporary files (general).",
          ],
          [
            "Containers aren’t safe from it, either.",
            "By default, Docker writes the output of each container to a file, and doesn’t limit its size (Docker docs).",
          ],
          [
            "How quickly?",
            "500 lines a second with 200 bytes each fill 40 GB in less than 5 days (worked out).",
          ],
          ["The log goes quiet just then,", "because it can’t be written, either (general)."],
          ["An attacker can do it on purpose,", "by making your program write a lot (OWASP)."],
        ),
      ],
      example: [code("text", "How long until 40 GB are full?", exampleCode.diskFull)],
    },
  ),

  "fresh-page": step(
    "Always a fresh page",
    "From now on, the Bike shop starts a new file when the old one’s big enough (“new file every 10 MB ✓”). The Log collector has already taken the lines away (“already collected ✓”), so the oldest file can go (“oldest one: deleted ✓”). There are never more than three (“3 files, no more ✓”), and Kai can rent a bike again (“bike rented ✓”).",
    {
      body: [
        p(
          "By the cage, there’s room for three notebooks now. If a new one comes, the oldest one goes. But only after Grandma has copied the important things! So there’s always room, and the cage opens again.",
        ),
      ],
      example: [
        p(
          "There’s room for ten drawings on the string in the classroom. When a new one’s hung up, the oldest one goes home.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "That’s called log rotation.",
            "A new file starts at a certain size or time, and the oldest one is deleted (general).",
          ],
          [
            "In the tryout,",
            "20 MB were written with 3 files of 1 MB. There were never more than 3 MB on the disk (tried out).",
          ],
          [
            "With Docker,",
            "you set max-size and max-file. Or you use the local driver, which does it by itself (Docker docs).",
          ],
          ["Collect first, then delete.", "If the collector’s too slow, lines are lost (general)."],
          [
            "Raise the alarm before the disk is full,",
            "for example if it’ll be full in four hours. See Observability.",
          ],
          [
            "Put logs on a disk of their own.",
            "A log that can’t be written mustn’t stop the shop (OWASP).",
          ],
        ),
      ],
      example: [code("text", "Never more than three files", exampleCode.freshPage)],
    },
  ),
};
