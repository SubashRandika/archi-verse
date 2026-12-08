"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Line2 } from "three/addons/lines/Line2.js";
import { LineGeometry } from "three/addons/lines/LineGeometry.js";
import { LineMaterial } from "three/addons/lines/LineMaterial.js";
import type { Vec3 } from "@/lib/scene-spec";
import { useScenePalette } from "../scene/palette-context";
import type { WireChannel } from "../timeline";

export type WireState = "idle" | "dimmed" | "flowing";

const noRaycast = () => {};
const GLOW_OPACITY = 0.16;
/** An open connection: a thicker core and a steady glow (a fraction of a flow's glow). */
const OPEN = { width: 3, glow: 0.7 } as const;
const EASE_RATE = 10;

export interface ConnectionWireProps {
  readonly points: readonly Vec3[];
  readonly state: WireState;
  /** Dashed: a relationship rather than a request path. */
  readonly dashed?: boolean;
  /** Drawn only while a flow uses it or a signal lights it. */
  readonly hidden?: boolean;
  /** Per-frame colour, link state and signal activity from the timeline. */
  readonly channel?: WireChannel;
}

/**
 * A connection drawn along the ground. While packets use it in the current step it lights up
 * with a soft glow, in the colour the timeline gives it (red once an error has left, until a
 * normal packet follows); a `signal` beat lights it briefly. A `link` beat
 * holds it open (thicker, with a steady glow, shown even when hidden) or marks it broken (a
 * dashed line in the error colour). Both ease in and out per frame.
 */
export function ConnectionWire({ points, state, dashed, hidden, channel }: ConnectionWireProps) {
  const invalidate = useThree((s) => s.invalidate);
  const palette = useScenePalette();
  const additive = palette.additiveGlow;
  const lines = useMemo(() => {
    const geometry = new LineGeometry();
    geometry.setPositions(points.flat());
    const core = new Line2(
      geometry,
      new LineMaterial({
        linewidth: 1.5,
        transparent: true,
        dashed: Boolean(dashed),
        dashSize: 0.25,
        gapSize: 0.18,
      }),
    );
    // Always measured, so a broken connection can switch to dashes.
    core.computeLineDistances();
    const glow = new Line2(
      geometry,
      new LineMaterial({
        linewidth: 9,
        transparent: true,
        opacity: 0,
        blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
        depthWrite: false,
      }),
    );
    core.raycast = noRaycast;
    glow.raycast = noRaycast;
    return { geometry, core, glow };
  }, [points, dashed, additive]);

  useEffect(
    () => () => {
      lines.geometry.dispose();
      lines.core.material.dispose();
      lines.glow.material.dispose();
    },
    [lines],
  );

  const flowing = state === "flowing";

  const colours = useMemo(
    () => ({
      wire: new THREE.Color(palette.wire),
      request: new THREE.Color(palette.request),
      response: new THREE.Color(palette.response),
      error: new THREE.Color(palette.error),
    }),
    [palette],
  );
  // Eased link state, mutated per frame (never React state).
  const eased = useMemo(() => ({ open: 0, broken: 0 }), []);

  useEffect(() => invalidate(), [state, dashed, lines, colours, invalidate]);

  useFrame((_, delta) => {
    const step = (from: number, to: number) =>
      THREE.MathUtils.damp(from, to, EASE_RATE, Math.min(delta, 1 / 30));
    const target = { open: channel?.open ?? 0, broken: channel?.broken ?? 0 };
    eased.open = step(eased.open, target.open);
    eased.broken = step(eased.broken, target.broken);
    const { open, broken } = eased;

    const flow = colours[channel?.flow ?? "request"];
    // One steady colour (the request colour) for every open connection, whatever flows on it.
    const tint = (target: THREE.Color, base: THREE.Color) =>
      target.copy(base).lerp(colours.request, open).lerp(colours.error, broken);

    const core = lines.core.material;
    tint(core.color, flowing ? flow : colours.wire);
    core.linewidth = (flowing ? 2 : 1.5) + (OPEN.width - (flowing ? 2 : 1.5)) * open;
    const resting = state === "dimmed" ? 0.35 : dashed && !flowing ? 0.7 : 1;
    core.opacity = Math.max(resting, open, broken * 0.9);
    const wantDashes = Boolean(dashed) || broken > 0.5;
    if (core.dashed !== wantDashes) core.dashed = wantDashes;

    const signal = channel?.activity ?? 0;
    const glow = Math.max(flowing ? 1 : signal, OPEN.glow * open);
    // Signals glow in the request colour (or the flow colour), turning rose when broken.
    tint(lines.glow.material.color, flowing ? flow : colours.request);
    lines.glow.material.opacity = GLOW_OPACITY * glow;
    lines.glow.visible = glow > 0.01;
    lines.core.visible = !hidden || flowing || signal > 0.01 || open > 0.01 || broken > 0.01;

    const settled =
      Math.abs(open - target.open) < 0.002 && Math.abs(broken - target.broken) < 0.002;
    if (!settled) invalidate();
  });

  return (
    <>
      <primitive object={lines.core} />
      <primitive object={lines.glow} />
    </>
  );
}
