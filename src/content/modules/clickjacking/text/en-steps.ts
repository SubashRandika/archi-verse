import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode, helps, oneClick, twoPages } from "./shared";

/**
 * Clickjacking module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/clickjacking.md (approved 2026-12-08).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: The trick ----------------------------------------------------------------------
  "page-in-page": step(
    "A page inside a page",
    "Ana opens her friend’s page (“a lamp blog”). It has a frame, and the frame fetches the shop’s page (“shows the shop”). Then Ana opens the trick page. It can do the same (“me too!”).",
    {
      body: [
        p(
          "Ana’s friend makes a scrapbook. She cuts a little window in a page, and puts a postcard from the shop behind it. Now you can see the postcard in her scrapbook! But it’s still the shop’s postcard.",
        ),
      ],
      example: [p("A shop window. You’re in the street, but you see into the shop.")],
    },
    {
      body: [
        list(
          [
            "An iframe shows a whole page inside another one",
            "maps, videos and payment forms often work like that.",
          ],
          [
            "The inner page is real and alive",
            "its own scripts run, its buttons work, and it talks to its own server.",
          ],
          [
            "The outer page can’t look inside",
            "they have different origins, so the same-origin policy keeps them apart (the CORS module).",
          ],
          [
            "But it decides how the frame looks",
            "how big it is, where it is, and whether you can see it at all.",
          ],
          ["By default, anyone may frame your page", "unless you say no (MDN)."],
        ),
      ],
      example: [code("text", "A page with a frame", exampleCode.pageInPage)],
    },
  ),

  "paper-underneath": step(
    "The paper underneath",
    "The trick page shows a nice button (“win a balloon!”). It has also loaded the shop’s page, and made it invisible (“you can’t see me”). Ana clicks on the balloon. The click goes right through to the shop’s button (“clicked: Order”), and the shop gets an order (“lamp ordered!”).",
    {
      body: [
        p(
          "A stranger gives Ana a birthday card: “Write your name here!” But under the card there’s a special paper that copies, and under that a letter: “I want ten lamps.” Ana sees only the card. She writes her name, and now it’s on the letter too.",
        ),
      ],
      example: [
        p(
          "You press hard with your pen, and the writing is on the next page of your notebook as well.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Two layers",
            "the trick page puts the shop’s real page into a frame, makes it see-through, and lays it exactly over its own button. Ana sees the lower layer and clicks on the upper one.",
          ],
          [
            "Nothing was broken into",
            "there’s no bug in the shop’s code and no foreign script in its page.",
          ],
          [
            "Everything that takes one click is at risk",
            "ordering, deleting, following, or giving an app access. That’s why OAuth sign-in pages must protect themselves (RFC 9700).",
          ],
          [
            "It’s also called UI redressing",
            "the attacker dresses your page up as something else.",
          ],
        ),
      ],
      example: [
        code("text", "One click, three views", oneClick("Ana sees", "She clicks", "The shop gets")),
      ],
    },
  ),

  believes: step(
    "Why the shop believes it",
    "The order arrives, and the shop checks it carefully. Is it Ana? (“cookie: Ana ✓”) Does it have the secret token? (“token ✓”) Did it come from the shop’s own page? (“own page ✓”) Everything’s fine, so it sends the lamp (“lamp ordered!”).",
    {
      body: [
        p(
          "The shop looks at the letter. Is Ana’s sticker on it? Yes. Is it her own writing? Yes. Is it our paper? Yes! “Then it’s all right.” Everything on it is real. Only Ana doesn’t know about it.",
        ),
      ],
      example: [
        p(
          "The bank checks your signature. But it can’t know what was lying on top when you signed.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A CSRF token doesn’t help",
            "the form in the frame is the shop’s own, so it has the right token.",
          ],
          [
            "Checking where it came from doesn’t help either",
            "the browser says Sec-Fetch-Site: same-origin, because the shop’s own page sent it.",
          ],
          [
            "The difference from CSRF",
            "there, the request is forged. Here the request is real, and only Ana’s intention is forged.",
          ],
          ["The trick page can’t read anything", "it doesn’t have to."],
          [
            "It needs Ana to be signed in, inside the frame",
            "here the cookie has SameSite=None, so it’s sent (step 6).",
          ],
        ),
      ],
      example: [code("http", "What the shop sees", exampleCode.believes)],
    },
  ),

  // ----- Chapter 2: Not in your frame --------------------------------------------------------------
  "nobodys-frame": step(
    "In nobody’s frame",
    "The shop now sends one more line with its page (“in nobody’s frame”). The trick page loads the shop again. The page arrives, but the browser doesn’t show it (“stays empty”). Ana clicks on the balloon, and that’s all she clicks on (“just a balloon”).",
    {
      body: [
        p(
          "The shop buys magic paper. As soon as something’s lying on top of it, all the writing disappears! The stranger puts his card on it. Ana writes her name, but underneath there’s nothing left to sign.",
        ),
      ],
      example: [p("A snail. Touch it, and it goes into its house.")],
    },
    {
      body: [
        list(
          [
            "One response header",
            "Content-Security-Policy: frame-ancestors 'none'. The page says who may frame it, and the browser obeys.",
          ],
          ["MDN and OWASP recommend 'none'", "unless somebody really has to frame your page."],
          ["Only as a header", "in a meta tag, it’s ignored. And default-src doesn’t cover it."],
          ["On every HTML page", "not only on the home page."],
          [
            "The shop still gets the request",
            "as with CORS. The browser just doesn’t show the answer. So a GET must never change anything.",
          ],
        ),
      ],
      example: [code("http", "Nobody may frame this page", exampleCode.nobodysFrame)],
    },
  ),

  "only-friends": step(
    "Only with friends",
    "The friend’s blog should still show the lamp. So the shop allows itself and that page (“me + friend”). On the friend’s page, the frame is filled (“shows the shop”). On the trick page, it isn’t (“stays empty”).",
    {
      body: [
        p(
          "But now the postcard in the scrapbook is empty too! So the shop tells its magic paper: “With Ana’s friend, you may keep your writing.” With the stranger, it still disappears.",
        ),
      ],
      example: [p("A dog that barks at everyone except your family.")],
    },
    {
      body: [
        list(
          [
            "A list of whole origins",
            "frame-ancestors 'self' https://friend.example. 'self' means your own origin, not your subdomains.",
          ],
          [
            "Every page around it is checked",
            "if the friend’s page is itself inside a stranger’s, the frame stays empty (MDN).",
          ],
          ["A friend on the list could trick Ana too", "so keep it short."],
          [
            "X-Frame-Options is the older header",
            "it knows only DENY and SAMEORIGIN. If both are there, frame-ancestors counts.",
          ],
          [
            "ALLOW-FROM is dead",
            "browsers ignore the whole header, and the page is open to everyone.",
          ],
        ),
      ],
      example: [code("http", "The shop itself, and a friend", exampleCode.onlyFriends)],
    },
  ),

  sticker: step(
    "The sticker stays at home",
    "On one page, the shop forgot the header (“header forgotten”). But its cookie now has a rule. So the trick page can load the shop, but Ana’s cookie doesn’t go along (“not signed in”). Ana clicks on the balloon, the order reaches the shop, and the shop doesn’t know who it’s from (“who is this?”).",
    {
      body: [
        p(
          "The shop only takes letters with Ana’s sticker on them. At home, Ana sticks one on everything. But at a stranger’s table, the stickers stay in the drawer. So the letter underneath has none, and the shop throws it away.",
        ),
      ],
      example: [p("You leave your house key at home when you go to the swimming pool.")],
    },
    {
      body: [
        list(
          [
            "SameSite=Lax or Strict",
            "when another site’s page shows yours in a frame, the cookie isn’t sent. So the frame isn’t signed in, and there’s nothing worth clicking.",
          ],
          [
            "It’s a second lock, not the first",
            "MDN calls it a “partial mitigation”. The page is still shown.",
          ],
          [
            "It doesn’t help against your own subdomains",
            "they’re the same site, so the cookie is sent.",
          ],
          ["It doesn’t help where nobody has to sign in", "there’s no cookie to hold back."],
          ["Set it yourself", "not every browser does it for you (the CSRF module)."],
        ),
      ],
      example: [code("http", "A cookie that stays at home", exampleCode.sticker)],
    },
  ),

  // ----- Chapter 3: In a real app ------------------------------------------------------------------
  "has-to-be": step(
    "When it has to be in a frame",
    "The shop makes a little button that everybody may put on their page (“Buy button”), even the trick page. Ana clicks on the balloon, and so on the hidden button. But it doesn’t order anything. It opens the shop’s own window (“order a lamp?”). Ana says no (“no order”).",
    {
      body: [
        p(
          "Some papers have to lie in other people’s books. So the shop doesn’t write “I want a lamp” on them any more. It writes: “Please ask me!” Then the shop comes to Ana’s door: “Do you want a lamp?” “No!”",
        ),
      ],
      example: [p("The doorbell. Anybody may press it, but the door isn’t open yet.")],
    },
    {
      body: [
        list(
          [
            "If everyone may frame it, assume that the click is stolen",
            "so nothing that matters may happen with one click.",
          ],
          [
            "Confirm in a window of your own",
            "it shows what will happen and can’t be framed. Payment buttons and sign-in pages work like that.",
          ],
          [
            "For big things, ask for more",
            "a passkey, or the password again, checked on the server (OWASP).",
          ],
          ["A confirm() box inside the frame is weaker", "browsers can leave it out (OWASP)."],
          [
            "Split it",
            "the button gets its own small page that may be framed. All other pages keep 'none'.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "One page to frame, one to confirm",
          twoPages("opens /confirm", "Order 1 lamp for 25?"),
        ),
      ],
    },
  ),

  "next-app": step(
    "In a Next.js app",
    "The shop sends the header with every page (“on every page ✓”). Ana visits the shop herself, and everything’s as before (“shop: works ✓”). Then she opens the trick page, and its frame has nothing in it (“stays empty”).",
    {
      body: [
        p(
          "The shop doesn’t do magic on each letter by hand. It just buys a big box of magic paper. Now nobody can forget it.",
        ),
      ],
      example: [p("Cars that switch their lights on by themselves.")],
    },
    {
      body: [
        list(
          ["In next.config.js", "headers() adds it to every page."],
          ["If you already have a CSP", "add frame-ancestors to it there (the CSP module)."],
          [
            "A static export has no server",
            "so headers() doesn’t work (Next.js). The host has to send it: a CDN, nginx, Vercel. archi-verse is such a site.",
          ],
          [
            "Try it out",
            "put your page into a frame on another origin. The frame stays empty, and the console says why.",
          ],
          [
            "Test it",
            "one automatic test that reads the header will notice if it ever goes missing.",
          ],
        ),
      ],
      example: [code("text", "On every page", exampleCode.nextApp)],
    },
  ),

  // ----- Scenario: the letter that guards itself ---------------------------------------------------
  "guard-asleep": step(
    "The guard falls asleep",
    "Instead of the header, the shop puts a script into its page (“a script guards it”). It’s meant to break out of any frame. But the trick page’s frame doesn’t allow scripts (“scripts: off”). The guard never wakes up, Ana clicks on the balloon, and the order goes out (“lamp ordered!”). The shop uses the header after all (“in nobody’s frame”), and the frame is empty (“stays empty”).",
    {
      body: [
        p(
          "The letter has a tiny guard on it. “If anyone puts a card on me, I’ll shout!” But the stranger sings him a lullaby, and the guard falls asleep. Magic paper doesn’t need a guard. It can’t fall asleep.",
        ),
      ],
      example: [p("An alarm clock whose plug anyone can pull.")],
    },
    {
      body: [
        list(
          ["This is called frame busting", "a script that notices the frame and breaks out of it."],
          [
            "It only works if it runs",
            "the outer page decides that. A frame’s sandbox can switch scripts off and still allow forms.",
          ],
          [
            "Even without a sandbox",
            "Chromium didn’t let the framed page move the outer one by itself.",
          ],
          ["OWASP keeps such a script", "only for very old browsers."],
        ),
      ],
      example: [
        code(
          "text",
          "Who decides?",
          helps("a script: the outer page", "frame-ancestors: your page"),
        ),
      ],
    },
  ),

  // ----- Scenario: no frame at all -----------------------------------------------------------------
  "two-clicks": step(
    "Two quick clicks",
    "The trick page wants two clicks (“double-click!”). Behind it, the shop’s real page is already open in a window of its own, with Ana signed in (“shop: behind it”). The first click makes the trick page disappear (“gone!”). The second lands on the shop’s button (“lamp ordered!”). From now on, the shop asks for Ana’s passkey before it orders (“asks Ana first”).",
    {
      body: [
        p(
          "“Tap this card twice, quickly!” says the stranger. Ana taps once, and whoosh, he pulls the card away. Her second tap lands on the letter that was behind it.",
        ),
      ],
      example: [p("Somebody pulls the chair away just as you sit down.")],
    },
    {
      body: [
        list(
          [
            "This is DoubleClickjacking (Paulos Yibelo, 2024)",
            "there are two windows and no frame, so frame-ancestors and X-Frame-Options can’t help.",
          ],
          [
            "Lax cookies don’t help either",
            "the shop’s page is opened in the normal way, so the cookie goes along.",
          ],
          [
            "The fix (OWASP)",
            "for things that matter, show what’s about to happen, and have Ana confirm it properly, for example with a passkey that the server checks.",
          ],
          [
            "Buttons that stay off until the mouse moves",
            "that’s extra protection, and not enough alone.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "Two windows, no frame",
          helps("frame-ancestors, X-Frame-Options", "a passkey before the order"),
        ),
      ],
    },
  ),
};
