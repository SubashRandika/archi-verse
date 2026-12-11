# Module script: Network Resilience, the long and bumpy road

- **Status:** Script approved (2026-12-11, all ten review items) and built (2026-12-11), Phase 7.
- **Plan approved** 2026-12-11, with all eight decisions:
  - eight steps, and two scenarios: "Fast at the office" (from step 2) and "The script that stopped the shop" (from step 6);
  - the example: Kai's on a bus, looking at a kettle in the shop. The analogy: a long, bumpy road, with shopping to carry home;
  - a new six-part scene, with no new shapes;
  - one-line pointers, not lessons, for Retry and Exponential Backoff, Request Cancellation, HTTP Protocol and Offline-First Architecture, and for the future Timeout Handling, Fallback UI, Graceful Degradation, Image Optimization and Core Web Vitals;
  - plain browser code in the examples, with no libraries;
  - a fact check against newly downloaded docs;
  - a tryout in Playwright's Chromium, against a server on this computer only;
  - search words in the catalog: "slow network", "flaky connection" and "save data".
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- Offline-First Architecture is about having _no_ network. This module is about having a _bad_ one.
- **Fact check (2026-12-11)**, against sources saved in `.playwright-mcp/nr-facts/`:
  - **MDN:** `navigator.onLine`, the Network Information API, `effectiveType`, `Save-Data`, range requests, `Promise.allSettled()` and the script element.
  - **web.dev:** the Fetch Priority API, adaptive serving, and loading third-party JavaScript.
  - **HPBN:** _High Performance Browser Networking_, an older book whose ideas still hold: latency and bandwidth, and mobile networks.
  - **Chrome docs:** throttling in DevTools. **IETF:** the resumable uploads draft, version 16 (November 2026).
- _(tried out)_ means checked here in **Chromium 159** (the one Playwright uses), against a small local server: `.playwright-mcp/nr-tryout/`. The slow networks were simulated. Firefox and Safari weren't tried.
- _(general)_ marks well-known practice without a saved source. Everything else is explanation, or _illustrative_ (Review 2).

## Changes made while building

- **Step 6's example** now checks `r.ok`. `fetch()` doesn't treat a 503 as a failure, so the approved code would have missed the very error in the scene.
- **Step 7:** Kai's page's badge goes away once the whole video has arrived.
- **"Start without them":** the example's table says "ready" for `DOMContentLoaded`, which was too wide for its box, and explains it underneath.
- **Captions** for the code examples, and the two scenarios' one-line descriptions in the menu, are new.

---

## Learning objectives

After this module, the learner can:

1. Explain why "connected" doesn't mean "working", and test it properly.
2. Tell latency, bandwidth and packet loss apart, and say which one is hurting.
3. Cut the number of trips a page makes, and the weight of each one.
4. Put what matters most first.
5. Keep a page useful when one part of it fails, or is slow.
6. Carry on with an upload or a download, instead of starting again.
7. Notice that the network has changed, and try again sensibly.
8. Test on a slow network, and stop other companies' scripts from holding up the page.

## The running example

| Thing        | Value (illustrative)                                                                                                        |
| ------------ | --------------------------------------------------------------------------------------------------------------------------- |
| The page     | A kettle, in the shop, on Kai's phone                                                                                       |
| The place    | Kai's on a bus, and using its Wi-Fi                                                                                         |
| The page has | The kettle and its price (Shop server), photos (Photo server), and reviews (Reviews site, which belongs to another company) |
| Bad networks | A long road: 400 ms there and back. A narrow one: 1 Mbit/s                                                                  |
| In the story | The network is a road, and the page is shopping that has to be carried home along it                                        |

## The scene

| Part           | Shape   | Label          | Shown  | Role                                                                        |
| -------------- | ------- | -------------- | ------ | --------------------------------------------------------------------------- |
| Kai's page     | mobile  | Kai's page     | always | The kettle's page, on Kai's phone                                           |
| Bus Wi-Fi      | hop     | Bus Wi-Fi      | always | The bumpy road                                                              |
| Mobile network | hop     | Mobile network | always | Another road. Dimmed except in step 8. Label below                          |
| Photo server   | cache   | Photo server   | always | Has the shop's photos                                                       |
| Shop server    | service | Shop server    | always | Has the kettle, its price and the Buy button                                |
| Reviews site   | service | Reviews site   | always | Another company's site, with everybody's reviews of the kettle. Label below |

