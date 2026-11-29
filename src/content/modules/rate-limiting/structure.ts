import type { Beat, ComponentStatus, SceneLayout, StatusTone } from "@/lib/scene-spec";
import { badge, send, signal, stage, status, timed, wait, work, type TimedBeat } from "../beats";
import type { LearningModule } from "../types";

/**
 * Rate Limiting, a fair share for every caller: scene layout, steps and scenarios.
 * Source of truth for the content: docs/modules/rate-limiting.md (approved 2026-11-29).
 * The text lives in ./text (server only). Badges show the (illustrative) real values; playback
 * compresses time.
 */

const GATEWAY_STAGES = [
  { id: "rate-limit", label: "Rate limit" },
  { id: "route", label: "Route" },
];
const TOKENS = 5;
const token = (i: number) => `token-${i}`;

const layout: SceneLayout = {
  components: [
    { id: "shopper", kind: "client", label: "Shopper", role: "Client", position: [-8, 0, -3.5] },
    { id: "app", kind: "mobile", label: "Shopper app", role: "Client", position: [-8, 0, 0] },
    { id: "bot", kind: "client", label: "Scraper bot", role: "Client", position: [-8, 0, 3.5] },
    {
      id: "gateway",
      kind: "gateway",
      label: "API gateway",
      role: "Edge component",
      position: [-1.5, 0, 0],
      stages: GATEWAY_STAGES,
    },
    {
      id: "gateway-b",
      kind: "gateway",
      label: "Gateway copy",
      role: "Edge component",
      position: [-1.5, 0, 5],
      stages: GATEWAY_STAGES,
      // Above, the wire from the bot to the first gateway would cross it.
      labelPlacement: "below",
    },
    {
      id: "bucket",
      kind: "bucket",
      label: "Token bucket",
      role: "Rate-limit state",
      position: [-1.5, 0, -4.5],
      stages: Array.from({ length: TOKENS }, (_, i) => ({ id: token(i), label: `Token ${i + 1}` })),
    },
    {
      id: "counter-store",
      kind: "cache",
      label: "Counter store",
      role: "Shared store",
      position: [3, 0, -4.5],
    },
    {
      id: "products",
      kind: "service",
      label: "Products",
      role: "Backend service",
      position: [5, 0, 0.5],
      // Above, the dashed wires to the Counter store would cross it.
      labelPlacement: "below",
    },
  ],
  connections: [
    { id: "shopper-gateway", from: "shopper", to: "gateway" },
    { id: "app-gateway", from: "app", to: "gateway" },
    { id: "bot-gateway", from: "bot", to: "gateway" },
    { id: "bot-gateway-b", from: "bot", to: "gateway-b", hidden: true },
    { id: "gateway-products", from: "gateway", to: "products" },
    { id: "gateway-b-products", from: "gateway-b", to: "products", hidden: true },
    { id: "gateway-bucket", from: "gateway", to: "bucket", style: "dashed", hidden: true },
    { id: "store-bucket", from: "counter-store", to: "bucket", style: "dashed", hidden: true },
    { id: "gateway-store", from: "gateway", to: "counter-store", style: "dashed", hidden: true },
    {
      id: "gateway-b-store",
      from: "gateway-b",
      to: "counter-store",
      style: "dashed",
      hidden: true,
    },
  ],
};

type Caller = "shopper" | "app" | "bot";
type Gateway = "gateway" | "gateway-b";

/** Travel times (one way) and how long things take, compressed. */
const T = { caller: 0.6, products: 0.45, check: 0.2, store: 0.3 } as const;
/** How long Products takes to answer: normally, and when the bot floods it. */
const SERVE = { normal: 0.3, flooded: 1.1 } as const;

const MESSAGE: Readonly<Record<Caller, string>> = {
  shopper: "get-products-shopper",
  app: "get-products-app",
  bot: "get-products-bot",
};

