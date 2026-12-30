# Module script: Theming, "The list for the night"

- **Status:** approved at Checkpoint 1 on 2026-12-30, with all ten review items. Built in English and Sinhala, Phase 7.
- **Plan approved** 2026-12-30, with all eight decisions:
  - a 2D board ([ADR-0013](../adr/0013-2d-board-second-visual-window.md)): the same page by day and by night. The lens shows that its names stay the same;
  - the story is the list on the wall from [Design Tokens](design-tokens.md), which gets a second list, for the night;
  - eight steps in three chapters, and two scenarios: "The forgotten colour" (from step 2) and "Evening comes" (from step 4);
  - seven parts;
  - the page switches with one mark, `data-theme`, as this website does. `light-dark()` gets a short mention;
  - "it depends" for the first choice: following the device is a good start, but a product can choose something else;
  - step 7 shows on the board how a name that points to another one keeps the day's colour;
  - a tryout with small pages of our own in Chromium, and no new package;
  - one-line pointers, not lessons, for the neighbouring concepts.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **Chromium**: `.playwright-mcp/tm-tryout/`. Two complete runs gave the same results. _(this app)_ is the code of this website.
- **Fact check done** (2026-12-30), against five public pages:
  - _(MDN)_: [`prefers-color-scheme`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme), [`color-scheme`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme) and [`light-dark()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark);
  - _(W3C)_: [Understanding contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), for WCAG 2.2;
  - _(Radix)_: Radix Themes, [Dark mode](https://www.radix-ui.com/themes/docs/theme/dark-mode).

## Changes from the plan

- **Step 3 got the vanishing penguin.** Its coat has the same colour as the dark page, so only its eyes and its beak are left. This came up by chance in the first drawing, and it's a real problem with pictures.
- **The white search field is there from step 2 on,** and nobody mentions it until step 6.
- **The board never flashes.** In step 5, the white page fades in and out slowly, because a real flash can be unpleasant or harmful. The text says so.
- **From the tryout:**
  - a picture for the night follows the device, and not Nila's own choice;
  - with `light-dark()`, the problem of step 7 didn't happen;
  - a new choice in one tab is announced to the other tabs, but not to the tab itself.
- **From the pages:**
  - the setting for light or dark can also come from the browser, and no setting counts as light (MDN);
  - an SVG in an `<img>` follows the page's `color-scheme` (MDN). We tried it, and it solves the problem with the pictures in step 4;
  - a part of a page shouldn't be forced into the other theme if the visitor has a preference (MDN). Step 7 says so now;
  - brand colours are no excuse for weak contrast, and 4.5 mustn't be rounded (W3C).

---

## Learning objectives

After this module, the learner can:

1. Say why a dark theme is more than turning all colours around.
2. Explain how one mark on the page swaps all the values, while the names stay.
3. Choose colours for the night, and check that they can be read.
4. Decide between the device's setting and the visitor's own choice.
5. Explain where the white flash comes from, and how to prevent it.
6. Tell the browser to paint its own parts dark, too.
7. Give one part of a page its own theme.
8. Combine a theme with a second brand, and know what has to be checked.

## The running example

| Thing        | Value (illustrative)                                                                |
| ------------ | ----------------------------------------------------------------------------------- |
| The page     | "Penguins", on the zoo's website                                                    |
| By day       | `page` and `card` are `#ffffff`, `text` is `#13241e`, `brand` is `#2563eb`          |
| By night     | `page` is `#13241e`, `card` is `#29443a`, `text` is `#f4faf6`, `brand` is `#93c5fd` |
| First try    | By night, `card` is the same as `page`, and `brand` is still `#2563eb`              |
| The mark     | `data-theme="dark"`                                                                 |
| Second zoo   | "Lions", with an orange of its own: `#ff8f45`, and `#b03a06` by day                 |
| In the story | A list on the wall for the day, and one for the night                               |

## The scene

A 2D board, 960 × 560. On the left is who decides, in the middle are the lists, and on the right are the pages.

| Part          | Drawing      | Looks                                                                                                           | Role                       |
| ------------- | ------------ | --------------------------------------------------------------------------------------------------------------- | -------------------------- |
| Nila's device | tablet       | day, night                                                                                                      | Setting of the device      |
| Nila's choice | theme-menu   | device, light, dark, empty                                                                                      | Saved in the browser       |
| Day list      | day-list     | day, alias, orange that's too light, two brands                                                                 | Values for the light theme |
| Start script  | start-script | choose first, paint first, empty                                                                                | Runs before the page       |
| Night list    | night-list   | night, first try, alias, two brands, empty                                                                      | Values for the dark theme  |
| Zoo website   | zoo-page     | day, night, first try, inverted, bright parts, dark corner, dark corner with lost text, forgotten colour, empty | Website                    |
| Second zoo    | lions        | day, night, hard to read, empty                                                                                 | Website                    |

**Lines:** Nila's device → Start script; Nila's choice → Start script; Start script → Zoo website; Zoo website → Day list; Zoo website → Night list.

**Lines that only show up when they're needed:** Second zoo → Day list and Second zoo → Night list (step 8).

The pages on the board keep their colours, no matter which theme this website is in.

---

## Chapter 1: Same names, second list

### Step 1. Too bright at night

**Scene:** Nila's in bed, and the light is off (at Nila's device: “it’s night here”). But the zoo's page is as white as ever (amber, at the Zoo website: “ouch, so bright!”). Kai has a quick idea (at the Zoo website: “flip all the colours!”). Now the page is dark. But the penguin looks like a photo negative (amber, at the Zoo website: “a ghost penguin?!”). And what's that in the pool (amber, at the Zoo website: “mustard water?!”)?

