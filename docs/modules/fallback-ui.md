# Module script: Fallback UI, the show goes on

- **Status:** Script approved (2026-12-25, all ten review items) and built (2026-12-25), Phase 7.
- **Plan approved** 2026-12-25, with all eight decisions:
  - eight steps, and two scenarios: "The understudy's ill, too" (from step 6) and "Nobody noticed" (from step 7);
  - the example: the kettle's page, with three boxes. The analogy: a school play;
  - a six-part scene, with no new shapes;
  - this module is about what people see. How React catches errors stays with Error Boundaries, and which features to drop with Graceful Degradation;
  - React in the code examples, with plain HTML for accessibility;
  - a fact check against newly downloaded docs, and a tryout with React 19.3 on this computer only;
  - search words: "placeholder", "spinner" and "loading state", added to "skeleton", "empty state" and "error state".
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **React 19.3** and **Chromium 159**: `.playwright-mcp/fb-tryout/`.
- _(Next.js docs)_ means the docs that come with the installed Next.js 16.
- _(general)_ marks well-known practice without a saved source.
- **Fact check (2026-12-25)**, against sources saved in `.playwright-mcp/fb-facts/`:
  - **React docs:** `Suspense`, `useTransition`, and `Component` (error boundaries).
  - **web.dev:** "Cumulative Layout Shift (CLS)" and "Optimize Cumulative Layout Shift".
  - **MDN:** ARIA live regions. **W3C:** Understanding WCAG 2.2, 4.1.3 Status Messages.
  - **NN/g:** Nielsen Norman Group's articles on skeleton screens, error messages and empty states.
  - **GOV.UK Design System:** "There is a problem with the service" pages.
  - MDN's page on `aria-busy` was downloaded as well, and isn't used.

## Changes from the plan

- **Step 3 is different.** The plan said "wait a moment before showing the placeholder". In React, that depends on where you wait. `Suspense` reveals content at most once every 300 ms (React docs), and a delay inside the placeholder only made the flash shorter _(tried out)_.
- **Step 2 doesn't take sides between skeletons and spinners.** The plan had a skeleton for each box, but NN/g recommends them for whole pages, and spinners for a single part.
- **"Nobody noticed" uses one extra wire,** which is hidden everywhere else.
- **Step 8 has Mia in it,** who uses a screen reader.

---

## Changes made while building

- **Step 5:** the example uses `aria-disabled` instead of `disabled`, and the last point in Advanced says why. Tried out: `disabled` made the keyboard lose its place, and `aria-disabled` didn't.
- **Steps 5 and 8:** "asks for another try" replaces "Try again" in the scene's description, because quotation marks there mean a badge in the scene. The button in the example is still called "Try again".
- **Step 8:** Mia's description has no "she" or "her", like Kai's.
- **Captions** for the code examples, and the two scenarios' one-line descriptions in the menu, are new.

---

## Learning objectives

After this module, the learner can:

1. Show each part of a page as soon as it's ready.
2. Choose a placeholder that doesn't make the page jump.
3. Avoid a placeholder that only flashes past.
4. Tell "loading", "empty" and "broken" apart, and show each one differently.
5. Write an error message that helps.
6. Decide what may stand in for missing data, and what may not.
7. Decide how much of the page one broken part may take with it.
8. Make sure that everybody hears about a change, and that somebody hears about every fallback.

## The running example

| Thing        | Value (illustrative)                                                                               |
| ------------ | -------------------------------------------------------------------------------------------------- |
| The page     | The kettle's page, on Kai's phone                                                                  |
| Its boxes    | The price, the reviews, and "You may also like"                                                    |
| Who helps    | The Shop API has the price and the ideas. The Reviews service has the reviews, and it's often late |
| In the story | A school play. Things go wrong on every evening, and the question is what the audience gets to see |

## The scene

