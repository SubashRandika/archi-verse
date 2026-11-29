import type { ComponentDoc, LocaleText } from "../../types";
import { enSteps } from "./en-steps";

/** WebSockets module, English. SERVER ONLY. */

const chatServer = (copy: boolean): ComponentDoc => ({
  name: copy ? "Chat server copy" : "Chat server",
  kind: "Backend service",
  beginner: {
    summary: copy
      ? "A second telephone exchange, doing the same job for other people."
      : "The telephone exchange that connects the calls.",
    analogy: "Like a switchboard operator who passes on what each person says.",
    jobs: ["Keeps everyone's line open", "Passes each message to the right person"],
  },
  advanced: {
    summary: copy
      ? "The same code behind the load balancer. It holds other users' connections, so it hears about their chats through the Message bus."
      : "Accepts the upgrade, holds the open connections, pings them, and publishes and receives messages through the Message bus.",
    howItWorks:
      "Each open WebSocket is a long-lived TCP connection held in memory. Incoming messages are stored and published to the chat's channel; messages from the channel are pushed to the connections that subscribed to it.",
    responsibilities: [
      "Answer the upgrade with 101 Switching Protocols",
      "Ping idle connections",
      "Fan messages out to the right connections",
      "Close cleanly (1001) when restarting",
    ],
    inputs: ["Upgrade requests", "Frames from browsers", "Messages from the bus"],
    outputs: ["Frames to browsers", "PUBLISH to the bus"],
    technologies: [
      "Node.js ws",
      "Socket.IO",
      "Go gorilla/websocket",
      "A managed WebSocket service",
    ],
    examples: ["connections × 2", "ping · every 30 s"],
    advantages: ["Messages arrive at once, in both directions", "Tiny overhead per message"],
    limitations: [
      "Every open connection costs memory on one server",
      "Needs a bus to reach users on other copies",
    ],
  },
  talksTo: copy ? ["Support agent", "Message bus"] : ["Shopper", "Support agent", "Message bus"],
});

