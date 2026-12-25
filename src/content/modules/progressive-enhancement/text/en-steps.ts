import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Progressive Enhancement module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/progressive-enhancement.md (approved 2026-12-25).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Bake the cake -----
  "only-candles": step(
    "Only candles",
    "Kai’s phone asks for the kettle’s page. The HTML comes at once, but it’s empty (“nothing in it yet”). The script draws everything (“I’ll draw the page”), and Kai sees the kettle (“kettle ✓”). Then Kai tries the old tablet, in the garden, where the connection’s bad. The same empty HTML comes, but the script doesn’t (“lost on the way ✗”). So there’s nothing to see at all (“blank page ✗”).",
    {
      body: [
        p(
          "It’s a birthday! Somebody brings candles. Pretty ones! But where’s the cake? “Oh,” they say, “the cake comes out of the candles.” And today the candles won’t light. So nobody gets anything.",
        ),
      ],
      example: [p("A book that you can only read with a special lamp. No lamp, no story.")],
    },
    {
      body: [
        leadInList(
          [
            "Progressive enhancement:",
            "give everybody the content and the things that matter most, and add the best experience for browsers that can run it (MDN).",
          ],
          [
            "An empty page has one single hope.",
            "With its script blocked, the test page stayed blank. The same page with real HTML showed everything (tried out).",
          ],
          [
            "Hardly anybody switches JavaScript off.",
            "Scripts go missing for other reasons: a bad connection, a company’s firewall, a browser extension, or a bug (GOV.UK).",
          ],
          [
            "A count from 2013:",
            "about 1.1 % of the visits to a UK government site had no working JavaScript, and only 0.2 % because it was off or not supported (GDS blog).",
          ],
          [
            "It’s an order of work,",
            "and not a list of old browsers: first the content, then the looks, then the extras (general).",
          ],
        ),
      ],
      example: [code("text", "An empty page, and a real one", exampleCode.onlyCandles)],
    },
  ),

  "plain-cake": step(
    "A plain cake",
    "The tablet asks again, and this time the Shop server puts the kettle into the HTML (“kettle, price, links”). The script’s still missing (“not here yet”), but Kai can read everything (“I can read it ✓”). Kai taps the link to the reviews, and the browser fetches the next page by itself (“reviews ✓”).",
    {
      body: [
        p(
          "This time, somebody bakes a cake first. It’s plain. No icing, no candles. But it’s a cake! You can eat it, and it tastes good.",
        ),
      ],
      example: [p("A letter without a picture on it still tells you the news.")],
    },
    {
      body: [
        leadInList(
          [
            "HTML can do a lot by itself:",
            "headings, pictures, links, forms, and boxes that open and close with <details> (general).",
          ],
          [
            "A link is a link.",
            "With the script blocked, <a href> still led to the reviews (tried out). A <div> that’s only clickable through a script leads nowhere, and a keyboard can’t reach it either (general).",
          ],
          [
            "The words must be in the HTML that the server sends.",
            "That can happen on each request, or once when the site is built. Server-Side Rendering and Static Site Generation will have the details.",
          ],
          [
            "Let the script wait its turn.",
            "With defer, it’s fetched while the page is being read, and runs when that’s done (MDN).",
          ],
          [
            "More people gain from it:",
            "a page that makes sense as plain HTML is a good start for screen readers and search engines, too (general).",
          ],
        ),
      ],
      example: [code("text", "The browser knows what a link is", exampleCode.plainCake)],
    },
  ),

  "real-button": step(
    "A button that needs no help",
    "Buy is a real form now (“a real form”), and the script isn’t needed (“not needed for this”). Kai forgets to say how many, and the browser asks (“how many? fill it in”). Kai types 2 and taps Buy. The order goes straight to the Shop server (“2 kettles, sold ✓”), and a new page comes back (“thank you ✓”).",
    {
      body: [
        p(
          "You’d like a slice. Do you need a machine for that? No! You hold out your plate and say, “Please.” That’s always worked.",
        ),
      ],
      example: [p("A door with a handle. It opens even when the doorbell’s broken.")],
    },
    {
      body: [
        leadInList(
          [
            "A form knows where to send its fields,",
            "and how: action and method. With the script blocked, the order arrived as item=kettle&n=2 (tried out).",
          ],
          [
            "The browser checks the simple things.",
            "With required, an empty field was never sent, and the browser asked for it in its own words (tried out).",
          ],
          [
            "The server checks everything again.",
            "Anybody can send a request without the page. An order for −1 kettles got a 400 (tried out).",
          ],
          [
            "After an order, send the browser to another page",
            "with 303 See Other. Then loading that page again didn’t order a second time (tried out).",
          ],
          [
            "A button outside a form does nothing by itself",
            "(general). If it has to work early, give it a form.",
          ],
        ),
      ],
      example: [code("text", "A form that needs no script", exampleCode.realButton)],
    },
  ),

  // ----- Chapter 2: Icing and candles -----
  "icing-on-top": step(
    "Icing on top",
    "Now the page gets its looks. The CSS has something simple, and something new (“two columns, if you can”). Kai’s phone knows how that works (“two columns ✓”). The Old tablet doesn’t, and it just carries on reading (“skip what you don’t know”). It shows one thing under the other (“one under the other ✓”). Nobody sees an error.",
    {
      body: [
        p(
          "Now for the icing! One cake gets roses made of sugar. The other gets a little powdered sugar, because there’s no time for roses. Both are cakes, and both look lovely.",
        ),
      ],
      example: [
        p("A colouring book. With one pencil or with twenty, it’s still the same picture."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A browser skips the CSS that it doesn’t know,",
            "and keeps the rest. An unknown colour left the one before it in place, and an unknown property did no harm (tried out).",
          ],
          [
            "So write the simple value first,",
            "and then the new one. The last one that the browser understands wins (tried out).",
          ],
          [
            "@supports asks first.",
            "Everything inside counts only if the browser knows that feature. @supports not is for the others (tried out).",
          ],
          [
            "Careful with lists of selectors:",
            "one that the browser doesn’t know switches off the whole rule (GOV.UK). Inside :is(), only that one was skipped (tried out).",
          ],
          [
            "It needn’t look the same everywhere.",
            "It has to be readable, and it has to work (general).",
          ],
        ),
      ],
      example: [code("text", "One under the other, or side by side", exampleCode.icing)],
    },
  ),

  "ask-dont-guess": step(
    "Ask, don’t guess",
    "The script would like to show the kettle in 3D. First, it asks the wrong question (“which browser are you?”). The Old tablet gives a wrong answer (“I’m a new one!”), and gets a 3D kettle that it can’t show (“an empty box ✗”). Then the script asks a better question (“can you do 3D?”). The tablet can’t, and keeps its photo (“no. A photo ✓”). Kai’s phone can (“yes! 3D ✓”).",
    {
      body: [
        p(
          "“You’re five, so you like strawberries!” Not true! Some children who are five don’t like them at all. Don’t guess. Just ask: “Would you like strawberries?”",
        ),
      ],
      example: [p("A shoe shop doesn’t ask your name. It asks you to try the shoe on.")],
    },
    {
      body: [
        leadInList(
          [
            "Feature detection:",
            "ask whether the browser can do it (MDN). A list of browsers is out of date the next day (general).",
          ],
          [
            "A browser can say anything about itself.",
            "One that called itself Internet Explorer 6 had fetch and <dialog> (tried out).",
          ],
          [
            "Being there isn’t the same as working.",
            "With 3D switched off, WebGL2RenderingContext was still there, but asking for a 3D canvas gave null (tried out). If you can, try the thing itself.",
          ],
          [
            "A new word can’t be asked about.",
            "One line that the browser can’t read stops its whole script (GOV.UK), but not the next one (tried out). Build tools translate new JavaScript into older JavaScript for that reason (general).",
          ],
          [
            "A polyfill adds a missing feature",
            "with JavaScript (MDN). Bring your own copy: in 2024, a well-known site for polyfills started to send harmful code (Cloudflare).",
          ],
        ),
      ],
      example: [code("text", "The browser’s name, or what it can do", exampleCode.askDontGuess)],
    },
  ),

  "script-lends-a-hand": step(
    "The script lends a hand",
    "Kai buys on the phone. The script’s there, and it takes over the form (“I’ll take it from here”). It sends the order by itself, and the page stays where it is (“ordered, no new page ✓”). The Old tablet does it the plain way, straight from the form (“thank you ✓”). For the Shop server, it’s one and the same thing (“same order, same door”).",
    {
      body: [
        p(
          "You can walk to the cake and get a slice. Or your big sister brings you one, and you can stay in your seat. It’s nicer, but it’s the same cake!",
        ),
      ],
      example: [p("Stairs and a lift. Both go to the same floor.")],
    },
    {
      body: [
        leadInList(
          [
            "The form stays the boss.",
            "The script reads the address and the fields from it, so there’s only one place to change them (general).",
          ],
          [
            "The server got exactly the same text",
            "both ways: item=kettle&n=2 (tried out). One address means that prices, limits and checks are only written once.",
          ],
          [
            "The answer can differ.",
            "The script asks for JSON with an Accept header, and a browser gets its next page (tried out).",
          ],
          [
            "A script that takes over has more to do:",
            "say that something’s happening, show errors, and tell screen readers. The browser did all that for you (general). See Fallback UI.",
          ],
          [
            "What’s it for?",
            "No jump to the top, no flash of a new page, and what Kai typed elsewhere stays (general).",
          ],
        ),
      ],
      example: [code("text", "The script sends the form’s own fields", exampleCode.lendAHand)],
    },
  ),

  // ----- Chapter 3: A slice for everybody -----
  "tapped-too-soon": step(
    "Tapped too soon",
    "Kai’s phone is new, but today the connection is slow. The page is there, and the script isn’t (“still on the way”). Kai taps Buy at once. The button only works with the script, so nothing happens (“I tapped! Hello? ✗”). Then the same page comes with a real form (“a real form”). Kai taps too soon again, and the browser sends the order by itself (“bought ✓”).",
    {
      body: [
        p(
          "The cake’s on the table, but the candles aren’t lit yet. Can you have a slice already? If the grown-ups say, “Wait for the candles!”, you sit and wait. If they say, “Go on!”, you’re already eating.",
        ),
      ],
      example: [
        p(
          "A shop with the lights on, but nobody at the till yet. You can look, but you can’t pay.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Everybody’s without a script for a moment.",
            "The page can be seen first, and its script comes later, sometimes much later (React). Making the page work is called hydration.",
          ],
          [
            "A plain button lost the tap.",
            "The script came 1.5 seconds later, and never heard of it. A form sent the order at once (tried out).",
          ],
          [
            "In React, it’s the same:",
            "a tap on a button with onClick was lost. A form with an address and onSubmit was sent by the browser (tried out).",
          ],
          [
            "A React form with a function as its action",
            "kept the tap, and did the work when the script arrived. If the script never came, nothing happened (tried out).",
          ],
          [
            "A Server Action in a Server Component",
            "is sent even before JavaScript has loaded, or without it. In a Client Component, the order waits in a queue until the page is ready (Next.js).",
          ],
        ),
      ],
      example: [code("text", "In React: lost, or sent", exampleCode.tooSoon)],
    },
  ),

  "blow-out-the-candles": step(
    "Blow out the candles",
    "Before the page goes out, the shop’s people switch the script off and try everything (“off, to try it out”). Reading, looking around and buying all work (“read, look, buy ✓”). The 3D kettle doesn’t (“no 3D here”). That’s fine, because there’s a photo and a sentence (“a photo and words ✓”). From now on, a test does that for them (“a test, every time ✓”).",
    {
      body: [
        p(
          "Before the guests come, blow out the candles and have a look. Is there still a cake? Yes? Then you can light them again. Happy birthday!",
        ),
      ],
      example: [p("Switch off the car’s satnav for a moment. Do you still know the way?")],
    },
    {
      body: [
        leadInList(
          [
            "Write down what must work without a script:",
            "read, find, buy. It’s the same list as in Graceful Degradation, but this time you build it first (general).",
          ],
          [
            "Try it for real.",
            "Browsers can switch JavaScript off in their developer tools. Playwright can do it for a whole test, with javaScriptEnabled: false (tried out).",
          ],
          [
            "Block the script as well.",
            "“Switched off” and “didn’t arrive” aren’t the same: <noscript> only showed its message for the first (tried out).",
          ],
          [
            "Not everything has a plain version.",
            "A photo editor or a 3D scene needs a script. Offer what you can, such as a table instead of a chart (GOV.UK). In this app, the lesson’s text can be read without JavaScript, but the 3D scene can’t be shown (tried out).",
          ],
          [
            "Is it worth it?",
            "For a shop, a form or a page to read, it’s cheap if you start with it, and expensive if you add it later (general). Every UK government service has to be built like this (GOV.UK).",
          ],
        ),
      ],
      example: [code("text", "A test without JavaScript", exampleCode.blowOut)],
    },
  ),

  // ----- Scenario: half a script -----
  "taken-over": step(
    "Taken over, and then gone",
    "The script arrives and takes over the Buy button first (“the button’s mine!”). A moment later, it crashes (“crashed ✗”). Kai taps Buy. The form would like to send the order, but it isn’t allowed to any more (“I’m not allowed to ✗”). Nothing happens (“Buy does nothing ✗”). That’s worse than no script at all.",
    {
      body: [
        p(
          "“I’ll carry the cake!” says your brother, and takes it off the table. Then he sees a cat, and off he goes. Now where’s the cake?",
        ),
      ],
      example: [p("Somebody says “I’ll tell her!”, and then forgets.")],
    },
    {
      body: [
        leadInList(
          [
            "preventDefault() tells the browser not to send.",
            "After that, the script has to do it. When it crashed right after taking over, Buy did nothing (tried out).",
          ],
          [
            "Half a script is worse than none:",
            "without any, the form would have worked (tried out).",
          ],
          [
            "It’s easy to miss,",
            "because the page looks perfect. Only the taps go nowhere (general).",
          ],
        ),
      ],
      example: [code("text", "Takes over first, and then crashes", exampleCode.takenOver)],
    },
  ),

  "take-over-last": step(
    "Take over last",
    "Now the script gets everything ready first (“first, get ready”). It crashes again (“crashed ✗”), but it hasn’t touched the button yet. So the form still sends the order (“then I’ll send it”), and Kai has a kettle (“bought ✓”).",
    {
      body: [
        p(
          "First put your shoes on, open the door, and look for the cat. And only then, pick up the cake!",
        ),
      ],
      example: [p("Don’t let go of the old rope until you’re holding the new one.")],
    },
    {
      body: [
        leadInList(
          [
            "Get everything ready, and take over in the last line.",
            "The same crash, but Buy worked (tried out).",
          ],
          [
            "Give the job back if it goes wrong later.",
            "form.submit() sent the order the plain way (tried out).",
          ],
          [
            "But only if nothing’s been sent yet,",
            "or Kai gets two kettles. An order number that stays the same makes it safe: see Idempotency.",
          ],
          ["Report the crash,", "or nobody will know that the extra is gone (general)."],
        ),
      ],
      example: [code("text", "Takes over in the last line", exampleCode.takeOverLast)],
    },
  ),

  // ----- Scenario: nobody tried the plain way -----
  "one-language": step(
    "The server learned only one language",
    "The shop has a new server. The script sends its orders as JSON, and that’s all the server knows (“I only read JSON”). On Kai’s phone, it works (“ordered ✓”), so everybody’s happy. But on the Old tablet, the plain form gets an error (“error 415 ✗”). The form’s still there, and looks as good as ever (“looks fine to me”).",
    {
      body: [
        p(
          "Grandpa asks for a slice: “Please!” But the new helper only understands “Cake, now!” So Grandpa gets nothing, and he asked so nicely.",
        ),
      ],
      example: [p("The emergency exit is behind a new cupboard.")],
    },
    {
      body: [
        leadInList(
          [
            "A form can’t send JSON.",
            "It sends its fields as application/x-www-form-urlencoded, or as multipart/form-data for files (general). The server that only knew JSON answered 415 Unsupported Media Type (tried out).",
          ],
          [
            "Nobody in the team saw it,",
            "because everybody in the team has a new phone and a fast connection (general).",
          ],
          [
            "A plain way that nobody uses breaks quietly,",
            "as in “Practise in the dark” in Graceful Degradation.",
          ],
        ),
      ],
      example: [code("text", "A server that only reads JSON", exampleCode.oneLanguage)],
    },
  ),

  "one-door": step(
    "One door for both",
    "The Shop server reads both now (“form or JSON: both ✓”). Kai buys on the phone (“ordered ✓”) and on the tablet (“thank you ✓”). And there’s a test for each way (“tested both ways ✓”), so it stays like that.",
    {
      body: [
        p(
          "The helper learns to listen to everybody. And before each party, Grandpa comes for a slice first. Just to be sure!",
        ),
      ],
      example: [p("A post office that takes parcels at the counter and from the box outside.")],
    },
    {
      body: [
        leadInList(
          [
            "Read both kinds, and then do the same with them:",
            "one function checks the order and sells the kettle (tried out).",
          ],
          [
            "Or let the script send the form’s kind,",
            "as in step 6. Then there’s only one kind to read, and that’s the simplest answer (tried out).",
          ],
          ["Two tests are enough:", "one with the script, and one without it (general)."],
          [
            "Count the plain orders",
            "in the real shop. If there are suddenly none, or very many, something’s broken (general).",
          ],
        ),
      ],
      example: [code("text", "One address, both kinds", exampleCode.oneDoor)],
    },
  ),
};
