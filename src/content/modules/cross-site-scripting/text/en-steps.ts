import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode, rights } from "./shared";

/**
 * Cross-Site Scripting module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/cross-site-scripting.md (approved 2026-12-08).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: How it happens -----------------------------------------------------------------
  "text-becomes-code": step(
    "Text that becomes code",
    "Ana opens the lamp’s page. The shop reads the reviews, and the page shows one (“Nice lamp!”). Later she opens it again. This time one “review” isn’t just text: it runs (“it ran!”).",
    {
      body: [
        p(
          "A friendly robot reads children’s notes aloud. One note says: “I like the slide!” The robot reads it. Another note says: “Robot, open the door!” And the robot opens the door! It can’t tell a note from an order.",
        ),
      ],
      example: [
        p(
          "A newsreader who reads out everything on the screen, even “Now go home”, and goes home.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A page is text",
            "the browser reads one long string and decides what’s content and what’s code. If a review contains HTML, it looks just like the shop’s own.",
          ],
          [
            "Two mistakes make XSS (MDN)",
            "the site takes text that someone else could have written, and puts it in a page without making sure that it can’t run.",
          ],
          [
            "It isn’t only about <script>",
            "in the example, the picture doesn’t exist, so the browser runs its onerror code.",
          ],
          [
            "The name is misleading (OWASP)",
            "nothing has to cross between sites. The code is put into this one.",
          ],
        ),
      ],
      example: [code("text", "One template, two reviews", exampleCode.textOrCode)],
    },
  ),

  "same-rights": step(
    "What the script can do",
    "The script is in the page. It reads what Ana sees (“reads the page”). It sends a request, and the shop can’t tell the difference (“looks like Ana”). Then it draws something that the shop never made (“fake sign-in box”).",
    {
      body: [
        p(
          "The robot works in the play centre, so it has all the keys. If it obeys a bad note, the note has all the keys too. And everyone believes it, because it’s the real robot.",
        ),
      ],
      example: [p("A stranger in the shop’s uniform, behind the counter.")],
    },
    {
      body: [
        list(
          [
            "The same rights as the shop’s own code (MDN)",
            "it can read and change the page, read localStorage, and send requests as Ana.",
          ],
          [
            "The same-origin policy doesn’t help",
            "it keeps other sites’ scripts out, but this one runs inside the shop’s page.",
          ],
          [
            "What it can’t do",
            "read HttpOnly cookies, or look into other sites’ pages. But it doesn’t need the cookie to act as Ana (the cookie module), and a token in localStorage is there for the taking (the OAuth 2.0 module).",
          ],
          [
            "How bad is it?",
            "That depends on who opens the page. For a member of staff, it’s everything they’re allowed to do.",
          ],
        ),
      ],
      example: [
        code(
          "text",
          "A script in the shop’s page",
          rights(
            [
              "reads what’s on the page",
              "reads localStorage",
              "changes what Ana sees",
              "sends requests as Ana",
            ],
            ["reads an HttpOnly cookie", "reads another site’s pages"],
          ),
        ),
      ],
    },
  ),

  // ----- Chapter 2: Three ways in ------------------------------------------------------------------
  stored: step(
    "Stored",
    "The attacker sends a “review”, and the shop saves it (“saved for everyone”). Ana opens the page and it runs (“it ran!”). She comes back the next day, and it runs again (“ran again”).",
    {
      body: [
        p(
          "Someone pins a bad note on the board. Now the robot reads it to every child who comes in, today and tomorrow, until somebody takes it down.",
        ),
      ],
      example: [p("A wrong road sign. Everyone who drives past it gets lost.")],
    },
    {
      body: [
        list(
          [
            "The text is saved",
            "then it’s shown to everyone who opens the page. That makes this kind particularly severe (MDN).",
          ],
          ["Ana does nothing wrong", "there’s no strange link to click."],
          [
            "Any saved text can do it",
            "a name, an address, a support message. If only your own staff can see it, that’s worse, not better: they have more rights (step 2).",
          ],
          [
            "Your database isn’t a trusted source",
            "neither is data from another team, or an import (OWASP).",
          ],
        ),
      ],
      example: [code("text", "The server builds the page (unsafe)", exampleCode.stored)],
    },
  ),

  reflected: step(
    "Reflected",
    "The attacker sends Ana a link. She opens it, and the bad text travels to the shop inside the address. The shop’s search page repeats it (“repeats the link”), so it runs in Ana’s page (“it ran!”). The database has nothing to do with it (“nothing saved”).",
    {
      body: [
        p(
          "Someone gives you a folded note: “Show this to the robot!” You do. The robot reads it, and opens the door. The note was never on the board. You carried it there yourself.",
        ),
      ],
      example: [p("A parrot that repeats whatever you say to it.")],
    },
    {
      body: [
        list(
          [
            "The text is in the request",
            "usually in the address, and the server puts it straight into its answer: “Results for …”.",
          ],
          [
            "Someone has to open the link",
            "but it really does lead to the shop, so it looks trustworthy.",
          ],
          [
            "SameSite doesn’t stop it",
            "with Lax, opening a link brings the cookie along (the cookie module). And once the script runs, its requests come from the shop’s own page.",
          ],
          ["Error pages count too", "“Page … not found” is a common place."],
        ),
      ],
      example: [code("text", "A search page (unsafe)", exampleCode.reflected)],
    },
  ),

  "in-the-browser": step(
    "In the browser",
    "Another link, with the bad text after a #. The browser keeps that part to itself, so the shop sees a normal request (“sees only /lamp”) and answers with a clean page. Then the shop’s own front-end code puts the text into the page (“our own code adds it”), and it runs (“it ran!”).",
    {
      body: [
        p(
          "This time the note isn’t for the big robot. You have a little robot at home, and it reads your notes too. The play centre never sees this note, so it can’t warn you.",
        ),
      ],
      example: [p("A letter that you open at home. The post office doesn’t know what’s in it.")],
    },
    {
      body: [
        list(
          [
            "It happens in your front-end code",
            "so it’s called DOM-based XSS. The server may be perfect.",
          ],
          [
            "Look for a source and a sink",
            "a source is where the text comes from: the address, postMessage, an API answer. A sink is where it can run: innerHTML, document.write(), eval().",
          ],
          [
            "The part after # never leaves the browser",
            "so the server’s logs and firewalls don’t see it.",
          ],
          [
            "The fix here is one word",
            "textContent instead of innerHTML. It never reads the text as HTML.",
          ],
        ),
      ],
      example: [code("text", "“Ben likes it”, from the address", exampleCode.inTheBrowser)],
    },
  ),

  // ----- Chapter 3: Keeping it out -----------------------------------------------------------------
  "show-as-text": step(
    "Show it as text",
    "The bad review is still in the database (“a bad review”). Ana opens the page. But now the page shows it as plain text, and nothing runs (“just text ✓”).",
    {
      body: [
        p(
          "We teach the robot a rule: “Every note goes behind glass. What’s behind glass, you only read.” Now it reads: “Robot, open the door!” And the door stays shut.",
        ),
      ],
      example: [p("A stop sign in a picture book. No car stops for it.")],
    },
    {
      body: [
        list(
          [
            "Escape when you show it",
            "this is output encoding. < becomes &lt;, so the browser draws the sign instead of starting a tag.",
          ],
          [
            "React does this for you",
            "everything in { } is shown as text. Most template engines do it too.",
          ],
          [
            "Escape everything",
            "not only what looks suspicious. Protect 99 places and miss one, and you’re still open (OWASP).",
          ],
          [
            "The place matters",
            "HTML, attributes, addresses, CSS and scripts each need their own kind of escaping. Never put other people’s text inside a <script> or <style>.",
          ],
          [
            "Checking input is good, but not enough",
            "a rating must be 1 to 5, but a review can contain anything.",
          ],
        ),
      ],
      example: [code("text", "From React to Ana’s screen", exampleCode.showAsText)],
    },
  ),

  "react-gaps": step(
    "Where React can’t help",
    "The shop wants bold words in reviews, so it shows them as raw HTML, and the bad code runs again (“raw HTML: it ran!”). Then the HTML is cleaned first (“cleaned ✓”). Last, a customer’s link turns out to be code, and is refused (“bad link refused ✓”).",
    {
      body: [
        p(
          "Some notes have lovely stickers and glitter, and behind glass you can’t see them well. So a grown-up checks those notes first. Stickers may stay. Orders for the robot are cut out.",
        ),
      ],
      example: [p("Airport security. Your suitcase may come along, but not the scissors.")],
    },
    {
      body: [
        list(
          [
            "Raw HTML",
            "dangerouslySetInnerHTML switches React’s escaping off. Clean the HTML first with a tested library; OWASP recommends DOMPurify. Clean it last, don’t change it afterwards, and keep the library up to date.",
          ],
          [
            "Links",
            "an address that starts with javascript: is code. React 19 blocks it in href and src, but that doesn’t replace your own check (OWASP). Allow only https: and http:.",
          ],
          ["Direct DOM access", "a ref with innerHTML, or an old plug-in, goes around React."],
          [
            "The browser’s own cleaner",
            "setHTML() isn’t in all the main browsers yet (MDN, December 2026).",
          ],
          ["Best of all", "don’t accept HTML. Markdown without HTML is often enough."],
        ),
      ],
      example: [code("text", "Clean the HTML, check the link", exampleCode.reactGaps)],
    },
  ),

  "second-lock": step(
    "A second lock",
    "Suppose something slips through after all (“one slipped in”). Three more locks hold. The script isn’t on the list, so it doesn’t run (“not on the list”). The front-end code may not add unchecked text (“unchecked: refused”). And the cookie can’t be read anyway (“cookie: hidden”). Ana’s page is fine (“nothing ran ✓”).",
    {
      body: [
        p(
          "Robots make mistakes. So the door gets a lock of its own, and opens only for people on a list. The robot may ask. If you aren’t on the list, the door stays shut.",
        ),
      ],
      example: [p("A seat belt. You still drive carefully.")],
    },
    {
      body: [
        list(
          [
            "Content Security Policy (CSP)",
            "the server says which scripts are its own, with a secret word (nonce) that’s new for each page. Injected scripts don’t know it, and onerror code and javascript: links don’t run at all.",
          ],
          [
            "Trusted Types",
            "dangerous sinks such as innerHTML refuse plain strings, so every value must go through a cleaning function that you choose. In all the main browsers since February 2026 (MDN).",
          ],
          ["HttpOnly", "keeps the cookie secret, but doesn’t stop the script (the cookie module)."],
          [
            "These are backups",
            "OWASP warns against relying on CSP alone. Escaping comes first. CSP has a module of its own.",
          ],
        ),
      ],
      example: [code("http", "CSP and Trusted Types in one header", exampleCode.secondLock)],
    },
  ),

  // ----- Scenario: cleaned on the way in -----------------------------------------------------------
  "too-early": step(
    "Cleaned too early",
    "The shop now escapes reviews when it saves them, and shows them as they are. A new bad review is harmless (“new ones: escaped”). But an old one, saved before, still runs (“old review ran!”). And where the shop does escape what it shows, good text is escaped twice, so a customer’s name looks wrong (“Ben &amp; Co”).",
    {
      body: [
        p(
          "The robot’s helper now checks each note when it’s pinned up, and crosses things out. But the notes that were already on the board? Nobody checked those. And nice notes got scribbled on as well.",
        ),
      ],
      example: [
        p(
          "Peeling all your fruit in the shop. Some of it was already at home, and the rest goes brown.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "It’s too early to know",
            "a review may be shown on a page, in an email, in an app or in a spreadsheet. Each needs its own escaping.",
          ],
          [
            "Old data stays dangerous",
            "rows saved before the change, and imports, were never cleaned.",
          ],
          [
            "Good text is escaped twice",
            "& becomes &amp;, then &amp;amp;, and people see “Ben &amp; Co”.",
          ],
          [
            "The fix",
            "keep what people typed, and escape it as close as possible to where it’s shown (OWASP). Checking the format on the way in, such as a rating from 1 to 5, is still right.",
          ],
        ),
      ],
      example: [code("text", "One & escaped twice", exampleCode.escapedTwice)],
    },
  ),

  // ----- Scenario: the home-made filter ------------------------------------------------------------
  "one-missed": step(
    "The one it missed",
    "The shop allows HTML in reviews, and removes <script> itself (“removes <script>”). The next bad review doesn’t use that word, so it passes, and runs (“it ran!”). Then the shop uses a tested library, which keeps the picture and drops the code (“code removed ✓”).",
    {
      body: [
        p(
          "A grown-up cuts out every note that says “Robot”. So someone writes: “Dear machine, open the door!” A list of bad words is never finished. A list of good stickers is short.",
        ),
      ],
      example: [p("A guest list at a party, instead of a list of everyone who may not come in.")],
    },
    {
      body: [
        list(
          [
            "A block list is never complete",
            "a filter that removes what’s known to be bad has to know every way in, and HTML has very many.",
          ],
          [
            "An allow list is",
            "a sanitizer reads the HTML as the browser would, keeps what’s on its list, and drops the rest.",
          ],
          [
            "Don’t write your own",
            "use a library that many people test, and update it. New ways around are found regularly (OWASP).",
          ],
        ),
      ],
      example: [code("text", "What each one catches", exampleCode.homeMade)],
    },
  ),
};
