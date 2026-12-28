import gsap from "gsap";
import {
  type ActivityTone,
  BEAT_DEFAULTS,
  type BoardLook,
  type ComponentStage,
  type ComponentStatus,
  type LinkState,
  type FlowKind,
  type StatusBadge,
  type StatusTone,
  type StepScene,
} from "@/lib/scene-spec";

/*
 * Beats → GSAP timeline compiler (ADR-0003, ADR-0008).
 *
 * GSAP never touches three.js objects directly. It tweens plain "channel" objects; the scene
 * reads them every frame. That keeps the timeline testable without WebGL, and keeps per-frame
 * values out of React state (ADR-0004).
 */

/** Per-frame state of one packet (one `packet` beat). */
export interface PacketChannel {
  readonly id: string;
  readonly connection: string;
  readonly flow: FlowKind;
  readonly reverse: boolean;
  /** Message id (module text) to show when the packet is inspected. */
  readonly message: string | undefined;
  /** 0 at the start of the route, 1 at the end (in travel direction). */
  progress: number;
  /** 0 hidden, 1 visible. */
  opacity: number;
}

export interface StageChannel {
  activity: number;
  tone: ActivityTone;
  /** 1 while a status marks the stage used up (its parts fade), else 0. */
  used: number;
}

/** Per-frame state of one scene component. */
export interface ComponentChannel {
  /** 0 idle, 1 busy (a `process` beat). Drives the glow. */
  activity: number;
  /** Colour of the busy glow. */
  tone: ActivityTone;
  /** Persistent condition set by `status` beats ("none" when healthy). */
  status: StatusTone | "none";
  /**
   * Badge set by `status` beats, as an index into `badges` (0 = none). GSAP animates numbers
   * and strings, not objects, so the channel holds an index.
   */
  badge: number;
  readonly badges: readonly (StatusBadge | undefined)[];
  /** Label of the stage currently busy ("" when none); shown as a badge. */
  stageLabel: string;
  /**
   * What a board part shows, as an index in `looks` (0: its resting look). A number, because
   * GSAP takes a look such as "orange" for a colour and rewrites it.
   */
  look: number;
  readonly looks: readonly (BoardLook | undefined)[];
  readonly stages: Readonly<Record<string, StageChannel>>;
}

/** The badge a component shows now (`undefined` when none). Its text depends on the language. */
export function badgeOf(channel: ComponentChannel): StatusBadge | undefined {
  return channel.badges[channel.badge];
}

/** What a board part shows now, or undefined for its resting look. */
export function lookOf(channel: ComponentChannel): BoardLook | undefined {
  return channel.looks[channel.look];
}

export interface WireChannel {
  /** 1 while a `link` beat holds the connection open, else 0. */
  open: number;
  /** 1 while a `link` beat marks the connection broken, else 0. */
  broken: number;
  /** 0 idle, 1 lit (a `signal` beat). */
  activity: number;
  /**
   * The colour while a step's packets use the connection: "error" from the moment an error
   * leaves until the next normal packet, otherwise the step's calm colour (see `calmFlow`).
   */
  flow: FlowKind;
}

/** The X-ray lens of a board, in board units. */
export interface LensChannel {
  x: number;
  y: number;
  /** 1 while it is on the board, else 0. */
  visible: number;
}

export interface SceneChannels {
  readonly lens: LensChannel;
  readonly packets: readonly PacketChannel[];
  readonly components: Readonly<Record<string, ComponentChannel>>;
  readonly wires: Readonly<Record<string, WireChannel>>;
}

export interface StepSpan {
  readonly start: number;
  readonly end: number;
  /** When each badge of the step's `status` beats appears, in beat order. */
  readonly badgeTimes: readonly number[];
}

export interface CompiledTimeline {
  /** Paused master timeline containing every step, labelled `step-<index>`. */
  readonly timeline: gsap.core.Timeline;
  readonly channels: SceneChannels;
  readonly steps: readonly StepSpan[];
}

export interface CompileOptions {
  /** Packets jump between stations and glows switch instead of fading. */
  readonly reducedMotion?: boolean;
}

/** Quiet time before the first beat of a step, so a step change reads before motion starts. */
export const STEP_LEAD_IN = 0.3;
/** Quiet time after the last beat, so the final state is visible before the step ends. */
export const STEP_HOLD = 0.5;
const GLOW_FADE = 0.25;
/** How far along its route a lost packet gets before it vanishes. */
const LOST_AT = 0.5;

const jump = (progress: number) => (progress < 0.5 ? 0 : 1);

