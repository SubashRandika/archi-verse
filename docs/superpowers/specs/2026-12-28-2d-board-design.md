# A 2D board as a second visual window, first used by Design System Architecture

- **Date:** 2026-12-28
- **Status:** Draft for approval. Nothing is built.
- **Phase:** 7, first lesson of category 11.
- **Words used here:** the _3D scene_ is today's window. The _board_ is the new 2D one.

## 1. Intent

The learner finds that some concepts would be easier to understand in 2D, with the parts still
visibly communicating with each other. Design System Architecture is the first one. In 3D, a
component library is one more blue box. On a board, it can hold the real button, and the learner
can watch that button change colour in one place after the other.

The learner chose the **workshop table** (every part shows what's inside it, joined by lines),
with the **X-ray lens** as the highlight of one step. The sketches are in
`.playwright-mcp/ds-2d-ideas.html` (local only).

## 2. Goals

1. A lesson says which window it uses: the 3D scene or the board.
2. Everything around the window works the same for both: steps, play controls, speed, scenarios,
   explanations, both languages, both levels, part details, keyboard access, progress.
3. On a board, a part can **change what it shows** during a step.
4. One finished lesson that uses it: Design System Architecture, in English and Sinhala.

## 3. Non-goals

- Changing any of the 65 finished lessons. The learner decides about those later.
- Switching one lesson between 2D and 3D.
- A drawing editor, or a general diagram tool.
- New packages.

## 4. Anti-goals (failure even if it works)

- **A flat copy of the 3D scene.** If a part on the board is only a box with a name, the board has
  no reason to exist.
- **A slide show.** Things must still travel between the parts, and the learner must still be able
  to click, move and explore.
- **Damage to the 3D lessons.** They must look and behave exactly as before.

## 5. When a concept gets a board

One question decides it: **does the learner need to see what's inside the parts, or what travels
between them?**

- **Inside → board:** things you look at, such as design systems, CSS, layout, right-to-left,
  accessibility, and what the browser draws.
- **Between → 3D scene:** machines that send each other messages, such as gateways, servers,
  queues and caches.

Every lesson plan names its window from now on, and the learner approves it with the plan.

## 6. Approaches considered

### Which picture

| Idea               | Trade-off                                                                    | Decision                      |
| ------------------ | ---------------------------------------------------------------------------- | ----------------------------- |
| **Workshop table** | Shows both the way of a change and the inside of each part. Most drawing     | **Chosen** by the learner     |
| **X-ray lens**     | Shows the layers playfully, but not how a change reaches the apps            | **Chosen** for step 4         |
| Line map           | Fits the app's look, but there's no real button to see                       | Not used                      |
| Stamped town       | Easiest for beginners, too simple for Advanced. It stays as the text's story | Not used in the visual window |

### How to build it

| Way                                                          | Trade-off                                                                                                                                        | Decision    |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| **1. A second renderer, drawn as SVG, on the same timeline** | The timeline is already separate from 3D and tested without it. Sharp at any size, uses the theme's colours directly, works without WebGL        | **My pick** |
| 2. Flat pictures inside the 3D canvas                        | Keeps one renderer, but loads about 291 KB of 3D code for a flat picture. Small text looks soft, and pictures must be repainted for every change | Rejected    |
| 3. Hand-made pages, one animation per lesson                 | Most freedom, but play, jump to a step, speed and languages would have to be built again for every lesson                                        | Rejected    |

## 7. What the learner sees

### 7.1 The board

A calm surface in the canvas colour, with seven parts and orthogonal lines between them:

```text
 Mia's designs                                        ┌───────────────┐
 ┌─────────┐        Component library                 │  Zoo website  │
 │ ▭  ✎    │        ┌──────────────┐                ┌─│ 🐧 [ Feed ]   │
 └────┬────┘        │ button       │   Package      │ └───────────────┘
      │             │ label        │   registry     │
 ┌────┴────┐        │ card         │   ┌───────┐    │ ┌───────┐
 │ ● brand │────────│  = label     │───│ 1.0.0 │────┤ │  🐧   │
 │ ● text  │        │  + button    │   └───────┘    └─│[Feed] │
 │ ● danger│        └──────┬───────┘                  └───────┘
 └─────────┘               │                          Zoo app
 Design tokens        Sample book
```

- **Names and labels** look and behave as in the 3D scene: the name is always there, a label
  appears above it, white for normal, amber for a warning, red for an error.
- **Things that travel** are small squares in the usual colours: blue for a request, green for a
  result, red for an error. Clicking one pauses the lesson and shows the message.
- **A part that's working** gets a glowing outline. Parts the step isn't about fade back.
- **Clicking a part** selects it and opens its details. Its small picture in the panel is the same
  drawing as on the board.
- **Moving around:** drag to move, scroll or pinch to zoom, and the same "Reset view" button. There
  is no turning. Each step can move closer to the parts it's about.

### 7.2 A part changes what it shows

This is the board's main new ability. Each drawing has a fixed set of **looks**, and a step can
switch from one to the next. The change fades in 0.4 s.

| Part              | Drawing                            | Looks                                                     |
| ----------------- | ---------------------------------- | --------------------------------------------------------- |
| Mia's designs     | A sheet with outlines and a pencil | blue, orange                                              |
| Design tokens     | Three ink pots with names          | empty, blue, orange                                       |
| Component library | A tray with button, label and card | empty, blue, orange, extra part, too many switches        |
| Sample book       | An open book                       | empty, blue, orange, extra part                           |
| Package registry  | A parcel with a version on it      | empty, 1.0.0, 1.1.0, 2.0.0                                |
| Zoo website       | A browser window with a penguin    | own buttons, blue, orange, extra part, two versions mixed |
| Zoo app           | A phone with a penguin             | own buttons, blue, orange                                 |

The script (Checkpoint 1) may add or drop a look. The parts and lines stay.

### 7.3 The eight steps and two scenarios on the board

| Step                           | What changes on the board                                                                                   |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 1. Four different buttons      | Website and app each show two buttons that don't match. The other parts are empty                           |
| 2. One box for everybody       | The library fills with one button. The website and the app take it, and all four buttons match              |
| 3. Colours with names          | The ink pots fill. The button gets its colour from "brand", not from a number                               |
| 4. Small parts make big parts  | **The X-ray lens** moves over the website and shows card, label, button and the token names behind them     |
| 5. The sample book             | The book fills with the same button. Kai looks there first                                                  |
| 6. How it gets into an app     | The library is packed into a parcel (1.0.0). The website and the app fetch it                               |
| 7. One change, every app       | Blue becomes orange, part by part. The website updates at once, and the app stays blue until it takes 1.1.0 |
| 8. Something's missing         | Kai builds a missing part in the website, and gives it back to the library, so the app can use it, too      |
| Scenario: 20 switches (from 4) | The library's button grows a wall of switches. Then small parts replace them                                |
| Scenario: two boxes (from 6)   | The website holds two versions at once, and shows two kinds of buttons. Then only one version is left       |

### 7.4 The lens

- While step 4 plays, the lens moves by itself, from the card to the button and the label.
- When the step has ended or is paused, the learner can drag it, or move it with the arrow keys
  once it has the focus.
- It's only there in steps that ask for it. For now, only the website has an X-ray picture.
- Everything it shows is also said in the step's text, so nobody needs the lens to understand it.

### 7.5 Colours

- Request, response, warning, error and selection colours keep their meaning, and are never used
  for what a part shows.
- The zoo's brand colour changes from **a deep blue (`#2563eb`) to orange (`#ff8f45`)**. The button's
  text changes with it, from white (contrast 5.2) to dark (7.1), because white on orange would only
  reach 2.3. That's also a small lesson: the text colour is a token, too.
- Dark and light are drawn separately. A white sheet on the light board needs a border.
- A colour change always comes with a label, so nobody has to see the colour to follow it.

### 7.6 Reduced motion, small screens, no 3D

- **Reduced motion:** colours switch at once, things jump from part to part, and the lens jumps
  between its stops.
- **Smallest supported desktop** (1280 × 720): text inside a drawing is at least 12 px at the start
  of each step.
- **Phones:** everything works, with zoom for the details. Not optimised further.
- **No WebGL:** the board doesn't need it, so these lessons work fully where 3D doesn't.

## 8. How it's built

### 8.1 Data (`src/lib/scene-spec`)

- `LearningModule.layout` becomes `SceneLayout | BoardLayout`. A board layout has `view: "board"`.
  Existing lessons don't change.
- A board part has `id`, `label`, `role`, `kind`, `drawing`, `box` (x, y, width, height in board
  units) and an optional `labelPlacement`. `kind` is one of today's kinds and only gives the colour
  of the part's name in the text, so no new colour tokens are needed.
- Connections keep `id`, `from`, `to` and `hidden`, with 2D points in `via`.
- `BOARD_DRAWINGS` lists each drawing with its looks. The types come from it, so a look that
  doesn't exist is a type error.
- Two new beats:
  - `look`: a part shows a different look from now on. It resets at the next step, to the step's
    `initial.looks`, or to the drawing's first look.
  - `lens`: the lens moves over a list of parts or spots, for a given time.
- A board may use `packet`, `process`, `status`, `wait`, `look` and `lens`. A 3D scene may not use
  the last two. The lesson tests check that.

### 8.2 Timeline (`src/engine/timeline`)

- The compiler gets the two new beats. Each component channel gets a `look`, and there's one
  channel for the lens (position and visibility). The rest stays as it is.
- Jumping to a step restores looks and lens, like everything else today.

### 8.3 Drawing (`src/engine/board`, new)

- `board-view.tsx`: one SVG with lines, parts, travelling squares and the lens. Per-frame values
  are written to the elements directly and never go through React, as in the 3D scene.
- `drawings/`: one file per drawing. A look is a `data-look` attribute, and CSS shows and colours
  the right pieces.
- `board-camera.ts`: which part of the board is visible: per step, by dragging, by zooming.
- **Labels:** the existing code that finds a free place for every label is reused. The part of
  `labels.tsx` that is plain DOM moves to its own file, so a board doesn't load 3D code with it.

### 8.4 Studio (`src/features/studio`)

- `StudioStage` picks the window from the layout. Each one loads on demand.
- The code that keeps the timeline in step with the play controls moves out of `studio-scene.tsx`
  into a shared hook, and both windows use it. **This is the only change to how 3D lessons run.**
- `PartPicture` shows the board drawing for board parts.
- "Loading the 3D scene…" becomes "Loading the scene…", in both languages.

### 8.5 Size

- A board lesson loads no 3D code. A new check in `check-bundles.mjs` makes sure of that.
- Proposed limit for the board's code: **60 KB** compressed, against 300 KB for 3D. The first
  measurement may show that a lower one fits. Pages stay within their 296 KB.

## 9. Rules and documents that change

- **`CLAUDE.md`:** the learner's own file, so these are the exact places:
  - section 3, "Visualization style": "3D isometric (stylized, not photorealistic), or a 2D board
    where seeing inside the parts teaches more. Chosen per concept, with the plan";
  - section 11, Phase 7, item 6: "Plan the visualization (3D or 2D)";
  - Final Product Principle: "interactive, guided visual experiences, in 3D isometric or on a 2D
    board".
- **ADR-0013** records the decision. It adds to ADR-0006 and ADR-0008, which stay valid for 3D.
- `docs/ARCHITECTURE.md` and `docs/adding-a-concept.md` describe the board.

## 10. Testing

- **Unit:** the two new beats, including jumping to any step; line routes and the visible area;
  looks and beats that a window doesn't have are refused.
- **Labels:** today's test that no label ever touches another also covers boards, in both languages.
- **Colours:** text inside the drawings has a contrast of at least 4.5:1 in every look and theme.
- **Browser, this lesson:** looks change when they should; the lens by itself, dragged, and with
  the keyboard; clicking a part and a travelling square; both languages; a phone; accessibility;
  no 3D code loaded; works without WebGL.
- **Browser, all lessons:** the **complete** browser suite once, because the shared play code
  moves. This takes much longer than the usual 7 minutes.
- The general test that opens every step looks for a 3D canvas today. It accepts a board, too.

## 11. Order of work

1. **Checkpoint A, the look:** the board in the real app, with the seven drawings, steps 4 and 7
   playing, in dark, light and at phone size, with draft texts. The learner judges the picture
   before the lesson is written.
2. **Checkpoint 1:** the script, with the test on this computer and the fact check, as usual.
3. **Checkpoint 2:** the finished lesson in both languages, with all tests.

Everything goes into one branch and one pull request, because a board without a lesson would be
unused code.

## 12. The lesson

The plan from 2026-12-28 stays: "A box of stamps", Mia's zoo with a website and an app, Kai's "Feed
the penguins" button, eight steps in three chapters, two scenarios. Component Libraries, Design
Tokens, Theming, Storybook, Component Versioning and Governance only get pointers.

- **Test on this computer:** a made-up mini library, with build tools that are already installed.
- **Search words:** "UI kit", "pattern library", "primitives", "foundations", "single source of
  truth".
- **Sources:** about five public pages (Design Tokens format, GOV.UK Design System, npm's
  `package.json` page, Semantic Versioning, React on passing props), only after asking.

## 13. Risks

| Risk                                                   | What limits it                                                                               |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| 3D lessons break when the play code moves              | The code moves unchanged, and the complete browser suite runs                                |
| The first drawings take long                           | Seven drawings for this lesson only, no general toolkit. Later lessons reuse what fits       |
| The app loses its one clear look                       | Same colours, fonts, labels, lines and controls. Checkpoint A is there to judge exactly this |
| Drawings are too small to read on the smallest desktop | Steps move closer to their parts. 12 px minimum, checked                                     |
| Too much on the board at once                          | Parts a step doesn't need fade back, or show their empty look                                |

## 14. Who decided what

- **The learner:** a 2D window for concepts that suit it, starting here; the workshop table with the
  lens; older lessons are decided later.
- **My calls, open to correction:** the rule in section 5; the lens only in step 4; moving and
  zooming, but no turning; blue to orange; drawing it as SVG; the 60 KB limit; Checkpoint A; one
  pull request.
