import type { ReactNode } from "react";
import type { BoardLook } from "@/lib/scene-spec";
import { type BoardPalette, type Brand, BRANDS, DANGER, GLASS, INK, PAPER, XRAY } from "./colours";
import {
  bar,
  type DrawingProps,
  type DrawingSet,
  Inside,
  Penguin,
  Pill,
  SOFT,
  Text,
  Tray,
} from "./primitives";

/*
 * One token file, pulled apart into three layers, the tool that translates it, and two screens
 * that use it (the lesson Design Tokens).
 */

const SIZES = {
  pots: [300, 130],
  names: [300, 130],
  notes: [300, 130],
  translator: [160, 170],
  pool: [270, 205],
  "pool-app": [130, 240],
} as const;

const BLUE = BRANDS.blue.fill;
const ORANGE = BRANDS.orange.fill;
const PRESSED: Brand = { fill: "#b03a06", text: PAPER };

const line = (i: number) => 36 + i * 37;

/** A name on the left, and what it points to (or its value) on the right. */
function Row({
  i,
  name,
  to,
  dot,
  arrow = true,
  on,
  fill,
}: {
  i: number;
  name: string;
  to: string;
  dot?: string;
  arrow?: boolean;
  on: string;
  fill: string;
}) {
  const y = line(i);
  const text = { on, y, fill, className: `font-mono ${SOFT}` };
  // The text is monospaced: each letter is 0.6 of the font size wide.
  const [start, end] = [(dot ? 46 : 18) + name.length * 12.6 + 7, 286 - to.length * 12.6 - 7];
  return (
    <>
      {dot && <circle cx={26} cy={y - 7} r={9} fill={dot} className={SOFT} />}
      <Text {...text} x={dot ? 46 : 18}>
        {name}
      </Text>
      {arrow && (
        <path
          d={`M${start} ${y - 7}H${end}m-6 -5l6 5-6 5`}
          fill="none"
          stroke={fill}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      <Text {...text} x={286} textAnchor="end">
        {to}
      </Text>
    </>
  );
}

/** What the file says about one token. */
const inFile = (value: string, on: string, fill: string, more?: string) => (
  <>
    <Row i={0} name="$type" to="color" arrow={false} {...{ on, fill }} />
    <Row i={1} name="$value" to={value} arrow={false} {...{ on, fill }} />
    {more && <Row i={2} name="$description" to={more} arrow={false} {...{ on, fill }} />}
  </>
);

/** The raw values: numbered ink pots, or a few fixed sizes. */
function Pots({ look, palette }: DrawingProps) {
  const [width, height] = SIZES.pots;
  const colours = { on: palette.tray, fill: palette.onTray };
  const rows: Partial<Record<BoardLook, ReactNode>> = {
    file: inFile("#2563eb", colours.on, colours.fill),
    typo: inFile("big", colours.on, colours.fill),
    sizes: [8, 16, 24].map((size, i) => (
      <g key={size}>
        <Row i={i} name={`space-${size / 4}`} to={`${size}px`} arrow={false} {...colours} />
        <rect x={130} y={line(i) - 14} width={size * 3} height={14} rx={3} fill={palette.faint} />
      </g>
    )),
  };
  return (
    <>
      <Tray {...{ look, palette, width, height }} />
      <Inside look={look}>
        {rows[look] ??
          (
            [
              ["blue-600", BLUE],
              ["orange-400", ORANGE],
              ["red-700", DANGER],
            ] as const
          ).map(([name, value], i) => (
            <g key={name}>
              <rect x={17} y={line(i) - 21} width={18} height={6} rx={2} fill={palette.faint} />
              <rect x={13} y={line(i) - 17} width={26} height={24} rx={5} fill={GLASS} />
              <rect x={16} y={line(i) - 10} width={20} height={14} rx={3} fill={value} />
              <g transform="translate(4 0)">
                <Text {...colours} x={42} y={line(i)} className="font-mono">
                  {name}
                </Text>
              </g>
              <Text {...colours} x={286} y={line(i)} textAnchor="end" className="font-mono">
                {value}
              </Text>
            </g>
          ))}
      </Inside>
    </>
  );
}

const WATER = ["water", "blue-600", BLUE] as const;
type Entry = readonly [name: string, to: string, dot?: string];
const LISTS: Partial<Record<BoardLook, readonly Entry[]>> = {
  blue: [["brand", "blue-600", BLUE], ["extra", "orange-400", ORANGE], WATER],
  orange: [["brand", "orange-400", ORANGE], ["extra", "orange-400", ORANGE], WATER],
  "bad-names": [
    ["blue", "orange-400", ORANGE],
    ["blue2", "blue-600", BLUE],
    ["kai-new", "blue-600", BLUE],
  ],
  sizes: [
    ["gap", "space-4"],
    ["corner", "space-2"],
    ["title", "font+size"],
  ],
  renamed: [["brand", "blue-600", BLUE], ["action", "orange-400", ORANGE], WATER],
  "both-names": [
    ["brand", "blue-600", BLUE],
    ["action", "orange-400", ORANGE],
    ["extra", "action", ORANGE],
  ],
  circle: [["brand", "extra", GLASS], ["extra", "brand", GLASS], WATER],
};

/** Names with a purpose: a list on the wall that says which pot to take. */
function Names({ look, palette }: DrawingProps) {
  const [width, height] = SIZES.names;
  const colours = { on: palette.sheet, fill: INK };
  if (look === "empty") return <Tray {...{ look, palette, width, height }} />;
  return (
    <>
      <rect
        x={1}
        y={1}
        width={width - 2}
        height={height - 2}
        rx={5}
        fill={palette.sheet}
        stroke={palette.sheetEdge}
        strokeWidth={2}
      />
      {look === "file"
        ? inFile("{blue-600}", colours.on, colours.fill, "main")
        : (LISTS[look] ?? LISTS.blue!).map(([name, to, dot], i) => (
            <Row key={name} {...{ i, name, to, dot }} {...colours} />
          ))}
    </>
  );
}

const TAGS: Partial<Record<BoardLook, readonly Entry[]>> = {
  brand: [["button-bg", "brand", BLUE]],
  extra: [["button-bg", "extra", ORANGE]],
  action: [["button-bg", "action", ORANGE]],
};

/** Names for one part: little notes with a hole, tied to the part. */
function Notes({ look, palette }: DrawingProps) {
  const [width, height] = SIZES.notes;
  const paper = (i: number) => (
    <rect x={8} y={line(i) - 25} width={284} height={34} rx={5} fill={palette.sheet} />
  );
  const words = { on: palette.tray, fill: palette.onTray };
  return (
    <>
      <Tray {...{ look, palette, width, height }} />
      <Inside look={look}>
        {look === "many"
          ? Array.from({ length: 45 }, (_, i) => (
              <g
                key={i}
                transform={`translate(${10 + (i % 9) * 31.5} ${7 + Math.floor(i / 9) * 24})`}
              >
                <rect width={28} height={20} rx={3} fill={palette.sheet} />
                {bar(5, 7, 12 + ((i * 7) % 8), palette.faint)}
              </g>
            ))
          : look === "name-parts"
            ? (
                [
                  ["button", "part", 14, 98],
                  ["bg", "what", 126, 58],
                  ["hover", "when", 198, 86],
                ] as const
              ).map(([word, means, x, w]) => (
                <g key={word}>
                  <rect x={x} y={26} width={w} height={42} rx={5} fill={palette.sheet} />
                  <Text
                    on={palette.sheet}
                    x={x + w / 2}
                    y={54}
                    textAnchor="middle"
                    fill={INK}
                    className="font-mono"
                  >
                    {word}
                  </Text>
                  <Text {...words} x={x + w / 2} y={106} textAnchor="middle">
                    {means}
                  </Text>
                </g>
              ))
            : look === "file"
              ? inFile("{brand}", words.on, words.fill)
              : (TAGS[look] ?? TAGS.brand!).map(([name, to, dot], i) => (
                  <g key={name}>
                    {paper(i)}
                    <Row {...{ i, name, to, dot }} on={palette.sheet} fill={INK} />
                  </g>
                ))}
      </Inside>
    </>
  );
}

/** One file goes in at the top, and two languages come out at the bottom. */
function Translator({ look, palette }: DrawingProps) {
  const [width, height] = SIZES.translator;
  const stopped = look === "stopped";
  return (
    <>
      <rect
        x={45}
        y={2}
        width={70}
        height={56}
        rx={5}
        fill={palette.sheet}
        stroke={palette.sheetEdge}
      />
      <Text on={palette.sheet} x={80} y={33} textAnchor="middle" fill={INK} className="font-mono">
        {"{ }"}
      </Text>
      <g transform="translate(0 44)">
        <Tray {...{ look, palette, width }} height={height - 44} />
      </g>
      <path d="M36 56h88" stroke={palette.faint} strokeWidth={6} strokeLinecap="round" />
      <circle cx={80} cy={86} r={17} fill={stopped ? DANGER : palette.sheet} className={SOFT} />
      <path
        d={stopped ? "M73 79l14 14M87 79l-14 14" : "M71 87l6 7 12-15"}
        fill="none"
        stroke={stopped ? PAPER : INK}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g opacity={stopped ? 0.35 : 1} className={SOFT}>
        {["css", "app"].map((name, i) => (
          <g key={name}>
            <rect x={14 + i * 70} y={118} width={62} height={36} rx={5} fill={palette.sheet} />
            <Text
              on={palette.sheet}
              x={45 + i * 70}
              y={143}
              textAnchor="middle"
              fill={INK}
              className="font-mono"
            >
              {name}
            </Text>
          </g>
        ))}
      </g>
    </>
  );
}

/** A penguin in its pool. The water has a colour of its own. */
function Pool({
  x,
  y,
  width,
  height,
  water,
  palette,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  water: string;
  palette: BoardPalette;
}) {
  const top = y + height * 0.52;
  const wave = width / 4;
  return (
    <>
      <rect
        {...{ x, y, width, height }}
        rx={8}
        fill={PAPER}
        stroke={palette.faint}
        strokeWidth={1.5}
      />
      <Penguin x={x + width / 2} y={y + height - 12} size={0.98} />
      <path
        d={`M${x} ${top}q${wave / 2} -9 ${wave} 0t${wave} 0t${wave} 0t${wave} 0V${y + height - 8}a8 8 0 0 1 -8 8H${x + 8}a8 8 0 0 1 -8 -8z`}
        fill={water}
        className={SOFT}
      />
    </>
  );
}

/** The page about the penguins. */
function PoolPage({ look, palette }: DrawingProps) {
  const [width, height] = SIZES.pool;
  const none: Brand = { fill: palette.sheet, text: INK };
  const main =
    look === "bare" ? none : look === "orange" || look === "flood" ? BRANDS.orange : BRANDS.blue;
  const messy = look === "messy";
  const button: Brand =
    look === "button" ? BRANDS.orange : look === "hover" ? PRESSED : look === "lost" ? none : main;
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
      <rect x={1} y={25} width={width - 2} height={36} fill={main.fill} className={SOFT} />
      <Text on={main.fill} x={16} y={50} fontWeight={700} fill={main.text}>
        Penguins
      </Text>
      <Pool
        x={messy ? 7 : 16}
        y={messy ? 66 : 77}
        width={messy ? 132 : 138}
        height={messy ? 121 : 112}
        water={look === "flood" ? ORANGE : BLUE}
        palette={palette}
      />
      {bar(messy ? 161 : 170, messy ? 74 : 84, 84, palette.faint)}
      {bar(messy ? 176 : 170, messy ? 87 : 104, 60, palette.faint)}
      {bar(messy ? 166 : 170, messy ? 113 : 124, 74, palette.faint)}
      <Pill
        x={messy ? 158 : 170}
        y={messy ? 137 : 149}
        width={messy ? 98 : 84}
        height={messy ? 32 : 40}
        radius={messy ? 2 : 8}
        brand={button}
      >
        Feed
      </Pill>
      {look === "hover" && (
        <path
          d="M236 172v26l6-6 5 10 6-3-5-10h9z"
          fill={PAPER}
          stroke={INK}
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
      )}
    </>
  );
}

/** The same page in an app that was made for phones. */
function PoolApp({ look, palette }: DrawingProps) {
  const brand = look === "orange" ? BRANDS.orange : BRANDS.blue;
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
        d="M9 22a11 11 0 0 1 11-11h90a11 11 0 0 1 11 11v21h-112z"
        fill={brand.fill}
        className={SOFT}
      />
      <Text on={brand.fill} x={65} y={35} textAnchor="middle" fontWeight={700} fill={brand.text}>
        Penguins
      </Text>
      <Pool x={17} y={53} width={96} height={112} water={BLUE} palette={palette} />
      <Pill x={17} y={178} width={96} height={40} radius={8} brand={brand}>
        Feed
      </Pill>
    </>
  );
}

