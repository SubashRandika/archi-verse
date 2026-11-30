import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Server-Sent Events module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/server-sent-events.md (approved 2026-11-30).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: A stream over HTTP ---------------------------------------------------------
  "open-stream": step(
    "One request, an answer that never ends",
    "The order page sends one GET through the Reverse proxy to Order updates. The answer is 200, text/event-stream, but it doesn’t end: both wires stay open, and the first event arrives (“status: packed”).",
    {
      body: [
        p(
          "You ask the shop once: “tell me about my parcel”. The shop doesn’t hang up. It keeps the line open, and whenever something happens to your parcel, it tells you.",
        ),
      ],
      example: [p("A radio. You tune in once, and it keeps talking to you.")],
    },
    {
      body: [
        p(
          "Server-Sent Events is plain HTTP. The page creates an EventSource, which sends a GET asking for text/event-stream. The server answers 200 with Content-Type: text/event-stream and never ends the response; it writes events into it as they happen. Events are always UTF-8 text, and each one ends with a blank line.",
        ),
        p(
          "Because it’s ordinary HTTP, it uses what the site already has: cookies for login, the same proxies, HTTP/2. MDN calls it a one-way connection: the page can’t send anything back on it.",
        ),
      ],
      example: [code("text", "Open a stream", exampleCode.openStream)],
    },
  ),

  "event-format": step(
    "Events on the wire",
    "The Courier taps “Shipped”: an ordinary POST to Order updates, answered at once. Order updates stores event 42 in the Event log and pushes it down the open stream (“status: shipped”). A second, named event follows (“eta 14:30”).",
    {
      body: [
        p(
          "The shop’s news arrives as little notes. Each note has a number, a label like “status”, and the news itself, and an empty line means “this note is finished”.",
        ),
        p(
          "The courier can’t talk into your radio. To tell the shop something, the courier rings the shop on an ordinary phone.",
        ),
      ],
      example: [p("A radio station takes calls on a phone line and reads them out on air.")],
    },
    {
      body: [
        p("Each event is a few field: value lines, then a blank line:"),
        list(
          ["data:", "the content; several data: lines are joined with a newline."],
          [
            "event:",
            'names the event, for addEventListener("status", …); without it the event is a message event (onmessage).',
          ],
          ["id:", "sets the page’s last event id (step 4)."],
          ["retry:", "sets the reconnection time in milliseconds (step 3)."],
          [":", "a line starting with a colon is a comment and is ignored (step 5)."],
        ),
        p(
          "Sending is separate: the Courier’s update is an ordinary request, answered at once. The stream only carries the server’s events.",
        ),
      ],
      example: [code("text", "Two events, and the listeners", exampleCode.eventFormat)],
    },
  ),

  // ----- Chapter 2: Staying connected ----------------------------------------------------------
  reconnect: step(
    "Reconnecting by itself",
    "Order updates restarts for a deploy and the stream ends; both wires turn broken. The page waits (“reconnecting in 5 s”), then sends the GET again by itself, and the stream opens again. No code in the page did this.",
    {
      body: [
        p(
          "If the line goes quiet, your phone waits a little and rings the shop back all by itself. You don’t have to do anything.",
        ),
      ],
      example: [p("A radio that finds the station again after you drive out of a tunnel.")],
    },
    {
      body: [
        p(
          "When the response ends or the network fails, EventSource fires an error event, sets readyState to CONNECTING, waits the reconnection time, and reconnects. The default is up to the browser (the spec says probably a few seconds); the server sets it with retry: in milliseconds. Browsers may wait longer after repeated failures.",
        ),
        list(
          [
            "Ending the response doesn’t stop the browser",
            "it reconnects. To stop it, the server answers the reconnect with 204 No Content.",
          ],
          [
            "Any answer that isn’t a 200 text/event-stream",
            "(a 500, a login page, application/json) fails the connection: readyState becomes CLOSED and the browser never retries. The page has to notice that in onerror.",
          ],
        ),
      ],
      example: [code("text", "A deploy, and what a 503 would do", exampleCode.reconnect)],
    },
  ),

  resume: step(
    "Picking up where you left off",
    "While the page was away, the Courier tapped “Out for delivery”. Order updates stored event 43, but there was no stream to send it down. The page reconnects with Last-Event-ID: 42; Order updates reads the log after 42 and sends 43 first (“caught up · 1 missed”).",
    {
      body: [
        p(
          "When your phone rings the shop back, it says: “the last note I got was number 42”. The shop looks in its notebook and reads you every note after 42.",
        ),
      ],
      example: [p("Asking “what did I miss?” when you come back into the room.")],
    },
    {
      body: [
        p(
          "The browser remembers the id: of the last event it received. When it reconnects (not on the first connection), it sends that id in the Last-Event-ID request header. The browser only reports the id; resuming is the server’s job:",
        ),
        list(
          "Give events ordered ids per stream (a sequence number, or a log offset).",
          "Keep recent events where every server can read them (a table, a Redis stream, Kafka), for longer than a typical gap.",
          "On reconnect, send everything after Last-Event-ID, then continue live.",
          "If that id is older than the log, send a snapshot (the current status) instead of pretending nothing was missed.",
        ),
        p(
          "Events around the gap can arrive twice, so the page should treat an event it has already applied as a no-op (see Idempotency).",
        ),
      ],
      example: [code("text", "The reconnect, and the replayed event", exampleCode.resume)],
    },
  ),

  heartbeat: step(
    "Keeping the line alive, and ending it",
    "Nothing happens for a while. Every 15 seconds Order updates sends a comment line, “: ping”, through the proxy, so its idle timer never runs out (“idle timer reset”). Then the parcel is delivered (event 44); the page calls close() and the wires close.",
    {
      body: [
        p(
          "When there’s nothing to say for a long time, the shop says “still here!” every now and then, so nobody thinks the call has ended. When your parcel arrives, you say goodbye and hang up.",
        ),
      ],
      example: [p("A pilot who keeps saying “we’re still on our way” on a long flight.")],
    },
    {
      body: [
        p(
          "Proxies close connections that stay quiet: NGINX’s proxy_read_timeout is 60 seconds by default, counted between two reads from the server. The WHATWG spec suggests a comment line every 15 seconds or so to keep such proxies happy.",
        ),
        p(
          "A comment fires no event, so the page never sees it. If the page itself needs to notice a stream that has silently died, send a real event: heartbeat and reset a timer on each one.",
        ),
        list(
          [
            "The page ends it",
            "source.close() sets readyState to CLOSED, and it never reconnects.",
          ],
          [
            "The server ends it",
            "it can’t just end the response (the browser would reconnect); it answers the next reconnect with 204.",
          ],
        ),
      ],
      example: [code("text", "A heartbeat, the last event, and close()", exampleCode.heartbeat)],
    },
  ),

  // ----- Chapter 3: In practice ----------------------------------------------------------------
  proxies: step(
    "Through a proxy",
    "The stream’s response carries X-Accel-Buffering: no. Event 42 passes the proxy’s Forward station at once and reaches the page the moment it is sent (“passes straight through”).",
    {
      body: [
        p(
          "The postman in the middle has to hand over each note as soon as he gets it, not wait until his bag is full.",
        ),
      ],
      example: [p("A relay race: you pass the baton on at once, you don’t collect three first.")],
    },
    {
      body: [
        p(
          "Reverse proxies buffer responses by default: NGINX’s proxy_buffering is on, so it reads the server’s response into buffers before passing it on. That’s good for ordinary pages and wrong for a stream: events wait in the buffer (see the scenario).",
        ),
        p(
          "Turn it off for the stream’s location (proxy_buffering off;), or per response with the X-Accel-Buffering: no header, which NGINX reads unless told to ignore it. Keep the read timeout above the heartbeat interval.",
        ),
        p(
          "Watch for other layers that collect bytes before sending them, such as compression middleware. The WHATWG spec also warns that chunking done by a layer that doesn’t know about the timing can hurt.",
        ),
      ],
      example: [code("text", "NGINX, for the stream’s location", exampleCode.nginx)],
    },
  ),

  "many-tabs": step(
    "Many tabs, one site",
    "Seven of the shop’s tabs, each with its own stream, over HTTP/1.1. Six open; the seventh waits, and so would any other request to the shop (“tabs × 7 · waiting × 1”). Over HTTP/2 the seven streams share one connection.",
    {
      body: [
        p(
          "Your house has only six phone lines. If six people are on long calls, the seventh can’t ring anyone, not even to order a pizza. A newer kind of line can carry lots of calls on one wire.",
        ),
      ],
      example: [p("Six checkout lanes, each with someone chatting for an hour.")],
    },
    {
      body: [
        p(
          "Over HTTP/1.1, browsers allow 6 connections per browser and domain, across all tabs (MDN; marked “won’t fix” in Chrome and Firefox). Each open stream holds one, so tabs starve each other, and ordinary requests to the same domain queue behind them.",
        ),
        p(
          "HTTP/2 carries many streams on one connection. The limit is negotiated with SETTINGS_MAX_CONCURRENT_STREAMS; RFC 9113 recommends no fewer than 100, and MDN says it defaults to 100.",
        ),
        p(
          "Even with HTTP/2, one stream per tab is wasteful. The WHATWG spec suggests sharing a single EventSource from a SharedWorker; another way is one “leader” tab that relays events to the others over a BroadcastChannel.",
        ),
      ],
      example: [code("text", "HTTP/1.1 and HTTP/2", exampleCode.tabs)],
    },
  ),

  "front-end": step(
    "The front end’s side",
    "Two streams on one page. The order status keeps coming through EventSource. In the help box, a POST goes to the Help assistant and the answer streams back in pieces (“pieces × 24”); when it’s finished, the response ends and nothing reconnects.",
    {
      body: [
        p(
          "There are two ways to listen. The radio turns itself back on if it goes quiet. Asking the helper a question is like a phone call where the answer is read out word by word, and when the answer is finished, the call ends.",
        ),
      ],
      example: [p("The radio in the kitchen, and a friend reading you a story on the phone.")],
    },
    {
      body: [
        list(
          [
            "EventSource",
            "the easy path: reconnecting and Last-Event-ID are built in. But it only sends GET, and you can’t add headers; its one option, withCredentials, sends cookies to another origin. Log in with the site’s cookie, or a short-lived token in the URL (URLs end up in logs).",
          ],
          [
            "fetch streaming",
            "for a POST body, an Authorization header, or a one-off answer. AI answers are the common case: Anthropic’s Messages API, for example, streams its answer as server-sent events (message_start, content_block_delta, ping). The browser calls the shop’s own backend, never the AI API with a secret key. You parse the stream yourself, and reconnecting is up to you.",
          ],
          [
            "Cleanup",
            "close the EventSource, or abort the fetch with an AbortController, when the component unmounts.",
          ],
          [
            "Choosing",
            "SSE when the server tells the page things (status, notifications, feeds, progress, AI answers); WebSockets when both sides talk often (chat, games, editing together); polling for rare changes, where the simplest thing is good enough.",
          ],
        ),
      ],
      example: [code("text", "React cleanup, and a streamed answer", exampleCode.frontEnd)],
    },
  ),

  // ----- Scenario: no event ids ----------------------------------------------------------------
  "missed-update": step(
    "The missed update",
    "The same drop, but the stream never sent id: lines. The reconnect carries no Last-Event-ID, so Order updates can only send what happens from now on. “Out for delivery” is lost, and the page still says “shipped” (“1 missed”).",
    {
      body: [
        p(
          "When you ring back, you can’t say which note you got last, so the shop just carries on from now. The note that came while you were away is lost.",
        ),
      ],
      example: [p("Coming back into the room, and nobody tells you what you missed.")],
    },
    {
      body: [
        p(
          "Without ids, EventSource has nothing to send, and the server can’t tell what the page has seen. It looks fine in testing, because tests rarely drop connections.",
        ),
        p(
          "Fix: ids plus a log (step 4), or at least a snapshot of the current status every time a stream opens.",
        ),
      ],
      example: [code("text", "A reconnect without an id", exampleCode.missed)],
    },
  ),

  // ----- Scenario: a proxy buffers the stream --------------------------------------------------
  "arrives-late": step(
    "Events arrive late, all at once",
    "The proxy keeps buffering on. Events 42 and 43 stop at its Buffer station (“buffered × 2”) and the page sees nothing. Much later they arrive together (“late × 2”).",
    {
      body: [
        p(
          "The postman waits until his bag is full before he delivers anything, so two notes arrive at once, long after they were written.",
        ),
      ],
      example: [p("Getting a whole week of post on Saturday.")],
    },
    {
      body: [
        p(
          "It often works on a laptop (no proxy) and fails in production. Symptoms: nothing for a long time, then several events in a burst, or nothing at all until the response ends. Heartbeats don’t help, because they’re buffered too.",
        ),
        p("Fix as in step 6: proxy_buffering off, or X-Accel-Buffering: no."),
      ],
      example: [code("text", "Illustrative timings", exampleCode.late)],
    },
  ),
};
