import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * HTTP Protocol module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/http-protocol.md (approved 2026-11-30).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: One request, one response --------------------------------------------------
  "request-response": step(
    "What’s in a request and a response",
    "The phone sends GET /products/42 across the Wi-Fi to the Shop server. The answer comes back: 200 OK, a few headers, and the page’s HTML (“200 · text/html”).",
    {
      body: [
        p(
          "You write a short letter to the shop: “Please send me the page about product 42.” The shop writes back: “Here you are!”, with a note on top saying what’s inside, and the page itself.",
        ),
      ],
      example: [
        p("Ordering at a counter: you say what you want, and you get it back with a receipt."),
      ],
    },
    {
      body: [
        p(
          "A request is a method, a target and a version, then header fields, a blank line, and an optional body. A response is a status line (200 OK), header fields, a blank line, and the body.",
        ),
        p(
          "The meaning (methods, status codes, headers) is defined once, in RFC 9110, and is the same in every version. HTTP/1.1, HTTP/2 and HTTP/3 only change how those messages travel. That’s why this chapter applies to all three.",
        ),
      ],
      example: [code("http", "A request and its response", exampleCode.requestResponse)],
    },
  ),

  "methods-status": step(
    "Methods and status codes",
    "Four quick exchanges: GET the product → 200; POST it to the cart → 201 Created; GET a product that doesn’t exist → 404; POST again and again → 429 (“200 · 201 · 404 · 429”).",
    {
      body: [
        p(
          "Your letter starts with a word that says what you want: “show me”, “add this”, “change this”, “remove this”. The shop’s answer starts with a number: 200-something means “done”, 400-something means “something’s wrong with your letter”, and 500-something means “something went wrong here at the shop”.",
        ),
      ],
      example: [p("A traffic light for every answer.")],
    },
    {
      body: [
        list(
          [
            "Safe methods",
            "only read: GET, HEAD, OPTIONS, TRACE. Idempotent methods have the same effect when repeated: PUT, DELETE and the safe ones (RFC 9110). POST and PATCH are neither, which is why retrying them needs an idempotency key.",
          ],
          [
            "Status classes",
            "1xx informational, 2xx success, 3xx redirection, 4xx client error, 5xx server error.",
          ],
          [
            "What a front end does",
            "show 404 as “not found”, never retry a 400 unchanged, wait and retry a 429 or 503 (with Retry-After), and retry a failed request automatically only if it is idempotent.",
          ],
        ),
      ],
      example: [code("text", "Four exchanges", exampleCode.statusCodes)],
    },
  ),

  headers: step(
    "Headers a front end relies on",
    'The phone asks for the product again, saying “I have version v7” (If-None-Match: "v7"). Nothing has changed, so the Shop server answers 304 Not Modified with no body, and the phone uses its saved copy (“304 · no body”).',
    {
      body: [
        p(
          "The notes on top of the letter matter. You can say “I’d like it as a list, please”, or “I already have the copy from Tuesday, is it still the same?”. If it is, the shop just says “yes, still the same” and doesn’t send it again.",
        ),
      ],
      example: [
        p("Asking “is this still the latest catalogue?” instead of taking a new one every time."),
      ],
    },
    {
      body: [
        list(
          ["Accept", "says what the client wants; Content-Type says what a body is."],
          [
            "Cookies",
            "the server sets them with Set-Cookie, and the browser sends them back in Cookie on later requests to that site.",
          ],
          [
            "Conditional requests",
            "the server labels a version with an ETag. The client sends it back in If-None-Match; if it still matches, the answer is 304 Not Modified and no body travels (RFC 9110).",
          ],
        ),
        p(
          "How long a copy may be used without asking (Cache-Control) is the Caching category’s topic.",
        ),
      ],
      example: [code("http", "A conditional request", exampleCode.conditional)],
    },
  ),

  // ----- Chapter 2: Getting connected ----------------------------------------------------------
  connecting: step(
    "A connection costs round trips",
    "Before the first request, the phone and server shake hands: TCP (SYN, SYN-ACK), then TLS 1.3. Only then does the request go (“2 round trips · 100 ms”). The next request uses the same open connection and starts at once (“reused · 0 extra round trips”).",
    {
      body: [
        p(
          "Before you can talk on the phone, it has to ring, the shop has to pick up, and you both say who you are. That takes a moment. Once you’re talking, you can ask lots of things without ringing again.",
        ),
      ],
      example: [p("A phone call: dialling takes time, the questions after that don’t.")],
    },
    {
      body: [
        p("A new HTTPS connection over TCP needs, after the DNS lookup:"),
        list(
          [
            "The TCP handshake",
            "SYN, SYN-ACK, ACK: one round trip before the client can send (the ACK can go with the first data).",
          ],
          ["The TLS 1.3 handshake", "one more round trip (RFC 8446)."],
        ),
        p(
          "So about two round trips pass before the request even leaves. HTTP/1.1 keeps connections open by default (persistent connections, RFC 9112), so later requests skip both handshakes. Idle connections are closed after a while.",
        ),
      ],
      example: [code("text", "Illustrative, 50 ms per round trip", exampleCode.roundTrips)],
    },
  ),

  http1: step(
    "HTTP/1.1: one request at a time",
    "The page needs 10 files. Each HTTP/1.1 connection carries one request and waits for its answer, so the browser opens more (“connections × 3 · up to 6”). The big hero image holds up connection 1 while the others carry on, and the rest wait their turn (“waiting × 5”).",
    {
      body: [
        p(
          "On each phone line, you can only ask one question and must wait for the answer before asking the next. To go faster, you ring the shop on several phones at once. But if one answer takes ages, the questions behind it on that phone have to wait.",
        ),
      ],
      example: [p("A shop with a few tills; a slow customer holds up their whole queue.")],
    },
    {
      body: [
        p(
          "HTTP/1.1 sends one request per connection and waits for its response. Pipelining (sending more requests without waiting) exists, but responses must come back in order, so a slow one blocks the rest (head-of-line blocking); modern browsers don’t turn it on (MDN).",
        ),
        p(
          "So browsers open several connections per host. RFC 9112 doesn’t set a number; browsers settled on 6 (MDN). Each new one pays the handshakes again, and the connections compete with each other on the network.",
        ),
        list(
          [
            "Domain sharding",
            "spreading files over img1.shop.example, img2.… for more connections.",
          ],
          ["Bundling", "everything into a few big files."],
          ["Sprites and inlining", "fewer, bigger requests."],
        ),
        p(
          "These old workarounds all exist to make fewer requests or get more connections. Under HTTP/2, MDN calls domain sharding deprecated and even harmful.",
        ),
      ],
      example: [code("text", "Three connections, one request at a time", exampleCode.http1)],
    },
  ),

  // ----- Chapter 3: Newer versions -------------------------------------------------------------
  http2: step(
    "HTTP/2: many streams, one connection",
    "The same page over HTTP/2: one wire. All 10 requests go out at once as separate streams, and their responses come back mixed together, each piece labelled with its stream (“1 connection · streams × 10”).",
    {
      body: [
        p(
          "Now you need only one phone line. You ask all your questions at once, and the shop answers them all at once, in little pieces, each one labelled with which question it belongs to.",
        ),
      ],
      example: [p("One delivery van carrying everyone’s parcels, each with its own label.")],
    },
    {
      body: [
        p(
          "HTTP/2 keeps HTTP’s meaning but changes how it travels: binary frames, each belonging to a stream (one request and its response), interleaved on one connection.",
        ),
        list(
          ["Multiplexing", "many requests in flight at once, no need for extra connections."],
          ["Header compression (HPACK)", "repeated headers such as cookies cost a few bytes."],
          ["Prioritization", "the client can say what matters most."],
        ),
        p(
          "One connection means one set of handshakes. But it still runs on TCP, and RFC 9113 says it plainly: “TCP head-of-line blocking is not addressed”. TCP delivers bytes in order, so one lost packet holds up every stream (see the scenario).",
        ),
      ],
      example: [code("text", "Frames on one connection", exampleCode.http2)],
    },
  ),

  http3: step(
    "HTTP/3 over QUIC",
    'An HTTP/2 response tells the browser “HTTP/3 is here too” (alt-svc: h3=":443"). The next connection uses QUIC: one combined handshake (“QUIC · 1 round trip”), then the streams flow as before.',
    {
      body: [
        p(
          "A newer kind of phone line. Ringing and saying who you are happen together, so you start talking sooner. And if one answer gets lost on the way, only that one is asked again; the others don’t have to wait.",
        ),
      ],
      example: [p("Parcels in separate boxes: if one box is late, you can still open the others.")],
    },
    {
      body: [
        p("HTTP/3 keeps the same meaning and maps it onto QUIC, a transport that runs over UDP:"),
        list(
          [
            "TLS 1.3 is built in",
            "the QUIC handshake carries the TLS one, so setup takes one round trip; with 0-RTT, a repeat visit can send its first request at once (RFC 9000). 0-RTT data can be replayed (RFC 8446), so it’s only for safe requests.",
          ],
          [
            "Streams are independent",
            "QUIC recovers lost data per stream, so a lost packet only stalls its own stream (RFC 9114). Headers use QPACK instead of HPACK.",
          ],
          [
            "Connection IDs",
            "let a connection survive a change of address, such as moving to another network (RFC 9000; see the scenario).",
          ],
        ),
        p(
          "How a browser finds it: an Alt-Svc header or HTTP/2 frame, or a DNS HTTPS record listing h3 (RFC 9460). If UDP is blocked, clients fall back to TCP (RFC 9114).",
        ),
      ],
      example: [code("text", "Finding and using HTTP/3", exampleCode.http3)],
    },
  ),

  "front-end": step(
    "The front end’s side",
    'The page loads over HTTP/3. The hero image is marked important (fetchpriority="high") and arrives first; the rest follow on the same connection (“hero first · h3”).',
    {
      body: [
        p(
          "Now that one line can carry everything, you don’t need tricks to get more lines. You just say which thing you want first, and you get ready to call the other shops you’ll need.",
        ),
      ],
      example: [p("Telling the waiter “the soup first, please”.")],
    },
    {
      body: [
        list(
          ["Check the protocol", "the Network panel’s Protocol column shows h2 or h3."],
          [
            "Undo old HTTP/1.1 workarounds",
            "use one origin (no sharding); prefer smaller, route-based bundles over one giant file; sprites and inlining rarely pay off.",
          ],
          [
            "Warm up other origins",
            '<link rel="preconnect"> does the DNS, TCP and TLS work early, for the few most critical third-party origins only; dns-prefetch for the rest (MDN).',
          ],
          [
            "Say what matters",
            'fetchpriority="high" on the image that is the page’s largest element.',
          ],
          ["Expect fallbacks", "some networks block UDP; the page still works over HTTP/2."],
        ),
      ],
      example: [code("text", "Preconnect and priority", exampleCode.frontEnd)],
    },
  ),

  // ----- Scenario: one lost packet -------------------------------------------------------------
  "h2-stalls": step(
    "On HTTP/2, every stream waits",
    "Four responses are on their way on one HTTP/2 connection. One packet is lost on the Wi-Fi. TCP holds back everything after it until it is sent again, so all four streams stall (“stalled × 4”), even the three whose data arrived.",
    {
      body: [
        p(
          "One van carries all the parcels in a line. One parcel falls off, and nobody may unload anything until it’s been fetched again.",
        ),
      ],
      example: [p("A queue where everyone waits for one person’s lost ticket.")],
    },
    {
      body: [
        p(
          "TCP delivers bytes in order. HTTP/2’s streams are invisible to it, so “a lost or reordered packet causes all active transactions to experience a stall” (RFC 9114).",
        ),
      ],
      example: [code("text", "Four streams, one loss", exampleCode.h2Stall)],
    },
  ),

  "h3-carries-on": step(
    "On HTTP/3, only one stream waits",
    "The same loss over QUIC. Only the stream that lost data waits (“on time × 3 · waiting × 1”); the other three finish.",
    {
      body: [
        p(
          "Every parcel has its own little van. If one parcel is lost, the others still arrive on time.",
        ),
      ],
      example: [p("Separate queues: one lost ticket only holds up its own queue.")],
    },
    {
      body: [
        p(
          "QUIC provides reliability per stream, so a loss only affects the stream it belonged to. The others are handed to the browser as soon as they arrive.",
        ),
      ],
      example: [code("text", "The same loss on QUIC", exampleCode.h3CarriesOn)],
    },
  ),

  // ----- Scenario: switching networks ----------------------------------------------------------
  "tcp-restarts": step(
    "On TCP, start over",
    "The train leaves the station; the phone moves from the Wi-Fi to the Mobile network and gets a new address. The TCP connection breaks, and the phone opens a new one through the Mobile network, paying the handshakes again and re-sending what was in flight (“new connection · 2 round trips”).",
    {
      body: [
        p(
          "You walk out of the house and your call drops. You have to ring again and say hello all over.",
        ),
      ],
      example: [p("Starting a phone call again after going through a tunnel.")],
    },
    {
      body: [
        p(
          "A TCP connection is identified by its addresses and ports. When the phone’s address changes, the old connection is dead, and requests in flight must be retried (automatically only if they are idempotent).",
        ),
      ],
      example: [code("text", "A new address, a new connection", exampleCode.tcpRestarts)],
    },
  ),

  "quic-migrates": step(
    "On QUIC, carry on",
    "The same move over HTTP/3. The connection keeps going through the Mobile network (“same connection · migrated”).",
    {
      body: [p("Your phone call switches from the house phone to your mobile without hanging up.")],
      example: [p("A call that follows you from room to room.")],
    },
    {
      body: [
        p(
          "QUIC identifies a connection by connection IDs, not addresses, so it can migrate to a new network after checking the new path (RFC 9000). Downloads and streams continue.",
        ),
      ],
      example: [code("text", "The same connection on a new path", exampleCode.quicMigrates)],
    },
  ),
};
