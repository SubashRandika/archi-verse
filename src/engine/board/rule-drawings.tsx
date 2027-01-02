import type { BoardLook } from "@/lib/scene-spec";
import { type Brand, BRANDS, INK, PAPER, XRAY } from "./colours";
import {
  bar,
  DAY,
  type DrawingProps,
  type DrawingSet,
  Frame,
  Inside,
  Lion,
  Penguin,
  Pill,
  SOFT,
  Text,
  type Theme,
  Tray,
} from "./primitives";

/*
 * CSS rules as notes for a painter, the browser that decides which one wins, and the two pages
 * it paints (the lesson CSS Architecture).
 */

const SIZES = {
  "base-rules": [310, 62],
  "part-rules": [310, 62],
  "helper-rules": [310, 62],
  "library-rules": [310, 62],
  verdict: [210, 200],
  "penguins-page": [300, 250],
  "lions-page": [230, 190],
} as const;

const { blue, orange } = BRANDS;
const teal: Brand = { fill: "#0f766e", text: PAPER };
const grey: Brand = { fill: "#475569", text: PAPER };
const brown: Brand = { fill: "#8a5a2b", text: PAPER };
const ink: Brand = { fill: INK, text: PAPER };

/** What a note says, and the colour it asks for (none: it's about something else). */
type Note = readonly [text: string, brand?: Brand];
interface Pile {
  /** Without a box, the notes are loose. With two, each note has its own. */
  readonly boxes?: readonly number[];
  readonly notes: readonly Note[];
}
type Piles = Partial<Record<BoardLook, Pile>>;

const TEXT: Note = ["text", ink];
const LINKS: Note = ["links", blue];
const EXACT: Pile = { notes: [LINKS, ["buttons in cards", blue]] };
const old = (text: string): Pile => ({ boxes: [1, 0], notes: [["text, links"], [text, brown]] });
const BASE: Piles = {
  boxed: { boxes: [1], notes: [TEXT, LINKS] },
  loose: { notes: [TEXT, LINKS] },
  blue: { notes: [TEXT, ["all buttons", blue]] },
  orange: { notes: [TEXT, ["all buttons", orange]] },
  exact: EXACT,
  "exact-boxed": { ...EXACT, boxes: [1] },
  old: old("old notes: 212"),
  "old-loud": old("old notes!!!"),
  "old-fewer": old("old notes: 140"),
};

const NAMES: Pile = {
  notes: [
    ["card__button", blue],
    ["card__button--sale", orange],
  ],
};
const PENGUINS: Note = ["penguins’ button", orange];
const PARTS: Piles = {
  boxed: { ...NAMES, boxes: [3] },
  loose: NAMES,
  exact: { notes: [PENGUINS] },
  two: { notes: [PENGUINS, ["penguins’ button", teal]] },
  loud: { notes: [PENGUINS, ["penguins’ button!!!", teal]] },
  clash: {
    boxes: [3],
    notes: [
      ["header", blue],
      ["header", orange],
    ],
  },
  fenced: {
    boxes: [3],
    notes: [
      ["penguins: header", blue],
      ["lions: header", orange],
    ],
  },
  dates: {
    boxes: [3],
    notes: [
      ["card__button", blue],
      ["calendar__button", orange],
    ],
  },
  reversed: { ...NAMES, boxes: [4] },
};

const ORANGE: Pile = { notes: [["orange", orange], ["wide"]] };
const HELPERS: Piles = {
  boxed: { boxes: [4], notes: [["hide"], ["wide"]] },
  orange: ORANGE,
  loud: { notes: [["orange!!!", orange], ["wide"]] },
  "orange-boxed": { ...ORANGE, boxes: [4] },
  reversed: { ...ORANGE, boxes: [3] },
};

const CALENDAR: Pile = { notes: [["calendar’s buttons", grey]] };
const LIBRARY: Piles = { boxed: { ...CALENDAR, boxes: [2] }, loose: CALENDAR };

