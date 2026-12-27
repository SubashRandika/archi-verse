"use client";

import dynamic from "next/dynamic";
import { useResolvedTheme } from "@/features/preferences/use-resolved-theme";
import type { ComponentKind } from "@/lib/scene-spec";
import { cn } from "@/lib/utils";

// The shapes are not needed to read the page, so they load after it (ADR-0012).
const Picture = dynamic(
  () => import("@/engine/static/isometric-drawing").then((m) => m.PartPicture),
  { ssr: false },
);

/** A small picture of a kind of part. Its space is reserved while it loads. */
export function PartPicture({ kind, className }: { kind: ComponentKind; className?: string }) {
  const theme = useResolvedTheme();
  return (
    <span aria-hidden="true" className={cn("block shrink-0", className)}>
      <Picture kind={kind} theme={theme} />
    </span>
  );
}
