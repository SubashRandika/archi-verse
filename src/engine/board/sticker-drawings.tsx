import type { BoardLook } from "@/lib/scene-spec";
import { type BoardPalette, type Brand, BRANDS, INK, PAPER, XRAY } from "./colours";
import {
  bar,
  DAY,
  type DrawingProps,
  type DrawingSet,
  Frame,
  Inside,
  Penguin,
  SOFT,
  Text,
  Tray,
} from "./primitives";

/*
 * Ready-made stickers: the page's code with their names, a part that keeps a list of them, the
 * theme, the printer with its catalogue, the printed sheet, and the page on a computer and on a
 * phone (the lesson Tailwind CSS).
 */

const SIZES = {
  "sticker-code": [250, 130],
  "button-part": [250, 110],
  "sticker-theme": [250, 110],
  printer: [270, 190],
  "sticker-sheet": [270, 230],
  "sticker-page": [270, 230],
  "sticker-phone": [130, 230],
} as const;

const { blue, orange } = BRANDS;
const teal: Brand = { fill: "#0f766e", text: PAPER };
const brown: Brand = { fill: "#8a5a2b", text: PAPER };
const night: Brand = { fill: INK, text: PAPER };
const grey: Brand = { fill: "#475569", text: PAPER };
const plum: Brand = { fill: "#7e3f8f", text: PAPER };
/** The same purple, nearly. */
const plum2: Brand = { fill: "#8a4a7f", text: PAPER };
const plum3: Brand = { fill: "#6a3a9a", text: PAPER };
const PLAIN = "#dfe7e3";

type Looks<T> = Partial<Record<BoardLook, T>>;
/** A class name, in the colour of what it does. */
type Sticker = readonly [name: string, brand: Brand];

const BLUE: Sticker = ["bg-blue-600", blue];
const ORANGE: Sticker = ["bg-orange-500", orange];
const ROUND: Sticker = ["rounded-full", teal];
const ROOMY: Sticker = ["px-4", brown];
const OWN: Sticker = ["bg-brand", orange];
const HOVER: Sticker = ["hover:bg-blue-600", blue];
const DARK: Sticker = ["dark:bg-black", night];
const WIDE: Sticker = ["w-full", grey];
const FROM: Sticker = ["md:w-auto", grey];
const PARTY: Sticker = ["bg-party", plum];
const CUT: readonly Sticker[] = [
  ["bg-[#7e3f8f]", plum],
  ["bg-[#8a4a7f]", plum2],
  ["bg-[#6a3a9a]", plum3],
];

const Label = ({ x, y, of: [name, brand] }: { x: number; y: number; of: Sticker }) => (
  <>
    <rect {...{ x, y }} width={name.length * 12.7 + 18} height={32} rx={6} fill={brand.fill} />
    <Text on={brand.fill} x={x + 9} y={y + 23} fill={brand.text} className="font-mono">
      {name}
    </Text>
  </>
);

function Sheet({
  width,
  height,
  palette,
}: {
  width: number;
  height: number;
  palette: BoardPalette;
}) {
  return (
    <rect
      x={1}
      y={1}
      width={width - 2}
      height={height - 2}
      rx={9}
      fill={PAPER}
      stroke={palette.sheetEdge}
      strokeWidth={2}
    />
  );
}

/** `more`: a mark at the bottom, for what isn't shown. */
const CODE: Looks<{ stickers?: readonly Sticker[]; text?: string; more?: string }> = {
  three: { stickers: [BLUE, ROUND, ROOMY] },
  none: { text: "<button>" },
  ten: { stickers: [BLUE, ROUND, ROOMY], more: "× 10" },
  "and-orange": { stickers: [ORANGE, ROUND, ROOMY] },
  brand: { stickers: [OWN, ROUND, ROOMY] },
  hover: { stickers: [OWN, HOVER], more: "…" },
  dark: { stickers: [HOVER, DARK], more: "…" },
  full: { stickers: [OWN, WIDE], more: "…" },
  from: { stickers: [WIDE, FROM], more: "…" },
  uses: { text: "<Button>", more: "× 10" },
  "blue-last": { stickers: [ORANGE, BLUE], more: "…" },
  "orange-last": { stickers: [BLUE, ORANGE], more: "…" },
  pieces: { text: "bg-{colour}-600", more: "…" },
  whole: { stickers: [BLUE, ORANGE], more: "…" },
  cut: { stickers: [CUT[0]!, ROUND, ROOMY] },
  cuts: { stickers: CUT, more: "…" },
  party: { stickers: [PARTY, ROUND, ROOMY] },
};

