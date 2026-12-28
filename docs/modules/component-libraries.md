# Module script: Component Libraries, "The puppet and its clothes"

- **Status:** script approved at Checkpoint 1 on 2026-12-28, with all ten review items. Built in English and Sinhala.
- **Plan approved** 2026-12-28, with all eight decisions:
  - the story is a puppet: its body can move, and its clothes decide how it looks. The example is an animal picker (a drop-down list) for Mia's zoo;
  - eight steps in three chapters, and two scenarios: "Pulling at the inside" (from step 6) and "Nobody looks after it any more" (from step 5);
  - a 2D board ([ADR-0013](../adr/0013-2d-board-second-visual-window.md)) with one part pulled apart;
  - seven parts;
  - one-line pointers, not lessons, for the neighbouring concepts;
  - a tryout on this computer with four pickers.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **Chromium, React 19.3, Base UI 1.9, axe-core 4.14 and Node 22**: `.playwright-mcp/cl-tryout/`. Two complete runs gave the same results.
- **Source on this computer:** _(Base UI)_ is Base UI's own documentation, which comes with the package. _(this app)_ is the code of this website.
- **Fact check done** (2026-12-28), against five public pages:
  - _(APG)_: the W3C's [Select-Only Combobox example](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/);
  - _(MDN)_: [the select element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select);
  - _(shadcn/ui)_: [Introduction](https://ui.shadcn.com/docs);
  - _(React)_: [Sharing State Between Components](https://react.dev/learn/sharing-state-between-components);
  - _(Node.js)_: [Packages](https://nodejs.org/api/packages.html).
- _(general)_ marks well-known practice without a saved source. _(worked out)_ marks plain arithmetic.

---

## Changes from the plan

- **Three trial steps instead of two** (2, 3 and 4), because the lens, the visitors and the shelf each needed a look.
- **One more line on the board,** from the library shelf to the zoo website (step 8). Two lines only show up when they're needed.
- **The automatic check moved into step 7.** The tryout showed that it finds nothing wrong with the home-made picker. That's the best reason for the other tests.
- **Changed while building:** Nila isn't called "she" any more, and step 2 says "you" instead of "the learner". The test table has a fourth line, "machine", and shows a cross at "keys". A few looks were added, so that the lion, and the picture in front of the field, can be seen.
- **Corrected after reading the pages:**
  - Base UI and the W3C's example differ in a detail: with the arrow down, Base UI marks the first animal at once, and the W3C's example only opens the list;
  - shadcn/ui says about itself that it isn't a component library, but a way to build your own;
  - `exports` is a sign on the door, and not a safe. With the full path of a file, you still get in.
- **Added from the pages:**
  - "No ARIA is better than bad ARIA", and the W3C's examples aren't meant to be copied into real apps;
  - Escape leaves the choice as it was;
  - MDN itself suggests a library if you need full control over the look;
  - most parts remember some things themselves, and get told others;
  - adding `exports` to an old package can break somebody's app.

---

## Learning objectives

After this module, the learner can:

1. Explain why a part that looks simple is hard to build.
2. Name the three things in a part: its look, its behaviour, and its words.
3. Say what a picker has to do for people with a mouse, with keys, and with a screen reader.
4. Tell the three kinds of component library apart, and choose one.
5. Put your own look on a part, and wrap it, so that only one file knows the library.
6. Design what a part can be told from outside.
7. Say what an automatic check finds, and what it misses.
8. Decide what goes into the parcel, and what stays at home.

## The running example

| Thing        | Value (illustrative)                                                           |
| ------------ | ------------------------------------------------------------------------------ |
| The page     | "Which animal?" on the zoo's website, by Kai                                   |
| The picker   | Giraffe, Lion or Penguin                                                       |
| The look     | Plain grey, and later the zoo's blue `#2563eb`                                 |
| The versions | 1.0.0, then 1.0.1 and 1.0.2 in a scenario                                      |
| In the story | You need a puppet for your show. It has clothes, a body that moves and a voice |

## The scene

A 2D board, 970 × 555. In the middle, one picker is pulled apart into three layers.

| Part          | Drawing  | Looks                                             | Role                                       |
| ------------- | -------- | ------------------------------------------------- | ------------------------------------------ |
| Visitors      | visitors | all, mouse, keys, screen reader                   | Three ways to use the same page            |
| The look      | clothes  | blue, picked, plain, empty, orange                | Colours, corners and spacing               |
| The behaviour | body     | closed, open at an animal, empty                  | What it does: open, move, pick, close      |
| The words     | words    | name, item, picked, empty                         | What a screen reader is told               |
| Library shelf | shelf    | all, with a look, without, pattern, parcel, dusty | Where ready-made parts come from           |
| Test table    | checks   | done, machine only, empty                         | What a part has to pass before it goes out |
| Zoo website   | visit    | blue, picked, plain, home-made, orange, mixed up  | The page with the finished picker          |

**Lines:** Visitors → The look, The behaviour and The words; The behaviour → The look, The words and Zoo website; Library shelf → The behaviour and Zoo website; Zoo website → Test table.

**Lines that only show up when they're needed:** Visitors → Zoo website (step 1); Zoo website → The look (the first scenario).

---

## Chapter 1: More than it looks

### Step 1. It looks so easy

**Scene:** Kai needs a picker for the animals, and builds one from a few boxes (at the Zoo website: “done in 10 minutes!”). A visitor with a mouse clicks on it, and it opens (at the Visitors: “works for me ✓”). The next one only uses keys, and presses Tab. The picker gets left out (amber, at the Visitors: “it skips me!”). The third one listens to the page. There's some text, but nothing says that you can choose something (amber, at the Visitors: “is that a button?”). So Kai isn't finished yet (amber, at the Zoo website: “not so easy”).

#### Beginner

> You need a crocodile for your puppet show. Easy! You draw one on paper, and stick it on a stick. It looks great! But then it should open its mouth, and it can't. And your brother, who sits at the side, only sees a stick.

> **Like in real life:** a toy phone looks just like a phone. But you can't call Grandma with it.

#### Advanced

> - **It only looked like a picker.** It was made of `div` elements that react to a click. The Tab key went straight past it, and Enter, Space and the arrow keys did nothing _(tried out)_.
> - **For a screen reader, it was just text.** The browser reported the words "Choose an animal", without a role, and without "opened" or "closed" _(tried out)_.
> - **It didn't close properly either.** Once it was open, neither Escape nor a click next to it closed it _(tried out)_.
> - **The browser has one already.** `<select>` could be reached with Tab, had a role and a name, and jumped to "Penguin" when "p" was pressed _(tried out)_. If its look is good enough, take it.
> - **Why doesn't everybody?** It has always been hard to style. Newer browsers can do much more, but the older ones can't. If you need full control over the look, MDN suggests a library (MDN).
> - **That's what libraries are for.** Somebody has solved the hard part once, and tested it _(general)_.

> **Example:**
>
> ```text
> const works = {
>   mouse: true,
>   keys: false,
>   screenReader: false,
> };
>
> Object.values(works)
>   .filter(Boolean).length; // 1
> ```

**Terms:** Component library · Screen reader

### Step 2. What's inside one part

**Scene:** This is a picker that works, and you'd think it's one piece (at the Zoo website: “looks like one thing”). The lens shows what's in it (at the Zoo website: “three things in it!”). There's the look (at The look: “colours and corners”). There's what it does (at The behaviour: “opens, picks, closes”). And there's what it tells somebody who can't see it (at The words: “says what it is”). When the step has ended, you can take the lens and look around.

#### Beginner

> A real puppet has three things. It has clothes, and that's what you see. It has a body, so it can wave and open its mouth. And it has a voice. Even with your eyes shut, you know: that's the crocodile!

> **Like in real life:** a light switch has a white cover, something inside that goes click, and a word next to it: "Kitchen".

#### Advanced

> - **The look:** colours, corners, spacing and font. It's mostly CSS, and it should take its values from your tokens _(general)_. See Design Tokens.
> - **The behaviour:** is it open? Which animal is marked, and which one is picked? Where does the keyboard go next? That's state, and code that reacts to events _(general)_.
> - **The words:** a role ("this is a picker"), a name ("Animal") and a state ("closed"). Base UI's picker had `role="combobox"`, `aria-expanded="false"` and a link to its label _(tried out)_. See ARIA.
> - **They change for different reasons.** A new brand colour changes the look. A new browser may change the behaviour. If they're kept apart, one can change without the other _(general)_.
> - **All three belong to the part.** If the app has to add the keys or the name itself, somebody forgets it _(general)_.
> - **The behaviour is the biggest piece.** Base UI's picker without any look added 39.9 kB to the page (compressed), and the home-made one 0.1 _(tried out)_.

> **Example:**
>
> ```text
> const picker = {
>   look: { colour: "blue" },
>   behaviour: { open: false },
>   words: { name: "Animal" },
> };
>
> Object.keys(picker).length; // 3
> ```

**Terms:** State · Role

### Step 3. Everybody can use it

**Scene:** The same picker, and three visitors. The first one uses the mouse (at the Visitors: “click!”), and it opens (at The behaviour: “open ✓”). The second one uses keys (at the Visitors: “arrow keys, please”), and the mark moves on, animal by animal (at The behaviour: “next one, next one ✓”). The third one listens. Each time the mark moves, there are new words (at The words: “Penguin, 3 of 3”), and so everybody knows where they are (at the Visitors: “now I know, too ✓”). Then somebody presses Enter (at the Visitors: “Enter!”). The penguin's picked, and the list is closed again (at The behaviour: “picked and closed ✓”).

#### Beginner

> At your show, some children sit in front and watch. Some want to hold the puppet and make it wave. And Nila, with both eyes shut, only listens. A good puppet is fun for all of them!

> **Like in real life:** in the lift, you can see the numbers, you can feel them with your finger, and a voice says "second floor".

#### Advanced

> - **There's a list of what's expected.** The W3C describes the keys and the roles for a picker like this one (APG). But its example isn't meant to be copied into a real app, and it warns: no ARIA is better than bad ARIA (APG).
> - **Open it:** Enter opened Base UI's picker, and the mark was on the first animal. So did the arrow down _(tried out)_. In the W3C's example, that only opens the list (APG). Such details differ.
> - **Move on:** the arrows go to the next one, Home and End to the first and the last. Pressing "p" jumped to "Penguin" _(tried out)_.
> - **Leave it:** Escape closed it, and the keyboard was back on the picker, not at the top of the page _(tried out)_. The old choice stays (APG).
> - **Say it:** for each animal, a screen reader gets a role, a name and a state. How it reads them out is up to the screen reader. "Penguin, 3 of 3" is one way _(general)_.
> - **What's left for you:** a name for the picker, good contrast, and a line around the part that has the focus (Base UI). A library can't know them. See Accessibility.

> **Example:**
>
> ```text
> const animals =
>   ["Giraffe", "Lion", "Penguin"];
> const last = animals.length - 1;
> const next = (i) =>
>   Math.min(i + 1, last);
>
> animals[next(0)]; // "Lion"
> animals[next(2)]; // "Penguin"
> ```

**Terms:** Focus · Screen reader · Role

---

## Chapter 2: Where do parts come from?

### Step 4. With clothes, without, or a pattern

**Scene:** Kai doesn't have to build it alone. On the shelf, there are three kinds. The first one's ready (at the Library shelf: “with clothes on”). It's quick, but it has the look of its maker (amber, at The look: “looks like everybody’s”). The second one can do everything, but has no look at all (at the Library shelf: “without clothes”), and that's Kai's job (at The look: “you make the look”). The third one isn't a finished part. It's code to copy (at the Library shelf: “a pattern to copy”). You can change all of it, and you look after all of it (at The behaviour: “it’s your code now”).

#### Beginner

> In the puppet shop, there are three kinds. One has its clothes sewn on. You can play right away, but all the other children have the same one. One has no clothes. It can wave already, and you make the jacket. And there's a bag with a pattern. You sew everything yourself. And if an arm comes off, you sew that, too!

> **Like in real life:** you can buy a birdhouse in bright colours, one made of plain wood, or a plan for building it.

#### Advanced

> - **With a look:** for example MUI's Material UI, or Ant Design. Good for tools inside a company, where speed counts more than a look of your own _(general)_.
> - **Without a look ("headless"):** for example Base UI or Radix. Base UI brings behaviour and words, and no CSS (Base UI). See Headless Components.
> - **A pattern to copy:** shadcn/ui says: "This is not a component library. It is how you build your component library." A tool copies the code into your project, and you change it there (shadcn/ui).
> - **You can mix them.** This website copied 13 parts that way, and 12 of them get their behaviour from Base UI _(this app)_.
> - **What does it cost later?** With a look, you fight it when the design changes. With a pattern, repairs don't come by themselves. You have to collect them _(general)_.
> - **What to look at before you choose:** keys and screen readers, the last release, open problems, size, licence, and how easily you'd get out again _(general)_. See Build vs Buy Decisions.

> **Example:**
>
> ```text
> // how many layers are yours?
> const kinds = [
>   { kind: "with a look", yours: 0 },
>   { kind: "without", yours: 1 },
>   { kind: "a pattern", yours: 3 },
> ];
> const ownLook = kinds
>   .filter((k) => k.yours > 0);
>
> ownLook.length; // 2
> ```

**Terms:** Headless component · Component library

### Step 5. Your own clothes on it

**Scene:** Kai takes the one without a look. It works, but it's plain grey (at The look: “no colours yet”). So Kai adds the zoo's colours, by their names (at The look: “blue, from our tokens ✓”). The rest stays as it was (at The behaviour: “I didn’t change ✓”). Then Kai gives the finished picker a name of its own (at the Zoo website: “our AnimalPicker”). The pages only ask for that name, and don't know where it comes from (at the Zoo website: “12 pages, 1 door ✓”).

#### Beginner

> You take the puppet without clothes, and sew a blue jacket for it. It still waves, just like before! Then you put it into a box, and write "Croco" on it. When somebody wants to play, they ask for Croco. Nobody needs to know which shop it's from.

> **Like in real life:** on the jar, it says "Grandma's jam". She may buy the sugar somewhere else tomorrow, but you still ask for Grandma's jam.

#### Advanced

> - **A good part has places to hang the look on.** With Base UI, each piece takes a class name, and shows its state in attributes such as `data-highlighted` (Base UI). So the CSS can say how a marked animal looks.
> - **Use your tokens, not numbers.** Then the picker follows when the brand changes _(general)_. See Theming.
> - **Wrap it.** Your `AnimalPicker` is the only file that imports the library. The pages import yours _(general)_. That's an adapter. See Adapter Pattern.
> - **What the wrapper's good for:** the look, sensible defaults, and your own words for things. And if the library has to go, there's one file to change. The second scenario shows that _(general)_.
> - **Don't pass everything through.** If your wrapper takes every option of the library, it's a copy of its door, and you're tied to it again _(general)_.
> - **Not everything needs one.** For a part that's used once, a wrapper is just one more file _(general)_.

> **Example:**
>
> ```text
> // from the library
> const bare = (props) =>
>   `picker in ${props.colour}`;
> // our own door to it
> const AnimalPicker = () =>
>   bare({ colour: "brand" });
>
> AnimalPicker(); // "picker in brand"
> ```

**Terms:** Wrapper · Design token

### Step 6. What you can tell it from outside

**Scene:** The page and the picker talk to each other. The page says what there is to choose from (at the Zoo website: “here are 3 animals”), and where to start (at the Zoo website: “start with the lion”). The picker does that (at The behaviour: “lion it is ✓”). Then a visitor picks something else, and the picker reports it (at The behaviour: “they picked the penguin”). The page decides what happens next (at the Zoo website: “then here are penguins ✓”). It never has to look inside.

#### Beginner

> Your puppet has two strings. Pull the left one, and it waves. Pull the right one, and it opens its mouth. You don't have to put your hand in its tummy! And when it's finished, it nods. Then you know.

> **Like in real life:** a washing machine has a few buttons, and it beeps when it's done. Nobody pulls at the wires inside.

#### Advanced

> - **The outside of a part is a contract:** what goes in (props), what comes out (events), and what you may restyle. Everything else can change at any time _(general)_.
> - **Who remembers the choice?** Either the picker does, or the page does. If the page tells it the value, it's called "controlled". Most parts are a mix of both (React). See Controlled vs Uncontrolled Components.
> - **Then the page has to listen, too.** With the value fixed to "Lion" and nobody listening, picking "Zebra" changed nothing _(tried out)_.
> - **Use the names people know:** `value`, `onChange`, `disabled`. The same thing should have the same name in every part of the library _(general)_.
> - **Leave a way for special cases:** a class name, extra attributes, or a piece that can be replaced (Base UI). Otherwise, people reach inside. The first scenario shows that.
> - **It's easy to add something, and hard to take it away.** Start small, because somebody will rely on every option there is _(general)_. See Backward Compatibility.

> **Example:**
>
> ```text
> const picker = (value, onPick) => ({
>   shows: value,
>   pick: (animal) => onPick(animal),
> });
> let animal = "Lion";
> const field = picker(animal,
>   (picked) => { animal = picked; });
>
> field.pick("Penguin");
> animal; // "Penguin"
> ```

**Terms:** Prop · Event · Controlled component

---

## Chapter 3: Ready for real apps

### Step 7. Test it before it goes out

**Scene:** Kai's first picker is on the test table, the one from the beginning. A program looks for mistakes (at the Test table: “a machine looks at it”), and finds none (at the Test table: “0 problems found”). Then somebody tries it with keys only (amber, at the Test table: “but Tab skips it!”). So looking isn't enough. The new picker gets the whole programme: somebody presses the keys, checks the words, and compares the look with a picture (at the Test table: “keys, words, look ✓”). Now it can go to all the pages (at the Zoo website: “ready for everybody ✓”).

#### Beginner

> Before the show, you test your puppet. You look at it: very nice! But then you try its mouth, and it's stuck. You only notice that when you play with it. So you open the mouth, pull at the jacket, and ask Nila in the last row if the voice is loud enough.

> **Like in real life:** a bike can look shiny and new. If the brakes work, you only know when you pull them.

#### Advanced

> - **An automatic check isn't enough.** axe-core found 0 problems in the home-made picker, closed and open. But the keyboard couldn't even reach it _(tried out)_. For the checker, it was just text, and text is fine.
> - **What it's good at:** things that are there and wrong. It reported a real picker without a name at once, as "critical" _(tried out)_. So use it, but don't stop there. See Accessibility Testing.
> - **Test like a visitor.** Open it with Enter, go to "Penguin", press Enter, and check what the page got. Don't test the inside, because that may change _(general)_. See React Testing Library.
> - **Take a picture of each look,** and compare it with the last one _(general)_. See Visual Regression Testing.
> - **Listen to it yourself.** Try it with a real screen reader and a real phone, at least for new parts _(general)_.
> - **In a library, tests pay off more.** A mistake here is a mistake in every app _(general)_. See Component Testing.

> **Example:**
>
> ```text
> const homeMade = {
>   "a machine looks": true,
>   "only with keys": false,
>   "with a screen reader": false,
> };
>
> Object.values(homeMade)
>   .every(Boolean); // false
> ```

**Terms:** Automated accessibility check · Regression

### Step 8. What's in the parcel

**Scene:** The picker's going on the shelf, so that others can have it. In the parcel, there's what an app needs (at the Library shelf: “code, types, styles”). Tests and secrets stay at home (at the Library shelf: “the rest stays here”). The website collects it (at the Zoo website: “just the picker, please”). It comes in through the front door (at the Library shelf: “one front door ✓”). Then Kai tries to take a piece from the inside, and can't (amber, at the Zoo website: “the inside is locked”). That's on purpose. Now the inside can change without breaking anybody's page (at The behaviour: “I can still change ✓”).

#### Beginner

> Your cousin would like to have the puppet, so you send a parcel. In it, there's the puppet, its jacket, and a note about how to hold it. Your scissors stay at home. And you don't send a stage, because your cousin has one!

> **Like in real life:** in the box of a board game, there's the game and the rules. There's no table in it.

#### Advanced

> - **Write down what goes in.** Without a `files` list, the parcel had the tests in it, and even a `.env` file with a key. With the list, only the finished files were left _(tried out)_.
> - **Send the types along.** Then the editor shows which options there are, and marks a wrong one before anybody starts the app _(general)_.
> - **One front door.** With `exports`, the package says what may be imported. An import from the inside stopped with `ERR_PACKAGE_PATH_NOT_EXPORTED`. Without it, it just worked _(tried out)_, and then every file is part of your contract. Adding `exports` later can break somebody's app (Node.js).
> - **How do the styles get there?** As a CSS file that the app imports, or as class names that the app's own tool turns into CSS _(general)_. Say it in the first lines of your guide. See CSS Architecture.
> - **Don't pack what the app has already.** React is asked for, and not brought along _(general)_. See Design System Architecture.
> - **Say what's new, and what breaks,** in every version _(general)_. See Component Versioning.

> **Example:**
>
> ```text
> const parcel = {
>   exports: { ".": "./index.js" },
> };
> const mayTake = (path) =>
>   path in parcel.exports;
>
> mayTake("."); // true
> mayTake("./inside/list.js"); // false
> ```

**Terms:** Package · Entry point · Type definitions

---

## Scenarios

### Pulling at the inside (branches from step 6)

This scenario has two steps.

1. **A quick trick.**
   - _Scene:_ the zoo has a party, and Kai would like an orange picker for it (at the Zoo website: “orange for the party!”). There's no option for that. So Kai looks inside, and paints whatever comes first (at the Zoo website: “the first thing in it ✓”). It works. Then there's a small repair (at the Library shelf: “small repair: 1.0.1”), and now there's a picture in front of the field (at The behaviour: “a picture comes first”). The paint lands on the picture (red, at the Zoo website: “it’s blue again ✗”).
   - _Beginner:_ You want an orange jacket for the puppet. You paint the first thing from the top, and that's the jacket. Hooray! Then the puppet gets a hat. Next time, you paint the first thing from the top again. Now there's an orange hat and a blue jacket.
   - _Advanced:_ **What happened?** The CSS said "the first thing in the picker". After the update, that was something else, and the colour was gone _(tried out)_. **Nobody did anything wrong in the library.** The order inside was never promised, so 1.0.1 was right _(general)_. **How to tell:** selectors such as `.picker > div > span`, class names with random letters in them, and `!important` _(general)_. **It breaks quietly.** There's no error message. Only a picture test or a visitor notices _(general)_. **Ask why they do it.** If many people pull at the same place, something's missing on the outside _(general)_.
   - _Example:_

     ```text
     const first = (parts) => parts[0];

     first(["field", "list"]);
     // "field"
     first(["image", "field", "list"]);
     // "image"
     ```

   - _Everyday example:_ "Our flat is the third door on the left." Then they build a new door, and the pizza goes to the neighbours.
   - _Terms:_ Implementation detail · Regression

2. **Ask at the door.**
   - _Scene:_ now each piece gets a name that stays the same (at The behaviour: “a name for each piece”). Kai asks for the piece by its name (at the Zoo website: “the field in orange ✓”). The inside changes once more (at the Library shelf: “new inside: 1.0.2”), and the party goes on (at the Zoo website: “still orange ✓”).
   - _Beginner:_ You sew little name tags into the clothes: "hat", "jacket", "shoes". Then you say: "The jacket in orange, please!" It doesn't matter how many hats there are.
   - _Advanced:_ **A name is a promise.** With a fixed name on the field, the colour was still there after the same update _(tried out)_. **Several ways to offer it:** an attribute such as `data-slot="field"`, a class name for each piece, or a CSS variable such as `--picker-colour` _(general)_. This website's parts have such a `data-slot` _(this app)_. **Even better:** an option with a name, such as `look="party"`. Then the library knows about it, and tests it _(general)_. **Now it's part of the contract.** To rename it, you need a new big version _(general)_. See Component Versioning. **Web Components go further.** There, the browser itself keeps the inside closed. See Shadow DOM.
   - _Example:_

     ```text
     const byName = (all, name) =>
       all.find((part) => part === name);

     byName(["field", "list"], "field");
     // "field"
     byName(["image", "field"], "field");
     // "field"
     ```

   - _Everyday example:_ every child has a hook with a name on it. It doesn't matter if there's a new hook at the front.
   - _Terms:_ Styling hook · Breaking change

### Nobody looks after it any more (branches from step 5)

This scenario has two steps.

1. **Dust on the box.**
   - _Scene:_ three years later, nobody repairs the library any more (amber, at the Library shelf: “last repair: 3 years ago”). The website would like the new React, and the picker can't do that (amber, at The behaviour: “I don’t know that one”). It has to go. But the pages took it straight from the shelf, without a wrapper (red, at the Zoo website: “it’s on 12 pages ✗”).
   - _Beginner:_ The puppet shop has closed. The puppet's string breaks, and nobody sells that kind any more. And you need the puppet in twelve shows!
   - _Advanced:_ **It happens.** People change jobs, and companies change plans. A library that you don't pay for doesn't owe you anything _(general)_. **Signs:** no release for a long time, questions that nobody answers, and a warning when you install it _(general)_. **The first thing that breaks is often an update of something else:** the library says which React it fits, and the new one isn't among them _(general)_. **The real problem is the 12 places,** and not the library. Each page knows its names, its options and its habits _(general)_. **Don't wait too long.** The security of an old library is your problem, too. See Software Supply Chain Security.
   - _Example:_

     ```text
     const days = (from, to) =>
       (new Date(to) - new Date(from))
         / 864e5;

     days("2023-12-28", "2026-12-28");
     // 1096
     ```

   - _Everyday example:_ the printer still works, but nobody sells the ink for it.
   - _Terms:_ Maintenance · Peer dependency

2. **One door to change.**
   - _Scene:_ this time, the pages only know the zoo's own picker (at the Zoo website: “we ask for AnimalPicker”). Kai takes another library from the shelf (at the Library shelf: “a new one, please”), and connects it behind the same name (at The behaviour: “new body, same jobs ✓”). The same tests as before say whether it's right (at the Test table: “same tests, all fine ✓”). The pages don't notice anything (at the Zoo website: “12 pages, 1 change ✓”).
   - _Beginner:_ You get a new puppet, put the blue jacket on it, and lay it in the box called "Croco". In all twelve shows, they ask for Croco, just like before. You only try its mouth once more, to be sure.
   - _Advanced:_ **One file instead of 12.** Only the wrapper knows the library, so only the wrapper changes _(worked out)_. **The tests are the safety net.** They ask for what a visitor sees, and so they fit the new one as well _(general)_. **Small differences stay:** another animation, other keys, or another order in the page. Go through them with a list _(general)_. **Move step by step.** If there's no wrapper yet, build one first, around the old library. Move the pages to it, and then change the inside _(general)_. See Strangler Fig Pattern. **If it's a pattern that you copied,** nobody can take it away from you. But nobody repairs it for you either _(general)_.
   - _Example:_

     ```text
     const pages = 12;
     const changes = (wrapped) =>
       wrapped ? 1 : pages;

     changes(false); // 12
     changes(true); // 1
     ```

   - _Everyday example:_ if the light bulb breaks, you change the bulb. The lamp stays, and so does the switch.
   - _Terms:_ Wrapper · Regression

---

## Components

### Visitors (visitors)

- **Purpose:**
  - _Beginner:_ the children at your show: one watches, one plays, and one listens.
  - _Advanced:_ people use the same page in different ways: with a mouse or a finger, with keys only, or with a screen reader. Many mix them.
- **Technologies:** mouse and touch; keyboard; NVDA, JAWS, VoiceOver.

### The look (clothes)

- **Purpose:**
  - _Beginner:_ the puppet's clothes. You can change them, and it's still the same puppet.
  - _Advanced:_ colours, corners, spacing, font, and how each state looks. It takes its values from the design tokens.
- **Technologies:** CSS; CSS variables; Tailwind CSS.

### The behaviour (body)

- **Purpose:**
  - _Beginner:_ the puppet's body: it can wave and open its mouth.
  - _Advanced:_ the state (open, marked, picked), the keys, and where the focus goes. It's the hardest part to build, and the best reason for a library.
- **Technologies:** React; Base UI; Radix.

### The words (words)

- **Purpose:**
  - _Beginner:_ the puppet's voice. You know who it is, even with your eyes shut.
  - _Advanced:_ the role, the name and the state that the browser passes on to screen readers. The name has to come from the app.
- **Technologies:** HTML; ARIA; the accessibility tree.

### Library shelf (shelf)

- **Purpose:**
  - _Beginner:_ the puppet shop: with clothes, without clothes, or as a pattern.
  - _Advanced:_ component libraries that others have built. They come with a look, without one, or as code that you copy into your project.
- **Technologies:** MUI; Base UI; shadcn/ui.

### Test table (checks)

- **Purpose:**
  - _Beginner:_ here, you try out whether the mouth opens, before the show starts.
  - _Advanced:_ tests that use the part like a visitor, a check for common mistakes, and pictures of each look. They stay the same when the inside changes.
- **Technologies:** Playwright; Testing Library; axe-core.

### Zoo website (visit)

- **Purpose:**
  - _Beginner:_ your show, with the finished puppet in it.
  - _Advanced:_ Kai's page. It tells the picker what there is to choose from, and gets told what was picked. Through the lens, you can see the three layers.
- **Technologies:** React; Next.js; Vite.

## Glossary (all terms used above)

Component library · Screen reader · State · Role · Focus · Headless component · Wrapper · Design token · Prop · Event · Controlled component · Automated accessibility check · Regression · Package · Entry point · Type definitions · Implementation detail · Styling hook · Breaking change · Maintenance · Peer dependency

## Measured (Chromium, React 19.3, Base UI 1.9, axe-core 4.14, Node 22, 2026-12-28)

| What                                                   | Home-made  | The browser's `<select>` | Base UI's Select                       |
| ------------------------------------------------------ | ---------- | ------------------------ | -------------------------------------- |
| Reached with Tab                                       | no         | yes                      | yes                                    |
| Enter, Space, arrow down on the closed picker          | nothing    | arrow down: next animal  | Enter and arrow down open it           |
| Home, End, letter "p" (`<select>`: "p" while closed)   | nothing    | "p" picks Penguin        | first, last, Penguin                   |
| Escape in the open list                                | stays open | not tested               | closes, and the focus is on the picker |
| Click next to the open list                            | stays open | not tested               | closes                                 |
| What a screen reader is told                           | only text  | combobox "Animal"        | combobox "Animal"                      |
| Problems found by axe-core, closed and open            | 0 and 0    | 0, not tested            | 0 and 1 (moderate)                     |
| Added to the page, compressed, without React (67.7 kB) | 0.1 kB     | 0.1 kB                   | 39.9 kB                                |

| What                                                          | What happened, both times                   |
| ------------------------------------------------------------- | ------------------------------------------- |
| Base UI's Select without a label: axe-core                    | `button-name`, critical                     |
| Value fixed to "Lion", nobody listens, "Zebra" gets picked    | still "Lion"                                |
| CSS for "the first thing in it", before and after a new icon  | orange, then white                          |
| CSS for `data-slot="field"`, before and after the same change | orange both times                           |
| Import from the inside of a package, without `exports`        | works                                       |
| The same with `exports`                                       | `ERR_PACKAGE_PATH_NOT_EXPORTED`             |
| `npm pack` without a `files` list                             | with tests, source code and the `.env` file |
| `npm pack` with `files: ["dist"]`                             | `dist`, the README and `package.json`       |
| Parts of this website in `src/components/ui`                  | 13, and 12 of them use Base UI              |

**How it was measured:** four small pages with the same list of animals, built with Vite and used with Playwright's keyboard and mouse. The list there has four animals, and the scene only shows three. "What a screen reader is told" is what the browser reports. No real screen reader was used. The one moderate problem in Base UI's open list is `region`: the list is outside the page's main area. The styles were tried with a made-up picker. In the scene, the wrong paint leaves the picker blue, and in the tryout, it was white. Nothing was sent to the internet, and nothing was published.

## Review

1. **Sources.** All five pages have been read, and Base UI's own documentation as well. Three things were corrected, and five were added. They're listed under "Changes from the plan". What's still marked _(general)_ isn't on the pages: mainly how to choose a library, wrappers, and how teams work. _Recommended._ Alternative: more pages, for one more approval.

2. **The surprise in step 7:** the automatic check finds nothing wrong with the home-made picker. The text also says what such a check is good at. _Recommended._

3. **"Use the browser's `<select>` if its look is good enough"** (step 1). A lesson about libraries should say when you don't need one. _Recommended._

4. **"Clothes, body, voice" for beginners,** and "look, behaviour, words" on the board. "Headless" only shows up in the Advanced text. _Recommended._

5. **Product names:** MUI, Ant Design, Base UI, Radix and shadcn/ui, as examples and without a ranking. _Recommended._

6. **This website as a real example:** 13 parts copied, and 12 of them on Base UI. _Recommended._

7. **The wrapper gets an "it depends".** The text says when it's just one more file. _Recommended._

8. **New drawings:** seven for this lesson, and a file for what all drawings share. No change to the board itself. _Recommended._

9. **Boundaries:** Headless Components, Controlled vs Uncontrolled Components, ARIA, Accessibility, Accessibility Testing, Design Tokens, Theming, Component Versioning, Shadow DOM and a few more get one-line pointers. Words to search for: "shadcn/ui", "Base UI", "Radix", "MUI" and "component API". _Recommended._

10. **Not covered** (one line at most, or not at all): Compound Components, Storybook, Tree Shaking, how to publish a package step by step, and libraries for other frameworks. _Recommended._
