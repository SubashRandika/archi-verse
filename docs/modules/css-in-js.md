# Module script: CSS-in-JS, "Clothes made to measure"

- **Status:** draft for Checkpoint 1.
- **Plan approved** 2026-12-31, with all eight decisions:
  - a 2D board ([ADR-0013](../adr/0013-2d-board-second-visual-window.md)): it shows the rules in the page, and who puts them there;
  - the story is a tailor, who sews while you wait, or the night before;
  - seven parts: the button's code, the ticket data, the style library, the build tool, the server, the styles in the page, and the page;
  - both kinds are taught: styles made in the browser, and styles made at build time;
  - the idea comes first, and names of libraries only appear in the Advanced text;
  - a tryout with the real styled-components and vanilla-extract, in a temporary folder outside the project. The app gets no new package;
  - a balanced verdict: when it fits, what it costs, and where it's difficult;
  - one-line pointers, not lessons, for the neighbouring concepts.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here: small programs of our own with **styled-components 6.7.0**, **vanilla-extract 1.21.3** and **React 19.3.1**, read in **Chromium**: `.playwright-mcp/cij-tryout/`. Two complete runs gave the same results, apart from a few milliseconds. _(Next.js)_ is the documentation that comes with the installed version. _(React)_ and the names of libraries, such as _(styled-components)_, are their own pages and readmes. _(worked out)_ follows from the numbers shown.
- **Fact check:** six public pages read on 2026-12-31: React (`useInsertionEffect`), styled-components (Advanced Usage), its maintainer's post on Open Collective, Emotion (Introduction), vanilla-extract (Getting Started) and StyleX (Introduction). The Next.js guide and the readmes of the two libraries were read on this computer. The script was corrected where they said something else.

## Changes from the plan

- **The second scenario is a different one.** The plan had "Too many dresses", but step 6 already tells that whole story. Now it's "Where did my name go?": a field that is made inside another component loses what you typed. We tried it out, and it really happens.
- **From the tryout:**
  - styled-components 6.7.0 does run in server components. What didn't work there is a theme from `ThemeProvider`. So step 8 says "I don't know any theme", and not "I can't do it";
  - sewing a rule isn't slow by itself. 300 new rules took about 40 to 70 milliseconds here. So the lesson counts rules, and doesn't call it slow;
  - a strict security policy stopped the styles completely. Step 5 mentions it.
- **From the fact check:**
  - React's documentation doesn't recommend adding `<style>` tags at runtime. It recommends CSS files for fixed styles, and inline styles for changing ones. That's now in steps 4 and 8;
  - the maintainer of styled-components wrote in 2025 that it's in "maintenance mode", and advised against it for new projects. Newer versions have come out since then. Step 8 says both;
  - a component whose look never changes costs nothing when it's drawn again. Step 4 said that every component does.

---

## Learning objectives

After this module, the learner can:

1. Say what CSS-in-JS is, and why people like it.
2. Let a look depend on data.
3. Explain why the same look isn't made twice.
4. Say what the browser has to do before it can show the look.
5. Explain what the server has to send along.
6. Use a CSS variable for values that change all the time.
7. Say what a build tool can do beforehand, and what it can't know.
8. Choose the kind that fits, and move over piece by piece.

## The running example

| Thing           | Value (illustrative)                                                         |
| --------------- | ---------------------------------------------------------------------------- |
| The page        | "Zoo tickets", with the number of tickets that are left                      |
| The button      | "Buy". It's blue, and orange when fewer than 5 tickets are left              |
| The bar         | As wide as the number of tickets: 40 tickets, 40%                            |
| The class names | `k7` (blue), `m4` (orange), `w50`, `w40`, `w30`, `v1`, `f1` to `f3`: made up |
| In the story    | A tailor who sews clothes for the page                                       |

## The scene

A 2D board, 970 × 560. On the left are the code, the data and the server, in the middle are the two tailors, and on the right are the page and its styles.

