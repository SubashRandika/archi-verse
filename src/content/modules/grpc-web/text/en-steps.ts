import { code, leadInList as list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * gRPC-Web module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/grpc-web.md (approved 2026-12-04).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: gRPC and its contract ------------------------------------------------------
  contract: step(
    "A contract in a .proto file",
    "shop.proto lights up (“2 services · 3 methods”). Pulses run along the dashed wires to the Shop web app (“client generated”), the Orders service and the Payments service (“server code generated”).",
    {
      body: [
        p(
          "Everyone in the shop fills in the same form, and every box on it has a number: box 1 is the order number, box 2 the status, box 3 the note. A computer reads the form and writes the code for the app and for the kitchen, so both sides always agree.",
        ),
      ],
      example: [
        p(
          "A numbered form at the post office: the clerk knows box 3 is the address, whatever language you wrote it in.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "A service",
            "lists methods (rpc GetOrder(GetOrderRequest) returns (Order)); messages list fields, each with a type and a field number. A method can return a stream of messages.",
          ],
          [
            "Code generation:",
            "protoc (or Buf) with a plugin per language writes message classes, client stubs and server interfaces: TypeScript for the web app, Swift or Kotlin for the mobile app, Go or Java for the services. One contract, many languages.",
          ],
          [
            "Numbers, not names, go over the wire:",
            "renaming a field is safe; changing or reusing its number is not (scenario “A field number reused”). Numbers 1–15 take one byte to encode, so use them for the most common fields.",
          ],
        ),
      ],
      example: [code("protobuf", "Part of shop.proto", exampleCode.contract)],
    },
  ),

  "on-the-wire": step(
    "gRPC on the wire",
    "The Shop mobile app calls GetOrder on the Orders service directly. The request is a 5-byte prefix and 3 bytes of protobuf. The answer is 23 bytes (“23 bytes · as JSON 68”), and the status comes last, in trailers (“grpc-status 0 · in trailers”).",
    {
      body: [
        p(
          "Instead of writing “order number: one thousand and forty-two”, the app writes “box 1: 1042” in a tiny code. It’s quick to send and quick to read. At the very end, the kitchen adds a little note: “all done, it went fine”.",
        ),
      ],
      example: [
        p(
          "A shorthand note between two people who both know the form, with “OK” written at the bottom.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "The call is HTTP/2:",
            "POST /shop.v1.OrderService/GetOrder with content-type: application/grpc+proto, te: trailers and, optionally, grpc-timeout.",
          ],
          [
            "Each message is length-prefixed:",
            "1 byte “compressed?” flag, 4 bytes big-endian length, then the protobuf bytes. Protobuf writes each field as a tag (field_number << 3 | type) and a value: 08 92 08 is field 1 = 1042.",
          ],
          [
            "The status comes in trailers:",
            "HTTP status is 200, then the message, then trailers with grpc-status (0 = OK) and grpc-message. An immediate error can be “trailers-only”.",
          ],
        ),
      ],
      example: [code("text", "GetOrder over HTTP/2", exampleCode.wire)],
    },
  ),

  // ----- Chapter 2: gRPC-Web in the browser ----------------------------------------------------
  "through-a-proxy": step(
    "Through a proxy",
    "The Shop web app calls GetOrder through the Envoy proxy. At Translate the proxy turns gRPC-Web into gRPC and calls the Orders service; on the way back it packs the trailers into the end of the response body (“trailers → last body frame”). The web app reads the status from the body (“grpc-status 0 · from the body”).",
    {
      body: [
        p(
          "The browser can’t read the little “all done” note that comes at the very end. So a helper stands in the middle: it passes the question on, and when the answer comes back, it copies the note into the answer itself, where the browser can read it.",
        ),
      ],
      example: [
        p(
          "An interpreter who repeats your question to the chef, then reads the chef’s reply back to you, including the bit the chef only mumbled at the end.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Why:",
            "browsers don’t expose HTTP/2 framing to JavaScript, and “developers cannot access HTTP trailers via the Fetch API or XHR” (MDN). gRPC’s status lives in trailers.",
          ],
          [
            "The gRPC-Web protocol",
            "keeps gRPC’s framing but works over any HTTP version: content-type: application/grpc-web+proto, X-User-Agent instead of User-Agent, and trailers sent as a last message whose first byte is 0x80. A text mode (application/grpc-web-text) base64-encodes the body.",
          ],
          [
            "Who translates:",
            "Envoy’s gRPC-Web filter is the usual proxy. Some servers answer gRPC-Web themselves: ASP.NET Core (a middleware), Connect for Node and connect-go.",
          ],
        ),
      ],
      example: [code("text", "The same call as gRPC-Web", exampleCode.proxy)],
    },
  ),

  cors: step(
    "CORS and headers",
    "The web app is served from shop.example, the API from api.shop.example. Before the call, the browser sends a preflight OPTIONS; the proxy’s CORS station answers it (“preflight · x-grpc-web allowed”). Then the call goes through Translate as before, and the web app can read grpc-status (“grpc-status exposed”).",
    {
      body: [
        p(
          "Before the browser talks to another address, it asks: “May I send you this kind of question?” The helper says yes, and also says which parts of the answer the app is allowed to read.",
        ),
      ],
      example: [p("Asking at the door whether you can come in with your bag, before you walk in.")],
    },
    {
      body: [
        list(
          [
            "A preflight is unavoidable:",
            "the content type application/grpc-web+proto and the headers x-grpc-web, x-user-agent and grpc-timeout aren’t “simple”, so every cross-origin call needs an OPTIONS check first (cached for Access-Control-Max-Age).",
          ],
          [
            "Allow and expose:",
            "the proxy must allow those request headers and expose grpc-status and grpc-message; otherwise JavaScript can’t read them when they arrive as headers (a trailers-only error).",
          ],
          [
            "Same origin avoids it:",
            "serving the API under the same origin (shop.example/api) skips preflights altogether.",
          ],
        ),
      ],
      example: [code("text", "Envoy’s CORS settings", exampleCode.cors)],
    },
  ),

  "errors-deadlines": step(
    "Errors and deadlines",
    "First the web app asks for order 9999: the Orders service answers NOT_FOUND, but the HTTP status is still 200 (“HTTP 200 · grpc-status 5”). Then it asks for order 1042 with a 500 ms deadline; the Orders service is slow, the client gives up (“DEADLINE_EXCEEDED · 500 ms”) and the server cancels its work (“cancelled · deadline passed”).",
    {
      body: [
        p(
          "Sometimes the answer is “sorry, no such order”, and that’s still a proper answer, so the envelope looks normal; you have to read the note inside. And if you only want to wait half a second, you say so: when time’s up, you stop waiting, and the kitchen stops cooking.",
        ),
      ],
      example: [
        p(
          "Telling the waiter “if it’s not ready in ten minutes, cancel it”, so nobody keeps cooking a meal you’ve already given up on.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Read grpc-status, not the HTTP status:",
            "errors arrive with HTTP 200 and a code: 3 INVALID_ARGUMENT, 4 DEADLINE_EXCEEDED, 5 NOT_FOUND, 14 UNAVAILABLE, 16 UNAUTHENTICATED, and so on. Generated clients turn them into errors for you.",
          ],
          [
            "Deadlines:",
            "gRPC sets none by default, so a call can wait forever; always set one (grpc-timeout: 500m). When it passes, the client fails with DEADLINE_EXCEEDED and the server cancels the call; long work should check for cancellation and stop.",
          ],
          [
            "Retries:",
            "there’s no fixed list of retryable codes. UNAVAILABLE is usually temporary (retry with backoff, as in Retry and Exponential Backoff); DEADLINE_EXCEEDED on a write may mean it actually happened, so retry only idempotent calls.",
          ],
        ),
      ],
      example: [code("text", "A NOT_FOUND error with a deadline set", exampleCode.errors)],
    },
  ),

  "server-streaming": step(
    "Server streaming",
    "The web app calls WatchOrder(1042). The connection through the proxy stays open (lit), and the Orders service sends updates one by one: SHIPPED, then DELIVERED (“2 updates · one response”). Then the trailers close the stream. The proxy shows the text mode (“grpc-web-text · base64”).",
    {
      body: [
        p(
          "Instead of asking “is it here yet?” again and again, the app asks once: “tell me whenever my order moves”. The kitchen keeps the line open and sends a little message each time, until the order arrives.",
        ),
      ],
      example: [p("A parcel tracking text message, instead of phoning the courier every hour.")],
    },
    {
      body: [
        list(
          [
            "returns (stream OrderUpdate):",
            "one request, many messages in one response, each length-prefixed; the trailers end it. Cancelling the call closes the stream.",
          ],
          [
            "What the browser can’t do:",
            "client streaming and two-way streaming aren’t supported by gRPC-Web clients. Use WebSockets for two-way messages in the browser, or separate calls.",
          ],
          [
            "Client modes matter:",
            "the official grpc-web client streams only in grpcwebtext mode (base64 bodies); its binary mode is unary only. Compare Server-Sent Events, which also streams one way over HTTP.",
          ],
        ),
      ],
      example: [code("text", "Watching an order", exampleCode.streaming)],
    },
  ),

  // ----- Chapter 3: In practice ----------------------------------------------------------------
  "inside-backend": step(
    "Inside the backend",
    "The Orders service and the Payments service keep one HTTP/2 connection open (lit). The mobile app asks for order 1042 with a 500 ms deadline; the Orders service calls GetPayment, passing on the time left (“deadline passed on · 420 ms left”). Then three calls share the same connection at once (“3 calls · 1 connection”).",
    {
      body: [
        p(
          "Inside the shop, the helpers all speak the quick code to each other: no interpreter needed. They keep one phone line open between them and can ask several questions at once.",
        ),
      ],
      example: [p("Two colleagues on a call who don’t hang up between questions.")],
    },
    {
      body: [
        list(
          [
            "Translate once, at the edge:",
            "only browser calls need gRPC-Web. Behind the proxy, services speak native gRPC, including client and two-way streaming.",
          ],
          [
            "Deadline propagation:",
            "a service that calls another passes on the time left, converted to a timeout so clock differences don’t matter. Java and Go do it automatically; C++ needs it switched on.",
          ],
          [
            "One connection, many calls:",
            "HTTP/2 multiplexes calls as streams. Because connections live long, a connection-level (L4) load balancer can pin all of a client’s calls to one server; gRPC usually needs request-level (L7) balancing.",
          ],
        ),
      ],
      example: [code("text", "The deadline, passed on", exampleCode.backend)],
    },
  ),

  "front-end": step(
    "The front end’s side",
    "A pulse runs from shop.proto to the Shop web app (“typed client · generated”). The app calls GetOrder through the proxy, and the network panel shows only bytes (“DevTools: binary payload”).",
    {
      body: [
        p(
          "The app gets ready-made, checked ways to ask every question, straight from the form. The only catch: the answers are in the tiny code, so a person peeking at them sees gibberish, unless they use a special reader.",
        ),
      ],
      example: [p("A sealed envelope: perfect for the post, but you need to open it to read it.")],
    },
    {
      body: [
        list(
          [
            "Generated, typed clients",
            "(protoc-gen-grpc-web, or protobuf-es with Connect) give every method and field a type; a changed contract fails the build, as with OpenAPI.",
          ],
          [
            "Debugging:",
            "binary payloads are unreadable in the network panel. Use a gRPC-Web DevTools extension, the text mode, or the Connect protocol’s JSON (@connectrpc/connect-web speaks Connect and gRPC-Web; Connect recommends JSON in browsers).",
          ],
          [
            "When to choose it:",
            "gRPC-Web fits when the backend is already gRPC and you want one contract for every client. REST or GraphQL fit public APIs, HTTP caching and tools that expect JSON. The Connect protocol sits in between: the same .proto, plain JSON over HTTP/1.1, real HTTP status codes and GET for calls without side effects.",
          ],
        ),
      ],
      example: [code("text", "A typed client in TypeScript", exampleCode.frontEnd)],
    },
  ),

  // ----- Scenario: no proxy in between ---------------------------------------------------------
  "straight-to-server": step(
    "Straight to the gRPC server",
    "The web app calls the Orders service directly. The browser first sends a preflight OPTIONS; the gRPC server doesn’t answer it with CORS headers, so the browser blocks the call (“blocked by CORS · never sent”). The Orders service shows why it would refuse anyway (“415 · not application/grpc”).",
    {
      body: [
        p(
          "The browser walks straight up to the kitchen. The kitchen only understands its own quick code, doesn’t answer the “may I?” question, and the browser gives up.",
        ),
      ],
      example: [
        p(
          "Knocking on the kitchen’s back door: nobody there answers visitors, so you never get to order.",
        ),
      ],
    },
    {
      body: [
        list(
          ["Without a proxy,", "nothing answers the preflight, so the POST is never sent."],
          [
            "Even on the same origin,",
            "a gRPC server SHOULD answer a content type that doesn’t begin with application/grpc with 415 (gRPC over HTTP/2), and the browser couldn’t read the trailers anyway.",
          ],
          ["The fix:", "a proxy, or a server that speaks gRPC-Web itself."],
        ),
      ],
      example: [code("text", "What the browser sees", exampleCode.noProxy)],
    },
  ),

  // ----- Scenario: a field number reused -------------------------------------------------------
  "number-reused": step(
    "The note’s number gets a new job",
    "The team deletes note (field 3) and adds string coupon_code = 3 (“field 3 = coupon_code”). The Orders service, built from the new contract, sends order 1043 with coupon SAVE10. The mobile app, still on the old version in people’s phones, decodes field 3 as the note and shows it to the courier (“note: SAVE10”). Nothing fails.",
    {
      body: [
        p(
          "The shop reused box 3 of the form for a discount code. Old forms still say box 3 is “note”, so the courier reads the discount code as a delivery note.",
        ),
      ],
      example: [
        p(
          "Reusing an old phone number: friends who still have it saved call the new owner by the old name.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "The wire format only carries numbers and types;",
            "both fields are strings, so the old app decodes the coupon silently as a note.",
          ],
          [
            "The proto3 guide lists the risks:",
            "data corruption and leaked personal data. Mobile apps make it worse: old versions stay installed for months.",
          ],
        ),
      ],
      example: [code("protobuf", "The unsafe change", exampleCode.numberReused)],
    },
  ),

  "reserved-instead": step(
    "Reserved instead",
    'The same change done safely: reserved 3; reserved "note"; and string coupon_code = 5; (“reserved 3 · coupon is 5”). The old app sees an unknown field 5, skips it, and shows no note (“note: empty”).',
    {
      body: [
        p(
          "This time the shop crosses out box 3 for good and puts the discount code in a new box. Old forms just don’t know the new box, and nothing gets mixed up.",
        ),
      ],
      example: [
        p(
          "Retiring an old phone number for good and giving the new service a fresh one: nobody calls the wrong person.",
        ),
      ],
    },
    {
      body: [
        list(
          [
            "Deleting a field means reserving its number",
            "(and name, for JSON). Unknown fields are skipped by old readers, which is what makes adding fields safe.",
          ],
          [
            "A breaking-change check in CI",
            "(buf breaking) catches reuse before it ships, as oasdiff does for OpenAPI.",
          ],
        ),
      ],
      example: [code("protobuf", "The safe change", exampleCode.reservedInstead)],
    },
  ),
};
