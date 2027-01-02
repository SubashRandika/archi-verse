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
  SOFT,
  Text,
  Tray,
} from "./primitives";

/*
 * CSS files with short names, the build tool that gives each name a number (a cloakroom), the
 * finished CSS, and the two pages that use it (the lesson CSS Modules).
 */

const SIZES = {
  "penguins-file": [250, 100],
  "lions-file": [250, 100],
  "shared-file": [250, 100],
  cloakroom: [270, 230],
  "finished-css": [270, 230],
  "fish-page": [270, 230],
  "roar-page": [270, 230],
} as const;

const { blue, orange } = BRANDS;
const teal: Brand = { fill: "#0f766e", text: PAPER };
const brown: Brand = { fill: "#8a5a2b", text: PAPER };

/** A name in a file, and the colour its rule asks for (none: it's about something else). */
type Rule = readonly [name: string, brand?: Brand];
type Looks<T> = Partial<Record<BoardLook, T>>;

const Dot = ({ x, y, brand }: { x: number; y: number; brand?: Brand }) => (
  <circle
    cx={x}
    cy={y}
    r={8}
    fill={brand?.fill ?? "none"}
    stroke="#7d968a"
    strokeWidth={2}
    className={SOFT}
  />
);

const grey: Brand = { fill: "#475569", text: PAPER };
const TITLE: Rule = ["title", blue];
/** Names from the old file, which get no number. */
const OLD = [
  ["title", brown],
  ["menu", brown],
] as const satisfies readonly Rule[];
const SALE: Rule = ["sale + button", orange];
const PENGUINS: Looks<readonly Rule[]> = {
  sale: [TITLE, SALE],
  title: [TITLE],
  tag: [TITLE, ["p", teal]],
  text: [TITLE, ["text", teal]],
  banner: [TITLE, SALE, ["banner", grey]],
  teal: [["title", teal]],
};
const LIONS: Looks<readonly Rule[]> = {
  title: [["title", orange]],
  setting: [
    ["title", orange],
    ["--button-color", orange],
  ],
  copied: [["title", orange], ["title_17"]],
  hook: [["title", orange], ["[data-part]"]],
};
const SHARED: Looks<readonly Rule[]> = {
  button: [["button", blue]],
  setting: [["button", blue], ["--button-color"]],
  old: OLD,
  "old-fewer": [OLD[1]],
};

/** A CSS file: a sheet with a folded corner, and the names in it. */
const file = (drawing: keyof typeof SIZES, looks: Looks<readonly Rule[]>) =>
  function File({ look, palette }: DrawingProps) {
    const [width, height] = SIZES[drawing];
    const rules = looks[look];
    if (!rules) return <Tray {...{ look, palette, width, height }} />;
    return (
      <>
        <path
          d={`M10 1H${width - 28}L${width - 1} 28V${height - 10}a9 9 0 0 1-9 9H10a9 9 0 0 1-9-9V10a9 9 0 0 1 9-9z`}
          fill={PAPER}
          stroke={palette.sheetEdge}
          strokeWidth={2}
        />
        <path d={`M${width - 28} 1v18a9 9 0 0 0 9 9h18z`} fill="#c3d1ca" />
        {rules.map(([name, brand], i) => {
          const y = [0, 57, 39, 28][rules.length]! + i * (rules.length === 3 ? 30 : 36);
          return (
            <g key={name}>
              <Dot x={24} y={y - 7} brand={brand} />
              <Text on={PAPER} x={42} y={y} fill={INK} className="font-mono">
                {name}
              </Text>
            </g>
          );
        })}
      </>
    );
  };

const PenguinsFile = file("penguins-file", PENGUINS);
const LionsFile = file("lions-file", LIONS);
const SharedFile = file("shared-file", SHARED);

/** A name on a hook, with its numbers. Without one, it goes through as it is. */
type Hook = readonly [name: string, brand?: Brand, ...numbers: number[]];
const H17: Hook = ["title", blue, 17];
const H42: Hook = ["title", orange, 42];
const H18: Hook = ["sale", orange, 18, 90];
const H90: Hook = ["button", blue, 90];
const HOOKS: Looks<readonly Hook[]> = {
  numbers: [H17, H42],
  open: [
    ["title", blue],
    ["title", orange],
  ],
  alone: [["title", blue]],
  first: [H17],
  shared: [H17, H18, H42, H90],
  banner: [H17, H18, ["banner", grey, 20], H42],
  tag: [H17, ["p", teal], H42],
  text: [H17, ["text", teal, 19], H42],
  old: [H17, ...OLD],
  half: [H17, H42, ...OLD],
  moved: [H17, H42, OLD[1]],
  copied: [H17, H42, ["title_17"]],
  "new-number": [["title", teal, 23], H42, ["title_17"]],
  hook: [["title", blue, 31], H42, ["[data-part]"]],
};

