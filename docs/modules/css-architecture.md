# Module script: CSS Architecture, "Notes for the painter"

- **Status:** approved at Checkpoint 1 on 2026-12-30, with all ten review items. Built in English and Sinhala, Phase 7.
- **Plan approved** 2026-12-30, with all eight decisions:
  - a 2D board ([ADR-0013](../adr/0013-2d-board-second-visual-window.md)): it shows which rule won, and which ones lost;
  - the story is a painter with a lot of notes, and some of them disagree;
  - seven parts: four piles of rules, the browser, and two pages;
  - the main answer is layers and simple class names, because they work with any tool;
  - `!important`: "rarely, and for a reason", not "never";
  - this website is a real example;
  - a tryout with small pages of our own in Chromium, and no new package;
  - one-line pointers, not lessons, for the neighbouring concepts.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **Chromium**: `.playwright-mcp/csa-tryout/`. Two complete runs gave the same results. _(this app)_ is the code of this website.
- **Fact check done** (2026-12-30), against four public pages, all _(MDN)_: [Introduction to the CSS cascade](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction), [Specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity), [`@layer`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer) and [`@scope`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@scope). The fifth, getbem.com, now leads to an unrelated website and wasn't used, so what's said about BEM is marked _(general)_.

## Changes from the plan

- **The browser has a drawing of its own.** It lists the rules that fit, with a tick for the winner and a line through the losers, as in a browser's developer tools. So the lens is only needed in step 4.
- **The boxes are stacked in their order:** helpers on top, base rules at the bottom.
- **Box 0** is in step 8, for the old rules. It sits under the base rules.
- **From the tryout:**
  - with `!important`, the order of the boxes turns around. So an old rule that shouts wins, even if the new one shouts, too. That's now the turning point of step 8;
  - rules that nobody uses are easy to find, but a rule for `:hover` was on that list by mistake;
  - naming the order of the boxes only helps if it comes first.
- **From the pages:**
  - MDN is stricter about `!important` than the plan: use it sparingly, if ever, and add a comment. Step 3 says so now;
  - an important rule that you can't remove can be beaten from an even lower layer. We tried it, and it's in step 8;
  - `@scope` only works in all big browsers since March 2026, and it doesn't stop what's inherited.

---

## Learning objectives

After this module, the learner can:

1. Explain why a small change in CSS can change other pages.
2. Say which of two rules wins, and why.
3. Explain why `!important` leads to more `!important`.
4. Give each piece one clear class name.
5. Put rules in layers, so that the layer decides first.
6. Say which rule belongs in which layer.
7. Choose a way to keep rules inside one part.
8. Tidy up an old page step by step, without breaking it.

## The running example

| Thing        | Value (illustrative)                                                     |
| ------------ | ------------------------------------------------------------------------ |
| The pages    | "Penguins" and "Lions", on the zoo's website. They share their CSS       |
| The button   | "Tickets", blue on both pages. The penguins would like to have it orange |
| The names    | `card`, `card__title`, `card__button`, `card__button--sale`              |
| The boxes    | 4 helpers, 3 parts, 2 library, 1 base, and 0 for old rules               |
| The library  | A calendar with a grey button, "Dates"                                   |
| Old rules    | 212, and 140 after the first tidying up                                  |
| In the story | A painter, and the notes that tell them what to paint                    |

## The scene

A 2D board, 960 × 560. On the left are the rules, in the middle is the browser, and on the right are the pages.

| Part          | Drawing       | Looks                                                                                                        | Role                    |
| ------------- | ------------- | ------------------------------------------------------------------------------------------------------------ | ----------------------- |
| Helper rules  | helper-rules  | box 4, loose with orange, shouting, box 4 with orange, box 3, empty                                          | CSS                     |
| Part rules    | part-rules    | box 3, loose, one exact rule, two exact rules, shouting, one name twice, fenced, calendar, box 4, empty      | CSS                     |
| Library rules | library-rules | box 2, loose, empty                                                                                          | CSS from a package      |
| Base rules    | base-rules    | box 1, loose, blue, orange, too exact, too exact in box 1, with old rules, old and shouting, fewer old rules | CSS                     |
| Browser       | verdict       | the winner and the losers, for each step                                                                     | Decides which rule wins |
| Penguins page | penguins-page | orange, blue, teal, wide, wrong header, fenced, grey calendar button, orange calendar button                 | Website                 |
| Lions page    | lions-page    | blue, orange, orange header, fenced, old, old with a new button                                              | Website                 |

