# Module script: Tailwind CSS, "Only the stickers you need"

- **Status:** approved 2027-01-02 (Checkpoint 1), with all ten review items.
- **Plan approved** 2027-01-02, with all eight decisions:
  - a 2D board ([ADR-0013](../adr/0013-2d-board-second-visual-window.md)): it shows the class names, the printer, and the finished CSS;
  - the story is a catalogue of stickers, and a printer that only prints what's used;
  - seven parts: the page's code, the Button part, the theme, Tailwind CSS (the printer), the finished CSS, the zoo page on a computer, and the same page on a phone;
  - a look through the lens in step 1: the class names behind the button;
  - Tailwind CSS 4, with the theme in CSS. The config file of version 3 gets one line;
  - this website is a real example, because it uses Tailwind CSS itself;
  - the sources are a tryout, and six pages of Tailwind's documentation;
  - a balanced verdict without a winner, and one-line pointers for the neighbouring concepts.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here: a small program of our own with **Tailwind CSS 4.3.3**, read in **Chromium**: `.playwright-mcp/tw-tryout/`. Two complete runs gave the same results. _(this app)_ is this website's own code. _(Tailwind)_ is Tailwind's documentation: six pages, read on 2027-01-02 (utility classes, detecting classes, theme variables, responsive design, states, custom styles). _(worked out)_ follows from the numbers shown. _(general)_ is common knowledge.

## Changes from the plan

- **From the tryout:**
  - step 2 first said that ten buttons need 523 characters of CSS. That number also counted the theme. The rules alone are 166 characters, for 1, 10 and 500 buttons;
  - Tailwind looks at all the text in a file. It even made rules for names in a comment, and for the ordinary word "hidden". Step 2 mentions it;
  - the sheet on the board has the real order of the rules. Names with a prefix come last, and that's why `md:` wins in step 5.
- **From the fact check:**
  - when two classes want the same thing, the documentation doesn't suggest a helper. It says: never put both there, and give a component a prop instead. Step 7 now says that first, and the helper second;
  - for values from a database, it recommends a `style` attribute, or a CSS variable. Step 1 and the first scenario say so now;
  - not every folder is read. Libraries in `node_modules` are left out. That's now in the first scenario;
  - for old CSS that's hard to beat, there's a switch called `important`. Step 8 has it now, and it was tried out;
  - for a small thing such as a button, a normal class is fine, too. Step 6 says so;
  - the config file of version 3 isn't on any of the six pages, so that sentence is marked as general knowledge.
- **From the trial pictures:**
  - step 8 now shows what an old rule does: the button stays grey until the rule is gone;
  - a "…" in the page's code stands for the names that aren't shown.

---

## Learning objectives

After this module, the learner can:

1. Say what a utility class is, and build a look from several of them.
2. Explain why the CSS file hardly grows with the page.
3. Say where the colours and sizes come from, and add one.
4. Give a look a condition: the mouse, or the dark.
5. Make a page fit small and big screens.
6. Keep a long list of classes in one place.
7. Explain which of two conflicting classes wins, and avoid the conflict.
8. Decide whether Tailwind CSS fits, and move over piece by piece.

## The running example

| Thing        | Value (illustrative)                                                       |
| ------------ | -------------------------------------------------------------------------- |
| The page     | "Zoo tickets", on a computer and on a phone                                |
| The button   | "Buy". It's blue, round and roomy: `bg-blue-600 rounded-full px-4`         |
| The brand    | The zoo's own orange: `bg-brand`                                           |
| The party    | A purple that isn't in the theme: `#7e3f8f`                                |
| In the story | A huge catalogue of stickers, and a printer that only prints what you need |

## The scene

A 2D board, 970 × 560. On the left is what people write, in the middle are the printer and its sheet, and on the right is the same page on two screens.

| Part           | Drawing       | Looks                                                                                                                                                                 | Role                   |
| -------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| Page code      | sticker-code  | three names, no names, ten times, orange, brand, hover, dark, full width, `md:`, only Button, blue last, orange last, pieces, whole, own purple, three purples, party | Names the stickers     |
| Button part    | button-part   | blue, brand, last wins, empty                                                                                                                                         | Keeps the list         |
| Theme          | sticker-theme | basic, with brand, with party                                                                                                                                         | Colours and steps      |
| Tailwind CSS   | printer       | ready, 2 to 5 used, brand unknown, cut to order                                                                                                                       | Prints what's used     |
| Finished CSS   | sticker-sheet | the rules for each of these, in their real order; empty; with an old rule                                                                                             | What the browser reads |
| Zoo page       | sticker-page  | a button (bare, only blue, blue and round, blue, grey, orange, with a mouse, at night, full width, purple), or a list with three buttons                              | On a computer          |
| Zoo on a phone | sticker-phone | with a full button, blank                                                                                                                                             | The same page          |

