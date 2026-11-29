import type { Beat, SceneLayout } from "@/lib/scene-spec";
import { badge, link, send, status, timed, wait, type TimedBeat } from "../beats";
import type { LearningModule } from "../types";

/**
 * WebSockets, a conversation that stays open: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/websockets.md (approved 2026-11-29).
 * The text lives in ./text (server only). Badges show the (illustrative) real values; playback
 * compresses time. An open WebSocket is a `link(…, "open")`; a dropped one is "broken".
 */

const layout: SceneLayout = {
  components: [
    { id: "shopper", kind: "client", label: "Shopper", role: "Client", position: [-8, 0, -3] },
    {
      id: "agent",
      kind: "client",
      label: "Support agent",
      role: "Client",
      position: [8, 0, -3],
    },
    {
      id: "chat",
      kind: "service",
      label: "Chat server",
      role: "Backend service",
      position: [0, 0, -2],
    },
    {
      id: "chat-b",
      kind: "service",
      label: "Chat server copy",
      role: "Backend service",
      position: [0, 0, 4.5],
      // Above, the wire from the bus would cross it.
      labelPlacement: "below",
    },
    {
      id: "bus",
      kind: "cache",
      label: "Message bus",
      role: "Pub/sub",
      // Out to the left, so its name and badge sit clear of the Shopper and the copy.
      position: [-6, 0, 2.5],
    },
  ],
  connections: [
    { id: "shopper-chat", from: "shopper", to: "chat" },
    { id: "agent-chat", from: "agent", to: "chat" },
    { id: "agent-chat-b", from: "agent", to: "chat-b", hidden: true },
    { id: "chat-bus", from: "chat", to: "bus", style: "dashed", hidden: true },
    { id: "chat-b-bus", from: "chat-b", to: "bus", style: "dashed", hidden: true },
  ],
};

/** Travel times, one way (compressed). */
const T = { client: 0.7, bus: 0.45, frame: 0.6 } as const;

/** A packet that doesn't hold up the beats after it (for `timed`). */
const packet = (
  connection: string,
  flow: "request" | "response" | "error",
  message: string,
  duration: number,
  options: { back?: boolean; lost?: boolean } = {},
) => send(connection, flow, { message, duration, next: 0, ...options });

/** A message travelling the whole way (one beat after another). */
const frame = (connection: string, message: string, back = false): Beat =>
  send(connection, back ? "response" : "request", { message, back, duration: T.frame });

/** Opens a WebSocket: the upgrade request, the 101 answer, then the connection stays open. */
const handshake = (connection: string): Beat[] => [
  send(connection, "request", { message: "upgrade", duration: T.client }),
  send(connection, "response", { message: "switching", back: true, duration: T.client }),
  link(connection, "open"),
];

// ----- Chapter 1 -------------------------------------------------------------------------------

/** Polls every POLL seconds (compressed; really every 2 s). The agent writes mid-way. */
const POLL = 1.7;
const POLLS = 6;
const AGENT_WRITES = 6.2;

function polling(): Beat[] {
  const events: TimedBeat[] = [
    { at: AGENT_WRITES, beat: packet("agent-chat", "request", "agent-says", T.client) },
    {
      at: AGENT_WRITES + T.client,
      beat: status("chat", "info", badge("stored")),
    },
  ];
  let empty = 0;
  let gotNews = false;
  for (let i = 0; i < POLLS; i++) {
    const at = i * POLL;
    const answer = at + T.client;
    // Only the first poll after the agent's message brings news; later ones are empty again.
    const hasNews = !gotNews && answer > AGENT_WRITES + T.client;
    events.push(
      { at, beat: packet("shopper-chat", "request", "poll", T.client) },
      {
        at,
        beat: status("shopper", "info", badge(gotNews ? "polls-news" : "polls", i + 1)),
      },
      {
        at: answer,
        beat: packet("shopper-chat", "response", hasNews ? "poll-news" : "poll-empty", T.client, {
          back: true,
        }),
      },
    );
    if (hasNews) {
      gotNews = true;
      events.push({
        at: answer + T.client,
        beat: status("shopper", "info", badge("polls-news", i + 1)),
      });
    } else {
      empty++;
      events.push({ at: answer, beat: status("chat", "info", badge("empty-answers", empty)) });
    }
  }
  return [...timed(events), wait(0.8)];
}