/** A packet that doesn't hold up the beats after it (for `timed`). */
const packet = (
  connection: string,
  flow: "request" | "response" | "error",
  message: string,
  { back = false, duration }: { back?: boolean; duration: number },
) => send(connection, flow, { message, back, duration, next: 0 });

// ----- Token bucket state ------------------------------------------------------------------

type Owner = "app" | "bot";

/** The bucket's status with `left` tokens: the top ones are used up, the badge counts. */
function bucketStatus(owner: Owner, left: number): ComponentStatus {
  const used = Array.from({ length: TOKENS - left }, (_, i) => token(left + i));
  return {
    tone: left === 0 ? "warning" : "info",
    badge: left === 0 ? badge(`${owner}-empty`) : badge(`${owner}-tokens`, left),
    ...(used.length ? { used } : {}),
  };
}

function bucket(owner: Owner, left: number): Beat {
  const { tone, badge: shown, used } = bucketStatus(owner, left);
  return status("bucket", tone, shown, used);
}

// ----- One request through the gateway -------------------------------------------------------

interface Call {
  /** When the request leaves the caller. */
  readonly at: number;
  readonly from: Caller;
  readonly gateway?: Gateway;
  readonly allowed: boolean;
  /** Instant beats (badges) at the moment the gateway decides. */
  readonly decide?: readonly Beat[];
  /** Instant beats when the answer (or the 429) is back at the caller. */
  readonly back?: readonly Beat[];
  /** How the gateway checks: a glow (default), a look at the bucket, or the shared store. */
  readonly check?: "glow" | "bucket" | "store";
  readonly serve?: number;
  readonly message?: string;
  readonly reject?: string;
}

/** Times of one call: when it reaches the gateway, decides, and is back at the caller. */
function callTimes(call: Call) {
  const atGateway = call.at + T.caller;
  const check = call.check ?? "glow";
  const decided = atGateway + (check === "store" ? 2 * T.store : T.check);
  const backAtGateway = call.allowed
    ? decided + 2 * T.products + (call.serve ?? SERVE.normal)
    : decided;
  return { atGateway, decided, backAtCaller: backAtGateway + T.caller, backAtGateway };
}

function request(call: Call): TimedBeat[] {
  const gw = call.gateway ?? "gateway";
  const toGateway = `${call.from}-${gw}`;
  const toProducts = `${gw}-products`;
  const { atGateway, decided, backAtGateway, backAtCaller } = callTimes(call);
  const events: TimedBeat[] = [
    {
      at: call.at,
      beat: packet(toGateway, "request", call.message ?? MESSAGE[call.from], {
        duration: T.caller,
      }),
    },
  ];
  switch (call.check ?? "glow") {
    case "glow":
      events.push({
        at: atGateway,
        beat: work(gw, T.check, { tone: call.allowed ? "active" : "error" }),
      });
      break;
    case "bucket":
      events.push({ at: atGateway, beat: signal("gateway-bucket", T.check) });
      break;
    case "store": {
      const store = `${gw}-store`;
      events.push(
        { at: atGateway, beat: packet(store, "request", "take-token", { duration: T.store }) },
        // The bucket lives in the store now: its wire lights as the token is taken.
        { at: atGateway + T.store - 0.05, beat: signal("store-bucket", 0.1) },
        {
          at: atGateway + T.store,
          beat: packet(store, "response", call.allowed ? "token-ok" : "token-none", {
            back: true,
            duration: T.store,
          }),
        },
      );
      break;
    }
  }
  // A store check decides when the store answers; the badges change as the store does.
  const decideAt = call.check === "store" ? atGateway + T.store : atGateway;
  events.push(...(call.decide ?? []).map((beat) => ({ at: decideAt, beat })));
  if (call.allowed) {
    const serve = call.serve ?? SERVE.normal;
    events.push(
      {
        at: decided,
        beat: packet(toProducts, "request", MESSAGE[call.from], { duration: T.products }),
      },
      {
        at: decided + T.products + serve,
        beat: packet(toProducts, "response", "products-ok", { back: true, duration: T.products }),
      },
      {
        at: backAtGateway,
        beat: packet(toGateway, "response", "products-ok", { back: true, duration: T.caller }),
      },
    );
  } else {
    events.push({
      at: decided,
      beat: packet(toGateway, "error", call.reject ?? "too-many", {
        back: true,
        duration: T.caller,
      }),
    });
  }
  events.push(...(call.back ?? []).map((beat) => ({ at: backAtCaller, beat })));
  return events;
}

