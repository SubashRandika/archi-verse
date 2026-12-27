"use client";

import { BookOpenText, Menu, PanelRightClose, PanelRightOpen } from "lucide-react";
import { IconButton } from "@/components/icon-button";
import { Segmented } from "@/components/segmented";
import { getCategory } from "@/content/catalog";
import { CategoryIcon } from "@/features/explorer/category-icon";
import { CompletionToggle } from "@/features/progress/completion-toggle";
import { useStrings } from "@/features/locale/use-strings";
import { ThemeMenu } from "@/features/preferences/theme-menu";
import { useShell } from "@/features/shell/shell-context";
import { useCurrentConcept } from "./current-concept";
import type { StudioMode } from "./session-store";
import { useStudioSession } from "./studio-session";

/**
 * Floats over the canvas: the concept's name on an enamel sign, and the studio's tools. Side
 * by side when the canvas is wide enough, otherwise the tools go below the sign
 * (`SIGN_ROW_WIDTH` in step-view.ts follows the same width).
 */
export function StudioHeader() {
  const shell = useShell();
  const { concept } = useCurrentConcept();
  const category = getCategory(concept.categoryId);
  const hasModule = concept.availability === "available";
  const t = useStrings();

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-col items-start gap-2 p-3 @xl:flex-row @xl:justify-between @xl:gap-3 @[44rem]:p-4">
      <div className="flex max-w-full min-w-0 items-center gap-2 *:pointer-events-auto">
        {shell.layout !== "desktop" && (
          <IconButton
            label={t.openNavigation}
            icon={<Menu />}
            className="shrink-0 bg-hull text-paper"
            onClick={shell.openSidebar}
          />
        )}
        <div
          data-canvas-control=""
          className="enamel flex min-h-10 min-w-0 items-center gap-3 rounded-lg px-3.5 py-2"
        >
          {category && (
            <CategoryIcon
              icon={category.icon}
              className="hidden size-6.5 shrink-0 @[44rem]:block"
            />
          )}
          <div className="min-w-0">
            <h1 className="line-clamp-2 text-[1.125rem] leading-[1.2] font-bold text-balance @[44rem]:text-[1.25rem]">
              {concept.title}
            </h1>
            {category && (
              <p className="hidden truncate text-label text-graphite @[44rem]:block [@media(max-height:480px)]:hidden">
                {category.title}
              </p>
            )}
          </div>
        </div>
      </div>

      <div
        data-canvas-control=""
        className="pointer-events-auto flex shrink-0 items-center gap-0.5 self-end rounded-lg bg-ink/80 @xl:self-auto"
      >
        {hasModule && <ModeToggle />}

        <CompletionToggle conceptId={concept.id} compact />

        <ThemeMenu />

        {shell.layout === "mobile" ? (
          <IconButton
            label={t.openExplanation}
            icon={<BookOpenText />}
            className="text-graphite hover:text-paper"
            onClick={shell.toggleInspector}
          />
        ) : (
          <IconButton
            label={shell.inspectorCollapsed ? t.showInspector : t.hideInspector}
            icon={shell.inspectorCollapsed ? <PanelRightOpen /> : <PanelRightClose />}
            className="text-graphite hover:text-paper"
            onClick={shell.toggleInspector}
          />
        )}
      </div>
    </header>
  );
}

/** Guided (step by step) or Explore (free inspection). Only for concepts with a module. */
function ModeToggle() {
  const mode = useStudioSession((session) => session.mode);
  const setMode = useStudioSession((session) => session.setMode);
  const t = useStrings();
  return (
    <Segmented<StudioMode>
      label={t.learningMode}
      value={mode}
      options={[
        { value: "guided", label: t.guided },
        { value: "explore", label: t.explore },
      ]}
      onChange={setMode}
    />
  );
}
