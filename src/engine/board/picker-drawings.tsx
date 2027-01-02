import type { ReactNode } from "react";
import type { BoardLook } from "@/lib/scene-spec";
import {
  type BoardPalette,
  type Brand,
  BRANDS,
  DANGER,
  INK,
  OWN,
  PAPER,
  PARCEL,
  XRAY,
} from "./colours";
import {
  bar,
  type DrawingProps,
  type DrawingSet,
  Inside,
  Penguin,
  SOFT,
  Text,
  Tray,
} from "./primitives";

/*
 * One interface part, pulled apart: a picker for animals, its look, its behaviour and its words,
 * and where it comes from (the lesson Component Libraries).
 */

const SIZES = {
  visitors: [120, 270],
  clothes: [260, 120],
  body: [260, 190],
  words: [260, 110],
  shelf: [210, 160],
  checks: [140, 175],
  visit: [270, 215],
} as const;

const ANIMALS = ["Giraffe", "Lion", "Penguin"] as const;
/** The text on a closed picker. */
const chosen = (look: BoardLook) =>
  look === "picked" ? "Penguin" : look === "lion" ? "Lion" : "Choose one";
/** What a picker wears. Everything else is blue. */
const CLOTHES: Partial<Record<BoardLook, Brand>> = {
  plain: { fill: "#e7eae8", text: INK, edge: "#6b8579" },
  own: { fill: OWN.page.feed, text: PAPER },
  orange: BRANDS.orange,
  named: BRANDS.orange,
};

/** A closed picker. `icon`: the colour of a small picture before the text. */
function Field({
  x,
  y,
  width,
  look,
  icon,
}: {
  x: number;
  y: number;
  width: number;
  look: BoardLook;
  icon?: string;
}) {
  const { fill, text, edge }: Brand = CLOTHES[look] ?? BRANDS.blue;
  return (
    <>
      <rect
        {...{ x, y, width }}
        height={42}
        rx={look === "plain" ? 0 : 12}
        fill={fill}
        stroke={edge}
        strokeWidth={edge && 2}
        className={SOFT}
      />
      {icon && (
        <g transform={`translate(${x + 10} ${y + 9})`}>
          <rect width={24} height={24} rx={5} fill={icon} />
          <circle cx={8} cy={8} r={3} fill={PAPER} />
          <path d="M3 21l7-8 5 5 3-3 3 6z" fill={PAPER} />
        </g>
      )}
      <Text on={fill} x={x + (icon ? 42 : 14)} y={y + 28} fontWeight={700} fill={text}>
        {chosen(look)}
      </Text>
      <path
        d={`M${x + width - 29} ${y + 18}l7 8 7-8`}
        fill="none"
        stroke={text}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  );
}

/** Three ways to use a page: with a pointer, with keys, with a screen reader. */
function Visitors({ look, palette }: DrawingProps) {
  const [width, height] = SIZES.visitors;
  const icons: readonly (readonly [BoardLook, ReactNode])[] = [
    [
      "hand",
      <path key="hand" d="M-12 -21v38l10-9 7 16 8-4-7-15h14z" fill={PAPER} strokeWidth={3} />,
    ],
    [
      "keys",
      <g key="keys">
        <rect x={-21} y={-21} width={42} height={42} rx={8} fill={PAPER} strokeWidth={3} />
        <path d="M0 -10v19M-8 2l8 8 8-8" fill="none" strokeWidth={4} />
      </g>,
    ],
    [
      "ears",
      <g key="ears">
        <path d="M-20 8v-6a20 20 0 0 1 40 0v6" fill="none" strokeWidth={5} />
        <rect x={-27} y={3} width={14} height={22} rx={6} fill={PAPER} strokeWidth={3} />
        <rect x={13} y={3} width={14} height={22} rx={6} fill={PAPER} strokeWidth={3} />
      </g>,
    ],
  ];
  return (
    <>
      <Tray {...{ look, palette, width, height }} />
      {icons.map(([name, icon], i) => (
        <g
          key={name}
          transform={`translate(60 ${50 + i * 85})`}
          opacity={look === "all" || look === name ? 1 : 0.25}
          stroke={INK}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={SOFT}
        >
          <circle r={36} fill={palette.faint} stroke="none" />
          {icon}
        </g>
      ))}
    </>
  );
}

/** The look of the picker, with nobody in it: like clothes on a hanger. */
function Clothes({ look, palette }: DrawingProps) {
  const [width, height] = SIZES.clothes;
  return (
    <>
      <Tray {...{ look, palette, width, height }} />
      <Inside look={look}>
        <Field x={16} y={14} width={228} look={look} />
        <Text on={palette.tray} x={16} y={95} fill={palette.onTray}>
          {look === "plain"
            ? "no colours yet"
            : look === "orange"
              ? "orange, round"
              : "blue, round"}
        </Text>
      </Inside>
    </>
  );
}