| Part               | Drawing      | Looks                                                                                                 | Role                   |
| ------------------ | ------------ | ----------------------------------------------------------------------------------------------------- | ---------------------- |
| Button code        | button-code  | with orange, plain, blue, with a bar, with a belt, two fixed looks, field inside, field outside       | Code and look          |
| Ticket data        | ticket-count | 50, 40, 30, 3                                                                                         | Changes all the time   |
| Server             | first-page   | HTML and styles, only HTML, empty                                                                     | Sends the first page   |
| Style library      | tailor       | blue and orange, blue, one, two and three widths, belt, only the belt, one field, three fields, empty | Sews while you wait    |
| Build tool         | night-tailor | blue and orange, unknown width, belt, empty                                                           | Sews the night before  |
| Zoo page           | ticket-page  | blue with 50 and 40, orange, bare, blank, bar with 50, 40, 30 and 3, empty field, with a name         | Website                |
| Styles in the page | page-styles  | the rules for each of these                                                                           | What the browser reads |

**Lines:** Button code → both tailors; Ticket data → Style library; both tailors → Styles in the page; Style library → Zoo page (the class name); Styles in the page → Zoo page; Server → the page and its styles. In step 6, there's also a line from the Ticket data straight to the page.

The colours on the board belong to the example, and stay the same in both themes of this website.

---

## Chapter 1: Styles that know the data

### Step 1. The button and its clothes

**Scene:** Kai makes a button (at the Button code: “a button, please”). Its look goes into the same file (at the Button code: “and it should be blue”). The style library reads it (at the Style library: “I’ll sew that for you”), and makes a rule with a new name (at the Styles in the page: “one rule: k7 is blue”). The page puts the name on the button (at the Zoo page: “blue and round ✓”). Nobody had to look for a second file (at the Button code: “all in one place ✓”).

#### Beginner

> You go to a tailor and say: "I'd like a blue shirt, please." The tailor sews it for you, and puts a little tag in it: k7. That's how everybody knows which shirt is yours. And you didn't have to look for it in a big cupboard.

> **Like in real life:** a toy comes with its batteries in the box. You don't have to go to another shop for them.

#### Advanced

> - **You write the styles in JavaScript,** right next to the component they belong to _(general)_. Well-known libraries are styled-components and Emotion _(Emotion)_.
> - **It's still real CSS in the end.** The library turns the text into a rule and a class. `:hover` worked, too _(tried out)_.
> - **The names are made for you.** Our button got `sc-bdnzsD jXnamB`: one name for the component, and one for its look _(tried out)_. So names can't clash. See CSS Modules.
> - **Tidying up is easy.** When you delete the component from your code, you delete its styles with it. Nothing is left over in another file _(general)_.
> - **Others can build on it.** With `styled(Button)`, we made a second button. It kept the round corners, and its own colour won _(tried out)_.
> - **A spelling mistake stays quiet.** The styles are just text, so TypeScript didn't complain when we wrote `colour` instead of `color` _(tried out)_. You can often write objects instead of text, and then it can _(general)_. See step 7.

> **Example:**
>
> ```text
> const Button = {
>   text: "Buy",
>   look: "background: blue",
> };
>
> Button.look; // "background: blue"
> ```

**Terms:** CSS-in-JS · Component

### Step 2. Three tickets left

**Scene:** There are lots of tickets (at the Zoo page: “50 left, no hurry”). Kai adds a wish to the button (at the Button code: “under 5? then orange”). Then lots of people come (at the Ticket data: “only 3 left!”). The library needs one more look (at the Style library: “orange? one more dress”), and adds it (at the Styles in the page: “now there are two rules”). The button changes by itself (at the Zoo page: “orange, hurry up! ✓”).

#### Beginner

> You tell the tailor: "When it's cold, I'd like the thick jacket." Then you don't have to think about it any more. It gets cold, and there's the thick jacket. The tailor looks at the weather for you.

> **Like in real life:** a traffic light knows by itself when to turn red. Nobody has to climb up and paint it.

#### Advanced

> - **A look can depend on props.** Instead of a fixed colour, there's a function: `${(p) => (p.$left < 5 ? "orange" : "blue")}`. With 3 tickets, the button was orange, and with 8 it was blue _(tried out)_.
> - **A new value means a new class.** The old rule isn't changed. There's a second one, and the button gets the other name _(tried out)_.
> - **The dollar sign keeps it private.** A prop called `low` ended up in the HTML, as `low="yes"`. With `$left`, that didn't happen _(tried out)_.
> - **A theme works the same way.** The whole page gets values such as a brand colour, and every component can read them. When we changed the theme, the text changed its colour at once _(tried out)_. See Theming.
> - **You can do it without a library, too.** Two classes and `left < 5 ? "few" : "plenty"` are enough for this button _(general)_. It gets interesting when there are many such cases.

