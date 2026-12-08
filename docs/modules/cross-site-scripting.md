# Module script: Cross-Site Scripting (XSS), the robot that obeys notes

- **Status:** Approved and built (Phase 7, 2026-12-08).
- **Plan approved** 2026-12-08 with all six recommendations:
  - five parts: the attacker, the shop, its Reviews DB, Ana's browser and the product page;
  - harmless demo code only (it shows a message), with no stealing code and no list of filter tricks;
  - React for the code examples, with the general rule beside it;
  - CSP gets part of step 8 only, because it has its own module;
  - no repeat of token theft: step 2 refers to the OAuth 2.0 and cookie modules;
  - content only, so the shorter browser test set.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It continues the cookie module (the same shop and the same Ana), and prepares CSRF and CSP.
- **Fact check (2026-12-08)** against saved texts in `.playwright-mcp/xss-facts/`:
  - **OWASP**: the Cross Site Scripting Prevention Cheat Sheet;
  - **MDN**: Cross-site scripting (December 2026), Trusted Types API (December 2026), `setHTML()`
    (December 2026);
  - **React**: "Common components" (raw HTML) and the React 19 Upgrade Guide.

  The behaviour was also **tried out** in Chromium 159 and React 19.3 (the version this app uses), with a
  script that only sets a flag: `.playwright-mcp/xss-verify.mjs`. Values that aren't from a source are
  _illustrative_ (Review 1). What the check changed is in Review 9.

---

## Learning objectives

After this module, the learner can:

1. Explain how text can become code, and why the browser can't tell the difference.
2. Say what such a script may do, and what it can't.
3. Tell stored, reflected and DOM-based XSS apart by where the text comes from.
4. Show other people's text safely, and say what React does for you.
5. Find the places where React doesn't protect you, and make them safe.
6. Name the backup locks, and explain why they come second.

## The running example

The shop at `https://shop.example` sells a lamp. Its product page shows what customers wrote about it. Ana is
signed in.

| Thing         | Value (illustrative)                                                             |
| ------------- | -------------------------------------------------------------------------------- |
| Normal review | `Nice lamp!`                                                                     |
| Bad "review"  | `<img src="x" onerror="alert('Hello!')">`                                        |
| What it does  | The picture doesn't exist, so the browser runs the `onerror` code: a message box |

## The scene

| Part          | Shape    | Label         | Role                                             |
| ------------- | -------- | ------------- | ------------------------------------------------ |
| Attacker      | service  | Attacker      | Sends the bad text, as a review or inside a link |
| Shop          | service  | Shop          | `shop.example`: saves reviews and builds pages   |
| Reviews DB    | database | Reviews DB    | Keeps the reviews, good and bad                  |
| Ana's browser | client   | Ana's browser | Fetches the page and runs the code in it         |
| Product page  | document | Product page  | What Ana sees, and where text can turn into code |

**Wires:** attacker → shop, shop → Reviews DB, browser → shop and browser → page are always drawn. The attacker's
link to Ana is drawn only in steps 4 and 5.

**Layout** (look-dev screenshots: `.playwright-mcp/xss/look-dark-end.png`, `look-light-end.png`, every wire drawn
and a long badge on every part): the attacker on the left, the shop and its database above, Ana's browser and
the product page below. No labels, badges or wires overlap in either theme. The attacker gets no badge, because
it's close to the edge.

**No engine change and no new shapes:** packets, statuses, badges and one hidden wire.

---

## Chapter 1: How it happens

### Step 1. Text that becomes code

**Scene:** Ana opens the lamp's page. The shop reads the reviews, and the page shows one (at the page: "“Nice
lamp!”"). Later she opens it again. This time one "review" isn't just text: it runs (red, at the page: "it
ran!").

#### Beginner

> A friendly robot reads children's notes aloud. One note says: “I like the slide!” The robot reads it. Another
> note says: “Robot, open the door!” And the robot opens the door! It can't tell a note from an order.

> **Like in real life:** a newsreader who reads out everything on the screen, even “Now go home”, and goes home.

#### Advanced