**Lines:** each of the four piles of rules → Browser; Browser → Penguins page; Browser → Lions page.

The colours on the board belong to the example, and stay the same in both themes of this website.

---

## Chapter 1: Who wins?

### Step 1. A small change, a big surprise

**Scene:** Tomorrow, there's a party for the penguins (at the Penguins page: “fish day! orange, please”). Kai finds the note for the buttons, and changes it (at the Base rules: “orange, then!”). The browser reads the note and does what it says (at the Browser: “all buttons? all of them”). The penguins' button is orange (at the Penguins page: “pretty! ✓”). But so is the lions' button (amber, at the Lions page: “why me, too?!”).

#### Beginner

> A painter paints your house. They do exactly what's on the notes. You only want the door of your room to be orange. But on the note, it says: "All doors: orange." When you come home, every door is orange. Even the one to the bathroom!

> **Like in real life:** you call "Children, come and eat!" Then all the children in the playground come, and not only yours.

#### Advanced

> - **CSS is global.** A rule counts for everything its selector fits, on every page that loads it _(general)_.
> - **One file, two pages.** We changed one word in a shared file, and the button was orange on both pages _(tried out)_.
> - **You can't see it in the rule.** `.button` doesn't say who uses it. So people don't dare to change it, and write a new rule instead _(general)_.
> - **That's how CSS grows.** Every new rule can meet all the others. With 10 rules, there are 45 pairs, and with 1,000 rules, there are 499,500 _(worked out)_. Most pairs never meet, but nobody knows which ones do _(general)_.
> - **That's what CSS architecture is for:** a few agreements about names, places and order, so that you can guess what a change will do _(general)_.

> **Example:**
>
> ```text
> const css = { button: "blue" };
> const pages = ["penguins", "lions"];
> css.button = "orange";
>
> pages.map(() => css.button);
> // ["orange","orange"]
> ```

**Terms:** Global CSS · Selector

### Step 2. The more exact note wins

**Scene:** All buttons are blue again. This time, Kai writes a second note (at the Part rules: “only for the penguins”). Now there are two for the same button (at the Browser: “two notes fit”). Which one counts (at the Browser: “the more exact one wins”)? The penguins get their colour (at the Penguins page: “orange ✓”), and the lions keep theirs (at the Lions page: “still blue ✓”). But Mia has another idea, and writes a note that's just as exact (at the Part rules: “no, teal!”). What now (at the Browser: “equal? the last one!”)? So the button is teal (at the Penguins page: “teal? well, all right”).

#### Beginner

> On one note, it says: "All doors: blue." On another one: "The kitchen door: orange." The painter thinks: the second one is more exact, so the kitchen door will be orange. And if two notes both say "the kitchen door"? Then the painter takes the one they read last.

> **Like in real life:** at school, it says "Please walk." But at the sports hall, it says "You may run here." In the sports hall, you're allowed to run.

#### Advanced

> - **How exact a selector is has a name:** specificity. The browser counts three things: ids, then classes, then tags. Things like `:hover` count as a class (MDN).
> - **The first difference decides.** One id won against ten classes _(tried out)_. It isn't a sum: the browser compares one column after the other (MDN).
> - **The exact one wins from anywhere.** `.penguins .button` was written before `.button`, and still won _(tried out)_.
> - **Only if it's a tie, the last rule wins.** The order of the names in `class="a b"` made no difference _(tried out)_.
> - **`:where()` counts as nothing.** With an id inside, it still lost against one class _(tried out)_. That's good for CSS that others should be able to change easily (MDN).
> - **A `style` attribute beats every selector.** It even won against an id _(tried out)_.
> - **All of this together is the cascade.** Step 3 and step 5 add two more questions, and the browser asks both of them before this one (MDN).

> **Example:**
>
> ```text
> const a = [0, 2, 0]; // two classes
> const b = [0, 1, 0]; // one class
> const i = a.findIndex((n, k) =>
>   n !== b[k]);
>
> a[i] > b[i]; // true
> ```

**Terms:** Specificity · Cascade · Source order

### Step 3. Shouting

**Scene:** Kai still wants orange, and tries a short note (at the Helper rules: “just make it orange”). But that doesn't help (at the Browser: “that’s not exact enough”). So Kai gets loud (at the Helper rules: “ORANGE!!!”). And it works (at the Browser: “shouting wins”)! Then Mia sees the page, and shouts back (at the Part rules: “TEAL!!!”). Now the browser is back where it started (at the Browser: “both shout? exact wins”). And the next one will have to shout, too (amber, at the Penguins page: “it’s so loud in here”).

