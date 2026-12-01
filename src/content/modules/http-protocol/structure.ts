import type { Beat, SceneLayout } from "@/lib/scene-spec";
import { badge, burst, link, send, status, timed, wait, work, type TimedBeat } from "../beats";
import type { LearningModule } from "../types";

/**
 * HTTP Protocol, from one request to many streams: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/http-protocol.md (approved 2026-11-30).
 * The text lives in ./text (server only). Badges show the (illustrative) real values; playback
 * compresses time. Connection 1 runs Shopper → Wi-Fi → Shop server in two legs; HTTP/1.1's
 * connections 2 and 3 are parallel wires, shown only when used.
 */

/** HTTP/1.1's extra connections run parallel to the main one, either side of the Wi-Fi. */
const SIDE = 1.4;

const layout: SceneLayout = {
  components: [
    { id: "shopper", kind: "mobile", label: "Shopper", role: "Client", position: [-8, 0, 0] },
    { id: "wifi", kind: "hop", label: "Wi-Fi", role: "Network", position: [-3, 0, 0] },
    {
      id: "cellular",
      kind: "hop",
      label: "Mobile network",
      role: "Network",
      position: [-3, 0, 5],
      labelPlacement: "below",
    },
    {
      id: "server",
      kind: "service",
      label: "Shop server",
      role: "Web server",
      position: [4, 0, 0],
    },
  ],
  connections: [
    // Connection 1 (every version): two legs through the Wi-Fi.
    { id: "shopper-wifi", from: "shopper", to: "wifi" },
    { id: "wifi-server", from: "wifi", to: "server" },
    // HTTP/1.1's second and third connections.
    {
      id: "conn-2",
      from: "shopper",
      to: "server",
      hidden: true,
      via: [
        [-6.4, 0, -SIDE],
        [2.4, 0, -SIDE],
      ],
    },
    {
      id: "conn-3",
      from: "shopper",
      to: "server",
      hidden: true,
      via: [
        [-6.4, 0, SIDE],
        [2.4, 0, SIDE],
      ],
    },
    // After switching networks.
    {
      id: "shopper-cellular",
      from: "shopper",
      to: "cellular",
      hidden: true,
      via: [[-8, 0, 5]],
    },
    {
      id: "cellular-server",
      from: "cellular",
      to: "server",
      hidden: true,
      via: [[4, 0, 5]],
    },
  ],
};

/** Travel times (compressed). */
const T = { leg: 0.5, wire: 1, big: 1.6 } as const;

const WIFI = ["shopper-wifi", "wifi-server"] as const;
const CELLULAR = ["shopper-cellular", "cellular-server"] as const;
const OPEN = { "shopper-wifi": "open", "wifi-server": "open" } as const;

type Flow = "request" | "response" | "error";

const linkAll = (legs: readonly string[], state: "open" | "broken" | null): Beat[] =>
  legs.map((leg) => link(leg, state));

/** A request across both legs of a path. */
const up = (message: string, legs: readonly string[] = WIFI): Beat[] =>
  legs.map((leg) => send(leg, "request", { message, duration: T.leg }));

/** A response back across both legs of a path. */
const down = (message: string, legs: readonly string[] = WIFI, flow: Flow = "response"): Beat[] =>
  [...legs].reverse().map((leg) => send(leg, flow, { message, back: true, duration: T.leg }));

/** One request and its answer over connection 1. */
const exchange = (request: string, answer: string, flow: Flow = "response"): Beat[] => [
  ...up(request),
  work("server", 0.3),
  ...down(answer, WIFI, flow),
];

/** A packet that doesn't hold up the beats after it (for `timed`). */
const packet = (
  connection: string,
  flow: Flow,
  message: string,
  duration: number,
  options: { back?: boolean; lost?: boolean; stay?: boolean } = {},
) => send(connection, flow, { message, duration, next: 0, ...options });

/** TCP, then TLS 1.3: two round trips before the first request. */
const handshakes = (legs: readonly string[] = WIFI): Beat[] => [
  ...up("syn", legs),
  ...down("syn-ack", legs),
  ...up("client-hello", legs),
  ...down("server-hello", legs),
  ...linkAll(legs, "open"),
];

/** Many streams at once on connection 1: requests, then interleaved responses. */
function streams(count: number, request: string, answer: string, counter?: string): Beat[] {
  return [
    ...burst({ connection: "shopper-wifi", count, every: 0.08, travel: T.leg, message: request }),
    ...burst({ connection: "wifi-server", count, every: 0.08, travel: T.leg, message: request }),
    work("server", 0.3),
    ...burst({
      connection: "wifi-server",
      flow: "response",
      back: true,
      count,
      every: 0.1,
      travel: T.leg,
      message: answer,
    }),
    ...burst({
      connection: "shopper-wifi",
      flow: "response",
      back: true,
      count,
      every: 0.1,
      travel: T.leg,
      message: answer,
      onArrive: counter
        ? (index) => status("shopper", "info", badge(counter, index + 1))
        : undefined,
    }),
  ];
}