const Dot = ({ x, y, brand }: { x: number; y: number; brand?: Brand }) => (
  <circle
    cx={x}
    cy={y}
    r={8.5}
    fill={brand?.fill ?? "none"}
    stroke="#7d968a"
    strokeWidth={2}
    className={SOFT}
  />
);

/** A pile of notes: loose sheets, or a box with its number on the side. */
const rules = (drawing: keyof typeof SIZES, piles: Piles) =>
  function Rules({ look, palette }: DrawingProps) {
    const [width, height] = SIZES[drawing];
    const { boxes, notes } = piles[look] ?? { notes: [] };
    const left = boxes ? 42 : 0;
    const row = (i: number) => (notes.length === 1 ? 38 : 25 + i * 27);
    if (look === "empty") return <Tray {...{ look, palette, width, height }} />;
    return (
      <>
        {boxes ? (
          <Tray {...{ look, palette, width, height }} />
        ) : (
          <rect
            x={5}
            y={4}
            width={width - 8}
            height={height - 6}
            fill={palette.faint}
            transform="rotate(-1 155 31)"
          />
        )}
        {boxes?.map((box, i) => (
          <Text
            key={box}
            on={palette.tray}
            x={21}
            y={boxes.length === 1 ? 38 : row(i)}
            textAnchor="middle"
            fontWeight={700}
            fill={palette.onTray}
          >
            {box}
          </Text>
        ))}
        <rect
          x={left + 1}
          y={2}
          width={width - left - 3}
          height={height - 4}
          rx={boxes ? 8 : 3}
          fill={PAPER}
          stroke={palette.sheetEdge}
          strokeWidth={2}
        />
        {boxes?.length === 2 && (
          <path d={`M8 31H${width - 8}`} stroke={palette.trayEdge} strokeWidth={2} />
        )}
        {notes.map(([text, brand], i) => (
          <g key={`${i} ${text}`}>
            <Dot x={left + 19} y={row(i) - 7} brand={brand} />
            <Text
              on={PAPER}
              x={left + 35}
              y={row(i)}
              fill={INK}
              className={text.includes("__") ? "font-mono" : undefined}
              textLength={text === "card__button--sale" ? 224 : undefined}
            >
              {text}
            </Text>
          </g>
        ))}
      </>
    );
  };

const BaseRules = rules("base-rules", BASE);
const PartRules = rules("part-rules", PARTS);
const HelperRules = rules("helper-rules", HELPERS);
const LibraryRules = rules("library-rules", LIBRARY);

/** The winner comes first. `both`: nobody loses. */
interface Result {
  readonly both?: boolean;
  readonly shows?: string;
  readonly notes: readonly Note[];
}
const RESULTS: Partial<Record<BoardLook, Result>> = {
  boxes: {
    notes: [
      ["3 Parts", orange],
      ["1 Base", blue],
    ],
  },
  one: { notes: [["Base", blue]] },
  "one-orange": { notes: [["Base", orange]] },
  exact: {
    notes: [
      ["Parts", orange],
      ["Base", blue],
    ],
  },
  last: {
    notes: [
      ["Parts", teal],
      ["Parts", orange],
      ["Base", blue],
    ],
  },
  quiet: {
    notes: [
      ["Parts", teal],
      ["Helpers", orange],
    ],
  },
  loud: {
    notes: [
      ["Helpers!!!", orange],
      ["Parts", teal],
    ],
  },
  "both-loud": {
    notes: [
      ["Parts!!!", teal],
      ["Helpers!!!", orange],
    ],
  },
  names: {
    notes: [
      ["Parts", orange],
      ["Parts", blue],
    ],
  },
  "base-wins": {
    notes: [
      ["Base", blue],
      ["Parts", orange],
    ],
  },
  helper: { notes: [["4 Helpers"], ["3 Parts", orange]], both: true },
  clash: {
    shows: "header",
    notes: [
      ["Parts", orange],
      ["Parts", blue],
    ],
  },
  fenced: {
    shows: "header",
    both: true,
    notes: [
      ["Penguins", blue],
      ["Lions", orange],
    ],
  },
  library: {
    shows: "Dates",
    notes: [
      ["Library", grey],
      ["3 Parts", orange],
    ],
  },
  "library-boxed": {
    shows: "Dates",
    notes: [
      ["3 Parts", orange],
      ["2 Library", grey],
    ],
  },
  old: {
    notes: [
      ["3 Parts", blue],
      ["0 Old", brown],
    ],
  },
  "old-loud": {
    notes: [
      ["0 Old!!!", brown],
      ["3 Parts", blue],
    ],
  },
  "in-order": {
    notes: [
      ["4 Helpers", orange],
      ["3 Parts", blue],
    ],
  },
  reversed: {
    notes: [
      ["4 Parts", blue],
      ["3 Helpers", orange],
    ],
  },
};