#### Beginner

> Your note says "orange". The painter doesn't take it. So you write in huge letters: "ORANGE!!!" Now they do. But then your brother writes: "GREEN!!!" Now there are two huge notes, and nobody reads the small ones any more. That's no good!

> **Like in real life:** when one person in a room gets loud, the others get louder, too. In the end, everybody shouts, and nobody understands anything.

#### Advanced

> - **`!important` goes first.** The helper with one class lost. With `!important`, it won against two classes, and even against a `style` attribute _(tried out)_.
> - **If both shout, it's the same as before.** Then the more exact one won again _(tried out)_. Nothing is solved, and both are harder to change now _(general)_.
> - **It's a sign.** Somebody couldn't change the other rule, or didn't dare to _(general)_.
> - **Use it sparingly, if ever, and write down why** (MDN). This website uses it to calm down animations for people who want less motion _(this app)_.
> - **Helpers are a borderline case.** A rule such as `hide` should always win. Steps 5 and 6 show how that works without shouting.
> - **Count them.** In this website's finished CSS, `!important` is there 22 times. Many of those override a finished component _(this app)_. So we're not perfect, either.

> **Example:**
>
> ```text
> const rules = [
>   { by: "Helpers", loud: 1, w: 1 },
>   { by: "Parts", loud: 1, w: 2 },
> ];
> const best = rules.toSorted((a, b) =>
>   b.loud - a.loud || b.w - a.w)[0];
>
> best.by; // "Parts"
> ```

**Terms:** !important · Specificity

---

## Chapter 2: Rules that don't fight

### Step 4. Names that belong together

**Scene:** Enough! Kai throws the loud notes away, and starts again (at the Part rules: “one name for each piece”). The lens shows them on the page (at the Penguins page: “every piece has a name”). Now, no note is more exact than the others (at the Browser: “all equally exact”). The penguins' button also has the name for the sale (at the Penguins page: “sale: orange ✓”). The lions' button doesn't (at the Lions page: “no sale: blue ✓”).

#### Beginner

> You don't write "the door next to the window behind the sofa" any more. You put a little sign on each door: "Kitchen". "Bathroom". And on the notes, you only write that name. Now every note is short, and the painter finds the right door at once.

> **Like in real life:** at nursery, every coat hook has a picture. Yours is the duck. So nobody has to say "the third hook from the left".

#### Advanced

> - **One class for each piece, and one class in each rule.** Then all rules are equally exact, and it's easy to see which one counts _(general)_.
> - **BEM is a well-known way to name them:** block, element, modifier. `card` is the block, `card__button` a piece of it, and `card__button--sale` a special version _(general)_.
> - **The special one comes later.** The button has both names. When we wrote the rule for the sale first, the button stayed blue _(tried out)_.
> - **Don't describe the way there.** `.note .title` also changed the title of a tooltip inside the note. `.note__title` only changed its own _(tried out)_.
> - **It's only an agreement.** The browser doesn't check the names. Two teams can still have the same idea. See step 7.
> - **Long names have a price.** Some teams use a short list of ready-made classes instead. See Tailwind CSS.

> **Example:**
>
> ```text
> const name = (b, e, m) =>
>   b + (e ? "__" + e : "") +
>   (m ? "--" + m : "");
>
> name("card", "button");
> // "card__button"
> name("card", "button", "sale");
> // "card__button--sale"
> ```

**Terms:** BEM · Specificity · Source order

### Step 5. Boxes with an order

**Scene:** Somebody has written a very exact note for the basics, and it wins (at the Browser: “base is more exact”). The penguins aren't happy (amber, at the Penguins page: “where’s my orange?”). Kai doesn't touch the note. Instead, all notes go into boxes with a number. The basics are number one (at the Base rules: “box 1, at the bottom”). The parts are higher up (at the Part rules: “box 3”). And the helpers are at the top (at the Helper rules: “box 4, on top”). From now on, the browser asks something else first (at the Browser: “first: which box?”). How exact a note is only counts inside a box (at the Browser: “only then: how exact?”). Box 3 is higher than box 1 (at the Penguins page: “orange again ✓”).

#### Beginner

> You get three boxes for your notes, and put a number on each. The painter always starts with the highest number. Is there a note for this door? Then that one counts, and they don't even look in the other boxes. It doesn't matter how long or how exact the notes down there are.

