import type { Beat, SceneLayout } from "@/lib/scene-spec";
import {
  badge,
  link,
  send,
  signal,
  stage,
  status,
  timed,
  wait,
  work,
  type TimedBeat,
} from "../beats";
import type { LearningModule } from "../types";

/**
 * gRPC-Web, calling gRPC services from the browser: scene layout, steps and scenarios. Source
 * of truth for the content: docs/modules/grpc-web.md (approved 2026-12-04). The text lives in
 * ./text (server only). Badges show the (illustrative) real values; playback compresses time.
 * Dashed wires are "code generated from shop.proto": they're always drawn and dim with the parts
 * a step doesn't use; a pulse runs along one when a step uses it.
 */

const layout: SceneLayout = {
  components: [
    {
      id: "proto",
      kind: "document",
      label: "shop.proto",
      role: "Service contract",
      position: [-2, 0, -8],
    },
    { id: "web", kind: "client", label: "Shop web app", role: "Client", position: [-11, 0, -2] },
    {
      id: "mobile",
      kind: "mobile",
      label: "Shop mobile app",
      role: "Client",
      position: [-11, 0, 6],
      labelPlacement: "below",
    },
    {
      id: "envoy",
      kind: "gateway",
      label: "Envoy proxy",
      role: "Edge component",
      position: [-4, 0, -2],
      stages: [
        { id: "cors", label: "CORS" },
        { id: "translate", label: "Translate" },
      ],
    },
    {
      id: "orders",
      kind: "service",
      label: "Orders service",
      role: "Backend service",
      position: [3, 0, 0],
    },
    {
      id: "payments",
      kind: "service",
      label: "Payments service",
      role: "Backend service",
      position: [9, 0, 0],
    },
  ],
  connections: [
    // gRPC-Web from the browser, through the proxy; native gRPC everywhere else.
    { id: "web-envoy", from: "web", to: "envoy" },
    { id: "envoy-orders", from: "envoy", to: "orders" },
    { id: "mobile-orders", from: "mobile", to: "orders" },
    { id: "orders-payments", from: "orders", to: "payments" },
    // Without a proxy (scenario "No proxy in between"). In front of the Envoy proxy, so the two
    // routes stay apart.
    { id: "web-orders", from: "web", to: "orders", hidden: true, via: [[-4, 0, 1.5]] },
    // Code generated from the contract. Along the back row, then down: clear of the Envoy
    // proxy's label. The mobile app's client is generated too (the text says so), but a wire to
    // it would cross the web app's calls.
    { id: "proto-web", from: "proto", to: "web", style: "dashed", via: [[-11, 0, -8]] },
    { id: "proto-orders", from: "proto", to: "orders", style: "dashed" },
    { id: "proto-payments", from: "proto", to: "payments", style: "dashed" },
  ],
};

/** Travel times, one way (compressed). */
const T = { leg: 0.5, hop: 0.45, built: 0.6 } as const;

/** The Orders service answers over gRPC: the message, then the trailers close the call. */
function grpcAnswer(wire: string, answer = "order-grpc"): Beat[] {
  return [
    send(wire, "response", { message: answer, back: true, duration: T.hop, next: 0.25 }),
    send(wire, "response", { message: "trailers-grpc", back: true, duration: T.hop }),
  ];
}

interface WebCall {
  /** The browser's gRPC-Web request and the proxy's gRPC request to the Orders service. */
  readonly ask: readonly [web: string, grpc: string];
  /** The answer the browser gets. */
  readonly answer: string;
  /** Run the CORS station too (a cross-origin call, from step 4 on). */
  readonly cors?: boolean;
}

/** A gRPC-Web call through the Envoy proxy to the Orders service, and its answer. */
function webCall({ ask: [web, grpc], answer, cors = true }: WebCall): Beat[] {
  return [
    send("web-envoy", "request", { message: web, duration: T.leg }),
    ...(cors ? [stage("envoy", "cors", 0.2)] : []),
    stage("envoy", "translate", 0.3),
    send("envoy-orders", "request", { message: grpc, duration: T.hop }),
    work("orders", 0.3),
    ...grpcAnswer("envoy-orders"),
    stage("envoy", "translate", 0.3),
    send("web-envoy", "response", { message: answer, back: true, duration: T.leg }),
    work("web", 0.3),
  ];
}

/** Several packets along one wire, launched a moment apart, then a wait until the last lands. */
function together(
  connection: string,
  flow: "request" | "response",
  messages: readonly string[],
  duration: number,
  back = false,
): Beat[] {
  const events: TimedBeat[] = messages.map((message, index) => ({
    at: index * 0.2,
    beat: send(connection, flow, { message, duration, back, next: 0 }),
  }));
  return [...timed(events), wait(duration)];
}

// ----- Chapter 1: gRPC and its contract ---------------------------------------------------------

