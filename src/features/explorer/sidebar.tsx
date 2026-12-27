"use client";

import {
  Check,
  ChevronRight,
  Ellipsis,
  ListFilter,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  X,
} from "lucide-react";
import Link from "next/link";
import { lazy, Suspense, useEffect, useId, useMemo, useRef, useState } from "react";
import { IconButton } from "@/components/icon-button";
import { lazyMenu } from "@/components/lazy-menu";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  type Category,
  type Concept,
  categories,
  concepts,
  getCategory,
  getCategoryConcepts,
} from "@/content/catalog";
import { BrandMark, BrandWordmark } from "@/features/shell/brand";
import { useShell } from "@/features/shell/shell-context";
import { type ProgressRecords, useProgressStore } from "@/features/progress/progress-store";
import {
  type ConceptStatus,
  getConceptStatus,
  getOverallProgress,
  type ProgressSummary,
} from "@/features/progress/selectors";
import { useCurrentConcept } from "@/features/studio/current-concept";
import { cn } from "@/lib/utils";
import { CategoryIcon } from "./category-icon";
import {
  type CategoryMatch,
  type ExplorerFilter,
  filterCatalog,
  isFiltering,
  NO_FILTER,
} from "./filter";
import { loadConceptSummaries, useConceptSummaries } from "./concept-summaries";

const loadMenus = () => import("./sidebar-menus");
const FilterMenuPopup = lazyMenu(() => loadMenus().then((menus) => menus.FilterMenu));
const ProgressMenu = lazyMenu(() => loadMenus().then((menus) => menus.ProgressMenu));
const ResetProgressDialog = lazy(() =>
  loadMenus().then((menus) => ({ default: menus.ResetProgressDialog })),
);

const isAvailable = (concept: Concept) => concept.availability === "available";
const hasLessons = (category: Category) => getCategoryConcepts(category).some(isAvailable);
/** Topics that can be learned now lead; the rest of the roadmap follows, folded away. */
const READY_CATEGORIES = categories.filter(hasLessons);
const LATER_CATEGORIES = categories.filter((category) => !hasLessons(category));
/** The "Coming later" group's key among the expanded categories. */
const LATER = "coming-later";

/** What must be open for a category's concepts to show. */
function keysToReveal(categoryId: string): string[] {
  const category = getCategory(categoryId);
  return category && !hasLessons(category) ? [LATER, categoryId] : [categoryId];
}

/**
 * Learning navigation: every topic is a line and its concepts are the stations, with saved
 * progress, search and filters.
 * Collapses to an icon rail on desktop and is rendered inside a drawer on smaller screens.
 */
export function Sidebar() {
  const shell = useShell();
  const activeCategoryId = useCurrentConcept().concept.categoryId;
  const showRail = shell.layout === "desktop" && shell.sidebarCollapsed;

  const [expanded, setExpanded] = useState<ReadonlySet<string>>(
    () => new Set(keysToReveal(activeCategoryId)),
  );
  const [focusSearchOnOpen, setFocusSearchOnOpen] = useState(false);

  const reveal = (categoryId: string) =>
    setExpanded((current) => new Set([...current, ...keysToReveal(categoryId)]));

  // Opening a concept from elsewhere (inspector links, "/") reveals its category.
  const [revealedCategoryId, setRevealedCategoryId] = useState(activeCategoryId);
  if (revealedCategoryId !== activeCategoryId) {
    setRevealedCategoryId(activeCategoryId);
    reveal(activeCategoryId);
  }

  const toggleCategory = (id: string) =>
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  // "/" focuses search from anywhere outside a text field.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      event.preventDefault();
      setFocusSearchOnOpen(true);
      shell.openSidebar();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [shell]);

  if (showRail) {
    return (
      <SidebarRail
        activeCategoryId={activeCategoryId}
        onOpenCategory={(id) => {
          reveal(id);
          shell.openSidebar();
        }}
      />
    );
  }

  return (
    <SidebarPanel
      expanded={expanded}
      onToggleCategory={toggleCategory}
      focusSearch={focusSearchOnOpen}
      onSearchFocused={() => setFocusSearchOnOpen(false)}
    />
  );
}

