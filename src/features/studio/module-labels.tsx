"use client";

import { createContext, type ReactNode, useContext } from "react";
import type { ModuleLabels } from "@/content/modules";
import { useLocale } from "@/features/locale/use-strings";
import type { Locale } from "@/lib/locale";
import type { StatusBadge } from "@/lib/scene-spec";
import type { LabelState } from "@/engine/timeline/label-states";

/** A module's titles in every language, delivered by the concept route as data. */
export type LocalizedModuleLabels = Readonly<Record<Locale, ModuleLabels>>;

const ModuleLabelsContext = createContext<LocalizedModuleLabels | null>(null);

export function ModuleLabelsProvider({
  labels,
  children,
}: {
  labels: LocalizedModuleLabels;
  children: ReactNode;
}) {
  return <ModuleLabelsContext.Provider value={labels}>{children}</ModuleLabelsContext.Provider>;
}

/** Chapter, scenario and step titles in the learner's language. */
export function useModuleLabels(): ModuleLabels {
  const labels = useContext(ModuleLabelsContext);
  const locale = useLocale();
  if (!labels) throw new Error("useModuleLabels must be used inside <ModuleLabelsProvider>.");
  return labels[locale];
}

/** What a scene badge says, from a language's `badges` table. */
export function badgeText(texts: Readonly<Record<string, string>>, badge: StatusBadge): string {
  return (texts[badge.id] ?? badge.id).replace("{count}", String(badge.count ?? ""));
}

/** The texts of a step's badges in one language, from its `badges` table. */
export function badgeTexts(
  states: readonly LabelState[],
  texts: Readonly<Record<string, string>>,
): Record<string, string>[] {
  return states.map((state) =>
    Object.fromEntries(
      Object.entries(state).map(([id, badge]) => [
        id,
        typeof badge === "string" ? badge : badgeText(texts, badge),
      ]),
    ),
  );
}
