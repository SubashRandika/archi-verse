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
 * Notice boards: the zoo's board, the board in the penguin house, the rule that reads them, the
 * rules for a board, a slider that writes on one, and the page with its signs (the lesson CSS
 * Variables).
 */

const SIZES = {
  "zoo-board": [290, 190],
  "house-board": [280, 190],
  "sign-rule": [290, 130],
  "board-rules": [290, 140],
  "size-slider": [280, 120],
  "sign-page": [290, 300],
} as const;

const { blue, orange } = BRANDS;
const grey: Brand = { fill: "#475569", text: PAPER };
const WOOD = "#7a4f26";
const PLAIN = "#dfe7e3";

type Looks<T> = Partial<Record<BoardLook, T>>;

/** Lines of code on paper. */
const Lines = ({ x, y, of }: { x: number; y: number; of: readonly string[] }) =>
  of.map((line, i) => (
    <Text
      key={line}
      on={PAPER}
      {...{ x }}
      y={y + i * 29}
      fill={INK}
      className="font-mono whitespace-pre"
    >
      {line}
    </Text>
  ));

/** What is written on a board, and the colour that it names. */
interface Notice {
  readonly lines: readonly string[];
  readonly dot?: Brand;
  /** Crossed out: it doesn't count. */
  readonly crossed?: boolean;
}

const size = (pixels: number): Notice => ({ lines: [`--size: ${pixels}px`] });
const SUM = ["--gap: calc(", "  var(--step) * 2)"];
const BLUE: Notice = { lines: ["--sign: blue"], dot: blue };
const ORANGE: Notice = { lines: ["--sign: orange"], dot: orange };

const ZOO: Looks<Notice> = {
  blue: BLUE,
  orange: ORANGE,
  blank: { lines: [] },
  capital: { lines: ["--Sign: blue"], dot: blue },
  sum: { lines: ["--step: 4px", ...SUM] },
  small: size(16),
  medium: size(24),
  large: size(32),
  from: { lines: ["--from: 768px"] },
  number: { lines: ["--size: 20"] },
};
const HOUSE: Looks<Notice> = {
  orange: ORANGE,
  step: { lines: ["--step: 10px"] },
  sum: { lines: ["--step: 10px", ...SUM] },
  nonsense: { lines: ["--sign: 20px"] },
  crossed: { lines: ["--sign: 20px"], crossed: true },
  small: size(16),
  large: size(32),
};

function NoticeBoard({
  title,
  width,
  height,
  notice,
}: {
  title: string;
  width: number;
  height: number;
  notice: Notice;
}) {
  return (
    <>
      <rect width={width} height={height} rx={10} fill={WOOD} />
      <Text on={WOOD} x={16} y={29} fontWeight={700} fill={PAPER}>
        {title}
      </Text>
      <rect x={10} y={42} width={width - 20} height={height - 52} rx={4} fill={PAPER} />
      <Lines x={22} y={78} of={notice.lines} />
      {notice.dot && (
        <rect
          x={22}
          y={100}
          width={52}
          height={32}
          rx={16}
          fill={notice.dot.fill}
          className={SOFT}
        />
      )}
      {notice.crossed && <path d="M18 71H184" stroke={INK} strokeWidth={3.5} />}
    </>
  );
}

/** The board at the entrance, for the whole zoo. */
function ZooBoard({ look }: DrawingProps) {
  const [width, height] = SIZES["zoo-board"];
  return <NoticeBoard title="Whole zoo" {...{ width, height }} notice={ZOO[look] ?? BLUE} />;
}

