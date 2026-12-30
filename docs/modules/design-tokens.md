# Module script: Design Tokens, "The list on the wall"

- **Status:** approved at Checkpoint 1 on 2026-12-30, with all ten review items. Built in English and Sinhala, Phase 7.
- **Plan approved** 2026-12-30, with all eight decisions:
  - a 2D board ([ADR-0013](../adr/0013-2d-board-second-visual-window.md)): one token file, pulled apart into its three layers. The lens shows names instead of colours;
  - the story is the ink pots from [Design System Architecture](design-system-architecture.md), with a list on the wall and a note on each thing;
  - eight steps in three chapters, and two scenarios: "A note for everything" (from step 3) and "Going round in circles" (from step 6);
  - seven parts;
  - the third layer gets an "it depends";
  - the app is a native one this time, because it can share the tokens, but not the web components;
  - the community format 2025.10, in short extracts;
  - a tryout with a small translator of our own, and no new package;
  - one-line pointers, not lessons, for the neighbouring concepts. No dark theme in the scene.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **Node 22, Chromium and TypeScript 5**: `.playwright-mcp/tok-tryout/`. Two complete runs gave the same results. _(this app)_ is the code of this website.
- **Fact check done** (2026-12-30), against five public pages:
  - _(DTCG)_: the Design Tokens Community Group's [Format Module 2025.10](https://www.designtokens.org/tr/2025.10/format/) and [Color Module 2025.10](https://www.designtokens.org/tr/2025.10/color/);
  - _(Primer)_: GitHub's design system, [Token names](https://primer.style/product/primitives/token-names/);
  - _(Style Dictionary)_: [Design Tokens](https://styledictionary.com/info/tokens/);
  - _(MDN)_: [Using CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties).
- _(general)_ marks well-known practice without a saved source. _(worked out)_ marks plain arithmetic.

---

## Changes from the plan

- **The second colour is called "extra"** at first, and "action" from step 8 on. A name that doesn't say much is a good reason to rename it.
- **Step 6 got a mistake:** Kai types "big" where a colour should be, and the tool notices.
- **From the tryout:**
  - "replace all" takes too much, and too little: it misses the same blue when it's written another way;
  - the browser says nothing at all when a name is missing, or when names go round in a circle;
  - a part that only points at a circle loses its colour, too.
- **From the pages:**
  - GitHub's design system has the same three layers, with other names, and wants the third one to be used only in the CSS of components;
  - tools must not guess what kind of value a token has, and must report circles;
  - Style Dictionary can read the common format, but its page still shows colours in a shorter form than the format asks for.
- **While building:** under the mouse, the button in step 4 is a darker orange, and not a darker blue, because step 3 turned it orange.

---

## Learning objectives

After this module, the learner can:

1. Explain why the same value can mean different things.
2. Follow a token from a part, over its purpose, to the real value.
3. Tell the three layers apart, and say when the third one is worth it.
4. Find good names, and say what a name for a part is made of.
5. Name other values than colours that can be tokens.
6. Read a token file.
7. Explain how one file reaches a website and an app.
8. Rename a token without breaking anything.

## The running example

| Thing        | Value (illustrative)                                                                     |
| ------------ | ---------------------------------------------------------------------------------------- |
| The page     | "Penguins", on the zoo's website and in the zoo's app                                    |
| Raw values   | `blue-600` is `#2563eb`, `orange-400` is `#ff8f45`, `red-700` is `#b3261e`               |
| Purposes     | `brand`, `extra` and `water`. `brand` and `water` both point to `blue-600`               |
| For one part | `button-bg`, the background of the button                                                |
| Sizes        | 8, 16 and 24 pixels                                                                      |
| In the story | Ink pots with numbers, a list on the wall ("ball: pot 7"), and a little note on the star |

## The scene

A 2D board, 970 × 560. On the left, one token file is pulled apart into three layers.

| Part             | Drawing    | Looks                                                                                       | Role                                |
| ---------------- | ---------- | ------------------------------------------------------------------------------------------- | ----------------------------------- |
| Mia's designs    | sketch     | blue, orange                                                                                | What Mia would like                 |
| Component names  | notes      | brand, extra, action, parts of a name, many, file, empty                                    | Layer 3: for one part               |
| Purpose names    | names      | blue, orange, bad names, sizes, file, renamed, both names, circle, empty                    | Layer 2: what it's for              |
| Raw values       | pots       | colours, sizes, file, typo, empty                                                           | Layer 1: what there is              |
| Translation tool | translator | ready, stopped                                                                              | Turns the file into code            |
| Zoo website      | pool       | blue, orange, flood, only the button, under the mouse, messy, button lost, all colours lost | The page about the penguins         |
| Zoo app          | pool-app   | blue, orange                                                                                | The same page, in an app of its own |

**Lines:** Mia's designs → Purpose names; Component names → Purpose names → Raw values; Purpose names → Translation tool; Translation tool → Zoo website and Zoo app.

**Lines that only show up when they're needed:** Mia's designs → Zoo website (step 1); Zoo website → Component names; Zoo website → Purpose names.

---

## Chapter 1: Names that point

### Step 1. Two blues that look the same

**Scene:** On the penguins' page, the button is blue, and the water is, too (at the Zoo website: “both are #2563eb”). Mia would like the header and the button in orange (at Mia's designs: “orange buttons, please!”). So Kai lets the editor swap the number everywhere (at the Zoo website: “replace all!”). The button's orange now. But so is the water (amber, at the Zoo website: “orange water?!”). The number never said what it was for (amber, at the Zoo website: “which blue was which?”).

