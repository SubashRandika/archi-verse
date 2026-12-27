import type { StatusTone } from "@/lib/scene-spec";
import { currentMoment, splitMoments } from "./moments";

const tones = new Map<string, StatusTone>([
  ["Paid. Thanks!", "info"],
  ["503", "error"],
  ["Retry 1", "warning"],
]);
const texts = (watch: string) =>
  splitMoments(watch, tones).map((moment) =>
    moment.parts.map((part) => (part.tone ? `[${part.text}]` : part.text)).join(""),
  );

describe("splitMoments", () => {
  it("makes one moment per sentence that shows a badge, and drops its quotes", () => {
    expect(texts("The call fails (“503”). The app tries again (“Retry 1”).")).toEqual([
      "The call fails [503]",
      "The app tries again [Retry 1]",
    ]);
  });

  it("puts a sentence without a badge in the moment of the next badge", () => {
    expect(texts("First, the call goes out. It fails: “503”. Then nothing happens.")).toEqual([
      "First, the call goes out. It fails: [503]",
      "Then nothing happens.",
    ]);
  });

  it("does not split inside a badge, and leaves other quotes and brackets alone", () => {
    expect(texts("The page says “Hello. You!” (still “Paid. Thanks!”) and stays.")).toEqual([
      "The page says “Hello. You!” (still [Paid. Thanks!]) and stays.",
    ]);
  });

  it("keeps a text without badges whole", () => {
    expect(texts("The client lights up. Nothing moves yet.")).toEqual([
      "The client lights up. Nothing moves yet.",
    ]);
  });
});

describe("currentMoment", () => {
  const moments = splitMoments("It fails (“503”). A retry (“Retry 1”). It fails (“503”).", tones);

  it("follows the badges, moving forward only", () => {
    expect(currentMoment(moments, [])).toBe(-1);
    expect(currentMoment(moments, ["503"])).toBe(0);
    expect(currentMoment(moments, ["503", "Retry 1"])).toBe(1);
    expect(currentMoment(moments, ["503", "Retry 1", "503"])).toBe(2);
  });

  it("ignores badges the text does not mention", () => {
    expect(currentMoment(moments, ["503", "Something else"])).toBe(0);
  });
});
