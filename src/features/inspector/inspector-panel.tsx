"use client";

import { ChevronRight, FlaskConical, Lightbulb } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { Segmented } from "@/components/segmented";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { ExplanationLevel, LocaleText, ModuleText } from "@/content/modules";
import type { StudioStrings } from "@/features/locale/strings";
import { useLocale, useStrings } from "@/features/locale/use-strings";
import { usePreferencesStore } from "@/features/preferences/preferences-store";
import {
  useCurrentStep,
  useStudioModule,
  useStudioSession,
  useStudioSessionStore,
} from "@/features/studio/studio-session";
import { LOCALE_NAMES, LOCALES } from "@/lib/locale";
import { cn } from "@/lib/utils";
import { ExplanationBlocks, MessageFigure, TermDefinitions } from "./explanation-blocks";
import { PartButton } from "./part-button";
import { PartNames } from "./part-names";
import { type FocusIntent, FocusIntentContext } from "./part-selection";
import { PartView } from "./part-view";
import { WatchList } from "./watch-list";
import { WhatNext } from "./what-next";

/**
 * The explanation panel. It shows one thing at a time: the current step (what to watch, in
 * simple words, an everyday example, its parts, then the real message and the words to know,
 * folded away), or, once a part of the scene is selected, that part, with a way back.
 * The language and the explanation level can change at any time without losing the place.
 *
 * `text` is the module's text in every language, delivered by the inspector route as data.
 */
export function InspectorPanel({ text }: { text: ModuleText }) {
  const locale = useLocale();
  const t = useStrings();
  const level = usePreferencesStore((state) => state.explanationLevel);
  const selectedId = useStudioSession((session) => session.selectedId);
  const learningModule = useStudioModule();
  const copy = text.locales[locale];
  const part = learningModule.layout.components.find(
    (component) => component.id === selectedId && !component.decorative,
  );
  const panel = useRef<HTMLElement>(null);
  const focusIntent = useRef<FocusIntent | null>(null);
  const view = part?.id ?? "step";
  useEffect(() => {
    const intent = focusIntent.current;
    focusIntent.current = null;
    if (!intent || !panel.current) return;
    const target =
      intent.to === "part"
        ? panel.current.querySelector<HTMLElement>("[data-view-heading]")
        : (panel.current.querySelector<HTMLElement>(`[data-part-button="${intent.partId}"]`) ??
          panel.current.querySelector<HTMLElement>("[data-view-heading]"));
    target?.focus();
  }, [view]);

  return (
    <aside
      ref={panel}
      aria-label={t.inspector}
      lang={locale}
      className="flex h-full min-w-0 flex-col bg-hull"
    >
      <div className="flex h-15 shrink-0 items-center justify-between gap-2 px-4">
        <LanguageSwitch />
        <LevelSwitch />
      </div>
      {/* Keyed by view, so switching between step and part starts at the top. */}
      <ScrollArea key={view} className="min-h-0 flex-1">
        <div className="px-5 pt-5 pb-8">
          <FocusIntentContext.Provider value={focusIntent}>
            {part ? (
              <PartView part={part} doc={copy.components[part.id]} level={level} strings={t} />
            ) : (
              <StepView text={text} copy={copy} level={level} strings={t} />
            )}
          </FocusIntentContext.Provider>
        </div>
      </ScrollArea>
    </aside>
  );
}

function LanguageSwitch() {
  const locale = useLocale();
  const setLocale = usePreferencesStore((state) => state.setLocale);
  const t = useStrings();
  return (
    <Segmented
      label={t.language}
      value={locale}
      options={LOCALES.map((value) => ({ value, label: LOCALE_NAMES[value], lang: value }))}
      onChange={setLocale}
    />
  );
}

function LevelSwitch() {
  const level = usePreferencesStore((state) => state.explanationLevel);
  const setLevel = usePreferencesStore((state) => state.setExplanationLevel);
  const t = useStrings();
  return (
    <Segmented
      label={t.explanationLevel}
      value={level}
      options={[
        { value: "beginner", label: t.beginner },
        { value: "advanced", label: t.advanced },
      ]}
      onChange={setLevel}
    />
  );
}

// ---------------------------------------------------------------------------------------------
// Step
// ---------------------------------------------------------------------------------------------

