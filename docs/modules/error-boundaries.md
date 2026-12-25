# Module script: Error Boundaries, the net under the trapeze

- **Status:** Script approved (2026-12-25, all ten review items) and built (2026-12-25), Phase 7.
- **Plan approved** 2026-12-25, with all eight decisions:
  - eight steps, and two scenarios from step 7: "Try again, and again" and "The error that came along";
  - the example: the kettle's page. The analogy: a circus, with trapeze artists above and nets below;
  - a six-part scene, with no new shapes. The two nets are parts that can be clicked;
  - plain React. Next.js's `error.js` and `catchError`, and the `react-error-boundary` library, get short mentions. Nothing is installed;
  - nets for whole micro-frontends stay with Error Isolation, and dropping features stays with Graceful Degradation;
  - a tryout with React 19.3 on this computer only, with production builds, and with drawing on the server;
  - a fact check against public pages from react.dev, MDN and the library's README;
  - search words: "componentDidCatch", "white screen" and "crash".
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **React 19.3** and **Chromium 159**: `.playwright-mcp/eb-tryout/`.
- _(Next.js docs)_ means the docs that come with the installed Next.js 16.
- _(general)_ marks well-known practice without a saved source.
- **Fact check (2026-12-25)**, against sources saved in `.playwright-mcp/eb-facts/`:
  - **React docs:** `Component` (error boundaries), `Suspense`, `useTransition`, `createRoot` and `hydrateRoot`.
  - **MDN:** the window's `error` and `unhandledrejection` events.
  - **react-error-boundary:** the library's README.

## Changes from the plan

- **Step 3 has something new:** when a net's own fallback breaks, only the second error is reported, and the first one is lost _(tried out)_.
- **Step 5 is more exact than the plan.** Not every `startTransition` hands errors to the net (React docs, tried out).
- **The first scenario is called "Try again, and again",** because quotation marks in a title would look like a badge.
- **One extra wire,** from the Reviews net to the Shop server, shows only in step 8.

---

## Changes made while building

- **"Try again, and again", step 1:** the end of the scene's description is reworded, and the meaning is the same.
- **Captions** for the code examples, and the two scenarios' one-line descriptions in the menu, are new.

---

## Learning objectives

After this module, the learner can:

1. Say what React does with an error that nobody catches.
2. Write a small error boundary, and say what each of its two methods is for.
3. Tell which boundary catches an error, and what happens when a fallback breaks.
4. Name what a boundary doesn't catch, and handle a broken click.
5. Hand a late error to the closest boundary.
6. Explain what happens to an error on the server.
7. Make "Try again" work, and keep what the user typed.
8. Make sure that every error is reported once, whether it was caught or not.

## The running example

| Thing        | Value (illustrative)                                                                       |
| ------------ | ------------------------------------------------------------------------------------------ |
| The page     | The kettle's page, on Kai's phone, with a price and a Buy button, and with reviews         |
| The nets     | One around the whole page, and one around the reviews only                                 |
| What breaks  | A review without a name, a click, a late answer, and the shop's server                     |
| In the story | A circus. Artists fall now and then, and the question is who catches them, and who sees it |

## The scene

| Part        | Shape   | Label       | Role                                                     |
| ----------- | ------- | ----------- | -------------------------------------------------------- |
| Kai's page  | mobile  | Kai's page  | What Kai sees                                            |
| Page net    | breaker | Page net    | Error boundary around the whole page                     |
| Price box   | widget  | Price box   | The price and the Buy button                             |
| Reviews net | breaker | Reviews net | Error boundary around the reviews only. Label below      |
| Reviews box | widget  | Reviews box | The part that breaks most. Label below                   |
| Shop server | service | Shop server | Has the data, draws the first page, and gets the reports |

**Wires:** Kai's page → Page net → Price box; Page net → Reviews net → Reviews box; Price box → Shop server; Reviews box → Shop server. The left half is the page's component tree, and errors travel from right to left along it. One more wire, Reviews net → Shop server, shows only in step 8. No wires cross.