**Lines:** Page code → Tailwind CSS, and → Button part; Button part and Theme → Tailwind CSS; Tailwind CSS → Finished CSS; Finished CSS → the page on both screens.

The colours on the board belong to the example, and stay the same in both themes of this website.

---

## Chapter 1: Ready-made stickers

### Step 1. Blue, round, roomy

**Scene:** The button has no look yet (at the Zoo page: “I look so grey”). Kai writes three names on it (at the Page code: “blue, round and roomy”). Tailwind knows them all (at Tailwind CSS: “I’ve got all three”), and prints them (at the Finished CSS: “three very small rules”). One after the other, they change the button (at the Zoo page: “blue, round and roomy ✓”). Look through the lens: there's nothing else behind it (at the Zoo page: “just three names”). And Kai didn't have to think of a name for this button (at the Page code: “no name to invent ✓”).

#### Beginner

> You have a box full of stickers. One makes things blue. One makes them round. One makes them roomy. You put three of them on your button, and it's done! You don't have to paint anything yourself.

> **Like in real life:** building bricks. Every brick is simple, and you can still build a whole castle with them.

#### Advanced

> - **One class does one thing.** `bg-blue-600` became a rule with a single line: `background-color`. Classes like that are called utility classes _(tried out)_.
> - **You write the look in the HTML,** and not in a CSS file. So you don't need names such as `ticket-button--large`, and you see at once what a button looks like _(general)_.
> - **The numbers are steps.** `px-4` means four steps to the left and right. That was 16 pixels _(tried out)_. See step 3.
> - **It isn't the same as inline styles.** A `style` attribute can't say "only under the mouse" or "only on big screens". These classes can _(Tailwind, tried out)_. See steps 4 and 5. For a value from a database, a `style` attribute is still the right thing _(Tailwind)_.
> - **It starts from zero.** Tailwind first takes away the browser's own looks. Our heading shrank from 32 to 16 pixels, and a list lost its dots _(tried out)_. That part is called Preflight. So don't forget the real tags: a heading is still an `h1`, even if it looks like text _(general)_.

> **Example:**
>
> ```text
> const classes =
>   "bg-blue-600 rounded-full px-4";
>
> classes.split(" ").length; // 3
> ```

**Terms:** Utility class · Class · Preflight

### Step 2. Only what's used gets printed

**Scene:** Now there are ten buttons (at the Page code: “ten buttons now”). Tailwind has nothing to do (at Tailwind CSS: “they’re printed already”), and the sheet stays as it is (at the Finished CSS: “still just three ✓”). Then one button turns orange (at the Page code: “and one in orange”). That's a new name (at Tailwind CSS: “orange? one more, then”), so there's one more rule (at the Finished CSS: “now there are four”). The page has all it needs (at the Zoo page: “everything’s there ✓”), and the catalogue with its thousands of stickers stays at home (at Tailwind CSS: “the rest stays in here ✓”).

#### Beginner

> The sticker book is huge. You couldn't carry it! So the printer asks: "Which ones do you need?" You say: "Blue, round and roomy." It prints just those three. And if ten children want blue? They all use the same one.

> **Like in real life:** you don't take the whole kitchen to a picnic. You only pack what you're going to eat.

#### Advanced

> - **The same rule works for all.** For 1, 10 and 500 buttons, the rules were the same 166 characters _(tried out)_.
> - **So the file grows with new looks,** and not with every new page _(Tailwind)_. This website has 73 lessons, and all its CSS is 15 KB, compressed _(this app)_.
> - **Tailwind reads your files as plain text.** It doesn't run the code. It looks for anything that could be a class name, even in code that is broken _(Tailwind, tried out)_. A name in a comment was printed as well, and so was the ordinary word "hidden" _(tried out)_.
> - **What's gone isn't printed any more.** We took a class out of the code, and its rule was gone from the file _(tried out)_. In normal CSS files, nobody dares to delete old rules.
> - **A typing mistake stays quiet.** `bg-blu-600` gave no rule, and no message _(tried out)_. An editor plugin can show you the names while you type _(general)_.
> - **It happens beforehand.** The printer runs while the website is being built. In the browser, there's only a CSS file. When we added a new class there with JavaScript, nothing happened _(tried out)_.

