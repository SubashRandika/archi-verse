import { frontEndArchitecture } from "./categories/01-front-end-architecture";
import { microFrontends } from "./categories/02-micro-frontends";
import { componentArchitecture } from "./categories/03-component-architecture";
import { stateManagement } from "./categories/04-state-management";
import { renderingArchitecture } from "./categories/05-rendering-architecture";
import { performanceEngineering } from "./categories/06-performance-engineering";
import { apiCommunication } from "./categories/07-api-communication";
import { securityArchitecture } from "./categories/08-security-architecture";
import { cachingArchitecture } from "./categories/09-caching-architecture";
import { resilienceReliability } from "./categories/10-resilience-reliability";
import { designSystems } from "./categories/11-design-systems";
import { testingArchitecture } from "./categories/12-testing-architecture";
import { buildDeploymentDevops } from "./categories/13-build-deployment-devops";
import { backendDistributedSystems } from "./categories/14-backend-distributed-systems";
import { architectureLeadership } from "./categories/15-architecture-leadership";
import { emergingTechnologies } from "./categories/16-emerging-technologies";
import type { CategoryDefinition, CategoryIcon } from "./types";

export { CATEGORY_ICONS, type CategoryIcon } from "./types";

/** Raw category definitions in roadmap order (validated in catalog.test.ts). */
export const categoryDefinitions: readonly CategoryDefinition[] = [
  frontEndArchitecture,
  microFrontends,
  componentArchitecture,
  stateManagement,
  renderingArchitecture,
  performanceEngineering,
  apiCommunication,
  securityArchitecture,
  cachingArchitecture,
  resilienceReliability,
  designSystems,
  testingArchitecture,
  buildDeploymentDevops,
  backendDistributedSystems,
  architectureLeadership,
  emergingTechnologies,
];

export interface Category {
  readonly id: string;
  readonly title: string;
  /** A word or two for the navigation. */
  readonly shortTitle: string;
  readonly description: string;
  readonly icon: CategoryIcon;
  readonly order: number;
  /** Concept ids in roadmap order. */
  readonly conceptIds: readonly string[];
}

export type ConceptAvailability = "available" | "planned";

export interface Concept {
  readonly id: string;
  readonly title: string;
  /** The summary lives in `./summaries`, outside the first-load JavaScript. */
  readonly keywords: readonly string[];
  /** The one category the concept belongs to. */
  readonly categoryId: string;
  /** `available` when an interactive learning module exists, otherwise `planned`. */
  readonly availability: ConceptAvailability;
  readonly moduleId?: string;
}

function buildCatalog(definitions: readonly CategoryDefinition[]) {
  const conceptsById = new Map<string, Concept>();
  const categories: Category[] = definitions.map(({ concepts, ...meta }) => {
    for (const definition of concepts) {
      const existing = conceptsById.get(definition.id);
      if (existing) {
        throw new Error(
          `Concept "${definition.id}" is in both "${existing.categoryId}" and "${meta.id}"; keep it in one.`,
        );
      }
      conceptsById.set(definition.id, {
        id: definition.id,
        title: definition.title,
        keywords: definition.keywords ?? [],
        categoryId: meta.id,
        availability: definition.moduleId ? "available" : "planned",
        ...(definition.moduleId ? { moduleId: definition.moduleId } : {}),
      });
    }
    return { ...meta, conceptIds: concepts.map((definition) => definition.id) };
  });

  return { categories, concepts: [...conceptsById.values()] };
}

const catalog = buildCatalog(categoryDefinitions);

export const categories: readonly Category[] = catalog.categories;
export const concepts: readonly Concept[] = catalog.concepts;

const categoriesById = new Map(categories.map((category) => [category.id, category]));
const conceptsById = new Map(concepts.map((concept) => [concept.id, concept]));

export function getCategory(id: string): Category | undefined {
  return categoriesById.get(id);
}

export function getConcept(id: string): Concept | undefined {
  return conceptsById.get(id);
}

/** Concepts of a category, in roadmap order. */
export function getCategoryConcepts(category: Category): readonly Concept[] {
  return category.conceptIds.flatMap((id) => conceptsById.get(id) ?? []);
}

/** The concept opened when no other is known (the first concept with a module). */
export const DEFAULT_CONCEPT_ID = "api-gateway";
