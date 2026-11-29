import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Request Cancellation module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/request-cancellation.md (approved 2026-11-28).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Requests nobody needs --------------------------------------------------
  "one-per-keystroke": step(
    "One request per keystroke",
    "The shopper types “kettle”. Six searches leave the Search box, one per letter, and each goes through the API to the Shop DB and Pricing. Six answers reach Results; only the last one matters.",
    {
      body: [
        p(
          "You ask a friend for “k… ke… ket… kettle”, one sound at a time. Your friend runs to the shop six times, once for each sound, but you only wanted a kettle.",
        ),
      ],
      example: [
        p(
          "Shouting your order to a waiter one word at a time, and they bring something after every word.",
        ),
      ],
    },
    {
      body: [
        p(
          "A search-as-you-type box usually fires a request on every change. Typing “kettle” sends six searches; five answer questions nobody is asking any more.",
        ),
        p("Each one still costs a database search, a downstream call, a connection and bandwidth."),
      ],
      example: [code("text", "The network panel after typing “kettle”", exampleCode.networkPanel)],
    },
  ),

  "the-race": step(
    "The race",
    "The same typing, but the “kett” search is slow. The “kettle” answer reaches Results first (“showing: kettle ✓”); then the slow “kett” answer arrives and replaces it (“showing: kett ✗”).",
    {
      body: [
        p(
          "Two answers are on the way. The answer to “kett” is slow, so it comes last, and the list shows it, even though you already typed “kettle”.",
        ),
        p("The newest question didn’t get the last word."),
      ],
      example: [
        p(
          "You change your coffee order, but the waiter brings the first order after the second, and that’s the one left on your table.",
        ),
      ],
    },
    {
      body: [
        p(
          "Requests are answered in the order they finish, not the order they were sent. If the code simply shows “the latest answer to arrive”, a slow old answer overwrites a fast new one.",
        ),
        p(
          "This is a race condition. It is invisible on a fast network and common on a slow one; here the “kett” search happened to hit a cold cache in the database.",
        ),
      ],
      example: [code("text", "The timeline", exampleCode.raceTimeline)],
    },
  ),

  // ----- Chapter 2: Cancelling in the browser -----------------------------------------------
  "abort-controller": step(
    "AbortController",
    "Each new keystroke aborts the previous search (a red pulse on its wire). The old answers vanish on the way, the Search box counts “aborted × 5”, and only “kettle” reaches Results.",
    {
      body: [
        p(
          "Now, every time you say a new sound, you also say “forget the last one!”. Only “kettle” comes back.",
        ),
      ],
      example: [p("“Actually, cancel that coffee, I’ll have tea.”")],
    },
    {
      body: [
        p(
          "An AbortController cancels a fetch: pass controller.signal to fetch, and controller.abort() makes the fetch reject with an AbortError (or with the reason passed to abort()). The browser stops waiting, closes or resets the connection, and throws away anything still arriving. Use one controller per request; an aborted signal can’t be reused.",
        ),
        p(
          "In React, abort in the effect’s cleanup, which runs before the effect runs again for the next query. Treat AbortError as “nothing to do”, not as an error to show.",
        ),
        p(
          "TanStack Query does this for you if the queryFn passes on the signal it receives: when the query key changes, the old query becomes unused and is cancelled.",
        ),
        p(
          "Debouncing (waiting until the typing pauses for, say, 300 ms) sends fewer requests in the first place. It is its own concept, “Debouncing and Throttling”; use it together with cancelling, because a pause can still leave a slow request in flight.",
        ),
      ],
      example: [
        code("text", "A hand-written effect", exampleCode.abortEffect),
        code("text", "TanStack Query", exampleCode.tanstack),
      ],
    },
  ),

  "leaving-the-page": step(
    "Leaving the page",
    "A search for “kettle” is in flight. The shopper goes to another page: Results closes, the cleanup aborts the request, and its answer vanishes on the way.",
    {
      body: [
        p(
          "You walk out of the shop while your friend is still fetching the kettle. You shout “never mind!” so they don’t carry it to an empty room.",
        ),
      ],
      example: [p("Hanging up the phone tells the other person to stop talking.")],
    },
    {
      body: [
        p(
          "When a component unmounts, its effect cleanup runs, so the same abort() covers navigation. Without it, the answer still downloads and the code tries to update a component that no longer exists.",
        ),
        p(
          "Routers can do this for whole pages: React Router cancels a page’s in-flight data requests when a new navigation interrupts them. Its docs add the catch that chapter 3 is about: the server still processes the cancelled requests.",
        ),
      ],
      example: [code("text", "What the network panel shows", exampleCode.canceled)],
    },
  ),

  timeouts: step(
    "Timeouts are cancellations too",
    "The Shop DB is overloaded. The “kettle” search takes too long, so after 5 seconds its timeout aborts it. Results shows “timed out · retry”; the late answer vanishes on the way.",
    {
      body: [
        p(
          "You tell your friend: “if you’re not back in five minutes, forget it”. After five minutes you stop waiting and try something else.",
        ),
      ],
      example: [p("A kitchen timer that rings when it’s time to give up.")],
    },
    {
      body: [
        p(
          "AbortSignal.timeout(5000) returns a signal that aborts itself after 5 seconds, with a TimeoutError instead of an AbortError. That lets the UI tell “the user changed their mind” (show nothing) from “it took too long” (offer a retry).",
        ),
        p(
          "To have both, combine the signals: AbortSignal.any([controller.signal, AbortSignal.timeout(5000)]) aborts when either one does. It reached the major browsers in 2023–2024 (Chrome 116, Firefox 124, Safari 17.4). fetch has no timeout of its own; without a signal it waits as long as the network does.",
        ),
      ],
      example: [code("text", "A timeout and a user abort together", exampleCode.timeout)],
    },
  ),

  // ----- Chapter 3: Cancelling on the server ------------------------------------------------
  "server-keeps-working": step(
    "The server keeps working",
    "The typing from step 3, watched from the server. The browser aborted five searches, yet the Shop DB runs all six and Pricing gets six calls. Five answers leave the API for nobody and vanish.",
    {
      body: [
        p(
          "You said “forget it!”, but the helpers at the shop didn’t hear. They keep looking for every word and bring back things nobody wants.",
        ),
      ],
      example: [
        p("You cancel a pizza by hanging up, but the kitchen already started and keeps baking."),
      ],
    },
    {
      body: [
        p(
          "Aborting is a client-side act. On the wire, the browser closes the connection on HTTP/1.1, or resets just that stream on HTTP/2 and HTTP/3. The server finds out only if it is watching.",
        ),
        p(
          "Many handlers aren’t: they finish the search, call Pricing, render JSON and write it to a connection nobody is reading. For a search box, that is most of the server’s work.",
        ),
      ],
      example: [code("text", "The server log", exampleCode.serverLog)],
    },
  ),

  "passing-it-on": step(
    "Passing the cancellation on",
    "The same typing. This time the API notices each disconnect and cancels the search it started: the Shop DB counts “1 search · 5 cancelled”, and Pricing is called only once.",
    {
      body: [
        p(
          "Now your friend has a walkie-talkie. When you say “forget it!”, they radio the helpers, and everyone stops looking for the old word.",
        ),
      ],
      example: [
        p("The waiter runs to the kitchen and says “table 4 cancelled”, and the cook stops."),
      ],
    },
    {
      body: [
        p(
          "The server turns the disconnect into a cancellation signal and passes it to everything the request started:",
        ),
        list(
          [
            "Node.js",
            "listen for the response’s close event and check res.writableFinished; if the response wasn’t finished, the client left, so abort an AbortController whose signal went to the database query and the downstream fetch. (Since Node 16 the request’s own close event fires when its body has been read, so it is the wrong event to watch.)",
          ],
          [
            "Go",
            "r.Context() is cancelled when the client’s connection closes, when an HTTP/2 stream is cancelled, or when the handler returns. Pass it to db.QueryContext and to outgoing requests. What the database driver does with it varies: pgx, for example, interrupts the connection by default, and sends PostgreSQL a cancel request only when configured to.",
          ],
        ),
        p(
          "The rule is the same as for timeouts and deadlines: every call takes the request’s cancellation signal. Then one abort in the browser stops the whole chain.",
        ),
      ],
      example: [
        code("text", "Go", exampleCode.goContext),
        code("text", "Node.js", exampleCode.nodeClose),
      ],
    },
  ),

  writes: step(
    "Writes can’t be taken back",
    "The shopper presses Buy now, then Cancel straight away. The order reaches the API anyway and the Shop DB shows “order 1043 · placed”, while Results only knows “cancelled?”. Asking again with the same key finds the order.",
    {
      body: [
        p(
          "You post a letter, then change your mind. Saying “cancel!” at the post box doesn’t bring the letter back; it may already be on its way. The only way to know is to ask.",
        ),
      ],
      example: [p("Pressing “stop” on a microwave after the popcorn already popped.")],
    },
    {
      body: [
        p(
          "Aborting only stops waiting. A write that reached the server may have been committed, may be half-done, or may never have arrived, and the client can’t tell which. So an aborted POST is “unknown”, not “cancelled”.",
        ),
        list(
          "Don’t offer a cancel button for writes as if it were an undo; undoing is a separate action, such as cancelling the order.",
          "Send writes with an idempotency key. After an abort, a timeout or a lost answer, retry with the same key (or ask for the status) and the server replays what happened. See the Idempotency module.",
        ),
      ],
      example: [
        code("http", "The order", exampleCode.order),
        code("text", "After the abort", exampleCode.orderOutcome),
      ],
    },
  ),

  // ----- Scenario: just ignore the old answer ---------------------------------------------
  "ignore-flag": step(
    "Right answer, same traffic",
    "The typing from step 3, but the effect only sets an ignore flag. Every search runs to the end: the Shop DB counts 6 searches and Pricing 6 calls. Results shows “kettle” and ignores the other five answers, including the slow “kett”.",
    {
      body: [
        p(
          "This time you don’t say “forget it!”; you just don’t listen to the old answers. You get the kettle, but your friend still ran to the shop six times.",
        ),
      ],
      example: [p("Letting the phone ring instead of telling people to stop calling.")],
    },
    {
      body: [
        p(
          "The ignore flag (from the React docs) fixes the race: a stale answer arrives but isn’t used. It saves no work: every request still runs to the end and every answer is downloaded.",
        ),
        p(
          "Use it when the call can’t be cancelled, such as an SDK function without a signal. Otherwise abort, which fixes both the race and the waste.",
        ),
      ],
      example: [code("text", "The ignore flag", exampleCode.ignoreFlag)],
    },
  ),

  // ----- Scenario: the deadline runs out ----------------------------------------------------
  "pricing-slow": step(
    "Pricing is slow",
    "Pricing is slow. The API gave its call a 2-second deadline: when it passes, the API stops waiting and answers without prices (“prices unavailable”). Pricing doesn’t know, so it finishes for nobody.",
    {
      body: [
        p(
          "Your friend waits for the price-checker for two minutes, then comes back with the kettle and says “I don’t know the price yet”.",
        ),
      ],
      example: [p("A restaurant serving the main course while the side dish is still cooking.")],
    },
    {
      body: [
        p(
          "A deadline is a cancellation decided by time. The API sets a budget for each downstream call (AbortSignal.timeout(2000), or context.WithTimeout in Go) and degrades gracefully: a partial answer now instead of a full one too late, as in the BFF module.",
        ),
      ],
      example: [code("text", "A deadline on the Pricing call", exampleCode.pricingDeadline)],
    },
  ),

  "deadline-down": step(
    "Passing the deadline down",
    "The same search, but the API tells Pricing how much time is left. When the time is up, Pricing stops its own work (“stopped · time’s up”) instead of finishing for nobody.",
    {
      body: [
        p(
          "This time your friend tells the price-checker “you have two minutes”. When the time is up, the price-checker stops looking too.",
        ),
      ],
      example: [
        p("A kitchen ticket that says “needed by 7:30”, so the cook knows when to give up."),
      ],
    },
    {
      body: [
        p(
          "A deadline only helps if the next service knows it. gRPC sends it with every call (the grpc-timeout header), and each server’s context ends when it expires. Over HTTP, services pass the remaining time in a header (Envoy sets x-envoy-expected-rq-timeout-ms) and set their own timeouts from it.",
        ),
      ],
      example: [code("text", "The deadline, passed down", exampleCode.deadlineDown)],
    },
  ),
};
