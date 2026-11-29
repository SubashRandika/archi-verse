import { code, list, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * WebSockets module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/websockets.md (approved 2026-11-29).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Why stay connected -------------------------------------------------------
  polling: step(
    "Asking again and again",
    "The Shopper’s chat asks the Chat server “anything new?” again and again. Almost every answer is empty (“empty answers × 5”). The agent’s message only shows up at the next poll (“polls × 6 · new × 1”).",
    {
      body: [
        p(
          "You keep asking your mum “is dinner ready? is dinner ready?” every two minutes. Most of the time the answer is “not yet”, and when dinner is ready, you only find out the next time you ask.",
        ),
      ],
      example: [
        p("Checking the letterbox every five minutes instead of waiting for the doorbell."),
      ],
    },
    {
      body: [
        p(
          "Polling sends a full HTTP request on a timer and gets mostly empty answers. Every interval, for every open chat, it costs a request: headers, authentication, a database check.",
        ),
        p(
          "A new message waits up to one interval before anyone sees it. A shorter interval cuts the wait but multiplies the load.",
        ),
      ],
      example: [code("text", "Illustrative numbers", exampleCode.polling)],
    },
  ),

  "server-speaks-first": step(
    "The server speaks first",
    "First long polling: the Shopper’s request waits at the server until the agent writes. Then Server-Sent Events: one connection stays open and the server pushes messages down it, but the Shopper’s reply still goes up as a separate request (“one way · replies by POST”).",
    {
      body: [
        p(
          "Now you ask once, and mum says “I’ll tell you when it’s ready”. You don’t have to keep asking. But you can’t tell her anything back on that same call.",
        ),
      ],
      example: [p("A radio: it talks to you all day, but you can’t talk back through it.")],
    },
    {
      body: [
        list(
          [
            "Long polling",
            "the server holds each request until there is news (or a timeout), then the client asks again straight away. It works everywhere, but it’s still one request per message.",
          ],
          [
            "Server-Sent Events",
            "one HTTP response stays open and streams events as text/event-stream. The browser’s EventSource reconnects by itself, waits the retry time the server set, and sends the last event id in a Last-Event-ID header so the server can resume.",
          ],
        ),
        p(
          "MDN calls SSE a one-way connection: the client can’t send events on it. Without HTTP/2, browsers allow only 6 such connections per domain, across all tabs. SSE is its own concept; a chat needs both directions, and that’s what WebSockets add.",
        ),
      ],
      example: [code("text", "An event stream", exampleCode.sse)],
    },
  ),

  // ----- Chapter 2: WebSockets ----------------------------------------------------------------
  handshake: step(
    "The handshake",
    "The Shopper sends an HTTP GET with Upgrade: websocket. The Chat server answers 101 Switching Protocols, and the wire becomes an open connection (“connected”).",
    {
      body: [
        p(
          "You ring your friend and ask “can we keep talking on this line?”. They say “yes!”, and from now on the line stays open: either of you can talk whenever you like.",
        ),
      ],
      example: [p("A phone call instead of sending letters.")],
    },
    {
      body: [
        p(
          "A WebSocket starts as an ordinary HTTP/1.1 request, so it goes through the same ports, proxies and TLS as the rest of the site. The client asks to upgrade with a random Sec-WebSocket-Key; the server answers 101 Switching Protocols with Sec-WebSocket-Accept, a hash of that key and a fixed GUID, to prove it understood.",
        ),
        p(
          'After that, the TCP connection carries WebSocket frames instead of HTTP. In the browser: new WebSocket("wss://chat.shop.example/chat"). The constructor takes only a URL and, optionally, subprotocols.',
        ),
      ],
      example: [code("http", "The example handshake from RFC 6455", exampleCode.handshake)],
    },
  ),

  "both-ways": step(
    "Messages both ways",
    "Both the Shopper and the agent are connected (two open wires). The Shopper’s message goes to the Chat server and straight on to the agent; the reply comes back the same way, with no new requests (“frames × 4”).",
    {
      body: [
        p(
          "Now you and your friend just talk. You say something, they hear it straight away, and they answer straight away. Nobody has to ring again.",
        ),
      ],
      example: [p("Walkie-talkies that both work at the same time.")],
    },
    {
      body: [
        p(
          "Over an open WebSocket, either side sends whenever it likes (full duplex). Each message travels in frames with a 2 to 14 byte header instead of a full set of HTTP headers, and frames from the browser are masked, as RFC 6455 requires.",
        ),
        p(
          "The browser API is small: send(), close(), and the open, message, error and close events. What a message means is up to the app; most chats send small JSON objects with a type, so one connection can carry messages, “typing…” and read receipts.",
        ),
      ],
      example: [code("text", "Four frames, no new requests", exampleCode.bothWays)],
    },
  ),

  "keep-alive": step(
    "Keeping it alive",
    "Nobody types for a while. Every 30 seconds the Chat server sends a ping and each browser answers with a pong (“ping · every 30 s”), so the proxy in between sees traffic and keeps the connections open.",
    {
      body: [
        p(
          "If nobody says anything on the phone for a long time, the phone company might think the call is over and hang up. So every now and then you say “still there?” and your friend says “yes!”.",
        ),
      ],
      example: [
        p("A lifeguard who blows the whistle every few minutes to check everyone is fine."),
      ],
    },
    {
      body: [
        p(
          "Proxies and load balancers close connections that look idle. NGINX closes a proxied WebSocket by default if the server sends nothing for 60 seconds (proxy_read_timeout), and its docs suggest periodic pings to reset the timer.",
        ),
        p(
          "RFC 6455 defines Ping and Pong control frames: a ping can serve as a keepalive or to check that the other side is still responsive. Browsers answer pings by themselves, but the WebSocket interface has only send() and close(), so a page can’t send a ping. Apps that need the page to notice a dead connection send their own heartbeat message and expect an answer within a few seconds.",
        ),
      ],
      example: [code("text", "Pings and an app heartbeat", exampleCode.heartbeat)],
    },
  ),

  // ----- Chapter 3: In practice ---------------------------------------------------------------
  reconnecting: step(
    "Reconnecting",
    "The Chat server restarts for a deploy and closes the connections with code 1001, “going away” (the wires break). The Shopper waits (“reconnecting in 1 s”), handshakes again and asks for what it missed (“caught up · 2 missed”).",
    {
      body: [
        p(
          "The phone call drops. You wait a moment, ring back, and ask “what did I miss?”. If the line is busy, you wait a bit longer before trying again.",
        ),
      ],
      example: [
        p("After a tunnel, the radio finds the station again and you ask what you missed."),
      ],
    },
    {
      body: [
        p(
          "Connections end: deploys, network changes, laptops going to sleep. The close event’s code says how: 1000 is a normal closure, 1001 means the other side is going away, and 1006 means the connection closed abnormally, without a Close frame (it is never sent on the wire).",
        ),
        p(
          "A good client reconnects with exponential backoff and jitter (see Retry and Exponential Backoff), so a restarted server isn’t hit by every client at once. Then it re-subscribes and asks for the messages after the last id it saw: WebSocket itself resends nothing (SSE’s Last-Event-ID does this by design).",
        ),
      ],
      example: [code("text", "Close, wait, reconnect, resume", exampleCode.reconnect)],
    },
  ),

  "many-servers": step(
    "Many servers",
    "There are two copies now: the Shopper is on the Chat server, the agent on the copy. The Shopper’s message goes to the Chat server, which publishes it to the Message bus; the copy receives it and pushes it to the agent. The reply takes the same path back.",
    {
      body: [
        p(
          "Now there are two telephone exchanges. You’re on one and your friend is on the other. The two exchanges share a noticeboard: what you say goes on the board, and the other exchange reads it out to your friend.",
        ),
      ],
      example: [p("Two school buildings sharing one loudspeaker system.")],
    },
    {
      body: [
        p(
          "A WebSocket stays on the server it connected to for its whole life, so the load balancer only chooses at the handshake. With several copies, the two people in a chat are usually on different servers.",
        ),
        p(
          "Each copy subscribes to the channels of the chats its users are in and publishes every message it receives, so the bus fans the message out to whichever copy holds the other person.",
        ),
        p(
          "Redis pub/sub is fire-and-forget: a copy that isn’t listening misses the message. When messages must not be lost, use something durable (Redis Streams, Kafka) or rely on the resume step.",
        ),
      ],
      example: [code("text", "Through the bus", exampleCode.fanOut)],
    },
  ),

  "front-end": step(
    "The front end’s side",
    "The page has three parts that need live data (the chat, the order status and “typing…”). They share one open connection and each subscribes to its own topic (“1 connection · 3 subscriptions”).",
    {
      body: [
        p(
          "Your whole family shares one phone line instead of each person having their own. Everyone listens for the calls meant for them.",
        ),
      ],
      example: [p("One letterbox for the whole house, each letter addressed to someone.")],
    },
    {
      body: [
        list(
          [
            "One connection per app",
            "a small client module opens it; components subscribe to topics and unsubscribe when they unmount. Many sockets per page cost connections on every server.",
          ],
          [
            "Authentication",
            "the browser can’t add headers to the handshake. Use the site’s cookie, or a short-lived ticket fetched over HTTP and put in the URL (long-lived tokens in URLs end up in logs), and have the server check the Origin header.",
          ],
          [
            "Sending",
            "bufferedAmount says how many bytes send() has queued but not yet sent; check it before sending large things. The WebSocket interface has no backpressure, so a flood of messages can fill memory; MDN points to WebTransport for that.",
          ],
          [
            "The UI",
            "show the connection state (“reconnecting…”), keep unsent messages, and re-send them with a client id after reconnecting so the server can ignore duplicates (see Idempotency).",
          ],
        ),
      ],
      example: [code("text", "One shared connection", exampleCode.frontEnd)],
    },
  ),

  // ----- Scenario: the Wi-Fi drops -------------------------------------------------------------
  "silent-drop": step(
    "A silent drop",
    "The Shopper’s Wi-Fi changes networks. No Close frame arrives, so the page still thinks it’s connected. Its heartbeat and its next message are lost on the way; with no answer, the page gives up (“no pong · offline”) and the wire breaks.",
    {
      body: [
        p(
          "The phone line went quiet, but nobody hung up. You say “still there?” and hear nothing, so after a while you know the call has dropped.",
        ),
      ],
      example: [p("Talking for a minute before noticing the call dropped in a lift.")],
    },
    {
      body: [
        p(
          "TCP can’t tell a quiet connection from a dead one until it tries to send and times out, which can take minutes. An app heartbeat with a short deadline finds out in seconds; the close event then reports 1006.",
        ),
        p("Messages sent in the meantime sit in bufferedAmount and are lost."),
      ],
      example: [code("text", "The heartbeat deadline", exampleCode.silentDrop)],
    },
  ),

  "back-online": step(
    "Back online",
    "The Shopper reconnects after a backoff (“reconnecting in 2 s”), the wire opens again, it resumes after the last message it saw and re-sends the stuck message (“caught up · 2 missed · 1 re-sent”).",
    {
      body: [p("You ring back, ask what you missed, and say again the thing nobody heard.")],
      example: [p("Re-sending a text that said “not delivered”.")],
    },
    {
      body: [
        p(
          "Resume from the last id, then re-send unconfirmed messages with their client ids, so a message that did arrive before the drop isn’t stored twice.",
        ),
      ],
      example: [code("text", "Resume, then re-send", exampleCode.backOnline)],
    },
  ),

  // ----- Scenario: without a message bus -------------------------------------------------------
  "stops-at-one-server": step(
    "The message stops at one server",
    "There’s no Message bus. The Shopper’s message reaches the Chat server, which only knows its own connections (“agent not connected here”). The agent, on the copy, never sees it (“waiting…”).",
    {
      body: [
        p(
          "The two telephone exchanges don’t share a noticeboard any more, so what you say on one never reaches your friend on the other.",
        ),
      ],
      example: [p("Leaving a note in the wrong building.")],
    },
    {
      body: [
        p(
          "With one server everything works, which is why this bug often appears only when a second copy is added. Sticky sessions don’t fix it: they keep each user on one server, not both people in a chat on the same one.",
        ),
      ],
      example: [code("text", "Two servers, no bus", exampleCode.noBus)],
    },
  ),
};
