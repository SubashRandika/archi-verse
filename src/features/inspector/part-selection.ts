"use client";

import { createContext, type RefObject, useContext } from "react";
import { useStudioSessionStore } from "@/features/studio/studio-session";

/**
 * Where focus goes after the panel switches view, when the switch started inside the panel:
 * opening a part moves focus to its heading; going back returns it to that part's button.
 * Selections made in the scene do not move focus.
 */
export type FocusIntent =
  { readonly to: "part" } | { readonly to: "step"; readonly partId: string };

export const FocusIntentContext = createContext<RefObject<FocusIntent | null> | null>(null);

export function useFocusIntent() {
  const intent = useContext(FocusIntentContext);
  if (!intent) throw new Error("useFocusIntent must be used inside <InspectorPanel>.");
  return intent;
}

/** Handlers for a button that stands for a part: pointing at it lights the part in the scene. */
export function usePartButton(id: string) {
  const store = useStudioSessionStore();
  const focusIntentRef = useFocusIntent();
  const hover = (hovered: string | null) => () => store.getState().hover(hovered);
  return {
    onMouseEnter: hover(id),
    onMouseLeave: hover(null),
    onFocus: hover(id),
    onBlur: hover(null),
    onClick: () => {
      focusIntentRef.current = { to: "part" };
      // The button goes away with this view, so it never gets its mouseleave.
      store.getState().hover(null);
      store.getState().select(id);
    },
  };
}
