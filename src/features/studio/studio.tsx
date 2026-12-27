"use client";

import { PlaybackDock } from "@/features/playback/playback-dock";
import { DraftingPlate } from "./drafting-plate";
import { type LocalizedModuleLabels, ModuleLabelsProvider } from "./module-labels";
import { SceneOutline } from "./scene-outline";
import { StudioHeader } from "./studio-header";
import { StudioStage } from "./studio-stage";
import { useStudioShortcuts } from "./use-studio-shortcuts";

/**
 * The Learning Studio of a module: the canvas (3D scene) with the concept
 * sign on it, and the playback dock with the lesson map below.
 * `labels` are the module's titles in every language, passed by the route as data.
 */
export function Studio({ labels }: { labels: LocalizedModuleLabels }) {
  useStudioShortcuts();
  return (
    <ModuleLabelsProvider labels={labels}>
      <main
        id="studio"
        tabIndex={-1}
        className="flex h-full w-full min-w-0 flex-col overflow-y-auto outline-none"
      >
        <DraftingPlate>
          <StudioHeader />
          <StudioStage />
          <SceneOutline />
        </DraftingPlate>
        <PlaybackDock />
      </main>
    </ModuleLabelsProvider>
  );
}
