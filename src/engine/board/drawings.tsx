import type { ReactNode, SVGProps } from "react";
import { BOARD_DRAWINGS, type BoardDrawing, type BoardLook } from "@/lib/scene-spec";
import type { SceneTheme } from "../scene/palette";
import {
  BOARD_PALETTES,
  type BoardPalette,
  type Brand,
  BRANDS,
  DANGER,
  GLASS,
  INK,
  OWN,
  PAPER,
  PARCEL,
  QUIET,
  XRAY,
} from "./colours";

/*
 * The drawings of a 2D board. Each shows what is inside a part, and has a fixed set of looks
 * (BOARD_DRAWINGS). Drawn in board units.
 */

/** The size each drawing is made for. A part's box should keep its proportions. */
export const DRAWING_SIZES: Readonly<Record<BoardDrawing, readonly [number, number]>> = {
  sketch: [190, 130],
  inks: [218, 230],
  kit: [220, 270],
  book: [210, 116],
  parcel: [120, 120],
  page: [270, 205],
  phone: [130, 240],
};

/** Colours change softly, unless the learner prefers less motion. */
const SOFT = "motion-safe:transition-[fill,stroke,opacity] motion-safe:duration-400";
/** The smallest text in a drawing: 12 px or more on the smallest supported desktop. */
export const DRAWING_FONT = 21;

/** Text in a drawing. `on` is the colour behind it, which the contrast test reads. */
function Text({ on, ...props }: { on: string } & SVGProps<SVGTextElement>) {
  return <text data-on={on} fontSize={DRAWING_FONT} className={SOFT} {...props} />;
}