function contract(): Beat[] {
  return [
    work("proto", 0.8),
    status("proto", "info", badge("contract")),
    signal("proto-web", T.built),
    work("web", 0.4),
    status("web", "info", badge("client-generated")),
    signal("proto-orders", T.built),
    work("orders", 0.4),
    status("orders", "info", badge("server-generated")),
    signal("proto-payments", T.built),
    work("payments", 0.4),
    status("payments", "info", badge("server-generated")),
    wait(1),
  ];
}

function onTheWire(): Beat[] {
  return [
    send("mobile-orders", "request", { message: "get-order-grpc", duration: T.leg }),
    work("orders", 0.4),
    status("orders", "info", badge("bytes")),
    ...grpcAnswer("mobile-orders"),
    work("mobile", 0.3),
    status("mobile", "info", badge("trailers")),
    wait(1),
  ];
}

// ----- Chapter 2: gRPC-Web in the browser -------------------------------------------------------

function throughAProxy(): Beat[] {
  return [
    send("web-envoy", "request", { message: "get-order-web", duration: T.leg }),
    stage("envoy", "translate", 0.4),
    send("envoy-orders", "request", { message: "get-order-grpc", duration: T.hop }),
    work("orders", 0.3),
    ...grpcAnswer("envoy-orders"),
    stage("envoy", "translate", 0.5),
    status("envoy", "info", badge("trailers-in-body")),
    send("web-envoy", "response", { message: "order-web", back: true, duration: T.leg }),
    work("web", 0.3),
    status("web", "info", badge("status-from-body")),
    wait(1),
  ];
}

function cors(): Beat[] {
  return [
    // The preflight: its own round trip, answered by the proxy.
    send("web-envoy", "request", { message: "preflight", duration: T.leg }),
    stage("envoy", "cors", 0.5),
    status("envoy", "info", badge("preflight")),
    send("web-envoy", "response", { message: "preflight-ok", back: true, duration: T.leg }),
    wait(0.4),
    // Then the call itself.
    ...webCall({ ask: ["get-order-cors", "get-order-grpc"], answer: "order-cors" }),
    status("web", "info", badge("status-exposed")),
    wait(1),
  ];
}

function errorsAndDeadlines(): Beat[] {
  return [
    // A proper answer that is an error: HTTP 200, grpc-status 5.
    send("web-envoy", "request", { message: "get-9999-web", duration: T.leg }),
    stage("envoy", "cors", 0.2),
    stage("envoy", "translate", 0.3),
    send("envoy-orders", "request", { message: "get-9999-grpc", duration: T.hop }),
    work("orders", 0.3),
    send("envoy-orders", "error", { message: "not-found-grpc", back: true, duration: T.hop }),
    stage("envoy", "translate", 0.3),
    send("web-envoy", "error", { message: "not-found-web", back: true, duration: T.leg }),
    work("web", 0.4, { tone: "error" }),
    status("web", "error", badge("not-found")),
    wait(0.8),
    // A 500 ms deadline, and a slow Orders service.
    send("web-envoy", "request", { message: "get-deadline-web", duration: T.leg }),
    stage("envoy", "cors", 0.2),
    stage("envoy", "translate", 0.3),
    send("envoy-orders", "request", { message: "get-deadline-grpc", duration: T.hop }),
    work("orders", 1.2, { tone: "warning" }),
    work("web", 0.5, { tone: "error" }),
    status("web", "error", badge("deadline-exceeded")),
    status("orders", "warning", badge("cancelled")),
    wait(1.2),
  ];
}

function serverStreaming(): Beat[] {
  const update = (grpc: string, web: string): Beat[] => [
    work("orders", 0.6),
    send("envoy-orders", "response", { message: grpc, back: true, duration: T.hop }),
    stage("envoy", "translate", 0.2),
    send("web-envoy", "response", { message: web, back: true, duration: T.leg }),
    work("web", 0.3),
  ];
  return [
    send("web-envoy", "request", { message: "watch-order-web", duration: T.leg }),
    stage("envoy", "cors", 0.2),
    stage("envoy", "translate", 0.3),
    status("envoy", "info", badge("text-mode")),
    send("envoy-orders", "request", { message: "watch-order-grpc", duration: T.hop }),
    // One response that stays open while the updates come.
    link("web-envoy", "open"),
    link("envoy-orders", "open"),
    wait(0.4),
    ...update("update-shipped", "update-shipped-text"),
    wait(0.6),
    ...update("update-delivered", "update-delivered-text"),
    status("web", "info", badge("updates")),
    wait(0.5),
    // The trailers end the stream.
    send("envoy-orders", "response", { message: "trailers-grpc", back: true, duration: T.hop }),
    stage("envoy", "translate", 0.2),
    send("web-envoy", "response", { message: "stream-end-text", back: true, duration: T.leg }),
    link("web-envoy", null),
    link("envoy-orders", null),
    wait(1),
  ];
}

// ----- Chapter 3: In practice -------------------------------------------------------------------

