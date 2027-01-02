import type { ReactNode, SVGProps } from "react";
import type { BoardDrawing, BoardLook } from "@/lib/scene-spec";
import { type BoardPalette, type Brand, BRANDS, INK, PAPER } from "./colours";

/* Pieces that several drawings of a 2D board share. */

export interface DrawingProps {
  readonly look: BoardLook;
  readonly palette: BoardPalette;
}

/** The drawings of one lesson. Each file with drawings exports one set, which loads on its own. */
export type DrawingSet = {
  readonly [Name in BoardDrawing]?: {
    /** The size it is made for. A part's box should keep its proportions. */
    readonly size: readonly [number, number];
    readonly Drawing: (props: DrawingProps) => ReactNode;
    /** What the lens shows inside it. */
    readonly Xray?: (props: { look: BoardLook }) => ReactNode;
  };
};

/** Colours change softly, unless the learner prefers less motion. */
export const SOFT = "motion-safe:transition-[fill,stroke,opacity] motion-safe:duration-400";
/** The smallest text in a drawing: 12 px or more on the smallest supported desktop. */
export const DRAWING_FONT = 21;

/** Text in a drawing. `on` is the colour behind it, which the contrast test reads. */
export function Text({ on, ...props }: { on: string } & SVGProps<SVGTextElement>) {
  return <text data-on={on} fontSize={DRAWING_FONT} className={SOFT} {...props} />;
}

export function Pill({
  x,
  y,
  width,
  height = 36,
  radius = height / 2,
  brand,
  fish,
  children,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  radius?: number;
  brand: Brand;
  /** A small fish before the text. */
  fish?: boolean;
  children: string;
}) {
  return (
    <>
      <rect
        {...{ x, y, width, height }}
        rx={radius}
        fill={brand.fill}
        stroke={brand.edge}
        strokeWidth={brand.edge && 2.5}
        className={SOFT}
      />
      {fish && (
        <path
          transform={`translate(${x + width / 2 - 27} ${y + height / 2}) scale(0.8)`}
          d="M9 0q-9-11-18 0q9 11 18 0zM-7 0l-8-7v14z"
          fill={brand.text}
        />
      )}
      <Text
        on={brand.fill}
        x={x + width / 2 + (fish ? 9 : 0)}
        y={y + height / 2 + DRAWING_FONT * 0.35}
        textAnchor="middle"
        fontWeight={700}
        fill={brand.text}
      >
        {children}
      </Text>
    </>
  );
}

/** A penguin about 64 × 84 units, standing at (x, y). `inverted`: like a photo negative. */
export function Penguin({
  x,
  y,
  size = 1,
  inverted,
}: {
  x: number;
  y: number;
  size?: number;
  inverted?: boolean;
}) {
  const [ink, paper, orange] = inverted
    ? ["#ecdbe1", "#000000", "#1f85d0"]
    : [INK, PAPER, "#e07a2f"];
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M-23 -1h18M5 -1h18" stroke={orange} strokeWidth={7} strokeLinecap="round" />
      <ellipse cy={-43} rx={31} ry={41} fill={ink} />
      <ellipse cy={-31} rx={20} ry={26} fill={paper} />
      <circle cx={-10} cy={-64} r={5.5} fill={paper} />
      <circle cx={10} cy={-64} r={5.5} fill={paper} />
      <circle cx={-9} cy={-63} r={2.4} fill={ink} />
      <circle cx={9} cy={-63} r={2.4} fill={ink} />
      <path d="M-7 -57h14l-7 10z" fill={orange} />
    </g>
  );
}

export const bar = (x: number, y: number, width: number, fill: string) => (
  <rect {...{ x, y, width }} height={7} rx={3.5} fill={fill} />
);

/** What an empty tray hides. */
export function Inside({ look, children }: { look: BoardLook; children: ReactNode }) {
  return (
    <g opacity={look === "empty" ? 0 : 1} className={SOFT}>
      {children}
    </g>
  );
}

export function Tray({
  look,
  palette,
  width,
  height,
}: DrawingProps & { width: number; height: number }) {
  return (
    <rect
      x={1}
      y={1}
      width={width - 2}
      height={height - 2}
      rx={12}
      fill={palette.tray}
      stroke={palette.trayEdge}
      strokeWidth={2}
      strokeDasharray={look === "empty" ? "8 7" : undefined}
    />
  );
}

/** The colours of a page in a drawing. */
export interface Theme {
  readonly page: string;
  readonly card: string;
  readonly text: string;
  readonly brand: string;
  readonly onBrand: string;
  /** Lines that stand for text. */
  readonly soft: string;
}

export const DAY: Theme = {
  page: PAPER,
  card: PAPER,
  text: INK,
  brand: BRANDS.blue.fill,
  onBrand: PAPER,
  soft: "#9fb8ac",
};

/** A browser window with a header. */
export function Frame({
  width,
  height,
  title,
  theme,
  palette,
  children,
}: {
  width: number;
  height: number;
  title: string;
  theme: Theme;
  palette: BoardPalette;
  children: ReactNode;
}) {
  return (
    <>
      <rect
        x={1}
        y={1}
        width={width - 2}
        height={height - 2}
        rx={10}
        fill={theme.page}
        stroke={palette.trayEdge}
        strokeWidth={2.5}
        className={SOFT}
      />
      <circle cx={16} cy={13} r={4.5} fill={theme.soft} />
      <circle cx={31} cy={13} r={4.5} fill={theme.soft} />
      <rect x={2} y={25} width={width - 4} height={36} fill={theme.brand} className={SOFT} />
      <Text on={theme.brand} x={16} y={50} fontWeight={700} fill={theme.onBrand}>
        {title}
      </Text>
      {children}
    </>
  );
}

export const Lion = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={39} fill="#a85c1f" />
    <circle r={26} fill="#f2c063" />
    <circle cx={-9} cy={-6} r={3.5} fill={INK} />
    <circle cx={9} cy={-6} r={3.5} fill={INK} />
    <path d="M-6 4h12l-6 7zM0 10v5" fill={INK} stroke={INK} strokeWidth={2} />
  </g>
);