| Part              | Shape   | Label             | Role                                      |
| ----------------- | ------- | ----------------- | ----------------------------------------- |
| Kai's page        | mobile  | Kai's page        | The whole page, as Kai sees it            |
| Price box         | widget  | Price box         | One part of the page, with the Buy button |
| You may also like | widget  | You may also like | One part of the page                      |
| Reviews box       | widget  | Reviews box       | One part of the page. Label below         |
| Shop API          | service | Shop API          | Has the price and the ideas               |
| Reviews service   | service | Reviews service   | Has the reviews. Label below              |

**Wires:** Kai's page → each box; Price box → Shop API; You may also like → Shop API; Reviews box → Reviews service. One more wire, Reviews box → Shop API, shows only in "Nobody noticed". No other wires cross.

**Layout** (look-dev screenshots: `.playwright-mcp/fb/`, with every wire and a badge of 24 characters on every part, in both themes and in Sinhala): Kai's page on the left, the three boxes in the middle, and the two services on the right. The smallest gap to the edge is 27 px.

**No engine change and no new shapes.**

---

## Chapter 1: While you wait

### Step 1. A blank page

**Scene:** Kai opens the kettle's page. The price and the ideas arrive quickly, but the reviews are slow today (amber, at the Reviews service: “3 s today”). The page wants to show everything at once, so it shows nothing (amber, at Kai's page: “blank…”), and Kai thinks that it's broken (red, at Kai's page: “broken? bye ✗”). The next time, each box is shown as soon as it's ready (at the Price box: “ready ✓”; at Kai's page: “something to read ✓”).

#### Beginner

> The school play starts at six, but one child is late. Do you keep the curtain closed until everybody's there? The audience would go home! So you open it, and the ones who are ready begin.

> **Like in real life:** a café that brings your drink straight away, and the cake when it's ready.

#### Advanced

> - **One wait for everything is as slow as the slowest part.** With one `Suspense` around three boxes, all of them appeared after 3.1 seconds. With one each, the price was there after 0.4, and the ideas after 0.7 _(tried out)_.
> - **A blank page looks broken.** People "may assume something is wrong and leave" (NN/g).
> - **Keep what you already have.** The best loading states keep as much real content on screen as possible, and use a fallback only where data is still on its way (Next.js docs).
> - **Don't overdo it.** "Don't put a Suspense boundary around every component" (React docs). Parts that belong together should arrive together.

> **Example:**
>
> ```text
> <Price />
>
> <Suspense fallback={<GreyIdeas />}>
>   <Ideas />
> </Suspense>
>
> <Suspense fallback={<GreyReviews />}>
>   <Reviews />
> </Suspense>
> ```

**Terms:** Fallback · Suspense

### Step 2. Save the seat

