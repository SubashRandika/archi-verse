# Module script: Progressive Enhancement, bake the cake first

- **Status:** Script approved (2026-12-25, all ten review items) and built (2026-12-25), Phase 7.
- **Plan approved** 2026-12-25, with all eight decisions:
  - eight steps, and two scenarios: "Half a script" (from step 6) and "Nobody tried the plain way" (from step 8);
  - the example: Kai buys a kettle, once on a new phone and once on an old tablet. The analogy: a birthday cake;
  - a six-part scene, with no new shapes: two devices, the page's three layers, and the Shop server;
  - one-line pointers, not lessons, for Graceful Degradation, Fallback UI and Offline-First, and for the future Hydration, Server-Side Rendering and Accessibility;
  - plain HTML, CSS and JavaScript in the code examples, with React and Next.js forms in step 7;
  - a fact check against downloaded pages, and a tryout on this computer only;
  - search words: "feature detection", "polyfill" and "without JavaScript".
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **Node 22**, **Chromium 159** and **React 19.3**: `.playwright-mcp/pe-tryout/`.
- **Fact check (2026-12-25)**, against saved pages:
  - _(GOV.UK)_: Service Manual, "Building a robust frontend using progressive enhancement".
  - _(GDS blog)_: "How many people are missing out on JavaScript enhancement?", 21 October 2013.
  - _(MDN)_: the glossary's "Progressive enhancement", and the `<script>` element.
  - _(React)_: `hydrateRoot`.
  - _(Next.js)_: the guide installed with this app, 16.4: "Mutating Data".
- _(general)_ marks well-known practice without a saved source.

---

## Changes made while building

- **Step 1:** "a company's firewall" and "a bug" replace "filter" and "a mistake", as in the source. The figures from 2013 were right.
- **Steps 4, 5 and 8** now name GOV.UK for claims that had only been tried out, or were marked _(general)_.
- **Step 2:** "the link to the reviews" replaces the quoted "Reviews" in the scene's description, because quotation marks there mean a badge in the scene.
- **Captions** for the code examples, and the two scenarios' one-line descriptions in the menu, are new.

---

## Learning objectives

After this module, the learner can:

1. Explain why a page that needs its script to show anything is fragile.
2. Name the three layers, and say what each one adds.
3. Build a form that works before any script arrives.
4. Use new CSS without breaking older browsers.
5. Ask what a browser can do, and not which one it is.
6. Let a script improve a form without a second way into the server.
7. Say what happens to a tap that comes before the script.
8. Decide what needs a plain version, and test it.

## The running example

| Thing          | Value (illustrative)                                                                                    |
| -------------- | ------------------------------------------------------------------------------------------------------- |
| The page       | A kettle for 30 euros, a link to the reviews, and a Buy button                                          |
| Kai's phone    | New. It can do everything, but the connection's sometimes slow                                          |
| The old tablet | Kai's other device. It can read and send, but it doesn't know the newest things                         |
| In the story   | A birthday cake. HTML is the cake, CSS is the icing, and JavaScript is the candles. Bake the cake first |

## The scene

| Part        | Shape    | Label       | Role                                        |
| ----------- | -------- | ----------- | ------------------------------------------- |
| Kai's phone | mobile   | Kai's phone | New, and can do everything                  |
| Old tablet  | mobile   | Old tablet  | Can do the basics. Label below              |
| HTML        | document | HTML        | The page itself: words, links and forms     |
| CSS         | widget   | CSS         | How it looks                                |
| JavaScript  | widget   | JavaScript  | What it can do on top. Label below          |
| Shop server | service  | Shop server | Sends the three files, and takes the orders |

**Wires:** Kai's phone → HTML; Old tablet → HTML; HTML → CSS and JavaScript; HTML, CSS and JavaScript → Shop server. No wires cross. An order has two ways to the server: straight from the HTML, or through JavaScript.

**Layout** (look-dev screenshots: `.playwright-mcp/pe/`, with every wire and a long badge on every part, in both themes and in Sinhala). The smallest gap to the edge is 71 px.

**No engine change and no new shapes.**

---

## Chapter 1: Bake the cake

### Step 1. Only candles