const PICKED: Partial<Record<BoardLook, number>> = { first: 0, second: 1, third: 2 };

/** What the picker does, without any look: only outlines. */
function Behaviour({ look, palette }: DrawingProps) {
  const [width, height] = SIZES.body;
  const at = PICKED[look];
  const line = { fill: "none", stroke: palette.onTray, strokeWidth: 2, strokeDasharray: "6 5" };
  return (
    <>
      <Tray {...{ look, palette, width, height }} />
      <Inside look={look}>
        <rect x={16} y={14} width={228} height={40} rx={6} {...line} />
        <Text on={palette.tray} x={30} y={41} fill={palette.onTray} className="font-mono">
          {at === undefined ? "closed" : "open"}
        </Text>
        <path
          d={at === undefined ? "M215 30l7 8 7-8" : "M215 38l7-8 7 8"}
          fill="none"
          stroke={palette.onTray}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g opacity={at === undefined ? 0.25 : 1} className={SOFT}>
          <rect x={16} y={62} width={228} height={114} rx={6} {...line} />
          {ANIMALS.map((animal, i) => (
            <Text
              key={animal}
              on={palette.tray}
              x={54}
              y={90 + i * 35}
              fill={palette.onTray}
              fontWeight={i === at ? 700 : 400}
            >
              {animal}
            </Text>
          ))}
          {at !== undefined && <path d={`M30 ${75 + at * 35}l13 8-13 8z`} fill={palette.onTray} />}
        </g>
      </Inside>
    </>
  );
}

const SPOKEN: Partial<Record<BoardLook, readonly [string, string]>> = {
  name: ["“Animal,", "choose one”"],
  item: ["“Penguin,", "3 of 3”"],
  lion: ["“Animal,", "Lion”"],
  picked: ["“Animal,", "Penguin”"],
};

/** What a screen reader gets to say about the picker. */
function Words({ look, palette }: DrawingProps) {
  const [width, height] = SIZES.words;
  const [first, second] = SPOKEN[look] ?? SPOKEN.name!;
  return (
    <>
      <Tray {...{ look, palette, width, height }} />
      <Inside look={look}>
        <path
          d="M74 14h160a10 10 0 0 1 10 10v62a10 10 0 0 1-10 10h-160a10 10 0 0 1-10-10v-22l-14-9 14-9v-22a10 10 0 0 1 10-10z"
          fill={palette.sheet}
          stroke={palette.sheetEdge}
        />
        <g stroke={palette.onTray} strokeWidth={4} strokeLinecap="round" fill="none">
          <path d="M18 47v16M27 40v30M36 47v16" />
        </g>
        {[first, second].map((text, i) => (
          <Text key={i} on={palette.sheet} x={84} y={48 + i * 29} fill={INK}>
            {text}
          </Text>
        ))}
      </Inside>
    </>
  );
}

/**
 * Three kinds of ready-made parts: with a look, without one, and as a pattern to copy. Or one
 * parcel with a part of our own, or a box that nobody has touched for years.
 */
function Shelf({ look, palette }: DrawingProps) {
  const [width, height] = SIZES.shelf;
  const kinds: readonly (readonly [BoardLook, ReactNode])[] = [
    [
      "dressed",
      <g key="dressed">
        <rect width={44} height={16} rx={6} y={14} fill={BRANDS.blue.fill} />
        <rect width={44} height={28} rx={6} y={35} fill={BRANDS.blue.fill} opacity={0.35} />
      </g>,
    ],
    [
      "bare",
      <g key="bare" fill="none" stroke={INK} strokeWidth={2} strokeDasharray="4 3">
        <rect width={44} height={16} rx={3} y={14} />
        <rect width={44} height={28} rx={3} y={35} />
      </g>,
    ],
    [
      "pattern",
      <g key="pattern" fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round">
        <path d="M14 18l-10 10 10 10M30 18l10 10-10 10" strokeLinecap="round" />
        <path d="M4 50h30M4 60h20" strokeWidth={4} strokeLinecap="round" opacity={0.5} />
      </g>,
    ],
  ];
  return (
    <>
      <Tray {...{ look, palette, width, height }} />
      <rect x={10} y={122} width={190} height={9} rx={3} fill={PARCEL.fold} />
      <g opacity={look === "parcel" ? 1 : 0} className={SOFT}>
        <rect x={35} y={26} width={140} height={96} rx={6} fill={PARCEL.box} />
        <path d="M35 32a6 6 0 0 1 6-6h128a6 6 0 0 1 6 6v14h-140z" fill={PARCEL.fold} />
        <rect x={94} y={26} width={22} height={34} fill={PARCEL.tape} />
        <rect x={52} y={70} width={106} height={36} rx={4} fill={PAPER} />
        <Text on={PAPER} x={105} y={95} textAnchor="middle" fontWeight={700} fill={INK}>
          picker
        </Text>
      </g>
      {kinds.map(([name, picture], i) => (
        <g
          key={name}
          transform={`translate(${13 + i * 64} ${look === name ? 24 : 40})`}
          opacity={look === "parcel" ? 0 : look === "all" || look === name ? 1 : 0.35}
          className={SOFT}
        >
          <rect width={56} height={82} rx={5} fill={PARCEL.box} />
          <rect x={3} y={6} width={50} height={64} rx={4} fill={PAPER} />
          <g transform="translate(6 0)">{picture}</g>
        </g>
      ))}
      <g
        opacity={look === "dusty" ? 1 : 0}
        stroke={palette.onTray}
        strokeWidth={2}
        fill="none"
        className={SOFT}
      >
        <path d="M2 2l58 58M2 2l76 26M2 2l26 76M2 2h84M2 2v84" />
        <path d="M34 2q-4 8-2 11 0 6-10 9-6 3-9 10-4-2-11 2M64 2q-6 12-2 21-2 16-20 20-14 4-19 19-9-4-21 2" />
      </g>
    </>
  );
}

