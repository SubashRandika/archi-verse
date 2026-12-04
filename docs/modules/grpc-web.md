# Module script: gRPC-Web, calling gRPC services from the browser

- **Status:** Approved 2026-12-04 (Phase 7, checkpoint 1) with all nine review items.
- **Plan approved** 2026-12-04 with all seven recommendations:
  - gRPC basics are taught inside this module (chapter 1), not as a separate concept;
  - six parts, including a native mobile app for contrast and the `document` shape for the
    contract;
  - Envoy as the worked proxy, with in-process options in the Advanced text;
  - server streaming in the browser (step 6), two-way streaming only between services (step 7);
  - the Connect protocol mentioned in step 8, not its own step;
  - scenarios "No proxy in between" and "A field number reused";
  - a `protobuf` code-block label (a label only).
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with
  an everyday example. **Advanced** gives the technical detail with a worked example.
- It uses the same Orders example as REST APIs and OpenAPI Specification, so the three can be
  compared, and links to HTTP Protocol (HTTP/2, trailers), Server-Sent Events and WebSockets
  (streaming in the browser), Request Cancellation (deadlines) and API Versioning (breaking
  changes).
- **Fact check, done before writing (2026-12-04)** against:
  - grpc/grpc `doc/PROTOCOL-WEB.md` (the gRPC-Web protocol), `doc/PROTOCOL-HTTP2.md` (gRPC over
    HTTP/2) and `doc/statuscodes.md`;
  - the grpc/grpc-web README (wire format modes and streaming support) and its example Envoy
    configuration (`net/grpc/gateway/examples/echo/envoy.yaml`);
  - Envoy's gRPC-Web filter documentation;
  - protobuf.dev: the proto3 language guide (field numbers, deleting fields, `reserved`) and the
    encoding guide (tags and varints);
  - connectrpc.com: the Connect protocol reference, "Choosing a protocol", "Using clients" and
    "Errors" for `@connectrpc/connect-web` (`createClient`, `for await` streams, error messages
    like `[invalid_argument] …`); connect-es `CallOptions` (`timeoutMs`); protobuf-es
    `proto-int64.ts` (64-bit integers are `bigint`, hence `1042n`);
  - grpc.io: the deadlines guide;
  - MDN: the `Trailer` header.

  Values that aren't from a source are _illustrative_ (Review 1). The bytes shown in messages
  were computed with the encoding rules and checked against the encoding guide's own example.
  What the check changed or sharpened is in Review 9.

- **Changes made while building:**
  - **Camera:** every step frames the whole scene; parts a step doesn't use stay dimmed.
  - **Contract label:** the document is labelled `shop.proto` (Review 2).
  - **Timing:** every step plays in about 4–10 seconds at 1×; step 6 (the stream) is the
    longest.
  - **Trailers as their own packet:** every native gRPC answer is two packets, the message and
    then the trailers, so the status visibly comes last (steps 2, 3, 4, 7 and 8). Through the
    proxy, the browser gets one packet with both in the body.
  - **Step 4:** the preflight is answered by the CORS station alone; the call that follows
    runs CORS, then Translate.
  - **Step 5:** the deadline is shown in order: the Orders service works slowly (warning), the
    web app fails ("DEADLINE_EXCEEDED · 500 ms"), then the Orders service shows "cancelled ·
    deadline passed". The first badge ("HTTP 200 · grpc-status 5") is replaced by the second.
  - **Step 6:** the text-mode badge appears on the Envoy proxy as the stream opens; the browser
    side of each message is shown in base64 (`AAAAAAUIkggQAg==` is the SHIPPED update).
  - **Step 7:** the mobile app's call carries `grpc-timeout: 500m`, so the worked example reads
    "mobile app" instead of "web app" (the scene uses the mobile app). The three shared calls are
    HTTP/2 streams 3, 5 and 7. The Payments answer is shown decoded: `shop.proto` doesn't define
    the `Payment` message's fields.
  - **Step 8:** "typed client · generated" is replaced by "DevTools: binary payload" on the web
    app.
  - **Scenarios:** each scenario step has an everyday example too, like the main path. In "No
    proxy in between", the browser's error is shown as its console message (no CORS headers),
    without claiming what a given gRPC server answers to `OPTIONS`.
  - **Envoy's filter order:** the example configuration lists the gRPC-Web filter before the CORS
    filter; the stations show the order a learner meets them (the preflight first), as approved
    in Review 4.

