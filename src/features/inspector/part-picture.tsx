"use client";

import dynamic from "next/dynamic";
import { useResolvedTheme } from "@/features/preferences/use-resolved-theme";
import type { LayoutPart } from "@/lib/scene-spec";
import { cn } from "@/lib/utils";

// The shapes are not needed to read the page, so they load after it (ADR-0012).
const Picture = dynamic(
  () => import("@/engine/static/isometric-drawing").then((m) => m.PartPicture),
  { ssr: false },
);
const BoardPicture = dynamic(() => import("@/engine/board/drawings").then((m) => m.BoardPicture), {
  ssr: false,
});

/** A small picture of a part, as it looks in the scene. Its space is reserved while it loads. */
export function PartPicture({ part, className }: { part: LayoutPart; className?: string }) {
  const theme = useResolvedTheme();
  return (
    <span aria-hidden="true" className={cn("block shrink-0", className)}>
      {"drawing" in part ? (
        <BoardPicture drawing={part.drawing} theme={theme} />
      ) : (
        <Picture kind={part.kind} theme={theme} />
      )}
    </span>
  );
}