> **Like in real life:** Mum says "You can have an ice cream." Your little brother says "No, you can't, not a strawberry one in a cone on a Tuesday!" That was very exact. But Mum counts first.

#### Advanced

> - **In CSS, a box is called a layer:** `@layer base { … }`. If two rules are in different layers, the later layer wins. It works in all big browsers since March 2022 (MDN).
> - **The layer beats how exact a rule is.** One class in `parts` won against `main .card button` in `base`, and even against an id _(tried out)_.
> - **One line at the top gives the order:** `@layer base, library, parts, helpers;`. The last one is the strongest (MDN).
> - **No layer is the highest place.** A rule outside won against an id in a layer _(tried out)_. See the scenario "The library wins".
> - **With `!important`, it's the other way round.** When both shouted, `base` won against `parts` _(tried out)_. That way, a lower layer can protect what it really needs (MDN).
> - **This website has layers, too:** theme, base, components and utilities, from Tailwind CSS. One rule is outside on purpose: Sinhala needs more space between its lines. It wins over the sizes from the utilities, with 1.8 instead of 1.38 to 1.6 _(this app)_.

> **Example:**
>
> ```text
> const order = ["base", "parts"];
> const n = (r) => order.indexOf(r.at);
> const rules = [
>   { at: "base", w: 3 },
>   { at: "parts", w: 1 },
> ].toSorted((a, b) =>
>   n(b) - n(a) || b.w - a.w);
>
> rules[0].at; // "parts"
> ```

**Terms:** Cascade layer · Cascade · Specificity

### Step 6. What goes in which box?

**Scene:** Four boxes, and a lot of notes. Where does each one go? At the bottom is what counts everywhere (at the Base rules: “text, links, headings”). Then comes what Kai hasn't written (at the Library rules: “what others made”). Then the pieces of the zoo's pages (at the Part rules: “buttons, cards, menus”). And at the top are very small notes (at the Helper rules: “one little job each”). The penguins would like a wide button, only this once. The helper is in the highest box, so it's enough to ask (at the Browser: “nobody has to shout”). Only this one button gets wider (at the Penguins page: “wide, only here ✓”).

#### Beginner

> You tidy up your notes. "All walls: white" goes to the bottom, because it's for the whole house. "Kitchen cupboard: yellow" goes in the middle. And at the very top is a tiny note: "Leave this one open!" You only use it now and then. But when you do, it should really count.

> **Like in real life:** you get dressed from the inside out. First the vest, then the jumper, then the jacket. If you put the vest on last, it looks funny.

#### Advanced

> - **From "everywhere" to "only here":** base rules for tags, then libraries, then your own parts, then helpers _(general)_. One well-known form of this idea is ITCSS _(general)_.
> - **Base rules should be few and simple.** They're for plain tags such as `a` or `h1` _(general)_.
> - **A helper has to win.** Without layers, a card with two classes stayed visible, although it had the class `hidden`. With layers, it was gone _(tried out)_.
> - **Three times the same helpers?** Then it's probably a new version of the part, such as `card__button--wide` _(general)_. If you have the same colours or distances again and again, see Design Tokens.
> - **Keep the CSS near the part.** The rules for the card can be next to the card's code. The layer says how strong they are, no matter where the file is _(general)_.
> - **You don't need exactly four.** Three can be enough for a small site _(general)_. What matters is that everybody knows the order.

> **Example:**
>
> ```text
> const boxes = {
>   base: "a, h1, p",
>   library: "calendar.css",
>   parts: ".card, .menu",
>   helpers: ".hide, .wide",
> };
>
> Object.keys(boxes).at(-1);
> // "helpers"
> ```

**Terms:** Utility class · Cascade layer

---

## Chapter 3: In a big project

### Step 7. Rules that stay at home

**Scene:** Two teams work on the zoo's website now. Both have a header, and both have chosen the same name for it (at the Part rules: “two notes for header”). Same box, equally exact (at the Browser: “header? the last one!”). The lions wrote theirs last (at the Lions page: “orange, as I like it”). But the penguins have the same name on their page (amber, at the Penguins page: “that’s not my header!”). So each note gets a fence (at the Part rules: “a fence around each”). Now it only counts inside (at the Browser: “whose header? I see!”). The penguins have their colour back (at the Penguins page: “blue again ✓”), and the lions keep theirs (at the Lions page: “still orange ✓”).

#### Beginner