/** Waits until every call has come back, plus a short hold. */
function settle(calls: readonly Call[], events: readonly TimedBeat[], hold = 0.6): Beat[] {
  const end = Math.max(...calls.map((call) => callTimes(call).backAtCaller));
  const last = Math.max(...events.map((event) => event.at));
  return [...timed(events), wait(Math.max(0, end - last) + hold)];
}

function run(calls: readonly Call[], extra: readonly TimedBeat[] = [], hold?: number): Beat[] {
  const events = [...calls.flatMap(request), ...extra];
  return settle(calls, events, hold);
}

const tone = (warning: boolean): StatusTone => (warning ? "warning" : "info");

// ----- Chapter 1: Why limit -------------------------------------------------------------------

const BOT_EVERY = 0.3;
const FLOOD = 10;

function noLimit(): Beat[] {
  const calls: Call[] = Array.from({ length: FLOOD }, (_, i) => ({
    at: i * BOT_EVERY,
    from: "bot",
    allowed: true,
    serve: SERVE.flooded,
  }));
  calls.push({
    at: 1.65,
    from: "shopper",
    allowed: true,
    serve: SERVE.flooded,
    back: [status("shopper", "warning", badge("slow-answer"))],
  });
  const flooded = callTimes(calls[3]!).decided + T.products;
  return run(calls, [{ at: flooded, beat: status("products", "warning", badge("flooded")) }]);
}

function perCaller(): Beat[] {
  const calls: Call[] = Array.from({ length: FLOOD }, (_, i) => {
    const allowed = i < 5;
    return {
      at: i * BOT_EVERY,
      from: "bot",
      allowed,
      decide: allowed ? [status("gateway", "info", badge("bot-count", i + 1))] : [],
      back: allowed ? [] : [status("bot", "error", badge("rejected", i - 4))],
    };
  });
  calls.push({
    at: 1.65,
    from: "shopper",
    allowed: true,
    back: [status("shopper", "info", badge("fast-answer"))],
  });
  return [
    status("products", "info", badge("steady")),
    stage("gateway", "rate-limit", 0.9),
    wait(0.2),
    ...run(calls),
  ];
}

// ----- Chapter 2: How to count ----------------------------------------------------------------

function fixedWindow(): Beat[] {
  const every = 0.55;
  const calls: Call[] = Array.from({ length: 6 }, (_, i) => {
    const allowed = i < 5;
    return {
      at: i * every,
      from: "bot",
      allowed,
      reject: "too-many-window",
      decide: allowed ? [status("gateway", "info", badge("window-count", i + 1))] : [],
      back: allowed ? [] : [status("bot", "error", badge("rejected", 1))],
    };
  });
  const reset = callTimes(calls[5]!).backAtCaller + 0.6;
  calls.push({
    at: reset + 0.6,
    from: "bot",
    allowed: true,
    decide: [status("gateway", "info", badge("window-count", 1))],
    back: [status("bot", null)],
  });
  return run(calls, [{ at: reset, beat: status("gateway", "info", badge("new-window", 0)) }]);
}

function windowEdge(): Beat[] {
  const every = 0.25;
  const edge = 5 * every + 0.35;
  const calls: Call[] = Array.from({ length: 10 }, (_, i) => {
    const second = i >= 5;
    const n = (i % 5) + 1;
    return {
      at: i * every + (second ? 0.35 : 0),
      from: "bot",
      allowed: true,
      decide: [status("gateway", "info", badge(second ? "new-window" : "last-second", n))],
    };
  });
  const arrivals: TimedBeat[] = calls.map((call, i) => ({
    at: callTimes(call).decided + T.products,
    beat:
      i === FLOOD - 1
        ? status("products", "warning", badge("twice-the-limit"))
        : status("products", tone(i >= 5), badge("in-a-second", i + 1)),
  }));
  return run(calls, [
    { at: edge + T.caller - 0.05, beat: status("gateway", "info", badge("new-window", 0)) },
    ...arrivals,
  ]);
}