/** What the browser paints, and the notes that fit: the winner, and the ones that lost. */
function Verdict({ look, palette }: DrawingProps) {
  const [width, height] = SIZES.verdict;
  const { notes, both, shows = "Tickets" } = RESULTS[look] ?? RESULTS.boxes!;
  return (
    <>
      <Tray {...{ look, palette, width, height }} />
      <Inside look={look}>
        {both && shows === "header" ? (
          <>
            <Pill x={14} y={16} width={88} radius={3} brand={blue}>
              header
            </Pill>
            <Pill x={108} y={16} width={88} radius={3} brand={orange}>
              header
            </Pill>
          </>
        ) : (
          <Pill
            x={look === "helper" ? 14 : 45}
            y={16}
            width={look === "helper" ? 182 : 120}
            radius={shows === "header" ? 3 : 8}
            brand={(both ? notes[1]?.[1] : notes[0]?.[1]) ?? blue}
          >
            {shows}
          </Pill>
        )}
        {notes.map(([text, brand], i) => {
          const wins = i === 0 || both;
          const y = 66 + i * 42;
          const on = wins ? palette.sheet : palette.tray;
          const fill = wins ? INK : palette.onTray;
          return (
            <g key={`${i} ${text}`}>
              <rect x={10} y={y} width={190} height={38} rx={7} fill={on} className={SOFT} />
              <Dot x={30} y={y + 19} brand={brand} />
              <Text {...{ on, fill }} x={47} y={y + 26} fontWeight={wins ? 700 : 400}>
                {text}
              </Text>
              {wins ? (
                <path
                  d={`M174 ${y + 19}l6 7 11-14`}
                  fill="none"
                  stroke={INK}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <path d={`M44 ${y + 19}h${text.length * 11}`} stroke={fill} strokeWidth={2.5} />
              )}
            </g>
          );
        })}
      </Inside>
    </>
  );
}

const themed = (header: Brand): Theme => ({
  ...DAY,
  brand: header.fill,
  onBrand: header.text,
});

/** Pickets along the bottom of a page: its rules stay inside. */
const Fence = ({ width, y }: { width: number; y: number }) => (
  <g fill="#c99a5b" stroke="#8a6231" strokeWidth={1.5}>
    <rect x={8} y={y + 12} width={width - 16} height={6} />
    {Array.from({ length: Math.floor((width - 12) / 20) }, (_, i) => (
      <path key={i} d={`M${12 + i * 20} ${y + 28}v-22l5-6 5 6v22z`} />
    ))}
  </g>
);

const BUTTONS: Partial<Record<BoardLook, Brand>> = { blue, teal, clash: blue, fenced: blue };