> In your room, there's a "bed". In your sister's room, there's a "bed", too. The painter reads "bed: orange", and paints both. So you write on the note: "Only in my room!" Now the door is like a fence. Your notes stay with you, and your sister's stay with her.

> **Like in real life:** there are two children called Sam in two classes. If the teacher calls "Sam!" in their own classroom, only one looks up.

#### Advanced

> - **There are four kinds of fences.** They differ in who builds them, and how high they are:
> - **An agreement.** With BEM, the team puts its name in front, such as `lions-header`. It costs nothing, but nobody checks it _(general)_.
> - **A tool.** CSS Modules makes a new name out of `header` for each file. Ours became `._2Bsd-a_header` and `.FiIhAa_header` _(tried out)_. See CSS Modules and CSS-in-JS.
> - **The browser, with `@scope`.** `@scope (.penguins)` only looks inside. With `to (.slot)`, it even stops before a part that belongs to somebody else _(tried out)_. It works in all big browsers since March 2026, so older ones don't know it. And things that are inherited, such as a text colour, still get out (MDN). If two fences are inside each other, the nearer one wins. With `.light p` and `.dark p`, the last one won instead _(tried out)_.
> - **A wall: Shadow DOM.** A rule for `p` from outside didn't get in. But the size of the text did, and so did a CSS variable _(tried out)_. See Shadow DOM.
> - **Choose the lowest fence that's enough.** The higher it is, the harder it gets to change something from outside on purpose _(general)_. If several apps share one page, see CSS Isolation.

> **Example:**
>
> ```text
> const own = (file, name) =>
>   `${name}_${file}`;
>
> own("penguins", "header");
> // "header_penguins"
> own("lions", "header");
> // "header_lions"
> ```

**Terms:** Scope · CSS Modules · Shadow DOM

### Step 8. Tidying up an old page

**Scene:** The lions' page is really old (amber, at the Lions page: “I’m from 2015”). Kai doesn't throw it away. All its notes go into one more box, under all the others (at the Base rules: “old notes? box 0!”). The page looks exactly the same (at the Lions page: “same as ever ✓”). Now it gets its first new button (at the Part rules: “a new button for you”). But it doesn't show up (amber, at the Browser: “an old note shouts!”). When notes shout, the lowest box wins, of all things. So Kai makes the old note quiet (at the Base rules: “hush! no shouting”). And then it's simple again (at the Browser: “box 3 beats box 0”). There it is (at the Lions page: “my first new button ✓”). And the old notes for it can go (at the Base rules: “72 fewer already ✓”).

#### Beginner

> Your toy box is a mess. If you tip it all out, you won't be finished tonight! So you do it differently. The old box goes under the bed, and you put up a new shelf. Every day, you put one toy on the shelf. And one day, the box under the bed is empty.

> **Like in real life:** when a road is repaired, they don't close the whole town. They do one side first, and the cars use the other.

#### Advanced

> - **A layer for everything old, at the very bottom.** The old rules still decide among themselves as before. In our test, nothing changed on the page _(tried out)_. Check that first, before you change anything else.
> - **Then every new rule wins,** even with one short class name _(tried out)_. You don't have to be more exact than the old ones any more.
> - **Except against `!important`.** An old rule that shouted won, even when the new one shouted, too. That's because the order of the layers turns around _(tried out)_. So take the shouting out of the old rules first. If you can't, one more layer below the old one can shout even louder _(tried out)_.
> - **What can go?** The browser can tell you which rules a page hasn't used. Ours found the right one. But a rule for `:hover` was on the list as well, only because nobody had moved the mouse there _(tried out)_. Menus, errors and other pages can be on it, too _(general)_.
> - **Small steps, and pictures.** Replace one part, compare it with a picture from before, and delete its old rules at the same time _(general)_. See Visual Regression Testing.
> - **Close the old box.** Let a linter complain if somebody adds a rule there, or a new `!important` _(general)_. See Strangler Fig Pattern.

> **Example:**
>
> ```text
> const order = ["old", "parts"];
> const winner = (loud) =>
>   loud ? order[0] : order.at(-1);
>
> winner(false); // "parts"
> winner(true); // "old"
> ```

**Terms:** Legacy CSS · Unused CSS · !important

---

## Scenarios

### The library wins (branches from step 5)

This scenario has two steps.