---

## Learning objectives

After this module, the learner can:

1. Read a `.proto` contract (services, methods, messages, field numbers) and say what code is
   generated from it.
2. Describe a gRPC call on the wire: a `POST` to `/package.Service/Method` over HTTP/2,
   length-prefixed protobuf messages, and the status in trailers.
3. Explain why a browser can't make that call (no access to trailers or HTTP/2 framing) and how
   gRPC-Web and a proxy solve it, including CORS.
4. Handle gRPC errors and deadlines in a web app: HTTP `200` with a `grpc-status`, which codes
   are worth retrying, and what a deadline does on both sides.
5. Know what streaming a browser can and can't do, and when gRPC-Web is a better choice than
   REST or GraphQL.

## The running example

The shop's contract, `shop.proto`:

```protobuf
syntax = "proto3";
package shop.v1;

service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
  rpc WatchOrder(WatchOrderRequest) returns (stream OrderUpdate);
}

service PaymentService {
  rpc GetPayment(GetPaymentRequest) returns (Payment);
}

message GetOrderRequest { int64 order_id = 1; }

message Order {
  int64 id = 1;
  Status status = 2;
  string note = 3;
  int64 total_cents = 4;
}

enum Status {
  STATUS_UNSPECIFIED = 0;
  PAID = 1;
  SHIPPED = 2;
  DELIVERED = 3;
}
```

Order 1042 (`PAID`, note "Ring the bell", 8900 cents) is **23 bytes** in protobuf
(`08 92 08 10 01 1a 0d 52 69 6e 67 …`); the same order as JSON is 68 bytes. The request
(`order_id: 1042`) is 3 bytes: `08 92 08`.

**Illustrative values** (Review 1): order ids 1042, 1043 and 9999, the note and coupon text, the
`500m` and `420m` timeouts, and the number of calls sharing a connection. Playback compresses
time, and badges show the real values.

## The scene

| Part             | Shape    | Label            | Role                                                                   |
| ---------------- | -------- | ---------------- | ---------------------------------------------------------------------- |
| shop.proto       | document | shop.proto       | The contract; code is generated from it                                |
| Shop web app     | client   | Shop web app     | The browser; calls through the proxy with gRPC-Web                     |
| Shop mobile app  | mobile   | Shop mobile app  | A native app; calls the Orders service with gRPC directly              |
| Envoy proxy      | gateway  | Envoy proxy      | Translates gRPC-Web ↔ gRPC and answers CORS; stations: CORS, Translate |
| Orders service   | service  | Orders service   | A gRPC server (HTTP/2)                                                 |
| Payments service | service  | Payments service | A gRPC server the Orders service calls (chapter 3)                     |