**Scene:** Kai's phone asks for the kettle's page. The HTML comes at once, but it's empty (at HTML: “nothing in it yet”). The script draws everything (at JavaScript: “I’ll draw the page”), and Kai sees the kettle (at Kai's phone: “kettle ✓”). Then Kai tries the old tablet, in the garden, where the connection's bad. The same empty HTML comes, but the script doesn't (red, at JavaScript: “lost on the way ✗”). So there's nothing to see at all (red, at the Old tablet: “blank page ✗”).

#### Beginner

> It's a birthday! Somebody brings candles. Pretty ones! But where's the cake? "Oh," they say, "the cake comes out of the candles." And today the candles won't light. So nobody gets anything.

> **Like in real life:** a book that you can only read with a special lamp. No lamp, no story.

#### Advanced

> - **Progressive enhancement:** give everybody the content and the things that matter most, and add the best experience for browsers that can run it (MDN).
> - **An empty page has one single hope.** With its script blocked, the test page stayed blank. The same page with real HTML showed everything _(tried out)_.
> - **Hardly anybody switches JavaScript off.** Scripts go missing for other reasons: a bad connection, a company's firewall, a browser extension, or a bug (GOV.UK).
> - **A count from 2013:** about 1.1 % of the visits to a UK government site had no working JavaScript, and only 0.2 % because it was off or not supported (GDS blog).
> - **It's an order of work,** and not a list of old browsers: first the content, then the looks, then the extras _(general)_.

> **Example:**
>
> ```text
> <!-- only candles -->
> <div id="root"></div>
> <script src="/app.js"></script>
>
> <!-- a cake -->
> <h1>Kettle</h1>
> <p>30 euros</p>
> <a href="/reviews">Reviews</a>
> <script defer src="/app.js"></script>
> ```

**Terms:** Progressive enhancement · Baseline

### Step 2. A plain cake

**Scene:** the tablet asks again, and this time the Shop server puts the kettle into the HTML (at HTML: “kettle, price, links”). The script's still missing (amber, at JavaScript: “not here yet”), but Kai can read everything (at the Old tablet: “I can read it ✓”). Kai taps the link to the reviews, and the browser fetches the next page by itself (at the Old tablet: “reviews ✓”).

#### Beginner

> This time, somebody bakes a cake first. It's plain. No icing, no candles. But it's a cake! You can eat it, and it tastes good.

> **Like in real life:** a letter without a picture on it still tells you the news.

#### Advanced

> - **HTML can do a lot by itself:** headings, pictures, links, forms, and boxes that open and close with `<details>` _(general)_.
> - **A link is a link.** With the script blocked, `<a href>` still led to the reviews _(tried out)_. A `<div>` that's only clickable through a script leads nowhere, and a keyboard can't reach it either _(general)_.
> - **The words must be in the HTML that the server sends.** That can happen on each request, or once when the site is built. Server-Side Rendering and Static Site Generation will have the details.
> - **Let the script wait its turn.** With `defer`, it's fetched while the page is being read, and runs when that's done (MDN).
> - **More people gain from it:** a page that makes sense as plain HTML is a good start for screen readers and search engines, too _(general)_.

> **Example:**
>
> ```text
> <!-- needs a script -->
> <div onclick="go('/reviews')">
>   Reviews
> </div>
>
> <!-- the browser knows what to do -->
> <a href="/reviews">Reviews</a>
> ```

**Terms:** Baseline · Semantic HTML

### Step 3. A button that needs no help

**Scene:** Buy is a real form now (at HTML: “a real form”), and the script isn't needed (at JavaScript: “not needed for this”). Kai forgets to say how many, and the browser asks (amber, at the Old tablet: “how many? fill it in”). Kai types 2 and taps Buy. The order goes straight to the Shop server (at the Shop server: “2 kettles, sold ✓”), and a new page comes back (at the Old tablet: “thank you ✓”).

#### Beginner

> You'd like a slice. Do you need a machine for that? No! You hold out your plate and say, "Please." That's always worked.

> **Like in real life:** a door with a handle. It opens even when the doorbell's broken.

#### Advanced