> **Example:**
>
> ```text
> const look = ({ left }) =>
>   left < 5 ? "orange" : "blue";
>
> look({ left: 50 }); // "blue"
> look({ left: 3 }); // "orange"
> ```

**Terms:** Props · CSS-in-JS

### Step 3. Same order, same clothes

**Scene:** The zoo has more tickets again (at the Ticket data: “50 new tickets”). The library remembers what it has made (at the Style library: “blue? I’ve got that”). So the button is blue at once (at the Zoo page: “blue again ✓”). Somebody buys ten tickets (at the Ticket data: “and now 40”). The number is a new one, but the look isn't (at the Style library: “still blue? k7, as ever”). The lens shows it (at the Zoo page: “my button is k7”). Nothing was made twice (at the Styles in the page: “still just two rules ✓”).

#### Beginner

> You go back to the tailor: "A blue shirt, please, just like last time." The tailor opens the cupboard. There it is! It doesn't have to be sewn again. The tailor only starts sewing when you want something new.

> **Like in real life:** you ask a grown-up the same question twice. The second time, they already know the answer.

#### Advanced

> - **The library works out the text first,** with all the values put in. Then it checks whether it has seen exactly this text before _(general)_.
> - **The class name comes from that text.** It's a hash, so in the same component, the same text always gives the same name. The server and the browser came up with the same one, `fwEruL` _(tried out)_.
> - **What counts is the finished text, and not the value.** With 9, 8 and 50 tickets, our three buttons shared one class _(tried out)_.
> - **Rules stay once they're there.** We took the buttons off the page, and their rules were still in it _(tried out)_. That's good if they come back, and a problem in step 6.
> - **Why does the `<style>` tag look empty?** In the finished app, the library adds its rules with `insertRule`. That's faster, but the text of the tag stayed empty _(tried out)_. You can still see the rules in the browser's tools, in the styles of the button _(general)_.

> **Example:**
>
> ```text
> const made = new Map();
> const nameOf = (css) => {
>   if (!made.has(css))
>     made.set(css, "c" + made.size);
>   return made.get(css);
> };
>
> nameOf("blue"); // "c0"
> nameOf("orange"); // "c1"
> nameOf("blue"); // "c0"
> ```

**Terms:** Hash · CSS-in-JS

---

## Chapter 2: What it costs

### Step 4. Sewing while the guest waits

**Scene:** A visitor opens the page, and there's nothing on it yet (amber, at the Zoo page: “hello? anybody here?”). The code first has to be loaded (at the Button code: “I’m still on my way”). It isn't alone (at the Style library: “and I bring 11 KB”). Only then can the work begin (at the Style library: “now I can start sewing”). The first rule is ready (at the Styles in the page: “here’s the first rule”), and the button is there (at the Zoo page: “there you are! ✓”).

#### Beginner

> You come to the party, but your clothes aren't ready yet. First the tailor has to arrive, with a big sewing machine. Then the tailor sews, and you wait behind the door. In the end, everything fits. But the others have already started with the cake.

> **Like in real life:** fresh pancakes are great. But you have to wait until they're done. Bread from yesterday is on the table at once.

#### Advanced

> - **This kind works at runtime:** the library is part of your app, and does its work in the visitor's browser _(general)_.
> - **The library has to be loaded, too.** Our tiny page grew from 67.5 to 78.2 KB, so by about 11 KB _(tried out)_. Other libraries have other sizes.
> - **The browser can't start early.** It can load a CSS file while the HTML is still coming in. Here, the rules only exist after the script has run _(general)_.
> - **Looks that depend on props need a little work each time:** put the text together, work out the name, and look it up _(general)_. If a look never changes, drawing it again costs nothing _(styled-components)_.
> - **New rules mean new work for the browser.** It has to work out the styles again, and more often than with a CSS file. That's one reason why React's documentation doesn't recommend adding `<style>` tags at runtime _(React)_.
> - **Measure before you worry.** 300 redraws with a new rule each took 42 to 66 milliseconds on our computer, and 11 to 20 without new rules _(tried out)_.

> **Example:**
>
> ```text
> // milliseconds, made up
> const script = 300;
> const sewing = 20;
> const cssFile = 80;
>
> script + sewing; // 320
> script + sewing - cssFile; // 240
> ```

**Terms:** Runtime · Bundle