#### Beginner

> It's late, and you'd like to look at your picture once more. But the paper's so white that you have to squint! So you say: "Everything the other way round!" Now the white paper is black. But the penguin is white, and the blue pond is yellow. That's not your picture any more.

> **Like in real life:** at night, you turn on the little lamp, and not the big one. You don't paint the whole room black.

#### Advanced

> - **Why a dark theme?** In a dark room, a white page is tiring for many people. Some always prefer dark, and others read dark text on a light page better _(general)_. Some even need colours with less contrast (W3C). So it should be a choice.
> - **Turning everything around is one line of CSS:** `filter: invert(1)`. The blue turned into `#da9c14`, a mustard yellow, and the penguin's black coat became nearly white _(tried out)_.
> - **It doesn't know what a colour is for.** Photos, logos and the penguin should stay as they are. Some pages turn those back again with a second filter, and so one trick needs another _(general)_.
> - **White becomes pure black.** Many dark themes use a dark grey or green instead, because that's softer _(general)_.
> - **What's missing is a decision for each colour.** The names for that are already there. See Design Tokens.

> **Example:**
>
> ```text
> const blue = [37, 99, 235];
> const flip = (n) => 255 - n;
>
> blue.map(flip); // [218,156,20]
> ```

**Terms:** Dark theme

### Step 2. Two lists, same names

**Scene:** Through the lens, you can see that the page doesn't know any colours at all (at the Zoo website: “only names in here”). By day, it asks the Day list (at the Day list: “page? white!”). So Kai writes a second list, with the same names and other colours (at the Night list: “same names, for night”). A single mark on the page says which list counts (at the Zoo website: “data-theme="dark"”). Now it asks the other list (at the Night list: “page? dark green!”). The page is dark, and the text is light (at the Zoo website: “soft on the eyes ✓”).

#### Beginner

> On the wall, there's your list: "Paper: white. Writing: black." Next to it, you hang up a second one, with a moon on it: "Paper: dark. Writing: white." The words on the left are the same on both. When it gets dark, you just look at the list with the moon.

> **Like in real life:** Nila has clothes for the day and pyjamas for the night. It's still Nila. And there's a top and trousers in both piles.

#### Advanced

> - **A theme is a set of values for the same names.** With one attribute on `<html>`, the page, the card and all 100 buttons changed. Nobody touched the HTML or the CSS of the parts _(tried out)_.
> - **The mark can be an attribute or a class.** Under it, the values for the night replace the ones for the day _(general)_. See CSS Variables.
> - **The day is the base.** If a name is missing in the night list, it keeps its value from the day _(general)_. On this website, dark is the base, with 70 names. The light list only has the 28 that differ _(this app)_.
> - **Only names with a purpose change.** `page` can be dark, but `blue-600` always stays the same blue _(general)_. See Design Tokens.
> - **There are other ways.** Each part can carry both colours, for example with `dark:` in Tailwind CSS _(general)_. Or CSS picks one of two values with `light-dark()`, which works in all big browsers since May 2024 (MDN).