> **Example:**
>
> ```text
> const one =
>   ["blue", "round", "roomy"];
> const ten =
>   Array(10).fill(one).flat();
>
> ten.length; // 30
> new Set(ten).size; // 3
> ```

**Terms:** Build time · Utility class · Bundle

### Step 3. Sizes from a list

**Scene:** Where do the colours and sizes come from? From a list (at the Theme: “I know colours and steps”). So a small number is enough (at the Page code: “px-4 means four steps”). Now Kai would like the zoo's own colour (at the Page code: “and the zoo’s orange?”). Nobody has told Tailwind about it (amber, at Tailwind CSS: “brand? not on the list”). So it goes on the list (at the Theme: “brand is this orange”), and it works (at Tailwind CSS: “now I can print it”). The button wears it (at the Zoo page: “our very own colour ✓”). If the zoo wants another orange one day, there's only one place to change (at the Theme: “change it once, in here”).

#### Beginner

> The printer has a list with all its colours. "Zoo orange" isn't on it. So you write it on the list and paint a dot next to it. Now the printer knows it, and everybody can have zoo orange.

> **Like in real life:** at the ice cream shop, you choose from the board. If the owner writes a new flavour on it, everybody can order it.

#### Advanced

> - **The list is called the theme,** and it's written in CSS: `@theme { --color-brand: #ff8f45; }`. After that, `bg-brand`, `text-brand` and `border-brand` all worked. Without the line, there was nothing _(tried out)_.
> - **The first word matters.** `--color-…` makes colours, `--breakpoint-…` makes screen sizes, and `--container-…` makes widths _(tried out)_.
> - **Spacing is a multiplication.** One step is 0.25rem, so `p-4` is 1rem, or 16 pixels. We made a step 5 pixels, and `p-4` became 20 pixels _(tried out)_.
> - **The values are CSS variables.** When we changed `--color-brand` in the browser, everything changed its colour at once _(tried out)_. See CSS Variables and Theming.
> - **A short list keeps a page tidy.** With `--color-*: initial`, all the ready-made colours were gone, and only our own worked _(tried out)_. See Design Tokens.
> - **Older projects have a config file.** Until version 3, the theme was in `tailwind.config.js` _(general)_. Version 4 only reads that file if you point to it with `@config` _(tried out)_.

> **Example:**
>
> ```text
> const STEP = 4;
> const px = (steps) => steps * STEP;
>
> px(4); // 16
> px(13); // 52
> ```

**Terms:** Theme · CSS variable · Design token

---

## Chapter 2: Stickers that wait

### Step 4. Only under the mouse

**Scene:** The button should turn blue when the mouse is over it (at the Page code: “blue under the mouse”). Tailwind knows such stickers, too (at Tailwind CSS: “a sticker that waits”). The rule comes with a condition (at the Finished CSS: “only if a mouse is there”). At first, nothing happens (at the Zoo page: “nobody here yet”). Then there's a mouse (at the Zoo page: “a mouse! now I’m blue ✓”)! The page gets a sticker like that as well (at the Page code: “and black at night”). It waits for the night (at the Finished CSS: “only when it’s dark”), and then the whole page turns black (at the Zoo page: “good night ✓”).

#### Beginner

> There are magic stickers that wait. One says: "I only turn blue when somebody tickles me." Another one says: "I only turn black at night." You put them on once, and then they wait for their moment.

> **Like in real life:** glow-in-the-dark stars on the ceiling. During the day, you hardly see them. At night, they shine.

#### Advanced

> - **The word in front is a condition.** `hover:bg-blue-600` means: this background, but only under the mouse. Words like that are called variants _(Tailwind)_.
> - **You can put several together.** `dark:hover:bg-blue-600` only worked in the dark, and under the mouse _(tried out)_. For people who use the keyboard, there's `focus-visible:` _(general)_.
> - **On a phone, hover stays off.** The rule is wrapped in `@media (hover: hover)`. After a tap on a phone screen, our button kept its first colour _(tried out)_. So never hide something important behind it.
> - **`dark:` asks the device.** By default, it goes by the setting of the computer or phone _(tried out)_.
> - **You can change that with one line.** With `@custom-variant dark`, it goes by a mark on the page. This website does it that way, because you can choose the theme yourself _(this app)_. See Theming.
> - **The order doesn't matter here.** `hover:` worked at the front of the list, and at the end _(tried out)_. Names with a prefix come last in the file. See step 7.

> **Example:**
>
> ```text
> const colour = ({ mouse }) =>
>   mouse ? "blue" : "orange";
>
> colour({ mouse: false }); // "orange"
> colour({ mouse: true }); // "blue"
> ```

