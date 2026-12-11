import {
  CATEGORY_ICONS,
  categories,
  categoryDefinitions,
  concepts,
  DEFAULT_CONCEPT_ID,
  getCategoryConcepts,
  getConcept,
} from "./index";
import { modules } from "@/content/modules";
import { categoryDefinitionSchema, conceptSummariesSchema } from "./schema";
import { conceptSummaries } from "./summaries";

describe("concept catalog", () => {
  it.each(categoryDefinitions.map((definition) => [definition.id, definition] as const))(
    "category %s matches the schema",
    (_id, definition) => {
      expect(() => categoryDefinitionSchema.parse(definition)).not.toThrow();
    },
  );

  it("has exactly one summary per concept", () => {
    expect(() => conceptSummariesSchema.parse(conceptSummaries)).not.toThrow();
    expect(Object.keys(conceptSummaries).sort()).toEqual(concepts.map((c) => c.id).sort());
  });

  it("contains the 16 roadmap categories in order, each with a distinct icon", () => {
    expect(categories).toHaveLength(16);
    expect(categories.map((category) => category.order)).toEqual(
      Array.from({ length: 16 }, (_, index) => index + 1),
    );
    expect(new Set(categories.map((category) => category.icon)).size).toBe(CATEGORY_ICONS.length);
    expect(new Set(categories.map((category) => category.id)).size).toBe(16);
  });

  it("has 291 concepts, each in exactly one category", () => {
    expect(concepts).toHaveLength(291);
    const entries = categories.flatMap((category) => category.conceptIds);
    expect(entries).toHaveLength(291);
    expect(new Set(entries).size).toBe(291);
  });

  it("matches the roadmap's concept count per category", () => {
    const counts = Object.fromEntries(
      categories.map((category) => [category.id, category.conceptIds.length]),
    );
    expect(counts).toEqual({
      "front-end-architecture": 12,
      "micro-frontends": 12,
      "component-architecture": 16,
      "state-management": 15,
      "rendering-architecture": 19,
      "performance-engineering": 17,
      "api-communication": 15,
      "security-architecture": 18,
      "caching-architecture": 14,
      "resilience-reliability": 18,
      "design-systems": 21,
      "testing-architecture": 25,
      "build-deployment-devops": 26,
      "backend-distributed-systems": 22,
      "architecture-leadership": 22,
      "emerging-technologies": 19,
    });
  });

  it.each([
    ["api-gateway", "api-communication"],
    ["backend-for-frontend", "api-communication"],
    ["rate-limiting", "api-communication"],
    ["browser-caching", "caching-architecture"],
    ["cache-invalidation", "caching-architecture"],
    ["distributed-caching", "caching-architecture"],
    ["circuit-breaker", "resilience-reliability"],
    ["retry-and-exponential-backoff", "resilience-reliability"],
    ["webassembly", "rendering-architecture"],
    ["web-components", "design-systems"],
    ["visual-regression-testing", "testing-architecture"],
    ["architecture-decision-records", "architecture-leadership"],
    ["backward-compatibility", "architecture-leadership"],
  ])("keeps %s, which suits several categories, in %s only", (id, categoryId) => {
    expect(getConcept(id)?.categoryId).toBe(categoryId);
    const listedIn = categories.filter((category) => category.conceptIds.includes(id));
    expect(listedIn.map((category) => category.id)).toEqual([categoryId]);
  });

  it("marks only concepts with a learning module as available", () => {
    const available = concepts.filter((concept) => concept.availability === "available");
    expect(available.every((concept) => concept.moduleId)).toBe(true);
    expect(available.map((concept) => concept.moduleId).sort()).toEqual(
      Object.keys(modules).sort(),
    );
    expect(getConcept(DEFAULT_CONCEPT_ID)?.moduleId).toBe("api-gateway");
  });

  it("resolves category concepts in roadmap order", () => {
    const caching = categories.find((category) => category.id === "caching-architecture");
    expect(caching && getCategoryConcepts(caching).map((concept) => concept.title)).toEqual(
      expect.arrayContaining(["Browser Caching", "Cache Invalidation", "Distributed Caching"]),
    );
    expect(caching && getCategoryConcepts(caching)[0]?.id).toBe("browser-caching");
  });
});