const TESTS = ["machine", "keys", "words", "look"] as const;
/** How the tests went: `true` for passed, `false` for failed. The others are still to come. */
const RESULTS: Partial<Record<BoardLook, readonly boolean[]>> = {
  done: [true, true, true, true],
  machine: [true],
  failing: [true, false],
};

/** A clipboard with the tests a part has to pass. */
function Checks({ look, palette }: DrawingProps) {
  return (
    <>
      <rect
        x={2}
        y={12}
        width={136}
        height={161}
        rx={8}
        fill={palette.sheet}
        stroke={palette.sheetEdge}
        strokeWidth={2}
      />
      <rect x={42} y={2} width={56} height={22} rx={6} fill={PARCEL.fold} />
      {TESTS.map((name, i) => {
        const passed = RESULTS[look]?.[i];
        return (
          <g key={name} transform={`translate(12 ${32 + i * 34})`}>
            <rect width={24} height={24} rx={5} fill="none" stroke={INK} strokeWidth={2.5} />
            {passed !== undefined && (
              <path
                d={passed ? "M5 12l5 6 9-12" : "M6 6l12 12M18 6l-12 12"}
                fill="none"
                stroke={passed ? INK : DANGER}
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            <Text on={palette.sheet} x={32} y={19} fill={INK}>
              {name}
            </Text>
          </g>
        );
      })}
    </>
  );
}

function Window({ palette, children }: { palette: BoardPalette; children: ReactNode }) {
  const [width, height] = SIZES.visit;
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
      <path d={`M1 25h${width - 2}`} stroke={palette.faint} strokeWidth={1.5} />
      {children}
    </>
  );
}

/** The page where visitors pick the animal they want to see. */
function Visit({ look, palette }: DrawingProps) {
  return (
    <Window palette={palette}>
      <Text on={palette.sheet} x={16} y={54} fontWeight={700} fill={INK}>
        Which animal?
      </Text>
      <Field
        x={16}
        y={68}
        width={238}
        look={look}
        icon={look === "mixed" ? BRANDS.orange.fill : look === "named" ? INK : undefined}
      />
      <Penguin x={58} y={203} size={0.92} />
      {bar(110, 136, 132, palette.faint)}
      {bar(110, 156, 104, palette.faint)}
      {bar(110, 176, 120, palette.faint)}
    </Window>
  );
}

/** What the lens shows: three things in one part. */
function VisitXray() {
  const [width, height] = SIZES.visit;
  const names = ["look", "behaviour", "words"];
  return (
    <>
      <rect width={width} height={height} rx={10} fill={XRAY.back} />
      <g fill="none" stroke={XRAY.line} strokeWidth={2} strokeDasharray="6 4">
        {names.map((name, i) => (
          <rect key={name} x={16 + i * 9} y={68 + i * 34} width={238 - i * 18} height={30} rx={6} />
        ))}
      </g>
      {names.map((name, i) => (
        <Text
          key={name}
          on={XRAY.back}
          x={135}
          y={89 + i * 34}
          textAnchor="middle"
          fontSize={17}
          fontWeight={700}
          fill={XRAY.text}
        >
          {name}
        </Text>
      ))}
    </>
  );
}

export const drawings = {
  visitors: { size: SIZES.visitors, Drawing: Visitors },
  clothes: { size: SIZES.clothes, Drawing: Clothes },
  body: { size: SIZES.body, Drawing: Behaviour },
  words: { size: SIZES.words, Drawing: Words },
  shelf: { size: SIZES.shelf, Drawing: Shelf },
  checks: { size: SIZES.checks, Drawing: Checks },
  visit: { size: SIZES.visit, Drawing: Visit, Xray: VisitXray },
} satisfies DrawingSet;
