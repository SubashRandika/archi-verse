import type { ReactNode } from "react";
import type { BoardLook } from "@/lib/scene-spec";
import { type BoardPalette, BRANDS, INK, PAPER, XRAY } from "./colours";
import { bar, type DrawingProps, Inside, Penguin, Pill, SOFT, Text, Tray } from "./primitives";

/*
 * A page with a list of colours for the day and one for the night, and who decides which one it
 * takes (the lesson Theming). The pages keep their colours whatever theme this app is in.
 */

export const THEME_SIZES = {
  tablet: [170, 150],
  "theme-menu": [170, 150],
  "start-script": [200, 100],
  "day-list": [300, 130],
  "night-list": [300, 130],
  "zoo-page": [310, 270],
  lions: [230, 190],
} as const;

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
const NIGHT: Theme = {
  page: INK,
  card: "#29443a",
  text: "#f4faf6",
  brand: "#93c5fd",
  onBrand: INK,
  soft: "#7d968a",
};
/** The first night list: the brand and the card are still the ones from the day. */
const FIRST: Theme = { ...NIGHT, card: INK, brand: DAY.brand, onBrand: PAPER };
/** What `filter: invert(1)` makes of the day. */
const INVERTED: Theme = {
  page: "#000000",
  card: "#000000",
  text: "#ecdbe1",
  brand: "#da9c14",
  onBrand: "#000000",
  soft: "#604753",
};
/** The second zoo's own colour: the orange is too light for a white page. */
const LIONS = { weak: BRANDS.orange.fill, day: "#b03a06", night: BRANDS.orange.fill } as const;

/** A word that is hard to read on purpose. */
function Weak({
  x,
  y,
  fill,
  on,
  children,
}: Record<"x" | "y", number> & Record<"fill" | "on" | "children", string>) {
  return (
    <Text {...{ x, y, fill, on }} data-weak="">
      {children}
    </Text>
  );
}

const sun = (x: number, y: number, colour: string) => (
  <g transform={`translate(${x} ${y})`} stroke={colour} strokeWidth={3.5} strokeLinecap="round">
    <circle r={8} fill={colour} stroke="none" />
    <path d="M0-14v-4M0 14v4M-14 0h-4M14 0h4M-10-10l-3-3M10 10l3 3M-10 10l-3 3M10-10l3-3" />
  </g>
);
const moon = (x: number, y: number, colour: string) => (
  <path
    transform={`translate(${x} ${y})`}
    d="M5-14a14 14 0 1 0 9 19a11.5 11.5 0 0 1-9-19z"
    fill={colour}
  />
);

/** Nila's tablet, with its switch for day and night. */
export function Tablet({ look, palette }: DrawingProps) {
  const night = look === "night";
  const { page, text } = night ? NIGHT : DAY;
  return (
    <>
      <rect
        x={1}
        y={1}
        width={168}
        height={148}
        rx={16}
        fill={palette.phone}
        stroke={palette.trayEdge}
        strokeWidth={2}
      />
      <rect x={11} y={11} width={148} height={128} rx={8} fill={page} className={SOFT} />
      {night ? moon(85, 47, "#ffd166") : sun(85, 47, "#e07a2f")}
      <Text on={page} x={85} y={92} textAnchor="middle" fontWeight={700} fill={text}>
        {night ? "Night" : "Day"}
      </Text>
      <rect x={61} y={105} width={48} height={24} rx={12} fill={night ? NIGHT.brand : "#6b8579"} />
      <circle cx={night ? 97 : 73} cy={117} r={9} fill={night ? INK : PAPER} />
    </>
  );
}

/** The zoo's own menu: light, dark, or the same as the device. */
export function ThemeMenu({ look, palette }: DrawingProps) {
  const [width, height] = THEME_SIZES["theme-menu"];
  return (
    <>
      <Tray {...{ look, palette, width, height }} />
      <Inside look={look}>
        {(["light", "dark", "device"] as const).map((name, i) => {
          const chosen = look === name;
          const y = 12 + i * 43;
          const on = chosen ? palette.sheet : palette.tray;
          const fill = chosen ? INK : palette.onTray;
          return (
            <g key={name}>
              <rect x={10} y={y} width={150} height={39} rx={8} fill={on} className={SOFT} />
              <circle cx={31} cy={y + 19.5} r={9} fill="none" stroke={fill} strokeWidth={2.5} />
              {chosen && <circle cx={31} cy={y + 19.5} r={4.5} fill={fill} />}
              <Text {...{ on, fill }} x={51} y={y + 27} fontWeight={chosen ? 700 : 400}>
                {name[0]!.toUpperCase() + name.slice(1)}
              </Text>
            </g>
          );
        })}
      </Inside>
    </>
  );
}