1. **The grey button.**
   - _Scene:_ the penguins get a calendar. Kai doesn't build it, but takes one from a library (at the Library rules: “here’s your calendar!”). Only its button should look like the zoo (at the Part rules: “its button? orange”). That note is in box 3. But the browser has a surprise (at the Browser: “no box? that wins!”). The button is as grey as before (amber, at the Penguins page: “why is it grey?”). Kai's notes are in boxes, and the library's aren't (red, at the Library rules: “not in a box ✗”).
   - _Beginner:_ You've sorted all your notes into boxes. Then a visitor comes, and puts a note on the table. The painter sees that one first. It's right there on the table! So they take it, and don't even open your boxes.
   - _Advanced:_ **A rule without a layer beats every layer.** The library only had a simple rule for buttons, and it still won against our class in `parts` _(tried out)_. **That's on purpose.** So an old page can start to use layers, and its other rules still count _(general)_. All normal rules in layers are weaker than the ones outside (MDN). **It often happens with the first layer.** You sort your own rules, and suddenly the library is stronger than you _(general)_. **Shouting would work here,** but that's how step 3 started. **Look it up in the developer tools.** They show which layer a rule comes from, and which ones lost _(general)_.
   - _Example:_

     ```text
     const boxes = ["library", "parts"];
     const rank = (box) => box
       ? boxes.indexOf(box)
       : boxes.length;

     rank("parts"); // 1
     rank(); // 2
     ```

   - _Everyday example:_ everybody waits in the queue at the baker's. One person just walks to the counter, and gets their bread first.
   - _Terms:_ Unlayered rule · Cascade layer

2. **A box for the library.**
   - _Scene:_ Kai can't change the library. But Kai can say where its notes go (at the Library rules: “me? into box 2”). Now it's easy for the browser (at the Browser: “box 3 beats box 2”). The calendar looks like a part of the zoo (at the Penguins page: “now it fits in ✓”).
   - _Beginner:_ You say to the visitor: "Please put your note in this box here!" Now everything's in a box again. The painter starts at the top, and your note is above the visitor's. So yours counts.
   - _Advanced:_ **The layer is given when you load it:** `@import url("calendar.css") layer(library);`. After that, one class was enough for the orange button _(tried out)_. **It has to be at the top.** Only `@charset` and lines such as `@layer library, parts;` may come before an `@import` (MDN). **A `<link>` can't do that.** It has no attribute for a layer _(general)_. **Libraries can bring their own layers.** Then you only put them in the right order _(general)_. **Watch out for its `!important`.** In a lower layer, it's stronger than yours (MDN). **If there's an official way, take that first,** such as a CSS variable or a setting _(general)_. See Component Libraries.
   - _Example:_

     ```text
     const boxes = ["library", "parts"];
     const rank = (box) =>
       boxes.indexOf(box);

     rank("library"); // 0
     rank("parts"); // 1
     ```

   - _Everyday example:_ guests are welcome. But they take off their shoes at the door, like everybody else.
   - _Terms:_ @import · Cascade layer

### In another order (branches from step 6)

This scenario has two steps.

1. **Who came first?**
   - _Scene:_ the penguins' page loads two files. First the parts (at the Part rules: “I’m here first”), then the helpers (at the Helper rules: “and I’m second”). Nobody has given the browser an order, so it goes by when they came (at the Browser: “later means stronger”). That works out well (at the Penguins page: “orange ✓”). On the lions' page, the files arrive the other way round. The helpers are quicker (at the Helper rules: “this time, I’m first”), and the parts come after them (at the Part rules: “then I’m second”). So the boxes get other numbers (at the Browser: “so parts are on top”). It's the same button, and the same notes (amber, at the Lions page: “but I should be orange”).
   - _Beginner:_ Your boxes don't have numbers yet. The painter says: "I'll just put them down as they come. The last one goes on top." On Monday, the small box comes last. On Tuesday, the big one does. And so, on Tuesday, your house looks different. But you didn't change a single note!
   - _Advanced:_ **Without a given order, a layer's place depends on when it first appears.** The first one is the weakest (MDN). When `helpers` came first, `parts` won _(tried out)_. **It's the same without layers.** Two rules that are equally exact, and the file that comes later wins _(tried out)_. **How can the order change?** If each page only loads the CSS it needs, the order may depend on which page you opened first _(general)_. See Code Splitting. **It's hard to find,** because it works on your computer, and only fails on some ways through the website _(general)_.
   - _Example:_

     ```text
     const layers = new Set();
     ["helpers", "parts"].forEach((l) =>
       layers.add(l));

     [...layers].at(-1); // "parts"
     ```

   - _Everyday example:_ if you put your shoes on first and then your socks, it's the same shoes and the same socks. But it doesn't work.
   - _Terms:_ Source order · Code splitting

