import type { ReactNode } from "react";

/*
 * Isometric grid geometry. Lines run at ±30°, so a tile of width W has height W·tan(30°).
 * The major grid is exactly 5×5 minor tiles, so both patterns share intersections.
 */
const TAN_30 = Math.tan(Math.PI / 6);
const MINOR_W = 40;
const MINOR_H = MINOR_W * TAN_30;
const MAJOR_W = MINOR_W * 5;
const MAJOR_H = MINOR_H * 5;

function GridPattern({ id, w, h, stroke }: { id: string; w: number; h: number; stroke: string }) {
  return (
    <pattern id={id} width={w} height={h} patternUnits="userSpaceOnUse">
      <path d={`M0 0L${w} ${h}M0 ${h}L${w} 0`} fill="none" stroke={stroke} strokeWidth="1" />
    </pattern>
  );
}

/**
 * The surface the learning scene is drawn on. Renders the isometric grid (seen when the 3D
 * scene is unavailable; the 3D scene draws its own) behind the children (scene, overlays).
 * Nothing is drawn over the scene: a vignette there would dull the badges near the edges.
 *
 * It is also a CSS container (`@container`) so overlays can adapt to the plate's own width,
 * which depends on panel sizes rather than the viewport.
 */
export function DraftingPlate({ children }: { children: ReactNode }) {
  return (
    <div className="@container relative min-h-52 flex-1 overflow-hidden bg-ink">
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
        <defs>
          <GridPattern id="plate-grid-minor" w={MINOR_W} h={MINOR_H} stroke="var(--rule)" />
          <GridPattern id="plate-grid-major" w={MAJOR_W} h={MAJOR_H} stroke="var(--rule-strong)" />
        </defs>
        <rect width="100%" height="100%" fill="url(#plate-grid-minor)" opacity="0.5" />
        <rect width="100%" height="100%" fill="url(#plate-grid-major)" opacity="0.35" />
      </svg>

      {children}
    </div>
  );
}
