import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Offline-First Architecture module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/offline-first-architecture.md (approved 2026-12-11).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Write it down here first ----------------------------------------------------
  "no-signal": step(
    "No signal, no work",
    "This app saves straight to the server. Kai counts some new mugs (“3 more mugs”) and presses Save. But there’s no signal in the basement (“can’t be reached ✗”). The app waits (“saving…”), and waits, and then gives up (“count lost ✗”).",
    {
      body: [
        p(
          "You’ve got something lovely to tell Granny, so you ring her up. But nobody answers! You ring, and ring, and ring. And by the time Granny’s home, you’ve forgotten what it was.",
        ),
      ],
      example: [
        p(
          "A shop where the till stops working when the internet does, so nobody can buy anything.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The only real copy is on the server.",
            "A change “must be sent to the server, otherwise it ‘didn’t happen’” (Ink & Switch).",
          ],
          [
            "So every tap waits.",
            "With a server that took 300 ms, reading took 312 ms and saving took 309 (tried out). With no signal, neither one works.",
          ],
          [
            "It isn’t only basements.",
            "Lifts, tunnels and busy networks do it too (Android docs).",
          ],
          [
            "A cache isn’t enough.",
            "It lets Kai look without a network (Network-First Strategy). To save without one, a change needs somewhere to go.",
          ],
        ),
      ],
      example: [code("text", "Straight to the server", exampleCode.noSignal)],
    },
  ),

  notebook: step(
    "The notebook",
    "Now there’s a database on Kai’s phone. Kai counts the mugs (“3 more mugs”), and the app writes it down there (“mugs: 13 ✓”). It’s done at once (“saved in 7 ms ✓”), and nobody had to ask the Shop server (“not asked”).",
    {
      body: [
        p(
          "Keep a notebook in your pocket! When you’ve got something to tell Granny, write it down straight away. It doesn’t matter whether she’s at home. And if you want to know what you wrote, just look in your notebook.",
        ),
      ],
      example: [
        p(
          "A waiter who writes your order down, instead of running to the kitchen after every dish.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The app talks to the local database, and to nothing else.",
            "It’s “the canonical source of truth for the app” (Android docs). Reading and writing both happen there.",
          ],
          [
            "In a browser, that’s IndexedDB.",
            "localStorage stops at 5 MiB (MDN), and makes the page wait while it works (general).",
          ],
          ["It’s quick.", "Saving took 7 ms, and reading less than 1 (tried out)."],
          [
            "It stays.",
            "After closing the browser, with the server switched off, it was all still there (tried out). The app’s own files have to be kept as well (Service Worker Cache).",
          ],
        ),
      ],
      example: [code("text", "The notebook, in code", exampleCode.notebook)],
    },
  ),

  "the-outbox": step(
    "The outbox",
    "The shop has to find out, too. So each time Kai counts something, the app does two things at once. It writes the new number down (“mugs: 13 ✓”), and puts a letter in the outbox (“1 letter waiting”). Kai counts the plates as well (“2 letters waiting”). The app’s honest about it (“saved here, not sent yet”).",
    {
      body: [
        p(
          "Writing it in your notebook isn’t enough, because Granny can’t see your notebook. So each time you write something down, you write her a letter too, and put it in a tray by the door. Always both! Never just one.",
        ),
      ],
      example: [p("A raffle ticket in two halves. You keep one, and the other goes in the box.")],
    },
    {
      body: [
        leadInList(
          [
            "Both, or neither.",
            "Put both in one transaction. When one was broken off halfway, nothing was saved (tried out).",
          ],
          [
            "With two transactions, you can lose the letter.",
            "The page closed in between, so the count was saved but would never have been sent (tried out).",
          ],
          [
            "Don’t wait for the network inside one.",
            "IndexedDB closes a transaction that’s waiting for something else (idb), so a fetch() in the middle broke it (tried out).",
          ],
          [
            "Write down what Kai did,",
            "such as “+3 mugs”, not how many there are now. Step 7 shows why.",
          ],
        ),
      ],
      example: [code("text", "Two things, one transaction", exampleCode.theOutbox)],
    },
  ),

  // ----- Chapter 2: Get it there safely ---------------------------------------------------------
  "post-goes": step(
    "When the post goes",
    "Kai comes back upstairs, where there’s a signal. Sync takes the letters out, one at a time (“oldest first”). The Shop server answers the first one (“+3 mugs: got it”), and only then does it leave the outbox (“1 letter waiting”). The second one goes the same way (“empty ✓”), and Kai can see that it’s done (“all sent ✓”).",
    {
      body: [
        p(
          "The post goes when it can. That might be soon, or it might be tomorrow. The letters go in the order you wrote them, one at a time. And you only take one out of the tray when Granny says, “I’ve got it!”",
        ),
      ],
      example: [p("The queue at a post office. One at a time, and first come, first served.")],
    },
    {
      body: [
        leadInList(
          [
            "Try often:",
            "when the app opens, after each change, on the online event, and now and then. If it doesn’t work, wait a bit longer each time (Retry and Exponential Backoff).",
          ],
          [
            "One at a time, in order.",
            "Five changes sent all at once ended up wrong nine times out of ten. One after another, never (tried out).",
          ],
          [
            "From one place.",
            "Two open tabs sent every letter twice. A lock, navigator.locks, stopped that (tried out).",
          ],
          [
            "Background Sync",
            "can send things after the app’s been closed. But it’s still experimental (MDN), so think of it as a bonus.",
          ],
        ),
      ],
      example: [code("text", "Send them in order", exampleCode.postGoes)],
    },
  ),

  "posted-twice": step(
    "Posted twice, counted once",
    "Sync sends a letter, and the Shop server counts it (“+3 mugs: got it”). But the answer gets lost on the way back. Sync can’t tell the difference (“no answer: send again”), so it sends the same letter again. The Shop server has seen that letter’s number before (“seen it: still 13 ✓”), so it doesn’t count it twice. This time the answer arrives (“empty ✓”).",
    {
      body: [
        p(
          "You post a letter: “Three more mugs!” But nobody answers. Did it get lost? You’d better send it again. But what if both of them get there? Then Granny thinks it’s six! So put a number on every letter. “Number seven? I’ve had that one already.”",
        ),
      ],
      example: [p("An order number. However many times you ask about it, it’s still one pizza.")],
    },
    {
      body: [
        leadInList(
          ["A lost answer looks just like a lost letter,", "so you have to send it again."],
          [
            "Your browser may do it, even if you don’t.",
            "When a connection dropped, the code sent a POST once, and the server got it twice. Chromium had sent it again by itself (tried out).",
          ],
          [
            "So give every change an ID, on the phone.",
            "crypto.randomUUID() needs no server. Without one, +3 became +6. With one, it stayed +3 (tried out).",
          ],
          [
            "It’s the change’s ID, not the attempt’s.",
            "Keep it in the outbox, and send the same one every time. Idempotency has the server’s side.",
          ],
        ),
      ],
      example: [code("http", "One change, one ID", exampleCode.postedTwice)],
    },
  ),

  "what-missed": step(
    "What did I miss?",
    "While Kai was downstairs, Mia took the plates off the list (“plates: removed”). Kai’s phone doesn’t know (“plates: still here”). So Sync asks for everything since the last change it saw (“what’s new since 41?”). The Shop server sends only that, with a note to say that the plates have gone (“2 changes, now at 43”). Sync writes it all in the database (“up to date ✓”).",
    {
      body: [
        p(
          "While you were in the basement, things went on without you. So when you come up, ask: “What’s new?” And people have to tell you about things that have gone, too! Or your notebook will go on saying that there are plates.",
        ),
      ],
      example: [p("Coming back to school after being ill, and asking what you’ve missed.")],
    },
    {
      body: [
        leadInList(
          [
            "Ask for what’s changed, not for everything.",
            "The server numbers each change. The phone keeps the last number it saw, and asks for the rest.",
          ],
          [
            "A deletion needs a note.",
            "Something that isn’t there can’t tell you that it’s gone. Without a note, Kai’s phone kept the plates. With one, they went (tried out). The note’s called a tombstone.",
          ],
          [
            "Into the database first.",
            "The screen shows what’s there, so it updates by itself (Android docs).",
          ],
          [
            "Send before you fetch,",
            "so that what’s arriving can’t hide what Kai has just done (general).",
          ],
        ),
      ],
      example: [code("text", "What’s new since 41?", exampleCode.whatMissed)],
    },
  ),

  // ----- Chapter 3: In a real app ---------------------------------------------------------------
  "two-people": step(
    "Two people, one number",
    "There were ten mugs. Kai finds two more (“10, so now 12”). Mia, upstairs, finds five more (“10, so now 15”). Both of them send the total. The Shop server keeps the last one it gets, and Kai’s two mugs are lost (“15, should be 17 ✗”). Then they do it again, but this time they send what they found (“+2”, “+5”). Now it doesn’t matter who’s first (“17 ✓”).",
    {
      body: [
        p(
          "There were ten mugs. You find two more, so you write “twelve”. Mia finds five more, and writes “fifteen”. Granny gets both letters. Who’s right? Neither of you! There are seventeen. So don’t write how many there are. Write what you found: “two more!”",
        ),
      ],
      example: [
        p(
          "A shopping list that two people share. “Add milk” and “add eggs” both work. Two different whole lists don’t.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Last write wins",
            "is a common rule: keep whichever change is newest (Android docs). It’s simple, and it loses things. Here, it made 15 (tried out).",
          ],
          [
            "It also trusts everybody’s clock.",
            "When Kai’s was a day fast, Kai’s older “12” beat Mia’s newer “15” (tried out).",
          ],
          [
            "So send what happened, not the result.",
            "“+2” and “+5” made 17 (tried out), in either order.",
          ],
          [
            "Sometimes people really disagree,",
            "such as two new names for one shelf. Then keep both, and ask (general). ETag shows how to notice. Offline Synchronization and CRDT will go further.",
          ],
        ),
      ],
      example: [code("text", "The total, or the change?", exampleCode.twoPeople)],
    },
  ),

  "what-offline": step(
    "What should work offline?",
    "Kai’s back in the basement. Looking at the stock works (“stock list: works”), and so does counting (“counts: sent later”). But paying for an order can’t wait for the post (“paying: needs a signal”), and the app says so (“pay when you’re upstairs”).",
    {
      body: [
        p(
          "You can read your notebook anywhere, and you can write a letter anywhere. But can you buy an ice cream by letter? No! For that, you have to be at the shop. So for each thing, ask: “Can this wait for the post?”",
        ),
      ],
      example: [p("On a plane, you can write an email. You just can’t make a phone call.")],
    },
    {
      body: [
        leadInList(
          [
            "Reading is the minimum.",
            "An app doesn’t have to save changes offline to be offline-first (Android docs).",
          ],
          [
            "Some things have to be online:",
            "a payment, or the last one in stock. Say so, or switch the button off (Android docs).",
          ],
          ["Show where each change is:", "saved here, sent, or in need of help (general)."],
          [
            "Decide early.",
            "It’s “difficult to retrofit” (Ink & Switch). It’s worth it for notes, lists and work out of doors, but not for a page that people read once (general).",
          ],
        ),
      ],
      example: [code("text", "Can it wait?", exampleCode.whatOffline)],
    },
  ),

  // ----- Scenario: the letter that blocks the post ----------------------------------------------
  "bad-letter": step(
    "One bad letter",
    "There are four letters waiting (“4 letters waiting”). The first one goes. But the second one’s for a shelf that’s been taken down, so the Shop server refuses it (“422: no such shelf”). Sync tries again (“again, and again…”), and it’s refused again. Everything behind it has to wait (“3 letters stuck ✗”).",
    {
      body: [
        p(
          "One letter has the wrong address. The post brings it back. You send it off again, and back it comes! And because the letters go in order, all the others wait behind it. For ever!",
        ),
      ],
      example: [p("A car that’s broken down, at the front of a narrow street.")],
    },
    {
      body: [
        leadInList(
          [
            "A refusal isn’t a failure.",
            "With no signal, it may work next time. A 422 never will.",
          ],
          [
            "Order makes it worse.",
            "After five tries, one letter had gone, and three never would (tried out).",
          ],
          ["Nobody can see it.", "To Kai, everything looks saved (general)."],
        ),
      ],
      example: [code("text", "In the outbox", exampleCode.badLetter)],
    },
  ),

  "put-aside": step(
    "Put it to one side",
    "This time, Sync notices that it’s been refused (“422: put it aside”), and goes on with the others (“3 letters: got them ✓”). The bad one’s kept (“1 needs help”), and Kai’s asked about it (“please check one count”).",
    {
      body: [
        p(
          "If a letter comes back, don’t just send it off again. Put it in a special tray, post all the others, and then ask, “What’s wrong with this one?”",
        ),
      ],
      example: [p("Putting the hard question to one side in a test, and going back to it.")],
    },
    {
      body: [
        leadInList(
          [
            "Sort the answers.",
            "No answer, or a 5xx: stop, and try later. Most 4xx: put it aside, and carry on. That way, three of the four went, with one request each (tried out).",
          ],
          ["A 401 is different:", "Kai has to sign in again, and then it can go."],
          ["Don’t throw it away quietly.", "Keep it, and ask (general)."],
          ["Be careful with the ones behind it.", "They may need the one that failed (general)."],
        ),
      ],
      example: [code("text", "Sort the answers", exampleCode.putAside)],
    },
  ),

  // ----- Scenario: the morning that vanished ----------------------------------------------------
  "all-gone": step(
    "All gone",
    "Kai counts all morning in the basement, and nothing has been sent (“40 letters waiting”). At lunch, the phone’s short of space, so Kai clears the browser’s data. The stock’s gone (“all gone ✗”), and so are the letters (“all gone ✗”). And the shop never heard a thing (“heard nothing”).",
    {
      body: [
        p(
          "You wrote in your notebook all morning, and filled your tray with letters. Then, before the post came, somebody tidied up, and threw it all away!",
        ),
      ],
      example: [p("Writing a story all day, and never pressing Save.")],
    },
    {
      body: [
        leadInList(
          [
            "Until it’s sent, there’s only one copy.",
            "Clearing the site’s data emptied the outbox too (tried out).",
          ],
          [
            "The browser may clear it itself:",
            "when space runs out (web.dev), or in Safari, after seven days of use without a visit to the site (WebKit).",
          ],
          ["It’s rare, though.", "People clear it themselves far more often (web.dev)."],
          ["A private window", "forgets it all when it’s closed (tried out)."],
        ),
      ],
      example: [code("text", "Kai’s morning", exampleCode.allGone)],
    },
  ),

  "in-the-tray": step(
    "Don’t leave it in the tray",
    "Now the app sends whenever there’s a bit of signal, even on the stairs (“38 letters: got them ✓”). It also asks the browser to keep its data (“asked to keep this”). When Kai tries to sign out with two letters left (“2 letters waiting”), it checks first (“2 not sent. Sign out?”).",
    {
      body: [
        p(
          "Don’t wait until the evening. Post your letters every time you go past the postbox! And before you tidy up, look in the tray.",
        ),
      ],
      example: [p("Copying your holiday photos to a computer every evening, not at the end.")],
    },
    {
      body: [
        leadInList(
          ["Send at every chance.", "What’s been sent can’t be lost with the phone."],
          [
            "Ask to keep it:",
            "navigator.storage.persist(), when Kai saves something, not when the page opens (web.dev). It may say no, as it did here (tried out), so don’t rely on it.",
          ],
          ["Check before you clear.", "Count the outbox before signing out (general)."],
        ),
      ],
      example: [code("text", "Ask, and check", exampleCode.inTheTray)],
    },
  ),
};