function SidebarRail({
  activeCategoryId,
  onOpenCategory,
}: {
  activeCategoryId: string;
  onOpenCategory: (categoryId: string) => void;
}) {
  const shell = useShell();
  return (
    <nav aria-label="Learning navigation" className="enamel flex h-full flex-col items-center">
      <div className="flex h-16 w-full shrink-0 items-center justify-center">
        <IconButton
          label="Expand navigation"
          icon={<PanelLeftOpen />}
          tooltipSide="right"
          onClick={shell.toggleSidebar}
        />
      </div>
      <ScrollArea className="min-h-0 w-full flex-1">
        <ul className="flex flex-col items-center gap-1 pb-3">
          {[...READY_CATEGORIES, ...LATER_CATEGORIES].map((category) => (
            <li
              key={category.id}
              className={cn(category === LATER_CATEGORIES[0] && "mt-2 border-t border-rule pt-2")}
            >
              <IconButton
                label={category.title}
                icon={<CategoryIcon icon={category.icon} />}
                tooltipSide="right"
                className={cn(
                  "[&_svg]:size-5!",
                  category.id === activeCategoryId
                    ? "bg-key text-on-key hover:bg-key hover:text-on-key"
                    : !hasLessons(category) && "text-graphite",
                )}
                onClick={() => onOpenCategory(category.id)}
              />
            </li>
          ))}
        </ul>
      </ScrollArea>
    </nav>
  );
}

interface SidebarPanelProps {
  expanded: ReadonlySet<string>;
  onToggleCategory: (categoryId: string) => void;
  focusSearch: boolean;
  onSearchFocused: () => void;
}