#### Beginner

> You've painted a ball and a pond, both with the same blue ink. Then you say to your friend: "Please make the blue orange!" And your friend does. Now the ball's orange, hooray! But the pond is, too. How should your friend know that you only meant the ball?

> **Like in real life:** two keys look just the same. You only know which one's for the bike when there's a tag on it.

#### Advanced

> - **Same value, different meaning.** The button and the water just happen to have the same blue. A number can't tell you why it's there _(general)_.
> - **"Replace all" took too much.** The header and the button turned orange, and so did the water _(tried out)_.
> - **And it took too little.** The same blue was also there as `#2563EB` and as `rgb(37 99 235)`. A search for the exact text missed both _(tried out)_. One colour can be written in many ways (Style Dictionary).
> - **A design token gives the value a name.** A name and a value are the least it needs (DTCG). Design System Architecture shows how a colour gets its first name. This lesson is about what comes after that.
> - **When is it worth it?** For one page and one person, maybe never. It starts to pay when the same decision shows up in many places, or on a second platform _(general)_.

> **Example:**
>
> ```text
> const n = "#2563eb";
> const page = { button: n, water: n };
> const hit = Object.keys(page)
>   .filter((p) => page[p] === n);
>
> hit; // ["button","water"]
> ```

**Terms:** Design token · Hex colour

### Step 2. Follow the trail

**Scene:** The same page, seen through the lens. There isn't a single number left in it (at the Zoo website: “names, no numbers!”). The button asks for brand, and the list knows where that is (at the Purpose names: “brand? take blue-600”). The real value is in the pot (at the Raw values: “#2563eb, here you are”). The water has a name of its own, and only happens to use the same pot (at the Purpose names: “water: also blue-600”). Now Mia wants orange again. This time, Kai turns one arrow (at the Purpose names: “brand → orange-400”), and the penguin still swims in blue (at the Zoo website: “the water stays blue ✓”).

#### Beginner

> The ink pots are on the shelf, and each one has a number. On the wall, there's a list: "Ball: pot 7. Pond: pot 7." You'd like an orange ball? Then you cross out one line, and write: "Ball: pot 9". The pond still says pot 7. And nobody had to touch the pots!

> **Like in real life:** in the phone, it says "Grandma". If she gets a new number, you change it once. And you still press "Grandma".

#### Advanced

> - **Two layers:** raw values such as `blue-600`, and names with a purpose such as `brand`. They're often called primitive and semantic tokens _(general)_. In GitHub's design system, they're "base" and "functional" (Primer).
> - **A token that points to another one is an alias.** In the file, it's written in curly brackets, with the whole path: `{color.blue-600}` (DTCG). Style Dictionary does it the same way (Style Dictionary).
> - **A trail can have many stops.** A tool has to follow it until it finds a real value (DTCG). On this website, `--color-primary` leads to `--primary`, then to `--key`, and only then to a colour _(this app)_.
> - **The layer decides how far a change goes.** With another colour in `blue-600`, the water changed as well. With another arrow at `brand`, the header and all 100 buttons changed, and the water didn't _(tried out)_.
> - **Pages and parts use the second layer,** and not the pots. Otherwise, the reason is lost again _(general)_. A linter can watch over that _(general)_.
> - **Don't put another colour into an old pot.** `blue-600` that's orange would be a lie. Add a new raw value, and turn the arrow _(general)_.

