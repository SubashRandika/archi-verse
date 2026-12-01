import type { ComponentDoc, LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/** HTTP Protocol module, English. SERVER ONLY. */

const network = (mobile: boolean): ComponentDoc => ({
  name: mobile ? "Mobile network" : "Wi-Fi",
  kind: "Network",
  beginner: {
    summary: mobile
      ? "The phone network the phone moves to when the train leaves."
      : "The station’s wireless network, where the phone starts.",
    analogy: "Like the road the post van drives along.",
    jobs: ["Carries the phone’s packets to the shop and back"],
  },
  advanced: {
    summary: mobile
      ? "A different path with a different address for the phone, and usually a longer round trip."
      : "One network path. Round trips and lost packets happen here.",
    howItWorks:
      "Packets cross it in both directions. Each round trip takes time, and now and then a packet is lost and has to be sent again.",
    responsibilities: ["Carry packets between the phone and the server"],
    inputs: ["Packets from the phone and the server"],
    outputs: ["The same packets, a little later (or lost)"],
    technologies: mobile ? ["4G", "5G"] : ["Wi-Fi 6", "A home or station router"],
    examples: mobile ? ["round trip 80 ms"] : ["round trip 50 ms"],
    advantages: mobile ? ["Works away from Wi-Fi"] : ["Usually fast and close"],
    limitations: mobile
      ? ["Longer round trips", "Switching to it changes the phone’s address"]
      : ["Drops when you walk out of range", "Sometimes loses packets"],
  },
  talksTo: ["Shopper", "Shop server"],
});

export const en: LocaleText = {
  chapters: {
    basics: "One request, one response",
    connected: "Getting connected",
    versions: "Newer versions",
  },
  scenarios: {
    "lost-packet": {
      title: "One lost packet",
      summary:
        "One packet is lost on the Wi-Fi. On HTTP/2 every stream waits for it; on HTTP/3 only its own stream does.",
    },
    "switching-networks": {
      title: "Switching networks",
      summary:
        "The phone moves from the Wi-Fi to the mobile network. A TCP connection breaks and starts over; a QUIC connection carries on.",
    },
  },
  steps: enSteps,
  messages: {
    "get-page": "The phone asks for the product page",
    "page-200": "200 OK: the page’s HTML",
    "get-product": "GET the product (safe)",
    "product-200": "200 OK: the product",
    "post-cart": "POST: add it to the cart",
    "created-201": "201 Created",
    "get-missing": "GET a product that doesn’t exist",
    "not-found-404": "404 Not Found",
    "post-cart-again": "POST again and again",
    "too-many-429": "429 Too Many Requests",
    "conditional-get": "“I have version v7. Has it changed?”",
    "not-modified-304": "304 Not Modified: no body",
    syn: "TCP SYN",
    "syn-ack": "TCP SYN-ACK: one round trip",
    "client-hello": "TLS ClientHello",
    "server-hello": "TLS ServerHello: two round trips",
    "get-css": "The next request, on the same connection",
    "css-200": "200 OK: the stylesheet",
    "get-hero": "GET the big hero image",
    "hero-slow": "The hero image, slowly",
    "get-file": "GET a small file",
    "file-200": "200 OK: a small file",
    "h2-headers": "A request as a HEADERS frame on its own stream",
    "h2-data": "A piece of a response as a DATA frame",
    "alt-svc": "Alt-Svc: HTTP/3 is available",
    "quic-initial": "QUIC Initial, carrying the TLS hello",
    "quic-handshake": "QUIC handshake done: one round trip",
    "h3-request": "An HTTP/3 request",
    "h3-data": "A piece of an HTTP/3 response",
    "hero-first": "The hero image, first",
    "lost-packet": "A packet lost on the Wi-Fi",
    retransmit: "The lost packet, sent again",
    resend: "The request, sent again on a new connection",
    migrate: "A QUIC packet from the new address",
    "path-ok": "The new path works",
  },
  components: {
    shopper: {
      name: "Shopper",
      kind: "Client",
      beginner: {
        summary: "The shopper’s phone with the shop’s page open.",
        analogy: "Like someone ordering by post.",
        jobs: ["Asks the shop for pages and pictures", "Shows them on the screen"],
      },
      advanced: {
        summary:
          "The browser: opens connections, picks the HTTP version, multiplexes requests, and falls back to HTTP/2 or HTTP/1.1 when needed.",
        howItWorks:
          "It reuses an open connection when it can, opens up to 6 per host over HTTP/1.1, uses one connection per origin over HTTP/2 and HTTP/3, and switches to HTTP/3 after seeing Alt-Svc or an HTTPS DNS record.",
        responsibilities: [
          "Send requests and read responses",
          "Manage connections (reuse, limits, fallbacks)",
          "Prioritize what the page needs first",
        ],
        inputs: ["Pages, files and API answers"],
        outputs: ["Requests"],
        technologies: ["Chrome", "Firefox", "Safari", "fetch"],
        examples: ["200 · text/html", "1 connection · streams × 10"],
        advantages: ["Picks the best version on its own"],
        limitations: ["Can’t use HTTP/3 if UDP is blocked", "Old workarounds can hold it back"],
      },
      talksTo: ["Wi-Fi", "Mobile network"],
    },
    wifi: network(false),
    cellular: network(true),
    server: {
      name: "Shop server",
      kind: "Web server",
      beginner: {
        summary: "The shop’s computer that sends the pages.",
        analogy: "Like the shop’s post room, answering every letter.",
        jobs: ["Reads each request", "Sends back the right answer"],
      },
      advanced: {
        summary:
          "Terminates TLS, speaks HTTP/1.1, HTTP/2 and HTTP/3, and advertises HTTP/3 with Alt-Svc.",
        howItWorks:
          "It accepts TCP connections for HTTP/1.1 and HTTP/2 and QUIC connections (UDP) for HTTP/3, and answers every version with the same responses.",
        responsibilities: [
          "Answer with the right status code and headers",
          "Keep connections open for reuse",
          "Advertise HTTP/3",
        ],
        inputs: ["Requests in any HTTP version"],
        outputs: ["Responses", "Alt-Svc advertisements"],
        technologies: ["NGINX", "Caddy", "Envoy", "CDNs", "Node.js"],
        examples: ["201 Created", "304 Not Modified"],
        advantages: ["One server, every version"],
        limitations: ["Every open connection uses memory"],
      },
      talksTo: ["Wi-Fi", "Mobile network"],
    },
  },
  badges: {
    "page-ok": "200 · text/html",
    "codes-1": "200",
    "codes-2": "200 · 201",
    "codes-3": "200 · 201 · 404",
    "codes-4": "200 · 201 · 404 · 429",
    "not-modified": "304 · no body",
    handshakes: "2 round trips · 100 ms",
    reused: "reused · 0 extra round trips",
    connections: "connections × 3 · up to 6",
    waiting: "waiting × {count}",
    "hero-slow": "hero.jpg · still coming",
    streams: "1 connection · streams × {count}",
    "alt-svc": "HTTP/3 available",
    quic: "QUIC · 1 round trip",
    "hero-first": "hero first · h3",
    stalled: "stalled × 4",
    late: "all 4 arrive late",
    "waiting-one": "on time × 3 · waiting × 1",
    "all-done": "all 4 done",
    moving: "Wi-Fi → mobile network",
    "connection-lost": "connection lost",
    "new-connection": "new connection · 2 round trips",
    migrated: "same connection · migrated",
  },
  glossary: {
    request: {
      term: "Request",
      definition: "A method, a target and headers, sometimes with a body: what the client asks.",
    },
    response: {
      term: "Response",
      definition: "A status code, headers and usually a body: the server’s answer.",
    },
    header: {
      term: "Header",
      definition: "A name: value line that describes a request or response.",
    },
    method: {
      term: "Method",
      definition: "The verb of a request: GET, POST, PUT, PATCH, DELETE and a few more.",
    },
    "status-code": {
      term: "Status code",
      definition:
        "A three-digit result: 2xx success, 3xx redirection, 4xx client error, 5xx server error.",
    },
    "safe-method": {
      term: "Safe method",
      definition: "A method that only reads: GET, HEAD, OPTIONS, TRACE.",
    },
    "idempotent-method": {
      term: "Idempotent method",
      definition:
        "A method with the same effect when repeated: PUT, DELETE and the safe methods. POST and PATCH aren’t.",
    },
    etag: {
      term: "ETag",
      definition: "A label for one version of a resource, sent in a response.",
    },
    "conditional-request": {
      term: "Conditional request",
      definition:
        "A request that only gets a body if something changed, such as If-None-Match; otherwise 304.",
    },
    "round-trip": {
      term: "Round trip",
      definition: "The time for a message to reach the other side and an answer to come back.",
    },
    "tcp-handshake": {
      term: "TCP handshake",
      definition: "SYN, SYN-ACK, ACK: one round trip before a TCP connection can carry data.",
    },
    "tls-handshake": {
      term: "TLS handshake",
      definition: "Agreeing keys for encryption; TLS 1.3 needs one round trip.",
    },
    "persistent-connection": {
      term: "Persistent connection",
      definition: "A connection kept open for more requests (keep-alive); HTTP/1.1’s default.",
    },
    "head-of-line-blocking": {
      term: "Head-of-line blocking",
      definition: "When one slow or lost item holds up everything queued behind it.",
    },
    pipelining: {
      term: "Pipelining",
      definition:
        "Sending several HTTP/1.1 requests without waiting; answers must come back in order. Browsers don’t enable it.",
    },
    "domain-sharding": {
      term: "Domain sharding",
      definition:
        "Spreading files over several host names to get more HTTP/1.1 connections. Harmful under HTTP/2.",
    },
    multiplexing: {
      term: "Multiplexing",
      definition: "Interleaving many requests and responses on one connection.",
    },
    stream: {
      term: "Stream",
      definition: "One request and its response inside an HTTP/2 or HTTP/3 connection.",
    },
    "header-compression": {
      term: "Header compression",
      definition: "HPACK (HTTP/2) and QPACK (HTTP/3): repeated headers cost only a few bytes.",
    },
    quic: {
      term: "QUIC",
      definition:
        "A transport over UDP with TLS 1.3 built in and independent streams; HTTP/3 runs on it.",
    },
    "zero-rtt": {
      term: "0-RTT",
      definition:
        "Sending a request in the very first flight to a server you’ve visited before. It can be replayed, so it’s for safe requests only.",
    },
    "alt-svc": {
      term: "Alt-Svc",
      definition:
        "A response header that tells the browser another way to reach the site, such as HTTP/3.",
    },
    "connection-id": {
      term: "Connection ID",
      definition: "How QUIC names a connection, so it can survive the phone’s address changing.",
    },
    preconnect: {
      term: "Preconnect",
      definition:
        "A hint to do the DNS, TCP and TLS work for another origin early, before it’s needed.",
    },
    fetchpriority: {
      term: "fetchpriority",
      definition:
        "A hint saying how important a resource is compared with others: high, low or auto.",
    },
  },
};
