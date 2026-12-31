# Module script: CSS Modules, "A number for every name"

- **Status:** approved at Checkpoint 1 on 2026-12-31, with all ten review items. Built in English and Sinhala, Phase 7.
- **Plan approved** 2026-12-31, with all eight decisions:
  - a 2D board ([ADR-0013](../adr/0013-2d-board-second-visual-window.md)): it shows the names in the files, and what becomes of them;
  - the story is a cloakroom: two children both bring "my jacket", and each jacket gets a number;
  - seven parts: three CSS files, the build tool, the finished CSS, and two pages;
  - short, made-up numbers on the board, and real names in the Advanced text;
  - `composes` is shown, with its limits;
  - this website's fonts are a real example;
  - a tryout with Vite, which is already installed, and no new package;
  - one-line pointers, not lessons, for the neighbouring concepts.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here: small files of our own, built with **Vite 8** in two ways (its default, and with Lightning CSS), and read in **Chromium**: `.playwright-mcp/cmo-tryout/`. Two complete runs gave the same results. _(this app)_ is the code of this website. _(Next.js)_ is the documentation that comes with the installed version.
- **Fact check done** (2026-12-31), against four public pages: the CSS Modules project's [introduction](https://github.com/css-modules/css-modules/blob/master/README.md) and its page about [composition](https://github.com/css-modules/css-modules/blob/master/docs/composition.md), both _(CSS Modules)_, [Vite's features](https://vite.dev/guide/features.html) _(Vite)_, and [CSS modules in Lightning CSS](https://lightningcss.dev/css-modules.html) _(Lightning CSS)_.

## Changes from the plan

- **From the tryout:**
  - whether a name changes after an edit depends on the tool. With Vite's default, it changed with every edit. With Lightning CSS, it only changed when the file moved. So the scenario "Somebody copied the number" is about "you can't rely on it", and not about "it always changes";
  - a type check alone doesn't find a wrong name. The types that come with Vite and Next.js allow every name. It takes a list of the real names, and that's now step 2 of "A ticket for nothing";
  - an old class next to the new one keeps its other rules. That's the turning point of step 8.
- **From the pages:**
  - the project itself says that the order is undefined if two composed classes from different files set the same thing. We only saw one winner, so step 4 now warns about it instead of naming one;
  - `composes` has to come first in a rule;
  - the names from Lightning CSS are made from the file's path, which is just what we saw;
  - Vite calls building with Lightning CSS experimental. So the lesson says "with Lightning CSS", and not that it's the usual way.
- **The rail in the build tool is the ticket list.** So the lens is only needed on the page, in steps 3 and 4.

---

## Learning objectives

After this module, the learner can:

1. Explain why two files with the same class name get in each other's way.
2. Say what CSS Modules changes, and when.
3. Use a name from a module in a page.
4. Share a rule between files.
5. Say what CSS Modules doesn't protect.
6. Make a part that others can change from outside, on purpose.
7. Say what the browser gets in the end.
8. Move an old page over step by step.

## The running example

| Thing        | Value (illustrative)                                                               |
| ------------ | ---------------------------------------------------------------------------------- |
| The pages    | "Penguins" and "Lions", on the zoo's website                                       |
| The files    | `penguins.module.css`, `lions.module.css` and `shared.module.css`                  |
| The titles   | Both are called `title`. The penguins' is blue, and the lions' is orange           |
| The numbers  | `title_17`, `sale_18`, `text_19`, `banner_20`, `title_42`, `button_90`: made up    |
| The old file | `old.css`, with `title` and `menu`, in brown. In step 8, it's where Shared CSS was |
| In the story | A cloakroom, where every jacket gets a number                                      |

## The scene

A 2D board, 960 × 560. On the left are the files, in the middle is the build tool with the finished CSS below it, and on the right are the pages.

| Part          | Drawing       | Looks                                                                                                                                | Role                   |
| ------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ---------------------- |
| Penguins CSS  | penguins-file | title and sale, title, with a rule for `p`, with text, with a banner, teal title                                                     | Module file            |
| Lions CSS     | lions-file    | title, with a setting, with a copied name, with a sign, empty                                                                        | Module file            |
| Shared CSS    | shared-file   | button, with a setting, old, one name fewer, empty                                                                                   | For both pages         |
| Build tool    | cloakroom     | numbers, no numbers yet, only one, shared, banner, `p`, text, old names, half moved, moved, copied, new number, sign, empty          | Gives out numbers      |
| Finished CSS  | finished-css  | numbers, one title, clash, shared, `p`, text, setting, a file for each page, without the banner, old, half, moved, copied, new, sign | What the browser loads |
| Penguins page | fish-page     | blue and sale, blue, orange, plain, green text, with a line, green title                                                             | Website                |
| Lions page    | roar-page     | orange and button, orange, plain, green text, orange button, old, half moved                                                         | Website                |

**Lines:** each file → Build tool; Build tool → Finished CSS; Finished CSS → both pages. When a page asks for a ticket, there's also a line from the Build tool to that page.

The colours on the board belong to the example, and stay the same in both themes of this website.

---

## Chapter 1: Names that can't clash

### Step 1. Two titles, one name

**Scene:** The penguins are happy (at the Penguins page: “my title is blue ✓”). Then the lions get a title, too. Mia uses the same name for it (at the Lions CSS: “title? orange, please”). The build tool puts both files together (at the Build tool: “I just pass it all on”). Now the same name is there twice (at the Finished CSS: “title twice? last wins”). That's fine for the lions (at the Lions page: “pretty! ✓”). But the penguins have lost their colour (amber, at the Penguins page: “where’s my blue?”).

#### Beginner

> Two children come to a party. Both have a jacket. They throw them on one pile, and both say: "That's my jacket!" When the first child wants to go home, somebody hands them the jacket on top. But that's the other child's!

> **Like in real life:** two families both write "Mum" on a parcel. Now nobody knows which mum it's for.

#### Advanced

> - **All class names share one big list.** The browser doesn't know which file a rule came from _(general)_. We loaded two files that both had `.title`. Both titles were orange, on every page _(tried out)_.
> - **Nobody did anything wrong.** Each file is fine on its own. The mistake only shows up when they're together _(general)_.
> - **The more people, the more likely.** Names such as `title`, `button` or `header` are the first ones everybody thinks of _(general)_.
> - **You can agree on longer names,** such as `penguins-title`. But nobody checks that _(general)_. See CSS Architecture.
> - **CSS Modules lets a tool do it.** You write the short name, and the tool makes a longer one that nobody else has _(Next.js)_.

> **Example:**
>
> ```text
> const files = [
>   { title: "blue" },
>   { title: "orange" },
> ];
> const css =
>   Object.assign({}, ...files);
>
> css.title; // "orange"
> ```

**Terms:** Global CSS · CSS Modules

### Step 2. Everything gets a number

**Scene:** This time, the build tool looks after the names (at the Build tool: “now I’m a cloakroom”). The penguins hand in theirs (at the Penguins CSS: “one title, please”), and it gets a number (at the Build tool: “that’s number 17”). The lions have the same name (at the Lions CSS: “I have a title, too”). It gets a different number (at the Build tool: “and that’s number 42”). In the finished CSS, there are two names now (at the Finished CSS: “17 and 42 don’t fight ✓”). But the pages still ask for "title", and nothing is called that any more (amber, at the Penguins page: “and which one’s mine?”).

#### Beginner

> At the theatre, there's a cloakroom. You hand in your jacket, and somebody hangs a number on it: 17. The next child has a jacket just like yours. It gets number 42. Now nobody can mix them up, even if they look the same.

> **Like in real life:** at the shoe repair shop, every pair gets a number. So it doesn't matter that ten people bring brown shoes.

#### Advanced

> - **The file's name turns it on.** A file that ends in `.module.css` is a CSS module _(Next.js)_. The code in it is normal CSS _(general)_.
> - **It happens when the website is built,** and not in the browser. The browser only sees normal class names, so every browser can do it _(general)_.
> - **Every tool makes different names.** Our two `title`s became `_title_1782o_1` and `_title_ac3lz_1` with Vite's default, and `_2Bsd-a_title` and `FiIhAa_title` with Lightning CSS _(tried out)_.
> - **The number isn't random.** It's a hash: a short code worked out from something. The same files gave the same names, also in another folder _(tried out)_.
> - **What it's worked out from depends on the tool.** With Vite's default, the name was a new one when only the colour changed _(tried out)_. Lightning CSS uses the path of the file _(Lightning CSS)_. So the name stayed until the file moved _(tried out)_.
> - **On our board, the numbers are made up,** so that they're short _(general)_.

> **Example:**
>
> ```text
> const hash = (text) =>
>   [...text].reduce((n, c) =>
>     (n * 31 + c.charCodeAt(0))
>       % 97, 7);
>
> "title_" + hash("penguins.css");
> // "title_16"
> "title_" + hash("lions.css");
> // "title_66"
> ```

**Terms:** CSS Modules · Build tool · Hash

### Step 3. The ticket

**Scene:** The penguins' page only knows the short name. So it asks (at the Penguins page: “what’s my title called?”). The build tool has a list, and looks it up (at the Build tool: “here’s your ticket: 17”). The lens shows what's on the page now (at the Penguins page: “so that’s title_17”). With that, the page finds its rule (at the Penguins page: “blue again ✓”). The lions ask, too (at the Lions page: “and mine?”), and get their own number (at the Build tool: “42, there you go”). Both have their colour, although both only said "title" (at the Lions page: “and mine’s orange ✓”).

#### Beginner

> You don't have to remember where your jacket hangs. You've got a ticket! You show it, and you get your own jacket back. The other child has a ticket, too, with a different number. Both of you just say: "My jacket, please."

> **Like in real life:** in your phone, you tap on "Grandma". You don't know her number by heart. Your phone looks it up, and calls the right one.

#### Advanced

> - **The import gives you a list** of the short names and the real ones _(CSS Modules)_. `import styles from "./penguins.module.css"` gave us the object `{ title: "_title_1782o_1" }` _(tried out)_.
> - **You use it like any object:** `className={styles.title}` _(Next.js)_. The long name then ends up in the HTML.
> - **Names with a hyphen need brackets:** `styles["big-title"]`. That's why many people write `bigTitle` _(general)_.
> - **You can choose with a variable:** `styles[size]`. But a name put into the page as text, such as `class="title"`, won't find anything _(general)_.
> - **This website has such names, too.** We have no CSS module of our own. But for each of our three fonts, Next.js makes one. Look at the start of this page's HTML: `MTfncW_variable` is one of them _(this app)_.

> **Example:**
>
> ```text
> const fish = { title: "title_17" };
> const lion = { title: "title_42" };
>
> fish.title; // "title_17"
> lion.title; // "title_42"
> ```

**Terms:** Class map · CSS Modules

---

## Chapter 2: Everyday use

### Step 4. Two numbers on one ticket

**Scene:** Kai has a round, blue button that everybody may use (at the Shared CSS: “one button for all”). The penguins would like it, with a different colour (at the Penguins CSS: “that one, but in orange”). The build tool gives them one ticket with two numbers (at the Build tool: “sale? that’s 18 and 90”). The lens shows both (at the Penguins page: “one button, two names”). It's round because of 90, and orange because of 18 (at the Penguins page: “round and orange ✓”). The lions take it as it is (at the Lions page: “round and blue ✓”).

#### Beginner

> You hand in your jacket and an umbrella. The umbrella belongs to everybody in your family. You still get only one ticket, with two numbers on it. When you show it, you get both.

> **Like in real life:** "One pizza Margherita, with olives, please." You don't have to explain what a Margherita is. You only say what's different.

#### Advanced

> - **`composes` puts names together:** `.sale { composes: button from "./shared.module.css"; background: orange; }`. The list then had two names for `sale` _(tried out)_.
> - **Nothing is copied.** The rule for the shared button is only there once. The page gets both classes _(tried out)_.
> - **Your own rule won,** because the shared file came first in the finished CSS _(tried out)_.
> - **Don't let two shared rules set the same thing.** We asked for `a` and then `b`, and the other way round. Both times, the same one won _(tried out)_. If they come from different files, the order isn't even defined _(CSS Modules)_.
> - **It only works in a simple rule** with a single class, and it has to come first in it _(CSS Modules)_. In `.card .sale`, both tools stopped with an error _(tried out)_. And with Turbopack, the shared file has to be a module, too _(Next.js)_.
> - **A wrong name can slip through.** We asked another file for a name it didn't have, and neither tool complained _(tried out)_.
> - **You can do without it.** Two names in the page do the same: `${shared.button} ${styles.sale}` _(general)_. Or make the button a component. See Component Libraries.

> **Example:**
>
> ```text
> const all = { button: "button_90" };
> const penguins = {
>   sale: `sale_18 ${all.button}`,
> };
>
> penguins.sale.split(" ");
> // ["sale_18","button_90"]
> ```

**Terms:** composes · CSS Modules

### Step 5. What gets no number

**Scene:** The penguins want green text. Kai writes a rule for every `p`, which is a paragraph (at the Penguins CSS: “p: make it green”). But the build tool only knows names (at the Build tool: “p? that’s not a name”). So the rule goes through as it is (at the Finished CSS: “then p stays p”). The penguins like it (at the Penguins page: “nice and green ✓”). But the lions have paragraphs, too (amber, at the Lions page: “why’s my text green?”). So Kai gives it a name (at the Penguins CSS: “then I’ll call it text”). Now it gets a number (at the Build tool: “text? number 19!”), and nobody else can meet it (at the Finished CSS: “and text_19 stays home”). The lions are happy again (at the Lions page: “mine’s black again ✓”).

#### Beginner

> At the cloakroom, somebody hangs numbers on jackets. But then you hear a loud voice: "Everybody take off your shoes!" There's no number on that. It's for everybody in the whole theatre. Even for the people who only wanted to buy a ticket.

> **Like in real life:** you close the door of your room, so nobody comes in. But when you play the drums, the whole house can still hear you.

#### Advanced

> - **Only names that you make up get a new one:** classes and animations _(CSS Modules)_. In our test, ids did, too _(tried out)_.
> - **Tags and attributes stay as they are.** `p` and `[data-open]` were the same as before, and `p` turned text red on a page that had never heard of the file _(tried out)_.
> - **Even with a class in front.** `.card p` stays in the card. But it also changed a `p` that belonged to another part inside the card _(tried out)_. A class for each piece is safer _(general)_.
> - **You can let a name out on purpose:** `:global(.dark) .card`. Then `.dark` stayed `.dark`, and `.card` got its new name _(tried out)_.
> - **CSS variables stayed the same, too** _(tried out)_. Lightning CSS can change them if you ask it to. That's a setting of its own _(Lightning CSS)_.
> - **Some tools can be strict.** When we switched on Lightning CSS's `pure` mode, a rule for only `p` was an error _(tried out)_. Next.js is strict like that when it builds with webpack _(Next.js)_.
> - **It's not a wall.** Things that are inherited, such as the text colour, still get in and out _(general)_. See Shadow DOM.

> **Example:**
>
> ```text
> const rename = (css) =>
>   css.replace(/\.(\w+)/g, ".$1_19");
>
> rename(".text"); // ".text_19"
> rename("p"); // "p"
> ```

**Terms:** Global CSS · Selector · Scope

### Step 6. Please change it from outside

**Scene:** The lions use the shared button, too. But today, they'd like a different colour (at the Lions page: “an orange one, please?”). They can't get at its rule from outside. So Kai builds in a setting (at the Shared CSS: “you may choose my colour”). The lions use it (at the Lions CSS: “orange, then!”). From now on, the button looks for a wish first, and otherwise it's blue (at the Finished CSS: “is a colour set? take it”). The lions have what they wanted (at the Lions page: “orange, as I like it ✓”). And nobody else has noticed anything (at the Penguins page: “mine’s still the same ✓”).

#### Beginner

> You can't just go behind the counter at the cloakroom and paint the jackets. But there's a little box on the counter: "Your wishes, please!" You put in a note: "Orange." The people at the cloakroom read it, and do it. That way, they always know what's going on.

> **Like in real life:** you don't open up the lamp to make it darker. It has a switch for that on the outside.

#### Advanced

> - **A CSS variable is a good setting:** `background: var(--button-color, blue)`. The page around it says `--button-color: orange`. It worked in both orders of the files _(tried out)_.
> - **Handing in a class is common, but tricky:** `<Button className={styles.mine} />`. Both rules are equally exact. So ours only won when its file came last _(tried out)_.
> - **The order of the files follows the order of your imports** _(Next.js)_. A tool that sorts imports can change how your page looks _(Next.js)_.
> - **Layers solve that, too.** Put shared parts in a lower layer _(general)_. See CSS Architecture.
> - **Only a few settings.** Each one is a promise that you have to keep _(general)_. See Component Libraries and CSS Variables.
> - **Don't reach inside.** The scenario "Somebody copied the number" shows why _(tried out)_.

> **Example:**
>
> ```text
> const button = (wish = {}) =>
>   wish["--button-color"] ?? "blue";
>
> button(); // "blue"
> button({
>   "--button-color": "orange",
> }); // "orange"
> ```

**Terms:** CSS variable · Source order

---

## Chapter 3: In a big project

### Step 7. What the browser gets

**Scene:** All of this happens before anybody opens the website (at the Build tool: “done before you visit”). In the end, there's only normal CSS (at the Finished CSS: “a file for each page”). The penguins' page takes its own file and the shared one (at the Penguins page: “I only load what’s mine”). So does the lions' page (at the Lions page: “me, too ✓”). But there's a rule in there that no page uses (amber, at the Finished CSS: “who needs banner_20?”). The build tool doesn't dare to throw it away (at the Build tool: “maybe someone does”). Kai looks in the penguins' code (at the Penguins CSS: “nobody! out it goes”). Now it's a little less (at the Finished CSS: “one less to load ✓”).

#### Beginner

> When you come to the theatre, everything has been ready for a long time. The numbers are on the hooks, and you don't have to wait. But there's an old scarf on hook 20. Whose is it? They leave it there. Maybe somebody will come back for it. You have to tell them: "Nobody. You can throw it away."

> **Like in real life:** you pack your bag the evening before. In the morning, you just pick it up. But if you don't look, there's still last week's apple in it.

#### Advanced

> - **The CSS is a normal file.** The browser doesn't have to work anything out with JavaScript. That's the big difference to some kinds of CSS-in-JS _(general)_. See CSS-in-JS.
> - **What's left in the JavaScript is the list of names.** Ours also had the name that nobody used _(tried out)_.
> - **Each page gets its own CSS.** We built two pages. Each one loaded its own file and the shared one, and not the other page's _(tried out)_. Next.js does that as well _(Next.js)_. See Code Splitting.
> - **Rules that nobody uses stay.** Both tools left `.unused` in _(tried out)_. After all, `styles[name]` could still ask for it _(general)_.
> - **But they're easy to find.** Only the files that import a module can use its names. So you search there, and not in the whole project _(general)_.
> - **Look at the finished website.** While you develop, the order of the CSS can be different from the finished version _(Next.js)_.

> **Example:**
>
> ```text
> const list =
>   ["title", "sale", "banner"];
> const code = "s.title s.sale";
>
> list.filter((name) =>
>   !code.includes("s." + name));
> // ["banner"]
> ```

**Terms:** Unused CSS · Code splitting · Build tool

### Step 8. Moving in, file by file

**Scene:** The lions' page still uses an old file (at the Shared CSS: “I’m the old file”). Its names aren't in a module (at the Build tool: “old names: no numbers”). Kai starts with one of them (at the Lions CSS: “the title moves in here”). To be careful, the page keeps the old name as well. The new colour is there, but something isn't right (amber, at the Lions page: “orange, but so wide?!”). The letters are as far apart as before, because the old rule still counts (at the Lions page: “I’m wearing both names”). So the old name goes, and its rule, too (at the Shared CSS: “then the old one goes”). Now everything comes from the new file (at the Lions page: “now it’s all mine ✓”). And tomorrow, it's the next one's turn (at the Shared CSS: “menu, you’re next”).

#### Beginner

> You get a new jacket. But you put it on over the old one! Now it's the new colour, but it's far too thick. So you take off the old one first. Tomorrow, you do the same with your shoes. You don't have to change everything on one day.

> **Like in real life:** you move house one box at a time. And when you've unpacked a box in the new house, you don't leave the same things in the old one.

#### Advanced

> - **Old and new can live side by side.** Files without `.module` in their name stay global. So you can move over one part at a time _(general)_.
> - **Two names mean two rules.** With both classes, the new colour won, but the old spacing between the letters stayed. With only the new one, it was gone _(tried out)_.
> - **A more exact old rule wins.** `main .title` beat our new class as long as the old name was still on the page. Without it, the new one won _(tried out)_.
> - **Before you delete an old rule, search for its name** everywhere, also in tests and in texts from a database _(general)_. Then compare pictures from before and after. See Visual Regression Testing.
> - **What stays global?** Fonts, colours as variables, and simple rules for tags such as `body` _(general)_.
> - **Is it the right choice for you?** It is if you like to write normal CSS, and want safe names. If you'd rather not think of names at all, see Tailwind CSS. If styles depend a lot on data, see CSS-in-JS _(general)_.

> **Example:**
>
> ```text
> const old =
>   { color: "brown", gap: 8 };
> const fresh = { color: "orange" };
>
> ({ ...old, ...fresh });
> // {"color":"orange","gap":8}
> ```

**Terms:** Global CSS · Legacy CSS

---

## Scenarios

### A ticket for nothing (branches from step 3)

This scenario has two steps.

1. **Two letters swapped.**
   - _Scene:_ Kai is in a hurry, and mixes up two letters (at the Penguins page: “titel, please!”). The build tool looks at its list. There's no such name, but it doesn't say much about it (at the Build tool: “not here. oh well”). The page gets nothing (amber, at the Penguins page: “my ticket’s empty”). And so the title has no colour (red, at the Penguins page: “no name, no colour ✗”).
   - _Beginner:_ You say: "My jocket, please!" They look, and there's no jocket. But they don't ask what you mean. They just give you nothing. And now you're standing outside, and it's cold.
   - _Advanced:_ **A name that isn't there is `undefined`.** That's how JavaScript objects work. Our build went through without a word _(tried out)_. **In React, you see no class at all.** In a text such as `class="${styles.titel}"`, it says `undefined` in the HTML _(tried out)_. **It happens when you rename, too.** You change the name in the CSS, and forget one place in the code _(general)_. **You only notice it by looking.** The page works, but a bit of it is plain _(general)_. **Search the finished HTML for `undefined`.** That's a quick first check _(general)_.
   - _Example:_

     ```text
     const styles = { title: "title_17" };

     `class="${styles.title}"`;
     // "class=\"title_17\""
     `class="${styles.titel}"`;
     // "class=\"undefined\""
     ```

   - _Everyday example:_ you type a wrong number into the lift. It doesn't say "wrong floor". It just opens the door somewhere, and you stand there.
   - _Terms:_ Class map · undefined

2. **A list of all names.**
   - _Scene:_ this time, the build tool writes down all its names (at the Build tool: “here’s a list of names”). Now the code can be checked before anybody sees the page (red, at the Penguins page: “titel isn’t on the list!”). Kai sees it at once (at the Penguins page: “oh! it’s title”), and asks for the right one (at the Build tool: “17, there you go”). The title has its colour back (at the Penguins page: “blue ✓”).
   - _Beginner:_ Now there's a big sign next to the cloakroom. It shows everything that's hanging there: jacket, hat, umbrella. Before you say anything, you have a look. "Jocket" isn't there. Oh, it's called "jacket"!
   - _Advanced:_ **TypeScript doesn't help by itself.** The types that come with Vite and Next.js allow every name. So `styles.titel` was fine _(tried out)_. **With a list of the real names, it's an error:** `Property 'titel' does not exist`, and it even asks `Did you mean 'title'?` _(tried out)_. **Tools can write that list for you,** as a file next to the CSS, such as `penguins.module.d.css.ts` _(general)_. It has to be made again after every change _(general)_. **Some editors can do it live.** Then you get suggestions while you type _(general)_. **Another way: one stricter setting.** With `noUncheckedIndexedAccess`, every name counts as "maybe missing". But then the right names were errors, too _(tried out)_.
   - _Example:_

     ```text
     const list = ["title", "sale"];
     const code = ["title", "titel"];

     code.filter((n) =>
       !list.includes(n));
     // ["titel"]
     ```

   - _Everyday example:_ in a restaurant, you read the menu first. Then you don't order something they don't have.
   - _Terms:_ Type declarations · Class map

### Somebody copied the number (branches from step 6)

This scenario has two steps.

1. **Seventeen isn't seventeen.**
   - _Scene:_ Mia wants a line under the penguins' title, for a party. Mia looks at the page, sees the long name, and writes it down (at the Lions CSS: “title_17 gets a line”). It works (at the Penguins page: “a line for the party ✓”)! The next day, Kai changes the colour (at the Penguins CSS: “I’d like green better”). The build tool gives out a new number (at the Build tool: “it’s new? then it’s 23”). The title is green, but the line is gone (amber, at the Penguins page: “where’s my line?”). Mia's rule is still looking for the old number (red, at the Lions CSS: “17? nobody there ✗”).
   - _Beginner:_ You've seen that your friend's jacket hangs on number 17. So you put some chocolate in the pocket of number 17. The next day, your friend's jacket is on number 23. And now the chocolate is in somebody else's pocket. Or in none at all!
   - _Advanced:_ **The long name isn't a promise.** It belongs to the tool, and not to you _(general)_. **When it changes depends on the tool.** With Vite's default, a new line in the same rule was enough, and the copied rule stopped working. With Lightning CSS, it went on working, but only until the file moved _(tried out)_. **So it can go well for a long time.** Then somebody updates the tool or tidies up the folders, and it breaks _(general)_. **Tests do it, too.** A test that looks for `.title_17` breaks although the page is fine _(general)_. **Nobody tells you.** A rule that fits nothing isn't an error _(general)_.
   - _Example:_

     ```text
     const page = (n) => `title_${n}`;
     const copied = "title_17";

     page(17) === copied; // true
     page(23) === copied; // false
     ```

   - _Everyday example:_ "Grandpa's car is in parking space 17." That was yesterday. Today, somebody else's car is there.
   - _Terms:_ Hash · Global CSS

2. **A name that stays.**
   - _Scene:_ the penguins put something on their title that's meant for others (at the Penguins page: “I’ll wear a sign: title”). Mia uses that from now on (at the Lions CSS: “then I’ll go by the sign”). Then Kai changes the colour once more (at the Penguins CSS: “blue after all”). Again, there's a new number (at the Build tool: “new again? then it’s 31”). But this time, that doesn't matter (at the Penguins page: “the line’s still there ✓”).
   - _Beginner:_ Your friend puts a sign on their jacket. It says: "Tom". Now you don't look at the number any more. You look for "Tom". The jacket can hang wherever it likes, and you'll always find it.
   - _Advanced:_ **Give others something that's meant to last.** For example an attribute: `data-part="title"`. CSS Modules left attributes alone _(tried out)_. **Then a rule can use it:** `[data-part="title"]`. It isn't renamed, so it counts on every page that loads it _(tried out)_. **For a single value, a CSS variable is enough.** See step 6. **For tests, go by what people see,** such as the role and the text of a button _(general)_. See React Testing Library. **Write down what's meant for others.** Everything else may change at any time _(general)_. **You can choose how the names look.** Some teams keep the file's name in them, which helps when you look for mistakes. Lightning CSS has a pattern for it _(Lightning CSS)_. But that doesn't make them a promise, either _(general)_.
   - _Example:_

     ```text
     const title = (number) => ({
       class: `title_${number}`,
       part: "title",
     });

     title(23).part === title(31).part;
     // true
     ```

   - _Everyday example:_ a shop can move to another street. If you look for its name and not for the house number, you'll still find it.
   - _Terms:_ Data attribute · Global CSS

---

## Components

### Penguins CSS (penguins-file)

- **Purpose:**
  - _Beginner:_ a list of wishes for the penguins' page: "title: blue".
  - _Advanced:_ a CSS module: normal CSS in a file that ends in `.module.css`. Its class names only count for whoever imports it.
- **Technologies:** CSS; Sass; PostCSS.

### Lions CSS (lions-file)

- **Purpose:**
  - _Beginner:_ the lions' own wishes. They may use the same words as the penguins.
  - _Advanced:_ a second module. It can have the same names as the first one, because each file gets names of its own.
- **Technologies:** CSS; Sass; PostCSS.

### Shared CSS (shared-file)

- **Purpose:**
  - _Beginner:_ things that everybody may use, such as the round button.
  - _Advanced:_ a module that others import or compose from. In step 8, an old global file is in its place.
- **Technologies:** CSS; composes; CSS variables.

### Build tool (cloakroom)

- **Purpose:**
  - _Beginner:_ the cloakroom. It hangs a number on every name, and gives you a ticket.
  - _Advanced:_ it reads each module, makes a new name for every class, writes the CSS, and turns the import into an object with the names.
- **Technologies:** Vite; webpack; Turbopack; Lightning CSS.

### Finished CSS (finished-css)

- **Purpose:**
  - _Beginner:_ what's really hanging on the hooks in the end, with all the numbers.
  - _Advanced:_ normal CSS files with the new names. They can be split up, so that each page only loads what it needs.
- **Technologies:** CSS; CDN; browser cache.

### Penguins page (fish-page)

- **Purpose:**
  - _Beginner:_ the page with the penguin. It wants a blue title.
  - _Advanced:_ a page whose code imports a module, and puts the names from its list into the HTML.
- **Technologies:** React; Vue; Next.js.

### Lions page (roar-page)

- **Purpose:**
  - _Beginner:_ the page next door. It also has a title, but in orange.
  - _Advanced:_ the second page. It shows that the same short name is safe now, and in step 8, how to move away from an old file.
- **Technologies:** React; Vue; Next.js.

## Glossary (all terms used above)

Build tool · Class map · Code splitting · composes · CSS Modules · CSS variable · Data attribute · Global CSS · Hash · Legacy CSS · Scope · Selector · Source order · Type declarations · undefined · Unused CSS

## Measured (Vite 8.3.8 and Lightning CSS 1.32.0, read in Chromium, 2026-12-31)

| What                                                             | Vite's default                                | With Lightning CSS                        |
| ---------------------------------------------------------------- | --------------------------------------------- | ----------------------------------------- |
| Two plain files with `.title`, both loaded                       | both titles orange                            | not compiled, so the same                 |
| `.title` in two modules                                          | `_title_1782o_1` and `_title_ac3lz_1`         | `_2Bsd-a_title` and `FiIhAa_title`        |
| The same files in another folder                                 | same name                                     | same name                                 |
| Another colour; one more rule above                              | new name, both times                          | same name, both times                     |
| The file moved into a folder                                     | same name                                     | new name                                  |
| A name that isn't there                                          | `undefined`, no complaint                     | `undefined`, no complaint                 |
| `composes` from another file                                     | two names; our own colour won                 | two names; our own colour won             |
| `composes` with a name that isn't there: same file, another file | error; no complaint, `undefined` in the names | no complaint; no complaint, only our name |
| `composes` in `.c .a`                                            | error                                         | error                                     |
| `composes` from `a` then `b`, and from `b` then `a`              | the same winner                               | the same winner                           |
| Classes, ids, animations                                         | new names                                     | new names                                 |
| `p`, `[data-open]`, `:global(.dark)`, a layer's name, `--brand`  | as before                                     | as before                                 |
| A rule for `p`, on a page that doesn't use the module            | the text was red                              | the text was red                          |
| `.card p`, with a `p` of another part inside the card            | changed                                       | changed                                   |
| A rule that nobody uses                                          | still there, also in the list                 | still there, also in the list             |
| A rule with a copied name, after a new line in the original      | stopped working                               | still worked                              |
| `pure` mode: `p`; `.card p`                                      | not tried                                     | error; fine                               |

| What (Vite's default only)                                               | What happened                                     |
| ------------------------------------------------------------------------ | ------------------------------------------------- |
| A class handed in: its file last, its file first                         | won, lost                                         |
| A CSS variable handed in: both orders of the files                       | worked, worked                                    |
| Two pages with one shared file                                           | each loaded the shared file and its own           |
| Old and new class together                                               | new colour, old letter spacing                    |
| `main .title` against the new class: with the old name, without it       | the old one won, the new one won                  |
| TypeScript, `styles.titel`: types from Vite and Next.js; a list of names | no complaint; error, with "Did you mean 'title'?" |
| This website: classes from CSS Modules at the start of the HTML          | three, one for each font                          |

**How it was measured:** small files written for this lesson. Nothing was sent to the internet. Other tools, such as webpack, can make other names and may complain about other things.

## Review

1. **Sources.** The Next.js documentation is on this computer, and has been read. What the two tools do was tried out. Four public pages have been read as well, and nothing in them contradicts the tryout. What's marked _(general)_ is common knowledge without a page behind it. _Recommended._

2. **The numbers on the board are made up.** `title_17` is easier to read than `_title_1782o_1`. The Advanced text of step 2 shows real ones, and says so. _Recommended._

3. **Step 2 ends with a loss.** Both pages are plain for a moment, because they still ask for "title". It's true, and it leads to step 3. _Recommended._

4. **"It changes after every edit" would be wrong.** It did with Vite's default, but not with Lightning CSS. The scenario shows one case, and the Advanced text explains the difference. _Recommended._

5. **TypeScript alone doesn't find the wrong name.** Many people think it does. The scenario says what's missing. _Recommended._

6. **`composes` with its limits.** Step 4 shows it, and also says how to do without it. _Recommended._ Alternative: only two classes in the page.

7. **Shared CSS changes its role in step 8.** There, an old global file is in its place, and the board's names stay the same. _Recommended._ Alternative: an eighth part, but the left side has no room for it.

8. **New drawings:** seven, in a file of their own. The browser frame, the penguin and the lion are shared with earlier lessons. The board itself doesn't change. _Recommended._

9. **Boundaries:** CSS Architecture, Component Libraries, CSS-in-JS, Tailwind CSS, CSS Variables, Shadow DOM, Code Splitting, Visual Regression Testing and React Testing Library get one-line pointers at most. Words to search for: "module.css", "composes", "scoped CSS", "class names" and ":global". _Recommended._

10. **Not covered** (one line at most, or not at all): Sass inside modules, `@value`, named imports, server rendering, and how to set up each tool. _Recommended._