### Step 5. Dressed for the first visit

**Scene:** This time, the server helps (at the Server: “I’ll sew it beforehand”). It sends the styles that this page needs (at the Styles in the page: “I came with the page”), together with the finished page. The visitor sees the blue button at once (at the Zoo page: “dressed from the start ✓”). The code arrives later (at the Button code: “sorry, I’m late”). The library sees that the work is done (at the Style library: “k7? it’s already here ✓”).

#### Beginner

> Somebody called the tailor at home: "Tom is coming at three." So the tailor sewed the shirt at home, and gave it to Tom to wear on the way. Tom arrives, and is dressed already! The tailor comes later, with the sewing machine, in case Tom needs something else.

> **Like in real life:** you put on your swimsuit at home, under your clothes. At the pool, you can jump in right away.

#### Advanced

> - **The server draws the page once,** and collects the rules it needs on the way. They go into the HTML, in a `<style>` tag. Only the look that was used came along: the orange rule was there, and the blue one wasn't _(tried out)_.
> - **You have to set that up.** With styled-components, a `ServerStyleSheet` collects the rules _(tried out)_. In Next.js, you need a style registry and the hook `useServerInsertedHTML` for the components that also run in the browser _(Next.js, styled-components)_.
> - **It works without JavaScript, too.** With scripts turned off, the button was still orange _(tried out)_.
> - **Then the browser takes over.** The names have to be the same on both sides. They were, so nothing changed when the script started _(tried out)_. See Hydration.
> - **The visitor still loads the library.** The server only saves the waiting, and not the 11 KB _(worked out)_.
> - **A strict security policy can stop it all.** With `style-src 'self'`, Chromium refused the styles, and our little app broke. With a nonce, a secret word for each visit, it worked again _(styled-components, tried out)_. See Content Security Policy.

> **Example:**
>
> ```text
> const css = ".k7{color:blue}";
> const html = (styles) =>
>   `<style>${styles}</style>` +
>   `<button class="k7">`;
>
> html(css).includes(".k7"); // true
> html("").includes(".k7"); // false
> ```

**Terms:** Server-side rendering · Hydration

### Step 6. A new dress for every number

**Scene:** Kai has added a bar (at the Zoo page: “a bar for what’s left”). Somebody buys tickets (at the Ticket data: “and now 40”), and the bar gets shorter (at the Style library: “new width? new dress”). And again (at the Ticket data: “30, by the way”). The library sews and sews (amber, at the Style library: “and another one?!”), and the page fills up (amber, at the Styles in the page: “a rule for each number?!”). Then Kai has an idea (at the Button code: “one dress, with a belt”). That's easy (at the Style library: “a belt? much better”), and it's only one rule (at the Styles in the page: “one rule is enough ✓”). Somebody brings tickets back (at the Ticket data: “40 again”). The number goes straight to the page (at the Zoo page: “only the belt moves ✓”).

#### Beginner

> You eat a biscuit, and your tummy gets a tiny bit bigger. The tailor sews you new trousers. Another biscuit, new trousers again! Soon the whole room is full of trousers. Then somebody says: "Why don't you just sew a belt on?" Now you only pull the belt, and one pair is enough.

> **Like in real life:** a drawer for every shoe size is a lot of drawers. A sandal with a strap fits everybody in the family.

#### Advanced

> - **A new text is a new rule.** We gave a bar 300 different widths, and got 300 new rules _(tried out)_.
> - **A CSS variable needs one rule:** `width: var(--n)`. The value is set on the element itself, with `style={{ "--n": "40%" }}`. After 300 widths, there was no new rule _(tried out)_. See CSS Variables.
> - **The library warns you while you're developing.** After 200 classes for one component, it said: `Over 200 classes were generated` _(styled-components, tried out)_.
> - **What's a good candidate?** Everything that moves: positions while dragging, progress, sizes, and colours that people pick themselves _(general)_.
> - **What can stay a normal prop?** Everything with a handful of values, such as "blue or orange" _(general)_.
> - **On the board, the old dresses disappear.** In a real page, they'd stay until it's loaded again _(tried out)_.

> **Example:**
>
> ```text
> const rules = (f) => new Set(
>   Array.from({ length: 300 }, f),
> ).size;
>
> rules((_, n) => `width: ${n}px`);
> // 300
> rules(() => "width: var(--n)");
> // 1
> ```

**Terms:** CSS variable · Runtime