> - **A form knows where to send its fields,** and how: `action` and `method`. With the script blocked, the order arrived as `item=kettle&n=2` _(tried out)_.
> - **The browser checks the simple things.** With `required`, an empty field was never sent, and the browser asked for it in its own words _(tried out)_.
> - **The server checks everything again.** Anybody can send a request without the page. An order for −1 kettles got a `400` _(tried out)_.
> - **After an order, send the browser to another page** with `303 See Other`. Then loading that page again didn't order a second time _(tried out)_.
> - **A button outside a form does nothing by itself** _(general)_. If it has to work early, give it a form.

> **Example:**
>
> ```text
> <form method="post" action="/buy">
>   <input type="hidden"
>     name="item" value="kettle">
>   <label>How many?
>     <input name="n" required>
>   </label>
>   <button>Buy</button>
> </form>
> ```

**Terms:** Form submission · Post/Redirect/Get

---

## Chapter 2: Icing and candles

### Step 4. Icing on top

**Scene:** now the page gets its looks. The CSS has something simple, and something new (at CSS: “two columns, if you can”). Kai's phone knows how that works (at Kai's phone: “two columns ✓”). The Old tablet doesn't, and it just carries on reading (at CSS: “skip what you don’t know”). It shows one thing under the other (at the Old tablet: “one under the other ✓”). Nobody sees an error.

#### Beginner

> Now for the icing! One cake gets roses made of sugar. The other gets a little powdered sugar, because there's no time for roses. Both are cakes, and both look lovely.

> **Like in real life:** a colouring book. With one pencil or with twenty, it's still the same picture.

#### Advanced

> - **A browser skips the CSS that it doesn't know,** and keeps the rest. An unknown colour left the one before it in place, and an unknown property did no harm _(tried out)_.
> - **So write the simple value first,** and then the new one. The last one that the browser understands wins _(tried out)_.
> - **`@supports` asks first.** Everything inside counts only if the browser knows that feature. `@supports not` is for the others _(tried out)_.
> - **Careful with lists of selectors:** one that the browser doesn't know switches off the whole rule (GOV.UK). Inside `:is()`, only that one was skipped _(tried out)_.
> - **It needn't look the same everywhere.** It has to be readable, and it has to work _(general)_.

> **Example:**
>
> ```text
> .kettle {
>   display: block;      /* everybody */
> }
>
> @supports (display: grid) {
>   .kettle {
>     display: grid;     /* if it can */
>     grid-template-columns: 1fr 1fr;
>   }
> }
> ```

**Terms:** Feature query · CSS cascade

### Step 5. Ask, don't guess

**Scene:** the script would like to show the kettle in 3D. First, it asks the wrong question (at JavaScript: “which browser are you?”). The Old tablet gives a wrong answer (at the Old tablet: “I’m a new one!”), and gets a 3D kettle that it can't show (red, at the Old tablet: “an empty box ✗”). Then the script asks a better question (at JavaScript: “can you do 3D?”). The tablet can't, and keeps its photo (at the Old tablet: “no. A photo ✓”). Kai's phone can (at Kai's phone: “yes! 3D ✓”).

#### Beginner

> "You're five, so you like strawberries!" Not true! Some children who are five don't like them at all. Don't guess. Just ask: "Would you like strawberries?"

> **Like in real life:** a shoe shop doesn't ask your name. It asks you to try the shoe on.

#### Advanced

> - **Feature detection:** ask whether the browser can do it (MDN). A list of browsers is out of date the next day _(general)_.
> - **A browser can say anything about itself.** One that called itself Internet Explorer 6 had `fetch` and `<dialog>` _(tried out)_.
> - **Being there isn't the same as working.** With 3D switched off, `WebGL2RenderingContext` was still there, but asking for a 3D canvas gave `null` _(tried out)_. If you can, try the thing itself.
> - **A new word can't be asked about.** One line that the browser can't read stops its whole script (GOV.UK), but not the next one _(tried out)_. Build tools translate new JavaScript into older JavaScript for that reason _(general)_.
> - **A polyfill adds a missing feature** with JavaScript (MDN). Bring your own copy: in 2024, a well-known site for polyfills started to send harmful code (Cloudflare).