export const en: LocaleText = {
  chapters: {
    "why-connected": "Why stay connected",
    websockets: "WebSockets",
    "in-practice": "In practice",
  },
  scenarios: {
    "wifi-drops": {
      title: "The Wi-Fi drops",
      summary:
        "No close frame arrives, so only a heartbeat notices the connection is dead. Then the page reconnects, catches up and re-sends what was stuck.",
    },
    "no-bus": {
      title: "Without a message bus",
      summary:
        "The shopper and the agent are on different copies. With no bus between them, the message stops at one server.",
    },
  },
  steps: enSteps,
  messages: {
    poll: "The Shopper asks: anything new?",
    "poll-empty": "Nothing new",
    "poll-news": "The agent's message",
    "agent-says": "The agent writes a message",
    "long-poll": "The Shopper asks, and the request waits for news",
    "sse-open": "The Shopper opens an event stream",
    "agent-says-2": "The agent writes again",
    "sse-event": "The server pushes an event down the stream",
    "post-message": "The Shopper's reply goes up as a separate request",
    upgrade: "The Shopper asks to switch to a WebSocket",
    switching: "101: the connection is now a WebSocket",
    "shopper-says": "The Shopper's message",
    "push-to-agent": "The server pushes it to the agent",
    "agent-replies": "The agent's reply",
    "push-to-shopper": "The server pushes the reply to the Shopper",
    ping: "Ping: still there?",
    pong: "Pong: yes",
    "close-1001": "Close 1001: going away",
    resume: "Resume after the last message seen",
    missed: "The two missed messages",
    "shopper-says-3": "The Shopper's message reaches server A",
    publish: "Server A publishes it on the chat's channel",
    deliver: "The bus delivers it to server B",
    "push-to-agent-3": "Server B pushes it to the agent",
    "agent-replies-3": "The agent's reply reaches server B",
    "publish-reply": "Server B publishes the reply",
    "deliver-reply": "The bus delivers it to server A",
    "push-to-shopper-3": "Server A pushes it to the Shopper",
    "subscribe-chat": "Subscribe: the chat",
    "subscribe-order": "Subscribe: the order's status",
    "subscribe-typing": "Subscribe: “typing…”",
    "push-typing": "The agent is typing",
    "push-order": "The order is out for delivery",
    "app-ping": "The page's heartbeat (lost)",
    "stuck-message": "A message that never leaves (lost)",
    resend: "The stuck message, sent again with its client id",
  },
  components: {
    shopper: {
      name: "Shopper",
      kind: "Client",
      beginner: {
        summary: "The chat box in the shopper's browser.",
        analogy: "Like your end of a phone call.",
        jobs: ["Sends what you type", "Shows the helper's answers straight away"],
      },
      advanced: {
        summary:
          "The shop's chat widget. It opens one WebSocket, subscribes to the chat, sends heartbeats, reconnects with backoff and resumes after the last id.",
        howItWorks:
          "new WebSocket(url) starts the handshake. Messages are JSON with a type. On close it waits (backoff with jitter), reconnects, sends a resume with the last message id and re-sends anything unconfirmed.",
        responsibilities: [
          "Keep one connection for the whole page",
          "Notice a dead connection (heartbeat)",
          "Reconnect and catch up",
        ],
        inputs: ["Pushed messages", "“typing…” and order updates"],
        outputs: ["Messages", "Subscriptions", "Heartbeats"],
        technologies: ["WebSocket", "A small reconnecting client"],
        examples: ["connected", "reconnecting in 1 s", "caught up · 2 missed"],
        advantages: ["Sees replies the moment they're sent"],
        limitations: ["Can't set headers on the handshake", "No backpressure"],
      },
      talksTo: ["Chat server"],
    },
    agent: {
      name: "Support agent",
      kind: "Client",
      beginner: {
        summary: "The helper's screen at the shop.",
        analogy: "Like the other end of the phone call.",
        jobs: ["Reads the shopper's questions", "Answers them"],
      },
      advanced: {
        summary:
          "The agent console, connected the same way as the Shopper. In chapter 3 it is connected to the other server copy.",
        howItWorks:
          "Opens its own WebSocket and subscribes to the chats it is handling. Its replies go up as frames and reach the Shopper through the Chat server (and the Message bus when they're on different copies).",
        responsibilities: ["Handle several chats at once"],
        inputs: ["Pushed messages"],
        outputs: ["Replies"],
        technologies: ["WebSocket", "A support desk app"],
        examples: ["new message ✓"],
        advantages: ["Answers without the shopper waiting for a poll"],
        limitations: ["Never sees messages that stop at another server (scenario)"],
      },
      talksTo: ["Chat server", "Chat server copy"],
    },
    chat: chatServer(false),
    "chat-b": chatServer(true),
    bus: {
      name: "Message bus",
      kind: "Pub/sub",
      beginner: {
        summary: "The noticeboard both telephone exchanges read.",
        analogy: "Like a shared noticeboard between two school buildings.",
        jobs: ["Takes a message from one server", "Gives it to every server that's listening"],
      },
      advanced: {
        summary:
          "Publish/subscribe between the server copies, Redis-style. Each copy subscribes to the chats its users are in and publishes every message it receives.",
        howItWorks:
          "PUBLISH chat:c_381 sends the message to every subscriber of that channel at that moment. Redis pub/sub keeps nothing: a copy that isn't listening misses it.",
        responsibilities: ["Fan messages out between copies"],
        inputs: ["PUBLISH from any copy"],
        outputs: ["Messages to every subscribed copy"],
        technologies: ["Redis pub/sub", "Redis Streams", "Kafka", "NATS"],
        examples: ["chat:c_381 · 2 subscribers"],
        advantages: ["Any copy can reach any user"],
        limitations: ["Pub/sub alone is fire-and-forget"],
      },
      talksTo: ["Chat server", "Chat server copy"],
    },
  },
  // Short texts shown in the scene next to a component's name; `{count}` is replaced.
  // Counters read "× n", so they are right for 1 as well.
  badges: {
    polls: "polls × {count}",
    "polls-news": "polls × {count} · new × 1",
    "empty-answers": "empty answers × {count}",
    stored: "agent's message stored",
    "waiting-news": "waiting for news",
    "asks-again": "got it · asks again",
    "one-way": "one way · replies by POST",
    connected: "connected",
    frames: "frames × {count}",
    "ping-every": "ping · every 30 s",
    deploying: "restarting for a deploy",
    reconnecting: "reconnecting in {count} s",
    "caught-up": "caught up · 2 missed",
    subscribers: "chat:c_381 · 2 subscribers",
    received: "new message ✓",
    "one-connection": "1 connection",
    subscriptions: "1 connection · 3 subscriptions",
    "wifi-changed": "Wi-Fi changed",
    "waiting-pong": "heartbeat sent · waiting",
    offline: "no pong · offline",
    resent: "caught up · 2 missed · 1 re-sent",
    waiting: "waiting…",
    "nobody-here": "agent not connected here",
  },
  glossary: {
    polling: {
      term: "Polling",
      definition: "Asking the server on a timer whether anything is new.",
    },
    latency: {
      term: "Latency",
      definition: "How long it takes from something happening to someone seeing it.",
    },
    "long-polling": {
      term: "Long polling",
      definition:
        "A request the server holds open until there is news (or a timeout); the client asks again straight away.",
    },
    "server-sent-events": {
      term: "Server-Sent Events",
      definition:
        "One HTTP response that stays open and carries events from the server, as text/event-stream. One way only.",
    },
    "event-source": {
      term: "EventSource",
      definition:
        "The browser API for Server-Sent Events; it reconnects by itself and sends Last-Event-ID to resume.",
    },
    handshake: {
      term: "Handshake",
      definition: "The HTTP request and response that turn a connection into a WebSocket.",
    },
    upgrade: {
      term: "Upgrade",
      definition: "The HTTP header a client uses to ask to switch protocols, here to websocket.",
    },
    "switching-protocols": {
      term: "101 Switching Protocols",
      definition:
        "The server's answer that accepts the upgrade; after it, the connection speaks WebSocket.",
    },
    "full-duplex": {
      term: "Full duplex",
      definition: "Both sides can send at any time, at the same time.",
    },
    frame: {
      term: "Frame",
      definition:
        "The unit a WebSocket message travels in, with a 2 to 14 byte header instead of HTTP headers.",
    },
    "ping-pong": {
      term: "Ping/pong",
      definition:
        "Control frames: one side sends a ping, the other must answer with a pong. A keepalive and a liveness check.",
    },
    heartbeat: {
      term: "Heartbeat",
      definition:
        "A small message sent regularly so each side notices quickly when the other has gone.",
    },
    "idle-timeout": {
      term: "Idle timeout",
      definition:
        "How long a proxy keeps a quiet connection open before closing it (60 s by default in NGINX).",
    },
    "close-code": {
      term: "Close code",
      definition:
        "The number that says why a WebSocket closed: 1000 normal, 1001 going away, 1006 closed abnormally.",
    },
    reconnect: {
      term: "Reconnect",
      definition: "Opening a new connection after one ends, waiting longer after each failure.",
    },
    resume: {
      term: "Resume",
      definition:
        "Asking for the messages after the last one seen, so nothing is lost while disconnected.",
    },
    "sticky-connection": {
      term: "Sticky connection",
      definition:
        "A WebSocket stays on the server it connected to for its whole life; the load balancer only chooses once.",
    },
    "pub-sub": {
      term: "Pub/sub",
      definition:
        "Publish/subscribe: senders publish to a channel and every subscriber of the channel receives it.",
    },
    "fan-out": {
      term: "Fan-out",
      definition: "Delivering one message to many receivers.",
    },
    subscription: {
      term: "Subscription",
      definition: "Asking to receive the messages of one topic over a shared connection.",
    },
    "ticket-authentication": {
      term: "Ticket authentication",
      definition:
        "A short-lived, single-use token fetched over HTTP and put in the WebSocket URL, since the browser can't add headers.",
    },
    backpressure: {
      term: "Backpressure",
      definition:
        "A way for a slow receiver to make the sender slow down. The WebSocket interface has none.",
    },
  },
};