/** The penguins' page, with a button, and sometimes a calendar from a library. */
function PenguinsPage({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["penguins-page"];
  const calendar = look === "calendar" || look === "calendar-orange";
  return (
    <Frame
      {...{ width, height, palette }}
      theme={themed(look === "clash" ? orange : blue)}
      title="Penguins"
    >
      <rect x={14} y={72} width={272} height={116} rx={9} fill="#e3f1fa" />
      <Penguin x={64} y={180} size={1.12} />
      {calendar ? (
        <>
          <rect x={128} y={80} width={150} height={100} rx={7} fill={PAPER} />
          {Array.from({ length: 10 }, (_, i) => (
            <rect
              key={i}
              x={139 + (i % 5) * 27}
              y={89 + Math.floor(i / 5) * 22}
              width={19}
              height={15}
              rx={3}
              fill="#c3d1ca"
            />
          ))}
          <Pill
            x={139}
            y={138}
            width={128}
            height={34}
            radius={8}
            brand={look === "calendar" ? grey : orange}
          >
            Dates
          </Pill>
        </>
      ) : (
        <>
          <Text on="#e3f1fa" x={128} y={104} fill={INK} fontWeight={700}>
            Fish at three!
          </Text>
          {bar(128, 120, 138, DAY.soft)}
          {bar(128, 138, 138, DAY.soft)}
          {bar(128, 156, 92, DAY.soft)}
        </>
      )}
      {look === "fenced" && <Fence width={width} y={215} />}
      <Pill
        x={14}
        y={198}
        width={look === "wide" ? 272 : 120}
        height={38}
        radius={8}
        brand={BUTTONS[look] ?? orange}
      >
        Tickets
      </Pill>
    </Frame>
  );
}

/** The lions' page. `old` and `renewed`: made long ago, and with its first new button. */
function LionsRulesPage({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["lions-page"];
  const aged = look === "old" || look === "renewed";
  const header = aged ? brown : look === "clash" || look === "fenced" ? orange : blue;
  return (
    <Frame {...{ width, height, palette }} theme={themed(header)} title="Lions">
      {aged && <path d={`M3 61H${width - 3}V178a9 9 0 0 1-9 9H12a9 9 0 0 1-9-9z`} fill="#f3e6cf" />}
      <Lion x={62} y={122} />
      <Text on={aged ? "#f3e6cf" : PAPER} x={118} y={98} fill={INK}>
        Roar!
      </Text>
      {look === "fenced" && <Fence width={width} y={158} />}
      <Pill
        x={112}
        y={114}
        width={102}
        height={38}
        radius={look === "old" ? 0 : 8}
        brand={look === "old" ? brown : look === "orange" ? orange : blue}
      >
        Tickets
      </Pill>
    </Frame>
  );
}

/** What the lens shows: every piece has one name of its own. */
function PenguinsXray() {
  const [width, height] = SIZES["penguins-page"];
  const names = [
    ["header", 4, 27, 290, 32],
    ["card", 14, 72, 272, 116],
    ["card__title", 128, 84, 142, 30],
    ["card__button--sale", 14, 198, 200, 38],
  ] as const;
  return (
    <>
      <rect width={width} height={height} rx={10} fill={XRAY.back} />
      <g opacity={0.35}>
        <Penguin x={64} y={180} size={1.12} />
      </g>
      {names.map(([name, x, y, w, h]) => (
        <g key={name}>
          <rect
            {...{ x, y }}
            width={w}
            height={h}
            rx={6}
            fill="none"
            stroke={XRAY.line}
            strokeWidth={2}
            strokeDasharray="6 4"
          />
          <Text
            on={XRAY.back}
            x={x + 9}
            y={y + (name === "card" ? 21 : h / 2 + 6)}
            fontSize={16.5}
            fill={XRAY.text}
            className="font-mono"
          >
            {name}
          </Text>
        </g>
      ))}
    </>
  );
}

export const drawings = {
  "base-rules": { size: SIZES["base-rules"], Drawing: BaseRules },
  "part-rules": { size: SIZES["part-rules"], Drawing: PartRules },
  "helper-rules": { size: SIZES["helper-rules"], Drawing: HelperRules },
  "library-rules": { size: SIZES["library-rules"], Drawing: LibraryRules },
  verdict: { size: SIZES.verdict, Drawing: Verdict },
  "penguins-page": { size: SIZES["penguins-page"], Drawing: PenguinsPage, Xray: PenguinsXray },
  "lions-page": { size: SIZES["lions-page"], Drawing: LionsRulesPage },
} satisfies DrawingSet;