function StepView({
  text,
  copy,
  level,
  strings: t,
}: {
  text: ModuleText;
  copy: LocaleText;
  level: ExplanationLevel;
  strings: StudioStrings;
}) {
  const { step, chapterId, scenario, index, count } = useCurrentStep();
  const store = useStudioSessionStore();
  const inspectedMessage = useStudioSession((session) => session.inspectedMessage);
  const stepCopy = copy.steps[step.id];
  const links = text.steps[step.id];
  const messageId = inspectedMessage ?? links?.message;
  const message =
    messageId && text.messages[messageId]
      ? { ...text.messages[messageId], caption: copy.messages[messageId] ?? "" }
      : undefined;
  const terms = (links?.terms ?? []).flatMap((id) => copy.glossary[id] ?? []);
  const [messageOpen, setMessageOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  // "What next" waits at the end of the last step, and comes up to where the learner is
  // looking once the animation is over. It stays put while it holds the keyboard focus.
  const nextCard = useRef<HTMLElement>(null);
  const [nextFirst, setNextFirst] = useState(() => store.getState().stepComplete);
  useEffect(
    () =>
      store.subscribe((state, previous) => {
        if (state.stepComplete === previous.stepComplete) return;
        setNextFirst(state.stepComplete && !nextCard.current?.contains(document.activeElement));
      }),
    [store],
  );

  if (!stepCopy) return null;
  const whatNext = index === count - 1 && <WhatNext ref={nextCard} copy={copy} strings={t} />;
  const explanation = stepCopy.explanation[level];
  const beginner = level === "beginner";

  return (
    <article className="flex flex-col gap-7">
      <header>
        <h2
          data-view-heading
          tabIndex={-1}
          className="text-title font-bold text-paper outline-none"
        >
          {stepCopy.title}
        </h2>
        <p className="mt-1.5 text-caption text-graphite">
          {scenario ? (
            `${t.scenarioTitle(copy.scenarios[scenario.id]?.title ?? "")} · ${t.stepOf(index + 1, count)}`
          ) : (
            <>
              <span>{t.stepOf(index + 1, count)}</span>, {copy.chapters[chapterId]}
            </>
          )}
        </p>
      </header>

      {nextFirst && whatNext}

      <section aria-label={t.watch} className="flex flex-col gap-1.5">
        <h3 className="text-ui font-bold text-paper">{t.watch}</h3>
        <WatchList watch={stepCopy.watch} badges={copy.badges} />
      </section>

      <section
        aria-label={beginner ? t.inSimpleWords : t.howItWorks}
        className="flex flex-col gap-2.5"
      >
        <h3 className="text-ui font-bold text-paper">
          {beginner ? t.inSimpleWords : t.howItWorks}
        </h3>
        <ExplanationBlocks blocks={explanation.body} renderText={renderText} />
      </section>

      <section
        aria-label={beginner ? t.likeInRealLife : t.example}
        className="enamel flex flex-col gap-2.5 rounded-lg px-4.5 py-4"
      >
        <h3 className="flex items-center gap-2 text-ui font-bold text-paper">
          {beginner ? (
            <Lightbulb aria-hidden="true" className="size-4.5" />
          ) : (
            <FlaskConical aria-hidden="true" className="size-4.5" />
          )}
          {beginner ? t.likeInRealLife : t.example}
        </h3>
        <ExplanationBlocks blocks={explanation.example} renderText={renderText} />
      </section>

      <StepParts copy={copy} strings={t} />

      <div className="flex flex-col">
        {message && (
          <Disclosure
            title={inspectedMessage ? t.inspectedMessage : t.showMessage}
            regionLabel={inspectedMessage ? t.inspectedMessage : t.messageInFlight}
            // A packet clicked in the scene opens its message.
            open={messageOpen || Boolean(inspectedMessage)}
            onOpenChange={setMessageOpen}
          >
            <MessageFigure message={message} highlighted={Boolean(inspectedMessage)} />
          </Disclosure>
        )}
        {terms.length > 0 && (
          <Disclosure
            title={`${t.wordsToKnow} (${terms.length})`}
            regionLabel={t.wordsToKnow}
            open={termsOpen}
            onOpenChange={setTermsOpen}
          >
            <TermDefinitions terms={terms} />
          </Disclosure>
        )}
      </div>

      {!nextFirst && whatNext}
    </article>
  );
}

const renderText = (text: string) => <PartNames text={text} />;

/** Folded extra content: a button that shows or hides a labelled region. */
function Disclosure({
  title,
  regionLabel,
  open,
  onOpenChange,
  children,
}: {
  title: string;
  regionLabel: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
}) {
  const regionId = useId();
  return (
    <section className="border-t border-rule last:border-b">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={regionId}
          onClick={() => onOpenChange(!open)}
          className="flex min-h-11 w-full items-center gap-2 rounded-sm text-left text-ui font-semibold text-paper hover:underline hover:underline-offset-4"
        >
          <ChevronRight
            aria-hidden="true"
            className={cn("size-4 text-graphite transition-transform", open && "rotate-90")}
          />
          {title}
        </button>
      </h3>
      {open && (
        <div id={regionId} role="region" aria-label={regionLabel} className="pt-1 pb-4">
          {children}
        </div>
      )}
    </section>
  );
}

/** The step's parts as buttons: the visible way into each part's details. */
function StepParts({ copy, strings: t }: { copy: LocaleText; strings: StudioStrings }) {
  const learningModule = useStudioModule();
  const { step } = useCurrentStep();
  const parts = learningModule.layout.components.filter(
    (component) =>
      !component.decorative &&
      step.scene.focus.includes(component.id) &&
      copy.components[component.id],
  );
  if (parts.length === 0) return null;

  return (
    <section aria-label={t.partsInStep} className="flex flex-col gap-2.5">
      <h3 className="text-ui font-bold text-paper">{t.partsInStep}</h3>
      <ul className="flex flex-wrap gap-2">
        {parts.map((part) => (
          <li key={part.id}>
            <PartButton part={part} />
          </li>
        ))}
      </ul>
      <p className="text-label text-graphite">{t.partsHint}</p>
    </section>
  );
}