---

## Chapter 3: In a big project

### Step 7. Sewn the night before

**Scene:** Kai writes down which looks there are (at the Button code: “only these two looks”). Now a different tailor can do it (at the Build tool: “I sew the night before”). In the end, there's a file as always (at the Styles in the page: “a normal CSS file”). The page just loads it (at the Zoo page: “no sewing today ✓”). Kai would like the bar as well (at the Button code: “and the bar?”). But nobody knows today how many tickets there'll be tomorrow (amber, at the Build tool: “how wide? I can’t know”). The belt helps here, too (at the Button code: “then with a belt!”). That works (at the Build tool: “a belt? I can do that ✓”).

#### Beginner

> The other tailor works at night, while you're asleep. In the morning, your clothes are on the chair: one shirt for warm days, and one for cold days. You only pick one. But the tailor doesn't know how much you'll eat at breakfast. That's why there's a belt.

> **Like in real life:** your lunch box is packed in the evening. In the morning, you just take it with you. But nobody can pack your hot soup the night before.

#### Advanced

> - **You write the styles in TypeScript, and the build tool runs that code.** Out comes a CSS file. In your app, only the names are left _(vanilla-extract, tried out)_.
> - **The visitor loads no tailor.** Nothing from our style file ended up in the JavaScript, except for the names _(tried out)_.
> - **Everything has to be known beforehand.** We asked for the width of the window, and the build stopped: `window is not defined` _(tried out)_.
> - **For the rest, there are CSS variables.** We set 300 widths, and there wasn't one new rule _(tried out)_.
> - **The types help.** When we wrote `colour` instead of `color`, TypeScript stopped us at once _(tried out)_.
> - **Some libraries are strict on purpose.** vanilla-extract refused `& p`, because a style may only be about its own element _(tried out)_. Compare step 5 of CSS Modules, where such a rule reached other parts.
> - **Not everything gets better.** A look that nobody used was still in the CSS file _(tried out)_. And you need a build tool that's set up for it _(vanilla-extract)_. Another library of this kind is StyleX: it writes a CSS file at build time, too _(StyleX)_.

> **Example:**
>
> ```text
> const look = {
>   plenty: "k7",
>   few: "m4",
> };
> const pick = (left) =>
>   look[left < 5 ? "few" : "plenty"];
>
> pick(50); // "k7"
> pick(3); // "m4"
> ```

**Terms:** Build time · CSS variable · Type check

### Step 8. Which one fits?

**Scene:** Kai has to decide (at the Button code: “two tailors: which one?”). The first one likes looks that nobody knows in advance (at the Style library: “surprises? ask me”). The second one likes lists (at the Build tool: “known looks? ask me”). The server has something to say, too (amber, at the Server: “I don’t know any theme”). The button only has two looks (at the Button code: “then the button moves”). For a while, both kinds are in the page (at the Styles in the page: “old and new together”). The visitors don't notice (at the Zoo page: “looks the same ✓”). And the rest can wait (at the Style library: “the bar stays with me”).

#### Beginner

> Which tailor is better? That depends! For a costume that nobody has ever seen, you want somebody next to you. For ten white T-shirts, you want them ready in the morning. And you don't have to throw your old clothes away today. One piece at a time is fine.

> **Like in real life:** for your birthday, somebody bakes a cake just for you. For every other day, you buy bread.

#### Advanced

> - **First question: how many looks are there?** If you can write them all down, sew them beforehand. If only a few values are open, add CSS variables. React's documentation recommends the same mix: CSS files for what's fixed, and inline styles for what changes _(React)_.
> - **Second question: do you use server components?** They run on the server, and there's no context there _(general)_. styled-components 6.7.0 did work in one, also with a prop. But `ThemeProvider` does nothing there, so our theme was missing and the page stopped with an error _(styled-components, tried out)_. Next.js has a list of the libraries that it supports in client components. styled-components is on it, and Emotion is still working on it _(Next.js)_.
> - **Third question: how is the library doing?** In 2025, the maintainer of styled-components wrote that it's in "maintenance mode", and advised against it for new projects. New versions have come out since then, with support for server components _(styled-components)_. So an old project is no reason to panic, but look at the latest news before you start a new one _(general)_.
> - **For themes, take CSS variables.** They work with both kinds _(general)_. In a server component, a colour such as `var(--sc-brand, red)` was fine, too _(styled-components, tried out)_. See Theming.
> - **You can move over piece by piece.** Both kinds only produce classes, so they can live on the same page _(general)_. Start with parts that have few looks, and compare pictures. See Visual Regression Testing.
> - **You may not need either.** If you like normal CSS files, see CSS Modules. If you'd rather not think of names, see Tailwind CSS _(general)_.