function serverSpeaksFirst(): Beat[] {
  return [
    // Long polling: the request waits at the server until there is news.
    send("shopper-chat", "request", { message: "long-poll", duration: T.client }),
    status("shopper", "info", badge("waiting-news")),
    wait(1.2),
    send("agent-chat", "request", { message: "agent-says", duration: T.client }),
    send("shopper-chat", "response", { message: "poll-news", back: true, duration: T.client }),
    status("shopper", "info", badge("asks-again")),
    wait(0.8),
    // Server-Sent Events: one response stays open, and the server pushes down it.
    send("shopper-chat", "request", { message: "sse-open", duration: T.client }),
    link("shopper-chat", "open"),
    status("shopper", "info", badge("one-way")),
    send("agent-chat", "request", { message: "agent-says-2", duration: T.client }),
    send("shopper-chat", "response", { message: "sse-event", back: true, duration: T.frame }),
    wait(0.4),
    // The shopper's own message still goes up as a separate request.
    send("shopper-chat", "request", { message: "post-message", duration: T.client }),
    wait(0.8),
  ];
}

// ----- Chapter 2 -------------------------------------------------------------------------------

const BOTH_OPEN = { "shopper-chat": "open", "agent-chat": "open" } as const;

function bothWays(): Beat[] {
  return [
    frame("shopper-chat", "shopper-says"),
    status("chat", "info", badge("frames", 1)),
    frame("agent-chat", "push-to-agent", true),
    status("chat", "info", badge("frames", 2)),
    wait(0.5),
    frame("agent-chat", "agent-replies"),
    status("chat", "info", badge("frames", 3)),
    frame("shopper-chat", "push-to-shopper", true),
    status("chat", "info", badge("frames", 4)),
    wait(0.8),
  ];
}

function keepAlive(): Beat[] {
  const round = (): Beat[] => [
    send("shopper-chat", "response", { message: "ping", back: true, duration: 0.5 }),
    send("shopper-chat", "request", { message: "pong", duration: 0.5 }),
    send("agent-chat", "response", { message: "ping", back: true, duration: 0.5 }),
    send("agent-chat", "request", { message: "pong", duration: 0.5 }),
  ];
  return [
    status("chat", "info", badge("ping-every")),
    wait(1),
    ...round(),
    wait(1.4),
    ...round(),
    wait(0.8),
  ];
}

// ----- Chapter 3 -------------------------------------------------------------------------------

function reconnecting(): Beat[] {
  return [
    status("chat", "warning", badge("deploying")),
    send("shopper-chat", "error", { message: "close-1001", back: true, duration: T.client }),
    link("shopper-chat", "broken"),
    link("agent-chat", "broken"),
    status("shopper", "warning", badge("reconnecting", 1)),
    wait(1.4),
    status("chat", null),
    link("shopper-chat", null),
    ...handshake("shopper-chat"),
    link("agent-chat", "open"),
    frame("shopper-chat", "resume"),
    frame("shopper-chat", "missed", true),
    status("shopper", "info", badge("caught-up")),
    wait(1),
  ];
}

const COPIES_OPEN = {
  "shopper-chat": "open",
  "agent-chat-b": "open",
  "chat-bus": "open",
  "chat-b-bus": "open",
} as const;

function manyServers(): Beat[] {
  return [
    status("bus", "info", badge("subscribers")),
    frame("shopper-chat", "shopper-says-3"),
    send("chat-bus", "request", { message: "publish", duration: T.bus }),
    send("chat-b-bus", "response", { message: "deliver", back: true, duration: T.bus }),
    frame("agent-chat-b", "push-to-agent-3", true),
    status("agent", "info", badge("received")),
    wait(0.6),
    frame("agent-chat-b", "agent-replies-3"),
    send("chat-b-bus", "request", { message: "publish-reply", duration: T.bus }),
    send("chat-bus", "response", { message: "deliver-reply", back: true, duration: T.bus }),
    frame("shopper-chat", "push-to-shopper-3", true),
    status("shopper", "info", badge("received")),
    wait(0.8),
  ];
}