function SidebarPanel({
  expanded,
  onToggleCategory,
  focusSearch,
  onSearchFocused,
}: SidebarPanelProps) {
  const shell = useShell();
  const { concept: currentConcept } = useCurrentConcept();
  const records = useProgressStore((state) => state.concepts);
  const [filter, setFilter] = useState<ExplorerFilter>(NO_FILTER);
  const searchRef = useRef<HTMLInputElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // Keep the current concept visible in the list (deep links, navigation from elsewhere).
  useEffect(() => {
    navRef.current?.querySelector('a[aria-current="page"]')?.scrollIntoView({ block: "nearest" });
  }, [currentConcept.id]);

  useEffect(() => {
    if (!focusSearch) return;
    searchRef.current?.focus();
    void loadConceptSummaries();
    onSearchFocused();
  }, [focusSearch, onSearchFocused]);

  const filtering = isFiltering(filter);
  const summaries = useConceptSummaries();
  const matches = useMemo(
    () => filterCatalog(filter, records, summaries),
    [filter, records, summaries],
  );
  const matchedConceptCount = useMemo(
    () => new Set(matches.flatMap((match) => match.concepts.map((concept) => concept.id))).size,
    [matches],
  );
  const overall = useMemo(() => getOverallProgress(records, concepts), [records]);
  const laterId = useId();
  const later = matches.filter(({ category }) => !hasLessons(category));
  const categoryItem = ({ category, concepts: categoryConcepts }: CategoryMatch) => (
    <CategoryItem
      key={category.id}
      category={category}
      concepts={categoryConcepts}
      records={records}
      expanded={filtering || expanded.has(category.id)}
      onToggle={() => onToggleCategory(category.id)}
    />
  );

  return (
    <nav
      ref={navRef}
      aria-label="Learning navigation"
      className="enamel flex h-full min-w-0 flex-col"
    >
      <div className="flex h-16 shrink-0 items-center gap-2.5 pr-2 pl-4">
        <BrandMark />
        <BrandWordmark />
        {shell.layout === "desktop" && (
          <IconButton
            label="Collapse navigation"
            icon={<PanelLeftClose />}
            className="ml-auto"
            onClick={shell.toggleSidebar}
          />
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1.5 px-3 pb-2">
        <div className="relative min-w-0 flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4.5 -translate-y-1/2 text-graphite"
          />
          <Input
            ref={searchRef}
            type="search"
            value={filter.query}
            onChange={(event) =>
              setFilter((current) => ({ ...current, query: event.target.value }))
            }
            // Searching also matches summaries: start loading them as soon as search is used.
            onFocus={() => void loadConceptSummaries()}
            onKeyDown={(event) => {
              if (event.key === "Escape" && filter.query) {
                event.stopPropagation();
                setFilter((current) => ({ ...current, query: "" }));
              }
            }}
            placeholder="Search concepts"
            aria-label="Search categories and concepts"
            aria-keyshortcuts="/"
            className="h-10 border-transparent bg-well! pr-9 pl-9.5 text-ui! placeholder:text-graphite"
          />
          {filter.query ? (
            <IconButton
              label="Clear search"
              icon={<X />}
              size="icon-xs"
              className="absolute top-1/2 right-1.5 -translate-y-1/2 text-graphite"
              onClick={() => setFilter((current) => ({ ...current, query: "" }))}
            />
          ) : (
            <kbd
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded-sm border border-rule-strong px-1.5 text-label font-semibold text-graphite"
            >
              /
            </kbd>
          )}
        </div>
        <FilterMenu filter={filter} onChange={setFilter} />
      </div>

      {filtering && (
        <div className="flex shrink-0 items-center justify-between gap-2 px-4 pb-2 text-caption">
          <span className="text-graphite" role="status">
            {matchedConceptCount === 1 ? "1 concept" : `${matchedConceptCount} concepts`}
          </span>
          <button
            type="button"
            onClick={() => setFilter(NO_FILTER)}
            className="rounded-sm text-paper underline decoration-rule-strong underline-offset-4 hover:decoration-paper"
          >
            Clear filters
          </button>
        </div>
      )}

      <ScrollArea className="min-h-0 flex-1">
        {matches.length === 0 ? (
          <p className="px-4 py-6 text-caption text-graphite">
            Nothing matches these filters. Try a broader term, such as “cache” or “API”, or clear
            the filters.
          </p>
        ) : (
          <ul className="flex flex-col gap-0.5 px-3 pt-1 pb-4">
            {matches.filter(({ category }) => hasLessons(category)).map(categoryItem)}
            {filtering ? (
              later.map(categoryItem)
            ) : (
              <li className="mt-2">
                <button
                  type="button"
                  aria-expanded={expanded.has(LATER)}
                  aria-controls={expanded.has(LATER) ? laterId : undefined}
                  onClick={() => onToggleCategory(LATER)}
                  className="flex min-h-11 w-full items-center gap-3 rounded-md px-2.5 text-left text-ui hover:bg-hull-hover"
                >
                  <ChevronRight
                    aria-hidden="true"
                    className={cn(
                      "size-4.5 shrink-0 transition-transform duration-150",
                      expanded.has(LATER) && "rotate-90",
                    )}
                  />
                  <span className="flex-1">Coming later</span>
                  <span className="text-label text-graphite tabular-nums">
                    {later.length} topics
                  </span>
                </button>
                {expanded.has(LATER) && (
                  <ul id={laterId} className="flex flex-col gap-0.5">
                    {later.map(categoryItem)}
                  </ul>
                )}
              </li>
            )}
          </ul>
        )}
      </ScrollArea>

      <ProgressFooter overall={overall} />
    </nav>
  );
}

function FilterMenu({
  filter,
  onChange,
}: {
  filter: ExplorerFilter;
  onChange: (update: (current: ExplorerFilter) => ExplorerFilter) => void;
}) {
  const active = filter.status !== "all" || filter.withVisualizationOnly;
  return (
    <FilterMenuPopup
      filter={filter}
      onChange={onChange}
      trigger={
        <IconButton
          label={active ? "Filter concepts (filters active)" : "Filter concepts"}
          icon={
            <span className="relative">
              <ListFilter />
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -right-0.5 size-1.5 rounded-full bg-paper"
                />
              )}
            </span>
          }
          className={cn("bg-well! text-graphite hover:text-paper", active && "text-paper")}
        />
      }
    />
  );
}

