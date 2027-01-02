# ADR-0013: A 2D board as a second visual window

- **Status:** Accepted (design approved 2026-12-28, look approved at Checkpoint A the same day).
  Adds to [ADR-0006](./0006-stylized-isometric-visual-style.md) and
  [ADR-0008](./0008-scene-engine-architecture.md), which stay valid for 3D lessons.

## Context

In 3D, a part is a box with a name. That works when the lesson is about what travels _between_ the
parts, such as requests and answers. Some concepts are about what is _inside_ them: in a design
system, a button has to change its colour before the learner's eyes, in one place after another.

## Decision

A lesson's layout is either a `SceneLayout` (3D) or a `BoardLayout` (`view: "board"`, 2D).
**The rule for choosing:** does the learner need to see _inside_ the parts → board. Is it about
what travels _between_ them → 3D scene. Every lesson plan names its window, and the learner approves it.

- **Same everything else.** Steps, play controls, scenarios, explanations, levels, languages,
  label placement and progress do not know which window is shown. Both windows share
  `useStage` (the current step) and `useTimelineDriver` (play, pause, seek).
- **Drawings with looks.** A board part names a drawing from `BOARD_DRAWINGS`, and each drawing has
  a fixed list of looks. The first one is the resting look (explore mode, part pictures).
- **Two beats of its own:** `look` changes what a part shows until the step ends, and `lens` moves
  an X-ray lens over the board. Boards do not use `signal` and `link`, and 3D scenes do not use
  `look` and `lens`; `modules.test.ts` checks that.
- **SVG, drawn by React, moved by the timeline.** React draws what changes a few times per step.
  Per-frame values (squares, glows, lens, camera) are written to the elements directly.
- **Colours in drawings** never use the flow colours, which keep their meaning (ADR-0010).
- Looks are numbers in the timeline's channels: GSAP takes a word such as "orange" for a colour
  and rewrites it.

- **Each lesson loads only its own drawings** (added 2027-01-02). At first all drawings were in
  the board's chunk. After seven lessons they were 15 of its 55 KB, and every lesson added about
  2 KB for all the others. Now each lesson's drawings are a file that exports one `DrawingSet`,
  `drawings.tsx` maps each drawing to its file, and `useDrawings` suspends until the files of a
  layout have loaded. So the board appears complete, after the same loading message as before. A
  failed load goes to `app/error.tsx`, as for module structures (ADR-0011, `lib/load-once.ts`).

## Alternatives

- **Flat pictures inside the 3D canvas:** one renderer, but it loads the whole 3D code for a flat
  picture, small text looks soft, and every change of a picture has to be painted again.
- **A hand-made page per lesson:** the most freedom, but play, jumping, speed and languages would
  have to be built again each time.
- **For the drawings:** raising the limit (about 87 KB by the end of category 11, paid by every
  board lesson), or one file per drawing (about seven requests per lesson, and little saved).

## Verification

- `label-fit.test.ts` also covers boards: labels stay apart and off every drawing in focus, and
  text in drawings is at least 12 px high at 1280 × 720.
- `drawings.test.tsx`: every text in every look has a contrast of at least 4.5:1, in both themes.
- `check:bundles`: the board loads no three.js, and the board plus the drawings of the largest
  lesson stays within 53 KB (measured: 48 KB, most lessons 45 KB). Drawings never load with a page
  or with the board itself.
- `module-loading.spec.ts`: a board lesson downloads only its own drawings, and "Try again" works
  when they fail to load.

## Consequences

- Board lessons work fully without WebGL.
- A new concept on a board usually needs new drawings. Make them for that lesson, and reuse what
  fits; there is no general drawing toolkit.
- The 65 lessons built before this decision stay in 3D until the learner decides otherwise.
- On phones, labels may cover parts of a crowded board. Zooming in helps.
