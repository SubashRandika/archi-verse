import type { MessageCode, StepLinks } from "../../types";

/**
 * Language-free parts of the WebSockets module text: each step's terms and message, the code of
 * every message, and code used in worked examples. SERVER ONLY (see ../../text.ts).
 * Source: docs/modules/websockets.md (approved 2026-11-29).
 */

const HOST = "Host: chat.shop.example";
const http = (...lines: string[]): MessageCode => ({ language: "http", lines });
const text = (...lines: string[]): MessageCode => ({ language: "text", lines });
const json = (value: object) => JSON.stringify(value);
/** A WebSocket text frame carrying a JSON message. */
const ws = (direction: string, value: object): MessageCode =>
  text(`WebSocket text frame ${direction}`, json(value));

const CHAT = "c_381";

export const messages: Readonly<Record<string, MessageCode>> = {
  // Step 1: polling
  poll: http(`GET /chats/${CHAT}/messages?after=m_1041 HTTP/1.1`, HOST),
  "poll-empty": http("HTTP/1.1 200 OK", "Content-Type: application/json", "", "[]"),
  "poll-news": http(
    "HTTP/1.1 200 OK",
    "Content-Type: application/json",
    "",
    json([{ id: "m_1042", from: "agent", text: "Hi! How can I help?" }]),
  ),
  "agent-says": http(
    `POST /chats/${CHAT}/messages HTTP/1.1`,
    HOST,
    "Content-Type: application/json",
    "",
    json({ text: "Hi! How can I help?" }),
  ),
  // Step 2: long polling and SSE
  "long-poll": http(`GET /chats/${CHAT}/messages?after=m_1041&wait=30 HTTP/1.1`, HOST),
  "sse-open": http(`GET /chats/${CHAT}/events HTTP/1.1`, HOST, "Accept: text/event-stream"),
  "agent-says-2": http(
    `POST /chats/${CHAT}/messages HTTP/1.1`,
    HOST,
    "",
    json({ text: "Let me check…" }),
  ),
  "sse-event": text("id: m_1043", `data: ${json({ from: "agent", text: "Let me check…" })}`),
  "post-message": http(
    `POST /chats/${CHAT}/messages HTTP/1.1`,
    HOST,
    "",
    json({ text: "Thanks!" }),
  ),
  // Step 3: the handshake (the example from RFC 6455, section 1.2)
  upgrade: http(
    "GET /chat HTTP/1.1",
    HOST,
    "Upgrade: websocket",
    "Connection: Upgrade",
    "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==",
    "Sec-WebSocket-Version: 13",
  ),
  switching: http(
    "HTTP/1.1 101 Switching Protocols",
    "Upgrade: websocket",
    "Connection: Upgrade",
    "Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=",
  ),
  // Step 4: both ways
  "shopper-says": ws("shopper → server", {
    type: "message",
    chat: CHAT,
    text: "Where is my order?",
  }),
  "push-to-agent": ws("server → agent", {
    type: "message",
    chat: CHAT,
    id: "m_1044",
    from: "shopper",
    text: "Where is my order?",
  }),
  "agent-replies": ws("agent → server", {
    type: "message",
    chat: CHAT,
    text: "It's on the way, arriving tomorrow.",
  }),
  "push-to-shopper": ws("server → shopper", {
    type: "message",
    chat: CHAT,
    id: "m_1045",
    from: "agent",
    text: "It's on the way, arriving tomorrow.",
  }),
  // Step 5: keeping it alive
  ping: text("Ping control frame (opcode 0x9), sent by the server every 30 s"),
  pong: text("Pong control frame (opcode 0xA), sent by the browser automatically"),
  // Step 6: reconnecting
  "close-1001": text("Close frame, code 1001 (going away): the server is restarting"),
  resume: ws("shopper → server", { type: "resume", chat: CHAT, after: "m_1046" }),
  missed: ws("server → shopper", {
    type: "messages",
    chat: CHAT,
    items: [{ id: "m_1047" }, { id: "m_1048" }],
  }),
  // Step 7: many servers
  "shopper-says-3": ws("shopper → server A", {
    type: "message",
    chat: CHAT,
    text: "Can I change the address?",
  }),
  publish: text(
    `PUBLISH chat:${CHAT} ${json({ id: "m_1049", from: "shopper", text: "Can I change the address?" })}`,
  ),
  deliver: text(`message on chat:${CHAT} → server B (subscribed)`),
  "push-to-agent-3": ws("server B → agent", {
    type: "message",
    chat: CHAT,
    id: "m_1049",
    from: "shopper",
    text: "Can I change the address?",
  }),
  "agent-replies-3": ws("agent → server B", {
    type: "message",
    chat: CHAT,
    text: "Yes, I've updated it.",
  }),
  "publish-reply": text(
    `PUBLISH chat:${CHAT} ${json({ id: "m_1050", from: "agent", text: "Yes, I've updated it." })}`,
  ),
  "deliver-reply": text(`message on chat:${CHAT} → server A (subscribed)`),
  "push-to-shopper-3": ws("server A → shopper", {
    type: "message",
    chat: CHAT,
    id: "m_1050",
    from: "agent",
    text: "Yes, I've updated it.",
  }),
  // Step 8: the front end
  "subscribe-chat": ws("shopper → server", { type: "subscribe", topic: `chat:${CHAT}` }),
  "subscribe-order": ws("shopper → server", { type: "subscribe", topic: "order:7731" }),
  "subscribe-typing": ws("shopper → server", { type: "subscribe", topic: `typing:${CHAT}` }),
  "push-typing": ws("server → shopper", { topic: `typing:${CHAT}`, who: "agent" }),
  "push-order": ws("server → shopper", { topic: "order:7731", status: "out for delivery" }),
  // Scenario: the Wi-Fi drops
  "app-ping": ws("shopper → server (lost)", { type: "ping" }),
  "stuck-message": ws("shopper → server (lost)", {
    type: "message",
    clientId: "tmp_88",
    text: "Any update?",
  }),
  resend: ws("shopper → server", {
    type: "message",
    clientId: "tmp_88",
    text: "Any update?",
  }),
};

