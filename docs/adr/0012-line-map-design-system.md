# ADR-0012: "Line map" design system

- **Status:** Accepted (UI/UX redesign, 2026-12-26). Supersedes
  [ADR-0007](./0007-drafting-plate-design-system.md). Amends
  [ADR-0010](./0010-glossy-toy-style-and-light-theme.md): the ground, tiles and wires of the 3D
  scene get new colours; part colours and flow colours keep theirs.

## Context

With 57 lessons built, the drafting-plate interface had become hard to use. The first six topics in
the navigation had no lessons, scenarios were hidden in a menu, and "Watch in the scene" was one
dense paragraph that did not follow the animation. Three clickable prototypes were compared; the
learner chose "Line map", with one idea from "Building kit": part names in the text carry the
part's colour.

## Decision

**One bold element:** a lesson is drawn as a railway line. Steps are stops, chapters are zones,
and every scenario is a branch that leaves the line at the step where it starts. The navigation
uses the same drawing: a topic is a line and its concepts are stations.

| Token              | Dark                  | Light                 | Role                                                  |
| ------------------ | --------------------- | --------------------- | ----------------------------------------------------- |
| `enamel*`          | `#0b4a37` and shades  | the same              | Navigation and concept sign (`.enamel` surface)       |
| `hull`             | `#13241e`             | `#ffffff`             | Panels                                                |
| `well`             | `#0b1713`             | `#e6eeea`             | Recessed controls: switches, search, chips            |
| `ink`              | `#10201b`             | `#eef4f0`             | The canvas                                            |
| `paper`/`graphite` | `#f1f7f3` / `#a3bcb0` | `#10291f` / `#4b665a` | Primary and secondary text                            |
| `key`/`on-key`     | `#f4faf6` / `#0b3527` | `#0b4a37` / `#ffffff` | The line: progress, play, the current choice          |
| `flow-*`           | see `globals.css`     | see `globals.css`     | **Meaning only.** Shades tuned for text on panels     |
| `badge-*`          | filled amber, red     | the same              | What a part says in the scene when something is wrong |

- `.enamel` redefines the tokens for everything inside it, so shared controls need no variants.
- Flow colours exist twice on purpose: `globals.css` has shades that are readable as text, and
  `engine/scene/palette.ts` has the scene's glows. The meanings are the same.
- **Typography:** National Park for everything, IBM Plex Mono for real protocol text only, Noto
  Sans Sinhala for Sinhala. Sizes: `label` 13, `caption` 14, `ui` 15, `reading` 16.5, `title` 26.
- **Navigation:** topics with lessons come first, under a short name (`shortTitle`; the full title
  is in the accessible name). Topics without lessons are folded under "Coming later". A topic
  counts what can be learned now; the total at the bottom still counts all concepts.
- **Lesson map** (`features/playback/line-map.tsx`): branches that start later sit nearer the line,
  so none cross. A scenario title always gets room for 180 px. If the stops would then be less than 34 px
  apart, or on a phone, the map becomes one line with the scenarios as buttons below it.
- **Canvas:** the sign and the tools float over it, the dock sits below it, and nothing else is
  drawn on top. The camera frames each part's own box, and a label near the edge moves inwards
  instead of being cut off.
- **Labels find their own place** (`engine/scene/label-layout.ts`). Every label has 14 possible
  spots around its part. Once per step, the scene measures the texts and picks the combination
  that keeps all labels apart, off other parts and out from under the sign and tools, for every
  badge the step will show. Among clear spots it avoids wires running through a name and names
  that stand closer to another part. A label therefore never jumps while a step plays or when a
  part is selected. The drawing without 3D uses the same code. The alternative, a fixed place per
  part, still left labels touching in 112 step views.
- **A phone held sideways** counts as a phone: the explanation opens as a sheet, the map takes its
  simple form, and the camera leaves less room at the top.
- **Explanation panel:** "Watch in the scene" comes first, as stops on a line that fills in as the
  animation plays. The text quotes the scene's badges, and the timeline knows when each badge
  appears, so lessons need no extra timing data (`features/inspector/moments.ts`). About 3% of
  the quotes match no badge; they stay plain text, and their moment lights up with the next one.
- **What next** (`what-next.tsx`) sits at the end of the last step and moves under the title once
  the animation is over, unless it holds the keyboard focus.
- **Part pictures** are drawn from the scene's own shapes by `engine/static`, loaded after the page.
- **Part names** in the text are buttons underlined in the part's colour (`kind-*` tokens: the
  scene's colour, or the nearest shade with 3:1 contrast). They are matched exactly, capitals included. Ignoring capitals would find 57%
  more in English (31% in Sinhala), but it would also mark ordinary words such as "shop", "ideas" and "reviews".

## Verification

`tokens.test.ts` checks every text and background pair in both themes (at least 4.5:1) and the
part-name underlines (at least 3:1), also on enamel.
`palette.test.ts` keeps part colours apart from each other and from the flow colours.
`label-fit.test.ts` places the labels of every step of every lesson in both languages at
1280 × 720 and fails if any of them touch each other, a control or the edge. Its text sizes are
estimates from a fit to all measured names and badges.

## Consequences

- A topic's `shortTitle` must fit on one line (at most 16 characters, checked by the schema).
- The scenario menu is gone: a lesson's branches must stay drawable, at most four so far.
- A new lesson that fails `label-fit.test.ts` needs a small change of its layout or a shorter badge.
- On tablets and phones there is less room: no label touches another on a tablet, but some rest on
  a neighbouring part, and on phones a few still touch in the most crowded lessons.