> **Example:**
>
> ```text
> const tailor = ({ values }) =>
>   values === "a few"
>     ? "build time"
>     : "CSS variable";
>
> tailor({ values: "a few" });
> // "build time"
> tailor({ values: "endless" });
> // "CSS variable"
> ```

**Terms:** Server component · Theme · Build time

---

## Scenarios

### Undressed for a moment (branches from step 5)

This scenario has two steps.

1. **The forgotten clothes.**
   - _Scene:_ The server is in a hurry (at the Server: “here’s the page, quick!”). The page is there, but its styles aren't (amber, at the Zoo page: “brr, I’m not dressed!”). The code comes running (at the Button code: “coming, coming!”). The library sews as fast as it can (at the Style library: “quick, the blue one!”). Now the button is blue, but the visitor has seen it jump (red, at the Zoo page: “everybody saw that! ✗”).
   - _Beginner:_ Tom runs to the party in underpants! Tom is there first, but all the others laugh. Then the tailor comes running with a shirt. Too late. Everybody has seen it.
   - _Advanced:_ **The names are there, but no rules.** The server's HTML said `class="sc-bdnzsD fwEruL"`, and nothing in the page said what that means _(tried out)_. **Then it jumps.** Before the script, the button was grey. After it, the button was orange _(tried out)_. **It has a name:** flash of unstyled content, or FOUC _(general)_. **You often don't see it yourself.** Your computer is fast, and the script is in the cache. Try a slow connection, or turn JavaScript off _(general)_. **Without JavaScript, it never got better.** The button stayed grey _(tried out)_. **And nobody complained.** There was no message in the browser _(tried out)_.
   - _Example:_

     ```text
     const rules = [];
     const styled = (name) =>
       rules.includes(name);

     styled("k7"); // false
     rules.push("k7"); // 1
     styled("k7"); // true
     ```

   - _Everyday example:_ the furniture arrives before the paint is dry. For a while, everything stands around in the wrong place.
   - _Terms:_ Flash of unstyled content · Server-side rendering

2. **Everything in one bag.**
   - _Scene:_ the server has noticed it (amber, at the Server: “I forgot the styles”). This time, they come along (at the Server: “styles: into the bag!”). They arrive with the page (at the Styles in the page: “I came with the page”), and the button is blue at once (at the Zoo page: “dressed from the start ✓”). Now it doesn't matter when the code gets there (at the Button code: “then I can take my time”).
   - _Beginner:_ Now there's a rule at home: nobody leaves without a bag, and the shirt is in the bag. Tom puts it on, and only then rings the bell. Now it doesn't matter when the tailor comes.
   - _Advanced:_ **Collect, then send.** `collectStyles` draws the page and remembers the rules. `getStyleTags` gives you the `<style>` tag for the HTML _(tried out)_. **After that, nothing jumped.** The button was orange before and after the script _(tried out)_. **If the page comes in pieces, the styles have to as well.** Next.js collects the rules of each piece and sends them along _(Next.js)_. See Streaming SSR. **Test it like this:** turn JavaScript off, and look at the page. It should look finished _(general)_. **Styles made at build time don't have this problem.** The CSS file is linked in the HTML, and the browser waits for it _(general)_.
   - _Example:_

     ```text
     const dressed = ({ html, css }) =>
       css.includes(html);

     dressed({ html: "k7", css: [] });
     // false
     dressed({ html: "k7",
       css: ["k7"] });
     // true
     ```

   - _Everyday example:_ a model kit has the glue in the box. You can start right away.
   - _Terms:_ Server-side rendering · Hydration

### Where did my name go? (branches from step 3)

This scenario has two steps.

