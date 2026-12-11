import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Network Resilience module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/network-resilience.md (approved 2026-12-11).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: The road --------------------------------------------------------------------
  connected: step(
    "Connected, but not really",
    "Kai’s on a bus. The Wi-Fi sign is on (“connected ✓”), so Kai asks for the kettle (“still waiting…”). But nothing’s getting through, and the Shop server doesn’t hear a thing (“heard nothing”). So the page sends a tiny question, and only waits for two seconds. There’s no answer, and now it knows (“can’t reach the shop”).",
    {
      body: [
        p(
          "You look out of the window. The road’s there! So off you go. But round the corner there’s a great big puddle, and nobody can get past. Seeing a road isn’t the same as getting there. The only way to find out is to try.",
        ),
      ],
      example: [p("A phone that says it’s got a signal, but the message just won’t send.")],
    },
    {
      body: [
        leadInList(
          [
            "navigator.onLine only knows about the phone.",
            "false means that there’s no network. true doesn’t mean that the internet works, so MDN calls it “inherently unreliable”. With a server that never answered, it said true (tried out).",
          ],
          [
            "fetch() just waits.",
            "After two seconds, it hadn’t given up (tried out). Set a limit (Request Cancellation).",
          ],
          [
            "So try it.",
            "Ask your own server for something tiny. If it answers in time, the road’s open.",
          ],
          [
            "Check what came back.",
            "On some Wi-Fi, a sign-in page answers instead of the shop (general).",
          ],
        ),
      ],
      example: [code("text", "Is the road open?", exampleCode.connected)],
    },
  ),

  "three-roads": step(
    "Long, narrow or bumpy",
    "Now the Wi-Fi works, but badly. First, it’s a long road: even one word takes a while (“long: 0.4 s for a word”). Then it’s a narrow one: words are fine, but a big photo takes ages (“narrow: 8 s for a photo”). And then it’s bumpy: something falls off on the way (“bumpy: one got lost”), and has to be sent again (“here at last ✓”).",
    {
      body: [
        p(
          "There are three sorts of bad road. A long one: even a tiny parcel takes ages to get there. A narrow one: tiny parcels are fine, but a piano gets stuck. And a bumpy one: things fall off the back, and somebody has to go back for them.",
        ),
      ],
      example: [
        p(
          "A drinking straw. A very long one is slow to start. A very thin one is fine for a sip, but not for a milkshake. And one with a hole in it drips.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Long is latency:",
            "how long it takes to get there and back. With 400 ms of it, a 1 KB file took 421 ms (tried out). A faster line doesn’t make the road any shorter, and on most sites, this is the one that hurts (HPBN).",
          ],
          [
            "Narrow is bandwidth:",
            "how much fits at once. At 1 Mbit/s, 1 KB took 87 ms, but 1 MB took 8 seconds (tried out).",
          ],
          [
            "Bumpy is packet loss.",
            "What’s lost is sent again for you, but whatever’s behind it may have to wait (HTTP Protocol).",
          ],
          [
            "It changes all the time.",
            "On a phone, a measurement is out of date within a second or so (HPBN). So don’t measure once and keep the answer.",
          ],
        ),
      ],
      example: [code("text", "A small file, and a big one", exampleCode.threeRoads)],
    },
  ),

  // ----- Chapter 2: Ask for less ----------------------------------------------------------------
  "fewer-trips": step(
    "Fewer trips",
    "The page needs four things from the Shop server. It asks for one, waits for it, and only then asks for the next (“one by one: 1.7 s”). Then it tries again, and asks for all four at once (“four at once”). They all come back together (“together: 0.4 s ✓”).",
    {
      body: [
        p(
          "You need milk, bread, eggs and jam. You could walk to the shop for the milk, and walk home. And then walk to the shop for the bread, and walk home… Or you could get it all in one go!",
        ),
      ],
      example: [
        p("Telling the waiter everything you’d like, instead of calling them back four times."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Every trip is as long as the road.",
            "With 400 ms there and back, four requests took 1.7 seconds one after another, and 0.4 together (tried out).",
          ],
          [
            "Look for staircases.",
            "In DevTools’ Network panel, each request that waits for the one before it is a stair (general).",
          ],
          [
            "They’re easy to make:",
            "a page loads a script, which loads the kettle, which loads its price. Or let one server ask the others (Backend for Frontend).",
          ],
          [
            "Together has limits.",
            "Over HTTP/1.1, the browser sends about six at a time. Twenty took four trips’ time (tried out).",
          ],
        ),
      ],
      example: [code("text", "One by one, or together", exampleCode.fewerTrips)],
    },
  ),

  "pack-light": step(
    "Pack light",
    "On the narrow road, the Photo server sends a huge photo (“photo: 400 KB”), and Kai waits for it (“3.3 seconds…”). Next time, it sends one that’s the right size for a phone (“photo: 60 KB”), and it’s soon there (“0.5 seconds ✓”).",
    {
      body: [
        p(
          "It’s a long walk home, so don’t carry the piano! Take the little toy piano instead. And if somebody says, “My arms are tired”, give them even less to carry.",
        ),
      ],
      example: [p("Packing for a holiday. You take the tiny toothpaste.")],
    },
    {
      body: [
        leadInList(
          [
            "Send the size that’s needed.",
            "At 1 Mbit/s, a 400 KB photo took 3.3 seconds, and a 60 KB one half a second (tried out). Image Optimization will show how.",
          ],
          [
            "Don’t fetch what nobody can see.",
            'With loading="lazy", a photo far down the page wasn’t asked for (tried out).',
          ],
          [
            "Listen to “save data”.",
            "Somebody who has switched it on is asking for less. It’s still experimental (MDN).",
          ],
          [
            "effectiveType is only a hint.",
            "It’s a guess, from “slow-2g” to “4g”, and “4g” covers everything faster too. Firefox and Safari don’t have it (web.dev).",
          ],
        ),
      ],
      example: [code("text", "How much to send?", exampleCode.packLight)],
    },
  ),

  "bread-first": step(
    "Bread before toys",
    "Everything’s on the narrow road at once: photos, reviews, and somewhere behind them, the price. Kai can’t buy anything (“price: stuck behind”). Then the page says what matters most (“price and Buy: first”), and Kai can buy straight away (“ready to buy ✓”). The photos come next (“photos: second”), and the reviews come when they come (“reviews: last”).",
    {
      body: [
        p(
          "Your bag’s only small. So what goes in first? The bread, because everybody’s hungry! The toys can come home on the next trip.",
        ),
      ],
      example: [p("An ambulance. All the cars move over, and let it go first.")],
    },
    {
      body: [
        leadInList(
          [
            "Everything shares one road.",
            "A photo that nobody’s looking at slows down the price that everybody wants (general).",
          ],
          [
            "Tell the browser.",
            'With fetchpriority="high", the last of twelve pictures was asked for third, instead of about eleventh (tried out). Chrome, Firefox and Safari all have it (web.dev).',
          ],
          ["Ask for the extras later,", "once the important part is there (general)."],
          [
            "Make the important part need nothing else.",
            "If the price and the Buy button are in the page itself, they can’t be held up by a script (general). Core Web Vitals will show how to measure it.",
          ],
        ),
      ],
      example: [code("text", "What matters most?", exampleCode.breadFirst)],
    },
  ),

  // ----- Chapter 3: Expect bumps ----------------------------------------------------------------
  "lost-bag": step(
    "One lost bag",
    "The page asks all three servers. The kettle and its photos arrive, but the Reviews site is broken (“503 ✗”). The page gives up on everything (“nothing to show ✗”). Then it tries again, and treats each part separately. The Reviews site’s still broken, but now there’s a kettle to buy (“kettle ✓, reviews ✗”).",
    {
      body: [
        p(
          "You’re carrying three bags home, and one of them splits. Do you throw the other two away? Of course not! You take them inside, and you say, “The apples got lost. Shall I go back for some more?”",
        ),
      ],
      example: [p("A café that’s run out of soup doesn’t close. It just crosses out the soup.")],
    },
    {
      body: [
        leadInList(
          [
            "Promise.all is all or nothing.",
            "When one of four parts failed, the page had nothing to show. Promise.allSettled kept the other three (tried out).",
          ],
          [
            "Slow is broken, too.",
            "allSettled waits for the slowest one, and one that never answered kept it waiting. With a limit of a second on each, it was done in a second (tried out).",
          ],
          [
            "Give each part its own message,",
            "and its own “Try again” (general). Fallback UI and Graceful Degradation will go further.",
          ],
          [
            "Some parts you can’t do without.",
            "If the price is missing, don’t sell the kettle (general).",
          ],
        ),
      ],
      example: [code("text", "Each part on its own", exampleCode.lostBag)],
    },
  ),

  "carry-on": step(
    "Carry on where you stopped",
    "Kai’s old kettle is broken, and the shop would like to see it. So Kai sends a video (“video: 5 MB”). It’s more than halfway when the bus goes into a tunnel (“tunnel ✗”). When it comes out, the page doesn’t start again. It asks how much got there (“3 MB so far”), and sends the rest (“only 2 MB to go”), until it’s all there (“5 MB: got it ✓”).",
    {
      body: [
        p(
          "You’re halfway home with the shopping when it starts to rain, so you wait under a tree. When it stops, do you go all the way back to the shop, and start again? No! You carry on from the tree.",
        ),
      ],
      example: [p("A bookmark. You don’t have to start the book again every night.")],
    },
    {
      body: [
        leadInList(
          [
            "Send it in pieces.",
            "A 5 MB video was cut off after 3. Starting again, 8 MB had to travel. In ten pieces, 5 did (tried out).",
          ],
          [
            "Ask the server how far it got.",
            "It may have more than you think, because the answer can be what got lost (general).",
          ],
          [
            "For downloads, it’s built in.",
            "Range asks for the rest, and the answer’s a 206 (MDN). For uploads, there’s a standard on the way, but it’s still a draft (IETF, November 2026).",
          ],
          [
            "Time the silence, not the whole trip.",
            "A limit of 3 seconds cut off a slow download that was doing fine. A limit of 1.5 seconds with nothing new let it finish, and still noticed one that had stopped (tried out).",
          ],
        ),
      ],
      example: [code("text", "One piece at a time", exampleCode.carryOn)],
    },
  ),

  "road-changes": step(
    "The road changes",
    "Kai’s just opened another kettle when the bus stops, and Kai gets off. The Wi-Fi goes (“gone ✗”), and the request goes with it (“lost: try again”). But the phone finds another network (“connected ✓”). The page notices, and asks again that way (“here’s the kettle”). And here it is (“got it ✓”).",
    {
      body: [
        p(
          "Oh no, the road’s closed! But look, there’s a path across the field. So you go that way instead. You just have to notice, and set off again.",
        ),
      ],
      example: [p("A satnav. You miss a turning, and it finds you another way.")],
    },
    {
      body: [
        leadInList(
          ["Expect it.", "On a phone, losing the network is normal, not an exception (HPBN)."],
          [
            "What was on its way is lost.",
            "The page gets an error, such as “Failed to fetch” (tried out). HTTP/3 can sometimes carry on (HTTP Protocol).",
          ],
          [
            "Listen for online, but don’t rely on it.",
            "When the connections were cut, no event came at all (tried out). Try again when Kai comes back to the page, too.",
          ],
          ["Only repeat what’s safe.", "Reading is. Buying needs an ID first (Idempotency)."],
          [
            "Not all at once.",
            "A whole bus comes out of the tunnel together, so wait a random moment (Retry and Exponential Backoff).",
          ],
        ),
      ],
      example: [code("text", "Notice, and try again", exampleCode.roadChanges)],
    },
  ),

  // ----- Scenario: fast at the office -----------------------------------------------------------
  "fast-for-us": step(
    "It’s fast for us",
    "Today, Kai works for the shop, and tries the new page at the office (“office: 0.03 s ✓”). Everybody’s pleased. But on the bus, that same page is much too heavy (“long and narrow”), and most people give up (“17 seconds ✗”).",
    {
      body: [
        p(
          "You try your new roller skates on the living room floor. They’re perfect! Then you take them out on the bumpy road, and, oh dear.",
        ),
      ],
      example: [p("A raincoat that’s only ever been tried on indoors.")],
    },
    {
      body: [
        leadInList(
          [
            "The page was the same.",
            "Its 2 MB took 0.03 seconds with no limits, 2 on a good mobile network, and 17 on a bad one (tried out).",
          ],
          [
            "Yours is the best case:",
            "a fast computer, a fast network, and a server that’s close by (general).",
          ],
          ["Averages hide it.", "Look at your slowest visitors too (general)."],
        ),
      ],
      example: [code("text", "The same page", exampleCode.fastForUs)],
    },
  ),

  "in-the-rain": step(
    "Try it in the rain",
    "Now Kai makes the office network slow on purpose (“slow, on purpose”), and sees what everybody else sees (“17 seconds”). So the page gets lighter (“2 MB → 300 KB”), and it’s ready for a real bus (“3 seconds ✓”).",
    {
      body: [
        p(
          "If you want to know whether your boots let the water in, don’t wait for a storm. Go and stand in a puddle!",
        ),
      ],
      example: [p("A fire drill. You practise before there’s a fire.")],
    },
    {
      body: [
        leadInList(
          [
            "DevTools can slow your network down",
            "(Chrome docs), and so can an automatic test. It makes the road long and narrow, but its lost packets are for video calls (WebRTC).",
          ],
          ["With 300 KB, it took 3.3 seconds", "on the same bad network (tried out)."],
          ["Fail the test if it’s too slow,", "or it’ll creep back (general)."],
          [
            "Simulated isn’t real.",
            "Try a real phone on a real bus, and measure real visitors (general).",
          ],
        ),
      ],
      example: [code("text", "A slow network, on purpose", exampleCode.inTheRain)],
    },
  ),

  // ----- Scenario: the script that stopped the shop ---------------------------------------------
  "waiting-for": step(
    "Waiting for somebody else",
    "The Shop server sends the page (“here’s the page”). But its first line asks for a script from the Reviews site, and the Reviews site’s having a bad day (“no answer”). The browser waits for it before it shows anything. So Kai’s looking at nothing at all (“a blank page ✗”).",
    {
      body: [
        p(
          "Dinner’s on the table! But nobody’s allowed to eat until Uncle comes, and Uncle’s bus is late. So everybody sits there, hungry, looking at the food.",
        ),
      ],
      example: [p("A whole class that can’t set off, because one person’s lost a shoe.")],
    },
    {
      body: [
        leadInList(
          [
            "A plain script makes the browser stop",
            "reading the page until it’s arrived and run (MDN). It’s called parser blocking. With one that never answered, the page was still blank after three seconds (tried out).",
          ],
          ["You can’t mend it.", "It’s another company’s server (general)."],
          ["It’s quick when you test,", "so nobody notices until it isn’t (general)."],
        ),
      ],
      example: [code("text", "The first line of the page", exampleCode.waitingFor)],
    },
  ),

  "start-without": step(
    "Start without them",
    "Now the page asks for the script, but doesn’t wait (“here’s the page”). Kai sees the kettle straight away, and can buy it (“kettle and Buy ✓”). The Reviews site still hasn’t answered (“still no answer”), and it doesn’t matter.",
    {
      body: [p("Start eating! When Uncle comes, there’ll be a plate for him.")],
      example: [p("A train that leaves on time, even if somebody’s late.")],
    },
    {
      body: [
        leadInList(
          [
            "async and defer both let the page show",
            "(tried out), and web.dev says to use one of them for any script like this.",
          ],
          [
            "But defer still held up DOMContentLoaded, and async held up load",
            "(tried out). Code of yours that waits for those wouldn’t start.",
          ],
          ["Added after load,", "it held up nothing (tried out)."],
          ["Or keep your own copy of it,", "though it can go out of date (web.dev)."],
        ),
      ],
      example: [code("text", "If the script never comes", exampleCode.startWithout)],
    },
  ),
};
