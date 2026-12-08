import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode, marks } from "./shared";

/**
 * Content Security Policy module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/content-security-policy.md (approved 2026-12-08).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: The guest list -----------------------------------------------------------------
  everyone: step(
    "Everyone gets in",
    "Ana opens the lamp’s page. The browser fetches the chat box from the helper site (“chat: runs”), and then the bad script from the attacker’s site (“bad script ran!”). To the browser, they’re all the same.",
    {
      body: [
        p(
          "It’s Ana’s birthday party, and the door is wide open. Her friends come in. The magician comes in. And a naughty child, who nobody invited, comes in too and eats the cake. The doorman doesn’t know who’s who.",
        ),
      ],
      example: [p("A school without a gate.")],
    },
    {
      body: [
        list(
          [
            "A browser runs every script it finds in a page",
            "it can’t know which ones the shop meant to put there.",
          ],
          [
            "The bad one got in through a bug",
            "text that wasn’t escaped (the XSS module). It now has the rights of the shop’s own code.",
          ],
          ["What a Content Security Policy (CSP) does", "it tells the browser the difference."],
          [
            "It’s a second lock",
            "it doesn’t remove the bug, but makes it much harder to use (OWASP). Escaping still comes first.",
          ],
        ),
      ],
      example: [code("text", "Three scripts in one page", exampleCode.everyone)],
    },
  ),

  "the-list": step(
    "The list",
    "Now the shop sends a list along with the page (“list: shop + helper”). The shop’s script and the chat box run (“chat: runs”). For the bad script, the browser doesn’t even go to fetch it (“not on the list”).",
    {
      body: [
        p(
          "Ana’s mum writes a guest list and gives it to the doorman. “Ana’s friends and the magician. Nobody else!” The naughty child comes to the door. The doorman looks at his list: “Sorry, you’re not on it.”",
        ),
      ],
      example: [p("The list of people who may pick you up from kindergarten.")],
    },
    {
      body: [
        list(
          [
            "It’s a response header",
            "each rule (directive) names a kind of thing, and where it may come from.",
          ],
          [
            "script-src 'self' https://helper.example",
            "this allows scripts from the shop’s own origin and from the helper.",
          ],
          [
            "Inline code is out, too",
            "with a script-src, the browser also refuses code inside the page itself, onclick and onerror code, javascript: links and eval(). That matters most, because it’s one of the most common ways in (MDN).",
          ],
          ["Send it with every response", "not only with the home page (OWASP, MDN)."],
        ),
      ],
      example: [code("http", "Scripts from two places", exampleCode.theList)],
    },
  ),

  "more-than-scripts": step(
    "More than scripts",
    "Suppose a bad script runs after all (“one got in”). It wants to send what it read to the attacker’s site. The browser stops it (“may not send there”). A picture from the helper site is fine (“picture: allowed”).",
    {
      body: [
        p(
          "The list also says what may go out of the house. Friends may carry a balloon home. But the presents stay here! And the doorman checks every bag.",
        ),
      ],
      example: [p("A library. You’re welcome to come in, but the books beep at the door.")],
    },
    {
      body: [
        list(
          [
            "There’s a directive for each kind",
            "img-src (pictures), style-src, font-src, frame-src, and connect-src for where fetch() may send things.",
          ],
          [
            "default-src covers those you leave out",
            "but not all of them: base-uri, form-action and frame-ancestors need a line of their own.",
          ],
          [
            "Three lines that cost nothing",
            "object-src 'none' (no plug-ins), base-uri 'none' (nobody changes where your scripts load from), form-action 'self' (forms go home).",
          ],
          [
            "Don’t count on it to keep data in",
            "a script that runs can find another way out. Stopping it from running matters more.",
          ],
          [
            "frame-ancestors",
            "this says who may show your page in a frame (the Clickjacking module).",
          ],
        ),
      ],
      example: [code("http", "A longer list", exampleCode.moreThanScripts)],
    },
  ),

  // ----- Chapter 2: Who's on the list? -------------------------------------------------------------
  addresses: step(
    "Addresses aren’t enough",
    "The list is the same as before (“list: shop + helper”). But this time, the attacker’s review points to a script on the helper site, which anyone may upload to. The address is allowed (“address: on the list”), so the browser fetches it and it runs (“bad script ran!”).",
    {
      body: [
        p(
          "The list says: “Everyone from Hill Street may come in.” Ana’s friend lives there, so that’s nice. But the naughty child lives there too! The doorman only looks at the street.",
        ),
      ],
      example: [p("Letting in everyone who comes by the school bus.")],
    },
    {
      body: [
        list(
          [
            "An address says where a script is, not what it does",
            "if anyone can upload to that server, as with a public library of scripts, then so can an attacker.",
          ],
          [
            "Such lists grow",
            "MDN quotes a case where one analytics service alone needed 187 addresses.",
          ],
          [
            "Most can be got around (web.dev)",
            "that’s why MDN, OWASP and web.dev all recommend a strict CSP instead: mark the script itself, not the address.",
          ],
          ["Addresses are still fine for pictures and fonts", "they can’t run anything."],
        ),
      ],
      example: [code("text", "What this list lets in", exampleCode.addresses)],
    },
  ),

  wristband: step(
    "A new wristband every time",
    "The shop makes up a secret word, puts it on its own scripts, and tells the browser (“wristband: 4Xb2”). The marked scripts run (“chat: runs”). The bad script has no mark, so it stays out (“no wristband”). Ana opens the page again, and the word is a new one (“wristband: 9Km7”).",
    {
      body: [
        p(
          "No more list. Now every guest gets a wristband from Ana’s mum, and the doorman checks the colour. Today it’s blue. Tomorrow it’s green, so nobody can use an old one. The naughty child hasn’t got one.",
        ),
      ],
      example: [p("A wristband at a swimming pool. It’s a different colour each day.")],
    },
    {
      body: [
        list(
          [
            "A nonce is a random word",
            "it’s new for every response. It’s in the header, and on each script that the shop’s own template writes. If they match, the script runs.",
          ],
          [
            "The attacker can’t guess it",
            "the review was written before the word existed. Use at least 128 random bits (web.dev).",
          ],
          [
            "It works for your own inline scripts too",
            "but not for onclick code: use addEventListener.",
          ],
          [
            "Let the template add it",
            "a program that adds the word to every script tag also adds it to the attacker’s (OWASP).",
          ],
          [
            "It needs a page that’s built for each visit",
            "for ready-made pages there’s a hash (step 8).",
          ],
        ),
      ],
      example: [code("http", "The same word, twice", exampleCode.wristband)],
    },
  ),

  "bring-guests": step(
    "Guests who bring guests",
    "The chat box runs, and wants to load a second script. That one has no wristband (“2nd script: stopped”), so the chat doesn’t work. The shop adds one word to the policy (“guests may bring guests”). Now the second script runs (“chat: works ✓”), and the bad one still doesn’t (“no wristband”).",
    {
      body: [
        p(
          "The magician has a wristband. But his rabbit hasn’t! The doorman stops the rabbit, and there’s no magic show. So Ana’s mum says: “Whoever has a wristband may bring their own helpers.” The rabbit is in. The naughty child, who nobody brings, is still out.",
        ),
      ],
      example: [p("A plumber with a key card, who lets in a colleague.")],
    },
    {
      body: [
        list(
          [
            "'strict-dynamic' passes the trust on",
            "a script with the right nonce may load others.",
          ],
          [
            "It switches address lists off",
            "'self', hosts and 'unsafe-inline' are then ignored in script-src (MDN).",
          ],
          [
            "It’s a trade-off (MDN)",
            "if a trusted script builds script addresses out of other people’s text, the attacker is in. So invite only scripts that you trust.",
          ],
          ["Browser support", "all modern browsers know it (web.dev)."],
        ),
      ],
      example: [code("http", "A strict policy", exampleCode.bringGuests)],
    },
  ),

  // ----- Chapter 3: In a real app ------------------------------------------------------------------
  "try-first": step(
    "Try it first",
    "The shop sends its new policy as a test (“test: stops nobody”). Everything still runs, and the browser writes to the shop what it would have stopped (“would stop: chat”). The shop had forgotten the chat box. It fixes the policy and switches it on (“for real ✓”). The chat box runs, and the bad script doesn’t (“no wristband”).",
    {
      body: [
        p(
          "Before the party, they practise. The doorman stops nobody. He only writes down whom he would have stopped. Ana’s mum reads his notes: “Oh dear, Grandma! I forgot Grandma.” She gives her a wristband. Now the party can start.",
        ),
      ],
      example: [p("A fire drill. There’s no fire, but you find out which door is stuck.")],
    },
    {
      body: [
        list(
          [
            "Content-Security-Policy-Report-Only",
            "this header reports and blocks nothing. So it doesn’t protect you either: the bad script still runs during the test.",
          ],
          [
            "Where do the reports go?",
            "Name an address with report-to, and add the older report-uri for browsers that don’t know it yet.",
          ],
          ["Expect noise", "browser extensions cause reports as well (web.dev)."],
          [
            "You can send both headers",
            "a loose policy that’s on, and a stricter one that’s being tested (OWASP).",
          ],
          ["Check the result", "use CSP Evaluator or Lighthouse."],
        ),
      ],
      example: [code("http", "A policy on trial", exampleCode.tryFirst)],
    },
  ),

  "next-app": step(
    "In a Next.js app",
    "First, a page that’s built for each visit. The shop makes a new nonce (“built now: nonce”), and it fits (“nonce matches ✓”). Then a ready-made page, the same for everybody. It can’t have a new nonce, so the shop sends fingerprints instead (“ready-made: hash”), and they fit (“hash matches ✓”). The bad script’s fingerprint isn’t there (“no match”).",
    {
      body: [
        p(
          "At a small party, Ana’s mum ties a wristband on every guest. At a very big one, there’s no time. So she gives the doorman photos of all her guests. He looks at each face: “Yes, I know you. Come in!”",
        ),
      ],
      example: [p("A ticket with your name on it, or a guard who knows your face.")],
    },
    {
      body: [
        list(
          [
            "Nonce",
            "create it in proxy.ts. Next.js reads it from the header and puts it on its own scripts. The price: every page has to be rendered per visit, so no static pages, no ISR and, by default, no CDN cache.",
          ],
          [
            "Hash",
            "a fingerprint of the script’s content. It stays the same, so it fits static pages. But if one letter of the script changes, so does the hash.",
          ],
          [
            "Next.js can write fingerprints",
            "that’s experimental.sri, and, as the name says, still experimental.",
          ],
          [
            "Read the examples carefully",
            "the one “without nonces” in the Next.js guide allows 'unsafe-inline'. It’s a start, but it doesn’t stop injected inline code.",
          ],
          [
            "This app is an example",
            "archi-verse is static and has inline scripts, so it would need hashes.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Which mark for which page?",
          marks("built for each visit", "ready-made, cached"),
        ),
      ],
    },
  ),

  // ----- Scenario: the quick fix -------------------------------------------------------------------
  "just-make-it-work": step(
    "Just make it work",
    "The chat box has a bit of inline code, which the list doesn’t allow (“chat: broken”). Someone looks it up and adds 'unsafe-inline' (“inline: all allowed”). The chat works (“chat: works ✓”). And so does a bad review’s inline code (“bad code ran!”).",
    {
      body: [
        p(
          "The clown was stopped at the door. “He’s in a costume, that’s fine,” says Dad. “Just let in everyone with a costume!” Guess what the naughty child is wearing.",
        ),
      ],
      example: [p("Taking the battery out of the smoke alarm, because it beeps when you cook.")],
    },
    {
      body: [
        list(
          [
            "'unsafe-inline' allows both",
            "the browser can’t tell the chat’s inline code from the attacker’s. MDN says it defeats much of the purpose of having a CSP.",
          ],
          ["The fix", "give that one script a nonce or a hash, or move it into a file."],
          [
            "If there’s a nonce or a hash as well",
            "modern browsers ignore 'unsafe-inline', so it can stay for very old ones.",
          ],
          ["'unsafe-eval' is different", "that one still counts (MDN)."],
        ),
      ],
      example: [code("text", "Mark the one script instead", exampleCode.quickFix)],
    },
  ),

  // ----- Scenario: the wristband that never changed ------------------------------------------------
  "same-word": step(
    "The same word every day",
    "A new word for each visit means that pages can’t be cached. So the shop uses the same word for everybody (“always: 4Xb2”). The attacker opens the page, looks at its source, and copies the word into a review (“copied: 4Xb2”). Now the bad script has the right mark (“wristband: 4Xb2?”), and runs (“bad script ran!”).",
    {
      body: [
        p(
          "The wristbands are always blue, because Mum bought a big bag of them. The naughty child sees that, goes to the shop, and buys a blue wristband.",
        ),
      ],
      example: [p("A secret knock that the whole street knows.")],
    },
    {
      body: [
        list(
          [
            "A nonce only works if nobody knows it",
            "if it’s in the settings, in a cached page, or calculated from the date, then anyone can read it.",
          ],
          ["The fix", "create it for each response, and don’t let a cache keep the page."],
          [
            "If you need the cache, use hashes",
            "they’re no secret, so it doesn’t matter who reads them.",
          ],
        ),
      ],
      example: [code("text", "A new one for each response", exampleCode.sameWord)],
    },
  ),
};