**Terms:** Variant · Media query · Theme

### Step 5. Small screen, big screen

**Scene:** The button is as wide as the screen. On a phone, that's just right (at the Zoo on a phone: “as wide as I am ✓”). On a computer, it looks silly (amber, at the Zoo page: “far too wide for me!”). So Kai adds a name (at the Page code: “from 768 pixels: small”). Tailwind knows what `md:` is (at Tailwind CSS: “md: from there on”), and prints a rule with a question (at the Finished CSS: “this one asks for space”). The computer has enough space (at the Zoo page: “much better ✓”). The phone doesn't, and nothing changes there (at the Zoo on a phone: “I stay as I am ✓”).

#### Beginner

> A sticker says: "I only count in big rooms." In a small room, it does nothing at all. In a big room, it says: "Now it's my turn!" So the same button fits in the small room, and in the big one.

> **Like in real life:** a folding table. In a small kitchen, it stays folded. In a big one, you open it up.

#### Advanced

> - **Without a prefix, a class counts everywhere.** `md:` means: from 768 pixels upwards. It doesn't mean "only on medium screens" _(tried out)_.
> - **So start with the phone,** and then add what's different on big screens. This is called mobile-first. `sm:` for "small screens" is a common mistake: on a phone, it does nothing _(Tailwind)_.
> - **The change is exact.** At 767 pixels, our button was as wide as the page. At 768, it was small _(tried out)_.
> - **There are five sizes to begin with:** 640, 768, 1024, 1280 and 1536 pixels. They're written in rem _(Tailwind's theme file)_. With `--breakpoint-tablet: 50rem`, we added one of our own, and `tablet:` worked _(tried out)_.
> - **`max-md:` goes the other way:** everything below that width _(tried out)_.
> - **A part can also ask for its own space.** With `@container` and `@md:`, it's not the screen that counts, but the box around it _(tried out)_. See Responsive Design.

> **Example:**
>
> ```text
> const button = (width) =>
>   width >= 768 ? "auto" : "full";
>
> button(390); // "full"
> button(768); // "auto"
> button(1200); // "auto"
> ```

**Terms:** Breakpoint · Mobile-first · Media query

### Step 6. The same list ten times

**Scene:** Ten buttons, and every one has the same long list (amber, at the Page code: “the same list, ten times”). Changing it ten times would be no fun. So the list moves into a part (at the Button part: “I’ll keep it for you”), and the page gets short (at the Page code: “now I just say Button”). Then the zoo wants orange (at the Button part: “orange from now on”). Tailwind already knows it (at Tailwind CSS: “brand? no problem”), and every button on the page changes (at the Zoo page: “all ten at once ✓”).

#### Beginner

> You put the same three stickers on ten cars. Phew! Then you have an idea. You make a stamp with all three on it. Now it's just stamp, stamp, stamp! And if you want another colour, you only change the stamp.

> **Like in real life:** a cookie cutter. You only make the shape once, and then every cookie looks the same.

#### Advanced

> - **Put the list into a component.** If you need it in several files, that's the best way _(Tailwind)_. The list is in one file, and the page says `<Button>`. See Component Libraries.
> - **This website does it, too.** Its `Button` has a long list for all buttons, and a short one for each kind, such as "outline" _(this app)_.
> - **A loop is often enough.** If ten tickets come from a list, the classes are only in your code once anyway _(Tailwind)_.
> - **`@apply` is the other way.** `.btn { @apply px-4 bg-blue-600; }` makes a normal class out of them, and it worked _(tried out)_. Then you have to find names again. If you have no components, that's fine for a small thing such as a button _(Tailwind)_.
> - **The long HTML is hardly heavier.** Our ten buttons had 590 characters. Compressed, that was 82 bytes, and 54 with one short class. The same words again and again are easy to compress _(tried out)_.
> - **Don't do it too early.** Two buttons that look alike today may be different tomorrow _(general)_.

> **Example:**
>
> ```text
> const LIST = "bg-brand";
> const Button = (text) =>
>   `<button class="${LIST}">${text}`;
>
> Button("Buy");
> // '<button class="bg-brand">Buy'
> ```

**Terms:** Component · Utility class · Compression

---

## Chapter 3: Living with it

### Step 7. Two stickers on one spot

**Scene:** The button is orange, and Mia puts a blue sticker on top (at the Page code: “blue goes on last”). Nothing changes (amber, at the Zoo page: “I’m still orange?!”). Perhaps in another order (at the Page code: “and the other way round?”)? No (amber, at the Zoo page: “orange again!”). What counts is the order on the printed sheet (at the Finished CSS: “orange comes last in me”). So the Button part helps. Mia tries again (at the Page code: “blue goes on last”), and the part takes the other one off (at the Button part: “only the last one stays”). Now there's nothing left to argue about (at the Finished CSS: “no more orange in here”), and the button is blue (at the Zoo page: “now I’m blue ✓”).

