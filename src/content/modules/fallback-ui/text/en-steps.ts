import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Fallback UI module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/fallback-ui.md (approved 2026-12-25).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: While you wait --------------------------------------------------------------
  "blank-page": step(
    "A blank page",
    "Kai opens the kettle’s page. The price and the ideas arrive quickly, but the reviews are slow today (“3 s today”). The page wants to show everything at once, so it shows nothing (“blank…”), and Kai thinks that it’s broken (“broken? bye ✗”). The next time, each box is shown as soon as it’s ready (“ready ✓”, “something to read ✓”).",
    {
      body: [
        p(
          "The school play starts at six, but one child is late. Do you keep the curtain closed until everybody’s there? The audience would go home! So you open it, and the ones who are ready begin.",
        ),
      ],
      example: [p("A café that brings your drink straight away, and the cake when it’s ready.")],
    },
    {
      body: [
        leadInList(
          [
            "One wait for everything is as slow as the slowest part.",
            "With one Suspense around three boxes, all of them appeared after 3.1 seconds. With one each, the price was there after 0.4, and the ideas after 0.7 (tried out).",
          ],
          [
            "A blank page looks broken.",
            "People “may assume something is wrong and leave” (NN/g).",
          ],
          [
            "Keep what you already have.",
            "The best loading states keep as much real content on screen as possible, and use a fallback only where data is still on its way (Next.js docs).",
          ],
          [
            "Don’t overdo it.",
            "“Don’t put a Suspense boundary around every component” (React docs). Parts that belong together should arrive together.",
          ],
        ),
      ],
      example: [code("text", "One wait for each box", exampleCode.blankPage)],
    },
  ),

  "save-seat": step(
    "Save the seat",
    "Kai is about to press Buy (“about to press Buy”). At that very moment, the reviews arrive, and push everything down (“+300 px ✗”). Kai presses a review (“that wasn’t Buy! ✗”). The next time, a grey shape keeps the place free (“saved: 300 px”). The reviews arrive, and nothing moves (“pressed Buy ✓”).",
    {
      body: [
        p(
          "Before the play, there’s tape on the stage. It shows where the table will go. So when they carry the table in, nobody has to jump out of the way!",
        ),
      ],
      example: [p("A coat on a cinema seat, for a friend who’s buying popcorn.")],
    },
    {
      body: [
        leadInList(
          [
            "A page that jumps makes people press the wrong thing.",
            "Without a placeholder, the Buy button moved by 300 pixels, and the tap landed on the reviews (tried out).",
          ],
          [
            "There’s a number for it:",
            "Cumulative Layout Shift. 0.1 or less is good, and more than 0.25 is poor (web.dev).",
          ],
          [
            "The size matters more than the look.",
            "With a placeholder that was too small, the button still moved by 200 pixels. With the right size, it didn’t move at all (tried out).",
          ],
          [
            "You don’t know the size?",
            "Choose the most likely one, or put the late part further down the page (web.dev).",
          ],
          [
            "Skeleton or spinner?",
            "NN/g prefers skeletons for a whole page, and spinners for a single part. Either way, save the space.",
          ],
        ),
      ],
      example: [code("text", "A grey shape of the right size", exampleCode.saveSeat)],
    },
  ),

  "no-flicker": step(
    "Don’t flicker",
    "Today, the reviews are very quick. But the grey shape still comes first, and is gone again at once (“grey for 0.05 s”). Kai sees a flash (“what was that?”). So the box waits a moment before it shows anything grey (“0.2 s: not yet”). The quick answer comes without a flash (“no flash ✓”). And when the reviews are slow, the grey shape still comes (“slow: grey now”).",
    {
      body: [
        p(
          "If the curtain closes, and opens again straight away, everybody asks, “What happened?” For a tiny change, you just leave it open. You only close it when the change takes a while.",
        ),
      ],
      example: [p("You don’t put up a “Back soon” sign to pick up a pencil.")],
    },
    {
      body: [
        leadInList(
          [
            "Quick answers need no placeholder.",
            "Under a second, it isn’t necessary, and one that flashes past is annoying (NN/g).",
          ],
          [
            "With your own state, wait before you show it.",
            "With a delay of 0.2 seconds, an answer after 0.06 seconds came without any flash (tried out).",
          ],
          [
            "Suspense has a rule of its own.",
            "It reveals content “at most once every 300ms” (React docs). So an answer after 0.06 seconds was shown after about 0.35. A delay inside the fallback made it worse: a flash of less than 0.1 seconds, and no quicker answer (tried out).",
          ],
          [
            "When you’re only refreshing, keep the old content.",
            "A transition does that (React docs). The old reviews stayed on screen, and no placeholder was shown (tried out).",
          ],
        ),
      ],
      example: [code("text", "Refreshing without a placeholder", exampleCode.noFlicker)],
    },
  ),

  // ----- Chapter 2: When it doesn't come --------------------------------------------------------
  "empty-or-broken": step(
    "Empty isn’t broken",
    "The kettle is new, and nobody has written a review (“200: none yet”). The box shows nothing at all (“(nothing)”). An hour later, the Reviews service breaks (“503 ✗”), and the box shows exactly the same. Kai can’t tell which it is (“none? or broken?”). Then the box says what it knows: first one (“none yet: be the first!”), and then the other (“couldn’t load ✗”).",
    {
      body: [
        p(
          "The stage is empty. Is the play over? Hasn’t it started? Or is somebody ill? You can’t tell! So somebody comes out, and says so.",
        ),
      ],
      example: [p("An empty shelf. “Sold out” and “New ones on Friday” are two different signs.")],
    },
    {
      body: [
        leadInList(
          [
            "There are four states, not one:",
            "loading, broken, empty and ready. Decide on all four before you build the last one (general).",
          ],
          [
            "Never turn an error into “nothing”.",
            "A catch that returns an empty list tells Kai that nobody has reviewed the kettle, and that isn’t true (general).",
          ],
          [
            "fetch() doesn’t fail on a 503.",
            "Look at response.ok, or a broken service looks like an odd answer (Network Resilience).",
          ],
          [
            "Don’t leave it empty.",
            "That “creates confusion”. Say why there’s nothing, and what to do next (NN/g).",
          ],
        ),
      ],
      example: [code("text", "Four states, one after another", exampleCode.emptyOrBroken)],
    },
  ),

  "say-useful": step(
    "Say something useful",
    "The Reviews service is still broken (“503 ✗”). The box shows what the program said (“Error: undefined ✗”), and Kai doesn’t know what to do (“can I still buy it? ✗”). Now the box says it in plain words (“no reviews right now”), and Kai knows that the rest works (“I can still buy it ✓”). Kai asks for another try. Only the reviews are asked for again, and this time, they come (“4.6 stars ✓”).",
    {
      body: [
        p(
          "“Technical fault in sector seven!” Nobody in the audience knows what that means. “Our king has a cold. The play goes on, and he’ll be back on Friday.” Now everybody knows!",
        ),
      ],
      example: [p("“Lift out of order. The stairs are on your left.”")],
    },
    {
      body: [
        leadInList(
          [
            "Three things:",
            "what happened, what to do now (NN/g), and what still works (general). “An error occurred” says none of them.",
          ],
          [
            "No codes, and no blame",
            "(NN/g). GOV.UK’s pages don’t say “500”, or “We are experiencing technical difficulties”, either. Put the details in the log.",
          ],
          [
            "“Try again” belongs to the box.",
            "It asks for that part only, and the rest of the page stays as it is (general).",
          ],
          [
            "One press is enough.",
            "Ignore the next ones while it’s working, but don’t use disabled for that: the keyboard lost its place. With aria-disabled, it didn’t (tried out). Retry and Exponential Backoff has the rest.",
          ],
        ),
      ],
      example: [code("text", "Words that help, and a way on", exampleCode.sayUseful)],
    },
  ),

  understudy: step(
    "The understudy",
    "The Reviews service is down for the evening (“down ✗”). The page still has yesterday’s reviews, and shows them with their date (“from yesterday: 4.6”). The Shop API can’t work out ideas for Kai, so it sends what everybody likes (“popular today”). Then the price goes missing as well. The box shows an old one (“€29, or was it? ✗”), and that’s a promise the shop may not be able to keep. So it says that it doesn’t know (“no price: can’t buy yet”).",
    {
      body: [
        p(
          "The king has a cold, so another child plays the king. That’s an understudy. It isn’t quite the same, but it’s still a good evening! But nobody should pretend to be your doctor. For some jobs, you wait for the real one.",
        ),
      ],
      example: [p("A supply teacher can read you a story, but can’t write your school report.")],
    },
    {
      body: [
        leadInList(
          [
            "From best to worst:",
            "older data with its date, something general, plain words, and nothing at all (general). Circuit Breaker has the same list, seen from the server.",
          ],
          [
            "Say that it’s a stand-in.",
            "“From yesterday” is honest. Without the date, it’s just wrong (general).",
          ],
          [
            "Never guess",
            "a price, the stock, a balance, or whether somebody is allowed to do something (general).",
          ],
          [
            "Is the main thing missing?",
            "Then don’t offer the button. Without a price, there’s nothing to buy (general).",
          ],
        ),
      ],
      example: [code("text", "Who may stand in for whom", exampleCode.understudy)],
    },
  ),

  // ----- Chapter 3: The show goes on ------------------------------------------------------------
  "how-big": step(
    "How big is the hole?",
    "A review has no name in it, and the Reviews box breaks while it’s being drawn (“crashed ✗”). Nobody has planned for that, so the whole page disappears (“all gone ✗”). Then there’s a safety net around the whole page. Now Kai gets a message, but still no kettle (“sorry, no page”). Then each box gets a net of its own (“net: just this box”), and only the reviews are missing (“kettle ✓, reviews ✗”).",
    {
      body: [
        p(
          "A lamp breaks in the middle of the play. Do you switch off every light in the school? No! Only that corner of the stage goes dark, and the play goes on.",
        ),
      ],
      example: [p("A blown fuse. The kitchen’s dark, but you can still read in bed.")],
    },
    {
      body: [
        leadInList(
          [
            "With no net, one box takes everything with it.",
            "React removes what’s on the screen (React docs). When the reviews broke, even the title was gone (tried out).",
          ],
          [
            "One net around the boxes",
            "kept the title, and lost the price and the ideas. One net for each lost only the reviews (tried out).",
          ],
          [
            "Put a net where a part makes sense on its own.",
            "Around every button is too much. If the price breaks, the Buy button should go with it (general).",
          ],
          [
            "An error goes up to the closest net",
            "(React docs). Error Boundaries will show how they work, and what they don’t catch.",
          ],
        ),
      ],
      example: [code("text", "A net for the reviews alone", exampleCode.howBig)],
    },
  ),

  "tell-everybody": step(
    "Tell everybody",
    "Mia is shopping, too. Mia can’t see the screen, so the phone reads the page out loud. Mia asks for another try, the button disappears, and it goes quiet (“…? ✗”). The reviews have arrived (“4.6 stars”), but nobody has told Mia. The next time, the page says what it’s doing (“says: loading reviews”). When they’re there, it says that, too (“says: reviews are here”), and Mia is still in the right place (“Mia’s here ✓”).",
    {
      body: [
        p(
          "Somebody in the audience can’t see the stage. When the king falls over, everybody laughs, and they don’t know why. So a friend whispers, “The king fell over!”",
        ),
      ],
      example: [p("A bus that says the name of the next stop out loud.")],
    },
    {
      body: [
        leadInList(
          [
            "Say it without moving anybody.",
            'Put short news into an element with role="status". A screen reader waits until the user pauses, and then reads it out (MDN). WCAG asks for this, in 4.1.3 (W3C).',
          ],
          [
            "The element has to be there first.",
            "Put it on the page empty, and then change its text (MDN).",
          ],
          [
            "Say when it’s over, too.",
            "If “Loading” just disappears, people who can’t see it don’t know that (W3C).",
          ],
          [
            "A button that disappears takes the keyboard’s place with it.",
            "After “Try again” was removed, nothing had the focus any more. Moving it to the heading “Reviews” fixed that (tried out).",
          ],
          [
            "Hide the grey shapes",
            "from screen readers with aria-hidden, and say “Loading reviews” once (general).",
          ],
        ),
      ],
      example: [code("text", "Say it, and keep the place", exampleCode.tellEverybody)],
    },
  ),

  // ----- Scenario: the understudy's ill, too ----------------------------------------------------
  "same-help": step(
    "It needs the same help",
    "The Reviews service is down (“down ✗”). The box has a stand-in ready: the shop’s best reviews. But they come from the same service (“plan B: best reviews”). So the stand-in breaks as well (“plan B broke, too ✗”), and with nothing left to catch it, the whole page disappears (“all gone ✗”).",
    {
      body: [p("The king has a cold. The understudy steps in, and sneezes! They’d shared a cup.")],
      example: [p("A torch for when the lights go out, that has to be plugged in.")],
    },
    {
      body: [
        leadInList(
          [
            "A fallback is code, too, and it can break.",
            "When it did, React removed the whole page (tried out).",
          ],
          [
            "Look at what it needs.",
            "The same service, the same network and the same data will fail together (general).",
          ],
          [
            "Even its code can be missing.",
            "A fallback that had to be downloaded first took the page down as well, because the server didn’t answer (tried out).",
          ],
        ),
      ],
      example: [code("text", "Two plans, one service", exampleCode.sameHelp)],
    },
  ),

  "needs-nothing": step(
    "One that needs nothing",
    "Now there’s one more stand-in under the others: a few plain words that are already on the page (“plan C: plain words”). The Reviews service is still down (“down ✗”), so plan B breaks again. But this time, the words are there (“no reviews right now”), and so is the kettle (“kettle ✓”).",
    {
      body: [
        p(
          "If everybody has a cold, somebody comes out and tells the story. For that, you don’t need a costume.",
        ),
      ],
      example: [p("A candle. It works without electricity.")],
    },
    {
      body: [
        leadInList(
          [
            "The last fallback should need nothing:",
            "no request, no data, no extra download (general).",
          ],
          [
            "A net under the net",
            "caught both kinds of broken fallback, and the price stayed on the page (tried out).",
          ],
          [
            "Try it out.",
            "Block the service in the browser’s developer tools, and look at the page (general).",
          ],
        ),
      ],
      example: [code("text", "A net under the net", exampleCode.needsNothing)],
    },
  ),

  // ----- Scenario: nobody noticed ---------------------------------------------------------------
  "week-without": step(
    "A week without reviews",
    "The Reviews service breaks on Monday (“down since Monday ✗”). The box is polite, and just hides (“hidden”). The page looks fine (“looks fine ✓”), so nobody complains. By Friday, it’s still broken (“nobody told us”).",
    {
      body: [
        p(
          "The understudy is so good that nobody notices. And nobody asks why the king hasn’t been to school for a week!",
        ),
      ],
      example: [p("A smoke alarm without a battery. It’s lovely and quiet.")],
    },
    {
      body: [
        leadInList(
          [
            "A good fallback hides the problem",
            "from the people who should fix it, too (general).",
          ],
          [
            "The server may not know.",
            "If the box broke while it was being drawn, every request was answered with a 200 (general).",
          ],
          ["“No complaints” isn’t a measurement.", "Most people just leave (general)."],
        ),
      ],
      example: [code("text", "What the shop’s charts say", exampleCode.weekWithout)],
    },
  ),

  "ring-the-bell": step(
    "Ring the bell",
    "Now, every time a box has to use its fallback, the page says so (“fallback: reported”). The Shop API counts them (“412 today: alarm!”). Somebody looks, and mends the service on the same day (“mended ✓”), and Kai can read the reviews again (“4.6 stars ✓”).",
    {
      body: [
        p(
          "The understudy goes on stage, and somebody rings the king’s mum. “Is he all right? Shall we bring some soup?”",
        ),
      ],
      example: [p("The light in a car that says you’re on the reserve tank.")],
    },
    {
      body: [
        leadInList(
          [
            "Report every fallback, not only every error.",
            "React tells you about each error that a net has caught, with onCaughtError (tried out). GOV.UK says, log all of them, and fix them as quickly as possible.",
          ],
          ["Count them, and set an alarm", "on the share of pages that needed one (general)."],
          ["Don’t send private things", "along, such as names or what somebody typed (general)."],
          ["Logging, Metrics and Observability", "will go further."],
        ),
      ],
      example: [code("text", "Tell the shop about it", exampleCode.ringTheBell)],
    },
  ),
};
