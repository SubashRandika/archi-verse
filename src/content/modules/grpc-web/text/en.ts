import type { LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/**
 * gRPC-Web module, English. SERVER ONLY.
 * Source: docs/modules/grpc-web.md (approved 2026-12-04).
 */
export const en: LocaleText = {
  chapters: {
    grpc: "gRPC and its contract",
    browser: "gRPC-Web in the browser",
    practice: "In practice",
  },
  scenarios: {
    "no-proxy": {
      title: "No proxy in between",
      summary:
        "The web app calls the gRPC server directly. Nothing answers the browser’s preflight, so the call is never sent.",
    },
    "field-reused": {
      title: "A field number reused",
      summary:
        "A deleted field’s number is given to a new field. Old mobile apps read the new value as the old one, and nothing fails. Then the safe way: reserve the number.",
    },
  },
  steps: enSteps,
  messages: {
    "get-order-grpc": "GetOrder(1042) over gRPC",
    "order-grpc": "Order 1042: 23 bytes of protobuf",
    "trailers-grpc": "The trailers: grpc-status 0",
    "get-order-web": "GetOrder(1042) as gRPC-Web",
    "order-web": "Order 1042, with the trailers in the body",
    preflight: "Preflight: may I send this?",
    "preflight-ok": "Preflight answer: allowed",
    "get-order-cors": "GetOrder(1042) from shop.example",
    "order-cors": "Order 1042, grpc-status exposed",
    "get-9999-web": "GetOrder(9999) as gRPC-Web",
    "get-9999-grpc": "GetOrder(9999) over gRPC",
    "not-found-grpc": "HTTP 200, grpc-status 5: not found",
    "not-found-web": "HTTP 200, grpc-status 5: not found",
    "get-deadline-web": "GetOrder(1042) with a 500 ms deadline",
    "get-deadline-grpc": "GetOrder(1042), grpc-timeout 500m",
    "watch-order-web": "WatchOrder(1042) in text mode",
    "watch-order-grpc": "WatchOrder(1042) over gRPC",
    "update-shipped": "Update: SHIPPED",
    "update-delivered": "Update: DELIVERED",
    "update-shipped-text": "Update: SHIPPED, base64",
    "update-delivered-text": "Update: DELIVERED, base64",
    "stream-end-text": "The trailers: end of the stream",
    "get-order-500": "GetOrder(1042), grpc-timeout 500m",
    "get-payment": "GetPayment(1042), grpc-timeout 420m",
    payment: "The payment for order 1042",
    "stream-3": "GetPayment on stream 3",
    "stream-5": "GetPayment on stream 5",
    "stream-7": "GetPayment on stream 7",
    "preflight-direct": "Preflight, straight to the Orders service",
    "preflight-blocked": "No CORS headers: the browser blocks the call",
    "get-1043": "GetOrder(1043) from an old app",
    "order-1043-field-3": "Order 1043: coupon in field 3",
    "order-1043-field-5": "Order 1043: coupon in field 5",
  },
  components: {
    proto: {
      name: "shop.proto",
      kind: "Service contract",
      beginner: {
        summary: "The numbered form everyone fills in the same way.",
        analogy: "Like a form at the post office where every box has a number.",
        jobs: ["Says what you can ask", "Gives every piece of an answer a number"],
      },
      advanced: {
        summary:
          "The contract: services, methods, messages and field numbers. Code for every client and server is generated from it.",
        howItWorks:
          "A proto3 file: each service lists rpc methods, each message lists typed fields with numbers. protoc or Buf, with a plugin per language, generates message classes, client stubs and server interfaces.",
        responsibilities: [
          "Define every method and message once",
          "Fix each field’s number for good",
          "Be the source for generated code in every language",
        ],
        inputs: ["Written by hand and reviewed like code"],
        outputs: ["Generated clients and servers", "The wire format’s field numbers"],
        technologies: ["Protocol Buffers (proto3)", "protoc", "Buf"],
        examples: ["2 services · 3 methods", "reserved 3 · coupon is 5"],
        advantages: ["One contract, many languages", "Small, fast messages"],
        limitations: [
          "Numbers must never be reused",
          "Binary messages are hard to read without tools",
        ],
      },
      talksTo: ["Shop web app", "Shop mobile app", "Orders service", "Payments service"],
    },
    web: {
      name: "Shop web app",
      kind: "Client",
      beginner: {
        summary: "The shop’s website.",
        analogy: "Like a customer who needs an interpreter to talk to the kitchen.",
        jobs: ["Asks for orders", "Shows them to shoppers"],
      },
      advanced: {
        summary: "Calls the services with a generated gRPC-Web client, through a proxy.",
        howItWorks:
          "A client generated from shop.proto sends gRPC-Web requests (HTTP/1.1 or HTTP/2, trailers in the body) with fetch, through the Envoy proxy, and turns grpc-status codes into errors.",
        responsibilities: [
          "Call methods with typed requests",
          "Handle grpc-status errors and deadlines",
          "Read server streams",
        ],
        inputs: ["Generated client code", "gRPC-Web responses"],
        outputs: ["gRPC-Web requests", "Screens for shoppers"],
        technologies: ["grpc-web", "@connectrpc/connect-web", "protobuf-es"],
        examples: ["typed client · generated", "DEADLINE_EXCEEDED · 500 ms"],
        advantages: ["One contract with the backend", "Typed calls and small messages"],
        limitations: [
          "Needs a proxy or a server that speaks gRPC-Web",
          "No client or two-way streaming",
          "Binary payloads are hard to debug",
        ],
      },
      talksTo: ["Envoy proxy", "shop.proto"],
    },
    mobile: {
      name: "Shop mobile app",
      kind: "Client",
      beginner: {
        summary: "The shop’s phone app.",
        analogy: "Like a customer who speaks the kitchen’s language.",
        jobs: ["Asks for orders", "Shows them to couriers"],
      },
      advanced: {
        summary:
          "A native app that speaks gRPC directly over HTTP/2; its client is generated from the same contract. Old versions stay installed for a long time.",
        howItWorks:
          "Native networking gives full access to HTTP/2 and trailers, so the generated client calls the Orders service with no proxy in between.",
        responsibilities: ["Call methods over native gRPC", "Keep working with older contracts"],
        inputs: ["Generated client code", "gRPC responses"],
        outputs: ["gRPC requests"],
        technologies: ["grpc-swift", "grpc-kotlin"],
        examples: ["grpc-status 0 · in trailers", "note: SAVE10"],
        advantages: ["No translation needed", "All four kinds of call"],
        limitations: ["Old versions read old field meanings for months"],
      },
      talksTo: ["Orders service", "shop.proto"],
    },
    envoy: {
      name: "Envoy proxy",
      kind: "Edge component",
      beginner: {
        summary: "The interpreter between the browser and the kitchen.",
        analogy: "Like an interpreter who also checks who’s allowed in.",
        jobs: ["Answers “may I?” questions", "Translates both ways"],
      },
      advanced: {
        summary:
          "Answers CORS preflights and translates gRPC-Web ↔ gRPC (trailers into the body, text mode).",
        howItWorks:
          "The CORS filter answers OPTIONS and adds the allow and expose headers; the gRPC-Web filter turns application/grpc-web requests into gRPC over HTTP/2 to the service, and packs the trailers into a last body frame (0x80) on the way back.",
        responsibilities: [
          "Answer preflights",
          "Translate gRPC-Web to gRPC and back",
          "Decode and encode text mode (base64)",
        ],
        inputs: ["gRPC-Web requests from browsers", "gRPC responses"],
        outputs: ["gRPC requests over HTTP/2", "gRPC-Web responses"],
        technologies: [
          "Envoy (gRPC-Web filter)",
          "In-process: ASP.NET Core, Connect for Node, connect-go",
        ],
        examples: ["trailers → last body frame", "preflight · x-grpc-web allowed"],
        advantages: ["Services stay pure gRPC", "One place for CORS"],
        limitations: ["One more hop to run and watch", "Must expose grpc-status and grpc-message"],
      },
      talksTo: ["Shop web app", "Orders service"],
    },
    orders: {
      name: "Orders service",
      kind: "Backend service",
      beginner: {
        summary: "The kitchen that knows every order.",
        analogy: "Like a kitchen that only takes orders in its own shorthand.",
        jobs: ["Finds orders", "Sends updates when an order moves"],
      },
      advanced: {
        summary:
          "A gRPC server: GetOrder (unary) and WatchOrder (server streaming); honours deadlines and passes them on.",
        howItWorks:
          "It implements the server interface generated from shop.proto, serves gRPC over HTTP/2, cancels work when a call’s deadline passes and passes the time left on to the Payments service.",
        responsibilities: [
          "Implement OrderService",
          "Stop work when a call is cancelled",
          "Pass deadlines on",
        ],
        inputs: ["gRPC requests from the proxy and the mobile app"],
        outputs: ["Orders and order updates", "Calls to the Payments service"],
        technologies: ["grpc-go", "grpc-java", "grpc-dotnet", "connect-go"],
        examples: ["23 bytes · as JSON 68", "cancelled · deadline passed"],
        advantages: ["Small, typed messages", "Streams and deadlines built in"],
        limitations: ["Browsers can’t call it directly", "Must never reuse a field number"],
      },
      talksTo: ["Envoy proxy", "Shop mobile app", "Payments service", "shop.proto"],
    },
    payments: {
      name: "Payments service",
      kind: "Backend service",
      beginner: {
        summary: "The cashier the kitchen asks about payments.",
        analogy: "Like a cashier the kitchen phones on a line that stays open.",
        jobs: ["Says whether an order is paid"],
      },
      advanced: {
        summary: "A gRPC server the Orders service calls over a long-lived HTTP/2 connection.",
        howItWorks:
          "It serves PaymentService from the same contract; many calls share one connection as HTTP/2 streams, each with the deadline the caller passed on.",
        responsibilities: ["Implement PaymentService", "Respect the deadline it’s given"],
        inputs: ["gRPC calls from the Orders service"],
        outputs: ["Payments"],
        technologies: ["grpc-go", "grpc-java"],
        examples: ["deadline passed on · 420 ms left"],
        advantages: ["No proxy needed between services", "Many calls on one connection"],
        limitations: ["Long-lived connections need request-level (L7) load balancing"],
      },
      talksTo: ["Orders service", "shop.proto"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  badges: {
    contract: "2 services · 3 methods",
    "client-generated": "client generated",
    "server-generated": "server code generated",
    bytes: "23 bytes · as JSON 68",
    trailers: "grpc-status 0 · in trailers",
    "trailers-in-body": "trailers → last body frame",
    "status-from-body": "grpc-status 0 · from the body",
    preflight: "preflight · x-grpc-web allowed",
    "status-exposed": "grpc-status exposed",
    "not-found": "HTTP 200 · grpc-status 5",
    "deadline-exceeded": "DEADLINE_EXCEEDED · 500 ms",
    cancelled: "cancelled · deadline passed",
    "text-mode": "grpc-web-text · base64",
    updates: "2 updates · one response",
    "deadline-passed-on": "deadline passed on · 420 ms left",
    multiplexed: "3 calls · 1 connection",
    "typed-client": "typed client · generated",
    devtools: "DevTools: binary payload",
    blocked: "blocked by CORS · never sent",
    unsupported: "415 · not application/grpc",
    "field-reused": "field 3 = coupon_code",
    "note-coupon": "note: SAVE10",
    reserved: "reserved 3 · coupon is 5",
    "note-empty": "note: empty",
  },
  glossary: {
    "protocol-buffers": {
      term: "Protocol Buffers",
      definition:
        "Google’s language for describing messages, and the small binary format they’re sent in.",
    },
    "field-number": {
      term: "Field number",
      definition:
        "The number that identifies a field on the wire; it must never change or be reused.",
    },
    "code-generation": {
      term: "Code generation",
      definition: "Writing clients, servers and message types automatically from the contract.",
    },
    "length-prefixed-message": {
      term: "Length-prefixed message",
      definition: "A message sent after 5 bytes: a “compressed?” flag and its length.",
    },
    trailers: {
      term: "Trailers",
      definition: "Headers sent after the body; gRPC puts its status there.",
    },
    "grpc-status": {
      term: "grpc-status",
      definition: "The call’s result code, such as 0 (OK) or 5 (NOT_FOUND), separate from HTTP’s.",
    },
    "grpc-web": {
      term: "gRPC-Web",
      definition:
        "A variant of gRPC that browsers can use: any HTTP version, trailers in the body.",
    },
    proxy: {
      term: "Proxy",
      definition: "A server in between that passes calls on, here translating gRPC-Web to gRPC.",
    },
    "trailers-frame": {
      term: "Trailers frame",
      definition: "gRPC-Web’s last message, marked by a first byte of 0x80, carrying the trailers.",
    },
    "cors-preflight": {
      term: "CORS preflight",
      definition:
        "An OPTIONS request the browser sends to ask whether a cross-origin call is allowed.",
    },
    "exposed-headers": {
      term: "Exposed headers",
      definition: "Response headers that cross-origin JavaScript is allowed to read.",
    },
    "status-code": {
      term: "Status code",
      definition: "One of gRPC’s 17 result codes, from 0 OK to 16 UNAUTHENTICATED.",
    },
    deadline: {
      term: "Deadline",
      definition:
        "The time by which a call must finish; after it, the call fails and is cancelled.",
    },
    "server-streaming": {
      term: "Server streaming",
      definition: "One request, then many messages back in one response.",
    },
    "deadline-propagation": {
      term: "Deadline propagation",
      definition: "Passing the time left on to the next service as a timeout.",
    },
    multiplexing: {
      term: "Multiplexing",
      definition: "Many calls at once on one HTTP/2 connection, each as its own stream.",
    },
    "typed-client": {
      term: "Typed client",
      definition: "Client code generated from the contract, so the compiler checks every call.",
    },
    "connect-protocol": {
      term: "Connect protocol",
      definition:
        "A protocol for the same .proto services with plain JSON over HTTP/1.1 and real HTTP status codes.",
    },
  },
};