/** What happens first when the page starts: choosing the list, or painting. */
export function StartScript({ look, palette }: DrawingProps) {
  const [width, height] = THEME_SIZES["start-script"];
  const order = look === "late" ? ["paint", "choose"] : ["choose", "paint"];
  return (
    <>
      <Tray {...{ look, palette, width, height }} />
      <Inside look={look}>
        {order.map((name, i) => {
          const mine = name === "choose";
          const y = 10 + i * 42;
          const on = mine ? palette.sheet : palette.tray;
          const fill = mine ? INK : palette.onTray;
          return (
            <g key={name}>
              <rect
                {...{ y }}
                x={12}
                width={176}
                height={38}
                rx={7}
                fill={on}
                stroke={mine ? palette.sheetEdge : palette.trayEdge}
                strokeWidth={2}
              />
              <Text {...{ on, fill }} x={28} y={y + 26} className="font-mono">
                {`${i + 1} ${name}`}
              </Text>
            </g>
          );
        })}
      </Inside>
    </>
  );
}

type Line = readonly [name: string, value: string, dot?: string];
const lines = ({ page, card, text, brand }: Theme): readonly Line[] => [
  ["page", page, page],
  ["card", card, card],
  ["text", text, text],
  ["brand", brand, brand],
];
/** The card's text asks for another name. */
const alias = (theme: Theme): readonly Line[] => [
  ...lines(theme).slice(0, 3),
  ["card-text", "text", theme.text],
];
/** Each zoo has its own brand, and they share the rest. */
const brands = (theme: Theme, lions: string): readonly Line[] => [
  ["page", theme.page, theme.page],
  ["text", theme.text, theme.text],
  ["penguins", theme.brand, theme.brand],
  ["lions", lions, lions],
];
const DAY_LISTS: Partial<Record<BoardLook, readonly Line[]>> = {
  alias: alias(DAY),
  "weak-brand": brands(DAY, LIONS.weak),
  brands: brands(DAY, LIONS.day),
};
const NIGHT_LISTS: Partial<Record<BoardLook, readonly Line[]>> = {
  first: lines(FIRST),
  alias: alias(NIGHT),
  brands: brands(NIGHT, LIONS.night),
};

function List({
  entries,
  on,
  edge,
  fill,
}: {
  entries: readonly Line[];
  on: string;
  edge: string;
  fill: string;
}) {
  return (
    <>
      <rect x={1} y={1} width={298} height={128} rx={5} fill={on} stroke={edge} strokeWidth={2} />
      {entries.map(([name, value, dot], i) => {
        const y = 29 + i * 30;
        const text = { on, y, fill, className: `font-mono ${SOFT}` };
        return (
          <g key={name}>
            <circle
              cx={24}
              cy={y - 7}
              r={8.5}
              fill={dot}
              stroke="#7d968a"
              strokeWidth={2}
              className={SOFT}
            />
            <Text {...text} x={44}>
              {name}
            </Text>
            <Text {...text} x={286} textAnchor="end">
              {value}
            </Text>
          </g>
        );
      })}
    </>
  );
}

/** The colours for the day, on white paper. */
export const DayList = ({ look, palette }: DrawingProps) => (
  <List entries={DAY_LISTS[look] ?? lines(DAY)} on={PAPER} edge={palette.sheetEdge} fill={INK} />
);

/** The same names with the colours for the night, on dark paper. */
export function NightList({ look, palette }: DrawingProps) {
  const [width, height] = THEME_SIZES["night-list"];
  if (look === "empty") return <Tray {...{ look, palette, width, height }} />;
  return (
    <List
      entries={NIGHT_LISTS[look] ?? lines(NIGHT)}
      on={INK}
      edge={palette.trayEdge}
      fill={NIGHT.text}
    />
  );
}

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

const PAGES: Partial<Record<BoardLook, Theme>> = {
  night: NIGHT,
  first: FIRST,
  inverted: INVERTED,
  "bright-parts": NIGHT,
  forgotten: NIGHT,
};