> **Example:**
>
> ```text
> const tokens = {
>   "blue-600": "#2563eb",
>   brand: "{blue-600}",
> };
> const find = (name) => {
>   const v = tokens[name];
>   return v[0] === "{"
>     ? find(v.slice(1, -1)) : v;
> };
>
> find("brand"); // "#2563eb"
> ```

**Terms:** Alias · Primitive token · Semantic token

### Step 3. A note for each part

**Scene:** The button has a little note of its own, and the note says where to ask (at the Component names: “button-bg asks brand”). So far, nothing looks different (at the Purpose names: “brand is blue”). But now Mia wants the button to stand out, and nothing else. So only the note gets a new arrow (at the Component names: “I’ll ask for extra now”). The header stays as it was (at the Zoo website: “just the button ✓”). Under the lens, you can see the name of the note. The header has no note, and doesn't need one (at the Purpose names: “no note? then ask me”).

#### Beginner

> The star in your picture gets a little note: "I take the ball's colour." Today, only the star should look different. So you write a new note for it: "I take the extra colour." The list on the wall stays as it is, and so does the ball. But you don't put a note on everything! Only where something's different.

> **Like in real life:** at the party, everybody gets a cheese sandwich. Only Nila's plate has a note: "No cheese, please."

#### Advanced

> - **The third layer belongs to one part.** `button-bg` is the background of the button. In GitHub's design system, such names should only be used in the CSS of components (Primer).
> - **It's a place where you can change one part,** and nothing else. With another arrow at `button-bg`, all 100 buttons changed, and the header didn't _(tried out)_.
> - **Often, two layers are enough.** The third one helps when a part looks different in one brand or theme, or when others should be able to restyle it _(general)_. See Theming.
> - **Every name costs something.** Somebody has to find it, explain it and look after it _(general)_. The scenario "A note for everything" shows what happens then.
> - **This website has a few.** `--sidebar` and `--background` both point to `--hull`. So the navigation could get another colour, and the page wouldn't notice _(this app)_.
> - **Colours come in pairs.** If the button turns orange, its text has to change as well: white on this orange has a contrast of 2.3, and dark text has 7.1 _(worked out)_. For normal text, 4.5 is the usual minimum _(general)_. See WCAG.

> **Example:**
>
> ```text
> const names = {
>   brand: "blue", extra: "orange",
> };
> const notes = { button: "extra" };
> const colour = (part) =>
>   names[notes[part] ?? "brand"];
>
> colour("button"); // "orange"
> colour("header"); // "blue"
> ```

**Terms:** Component token · Contrast

---

## Chapter 2: Good names, and more than colours

### Step 4. What's a good name?

**Scene:** Some time later, the list looks like this. The name that says blue leads to orange (amber, at the Purpose names: “blue is orange now?!”). And nobody remembers what another one is for (amber, at the Purpose names: “kai-new? what for?”). So Kai gives them names that say what they're for (at the Purpose names: “brand, extra, water ✓”). A name for a part can say even more (at the Component names: “which part, what, when”). A mouse comes along, and there's a name for that, too (at the Component names: “button-bg-hover”). So the button gets darker (at the Zoo website: “darker under the mouse ✓”).

#### Beginner

> On your toy box, it says "red things". Then you paint your red car green. Now the box tells a lie! If it says "cars", that's always right. It doesn't matter which colour they are.

> **Like in real life:** at the kindergarten, the hook says "Nila", and not "blue jacket". Tomorrow, it may be a yellow one.

#### Advanced

> - **Say what it's for, not what it looks like.** `brand` can turn orange, `blue` can't. That's for the second and third layer. In the first one, it's the other way round: `blue-600` has to say what's in the pot _(general)_.
> - **Always the same order.** A name at GitHub is `button-primary-bgColor-hover`: the part, which kind of it, the property, and the state (Primer). Only the property is a must (Primer).
> - **Then you can guess a name.** You don't have to remember whether it was `button_color_error` or `error_button_color` (Style Dictionary).
> - **`Brand` and `brand` are two tokens** (DTCG), and in CSS, they're two variables (MDN). A tool may turn both into the same name for another language. Then one of them is lost (DTCG).
> - **Three characters are taken.** A name can't have a full stop or a curly bracket in it, and can't start with `$`. The file needs them for itself (DTCG).
> - **Let a tool check the names.** With a typed list of names, TypeScript marked `brnad` as a mistake, and showed the right ones _(tried out)_.

