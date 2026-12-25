import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Error Boundaries module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/error-boundaries.md (approved 2026-12-25).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: The net ---------------------------------------------------------------------
  "one-fall": step(
    "One fall, and the show’s over",
    "One review has no name in it, and the Reviews box breaks while it’s being drawn (“broke ✗”). The error goes up through the page, and nobody has hung up a net (“no net yet”). So React takes everything away, and Kai sees an empty page (“all white ✗”). Even the price is gone, and there was nothing wrong with it (“but I was fine!”).",
    {
      body: [
        p(
          "High up in the circus tent, an artist falls. There’s no net! So everybody stops, the lights go on, and the whole show is over. Even the clowns have to go home, and they didn’t do anything wrong.",
        ),
      ],
      example: [p("One broken bulb on an old string of fairy lights, and all of them go out.")],
    },
    {
      body: [
        leadInList(
          [
            "An error while drawing removes everything.",
            "By default, React takes its whole UI off the screen (React docs). With one broken box, even the title was gone (tried out).",
          ],
          [
            "That’s on purpose.",
            "A page that’s half broken can be worse than none, for example with the wrong amount next to “Pay” (general).",
          ],
          [
            "React tries twice.",
            "The broken box was drawn a second time before React gave up (tried out).",
          ],
          [
            "“While drawing” is more than it sounds.",
            "An error in an effect, or in data that’s read with use(), counts as well (tried out). A click doesn’t: that’s step 4.",
          ],
        ),
      ],
      example: [code("text", "One broken box, and what’s left", exampleCode.oneFall)],
    },
  ),

  "hang-up-a-net": step(
    "Hang up a net",
    "Now there’s a net around the reviews (“net’s up ✓”). The Reviews box breaks again (“broke ✗”). The net has two jobs. First, it shows something else (“1. show other words”). Then it writes down what happened (“2. write it down”). Kai still has the kettle (“kettle ✓, reviews ✗”).",
    {
      body: [
        p(
          "Now there’s a net under the trapeze. The artist falls, bounces, and waves! The show goes on. And somebody writes in a little book who fell, and where.",
        ),
      ],
      example: [p("The rails on a bunk bed. You can roll over, and you don’t fall out.")],
    },
    {
      body: [
        leadInList(
          [
            "Two methods, two jobs.",
            "getDerivedStateFromError chooses what to show, and should do nothing else. componentDidCatch is the place to report the error (React docs).",
          ],
          [
            "It has to be a class.",
            "There’s no way to write one as a function yet. Write it once, and use it everywhere, or take the react-error-boundary library (React docs).",
          ],
          [
            "It catches everything below it,",
            "however deep (React docs). The rest of the page stayed as it was (tried out).",
          ],
          [
            "It isn’t try and catch.",
            "A try around <Reviews /> catches nothing, because React draws the box later (general).",
          ],
        ),
      ],
      example: [code("text", "A whole error boundary", exampleCode.hangUpANet)],
    },
  ),

  "closest-net": step(
    "The closest net",
    "There are two nets now. The Reviews box breaks (“broke ✗”), and the closest net catches it (“caught ✓”). The other one has nothing to do (“not my turn”). The next time, the Reviews net’s own words break (“my words broke ✗”). It can’t catch itself, so the Page net has to do it (“then I’ll catch it”), and Kai gets a message in place of the whole page (“sorry, no page”).",
    {
      body: [
        p(
          "There’s a small net up high, and a big one near the floor. If you fall, the small one catches you. But if the small net tears, you fall into the big one. That’s why the big one is there!",
        ),
      ],
      example: [p("If your cup leaks, it’s the saucer that keeps the table dry.")],
    },
    {
      body: [
        leadInList(
          [
            "An error goes up to the closest net,",
            "and stops there (Next.js docs). The one above it wasn’t even told (tried out).",
          ],
          [
            "A net can’t catch itself",
            "(React docs). When a fallback broke, the next net up caught that, and replaced the title as well (tried out).",
          ],
          [
            "And the first error was lost.",
            "Only the fallback’s error was reported (tried out). So keep fallbacks simple.",
          ],
          [
            "Pass on what isn’t yours.",
            "If a net throws the error again while it’s drawing, the next one gets it (tried out). In Next.js, redirect() and notFound() work by throwing. Its own catchError lets them through (Next.js docs), so your net should, too.",
          ],
        ),
      ],
      example: [code("text", "Passing an error on", exampleCode.closestNet)],
    },
  ),

  // ----- Chapter 2: What it misses --------------------------------------------------------------
  "popcorn-seller": step(
    "The popcorn seller",
    "Kai presses Buy (“pressed Buy”), and the button’s code breaks (“the click broke ✗”). The page is still there, and the net has seen nothing (“nobody fell”). So Kai waits, and wonders (“did it work?”). The next time, the button catches its own error, and says so (“couldn’t add it”). Now Kai knows what to do (“ok, once more ✓”).",
    {
      body: [
        p(
          "The popcorn seller drops the whole tray. Does the net help? No, it only hangs under the trapeze! So the seller has to say it: “Oops! Wait a moment, I’ll get you a new one.”",
        ),
      ],
      example: [p("A seat belt helps in the car, but not when you trip on the stairs.")],
    },
    {
      body: [
        leadInList(
          [
            "Nets catch drawing, not clicks",
            "(React docs). When a click broke, the page stayed as it was, and neither the net nor React’s own reports heard of it. Only the browser did (tried out).",
          ],
          [
            "That makes sense.",
            "What’s on the screen is still right, so there’s no reason to take it away (general).",
          ],
          [
            "Catch it where it happens,",
            "and show it next to the button. With try and a state update, the message was there, and nothing else changed (tried out).",
          ],
          [
            "Don’t forget await.",
            "Without it, the error comes after the try is over, and nobody catches it (general).",
          ],
        ),
      ],
      example: [code("text", "A button that says what went wrong", exampleCode.popcornSeller)],
    },
  ),

  "after-the-show": step(
    "After the show",
    "The Reviews box is on the page, and asks for some more reviews (“drawn ✓”). The answer is an error, and it comes late (“late error ✗”). The net thinks that its work is done (“show’s over, gone”), and Kai goes on waiting (“still loading?”). The next time, the box throws the late error to its net (“net, catch this!”). The net catches it (“caught ✓”), and Kai knows (“ok, no reviews ✓”).",
    {
      body: [
        p(
          "The show’s over, and the net is packed away. Then somebody climbs up to fetch a hat, and slips! Nobody’s there to catch them. So before you climb, you call, “Could you hold the net, please?”",
        ),
      ],
      example: [p("A lifeguard who’s already gone home.")],
    },
    {
      body: [
        leadInList(
          [
            "Late code isn’t caught:",
            "timers, and answers that come later (React docs). The box just stayed as it was. The browser saw an error event for the timer, and unhandledrejection for the promise (tried out).",
          ],
          [
            "Read the data with use(),",
            "and a failed promise goes to the net by itself (tried out).",
          ],
          [
            "Or start the work in a transition",
            "(React docs). Only startTransition from useTransition does this. The one that’s imported directly has no component, so no net can catch its errors (React docs, tried out).",
          ],
          [
            "Or throw it from a state update,",
            "as in the example. The net caught it (tried out). The react-error-boundary library has showBoundary for this (its README).",
          ],
        ),
      ],
      example: [code("text", "Handing a late error to the net", exampleCode.afterTheShow)],
    },
  ),

  "behind-the-curtain": step(
    "Behind the curtain",
    "The Shop server draws the page first, and sends it to Kai. The reviews break while it’s drawing (“broke back here ✗”). There are no nets on the server, so it sends a grey shape in their place (“grey for now”). Kai’s browser tries to draw the reviews again (“trying again…”), and this time, it works (“4.6 stars ✓”). The net wasn’t needed (“not needed”), and Kai hasn’t noticed a thing (“all fine ✓”).",
    {
      body: [
        p(
          "The clowns practise behind the curtain, and one of them falls over. Nobody in the audience sees it! There’s just a sign, “Clown coming soon”. Then the clown runs out, tries again, and it works.",
        ),
      ],
      example: [
        p("The first pancake went wrong in the kitchen. You only get to see the second one."),
      ],
    },
    {
      body: [
        leadInList(
          ["Nets don’t work on the server", "(React docs). Ours wasn’t even asked (tried out)."],
          [
            "Suspense does the job there.",
            "React finds the closest one, sends its fallback, and tries again in the browser (React docs). When that worked, only onRecoverableError heard about it (tried out).",
          ],
          [
            "If it breaks in the browser as well,",
            "the closest net catches it (React docs, tried out).",
          ],
          [
            "Without a Suspense, there was no page at all:",
            "the server had nothing to send (tried out).",
          ],
          [
            "Next.js hides the details.",
            "In production, the browser gets a general message and a digest, a number that you can look up in the server’s log (Next.js docs).",
          ],
        ),
      ],
      example: [
        code("text", "One for the server, one for the browser", exampleCode.behindTheCurtain),
      ],
    },
  ),

  // ----- Chapter 3: Back on the trapeze ---------------------------------------------------------
  "climb-up-again": step(
    "Climb up again",
    "Kai has written half a review (“typed half a review”) when the Reviews box breaks (“broke ✗”). Kai asks for another try. The net forgets the fall (“forgotten, go on!”), and the box is drawn from the beginning (“good as new ✓”). But Kai’s words were in the box, and they’re gone (“my words are gone ✗”). The next time, the page keeps them outside the net (“I’ve got the words”), and they’re still there after another try (“my words are here ✓”).",
    {
      body: [
        p(
          "The artist climbs up and starts again, from the very beginning. But the juggling balls are all over the floor! Next time, a friend holds the balls. Then nothing’s lost.",
        ),
      ],
      example: [
        p(
          "If you turn a game off and on again, it works, but you’re back at level one. Unless you saved it.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A net stays down until you tell it.",
            "It remembers the error in its state, so “Try again” has to clear that (tried out).",
          ],
          [
            "Everything inside starts from nothing.",
            "The text that was typed inside the net was gone, and a field outside it kept its text (tried out).",
          ],
          [
            "If the reason is still there, it falls again.",
            "The net caught the same error a second time (tried out).",
          ],
          [
            "Drawing again isn’t asking again.",
            "In Next.js, reset() only draws, and retry() also fetches the data again. In most cases, you want retry() (Next.js docs). The scenario “Try again, and again” shows why.",
          ],
        ),
      ],
      example: [code("text", "What the button does", exampleCode.climbUpAgain)],
    },
  ),

  "who-saw-it": step(
    "Who saw it?",
    "The Reviews box breaks (“broke ✗”), and the net catches it (“caught ✓”). Kai’s page looks all right (“looks fine”), and nobody in the shop knows (“heard nothing”). The next time, the net tells the shop (“caught, and told”). The broken click is reported as well (“not caught, but told”). Now the shop has both, and can put them right (“2 to repair ✓”).",
    {
      body: [
        p(
          "The net caught the artist, and everybody claps. But why did the artist fall? The rope is nearly through! If nobody says so, the next one falls, too. So you always tell the person who mends the ropes.",
        ),
      ],
      example: [p("You tell the caretaker about the broken swing, even if nobody was hurt.")],
    },
    {
      body: [
        leadInList(
          [
            "A caught error is quiet.",
            "In production, it never gets to the browser’s error event (React docs, tried out). By default, React only writes it to Kai’s own console (React docs).",
          ],
          [
            "React has three reports,",
            "set up where the page starts: onCaughtError, onUncaughtError and onRecoverableError (React docs). All three were called (tried out).",
          ],
          [
            "Clicks and late code need two more:",
            "the browser’s error and unhandledrejection events (MDN, tried out).",
          ],
          [
            "Report each one once.",
            "componentDidCatch and onCaughtError were both called for the same error (tried out). Choose one of them.",
          ],
          [
            "The component stack says where,",
            "but production builds shorten the names. Keep the source maps, and let your error tool read them (general).",
          ],
        ),
      ],
      example: [code("text", "Five places to listen", exampleCode.whoSawIt)],
    },
  ),

  // ----- Scenario: try again, and again ---------------------------------------------------------
  "remembers-the-fall": step(
    "It remembers the fall",
    "The Shop server is down for a moment (“down ✗”), and the Reviews box keeps the answer that it got (“kept: 503 ✗”). The net shows its words (“sorry, no reviews”). A minute later, the server’s back (“back ✓”). Kai asks for another try, but the box only looks at the old answer (“still 503 ✗”). Nobody has asked the server (“nobody asked me”), so it doesn’t matter how often Kai tries (“it never works ✗”).",
    {
      body: [
        p(
          "The artist fell because the lamp was off. The lamp’s been on again for ages, but the artist still has both eyes shut. “It’s dark! I can’t jump!”",
        ),
      ],
      example: [
        p(
          "Calling the shop again and again, when all you hear is yesterday’s message on your own phone.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Remembering is on purpose.",
            "The box reads the same promise each time it’s drawn. Without that, it would ask the server again on every drawing (general).",
          ],
          [
            "But it remembers failures, too.",
            "The server was well again, and “Try again” failed at once, without a single new request (tried out).",
          ],
          ["lazy() does the same", "with code that couldn’t be downloaded (tried out)."],
        ),
      ],
      example: [code("text", "It keeps the failed answer, too", exampleCode.remembersTheFall)],
    },
  ),

  "forget-it-first": step(
    "Forget it first",
    "The Reviews box still has the old answer (“kept: 503 ✗”). Kai asks for another try, and this time, the box throws the old answer away first (“thrown away”). It asks the server again (“asked again ✓”), and here are the reviews (“4.6 stars ✓”). Kai’s happy (“it works ✓”).",
    {
      body: [
        p("“Open your eyes!” calls the clown. The artist looks. “Oh, it’s light!” And jumps."),
      ],
      example: [p("To see today’s weather, you turn the page of the calendar first.")],
    },
    {
      body: [
        leadInList(
          [
            "Clear the failed answer first, and then the net.",
            "The server got a second request, and the reviews came (tried out).",
          ],
          [
            "This app does it, too.",
            "Each lesson is downloaded when you open it. If that fails, “Try again” forgets the failed download first (this app).",
          ],
          ["In Next.js, retry() does both", "(Next.js docs)."],
        ),
      ],
      example: [code("text", "Forget, and then try again", exampleCode.forgetItFirst)],
    },
  ),

  // ----- Scenario: the error that came along ----------------------------------------------------
  "same-error": step(
    "Another page, the same error",
    "The kettle’s reviews break (“kettle: broke ✗”), and the net shows its words (“sorry, no reviews”). Kai opens the teapot’s page (“now the teapot”). Its reviews are fine (“teapot: all fine”), but the net is still showing the same words (“still no reviews ✗”). Kai can’t see why (“here, too?”).",
    {
      body: [
        p(
          "One artist fell, so the clown holds up a sign: “No trapeze today”. The next artist is ready, and doing very well! But the clown is still holding up the sign.",
        ),
      ],
      example: [p("The “Wet paint” sign that’s still on the bench a week later.")],
    },
    {
      body: [
        leadInList(
          [
            "It’s the same net.",
            "As long as a component stays in the same place, React keeps its state (general). So the net still remembers the kettle’s error, and the teapot’s reviews weren’t drawn at all (tried out).",
          ],
          ["It looks as if everything’s broken,", "although only one product is (general)."],
        ),
      ],
      example: [code("text", "One net for every product", exampleCode.sameError)],
    },
  ),

  "new-net": step(
    "A new net for each page",
    "The kettle’s reviews break again (“kettle: broke ✗”), and Kai opens the teapot’s page (“now the teapot”). This time, it gets a net of its own (“new net: teapot”), and that one hasn’t seen anything break. The reviews are drawn (“4.8 stars ✓”), and Kai can read them (“there they are ✓”).",
    {
      body: [p("Each artist gets a new sign, and a new sign is empty. So the show goes on.")],
      example: [p("A clean plate for each course.")],
    },
    {
      body: [
        leadInList(
          [
            "Give the net a key.",
            "With another key, React makes a new net, and the teapot’s page was drawn (tried out).",
          ],
          [
            "Everything inside starts from nothing, too,",
            "so put the key on a small net, and not around the whole page (general).",
          ],
          [
            "Others do it for you:",
            "catchError in Next.js clears the error when you go to another page (Next.js docs), and react-error-boundary has resetKeys for this (its README).",
          ],
        ),
      ],
      example: [code("text", "Another product, another net", exampleCode.newNet)],
    },
  ),
};