const TOKEN_EVERY = 0.3;
/** On-screen time for one refill (really 2 seconds). */
const REFILL = 1.1;

function tokenBucket(): Beat[] {
  let left = TOKENS;
  let rejected = 0;
  const screen = (start: number): Call[] =>
    Array.from({ length: 4 }, (_, i) => {
      const allowed = left > 0;
      if (allowed) left--;
      else rejected++;
      return {
        at: start + i * TOKEN_EVERY,
        from: "app",
        allowed,
        check: "bucket",
        decide: [bucket("app", left)],
        back: allowed ? [] : [status("app", "error", badge("rejected", rejected))],
      };
    });
  const first = screen(0);
  const refillAt = callTimes(first[3]!).decided + REFILL;
  left += 1; // one token back
  const second = screen(refillAt + 0.6);
  const lastRefill = callTimes(second[3]!).decided + REFILL;
  return [
    bucket("app", TOKENS),
    wait(0.3),
    ...run(
      [...first, ...second],
      [
        { at: refillAt, beat: bucket("app", 2) },
        { at: lastRefill, beat: bucket("app", 1) },
      ],
      0.8,
    ),
  ];
}

// ----- Chapter 3: In practice ------------------------------------------------------------------

function tellingTheClient(): Beat[] {
  const call: Call = {
    at: 0,
    from: "bot",
    allowed: false,
    check: "bucket",
    back: [status("bot", "error", badge("retry-in"))],
  };
  return [
    bucket("bot", 0),
    wait(0.3),
    ...run([call], [{ at: callTimes(call).backAtCaller + REFILL, beat: bucket("bot", 1) }], 0.8),
  ];
}

function manyCopies(): Beat[] {
  let left = TOKENS;
  const calls: Call[] = Array.from({ length: 8 }, (_, i) => {
    const allowed = left > 0;
    if (allowed) left--;
    const decide: Beat[] = [bucket("bot", left)];
    return {
      at: i * 0.45,
      from: "bot",
      gateway: i % 2 === 0 ? "gateway" : "gateway-b",
      allowed,
      check: "store",
      decide,
      back: allowed ? [] : [status("bot", "error", badge("rejected", i - 4))],
    };
  });
  const arrivals: TimedBeat[] = calls
    .filter((call) => call.allowed)
    .map((call, i) => ({
      at: callTimes(call).decided + T.products,
      beat: status("products", "info", badge("bot-requests", i + 1)),
    }));
  return [
    status("counter-store", "info", badge("shared")),
    bucket("bot", TOKENS),
    signal("store-bucket", 0.6),
    ...run(calls, arrivals),
  ];
}

function waitAsTold(): Beat[] {
  const first: Call = {
    at: 0,
    from: "app",
    allowed: false,
    check: "bucket",
    message: "load-more",
    back: [status("app", "warning", badge("notice"))],
  };
  const refillAt = callTimes(first).backAtCaller + 0.2;
  const second: Call = {
    at: refillAt + REFILL,
    from: "app",
    allowed: true,
    check: "bucket",
    message: "load-more",
    decide: [bucket("app", 0)],
    back: [status("app", "info", badge("loaded"))],
  };
  return [
    bucket("app", 0),
    wait(0.3),
    ...run([first, second], [{ at: refillAt + REFILL - 0.3, beat: bucket("app", 1) }], 0.8),
  ];
}

// ----- Scenarios ------------------------------------------------------------------------------