> **Example:**
>
> ```text
> const name = (...words) =>
>   words.join("-");
>
> name("button", "bg");
> // "button-bg"
> name("button", "bg", "hover");
> // "button-bg-hover"
> ```

**Terms:** Naming convention · State

### Step 5. Spacing, corners and letters

**Scene:** The colours are fine now, but nothing else on this page fits together (amber, at the Zoo website: “13 here, 17 there”). So the pots move aside for a few fixed sizes (at the Raw values: “8, 16, 24: that’s all”). They get names with a purpose, too (at the Purpose names: “gap is space-4”). And one name can stand for several things that belong together (at the Purpose names: “title: font and size”). The page uses the names, and everything lines up (at the Zoo website: “now it all fits ✓”).

#### Beginner

> You're building a tower. If every block has a different size, it wobbles. So you only take three kinds: small, middle and big. Now all of them fit together, no matter who's building!

> **Like in real life:** shoes come in size 28, 29 or 30. Nobody makes them in 28 and a bit.

#### Advanced

> - **Colours are only one kind.** The format also knows sizes, fonts, font weights, times, shadows, borders and a few more (DTCG).
> - **A scale instead of any number.** Here, `space-2`, `space-4` and `space-6` are 8, 16 and 24 pixels, so one step is 4 pixels _(worked out)_. Nobody has to choose between 13 and 14 any more _(general)_.
> - **Some values belong together.** A text style has a font, a size, a weight, letter spacing and line height. A token like that is called "composite", and each piece can point to another token (DTCG).
> - **`px` or `rem`?** A size needs one of these two units, even if it's 0 (DTCG). With a bigger base size, 20 instead of 16, `1rem` grew to 20 pixels, and `16px` didn't _(tried out)_. So `rem` is the better one for text, because some people need it bigger _(general)_. See Accessibility.
> - **Times are decisions, too.** If all animations use the same few names, it's easier to calm them down for people who don't like movement _(general)_.
> - **Not everything needs a token.** A number that's only used once can stay a number _(general)_.

> **Example:**
>
> ```text
> const step = 4;
> const space = (n) => `${n * step}px`;
>
> space(2); // "8px"
> space(4); // "16px"
> ```

**Terms:** Spacing scale · Composite token · rem

---

## Chapter 3: From the file to the screens

### Step 6. What's in the file

**Scene:** All three lists are in one file. This is what it says about a pot (at the Raw values: “what it is, its value”). A name that points somewhere has curly brackets (at the Purpose names: “{ } means: look there”). There's room for a sentence as well (at the Purpose names: “my job: main colour”). And the note for the button works in the same way (at the Component names: “same with me ✓”). Then Kai types the wrong thing into a pot (amber, at the Raw values: “is big a colour?”). The tool looks at the file, and stops (red, at the Translation tool: “big isn’t a colour ✗”). Kai puts the number back, and it goes on (at the Translation tool: “now it fits ✓”).

#### Beginner

> On each pot, there's a label: "This is ink. It's blue. We use it for the ball." Then somebody puts a potato on the shelf. You look at the label, "this is ink", and you know at once: no, it isn't!

> **Like in real life:** on the jam jar, it says what's in it, and when it was made. Without a label, you'd have to try it.

#### Advanced

> - **It's a JSON file,** and its name should end in `.tokens` or `.tokens.json`. Everything that starts with `$` belongs to the format, and all the rest are your own names (DTCG).
> - **Every token needs a type.** It's written at the token, or at the group around it, or it comes from the token it points to. Tools must not guess it (DTCG).
> - **A colour is more than six characters.** It has a colour space, and a number for each part of the colour. `hex` is an extra, for tools that need it (DTCG). The board only shows the short form.
> - **`$description` says what a token is for.** An editor may show that while you're typing (DTCG).
> - **A wrong value stops here, and not at the visitor.** With "big" as a colour, our translator reported the token, and also the one that pointed to it _(tried out)_.
> - **How far along is it?** Version 2025.10 counts as stable, but it isn't a W3C standard (DTCG). Style Dictionary can read the format from version 4 on. Its page still shows colours in the short form, `#ffffff` (Style Dictionary). So check what your tools can do.