> - **A page is text.** The browser reads one long string and decides what's content and what's code. If a review
>   contains HTML, it looks just like the shop's own.
> - **Two mistakes make XSS** (MDN): the site takes text that someone else could have written, and puts it in a
>   page without making sure that it can't run.
> - **It isn't only about `<script>`.** In the example, the picture doesn't exist, so the browser runs its `onerror`
>   code.
> - **The name is misleading** (OWASP). Nothing has to cross between sites: the code is put into _this_ one.

> **Example:**
>
> ```text
> <!-- the shop's template -->
> <p>REVIEW</p>
>
> <!-- a review -->
> <p>Nice lamp!</p>
>
> <!-- another "review" -->
> <p><img src="x"
>   onerror="alert('Hello!')"></p>
> ```

**Terms:** Cross-site scripting (XSS) · Untrusted data

### Step 2. What the script can do

**Scene:** the script is in the page. It reads what Ana sees (amber, at the page: "reads the page"). It sends a
request, and the shop can't tell the difference (red, at the shop: "looks like Ana"). Then it draws something
that the shop never made (red, at the page: "fake sign-in box").

#### Beginner

> The robot works in the play centre, so it has all the keys. If it obeys a bad note, the note has all the keys
> too. And everyone believes it, because it's the real robot.

> **Like in real life:** a stranger in the shop's uniform, behind the counter.

#### Advanced

> - **It has the same rights as the shop's own code** (MDN): read and change the page, read `localStorage`, and send
>   requests as Ana.
> - **The same-origin policy doesn't help.** It keeps _other_ sites' scripts out, but this one runs inside the shop's
>   page.
> - **It can't** read HttpOnly cookies, or look into other sites' pages. But it doesn't need the cookie to act as
>   Ana (the cookie module), and a token in `localStorage` is there for the taking (the OAuth 2.0 module).
> - **How bad is it?** It depends on who opens the page. For a member of staff, it's everything they're allowed to
>   do.

> **Example:**
>
> ```text
> A script in the shop's page
>
> reads what's on the page    ✓
> reads localStorage          ✓
> changes what Ana sees       ✓
> sends requests as Ana       ✓
> reads an HttpOnly cookie    ✗
> reads another site's pages  ✗
> ```

**Terms:** Same-origin policy

---

## Chapter 2: Three ways in

### Step 3. Stored

**Scene:** the attacker sends a "review", and the shop saves it (amber, at the Reviews DB: "saved for everyone").
Ana opens the page and it runs (red, at the page: "it ran!"). She comes back the next day, and it runs again
("ran again").

#### Beginner

> Someone pins a bad note on the board. Now the robot reads it to every child who comes in, today and tomorrow,
> until somebody takes it down.

> **Like in real life:** a wrong road sign. Everyone who drives past it gets lost.

#### Advanced

> - **The text is saved,** then shown to everyone who opens the page. That makes it the most serious of the three
>   (MDN).
> - **Ana does nothing wrong:** there's no strange link to click.
> - **Any saved text can do it:** a name, an address, a support message. A note that only your own staff can see
>   is worse, not better: they have more rights (step 2).
> - **Your database isn't a trusted source.** Data from another team or an import isn't either (OWASP).

> **Example:**
>
> ```text
> // the server builds the page (unsafe)
> const items = reviews.map(
>   (r) => `<li>${r.text}</li>`,
> );
> res.send(items.join(""));
> ```

**Terms:** Stored XSS

### Step 4. Reflected