> **Example:**
>
> ```text
> // guessing
> if (navigator.userAgent
>       .includes("Chrome")) show3D();
>
> // asking
> const canvas =
>   document.createElement("canvas");
> if (canvas.getContext("webgl2")) {
>   show3D();
> } // if not: the photo's still there
> ```

**Terms:** Feature detection · User agent · Polyfill

### Step 6. The script lends a hand

**Scene:** Kai buys on the phone. The script's there, and it takes over the form (at JavaScript: “I’ll take it from here”). It sends the order by itself, and the page stays where it is (at Kai's phone: “ordered, no new page ✓”). The Old tablet does it the plain way, straight from the form (at the Old tablet: “thank you ✓”). For the Shop server, it's one and the same thing (at the Shop server: “same order, same door”).

#### Beginner

> You can walk to the cake and get a slice. Or your big sister brings you one, and you can stay in your seat. It's nicer, but it's the same cake!

> **Like in real life:** stairs and a lift. Both go to the same floor.

#### Advanced

> - **The form stays the boss.** The script reads the address and the fields from it, so there's only one place to change them _(general)_.
> - **The server got exactly the same text** both ways: `item=kettle&n=2` _(tried out)_. One address means that prices, limits and checks are only written once.
> - **The answer can differ.** The script asks for JSON with an `Accept` header, and a browser gets its next page _(tried out)_.
> - **A script that takes over has more to do:** say that something's happening, show errors, and tell screen readers. The browser did all that for you _(general)_. See Fallback UI.
> - **What's it for?** No jump to the top, no flash of a new page, and what Kai typed elsewhere stays _(general)_.

> **Example:**
>
> ```text
> form.addEventListener("submit",
>   async (event) => {
>     event.preventDefault();
>     const data = new FormData(form);
>     await fetch(form.action, {
>       method: "POST",
>       headers: {
>         Accept: "application/json",
>       },
>       body: new URLSearchParams(data),
>     });
>   });
> ```

**Terms:** Enhancement · Content negotiation

---

## Chapter 3: A slice for everybody

### Step 7. Tapped too soon

**Scene:** Kai's phone is new, but today the connection is slow. The page is there, and the script isn't (amber, at JavaScript: “still on the way”). Kai taps Buy at once. The button only works with the script, so nothing happens (red, at Kai's phone: “I tapped! Hello? ✗”). Then the same page comes with a real form (at HTML: “a real form”). Kai taps too soon again, and the browser sends the order by itself (at Kai's phone: “bought ✓”).

#### Beginner

> The cake's on the table, but the candles aren't lit yet. Can you have a slice already? If the grown-ups say, "Wait for the candles!", you sit and wait. If they say, "Go on!", you're already eating.

> **Like in real life:** a shop with the lights on, but nobody at the till yet. You can look, but you can't pay.

#### Advanced

> - **Everybody's without a script for a moment.** The page can be seen first, and its script comes later, sometimes much later (React). Making the page work is called hydration.
> - **A plain button lost the tap.** The script came 1.5 seconds later, and never heard of it. A form sent the order at once _(tried out)_.
> - **In React, it's the same:** a tap on a button with `onClick` was lost. A form with an address and `onSubmit` was sent by the browser _(tried out)_.
> - **A React form with a function as its `action`** kept the tap, and did the work when the script arrived. If the script never came, nothing happened _(tried out)_.
> - **A Server Action in a Server Component** is sent even before JavaScript has loaded, or without it. In a Client Component, the order waits in a queue until the page is ready (Next.js).

> **Example:**
>
> ```text
> // lost, if you tap too soon
> <button onClick={buy}>Buy</button>
>
> // sent, with or without the script
> <form method="post" action="/buy"
>       onSubmit={buyWithoutReload}>
>   <button>Buy</button>
> </form>
> ```

**Terms:** Hydration · Server Action

### Step 8. Blow out the candles

**Scene:** before the page goes out, the shop's people switch the script off and try everything (at JavaScript: “off, to try it out”). Reading, looking around and buying all work (at HTML: “read, look, buy ✓”). The 3D kettle doesn't (amber, at the Old tablet: “no 3D here”). That's fine, because there's a photo and a sentence (at the Old tablet: “a photo and words ✓”). From now on, a test does that for them (at the Shop server: “a test, every time ✓”).

