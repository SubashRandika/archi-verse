# Module script: Design System Architecture, "A box of stamps"

- **Status:** approved (2026-12-28) at Checkpoint 1, with all ten review items, Phase 7. Built in English and Sinhala. First lesson of category 11, and first lesson on a 2D board ([ADR-0013](../adr/0013-2d-board-second-visual-window.md)).
- **Plan and look approved** 2026-12-28:
  - the visual window is the 2D board "the workshop table and the lens";
  - the story is a box of stamps that everybody shares. The example is Mia's zoo, with a website and an app;
  - eight steps in three chapters, and two scenarios: "A button with 20 switches" (from step 4) and "Two boxes at once" (from step 6);
  - seven parts and six wires, and a few more wires that only show up in the step that needs them;
  - one-line pointers, not lessons, for the other concepts of this category;
  - a tryout on this computer only, with a made-up library and a small package registry.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **Node 22, npm 10.9, Vite and Chromium**: `.playwright-mcp/ds-tryout/`. Two complete runs gave the same results.
- **Sources on this computer:** _(npm)_ is npm's own documentation, which comes with npm: "package.json", "package-lock.json", "npm publish", "npm update", "npm ci" and "npm deprecate". _(semver)_ is the README of the `semver` package that npm uses.
- **Fact check done** (2026-12-28), against five public pages:
  - _(DTCG)_: [Design Tokens Format Module 2025.10](https://www.designtokens.org/tr/2025.10/format/), by the Design Tokens Community Group;
  - _(GOV.UK)_: the design system of the British government, [Button](https://design-system.service.gov.uk/components/button/) and [Contribution criteria](https://design-system.service.gov.uk/community/contribution-criteria/);
  - _(React)_: [Passing Props to a Component](https://react.dev/learn/passing-props-to-a-component) and [Rules of Hooks](https://react.dev/warnings/invalid-hook-call-warning).
- _(general)_ marks well-known practice without a saved source. _(worked out)_ marks plain arithmetic.

---

## Changes from the plan

- **None in the steps, scenarios or parts.**
- **Corrected after reading the pages:**
  - two copies of React on a page aren't always a problem. It only breaks if a part uses another copy than the `react-dom` that draws it;
  - "a second team needs it" isn't enough to go into the box. It also mustn't be in there already, and it has to be tested with real people.
- **Added from the pages:**
  - names can point to other names, and there's a common file format for tokens;
  - a token can be marked as "going away", with a hint about what to use instead;
  - the main look is for the most important button on a page;
  - a real example: GOV.UK's buttons got new brand colours in version 6.0.0.
- **New looks drawn** for the full lesson, because Checkpoint A only had two steps: the clock (tray, book, page and phone), the tray with 20 switches, a button with three looks and with a fish in it (tray, book, page and phone), the label's page in the book, the parcels 1.2.0 and 2.0.0, square corners for version 2, a page without a label, and a page with two versions on it.
- **The ink pots say "brand", "on-brand" and "danger",** like the labels and the text. At Checkpoint A, they said `color.brand`, `color.text` and `color.danger`. The lens still shows `color.brand`, the name in the code.

---

## Learning objectives

After this module, the learner can:

1. Say what a design system is, and why it's more than a box of parts.
2. Explain what goes wrong if every team builds its own button.
3. Give colours a name, and explain why parts ask for the name.
4. See the layers of a page: tokens, small parts, big parts, page.
5. Say what belongs on a sample page.
6. Explain how a part gets into an app, and what `^1.0.0` lets in.
7. Follow one change from the design to every app, and say why it doesn't arrive everywhere at once.
8. Decide what belongs in the box, and what doesn't.

## The running example

| Thing        | Value (illustrative)                                                                       |
| ------------ | ------------------------------------------------------------------------------------------ |
| The zoo      | Mia designs for it. Kai builds the website, and the app's team builds the app              |
| The puzzle   | Both have a "Feed" button and a "Map" button. How do they all stay the same?               |
| The colours  | Blue `#2563eb` with white text. Later, orange `#ff8f45` with dark text `#13241e`           |
| The versions | 1.0.0 is blue, 1.1.0 is orange, 1.2.0 has the clock. 2.0.0 only comes up in a scenario     |
| In the story | You and your friends have one box of stamps. With the same stamps, all pictures look alike |

## The scene

A 2D board, 980 × 600. The learner can move the lens over it, and see which parts a page is made of.

| Part              | Drawing | Looks                                                             | Role                                   |
| ----------------- | ------- | ----------------------------------------------------------------- | -------------------------------------- |
| Mia's designs     | sketch  | blue, orange                                                      | Shows how the zoo should look          |
| Design tokens     | inks    | blue, orange, empty                                               | Pots of ink with names on them         |
| Component library | kit     | blue, orange, empty, clock, 20 switches, three looks, version 2   | The box of stamps                      |
| Sample book       | book    | blue, orange, empty, label, clock, three looks                    | Shows every part, and when to use it   |
| Package registry  | parcel  | 1.0.0, 1.1.0, 1.2.0, 2.0.0, empty                                 | The shelf with the parcels             |
| Zoo website       | page    | blue, orange, own, no label, clock, three looks, mixed, version 2 | Kai's website, built with the parts    |
| Zoo app           | phone   | blue, orange, own, clock, three looks                             | The app, by a team with its own timing |

**Wires:** Mia's designs → Design tokens → Component library; Component library → Sample book and Package registry; Package registry → Zoo website and Zoo app.

**Wires that only show up when they're needed:** Mia's designs → Zoo website and Zoo app (step 1); Zoo website → Sample book (step 5); Zoo website → Component library (step 8). They go around the other parts, so that they don't cross a drawing.

---

## Chapter 1: Everybody makes their own

### Step 1. Four different buttons

**Scene:** Mia has drawn a button for the zoo (at Mia's designs: “one blue button”). There's no box yet, so everybody builds it from the picture. Kai's looks a bit different (at the Zoo website: “square and green”), and the app's team likes another colour (at the Zoo app: “purple, for us”). There's a Feed button and a Map button on each, so that's four, and none of them is Mia's (amber, at Mia's designs: “that’s not my button!”). Then a visitor says that the buttons are too small for fingers. Now somebody has to repair every single one (amber, at Mia's designs: “4 buttons, 4 repairs”).

#### Beginner

> You and your friends want to draw the same star on all your birthday cards. Everybody draws one. Yours has five points, Tom's has six, and Lena's looks like a potato! They're all nice. But nobody can tell that they belong to the same party.

> **Like in real life:** everybody at home draws a sign for the bathroom door. Now there are four signs, and Grandma can't find the bathroom.

#### Advanced

> - **Copies drift apart.** Two teams read the same picture, and build two buttons. Nobody does that on purpose _(general)_.
> - **The colour is the small problem.** A button also needs a state for the mouse, the keyboard, "switched off" and "please wait". Each team forgets something else _(general)_. See Accessibility.
> - **Each repair has to be made many times.** Four buttons in two apps need four repairs, four tests and two releases _(worked out)_. And somebody has to find them all first.
> - **Visitors notice.** If the same thing looks different everywhere, they have to learn it again each time _(general)_.
> - **Count before you build.** Collect all the buttons there are, and put them next to each other. That's called an interface inventory, and it's often the best argument for a design system _(general)_.
> - **One small app doesn't need one.** A folder with shared parts is enough. A design system pays off when several teams or apps need the same things _(general)_.

> **Example:**
>
> ```text
> const buttons = [
>   { at: "website", colour: "green" },
>   { at: "website", colour: "brown" },
>   { at: "app", colour: "purple" },
>   { at: "app", colour: "grey" },
> ];
> const colours = new Set(
>   buttons.map((b) => b.colour));
>
> colours.size; // 4, and none is blue
> ```

**Terms:** Interface inventory · Component

### Step 2. One box for everybody

**Scene:** From now on, the button is built once, and it's built well (at the Component library: “one button for all”). It goes on the shelf as a parcel (at the Package registry: “version 1.0.0”). Kai collects it for the website (at the Zoo website: “I’ll take it!”), and the app's team does the same (at the Zoo app: “me, too!”). Now they all look like the one in the picture (at Mia's designs: “that’s my button ✓”). And if something has to be repaired, it's only in one place (at the Component library: “4 buttons, 1 repair ✓”).

#### Beginner

> Then Lena has an idea: a box of stamps! There's a star in it, a heart and a line. Now you press the star on your card, plop! Tom presses it on his, plop! And all the stars look the same. If the star has a scratch, you only repair one stamp.

> **Like in real life:** at the bakery, all the gingerbread hearts are the same size, because there's one cutter for them.

#### Advanced

> - **A design system is more than a library.** It's the decisions (tokens), the parts (components), the explanations (samples and rules), and the people who look after it _(general)_.
> - **A component library is the part made of code.** Without the rules, everybody uses it differently _(general)_. See Component Libraries.
> - **The team is a supplier now.** The apps are its customers. It needs a roadmap, support and releases _(general)_. See Design System Governance.
> - **One repair, but not one release.** The library is repaired once, but each app still has to collect the new version. Step 7 shows that _(general)_.
> - **The other side of it:** a mistake is now in every app as well. So the parts in the box need better tests than the ones in an app _(general)_. See Visual Regression Testing.
> - **You don't have to start from zero.** There are libraries with the behaviour but no look, and you add your own. shadcn/ui, which this website uses, copies the parts into your own code instead _(general)_. See Headless Components.

> **Example:**
>
> ```text
> const makeButton = (height) =>
>   ({ height, usedIn: 4 });
>
> let button = makeButton(32);
> // too small for a finger
> button = makeButton(44);
>
> button.height; // 44, in all 4 places
> ```

**Terms:** Design system · Component library

---

## Chapter 2: What's in the box

### Step 3. Colours with names

**Scene:** Inside the box, the blue is written into every single part (amber, at the Component library: “#2563eb in 3 places”). So it gets a pot of its own, with a name on it (at the Design tokens: “I’ll call it brand”). The text on it gets one, too (at the Design tokens: “text on it: on-brand”). From now on, no part knows a number any more (at the Component library: “button asks for brand ✓”). Mia uses the same names in the design tool (at Mia's designs: “same names here ✓”).

#### Beginner

> For the stamps, you need ink. "The one that's a bit like the sky, but darker!" Hm, which one's that? So you stick names on the pots: "party colour", "writing colour". Now everybody dips the star into "party colour". Nobody has to guess.

> **Like in real life:** on the tap, there's a red dot for hot. Nobody has to know how many degrees that is.

#### Advanced

> - **A design token is a value with a name** that people can read: `color.brand` instead of `#2563eb` (DTCG). It stands for a design decision. Sizes, fonts and shadows can be tokens, too (DTCG). See Design Tokens.
> - **Name what it's for, not what it looks like.** `color.brand` can turn orange. `color.blue` can't, or it'd be a lie _(general)_.
> - **Two layers are often enough:** raw values (`blue-600`), and names with a purpose that point to them (`brand`). A token that points to another one is called an alias (DTCG). Parts only use the second kind _(general)_.
> - **Colours come in pairs.** Whoever changes the background has to think of the text. So `on-brand` belongs to `brand` _(general)_.
> - **In the browser, they're often CSS variables.** Changing one value recoloured all 200 parts on a page, without touching a single one _(tried out)_. See CSS Variables.
> - **One source for all of them.** The tokens are kept in a JSON file, and a translation tool turns them into code for each platform (DTCG). There's a common format for that file. It comes from a community group, and it isn't a W3C standard (DTCG).
> - **It's also how you get a dark theme:** the same names, and other values _(general)_. See Theming.

> **Example:**
>
> ```text
> :root {
>   --color-brand: #2563eb;
>   --color-on-brand: #ffffff;
> }
>
> .button {
>   background: var(--color-brand);
>   color: var(--color-on-brand);
> }
> ```

**Terms:** Design token · CSS variable

### Step 4. Small parts make big parts

**Scene:** The page of the zoo looks finished, as if somebody had painted it in one go (at the Zoo website: “looks like one page”). But the lens shows what's behind it. There's a card (at the Zoo website: “one card”), and in it, there's a label (at the Zoo website: “with a label”) and something to press (at the Zoo website: “and two buttons”). They all come from the box (at the Component library: “they all live here”). When the step has ended, the learner can take the lens and look around.

#### Beginner

> With the star and the line, you can make a shooting star. With three hearts, you can make a flower! You don't need a new stamp for that. You just put small ones together. Take the magnifying glass, and look closely: which stamps are hiding in the big picture?

> **Like in real life:** a burger is a bun, a slice of cheese and some salad. If the bakery makes new buns, every burger gets one.

#### Advanced

> - **There are layers:** tokens, then small parts (button, label), then big ones (card), then the page. Each layer only uses the ones below it _(general)_.
> - **The card doesn't draw a button of its own.** It uses the one from the library, twice. So a repair of the button repairs the card as well _(general)_. That's called composition.
> - **Small parts know nothing about the zoo.** A button knows "main" or "quiet", but not "penguins". Then it fits everywhere _(general)_.
> - **What belongs to the zoo stays in the app.** The card with the feeding times uses the library's card, and lives on the website _(general)_.
> - **A part keeps its distance.** It doesn't set its own outer margin. Whoever puts it somewhere decides about the space around it _(general)_.
> - **Some call the layers atoms, molecules and organisms** (Atomic Design). The names don't matter, but the direction does _(general)_.

> **Example:**
>
> ```text
> const button = (text) => `[${text}]`;
> const label = (text) => `(${text})`;
>
> // made of smaller parts
> const card = (name) =>
>   [name, label("new"),
>     button("Feed"), button("Map")]
>     .join(" ");
>
> card("Penguins");
> // "Penguins (new) [Feed] [Map]"
> ```

**Terms:** Component · Composition

### Step 5. The sample book

**Scene:** Kai needs a sign for the new animals, and nearly builds it (amber, at the Zoo website: “is there a label yet?”). But there's a book that shows everything in the box. Kai looks it up (at the Sample book: “page 2: the label”). It also says what it's for (at the Sample book: “use it for what’s new”). And it's never out of date, because there are no photos in it, only the real parts (at the Component library: “same parts as the apps ✓”). So nothing has to be built (at the Zoo website: “found it ✓”).

#### Beginner

> There are so many stamps in the box now! Is there a moon? You'd have to take them all out. But there's a little book on top. Every stamp has been pressed into it once, and next to it, there's a note: "The star is for birthdays." You find the moon on page two.

> **Like in real life:** the ice cream shop has a picture of every sundae. You point at one, and you know what you'll get.

#### Advanced

> - **If nobody finds a part, it gets built again.** So the documentation is a part of the system, and not an extra _(general)_.
> - **What belongs on a page:** the live part, all its looks, when to use it, how it works, and the code to copy. GOV.UK's page about the button also has the research behind it, and a list of changes (GOV.UK).
> - **"When not to" is very useful as well.** For example: a warning button is only for things that can't easily be undone, such as deleting an account (GOV.UK).
> - **It's built from the same code.** A picture gets old, but a live part can't _(general)_. Tools such as Storybook do that. See Storybook.
> - **Each example can be a test as well.** A computer opens it, takes a picture, and compares it with the last one _(general)_. See Visual Regression Testing.
> - **Let the build check it.** If a part has no page, the build says so. Then the book is always complete _(general)_.

> **Example:**
>
> ```text
> const parts = [
>   "button", "label", "card"];
> const pages = {
>   button: "it does something",
>   label: "for what's new",
> };
>
> // which one has no page yet?
> parts.filter((p) => !(p in pages));
> // ["card"]
> ```

**Terms:** Sample page · Component

---

## Chapter 3: Out to the apps

### Step 6. How it gets into an app

**Scene:** The box gets packed, with a number on it (at the Component library: “packed up: 1.0.0”), and goes on the shelf. What's in this parcel stays the same for ever (at the Package registry: “1.0.0 never changes”). Kai says which ones would be fine (at the Zoo website: “^1.0.0, please”), and writes down which one it was (at the Zoo website: “noted down: 1.0.0 ✓”). The app's team collects the same parcel, and only unpacks what it needs (at the Zoo app: “only button and label ✓”).

#### Beginner

> Your friend in the next town wants the stamps, too. So you pack them into a parcel, and write a big 1 on it. If you make a new star later, it goes into a parcel with another number. Then everybody knows exactly what's inside, without opening it!

> **Like in real life:** on the yoghurt, it says what's in it. If they change it, they have to print a new lid.

#### Advanced

> - **The library is a package** with a name and a version. Both together are meant to be unique (npm).
> - **A version can only be used once.** Even if it's deleted, the same number can't be published again (npm). So a repair is always a new version.
> - **`^1.0.0` means "1.0.0 or newer, but not 2.0.0"** (semver). When 1.1.0 and 2.0.0 were out, `npm update` took 1.1.0 _(tried out)_.
> - **The lock file writes down the exact versions,** so that everybody installs the same (npm). When 1.1.0 came out, `npm ci` still installed 1.0.0 _(tried out)_.
> - **The library doesn't bring its own React.** It says which one fits, as a `peerDependency`, and uses the app's (npm). With a React of its own, it crashed as soon as a button used state _(tried out)_. React's documentation names that as a common mistake (React).
> - **Only take what you use.** With 3 of 40 parts, the page got 2.4 kB from the library, and with all 40, it was 45.2 _(tried out)_. For that, the package has to allow it. See Tree Shaking.
> - **In one repository, it works without a registry.** Then every app always has the newest version, and the library's team has to repair all the apps along with it _(general)_. See Monorepos.

> **Example:**
>
> ```text
> // ^1.0.0, as a simple check
> const fits = (version) =>
>   version.split(".")[0] === "1";
>
> ["1.0.0", "1.1.0", "2.0.0"]
>   .filter(fits);
> // ["1.0.0", "1.1.0"]
> ```

**Terms:** Package · Package registry · Version range · Lock file · Peer dependency

### Step 7. One change, every app

**Scene:** Mia would like a new colour for the zoo (at Mia's designs: “orange, please!”). Only one pot has to be filled again (at the Design tokens: “brand is orange now”), and the whole box follows (at the Component library: “every part has it ✓”). It goes on the shelf as a new parcel (at the Package registry: “new version: 1.1.0”). Kai collects it straight away (at the Zoo website: “updated ✓”). The app's team is busy (amber, at the Zoo app: “still on 1.0.0”). For a while, the zoo has two colours. Then the app's ready as well (at the Zoo app: “updated, too ✓”).

#### Beginner

> The party colour's going to be orange! So you pour orange ink into the pot. From now on, all the stamps print in orange. But look at the fridge: the cards you made yesterday are still blue! They only turn orange when somebody stamps them again.

> **Like in real life:** your team gets new shirts. Everybody has to pick theirs up, so on Saturday, one or two still play in the old ones.

#### Advanced

> - **The value changes, and the parts don't.** `color.brand` gets another value, and no component is touched _(general)_.
> - **The text has to change along with it.** White on the blue has a contrast of 5.2 to 1. White on the orange would only have 2.3 to 1, and dark text has 7.1 to 1 _(worked out)_. It needs at least 4.5 to 1, for level AA of WCAG (GOV.UK).
> - **It doesn't arrive by itself.** After the website's update, its button was orange, and the app's was still blue _(tried out)_.
> - **So plan for a mix.** For a while, there are always two versions out there. Announce a big change, and agree on a day _(general)_.
> - **Let a robot ask.** Tools such as Renovate or Dependabot open a pull request in each app when there's a new version _(general)_.
> - **There's a faster way:** the apps load the tokens as a CSS file from one address. Then a new colour is everywhere at once. But a mistake is, too, and nobody has tested it with their app _(general)_.
> - **Which number?** A new look can be 1.1.0, if nobody has to change their code. Others do it in a big version: GOV.UK's buttons got the new brand colours in 6.0.0 (GOV.UK). Write down your rule _(general)_. See Component Versioning.

> **Example:**
>
> ```text
> const ink = {
>   brand: "blue", onBrand: "white" };
> const button = () =>
>   `${ink.onBrand}, ${ink.brand}`;
>
> button(); // "white, blue"
> ink.brand = "orange";
> ink.onBrand = "black";
> button(); // "black, orange"
> ```

**Terms:** Design token · Contrast · Package

### Step 8. Something's missing

**Scene:** The website should show when the penguins are fed. Kai looks into the box (amber, at the Zoo website: “no clock in the box!”). Waiting would take too long, so Kai builds one, with the names from the pots (at the Zoo website: “made with our tokens ✓”). Soon, somebody else asks for it (amber, at the Zoo app: “we need one, too!”). So Kai's clock is checked, and put into the box (at the Component library: “checked, and in ✓”). It gets a page in the book (at the Sample book: “page 4: the clock”) and a place in the next parcel (at the Package registry: “new version: 1.2.0”). Now the app has it as well (at the Zoo app: “got the clock ✓”).

#### Beginner

> You'd like to stamp a clock, but there isn't one in the box. So you make one yourself, and dip it into the party colour. It fits! Then Tom says, "Oh, I want that one, too!" So you put your clock into the box, for everybody. But first, you check that it doesn't smudge.

> **Like in real life:** Dad makes up a new soup. Everybody wants it again, so it goes into the family cookbook. The one with the bananas doesn't.

#### Advanced

> - **A gap in the box mustn't stop anybody.** A team builds it in its own app first, with the tokens. Then it already fits _(general)_.
> - **Not everything belongs in the box.** GOV.UK asks two questions: is it useful for many teams, and is it unique? If something like it is there already, the new one has to be better (GOV.UK).
> - **"In" means more than copying it.** It has to be tested with real people, including people with disabilities, and in different browsers. It has to use the parts that are there, and fit more than one app (GOV.UK). And somebody has to look after it _(general)_.
> - **Two ways to run it:** one team builds everything, or all the teams contribute, and a small one checks. Many mix the two _(general)_. See Design System Governance.
> - **A new part is a small step:** 1.2.0, because nothing that's there changes. Apps with `^1.0.0` can take it (semver).
> - **Look at how it's used.** If many teams build their own version of a part, or change its looks from outside, something's missing in the box _(general)_.

> **Example:**
>
> ```text
> const neededBy = {
>   clock: ["website", "app"],
>   penguinQuiz: ["website"],
> };
>
> Object.keys(neededBy)
>   .filter((p) =>
>     neededBy[p].length > 1);
> // ["clock"]
> ```

**Terms:** Contribution · Sample page

---

## Scenarios

### A button with 20 switches (branches from step 4)

This scenario has two steps.

1. **One more switch.**
   - _Scene:_ everybody loves the button, and everybody wants something extra (at the Zoo app: “with a fish, please”; at the Zoo website: “and one without text”). For each wish, the button gets another switch (amber, at the Component library: “20 switches now”). Nobody knows any more which ones go together (amber, at the Sample book: “which ones work?”). And nobody can test them all (red, at the Component library: “1,048,576 buttons ✗”).
   - _Beginner:_ Tom wants a star with a face. Lena wants one with a hat. So you build a stamp with little levers: face, hat, beard, glasses... Now it's as big as a toaster! And when you pull "hat" and "crown" at the same time, it gets stuck.
   - _Advanced:_ **Each switch doubles the number of buttons.** 20 on-off switches make 2 to the power of 20, and that's 1,048,576 _(worked out)_. **Many of them make no sense:** `isMain` and `isDanger` at the same time, for example. Which one wins _(general)_? **It starts harmlessly.** Each wish on its own is small, and saying no is unpleasant _(general)_. **It costs everybody something:** all the apps load the code for all the wishes _(general)_. **How to tell:** switches such as `showIconLeft`, `isInMapHeader` or `noMarginOnPhone`. The button knows too much about where it is _(general)_.
   - _Example:_

     ```text
     const buttons = (switches) =>
       2 ** switches;

     buttons(3); // 8
     buttons(10); // 1024
     buttons(20); // 1048576
     ```

   - _Everyday example:_ a pocket knife with 80 tools. It can do everything, but it doesn't fit into any pocket.
   - _Terms:_ Prop · Component

2. **Small parts instead.**
   - _Scene:_ the button gets smaller again. There's only one choice left, with a name for each look (at the Component library: “3 looks, no more”). What's inside is up to the one who uses it (at the Component library: “put in what you like ✓”). Kai puts in a picture and a word (at the Zoo website: “a fish and Feed ✓”), and the app's team only a word (at the Zoo app: “just Map, quiet look ✓”). All of it fits on one page of the book (at the Sample book: “3 looks on one page ✓”).
   - _Beginner:_ You take all the levers off again. The star's just a star! And if Tom wants a face, he takes the face stamp, and presses it on top. If Lena wants a hat, she takes the hat stamp. Small stamps, and a thousand pictures.
   - _Advanced:_ **One choice instead of many switches.** `look="quiet"` can only have one value. Three looks are three buttons, and not eight _(worked out)_. GOV.UK's button also has a few looks with names: default, secondary and warning. The default one is for the most important button, so there shouldn't be several of them on a page (GOV.UK). **What's inside comes from outside.** In React, that's called `children`. It's like a hole that the app can fill with anything (React). **Bigger parts are offered in pieces,** such as `Card`, `Card.Title` and `Card.Actions` _(general)_. See Compound Components. **For special cases, one layer deeper:** a team takes the parts below, and puts them together in its own app _(general)_. **Say no, and offer a way.** "That doesn't go into the button, but here's how you can build it" _(general)_. See Composition vs Inheritance.
   - _Example:_

     ```text
     const button = (look, ...inside) =>
       `${look}: ${inside.join(" ")}`;

     button("main", "(fish)", "Feed");
     // "main: (fish) Feed"
     button("quiet", "Map");
     // "quiet: Map"
     ```

   - _Everyday example:_ a sandwich bar. There are three kinds of bread, and you choose what goes in.
   - _Terms:_ Composition · Prop

### Two boxes at once (branches from step 6)

This scenario has two steps.

1. **Two versions on one page.**
   - _Scene:_ there's a big new version with other corners (at the Package registry: “new version: 2.0.0”). Kai takes it for the website (at the Zoo website: “2.0.0 for the page”). But the zoo map on the page comes from another team, and it still needs the old one (amber, at the Zoo website: “the map still needs 1.x”). So now, both are on the same page. It's twice as heavy, and the buttons don't match (red, at the Zoo website: “two boxes, two looks ✗”). The app hasn't changed anything (at the Zoo app: “I’m staying on 1.0.0”).
   - _Beginner:_ Now there's a new box, with pointed stars. You take that one. But Tom brings his round stars from the old box, and you both stamp the same poster. One star's pointed, and one's round. And you had to carry two boxes!
   - _Advanced:_ **How does that happen?** The page wants `^2.0.0`, and the map wants `^1.0.0`. No version fits both, so npm installed two copies _(tried out)_. **It's heavier:** 90.6 kB from the library instead of 47.1 _(tried out)_. **The styles get in each other's way.** Both versions had a class called `zoo-button`, and the one that was loaded last won. So the new button got the old round corners _(tried out)_. **Two copies of React can be worse.** If the part uses another copy than the `react-dom` that draws it, hooks don't work (React), and the button didn't show up at all _(tried out)_. If each has its own `react-dom`, it works (React), but the page is heavier. **It often happens in micro-frontends,** because each team brings its own parts _(general)_. See Shared Dependencies.
   - _Example:_

     ```text
     const loaded = [
       { from: "2.0.0", corner: 4 },
       { from: "1.0.0", corner: 18 },
     ];

     // same class name: the last one wins
     loaded.at(-1).corner; // 18, the old
     ```

   - _Everyday example:_ two people lay the table, each with their own plates. There's hardly any room for the food.
   - _Terms:_ Breaking change · Version range

2. **Back to one box.**
   - _Scene:_ the library's team makes it easy to move. The old version still works, but it says that it's going away (at the Component library: “1.x: please move on”). And there's a guide (at the Component library: “here’s how to change ✓”). The map's team follows it, and brings a new map (at the Zoo website: “new map, wants 2.x ✓”). Now one box is enough again (at the Zoo website: “one box again ✓”). The app has a bit more time (at the Zoo app: “our turn next week”).
   - _Beginner:_ You don't throw the old box away, or Tom would cry. You put a note on it: "Only until the holidays!" And you show Tom how the new stars work. Then he puts his old ones away all by himself.
   - _Advanced:_ **First warn, then remove.** `npm deprecate` shows a message to everybody who installs the old version (npm). It still works. **Say what to do instead,** in the warning itself, and offer a script that changes the code (a codemod) _(general)_. **Tokens can say it, too:** `$deprecated` marks one that's going away, with a hint about what to use instead (DTCG). **Find the copies:** `npm ls zoo-ui` shows who brought which version _(tried out)_. **Parts for other teams should say it as a `peerDependency`.** Then npm doesn't install a second copy, but stops with `ERESOLVE` _(tried out)_. You see the problem before your visitors do. **After the map's update,** there was one copy, and all the corners were the same _(tried out)_. **Make big versions rare.** Collect the changes that break something, and give everybody time _(general)_. See Backward Compatibility.
   - _Example:_

     ```text
     const wants = {
       page: "2", map: "1" };
     const boxes = () =>
       new Set(Object.values(wants)).size;

     boxes(); // 2
     wants.map = "2";
     boxes(); // 1
     ```

   - _Everyday example:_ the old bridge stays open until the new one's finished. Then there's a sign, and after that, it's taken down.
   - _Terms:_ Deprecation · Breaking change · Peer dependency

---

## Components

### Mia's designs (sketch)

- **Purpose:**
  - _Beginner:_ the picture that shows how the cards for the party should look.
  - _Advanced:_ the agreed look, before anybody writes code. It uses the same names as the tokens, so that design and code talk about the same thing.
- **Technologies:** design tools such as Figma or Penpot.

### Design tokens (inks)

- **Purpose:**
  - _Beginner:_ pots of ink with names on them. "brand" is the party colour.
  - _Advanced:_ decisions with a name, kept in one place: colours, spacing, font sizes and corners. If a value changes, all the parts that use the name follow.
- **Technologies:** JSON; CSS variables; Style Dictionary.

### Component library (kit)

- **Purpose:**
  - _Beginner:_ the box of stamps, with a button, a label, and a card made of both.
  - _Advanced:_ tested parts that take their values from the tokens. Small ones are put together to make bigger ones. They know nothing about penguins, so they fit everywhere.
- **Technologies:** React; Web Components; TypeScript.

### Sample book (book)

- **Purpose:**
  - _Beginner:_ a little book where every stamp has been pressed once, with a note about what it's for.
  - _Advanced:_ shows the real parts with their looks and states, and says when to use them and when not to. It's built from the same code as the apps.
- **Technologies:** Storybook; a website of your own.

### Package registry (parcel)

- **Purpose:**
  - _Beginner:_ the shelf with the parcels. Each one has a number.
  - _Advanced:_ keeps every published version. A version never changes, and each app collects the one that suits it.
- **Technologies:** npm; GitHub Packages; Verdaccio.

### Zoo website (page)

- **Purpose:**
  - _Beginner:_ your picture, made with the stamps from the box.
  - _Advanced:_ Kai's website. It uses one version of the library, and adds what only the zoo needs. Through the lens, you can see which parts it's made of.
- **Technologies:** React; Next.js; Vite.

### Zoo app (phone)

- **Purpose:**
  - _Beginner:_ your friend's picture, made with the same stamps.
  - _Advanced:_ the zoo on the phone, built by another team. It updates when it has time, so it may look a bit older than the website for a while. Here, it's a web app, so it can use the same parts. A native app could only share the tokens.
- **Technologies:** React; a web app that can be installed.

## Glossary (all terms used above)

Design system · Component · Component library · Interface inventory · Design token · CSS variable · Contrast · Composition · Prop · Sample page · Contribution · Package · Package registry · Version range · Lock file · Peer dependency · Breaking change · Deprecation

## Measured (Node 22, npm 10.9, Vite, Chromium, 2026-12-28)

| What                                                                    | What happened, both times                                        |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `^1.0.0` when only 1.0.0 is out                                         | 1.0.0, in both apps                                              |
| 1.1.0 comes out: `npm ci`, and `npm install` again                      | still 1.0.0                                                      |
| `npm update` on the website only                                        | website 1.1.0, app 1.0.0                                         |
| The button's colour after that                                          | orange on the website, blue in the app                           |
| 2.0.0 comes out: `npm update`                                           | still 1.1.0                                                      |
| What the library adds to the page: 3 of 40 parts, and all 40            | 2.4 and 45.2 kB (compressed: 1.7 and 21.9)                       |
| Page wants `^2.0.0`, map wants `^1.0.0`                                 | two copies: 2.0.0 and 1.1.0                                      |
| What the library adds: two versions, and one                            | 90.6 and 47.1 kB (compressed: 43.0 and 22.0)                     |
| Two versions with the same class name: corners of the page's new button | 18 px, from the old version, instead of 4                        |
| The same after the map's update                                         | one copy, and 4 px everywhere                                    |
| The map asks for the library as a peer dependency                       | npm stops with `ERESOLVE`                                        |
| A library with its own copy of React                                    | "Cannot read properties of null (reading 'useState')", no button |
| One CSS variable changed, on a page with 200 parts                      | 200 of 200 have the new colour                                   |

**How it was measured:** `zoo-ui` is a made-up library with 40 parts and one CSS file. A small registry on this computer offered it, together with the React from this project, and nothing was sent to the internet. The sizes are JavaScript only, without React. 39 of the 40 parts are mostly made-up text, so only the relation between the sizes means something, and not the kilobytes themselves. In the two-version test, the old version was 1.1.0, because `^1.0.0` takes the newest one that fits. The scene shows 1.0.0, because 1.1.0 isn't out yet in step 6. The second React was copied in by hand.

## Review

1. **Sources.** All five pages have been read, and npm's own documentation as well. Two things were corrected, and four were added. They're listed under "Changes from the plan". What's still marked _(general)_ isn't on the pages: mainly how teams work together, the layers, and robots that ask for updates. _Recommended._ Alternative: more pages, for one more approval.

2. **Two layers of tokens,** raw values and names with a purpose, in one bullet. The third layer (one for each component) is left for the lesson Design Tokens. _Recommended._

3. **"Stamp" and "ink" for beginners, "component" and "token" in the Advanced text.** The scene only uses the real names. _Recommended._

4. **Kai builds the clock first, and it goes into the box afterwards** (step 8). _Recommended._ Alternative: the library's team builds it, and Kai waits. That's also common, but it shows less.

5. **A new colour is version 1.1.0.** The text says that some teams would make it 2.0.0. _Recommended._

6. **The app is a web app,** so it can use the same parts. The text about the part says that a native app could only share the tokens. _Recommended._

7. **Two main buttons on one page.** GOV.UK advises against that, and the zoo has two of them, Feed and Map. That way, the new colour is easy to see. The first scenario mentions the rule, and shows a quiet Map button in its text. _Recommended._ Alternative: draw the Map button in the quiet look everywhere.

8. **New drawings:** a clock, a button with 20 switches, two more parcels, and a page with two versions. A few wires in steps 1, 5 and 8 only show up when they're needed, so the normal picture stays calm. No change to the board itself. _Recommended._

9. **Boundaries:** Component Libraries, Design Tokens, Theming, CSS Variables, Storybook, Visual Regression Testing, Component Versioning, Backward Compatibility and Design System Governance get one-line pointers. More words to search for: "UI kit", "pattern library", "foundations", "primitives" and "single source of truth". _Recommended._

10. **Not covered** (one line at most, or not at all): how to set up Storybook, Figma or a build for tokens, Atomic Design in detail, and what a design system costs. _Recommended._
