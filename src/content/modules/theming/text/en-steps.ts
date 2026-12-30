import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Theming module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/theming.md (approved 2026-12-30).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Same names, second list -----
  "too-bright": step(
    "Too bright at night",
    "Nila’s in bed, and the light is off (“it’s night here”). But the zoo’s page is as white as ever (“ouch, so bright!”). Kai has a quick idea (“flip all the colours!”). Now the page is dark. But the penguin looks like a photo negative (“a ghost penguin?!”). And what’s that in the pool (“mustard water?!”)?",
    {
      body: [
        p(
          "It’s late, and you’d like to look at your picture once more. But the paper’s so white that you have to squint! So you say: “Everything the other way round!” Now the white paper is black. But the penguin is white, and the blue pond is yellow. That’s not your picture any more.",
        ),
      ],
      example: [
        p(
          "At night, you turn on the little lamp, and not the big one. You don’t paint the whole room black.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Why a dark theme?",
            "In a dark room, a white page is tiring for many people. Some always prefer dark, and others read dark text on a light page better (general). Some even need colours with less contrast (W3C). So it should be a choice.",
          ],
          [
            "Turning everything around is one line of CSS:",
            "filter: invert(1). The blue turned into #da9c14, a mustard yellow, and the penguin’s black coat became nearly white (tried out).",
          ],
          [
            "It doesn’t know what a colour is for.",
            "Photos, logos and the penguin should stay as they are. Some pages turn those back again with a second filter, and so one trick needs another (general).",
          ],
          [
            "White becomes pure black.",
            "Many dark themes use a dark grey or green instead, because that’s softer (general).",
          ],
          [
            "What’s missing is a decision for each colour.",
            "The names for that are already there. See Design Tokens.",
          ],
        ),
      ],
      example: [code("text", "Every number the other way round", exampleCode.tooBright)],
    },
  ),

  "second-list": step(
    "Two lists, same names",
    'Through the lens, you can see that the page doesn’t know any colours at all (“only names in here”). By day, it asks the Day list (“page? white!”). So Kai writes a second list, with the same names and other colours (“same names, for night”). A single mark on the page says which list counts (“data-theme="dark"”). Now it asks the other list (“page? dark green!”). The page is dark, and the text is light (“soft on the eyes ✓”).',
    {
      body: [
        p(
          "On the wall, there’s your list: “Paper: white. Writing: black.” Next to it, you hang up a second one, with a moon on it: “Paper: dark. Writing: white.” The words on the left are the same on both. When it gets dark, you just look at the list with the moon.",
        ),
      ],
      example: [
        p(
          "Nila has clothes for the day and pyjamas for the night. It’s still Nila. And there’s a top and trousers in both piles.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A theme is a set of values for the same names.",
            "With one attribute on <html>, the page, the card and all 100 buttons changed. Nobody touched the HTML or the CSS of the parts (tried out).",
          ],
          [
            "The mark can be an attribute or a class.",
            "Under it, the values for the night replace the ones for the day (general). See CSS Variables.",
          ],
          [
            "The day is the base.",
            "If a name is missing in the night list, it keeps its value from the day (general). On this website, dark is the base, with 70 names. The light list only has the 28 that differ (this app).",
          ],
          [
            "Only names with a purpose change.",
            "page can be dark, but blue-600 always stays the same blue (general). See Design Tokens.",
          ],
          [
            "There are other ways.",
            "Each part can carry both colours, for example with dark: in Tailwind CSS (general). Or CSS picks one of two values with light-dark(), which works in all big browsers since May 2024 (MDN).",
          ],
        ),
      ],
      example: [code("text", "One name, two answers", exampleCode.secondList)],
    },
  ),

  "not-turned-around": step(
    "Night isn’t day turned around",
    "Kai has only changed the page and the text so far, and now it shows. The blue is too dark for a dark page (“can’t read Tickets”). The penguin’s coat has the same colour as the page (“where’s the penguin?”). And the card doesn’t stand out any more (“no shadow at night”). So the night gets colours of its own (“lighter blue, please”). The card gets a lighter green (“and a lighter card”). And there’s the penguin again (“there you are ✓”).",
    {
      body: [
        p(
          "You draw a dark blue fish on dark paper. Where is it? You can’t see it! On white paper, it looked so nice. So on dark paper, you take the light blue pencil. It’s still the blue fish, only with a colour that glows a little.",
        ),
      ],
      example: [
        p(
          "At night, you can hardly see somebody in a black coat. That’s why there are bright stripes on your jacket.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Work out the contrast again.",
            "The blue has 5.2 to 1 on white, but only 3.1 to 1 on the dark page. The light blue has 9.0 to 1 there, but only 1.8 to 1 on white (worked out). Level AA of WCAG asks for at least 4.5, and 3 for large text. Rounding up doesn’t count (W3C). See WCAG.",
          ],
          [
            "Colours come in pairs.",
            "White text on the light blue would have 1.8 to 1. So by night, the text in the header and on the button is dark, with 9.0 to 1 (worked out).",
          ],
          [
            "A shadow needs light.",
            "The same shadow had a contrast of 1.4 to the page by day, 1.1 on the dark page, and none at all on pure black (tried out). So by night, things that lie on top often get a lighter colour (general).",
          ],
          [
            "Pictures bring their own colours.",
            "The penguin’s coat and the dark page are the same colour. A lighter background, an outline or a second picture helps (general).",
          ],
          [
            "Test it with real pages.",
            "In a list, every colour looks fine. You only see the penguin’s problem on the page (general).",
          ],
        ),
      ],
      example: [code("text", "Good enough to read?", exampleCode.notTurnedAround)],
    },
  ),

  // ----- Chapter 2: Who decides? -----
  "who-decides": step(
    "The device, or you?",
    "It gets dark, and the tablet switches over (“night now!”). The page follows (“the night list, then”). But today, Nila would like to have it bright. The zoo has a menu for that (“three choices”). Nila taps on Light (“bright, please!”). The device still says night, but Nila has said something else (“Nila’s choice wins”). So the page is bright (“bright, as you wish ✓”). And what if Nila doesn’t want to choose (“or: like my device”)? Then the device decides again (“night again ✓”).",
    {
      body: [
        p(
          "In the evening, Mum turns the lamp down. That’s nice! But today, you want to paint, and you say: “Please leave it bright!” Then it stays bright, because you’ve said so. And if you don’t say anything? Then Mum decides.",
        ),
      ],
      example: [
        p(
          "In the car, the light on the dashboard gets darker all by itself in the evening. But there’s also a little wheel, so you can do it yourself.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The device tells the browser, and the browser tells the page.",
            "The setting can also be in the browser itself. If there’s none, it counts as light (MDN). In CSS, it’s @media (prefers-color-scheme: dark), and in JavaScript, matchMedia with the same words. Both knew what the device was set to (tried out).",
          ],
          [
            "Three choices, but only two themes.",
            "“Like my device” isn’t a theme. It’s a rule that ends in light or dark (general).",
          ],
          [
            "The visitor’s own choice wins.",
            "Somebody may like a dark device, and still want this one page bright (general).",
          ],
          [
            "What comes first? It depends.",
            "The device is a good start, because the visitor has already decided there (general). This website starts dark, and offers all three (this app).",
          ],
          [
            "The choice stays in this browser,",
            "for example in localStorage. On another device, Nila has to choose again, unless it’s saved in an account (general).",
          ],
          [
            "Pictures may listen to the wrong one.",
            "A <picture> with a source for dark devices showed the picture for the night, although the choice was light. An SVG that asks for itself followed the page, once that had color-scheme: light (tried out).",
          ],
        ),
      ],
      example: [code("text", "Your own choice comes first", exampleCode.whoDecides)],
    },
  ),

  "white-flash": step(
    "The white flash",
    "Yesterday, Nila chose Dark. Now the page opens again. But look at the order (“paint first, then choose”). So the page starts out white (“white?! I said dark!”). Only then does the script read what Nila has saved (“oh, dark!”). A moment later, everything’s dark (“dark, but too late”). So Kai turns the order around (“now I choose first”). The page opens once more (“dark right away ✓”).",
    {
      body: [
        p(
          "You open the door at night, and somebody turns on the big light. Ouch! “Oh, sorry,” they say, and turn it off again. If they’d asked you before, your eyes wouldn’t hurt now. So: first ask, then turn on the light.",
        ),
      ],
      example: [
        p(
          "Before you put on your shoes, you put on your socks. The other way round, you have to start again.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Why does it happen?",
            "Everybody gets the same page from the server. What Nila has chosen is only in Nila’s browser, and somebody has to look it up there first (general).",
          ],
          [
            "A script that comes later is too late.",
            "It was in a file of its own that took 300 milliseconds. In 10 of 10 visits, the page was painted before the theme was set (tried out).",
          ],
          [
            "A small script in the <head> comes first.",
            "That way, it was 0 of 10 (tried out). The browser waits for such a script before it goes on. So keep it short (general).",
          ],
          [
            "It must not fail.",
            "Some browsers don’t let a page save anything. This website catches that, and then stays dark (this app).",
          ],
          [
            "React may be surprised.",
            "The script has changed the page before React looks at it. This website tells React that this is all right, with suppressHydrationWarning (this app). See Hydration.",
          ],
          [
            "Do you need a script at all?",
            "If only the device decides, CSS can do it alone, and nothing flashes. For more than that, a small library can help, such as next-themes (Radix). With a cookie, the server knows the choice, but then a cache can’t give everybody the same page (general).",
          ],
          ["On the board, it’s slowed down.", "A real flash only lasts a moment."],
        ),
      ],
      example: [code("text", "What Nila gets to see", exampleCode.whiteFlash)],
    },
  ),

  "browsers-own-parts": step(
    "What the browser paints itself",
    "Did you notice? Something has been white all the time (“a white search field?”). And there’s something at the edge, too (“a white bar, too!”). Kai never gave them a colour, because the browser paints them. And the browser thinks it’s day (“nobody told me”). It only takes one more line on the list (“color-scheme: dark”). Then the browser joins in (“I’m dark now, too ✓”).",
    {
      body: [
        p(
          "You’ve painted your doll’s house dark for the night. But the window and the door are still white. Of course! You didn’t make them yourself. They came with the house. So you tell the person who made them: “It’s night here!” And then you get dark ones.",
        ),
      ],
      example: [
        p(
          "Everybody at the pyjama party is wearing pyjamas. Only one guest comes in a suit. Nobody had told them.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Some parts belong to the browser:",
            "fields, checkboxes, lists to choose from, scroll bars, the line under a spelling mistake, and the background of a page that has none (MDN).",
          ],
          [
            "A dark device isn’t enough.",
            "We only set our own colours. The field stayed white with black text, and the scroll bar stayed white, too (tried out).",
          ],
          [
            "color-scheme: dark tells the browser.",
            "Then the field was dark grey, #3b3b3b, with white text, and the scroll bar was dark (tried out).",
          ],
          [
            "A page without any colours gets dark, too.",
            "Its background went from white to #121212, and its text from black to white (tried out).",
          ],
          [
            "light dark means: I can do both.",
            "Then the browser follows the device (tried out). There’s also a <meta> tag for it. It works before any CSS is there, and helps against a flash (MDN). If visitors can choose for themselves, write the line into each list. This website does that (this app).",
          ],
          [
            "Half of it is worse than nothing.",
            "If you only give a field the light text of the night, it’s light on white, with 1.1 to 1 (worked out).",
          ],
        ),
      ],
      example: [code("text", "One line for the browser", exampleCode.browsersOwnParts)],
    },
  ),

  // ----- Chapter 3: More than day and night -----
  "dark-corner": step(
    "A dark corner on a bright page",
    "The page is bright, but the pool should look like night (“one corner, like night”). So only the card gets the mark, and asks the Night list. It turns dark. But where’s the text (“where’s my Splash!?”)? The lens shows its name, and the Day list knows it (“card-text? ask text”). But it’s day there (“text is dark ink here”). The answer was ready before anybody got to the dark corner. So Kai writes the line on the Night list, too (“card-text? ask me!”). Now it’s asked in the right place (“Splash! ✓”).",
    {
      body: [
        p(
          "In your bright room, you build a cave out of blankets. Inside, it’s night. On your note, it says: “Writing: the same as on the list.” But you copied that down outside: black! In the cave, you can’t read it. So in the cave, you have to look at the list again, at the one with the moon.",
        ),
      ],
      example: [
        p(
          "Grandma lives far away, and it’s already evening there. If you ask “What time is it?”, it matters where you ask.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The mark also works on a part of the page.",
            "Everything inside takes the values for the night (tried out). That’s useful for code, videos or a preview (general). But if visitors have a preference, you usually shouldn’t override it (MDN).",
          ],
          [
            "A name that points to another one gets its answer where it’s written.",
            "--card-text: var(--text) was only at the top of the page, so it became dark ink there. The corner only inherited the finished colour (general). The text had a contrast of 1.5 to 1 on the dark card (tried out).",
          ],
          [
            "Write the line wherever a mark can be:",
            ":root, [data-theme]. Then it had 10.0 to 1 (tried out).",
          ],
          [
            "With light-dark(), it worked right away.",
            "Each colour has both values, and the corner says color-scheme: dark. The browser only chooses where the colour is used (tried out).",
          ],
          [
            "Some things leave the corner.",
            "Menus and dialogs are often put at the end of the page. There, it’s day again, so they need the mark as well (general).",
          ],
        ),
      ],
      example: [code("text", "Asked in the wrong place", exampleCode.darkCorner)],
    },
  ),

  "second-zoo": step(
    "A second zoo",
    "Another zoo would like to use Kai’s page (“I’m new here!”). It takes the page and the text from the same lists, and only brings its own colour (“lions: orange”). But that’s hard to read (“orange on white? hard!”). So by day, it gets another orange (“a darker one, by day”). That’s better (“now I can read it ✓”). Then it’s night for both of them (“both zoos, at night”). There, the light orange is just right (“at night, too ✓”). So how many pages does Kai have to look at now (“2 zoos × 2 lists = 4”)?",
    {
      body: [
        p(
          "Your friend likes your two lists, and would like to have them, too. But with orange instead of blue! So you only change one line on each list. Now you have blue by day, blue by night, orange by day, and orange by night. That’s four pictures. You look at each one: can I read it?",
        ),
      ],
      example: [
        p(
          "Two football teams, and each has a shirt for home and one for away. That’s four shirts. And you have to be able to read the number on every one of them.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Light and dark is only one question.",
            "The brand is another one. Each gets its own mark, such as data-theme and data-zoo. All four combinations had the right colours (tried out).",
          ],
          [
            "A brand should bring as little as possible.",
            "Here, it’s one name. Page, card and text are the same for both (general).",
          ],
          [
            "One orange isn’t enough.",
            "#ff8f45 has 2.3 to 1 on white, but 7.1 to 1 on the dark page. By day, #b03a06 has 6.1 to 1 (worked out). “But it’s our brand colour” doesn’t count: only a logo may have less (W3C).",
          ],
          [
            "It multiplies.",
            "Three brands, two themes, and normal or strong contrast make 12 combinations (worked out). Nobody looks at all of them every time.",
          ],
          [
            "So let a test work out the contrast.",
            "On this website, one does that for both themes (this app). See Visual Regression Testing.",
          ],
          [
            "Some people need more contrast.",
            "Devices have a setting for that as well, and some even replace all your colours with their own (general). See Accessibility.",
          ],
        ),
      ],
      example: [code("text", "How many looks to check?", exampleCode.secondZoo)],
    },
  ),

  // ----- Scenario: the forgotten colour -----
  "invisible-words": step(
    "Words nobody can see",
    "By day, Kai looks at the page, and it’s fine (“all readable ✓”). Then it gets dark (“it’s night here”). Nila would like to know when the zoo opens (“when are you open?”). The lens shows why there’s nothing there (“a number, not a name”). The dark ink stayed dark (“dark on dark ✗”).",
    {
      body: [
        p(
          "You’ve swapped the pencils for the night. But for one word, you’d used your own black pen. Now there’s black writing on dark paper. The word’s still there, but nobody can see it!",
        ),
      ],
      example: [
        p("You write with chalk on the pavement. When it snows, you can’t find it any more."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A fixed colour isn’t on any list.",
            "So it doesn’t change. The text had a contrast of 1.0 to 1 by night, which means none at all (tried out).",
          ],
          [
            "By day, nobody notices.",
            "The number happens to be the same as text, so it looks right (tried out).",
          ],
          [
            "It’s often in places like these:",
            "icons, shadows, borders, charts, and widgets from somebody else (general).",
          ],
          [
            "The other way round, too.",
            "A fixed white box with the light text of the night can’t be read either (general).",
          ],
          [
            "It comes back.",
            "Everybody who works by day can add a new one without seeing it (general).",
          ],
        ),
      ],
      example: [code("text", "Only names change at night", exampleCode.invisibleWords)],
    },
  ),

  "find-them-all": step(
    "Find them all",
    "Kai doesn’t want to search for it by eye, and lets a test look at every text (“can I read every text?”). First with the Day list (“by day: yes ✓”). Then with the Night list (“by night: one is lost ✗”). The text gets a name instead of the number (“a name, not a number”). And now there it is (“open 9 to 5 ✓”). From now on, the test runs with both lists, every time (“both lists checked ✓”).",
    {
      body: [
        p(
          "You go through the whole picture with your finger, word by word. Once with the lamp on, and once with the lamp off. Can I read this? And this? There, that one! You write it again, with the pencil from the list.",
        ),
      ],
      example: [
        p("Before you go on a trip, you check the bicycle lamps at home, in the dark cellar."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Work out the contrast of every text, in each theme.",
            "By day, our check found nothing. By night, it found exactly the one (tried out).",
          ],
          [
            "Search the code for fixed colours.",
            "That found it as well, without opening the page (tried out). A linter can do this while you’re typing (general).",
          ],
          [
            "Take a picture of both themes,",
            "and compare them with the last ones. See Visual Regression Testing.",
          ],
          [
            "Let everybody see both.",
            "In a catalogue of parts, each one can be shown light and dark, side by side (general). See Storybook.",
          ],
          ["A tool can’t do everything.", "For text on a photo, somebody has to look (general)."],
        ),
      ],
      example: [code("text", "Which line has a number in it?", exampleCode.findThemAll)],
    },
  ),

  // ----- Scenario: evening comes -----
  "asked-once": step(
    "Asked only once",
    "It’s the afternoon, and Nila opens the page (“it’s day here”). The script asks the device, and the page is bright (“day? the day list!”). Nila reads and reads. Then it gets dark, and the tablet switches over (“it’s evening now”). But nothing happens to the page (“why am I still bright?”). The script only asked once, a long time ago (“I asked this afternoon”).",
    {
      body: [
        p(
          "In the afternoon, you look out of the window: “It’s bright!” Then you play in your cave for a long time. Somebody asks: “Is it dark yet?” You say: “No, it’s bright!” But you haven’t looked for hours.",
        ),
      ],
      example: [
        p(
          "In the morning, you ask what the weather’s like, and go out without a jacket. In the afternoon, it rains.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Pages stay open for a long time,",
            "and many devices switch over by themselves in the evening (general).",
          ],
          [
            "An answer isn’t a wire.",
            "matchMedia was asked once by day. After the device had switched, the saved answer was still “not dark” (tried out).",
          ],
          [
            "CSS had already changed.",
            "The rule with prefers-color-scheme followed at once (tried out). If a page uses both, half of it is dark, and half is bright (general).",
          ],
          ["Loading the page again helps,", "but nobody thinks of that (general)."],
        ),
      ],
      example: [code("text", "An answer gets old", exampleCode.askedOnce)],
    },
  ),

  "tell-me": step(
    "Tell me when it changes",
    "This time, the script asks for something else (“tell me if it changes”). In the evening, the tablet switches over (“it’s evening now”), and tells the script at once (“thanks! the night list”). Nila doesn’t have to do anything (“dark, all by itself ✓”).",
    {
      body: [
        p(
          "You don’t have to run to the window all the time. You tell Grandpa: “Please call me when it gets dark!” Then you go on playing. And when it’s time, he calls.",
        ),
      ],
      example: [p("You don’t stand at the oven for an hour. It rings when the cake’s ready.")],
    },
    {
      body: [
        leadInList(
          [
            "Listen for the change.",
            "matchMedia can report it with a change event. After the device had switched, one message came, with the new answer (tried out).",
          ],
          [
            "Only if the device decides.",
            "If Nila has chosen Light, the message changes nothing (general).",
          ],
          [
            "CSS doesn’t need this.",
            "If only the device counts, a media query follows by itself (tried out).",
          ],
          [
            "Tell the other tabs, too.",
            "When a new choice was saved in one tab, the other one got a storage event. The tab itself didn’t get one (tried out).",
          ],
          [
            "Clean up.",
            "If a part of the page isn’t there any more, it should stop listening (general). See Observer Pattern.",
          ],
        ),
      ],
      example: [code("text", "A call when it changes", exampleCode.tellMe)],
    },
  ),
};