**Scene:** the attacker sends Ana a link. She opens it, and the bad text travels to the shop inside the address.
The shop's search page repeats it (amber, at the shop: "repeats the link"), so it runs in Ana's page (red, "it
ran!"). Nothing was saved (at the Reviews DB: "nothing saved").

#### Beginner

> Someone gives you a folded note: “Show this to the robot!” You do. The robot reads it, and opens the door. The
> note was never on the board. You carried it there yourself.

> **Like in real life:** a parrot that repeats whatever you say to it.

#### Advanced

> - **The text is in the request,** usually in the address, and the server puts it straight into its answer: “Results
>   for …”.
> - **Someone has to open the link.** It really does lead to the shop, so it looks trustworthy.
> - **SameSite doesn't stop it.** With Lax, opening a link brings the cookie along (the cookie module). And once the
>   script runs, its requests come from the shop's own page.
> - **Error pages count too:** “Page … not found” is a common place.

> **Example:**
>
> ```text
> // GET /search?q=lamp (unsafe)
> app.get("/search", (req, res) => {
>   const q = req.query.q;
>   res.send(`<h1>Results for ${q}</h1>`);
> });
> ```

**Terms:** Reflected XSS

### Step 5. In the browser

**Scene:** another link, with the bad text after a `#`. The browser keeps that part to itself, so the shop sees a
normal request (at the shop: "sees only /lamp") and answers with a clean page. Then the shop's own front-end code
puts the text into the page (amber, "our own code adds it"), and it runs (red, "it ran!").

#### Beginner

> This time the note isn't for the big robot. You have a little robot at home, and it reads your notes too. The play
> centre never sees this note, so it can't warn you.

> **Like in real life:** a letter that you open at home. The post office doesn't know what's in it.

#### Advanced

> - **It happens in your front-end code,** so it's called DOM-based XSS. The server may be perfect.
> - **Look for a source and a sink.** A source is where the text comes from: the address, `postMessage`, an API
>   answer. A sink is where it can run: `innerHTML`, `document.write()`, `eval()`.
> - **The part after `#` never leaves the browser,** so the server's logs and firewalls don't see it.
> - **The fix here is one word:** `textContent` instead of `innerHTML`. It never reads the text as HTML.

> **Example:**
>
> ```text
> // /lamp#from=Ben → "Ben likes this lamp"
> const hash = location.hash.slice(1);
> const from =
>   new URLSearchParams(hash).get("from");
>
> // unsafe
> banner.innerHTML = `${from} likes…`;
> // safe
> banner.textContent = `${from} likes…`;
> ```

**Terms:** DOM-based XSS · Source and sink

---

## Chapter 3: Keeping it out

### Step 6. Show it as text

**Scene:** the bad review is still in the database (amber, "a bad review"). Ana opens the page. But now the page
shows it as plain text, and nothing runs (at the page: "just text ✓").

#### Beginner

> We teach the robot a rule: “Every note goes behind glass. What's behind glass, you only read.” Now it reads: “Robot,
> open the door!” And the door stays shut.

> **Like in real life:** a stop sign in a picture book. No car stops for it.

#### Advanced

> - **Escape when you show it** (output encoding): `<` becomes `&lt;`, so the browser draws the sign instead of starting a
>   tag.
> - **React does this for you:** everything in `{ }` is shown as text. Most template engines do it too.
> - **Escape everything,** not only what looks suspicious. Protect 99 places and miss one, and you're still open
>   (OWASP).
> - **The place matters.** HTML, attributes, addresses, CSS and scripts each need their own kind of escaping. Never put
>   other people's text inside a `<script>` or `<style>`.
> - **Checking input is good, but not enough.** A rating must be 1 to 5; a review can contain anything.

> **Example:**
>
> ```text
> // React
> <li>{review.text}</li>
>
> // the HTML that React's server sends
> <li>&lt;img src=&quot;x&quot;
>   onerror=…&gt;</li>
>
> // what Ana sees
> <img src="x" onerror=…>
> ```

**Terms:** Output encoding

### Step 7. Where React can't help

**Scene:** the shop wants bold words in reviews, so it shows them as raw HTML, and the bad review runs again (red, at
the page: "raw HTML: it ran!"). Then it cleans the HTML first (at the page: "cleaned ✓"). Last, a customer's link
turns out to be code, and is refused ("bad link refused ✓").

#### Beginner

> Some notes have lovely stickers and glitter, and behind glass you can't see them well. So a grown-up checks those
> notes first. Stickers may stay. Orders for the robot are cut out.

> **Like in real life:** airport security. Your suitcase may come along, but not the scissors.

#### Advanced

> - **Raw HTML:** `dangerouslySetInnerHTML` switches React's escaping off. Clean the HTML first with a tested library;
>   OWASP recommends DOMPurify. Clean it last, don't change it afterwards, and keep the library up to date.
> - **Links:** an address that starts with `javascript:` is code. React 19 blocks it in `href` and `src`, but that doesn't
>   replace your own check (OWASP): allow only `https:` and `http:`.
> - **Direct DOM access:** a `ref` with `innerHTML`, or an old plug-in, goes around React.
> - **The browser's own cleaner,** `setHTML()`, isn't in all the main browsers yet (MDN, December 2026).
> - **Best of all:** don't accept HTML. Markdown without HTML is often enough.

> **Example:**
>
> ```text
> // raw HTML: clean it first
> const markup = {
>   __html: DOMPurify.sanitize(review.html),
> };
> <div dangerouslySetInnerHTML={markup} />
>
> // a link: check it first
> const { protocol } = new URL(link);
> const ok =
>   ["https:", "http:"].includes(protocol);
> ```

**Terms:** HTML sanitizer · Escape hatch

### Step 8. A second lock

**Scene:** suppose something slips through after all (amber, at the page: "one slipped in"). Three more locks hold.
The script isn't on the list, so it doesn't run (at the browser: "not on the list"). The front-end code may not add
unchecked text ("unchecked: refused"). And the cookie can't be read anyway ("cookie: hidden"). Ana's page is fine
("nothing ran ✓").

#### Beginner

> Robots make mistakes. So the door gets a lock of its own, and opens only for people on a list. The robot may ask. If
> you aren't on the list, the door stays shut.

> **Like in real life:** a seat belt. You still drive carefully.

#### Advanced

> - **Content Security Policy (CSP):** the server says which scripts are its own, with a secret word (nonce) that's new for
>   each page. Injected scripts don't know it, and `onerror` code and `javascript:` links don't run at all.
> - **Trusted Types:** dangerous sinks such as `innerHTML` refuse plain strings, so every value must go through your own
>   cleaning function. In all the main browsers since February 2026 (MDN).
> - **HttpOnly** keeps the cookie secret, but doesn't stop the script (the cookie module).
> - **These are backups.** OWASP warns against relying on CSP alone. Escaping comes first.
> - **CSP has a module of its own.**

> **Example:**
>
> ```http
> Content-Security-Policy:
>   script-src 'nonce-4Xb2…';
>   require-trusted-types-for 'script'
> ```

**Terms:** Content Security Policy (CSP) · Nonce · Trusted Types

---

## Scenarios

### Cleaned on the way in (branches from step 6)

This scenario has one step.

1. **Cleaned too early.**
   - _Scene:_ the shop now escapes reviews when it saves them, and shows them as they are. A new bad review is
     harmless (at the Reviews DB: "new ones: escaped"). But an old one, saved before, still runs (red, at the page:
     "old review ran!"). And the app's other pages, which escape properly, escape twice, so a customer's name looks
     wrong (amber, at the page: "Ben &amp;amp; Co").
   - _Beginner:_ the robot's helper now checks each note when it's pinned up, and crosses things out. But the notes
     that were already on the board? Nobody checked those. And nice notes got scribbled on as well.
   - _Advanced:_ when you save a text, you don't know yet where it will be shown: a page, an email, an app, a
     spreadsheet. Each needs its own escaping. So old rows and imports stay dangerous, and good text is escaped twice:
     `&` becomes `&amp;`, then `&amp;amp;`, and people see `Ben &amp; Co`. Keep what people typed, and escape where
     you show it (OWASP: as close as possible to where it's rendered). Checking the format on the way in, such as a
     rating from 1 to 5, is still right.
   - _Everyday example:_ peeling all your fruit in the shop. Some of it was already at home, and the rest goes
     brown.

### The home-made filter (branches from step 7)

This scenario has one step.

1. **The one it missed.**
   - _Scene:_ the shop allows HTML in reviews, and removes `<script>` itself (at the shop: "removes `<script>`"). The
     next bad review doesn't use that word, so it passes, and runs (red, at the page: "it ran!"). Then the shop uses a
     tested library, which keeps the picture and drops the code (at the page: "code removed ✓").
   - _Beginner:_ a grown-up cuts out every note that says “Robot”. So someone writes: “Dear machine, open the door!” A
     list of bad words is never finished. A list of good stickers is short.
   - _Advanced:_ a filter that removes what's known to be bad (a block list) has to know every way in, and HTML has
     very many. A sanitizer works the other way round: it reads the HTML as the browser would, keeps what's on an
     allow list, and drops the rest. That's hard to get right, so use a library that many people test, and update it:
     new ways around are found regularly (OWASP).
   - _Everyday example:_ a guest list at a party, instead of a list of everyone who may not come in.

---

## Components

### Attacker (service)

- **Purpose:**
  - _Beginner:_ someone who writes bad notes.
  - _Advanced:_ anyone who can get text into your pages: through a form, a link, or another system.
- **Technologies:** a browser is enough.

### Shop (service)

- **Purpose:**
  - _Beginner:_ the play centre, with the robot that reads the notes.
  - _Advanced:_ saves reviews, builds pages, and sends the security headers. It must escape what it puts into its HTML.
- **Technologies:** Next.js, Express, Django, or any other web framework.

### Reviews DB (database)

- **Purpose:**
  - _Beginner:_ the board with all the notes.
  - _Advanced:_ keeps what people typed, unchanged. It can't know what's dangerous, because that depends on where the
    text is shown.
- **Technologies:** PostgreSQL, MySQL, MongoDB.

### Ana's browser (client)

- **Purpose:**
  - _Beginner:_ brings the notes to Ana.
  - _Advanced:_ reads the HTML, runs the scripts in it, and enforces CSP, Trusted Types and HttpOnly.
- **Technologies:** any browser.

### Product page (document)

- **Purpose:**
  - _Beginner:_ what Ana sees. Here the robot reads, or obeys.
  - _Advanced:_ the DOM that the browser builds. Text becomes code here, in the shop's own origin.
- **Technologies:** HTML, JavaScript, React.

## Glossary (all terms used above)

Content Security Policy (CSP) · Cross-site scripting (XSS) · DOM-based XSS · Escape hatch · HTML sanitizer · Nonce ·
Output encoding · Reflected XSS · Same-origin policy · Source and sink · Stored XSS · Trusted Types · Untrusted data

## Review

1. **Illustrative values:** the domain, the reviews, the address `/lamp#from=Ben` and the shortened nonce `4Xb2…`.
   _Recommended._

2. **The robot runs through all the steps:** notes on a board (stored), a note you carry (reflected), a little robot at
   home (DOM-based), glass (escaping), a grown-up who checks (sanitizer), a lock on the door (CSP). _Recommended._

3. **One harmless example all the way through:** the picture that shows “Hello!”. It's the example that MDN and React's own
   documentation use. _Recommended._

4. **Step 2 stays short** and points to the earlier modules for cookies and tokens. _Recommended._

5. **Step 5 uses the part after `#`,** because it makes “the server never sees it” literally true. _Recommended._

6. **"Cleaned on the way in" shows both problems,** the old review that still runs and the name that looks wrong, because
   the second is how people usually notice. _Recommended._

7. **"The home-made filter" shows one miss only,** and no list of ways around filters. _Recommended._

8. **Not covered** (one line at most): CSP in detail, CSRF, template injection, DOM clobbering, web application firewalls,
   uploaded SVG files, unsafe packages (supply chain). _Recommended._

9. **What the fact check changed or sharpened:**
   - **Trusted Types is ready to recommend:** it has worked in all the main browsers since February 2026. I'd expected it
     to be limited still.
   - **`setHTML()` isn't:** some main browsers still lack it, so step 7 recommends DOMPurify and only mentions it.
   - **React 19 really blocks `javascript:` links** (tried out in 19.3), but OWASP says to check addresses yourself
     anyway, so step 7 says both.
   - **A `<script>` added through `innerHTML` doesn't run,** but the picture's code does (tried out). That's why the example
     is a picture, and why the home-made filter fails.
   - **The first scenario needed a correction:** if a page escapes properly, old reviews are harmless. They're dangerous
     only because this shop stopped escaping when it started cleaning. The scene now shows that.

10. **Two claims come from general knowledge and the tests,** not from the six documents: the part after `#` isn't sent to
    the server (tried out), and error pages are a common place for reflected XSS. _Recommended: keep both._

## Changes made while building

- **Step 3 says "particularly severe",** which is MDN's wording, instead of "the most serious of the three".
- **Step 8 says that Trusted Types values go through "a cleaning function that you choose",** because the browser
  doesn't check what that function does.
- **The examples in steps 4, 5 and 7 are shorter,** so that they fit the panel. Step 5's reads "Ben likes it".
- **The scenarios have an example too:** an `&` that's escaped twice, and what each filter catches.
- **The first scenario says _where_ a name is escaped twice:** in the places where the shop still escapes what it
  shows.
- **A test checks that the module's own examples stay text:** no dialog opens and no picture is added to the panel.
- **Some headings were reworded,** because the panel puts a colon after them.