**Scene:** Kai is about to press Buy (at Kai's page: “about to press Buy”). At that very moment, the reviews arrive, and push everything down (red, at the Reviews box: “+300 px ✗”). Kai presses a review (red, at Kai's page: “that wasn’t Buy! ✗”). The next time, a grey shape keeps the place free (at the Reviews box: “saved: 300 px”). The reviews arrive, and nothing moves (at Kai's page: “pressed Buy ✓”).

#### Beginner

> Before the play, there's tape on the stage. It shows where the table will go. So when they carry the table in, nobody has to jump out of the way!

> **Like in real life:** a coat on a cinema seat, for a friend who's buying popcorn.

#### Advanced

> - **A page that jumps makes people press the wrong thing.** Without a placeholder, the Buy button moved by 300 pixels, and the tap landed on the reviews _(tried out)_.
> - **There's a number for it:** Cumulative Layout Shift. 0.1 or less is good, and more than 0.25 is poor (web.dev).
> - **The size matters more than the look.** With a placeholder that was too small, the button still moved by 200 pixels. With the right size, it didn't move at all _(tried out)_.
> - **You don't know the size?** Choose the most likely one, or put the late part further down the page (web.dev).
> - **Skeleton or spinner?** NN/g prefers skeletons for a whole page, and spinners for a single part. Either way, save the space.

> **Example:**
>
> ```text
> function GreyReviews() {
>   return (
>     <div
>       aria-hidden="true"
>       style={{ minHeight: 300 }}
>     />
>   );
> }
> ```

**Terms:** Skeleton · Layout shift

### Step 3. Don't flicker

**Scene:** today, the reviews are very quick. But the grey shape still comes first, and is gone again at once (amber, at the Reviews box: “grey for 0.05 s”). Kai sees a flash (amber, at Kai's page: “what was that?”). So the box waits a moment before it shows anything grey (at the Reviews box: “0.2 s: not yet”). The quick answer comes without a flash (at Kai's page: “no flash ✓”). And when the reviews are slow, the grey shape still comes (at the Reviews box: “slow: grey now”).

#### Beginner

> If the curtain closes, and opens again straight away, everybody asks, "What happened?" For a tiny change, you just leave it open. You only close it when the change takes a while.

> **Like in real life:** you don't put up a "Back soon" sign to pick up a pencil.

#### Advanced

> - **Quick answers need no placeholder.** Under a second, it isn't necessary, and one that flashes past is annoying (NN/g).
> - **With your own state, wait before you show it.** With a delay of 0.2 seconds, an answer after 0.06 seconds came without any flash _(tried out)_.
> - **`Suspense` has a rule of its own.** It reveals content "at most once every 300ms" (React docs). So an answer after 0.06 seconds was shown after about 0.35. A delay inside the fallback made it worse: a flash of less than 0.1 seconds, and no quicker answer _(tried out)_.
> - **When you're only refreshing, keep the old content.** A transition does that (React docs). The old reviews stayed on screen, and no placeholder was shown _(tried out)_.

> **Example:**
>
> ```text
> const [busy, startTransition] =
>   useTransition();
>
> // the old reviews stay, until the
> // new ones are here
> startTransition(() => {
>   setReviews(loadReviews());
> });
> ```

**Terms:** Flicker · Transition

---

## Chapter 2: When it doesn't come

### Step 4. Empty isn't broken

**Scene:** the kettle is new, and nobody has written a review (at the Reviews service: “200: none yet”). The box shows nothing at all (amber, at the Reviews box: “(nothing)”). An hour later, the Reviews service breaks (red, at the Reviews service: “503 ✗”), and the box shows exactly the same. Kai can't tell which it is (amber, at Kai's page: “none? or broken?”). Then the box says what it knows: first one (at the Reviews box: “none yet: be the first!”), and then the other (red, at the Reviews box: “couldn’t load ✗”).

#### Beginner

> The stage is empty. Is the play over? Hasn't it started? Or is somebody ill? You can't tell! So somebody comes out, and says so.

> **Like in real life:** an empty shelf. "Sold out" and "New ones on Friday" are two different signs.

#### Advanced

> - **There are four states, not one:** loading, broken, empty and ready. Decide on all four before you build the last one _(general)_.
> - **Never turn an error into "nothing".** `catch { return []; }` tells Kai that nobody has reviewed the kettle, and that isn't true _(general)_.
> - **`fetch()` doesn't fail on a 503.** Look at `response.ok`, or a broken service looks like an odd answer (Network Resilience).
> - **Don't leave it empty.** That "creates confusion". Say why there's nothing, and what to do next (NN/g).

> **Example:**
>
> ```text
> if (loading) return <GreyReviews />;
> if (error) return <CouldntLoad />;
>
> if (reviews.length === 0)
>   return <BeTheFirst />;
>
> return <List items={reviews} />;
> ```

**Terms:** Empty state · Error state

### Step 5. Say something useful