/** What the lens shows: names instead of colours. */
function PoolXray({ look }: { look: BoardLook }) {
  const note = look === "button" || look === "hover" || look === "lost";
  const [width, height] = SIZES.pool;
  const areas = [
    ["brand", 3, 27, width - 6, 32, 14, 48],
    ["water", 16, 134, 138, 55, 58, 167],
    [note ? "button-bg" : "brand", 162, 149, 100, 40, note ? 168 : 187, 175],
  ] as const;
  return (
    <>
      <rect width={width} height={height} rx={10} fill={XRAY.back} />
      <g opacity={0.35}>
        <Penguin x={85} y={177} size={0.98} />
      </g>
      {areas.map(([name, x, y, w, h, textX, textY]) => (
        <g key={y}>
          <rect
            {...{ x, y }}
            width={w}
            height={h}
            rx={6}
            fill={XRAY.back}
            stroke={XRAY.line}
            strokeWidth={2}
            strokeDasharray="6 4"
          />
          <Text
            on={XRAY.back}
            x={textX}
            y={textY}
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
  pots: { size: SIZES.pots, Drawing: Pots },
  names: { size: SIZES.names, Drawing: Names },
  notes: { size: SIZES.notes, Drawing: Notes },
  translator: { size: SIZES.translator, Drawing: Translator },
  pool: { size: SIZES.pool, Drawing: PoolPage, Xray: PoolXray },
  "pool-app": { size: SIZES["pool-app"], Drawing: PoolApp },
} satisfies DrawingSet;