function retryAtOnce(): Beat[] {
  const attempts = 6;
  const calls: Call[] = [];
  let at = 0;
  for (let i = 0; i < attempts; i++) {
    const call: Call = {
      at,
      from: "app",
      allowed: false,
      check: "bucket",
      message: "load-more",
      decide: [status("gateway", "warning", badge("wasted-checks", i + 1))],
      back: [status("app", "error", badge("rejected", i + 1))],
    };
    calls.push(call);
    at = callTimes(call).backAtCaller; // retries the moment the 429 arrives
  }
  const refillAt = at - 0.4;
  calls.push({
    at,
    from: "app",
    allowed: true,
    check: "bucket",
    message: "load-more",
    decide: [bucket("app", 0)],
    back: [status("app", "info", badge("loaded-after", attempts))],
  });
  return [bucket("app", 0), wait(0.3), ...run(calls, [{ at: refillAt, beat: bucket("app", 1) }])];
}

function twiceTheLimit(): Beat[] {
  const allowed: Record<Gateway, number> = { gateway: 0, "gateway-b": 0 };
  let through = 0;
  const calls: Call[] = Array.from({ length: 12 }, (_, i) => {
    const gw: Gateway = i % 2 === 0 ? "gateway" : "gateway-b";
    const ok = allowed[gw] < 5;
    if (ok) allowed[gw]++;
    return {
      at: i * 0.3,
      from: "bot",
      gateway: gw,
      allowed: ok,
      decide: ok ? [status(gw, "info", badge("allowed", allowed[gw]))] : [],
    };
  });
  const arrivals: TimedBeat[] = calls
    .filter((call) => call.allowed)
    .map((call) => {
      through++;
      return {
        at: callTimes(call).decided + T.products,
        beat: status("products", tone(through > 5), badge("bot-requests", through)),
      };
    });
  return run(calls, arrivals);
}

// ----- The module ----------------------------------------------------------------------------

const CH1 = ["shopper", "bot", "gateway", "products"];
const BUCKET = ["app", "gateway", "bucket", "products"];
const COPIES = ["bot", "gateway", "gateway-b", "counter-store", "bucket", "products"];

export const rateLimitingModule: LearningModule = {
  id: "rate-limiting",
  layout,
  chapters: [{ id: "why-limit" }, { id: "counting" }, { id: "in-practice" }],
  steps: [
    { id: "no-limit", chapterId: "why-limit", scene: { focus: CH1, beats: noLimit() } },
    { id: "per-caller", chapterId: "why-limit", scene: { focus: CH1, beats: perCaller() } },
    {
      id: "fixed-window",
      chapterId: "counting",
      scene: { focus: ["bot", "gateway", "products"], beats: fixedWindow() },
    },
    {
      id: "window-edge",
      chapterId: "counting",
      scene: { focus: ["bot", "gateway", "products"], beats: windowEdge() },
    },
    { id: "token-bucket", chapterId: "counting", scene: { focus: BUCKET, beats: tokenBucket() } },
    {
      id: "telling-the-client",
      chapterId: "in-practice",
      scene: { focus: ["bot", "gateway", "bucket"], beats: tellingTheClient() },
    },
    { id: "many-copies", chapterId: "in-practice", scene: { focus: COPIES, beats: manyCopies() } },
    { id: "front-end", chapterId: "in-practice", scene: { focus: BUCKET, beats: waitAsTold() } },
  ],
  scenarios: [
    {
      id: "ignores-429",
      branchesFromStepId: "telling-the-client",
      steps: [
        {
          id: "retry-at-once",
          scene: { focus: ["app", "gateway", "bucket"], beats: retryAtOnce() },
        },
        { id: "wait-as-told", scene: { focus: BUCKET, beats: waitAsTold() } },
      ],
    },
    {
      id: "each-copy-alone",
      branchesFromStepId: "many-copies",
      steps: [
        {
          id: "twice-the-limit",
          scene: {
            focus: ["bot", "gateway", "gateway-b", "products"],
            beats: twiceTheLimit(),
          },
        },
      ],
    },
  ],
};