> **Example:**
>
> ```text
> const lists = {
>   light: { page: "#ffffff" },
>   dark: { page: "#13241e" },
> };
> const colour = (name, mark) =>
>   lists[mark][name];
>
> colour("page", "light"); // "#ffffff"
> colour("page", "dark"); // "#13241e"
> ```

**Terms:** Theme · Semantic token

### Step 3. Night isn't day turned around

**Scene:** Kai has only changed the page and the text so far, and now it shows. The blue is too dark for a dark page (amber, at the Zoo website: “can’t read Tickets”). The penguin's coat has the same colour as the page (amber, at the Zoo website: “where’s the penguin?”). And the card doesn't stand out any more (amber, at the Zoo website: “no shadow at night”). So the night gets colours of its own (at the Night list: “lighter blue, please”). The card gets a lighter green (at the Night list: “and a lighter card”). And there's the penguin again (at the Zoo website: “there you are ✓”).

#### Beginner

> You draw a dark blue fish on dark paper. Where is it? You can't see it! On white paper, it looked so nice. So on dark paper, you take the light blue pencil. It's still the blue fish, only with a colour that glows a little.

> **Like in real life:** at night, you can hardly see somebody in a black coat. That's why there are bright stripes on your jacket.

#### Advanced

> - **Work out the contrast again.** The blue has 5.2 to 1 on white, but only 3.1 to 1 on the dark page. The light blue has 9.0 to 1 there, but only 1.8 to 1 on white _(worked out)_. Level AA of WCAG asks for at least 4.5, and 3 for large text. Rounding up doesn't count (W3C). See WCAG.
> - **Colours come in pairs.** White text on the light blue would have 1.8 to 1. So by night, the text in the header and on the button is dark, with 9.0 to 1 _(worked out)_.
> - **A shadow needs light.** The same shadow had a contrast of 1.4 to the page by day, 1.1 on the dark page, and none at all on pure black _(tried out)_. So by night, things that lie on top often get a lighter colour _(general)_.
> - **Pictures bring their own colours.** The penguin's coat and the dark page are the same colour. A lighter background, an outline or a second picture helps _(general)_.
> - **Test it with real pages.** In a list, every colour looks fine. You only see the penguin's problem on the page _(general)_.

> **Example:**
>
> ```text
> const contrast = {
>   day: 5.2, night: 3.1,
> };
> const ok = (c) => c >= 4.5;
>
> ok(contrast.day); // true
> ok(contrast.night); // false
> ```

**Terms:** Contrast · Elevation

---

## Chapter 2: Who decides?

### Step 4. The device, or you?