function insideTheBackend(): Beat[] {
  return [
    // One long-lived HTTP/2 connection between the services.
    link("orders-payments", "open"),
    wait(0.4),
    // The deadline, passed on as the time left.
    send("mobile-orders", "request", { message: "get-order-500", duration: T.leg }),
    work("orders", 0.3),
    send("orders-payments", "request", { message: "get-payment", duration: T.hop }),
    work("payments", 0.3),
    status("payments", "info", badge("deadline-passed-on")),
    ...grpcAnswer("orders-payments", "payment"),
    work("orders", 0.2),
    ...grpcAnswer("mobile-orders"),
    wait(0.6),
    // Many calls at once, as streams of the same connection.
    ...together("orders-payments", "request", ["stream-3", "stream-5", "stream-7"], T.hop),
    work("payments", 0.4),
    ...together("orders-payments", "response", ["payment", "payment", "payment"], T.hop, true),
    status("orders", "info", badge("multiplexed")),
    wait(1.2),
  ];
}

function frontEnd(): Beat[] {
  return [
    signal("proto-web", T.built),
    work("web", 0.4),
    status("web", "info", badge("typed-client")),
    wait(0.4),
    ...webCall({ ask: ["get-order-web", "get-order-grpc"], answer: "order-web" }),
    work("web", 0.4),
    status("web", "info", badge("devtools")),
    wait(1.2),
  ];
}

// ----- Scenarios -------------------------------------------------------------------------------

function straightToServer(): Beat[] {
  return [
    send("web-orders", "request", { message: "preflight-direct", duration: T.leg + 0.2 }),
    work("orders", 0.4),
    send("web-orders", "error", {
      message: "preflight-blocked",
      back: true,
      duration: T.leg + 0.2,
    }),
    work("web", 0.6, { tone: "error" }),
    status("web", "error", badge("blocked")),
    wait(0.4),
    status("orders", "warning", badge("unsupported")),
    wait(1.2),
  ];
}

function numberReused(): Beat[] {
  return [
    work("proto", 0.6, { tone: "warning" }),
    status("proto", "warning", badge("field-reused")),
    signal("proto-orders", T.built),
    work("orders", 0.4),
    send("mobile-orders", "request", { message: "get-1043", duration: T.leg }),
    work("orders", 0.3),
    send("mobile-orders", "response", {
      message: "order-1043-field-3",
      back: true,
      duration: T.leg,
    }),
    work("mobile", 0.6, { tone: "error" }),
    status("mobile", "error", badge("note-coupon")),
    wait(1.2),
  ];
}

function reservedInstead(): Beat[] {
  return [
    work("proto", 0.6),
    status("proto", "info", badge("reserved")),
    signal("proto-orders", T.built),
    work("orders", 0.4),
    send("mobile-orders", "request", { message: "get-1043", duration: T.leg }),
    work("orders", 0.3),
    send("mobile-orders", "response", {
      message: "order-1043-field-5",
      back: true,
      duration: T.leg,
    }),
    work("mobile", 0.4),
    status("mobile", "info", badge("note-empty")),
    wait(1.2),
  ];
}

// ----- The module ----------------------------------------------------------------------------

/** The whole scene: steps that light only a few parts still keep the same camera. */
const ALL = ["proto", "web", "mobile", "envoy", "orders", "payments"];

const scene = (focus: string[], beats: Beat[]) => ({ focus, frame: ALL, beats });

const BROWSER = ["web", "envoy", "orders"];

export const grpcWebModule: LearningModule = {
  id: "grpc-web",
  layout,
  chapters: [{ id: "grpc" }, { id: "browser" }, { id: "practice" }],
  steps: [
    {
      id: "contract",
      chapterId: "grpc",
      scene: scene(["proto", "web", "orders", "payments"], contract()),
    },
    { id: "on-the-wire", chapterId: "grpc", scene: scene(["mobile", "orders"], onTheWire()) },
    { id: "through-a-proxy", chapterId: "browser", scene: scene(BROWSER, throughAProxy()) },
    { id: "cors", chapterId: "browser", scene: scene(BROWSER, cors()) },
    {
      id: "errors-deadlines",
      chapterId: "browser",
      scene: scene(BROWSER, errorsAndDeadlines()),
    },
    { id: "server-streaming", chapterId: "browser", scene: scene(BROWSER, serverStreaming()) },
    {
      id: "inside-backend",
      chapterId: "practice",
      scene: scene(["mobile", "orders", "payments"], insideTheBackend()),
    },
    {
      id: "front-end",
      chapterId: "practice",
      scene: scene(["proto", "web", "envoy", "orders"], frontEnd()),
    },
  ],
  scenarios: [
    {
      id: "no-proxy",
      branchesFromStepId: "through-a-proxy",
      steps: [{ id: "straight-to-server", scene: scene(["web", "orders"], straightToServer()) }],
    },
    {
      id: "field-reused",
      branchesFromStepId: "contract",
      steps: [
        {
          id: "number-reused",
          scene: scene(["proto", "mobile", "orders"], numberReused()),
        },
        {
          id: "reserved-instead",
          scene: scene(["proto", "mobile", "orders"], reservedInstead()),
        },
      ],
    },
  ],
};