#### Beginner

> Before the guests come, blow out the candles and have a look. Is there still a cake? Yes? Then you can light them again. Happy birthday!

> **Like in real life:** switch off the car's satnav for a moment. Do you still know the way?

#### Advanced

> - **Write down what must work without a script:** read, find, buy. It's the same list as in Graceful Degradation, but this time you build it first _(general)_.
> - **Try it for real.** Browsers can switch JavaScript off in their developer tools. Playwright can do it for a whole test, with `javaScriptEnabled: false` _(tried out)_.
> - **Block the script as well.** "Switched off" and "didn't arrive" aren't the same: `<noscript>` only showed its message for the first _(tried out)_.
> - **Not everything has a plain version.** A photo editor or a 3D scene needs a script. Offer what you can, such as a table instead of a chart (GOV.UK). In this app, the lesson's text can be read without JavaScript, but the 3D scene can't be shown _(tried out)_.
> - **Is it worth it?** For a shop, a form or a page to read, it's cheap if you start with it, and expensive if you add it later _(general)_. Every UK government service has to be built like this (GOV.UK).

> **Example:**
>
> ```text
> test.use({
>   javaScriptEnabled: false,
> });
>
> test("buys a kettle",
>   async ({ page }) => {
>     await page.goto("/kettle");
>     await page.click("text=Buy");
>     await expect(page)
>       .toHaveURL("/thanks");
>   });
> ```

**Terms:** Baseline · Graceful degradation

---

## Scenarios

### Half a script (branches from step 6)

This scenario has two steps.

1. **Taken over, and then gone.**
   - _Scene:_ the script arrives and takes over the Buy button first (at JavaScript: “the button’s mine!”). A moment later, it crashes (red, at JavaScript: “crashed ✗”). Kai taps Buy. The form would like to send the order, but it isn't allowed to any more (red, at HTML: “I’m not allowed to ✗”). Nothing happens (red, at Kai's phone: “Buy does nothing ✗”). That's worse than no script at all.
   - _Beginner:_ "I'll carry the cake!" says your brother, and takes it off the table. Then he sees a cat, and off he goes. Now where's the cake?
   - _Advanced:_ **`preventDefault()` tells the browser not to send.** After that, the script has to do it. When it crashed right after taking over, Buy did nothing _(tried out)_. **Half a script is worse than none:** without any, the form would have worked _(tried out)_. **It's easy to miss,** because the page looks perfect. Only the taps go nowhere _(general)_.
   - _Example:_

     ```text
     form.onsubmit = (e) => {
       e.preventDefault();
       send(form);
     };

     const cart = loadCart(); // crashes
     const send = cart.send;  // never runs
     ```

   - _Everyday example:_ somebody says "I'll tell her!", and then forgets.
   - _Terms:_ Default action

2. **Take over last.**
   - _Scene:_ now the script gets everything ready first (at JavaScript: “first, get ready”). It crashes again (red, at JavaScript: “crashed ✗”), but it hasn't touched the button yet. So the form still sends the order (at HTML: “then I’ll send it”), and Kai has a kettle (at Kai's phone: “bought ✓”).
   - _Beginner:_ First put your shoes on, open the door, and look for the cat. And only then, pick up the cake!
   - _Advanced:_ **Get everything ready, and take over in the last line.** The same crash, but Buy worked _(tried out)_. **Give the job back if it goes wrong later.** `form.submit()` sent the order the plain way _(tried out)_. **But only if nothing's been sent yet,** or Kai gets two kettles. An order number that stays the same makes it safe: see Idempotency. **Report the crash,** or nobody will know that the extra is gone _(general)_.
   - _Example:_

     ```text
     const cart = loadCart(); // crashes
     const send = cart.send;

     // only when all of that worked
     form.onsubmit = (e) => {
       e.preventDefault();
       send(form);
     };
     ```

   - _Everyday example:_ don't let go of the old rope until you're holding the new one.
   - _Terms:_ Default action · Idempotency key

### Nobody tried the plain way (branches from step 8)

This scenario has two steps.