#### Beginner

> You put an orange sticker on a spot, and then a blue one. Which one do you see? The printer has a rule: whatever comes last on its sheet is on top. It doesn't matter which one you put on last! So take the orange one off first. Then it's blue, for sure.

> **Like in real life:** two people give you two different answers. It's better to agree on one before you ask.

#### Advanced

> - **The order in the HTML doesn't count.** With `bg-blue-600 bg-orange-500`, the button was orange, and the other way round as well _(tried out)_. Both rules are equally strong, and then the later one in the CSS file wins. See CSS Architecture.
> - **Tailwind decides that order.** Here, the colours were sorted by name. With `amber`, blue won _(tried out)_. Don't rely on it: write only one of the two.
> - **Different sizes do work together.** `p-2 px-4` gave 8 pixels at the top, and 16 at the sides, in either order _(tried out)_.
> - **Best of all, don't let it happen.** Only ever write the one you want. And give your button a prop such as `colour`, instead of letting everybody add classes from outside _(Tailwind)_.
> - **If you do allow it, a helper can tidy up.** Here it's called `cn`, and a well-known one is tailwind-merge. From `bg-orange-500` and `bg-blue-600`, only the last one was left _(this app, tried out)_. It has to know your own names, too: this website gives it a table with its text sizes _(this app)_.
> - **There's `!` for emergencies.** `bg-blue-600!` won against orange _(tried out)_. But then the next one needs it, too.

> **Example:**
>
> ```text
> const sheet = ["blue", "orange"];
> const wins = (a, b) =>
>   sheet.indexOf(a) > sheet.indexOf(b)
>     ? a : b;
>
> wins("orange", "blue"); // "orange"
> wins("blue", "orange"); // "orange"
> ```

**Terms:** Cascade · Component · Utility class

### Step 8. Does it fit you?

**Scene:** Everybody says what they think. The code is longer, but you see everything (at the Page code: “long, but all in here”). The whole team picks from the same colours (at the Theme: “one list for everybody”). It works best with parts (at the Button part: “parts keep it tidy”). And there's something to learn (at Tailwind CSS: “you have to learn names”). You don't have to move over in one day (at the Finished CSS: “old and new together”). But look out (amber, at the Finished CSS: “but the old rule wins!”)! The button has its stickers, and you can't see them (amber, at the Zoo page: “so I’m still grey”). Once Kai has taken the old rule away (at the Finished CSS: “the old rule is gone ✓”), the button shows its new look (at the Zoo page: “blue at last ✓”).

#### Beginner

> Do you like stickers, or would you rather paint? Both are fine! Stickers are quick, and everything matches. Painting takes longer, and you can do anything. You can also start with one wall and leave the others as they are.

> **Like in real life:** a new language. At first, you look up every word. After a few weeks, you just talk.

#### Advanced

> - **It fits well** if you build with components, and a team wants the same colours and sizes everywhere. Nobody has to invent names, and no old rules pile up _(general)_.
> - **It fits less well** if your HTML comes from somewhere else, such as texts from an editor. Or if your team likes to keep HTML and CSS apart _(general)_.
> - **What it costs:** you learn the names, the lines get long, and you need a build step _(general)_. A tool can at least sort the names: this website uses a plugin for Prettier _(this app)_.
> - **Old CSS wins at first.** Tailwind's rules are in layers, and a normal rule without a layer beat them. In `@layer base`, the old rule lost _(tried out)_. So put your old CSS into a layer first. Or import Tailwind with the word `important`, and its classes win _(Tailwind, tried out)_. See CSS Architecture.
> - **Move over bit by bit.** Without Preflight, old headings kept their look. And with `prefix(tw)`, the classes are called `tw:bg-blue-600`, so they can't get mixed up with yours _(tried out)_.
> - **There are other good ways.** If you like normal CSS files, see CSS Modules. If a look depends on data, see CSS-in-JS _(general)_. You can also mix: this website has a few normal rules next to its classes _(this app)_.

> **Example:**
>
> ```text
> const old = { layer: null };
> const sticker = { layer: "utility" };
> const wins = (a, b) =>
>   a.layer ? b : a;
>
> wins(old, sticker) === old; // true
> ```

**Terms:** Cascade layer · Build time · Preflight

---

## Scenarios