/** The board in the penguin house. `empty`: nobody has put one up. */
function HouseBoard({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["house-board"];
  const notice = HOUSE[look];
  return notice ? (
    <NoticeBoard title="Penguin house" {...{ width, height, notice }} />
  ) : (
    <Tray {...{ look, palette, width, height }} />
  );
}

function Paper({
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

const RULE: Looks<readonly string[]> = {
  reads: [".sign {", "  background:", "    var(--sign);"],
  fallback: [".sign {", " background:", "  var(--sign, gray);"],
  pad: [".sign {", "  padding:", "    var(--gap);"],
  size: [".sign {", "  font-size:", "    var(--size);"],
  media: ["@media (", "  width >=", "  var(--from)) {"],
  glued: [".sign {", "  font-size:", "    var(--size)px;"],
  times: ["font-size:", "  calc(var(--size)", "    * 1px);"],
  fixed: [".sign {", "  border-radius:", "    8px;"],
};

/** The rule for all signs. It says where to look, and not what's there. */
function SignRule({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["sign-rule"];
  return (
    <>
      <Paper {...{ width, height, palette }} />
      <Lines x={18} y={44} of={RULE[look] ?? []} />
    </>
  );
}

const RULES: Looks<readonly string[]> = {
  size: ["@property --size {", ' syntax: "<length>";', " inherits: true;", " initial-value: 16px"],
  sign: ["@property --sign {", ' syntax: "<color>";', " inherits: true;", " initial-value: gray"],
};

/** What may be written on a board. */
function BoardRules({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["board-rules"];
  const lines = RULES[look];
  return lines ? (
    <>
      <Paper {...{ width, height, palette }} />
      <Lines x={14} y={35} of={lines} />
    </>
  ) : (
    <Tray {...{ look, palette, width, height }} />
  );
}

const KNOB: Looks<number> = { small: 0, medium: 0.5, large: 1, drag: 0.7 };

/** A slider for the size of the signs. `drag`: somebody is moving it all the time. */
function SizeSlider({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["size-slider"];
  const at = KNOB[look] ?? 0;
  return (
    <>
      <Tray {...{ look, palette, width, height }} />
      <Inside look={look}>
        <Text on={palette.tray} x={18} y={38} fontWeight={700} fill={palette.onTray}>
          Size of the signs
        </Text>
        <rect x={56} y={74} width={164} height={8} rx={4} fill={palette.faint} />
        <Text on={palette.tray} x={18} y={86} fill={palette.onTray}>
          A
        </Text>
        <Text on={palette.tray} x={234} y={90} fontSize={32} fill={palette.onTray}>
          A
        </Text>
        {look === "drag" && (
          <path
            d="M138 68l-10 10 10 10M192 68l10 10-10 10"
            fill="none"
            stroke={palette.onTray}
            strokeWidth={3}
          />
        )}
        <circle
          cx={70 + at * 136}
          cy={78}
          r={15}
          fill={blue.fill}
          stroke={PAPER}
          strokeWidth={3}
          className="motion-safe:transition-[cx] motion-safe:duration-400"
        />
      </Inside>
    </>
  );
}

/** How the signs look: outside, and in the penguin house. */
interface Signs {
  readonly out?: Brand;
  readonly house?: Brand;
  readonly font?: number;
  readonly pad?: number;
  readonly housePad?: number;
}
const SIGNS: Looks<Signs> = {
  blue: { out: blue, house: blue },
  bare: {},
  orange: { out: orange, house: orange },
  house: { out: blue, house: orange },
  grey: { out: grey, house: grey },
  gap: { out: blue, house: blue, pad: 8, housePad: 8 },
  "gap-house": { out: blue, house: blue, pad: 8, housePad: 20 },
  small: { out: blue, house: blue },
  "size-20": { out: blue, house: blue, font: 23 },
  medium: { out: blue, house: blue, font: 25 },
  "size-28": { out: blue, house: blue, font: 27 },
  large: { out: blue, house: blue, font: 30 },
  "bare-house": { out: blue },
  "house-large": { out: blue, house: orange, font: 30 },
};
/** A huge page: who has to look up? */
const CROWD: Looks<"nobody" | "all" | "one"> = { quiet: "nobody", crowd: "all", one: "one" };

/** A sign around its middle. Without a colour, only its words are left. */
function Sign({
  x,
  y,
  font = 21,
  pad = 8,
  brand,
  children,
}: {
  x: number;
  y: number;
  font?: number;
  pad?: number;
  brand?: Brand;
  children: string;
}) {
  const width = children.length * font * 0.58 + pad * 2;
  const height = font + pad * 2;
  return (
    <>
      <rect
        x={x - width / 2}
        y={y - height / 2}
        {...{ width, height }}
        rx={7}
        fill={brand?.fill ?? PAPER}
        className={SOFT}
      />
      <Text
        on={brand?.fill ?? PAPER}
        {...{ x }}
        y={y + font * 0.35}
        textAnchor="middle"
        fontSize={font}
        fontWeight={700}
        fill={brand?.text ?? INK}
      >
        {children}
      </Text>
    </>
  );
}

/** The zoo's page: two signs outside, and one in the penguin house. */
function SignPage({ look, palette }: DrawingProps) {
  const [width, height] = SIZES["sign-page"];
  const crowd = CROWD[look];
  const { out, house, font, pad, housePad } = SIGNS[look] ?? {};
  return (
    <Frame
      {...{ width, height, palette }}
      theme={{ ...DAY, brand: "#33473f" }}
      title={crowd ? "10,000 signs" : "Zoo"}
    >
      {crowd ? (
        Array.from({ length: 130 }, (_, i) => {
          const mine = i === 57;
          const busy = crowd === "all" || (crowd === "one" && mine);
          return (
            <rect
              key={i}
              x={17 + (i % 10) * 26}
              y={73 + Math.floor(i / 10) * 17}
              width={21}
              height={12}
              rx={3}
              fill={busy ? (mine ? orange : blue).fill : PLAIN}
              stroke={mine ? INK : "none"}
              strokeWidth={2}
              className={SOFT}
            />
          );
        })
      ) : (
        <>
          <Sign x={76} y={98} brand={out} {...{ font, pad }}>
            Lions
          </Sign>
          <Sign x={214} y={98} brand={out} {...{ font, pad }}>
            Exit
          </Sign>
          <rect
            x={14}
            y={134}
            width={width - 28}
            height={152}
            rx={10}
            fill="none"
            stroke={WOOD}
            strokeWidth={3}
          />
          <Penguin x={56} y={274} size={1.15} />
          <Sign x={186} y={190} brand={house} pad={housePad} {...{ font }}>
            Penguins
          </Sign>
          {bar(118, 240, 136, DAY.soft)}
          {bar(118, 258, 92, DAY.soft)}
        </>
      )}
    </Frame>
  );
}

/** What the lens shows: one box is inside the other. It fits into the lens over the middle. */
function SignXray() {
  const [width, height] = SIZES["sign-page"];
  return (
    <>
      <rect width={width} height={height} rx={10} fill={XRAY.back} />
      <g fill="none" stroke={XRAY.line} strokeWidth={2} strokeDasharray="6 4">
        <rect x={20} y={82} width={width - 40} height={170} rx={8} />
        <rect x={66} y={118} width={width - 132} height={76} rx={8} />
      </g>
      {[
        { y: 106, text: "html", fill: XRAY.line },
        { y: 146, text: "section.house", fill: XRAY.line },
        { y: 176, text: "var(--sign)", fill: XRAY.text },
      ].map(({ y, text, fill }) => (
        <Text
          key={text}
          on={XRAY.back}
          x={width / 2}
          {...{ y, fill }}
          textAnchor="middle"
          fontSize={18}
          className="font-mono"
        >
          {text}
        </Text>
      ))}
    </>
  );
}

export const drawings = {
  "zoo-board": { size: SIZES["zoo-board"], Drawing: ZooBoard },
  "house-board": { size: SIZES["house-board"], Drawing: HouseBoard },
  "sign-rule": { size: SIZES["sign-rule"], Drawing: SignRule },
  "board-rules": { size: SIZES["board-rules"], Drawing: BoardRules },
  "size-slider": { size: SIZES["size-slider"], Drawing: SizeSlider },
  "sign-page": { size: SIZES["sign-page"], Drawing: SignPage, Xray: SignXray },
} satisfies DrawingSet;