**Layout** (look-dev screenshots: `.playwright-mcp/eb/`, with every wire and a long badge on every part, in both themes and in Sinhala). The smallest gap to the edge is 17 px, with a badge that's longer than any in this script.

**No engine change and no new shapes.** The nets use the small grey switch box from Circuit Breaker (see review item 3).

---

## Chapter 1: The net

### Step 1. One fall, and the show's over

**Scene:** one review has no name in it, and the Reviews box breaks while it's being drawn (red, at the Reviews box: “broke ✗”). The error goes up through the page, and nobody has hung up a net (amber, at both nets: “no net yet”). So React takes everything away, and Kai sees an empty page (red, at Kai's page: “all white ✗”). Even the price is gone, and there was nothing wrong with it (at the Price box: “but I was fine!”).

#### Beginner

> High up in the circus tent, an artist falls. There's no net! So everybody stops, the lights go on, and the whole show is over. Even the clowns have to go home, and they didn't do anything wrong.

> **Like in real life:** one broken bulb on an old string of fairy lights, and all of them go out.

#### Advanced

> - **An error while drawing removes everything.** By default, React takes its whole UI off the screen (React docs). With one broken box, even the title was gone _(tried out)_.
> - **That's on purpose.** A page that's half broken can be worse than none, for example with the wrong amount next to "Pay" _(general)_.
> - **React tries twice.** The broken box was drawn a second time before React gave up _(tried out)_.
> - **"While drawing" is more than it sounds.** An error in an effect, or in data that's read with `use()`, counts as well _(tried out)_. A click doesn't: that's step 4.

> **Example:**
>
> ```text
> <Title />
> <Price />
> <Reviews />   // throws an error
>
> // what’s left on the page:
> <div id="root"></div>
> ```

**Terms:** Render · Uncaught error

### Step 2. Hang up a net

**Scene:** now there's a net around the reviews (at the Reviews net: “net’s up ✓”). The Reviews box breaks again (red, at the Reviews box: “broke ✗”). The net has two jobs. First, it shows something else (at the Reviews net: “1. show other words”). Then it writes down what happened (at the Reviews net: “2. write it down”). Kai still has the kettle (at Kai's page: “kettle ✓, reviews ✗”).

#### Beginner

> Now there's a net under the trapeze. The artist falls, bounces, and waves! The show goes on. And somebody writes in a little book who fell, and where.

> **Like in real life:** the rails on a bunk bed. You can roll over, and you don't fall out.

#### Advanced

> - **Two methods, two jobs.** `getDerivedStateFromError` chooses what to show, and should do nothing else. `componentDidCatch` is the place to report the error (React docs).
> - **It has to be a class.** There's no way to write one as a function yet. Write it once, and use it everywhere, or take the `react-error-boundary` library (React docs).
> - **It catches everything below it,** however deep (React docs). The rest of the page stayed as it was _(tried out)_.
> - **It isn't try and catch.** A `try` around `<Reviews />` catches nothing, because React draws the box later _(general)_.

> **Example:**
>
> ```text
> class Net extends Component {
>   state = { error: null };
>
>   static getDerivedStateFromError(e) {
>     return { error: e };
>   }
>   componentDidCatch(e, info) {
>     report(e, info.componentStack);
>   }
>   render() {
>     return this.state.error
>       ? this.props.fallback
>       : this.props.children;
>   }
> }
> ```

**Terms:** Error boundary · Fallback · Component stack

### Step 3. The closest net

