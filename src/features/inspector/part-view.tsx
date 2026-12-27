"use client";

import { ArrowLeft, Lightbulb } from "lucide-react";
import type { ReactNode } from "react";
import type { ComponentDoc, ExplanationLevel } from "@/content/modules";
import type { StudioStrings } from "@/features/locale/strings";
import {
  useCurrentStep,
  useStudioModule,
  useStudioSession,
} from "@/features/studio/studio-session";
import type { SceneComponent } from "@/lib/scene-spec";
import { PartButton } from "./part-button";
import { PartNames } from "./part-names";
import { PartPicture } from "./part-picture";
import { useFocusIntent } from "./part-selection";

/** A selected part: what it is, what it does and who it talks to. */
export function PartView({
  part,
  doc,
  level,
  strings: t,
}: {
  part: SceneComponent;
  doc: ComponentDoc | undefined;
  level: ExplanationLevel;
  strings: StudioStrings;
}) {
  const select = useStudioSession((session) => session.select);
  const { index } = useCurrentStep();
  const focusIntentRef = useFocusIntent();

  return (
    <article className="flex flex-col gap-6">
      <button
        type="button"
        onClick={() => {
          focusIntentRef.current = { to: "step", partId: part.id };
          select(null);
        }}
        className="-mt-2 -ml-1 flex min-h-10 items-center gap-1.5 self-start rounded-sm px-1 text-caption font-semibold text-graphite hover:text-paper"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        {t.backToStep(index + 1)}
      </button>

      <header>
        <div className="flex items-center gap-4.5">
          <PartPicture kind={part.kind} className="size-23 rounded-lg bg-well p-2" />
          <div className="min-w-0">
            <h2
              data-view-heading
              tabIndex={-1}
              className="text-title font-bold text-paper outline-none"
            >
              {doc?.name ?? part.label}
            </h2>
            <p className="mt-1 text-caption text-graphite">{doc?.kind ?? part.role}</p>
          </div>
        </div>
        {doc && (
          <p className="mt-4 text-reading text-paper">
            <PartNames text={level === "beginner" ? doc.beginner.summary : doc.advanced.summary} />
          </p>
        )}
      </header>

      {doc && level === "beginner" && (
        <>
          <section
            aria-label={t.likeInRealLife}
            className="enamel flex flex-col gap-2.5 rounded-lg px-4.5 py-4"
          >
            <h3 className="flex items-center gap-2 text-ui font-bold text-paper">
              <Lightbulb aria-hidden="true" className="size-4.5" />
              {t.likeInRealLife}
            </h3>
            <p className="text-reading text-paper">
              <PartNames text={doc.beginner.analogy} />
            </p>
          </section>
          <Section title={t.whatItDoes}>
            <BulletList items={doc.beginner.jobs} />
          </Section>
          <Section title={t.talksTo}>
            <TalksTo names={doc.talksTo} />
          </Section>
        </>
      )}

      {doc && level === "advanced" && (
        <>
          <Section title={t.howItWorks}>
            <p className="text-reading text-paper">
              <PartNames text={doc.advanced.howItWorks} />
            </p>
          </Section>
          <Section title={t.responsibilities}>
            <BulletList items={doc.advanced.responsibilities} />
          </Section>
          <Section title={t.inputsOutputs}>
            <dl className="grid grid-cols-2 gap-4 text-caption">
              <div>
                <dt className="mb-1 text-graphite">{t.receives}</dt>
                {doc.advanced.inputs.map((item) => (
                  <dd key={item} className="text-paper/90">
                    {item}
                  </dd>
                ))}
              </div>
              <div>
                <dt className="mb-1 text-graphite">{t.sends}</dt>
                {doc.advanced.outputs.map((item) => (
                  <dd key={item} className="text-paper/90">
                    {item}
                  </dd>
                ))}
              </div>
            </dl>
          </Section>
          <Section title={t.talksTo}>
            <TalksTo names={doc.talksTo} />
          </Section>
          <Section title={t.technologies}>
            <ChipList items={doc.advanced.technologies} />
          </Section>
          <Section title={t.examples}>
            <BulletList items={doc.advanced.examples} />
          </Section>
          <Section title={t.tradeOffs}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <h4 className="mb-1.5 text-caption text-flow-response">{t.advantages}</h4>
                <BulletList items={doc.advanced.advantages} />
              </div>
              <div>
                <h4 className="mb-1.5 text-caption text-flow-warning">{t.limitations}</h4>
                <BulletList items={doc.advanced.limitations} />
              </div>
            </div>
          </Section>
        </>
      )}
    </article>
  );
}

/** The parts it talks to: a button when the name is a part of the scene, else plain text. */
function TalksTo({ names }: { names: readonly string[] }) {
  const { components } = useStudioModule().layout;
  return (
    <ul className="flex flex-wrap gap-2">
      {names.map((name) => {
        const part = components.find((c) => !c.decorative && c.label === name);
        return (
          <li key={name} className="flex">
            {part ? (
              <PartButton part={part} />
            ) : (
              <span className="flex min-h-11 items-center rounded-md bg-well px-3 text-caption text-paper">
                {name}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title} className="flex flex-col gap-2.5">
      <h3 className="text-ui font-bold text-paper">{title}</h3>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-col gap-2 text-ui text-paper">
      {items.map((item) => (
        <li key={item} className="relative pl-3.5">
          <span
            aria-hidden="true"
            className="absolute top-[0.65em] left-0 size-1 rounded-full bg-graphite"
          />
          <PartNames text={item} />
        </li>
      ))}
    </ul>
  );
}

function ChipList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="rounded-sm bg-well px-2.5 py-1 text-caption text-paper">
          {item}
        </li>
      ))}
    </ul>
  );
}