/**
 * A connection's colour in a step while nothing goes wrong: its first normal packet's. One
 * colour per step, so requests and responses don't make it flicker.
 */
function calmFlow(scene: StepScene, connection: string): FlowKind {
  for (const beat of scene.beats) {
    if (beat.type === "packet" && beat.connection === connection && beat.flow !== "error") {
      return beat.flow;
    }
  }
  return "request";
}

export function stepLabel(index: number) {
  return `step-${index}`;
}

/** What the timeline needs to know about a 3D scene or a board. */
export interface TimelineLayout {
  readonly components: readonly {
    readonly id: string;
    readonly stages?: readonly ComponentStage[];
  }[];
  readonly connections: readonly { readonly id: string }[];
}

export function compileTimeline(
  layout: TimelineLayout,
  steps: readonly { readonly scene: StepScene }[],
  { reducedMotion = false }: CompileOptions = {},
): CompiledTimeline {
  const timeline = gsap.timeline({ paused: true });
  // Detach from GSAP's global root: the timeline is driven only through its controller, and a
  // detached timeline is garbage-collected with the studio instead of living in the root.
  gsap.globalTimeline.remove(timeline);

  const badges: (StatusBadge | undefined)[] = [undefined];
  const badgeKeys = [""];
  const badge = (value: StatusBadge | undefined) => {
    if (!value) return 0;
    const key = `${value.id}#${value.count ?? ""}`;
    const index = badgeKeys.indexOf(key);
    if (index !== -1) return index;
    badges.push(value);
    return badgeKeys.push(key) - 1;
  };
  const looks: (BoardLook | undefined)[] = [undefined];
  const lookIndex = (value: BoardLook | undefined) => {
    const index = looks.indexOf(value);
    return index !== -1 ? index : looks.push(value) - 1;
  };
  const components: Record<string, ComponentChannel> = Object.fromEntries(
    layout.components.map((component) => [
      component.id,
      {
        activity: 0,
        tone: "active",
        status: "none",
        badge: 0,
        badges,
        stageLabel: "",
        // The start of the timeline is not rendered before the playhead first moves.
        look: lookIndex(steps[0]?.scene.initial?.looks?.[component.id]),
        looks,
        stages: Object.fromEntries(
          (component.stages ?? []).map((stage) => [
            stage.id,
            { activity: 0, tone: "active", used: 0 },
          ]),
        ),
      } satisfies ComponentChannel,
    ]),
  );
  const wires: Record<string, WireChannel> = Object.fromEntries(
    layout.connections.map((connection) => [
      connection.id,
      { activity: 0, open: 0, broken: 0, flow: "request" } satisfies WireChannel,
    ]),
  );
  const lens: LensChannel = { x: 0, y: 0, visible: 0 };
  const packets: PacketChannel[] = [];
  const spans: StepSpan[] = [];
  const travelEase = reducedMotion ? jump : "power1.inOut";
  const fade = reducedMotion ? 0 : GLOW_FADE;
  const at = (target: object, vars: gsap.TweenVars, time: number) =>
    timeline.set(target, { ...vars, immediateRender: false }, time);

  const componentAt = (id: string, stepIndex: number) => {
    const channel = components[id];
    if (!channel) throw new Error(`Unknown component "${id}" in step ${stepIndex}.`);
    return channel;
  };
  const wireAt = (id: string, stepIndex: number) => {
    const wire = wires[id];
    if (!wire) throw new Error(`Unknown connection "${id}" in step ${stepIndex}.`);
    return wire;
  };
  /** Fades `target.activity` up, holds, and fades it down within [time, time + duration]. */
  /** Sets a component's status, badge and used-up stages at `time`. */
  const setStatus = (
    channel: ComponentChannel,
    status: ComponentStatus | null | undefined,
    time: number,
  ) => {
    at(channel, { status: status?.tone ?? "none", badge: badge(status?.badge) }, time);
    for (const [stageId, stage] of Object.entries(channel.stages)) {
      at(stage, { used: status?.used?.includes(stageId) ? 1 : 0 }, time);
    }
  };

  /** Sets a connection's lasting state at `time`. */
  const setLink = (wire: WireChannel, state: LinkState | null | undefined, time: number) =>
    at(wire, { open: state === "open" ? 1 : 0, broken: state === "broken" ? 1 : 0 }, time);

  const pulse = (target: { activity: number }, time: number, duration: number) => {
    const fadeTime = Math.min(fade, duration / 3);
    timeline.to(target, { activity: 1, duration: fadeTime, ease: "power1.out" }, time);
    timeline.to(
      target,
      { activity: 0, duration: fadeTime, ease: "power1.in" },
      time + duration - fadeTime,
    );
  };

  let time = 0;
  steps.forEach((step, stepIndex) => {
    const start = time;
    timeline.addLabel(stepLabel(stepIndex), start);

    // Every step starts from a clean slate plus its declared initial state, so jumping to
    // any step shows the same thing as playing up to it.
    for (const [id, channel] of Object.entries(components)) {
      setStatus(channel, step.scene.initial?.status?.[id], start);
      at(channel, { look: lookIndex(step.scene.initial?.looks?.[id]) }, start);
    }
    for (const [id, wire] of Object.entries(wires)) {
      setLink(wire, step.scene.initial?.links?.[id], start);
      at(wire, { flow: calmFlow(step.scene, id) }, start);
    }
    at(lens, { visible: 0 }, start);
    let lensShown = false;
    time += STEP_LEAD_IN;
    let last = time;
    const badgeTimes: number[] = [];

    step.scene.beats.forEach((beat, beatIndex) => {
      switch (beat.type) {
        case "packet": {
          const duration = beat.duration ?? BEAT_DEFAULTS.packet;
          const wire = wireAt(beat.connection, stepIndex);
          const flow = beat.flow === "error" ? "error" : calmFlow(step.scene, beat.connection);
          at(wire, { flow }, time);
          const packet: PacketChannel = {
            id: `${stepIndex}:${beatIndex}`,
            connection: beat.connection,
            flow: beat.flow,
            reverse: beat.reverse ?? false,
            message: beat.message,
            progress: 0,
            opacity: 0,
          };
          packets.push(packet);
          at(packet, { opacity: 1, progress: 0 }, time);
          if (!beat.stay) {
            const progress = beat.lost ? LOST_AT : 1;
            timeline.to(packet, { progress, duration, ease: travelEase }, time);
          }
          at(packet, { opacity: 0 }, time + duration);
          // Overlapping packets: the step still lasts until the last one arrives.
          last = Math.max(last, time + duration);
          time += beat.next ?? duration;
          break;
        }
        case "process": {
          const duration = beat.duration ?? BEAT_DEFAULTS.process;
          const channel = componentAt(beat.component, stepIndex);
          const tone = beat.tone ?? "active";
          if (beat.stage) {
            const stage = channel.stages[beat.stage];
            if (!stage) throw new Error(`Unknown stage "${beat.stage}" in step ${stepIndex}.`);
            const label =
              layout.components
                .find((component) => component.id === beat.component)
                ?.stages?.find((candidate) => candidate.id === beat.stage)?.label ?? beat.stage;
            at(stage, { tone }, time);
            at(channel, { stageLabel: label }, time);
            pulse(stage, time, duration);
            at(channel, { stageLabel: "" }, time + duration);
          } else {
            at(channel, { tone }, time);
            pulse(channel, time, duration);
          }
          time += duration;
          break;
        }
        case "signal": {
          const duration = beat.duration ?? BEAT_DEFAULTS.signal;
          pulse(wireAt(beat.connection, stepIndex), time, duration);
          time += duration;
          break;
        }
        case "status": {
          const channel = componentAt(beat.component, stepIndex);
          for (const stageId of beat.status?.used ?? []) {
            if (!channel.stages[stageId]) {
              throw new Error(`Unknown stage "${stageId}" in step ${stepIndex}.`);
            }
          }
          setStatus(channel, beat.status, time);
          if (beat.status?.badge) badgeTimes.push(time);
          break;
        }
        case "link":
          setLink(wireAt(beat.connection, stepIndex), beat.state, time);
          break;
        case "look":
          at(componentAt(beat.component, stepIndex), { look: lookIndex(beat.look) }, time);
          break;
        case "lens": {
          if (!beat.to) {
            at(lens, { visible: 0 }, time);
            lensShown = false;
            break;
          }
          const [x, y] = beat.to;
          const duration = beat.duration ?? BEAT_DEFAULTS.lens;
          if (lensShown) timeline.to(lens, { x, y, duration, ease: travelEase }, time);
          else at(lens, { x, y, visible: 1 }, time);
          lensShown = true;
          time += duration;
          break;
        }
        case "wait":
          time += beat.duration;
          break;
      }
    });

    time = Math.max(time, last) + STEP_HOLD;
    spans.push({ start, end: time, badgeTimes });
  });

  // Make sure the timeline is as long as the last hold, even if it ends with a wait.
  timeline.set({}, {}, time);

  return { timeline, channels: { packets, components, wires, lens }, steps: spans };
}
