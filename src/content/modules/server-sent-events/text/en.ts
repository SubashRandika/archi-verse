import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/** Server-Sent Events module, English. SERVER ONLY. */
export const en: LocaleText = {
  chapters: {
    stream: "A stream over HTTP",
    connected: "Staying connected",
    "in-practice": "In practice",
  },
  scenarios: {
    "no-ids": {
      title: "No event ids",
      summary:
        "The stream never sent ids, so the reconnect can’t say what the page last saw. The update sent during the gap is lost.",
    },
    buffering: {
      title: "A proxy buffers the stream",
      summary:
        "The proxy keeps buffering on. Events wait in its buffer and reach the page late, all at once.",
    },
  },
  steps: enSteps,
  messages: {
    open: "The order page opens an event stream",
    opened: "200, text/event-stream: the response stays open",
    packed: "Event 41: packed",
    "post-shipped": "The Courier sends “shipped” as an ordinary request",
    "courier-ok": "An ordinary answer, straight away",
    "log-42": "Order updates stores event 42",
    shipped: "Event 42: shipped",
    eta: "A named event: eta",
    "stream-ends": "The stream ends: a deploy",
    reconnect: "The browser reconnects by itself, with Last-Event-ID",
    reopened: "200 again: the stream is open",
    "post-out": "The Courier sends “out for delivery”",
    "log-43": "Order updates stores event 43",
    "read-log": "Read the log after id 42",
    "log-after-42": "One event after 42",
    "replay-43": "Event 43, sent first after reconnecting",
    ping: "A comment line: keeps the line busy",
    "post-delivered": "The Courier sends “delivered”",
    "log-44": "Order updates stores event 44",
    delivered: "Event 44: delivered",
    "shipped-unbuffered": "Event 42 passes the proxy straight away",
    "tab-open": "A tab opens its own stream",
    "tab-waiting": "Tab 7 waits for a free connection",
    http2: "HTTP/2: every tab’s stream on one connection",
    ask: "The help box asks a question with POST",
    piece: "A piece of the answer",
    "answer-done": "The answer is finished",
    "eta-today": "The order stream carries on",
    "reconnect-no-id": "A reconnect with no Last-Event-ID",
    "shipped-buffered": "Event 42, stuck in the proxy’s buffer",
    "out-buffered": "Event 43, stuck in the proxy’s buffer",
    "late-pair": "Events 42 and 43, together and late",
  },
  components: {
    shopper: {
      name: "Shopper",
      kind: "Client",
      beginner: {
        summary: "The order page in the shopper’s browser.",
        analogy: "Like a radio tuned to your parcel’s station.",
        jobs: ["Listens for news about the parcel", "Shows each change straight away"],
      },
      advanced: {
        summary:
          "Opens an EventSource for the order, listens to named events, and closes it when the order is delivered or the page unmounts. Streams AI answers with fetch.",
        howItWorks:
          "The browser keeps one GET open per EventSource. After a drop it waits the reconnection time and reconnects, sending the last event id in Last-Event-ID.",
        responsibilities: [
          "Open the stream once per order",
          "Apply each event, ignoring one it has already applied",
          "Close the stream when it isn’t needed",
          "Show when it is reconnecting",
        ],
        inputs: ["Events on the stream", "Pieces of a streamed answer"],
        outputs: ["One GET per stream", "A POST for each question"],
        technologies: ["EventSource", "fetch + ReadableStream", "TextDecoderStream"],
        examples: ["status: shipped", "reconnecting in 5 s"],
        advantages: [
          "Reconnecting and resuming are built in",
          "Works with the site’s cookies and proxies",
        ],
        limitations: [
          "EventSource only sends GET, with no custom headers",
          "Six connections per site over HTTP/1.1",
        ],
      },
      talksTo: ["Reverse proxy"],
    },
    proxy: {
      name: "Reverse proxy",
      kind: "Edge component",
      beginner: {
        summary: "The postman in the middle who passes everything on.",
        analogy: "Like a postman who should hand over each letter at once.",
        jobs: ["Passes requests to the right server", "Passes the answers back"],
      },
      advanced: {
        summary:
          "Terminates TLS and forwards requests. For streams it must not buffer, and its idle timeout must be longer than the heartbeat interval.",
        howItWorks:
          "By default NGINX reads the server’s response into buffers (proxy_buffering on) and closes a connection when nothing arrives for proxy_read_timeout (60 s). Streams need buffering off and regular heartbeats.",
        responsibilities: [
          "Forward requests and responses",
          "Pass stream events on at once",
          "Close connections that stay quiet too long",
        ],
        inputs: ["Requests from browsers", "Responses from servers"],
        outputs: ["Requests to servers", "Responses to browsers"],
        technologies: ["NGINX", "HAProxy", "Envoy", "Cloud load balancers", "CDNs"],
        examples: ["passes straight through", "buffered × 2"],
        advantages: ["One front door for every server", "Handles TLS and routing"],
        limitations: [
          "Buffering delays events unless it is turned off",
          "Idle timeouts close quiet streams",
        ],
      },
      talksTo: ["Shopper", "Order updates", "Help assistant"],
    },
    updates: {
      name: "Order updates",
      kind: "Backend service",
      beginner: {
        summary: "The shop’s desk that tells everyone about their parcels.",
        analogy: "Like a radio presenter reading out the latest news.",
        jobs: ["Hears from the courier", "Tells every listener at once"],
      },
      advanced: {
        summary:
          "Holds the open streams, writes events with ids, sends heartbeats, replays from the Event log on reconnect, and answers 204 when a client should stop.",
        howItWorks:
          "Each stream is a response kept open and flushed after every event. A courier update is stored in the Event log with the next id, then written to every stream for that order.",
        responsibilities: [
          "Answer 200 with Content-Type: text/event-stream",
          "Give events ordered ids",
          "Send a heartbeat comment every 15 s",
          "Replay after Last-Event-ID, or send a snapshot",
        ],
        inputs: ["Stream requests", "Status updates from couriers"],
        outputs: ["Events on open streams", "Appends to the Event log"],
        technologies: ["Node.js", "Go", "ASP.NET Core", "Spring", "A managed service"],
        examples: ["streams × 1", "ping · every 15 s"],
        advantages: ["Plain HTTP, easy to run", "Events reach the page at once"],
        limitations: [
          "Every open stream holds a connection",
          "Needs a shared log to resume on any server",
        ],
      },
      talksTo: ["Reverse proxy", "Event log", "Courier"],
    },
    log: {
      name: "Event log",
      kind: "Recent events",
      beginner: {
        summary: "The shop’s notebook of everything that happened.",
        analogy: "Like a diary you can read back from any page.",
        jobs: ["Writes down every event with its number", "Reads back the ones you missed"],
      },
      advanced: {
        summary:
          "Recent events per order with ordered ids, readable by every server copy, so any server can resume a stream.",
        howItWorks:
          "Each event is appended with the next id. On reconnect the server reads everything after Last-Event-ID; if that id is older than the log, it sends a snapshot instead.",
        responsibilities: [
          "Keep events in order with their ids",
          "Keep them long enough to cover a gap",
          "Return everything after a given id",
        ],
        inputs: ["New events"],
        outputs: ["Events after a given id"],
        technologies: ["Redis Streams", "A database table", "Kafka"],
        examples: ["stored · id 43", "24 hours of events"],
        advantages: ["Resuming works after any drop", "Any server copy can read it"],
        limitations: ["Old events expire", "One more system to run"],
      },
      talksTo: ["Order updates"],
    },
    courier: {
      name: "Courier",
      kind: "Client",
      beginner: {
        summary: "The courier’s phone.",
        analogy: "Like someone ringing the radio station on an ordinary phone.",
        jobs: ["Tells the shop when the parcel moves"],
      },
      advanced: {
        summary:
          "Sends status changes as ordinary POST requests. The stream never carries anything from a client.",
        howItWorks:
          "Each tap is a normal request with its own answer. Order updates stores it and pushes it down the open streams.",
        responsibilities: ["Send each status change once", "Retry safely if the request fails"],
        inputs: ["The courier’s taps"],
        outputs: ["POST /orders/7731/status"],
        technologies: ["A mobile app", "fetch"],
        examples: ["shipped", "out for delivery"],
        advantages: ["Plain requests, easy to retry"],
        limitations: ["Needs its own connection for each request"],
      },
      talksTo: ["Order updates"],
    },
    assistant: {
      name: "Help assistant",
      kind: "Backend service",
      beginner: {
        summary: "A helper who answers questions, word by word.",
        analogy: "Like a friend reading you a story on the phone.",
        jobs: ["Answers the shopper’s question", "Sends the answer as it is written"],
      },
      advanced: {
        summary:
          "The shop’s backend for AI help. It calls an AI API with its own key and streams the answer to the page as text/event-stream.",
        howItWorks:
          "The page POSTs the question. The backend calls the AI API, which streams its answer as server-sent events, and passes each piece on as its own event. When the answer is finished, the response ends.",
        responsibilities: [
          "Keep the AI API key on the server",
          "Stream each piece as soon as it arrives",
          "End the response when the answer is done",
        ],
        inputs: ["A POST with the question"],
        outputs: ["A stream of answer pieces"],
        technologies: ["An AI API that streams with SSE", "Node.js", "Python"],
        examples: ["pieces × 24", "answer done"],
        advantages: ["The answer starts showing at once", "Secrets stay on the server"],
        limitations: ["One answer per response; no resuming", "Long answers hold a connection"],
      },
      talksTo: ["Reverse proxy"],
    },
  },
  badges: {
    "status-packed": "status: packed",
    "status-shipped": "status: shipped",
    eta: "status: shipped · eta 14:30",
    "status-out": "status: out for delivery",
    "status-delivered": "status: delivered",
    streams: "streams × {count}",
    stored: "stored · id {count}",
    deploying: "restarting for a deploy",
    reconnecting: "reconnecting in {count} s",
    "open-again": "open again",
    "caught-up": "caught up · 1 missed",
    "ping-every": "ping · every 15 s",
    "idle-reset": "idle timer reset",
    closed: "closed · done",
    "straight-through": "passes straight through",
    tabs: "tabs × {count}",
    "tabs-waiting": "tabs × 7 · waiting × 1",
    http2: "1 connection · streams × {count}",
    pieces: "pieces × {count}",
    "answer-done": "answer done · no reconnect",
    "no-id": "no Last-Event-ID",
    missed: "status: shipped · 1 missed",
    buffered: "buffered × {count}",
    "nothing-yet": "nothing yet…",
    late: "late × {count}",
  },
  glossary: {
    "server-sent-events": {
      term: "Server-Sent Events",
      definition:
        "A way for a server to send events to a page over one HTTP response that stays open, in one direction only.",
    },
    "event-source": {
      term: "EventSource",
      definition:
        "The browser API that opens an event stream, reconnects by itself and fires an event for each message.",
    },
    "event-stream": {
      term: "Event stream",
      definition:
        "The text/event-stream format: UTF-8 lines of field: value, with a blank line after each event.",
    },
    event: {
      term: "Event",
      definition: "One message on the stream: a few field lines, then a blank line.",
    },
    "named-event": {
      term: "Named event",
      definition:
        "An event with an event: line. The page listens with addEventListener; without a name it is a message event.",
    },
    "event-id": {
      term: "Event id",
      definition: "The id: line of an event. The browser remembers the last one it received.",
    },
    "reconnection-time": {
      term: "Reconnection time",
      definition:
        "How long EventSource waits before reconnecting. Browsers pick a default of a few seconds; the server sets it with retry:.",
    },
    "ready-state": {
      term: "readyState",
      definition: "The stream’s state: CONNECTING (0), OPEN (1) or CLOSED (2).",
    },
    "last-event-id": {
      term: "Last-Event-ID",
      definition:
        "The request header a reconnecting EventSource sends with the last event id it received.",
    },
    resume: {
      term: "Resume",
      definition: "Sending the events a client missed, from the id it last saw.",
    },
    snapshot: {
      term: "Snapshot",
      definition:
        "The current state in one event, sent when the missed events are too old to replay.",
    },
    heartbeat: {
      term: "Heartbeat",
      definition:
        "A small message sent regularly so a quiet connection isn’t closed, or so a dead one is noticed.",
    },
    "idle-timeout": {
      term: "Idle timeout",
      definition: "How long a proxy keeps a connection open with nothing passing through it.",
    },
    "comment-line": {
      term: "Comment line",
      definition: "A line starting with a colon. EventSource ignores it; it fires no event.",
    },
    "reverse-proxy": {
      term: "Reverse proxy",
      definition:
        "A server in front of other servers that passes requests on to them and their answers back.",
    },
    buffering: {
      term: "Buffering",
      definition:
        "Collecting data before passing it on. Good for ordinary pages, wrong for a stream.",
    },
    "connection-limit": {
      term: "Connection limit",
      definition:
        "Over HTTP/1.1, browsers open at most 6 connections per site, shared by all its tabs.",
    },
    "http2-multiplexing": {
      term: "HTTP/2 multiplexing",
      definition: "Carrying many requests and responses as streams on one connection.",
    },
    "shared-worker": {
      term: "SharedWorker",
      definition: "A worker shared by all of a site’s tabs, so one EventSource can serve them all.",
    },
    "fetch-streaming": {
      term: "fetch streaming",
      definition:
        "Reading a fetch response’s body piece by piece as it arrives, for example an AI answer.",
    },
    "abort-controller": {
      term: "AbortController",
      definition: "Cancels a fetch, for example when the component that started it unmounts.",
    },
    "with-credentials": {
      term: "withCredentials",
      definition: "The one EventSource option: send cookies when the stream is on another origin.",
    },
  },
};