**Scene:** the Reviews service is still broken (red, at the Reviews service: “503 ✗”). The box shows what the program said (red, at the Reviews box: “Error: undefined ✗”), and Kai doesn't know what to do (red, at Kai's page: “can I still buy it? ✗”). Now the box says it in plain words (at the Reviews box: “no reviews right now”), and Kai knows that the rest works (at Kai's page: “I can still buy it ✓”). Kai asks for another try. Only the reviews are asked for again, and this time, they come (at the Reviews box: “4.6 stars ✓”).

#### Beginner

> "Technical fault in sector seven!" Nobody in the audience knows what that means. "Our king has a cold. The play goes on, and he'll be back on Friday." Now everybody knows!

> **Like in real life:** "Lift out of order. The stairs are on your left."

#### Advanced

> - **Three things:** what happened, what to do now (NN/g), and what still works _(general)_. "An error occurred" says none of them.
> - **No codes, and no blame** (NN/g). GOV.UK's pages don't say "500", or "We are experiencing technical difficulties", either. Put the details in the log.
> - **"Try again" belongs to the box.** It asks for that part only, and the rest of the page stays as it is _(general)_.
> - **One press is enough.** Ignore the next ones while it's working, but don't use `disabled` for that: the keyboard lost its place. With `aria-disabled`, it didn't _(tried out)_. Retry and Exponential Backoff has the rest.

> **Example:**
>
> ```text
> <p>
>   We can’t show the reviews right now.
>   You can still buy the kettle.
> </p>
> <button
>   aria-disabled={busy}
>   onClick={() => busy || tryAgain()}
> >
>   Try again
> </button>
> ```

**Terms:** Error state

### Step 6. The understudy

**Scene:** the Reviews service is down for the evening (red, at the Reviews service: “down ✗”). The page still has yesterday's reviews, and shows them with their date (at the Reviews box: “from yesterday: 4.6”). The Shop API can't work out ideas for Kai, so it sends what everybody likes (at You may also like: “popular today”). Then the price goes missing as well. The box shows an old one (red, at the Price box: “€29, or was it? ✗”), and that's a promise the shop may not be able to keep. So it says that it doesn't know (at the Price box: “no price: can’t buy yet”).

#### Beginner

> The king has a cold, so another child plays the king. That's an understudy. It isn't quite the same, but it's still a good evening! But nobody should pretend to be your doctor. For some jobs, you wait for the real one.

> **Like in real life:** a supply teacher can read you a story, but can't write your school report.

#### Advanced

> - **From best to worst:** older data with its date, something general, plain words, and nothing at all _(general)_. Circuit Breaker has the same list, seen from the server.
> - **Say that it's a stand-in.** "From yesterday" is honest. Without the date, it's just wrong _(general)_.
> - **Never guess** a price, the stock, a balance, or whether somebody is allowed to do something _(general)_.
> - **Is the main thing missing?** Then don't offer the button. Without a price, there's nothing to buy _(general)_.

> **Example:**
>
> ```text
>                 may show instead
> reviews         yesterday’s + date
> ideas           what’s popular
> photo           a grey shape + text
>
> price           nothing: say so
> stock           nothing: say so
> ```

**Terms:** Stale data

---

## Chapter 3: The show goes on

### Step 7. How big is the hole?

**Scene:** a review has no name in it, and the Reviews box breaks while it's being drawn (red, at the Reviews box: “crashed ✗”). Nobody has planned for that, so the whole page disappears (red, at Kai's page: “all gone ✗”). Then there's a safety net around the whole page. Now Kai gets a message, but still no kettle (amber, at Kai's page: “sorry, no page”). Then each box gets a net of its own (at the Reviews box: “net: just this box”), and only the reviews are missing (at Kai's page: “kettle ✓, reviews ✗”).

#### Beginner

> A lamp breaks in the middle of the play. Do you switch off every light in the school? No! Only that corner of the stage goes dark, and the play goes on.

> **Like in real life:** a blown fuse. The kitchen's dark, but you can still read in bed.

#### Advanced

> - **With no net, one box takes everything with it.** React removes what's on the screen (React docs). When the reviews broke, even the title was gone _(tried out)_.
> - **One net around the boxes** kept the title, and lost the price and the ideas. **One net for each** lost only the reviews _(tried out)_.
> - **Put a net where a part makes sense on its own.** Around every button is too much. If the price breaks, the Buy button should go with it _(general)_.
> - **An error goes up to the closest net** (React docs). Error Boundaries will show how they work, and what they don't catch.

> **Example:**
>
> ```text
> <Price />
>
> <SafetyNet fallback={<NoReviews />}>
>   <Suspense
>     fallback={<GreyReviews />}
>   >
>     <Reviews />
>   </Suspense>
> </SafetyNet>
> ```

**Terms:** Error boundary

### Step 8. Tell everybody

**Scene:** Mia is shopping, too. Mia can't see the screen, so the phone reads the page out loud. Mia asks for another try, the button disappears, and it goes quiet (red, at Kai's page: “…? ✗”). The reviews have arrived (at the Reviews box: “4.6 stars”), but nobody has told Mia. The next time, the page says what it's doing (at Kai's page: “says: loading reviews”). When they're there, it says that, too (at Kai's page: “says: reviews are here”), and Mia is still in the right place (at the Reviews box: “Mia’s here ✓”).