// ----- Chapter 1: One request, one response --------------------------------------------------

function requestResponse(): Beat[] {
  return [
    ...exchange("get-page", "page-200"),
    status("shopper", "info", badge("page-ok")),
    wait(1),
  ];
}

function methodsAndCodes(): Beat[] {
  return [
    ...exchange("get-product", "product-200"),
    status("shopper", "info", badge("codes-1")),
    ...exchange("post-cart", "created-201"),
    status("shopper", "info", badge("codes-2")),
    ...exchange("get-missing", "not-found-404", "error"),
    status("shopper", "warning", badge("codes-3")),
    ...exchange("post-cart-again", "too-many-429", "error"),
    status("shopper", "warning", badge("codes-4")),
    wait(1),
  ];
}

function headers(): Beat[] {
  return [
    ...exchange("conditional-get", "not-modified-304"),
    status("shopper", "info", badge("not-modified")),
    wait(1),
  ];
}

// ----- Chapter 2: Getting connected ----------------------------------------------------------

function connecting(): Beat[] {
  return [
    ...handshakes(),
    status("shopper", "info", badge("handshakes")),
    ...exchange("get-page", "page-200"),
    ...exchange("get-css", "css-200"),
    status("shopper", "info", badge("reused")),
    wait(1),
  ];
}

const FILES = 10;

function http1(): Beat[] {
  // Connection 1 is stuck with the big hero image; connections 2 and 3 take two files each.
  const quick = (connection: string, at: number): TimedBeat[] => [
    { at, beat: packet(connection, "request", "get-file", T.wire) },
    {
      at: at + T.wire + 0.15,
      beat: packet(connection, "response", "file-200", T.wire, { back: true }),
    },
  ];
  const heroAnswer = 2 * T.leg + 0.3;
  const events: TimedBeat[] = [
    { at: 0, beat: status("shopper", "info", badge("connections")) },
    { at: 0, beat: link("conn-2", "open") },
    { at: 0, beat: link("conn-3", "open") },
    { at: 0, beat: status("server", "info", badge("waiting", FILES - 3)) },
    { at: 0, beat: packet("shopper-wifi", "request", "get-hero", T.leg) },
    { at: T.leg, beat: packet("wifi-server", "request", "get-hero", T.leg) },
    {
      at: heroAnswer,
      beat: packet("wifi-server", "response", "hero-slow", 2.4, { back: true }),
    },
    {
      at: heroAnswer + 2.4,
      beat: packet("shopper-wifi", "response", "hero-slow", 2.4, { back: true }),
    },
    { at: heroAnswer + 0.4, beat: status("shopper", "warning", badge("hero-slow")) },
    ...quick("conn-2", 0),
    ...quick("conn-3", 0.1),
    ...quick("conn-2", 2.4),
    ...quick("conn-3", 2.5),
    { at: 2.4, beat: status("server", "warning", badge("waiting", FILES - 5)) },
  ];
  return [...timed(events), wait(0.8)];
}

// ----- Chapter 3: Newer versions -------------------------------------------------------------

function http2(): Beat[] {
  return [...streams(FILES, "h2-headers", "h2-data", "streams"), wait(1)];
}

function http3(): Beat[] {
  return [
    ...exchange("get-page", "alt-svc"),
    status("shopper", "info", badge("alt-svc")),
    wait(0.4),
    ...linkAll(WIFI, null),
    ...up("quic-initial"),
    ...down("quic-handshake"),
    ...linkAll(WIFI, "open"),
    status("shopper", "info", badge("quic")),
    ...streams(4, "h3-request", "h3-data"),
    wait(1),
  ];
}

function frontEnd(): Beat[] {
  return [
    ...streams(1, "h3-request", "hero-first"),
    status("shopper", "info", badge("hero-first")),
    ...streams(5, "h3-request", "h3-data"),
    wait(1),
  ];
}

// ----- Scenarios ------------------------------------------------------------------------------

/**
 * Four responses cross the Wi-Fi and the second is lost. On TCP (HTTP/2) the other three are
 * held at the Wi-Fi until it is sent again; on QUIC (HTTP/3) they go straight on.
 */