**Scene:** there are two nets now. The Reviews box breaks (red, at the Reviews box: “broke ✗”), and the closest net catches it (at the Reviews net: “caught ✓”). The other one has nothing to do (at the Page net: “not my turn”). The next time, the Reviews net's own words break (red, at the Reviews net: “my words broke ✗”). It can't catch itself, so the Page net has to do it (at the Page net: “then I’ll catch it”), and Kai gets a message in place of the whole page (amber, at Kai's page: “sorry, no page”).

#### Beginner

> There's a small net up high, and a big one near the floor. If you fall, the small one catches you. But if the small net tears, you fall into the big one. That's why the big one is there!

> **Like in real life:** if your cup leaks, it's the saucer that keeps the table dry.

#### Advanced

> - **An error goes up to the closest net,** and stops there (Next.js docs). The one above it wasn't even told _(tried out)_.
> - **A net can't catch itself** (React docs). When a fallback broke, the next net up caught that, and replaced the title as well _(tried out)_.
> - **And the first error was lost.** Only the fallback's error was reported _(tried out)_. So keep fallbacks simple.
> - **Pass on what isn't yours.** If a net throws the error again while it's drawing, the next one gets it _(tried out)_. In Next.js, `redirect()` and `notFound()` work by throwing. Its own `catchError` lets them through (Next.js docs), so your net should, too.

> **Example:**
>
> ```text
> // in the net’s render()
> const { error } = this.state;
>
> if (error && !isMine(error)) {
>   throw error; // to the next net
> }
> ```

**Terms:** Error boundary · Fallback

---

## Chapter 2: What it misses

### Step 4. The popcorn seller

**Scene:** Kai presses Buy (at Kai's page: “pressed Buy”), and the button's code breaks (red, at the Price box: “the click broke ✗”). The page is still there, and the net has seen nothing (at the Page net: “nobody fell”). So Kai waits, and wonders (amber, at Kai's page: “did it work?”). The next time, the button catches its own error, and says so (at the Price box: “couldn’t add it”). Now Kai knows what to do (at Kai's page: “ok, once more ✓”).

#### Beginner

> The popcorn seller drops the whole tray. Does the net help? No, it only hangs under the trapeze! So the seller has to say it: "Oops! Wait a moment, I'll get you a new one."

> **Like in real life:** a seat belt helps in the car, but not when you trip on the stairs.

#### Advanced

> - **Nets catch drawing, not clicks** (React docs). When a click broke, the page stayed as it was, and neither the net nor React's own reports heard of it. Only the browser did _(tried out)_.
> - **That makes sense.** What's on the screen is still right, so there's no reason to take it away _(general)_.
> - **Catch it where it happens,** and show it next to the button. With `try` and a state update, the message was there, and nothing else changed _(tried out)_.
> - **Don't forget `await`.** Without it, the error comes after the `try` is over, and nobody catches it _(general)_.

> **Example:**
>
> ```text
> async function buy() {
>   setProblem(null);
>   try {
>     await addToBasket("kettle");
>   } catch {
>     setProblem("We couldn’t add it.");
>   }
> }
> ```

**Terms:** Event handler · State

### Step 5. After the show

**Scene:** the Reviews box is on the page, and asks for some more reviews (at the Reviews box: “drawn ✓”). The answer is an error, and it comes late (red, at the Reviews box: “late error ✗”). The net thinks that its work is done (at the Reviews net: “show’s over, gone”), and Kai goes on waiting (amber, at Kai's page: “still loading?”). The next time, the box throws the late error to its net (at the Reviews box: “net, catch this!”). The net catches it (at the Reviews net: “caught ✓”), and Kai knows (at Kai's page: “ok, no reviews ✓”).

#### Beginner

> The show's over, and the net is packed away. Then somebody climbs up to fetch a hat, and slips! Nobody's there to catch them. So before you climb, you call, "Could you hold the net, please?"

> **Like in real life:** a lifeguard who's already gone home.

#### Advanced

> - **Late code isn't caught:** timers, and answers that come later (React docs). The box just stayed as it was. The browser saw an `error` event for the timer, and `unhandledrejection` for the promise _(tried out)_.
> - **Read the data with `use()`,** and a failed promise goes to the net by itself _(tried out)_.
> - **Or start the work in a transition** (React docs). Only `startTransition` from `useTransition` does this. The one that's imported directly has no component, so no net can catch its errors (React docs, tried out).
> - **Or throw it from a state update,** as in the example. The net caught it _(tried out)_. The `react-error-boundary` library has `showBoundary` for this (its README).

> **Example:**
>
> ```text
> const [, setState] = useState();
>
> try {
>   await loadMore();
> } catch (error) {
>   setState(() => {
>     throw error; // to the net
>   });
> }
> ```

**Terms:** Promise · Transition

### Step 6. Behind the curtain

**Scene:** the Shop server draws the page first, and sends it to Kai. The reviews break while it's drawing (red, at the Shop server: “broke back here ✗”). There are no nets on the server, so it sends a grey shape in their place (at the Reviews box: “grey for now”). Kai's browser tries to draw the reviews again (at the Reviews box: “trying again…”), and this time, it works (at the Reviews box: “4.6 stars ✓”). The net wasn't needed (at the Reviews net: “not needed”), and Kai hasn't noticed a thing (at Kai's page: “all fine ✓”).

#### Beginner

> The clowns practise behind the curtain, and one of them falls over. Nobody in the audience sees it! There's just a sign, "Clown coming soon". Then the clown runs out, tries again, and it works.

> **Like in real life:** the first pancake went wrong in the kitchen. You only get to see the second one.

#### Advanced

> - **Nets don't work on the server** (React docs). Ours wasn't even asked _(tried out)_.
> - **`Suspense` does the job there.** React finds the closest one, sends its fallback, and tries again in the browser (React docs). When that worked, only `onRecoverableError` heard about it _(tried out)_.
> - **If it breaks in the browser as well,** the closest net catches it (React docs, tried out).
> - **Without a `Suspense`, there was no page at all:** the server had nothing to send _(tried out)_.
> - **Next.js hides the details.** In production, the browser gets a general message and a `digest`, a number that you can look up in the server's log (Next.js docs).

> **Example:**
>
> ```text
> // breaks in the browser: the net
> <Net fallback={<NoReviews />}>
>
>   {/* breaks on the server: grey */}
>   <Suspense fallback={<Grey />}>
>     <Reviews />
>   </Suspense>
>
> </Net>
> ```

**Terms:** Server-side rendering · Suspense

---

## Chapter 3: Back on the trapeze

### Step 7. Climb up again

**Scene:** Kai has written half a review (at Kai's page: “typed half a review”) when the Reviews box breaks (red, at the Reviews box: “broke ✗”). Kai asks for another try. The net forgets the fall (at the Reviews net: “forgotten, go on!”), and the box is drawn from the beginning (at the Reviews box: “good as new ✓”). But Kai's words were in the box, and they're gone (red, at Kai's page: “my words are gone ✗”). The next time, the page keeps them outside the net (at the Page net: “I’ve got the words”), and they're still there after another try (at Kai's page: “my words are here ✓”).

#### Beginner

> The artist climbs up and starts again, from the very beginning. But the juggling balls are all over the floor! Next time, a friend holds the balls. Then nothing's lost.

> **Like in real life:** if you turn a game off and on again, it works, but you're back at level one. Unless you saved it.

#### Advanced

> - **A net stays down until you tell it.** It remembers the error in its state, so "Try again" has to clear that _(tried out)_.
> - **Everything inside starts from nothing.** The text that was typed inside the net was gone, and a field outside it kept its text _(tried out)_.
> - **If the reason is still there, it falls again.** The net caught the same error a second time _(tried out)_.
> - **Drawing again isn't asking again.** In Next.js, `reset()` only draws, and `retry()` also fetches the data again. In most cases, you want `retry()` (Next.js docs). The scenario "Try again, and again" shows why.

> **Example:**
>
> ```text
> // in the net
> tryAgain = () => {
>   this.props.onTryAgain?.();
>   this.setState({ error: null });
> };
>
> <button onClick={this.tryAgain}>
>   Try again
> </button>
> ```

**Terms:** State · Error boundary

### Step 8. Who saw it?

**Scene:** the Reviews box breaks (red, at the Reviews box: “broke ✗”), and the net catches it (at the Reviews net: “caught ✓”). Kai's page looks all right (at Kai's page: “looks fine”), and nobody in the shop knows (amber, at the Shop server: “heard nothing”). The next time, the net tells the shop (at the Reviews net: “caught, and told”). The broken click is reported as well (at the Price box: “not caught, but told”). Now the shop has both, and can put them right (at the Shop server: “2 to repair ✓”).

#### Beginner

> The net caught the artist, and everybody claps. But why did the artist fall? The rope is nearly through! If nobody says so, the next one falls, too. So you always tell the person who mends the ropes.

> **Like in real life:** you tell the caretaker about the broken swing, even if nobody was hurt.

#### Advanced

> - **A caught error is quiet.** In production, it never gets to the browser's `error` event (React docs, tried out). By default, React only writes it to Kai's own console (React docs).
> - **React has three reports,** set up where the page starts: `onCaughtError`, `onUncaughtError` and `onRecoverableError` (React docs). All three were called _(tried out)_.
> - **Clicks and late code need two more:** the browser's `error` and `unhandledrejection` events (MDN, tried out).
> - **Report each one once.** `componentDidCatch` and `onCaughtError` were both called for the same error _(tried out)_. Choose one of them.
> - **The component stack says where,** but production builds shorten the names. Keep the source maps, and let your error tool read them _(general)_.

> **Example:**
>
> ```text
> createRoot(element, {
>   onCaughtError: report,
>   onUncaughtError: report,
>   onRecoverableError: report,
> }).render(<Shop />);
>
> // clicks and late code
> window.addEventListener(
>   "error", reportEvent);
> window.addEventListener(
>   "unhandledrejection", reportEvent);
> ```

**Terms:** Component stack · Uncaught error · Source map

---

## Scenarios

### Try again, and again (branches from step 7)

This scenario has two steps.

1. **It remembers the fall.**
   - _Scene:_ the Shop server is down for a moment (red, at the Shop server: “down ✗”), and the Reviews box keeps the answer that it got (red, at the Reviews box: “kept: 503 ✗”). The net shows its words (at the Reviews net: “sorry, no reviews”). A minute later, the server's back (at the Shop server: “back ✓”). Kai asks for another try, but the box only looks at the old answer (red, at the Reviews box: “still 503 ✗”). Nobody has asked the server (at the Shop server: “nobody asked me”), so it doesn't matter how often Kai tries (red, at Kai's page: “it never works ✗”).
   - _Beginner:_ The artist fell because the lamp was off. The lamp's been on again for ages, but the artist still has both eyes shut. "It's dark! I can't jump!"
   - _Advanced:_ **Remembering is on purpose.** The box reads the same promise each time it's drawn. Without that, it would ask the server again on every drawing _(general)_. **But it remembers failures, too.** The server was well again, and "Try again" failed at once, without a single new request _(tried out)_. **`lazy()` does the same** with code that couldn't be downloaded _(tried out)_.
   - _Example:_

     ```text
     let kept;

     function loadReviews() {
       kept ??= fetchReviews();
       return kept; // even if it failed
     }
     ```

   - _Everyday example:_ calling the shop again and again, when all you hear is yesterday's message on your own phone.
   - _Terms:_ Promise · State

2. **Forget it first.**
   - _Scene:_ the Reviews box still has the old answer (red, at the Reviews box: “kept: 503 ✗”). Kai asks for another try, and this time, the box throws the old answer away first (at the Reviews box: “thrown away”). It asks the server again (at the Shop server: “asked again ✓”), and here are the reviews (at the Reviews box: “4.6 stars ✓”). Kai's happy (at Kai's page: “it works ✓”).
   - _Beginner:_ "Open your eyes!" calls the clown. The artist looks. "Oh, it's light!" And jumps.
   - _Advanced:_ **Clear the failed answer first, and then the net.** The server got a second request, and the reviews came _(tried out)_. **This app does it, too.** Each lesson is downloaded when you open it. If that fails, "Try again" forgets the failed download first _(this app)_. **In Next.js, `retry()` does both** (Next.js docs).
   - _Example:_

     ```text
     function forgetReviews() {
       kept = undefined;
     }

     <Net onTryAgain={forgetReviews}>
       <Reviews />
     </Net>
     ```

   - _Everyday example:_ to see today's weather, you turn the page of the calendar first.
   - _Terms:_ Promise

### The error that came along (branches from step 7)

This scenario has two steps.

1. **Another page, the same error.**
   - _Scene:_ the kettle's reviews break (red, at the Reviews box: “kettle: broke ✗”), and the net shows its words (at the Reviews net: “sorry, no reviews”). Kai opens the teapot's page (at Kai's page: “now the teapot”). Its reviews are fine (at the Shop server: “teapot: all fine”), but the net is still showing the same words (red, at the Reviews net: “still no reviews ✗”). Kai can't see why (amber, at Kai's page: “here, too?”).
   - _Beginner:_ One artist fell, so the clown holds up a sign: "No trapeze today". The next artist is ready, and doing very well! But the clown is still holding up the sign.
   - _Advanced:_ **It's the same net.** As long as a component stays in the same place, React keeps its state _(general)_. So the net still remembers the kettle's error, and the teapot's reviews weren't drawn at all _(tried out)_. **It looks as if everything's broken,** although only one product is _(general)_.
   - _Example:_

     ```text
     // kettle → teapot:
     // same place, same net, same state
     <Net fallback={<NoReviews />}>
       <Reviews of={product} />
     </Net>
     ```

   - _Everyday example:_ the "Wet paint" sign that's still on the bench a week later.
   - _Terms:_ State · Error boundary

2. **A new net for each page.**
   - _Scene:_ the kettle's reviews break again (red, at the Reviews box: “kettle: broke ✗”), and Kai opens the teapot's page (at Kai's page: “now the teapot”). This time, it gets a net of its own (at the Reviews net: “new net: teapot”), and that one hasn't seen anything break. The reviews are drawn (at the Reviews box: “4.8 stars ✓”), and Kai can read them (at Kai's page: “there they are ✓”).
   - _Beginner:_ Each artist gets a new sign, and a new sign is empty. So the show goes on.
   - _Advanced:_ **Give the net a `key`.** With another key, React makes a new net, and the teapot's page was drawn _(tried out)_. **Everything inside starts from nothing, too,** so put the key on a small net, and not around the whole page _(general)_. **Others do it for you:** `catchError` in Next.js clears the error when you go to another page (Next.js docs), and `react-error-boundary` has `resetKeys` for this (its README).
   - _Example:_

     ```text
     <Net
       key={product.id}
       fallback={<NoReviews />}
     >
       <Reviews of={product} />
     </Net>
     ```

   - _Everyday example:_ a clean plate for each course.
   - _Terms:_ Key · State

---

## Components

### Kai's page (mobile)

- **Purpose:**
  - _Beginner:_ the ring, as the audience sees it.
  - _Advanced:_ the kettle's page in Kai's browser. React removes all of it when an error gets to the top without being caught.
- **Technologies:** React.

### Page net (breaker)

- **Purpose:**
  - _Beginner:_ the big net near the floor. It catches whatever the small one lets through.
  - _Advanced:_ an error boundary around the whole page. It's the last one before React removes everything, so its fallback has to be very simple.
- **Technologies:** An error boundary; `error.js` in Next.js.

### Price box (widget)

- **Purpose:**
  - _Beginner:_ the popcorn seller: busy, useful, and not on the trapeze.
  - _Advanced:_ the price and the Buy button. What breaks here is a click, and no boundary catches that.
- **Technologies:** A UI component; `try` and `catch`.

### Reviews net (breaker)

- **Purpose:**
  - _Beginner:_ the small net, right under the trapeze.
  - _Advanced:_ an error boundary around the reviews only. It remembers the error in its state until somebody clears it.
- **Technologies:** An error boundary; the `react-error-boundary` library.

### Reviews box (widget)

- **Purpose:**
  - _Beginner:_ the artist on the trapeze. Very good, but falls now and then.
  - _Advanced:_ the part that breaks: while it's being drawn, later, or on the server.
- **Technologies:** A UI component; Suspense.

### Shop server (service)

- **Purpose:**
  - _Beginner:_ the people behind the curtain. They also keep the book of who fell.
  - _Advanced:_ it has the data, draws the first version of the page, and collects the error reports.
- **Technologies:** Node.js, or any other server that runs React.

## Glossary (all terms used above)

Render · Uncaught error · Error boundary · Fallback · Component stack · Event handler · State · Promise · Transition · Server-side rendering · Suspense · Source map · Key

## Measured (React 19.3, Chromium 159, production build, 2026-12-25)

| What broke                                         | What happened                                                                    |
| -------------------------------------------------- | -------------------------------------------------------------------------------- |
| A box, with no net                                 | Blank page; `onUncaughtError`                                                    |
| A box, with a net                                  | Only the box replaced; `componentDidCatch` and `onCaughtError`; no `error` event |
| A box, with two nets                               | The closest one caught it, the other one wasn't told                             |
| The net's own fallback                             | The next net caught it; only the fallback's error was reported                   |
| A net that throws the error again                  | The next net caught it                                                           |
| An effect; a failed promise read with `use()`      | Caught by the net                                                                |
| A click                                            | Page unchanged; only the browser's `error` event                                 |
| A timer; a promise                                 | Page unchanged; `error`; `unhandledrejection`                                    |
| `startTransition` from `useTransition`             | Caught by the net                                                                |
| `startTransition` imported from React              | Not caught; the browser's `error` event                                          |
| Thrown again from a state update                   | Caught by the net                                                                |
| On the server, with `Suspense`                     | Fallback sent; drawn again in the browser; `onRecoverableError`                  |
| On the server and in the browser                   | Caught by the net in the browser                                                 |
| On the server, without `Suspense`                  | No page from the server                                                          |
| "Try again", with text typed inside and outside    | Inside: gone. Outside: kept                                                      |
| "Try again", with a kept promise, or with `lazy()` | Failed again at once; no new request                                             |
| "Try again", after forgetting the promise          | A second request; the reviews were shown                                         |
| Kettle to teapot, same net, or with a `key`        | Still the error; or the teapot's page                                            |

## Review

1. **Sources.** Seven pages were downloaded, and read together with the saved React page on `Component` and the installed Next.js docs. Every claim has a source, or is marked. Points marked _(general)_ are well-known practice, mostly in steps 1, 2, 4 and 8, and in the scenarios. _Recommended: keep them._

2. **Illustrative values:** the kettle, the teapot, 4.6 and 4.8 stars, and the `503`. Everything marked _(tried out)_ was run on this computer, on a small test page. _Recommended._

3. **The nets use the switch box from Circuit Breaker.** I tried three shapes, and none of them looks like a net. This one is small and grey, and its name says what it is. _Recommended._ Alternative: draw a new net shape, which is a change to the 3D engine, and adds to the 3D code (291 of 300 KB used).

4. **Step 1 repeats Fallback UI's empty page** in one short step, because everything else builds on it. _Recommended._

5. **Both scenarios start from step 7,** as two ways in which "Try again" goes wrong. _Recommended._

6. **Step 5 has three ways to hand over a late error.** Beginner keeps to one idea, and Advanced has all three. _Recommended._ Alternative: only `use()`, which is the simplest.

7. **Step 6 simplifies the server.** It shows one broken box and one `Suspense`, and not how React sends a page in pieces. Streaming SSR and Hydration will do that. _Recommended._

8. **"This app does it, too"** in the first scenario is true, and checked in the code. It's the first time that a lesson mentions the app itself. _Recommended._ Alternative: leave it out.

9. **Boundaries:** Fallback UI has what to show and how many nets; Error Isolation has nets for whole micro-frontends; Graceful Degradation has what to switch off; Logging and Observability have what happens to the reports. _Recommended._

10. **Not covered** (one line at most, or not at all): `global-error.js`, forms and Server Actions, development mode's error screen, and error boundaries in other libraries, such as Vue. _Recommended._