**Wires:** Kai's page → Bus Wi-Fi → Shop server; Bus Wi-Fi → Photo server. Bus Wi-Fi → Reviews site, and Kai's page → Mobile network → Shop server, are hidden until a step uses them.

**Layout** (look-dev screenshots: `.playwright-mcp/nr/look-dark-end.png`, `look-light-end.png`, with every wire and a badge of 24 characters on every part): Kai's page on the left, the two networks in the middle, and the three servers on the right. The only two wires that cross are never shown together.

**No engine change and no new shapes:** packets, lost messages, statuses, badges and broken links.

---

## Chapter 1: The road

### Step 1. Connected, but not really

**Scene:** the Wi-Fi sign is on (at the Bus Wi-Fi: “connected ✓”), so Kai asks for the kettle (at Kai's page: “still waiting…”). But nothing's getting through, and the Shop server doesn't hear a thing (at the Shop server: “heard nothing”). So the page sends a tiny question, and only waits for two seconds. There's no answer, and now it knows (amber, at Kai's page: “can’t reach the shop”).

#### Beginner

> You look out of the window. The road's there! So off you go. But round the corner there's a great big puddle, and nobody can get past. Seeing a road isn't the same as getting there. The only way to find out is to try.

> **Like in real life:** a phone that says it's got a signal, but the message just won't send.

#### Advanced

> - **`navigator.onLine` only knows about the phone.** `false` means that there's no network. `true` doesn't mean that the internet works, so MDN calls it "inherently unreliable". With a server that never answered, it said `true` _(tried out)_.
> - **`fetch()` just waits.** After two seconds, it hadn't given up _(tried out)_. Set a limit (Request Cancellation).
> - **So try it.** Ask your own server for something tiny. If it answers in time, the road's open.
> - **Check what came back.** On some Wi-Fi, a sign-in page answers instead of the shop _(general)_.

> **Example:**
>
> ```text
> async function canReachShop() {
>   const signal =
>     AbortSignal.timeout(2000);
>   try {
>     const r = await fetch("/ping",
>       { cache: "no-store", signal });
>     return r.status === 204;
>   } catch {
>     return false;
>   }
> }
> ```

**Terms:** Lie-fi · Captive portal

### Step 2. Long, narrow or bumpy

**Scene:** now the Wi-Fi works, but badly. First, it's a long road: even one word takes a while (at the Bus Wi-Fi: “long: 0.4 s for a word”). Then it's a narrow one: words are fine, but a big photo takes ages (at the Bus Wi-Fi: “narrow: 8 s for a photo”). And then it's bumpy: something falls off on the way (amber, at the Bus Wi-Fi: “bumpy: one got lost”), and has to be sent again (at Kai's page: “here at last ✓”).

#### Beginner

> There are three sorts of bad road. A long one: even a tiny parcel takes ages to get there. A narrow one: tiny parcels are fine, but a piano gets stuck. And a bumpy one: things fall off the back, and somebody has to go back for them.

> **Like in real life:** a drinking straw. A very long one is slow to start. A very thin one is fine for a sip, but not for a milkshake. And one with a hole in it drips.

#### Advanced

> - **Long is latency:** how long it takes to get there and back. With 400 ms of it, a 1 KB file took 421 ms _(tried out)_. A faster line doesn't make the road any shorter, and on most sites, this is the one that hurts (HPBN).
> - **Narrow is bandwidth:** how much fits at once. At 1 Mbit/s, 1 KB took 87 ms, but 1 MB took 8 seconds _(tried out)_.
> - **Bumpy is packet loss.** What's lost is sent again for you, but whatever's behind it may have to wait (HTTP Protocol).
> - **It changes all the time.** On a phone, a measurement is out of date within a second or so (HPBN). So don't measure once and keep the answer.

> **Example:**
>
> ```text
>                  1 KB    1 MB
> long             0.4 s   1.2 s
> narrow           0.1 s   8.1 s
>
> long:   400 ms there and back
> narrow: 1 Mbit/s
> ```

**Terms:** Latency · Bandwidth · Packet loss

## Chapter 2: Ask for less

### Step 3. Fewer trips

**Scene:** the page needs four things from the Shop server. It asks for one, waits for it, and only then asks for the next (amber, at Kai's page: “one by one: 1.7 s”). Then it tries again, and asks for all four at once (at the Shop server: “four at once”). They all come back together (at Kai's page: “together: 0.4 s ✓”).

#### Beginner

> You need milk, bread, eggs and jam. You could walk to the shop for the milk, and walk home. And then walk to the shop for the bread, and walk home… Or you could get it all in one go!

> **Like in real life:** telling the waiter everything you'd like, instead of calling them back four times.

#### Advanced

> - **Every trip is as long as the road.** With 400 ms there and back, four requests took 1.7 seconds one after another, and 0.4 together _(tried out)_.
> - **Look for staircases.** In DevTools' Network panel, each request that waits for the one before it is a stair _(general)_.
> - **They're easy to make:** a page loads a script, which loads the kettle, which loads its price. Or let one server ask the others (Backend for Frontend).
> - **Together has limits.** Over HTTP/1.1, the browser sends about six at a time. Twenty took four trips' time _(tried out)_.

> **Example:**
>
> ```text
> // ✗ one after another
> const kettle = await get("/kettle");
> const price = await get("/price");
>
> // ✓ together
> const [a, b, c, d] =
>   await Promise.all([
>     get("/kettle"), get("/price"),
>     get("/stock"), get("/delivery"),
>   ]);
> ```

**Terms:** Round trip · Request waterfall

### Step 4. Pack light

**Scene:** on the narrow road, the Photo server sends a huge photo (at the Photo server: “photo: 400 KB”), and Kai waits for it (amber, at Kai's page: “3.3 seconds…”). Next time, it sends one that's the right size for a phone (at the Photo server: “photo: 60 KB”), and it's soon there (at Kai's page: “0.5 seconds ✓”).

#### Beginner

> It's a long walk home, so don't carry the piano! Take the little toy piano instead. And if somebody says, "My arms are tired", give them even less to carry.

> **Like in real life:** packing for a holiday. You take the tiny toothpaste.

#### Advanced

> - **Send the size that's needed.** At 1 Mbit/s, a 400 KB photo took 3.3 seconds, and a 60 KB one half a second _(tried out)_. Image Optimization will show how.
> - **Don't fetch what nobody can see.** With `loading="lazy"`, a photo far down the page wasn't asked for _(tried out)_.
> - **Listen to "save data".** Somebody who has switched it on is asking for less. It's still experimental (MDN).
> - **`effectiveType` is only a hint.** It's a guess, from "slow-2g" to "4g", and "4g" covers everything faster too. Firefox and Safari don't have it (web.dev).

> **Example:**
>
> ```text
> const net = navigator.connection;
> const type = net?.effectiveType ?? "";
>
> if (net?.saveData ||
>     type.includes("2g")) {
>   showOnePhoto();
> } else {
>   showAllPhotos();
> }
> ```

**Terms:** Save-Data · Lazy loading

### Step 5. Bread before toys

**Scene:** everything's on the narrow road at once: photos, reviews, and somewhere behind them, the price. Kai can't buy anything (amber, at Kai's page: “price: stuck behind”). Then the page says what matters most (at the Shop server: “price and Buy: first”), and Kai can buy straight away (at Kai's page: “ready to buy ✓”). The photos come next (at the Photo server: “photos: second”), and the reviews come when they come (at the Reviews site: “reviews: last”).

#### Beginner

> Your bag's only small. So what goes in first? The bread, because everybody's hungry! The toys can come home on the next trip.

> **Like in real life:** an ambulance. All the cars move over, and let it go first.

#### Advanced

> - **Everything shares one road.** A photo that nobody's looking at slows down the price that everybody wants _(general)_.
> - **Tell the browser.** With `fetchpriority="high"`, the last of twelve pictures was asked for third, instead of about eleventh _(tried out)_. Chrome, Firefox and Safari all have it (web.dev).
> - **Ask for the extras later,** once the important part is there _(general)_.
> - **Make the important part need nothing else.** If the price and the Buy button are in the page itself, they can't be held up by a script _(general)_. Core Web Vitals will show how to measure it.

> **Example:**
>
> ```text
> <img src="kettle.jpg"
>   fetchpriority="high">
>
> <img src="toaster.jpg"
>   fetchpriority="low"
>   loading="lazy">
>
> fetch("/reviews",
>   { priority: "low" });
> ```

**Terms:** Fetch priority

## Chapter 3: Expect bumps

### Step 6. One lost bag

**Scene:** the page asks all three servers. The kettle and its photos arrive, but the Reviews site is broken (red, at the Reviews site: “503 ✗”). The page gives up on everything (red, at Kai's page: “nothing to show ✗”). Then it tries again, and treats each part separately. The Reviews site's still broken, but now there's a kettle to buy (at Kai's page: “kettle ✓, reviews ✗”).

#### Beginner

> You're carrying three bags home, and one of them splits. Do you throw the other two away? Of course not! You take them inside, and you say, "The apples got lost. Shall I go back for some more?"

> **Like in real life:** a café that's run out of soup doesn't close. It just crosses out the soup.

#### Advanced

> - **`Promise.all` is all or nothing.** When one of four parts failed, the page had nothing to show. `Promise.allSettled` kept the other three _(tried out)_.
> - **Slow is broken, too.** `allSettled` waits for the slowest one, and one that never answered kept it waiting. With a limit of a second on each, it was done in a second _(tried out)_.
> - **Give each part its own message,** and its own "Try again" _(general)_. Fallback UI and Graceful Degradation will go further.
> - **Some parts you can't do without.** If the price is missing, don't sell the kettle _(general)_.

> **Example:**
>
> ```text
> async function get(url) {
>   const r = await fetch(url, {
>     signal: AbortSignal.timeout(1000),
>   });
>   if (!r.ok) throw Error(r.status);
>   return r.json();
> }
>
> const [kettle, reviews] =
>   await Promise.allSettled([
>     get("/kettle"),
>     get("https://reviews.example/7"),
>   ]);
> ```

**Terms:** Partial failure

### Step 7. Carry on where you stopped

**Scene:** Kai's old kettle is broken, and the shop would like to see it. So Kai sends a video (at Kai's page: “video: 5 MB”). It's more than halfway when the bus goes into a tunnel (red, at the Bus Wi-Fi: “tunnel ✗”). When it comes out, the page doesn't start again. It asks how much got there (at the Shop server: “3 MB so far”), and sends the rest (at Kai's page: “only 2 MB to go”), until it's all there (at the Shop server: “5 MB: got it ✓”).

#### Beginner

> You're halfway home with the shopping when it starts to rain, so you wait under a tree. When it stops, do you go all the way back to the shop, and start again? No! You carry on from the tree.

> **Like in real life:** a bookmark. You don't have to start the book again every night.

#### Advanced

> - **Send it in pieces.** A 5 MB video was cut off after 3. Starting again, 8 MB had to travel. In ten pieces, 5 did _(tried out)_.
> - **Ask the server how far it got.** It may have more than you think, because the answer can be what got lost _(general)_.
> - **For downloads, it's built in.** `Range` asks for the rest, and the answer's a `206` (MDN). For uploads, there's a standard on the way, but it's still a draft (IETF, November 2026).
> - **Time the silence, not the whole trip.** A limit of 3 seconds cut off a slow download that was doing fine. A limit of 1.5 seconds _with nothing new_ let it finish, and still noticed one that had stopped _(tried out)_.

> **Example:**
>
> ```text
> let at = await howMuchGotThere();
>
> while (at < file.size) {
>   const piece =
>     file.slice(at, at + 500_000);
>   at = await sendPiece(at, piece);
> }
> ```

**Terms:** Resumable upload · Range request

### Step 8. The road changes

**Scene:** Kai's just opened another kettle when the bus stops, and Kai gets off. The Wi-Fi goes (red, at the Bus Wi-Fi: “gone ✗”), and the request goes with it (amber, at Kai's page: “lost: try again”). But the phone finds another network (at the Mobile network: “connected ✓”). The page notices, and asks again that way (at the Shop server: “here’s the kettle”). And here it is (at Kai's page: “got it ✓”).

#### Beginner

> Oh no, the road's closed! But look, there's a path across the field. So you go that way instead. You just have to notice, and set off again.

> **Like in real life:** a satnav. You miss a turning, and it finds you another way.

#### Advanced

> - **Expect it.** On a phone, losing the network is normal, not an exception (HPBN).
> - **What was on its way is lost.** The page gets an error, such as "Failed to fetch" _(tried out)_. HTTP/3 can sometimes carry on (HTTP Protocol).
> - **Listen for `online`, but don't rely on it.** When the connections were cut, no event came at all _(tried out)_. Try again when Kai comes back to the page, too.
> - **Only repeat what's safe.** Reading is. Buying needs an ID first (Idempotency).
> - **Not all at once.** A whole bus comes out of the tunnel together, so wait a random moment (Retry and Exponential Backoff).

> **Example:**
>
> ```text
> function retry() {
>   if (failed.size > 0) loadAgain();
> }
>
> addEventListener("online", retry);
> document.addEventListener(
>   "visibilitychange", () => {
>     if (!document.hidden) retry();
>   });
> ```

**Terms:** Network handover

---

## Scenarios

### Fast at the office (branches from step 2)

This scenario has two steps.

1. **It's fast for us.**
   - _Scene:_ today, Kai works for the shop, and tries the new page at the office (at Kai's page: “office: 0.03 s ✓”). Everybody's pleased. But on the bus, that same page is much too heavy (amber, at the Bus Wi-Fi: “long and narrow”), and most people give up (red, at Kai's page: “17 seconds ✗”).
   - _Beginner:_ You try your new roller skates on the living room floor. They're perfect! Then you take them out on the bumpy road, and, oh dear.
   - _Advanced:_ **The page was the same.** Its 2 MB took 0.03 seconds with no limits, 2 on a good mobile network, and 17 on a bad one _(tried out)_. **Yours is the best case:** a fast computer, a fast network, and a server that's close by _(general)_. **Averages hide it.** Look at your slowest visitors too _(general)_.
   - _Example:_

     ```text
     one page, 2 MB

     the office          0.03 s
     60 ms, 9 Mbit/s     2 s
     400 ms, 1 Mbit/s   17 s
     ```

   - _Everyday example:_ a raincoat that's only ever been tried on indoors.
   - _Terms:_ Latency · Bandwidth

2. **Try it in the rain.**
   - _Scene:_ now Kai makes the office network slow on purpose (at the Bus Wi-Fi: “slow, on purpose”), and sees what everybody else sees (amber, at Kai's page: “17 seconds”). So the page gets lighter (at the Photo server: “2 MB → 300 KB”), and it's ready for a real bus (at Kai's page: “3 seconds ✓”).
   - _Beginner:_ If you want to know whether your boots let the water in, don't wait for a storm. Go and stand in a puddle!
   - _Advanced:_ **DevTools can slow your network down** (Chrome docs), and so can an automatic test. It makes the road long and narrow, but its lost packets are for video calls (WebRTC). **With 300 KB, it took 3.3 seconds** on the same bad network _(tried out)_. **Fail the test if it's too slow,** or it'll creep back _(general)_. **Simulated isn't real.** Try a real phone on a real bus, and measure real visitors _(general)_.
   - _Example:_

     ```text
     // a Playwright test, in Chromium
     const c = await page.context()
       .newCDPSession(page);

     await c.send(
       "Network.emulateNetworkConditions",
       { offline: false, latency: 400,
         downloadThroughput: 125_000,
         uploadThroughput: 125_000 });
     ```

   - _Everyday example:_ a fire drill. You practise before there's a fire.
   - _Terms:_ Throttling

### The script that stopped the shop (branches from step 6)

This scenario has two steps.

1. **Waiting for somebody else.**
   - _Scene:_ the Shop server sends the page (at the Shop server: “here’s the page”). But its first line asks for a script from the Reviews site, and the Reviews site's having a bad day (red, at the Reviews site: “no answer”). The browser waits for it before it shows anything. So Kai's looking at nothing at all (red, at Kai's page: “a blank page ✗”).
   - _Beginner:_ Dinner's on the table! But nobody's allowed to eat until Uncle comes, and Uncle's bus is late. So everybody sits there, hungry, looking at the food.
   - _Advanced:_ **A plain script makes the browser stop** reading the page until it's arrived and run (MDN). It's called parser blocking. With one that never answered, the page was still blank after three seconds _(tried out)_. **You can't mend it.** It's another company's server _(general)_. **It's quick when you test,** so nobody notices until it isn't _(general)_.
   - _Example:_

     ```text
     <head>
       <script src=
         "https://reviews.example/w.js">
       </script>
     </head>
     <h1>Kettle</h1>  <!-- not shown -->
     ```

   - _Everyday example:_ a whole class that can't set off, because one person's lost a shoe.
   - _Terms:_ Third-party script · Parser blocking

2. **Start without them.**
   - _Scene:_ now the page asks for the script, but doesn't wait (at the Shop server: “here’s the page”). Kai sees the kettle straight away, and can buy it (at Kai's page: “kettle and Buy ✓”). The Reviews site still hasn't answered (amber, at the Reviews site: “still no answer”), and it doesn't matter.
   - _Beginner:_ Start eating! When Uncle comes, there'll be a plate for him.
   - _Advanced:_ **`async` and `defer` both let the page show** _(tried out)_, and web.dev says to use one of them for any script like this. **But `defer` still held up `DOMContentLoaded`, and `async` held up `load`** _(tried out)_. Code of yours that waits for those wouldn't start. **Added after `load`, it held up nothing** _(tried out)_. **Or keep your own copy of it,** though it can go out of date (web.dev).
   - _Example:_

     ```text
     the script hangs. What still works?

                  page  DOMContent  load
                        Loaded
     plain        no    no          no
     defer        yes   no          no
     async        yes   yes         no
     after load   yes   yes         yes
     ```

   - _Everyday example:_ a train that leaves on time, even if somebody's late.
   - _Terms:_ Third-party script

---

## Components

### Kai's page (mobile)

- **Purpose:**
  - _Beginner:_ Kai, who's a long way from the shops, and has a lot to carry home.
  - _Advanced:_ the kettle's page, on Kai's phone. It decides what to ask for, in what order, how long to wait, and what to show when something's missing.
- **Technologies:** any modern browser.

### Bus Wi-Fi (hop)

- **Purpose:**
  - _Beginner:_ the bumpy road.
  - _Advanced:_ a network that's slow, narrow or unreliable, and can be all three at once. It looks connected even when nothing gets through.
- **Technologies:** Wi-Fi.

### Mobile network (hop)

- **Purpose:**
  - _Beginner:_ the path across the field.
  - _Advanced:_ the network the phone moves to when the Wi-Fi goes. It gives the phone a different address, so connections have to be made again.
- **Technologies:** 4G, 5G.

### Photo server (cache)

- **Purpose:**
  - _Beginner:_ the shop with the heaviest things to carry.
  - _Advanced:_ serves the shop's photos, usually from a CDN, in several sizes.
- **Technologies:** a CDN, or an image service.

### Shop server (service)

- **Purpose:**
  - _Beginner:_ the shop with the bread.
  - _Advanced:_ serves the kettle, its price and the Buy button: the parts that the page can't do without.
- **Technologies:** any web server.

### Reviews site (service)

- **Purpose:**
  - _Beginner:_ Uncle, who's nice to have, but sometimes late.
  - _Advanced:_ another company's service. The shop can't mend it or speed it up, so the page mustn't depend on it.
- **Technologies:** third-party widgets and APIs.

## Glossary (all terms used above)

Bandwidth · Captive portal · Fetch priority · Latency · Lazy loading · Lie-fi · Network handover · Packet loss · Parser blocking · Partial failure · Range request · Request waterfall · Resumable upload · Round trip · Save-Data · Third-party script · Throttling

## Review

1. **Sources.** All 14 pages were downloaded. Points marked _(general)_: sign-in pages (step 1), staircases (step 3), what slows what down, and asking for extras later (step 5), messages and missing prices (step 6), asking the server how far it got (step 7), and some details in the scenarios. _Recommended: keep them._

2. **Illustrative values:** the kettle, the sizes of the photos and the video, and the two bad networks. All the times were measured on this computer, with simulated networks. "8 s for a photo" is the 1 MB file in step 2. _Recommended._

3. **Most behaviour was tried out in Chromium 159.** The text says _(tried out)_, and other browsers aren't claimed unless a source says so. _Recommended._

4. **Step 7 doesn't show the wasteful way.** The scene goes straight to carrying on, and the Advanced text compares the two. Showing both would take too long. _Recommended._

5. **Step 8 has Kai getting off the bus,** which is the simplest reason for a phone to change networks. _Recommended._

6. **In "Fast at the office", Kai works for the shop,** as in Browser Caching's "Works on my computer". The two scenarios are cousins: that one's about the cache, and this one's about speed. _Recommended._ Alternative: a scenario about a whole bus of phones all trying again at once.

7. **Uncle is late in "The script that stopped the shop".** It's a different analogy from the road, because it's about waiting, not travelling. _Recommended._

8. **The Photo server has the shape of a cache,** because photos usually come from a CDN, and so that the three servers don't look alike. _Recommended._

9. **Boundaries:** Request Cancellation has time limits; Retry and Exponential Backoff has waiting longer each time; HTTP Protocol has lost packets and moving between networks; Offline-First has no network at all; Software Supply Chain Security has whether another company's script can be trusted. Timeout Handling, Fallback UI, Graceful Degradation, Image Optimization and Core Web Vitals will have the rest. _Recommended._

10. **Not covered** (one line at most, or not at all): compression, preconnecting and prefetching, WebSockets on bad networks, several servers in several places, and video streaming. _Recommended._