function frontEnd(): Beat[] {
  return [
    status("shopper", "info", badge("one-connection")),
    wait(0.4),
    frame("shopper-chat", "subscribe-chat"),
    frame("shopper-chat", "subscribe-order"),
    frame("shopper-chat", "subscribe-typing"),
    status("shopper", "info", badge("subscriptions")),
    wait(0.4),
    frame("shopper-chat", "push-typing", true),
    frame("shopper-chat", "push-order", true),
    frame("shopper-chat", "push-to-shopper", true),
    wait(0.8),
  ];
}

// ----- Scenarios ------------------------------------------------------------------------------

function silentDrop(): Beat[] {
  return [
    status("shopper", "warning", badge("wifi-changed")),
    wait(0.6),
    send("shopper-chat", "request", { message: "app-ping", lost: true, duration: T.client }),
    status("shopper", "warning", badge("waiting-pong")),
    wait(0.6),
    send("shopper-chat", "request", { message: "stuck-message", lost: true, duration: T.client }),
    wait(1.4),
    status("shopper", "error", badge("offline")),
    link("shopper-chat", "broken"),
    wait(1.2),
  ];
}

function backOnline(): Beat[] {
  return [
    status("shopper", "warning", badge("reconnecting", 2)),
    wait(1.4),
    link("shopper-chat", null),
    ...handshake("shopper-chat"),
    frame("shopper-chat", "resume"),
    frame("shopper-chat", "missed", true),
    frame("shopper-chat", "resend"),
    status("shopper", "info", badge("resent")),
    wait(1),
  ];
}

function noBus(): Beat[] {
  return [
    status("agent", "warning", badge("waiting")),
    frame("shopper-chat", "shopper-says-3"),
    status("chat", "warning", badge("nobody-here")),
    wait(2),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const PAIR = ["shopper", "agent", "chat"];
const COPIES = ["shopper", "agent", "chat", "chat-b", "bus"];

export const websocketsModule: LearningModule = {
  id: "websockets",
  layout,
  chapters: [{ id: "why-connected" }, { id: "websockets" }, { id: "in-practice" }],
  steps: [
    { id: "polling", chapterId: "why-connected", scene: { focus: PAIR, beats: polling() } },
    {
      id: "server-speaks-first",
      chapterId: "why-connected",
      scene: { focus: PAIR, beats: serverSpeaksFirst() },
    },
    {
      id: "handshake",
      chapterId: "websockets",
      scene: {
        focus: ["shopper", "chat"],
        beats: [
          ...handshake("shopper-chat"),
          status("shopper", "info", badge("connected")),
          wait(1),
        ],
      },
    },
    {
      id: "both-ways",
      chapterId: "websockets",
      scene: { focus: PAIR, initial: { links: BOTH_OPEN }, beats: bothWays() },
    },
    {
      id: "keep-alive",
      chapterId: "websockets",
      scene: { focus: PAIR, initial: { links: BOTH_OPEN }, beats: keepAlive() },
    },
    {
      id: "reconnecting",
      chapterId: "in-practice",
      scene: { focus: PAIR, initial: { links: BOTH_OPEN }, beats: reconnecting() },
    },
    {
      id: "many-servers",
      chapterId: "in-practice",
      scene: { focus: COPIES, initial: { links: COPIES_OPEN }, beats: manyServers() },
    },
    {
      id: "front-end",
      chapterId: "in-practice",
      scene: {
        focus: ["shopper", "chat"],
        initial: { links: { "shopper-chat": "open" } },
        beats: frontEnd(),
      },
    },
  ],
  scenarios: [
    {
      id: "wifi-drops",
      branchesFromStepId: "keep-alive",
      steps: [
        {
          id: "silent-drop",
          scene: { focus: PAIR, initial: { links: BOTH_OPEN }, beats: silentDrop() },
        },
        {
          id: "back-online",
          scene: {
            focus: PAIR,
            initial: { links: { "shopper-chat": "broken", "agent-chat": "open" } },
            beats: backOnline(),
          },
        },
      ],
    },
    {
      id: "no-bus",
      branchesFromStepId: "many-servers",
      steps: [
        {
          id: "stops-at-one-server",
          scene: {
            focus: ["shopper", "agent", "chat", "chat-b"],
            initial: { links: { "shopper-chat": "open", "agent-chat-b": "open" } },
            beats: noBus(),
          },
        },
      ],
    },
  ],
};