/** The penguins' page, by day, by night, and with everything that can go wrong. */
export function ZooPage({ look, palette }: DrawingProps) {
  const [width, height] = THEME_SIZES["zoo-page"];
  if (look === "empty") return <Tray {...{ look, palette, width, height }} />;
  const theme = PAGES[look] ?? DAY;
  const inverted = look === "inverted";
  const corner = look === "corner" || look === "corner-wrong" ? NIGHT : theme;
  // What the browser paints: the field and the scroll bar.
  const own = theme === NIGHT && look !== "bright-parts" ? "#3b3b3b" : inverted ? "#000000" : PAPER;
  const onOwn = own === PAPER ? INK : NIGHT.text;
  const bright = look === "bright-parts";
  return (
    <Frame {...{ width, height, theme, palette }} title="Penguins">
      {/* A shadow only shows on a bright page. */}
      <rect
        x={18}
        y={80}
        width={150}
        height={126}
        rx={9}
        fill={theme === DAY ? "#c3d1ca" : theme.page}
        className={SOFT}
      />
      <rect
        x={15}
        y={74}
        width={150}
        height={126}
        rx={9}
        fill={corner.card}
        stroke={theme === DAY ? "#dfe8e3" : corner.card}
        className={SOFT}
      />
      <Penguin x={90} y={160} size={0.88} inverted={inverted} />
      <path
        d="M15 126q18.75 -9 37.5 0t37.5 0t37.5 0t37.5 0V164H15z"
        fill={corner.brand}
        className={SOFT}
      />
      {look === "corner-wrong" ? (
        <Weak x={52} y={189} on={corner.card} fill={INK}>
          Splash!
        </Weak>
      ) : (
        <Text on={corner.card} x={52} y={189} fill={corner.text}>
          Splash!
        </Text>
      )}
      {look === "forgotten" ? (
        <Weak x={182} y={94} on={theme.page} fill={INK}>
          Open 9–5
        </Weak>
      ) : (
        <Text on={theme.page} x={182} y={94} fill={theme.text}>
          Open 9–5
        </Text>
      )}
      {bar(182, 106, 84, theme.soft)}
      {look === "first" ? (
        <Weak x={182} y={141} on={theme.page} fill={theme.brand}>
          Tickets
        </Weak>
      ) : (
        <Text on={theme.page} x={182} y={141} fill={theme.brand}>
          Tickets
        </Text>
      )}
      <path d="M182 146h72" stroke={theme.brand} strokeWidth={2} className={SOFT} />
      <Pill
        x={182}
        y={162}
        width={90}
        height={38}
        radius={8}
        brand={{ fill: theme.brand, text: theme.onBrand }}
      >
        Feed
      </Pill>
      <rect
        x={15}
        y={217}
        width={257}
        height={38}
        rx={4}
        fill={own}
        stroke={bright ? PAPER : theme.soft}
        strokeWidth={2}
        className={SOFT}
      />
      <Text on={own} x={28} y={243} fill={inverted ? theme.text : onOwn}>
        Search
      </Text>
      <path d="M286 62h22v196a10 10 0 0 1-10 10h-12z" fill={own} className={SOFT} />
      <rect x={291} y={72} width={11} height={70} rx={5.5} fill={theme.soft} />
    </Frame>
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

/** The second zoo's page: other brand, same page and text. */
export function LionsPage({ look, palette }: DrawingProps) {
  const [width, height] = THEME_SIZES.lions;
  if (look === "empty") return <Tray {...{ look, palette, width, height }} />;
  const night = look === "night";
  const weak = look === "weak";
  const base = night ? NIGHT : DAY;
  const theme: Theme = {
    ...base,
    brand: LIONS[night ? "night" : weak ? "weak" : "day"],
    onBrand: night || weak ? INK : PAPER,
  };
  return (
    <Frame {...{ width, height, theme, palette }} title="Lions">
      <Lion x={62} y={122} />
      <Text on={theme.page} x={118} y={92} fill={theme.text}>
        Roar!
      </Text>
      {weak ? (
        <Weak x={118} y={123} on={theme.page} fill={theme.brand}>
          Tickets
        </Weak>
      ) : (
        <Text on={theme.page} x={118} y={123} fill={theme.brand}>
          Tickets
        </Text>
      )}
      <path d="M118 128h74" stroke={theme.brand} strokeWidth={2} className={SOFT} />
      <Pill
        x={118}
        y={140}
        width={90}
        height={36}
        radius={8}
        brand={{ fill: theme.brand, text: theme.onBrand }}
      >
        Feed
      </Pill>
    </Frame>
  );
}

/** What the lens shows: the same names, by day and by night. */
export function ZooXray({ look }: { look: BoardLook }) {
  const [width, height] = THEME_SIZES["zoo-page"];
  const areas = [
    ["brand", 4, 27, width - 8, 32],
    ["card", 15, 74, 150, 86],
    [look === "corner" || look === "corner-wrong" ? "card-text" : "text", 15, 166, 150, 34],
    [look === "forgotten" ? INK : "text", 182, 74, 90, 32],
    ["brand", 182, 118, 90, 32],
    ["brand", 182, 162, 90, 38],
  ] as const;
  return (
    <>
      <rect width={width} height={height} rx={10} fill={XRAY.back} />
      <g opacity={0.35}>
        <Penguin x={90} y={160} size={0.88} />
      </g>
      {areas.map(([name, x, y, w, h]) => (
        <g key={`${x} ${y}`}>
          <rect
            {...{ x, y }}
            width={w}
            height={h}
            rx={6}
            fill={XRAY.back}
            fillOpacity={name === "card" ? 0 : 1}
            stroke={XRAY.line}
            strokeWidth={2}
            strokeDasharray="6 4"
          />
          <Text
            on={XRAY.back}
            x={x + 10}
            y={y + (name === "card" ? 20 : h / 2 + 6)}
            fontSize={16.5}
            fill={XRAY.text}
            className="font-mono"
          >
            {name}
          </Text>
        </g>
      ))}
      <Text on={XRAY.back} x={150} y={243} fontSize={16.5} fill={XRAY.text} className="font-mono">
        page
      </Text>
    </>
  );
}