> **Example:**
>
> ```text
> const value = {
>   colorSpace: "srgb",
>   components: [0.145, 0.388, 0.922],
>   hex: "#2563eb",
> };
> const blue = {
>   $type: "color", $value: value,
> };
>
> blue.$value.components
>   .map((c) => Math.round(c * 255));
> // [37,99,235]
> ```

**Terms:** JSON · Token type

### Step 7. One file, two languages

**Scene:** The website and the app don't speak the same language. So the file goes into a tool (at the Translation tool: “one file in”). It follows every arrow to its end (at the Translation tool: “brand, blue-600, done”). For the website, it writes CSS (at the Zoo website: “16px, thank you ✓”). The app needs other units (at the Zoo app: “16dp for me ✓”). Now Kai turns the arrow at brand (at the Purpose names: “brand is orange now”). The tool runs again (at the Translation tool: “once more, please”). The website is orange right away (at the Zoo website: “orange ✓”). The app follows with its next update (at the Zoo app: “me too, next update ✓”).

#### Beginner

> You've written down how to mix your blue. Your cousin would like to know, but speaks another language. So somebody translates it. You only write it once! And if you change it, it gets translated again. Then you both have the same new ink.

> **Like in real life:** the same picture book, in two languages. The story's the same, and only the words are different.

#### Advanced

> - **A translation tool turns the file into code for each platform.** Style Dictionary and Terrazzo are two of them (DTCG). For the web, that's mostly CSS variables _(general)_. See CSS Variables.
> - **Units get translated, too.** Our small translator made `16dp` out of `16px`, and `16sp` out of `1rem`, for Android _(tried out)_. The format suggests the same, and `pt` for iOS (DTCG).
> - **One arrow, two platforms.** After a change at `brand`, the same two lines were different in both results: `brand`, and `button-bg`, which points to it _(tried out)_.
> - **The arrows can get lost.** Our translator only wrote finished values, so the app didn't know any more that `button-bg` came from `brand` _(tried out)_. For CSS, some tools can keep the arrows _(general)_.
> - **Let the build do it.** Nobody edits the results by hand, because the next run overwrites them _(general)_. See CI/CD.
> - **A website is quicker than an app.** People have to install an update first. So for a while, both colours are out there _(general)_.

> **Example:**
>
> ```text
> const gap = { n: 16, unit: "px" };
> const css = (t) => t.n + t.unit;
> const android = (t) => t.n + "dp";
>
> css(gap); // "16px"
> android(gap); // "16dp"
> ```

**Terms:** Translation tool · Platform · dp

### Step 8. A name is a promise

**Scene:** Extra what? That's not a good name. So Kai calls it action (at the Purpose names: “extra is action now”). But the button's note still asks for the old one (amber, at the Component names: “extra? nobody’s there”). So the button has no colour at all (red, at the Zoo website: “where’s my colour? ✗”). Kai brings the old name back, and lets it point to the new one (at the Purpose names: “extra → action”). That's better (at the Zoo website: “I’m back ✓”). The old name gets a sign that says when it goes (at the Purpose names: “extra leaves in 3.0”). Until then, everybody can switch when it suits them (at the Component names: “I ask for action now ✓”).

#### Beginner

> Your crocodile's called Croco. This morning, you gave it a new name: Zilly. Your friend calls "Croco!", and nobody comes. So for a while, it listens to both names. And you tell everybody: "When summer comes, please only say Zilly."

> **Like in real life:** a street gets a new name. For a year, both signs are up, and the old one's crossed out.

#### Advanced

> - **A new value is easy, and a new name isn't.** Everybody who uses the name has to change something. So taking a name away is a breaking change _(general)_. See Component Versioning.
> - **The browser doesn't tell you.** With the name gone, the background was transparent, and the console stayed empty _(tried out)_. The browser takes the property's initial or inherited value instead (MDN).
> - **A second choice only helps a bit.** With `var(--extra, #2563eb)`, the button was blue _(tried out)_. But then there's a number in the code again _(general)_.
> - **Keep the old name as an alias.** Then everything looked right again _(tried out)_. With `$deprecated`, the file says that it's going away, and what to use instead. A tool can pass that on to the editor (DTCG).
> - **Look before you take it away.** Search for everybody who still uses the old name. In a library, wait for the next big version _(general)_. See Backward Compatibility.
> - **Check it in the build.** Our translator reported the missing name, and also who had asked for it _(tried out)_.