function lostPacket(transport: "tcp" | "quic"): Beat[] {
  const data = transport === "tcp" ? "h2-data" : "h3-data";
  const resend = 2.4;
  const events: TimedBeat[] = [];
  for (let i = 0; i < 4; i++) {
    const at = i * 0.15;
    const lost = i === 1;
    const held = transport === "tcp" && !lost;
    events.push(
      { at, beat: packet("wifi-server", "response", data, T.leg, { back: true }) },
      {
        at: at + T.leg,
        // A held packet waits at the Wi-Fi end of the leg until the lost one is sent again.
        beat: packet(
          "shopper-wifi",
          "response",
          lost ? "lost-packet" : data,
          held ? resend - at : T.leg,
          {
            back: true,
            lost,
            stay: held,
          },
        ),
      },
    );
  }
  events.push(
    {
      at: T.leg + 0.6,
      beat:
        transport === "tcp"
          ? status("shopper", "error", badge("stalled"))
          : status("shopper", "warning", badge("waiting-one")),
    },
    { at: resend, beat: packet("wifi-server", "response", "retransmit", T.leg, { back: true }) },
    {
      at: resend + T.leg,
      beat: packet("shopper-wifi", "response", "retransmit", T.leg, { back: true }),
    },
  );
  if (transport === "tcp") {
    // Only now does TCP hand everything over, in order.
    events.push(
      ...[0, 1, 2].map((i) => ({
        at: resend + T.leg + 0.12 * (i + 1),
        beat: packet("shopper-wifi", "response", data, T.leg, { back: true }),
      })),
    );
  }
  events.push({
    at: resend + 2 * T.leg + 0.4,
    beat: status("shopper", "info", badge(transport === "tcp" ? "late" : "all-done")),
  });
  return [...timed(events), wait(1)];
}

function tcpRestarts(): Beat[] {
  return [
    status("shopper", "warning", badge("moving")),
    wait(0.5),
    ...linkAll(WIFI, "broken"),
    status("shopper", "error", badge("connection-lost")),
    wait(0.8),
    ...handshakes(CELLULAR),
    ...up("resend", CELLULAR),
    work("server", 0.3),
    ...down("page-200", CELLULAR),
    status("shopper", "warning", badge("new-connection")),
    wait(1),
  ];
}

function quicMigrates(): Beat[] {
  return [
    status("shopper", "warning", badge("moving")),
    wait(0.5),
    ...linkAll(WIFI, null),
    ...up("migrate", CELLULAR),
    ...down("path-ok", CELLULAR),
    ...linkAll(CELLULAR, "open"),
    status("shopper", "info", badge("migrated")),
    ...up("h3-request", CELLULAR),
    work("server", 0.3),
    ...down("h3-data", CELLULAR),
    wait(1),
  ];
}

// ----- The module ----------------------------------------------------------------------------

const ON_WIFI = ["shopper", "wifi", "server"];
/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = ["shopper", "wifi", "cellular", "server"];

const onWifi = (beats: Beat[], open = true) => ({
  focus: ON_WIFI,
  frame: ALL,
  ...(open ? { initial: { links: OPEN } } : {}),
  beats,
});

export const httpProtocolModule: LearningModule = {
  id: "http-protocol",
  layout,
  chapters: [{ id: "basics" }, { id: "connected" }, { id: "versions" }],
  steps: [
    { id: "request-response", chapterId: "basics", scene: onWifi(requestResponse()) },
    { id: "methods-status", chapterId: "basics", scene: onWifi(methodsAndCodes()) },
    { id: "headers", chapterId: "basics", scene: onWifi(headers()) },
    { id: "connecting", chapterId: "connected", scene: onWifi(connecting(), false) },
    { id: "http1", chapterId: "connected", scene: onWifi(http1()) },
    { id: "http2", chapterId: "versions", scene: onWifi(http2()) },
    { id: "http3", chapterId: "versions", scene: onWifi(http3()) },
    { id: "front-end", chapterId: "versions", scene: onWifi(frontEnd()) },
  ],
  scenarios: [
    {
      id: "lost-packet",
      branchesFromStepId: "http2",
      steps: [
        { id: "h2-stalls", scene: onWifi(lostPacket("tcp")) },
        { id: "h3-carries-on", scene: onWifi(lostPacket("quic")) },
      ],
    },
    {
      id: "switching-networks",
      branchesFromStepId: "http3",
      steps: [
        {
          id: "tcp-restarts",
          scene: { focus: ALL, initial: { links: OPEN }, beats: tcpRestarts() },
        },
        {
          id: "quic-migrates",
          scene: { focus: ALL, initial: { links: OPEN }, beats: quicMigrates() },
        },
      ],
    },
  ],
};