### The sticker nobody printed (branches from step 2)

This scenario has two steps.

1. **Put together from pieces.**
   - _Scene:_ Mia wants a button in any colour, and has an idea (at the Page code: “I build the name myself”). Tailwind reads the code, and only finds pieces (at Tailwind CSS: “not a whole name”). So the sheet stays as it was (at the Finished CSS: “nothing new for me”). The button has its name, but there's no rule for it (red, at the Zoo page: “where’s my blue? ✗”). Tailwind doesn't know that anything is wrong (at Tailwind CSS: “nobody asked for blue”).
   - _Beginner:_ You tell the printer: "The name starts with a B. I'll tell you the rest later." The printer shakes its head. It only prints whole words. Later, you want your blue sticker, and it isn't there.
   - _Advanced:_ **Tailwind reads, but it doesn't calculate.** In the file, it says `bg-${colour}-600`. The name `bg-blue-600` isn't in there anywhere, so there was no rule _(tried out)_. **The HTML looks right.** In the browser, the button had the class `bg-blue-600`, and the background was transparent _(tried out)_. **Nobody tells you.** There was no message, neither while building nor in the browser _(tried out)_. **Sometimes it works by luck.** When another file had the whole name, the button was blue _(tried out)_. Then somebody tidies up that file, and your button is bare. **Some folders aren't read at all.** Tailwind leaves out `node_modules`, and everything in `.gitignore`. For a library with its own classes, you add the folder with `@source` _(Tailwind)_.
   - _Example:_

     ```text
     const code = "`bg-${colour}-600`";
     const found = (name) =>
       code.includes(name);

     found("bg-blue-600"); // false
     ```

   - _Everyday example:_ a shopping list that says "something for the cake". Nobody knows what to buy.
   - _Terms:_ Build time · Utility class

2. **Write whole names.**
   - _Scene:_ Mia writes a small list (at the Page code: “two whole names”). Tailwind finds both (at Tailwind CSS: “those I can read”), and prints both (at the Finished CSS: “blue and orange”). Which one the button needs is decided later. Now it's there (at the Zoo page: “there’s my blue ✓”).
   - _Beginner:_ Now your note says: "blue" and "orange". The printer can read that, and prints them both. Later you choose one. It's already in your box!
   - _Advanced:_ **Write a table.** The documentation recommends it as well _(Tailwind)_. `plenty` stands for `bg-blue-600`, and `few` for `bg-orange-500`. Both names are in the code as a whole, and both rules were printed _(tried out)_. **This website does it like that, too.** Its `Button` has a whole list of names for every kind _(this app)_. **For a value from a database, use a CSS variable.** The page sets it in a `style` attribute _(Tailwind)_, and `w-(--n)` became `width: var(--n)` _(tried out)_. See CSS-in-JS, step 6. **You can also order a class.** `@source inline("bg-green-700")` printed it, although nobody used it _(tried out)_. That's for names that really come from somewhere else. **How do you notice it?** The class is there in the browser's tools, but no rule belongs to it _(general)_.
   - _Example:_

     ```text
     const LOOK = {
       plenty: "bg-blue-600",
       few: "bg-orange-500",
     };
     const left = 3;

     LOOK[left < 5 ? "few" : "plenty"];
     // "bg-orange-500"
     ```

   - _Everyday example:_ you tick what you want on a menu. The kitchen can read that at once.
   - _Terms:_ Utility class · CSS variable

### No sticker fits (branches from step 3)

This scenario has two steps.

1. **Cut your own.**
   - _Scene:_ The zoo is having a party (at the Page code: “purple, for the party”). That purple isn't on the list (at the Theme: “I don’t have that one”). Kai writes the colour into the name (at the Page code: “then I cut my own”), and Tailwind makes the sticker (at Tailwind CSS: “cut to order!”). The button is ready for the party (at the Zoo page: “purple, just this once ✓”).
   - _Beginner:_ There's no sticker in party purple. Never mind! You take a pair of scissors and cut one yourself. That's fine for one party.
   - _Advanced:_ **Square brackets take any value.** `bg-[#7e3f8f]`, `w-[37px]` and even `top-[calc(50%-4px)]` worked _(tried out)_. **It's a normal class,** so `hover:` and `md:` work with it as well _(tried out)_. **It's for exceptions:** a picture that has to sit in one exact place, or a value from another program _(general)_. **Check the steps first.** `p-13` and `p-4.5` worked without any brackets. Only `p-4.3` didn't _(tried out)_. **Each value makes a rule of its own.** Five different widths gave five rules, so that the file grew with each one _(tried out)_.
   - _Example:_

     ```text
     const inside = /\[(.+)\]/;
     const name = "bg-[#7e3f8f]";

     name.match(inside)[1]; // "#7e3f8f"
     ```

   - _Everyday example:_ a shelf with one odd corner. You saw one board to fit, and not all of them.
   - _Terms:_ Arbitrary value · Utility class

