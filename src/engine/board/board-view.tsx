"use client";

import gsap from "gsap";
import {
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type Ref,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  ActivityTone,
  BoardBox,
  BoardLayout,
  BoardLook,
  Point2,
  StatusBadge,
} from "@/lib/scene-spec";
import type { Padding } from "../scene/framing";
import {
  createLabelElements,
  LabelLayer,
  type LabelElements,
  measureStates,
  moveLabel,
  type PartLabel,
  sizeOf,
  updateBadge,
} from "../scene/label-layer";
import { DEFAULT_SPOTS, placeLabels, type Rect, type TextSize } from "../scene/label-layout";
import { SCENE_PALETTES, type SceneTheme } from "../scene/palette";
import { type ComponentChannel, lookOf, type SceneChannels } from "../timeline";
import { BOARD_PALETTES } from "./colours";
import { BoardDrawingContent, useDrawings } from "./drawings";
import {
  around,
  type BoardCamera,
  boardLabelToPlace,
  boardRoute,
  fitBoard,
  keepInView,
  labelPoint,
  pointAlong,
  toBoard,
  toScreen,
  zoomAt,
} from "./geometry";

export interface BoardViewHandle {
  /** Shows the current state of the timeline. */
  draw(): void;
  /** Back to the view of the current step. */
  reset(): void;
}

export interface BoardViewProps {
  readonly ref?: Ref<BoardViewHandle>;
  readonly layout: BoardLayout;
  readonly channels: SceneChannels;
  readonly theme: SceneTheme;
  readonly labels: readonly PartLabel[];
  /** Parts shown dimmed (out of focus). */
  readonly dimmed: ReadonlySet<string>;
  /** Connections that packets use in the current step. */
  readonly flowing: ReadonlySet<string>;
  readonly selectedId: string | null;
  readonly hoveredId: string | null;
  /** Every part in its resting look, whatever the timeline says (explore mode). */
  readonly resting: boolean;
  /** Ease camera moves (false for reduced motion). */
  readonly smooth: boolean;
  /** The parts to show, and a number that changes whenever the view should return to them. */
  readonly frame: readonly BoardBox[];
  readonly arrival: number;
  readonly padding: (view: TextSize) => Padding;
  /** Badge texts at each moment of the step, by part id. */
  readonly states: readonly Readonly<Record<string, string>>[];
  readonly formatBadge: (badge: StatusBadge) => string;
  /** Canvas areas labels stay out of, relative to the canvas. */
  readonly controls: () => readonly Rect[];
  readonly description: string;
  readonly lensLabel: string;
  readonly onSelect: (id: string | null) => void;
  readonly onHover: (id: string | null) => void;
  /** A travelling square that carries a message was clicked. */
  readonly onInspectMessage: (messageId: string) => void;
  /** The learner takes the lens. */
  readonly onLensGrab: () => void;
}

const LENS_RADIUS = 80;
const LENS_STEP = 12;
/** A pointer that moves less than this (CSS pixels) is a click, not a drag. */
const DRAG_FROM = 4;
const CAMERA_MOVE = 0.6;
const RING_GAP = 9;
/** Strength of the ring a warning or error status keeps while it is set (as in the 3D scene). */
const STATUS_GLOW = 0.7;
const STATUS_TONE: Readonly<Record<ComponentChannel["status"], ActivityTone | null>> = {
  none: null,
  info: null,
  warning: "warning",
  error: "error",
  down: "error",
};

const ARROWS: Readonly<Record<string, Point2>> = {
  ArrowLeft: [-LENS_STEP, 0],
  ArrowRight: [LENS_STEP, 0],
  ArrowUp: [0, -LENS_STEP],
  ArrowDown: [0, LENS_STEP],
};

/** Keeps an element in a map under its key while it is mounted. */
const keep =
  <E extends Element>(map: Map<string, E>, key: string) =>
  (element: E | null) => {
    if (element) map.set(key, element);
    else map.delete(key);
  };

const createElements = () => ({
  wires: new Map<string, SVGGElement>(),
  rings: new Map<string, SVGGElement>(),
  packets: new Map<string, SVGGElement>(),
});

