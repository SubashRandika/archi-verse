# Load only each lesson's own drawings

- **Date:** 2027-01-02
- **Status:** Approved by the learner on 2027-01-02, and built the same day.
- **Decision record:** [ADR-0013](../../adr/0013-2d-board-second-visual-window.md)

**Why:** every board lesson loaded the drawings of all board lessons. Each new lesson added about
2 KB, and the board was at 55 of its 60 KB.

**Goal:** a board lesson loads the board and its own drawings, so the board stops growing.
**Not a goal:** any change that a learner can see, and the list of drawing names
(`BOARD_DRAWINGS`, about 1 KB), which stays in every page's first load.

## Approaches

| Approach                | Trade-off                                                      | Decision   |
| ----------------------- | -------------------------------------------------------------- | ---------- |
| **One file per lesson** | The drawings are nearly split this way. One more small request | **Chosen** |
| Raise the limit         | No work now, about 87 KB by the end of category 11             | Rejected   |
| One file per drawing    | Saves little more, and needs about seven requests per lesson   | Rejected   |

## Design

- Each `src/engine/board/*-drawings.tsx` exports one `DrawingSet`: size, drawing and X-ray by name.
- `drawings.tsx` maps each drawing to its file. TypeScript reports a drawing without one.
- Pieces that several lessons use are in `primitives.tsx`.
- `lib/load-once.ts` holds the caching that module structures already had, now for both.
- `check:bundles` measures the board plus the drawings of the largest lesson.