> **Example:**
>
> ```text
> const tokens = {
>   action: { value: "#ff8f45" },
>   extra: { gone: "use action" },
> };
> const old = Object.keys(tokens)
>   .filter((n) => tokens[n].gone);
>
> old; // ["extra"]
> ```

**Terms:** Breaking change · Deprecated

---

## Scenarios

### A note for everything (branches from step 3)

This scenario has two steps.

1. **Thirty notes for one button.**
   - _Scene:_ notes are great, so everything gets one (at the Component names: “one for everything!”). The button alone has 30 of them (amber, at the Component names: “30 for one button”). Then Kai builds a new page, and looks for the right one (amber, at the Zoo website: “which one do I take?”). After ten minutes, Kai gives up, and types the number (red, at the Zoo website: “#2563eb, and done ✗”).
   - _Beginner:_ You put a note on everything: on the ball, on the star, and on each tip of the star. Now there are so many notes that you can't see your picture any more! And the one you're looking for? You can't find it.
   - _Advanced:_ **Names multiply.** Three looks, five states and two colours (background and text) make 30 names for one button. With 40 parts like that, it's 1,200 _(worked out)_. **Most of them say nothing new.** If a note only repeats the list, and nobody ever changes it, it's just one more stop on the way _(general)_. **People stop looking.** If it takes longer to find the name than to type the number, the number wins _(general)_. **They're hard to get rid of.** Somebody may be using each one of them. Step 8 is about that. **How to tell:** nobody can say what a name is for, and most of them are used once, or never _(general)_.
   - _Example:_

     ```text
     const looks = 3;
     const states = 5;
     const colours = 2;

     looks * states * colours; // 30
     ```

   - _Everyday example:_ a remote control with 80 buttons. You only need three, and you never find them.
   - _Terms:_ Component token · State

2. **Only where it's different.**
   - _Scene:_ Kai goes through the notes, one by one (at the Component names: “who needs this one?”). If a note only says the same as the list, it goes (at the Component names: “same as the list? out!”). Those parts ask the list themselves (at the Purpose names: “just ask me”). There's one note left, and that one's really different (at the Component names: “1 note left ✓”). And Kai finds the right name at once (at the Zoo website: “found it ✓”).
   - _Beginner:_ You take off all the notes that say the same as the list on the wall. Only the star keeps its note, because the star's different. Now you can see your picture again!
   - _Advanced:_ **Start with two layers.** A note comes when a part really has to be different, and not before _(general)_. **Good reasons for one:** a part looks different in one theme, or another team has to restyle it from outside _(general)_. **One name for a whole family.** GitHub uses `control` for buttons, input fields and similar things, so it doesn't need a set for each (Primer). **Count before you delete.** In your own code, a search shows who uses a name. If others use your library, warn them first _(general)_. **Write down the rule,** so that the shelf doesn't fill up again _(general)_. See Design System Governance.
   - _Example:_

     ```text
     const all = {
       "button-bg": "extra",
       "card-bg": "brand",
     };
     const needed = Object.keys(all)
       .filter((n) => all[n] !== "brand");

     needed; // ["button-bg"]
     ```

   - _Everyday example:_ in the kitchen, only the salt and the sugar need a label. Everybody can see that an apple is an apple.
   - _Terms:_ Component token · Semantic token

### Going round in circles (branches from step 6)

This scenario has two steps.

1. **Round and round.**
   - _Scene:_ Kai's in a hurry, and turns two arrows (at the Purpose names: “just two arrows”). Now brand points to extra, and extra points to brand (amber, at the Purpose names: “brand? extra? brand?”). The page asks, and never gets an answer (red, at the Zoo website: “no colour at all ✗”). And nobody has told Kai (amber, at the Zoo website: “and no message”).
   - _Beginner:_ You'd like to know where the ball is. On Mia's door, there's a note: "Ask Kai!" On Kai's door, there's a note: "Ask Mia!" You run back and forth, and nobody ever tells you.
   - _Advanced:_ **Each arrow looks fine on its own.** Only together do they make a circle. With more names in between, it's hard to see _(general)_. **The browser gives up quietly.** The background was transparent, and the console stayed empty _(tried out)_. It was just the same as with a missing name. **It hits others, too.** `button-bg` wasn't part of the circle. It only pointed to `brand`, and had no value either _(tried out)_. **The format doesn't allow circles.** Nobody can say what the value of such a token is (DTCG). **It happens** when the arrows are in different files, or when two people work on them at the same time _(general)_.
   - _Example:_

     ```text
     const to = {
       brand: "extra",
       extra: "brand",
     };

     to[to["brand"]]; // "brand"
     ```

   - _Everyday example:_ "Where's the remote control?" "Ask Dad!" "Ask Mum!"
   - _Terms:_ Circular reference · Alias

2. **A check at the door.**
   - _Scene:_ this time, the file has to go through the tool first (at the Translation tool: “I follow every arrow”). The tool remembers where it's been, and stops when it gets to the same place again (red, at the Translation tool: “brand? I was here! ✗”). The broken file doesn't get out, and so the website still has its colours (at the Zoo website: “I keep the old one ✓”). Kai turns one arrow back (at the Purpose names: “brand → blue-600 ✓”). Now every trail has an end (at the Translation tool: “every arrow ends ✓”).
   - _Beginner:_ You take a piece of chalk, and make a cross on every door where you've asked. Is there a cross already? Then you stop: "I'm running in circles!" And you tell Mia and Kai.
   - _Advanced:_ **Remember where you've been.** If a name is already on that list, it's a circle. Tools have to find it and report it (DTCG). **Show the whole way.** Our translator wrote `brand > extra > brand` _(tried out)_. Then you know which arrows to look at. **Stop before anything goes out.** The website keeps the last good file _(general)_. See CI/CD. **Check more while you're there:** missing names, wrong types, and the contrast of colours that belong together _(general)_. **It's an old problem.** Files that import each other can go round in circles, too _(general)_. See Module Resolution.
   - _Example:_

     ```text
     const to = {
       brand: "extra", extra: "brand",
     };
     const walk = (n, seen = []) =>
       seen.includes(n) ? "circle"
         : walk(to[n], [...seen, n]);

     walk("brand"); // "circle"
     ```

   - _Everyday example:_ in the forest, you put down little stones. If you come to a stone of your own, you've been here before.
   - _Terms:_ Circular reference · Build

---

## Components

### Mia's designs (sketch)

- **Purpose:**
  - _Beginner:_ here, Mia draws what the zoo should look like.
  - _Advanced:_ the design tool. It uses the same names as the code, so that a wish such as "brand turns orange" is clear to everybody.
- **Technologies:** Figma; Penpot; Sketch.

### Component names (notes)

- **Purpose:**
  - _Beginner:_ little notes for single things. "I take the ball's colour."
  - _Advanced:_ the third layer: names for one part, such as `button-bg`. They point to names with a purpose. They're for exceptions, and many systems do without them.
- **Technologies:** CSS variables; JSON; Sass.

### Purpose names (names)

- **Purpose:**
  - _Beginner:_ the list on the wall. It says which pot is for what.
  - _Advanced:_ the second layer, also called semantic or functional tokens. Pages and parts ask for these names. If a decision changes, an arrow gets turned here.
- **Technologies:** JSON; CSS variables; Tailwind CSS.

### Raw values (pots)

- **Purpose:**
  - _Beginner:_ the ink pots on the shelf, each with a number.
  - _Advanced:_ the first layer, also called primitive or base tokens: all the colours, sizes and fonts there are. They don't say what they're for.
- **Technologies:** JSON; Figma; CSS colours.

### Translation tool (translator)

- **Purpose:**
  - _Beginner:_ it reads your list, and writes it down again in two languages.
  - _Advanced:_ a step in the build. It reads the token file, follows every alias, checks the values, and writes code for each platform.
- **Technologies:** Style Dictionary; Terrazzo; CI pipelines.

### Zoo website (pool)

- **Purpose:**
  - _Beginner:_ the page with the penguin in its pool.
  - _Advanced:_ Kai's page. It only knows names, and gets the values as CSS variables. Through the lens, you can see the names.
- **Technologies:** CSS; React; Next.js.

### Zoo app (pool-app)

- **Purpose:**
  - _Beginner:_ the same penguin, on the phone.
  - _Advanced:_ a native app, written in another language than the website. It can't use the website's components, but it can use the same tokens.
- **Technologies:** Kotlin; Swift; React Native.

## Glossary (all terms used above)

Design token · Hex colour · Alias · Primitive token · Semantic token · Component token · Contrast · Naming convention · State · Spacing scale · Composite token · rem · JSON · Token type · Translation tool · Platform · dp · Breaking change · Deprecated · Circular reference · Build

## Measured (Node 22, Chromium, TypeScript 5, 2026-12-30)

| What was changed                                      | 100 buttons | Header | Water      |
| ----------------------------------------------------- | ----------- | ------ | ---------- |
| "Replace all" for the exact text (page with 1 button) | 1 orange    | orange | orange     |
| The raw value `blue-600`                              | 100 orange  | orange | orange     |
| The purpose name `brand`                              | 100 orange  | orange | still blue |
| The component name `button-bg`                        | 100 orange  | blue   | still blue |

| What                                                         | What happened, both times                                         |
| ------------------------------------------------------------ | ----------------------------------------------------------------- |
| "Replace all", but the blue is `#2563EB` or `rgb(37 99 235)` | both still blue                                                   |
| `brand` and `extra` point to each other, in the browser      | background transparent, text inherited, 0 messages in the console |
| The same in our translator                                   | reported, with the whole way. `button-bg` is reported as well     |
| `extra` is gone, in the browser                              | background transparent, text inherited, 0 messages in the console |
| The same in our translator                                   | "missing", and who asked for it                                   |
| `var(--extra, #2563eb)` when `extra` is gone                 | blue                                                              |
| `extra` as an alias of `action`                              | orange, and no problems reported                                  |
| "big" as a colour                                            | reported for `brand`, and for `button-bg`, which points to it     |
| `16px` and `1rem` for Android, in our translator             | `16dp` and `16sp`                                                 |
| One arrow changed: different lines in both results           | `brand` and `button-bg`                                           |
| `16px` and `1rem` with a base size of 16, then 20            | 16 and 16, then 16 and 20 pixels                                  |
| `token("brnad")` with a typed list of names                  | TypeScript error 2345, with the right names in it                 |
| Contrast: white on blue, white on orange, dark on orange     | 5.2, 2.3 and 7.1                                                  |
| Names in this website's main list                            | 70, and 31 of them point to another one                           |

**How it was measured:** a small token file in the community format, and a translator of about 40 lines, written for this lesson. The colours were read from the page with Chromium. The values for Android are only text: no app was built, and nothing was tried on a phone. No real translation tool was installed. What's said about Style Dictionary comes from its page. Nothing was sent to the internet.

## Review

1. **Sources.** All five pages have been read. What they added is listed under "Changes from the plan". What's still marked _(general)_ isn't on them: mainly when a third layer is worth it, and how teams work. _Recommended._ Alternative: more pages, for one more approval.

2. **The third layer gets an "it depends".** Step 3 shows what it's good for, and the first scenario shows what it costs. _Recommended._

3. **Step 1 starts without tokens again,** like step 3 of the first lesson, but with another problem: two equal numbers that mean different things. _Recommended._ Alternative: start with step 2, and lose the reason.

4. **"Raw values", "Purpose names" and "Component names" on the board.** The usual words, primitive, semantic and component tokens, are in the Advanced text and in the glossary. _Recommended._

5. **`extra` is a weak name on purpose** until step 8 renames it. Step 4 doesn't say so. _Recommended._ Alternative: a good name from the start, and another reason to rename it.

6. **The file on the board is simplified.** It shows `$value` with `#2563eb` or `{blue-600}`. In the real format, a colour is longer, and an alias has the whole path. Steps 2 and 6 say so in the Advanced text. _Recommended._

7. **The app is a native one,** and different from the web app in the first lesson. Its text says so. Nothing was tried on a phone, and the script says that, too. _Recommended._

8. **New drawings:** six, in a file of their own. Mia's sketch is used again. No change to the board itself. _Recommended._

9. **Boundaries:** Theming, CSS Variables, CSS Architecture, Component Versioning, Backward Compatibility, Design System Governance, WCAG, Accessibility, CI/CD and Module Resolution get one-line pointers at most. Words to search for: "tokens", "Style Dictionary", "semantic tokens", "aliases" and "DTCG". _Recommended._

10. **Not covered** (one line at most, or not at all): dark and light themes, how to set up Style Dictionary or Figma, how to make a colour palette, and colour spaces. _Recommended._