/** Code used in the worked examples (not inspectable messages). */
export const exampleCode = {
  polling: [
    "10-minute chat, poll every 2 s:  300 requests, 4 with news, 296 empty",
    "300 requests × ~700 bytes of headers ≈ 210 KB, mostly saying “nothing new”",
  ],
  sse: [
    "HTTP/1.1 200 OK",
    "Content-Type: text/event-stream",
    "",
    "id: m_1043",
    'data: {"from":"agent","text":"Let me check…"}',
  ],
  handshake: [
    "GET /chat HTTP/1.1",
    "Host: server.example.com",
    "Upgrade: websocket",
    "Connection: Upgrade",
    "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==",
    "Sec-WebSocket-Version: 13",
    "",
    "HTTP/1.1 101 Switching Protocols",
    "Upgrade: websocket",
    "Connection: Upgrade",
    "Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=",
  ],
  bothWays: [
    'shopper → server   {"type":"message","chat":"c_381","text":"Where is my order?"}',
    'server  → agent    {"type":"message","chat":"c_381","id":"m_1044","from":"shopper",…}',
    'agent   → server   {"type":"message","chat":"c_381","text":"It\'s on the way…"}',
    'server  → shopper  {"type":"message","chat":"c_381","id":"m_1045","from":"agent",…}',
  ],
  heartbeat: [
    "server → ping   every 30 s (under the proxy's 60 s idle timeout)",
    "client ← pong   sent by the browser automatically",
    'client → {"type":"ping"}  every 25 s; no {"type":"pong"} within 10 s → treat as dead',
  ],
  reconnect: [
    "close  code 1001 (going away)",
    "wait   1 s + jitter → reconnect → 101 Switching Protocols",
    'send   {"type":"resume","chat":"c_381","after":"m_1046"}',
    "get    m_1047, m_1048   (2 missed)",
  ],
  fanOut: [
    "server A: the shopper says m_1049 → PUBLISH chat:c_381 {…}",
    "bus:      chat:c_381 → subscribers: server A, server B",
    "server B: pushes m_1049 to the agent",
  ],
  frontEnd: [
    'const socket = connectOnce("wss://chat.shop.example/chat?ticket=" + ticket);',
    'const stop = socket.subscribe("chat:c_381", (message) => addToChat(message));',
    "// in the component's cleanup: stop();",
  ],
  silentDrop: [
    '25 s  → {"type":"ping"}',
    "35 s  no pong → close the socket → close event code 1006 → show “offline”",
  ],
  backOnline: [
    '{"type":"resume","chat":"c_381","after":"m_1046"}  → m_1047, m_1048',
    '{"type":"message","clientId":"tmp_88","text":"Any update?"}  → stored once',
  ],
  noBus: [
    "server A: the shopper says m_1049 → its own connections: the shopper only",
    "server B: the agent is connected here → never hears about m_1049",
  ],
};

export const steps: Readonly<Record<string, StepLinks>> = {
  // Main path
  polling: { terms: ["polling", "latency"], message: "poll-empty" },
  "server-speaks-first": {
    terms: ["long-polling", "server-sent-events", "event-source"],
    message: "sse-event",
  },
  handshake: {
    terms: ["handshake", "upgrade", "switching-protocols"],
    message: "upgrade",
  },
  "both-ways": { terms: ["full-duplex", "frame"], message: "shopper-says" },
  "keep-alive": { terms: ["ping-pong", "heartbeat", "idle-timeout"], message: "ping" },
  reconnecting: { terms: ["close-code", "reconnect", "resume"], message: "close-1001" },
  "many-servers": {
    terms: ["sticky-connection", "pub-sub", "fan-out"],
    message: "publish",
  },
  "front-end": {
    terms: ["subscription", "ticket-authentication", "backpressure"],
    message: "subscribe-chat",
  },
  // Scenario: the Wi-Fi drops
  "silent-drop": { terms: ["heartbeat", "close-code"], message: "app-ping" },
  "back-online": { terms: ["reconnect", "resume"], message: "resend" },
  // Scenario: without a message bus
  "stops-at-one-server": { terms: ["pub-sub", "sticky-connection"], message: "shopper-says-3" },
};