interface CategoryItemProps {
  category: Category;
  concepts: readonly Concept[];
  records: ProgressRecords;
  expanded: boolean;
  onToggle: () => void;
}

function CategoryItem({
  category,
  concepts: items,
  records,
  expanded,
  onToggle,
}: CategoryItemProps) {
  const listId = useId();
  const all = getCategoryConcepts(category);
  const completed = all.filter(({ id }) => getConceptStatus(records, id) === "completed").length;
  // Out of what can be learned now, plus planned concepts the learner has marked anyway.
  const ready = all.filter(
    (concept) => isAvailable(concept) || getConceptStatus(records, concept.id) === "completed",
  ).length;
  // The line runs through the lessons first, then on to the planned stations.
  const stations = [...items.filter(isAvailable), ...items.filter((item) => !isAvailable(item))];

  return (
    <li>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={expanded ? listId : undefined}
        onClick={onToggle}
        className="flex min-h-11 w-full items-center gap-3 rounded-md px-2.5 text-left transition-colors hover:bg-hull-hover"
      >
        <CategoryIcon icon={category.icon} className="size-4.5 shrink-0" />
        <span className="min-w-0 flex-1 text-[1.0625rem] leading-tight font-bold">
          {category.shortTitle}
          <span className="sr-only">{`, ${category.title}, `}</span>
        </span>
        <span className="text-label text-graphite tabular-nums">
          {completed > 0
            ? `${completed} of ${ready} done`
            : ready > 0
              ? `${ready} ready`
              : `${all.length} planned`}
        </span>
      </button>

      {expanded && (
        <ul id={listId} className="mt-0.5 mb-3 ml-2">
          {stations.map((concept, index) => (
            <ConceptRow
              key={concept.id}
              concept={concept}
              status={getConceptStatus(records, concept.id)}
              first={index === 0}
              next={stations[index + 1]?.availability}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

const STATUS_LABEL: Record<ConceptStatus, string> = {
  completed: "Completed",
  "in-progress": "In progress",
  "not-started": "Not started",
};

/** The stretch of line above or below a station: solid to a lesson, dotted to a planned one. */
function Rail({ half, to }: { half: "top" | "bottom"; to: Concept["availability"] }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute left-2 h-1/2 w-1",
        half === "top" ? "top-0" : "bottom-0",
        to === "available"
          ? "bg-key"
          : "bg-[repeating-linear-gradient(var(--graphite)_0_4px,transparent_4px_9px)]",
      )}
    />
  );
}

function Station({
  status,
  available,
  current,
}: {
  status: ConceptStatus;
  available: boolean;
  current: boolean;
}) {
  const completed = status === "completed";
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute top-1/2 left-2.5 grid -translate-1/2 place-items-center rounded-full",
        current ? "size-5.5 border-[5px]" : "size-3.5 border-[3px]",
        available || completed || current ? "border-key" : "border-2 border-graphite",
        completed && !current ? "bg-key text-on-key" : "bg-hull text-key",
      )}
    >
      {completed && <Check className={cn("size-2.5", current ? "stroke-[5]" : "stroke-[6]")} />}
      {status === "in-progress" && !current && <span className="size-1 rounded-full bg-key" />}
    </span>
  );
}

function ConceptRow({
  concept,
  status,
  first,
  next,
}: {
  concept: Concept;
  status: ConceptStatus;
  first: boolean;
  /** Availability of the station after this one; undefined at the end of the line. */
  next: Concept["availability"] | undefined;
}) {
  const shell = useShell();
  const { concept: current } = useCurrentConcept();
  const isCurrent = concept.id === current.id;
  const available = isAvailable(concept);

  return (
    <li>
      <HoverCard>
        <HoverCardTrigger
          delay={500}
          render={
            <Link
              href={`/learn/${concept.id}`}
              aria-current={isCurrent ? "page" : undefined}
              onClick={() => shell.dismissSidebarDrawer()}
              className="group relative flex rounded-md pl-6"
            />
          }
        >
          {!first && <Rail half="top" to={concept.availability} />}
          {next && <Rail half="bottom" to={next} />}
          <Station status={status} available={available} current={isCurrent} />
          <span
            className={cn(
              "flex min-h-9 min-w-0 flex-1 items-center gap-2 rounded-md px-2.5 py-1.5 text-ui leading-tight transition-colors",
              isCurrent ? "bg-key font-bold text-on-key" : "group-hover:bg-hull-hover",
              !available && !isCurrent && "text-graphite",
            )}
          >
            <span className="min-w-0 flex-1">{concept.title}</span>
            {!available && (
              <span aria-hidden="true" className="text-xs">
                Planned
              </span>
            )}
          </span>
          <span className="sr-only">
            {`, ${STATUS_LABEL[status]}${available ? "" : ", visualization planned"}`}
          </span>
        </HoverCardTrigger>
        <HoverCardContent side="right" align="start" sideOffset={8} className="w-72 p-3.5">
          <p className="text-ui font-bold text-paper">{concept.title}</p>
          <ConceptSummary conceptId={concept.id} />
          <p className="mt-2 text-label text-graphite">
            {STATUS_LABEL[status]}
            {available ? ", interactive visualization" : ", visualization planned"}
          </p>
        </HoverCardContent>
      </HoverCard>
    </li>
  );
}

/** A concept's summary in its preview card, loaded with the first preview opened. */
function ConceptSummary({ conceptId }: { conceptId: string }) {
  const summaries = useConceptSummaries();
  useEffect(() => {
    void loadConceptSummaries();
  }, []);
  if (!summaries) {
    return <span aria-hidden="true" className="mt-2 block h-8 rounded-sm bg-hull-hover/70" />;
  }
  return <p className="mt-1 text-caption text-paper">{summaries[conceptId]}</p>;
}

function ProgressFooter({ overall }: { overall: ProgressSummary }) {
  const reset = useProgressStore((state) => state.reset);
  const [confirmOpen, setConfirmOpen] = useState(false);
  // The dialog's code loads the first time it is asked for.
  const [confirmRequested, setConfirmRequested] = useState(false);

  return (
    <div className="shrink-0 border-t border-rule py-2 pr-2 pl-5.5">
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2 text-caption">
            <span className="text-graphite">Concepts completed</span>
            <span className="font-bold text-paper tabular-nums">
              {overall.completed} of {overall.total}
            </span>
          </div>
          <ProgressBar value={overall.completed} max={overall.total} className="mt-2" />
        </div>
        <ProgressMenu
          canReset={overall.completed > 0 || overall.inProgress > 0}
          onReset={() => {
            setConfirmRequested(true);
            setConfirmOpen(true);
          }}
          trigger={
            <IconButton
              label="Progress options"
              icon={<Ellipsis />}
              tooltipSide="top"
              className="text-graphite hover:text-paper"
            />
          }
        />
      </div>

      {confirmRequested && (
        <Suspense fallback={null}>
          <ResetProgressDialog
            open={confirmOpen}
            onOpenChange={setConfirmOpen}
            onConfirm={() => {
              reset();
              setConfirmOpen(false);
            }}
          />
        </Suspense>
      )}
    </div>
  );
}

function ProgressBar({
  value,
  max,
  className,
}: {
  value: number;
  max: number;
  className?: string;
}) {
  const percent = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <span aria-hidden="true" className={cn("block h-1 rounded-full bg-rule", className)}>
      <span className="block h-full rounded-full bg-key" style={{ width: `${percent}%` }} />
    </span>
  );
}
