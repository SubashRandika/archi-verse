import { concepts } from "@/content/catalog";
import { getModule, modules } from "./index";
import { learningModuleSchema, moduleTextSchema } from "./schema";
import { LOCALES } from "@/lib/locale";
import { BOARD_DRAWINGS, isBoard } from "@/lib/scene-spec";
import { getModuleLabels, getModuleText } from "./text";

describe.each(Object.values(modules))("module $id", (learningModule) => {
  const text = getModuleText(learningModule.id)!;
  const components = learningModule.layout.components;
  const componentIds = new Set(components.map((component) => component.id));
  const connectionIds = new Set(learningModule.layout.connections.map((c) => c.id));
  const chapterIds = new Set(learningModule.chapters.map((chapter) => chapter.id));
  const scenarioSteps = learningModule.scenarios.flatMap((scenario) => scenario.steps);
  const allSteps = [...learningModule.steps, ...scenarioSteps];

  it("matches the module and text schemas", () => {
    expect(() => learningModuleSchema.parse(learningModule)).not.toThrow();
    expect(text).toBeDefined();
    expect(() => moduleTextSchema.parse(text)).not.toThrow();
  });

  it("is linked from exactly one catalog concept", () => {
    expect(concepts.filter((concept) => concept.moduleId === learningModule.id)).toHaveLength(1);
  });

  it("has unique ids", () => {
    expect(componentIds.size).toBe(components.length);
    expect(connectionIds.size).toBe(learningModule.layout.connections.length);
    expect(chapterIds.size).toBe(learningModule.chapters.length);
    expect(new Set(allSteps.map((step) => step.id)).size).toBe(allSteps.length);
    expect(new Set(learningModule.scenarios.map((s) => s.id)).size).toBe(
      learningModule.scenarios.length,
    );
  });

  it("connects existing components", () => {
    for (const connection of learningModule.layout.connections) {
      expect(componentIds, connection.id).toContain(connection.from);
      expect(componentIds, connection.id).toContain(connection.to);
    }
  });

  it("only references existing components, stages, connections and messages in steps", () => {
    for (const step of allSteps) {
      for (const id of [
        ...step.scene.focus,
        ...(step.scene.frame ?? []),
        ...Object.keys(step.scene.initial?.status ?? {}),
      ]) {
        expect(componentIds, step.id).toContain(id);
      }
      for (const id of Object.keys(step.scene.initial?.links ?? {})) {
        expect(connectionIds, step.id).toContain(id);
      }
      for (const beat of step.scene.beats) {
        if (beat.type === "packet" || beat.type === "signal" || beat.type === "link") {
          expect(connectionIds, step.id).toContain(beat.connection);
        }
        if (beat.type === "packet" && beat.message) {
          expect(text.messages, step.id).toHaveProperty(beat.message);
        }
        if (beat.type === "process" || beat.type === "status") {
          expect(componentIds, step.id).toContain(beat.component);
        }
        if (beat.type === "status") {
          const stages = components.find((c) => c.id === beat.component)?.stages ?? [];
          for (const used of beat.status?.used ?? []) {
            expect(
              stages.map((stage) => stage.id),
              step.id,
            ).toContain(used);
          }
        }
        if (beat.type === "process" && beat.stage) {
          const stages = components.find((c) => c.id === beat.component)?.stages ?? [];
          expect(
            stages.map((stage) => stage.id),
            step.id,
          ).toContain(beat.stage);
        }
      }
    }
  });

  it("only uses what its visual window can show", () => {
    const { layout } = learningModule;
    const looksOf = (id: string): readonly string[] =>
      isBoard(layout)
        ? BOARD_DRAWINGS[layout.components.find((part) => part.id === id)!.drawing]
        : [];
    const notOnThisView = isBoard(layout) ? ["signal", "link"] : ["look", "lens"];
    for (const step of allSteps) {
      for (const [id, look] of Object.entries(step.scene.initial?.looks ?? {})) {
        expect(componentIds, step.id).toContain(id);
        expect(looksOf(id), `${step.id}: ${id}`).toContain(look);
      }
      for (const beat of step.scene.beats) {
        expect(notOnThisView, step.id).not.toContain(beat.type);
        if (beat.type === "look") {
          expect(componentIds, step.id).toContain(beat.component);
          expect(looksOf(beat.component), `${step.id}: ${beat.component}`).toContain(beat.look);
        }
      }
    }
  });

  it("lists main steps in chapter order, and branches scenarios from main steps", () => {
    for (const step of learningModule.steps) expect(chapterIds, step.id).toContain(step.chapterId);
    const order = learningModule.steps.map((step) =>
      learningModule.chapters.findIndex((c) => c.id === step.chapterId),
    );
    expect(order).toEqual([...order].sort((a, b) => a - b));

    const mainIds = learningModule.steps.map((step) => step.id);
    for (const scenario of learningModule.scenarios) {
      expect(mainIds, scenario.id).toContain(scenario.branchesFromStepId);
    }
  });

  it("links every step to known terms and messages", () => {
    expect(Object.keys(text.steps).sort()).toEqual(allSteps.map((step) => step.id).sort());
    for (const [stepId, links] of Object.entries(text.steps)) {
      if (links.message) expect(text.messages, stepId).toHaveProperty(links.message);
      for (const term of links.terms) expect(text.locales.en.glossary, stepId).toHaveProperty(term);
    }
  });

  it.each(LOCALES)("has complete %s text: titles, both levels, parts, captions", (locale) => {
    const copy = text.locales[locale];
    const ids = (record: object) => Object.keys(record).sort();
    expect(ids(copy.chapters)).toEqual([...chapterIds].sort());
    expect(ids(copy.scenarios)).toEqual(learningModule.scenarios.map((s) => s.id).sort());
    expect(ids(copy.steps)).toEqual(allSteps.map((step) => step.id).sort());
    expect(ids(copy.messages)).toEqual(ids(text.messages));
    expect(ids(copy.components)).toEqual(
      components
        .filter((c) => !c.decorative)
        .map((c) => c.id)
        .sort(),
    );
    expect(ids(copy.glossary)).toEqual(ids(text.locales.en.glossary));
    for (const [stepId, step] of Object.entries(copy.steps)) {
      for (const level of ["beginner", "advanced"] as const) {
        expect(step.explanation[level].body.length, `${stepId} ${level}`).toBeGreaterThan(0);
        expect(step.explanation[level].example.length, `${stepId} ${level}`).toBeGreaterThan(0);
      }
    }
  });

  it.each(LOCALES)("ends no %s list heading in doubled punctuation", (locale) => {
    for (const [stepId, step] of Object.entries(text.locales[locale].steps)) {
      for (const { body, example } of Object.values(step.explanation)) {
        for (const block of [...body, ...example]) {
          if (block.type !== "list") continue;
          for (const { term } of block.items)
            expect(term ?? "", stepId).not.toMatch(/[.,:;?!]{2}$/);
        }
      }
    }
  });

  it("has a text in every language for every badge the scene shows", () => {
    const used = new Set<string>();
    for (const step of allSteps) {
      for (const status of Object.values(step.scene.initial?.status ?? {})) {
        if (status.badge) used.add(status.badge.id);
      }
      for (const beat of step.scene.beats) {
        if (beat.type === "status" && beat.status?.badge) used.add(beat.status.badge.id);
      }
    }
    for (const locale of LOCALES) {
      expect(Object.keys(text.locales[locale].badges).sort(), locale).toEqual([...used].sort());
    }
  });

  it("keeps technical terms in English and writes Sinhala text in Sinhala script", () => {
    const sinhala = /[඀-෿]/;
    const { en, si } = text.locales;
    for (const [id, entry] of Object.entries(si.glossary)) {
      expect(entry.term, id).toBe(en.glossary[id]?.term);
      expect(entry.definition, id).toMatch(sinhala);
    }
    for (const [id, step] of Object.entries(si.steps)) {
      expect(step.watch, id).toMatch(sinhala);
      expect(JSON.stringify(step.explanation), id).toMatch(sinhala);
    }
  });

  it("delivers titles in every language for the studio", () => {
    const labels = getModuleLabels(learningModule.id)!;
    const first = learningModule.steps[0]!;
    for (const locale of LOCALES) {
      expect(labels[locale].steps[first.id]).toBe(text.locales[locale].steps[first.id]?.title);
      expect(labels[locale].chapters[first.chapterId]).toBe(
        text.locales[locale].chapters[first.chapterId],
      );
      expect(labels[locale].badges).toEqual(text.locales[locale].badges);
    }
  });
});

describe("getModule", () => {
  it("finds modules by id", () => {
    expect(getModule("api-gateway")?.steps).toHaveLength(12);
    expect(getModule("nope")).toBeUndefined();
    expect(getModule(undefined)).toBeUndefined();
  });
});