2. **The order comes first.**
   - _Scene:_ this time, the browser asks before it starts (at the Browser: “tell me the order first”). Kai writes it down in one line, and that's the first one to arrive (at the Browser: “helpers are 4. noted!”). Then the files come, and once again, the helpers are quicker (at the Helper rules: “I’m first again”). But now that doesn't matter (at the Browser: “helpers? still 4 ✓”). And the lions have what they wanted (at the Lions page: “orange ✓”).
   - _Beginner:_ Before the painter comes, you write the numbers on the boxes. One, two, three, four. Now they can arrive in any order. The painter looks at the numbers, and puts them in the right place.
   - _Advanced:_ **One line, before everything else:** `@layer base, library, parts, helpers;`. After that, both orders gave the same result _(tried out)_. **It has to come first.** At the end of the CSS, the same line changed nothing _(tried out)_. **On every page.** So put it in the file that every page loads first, or right in the HTML _(general)_. **Inside a layer, the order still counts.** Two parts shouldn't set the same thing on the same piece _(general)_. **A test can help.** Open the pages in different orders, and compare the pictures _(general)_. See Visual Regression Testing.
   - _Example:_

     ```text
     const layers = new Set(
       ["parts", "helpers"]);
     ["helpers", "parts"].forEach((l) =>
       layers.add(l));

     [...layers].at(-1); // "helpers"
     ```

   - _Everyday example:_ in the theatre, your seat has a number. It doesn't matter if you come early or late: you sit in your place.
   - _Terms:_ Cascade layer · Source order

---

## Components

### Helper rules (helper-rules)

- **Purpose:**
  - _Beginner:_ tiny notes that do one thing: "wide", or "hide".
  - _Advanced:_ classes with one job each, also called utilities. They're in the highest layer, so they win without `!important`.
- **Technologies:** Tailwind CSS; UnoCSS; Bootstrap utilities.

### Part rules (part-rules)

- **Purpose:**
  - _Beginner:_ the notes for buttons, cards and menus.
  - _Advanced:_ the rules for the parts of the pages. One class for each piece, and the rules near the part's code.
- **Technologies:** BEM; CSS Modules; Sass.

### Library rules (library-rules)

- **Purpose:**
  - _Beginner:_ notes that came with something you got from somebody else.
  - _Advanced:_ CSS from a package that you can't change. You decide which layer it goes in when you load it.
- **Technologies:** npm; @import; @layer.

### Base rules (base-rules)

- **Purpose:**
  - _Beginner:_ the notes for the whole house: "All walls: white."
  - _Advanced:_ simple rules for plain tags. They're in the lowest layer, so everything else can change them. In step 8, old rules have a place below them.
- **Technologies:** CSS; normalize.css; Tailwind's Preflight.

### Browser (verdict)

- **Purpose:**
  - _Beginner:_ the painter. They read all the notes, and decide which one counts.
  - _Advanced:_ it collects all rules that fit, and sorts them: `!important`, layer, how exact, order. The winner's value is painted. Developer tools show the losers with a line through them.
- **Technologies:** Chrome; Firefox; Safari.

### Penguins page (penguins-page)

- **Purpose:**
  - _Beginner:_ the page with the penguin. It's having a party, and wants an orange button.
  - _Advanced:_ a page that shares its CSS with others. It has a button, and in one scenario a calendar from a library.
- **Technologies:** HTML; React; Next.js.

### Lions page (lions-page)

- **Purpose:**
  - _Beginner:_ the page next door. It often gets something it didn't ask for.
  - _Advanced:_ the second page with the same CSS. It shows what a change does somewhere else, and in step 8, how to renew an old page.
- **Technologies:** HTML; React; Next.js.

## Glossary (all terms used above)

!important · @import · BEM · Cascade · Cascade layer · Code splitting · CSS Modules · Global CSS · Legacy CSS · Scope · Selector · Shadow DOM · Source order · Specificity · Unlayered rule · Unused CSS · Utility class

## Measured (Chromium, 2026-12-30)