/** The page's code: the names of the stickers on a button. */
function PageCode({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["sticker-code"];
  const { stickers = [], text, more } = CODE[look] ?? {};
  const top = (height - stickers.length * 40 + 8) / 2;
  return (
    <>
      <Sheet {...{ width, height, palette }} />
      {text && (
        <Text on={PAPER} x={18} y={72} fill={INK} className="font-mono">
          {text}
        </Text>
      )}
      {stickers.map((sticker, i) => (
        <Label key={sticker[0]} x={9} y={top + i * 40} of={sticker} />
      ))}
      {more && (
        <Text
          on={PAPER}
          x={width - 12}
          y={height - 16}
          textAnchor="end"
          fontWeight={700}
          fill={INK}
        >
          {more}
        </Text>
      )}
    </>
  );
}

const PART: Looks<Brand> = { blue, brand: orange, tidy: blue };

/** A part that keeps the list. `tidy`: of two stickers for the same spot, it keeps the last one. */
function ButtonPart({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["button-part"];
  const brand = PART[look];
  return (
    <>
      <Tray {...{ look, palette, width, height }} />
      <Inside look={look}>
        <Text on={palette.tray} x={16} y={36} fontWeight={700} fill={palette.onTray}>
          {look === "tidy" ? "Button: last wins" : "Button"}
        </Text>
        {[brand ?? blue, teal, brown].map(({ fill }, i) => (
          <rect key={i} x={16 + i * 34} y={56} width={28} height={34} rx={6} fill={fill} />
        ))}
        <rect x={134} y={54} width={100} height={38} rx={19} fill={brand?.fill ?? blue.fill} />
        <Text
          on={brand?.fill ?? blue.fill}
          x={184}
          y={80}
          textAnchor="middle"
          fontWeight={700}
          fill={brand?.text ?? PAPER}
        >
          Buy
        </Text>
      </Inside>
    </>
  );
}

/** The list of colours and steps. `brand` and `party`: with a colour of the zoo's own. */
function ThemeList({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["sticker-theme"];
  const own: Looks<Sticker> = { brand: ["brand", orange], party: ["party", plum] };
  const mine = own[look];
  const colours = [blue, teal, brown, grey, { fill: "#a21caf" }, { fill: "#4d7c0f" }, night];
  return (
    <>
      <Sheet {...{ width, height, palette }} />
      {colours.slice(0, mine ? 4 : 7).map(({ fill }, i) => (
        <rect key={fill} x={14 + i * 32} y={14} width={26} height={32} rx={6} fill={fill} />
      ))}
      {mine && <Label x={146} y={14} of={mine} />}
      {[1, 2, 3, 4, 5].map((step, i) => (
        <g key={step}>
          <rect x={14 + i * 46} y={88} width={6 + step * 6} height={9} rx={2} fill={grey.fill} />
          <Text on={PAPER} x={14 + i * 46} y={80} fill={INK}>
            {step}
          </Text>
        </g>
      ))}
    </>
  );
}

const SCREEN: Looks<readonly [text: string, lit: readonly number[]]> = {
  ready: ["all stickers", []],
  three: ["3 used", [6, 12, 24]],
  four: ["4 used", [2, 6, 12, 24]],
  five: ["5 used", [2, 6, 12, 20, 24]],
  waiting: ["bg-brand ?", [12, 24]],
  none: ["2 used", [12, 24]],
  cut: ["cut to order", []],
};
const INKS = [blue, teal, brown, grey, orange, plum];

/** The printer: a huge catalogue, and a screen that says how many are used (the bright ones). */
function Printer({ look, palette }: DrawingProps) {
  const [width, height] = SIZES.printer;
  const [text, lit] = SCREEN[look] ?? SCREEN.ready!;
  return (
    <>
      <Tray {...{ look, palette, width, height }} />
      <rect x={14} y={14} width={width - 28} height={38} rx={6} fill={XRAY.back} />
      <Text on={XRAY.back} x={28} y={40} fill={XRAY.text} className="font-mono">
        {text}
      </Text>
      {Array.from({ length: 33 }, (_, i) => (
        <rect
          key={i}
          x={16 + (i % 11) * 22}
          y={64 + Math.floor(i / 11) * 24}
          width={17}
          height={18}
          rx={4}
          fill={lit.includes(i) ? palette.onTray : INKS[(i * 5 + Math.floor(i / 11)) % 6]!.fill}
          opacity={lit.includes(i) ? 1 : 0.45}
          className={SOFT}
        />
      ))}
      {/* The slot that the sheet comes out of. */}
      <rect x={36} y={148} width={width - 72} height={12} rx={6} fill={XRAY.back} />
      <path d={`M50 154H${width - 50}V${height - 8}H50z`} fill={PAPER} />
    </>
  );
}

/** In the order that Tailwind prints them: names with a prefix come last. */
const SHEETS: Looks<readonly Sticker[]> = {
  three: [ROUND, BLUE, ROOMY],
  none: [],
  four: [ROUND, BLUE, ORANGE, ROOMY],
  brand: [ROUND, OWN, ROOMY],
  hover: [ROUND, OWN, ROOMY, HOVER],
  dark: [ROUND, OWN, ROOMY, HOVER, DARK],
  full: [WIDE, ROUND, OWN, ROOMY],
  from: [WIDE, ROUND, OWN, ROOMY, FROM],
  bare: [ROUND, ROOMY],
  cut: [ROUND, CUT[0]!, ROOMY],
  cuts: [ROUND, CUT[2]!, CUT[0]!, CUT[1]!, ROOMY],
  party: [ROUND, PARTY, ROOMY],
  mixed: [ROUND, BLUE, ROOMY],
};

/** The printed sheet: every sticker once. Further down counts more. `mixed`: old rules as well. */
function PrintedSheet({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["sticker-sheet"];
  const stickers = SHEETS[look] ?? [];
  const old = look === "mixed";
  return (
    <>
      <Sheet {...{ width, height, palette }} />
      {[...Array(9).keys()].map((i) => (
        <circle key={i} cx={width - 14} cy={19 + i * 24} r={4} fill={PLAIN} />
      ))}
      {old && (
        <Text on={PAPER} x={22} y={40} fill={INK} className="font-mono">
          .old-button
        </Text>
      )}
      {stickers.map((sticker, i) => (
        <Label key={sticker[0]} x={12} y={(old ? 62 : 16) + i * 42} of={sticker} />
      ))}
    </>
  );
}

/** How a button looks. `x` and `width`: where it is on the page. */
interface Buy {
  readonly brand?: Brand;
  readonly square?: boolean;
  readonly tight?: boolean;
  readonly wide?: boolean;
}
const BUTTONS: Looks<Buy> = {
  blue: { brand: blue },
  bare: { square: true, tight: true },
  "only-blue": { brand: blue, square: true, tight: true },
  "blue-round": { brand: blue, tight: true },
  grey: {},
  brand: { brand: orange },
  hover: { brand: blue },
  night: { brand: orange },
  full: { brand: orange, wide: true },
  party: { brand: plum },
};
const LISTS: Looks<readonly Brand[]> = {
  list: [blue, blue, blue],
  "list-orange": [blue, blue, orange],
  "list-brand": [orange, orange, orange],
  "list-cuts": [plum, plum2, plum3],
  "list-party": [plum, plum, plum],
};

function Button({
  x,
  y,
  width,
  height = 38,
  square,
  brand,
}: Buy & { x: number; y: number; width: number; height?: number }) {
  const on = brand?.fill ?? PLAIN;
  return (
    <>
      <rect {...{ x, y, width, height }} rx={square ? 0 : height / 2} fill={on} className={SOFT} />
      <Text
        {...{ on }}
        x={x + width / 2}
        y={y + height / 2 + 7}
        textAnchor="middle"
        fontWeight={700}
        fill={brand?.text ?? INK}
      >
        Buy
      </Text>
    </>
  );
}

/** The page that sells tickets, with one button, or with a list of them. */
function TicketsPage({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["sticker-page"];
  const list = LISTS[look];
  const buy = BUTTONS[look] ?? {};
  const dark = look === "night";
  const [page, text] = dark ? ["#000000", PAPER] : [PAPER, INK];
  const size = buy.tight ? 62 : 118;
  return (
    <Frame
      {...{ width, height, palette }}
      theme={{ ...DAY, page, brand: dark ? "#29443a" : "#33473f" }}
      title="Zoo tickets"
    >
      {list ? (
        list.map((brand, i) => (
          <g key={i}>
            <Text on={PAPER} x={18} y={97 + i * 52} fill={INK}>
              {["Adult", "Child", "Group"][i]}
            </Text>
            <Button x={156} y={72 + i * 52} width={96} {...{ brand }} />
          </g>
        ))
      ) : (
        <>
          {/* At night, the penguin is a photo with a light background. */}
          {dark && <rect x={18} y={110} width={84} height={108} rx={6} fill={PLAIN} />}
          <Penguin x={60} y={buy.wide ? 158 : 214} size={buy.wide ? 0.95 : 1.1} />
          <Text on={page} x={122} y={98} fontWeight={700} fill={text}>
            One day
          </Text>
          {bar(122, 116, 110, dark ? "#7d968a" : DAY.soft)}
          {bar(122, 132, 76, dark ? "#7d968a" : DAY.soft)}
          <Button
            x={buy.wide ? 14 : 181 - size / 2}
            y={172}
            width={buy.wide ? width - 28 : size}
            {...buy}
          />
          {look === "hover" && (
            <path
              d="M214 192v34l8-8 6 13 7-3-6-13h11z"
              fill={PAPER}
              stroke={INK}
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
          )}
        </>
      )}
    </Frame>
  );
}

/** What the lens shows: the names on the button. */
function TicketsXray() {
  const [width, height] = SIZES["sticker-page"];
  return (
    <>
      <rect width={width} height={height} rx={10} fill={XRAY.back} />
      <g opacity={0.35}>
        <Penguin x={60} y={214} size={1.1} />
      </g>
      <rect
        x={110}
        y={142}
        width={142}
        height={82}
        rx={12}
        fill="none"
        stroke={XRAY.line}
        strokeWidth={2}
        strokeDasharray="6 4"
      />
      {[BLUE, ROUND, ROOMY].map(([name], i) => (
        <Text
          key={name}
          on={XRAY.back}
          x={181}
          y={164 + i * 24}
          textAnchor="middle"
          fontSize={17}
          fill={XRAY.text}
          className="font-mono"
        >
          {name}
        </Text>
      ))}
    </>
  );
}

/** The same page on a phone: its button always fills the whole width. */
function TicketsPhone({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["sticker-phone"];
  const blank = look === "blank";
  return (
    <>
      <rect width={width} height={height} rx={18} fill={palette.phone} />
      <rect x={7} y={9} width={width - 14} height={height - 18} rx={11} fill={PAPER} />
      {!blank && (
        <>
          <path
            d={`M7 20a11 11 0 0 1 11-11h${width - 36}a11 11 0 0 1 11 11v24H7z`}
            fill="#33473f"
          />
          <Text on="#33473f" x={20} y={35} fontWeight={700} fill={PAPER}>
            Zoo
          </Text>
          <Penguin x={65} y={156} size={1.05} />
          <Button x={14} y={172} width={width - 28} brand={orange} />
        </>
      )}
    </>
  );
}

export const drawings = {
  "sticker-code": { size: SIZES["sticker-code"], Drawing: PageCode },
  "button-part": { size: SIZES["button-part"], Drawing: ButtonPart },
  "sticker-theme": { size: SIZES["sticker-theme"], Drawing: ThemeList },
  printer: { size: SIZES.printer, Drawing: Printer },
  "sticker-sheet": { size: SIZES["sticker-sheet"], Drawing: PrintedSheet },
  "sticker-page": { size: SIZES["sticker-page"], Drawing: TicketsPage, Xray: TicketsXray },
  "sticker-phone": { size: SIZES["sticker-phone"], Drawing: TicketsPhone },
} satisfies DrawingSet;