**Scene:** It gets dark, and the tablet switches over (at Nila's device: “night now!”). The page follows (at the Start script: “the night list, then”). But today, Nila would like to have it bright. The zoo has a menu for that (at Nila's choice: “three choices”). Nila taps on Light (at Nila's choice: “bright, please!”). The device still says night, but Nila has said something else (at the Start script: “Nila’s choice wins”). So the page is bright (at the Zoo website: “bright, as you wish ✓”). And what if Nila doesn't want to choose (at Nila's choice: “or: like my device”)? Then the device decides again (at the Zoo website: “night again ✓”).

#### Beginner

> In the evening, Mum turns the lamp down. That's nice! But today, you want to paint, and you say: "Please leave it bright!" Then it stays bright, because you've said so. And if you don't say anything? Then Mum decides.

> **Like in real life:** in the car, the light on the dashboard gets darker all by itself in the evening. But there's also a little wheel, so you can do it yourself.

#### Advanced

> - **The device tells the browser, and the browser tells the page.** The setting can also be in the browser itself. If there's none, it counts as light (MDN). In CSS, it's `@media (prefers-color-scheme: dark)`, and in JavaScript, `matchMedia` with the same words. Both knew what the device was set to _(tried out)_.
> - **Three choices, but only two themes.** "Like my device" isn't a theme. It's a rule that ends in light or dark _(general)_.
> - **The visitor's own choice wins.** Somebody may like a dark device, and still want this one page bright _(general)_.
> - **What comes first? It depends.** The device is a good start, because the visitor has already decided there _(general)_. This website starts dark, and offers all three _(this app)_.
> - **The choice stays in this browser,** for example in `localStorage`. On another device, Nila has to choose again, unless it's saved in an account _(general)_.
> - **Pictures may listen to the wrong one.** A `<picture>` with a source for dark devices showed the picture for the night, although the choice was light. An SVG that asks for itself followed the page, once that had `color-scheme: light` _(tried out)_.

> **Example:**
>
> ```text
> const theme = (choice, device) =>
>   choice === "device"
>     ? device : choice;
>
> theme("light", "dark"); // "light"
> theme("device", "dark"); // "dark"
> ```

**Terms:** prefers-color-scheme · localStorage

### Step 5. The white flash

**Scene:** Yesterday, Nila chose Dark. Now the page opens again. But look at the order (at the Start script: “paint first, then choose”). So the page starts out white (amber, at the Zoo website: “white?! I said dark!”). Only then does the script read what Nila has saved (at the Start script: “oh, dark!”). A moment later, everything's dark (at the Zoo website: “dark, but too late”). So Kai turns the order around (at the Start script: “now I choose first”). The page opens once more (at the Zoo website: “dark right away ✓”).

#### Beginner

> You open the door at night, and somebody turns on the big light. Ouch! "Oh, sorry," they say, and turn it off again. If they'd asked you before, your eyes wouldn't hurt now. So: first ask, then turn on the light.

> **Like in real life:** before you put on your shoes, you put on your socks. The other way round, you have to start again.

#### Advanced

> - **Why does it happen?** Everybody gets the same page from the server. What Nila has chosen is only in Nila's browser, and somebody has to look it up there first _(general)_.
> - **A script that comes later is too late.** It was in a file of its own that took 300 milliseconds. In 10 of 10 visits, the page was painted before the theme was set _(tried out)_.
> - **A small script in the `<head>` comes first.** That way, it was 0 of 10 _(tried out)_. The browser waits for such a script before it goes on. So keep it short _(general)_.
> - **It must not fail.** Some browsers don't let a page save anything. This website catches that, and then stays dark _(this app)_.
> - **React may be surprised.** The script has changed the page before React looks at it. This website tells React that this is all right, with `suppressHydrationWarning` _(this app)_. See Hydration.
> - **Do you need a script at all?** If only the device decides, CSS can do it alone, and nothing flashes. For more than that, a small library can help, such as next-themes (Radix). With a cookie, the server knows the choice, but then a cache can't give everybody the same page _(general)_.
> - **On the board, it's slowed down.** A real flash only lasts a moment.

> **Example:**
>
> ```text
> const saved = "dark";
> let theme = "light";
> const seen = [];
> seen.push(theme); // 1
> theme = saved;
> seen.push(theme); // 2
>
> seen; // ["light","dark"]
> ```

**Terms:** Flash of the wrong theme · Inline script · localStorage

### Step 6. What the browser paints itself

**Scene:** Did you notice? Something has been white all the time (amber, at the Zoo website: “a white search field?”). And there's something at the edge, too (amber, at the Zoo website: “a white bar, too!”). Kai never gave them a colour, because the browser paints them. And the browser thinks it's day (amber, at the Zoo website: “nobody told me”). It only takes one more line on the list (at the Night list: “color-scheme: dark”). Then the browser joins in (at the Zoo website: “I’m dark now, too ✓”).

#### Beginner

> You've painted your doll's house dark for the night. But the window and the door are still white. Of course! You didn't make them yourself. They came with the house. So you tell the person who made them: "It's night here!" And then you get dark ones.

> **Like in real life:** everybody at the pyjama party is wearing pyjamas. Only one guest comes in a suit. Nobody had told them.

#### Advanced

> - **Some parts belong to the browser:** fields, checkboxes, lists to choose from, scroll bars, the line under a spelling mistake, and the background of a page that has none (MDN).
> - **A dark device isn't enough.** We only set our own colours. The field stayed white with black text, and the scroll bar stayed white, too _(tried out)_.
> - **`color-scheme: dark` tells the browser.** Then the field was dark grey, `#3b3b3b`, with white text, and the scroll bar was dark _(tried out)_.
> - **A page without any colours gets dark, too.** Its background went from white to `#121212`, and its text from black to white _(tried out)_.
> - **`light dark` means: I can do both.** Then the browser follows the device _(tried out)_. There's also a `<meta>` tag for it. It works before any CSS is there, and helps against a flash (MDN). If visitors can choose for themselves, write the line into each list. This website does that _(this app)_.
> - **Half of it is worse than nothing.** If you only give a field the light text of the night, it's light on white, with 1.1 to 1 _(worked out)_.

> **Example:**
>
> ```text
> const night = {
>   "--page": "#13241e",
>   "--text": "#f4faf6",
>   "color-scheme": "dark",
> };
>
> night["color-scheme"]; // "dark"
> ```

**Terms:** color-scheme · Contrast

---

## Chapter 3: More than day and night

### Step 7. A dark corner on a bright page

**Scene:** The page is bright, but the pool should look like night (at the Zoo website: “one corner, like night”). So only the card gets the mark, and asks the Night list. It turns dark. But where's the text (amber, at the Zoo website: “where’s my Splash!?”)? The lens shows its name, and the Day list knows it (at the Day list: “card-text? ask text”). But it's day there (at the Day list: “text is dark ink here”). The answer was ready before anybody got to the dark corner. So Kai writes the line on the Night list, too (at the Night list: “card-text? ask me!”). Now it's asked in the right place (at the Zoo website: “Splash! ✓”).

#### Beginner

> In your bright room, you build a cave out of blankets. Inside, it's night. On your note, it says: "Writing: the same as on the list." But you copied that down outside: black! In the cave, you can't read it. So in the cave, you have to look at the list again, at the one with the moon.

> **Like in real life:** Grandma lives far away, and it's already evening there. If you ask "What time is it?", it matters where you ask.

#### Advanced

> - **The mark also works on a part of the page.** Everything inside takes the values for the night _(tried out)_. That's useful for code, videos or a preview _(general)_. But if visitors have a preference, you usually shouldn't override it (MDN).
> - **A name that points to another one gets its answer where it's written.** `--card-text: var(--text)` was only at the top of the page, so it became dark ink there. The corner only inherited the finished colour _(general)_. The text had a contrast of 1.5 to 1 on the dark card _(tried out)_.
> - **Write the line wherever a mark can be:** `:root, [data-theme]`. Then it had 10.0 to 1 _(tried out)_.
> - **With `light-dark()`, it worked right away.** Each colour has both values, and the corner says `color-scheme: dark`. The browser only chooses where the colour is used _(tried out)_.
> - **Some things leave the corner.** Menus and dialogs are often put at the end of the page. There, it's day again, so they need the mark as well _(general)_.

> **Example:**
>
> ```text
> const page = { text: "dark ink" };
> const cardText = page.text;
> const corner = {
>   text: "light ink", cardText,
> };
>
> corner.text; // "light ink"
> corner.cardText; // "dark ink"
> ```

**Terms:** Nested theme · Alias · Inheritance

### Step 8. A second zoo

**Scene:** Another zoo would like to use Kai's page (at the Second zoo: “I’m new here!”). It takes the page and the text from the same lists, and only brings its own colour (at the Day list: “lions: orange”). But that's hard to read (amber, at the Second zoo: “orange on white? hard!”). So by day, it gets another orange (at the Day list: “a darker one, by day”). That's better (at the Second zoo: “now I can read it ✓”). Then it's night for both of them (at the Night list: “both zoos, at night”). There, the light orange is just right (at the Second zoo: “at night, too ✓”). So how many pages does Kai have to look at now (at the Zoo website: “2 zoos × 2 lists = 4”)?

#### Beginner

> Your friend likes your two lists, and would like to have them, too. But with orange instead of blue! So you only change one line on each list. Now you have blue by day, blue by night, orange by day, and orange by night. That's four pictures. You look at each one: can I read it?

> **Like in real life:** two football teams, and each has a shirt for home and one for away. That's four shirts. And you have to be able to read the number on every one of them.

#### Advanced

> - **Light and dark is only one question.** The brand is another one. Each gets its own mark, such as `data-theme` and `data-zoo`. All four combinations had the right colours _(tried out)_.
> - **A brand should bring as little as possible.** Here, it's one name. Page, card and text are the same for both _(general)_.
> - **One orange isn't enough.** `#ff8f45` has 2.3 to 1 on white, but 7.1 to 1 on the dark page. By day, `#b03a06` has 6.1 to 1 _(worked out)_. "But it's our brand colour" doesn't count: only a logo may have less (W3C).
> - **It multiplies.** Three brands, two themes, and normal or strong contrast make 12 combinations _(worked out)_. Nobody looks at all of them every time.
> - **So let a test work out the contrast.** On this website, one does that for both themes _(this app)_. See Visual Regression Testing.
> - **Some people need more contrast.** Devices have a setting for that as well, and some even replace all your colours with their own _(general)_. See Accessibility.

> **Example:**
>
> ```text
> const zoos = ["penguins", "lions"];
> const lists = ["day", "night"];
> const all = zoos.flatMap((z) =>
>   lists.map((l) => `${z}, ${l}`));
>
> all.length; // 4
> all[3]; // "lions, night"
> ```

**Terms:** Brand theme · Contrast

---

## Scenarios

### The forgotten colour (branches from step 2)

This scenario has two steps.

1. **Words nobody can see.**
   - _Scene:_ by day, Kai looks at the page, and it's fine (at the Zoo website: “all readable ✓”). Then it gets dark (at Nila's device: “it’s night here”). Nila would like to know when the zoo opens (amber, at the Zoo website: “when are you open?”). The lens shows why there's nothing there (at the Zoo website: “a number, not a name”). The dark ink stayed dark (red, at the Zoo website: “dark on dark ✗”).
   - _Beginner:_ You've swapped the pencils for the night. But for one word, you'd used your own black pen. Now there's black writing on dark paper. The word's still there, but nobody can see it!
   - _Advanced:_ **A fixed colour isn't on any list.** So it doesn't change. The text had a contrast of 1.0 to 1 by night, which means none at all _(tried out)_. **By day, nobody notices.** The number happens to be the same as `text`, so it looks right _(tried out)_. **It's often in places like these:** icons, shadows, borders, charts, and widgets from somebody else _(general)_. **The other way round, too.** A fixed white box with the light text of the night can't be read either _(general)_. **It comes back.** Everybody who works by day can add a new one without seeing it _(general)_.
   - _Example:_

     ```text
     const night = { text: "#f4faf6" };
     const show = (c) => night[c] ?? c;

     show("text"); // "#f4faf6"
     show("#13241e"); // "#13241e"
     ```

   - _Everyday example:_ you write with chalk on the pavement. When it snows, you can't find it any more.
   - _Terms:_ Hard-coded value · Contrast

2. **Find them all.**
   - _Scene:_ Kai doesn't want to search for it by eye, and lets a test look at every text (at the Zoo website: “can I read every text?”). First with the Day list (at the Day list: “by day: yes ✓”). Then with the Night list (red, at the Night list: “by night: one is lost ✗”). The text gets a name instead of the number (at the Zoo website: “a name, not a number”). And now there it is (at the Zoo website: “open 9 to 5 ✓”). From now on, the test runs with both lists, every time (at the Night list: “both lists checked ✓”).
   - _Beginner:_ You go through the whole picture with your finger, word by word. Once with the lamp on, and once with the lamp off. Can I read this? And this? There, that one! You write it again, with the pencil from the list.
   - _Advanced:_ **Work out the contrast of every text, in each theme.** By day, our check found nothing. By night, it found exactly the one _(tried out)_. **Search the code for fixed colours.** That found it as well, without opening the page _(tried out)_. A linter can do this while you're typing _(general)_. **Take a picture of both themes,** and compare them with the last ones. See Visual Regression Testing. **Let everybody see both.** In a catalogue of parts, each one can be shown light and dark, side by side _(general)_. See Storybook. **A tool can't do everything.** For text on a photo, somebody has to look _(general)_.
   - _Example:_

     ```text
     const css = [
       "color: var(--text)",
       "color: #13241e",
     ];
     const fixed = /#[0-9a-f]{3,8}/;

     css.filter((l) => fixed.test(l));
     // ["color: #13241e"]
     ```

   - _Everyday example:_ before you go on a trip, you check the bicycle lamps at home, in the dark cellar.
   - _Terms:_ Hard-coded value · Linter

### Evening comes (branches from step 4)

This scenario has two steps.

1. **Asked only once.**
   - _Scene:_ it's the afternoon, and Nila opens the page (at Nila's device: “it’s day here”). The script asks the device, and the page is bright (at the Start script: “day? the day list!”). Nila reads and reads. Then it gets dark, and the tablet switches over (at Nila's device: “it’s evening now”). But nothing happens to the page (amber, at the Zoo website: “why am I still bright?”). The script only asked once, a long time ago (amber, at the Start script: “I asked this afternoon”).
   - _Beginner:_ In the afternoon, you look out of the window: "It's bright!" Then you play in your cave for a long time. Somebody asks: "Is it dark yet?" You say: "No, it's bright!" But you haven't looked for hours.
   - _Advanced:_ **Pages stay open for a long time,** and many devices switch over by themselves in the evening _(general)_. **An answer isn't a wire.** `matchMedia` was asked once by day. After the device had switched, the saved answer was still "not dark" _(tried out)_. **CSS had already changed.** The rule with `prefers-color-scheme` followed at once _(tried out)_. If a page uses both, half of it is dark, and half is bright _(general)_. **Loading the page again helps,** but nobody thinks of that _(general)_.
   - _Example:_

     ```text
     let device = "light";
     const asked = device;
     device = "dark";

     asked; // "light"
     device; // "dark"
     ```

   - _Everyday example:_ in the morning, you ask what the weather's like, and go out without a jacket. In the afternoon, it rains.
   - _Terms:_ prefers-color-scheme · matchMedia

2. **Tell me when it changes.**
   - _Scene:_ this time, the script asks for something else (at the Start script: “tell me if it changes”). In the evening, the tablet switches over (at Nila's device: “it’s evening now”), and tells the script at once (at the Start script: “thanks! the night list”). Nila doesn't have to do anything (at the Zoo website: “dark, all by itself ✓”).
   - _Beginner:_ You don't have to run to the window all the time. You tell Grandpa: "Please call me when it gets dark!" Then you go on playing. And when it's time, he calls.
   - _Advanced:_ **Listen for the change.** `matchMedia` can report it with a `change` event. After the device had switched, one message came, with the new answer _(tried out)_. **Only if the device decides.** If Nila has chosen Light, the message changes nothing _(general)_. **CSS doesn't need this.** If only the device counts, a media query follows by itself _(tried out)_. **Tell the other tabs, too.** When a new choice was saved in one tab, the other one got a `storage` event. The tab itself didn't get one _(tried out)_. **Clean up.** If a part of the page isn't there any more, it should stop listening _(general)_. See Observer Pattern.
   - _Example:_

     ```text
     let page = "light";
     const calls = [];
     calls.push((t) => { page = t; });
     calls.forEach((c) => c("dark"));

     page; // "dark"
     ```

   - _Everyday example:_ you don't stand at the oven for an hour. It rings when the cake's ready.
   - _Terms:_ matchMedia · Event

---

## Components

### Nila's device (tablet)

- **Purpose:**
  - _Beginner:_ Nila's tablet. It knows whether it's set to day or night.
  - _Advanced:_ the operating system has a setting for light and dark, and the browser passes it on to every page as `prefers-color-scheme`.
- **Technologies:** iPadOS; Android; Windows.

### Nila's choice (theme-menu)

- **Purpose:**
  - _Beginner:_ a little menu on the page. Nila can say: bright, dark, or like my tablet.
  - _Advanced:_ the visitor's own setting for this one website. It's saved in the browser, and it wins over the device.
- **Technologies:** localStorage; cookies; user accounts.

### Day list (day-list)

- **Purpose:**
  - _Beginner:_ the list on the wall for the day. "Paper: white."
  - _Advanced:_ the values of the light theme. Here, it's the base: if a name is missing in the other list, this value counts.
- **Technologies:** CSS variables; design tokens; Tailwind CSS.

### Start script (start-script)

- **Purpose:**
  - _Beginner:_ it asks first: "Bright or dark?" Only then is the page painted.
  - _Advanced:_ a few lines in the `<head>`. They read the saved choice, ask the device if needed, and set the mark before the first paint.
- **Technologies:** JavaScript; matchMedia; next-themes.

### Night list (night-list)

- **Purpose:**
  - _Beginner:_ the list with the moon. The same words, with other colours.
  - _Advanced:_ the values of the dark theme, for the same names. They count wherever the mark `data-theme="dark"` is.
- **Technologies:** CSS variables; design tokens; light-dark().

### Zoo website (zoo-page)

- **Purpose:**
  - _Beginner:_ the page with the penguin in its pool.
  - _Advanced:_ Kai's page. It only uses names for its colours. The search field and the scroll bar are painted by the browser.
- **Technologies:** CSS; React; Next.js.

### Second zoo (lions)

- **Purpose:**
  - _Beginner:_ another zoo, with a lion and a lot of orange.
  - _Advanced:_ the same page for another brand. It shares the lists, and only brings its own brand colour, one for the day and one for the night.
- **Technologies:** CSS variables; React; white-label products.

## Glossary (all terms used above)

Alias · Brand theme · color-scheme · Contrast · Dark theme · Elevation · Event · Flash of the wrong theme · Hard-coded value · Inheritance · Inline script · Linter · localStorage · matchMedia · Nested theme · prefers-color-scheme · Semantic token · Theme

## Measured (Chromium, 2026-12-30)

| What                                                                         | What happened, both times                                                      |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `filter: invert(1)`: blue, the penguin's coat, its beak, white               | `#da9c14`, `#ecdbe1`, `#1f85d0`, `#000000`                                     |
| `data-theme="dark"` on `<html>`, on a page with 100 buttons                  | page, card and all 100 buttons changed                                         |
| Contrast by day and by night, `#2563eb`                                      | 5.2 and 3.1                                                                    |
| Contrast by day and by night, `#93c5fd`                                      | 1.8 and 9.0                                                                    |
| The same shadow on white, on the dark page, on black                         | contrast 1.4, 1.1 and 1.0                                                      |
| `<picture>` with a source for dark devices, on a dark device, choice light   | the picture for the night                                                      |
| An SVG in an `<img>` with its own query, on a dark device                    | the picture for the night. With `color-scheme: light` on the page: for the day |
| Choice read by a separate script that takes 300 ms                           | painted too early in 10 of 10 visits                                           |
| Choice read by a script in the `<head>`                                      | painted too early in 0 of 10 visits                                            |
| Dark device, only our own colours                                            | field `#ffffff` with black text, scroll bar `#fcfcfc`                          |
| `color-scheme: dark`                                                         | field `#3b3b3b` with white text, scroll bar `#2c2c2c`                          |
| `color-scheme: light dark` on a dark device                                  | the same as `dark`                                                             |
| A page without any colours, with `color-scheme: dark`                        | background `#121212`, white text                                               |
| Dark corner, `--card-text` only at the top                                   | text `#13241e` on `#29443a`, contrast 1.5                                      |
| Dark corner, `--card-text` at every mark                                     | text `#f4faf6` on `#29443a`, contrast 10.0                                     |
| Dark corner with `light-dark()`, `--card-text` only at the top               | contrast 10.0                                                                  |
| Two marks, for the zoo and the theme                                         | four combinations, each with its own brand colour                              |
| Second zoo's brand on the page: `#ff8f45` by day, by night; `#b03a06` by day | 2.3, 7.1 and 6.1                                                               |
| Check of every text, by day and by night                                     | 0 and 1 too weak (contrast 1.0)                                                |
| Search for fixed colours in the CSS                                          | found the same one                                                             |
| The device switches: asked once, listening, CSS alone                        | "not dark", "dark" after 1 message, dark                                       |
| New choice in one tab                                                        | the other tab got a `storage` event, the tab itself didn't                     |
| Names in this website's main list                                            | 70, and 28 of them have another value in the light list                        |

**How it was measured:** small pages written for this lesson, opened in Chromium without a window. The device's setting was simulated, and no real device was switched. The 300 milliseconds were added on purpose. Other browsers paint fields and scroll bars in other colours. Nothing was sent to the internet.

## Review

1. **Sources.** All five pages have been read. What they added is listed under "Changes from the plan". What's still marked _(general)_ isn't on them: mainly how teams work, and what people like about dark themes. _Recommended._ Alternative: more pages, for one more approval.

2. **The vanishing penguin is in step 3,** although it wasn't in the plan. _Recommended._ Alternative: a penguin with an outline from the start, and one problem less.

3. **The white search field is there from step 2,** and only explained in step 6. An attentive learner may wonder about it. _Recommended:_ step 6 starts with "Did you notice?". Alternative: hide the field until then.

4. **No real flash in step 5.** The white page fades in slowly, and the text says that this is slowed down. _Recommended._

5. **Step 7 is the hardest one.** Its Beginner text uses a cave made of blankets. _Recommended._ Alternative: only the dark corner, and the lost text in the Advanced part.

6. **"Day list" and "Night list" on the board.** The usual words, light theme and dark theme, are in the Advanced text and in the glossary. _Recommended._

7. **The day is the base** in the example, but this website does it the other way round. Step 2 says so. _Recommended._

8. **New drawings:** seven, in a file of their own. The board itself doesn't change. Texts that are hard to read on purpose carry a marker, and the test makes sure that they really are. _Recommended._

9. **Boundaries:** CSS Variables, Tailwind CSS, WCAG, Accessibility, Hydration, Observer Pattern, Storybook and Visual Regression Testing get one-line pointers at most. Words to search for: "dark mode", "light mode", "dark theme", "color-scheme" and "white label". _Recommended._

10. **Not covered** (one line at most, or not at all): how to choose a palette, high contrast as a step of its own, native apps, and settings that follow the sunset. _Recommended._