function Pill({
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

/** A small text with a line around it, e.g. "new". */
function Chip({ x, y, brand }: { x: number; y: number; brand: string }) {
  return (
    <>
      <rect
        {...{ x, y }}
        width={62}
        height={30}
        rx={5}
        fill={PAPER}
        stroke={brand}
        strokeWidth={2.5}
        className={SOFT}
      />
      <Text on={PAPER} x={x + 31} y={y + 22} textAnchor="middle" fill={INK}>
        new
      </Text>
    </>
  );
}

/** A clock that shows when the animals are fed. */
function Clock({ x, y, r, brand }: { x: number; y: number; r: number; brand: Brand }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 20})`}>
      <circle r={20} fill={brand.fill} />
      <path
        d="M0 -12V0H9"
        fill="none"
        stroke={brand.text}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** A penguin about 64 × 84 units, standing at (x, y). */
function Penguin({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M-23 -1h18M5 -1h18" stroke="#e07a2f" strokeWidth={7} strokeLinecap="round" />
      <ellipse cy={-43} rx={31} ry={41} fill={INK} />
      <ellipse cy={-31} rx={20} ry={26} fill={PAPER} />
      <circle cx={-10} cy={-64} r={5.5} fill={PAPER} />
      <circle cx={10} cy={-64} r={5.5} fill={PAPER} />
      <circle cx={-9} cy={-63} r={2.4} fill={INK} />
      <circle cx={9} cy={-63} r={2.4} fill={INK} />
      <path d="M-7 -57h14l-7 10z" fill="#e07a2f" />
    </g>
  );
}

const bar = (x: number, y: number, width: number, fill: string) => (
  <rect {...{ x, y, width }} height={7} rx={3.5} fill={fill} />
);

interface DrawingProps {
  readonly look: BoardLook;
  readonly palette: BoardPalette;
}
const brandOf = (look: BoardLook): Brand =>
  ["orange", "v1-1", "v1-2", "clock"].includes(look) ? BRANDS.orange : BRANDS.blue;
/** Version 2 has square corners, everything before it has round ones. */
const SQUARE = 5;

/** What an empty tray hides. */
function Inside({ look, children }: { look: BoardLook; children: ReactNode }) {
  return (
    <g opacity={look === "empty" ? 0 : 1} className={SOFT}>
      {children}
    </g>
  );
}

function Tray({ look, palette, width, height }: DrawingProps & { width: number; height: number }) {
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

function Sketch({ look, palette }: DrawingProps) {
  const { fill } = brandOf(look);
  return (
    <g transform="rotate(-2 95 65)">
      <rect
        x={6}
        y={6}
        width={178}
        height={118}
        rx={5}
        fill={palette.sheet}
        stroke={palette.sheetEdge}
      />
      <g fill="none" stroke="#6b8579" strokeWidth={2.5} strokeDasharray="7 5">
        <rect x={22} y={20} width={128} height={44} rx={5} />
        <rect x={22} y={78} width={84} height={32} rx={16} />
      </g>
      <path d="M133 113l28-49 13 7-28 49-15 7z" fill={fill} className={SOFT} />
      <path d="M133 113l13 7-15 7z" fill={INK} />
    </g>
  );
}

function Inks({ look, palette }: DrawingProps) {
  const brand = brandOf(look);
  const [width, height] = DRAWING_SIZES.inks;
  return (
    <>
      <Tray {...{ look, palette, width, height }} />
      <Inside look={look}>
        {(
          [
            ["brand", brand.fill],
            ["on-brand", brand.text],
            ["danger", DANGER],
          ] as const
        ).map(([name, fill], i) => (
          <g key={name} transform={`translate(14 ${18 + i * 69})`}>
            <rect x={5} width={26} height={9} rx={3} fill={palette.faint} />
            <rect y={7} width={36} height={43} rx={8} fill={GLASS} />
            <rect x={5} y={18} width={26} height={27} rx={4} fill={fill} className={SOFT} />
            <Text on={palette.tray} x={46} y={39} fill={palette.onTray} className="font-mono">
              {name}
            </Text>
          </g>
        ))}
      </Inside>
    </>
  );
}

/** One button with 20 options, some of them on. */
function Switches({ palette }: { palette: BoardPalette }) {
  return (
    <>
      <Pill x={16} y={16} width={188} height={44} brand={BRANDS.blue}>
        Feed
      </Pill>
      {Array.from({ length: 20 }, (_, i) => {
        const on = [0, 2, 3, 6, 9, 11, 12, 16, 17].includes(i);
        return (
          <g key={i} transform={`translate(${16 + (i % 4) * 50} ${82 + Math.floor(i / 4) * 37})`}>
            <rect width={38} height={22} rx={11} fill={on ? BRANDS.blue.fill : GLASS} />
            <circle cx={on ? 27 : 11} cy={11} r={7.5} fill={PAPER} />
          </g>
        );
      })}
      <path d="M16 71h188" stroke={palette.trayEdge} strokeWidth={2} />
    </>
  );
}

const STOP: Brand = { fill: DANGER, text: PAPER };

/** Parts of the zoo: a button, a label, and a card with a penguin made of both. */
function Kit({ look, palette }: DrawingProps) {
  const brand = brandOf(look);
  const clock = look === "clock";
  const radius = look === "v2" ? SQUARE : undefined;
  const [width, height] = DRAWING_SIZES.kit;
  const caption = (text: string, y: number) => (
    <Text on={palette.tray} x={16} y={y} fill={palette.onTray}>
      {text}
    </Text>
  );
  const tray = <Tray {...{ look, palette, width, height }} />;
  if (look === "switches") {
    return (
      <>
        {tray}
        <Switches palette={palette} />
      </>
    );
  }
  if (look === "variants") {
    return (
      <>
        {tray}
        {(
          [
            ["main", "Feed", brand],
            ["quiet", "Map", QUIET],
            ["danger", "Stop", STOP],
          ] as const
        ).map(([name, text, colours], i) => (
          <g key={name}>
            {caption(name, 42 + i * 52)}
            <Pill x={98} y={16 + i * 52} width={104} height={38} brand={colours}>
              {text}
            </Pill>
          </g>
        ))}
        <path d="M16 176h188" stroke={palette.trayEdge} strokeWidth={2} />
        <Pill x={16} y={196} width={188} height={52} brand={brand} fish>
          Feed
        </Pill>
      </>
    );
  }
  // The card, a bit flatter when there's a clock above it.
  const card = clock ? { y: 168, height: 90 } : { y: 148, height: 106 };
  return (
    <>
      {tray}
      <Inside look={look}>
        {caption("button", 42)}
        <Pill x={98} y={16} width={104} height={38} radius={radius} brand={brand}>
          Feed
        </Pill>
        {caption("label", 93)}
        <Chip x={98} y={71} brand={brand.fill} />
        {caption(clock ? "clock" : "card", clock ? 142 : 137)}
        {clock && <Clock x={129} y={134} r={21} brand={brand} />}
        <rect x={16} {...card} width={188} rx={8} fill={palette.sheet} stroke={palette.sheetEdge} />
        <Penguin x={56} y={card.y + card.height - 12} size={clock ? 0.8 : 0.88} />
        <Chip x={104} y={card.y + (clock ? 9 : 12)} brand={brand.fill} />
        <Pill
          x={104}
          y={card.y + card.height - (clock ? 42 : 48)}
          width={86}
          height={34}
          radius={radius}
          brand={brand}
        >
          Feed
        </Pill>
      </Inside>
    </>
  );
}

/** What the open page of the book shows. */
function Sample({ look }: { look: BoardLook }) {
  const brand = brandOf(look);
  if (look === "clock") return <Clock x={55} y={57} r={27} brand={brand} />;
  if (look === "label") return <Chip x={24} y={42} brand={brand.fill} />;
  if (look === "variants") {
    return [brand, QUIET, STOP].map((colours, i) => (
      <rect
        key={i}
        x={24}
        y={26 + i * 24}
        width={62}
        height={18}
        rx={9}
        fill={colours.fill}
        stroke={colours.edge}
        strokeWidth={2.5}
      />
    ));
  }
  return (
    <Pill x={16} y={40} width={78} brand={brand}>
      Feed
    </Pill>
  );
}

function Book({ look, palette }: DrawingProps) {
  return (
    <>
      <path
        d="M4 14q52-15 101 5q49-20 101-5v92q-52-15-101 5q-49-20-101-5z"
        fill={palette.sheet}
        stroke={palette.sheetEdge}
        strokeWidth={2}
      />
      <path d="M105 19v92" stroke={palette.faint} strokeWidth={2} />
      <Inside look={look}>
        <Sample look={look} />
        {bar(120, 36, 70, palette.faint)}
        {bar(120, 54, 54, palette.faint)}
        {bar(120, 72, 64, palette.faint)}
      </Inside>
    </>
  );
}

const VERSIONS: Partial<Record<BoardLook, string>> = {
  "v1-1": "1.1.0",
  "v1-2": "1.2.0",
  "v2-0": "2.0.0",
};

function Parcel({ look, palette }: DrawingProps) {
  return (
    <>
      <rect
        x={2}
        y={2}
        width={116}
        height={116}
        rx={8}
        fill="none"
        stroke={palette.trayEdge}
        strokeWidth={2}
        strokeDasharray="8 7"
      />
      <Inside look={look}>
        <rect width={120} height={120} rx={6} fill={PARCEL.box} />
        <path d="M0 30h120" stroke={PARCEL.fold} strokeWidth={2.5} />
        <rect x={46} width={28} height={120} fill={PARCEL.tape} />
        <Pill x={16} y={50} width={88} height={42} radius={5} brand={brandOf(look)}>
          {VERSIONS[look] ?? "1.0.0"}
        </Pill>
      </Inside>
    </>
  );
}

function Page({ look, palette }: DrawingProps) {
  const brand = brandOf(look);
  const own = look === "own";
  const variants = look === "variants";
  const feedRadius = own ? 3 : look === "v2" || look === "mixed" ? SQUARE : undefined;
  const mapRadius = own ? 12 : look === "v2" ? SQUARE : undefined;
  const [width, height] = DRAWING_SIZES.page;
  return (
    <>
      <rect
        x={1}
        y={1}
        width={width - 2}
        height={height - 2}
        rx={10}
        fill={palette.sheet}
        stroke={palette.sheetEdge}
        strokeWidth={2}
      />
      <circle cx={16} cy={13} r={4.5} fill={palette.faint} />
      <circle cx={31} cy={13} r={4.5} fill={palette.faint} />
      <rect
        x={1}
        y={25}
        width={width - 2}
        height={36}
        fill={own ? OWN.page.header : brand.fill}
        className={SOFT}
      />
      <Text
        on={own ? OWN.page.header : brand.fill}
        x={16}
        y={50}
        fontWeight={700}
        fill={own ? PAPER : brand.text}
      >
        Mia’s zoo
      </Text>
      <rect
        x={14}
        y={74}
        width={242}
        height={117}
        rx={8}
        fill={PAPER}
        stroke={palette.faint}
        strokeWidth={1.5}
      />
      <Penguin x={58} y={182} size={1.1} />
      {look !== "plain" && <Chip x={104} y={86} brand={own ? "#64748b" : brand.fill} />}
      {look === "clock" ? (
        <Clock x={210} y={102} r={22} brand={brand} />
      ) : (
        <>
          {bar(178, 90, 64, palette.faint)}
          {bar(178, 106, 46, palette.faint)}
        </>
      )}
      <Pill
        x={104}
        y={138}
        width={variants ? 86 : 70}
        radius={feedRadius}
        brand={own ? { fill: OWN.page.feed, text: PAPER } : brand}
        fish={variants}
      >
        Feed
      </Pill>
      <Pill
        x={variants ? 194 : 180}
        y={own ? 134 : 138}
        width={variants ? 56 : 66}
        height={own ? 44 : 36}
        radius={mapRadius}
        brand={own ? { fill: OWN.page.map, text: PAPER } : variants ? QUIET : brand}
      >
        Map
      </Pill>
    </>
  );
}

function Phone({ look, palette }: DrawingProps) {
  const brand = brandOf(look);
  const own = look === "own";
  const clock = look === "clock";
  return (
    <>
      <rect
        x={1}
        y={1}
        width={128}
        height={238}
        rx={20}
        fill={palette.phone}
        stroke={palette.trayEdge}
        strokeWidth={2}
      />
      <rect x={9} y={11} width={112} height={218} rx={11} fill={PAPER} />
      <path
        d="M9 22a11 11 0 0 1 11-11h90a11 11 0 0 1 11 11v16h-112z"
        fill={own ? OWN.phone.header : brand.fill}
        className={SOFT}
      />
      <Penguin x={clock ? 47 : 65} y={136} size={clock ? 0.9 : 1.02} />
      {clock && <Clock x={97} y={66} r={18} brand={brand} />}
      <Pill
        x={18}
        y={148}
        width={94}
        radius={own ? 0 : undefined}
        brand={own ? { fill: OWN.phone.feed, text: PAPER } : brand}
      >
        Feed
      </Pill>
      <Pill
        x={own ? 30 : 18}
        y={189}
        width={own ? 70 : 94}
        height={own ? 32 : 36}
        radius={own ? 8 : undefined}
        brand={own ? { fill: OWN.phone.map, text: PAPER } : look === "variants" ? QUIET : brand}
      >
        Map
      </Pill>
    </>
  );
}

const DRAWINGS: Readonly<Record<BoardDrawing, (props: DrawingProps) => ReactNode>> = {
  sketch: Sketch,
  inks: Inks,
  kit: Kit,
  book: Book,
  parcel: Parcel,
  page: Page,
  phone: Phone,
};

/** A drawing in one of its looks (by default the resting one). */
export function BoardDrawingContent({
  drawing,
  look = BOARD_DRAWINGS[drawing][0],
  theme,
}: {
  drawing: BoardDrawing;
  look?: BoardLook;
  theme: SceneTheme;
}) {
  const Drawing = DRAWINGS[drawing];
  return <Drawing look={look} palette={BOARD_PALETTES[theme]} />;
}

/** A drawing on its own: the picture of a board part. Fills its box. */
export function BoardPicture({ drawing, theme }: { drawing: BoardDrawing; theme: SceneTheme }) {
  const [width, height] = DRAWING_SIZES[drawing];
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="size-full">
      <BoardDrawingContent drawing={drawing} theme={theme} />
    </svg>
  );
}

/** What the lens shows on a website: the parts of the design system and the names behind them. */
function PageXray({ look }: { look: BoardLook }) {
  const [width, height] = DRAWING_SIZES.page;
  const frame = (x: number, y: number, w: number, h: number, radius = 5) => (
    <rect {...{ x, y }} width={w} height={h} rx={radius} />
  );
  const name = (text: string, x: number, y: number, mono = false) => (
    <Text
      on={XRAY.back}
      {...{ x, y }}
      fill={XRAY.text}
      fontSize={16.5}
      fontWeight={mono ? 400 : 700}
      className={mono ? "font-mono" : undefined}
    >
      {text}
    </Text>
  );
  const drop = (x: number, y: number) => (
    <circle cx={x} cy={y} r={6} fill={brandOf(look).fill} stroke={XRAY.text} strokeWidth={1.5} />
  );
  return (
    <>
      <rect width={width} height={height} rx={10} fill={XRAY.back} />
      <g opacity={0.35}>
        <Penguin x={58} y={182} size={1.1} />
      </g>
      <g fill="none" stroke={XRAY.line} strokeWidth={2} strokeDasharray="6 4">
        {frame(3, 27, width - 6, 32)}
        {frame(14, 74, 242, 117, 8)}
        {frame(24, 100, 68, 84)}
        {frame(104, 86, 62, 30)}
        {frame(104, 138, 70, 36, 18)}
        {frame(180, 138, 66, 36, 18)}
        <path d="M112 127v11" />
      </g>
      {drop(17, 43)}
      {name("color.brand", 29, 49, true)}
      {name("card", 24, 93)}
      {name("label", 114, 107)}
      {drop(112, 127)}
      {name("color.brand", 123, 132, true)}
      {name("button", 112, 162)}
      {name("button", 186, 162)}
    </>
  );
}

/** Drawings the lens can look into. */
export const XRAYS: Partial<
  Readonly<Record<BoardDrawing, (props: { look: BoardLook }) => ReactNode>>
> = { page: PageXray };