1. **A new field every time.**
   - _Scene:_ Mia writes the name field into the middle of the page (at the Button code: “I make the field in here”). A visitor types a name (at the Zoo page: “T… o… m…”). The page draws itself again, and the library gets an order it doesn't know (amber, at the Style library: “another new field?!”). It's a new field, and a new field is empty (red, at the Zoo page: “where’s my name? ✗”).
   - _Beginner:_ You're painting a picture. After every line, somebody takes the paper away and gives you a new one. It looks just the same. But your picture is gone!
   - _Advanced:_ **The component is made again each time.** `styled.input` is inside another component. So every time that one is drawn, there's a new kind of field _(general)_. **For React, that's something different.** It takes the old field away and puts a new one in. The text and the cursor were gone _(styled-components, tried out)_. **"Same order, same clothes" doesn't help here.** Each new component also got a name of its own. After four times, there were four rules for the same look _(tried out)_. **The library does warn you:** `has been created dynamically`. But only while you're developing _(tried out)_. **It isn't only about styles.** Any component made inside another one has this problem _(general)_.
   - _Example:_

     ```text
     const make = () => () => "field";

     make()() === make()(); // true
     make() === make(); // false
     ```

   - _Everyday example:_ you've saved your place with a towel. Then somebody swaps the whole deckchair, and the towel is gone.
   - _Terms:_ Component · State

2. **Make it only once.**
   - _Scene:_ Mia moves one line up (at the Button code: “field first, then page”). Now there's only one kind of field (at the Style library: “one field will do”). The visitor types again (at the Zoo page: “T… o… m…”). The page draws itself again, and the field stays (at the Zoo page: “Tom is still there ✓”).
   - _Beginner:_ Now you get one sheet of paper, and you keep it. You can paint for as long as you like. In the end, it says: "Tom".
   - _Advanced:_ **Make it once, outside.** The styled component belongs at the top of the file, and not inside another one _(general)_. Then the text stayed _(tried out)_. **If the look has to change, use a prop,** and not a new component. See step 2. **If a value changes all the time, use a CSS variable.** See step 6. **A linter can find it for you.** There are rules against components inside components _(general)_. **How do you notice it?** A field loses the cursor after every letter, or an animation starts again and again _(general)_.
   - _Example:_

     ```text
     const Field = () => "field";
     const page = () => Field;

     page() === page(); // true
     ```

   - _Everyday example:_ your own cup has your name on it. You don't get a new one for every sip.
   - _Terms:_ Component · State

---

## Components

### Button code (button-code)

- **Purpose:**
  - _Beginner:_ here it says what the button is, and what it looks like.
  - _Advanced:_ a component with its styles in the same file. In step 7, they're in a file of their own that only the build tool runs.
- **Technologies:** React; styled-components; Emotion; vanilla-extract.

### Ticket data (ticket-count)

- **Purpose:**
  - _Beginner:_ a number that changes all the time: how many tickets are left.
  - _Advanced:_ the props and the state that a look can depend on. In step 6, the value goes to the page as a CSS variable.
- **Technologies:** props; state; TanStack Query.

### Server (first-page)

- **Purpose:**
  - _Beginner:_ it packs a bag for the visitor: the page, and its clothes.
  - _Advanced:_ it draws the page once, collects the rules, and sends both.
- **Technologies:** Next.js; Node.js; React.

### Style library (tailor)

- **Purpose:**
  - _Beginner:_ the tailor who comes to your house and sews while you wait.
  - _Advanced:_ a runtime library. It turns text into rules, gives them names, and remembers what it has made.
- **Technologies:** styled-components; Emotion.

### Build tool (night-tailor)

- **Purpose:**
  - _Beginner:_ the tailor who sews at night. In the morning, everything is ready.
  - _Advanced:_ it runs the style code while the website is being built, and writes a CSS file.
- **Technologies:** vanilla-extract; StyleX.

### Zoo page (ticket-page)

- **Purpose:**
  - _Beginner:_ the page where you buy tickets. It wears what the tailor sews.
  - _Advanced:_ it only gets class names. Which kind of tailor made them makes no difference to it.
- **Technologies:** HTML; React; Next.js.

### Styles in the page (page-styles)

- **Purpose:**
  - _Beginner:_ the cupboard with all the clothes that the page can wear.
  - _Advanced:_ all the rules the browser knows: from `<style>` tags, and from CSS files.
- **Technologies:** CSS; style tags; CSS files.

## Glossary (all terms used above)

Build time · Bundle · Component · CSS variable · CSS-in-JS · Flash of unstyled content · Hash · Hydration · Props · Runtime · Server component · Server-side rendering · State · Theme · Type check

## Measured (styled-components 6.7.0, vanilla-extract 1.21.3, React 19.3.1, in Chromium, 2026-12-31)