1. **The server learned only one language.**
   - _Scene:_ the shop has a new server. The script sends its orders as JSON, and that's all the server knows (at the Shop server: “I only read JSON”). On Kai's phone, it works (at Kai's phone: “ordered ✓”), so everybody's happy. But on the Old tablet, the plain form gets an error (red, at the Old tablet: “error 415 ✗”). The form's still there, and looks as good as ever (at HTML: “looks fine to me”).
   - _Beginner:_ Grandpa asks for a slice: "Please!" But the new helper only understands "Cake, now!" So Grandpa gets nothing, and he asked so nicely.
   - _Advanced:_ **A form can't send JSON.** It sends its fields as `application/x-www-form-urlencoded`, or as `multipart/form-data` for files _(general)_. The server that only knew JSON answered `415 Unsupported Media Type` _(tried out)_. **Nobody in the team saw it,** because everybody in the team has a new phone and a fast connection _(general)_. **A plain way that nobody uses breaks quietly,** as in "Practise in the dark" in Graceful Degradation.
   - _Example:_

     ```text
     async function POST(request) {
       const type = request.headers
         .get("content-type");

       if (type !== "application/json") {
         return new Response(null,
           { status: 415 }); // the form?
       }
       return sell(await request.json());
     }
     ```

   - _Everyday example:_ the emergency exit is behind a new cupboard.
   - _Terms:_ Content type

2. **One door for both.**
   - _Scene:_ the Shop server reads both now (at the Shop server: “form or JSON: both ✓”). Kai buys on the phone (at Kai's phone: “ordered ✓”) and on the tablet (at the Old tablet: “thank you ✓”). And there's a test for each way (at HTML: “tested both ways ✓”), so it stays like that.
   - _Beginner:_ The helper learns to listen to everybody. And before each party, Grandpa comes for a slice first. Just to be sure!
   - _Advanced:_ **Read both kinds, and then do the same with them:** one function checks the order and sells the kettle _(tried out)_. **Or let the script send the form's kind,** as in step 6. Then there's only one kind to read, and that's the simplest answer _(tried out)_. **Two tests are enough:** one with the script, and one without it _(general)_. **Count the plain orders** in the real shop. If there are suddenly none, or very many, something's broken _(general)_.
   - _Example:_

     ```text
     async function POST(request) {
       const order = isJson(request)
         ? await request.json()
         : Object.fromEntries(
             await request.formData());

       return sell(check(order));
     }
     ```

   - _Everyday example:_ a post office that takes parcels at the counter and from the box outside.
   - _Terms:_ Content type · Content negotiation

---

## Components

### Kai's phone (mobile)

- **Purpose:**
  - _Beginner:_ a guest who'd like everything: cake, icing and candles.
  - _Advanced:_ a new browser that can do all the extras. On a slow connection, it's also without a script for a while.
- **Technologies:** A current version of Chrome, Safari or Firefox.

### Old tablet (mobile)

- **Purpose:**
  - _Beginner:_ a guest who's happy with a plain slice.
  - _Advanced:_ an older browser. It reads HTML and sends forms, but it doesn't know every new feature, and it can't show 3D.
- **Technologies:** An older browser; also reader modes and text browsers.

### HTML (document)

- **Purpose:**
  - _Beginner:_ the cake itself.
  - _Advanced:_ the content, the links and the forms. It's the only layer that everybody gets, so everything important is here.
- **Technologies:** HTML; server-side rendering; static site generation.

### CSS (widget)

- **Purpose:**
  - _Beginner:_ the icing. It makes the cake pretty.
  - _Advanced:_ the looks. A browser skips what it doesn't know, so new things can be added without breaking old browsers.
- **Technologies:** CSS; `@supports`; media queries.

### JavaScript (widget)

- **Purpose:**
  - _Beginner:_ the candles. Lovely, but nobody's hungry for them.
  - _Advanced:_ the extras. It improves what's already working, and takes over only when it's ready.
- **Technologies:** JavaScript; React; Next.js.

### Shop server (service)

- **Purpose:**
  - _Beginner:_ the kitchen that bakes the cake.
  - _Advanced:_ sends the page with its content, and takes orders at one address, whether they come from a form or from a script.
- **Technologies:** Node.js; Next.js; any server that can send HTML.

## Glossary (all terms used above)

Progressive enhancement · Baseline · Semantic HTML · Form submission · Post/Redirect/Get · Feature query · CSS cascade · Feature detection · User agent · Polyfill · Enhancement · Content negotiation · Hydration · Server Action · Graceful degradation · Default action · Idempotency key · Content type

## Measured (Node 22, Chromium 159, React 19.3, 2026-12-25)

| What                                                             | What happened                                                          |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------- |
| An empty page, with its script blocked, or with JavaScript off   | Blank, both times                                                      |
| The same page with real HTML                                     | Everything can be read, both times                                     |
| Script blocked: a link, and a form                               | Both work. The server gets `item=kettle&n=2`                           |
| Script blocked: an empty `required` field                        | Not sent: "Please fill out this field."                                |
| The thank-you page after a `303`, loaded again                   | Still one order                                                        |
| The script sends the form                                        | The same address and the same text. The page stays                     |
| CSS: an unknown value, and an unknown property                   | The value before it stays; the rest of the rule counts                 |
| `@supports`, for something known and something unknown           | The known part counts, and the unknown part doesn't                    |
| CSS: an unknown selector in a list, or inside `:is()`            | The whole rule is dropped, or only that selector                       |
| A browser that says it's Internet Explorer 6                     | Has `fetch` and `<dialog>`                                             |
| 3D switched off (`--disable-3d-apis`)                            | `WebGL2RenderingContext` is there; `getContext("webgl2")` gives `null` |
| One line of JavaScript that the browser can't read               | Nothing in that script runs; the next script does                      |
| A tap before the script (1.5 s late): a button, or a form        | Lost, or sent                                                          |
| React, a tap before hydration: `onClick`                         | Lost                                                                   |
| React, a tap before hydration: a form with an address            | Sent by the browser                                                    |
| React, a tap before hydration: a function as the form's `action` | Kept, and done after hydration. Without the app's script, nothing      |
| A crash after taking over the form, or before                    | Buy does nothing, or Buy works                                         |
| A crash inside the handler, then `form.submit()`                 | Buy works                                                              |
| A plain form for a server that reads only JSON                   | `415`                                                                  |
| `<noscript>`: JavaScript off, or the script blocked              | Its message is shown, or not                                           |
| One address that reads a form and JSON                           | The same order both ways                                               |
| This app's lesson page with JavaScript off                       | The lesson's text can be read. There's no 3D scene                     |

## Review

1. **Sources.** Two pages from GOV.UK were downloaded, and read together with pages saved for earlier modules. Every claim has a source, was tried out here, or is marked _(general)_. _Approved._

2. **The cake isn't new.** Software Supply Chain Security has a cake with icing as well. That one is about who made the ingredients, and this one is about what comes first. The plan missed it. _Recommended: keep it,_ because no other picture shows the order so well. Alternative: a snowman, with the snow first, and the hat and the carrot later.

3. **Two devices with the same shape.** The phone and the tablet look alike, and only their labels differ. _Recommended,_ because it needs no new shape. Alternative: an old laptop, which has a shape of its own.

4. **HTML, CSS and JavaScript stand apart,** although they're one page. It shows the two ways an order can take, and which layer is missing. _Recommended._

5. **Step 4 uses CSS grid as "something new".** Nearly every browser knows it now, but it's easy to picture. _Recommended._ Alternative: a newer feature that has to be explained first.

6. **The old tablet says it's a new one** in step 5. In the tryout, it was the other way round: a new browser that said it was an old one. The point is the same: the answer can't be trusted. _Recommended._

7. **Step 7 has the most React,** and names Server Actions in one line. That case comes from the Next.js guide and wasn't tried out, because it needs a whole Next.js app. _Recommended._

8. **This app as an example** in step 8: its text can be read without JavaScript, and its 3D scene can't be seen. _Recommended,_ because it's true and can be checked.

9. **Boundaries:** Graceful Degradation has taking things away; Fallback UI has messages and loading; Offline-First has working without a network; Idempotency has orders sent twice. Hydration, Server-Side Rendering and Accessibility will come later. _Recommended._

10. **Not covered** (one line at most, or not at all): service workers and installable apps, responsive design, islands and partial hydration, and which old browsers to support. _Recommended._