2. **Three purples.**
   - _Scene:_ The party is over, but the purple has stayed. And now there are more of them (amber, at the Zoo page: “three kinds of purple?!”). How did that happen? (at the Page code: “typed again each time”). So the colour gets a name and a place on the list (at the Theme: “I call it party”). Now one sticker is enough (at Tailwind CSS: “one will do”), and all the buttons match (at the Zoo page: “one purple for all ✓”).
   - _Beginner:_ Three children cut their own purple stickers. One is dark, one is light, and one is a bit pink. Oh dear! So you write "party purple" on the list. Now the printer makes them, and they're all the same.
   - _Advanced:_ **Once is an exception, three times is a rule.** When the same value is there again and again, it belongs in the theme _(general)_. **One line is enough.** `--color-party: #7e3f8f` makes `bg-party`, `text-party` and `border-party` _(tried out)_. **It works for sizes, too.** With `--container-ticket: 37px`, there was `w-ticket` and `max-w-ticket`. With `--spacing-ticket`, it also worked for padding _(tried out)_. **Name it after its job,** and not after its colour. Then the party can be green next year _(general)_. See Design Tokens. **Look for brackets now and then.** Search your code for `-[#`, and you'll find the colours that aren't on the list _(general)_.
   - _Example:_

     ```text
     const cut = ["#7e3f8f", "#8a4a7f",
       "#6a3a9a"];
     const named = cut.map(() => "party");

     new Set(cut).size; // 3
     new Set(named).size; // 1
     ```

   - _Everyday example:_ everybody mixes their own orange squash, and every glass tastes different. With one jug for all, it's the same.
   - _Terms:_ Theme · Design token · Arbitrary value

---

## Components

### Page code (sticker-code)

- **Purpose:**
  - _Beginner:_ here you write down which stickers go on the button.
  - _Advanced:_ the HTML or the components of a page, with their class names. Tailwind reads these files as text.
- **Technologies:** HTML; React; Vue.

### Button part (button-part)

- **Purpose:**
  - _Beginner:_ a stamp with all the stickers on it. You use it again and again.
  - _Advanced:_ a component that keeps the list of classes in one place. It can also tidy up when two classes want the same thing.
- **Technologies:** React; class-variance-authority; tailwind-merge.

### Theme (sticker-theme)

- **Purpose:**
  - _Beginner:_ the list with all the colours and sizes that the printer knows.
  - _Advanced:_ CSS variables inside `@theme`. They decide which classes there are, and what they mean.
- **Technologies:** `@theme`; CSS variables; design tokens.

### Tailwind CSS (printer)

- **Purpose:**
  - _Beginner:_ the printer with the huge sticker book. It only prints what you need.
  - _Advanced:_ a build tool. It looks for class names in your files, and writes a rule for each one that it knows.
- **Technologies:** Tailwind CSS; Vite; PostCSS; Turbopack.

### Finished CSS (sticker-sheet)

- **Purpose:**
  - _Beginner:_ the printed sheet. Every sticker is on it just once.
  - _Advanced:_ a normal CSS file, with layers for the theme, the base and the utilities. Its order decides which rule wins.
- **Technologies:** CSS; cascade layers.

### Zoo page (sticker-page)

- **Purpose:**
  - _Beginner:_ the page where you buy tickets, on a computer.
  - _Advanced:_ the browser only sees classes and a CSS file. It doesn't know that Tailwind made them.
- **Technologies:** HTML; CSS; Next.js.

### Zoo on a phone (sticker-phone)

- **Purpose:**
  - _Beginner:_ the same page on a small screen.
  - _Advanced:_ the same HTML and the same CSS. Rules with a width don't count here, because the screen is too narrow. The page needs the viewport meta tag for that.
- **Technologies:** media queries; the viewport meta tag.

## Glossary (all terms used above)

Arbitrary value · Breakpoint · Build time · Bundle · Cascade · Cascade layer · Class · Component · Compression · CSS variable · Design token · Media query · Mobile-first · Preflight · Theme · Utility class · Variant

## Measured (Tailwind CSS 4.3.3, in Chromium, 2027-01-02)