/** The build tool as a cloakroom: a rail with hooks, and a number for each name. */
function Cloakroom({ look, palette }: DrawingProps) {
  const [width, height] = SIZES.cloakroom;
  const hooks = HOOKS[look] ?? [];
  return (
    <>
      <Tray {...{ look, palette, width, height }} />
      <Inside look={look}>
        <path d={`M14 24H${width - 14}`} stroke="#c99a5b" strokeWidth={9} strokeLinecap="round" />
        {hooks.map(([name, brand, ...numbers], i) => {
          const y = 42 + i * 46;
          return (
            <g key={`${i} ${name}`}>
              <rect x={10} y={y} width={width - 20} height={40} rx={7} fill={palette.sheet} />
              <Text on={palette.sheet} x={22} y={y + 27} fill={INK} className="font-mono">
                {name}
              </Text>
              {numbers.length === 0 && <Dot x={width - 32} y={y + 20} brand={brand} />}
              {numbers.map((number, k) => {
                const left = width - 18 - (numbers.length - k) * 56;
                const tag = k > 0 ? blue : brand!;
                return (
                  <g key={number}>
                    <path
                      d={`M${left + 12} ${y + 5}h33a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6h-33l-10-15z`}
                      fill={tag.fill}
                    />
                    <circle cx={left + 13} cy={y + 20} r={3} fill={PAPER} />
                    <Text
                      on={tag.fill}
                      x={left + 33}
                      y={y + 27}
                      textAnchor="middle"
                      fontWeight={700}
                      fill={tag.text}
                    >
                      {number}
                    </Text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </Inside>
    </>
  );
}

const T17: Rule = ["title_17", blue];
const T42: Rule = ["title_42", orange];
const B90: Rule = ["button_90", blue];
const S18: Rule = ["sale_18", orange];
const PARTY: Rule = ["title_17"];
/** What's written in the finished CSS. With several groups, each is a file of its own. */
const FINISHED: Looks<readonly (readonly Rule[])[]> = {
  numbers: [[T17, T42]],
  title: [[TITLE]],
  clash: [[TITLE, ["title", orange]]],
  // The shared button comes first, so that the sale can change its colour.
  shared: [[B90, T17, S18, T42]],
  setting: [[B90, T17, S18, T42, ["--button-color", orange]]],
  tag: [[T17, ["p", teal], T42]],
  text: [[T17, ["text_19", teal], T42]],
  pages: [[B90], [T17, S18, ["banner_20", grey]], [T42]],
  clean: [[B90], [T17, S18], [T42]],
  old: [[...OLD, T17]],
  half: [[...OLD, T17, T42]],
  moved: [[OLD[1], T17, T42]],
  copied: [[T17, T42, PARTY]],
  "new-number": [[["title_23", teal], T42, PARTY]],
  hook: [[["title_31", blue], T42, ["[data-part]"]]],
};

/** The CSS that the browser gets. */
function FinishedCss({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["finished-css"];
  const groups = FINISHED[look];
  if (!groups) return <Tray {...{ look, palette, width, height }} />;
  const size = groups.length > 1 ? 32 : 36;
  let top = 3;
  return groups.map((rules, g) => {
    const y = top;
    const tall = groups.length === 1 ? height - 6 : rules.length * size + 9;
    top += tall + 7;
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
        {rules.map(([name, brand], i) => {
          const base = y + (groups.length > 1 ? 27 : 33) + i * size;
          const loses = look === "clash" && i === 0;
          return (
            <g key={`${i} ${name}`}>
              <Dot x={24} y={base - 7} brand={brand} />
              <Text on={PAPER} x={42} y={base} fill={INK} className="font-mono">
                {name}
              </Text>
              {loses && <path d={`M38 ${base - 7}h72`} stroke={INK} strokeWidth={2.5} />}
            </g>
          );
        })}
      </g>
    );
  });
}

/** How a page looks: its title, its text, and its button. */
interface Style {
  readonly title?: Brand;
  readonly text?: Brand;
  readonly button?: Brand;
  /** Letters far apart, from the old CSS. */
  readonly wide?: boolean;
  readonly lined?: boolean;
}
const FISH: Looks<Style> = {
  sale: { title: blue, button: orange },
  blue: { title: blue },
  orange: { title: orange },
  plain: {},
  "teal-text": { title: blue, text: teal },
  lined: { title: blue, lined: true },
  teal: { title: teal },
};
const ROAR: Looks<Style> = {
  button: { title: orange, button: blue },
  orange: { title: orange },
  plain: {},
  "teal-text": { title: orange, text: teal },
  party: { title: orange, button: orange },
  old: { title: brown, wide: true },
  half: { title: orange, wide: true },
};

const page = (name: string, drawing: "fish-page" | "roar-page", looks: Looks<Style>) =>
  function StyledPage({ look, palette }: DrawingProps) {
    const [width, height] = SIZES[drawing];
    const { title, text, button, wide, lined } = looks[look] ?? {};
    const fish = drawing === "fish-page";
    return (
      <Frame {...{ width, height, palette }} theme={{ ...DAY, brand: "#33473f" }} title={name}>
        <rect
          x={14}
          y={70}
          width={width - 28}
          height={38}
          rx={6}
          fill={title?.fill ?? PAPER}
          className={SOFT}
        />
        <Text
          on={title?.fill ?? PAPER}
          x={24}
          y={96}
          fontWeight={700}
          fill={title?.text ?? INK}
          textLength={wide ? 214 : undefined}
          textDecoration={lined ? "underline" : undefined}
        >
          {fish ? "Fish at three!" : "Roar at four!"}
        </Text>
        {fish ? <Penguin x={60} y={214} size={1.1} /> : <Lion x={64} y={164} />}
        <Text on={PAPER} x={122} y={138} fill={text?.fill ?? INK}>
          Come by!
        </Text>
        {bar(122, 152, 118, text?.fill ?? DAY.soft)}
        <rect
          x={122}
          y={172}
          width={118}
          height={38}
          rx={button ? 19 : 0}
          fill={button?.fill ?? "#dfe7e3"}
          className={SOFT}
        />
        <Text
          on={button?.fill ?? "#dfe7e3"}
          x={181}
          y={198}
          textAnchor="middle"
          fontWeight={700}
          fill={button?.text ?? INK}
        >
          Tickets
        </Text>
      </Frame>
    );
  };

const FishPage = page("Penguins", "fish-page", FISH);
const RoarPage = page("Lions", "roar-page", ROAR);

/** What the lens shows: the names that are really on the page. */
function FishXray({ look }: { look: BoardLook }) {
  const [width, height] = SIZES["fish-page"];
  const pieces = [
    ["title_17", 14, 70, 242, 38],
    ["p", 118, 114, 126, 46],
    [look === "sale" ? "sale_18" : "button", 118, 168, 126, 50],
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
          <Text
            on={XRAY.back}
            x={x + 9}
            y={y + (name === "sale_18" ? 20 : h / 2 + 6)}
            fontSize={16.5}
            fill={XRAY.text}
            className="font-mono"
          >
            {name}
          </Text>
          {name === "sale_18" && (
            <Text
              on={XRAY.back}
              x={x + 9}
              y={y + 41}
              fontSize={16.5}
              fill={XRAY.text}
              className="font-mono"
            >
              button_90
            </Text>
          )}
        </g>
      ))}
    </>
  );
}

export const drawings = {
  "penguins-file": { size: SIZES["penguins-file"], Drawing: PenguinsFile },
  "lions-file": { size: SIZES["lions-file"], Drawing: LionsFile },
  "shared-file": { size: SIZES["shared-file"], Drawing: SharedFile },
  cloakroom: { size: SIZES.cloakroom, Drawing: Cloakroom },
  "finished-css": { size: SIZES["finished-css"], Drawing: FinishedCss },
  "fish-page": { size: SIZES["fish-page"], Drawing: FishPage, Xray: FishXray },
  "roar-page": { size: SIZES["roar-page"], Drawing: RoarPage },
} satisfies DrawingSet;