| What (styled-components)                                                     | What happened                                                              |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Three buttons with 9, 8 and 50 tickets                                       | the same class; one rule, and one for `:hover`                             |
| Then one with 3 tickets                                                      | orange, with a second class; the others stayed blue                        |
| The buttons taken off the page                                               | all rules still there                                                      |
| Text in the `<style>` tag of the finished app                                | none                                                                       |
| `styled(Button)` with another colour                                         | its own colour won                                                         |
| 300 widths as a prop; as a CSS variable                                      | 300 new rules; none                                                        |
| The same, time for 300 redraws (four runs)                                   | 42 to 66 ms; 11 to 20 ms                                                   |
| Another theme                                                                | the text changed its colour                                                |
| A field made inside another component, after a redraw                        | empty, cursor gone; four redraws, four classes and rules                   |
| A field made outside                                                         | kept its text                                                              |
| The props `low` and `$left`                                                  | `low` in the HTML; `$left` not                                             |
| The page's JavaScript without and with the library, compressed               | 67.5 KB; 78.2 KB                                                           |
| Server, styles forgotten                                                     | grey, then orange when the script ran; grey without JavaScript; no message |
| Server, styles collected                                                     | orange before, after, and without JavaScript                               |
| `style-src 'self'`; with a nonce                                             | styles refused, and React stopped with an error; fine                      |
| In a server component: plain, with a prop, with a theme from `ThemeProvider` | worked; worked; error                                                      |
| In a server component: a colour from `createTheme`; its `GlobalStyle`        | worked; error                                                              |
| TypeScript, `colour`                                                         | no complaint                                                               |

| What (vanilla-extract, built with Vite 8.4.6)  | What happened                                  |
| ---------------------------------------------- | ---------------------------------------------- |
| Code from the `.css.ts` file in the JavaScript | not there, only the names                      |
| Two looks, chosen by the number of tickets     | blue, orange                                   |
| 300 widths as a CSS variable                   | no new rule                                    |
| A look that nobody uses                        | still in the CSS file                          |
| The selector `& p`                             | error: selectors must target the `&` character |
| `window.innerWidth`                            | error: `window is not defined`                 |
| TypeScript, `colour`                           | error: `'colour' does not exist`               |
| `style-src 'self'`                             | fine                                           |

**How it was measured:** small programs written for this lesson, on this computer. The server components were tried with React's real server renderer, which comes with Next.js, but not in a complete Next.js app. Other libraries, such as Emotion, weren't tried out.

## Review

1. **Sources.** What the two libraries do was tried out. Six public pages, the Next.js guide and two readmes were read, and the script was corrected with them. What's marked _(general)_ is common knowledge without a page behind it. _Recommended._

2. **A different second scenario.** "Where did my name go?" takes the place of "Too many dresses", because step 6 already tells that story. _Recommended._ Alternative: the scenario from the plan.

3. **The class names on the board are made up.** `k7` is easier to read than `sc-bdnzsD jXnamB`. The Advanced text of step 1 shows a real one. _Recommended._

4. **"I bring 11 KB" is about one library.** That's what we measured for styled-components 6.7.0. The Advanced text says that others have other sizes. _Recommended._

5. **It isn't called slow, but React's advice is in.** The lesson counts rules, gives the times that we measured, and says that React's documentation doesn't recommend styles made at runtime. _Recommended._

6. **styled-components, with a fair answer.** Version 6.7.0 runs in server components, and only the theme doesn't get there. The maintainer's advice from 2025 is mentioned, and so are the newer versions. _Recommended._

7. **The old rules disappear in step 6.** That's easier to look at. The Advanced text says that a real page keeps them until it's loaded again. _Recommended._

8. **New drawings:** seven, in a file of their own. The browser frame and the penguin are shared with earlier lessons. The board itself doesn't change. _Recommended._

9. **Boundaries:** CSS Modules, CSS Variables, Tailwind CSS, Theming, Hydration, Streaming SSR, Content Security Policy and Visual Regression Testing get one-line pointers at most. Words to search for: "styled-components", "Emotion", "vanilla-extract", "zero-runtime", "styled" and "StyleX". _Recommended._

10. **Not covered** (one line at most, or not at all): how to set up each library, animations with `keyframes`, the `css` prop, atomic CSS, and React Native. _Recommended._