| What                                                       | What happened                                                            |
| ---------------------------------------------------------- | ------------------------------------------------------------------------ |
| `bg-blue-600 rounded-full px-4`                            | three rules with one line each; 16 px at the sides                       |
| Heading, list and button with Preflight                    | 32 px to 16 px, and no longer bold; no dots; transparent                 |
| The rules for 1, 10 and 500 buttons                        | 166 characters each time                                                 |
| The whole file without a class, and with the button        | 4,614 and 4,880 bytes; compressed 1,520 and 1,629                        |
| A class name in a comment; the words "hidden" and "flex"   | printed                                                                  |
| `bg-blu-600 rounded-ful`                                   | no rule, no message                                                      |
| A class added in the browser                               | no rule                                                                  |
| `--color-brand` in the theme, and without it               | `bg-`, `text-` and `border-brand`; nothing                               |
| `--spacing: 5px`                                           | `p-4` is 20 px instead of 16                                             |
| `p-13`, `p-4.5`, `p-4.3`                                   | a rule, a rule, nothing                                                  |
| `hover:` with a mouse, and after a tap on a phone          | blue; stayed the same                                                    |
| `dark:` with a dark device; with its own `@custom-variant` | black; goes by the mark on the page                                      |
| `w-full md:w-auto` at 767 and 768 px                       | full width; small                                                        |
| `bg-blue-600` and `bg-orange-500`, in both orders          | orange both times; with `bg-amber-500`, blue both times                  |
| `p-2 px-4`, in both orders                                 | 8 px and 16 px                                                           |
| `bg-blue-600!` with `bg-orange-500`                        | blue                                                                     |
| `cn("bg-orange-500", "bg-blue-600")` (this app)            | `bg-blue-600`                                                            |
| A normal rule; the same one in `@layer base`               | wins over the class; loses                                               |
| A normal rule, and Tailwind imported with `important`      | the class wins                                                           |
| Ten buttons with the list, and with one short class        | 82 and 54 bytes, compressed                                              |
| `bg-${colour}-600`; with the whole name in another file    | no rule, transparent; blue                                               |
| `@source inline("bg-green-700")`                           | printed without being used                                               |
| `w-[37px]`, `bg-[#2563eb]`, `top-[calc(50%-4px)]`          | worked                                                                   |
| Five different widths in brackets                          | five rules                                                               |
| `--container-ticket: 37px`; `--spacing-ticket`             | `w-ticket`, `max-w-ticket`; `w-ticket`, `p-ticket`                       |
| `prefix(tw)`; without Preflight                            | `tw:bg-blue-600` works, `bg-blue-600` doesn't; the heading kept its look |
| All the CSS of this website                                | 93,147 bytes; 15,510 compressed                                          |

**How it was measured:** a small program written for this lesson, on this computer, with the version of Tailwind CSS that this website uses. It was read in Chromium only. Version 3 wasn't tried out.

## Review

1. **Sources.** Almost everything was tried out with the version this website uses. Six pages of Tailwind's documentation were read, and the script was corrected with them. What's marked _(general)_ is common knowledge without a page behind it. _Recommended._

2. **The story:** a huge catalogue of stickers, and a printer that only prints what's used. It explains the two things that matter most: many small classes, and a small file. _Recommended._

3. **Real class names on the board.** `bg-blue-600` is what people really write, so the lesson doesn't invent easier ones. The badges say in plain words what they do. _Recommended._

4. **The sheet shows Tailwind's real order.** It looks a bit odd, because "round" comes before "blue". But step 7 depends on it. _Recommended._

5. **Step 7 follows the documentation.** First: only write the one you want, or offer a prop. Then: a helper such as `cn`. The board shows the helper, because that's easier to see. _Recommended._

6. **Step 8 has no winner.** It says when it fits, when it doesn't, and what it costs. And it shows the trap when you move over: an old rule wins. _Recommended._

7. **This website as an example:** its button, its helper, its own way of doing `dark:`, and the 15 KB for all its CSS. I'll measure that number again at the end. _Recommended._

8. **New drawings:** seven, in a file of their own. The browser frame and the penguin are shared with earlier lessons. The board itself doesn't change. _Recommended._

9. **Boundaries:** CSS Architecture, CSS Modules, CSS-in-JS, CSS Variables, Design Tokens, Theming, Component Libraries and Responsive Design get one-line pointers at most. Words to search for: "utility classes", "utility-first", "tailwind", "tailwind-merge", "Preflight" and "arbitrary values". _Recommended._

10. **Not covered** (one line at most, or not at all): how to install it, moving from version 3 to 4, writing your own utilities with `@utility`, plugins, `group-` and `peer-`, and ready-made kits such as shadcn/ui. _Recommended._