| What                                                                            | What happened, both times                                     |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| One word changed in a file that two pages share                                 | both buttons went from blue to orange                         |
| `.penguins .button` written before `.button`                                    | the more exact one won                                        |
| Two rules, equally exact                                                        | the last one won                                              |
| One id against ten classes                                                      | the id won                                                    |
| `:where()` with an id inside, against one class                                 | the class won                                                 |
| `class="a b"` and `class="b a"`                                                 | the same result                                               |
| `style` attribute against an id                                                 | the attribute won                                             |
| Helper with one class against two classes: quiet, shouting, both shouting       | lost, won, lost                                               |
| `!important` against the `style` attribute                                      | `!important` won                                              |
| `.note .title` and `.note__title`, with a tooltip inside the note               | the first also changed the tooltip's title, the second didn't |
| `card__button--sale` written before `card__button`                              | the button stayed blue                                        |
| One class in `parts` against `main .card button` and against an id in `base`    | `parts` won both times                                        |
| The same with `!important` on both sides                                        | `base` won                                                    |
| A rule for `button` without a layer against an id in a layer                    | the rule without a layer won                                  |
| `hidden` against a card with two classes, without and with layers               | visible, hidden                                               |
| Two rules for `.header` on one page, without and with `@scope`                  | both orange; one blue, one orange                             |
| `@scope (.card) to (.slot)`                                                     | the text in the slot didn't change                            |
| Light in dark and dark in light, with `@scope` and with `.light p`, `.dark p`   | the nearer one won; the last one won                          |
| Shadow DOM: a rule for `p` from outside, the text size, a CSS variable          | stayed out, got in, got in                                    |
| CSS Modules (Lightning CSS): `.header` from two files                           | `._2Bsd-a_header` and `.FiIhAa_header`                        |
| Old rules moved into the lowest layer                                           | no change to the three pieces we looked at                    |
| A new rule with one class against the old layer                                 | the new one won                                               |
| The same, old rule with `!important`; both with `!important`                    | the old one won, both times                                   |
| The old one with `!important`, and a rule with `!important` in a layer below it | the one below won                                             |
| Rules that a page didn't use, as reported by the browser                        | the one nobody used, and a rule for `:hover`                  |
| Library without a layer, and loaded with `layer(library)`                       | the library won, our class won                                |
| `helpers` before `parts`: no order given, order first, order at the end         | parts won, helpers won, parts won                             |
| This website: layers in the finished CSS                                        | properties, theme, base, components, utilities                |
| This website: space between Sinhala lines, with and without the rule            | 1.8 and 1.38 to 1.6 times the size of the text                |
| This website: `!important` in the finished CSS                                  | 22 times                                                      |

**How it was measured:** small pages written for this lesson, opened in Chromium without a window. Only the winning value was read, and no real old page was tidied up. The names that CSS Modules makes look different with other tools. Nothing was sent to the internet.

## Review

1. **Sources.** Four MDN pages have been read, and almost everything about who wins was also tried out. The page about BEM is gone, so its naming rules are marked _(general)_. _Recommended._ Alternative: another page about BEM, for one more approval.

2. **The browser shows winners and losers,** like developer tools do. The plan had the lens for that. Now the lens only shows the names, in step 4. _Recommended._

3. **"Notes" in the story, "rules" on the board.** The four piles are called Helper rules, Part rules, Library rules and Base rules. "Box" is the word for a layer, and the Advanced text explains it in step 5. _Recommended._

4. **`!important` is "shouting".** The notes on the board show three exclamation marks. _Recommended._

5. **Step 7 has the longest list:** four kinds of fences. The board only shows one idea. _Recommended._ Alternative: only `@scope` and CSS Modules, and one line for the others.

6. **Step 8 is the hardest one.** It turns around the order of the boxes. The Beginner text leaves that out, and only tells how to tidy up bit by bit. _Recommended._ Alternative: no shouting note in the main path, and a scenario of its own for it.

7. **This website isn't perfect, either.** Step 3 says that its CSS has `!important` 22 times. _Recommended_, because it's honest, and shows that this happens in real projects.

8. **New drawings:** seven, in a file of their own. The browser frame and the lion are shared with Theming. The board itself doesn't change. _Recommended._

9. **Boundaries:** CSS Modules, CSS-in-JS, Tailwind CSS, Shadow DOM, CSS Isolation, Design Tokens, Component Libraries, Code Splitting, Visual Regression Testing and Strangler Fig Pattern get one-line pointers at most. Words to search for: "BEM", "ITCSS", "cascade layers", "specificity", "@layer" and "!important". _Recommended._

10. **Not covered** (one line at most, or not at all): a comparison of all methods, Sass, nested layers, container queries, and how to set up a linter. _Recommended._