#### Beginner

> Somebody in the audience can't see the stage. When the king falls over, everybody laughs, and they don't know why. So a friend whispers, "The king fell over!"

> **Like in real life:** a bus that says the name of the next stop out loud.

#### Advanced

> - **Say it without moving anybody.** Put short news into an element with `role="status"`. A screen reader waits until the user pauses, and then reads it out (MDN). WCAG asks for this, in 4.1.3 (W3C).
> - **The element has to be there first.** Put it on the page empty, and then change its text (MDN).
> - **Say when it's over, too.** If "Loading" just disappears, people who can't see it don't know that (W3C).
> - **A button that disappears takes the keyboard's place with it.** After "Try again" was removed, nothing had the focus any more. Moving it to the heading "Reviews" fixed that _(tried out)_.
> - **Hide the grey shapes** from screen readers with `aria-hidden`, and say "Loading reviews" once _(general)_.

> **Example:**
>
> ```text
> <p role="status">{news}</p>
>
> // in place of the button that’s gone
> // <h2 ref={heading} tabIndex={-1}>
> heading.current.focus();
> ```

**Terms:** Live region · Focus

---

## Scenarios

### The understudy's ill, too (branches from step 6)

This scenario has two steps.

1. **It needs the same help.**
   - _Scene:_ the Reviews service is down (red, at the Reviews service: “down ✗”). The box has a stand-in ready: the shop's best reviews. But they come from the same service (at the Reviews box: “plan B: best reviews”). So the stand-in breaks as well (red, at the Reviews box: “plan B broke, too ✗”), and with nothing left to catch it, the whole page disappears (red, at Kai's page: “all gone ✗”).
   - _Beginner:_ The king has a cold. The understudy steps in, and sneezes! They'd shared a cup.
   - _Advanced:_ **A fallback is code, too, and it can break.** When it did, React removed the whole page _(tried out)_. **Look at what it needs.** The same service, the same network and the same data will fail together _(general)_. **Even its code can be missing.** A fallback that had to be downloaded first took the page down as well, because the server didn't answer _(tried out)_.
   - _Example:_

     ```text
     plan A   reviews    Reviews service ✗
     plan B   best ones  Reviews service ✗
     plan C   (none)     → no page at all
     ```

   - _Everyday example:_ a torch for when the lights go out, that has to be plugged in.
   - _Terms:_ Fallback · Error boundary

