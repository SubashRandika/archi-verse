import type { BoardLook } from "@/lib/scene-spec";
import { type Brand, BRANDS, INK, PAPER, XRAY } from "./colours";
import {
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
 * A button's code with its look, the number of tickets left, the library that sews styles while
 * the page is open, the build tool that sews them beforehand, the server, the styles in the page,
 * and the page (the lesson CSS-in-JS).
 */

const SIZES = {
  "button-code": [250, 110],
  "ticket-count": [250, 90],
  "first-page": [250, 110],
  tailor: [270, 230],
  "night-tailor": [270, 200],
  "ticket-page": [270, 230],
  "page-styles": [270, 230],
} as const;

const { blue, orange } = BRANDS;
const teal: Brand = { fill: "#0f766e", text: PAPER };
const plum: Brand = { fill: "#7e3f8f", text: PAPER };

type Looks<T> = Partial<Record<BoardLook, T>>;
/** A line of code or a rule, and the colour it's about. */
type Line = readonly [text: string, brand?: Brand];

const Dot = ({ x, y, brand }: { x: number; y: number; brand: Brand }) => (
  <circle cx={x} cy={y} r={8} fill={brand.fill} className={SOFT} />
);

const BLUE: Line = ["look: blue", blue];
const FEW: Line = ["under 5: orange", orange];
const CODE: Looks<readonly Line[]> = {
  few: [["button"], BLUE, FEW],
  plain: [["button"]],
  blue: [["button"], BLUE],
  bar: [BLUE, FEW, ["width: left", teal]],
  belt: [BLUE, FEW, ["width: var(--n)", teal]],
  fixed: [
    ["plenty: blue", blue],
    ["few: orange", orange],
  ],
  inside: [["page {"], ["  field = new", plum], ["}"]],
  outside: [["field = new", plum], ["page { field }"]],
};

/** The button's code, with its look in the same file. */
function ButtonCode({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["button-code"];
  const lines = CODE[look];
  if (!lines) return <Tray {...{ look, palette, width, height }} />;
  return (
    <>
      <path
        d={`M10 1H${width - 28}L${width - 1} 28V${height - 10}a9 9 0 0 1-9 9H10a9 9 0 0 1-9-9V10a9 9 0 0 1 9-9z`}
        fill={PAPER}
        stroke={palette.sheetEdge}
        strokeWidth={2}
      />
      <path d={`M${width - 28} 1v18a9 9 0 0 0 9 9h18z`} fill="#c3d1ca" />
      {lines.map(([text, brand], i) => {
        const y = [0, 62, 46, 32][lines.length]! + i * 32;
        return (
          <g key={text}>
            {brand && <Dot x={24} y={y - 7} brand={brand} />}
            <Text on={PAPER} x={42} y={y} fill={INK} className="font-mono" xmlSpace="preserve">
              {text}
            </Text>
          </g>
        );
      })}
    </>
  );
}

const LEFT: Looks<number> = { "left-50": 50, "left-40": 40, "left-30": 30, "left-3": 3 };

/** How many tickets are left: a ticket with a number on it. */
function TicketCount({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["ticket-count"];
  const mid = height / 2;
  return (
    <>
      <path
        d={`M2 2H${width - 2}V${mid - 13}a13 13 0 0 0 0 26V${height - 2}H2V${mid + 13}a13 13 0 0 0 0-26z`}
        fill={PAPER}
        stroke={palette.sheetEdge}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <path d="M92 10V80" stroke="#7d968a" strokeWidth={2} strokeDasharray="5 6" />
      <Text on={PAPER} x={54} y={59} fontSize={38} fontWeight={700} textAnchor="middle" fill={INK}>
        {LEFT[look] ?? 50}
      </Text>
      <Text on={PAPER} x={108} y={52} fill={INK}>
        tickets left
      </Text>
    </>
  );
}

/** Something to wear: its colour, and the name (class) it got. A `belt` makes it adjustable. */
interface Dress {
  readonly what: string;
  readonly name: string;
  readonly brand: Brand;
  readonly belt?: boolean;
}
const K7: Dress = { what: "blue", name: "k7", brand: blue };
const M4: Dress = { what: "orange", name: "m4", brand: orange };
const wide = (n: number): Dress => ({ what: `${n}%`, name: `w${n}`, brand: teal });
const BELT: Dress = { what: "bar", name: "v1", brand: teal, belt: true };
const field = (n: number): Dress => ({ what: "field", name: `f${n}`, brand: plum });
const DRESSES: Looks<readonly Dress[]> = {
  both: [K7, M4],
  blue: [K7],
  "bar-1": [K7, M4, wide(50)],
  "bar-2": [K7, M4, wide(50), wide(40)],
  "bar-3": [K7, M4, wide(50), wide(40), wide(30)],
  unknown: [K7, M4],
  belt: [K7, M4, BELT],
  "only-belt": [BELT],
  field: [field(1)],
  fields: [field(1), field(2), field(3)],
};

/** A shirt, about 34 × 30 units. */
const Shirt = ({ x, y, brand, belt }: { x: number; y: number; brand: Brand; belt?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d="M10 0q7 6 14 0l10 7-5 9-5-3v17H10V13l-5 3-5-9z"
      fill={brand.fill}
      className={SOFT}
      strokeLinejoin="round"
    />
    {belt && <path d="M10 21h14" stroke="#ffd166" strokeWidth={5} />}
  </g>
);

const tailor = (drawing: "tailor" | "night-tailor") =>
  function Tailor({ look, palette }: DrawingProps) {
    const [width, height] = SIZES[drawing];
    const night = drawing === "night-tailor";
    const dresses = DRESSES[look] ?? [];
    return (
      <>
        <Tray {...{ look, palette, width, height }} />
        <Inside look={look}>
          {/* A tape measure, or the night sky. */}
          <rect
            x={10}
            y={10}
            width={width - 20}
            height={24}
            rx={6}
            fill={night ? "#1e2a52" : "#ffd166"}
          />
          {night ? (
            <>
              <path d="M34 14a8 8 0 1 0 5 15a10 10 0 0 1-5-15z" fill="#ffe9ad" />
              {[80, 124, 171, 214, 241].map((x, i) => (
                <circle key={x} cx={x} cy={i % 2 ? 17 : 26} r={2} fill="#ffe9ad" />
              ))}
            </>
          ) : (
            Array.from({ length: 16 }, (_, i) => (
              <path key={i} d={`M${20 + i * 15.3} 10v${i % 5 ? 8 : 14}`} stroke={INK} />
            ))
          )}
          {dresses.map(({ what, name, brand, belt }, i) => {
            const [gap, tall] = dresses.length > 4 ? [37, 34] : [46, 40];
            const y = 41 + i * gap;
            return (
              <g key={name}>
                <rect x={10} y={y} width={width - 20} height={tall} rx={7} fill={palette.sheet} />
                <Shirt x={20} y={y + tall / 2 - 15} brand={brand} belt={belt} />
                <Text on={palette.sheet} x={66} y={y + tall / 2 + 7} fill={INK}>
                  {what}
                </Text>
                <path
                  d={`M${width - 78} ${y + tall / 2 - 15}h54a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6h-54l-10-15z`}
                  fill={brand.fill}
                />
                <circle cx={width - 77} cy={y + tall / 2} r={3} fill={PAPER} />
                <Text
                  on={brand.fill}
                  x={width - 45}
                  y={y + tall / 2 + 7}
                  textAnchor="middle"
                  fontWeight={700}
                  fill={brand.text}
                  className="font-mono"
                >
                  {name}
                </Text>
              </g>
            );
          })}
          {look === "unknown" && (
            <>
              <rect x={10} y={133} width={width - 20} height={40} rx={7} fill={palette.sheet} />
              <Shirt x={20} y={138} brand={teal} />
              <Text on={palette.sheet} x={66} y={160} fill={INK}>
                width: ?
              </Text>
            </>
          )}
        </Inside>
      </>
    );
  };

const Library = tailor("tailor");
const NightTailor = tailor("night-tailor");

const rule = ({ name, brand }: Dress): Line => [`.${name}`, brand];
const SHEETS: Looks<readonly (readonly Line[])[]> = {
  both: [[K7, M4].map(rule)],
  none: [[]],
  blue: [[K7].map(rule)],
  "bar-1": [[K7, M4, wide(50)].map(rule)],
  "bar-2": [[K7, M4, wide(50), wide(40)].map(rule)],
  "bar-3": [[...[K7, M4, wide(50), wide(40), wide(30)].map(rule), ["…"]]],
  belt: [[K7, M4, BELT].map(rule)],
  mixed: [[K7, M4].map(rule), [BELT].map(rule)],
  field: [[field(1)].map(rule)],
  fields: [[field(1), field(2), field(3)].map(rule)],
};

/** The rules that the page has. With two groups, the first is a file, and the second is sewn. */
function PageStyles({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["page-styles"];
  const groups = SHEETS[look] ?? [[]];
  let top = 3;
  return groups.map((lines, g) => {
    const y = top;
    const tall = groups.length === 1 ? height - 6 : lines.length * 36 + 14;
    top += tall + 10;
    return (
      <g key={g}>
        <rect
          x={2}
          y={y}
          width={width - 4}
          height={tall}
          rx={7}
          fill={PAPER}
          stroke={palette.sheetEdge}
          strokeWidth={2}
        />
        {lines.map(([text, brand], i) => {
          const base = y + 32 + i * 36;
          return (
            <g key={text}>
              {brand && <Dot x={24} y={base - 7} brand={brand} />}
              <Text on={PAPER} x={42} y={base} fill={INK} className="font-mono">
                {text}
              </Text>
            </g>
          );
        })}
      </g>
    );
  });
}

/** What the server sends: the page's HTML, and its styles if somebody remembers them. */
function FirstPage({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["first-page"];
  const things: readonly Line[] = [
    ["HTML", { fill: "#33473f", text: PAPER }],
    ...(look === "html" ? [] : [["styles", blue] as const]),
  ];
  return (
    <>
      <Tray {...{ look, palette, width, height }} />
      <Inside look={look}>
        <path
          d={`M92 34v-6a33 22 0 0 1 66 0v6`}
          fill="none"
          stroke="#c99a5b"
          strokeWidth={7}
          strokeLinecap="round"
        />
        <rect x={14} y={34} width={width - 28} height={64} rx={9} fill="#c99a5b" />
        {things.map(([text, brand], i) => (
          <g key={text}>
            <rect x={26 + i * 102} y={46} width={94} height={40} rx={6} fill={brand!.fill} />
            <Text
              on={brand!.fill}
              x={73 + i * 102}
              y={73}
              textAnchor="middle"
              fontWeight={700}
              fill={brand!.text}
            >
              {text}
            </Text>
          </g>
        ))}
      </Inside>
    </>
  );
}

/** How the page looks. `bar`: how much of the bar is full. `typed`: what's in the name field. */
interface Shop {
  readonly left: number;
  readonly button?: Brand;
  readonly bar?: boolean;
  readonly typed?: string;
}
const SHOPS: Looks<Shop> = {
  blue: { left: 50, button: blue },
  "blue-40": { left: 40, button: blue },
  orange: { left: 3, button: orange },
  bare: { left: 50 },
  "bar-50": { left: 50, button: blue, bar: true },
  "bar-40": { left: 40, button: blue, bar: true },
  "bar-30": { left: 30, button: blue, bar: true },
  "bar-3": { left: 3, button: orange, bar: true },
  field: { left: 50, typed: "" },
  typed: { left: 50, typed: "Tom" },
};

/** The page that sells tickets. */
function TicketPage({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["ticket-page"];
  const shop = SHOPS[look];
  if (!shop)
    return (
      <>
        <rect
          x={1}
          y={1}
          width={width - 2}
          height={height - 2}
          rx={10}
          fill={PAPER}
          stroke={palette.trayEdge}
          strokeWidth={2.5}
        />
        <circle cx={16} cy={13} r={4.5} fill={DAY.soft} />
        <circle cx={31} cy={13} r={4.5} fill={DAY.soft} />
      </>
    );
  const { left, button, bar, typed } = shop;
  const plain = "#dfe7e3";
  return (
    <Frame {...{ width, height, palette }} theme={{ ...DAY, brand: "#33473f" }} title="Zoo tickets">
      <Penguin x={60} y={214} size={1.1} />
      <Text on={PAPER} x={122} y={98} fontWeight={700} fill={INK}>
        {typed === undefined ? `${left} left` : "Your name"}
      </Text>
      {bar && (
        <>
          <rect x={122} y={116} width={118} height={16} rx={8} fill={plain} />
          <rect
            x={122}
            y={116}
            width={Math.max(10, 1.18 * left)}
            height={16}
            rx={8}
            fill={teal.fill}
            className={SOFT}
          />
        </>
      )}
      {typed !== undefined && (
        <>
          <rect
            x={122}
            y={112}
            width={118}
            height={38}
            fill={PAPER}
            stroke={plum.fill}
            strokeWidth={2.5}
          />
          <Text on={PAPER} x={132} y={138} fill={INK}>
            {typed}
          </Text>
        </>
      )}
      <rect
        x={122}
        y={172}
        width={118}
        height={38}
        rx={button ? 19 : 0}
        fill={button?.fill ?? plain}
        className={SOFT}
      />
      <Text
        on={button?.fill ?? plain}
        x={181}
        y={198}
        textAnchor="middle"
        fontWeight={700}
        fill={button?.text ?? INK}
      >
        Buy
      </Text>
    </Frame>
  );
}

/** What the lens shows: the name that the button really has. */
function TicketXray({ look }: { look: BoardLook }) {
  const [width, height] = SIZES["ticket-page"];
  const pieces = [
    ["p", 114, 74, 130, 36],
    [look === "orange" ? "button .m4" : "button .k7", 110, 164, 142, 52],
  ] as const;
  return (
    <>
      <rect width={width} height={height} rx={10} fill={XRAY.back} />
      <g opacity={0.35}>
        <Penguin x={60} y={214} size={1.1} />
      </g>
      {pieces.map(([name, x, y, w, h]) => (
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
          <Text on={XRAY.back} x={x + 10} y={y + h / 2 + 7} fill={XRAY.text} className="font-mono">
            {name}
          </Text>
        </g>
      ))}
    </>
  );
}

export const drawings = {
  "button-code": { size: SIZES["button-code"], Drawing: ButtonCode },
  "ticket-count": { size: SIZES["ticket-count"], Drawing: TicketCount },
  "first-page": { size: SIZES["first-page"], Drawing: FirstPage },
  tailor: { size: SIZES.tailor, Drawing: Library },
  "night-tailor": { size: SIZES["night-tailor"], Drawing: NightTailor },
  "ticket-page": { size: SIZES["ticket-page"], Drawing: TicketPage, Xray: TicketXray },
  "page-styles": { size: SIZES["page-styles"], Drawing: PageStyles },
} satisfies DrawingSet;