**Wires:** solid wires carry calls: Shop web app → Envoy proxy → Orders service; Shop mobile app
→ Orders service; Orders service → Payments service. **Dashed wires** run from `shop.proto` to
the Shop web app, the Orders service and the Payments service ("code generated from the
contract"); they're always drawn and pulse when a step uses them. There's no dashed wire to the
mobile app: every route for it crossed the web app's calls. The text says its client is
generated too (Review 3). A hidden wire from the Shop web app straight to the Orders service is
used only in "No proxy in between".

**Layout** (look-dev screenshots: `.playwright-mcp/grpc/look-dark-end.png`,
`look-light-end.png`): the contract at the back in the middle; the web app on the left with the
Envoy proxy to its right; the mobile app in front on the left; the Orders service in the middle
and the Payments service to its right. The contract's wire to the web app runs along the back
row and down, clear of the Envoy proxy's label; the hidden "no proxy" wire passes in front of the
Envoy proxy. No labels overlap in either theme.

**No engine change:** packets, signals, stations, statuses, badges, and the lasting connection
state from WebSockets (`link(…, "open")`) for the open stream in step 6 and the shared
connection in step 7.

---

## Chapter 1: gRPC and its contract

### Step 1. A contract in a `.proto` file

**Scene:** `shop.proto` lights up ("2 services · 3 methods"). Pulses run along the dashed wires
to the Shop web app ("client generated"), the Orders service ("server code generated") and the
Payments service.

#### Beginner

> Everyone in the shop fills in the same form, and every box on it has a number: box 1 is the
> order number, box 2 the status, box 3 the note. A computer reads the form and writes the code
> for the app and for the kitchen, so both sides always agree.

> **Like in real life:** a numbered form at the post office: the clerk knows box 3 is the
> address, whatever language you wrote it in.

#### Advanced

> - **A service** lists methods (`rpc GetOrder(GetOrderRequest) returns (Order)`); **messages**
>   list fields, each with a type and a **field number**. A method can return a `stream` of
>   messages.
> - **Code generation:** `protoc` (or Buf) with a plugin per language writes message classes,
>   client stubs and server interfaces: TypeScript for the web app, Swift or Kotlin for the
>   mobile app, Go or Java for the services. One contract, many languages.
> - **Numbers, not names, go over the wire:** renaming a field is safe; changing or reusing its
>   number is not (scenario "A field number reused"). Numbers 1–15 take one byte to encode, so
>   use them for the most common fields.

> **Example:**
>
> ```protobuf
> service OrderService {
>   rpc GetOrder(GetOrderRequest) returns (Order);
>   rpc WatchOrder(WatchOrderRequest) returns (stream OrderUpdate);
> }
> message Order { int64 id = 1; Status status = 2; string note = 3; int64 total_cents = 4; }
> ```

**Terms:** Protocol Buffers · Field number · Code generation

### Step 2. gRPC on the wire

**Scene:** the Shop mobile app calls `GetOrder` on the Orders service directly. The request is a
5-byte prefix and 3 bytes of protobuf. The answer is 23 bytes ("23 bytes · as JSON 68"), and the
status comes last, in trailers ("grpc-status 0 · in trailers").

#### Beginner

> Instead of writing “order number: one thousand and forty-two”, the app writes “box 1: 1042” in
> a tiny code. It's quick to send and quick to read. At the very end, the kitchen adds a little
> note: “all done, it went fine”.

> **Like in real life:** a shorthand note between two people who both know the form, with
> “OK” written at the bottom.

#### Advanced

> - **The call is HTTP/2:** `POST /shop.v1.OrderService/GetOrder` with
>   `content-type: application/grpc+proto`, `te: trailers` and, optionally, `grpc-timeout`.
> - **Each message is length-prefixed:** 1 byte "compressed?" flag, 4 bytes big-endian length,
>   then the protobuf bytes. Protobuf writes each field as a tag (`field_number << 3 | type`) and
>   a value: `08 92 08` is field 1 = 1042.
> - **The status comes in trailers:** HTTP status is `200`, then the message, then trailers with
>   `grpc-status` (0 = OK) and `grpc-message`. An immediate error can be "trailers-only".

> **Example:**
>
> ```text
> POST /shop.v1.OrderService/GetOrder        (HTTP/2)
> content-type: application/grpc+proto
> te: trailers
> grpc-timeout: 500m
>
> 00 | 00 00 00 03 | 08 92 08          ← not compressed · 3 bytes · order_id = 1042
>
> :status 200   content-type: application/grpc+proto
> 00 | 00 00 00 17 | 08 92 08 10 01 1a 0d …   ← 23 bytes · Order 1042
> grpc-status: 0                       ← trailers
> ```

**Terms:** Length-prefixed message · Trailers · grpc-status

---

## Chapter 2: gRPC-Web in the browser

### Step 3. Through a proxy

**Scene:** the Shop web app calls `GetOrder` through the Envoy proxy. At **Translate** the proxy
turns gRPC-Web into gRPC and calls the Orders service; on the way back it packs the trailers
into the end of the response body ("trailers → last body frame"). The web app reads the status
from the body ("grpc-status 0 · from the body").

#### Beginner

> The browser can't read the little “all done” note that comes at the very end. So a helper
> stands in the middle: it passes the question on, and when the answer comes back, it copies the
> note into the answer itself, where the browser can read it.

> **Like in real life:** an interpreter who repeats your question to the chef, then reads the
> chef's reply back to you, including the bit the chef only mumbled at the end.

#### Advanced

> - **Why:** browsers don't expose HTTP/2 framing to JavaScript, and "developers cannot access
>   HTTP trailers via the Fetch API or XHR" (MDN). gRPC's status lives in trailers.
> - **The gRPC-Web protocol** keeps gRPC's framing but works over any HTTP version:
>   `content-type: application/grpc-web+proto`, `X-User-Agent` instead of `User-Agent`, and
>   trailers sent as a last message whose first byte is `0x80`. A text mode
>   (`application/grpc-web-text`) base64-encodes the body.
> - **Who translates:** Envoy's gRPC-Web filter is the usual proxy. Some servers answer
>   gRPC-Web themselves: ASP.NET Core (a middleware), Connect for Node and connect-go.

> **Example:**
>
> ```text
> POST /shop.v1.OrderService/GetOrder HTTP/1.1
> content-type: application/grpc-web+proto
> x-grpc-web: 1
>
> HTTP/1.1 200 OK
> content-type: application/grpc-web+proto
>
> 00 | 00 00 00 17 | 08 92 08 10 01 …       ← the Order, 23 bytes
> 80 | 00 00 00 1e | grpc-status:0␍␊grpc-message:␍␊   ← trailers, in the body
> ```

**Terms:** gRPC-Web · Proxy · Trailers frame

### Step 4. CORS and headers

**Scene:** the web app is served from `shop.example`, the API from `api.shop.example`. Before
the first call, the browser sends a preflight `OPTIONS`; the proxy's **CORS** station answers
it ("preflight · x-grpc-web allowed"). Then the call goes through **Translate** as before, and
the web app can read `grpc-status` ("grpc-status exposed").

#### Beginner

> Before the browser talks to another address, it asks: “May I send you this kind of
> question?” The helper says yes, and also says which parts of the answer the app is allowed to
> read.

> **Like in real life:** asking at the door whether you can come in with your bag, before you
> walk in.

#### Advanced

> - **A preflight is unavoidable:** the content type `application/grpc-web+proto` and the
>   headers `x-grpc-web`, `x-user-agent` and `grpc-timeout` aren't "simple", so every
>   cross-origin call needs an `OPTIONS` check first (cached for `Access-Control-Max-Age`).
> - **Allow and expose:** the proxy must allow those request headers and **expose**
>   `grpc-status` and `grpc-message`; otherwise JavaScript can't read them when they arrive as
>   headers (a trailers-only error).
> - **Same origin avoids it:** serving the API under the same origin (`shop.example/api`) skips
>   preflights altogether.

> **Example:**
>
> ```text
> # Envoy (from the grpc-web example configuration)
> cors:
>   allow_methods: GET, PUT, DELETE, POST, OPTIONS
>   allow_headers: content-type, x-grpc-web, x-user-agent, grpc-timeout, …
>   expose_headers: grpc-status, grpc-message
>   max_age: "1728000"
> ```

**Terms:** CORS preflight · Exposed headers

### Step 5. Errors and deadlines

**Scene:** first the web app asks for order 9999: the Orders service answers `NOT_FOUND`, but
the HTTP status is still `200` ("HTTP 200 · grpc-status 5"). Then it asks for order 1042 with a
500 ms deadline; the Orders service is slow (warning), the client gives up ("DEADLINE_EXCEEDED ·
500 ms") and the server cancels its work ("cancelled · deadline passed").

#### Beginner

> Sometimes the answer is “sorry, no such order”, and that's still a proper answer, so the
> envelope looks normal; you have to read the note inside. And if you only want to wait half a
> second, you say so: when time's up, you stop waiting, and the kitchen stops cooking.

> **Like in real life:** telling the waiter “if it's not ready in ten minutes, cancel it”, so
> nobody keeps cooking a meal you've already given up on.

#### Advanced

> - **Read `grpc-status`, not the HTTP status:** errors arrive with HTTP `200` and a code: 3
>   `INVALID_ARGUMENT`, 4 `DEADLINE_EXCEEDED`, 5 `NOT_FOUND`, 14 `UNAVAILABLE`, 16
>   `UNAUTHENTICATED`, and so on. Generated clients turn them into errors for you.
> - **Deadlines:** gRPC sets none by default, so a call can wait forever; always set one
>   (`grpc-timeout: 500m`). When it passes, the client fails with `DEADLINE_EXCEEDED` and the
>   server cancels the call; long work should check for cancellation and stop.
> - **Retries:** there's no fixed list of retryable codes. `UNAVAILABLE` is usually temporary
>   (retry with backoff, as in Retry and Exponential Backoff); `DEADLINE_EXCEEDED` on a write may
>   mean it actually happened, so retry only idempotent calls.

> **Example:**
>
> ```text
> const order = await client.getOrder({ orderId: 9999n }, { timeoutMs: 500 });
> // ✗ ConnectError: [not_found] order 9999 not found
>
> HTTP/1.1 200 OK
> grpc-status: 5
> grpc-message: order 9999 not found      ← trailers-only: no message, just the status
> ```

**Terms:** Status code · Deadline

### Step 6. Server streaming

**Scene:** the web app calls `WatchOrder(1042)`. The connection through the proxy stays open
(lit), and the Orders service sends updates one by one: `SHIPPED`, then `DELIVERED` ("2
updates · one response"). Then the trailers close the stream. The proxy shows the text mode
("grpc-web-text · base64").

#### Beginner

> Instead of asking “is it here yet?” again and again, the app asks once: “tell me whenever my
> order moves”. The kitchen keeps the line open and sends a little message each time, until the
> order arrives.

> **Like in real life:** a parcel tracking text message, instead of phoning the courier every
> hour.

#### Advanced

> - **`returns (stream OrderUpdate)`:** one request, many messages in one response, each
>   length-prefixed; the trailers end it. Cancelling the call closes the stream.
> - **What the browser can't do:** client streaming and two-way streaming aren't supported by
>   gRPC-Web clients. Use WebSockets for two-way messages in the browser, or separate calls.
> - **Client modes matter:** the official `grpc-web` client streams only in `grpcwebtext` mode
>   (base64 bodies); its binary mode is unary only. Compare Server-Sent Events, which also
>   streams one way over HTTP.

> **Example:**
>
> ```text
> const stream = client.watchOrder({ orderId: 1042n });
> for await (const update of stream) render(update.status);   // SHIPPED, DELIVERED
>
> 00 | 00 00 00 05 | 08 92 08 10 02     ← order 1042 · SHIPPED
> 00 | 00 00 00 05 | 08 92 08 10 03     ← order 1042 · DELIVERED
> 80 | … grpc-status:0                   ← end of stream
> ```

**Terms:** Server streaming

---

## Chapter 3: In practice

### Step 7. Inside the backend

**Scene:** the Orders service and the Payments service keep one HTTP/2 connection open (lit). The
mobile app asks for order 1042; the Orders service calls `GetPayment`, passing on the time left
("deadline passed on · 420 ms left"). Then three calls share the same connection at once ("3
calls · 1 connection").

#### Beginner

> Inside the shop, the helpers all speak the quick code to each other: no interpreter needed.
> They keep one phone line open between them and can ask several questions at once.

> **Like in real life:** two colleagues on a call who don't hang up between questions.

#### Advanced

> - **Translate once, at the edge:** only browser calls need gRPC-Web. Behind the proxy,
>   services speak native gRPC, including client and two-way streaming.
> - **Deadline propagation:** a service that calls another passes on the time left, converted
>   to a timeout so clock differences don't matter. Java and Go do it automatically; C++ needs
>   it switched on.
> - **One connection, many calls:** HTTP/2 multiplexes calls as streams. Because connections
>   live long, a connection-level (L4) load balancer can pin all of a client's calls to one
>   server; gRPC usually needs request-level (L7) balancing.

> **Example:**
>
> ```text
> mobile app ──grpc-timeout: 500m──► Orders ──grpc-timeout: 420m──► Payments
>                                   (80 ms already spent)
> ```

**Terms:** Deadline propagation · Multiplexing

### Step 8. The front end's side

**Scene:** a pulse runs from `shop.proto` to the Shop web app ("typed client · generated"). The
app calls `GetOrder` through the proxy, and the network panel shows only bytes ("DevTools:
binary payload").

#### Beginner

> The app gets ready-made, checked ways to ask every question, straight from the form. The only
> catch: the answers are in the tiny code, so a person peeking at them sees gibberish, unless
> they use a special reader.

> **Like in real life:** a sealed envelope: perfect for the post, but you need to open it to
> read it.

#### Advanced

> - **Generated, typed clients** (protoc-gen-grpc-web, or protobuf-es with Connect) give every
>   method and field a type; a changed contract fails the build, as with OpenAPI.
> - **Debugging:** binary payloads are unreadable in the network panel. Use a gRPC-Web DevTools
>   extension, the text mode, or the Connect protocol's JSON (`@connectrpc/connect-web` speaks
>   Connect and gRPC-Web; Connect recommends JSON in browsers).
> - **When to choose it:** gRPC-Web fits when the backend is already gRPC and you want one
>   contract for every client. REST or GraphQL fit public APIs, HTTP caching and tools that
>   expect JSON. The Connect protocol sits in between: the same `.proto`, plain JSON over
>   HTTP/1.1, real HTTP status codes and `GET` for calls without side effects.

> **Example:**
>
> ```text
> import { createGrpcWebTransport } from "@connectrpc/connect-web";
> const transport = createGrpcWebTransport({ baseUrl: "https://api.shop.example" });
> const client = createClient(OrderService, transport);
> const order = await client.getOrder({ orderId: 1042n });   // typed: order.status, order.note
> ```

**Terms:** Typed client · Connect protocol

---

## Scenarios

### No proxy in between (branches from step 3)

This scenario has one step.

1. **Straight to the gRPC server.**
   - _Scene:_ the web app calls the Orders service directly. The browser first sends a
     preflight `OPTIONS`; the gRPC server doesn't answer it with CORS headers, so the browser
     blocks the call (error tone, "blocked by CORS · never sent"). The Orders service shows why
     it would refuse anyway ("415 · not application/grpc").
   - _Beginner:_ The browser walks straight up to the kitchen. The kitchen only understands
     its own quick code, doesn't answer the “may I?” question, and the browser gives up.
   - _Advanced:_ Without a proxy, nothing answers the preflight. Even on the same origin, a gRPC
     server SHOULD answer a content type that doesn't begin with `application/grpc` with `415`
     (gRPC over HTTP/2), and the browser couldn't read the trailers anyway. Fix: a proxy, or a
     server that speaks gRPC-Web itself.

### A field number reused (branches from step 1)

This scenario has two steps.

1. **The note's number gets a new job.**
   - _Scene:_ the team deletes `note` (field 3) and adds `string coupon_code = 3`
     ("field 3 = coupon_code"). The Orders service, built from the new contract, sends order 1043
     with coupon `SAVE10`. The mobile app, still on the old version in people's phones, decodes
     field 3 as the note and shows it to the courier (error tone, "note: SAVE10"). Nothing
     fails.
   - _Beginner:_ The shop reused box 3 of the form for a discount code. Old forms still say
     box 3 is “note”, so the courier reads the discount code as a delivery note.
   - _Advanced:_ The wire format only carries numbers and types; both fields are strings, so the
     old app decodes the coupon silently as a note. The proto3 guide lists the risks: data
     corruption and leaked personal data. Mobile apps make it worse: old versions stay installed
     for months.
2. **Reserved instead.**
   - _Scene:_ the same change done safely: `reserved 3; reserved "note";` and
     `string coupon_code = 5;` ("reserved 3 · coupon is 5"). The old app sees an unknown field
     5, skips it, and shows no note ("note: empty").
   - _Beginner:_ This time the shop crosses out box 3 for good and puts the discount code in a
     new box. Old forms just don't know the new box, and nothing gets mixed up.
   - _Advanced:_ Deleting a field means reserving its number (and name, for JSON). Unknown
     fields are skipped by old readers, which is what makes adding fields safe. A breaking-change
     check in CI (`buf breaking`) catches reuse before it ships, as `oasdiff` does for OpenAPI.

---

## Components

### shop.proto (document)

- **Purpose:**
  - _Beginner:_ the numbered form everyone fills in the same way.
  - _Advanced:_ the contract: services, methods, messages and field numbers. Code for every
    client and server is generated from it.
- **Technologies:** Protocol Buffers (proto3), `protoc`, Buf.

### Shop web app (client)

- **Purpose:**
  - _Beginner:_ the shop's website.
  - _Advanced:_ calls the services with a generated gRPC-Web client, through a proxy.
- **Technologies:** grpc-web, `@connectrpc/connect-web`, protobuf-es.

### Shop mobile app (mobile)

- **Purpose:**
  - _Beginner:_ the shop's phone app.
  - _Advanced:_ a native app that speaks gRPC directly over HTTP/2; its client is generated from
    the same contract. Old versions stay installed for a long time.
- **Technologies:** grpc-swift, grpc-kotlin.

### Envoy proxy (gateway)

- **Purpose:**
  - _Beginner:_ the interpreter between the browser and the kitchen.
  - _Advanced:_ answers CORS preflights and translates gRPC-Web ↔ gRPC (trailers into the body,
    text mode).
- **Stations:** CORS · Translate.
- **Technologies:** Envoy (gRPC-Web filter); or in-process: ASP.NET Core, Connect for Node,
  connect-go.

### Orders service (service)

- **Purpose:**
  - _Beginner:_ the kitchen that knows every order.
  - _Advanced:_ a gRPC server: `GetOrder` (unary) and `WatchOrder` (server streaming); honours
    deadlines and passes them on.
- **Technologies:** grpc-go, grpc-java, grpc-dotnet, connect-go.

### Payments service (service)

- **Purpose:**
  - _Beginner:_ the cashier the kitchen asks about payments.
  - _Advanced:_ a gRPC server the Orders service calls over a long-lived HTTP/2 connection.
- **Technologies:** grpc-go, grpc-java.

## Glossary (all terms used above)

Code generation · Connect protocol · CORS preflight · Deadline · Deadline propagation ·
Exposed headers · Field number · gRPC-Web · grpc-status · Length-prefixed message ·
Multiplexing · Protocol Buffers · Proxy · Server streaming · Status code · Trailers ·
Trailers frame · Typed client

## Review

1. **Illustrative values:** order ids 1042, 1043 and 9999, the note "Ring the bell", the coupon
   `SAVE10`, the `500m` and `420m` timeouts and "3 calls · 1 connection". The bytes are real
   (computed from the contract). Time is compressed on screen. _Recommended._

2. **The contract is `shop.proto`, not `orders.proto`** as in the plan: the dashed wire to the
   Payments service only makes sense if the file holds both services. One file keeps the scene
   simple; real projects often split it per service. _Recommended._

3. **No dashed wire to the mobile app** (see The scene). The mobile app's client is generated
   too, and step 1's text and the mobile app's part say so. _Recommended._

4. **The Envoy proxy as a `gateway` with two stations (CORS, Translate).** CORS comes before
   translation in each call; in Envoy's example configuration they're two filters.
   _Recommended._

5. **Step 4 shows the preflight as its own round trip** (`OPTIONS`, then the call). Browsers
   cache preflights, so it happens once per `Max-Age`, which the Advanced text says.
   _Recommended._

6. **Step 5 shows the deadline from the client's side and the server's side** (the client
   fails with `DEADLINE_EXCEEDED`, the server shows "cancelled"). Who notices first depends on
   the client and proxy; both happen. _Recommended._

7. **Code examples in TypeScript use `@connectrpc/connect-web`** (steps 5, 6, 8), whose API is
   promise- and iterator-based and easy to read. Step 8 also names the official `grpc-web`
   client. Code blocks in `.proto` use the new `protobuf` label. _Recommended._

8. **Not covered:** gRPC load balancing and service meshes in detail (one line in step 7),
   compression, authentication metadata (Security category), gRPC-Gateway and JSON
   transcoding, and WebTransport. _Recommended._

9. **What the fact check changed or sharpened:**
   - **Server streaming depends on the client's mode:** the official `grpc-web` client streams
     only in `grpcwebtext` mode; its binary mode is unary only (step 6).
   - **No fixed list of retryable codes** (gRPC status codes doc): the text says `UNAVAILABLE`
     is usually temporary and that `DEADLINE_EXCEEDED` on a write may mean it happened.
   - **`415`** is what a gRPC server SHOULD answer for a content type that isn't
     `application/grpc` (scenario "No proxy in between").
   - **In-process gRPC-Web:** ASP.NET Core (middleware), Connect for Node and connect-go, from
     Connect's "Choosing a protocol" page.
   - **Deadline propagation** converts the deadline to a timeout with the elapsed time taken
     off; automatic in Java and Go, opt-in in C++.
   - **Field number reuse** is silent when the types match: the proto3 guide lists data
     corruption and leaked personal data as consequences.