/**
 * A 2D board (ADR-0013): parts that show what is inside them, lines, travelling squares and an
 * X-ray lens. React draws what changes a few times per step (a part's look, what is selected).
 * What changes per frame comes from the timeline's channels and is written to the elements
 * directly by `draw`, as in the 3D scene.
 */
export function BoardView({
  ref,
  layout,
  channels,
  theme,
  labels,
  dimmed,
  flowing,
  selectedId,
  hoveredId,
  resting,
  smooth,
  frame,
  arrival,
  padding,
  states,
  formatBadge,
  controls,
  description,
  lensLabel,
  onSelect,
  onHover,
  onInspectMessage,
  onLensGrab,
}: BoardViewProps) {
  const drawings = useDrawings(layout.components.map((part) => part.drawing));
  const root = useRef<HTMLDivElement>(null);
  const world = useRef<SVGGElement>(null);
  const lensPicture = useRef<SVGGElement>(null);
  const lensHole = useRef<SVGCircleElement>(null);
  const lensButton = useRef<HTMLButtonElement>(null);
  const [elements] = useState(createElements);
  const labelElements = useRef<LabelElements>(createLabelElements());
  const camera = useRef<BoardCamera>({ x: 0, y: 0, scale: 1 });
  const cameraMove = useRef<gsap.core.Tween | null>(null);
  /** Where the learner holds the lens, until the timeline moves it on. */
  const held = useRef<{ at: Point2; from: Point2 } | null>(null);
  const [size, setSize] = useState<TextSize>({ width: 0, height: 0 });
  const [looks, setLooks] = useState<Readonly<Record<string, BoardLook | undefined>>>({});
  const shownLooks = useRef(looks);
  const clipId = useId();

  const palette = SCENE_PALETTES[theme];
  const colours = BOARD_PALETTES[theme];
  const content = useMemo(() => around(layout.components.map((part) => part.box)), [layout]);
  const boxes = useMemo(
    () => new Map(layout.components.map((part) => [part.id, part.box])),
    [layout],
  );
  const routes = useMemo(
    () => new Map(layout.connections.map((wire) => [wire.id, boardRoute(layout, wire)])),
    [layout],
  );

  const draw = useCallback(() => {
    if (size.width === 0) return;
    const { x, y, scale } = camera.current;
    world.current?.setAttribute("transform", `translate(${x} ${y}) scale(${scale})`);

    const nextLooks = Object.fromEntries(
      Object.entries(channels.components).map(([id, channel]) => [id, lookOf(channel)]),
    );
    if (Object.entries(nextLooks).some(([id, look]) => shownLooks.current[id] !== look)) {
      shownLooks.current = nextLooks;
      setLooks(nextLooks);
    }

    for (const [id, wire] of elements.wires) {
      const flow = channels.wires[id]?.flow ?? "request";
      wire.style.stroke = flowing.has(id) ? palette[flow] : palette.wire;
    }

    for (const [id, ring] of elements.rings) {
      const channel = channels.components[id]!;
      const status = STATUS_TONE[channel.status];
      const tone = channel.activity > 0 ? channel.tone : status;
      ring.style.stroke = tone ? palette[tone === "active" ? "request" : tone] : "none";
      ring.style.opacity = String(Math.max(channel.activity, status ? STATUS_GLOW : 0));
    }

    for (const packet of channels.packets) {
      const element = elements.packets.get(packet.id);
      const route = routes.get(packet.connection);
      if (!element || !route) continue;
      element.style.display = packet.opacity > 0 ? "" : "none";
      if (packet.opacity === 0) continue;
      const [px, py] = pointAlong(route, packet.reverse ? 1 - packet.progress : packet.progress);
      // The same size at any zoom.
      element.setAttribute("transform", `translate(${px} ${py}) scale(${1 / scale})`);
    }

    const { lens } = channels;
    const from = held.current?.from;
    if (from && (from[0] !== lens.x || from[1] !== lens.y || !lens.visible)) held.current = null;
    const at = held.current?.at ?? ([lens.x, lens.y] as const);
    if (lensPicture.current) lensPicture.current.style.display = lens.visible ? "" : "none";
    lensPicture.current
      ?.querySelector("[data-lens]")
      ?.setAttribute("transform", `translate(${at[0]} ${at[1]})`);
    lensHole.current?.setAttribute("cx", String(at[0]));
    lensHole.current?.setAttribute("cy", String(at[1]));
    if (lensButton.current) {
      const [left, top] = toScreen(camera.current, [at[0] - LENS_RADIUS, at[1] - LENS_RADIUS]);
      const across = `${2 * LENS_RADIUS * scale}px`;
      lensButton.current.hidden = !lens.visible;
      Object.assign(lensButton.current.style, {
        width: across,
        height: across,
        transform: `translate(${left}px, ${top}px)`,
      });
    }

    const texts = labelElements.current;
    for (const { component, channel } of labels) {
      const element = texts.labels.get(component.id);
      const box = boxes.get(component.id);
      if (!element || !box) continue;
      // The badge first: the label is placed by its size.
      updateBadge(texts.badges.get(component.id), channel, formatBadge);
      const spot = texts.spots.get(component.id) ?? DEFAULT_SPOTS.above;
      moveLabel(element, spot, labelPoint(box, spot.anchor, camera.current), size.width);
    }
  }, [size, channels, elements, flowing, palette, routes, labels, boxes, formatBadge]);

  // The camera outlives a change of `draw` (e.g. a part is selected), so it always calls the
  // latest one.
  const latestDraw = useRef(draw);
  useEffect(() => {
    latestDraw.current = draw;
    draw();
  }, [draw]);

  /** Moves the view, replacing a move that is still going on. */
  const show = useCallback((target: BoardCamera, animate: boolean) => {
    cameraMove.current?.kill();
    const moving = { ...(animate ? camera.current : target) };
    const update = () => {
      camera.current = { ...moving };
      latestDraw.current();
    };
    if (!animate) return update();
    cameraMove.current = gsap.to(moving, {
      ...target,
      duration: CAMERA_MOVE,
      ease: "power2.out",
      onUpdate: update,
    });
  }, []);
  useEffect(() => () => void cameraMove.current?.kill(), []);

  useEffect(() => {
    const board = root.current;
    if (!board) return;
    const observer = new ResizeObserver(() =>
      setSize({ width: board.clientWidth, height: board.clientHeight }),
    );
    observer.observe(board);
    return () => observer.disconnect();
  }, []);

  const fitted = useMemo(
    () => (size.width > 0 ? fitBoard(frame, size, padding(size)) : null),
    [frame, size, padding],
  );

  // A place for every label, for all the badges of the step.
  useEffect(() => {
    if (!fitted) return;
    const texts = labelElements.current;
    texts.spots = placeLabels(
      layout.components.flatMap((part) => {
        const name = texts.names.get(part.id);
        return name ? [boardLabelToPlace(part, sizeOf(name), !dimmed.has(part.id), fitted)] : [];
      }),
      measureStates(texts, states),
      {
        controls: controls(),
        wires: layout.connections
          .filter((wire) => !wire.hidden || flowing.has(wire.id))
          .map((wire) => routes.get(wire.id)!.map((point) => toScreen(fitted, point))),
      },
      size,
    );
  }, [fitted, layout, dimmed, states, controls, flowing, routes, size]);

  // Return to the step's parts when a step starts; follow a new canvas size without animating.
  const lastSize = useRef(size);
  useEffect(() => {
    if (!fitted) return;
    const resized = lastSize.current !== size;
    lastSize.current = size;
    show(fitted, smooth && !resized);
  }, [fitted, size, arrival, smooth, show]);

  useImperativeHandle(
    ref,
    () => ({
      draw,
      reset: () => {
        if (fitted) show(fitted, smooth);
      },
    }),
    [draw, show, fitted, smooth],
  );

  // Moving and zooming with one or two pointers, or the wheel.
  const pointers = useRef(new Map<number, Point2>());
  const pressedAt = useRef<Point2>([0, 0]);
  const dragged = useRef(false);
  const place = ({ clientX, clientY }: { clientX: number; clientY: number }): Point2 => {
    const { left, top } = root.current!.getBoundingClientRect();
    return [clientX - left, clientY - top];
  };
  const press = (event: ReactPointerEvent) => {
    if (event.button !== 0) return;
    if (pointers.current.size === 0) {
      dragged.current = false;
      pressedAt.current = place(event);
    }
    pointers.current.set(event.pointerId, place(event));
  };
  const move = (event: ReactPointerEvent) => {
    const before = pointers.current.get(event.pointerId);
    if (!before) return;
    const now = place(event);
    if (!dragged.current) {
      const [x, y] = pressedAt.current;
      if (Math.hypot(now[0] - x, now[1] - y) < DRAG_FROM && pointers.current.size === 1) return;
      dragged.current = true;
      root.current?.setPointerCapture(event.pointerId);
    }
    let next = camera.current;
    const other = [...pointers.current].find(([id]) => id !== event.pointerId)?.[1];
    if (other) {
      const distance = (point: Point2) => Math.hypot(point[0] - other[0], point[1] - other[1]);
      next = zoomAt(next, other, distance(now) / Math.max(distance(before), 1));
    } else {
      next = { ...next, x: next.x + now[0] - before[0], y: next.y + now[1] - before[1] };
    }
    pointers.current.set(event.pointerId, now);
    show(keepInView(next, content, size), false);
  };
  const release = (event: ReactPointerEvent) => pointers.current.delete(event.pointerId);
  /** Runs a click, unless it ends a drag. */
  const click = (action: () => void) => (event: { stopPropagation(): void }) => {
    event.stopPropagation();
    if (!dragged.current) action();
  };
  useEffect(() => {
    const board = root.current;
    if (!board) return;
    // Not a React handler: those cannot stop the page from scrolling.
    const zoom = (event: WheelEvent) => {
      event.preventDefault();
      const { left, top } = board.getBoundingClientRect();
      const lines = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1;
      const factor = Math.exp(-event.deltaY * lines * 0.0015);
      const at: Point2 = [event.clientX - left, event.clientY - top];
      show(keepInView(zoomAt(camera.current, at, factor), content, size), false);
    };
    board.addEventListener("wheel", zoom, { passive: false });
    return () => board.removeEventListener("wheel", zoom);
  }, [show, content, size]);

  // The lens in the learner's hand.
  const lensGrip = useRef<Point2 | null>(null);
  const lensAt = (): Point2 => held.current?.at ?? [channels.lens.x, channels.lens.y];
  const holdLens = ([x, y]: Point2) => {
    held.current = {
      at: [
        Math.min(Math.max(x, content.x), content.x + content.width),
        Math.min(Math.max(y, content.y), content.y + content.height),
      ],
      from: [channels.lens.x, channels.lens.y],
    };
    draw();
  };
  const grabLens = (event: ReactPointerEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onLensGrab();
    event.currentTarget.setPointerCapture(event.pointerId);
    const [x, y] = toBoard(camera.current, place(event));
    const at = lensAt();
    lensGrip.current = [at[0] - x, at[1] - y];
  };
  const dragLens = (event: ReactPointerEvent) => {
    const grip = lensGrip.current;
    if (!grip) return;
    const [x, y] = toBoard(camera.current, place(event));
    holdLens([x + grip[0], y + grip[1]]);
  };
  const dropLens = () => {
    lensGrip.current = null;
  };
  const pushLens = (event: KeyboardEvent) => {
    const by = ARROWS[event.key];
    if (!by) return;
    // Also keeps the studio from changing the step with the same keys.
    event.preventDefault();
    onLensGrab();
    const [x, y] = lensAt();
    holdLens([x + by[0], y + by[1]]);
  };

  const ring = ({ x, y, width, height }: BoardBox, strokeWidth: number, opacity = 1) => (
    <rect
      x={x - RING_GAP}
      y={y - RING_GAP}
      width={width + 2 * RING_GAP}
      height={height + 2 * RING_GAP}
      rx={18}
      fill="none"
      strokeWidth={strokeWidth}
      opacity={opacity}
      vectorEffect="non-scaling-stroke"
    />
  );
  const lookFor = (id: string) => (resting ? undefined : looks[id]);

  return (
    <div
      ref={root}
      data-board=""
      className="absolute inset-0 cursor-grab touch-none overflow-hidden select-none active:cursor-grabbing"
      onPointerDown={press}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={release}
      onClick={click(() => onSelect(null))}
    >
      <svg role="img" aria-label={description} className="absolute inset-0 size-full">
        <defs>
          <clipPath id={clipId}>
            <circle ref={lensHole} r={LENS_RADIUS} />
          </clipPath>
        </defs>
        <g ref={world}>
          {layout.connections.map((wire) => {
            const active = flowing.has(wire.id);
            if (wire.hidden && !active) return null;
            const points = routes.get(wire.id)!.join(" ");
            const line = (strokeWidth: number, opacity: number) => (
              <polyline
                points={points}
                strokeWidth={strokeWidth}
                opacity={opacity}
                vectorEffect="non-scaling-stroke"
              />
            );
            return (
              <g
                key={wire.id}
                ref={keep(elements.wires, wire.id)}
                data-wire={wire.id}
                fill="none"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                {active && line(10, 0.18)}
                {line(
                  active ? 2.5 : 2,
                  !active && (dimmed.has(wire.from) || dimmed.has(wire.to)) ? 0.4 : 1,
                )}
              </g>
            );
          })}

          {layout.components.map(({ id, drawing, box }) => {
            const [width, height] = drawings[drawing]!.size;
            const look = lookFor(id);
            return (
              <g
                key={id}
                data-board-part={id}
                data-look={look ?? "resting"}
                className="cursor-pointer"
                onClick={click(() => onSelect(id))}
                onPointerEnter={() => onHover(id)}
                onPointerLeave={() => onHover(null)}
              >
                <g
                  opacity={dimmed.has(id) ? 0.3 : 1}
                  className="motion-safe:transition-opacity motion-safe:duration-300"
                >
                  {/* The whole box can be clicked, not only what is drawn in it. */}
                  <rect {...box} fill="transparent" />
                  <svg {...box} viewBox={`0 0 ${width} ${height}`}>
                    <BoardDrawingContent drawing={drawing} look={look} theme={theme} />
                  </svg>
                </g>
                {hoveredId === id && selectedId !== id && (
                  <g stroke={palette.wire}>{ring(box, 2)}</g>
                )}
                {selectedId === id && (
                  <g stroke={palette.selection}>
                    {ring(box, 10, 0.25)}
                    {ring(box, 3)}
                  </g>
                )}
                <g ref={keep(elements.rings, id)} pointerEvents="none" style={{ opacity: 0 }}>
                  {ring(box, 10, 0.25)}
                  {ring(box, 3)}
                </g>
              </g>
            );
          })}

          <g ref={lensPicture} pointerEvents="none" style={{ display: "none" }}>
            {/* An X-ray needs a dark back, glass would show the drawing twice. */}
            <g clipPath={`url(#${clipId})`}>
              {layout.components.map(({ id, drawing, box }) => {
                const {
                  size: [width, height],
                  Xray,
                } = drawings[drawing]!;
                return (
                  Xray && (
                    <svg key={id} {...box} viewBox={`0 0 ${width} ${height}`}>
                      <Xray look={lookFor(id) ?? "blue"} />
                    </svg>
                  )
                );
              })}
            </g>
            <g data-lens="" stroke={colours.lens} fill="none" strokeLinecap="round">
              <path d="M60 60l30 30" strokeWidth={12} />
              <circle r={LENS_RADIUS} strokeWidth={6} />
            </g>
          </g>

          {channels.packets.map(({ id, flow, message }) => (
            <g
              key={id}
              ref={keep(elements.packets, id)}
              data-packet={flow}
              fill={palette[flow]}
              style={{ display: "none" }}
              className={message ? "cursor-pointer" : undefined}
              pointerEvents={message ? undefined : "none"}
              onClick={message ? click(() => onInspectMessage(message)) : undefined}
            >
              <circle r={22} opacity={0.28} />
              <rect
                x={-8}
                y={-8}
                width={16}
                height={16}
                rx={4}
                stroke={palette.fade}
                strokeWidth={2}
              />
            </g>
          ))}
        </g>
      </svg>
      <LabelLayer labels={labels} elementsRef={labelElements} />
      <button
        ref={lensButton}
        type="button"
        hidden
        aria-label={lensLabel}
        className="absolute top-0 left-0 cursor-grab touch-none rounded-full active:cursor-grabbing"
        onPointerDown={grabLens}
        onPointerMove={dragLens}
        onPointerUp={dropLens}
        onPointerCancel={dropLens}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={pushLens}
      />
    </div>
  );
}
