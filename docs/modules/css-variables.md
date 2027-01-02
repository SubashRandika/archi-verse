# Module script: CSS Variables, "Ask the nearest board"

- **Status:** approved 2027-01-02 (Checkpoint 1), with all ten review items.
- **Plan approved** 2027-01-02, with all seven decisions:
  - a 2D board ([ADR-0013](../adr/0013-2d-board-second-visual-window.md)): it shows what is written on each board, and which way a question travels;
  - six parts: the zoo board, the penguin house board, the rule for the signs, the board rules (`@property`), the slider and the zoo page;
  - a look through the lens in step 2: which box is inside which;
  - clear borders: day and night belong to Theming, names to Design Tokens, and the ticket bar to CSS-in-JS. Each gets one line;
  - this website is a real example, because its colours are CSS variables;
  - the sources are tryouts, and four public pages: two from W3C, two from MDN;
  - Sass is only compared in general terms.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here, with small pages of our own in **Chromium**: `.playwright-mcp/cv-tryout/`. _(this app)_ is this website's own code. _(worked out)_ follows from the numbers shown. _(general)_ is common knowledge. _(W3C)_ and _(MDN)_ are the pages below.
- **Fact check:** four public pages read on 2027-01-02: W3C [CSS Custom Properties for Cascading Variables](https://www.w3.org/TR/css-variables-1/) (Candidate Recommendation Snapshot, 2022-06-16), W3C [CSS Properties and Values API](https://www.w3.org/TR/css-properties-values-api-1/) (Working Draft, 2024-03-26), MDN [Using CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties) and MDN [@property](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@property).

## Changes from the plan

- **From the tryouts:**
  - step 4 was called "The sum is already done". That isn't quite true. The outer board passes on `calc(4px * 2)`: its own number is filled in, but the sum is only worked out where it's used. So the step is now called "Already filled in";
  - the plan gave 21 ms for a change on the outermost board. In that test, 1,000 elements used the value. For the scenario, we measured again with only one: 8 to 10 ms, and nearly nothing when the value is written close by.
- **From the trial pictures:** in the first scenario, the `@property` rule now starts with grey, and not with blue. Only then can you see that the blue comes from the zoo board.

---

## Learning objectives

After this module, the learner can:

1. Say what a CSS variable is, and use one with `var()`.
2. Explain which value counts when several places have one.
3. Give a fallback, and say when it's used.
4. Explain why a sum on an outer element doesn't notice a new number further in.
5. Change and read a CSS variable with JavaScript.
6. Give a variable a type with `@property`, and say what that's good for.
7. Name what CSS variables can't do, and what to do instead.
8. Decide where a CSS variable helps, and where a plain value is better.

## The running example

| Thing            | Value (illustrative)                                 |
| ---------------- | ---------------------------------------------------- |
| The page         | a zoo page with three signs: Lions, Exit, Penguins   |
| The boards       | `:root` is the whole zoo, `.house` the penguin house |
| The colour       | `--sign`: blue, and orange in the penguin house      |
| The step and gap | `--step: 4px`, and `--gap` is two steps              |
| The size         | `--size`: 16, 24 or 32 pixels                        |
| The people       | Kai builds the page, and Mia puts up the signs       |

## The scene

A 2D board, 970 × 560. At the top, from left to right: the board for the whole zoo, the board in the penguin house, and the page. So a sign asks from right to left: first close by, and then further out. Below is what works on them: the board rules, the slider, and the rule for the signs.

| Part                | Drawing     | Looks                                                                                                                                                                         | Role                   |
| ------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| Zoo board           | zoo-board   | blue, orange, blank, `--Sign`, step and gap, 16px, 24px, 32px, `--from`, 20 without a unit                                                                                    | For the whole zoo      |
| Penguin house board | house-board | no board, orange, step, step and gap, nonsense, nonsense crossed out, 16px, 32px                                                                                              | Only in there          |
| Zoo page            | sign-page   | signs without a colour, blue, orange, grey, orange in the house, roomy in the house, five sizes, bare in the house; or a page with 10,000 signs (nobody, all or one looks up) | The signs that ask     |
| Board rules         | board-rules | none, for `--size`, for `--sign`                                                                                                                                              | What may be on a board |
| Slider              | size-slider | small, medium, large, being dragged, none                                                                                                                                     | Writes on a board      |
| Sign rule           | sign-rule   | `var(--sign)`, with a fallback, padding, size, in a media query, with `px` stuck on, times `1px`, a fixed value                                                               | Where to look          |

**Lines:** Zoo page → both boards; Penguin house board → Zoo board; Sign rule → Zoo page; Board rules → Zoo board; Slider → both boards.

The colours on the board belong to the example, and stay the same in both themes of this website.

---

## Chapter 1: Who do you ask?

### Step 1. One board for everybody

**Scene:** The signs in the zoo have no colour yet (at the Zoo page: “which colour am I?”). Kai writes one on the board at the entrance (at the Zoo board: “--sign is blue”). The rule for the signs doesn't name a colour. It only says where to look (at the Sign rule: “look at the board”). Every sign looks there (at the Zoo page: “blue, all of us ✓”). The next day, Kai changes that one line (at the Zoo board: “today, it’s orange”), and all the signs follow (at the Zoo page: “one line, all orange ✓”). Nobody touched the rule (at the Sign rule: “I didn’t change at all”).

#### Beginner

> There's a big board at the entrance of the zoo. It says: "Our signs are blue." All the signs look at the board, and turn blue. Tomorrow, somebody writes "orange" on it. And look: now they're all orange! Nobody had to run around with a paintbrush.

> **Like in real life:** the board in the kitchen says "Today: pancakes". Everybody in the family reads it, and nobody has to ask.

#### Advanced

> - **Two parts belong together.** `--sign: blue` writes a value down, and `var(--sign)` reads it. The name has to start with two hyphens _(MDN)_. Another word for it is custom property.
> - **One change is enough.** On a page with 200 signs, we changed one value. All 200 had the new colour, no sign was touched, and there was no new rule _(tried out)_.
> - **`:root` is the whole page.** What's written there counts for everything inside it _(MDN)_. For the why, see step 2.
> - **It isn't only for colours.** A size, a piece of a shadow or a list of fonts worked as well _(tried out)_.
> - **This website does it, too.** 70 variables are on its `:root`, and the light theme gives 28 of them another value _(this app)_. See Theming.
> - **A good name says what it's for.** `--sign` still fits when the signs turn orange. `--blue` doesn't _(general)_. See Design Tokens.

> **Example:**
>
> ```text
> const board = { "--sign": "blue" };
> const signs = ["Lions", "Exit"];
> const paint = () =>
>   signs.map(() => board["--sign"]);
>
> paint(); // ["blue","blue"]
> board["--sign"] = "orange";
> paint(); // ["orange","orange"]
> ```

**Terms:** CSS variable · Root element · Design token

### Step 2. The nearest board counts

**Scene:** The penguins put up a board of their own (at the Penguin house board: “orange in here, please”). Now their sign has two boards to choose from (at the Zoo page: “who’s nearest?”). It asks the nearest one, and that's enough (at the Zoo page: “our own house first ✓”). Look through the lens: near and far only means which box is in which (at the Zoo page: “a box inside a box”). The signs outside don't see the penguins' board. They ask at the entrance, as before (at the Zoo board: “out here, ask me”), and nothing changes for them (at the Zoo page: “still blue out here ✓”). The penguins' board is only for the penguins (at the Penguin house board: “I only count in here”).

#### Beginner

> The penguins have a board of their own, right on their house. It says "orange". The penguin sign looks at the board that's closest. So it turns orange. The lion sign is outside. It can't see into the house, and stays blue.

> **Like in real life:** at home, bedtime is at eight. At Grandma's house, it's at nine. What counts is the house you're in.

#### Advanced

> - **The values are inherited,** like the colour of text. An element without a value of its own takes the one from the element around it _(tried out)_.
> - **Only the way outwards counts.** A value doesn't reach the element next door, and it doesn't reach the element around it either _(tried out, MDN)_.
> - **What counts is the HTML,** and not where something is on the screen, or which rule comes later in the file _(general)_.
> - **On one and the same element, the normal rules decide.** A rule with an id won against a class, even for a variable _(tried out)_. See CSS Architecture.
> - **The closest place is the element itself.** With `style="--sign: green"`, only that one sign was green _(tried out)_. See CSS-in-JS, step 6.
> - **A condition is fine as well.** Under the mouse, or from 768 pixels on, a board can have another value. Then everything that reads it changes, such as a background and a border at once _(tried out)_.
> - **Even a wall lets it through.** A value from outside reached the inside of a Shadow DOM _(tried out)_. See Shadow DOM.

> **Example:**
>
> ```text
> const house = { "--sign": "orange" };
> const zoo = { "--sign": "blue" };
> const ask = (...boards) => boards
>   .map((b) => b["--sign"])
>   .find((v) => v);
>
> ask(house, zoo); // "orange"
> ask({}, zoo); // "blue"
> ```

**Terms:** Inheritance · Cascade · CSS variable

### Step 3. Nobody wrote it down

**Scene:** The board is empty, and a sign asks for its colour (amber, at the Zoo board: “--sign? never heard”). So Kai gives the rule a plan B (at the Sign rule: “if not, take grey”), and the signs take it (at the Zoo page: “grey will do ✓”). Then Mia writes the colour down, but with a capital S (at the Zoo board: “here: --Sign is blue”). For the browser, that's another name (amber, at the Zoo board: “Sign isn’t sign”), and the signs don't change (amber, at the Zoo page: “then I’ll stay grey”). Mia corrects the letter (at the Zoo board: “a small s, got it”), and now it works (at the Zoo page: “there it is: blue ✓”).

#### Beginner

> You ask the board: "What colour am I?" But the board is empty. What now? Good thing you have a plan B: "If nobody knows, I'll be grey." Then somebody writes "blue" on it, and you're blue after all.

> **Like in real life:** "Get strawberry ice cream. If there isn't any, get vanilla." Then nobody comes home with empty hands.

#### Advanced

> - **The plan B is called a fallback.** It's what comes after the comma: `var(--sign, gray)`. It's used when no board has a value _(tried out, W3C)_.
> - **A fallback can ask again.** `var(--sign, var(--house, red))` first asked for `--sign`, and then for `--house` _(tried out)_.
> - **Only the first comma separates.** In `var(--font, Georgia, serif)`, both fonts are the fallback _(tried out, W3C)_.
> - **Capital letters count.** `--Sign` and `--sign` are two variables _(tried out, MDN)_. Normal CSS properties don't care about that _(tried out)_.
> - **Without a fallback, the sign stays bare.** There's no message, and the background is simply transparent _(tried out)_.
> - **An empty value isn't a missing one.** With `--sign: ;`, the fallback wasn't used. With `--sign: initial`, it was _(tried out, W3C)_.
> - **For nonsense, the fallback doesn't help either.** That's what happens in the scenario "Nonsense on the board".

> **Example:**
>
> ```text
> const board = { "--Sign": "blue" };
> const read = (name, plan) =>
>   board[name] ?? plan;
>
> read("--sign", "gray"); // "gray"
> read("--Sign", "gray"); // "blue"
> ```

**Terms:** Fallback value · CSS variable

---

## Chapter 2: Boards that change

### Step 4. Already filled in

**Scene:** The board at the entrance has a sum on it (at the Zoo board: “one gap is two steps”). A step is 4 pixels, so a gap is 8. The penguins like it roomy, and write down a bigger step (at the Penguin house board: “our steps are 10”). Their sign expects 20 (at the Zoo page: “so my gap is 20 now?”). But their board doesn't say anything about a gap (at the Penguin house board: “gap? ask further out”). And at the entrance, the 4 has been filled in for a long time (at the Zoo board: “I’ve put in my 4”). So the sign only gets 8 (amber, at the Zoo page: “still 8?!”). Kai writes the sum on the penguins' board as well (at the Penguin house board: “then the sum goes here”), and there, it takes the 10 (at the Zoo page: “20, nice and roomy ✓”).

#### Beginner

> The big board says: "A gap is two steps." It has small feet, so that's a small gap. The penguins have big feet! But the big board has already measured with its own small feet. So the penguins write the same sentence on their board, and measure with their own big feet.

> **Like in real life:** Grandpa writes "two hands of rice" in the recipe, and measures it with his big hands. If you want your own amount, you have to measure with your hands.

#### Advanced

> - **`var()` is filled in where the line is written.** `--gap: calc(var(--step) * 2)` was on `:root`, and took the step from there. In the house, the gap stayed 8 pixels, although `--step` was 10 _(tried out)_.
> - **What's passed on is a finished line.** The house gets `calc(4px * 2)`. There's no `var()` left in it that could ask again _(W3C)_.
> - **So write the sum where the number changes.** With the same line on the house, too, it was 20 pixels _(tried out)_.
> - **Or put the sum into the rule.** With `padding: calc(var(--step) * 2)` on the sign itself, it was 20 as well, and there was no `--gap` any more _(tried out)_.
> - **It's the same with colours.** In Theming, step 7, a dark corner kept its dark ink, because `--card-text` had been filled in further out.
> - **A rule for everything also works,** but it's a last resort: with `* { --gap: … }`, each element filled in its own step _(tried out)_. Then you can't set `--gap` for a whole area any more _(worked out)_.

> **Example:**
>
> ```text
> const zoo = { step: 4 };
> zoo.gap = zoo.step * 2;
> const house = { ...zoo, step: 10 };
>
> house.gap; // 8
> house.gap = house.step * 2;
> house.gap; // 20
> ```

**Terms:** Computed value · Inheritance · CSS variable

### Step 5. A slider writes on the board

**Scene:** The letters on the signs are tiny (at the Zoo page: “too small for me”). Mia moves a slider, and a little program writes on the board (at the Slider: “I’ll write 24 up there”). The board takes it (at the Zoo board: “24px, all right”), and the letters grow (at the Zoo page: “that’s bigger”). The rule has nothing to do with it (at the Sign rule: “nothing new for me ✓”). A little more (at the Zoo board: “and now 32px”), and it's just right (at the Zoo page: “now I can read it ✓”). The program can also read the board (at the Slider: “what does it say now?”), and gets back what's written there (at the Zoo board: “32px, as plain text”).

#### Beginner

> The letters are too small for Grandma. So there's a slider. You push it, and a little helper runs to the board and writes down a bigger number. All the signs look up, and grow. You push it again, and they grow some more!

> **Like in real life:** the knob on the radio. You turn it, and everybody in the room hears the music louder.

#### Advanced

> - **JavaScript writes with `setProperty`:** `root.style.setProperty("--size", "24px")`. Something like `root.style["--size"] = …` did nothing at all _(tried out)_.
> - **It reads with `getPropertyValue`,** from `getComputedStyle(root)`. What came back was the text as it was written, such as `calc( 2px * 3 )`. For a name that isn't there, it was an empty text _(tried out)_.
> - **There's no new rule.** Only one `style` attribute changed _(tried out)_. So the look stays in the CSS, and JavaScript only knows one number _(general)_.
> - **`removeProperty` takes it away again,** and then the value from the CSS file was back _(tried out)_.
> - **JavaScript doesn't check it.** `setProperty("--size", "blue")` is fine for the browser, whereas a wrong normal property is thrown away at once _(tried out)_.
> - **Use `rem` for letters in real life.** Then the size that somebody has set in their browser still counts _(general)_. See Accessibility.
> - **In React, it goes into `style`.** That's how this website gives the names of the parts in this text their colours _(this app)_.

> **Example:**
>
> ```text
> const board = { "--size": "16px" };
> const write = (name, value) => {
>   board[name] = String(value);
> };
>
> write("--size", 32);
> board["--size"]; // "32"
> ```

**Terms:** Custom property API · Inline style · CSS variable

### Step 6. A board with rules

**Scene:** The signs should grow slowly this time (at the Slider: “from 16 to 32, please”). But they jump (amber, at the Zoo page: “hop! that was sudden”). For the browser, what's on a board is only text, and nobody knows what's halfway between two texts. So Kai puts up a rule for the board (at the Board rules: “--size is a length”). Now the browser knows what it is (at the Zoo board: “a length? good to know”). The slider tries again (at the Slider: “once more, please”), and the letters grow bit by bit (at the Zoo page: “nice and smooth ✓”). With lengths, there's always something in the middle (at the Board rules: “I know what’s in between”).

#### Beginner

> The board doesn't know what its words mean. "16", "32"? Just scribbles! So the signs jump. Then somebody hangs a note next to it: "This is how big the letters are." Aha! Now the board knows: between small and big, there's medium. And the signs grow slowly, like a balloon.

> **Like in real life:** a form at the doctor's has a box for your height, and it says "cm" next to it. So nobody writes "banana" in there.

#### Advanced

> - **`@property` gives a variable a type.** It says three things: `syntax` is the type, `inherits` says whether it's passed on, and `initial-value` is what counts at the start _(tried out)_.
> - **Only then can the browser glide.** From 16 to 32 pixels in one second, a plain variable was at 32 at once. With a type, it passed 20, 24 and 28 _(tried out)_. The change needs `transition: --size 1s` on the element with the board.
> - **Nonsense doesn't get in any more.** See the scenario "Nonsense on the board".
> - **There's always a value.** So the fallback in `var(--size, 12px)` wasn't used any more, even when nobody had written anything _(tried out)_.
> - **Sums are worked out.** With a type, `calc( 2px * 3 )` was read back as `6px` _(tried out)_. And `2em` became a fixed length on the outer board, so that bigger letters further in didn't change it _(tried out)_.
> - **A mistake in the rule is a quiet one.** If the first value didn't fit the type, or was missing for a type such as `<color>`, the whole rule didn't count _(tried out, MDN)_.
> - **You may already have some.** The CSS of this website has 85 such rules, and Tailwind CSS has written every one of them _(this app)_.
> - **Browsers learned it later.** W3C's text about plain variables was ready for browsers in 2015 _(W3C)_. `@property` has only worked in the newest versions of all major browsers since July 2024 _(MDN)_. An older browser skips the rule, and the variable simply has no type there _(general)_.

> **Example:**
>
> ```text
> const glide = (a, b, t) =>
>   a + (b - a) * t;
> const steps = [0.25, 0.5, 0.75, 1];
>
> steps.map((t) => glide(16, 32, t));
> // [20,24,28,32]
> ```

**Terms:** Registered custom property · Transition · CSS variable

---

## Chapter 3: Using them well

### Step 7. What a board can't do

**Scene:** Kai has an idea: the width from which the signs get bigger could be on the board, too (at the Zoo board: “--from is 768px”). The rule tries it (at the Sign rule: “bigger from --from on?”), but it doesn't work (amber, at the Zoo page: “nothing happens here”). Such a question is about the whole window, and not about a sign. So there's nobody who could look at a board (at the Zoo board: “nobody asked me”). The next idea: only the number is on the board (at the Zoo board: “--size is 20”), and the rule sticks the unit to it (at the Sign rule: “20, and then px”). That doesn't work either (amber, at the Zoo page: “20 px isn’t 20px”). But multiplying does (at the Sign rule: “then 20 times 1px”), and the signs have their size (at the Zoo page: “now that’s a size ✓”).

#### Beginner

> The board can do a lot, but not everything. It can't tell you how big the zoo is. Nobody asks it that! And if you write "20" on one piece of paper and "px" on another, and put them next to each other, it's still two pieces of paper. You need glue: 20 times 1px.

> **Like in real life:** "foot" and "ball" are two words. Only when they're written together do you know what to play.

#### Advanced

> - **Not in the condition of a media query.** `@media (width >= var(--from))` never applied, and it's the same with container queries _(tried out, MDN)_. Inside the curly brackets, variables work as usual _(tried out)_.
> - **Only in values.** As the name of a property, or in a selector, `var()` did nothing _(tried out, MDN)_.
> - **Nothing gets stuck together.** `var(--size)px` isn't a length. `calc(var(--size) * 1px)` is _(tried out, W3C)_.
> - **The same goes for addresses.** `url(var(--picture))` showed nothing. With the whole `url(…)` in the variable, it worked _(tried out)_.
> - **A number can be a switch.** With `--on` as 0 or 1, `calc(10px + var(--on) * 50px)` was 10 or 60 pixels wide _(tried out)_.
> - **`!important` isn't passed along.** It only decides which value the variable gets. The rule that reads it was still as weak as before _(tried out)_.
> - **For the width of a window, use fixed numbers,** or let a build tool fill them in. Tailwind CSS does that with its breakpoints _(general)_. See Tailwind CSS, step 5.

> **Example:**
>
> ```text
> const size = "20";
> const glued = [size, "px"].join(" ");
> const times = Number(size) * 1;
>
> glued === "20px"; // false
> `${times}px` === "20px"; // true
> ```

**Terms:** Media query · CSS variable

### Step 8. Does it fit?

**Scene:** Everybody says what they're good at. The board at the entrance (“I’m for what changes”) is for colours and sizes of the whole page. The penguins' board is for exceptions (at the Penguin house board: “or differs in one place”). The slider can change things at any time (at the Slider: “even while it’s open”). The board rules keep an eye on the values (at the Board rules: “I catch the nonsense”). But not everything belongs on a board: the round corners are the same everywhere, and so they're simply in the rule (at the Sign rule: “fixed things stay fixed”). Together, that makes a page that can change its clothes (at the Zoo page: “one page, many looks ✓”).

#### Beginner

> Do you need a board for everything? No! If something changes often, it goes on the board. If it's different in one house, it goes on the board of that house. And if it always stays the same, just write it on the sign. A zoo full of boards is no fun either.

> **Like in real life:** you write the weather on the calendar every day. But nobody writes down every day that the sky is up.

#### Advanced

> - **Good for:** themes, settings for a part, values from a program, and numbers that several rules share _(general)_.
> - **Not for everything.** A value that's used once and never changes is easier to read right in the rule _(general)_. See Design Tokens, "Thirty notes for one button".
> - **A Sass variable is something else.** It's filled in while the website is being built, and isn't there any more in the browser. So it can't change later, and doesn't know any boxes. But it does work in a media query _(general)_.
> - **A design token is the decision, and the variable is the way it travels.** The same token can also end up in an app, where there is no CSS _(general)_. See Design Tokens.
> - **Write down which ones are meant for others.** As soon as another team sets `--sign` from outside, the name is a promise _(general)_. See CSS Modules, step 6.
> - **Searching gets a little longer.** The rule doesn't say the colour, and you have to look for the board. The browser's tools show you where a value comes from _(general)_.
> - **Your turn:** look for a value that's in your CSS more than three times, and that will change one day. That's a good first variable.

> **Example:**
>
> ```text
> const fits = ({ changes, places }) =>
>   changes || places > 3
>     ? "variable" : "plain value";
>
> fits({ changes: true, places: 1 });
> // "variable"
> fits({ changes: false, places: 1 });
> // "plain value"
> ```

**Terms:** Build time · Design token · Theme

---

## Scenarios

### Nonsense on the board (branches from step 3)

This scenario has two steps.

1. **Twenty pixels of blue.**
   - _Scene:_ Somebody mixes up two lines on the penguins' board (at the Penguin house board: “--sign is 20px. oops!”). The sign asks, gets an answer, and can't do anything with it (red, at the Zoo page: “that’s no colour! ✗”). And the plan B? It's only for when nobody answers (at the Sign rule: “an answer? then no grey”). A perfectly good blue is on the board at the entrance, and isn't used either (at the Zoo board: “nobody asks for my blue”).
   - _Beginner:_ You ask the board for a colour. It says: "Twenty!" Twenty? That's not a colour! But you did get an answer, so you don't ask anyone else. And now you've got no colour at all.
   - _Advanced:_ **A fallback is for missing values, and not for wrong ones.** With `--sign: 20px`, `var(--sign, gray)` wasn't grey, but transparent _(tried out)_. **The browser notices it too late.** When it reads the rule, it can't know yet what will be on the board. So it keeps the line, and throws away the ones before it _(tried out, W3C)_. **That's different from a normal mistake.** With `background-color: 20px`, the line before it counted, and the sign was blue. With the variable, that line before it didn't help _(tried out)_. **What's left is the value without any rule.** For a background, that's transparent. Text takes the colour from the element around it _(tried out, W3C)_. **The name for it** is "invalid at computed-value time" _(W3C)_.
   - _Example:_

     ```text
     const isColour = (v) =>
       ["blue", "gray"].includes(v);
     const paint = (found, plan) => {
       const v = found ?? plan;
       return isColour(v) ? v : "none";
     };

     paint(undefined, "gray"); // "gray"
     paint("20px", "gray"); // "none"
     ```

   - _Everyday example:_ you ask what's for lunch, and somebody says "Tuesday". You did get an answer, but you're still hungry.
   - _Terms:_ Fallback value · Computed value

2. **Checked before it counts.**
   - _Scene:_ Kai puts up a rule (at the Board rules: “--sign must be a colour”). Now the nonsense on the penguins' board is crossed out (at the Penguin house board: “20px? doesn’t count”). So it's as if nothing were there, and the question goes on to the entrance (at the Zoo board: “then take my blue”). The sign has a colour again (at the Zoo page: “blue, and not bare ✓”).
   - _Beginner:_ Now a guard stands next to every board. The guard says: "Only colours here!" "Twenty" is crossed out. So you walk on to the big board, and it says "blue". Phew!
   - _Advanced:_ **With a type, the browser checks the value on the board.** Nonsense in the house didn't count, and the value from further out stayed _(tried out)_. **If there's nothing further out,** the first value from the rule counts. With `inherits: false`, that's always so _(tried out)_. **It doesn't get louder.** There's still no message, but the page stays usable _(tried out)_. **Where is it worth it?** For values that come from outside: from a program, from another team, or from a theme that somebody else writes _(general)_. **You can also check in JavaScript.** `CSS.supports("color", value)` says whether something is a colour, before you write it on the board _(tried out)_.
   - _Example:_

     ```text
     const ok = (v) => v === "blue";
     const house = "20px";
     const zoo = "blue";

     [house, zoo].find(ok) ?? "gray";
     // "blue"
     ```

   - _Everyday example:_ a coin machine gives you back a button. It only takes real coins.
   - _Terms:_ Registered custom property · Inheritance

### The whole zoo looks up (branches from step 5)

This scenario has two steps.

1. **Everybody looks up.**
   - _Scene:_ The page has become huge. Mia drags a slider that only belongs to one sign (at the Slider: “it’s just for one sign”). But it writes on the board at the entrance, again and again (at the Zoo board: “then I tell everybody”). And because everybody could need it, everybody has to check (amber, at the Zoo page: “10,000 of us look up!”). That takes a moment each time, and the slider can't keep up (amber, at the Slider: “so I’m stuttering”).
   - _Beginner:_ You want to tell one penguin something. But you shout it through the loudspeaker. Now the whole zoo stops and listens: the lions, the monkeys, and everybody else. And you shout again, and again. Phew, that's tiring!
   - _Advanced:_ **The value is passed on to everybody.** On a page with 10,000 signs, one change on `:root` took 8 to 10 milliseconds, although only one sign used it _(tried out)_. **That adds up while dragging.** At 60 pictures a second, there are about 16.7 milliseconds for everything _(worked out)_. On a slow phone, it takes longer _(general)_. **For a single change, it doesn't matter.** Nobody notices 10 milliseconds when the theme changes _(general)_. **The numbers depend on the computer.** What counts is the comparison with the next step.
   - _Example:_

     ```text
     const frame = 1000 / 60;
     const write = 10;

     Math.round(frame); // 17
     Math.round(frame - write); // 7
     ```

   - _Everyday example:_ a phone call for one person, but it rings in the whole house.
   - _Terms:_ Inheritance · Frame

2. **Write it close by.**
   - _Scene:_ This time, the slider writes on the board right next to the sign (at the Slider: “I’ll write it close by”). That board is only for the penguin house (at the Penguin house board: “just for us in here”). So the others don't have to check (at the Zoo page: “only one looks up ✓”). At the entrance, it's peaceful again (at the Zoo board: “nice and quiet up here”), and the slider runs smoothly (at the Slider: “no more stutter ✓”).
   - _Beginner:_ You walk over to the penguin and whisper it into its ear. Only the penguin looks up. The lions keep on sleeping. And you can whisper as often as you like.
   - _Advanced:_ **Write a value as close as possible to where it's used.** On the penguin house, or right on the sign, the same change took less than 0.1 milliseconds. We couldn't measure it any more _(tried out)_. **Or don't pass it on.** With `inherits: false` in an `@property` rule, a change on `:root` was just as fast. But then the signs only get the first value from the rule, unless they ask for it with `inherit` _(tried out)_. **This is for values that change all the time:** while dragging, scrolling, or following the mouse _(general)_. **For whole-page settings, `:root` is still right** _(general)_. **Measure before you move anything.** The browser's tools show how long the styles take _(general)_. See CSS-in-JS, step 6, for a bar that does this.
   - _Example:_

     ```text
     const root = 10000;
     const house = 1;
     const moves = 60;

     root * moves; // 600000
     house * moves; // 60
     ```

   - _Everyday example:_ you put a note on one desk, and not on the notice board of the whole school.
   - _Terms:_ Registered custom property · Frame

---

## Components

### Zoo board (zoo-board)

- **Purpose:**
  - _Beginner:_ the big board at the entrance. What's on it counts for the whole zoo.
  - _Advanced:_ the variables on `:root`. Every element inherits them, unless there's a value closer by.
- **Technologies:** CSS custom properties; `:root`.

### Penguin house board (house-board)

- **Purpose:**
  - _Beginner:_ a small board on the penguins' house. It only counts in there.
  - _Advanced:_ the same variables with other values, on an element further in. They count for that element, and for everything inside it.
- **Technologies:** CSS custom properties; inheritance.

### Zoo page (sign-page)

- **Purpose:**
  - _Beginner:_ the page with the signs. Each one looks at the nearest board.
  - _Advanced:_ the elements of the page. Which box is inside which decides where a value comes from.
- **Technologies:** HTML; CSS.

### Board rules (board-rules)

- **Purpose:**
  - _Beginner:_ a note that says what may be written on a board.
  - _Advanced:_ an `@property` rule. It gives a variable a type and a first value, and says whether it's inherited.
- **Technologies:** `@property`; `CSS.registerProperty()`.

### Slider (size-slider)

- **Purpose:**
  - _Beginner:_ you push it, and it writes a new number on a board.
  - _Advanced:_ a little JavaScript that sets a variable while the page is open, and can read it back.
- **Technologies:** `setProperty()`; `getComputedStyle()`; React's `style`.

### Sign rule (sign-rule)

- **Purpose:**
  - _Beginner:_ the sentence for all signs: "Look at the board!"
  - _Advanced:_ a normal CSS rule with `var()`. It names a variable, and can give a fallback.
- **Technologies:** `var()`; `calc()`.

## Glossary (all terms used above)

Build time · CSS variable · Cascade · Computed value · Custom property API · Design token · Fallback value · Frame · Inheritance · Inline style · Media query · Registered custom property · Root element · Theme · Transition

## Measured (Chromium 159, 2027-01-02)

| What                                                        | What happened                                                   |
| ----------------------------------------------------------- | --------------------------------------------------------------- |
| One value changed, 200 signs                                | all 200 have the new colour; no sign and no rule was touched    |
| `--gap` on `:root`, `--step: 10px` in the house             | 8 pixels; with the sum repeated in the house, 20 pixels         |
| `--sign: 20px`, and `var(--sign, gray)` as background       | transparent, not grey                                           |
| The same, with a type from `@property`                      | the colour from further out, or the first value from the rule   |
| From 16 to 32 pixels in one second, without a type          | 32 at once                                                      |
| The same, with a type                                       | 20, 24, 28, 32                                                  |
| 10,000 signs, one uses the value: a change on `:root`       | 8 to 10 ms                                                      |
| The same change on the house, on the sign, or not inherited | less than 0.1 ms, too short to measure                          |
| This website                                                | 70 variables on `:root`, 28 others in the light theme; 85 types |

## Review items

1. **The picture:** a notice board stands for an element with CSS variables, and "the nearest board" stands for inheritance. Near and far means which box is in which, and the lens in step 2 shows that.
2. **The new name of step 4:** "Already filled in", because the number is filled in, and the sum isn't worked out yet.
3. **The order:** the first scenario belongs to step 3, but its second part needs `@property`, which comes in step 6. The guard is explained there from scratch, and step 6 points to it.
4. **The boundaries:** day and night (Theming), names (Design Tokens), settings of a part (CSS Modules) and the bar with its number (CSS-in-JS) each get one pointer line.
5. **The numbers in the second scenario** come from one computer. The text says so, and only the comparison counts.
6. **This website as an example:** its 70 variables and 85 types can change. They're true for the version of today.
7. **Left out on purpose:** style queries (`@container style()`), and animations with variables beyond the one in step 6.
8. **Only Chromium was tried.** Firefox and Safari weren't.
9. **Search words for the catalog:** custom properties, css custom properties, var(), --variable, @property, setProperty, fallback, :root.
10. **Where the sources and the browser differ:**
    - MDN's guide says in one place that a fallback also helps with an invalid value. W3C and the tryout say: only with a missing one. The lesson follows those two.
    - For nonsense in a typed variable, W3C says in one sentence that it goes back to the first value. In Chromium, an inherited variable took the value from further out, and only one with `inherits: false` took the first value. The lesson says what we saw.
    - W3C also wants the fallback of a typed variable to fit the type. Chromium didn't mind. The lesson leaves that out.