2. **One that needs nothing.**
   - _Scene:_ now there's one more stand-in under the others: a few plain words that are already on the page (at the Reviews box: “plan C: plain words”). Plan B breaks again (red, at the Reviews service: “down ✗”), but this time, the words are there (at the Reviews box: “no reviews right now”), and so is the kettle (at Kai's page: “kettle ✓”).
   - _Beginner:_ If everybody has a cold, somebody comes out and tells the story. For that, you don't need a costume.
   - _Advanced:_ **The last fallback should need nothing:** no request, no data, no extra download _(general)_. **A net under the net** caught both kinds of broken fallback, and the price stayed on the page _(tried out)_. **Try it out.** Block the service in the browser's developer tools, and look at the page _(general)_.
   - _Example:_

     ```text
     <SafetyNet fallback={<PlainWords />}>
       <SafetyNet
         fallback={<BestReviews />}
       >
         <Reviews />
       </SafetyNet>
     </SafetyNet>
     ```

   - _Everyday example:_ a candle. It works without electricity.
   - _Terms:_ Fallback

### Nobody noticed (branches from step 7)

This scenario has two steps.

1. **A week without reviews.**
   - _Scene:_ the Reviews service breaks on Monday (red, at the Reviews service: “down since Monday ✗”). The box is polite, and just hides (at the Reviews box: “hidden”). The page looks fine (at Kai's page: “looks fine ✓”), so nobody complains. By Friday, it's still broken (amber, at the Shop API: “nobody told us”).
   - _Beginner:_ The understudy is so good that nobody notices. And nobody asks why the king hasn't been to school for a week!
   - _Advanced:_ **A good fallback hides the problem** from the people who should fix it, too _(general)_. **The server may not know.** If the box broke while it was being drawn, every request was answered with a `200` _(general)_. **"No complaints" isn't a measurement.** Most people just leave _(general)_.
   - _Example:_

     ```text
                Mon   Tue   Wed   Thu
     errors       0     0     0     0
     fallbacks    ?     ?     ?     ?
     ```

   - _Everyday example:_ a smoke alarm without a battery. It's lovely and quiet.
   - _Terms:_ Fallback

2. **Ring the bell.**
   - _Scene:_ now, every time a box has to use its fallback, the page says so (at the Reviews box: “fallback: reported”). The Shop API counts them (at the Shop API: “412 today: alarm!”). Somebody looks, and mends the service on the same day (at the Reviews service: “mended ✓”), and Kai can read the reviews again (at Kai's page: “4.6 stars ✓”).
   - _Beginner:_ The understudy goes on stage, and somebody rings the king's mum. "Is he all right? Shall we bring some soup?"
   - _Advanced:_ **Report every fallback, not only every error.** React tells you about each error that a net has caught, with `onCaughtError` _(tried out)_. GOV.UK says, log all of them, and fix them as quickly as possible. **Count them, and set an alarm** on the share of pages that needed one _(general)_. **Don't send private things** along, such as names or what somebody typed _(general)_. Logging, Metrics and Observability will go further.
   - _Example:_

     ```text
     createRoot(element, {
       onCaughtError(error) {
         navigator.sendBeacon(
           "/fallbacks",
           error.name,
         );
       },
     });
     ```

   - _Everyday example:_ the light in a car that says you're on the reserve tank.
   - _Terms:_ Error boundary

---

## Components

### Kai's page (mobile)

- **Purpose:**
  - _Beginner:_ the whole stage, as the audience sees it.
  - _Advanced:_ the kettle's page. It decides which parts wait for each other, and how much disappears when one of them breaks.
- **Technologies:** React, or any other UI library.

### Price box (widget)

- **Purpose:**
  - _Beginner:_ the part of the play that you can't do without.
  - _Advanced:_ the price and the Buy button. It has no stand-in, because a guessed price would be a false promise.
- **Technologies:** a UI component.

### You may also like (widget)

- **Purpose:**
  - _Beginner:_ a little dance in the interval. Nice, but the play works without it.
  - _Advanced:_ ideas for Kai. If there are none for Kai, what's popular will do.
- **Technologies:** a UI component.

### Reviews box (widget)

- **Purpose:**
  - _Beginner:_ the king, who's often late, and has a cold.
  - _Advanced:_ what other people think of the kettle. It can be loading, empty, broken or ready, and has to look different each time.
- **Technologies:** a UI component, `Suspense`, an error boundary.

### Shop API (service)

- **Purpose:**
  - _Beginner:_ the people behind the stage who hand out the costumes.
  - _Advanced:_ has the price and the ideas. In "Nobody noticed", it also counts the fallbacks.
- **Technologies:** Node.js, or any web server.

### Reviews service (service)

- **Purpose:**
  - _Beginner:_ the king's family. When they're late, so is the king.
  - _Advanced:_ has the reviews. It's a separate service, so it can be slow or broken while the shop is fine.
- **Technologies:** any web service.

## Glossary (all terms used above)

Fallback · Suspense · Skeleton · Layout shift · Flicker · Transition · Empty state · Error state · Stale data · Error boundary · Live region · Focus

## Measured (React 19.3, Chromium 159, 2026-12-25)

| What                                                 | Result                                                         |
| ---------------------------------------------------- | -------------------------------------------------------------- |
| No placeholder, 300 px of reviews arrive             | Buy moved by 300 px, layout shift 0.057, the tap missed        |
| Placeholder of 100 px (too small)                    | Buy moved by 200 px, layout shift 0.033, the tap missed        |
| Placeholder of 300 px                                | Nothing moved, the tap hit Buy                                 |
| `Suspense`, answer after 60 ms                       | Placeholder on screen for about 0.3 s, content at about 0.35 s |
| The same, with a 200 ms delay inside the fallback    | Placeholder for 0.07 s, content no earlier                     |
| Own state, answer after 60 ms, delay of 200 ms       | No placeholder, content at about 0.1 s                         |
| Refresh in a transition                              | No placeholder, the old content stayed                         |
| One `Suspense` for three boxes, or one each          | Price after 3.1 s, or after 0.4 s                              |
| A broken box with no net, one net, or one for each   | Blank page; title only; only the reviews missing               |
| A fallback that throws, or that can't be downloaded  | Blank page                                                     |
| "Try again" removed while it had the focus           | The focus was lost; with `focus()`, it was on the heading      |
| "Try again" set to `disabled` while it had the focus | The focus was lost; with `aria-disabled`, it stayed            |

## Review

1. **Sources.** All 12 pages were downloaded and read. Points marked _(general)_ are well-known practice, mostly in steps 4 to 7 and "Nobody noticed". _Recommended: keep them._

2. **Illustrative values:** the kettle, €29, 4.6 stars, 412 fallbacks, and the week without reviews. All the timings and distances were measured on this computer, on a small test page. The layout shift score depends on the size of the screen, so only the pixels are in the lesson. _Recommended._

3. **Step 3 is harder than the plan.** The easy advice is wrong for `Suspense`, so Advanced has both ways. Beginner stays simple. _Recommended._ Alternative: only the way with your own state.

4. **NN/g and common practice differ** about a skeleton for a single box. Step 2 says so in one line. _Recommended._

5. **Mia, who can't see the screen, is in step 8** as somebody using the shop, and not as somebody to feel sorry for. _Recommended._

6. **No screen reader was run.** What's said about them comes from MDN and W3C. Where the focus goes was tried out in Chromium only. _Recommended._

7. **Step 6 shows an old price as a mistake.** Some shops do show one, with "from" or a date. Here, the rule is simple: no promise that the shop may have to break. _Recommended._

8. **`SafetyNet` in the examples** is a small error boundary, and isn't explained line by line. Error Boundaries will do that. _Recommended._

9. **Boundaries:** Error Boundaries has how errors are caught; Graceful Degradation has what to switch off; Circuit Breaker has the server's fallbacks; Retry and Exponential Backoff has trying again; Service Worker Cache has the offline page. _Recommended._

10. **Not covered** (one line at most, or not at all): progress bars, forms that keep what you typed, streaming from the server, pages for 404 and 500, and animated placeholders. _Recommended._
