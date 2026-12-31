import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * CSS-in-JS module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/css-in-js.md (approved 2026-12-31).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Styles that know the data -----
  "own-clothes": step(
    "The button and its clothes",
    "Kai makes a button (“a button, please”). Its look goes into the same file (“and it should be blue”). The style library reads it (“I’ll sew that for you”), and makes a rule with a new name (“one rule: k7 is blue”). The page puts the name on the button (“blue and round ✓”). Nobody had to look for a second file (“all in one place ✓”).",
    {
      body: [
        p(
          "You go to a tailor and say: “I’d like a blue shirt, please.” The tailor sews it for you, and puts a little tag in it: k7. That’s how everybody knows which shirt is yours. And you didn’t have to look for it in a big cupboard.",
        ),
      ],
      example: [
        p(
          "A toy comes with its batteries in the box. You don’t have to go to another shop for them.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "You write the styles in JavaScript,",
            "right next to the component they belong to (general). Well-known libraries are styled-components and Emotion (Emotion).",
          ],
          [
            "It’s still real CSS in the end.",
            "The library turns the text into a rule and a class. :hover worked, too (tried out).",
          ],
          [
            "The names are made for you.",
            "Our button got sc-bdnzsD jXnamB: one name for the component, and one for its look (tried out). So names can’t clash. See CSS Modules.",
          ],
          [
            "Tidying up is easy.",
            "When you delete the component from your code, you delete its styles with it. Nothing is left over in another file (general).",
          ],
          [
            "Others can build on it.",
            "With styled(Button), we made a second button. It kept the round corners, and its own colour won (tried out).",
          ],
          [
            "A spelling mistake stays quiet.",
            "The styles are just text, so TypeScript didn’t complain when we wrote colour instead of color (tried out). You can often write objects instead of text, and then it can (general). See step 7.",
          ],
        ),
      ],
      example: [code("text", "The code, and the look it carries", exampleCode.ownClothes)],
    },
  ),

  "three-left": step(
    "Three tickets left",
    "There are lots of tickets (“50 left, no hurry”). Kai adds a wish to the button (“under 5? then orange”). Then lots of people come (“only 3 left!”). The library needs one more look (“orange? one more dress”), and adds it (“now there are two rules”). The button changes by itself (“orange, hurry up! ✓”).",
    {
      body: [
        p(
          "You tell the tailor: “When it’s cold, I’d like the thick jacket.” Then you don’t have to think about it any more. It gets cold, and there’s the thick jacket. The tailor looks at the weather for you.",
        ),
      ],
      example: [
        p("A traffic light knows by itself when to turn red. Nobody has to climb up and paint it."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A look can depend on props.",
            'Instead of a fixed colour, there’s a function: ${(p) => (p.$left < 5 ? "orange" : "blue")}. With 3 tickets, the button was orange, and with 8 it was blue (tried out).',
          ],
          [
            "A new value means a new class.",
            "The old rule isn’t changed. There’s a second one, and the button gets the other name (tried out).",
          ],
          [
            "The dollar sign keeps it private.",
            'A prop called low ended up in the HTML, as low="yes". With $left, that didn’t happen (tried out).',
          ],
          [
            "A theme works the same way.",
            "The whole page gets values such as a brand colour, and every component can read them. When we changed the theme, the text changed its colour at once (tried out). See Theming.",
          ],
          [
            "You can do it without a library, too.",
            'Two classes and left < 5 ? "few" : "plenty" are enough for this button (general). It gets interesting when there are many such cases.',
          ],
        ),
      ],
      example: [code("text", "The number decides", exampleCode.threeLeft)],
    },
  ),

  "same-clothes": step(
    "Same order, same clothes",
    "The zoo has more tickets again (“50 new tickets”). The library remembers what it has made (“blue? I’ve got that”). So the button is blue at once (“blue again ✓”). Somebody buys ten tickets (“and now 40”). The number is a new one, but the look isn’t (“still blue? k7, as ever”). The lens shows it (“my button is k7”). Nothing was made twice (“still just two rules ✓”).",
    {
      body: [
        p(
          "You go back to the tailor: “A blue shirt, please, just like last time.” The tailor opens the cupboard. There it is! It doesn’t have to be sewn again. The tailor only starts sewing when you want something new.",
        ),
      ],
      example: [
        p(
          "You ask a grown-up the same question twice. The second time, they already know the answer.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The library works out the text first,",
            "with all the values put in. Then it checks whether it has seen exactly this text before (general).",
          ],
          [
            "The class name comes from that text.",
            "It’s a hash, so in the same component, the same text always gives the same name. The server and the browser came up with the same one, fwEruL (tried out).",
          ],
          [
            "What counts is the finished text, and not the value.",
            "With 9, 8 and 50 tickets, our three buttons shared one class (tried out).",
          ],
          [
            "Rules stay once they’re there.",
            "We took the buttons off the page, and their rules were still in it (tried out). That’s good if they come back, and a problem in step 6.",
          ],
          [
            "Why does the <style> tag look empty?",
            "In the finished app, the library adds its rules with insertRule. That’s faster, but the text of the tag stayed empty (tried out). You can still see the rules in the browser’s tools, in the styles of the button (general).",
          ],
        ),
      ],
      example: [code("text", "Same text, same name", exampleCode.sameClothes)],
    },
  ),

  // ----- Chapter 2: What it costs -----
  "while-you-wait": step(
    "Sewing while the guest waits",
    "A visitor opens the page, and there’s nothing on it yet (“hello? anybody here?”). The code first has to be loaded (“I’m still on my way”). It isn’t alone (“and I bring 11 KB”). Only then can the work begin (“now I can start sewing”). The first rule is ready (“here’s the first rule”), and the button is there (“there you are! ✓”).",
    {
      body: [
        p(
          "You come to the party, but your clothes aren’t ready yet. First the tailor has to arrive, with a big sewing machine. Then the tailor sews, and you wait behind the door. In the end, everything fits. But the others have already started with the cake.",
        ),
      ],
      example: [
        p(
          "Fresh pancakes are great. But you have to wait until they’re done. Bread from yesterday is on the table at once.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "This kind works at runtime:",
            "the library is part of your app, and does its work in the visitor’s browser (general).",
          ],
          [
            "The library has to be loaded, too.",
            "Our tiny page grew from 67.5 to 78.2 KB, so by about 11 KB (tried out). Other libraries have other sizes.",
          ],
          [
            "The browser can’t start early.",
            "It can load a CSS file while the HTML is still coming in. Here, the rules only exist after the script has run (general).",
          ],
          [
            "Looks that depend on props need a little work each time:",
            "put the text together, work out the name, and look it up (general). If a look never changes, drawing it again costs nothing (styled-components).",
          ],
          [
            "New rules mean new work for the browser.",
            "It has to work out the styles again, and more often than with a CSS file. That’s one reason why React’s documentation doesn’t recommend adding <style> tags at runtime (React).",
          ],
          [
            "Measure before you worry.",
            "300 redraws with a new rule each took 42 to 66 milliseconds on our computer, and 11 to 20 without new rules (tried out).",
          ],
        ),
      ],
      example: [code("text", "One after the other", exampleCode.whileYouWait)],
    },
  ),

  "first-visit": step(
    "Dressed for the first visit",
    "This time, the server helps (“I’ll sew it beforehand”). It sends the styles that this page needs (“I came with the page”), together with the finished page. The visitor sees the blue button at once (“dressed from the start ✓”). The code arrives later (“sorry, I’m late”). The library sees that the work is done (“k7? it’s already here ✓”).",
    {
      body: [
        p(
          "Somebody called the tailor at home: “Tom is coming at three.” So the tailor sewed the shirt at home, and gave it to Tom to wear on the way. Tom arrives, and is dressed already! The tailor comes later, with the sewing machine, in case Tom needs something else.",
        ),
      ],
      example: [
        p(
          "You put on your swimsuit at home, under your clothes. At the pool, you can jump in right away.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The server draws the page once,",
            "and collects the rules it needs on the way. They go into the HTML, in a <style> tag. Only the look that was used came along: the orange rule was there, and the blue one wasn’t (tried out).",
          ],
          [
            "You have to set that up.",
            "With styled-components, a ServerStyleSheet collects the rules (tried out). In Next.js, you need a style registry and the hook useServerInsertedHTML for the components that also run in the browser (Next.js, styled-components).",
          ],
          [
            "It works without JavaScript, too.",
            "With scripts turned off, the button was still orange (tried out).",
          ],
          [
            "Then the browser takes over.",
            "The names have to be the same on both sides. They were, so nothing changed when the script started (tried out). See Hydration.",
          ],
          [
            "The visitor still loads the library.",
            "The server only saves the waiting, and not the 11 KB (worked out).",
          ],
          [
            "A strict security policy can stop it all.",
            "With style-src 'self', Chromium refused the styles, and our little app broke. With a nonce, a secret word for each visit, it worked again (styled-components, tried out). See Content Security Policy.",
          ],
        ),
      ],
      example: [code("text", "The server makes the same rule", exampleCode.firstVisit)],
    },
  ),

  "every-number": step(
    "A new dress for every number",
    "Kai has added a bar (“a bar for what’s left”). Somebody buys tickets (“and now 40”), and the bar gets shorter (“new width? new dress”). And again (“30, by the way”). The library sews and sews (“and another one?!”), and the page fills up (“a rule for each number?!”). Then Kai has an idea (“one dress, with a belt”). That’s easy (“a belt? much better”), and it’s only one rule (“one rule is enough ✓”). Somebody brings tickets back (“40 again”). The number goes straight to the page (“only the belt moves ✓”).",
    {
      body: [
        p(
          "You eat a biscuit, and your tummy gets a tiny bit bigger. The tailor sews you new trousers. Another biscuit, new trousers again! Soon the whole room is full of trousers. Then somebody says: “Why don’t you just sew a belt on?” Now you only pull the belt, and one pair is enough.",
        ),
      ],
      example: [
        p(
          "A drawer for every shoe size is a lot of drawers. A sandal with a strap fits everybody in the family.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A new text is a new rule.",
            "We gave a bar 300 different widths, and got 300 new rules (tried out).",
          ],
          [
            "A CSS variable needs one rule:",
            'width: var(--n). The value is set on the element itself, with style={{ "--n": "40%" }}. After 300 widths, there was no new rule (tried out). See CSS Variables.',
          ],
          [
            "The library warns you while you’re developing.",
            "After 200 classes for one component, it said: Over 200 classes were generated (styled-components, tried out).",
          ],
          [
            "What’s a good candidate?",
            "Everything that moves: positions while dragging, progress, sizes, and colours that people pick themselves (general).",
          ],
          [
            "What can stay a normal prop?",
            "Everything with a handful of values, such as “blue or orange” (general).",
          ],
          [
            "On the board, the old dresses disappear.",
            "In a real page, they’d stay until it’s loaded again (tried out).",
          ],
        ),
      ],
      example: [code("text", "Many rules, or one", exampleCode.everyNumber)],
    },
  ),

  // ----- Chapter 3: In a big project -----
  "night-before": step(
    "Sewn the night before",
    "Kai writes down which looks there are (“only these two looks”). Now a different tailor can do it (“I sew the night before”). In the end, there’s a file as always (“a normal CSS file”). The page just loads it (“no sewing today ✓”). Kai would like the bar as well (“and the bar?”). But nobody knows today how many tickets there’ll be tomorrow (“how wide? I can’t know”). The belt helps here, too (“then with a belt!”). That works (“a belt? I can do that ✓”).",
    {
      body: [
        p(
          "The other tailor works at night, while you’re asleep. In the morning, your clothes are on the chair: one shirt for warm days, and one for cold days. You only pick one. But the tailor doesn’t know how much you’ll eat at breakfast. That’s why there’s a belt.",
        ),
      ],
      example: [
        p(
          "Your lunch box is packed in the evening. In the morning, you just take it with you. But nobody can pack your hot soup the night before.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "You write the styles in TypeScript, and the build tool runs that code.",
            "Out comes a CSS file. In your app, only the names are left (vanilla-extract, tried out).",
          ],
          [
            "The visitor loads no tailor.",
            "Nothing from our style file ended up in the JavaScript, except for the names (tried out).",
          ],
          [
            "Everything has to be known beforehand.",
            "We asked for the width of the window, and the build stopped: window is not defined (tried out).",
          ],
          [
            "For the rest, there are CSS variables.",
            "We set 300 widths, and there wasn’t one new rule (tried out).",
          ],
          [
            "The types help.",
            "When we wrote colour instead of color, TypeScript stopped us at once (tried out).",
          ],
          [
            "Some libraries are strict on purpose.",
            "vanilla-extract refused & p, because a style may only be about its own element (tried out). Compare step 5 of CSS Modules, where such a rule reached other parts.",
          ],
          [
            "Not everything gets better.",
            "A look that nobody used was still in the CSS file (tried out). And you need a build tool that’s set up for it (vanilla-extract). Another library of this kind is StyleX: it writes a CSS file at build time, too (StyleX).",
          ],
        ),
      ],
      example: [code("text", "Only the names are left", exampleCode.nightBefore)],
    },
  ),

  "which-one": step(
    "Which one fits?",
    "Kai has to decide (“two tailors: which one?”). The first one likes looks that nobody knows in advance (“surprises? ask me”). The second one likes lists (“known looks? ask me”). The server has something to say, too (“I don’t know any theme”). The button only has two looks (“then the button moves”). For a while, both kinds are in the page (“old and new together”). The visitors don’t notice (“looks the same ✓”). And the rest can wait (“the bar stays with me”).",
    {
      body: [
        p(
          "Which tailor is better? That depends! For a costume that nobody has ever seen, you want somebody next to you. For ten white T-shirts, you want them ready in the morning. And you don’t have to throw your old clothes away today. One piece at a time is fine.",
        ),
      ],
      example: [
        p(
          "For your birthday, somebody bakes a cake just for you. For every other day, you buy bread.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "First question: how many looks are there?",
            "If you can write them all down, sew them beforehand. If only a few values are open, add CSS variables. React’s documentation recommends the same mix: CSS files for what’s fixed, and inline styles for what changes (React).",
          ],
          [
            "Second question: do you use server components?",
            "They run on the server, and there’s no context there (general). styled-components 6.7.0 did work in one, also with a prop. But ThemeProvider does nothing there, so our theme was missing and the page stopped with an error (styled-components, tried out). Next.js has a list of the libraries that it supports in client components. styled-components is on it, and Emotion is still working on it (Next.js).",
          ],
          [
            "Third question: how is the library doing?",
            "In 2025, the maintainer of styled-components wrote that it’s in “maintenance mode”, and advised against it for new projects. New versions have come out since then, with support for server components (styled-components). So an old project is no reason to panic, but look at the latest news before you start a new one (general).",
          ],
          [
            "For themes, take CSS variables.",
            "They work with both kinds (general). In a server component, a colour such as var(--sc-brand, red) was fine, too (styled-components, tried out). See Theming.",
          ],
          [
            "You can move over piece by piece.",
            "Both kinds only produce classes, so they can live on the same page (general). Start with parts that have few looks, and compare pictures. See Visual Regression Testing.",
          ],
          [
            "You may not need either.",
            "If you like normal CSS files, see CSS Modules. If you’d rather not think of names, see Tailwind CSS (general).",
          ],
        ),
      ],
      example: [code("text", "How many looks are there?", exampleCode.whichOne)],
    },
  ),

  // ----- Scenario: undressed for a moment -----
  "forgotten-clothes": step(
    "The forgotten clothes",
    "The server is in a hurry (“here’s the page, quick!”). The page is there, but its styles aren’t (“brr, I’m not dressed!”). The code comes running (“coming, coming!”). The library sews as fast as it can (“quick, the blue one!”). Now the button is blue, but the visitor has seen it jump (“everybody saw that! ✗”).",
    {
      body: [
        p(
          "Tom runs to the party in underpants! Tom is there first, but all the others laugh. Then the tailor comes running with a shirt. Too late. Everybody has seen it.",
        ),
      ],
      example: [
        p(
          "The furniture arrives before the paint is dry. For a while, everything stands around in the wrong place.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The names are there, but no rules.",
            'The server’s HTML said class="sc-bdnzsD fwEruL", and nothing in the page said what that means (tried out).',
          ],
          [
            "Then it jumps.",
            "Before the script, the button was grey. After it, the button was orange (tried out).",
          ],
          ["It has a name:", "flash of unstyled content, or FOUC (general)."],
          [
            "You often don’t see it yourself.",
            "Your computer is fast, and the script is in the cache. Try a slow connection, or turn JavaScript off (general).",
          ],
          ["Without JavaScript, it never got better.", "The button stayed grey (tried out)."],
          ["And nobody complained.", "There was no message in the browser (tried out)."],
        ),
      ],
      example: [code("text", "A name without a rule", exampleCode.forgottenClothes)],
    },
  ),

  "one-bag": step(
    "Everything in one bag",
    "The server has noticed it (“I forgot the styles”). This time, they come along (“styles: into the bag!”). They arrive with the page (“I came with the page”), and the button is blue at once (“dressed from the start ✓”). Now it doesn’t matter when the code gets there (“then I can take my time”).",
    {
      body: [
        p(
          "Now there’s a rule at home: nobody leaves without a bag, and the shirt is in the bag. Tom puts it on, and only then rings the bell. Now it doesn’t matter when the tailor comes.",
        ),
      ],
      example: [p("A model kit has the glue in the box. You can start right away.")],
    },
    {
      body: [
        leadInList(
          [
            "Collect, then send.",
            "collectStyles draws the page and remembers the rules. getStyleTags gives you the <style> tag for the HTML (tried out).",
          ],
          [
            "After that, nothing jumped.",
            "The button was orange before and after the script (tried out).",
          ],
          [
            "If the page comes in pieces, the styles have to as well.",
            "Next.js collects the rules of each piece and sends them along (Next.js). See Streaming SSR.",
          ],
          [
            "Test it like this:",
            "turn JavaScript off, and look at the page. It should look finished (general).",
          ],
          [
            "Styles made at build time don’t have this problem.",
            "The CSS file is linked in the HTML, and the browser waits for it (general).",
          ],
        ),
      ],
      example: [code("text", "Page and styles together", exampleCode.oneBag)],
    },
  ),

  // ----- Scenario: where did my name go? -----
  "new-field": step(
    "A new field every time",
    "Mia writes the name field into the middle of the page (“I make the field in here”). A visitor types a name (“T… o… m…”). The page draws itself again, and the library gets an order it doesn’t know (“another new field?!”). It’s a new field, and a new field is empty (“where’s my name? ✗”).",
    {
      body: [
        p(
          "You’re painting a picture. After every line, somebody takes the paper away and gives you a new one. It looks just the same. But your picture is gone!",
        ),
      ],
      example: [
        p(
          "You’ve saved your place with a towel. Then somebody swaps the whole deckchair, and the towel is gone.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The component is made again each time.",
            "styled.input is inside another component. So every time that one is drawn, there’s a new kind of field (general).",
          ],
          [
            "For React, that’s something different.",
            "It takes the old field away and puts a new one in. The text and the cursor were gone (styled-components, tried out).",
          ],
          [
            "“Same order, same clothes” doesn’t help here.",
            "Each new component also got a name of its own. After four times, there were four rules for the same look (tried out).",
          ],
          [
            "The library does warn you:",
            "has been created dynamically. But only while you’re developing (tried out).",
          ],
          [
            "It isn’t only about styles.",
            "Any component made inside another one has this problem (general).",
          ],
        ),
      ],
      example: [code("text", "A new field is never the old one", exampleCode.newField)],
    },
  ),

  "make-it-once": step(
    "Make it only once",
    "Mia moves one line up (“field first, then page”). Now there’s only one kind of field (“one field will do”). The visitor types again (“T… o… m…”). The page draws itself again, and the field stays (“Tom is still there ✓”).",
    {
      body: [
        p(
          "Now you get one sheet of paper, and you keep it. You can paint for as long as you like. In the end, it says: “Tom”.",
        ),
      ],
      example: [p("Your own cup has your name on it. You don’t get a new one for every sip.")],
    },
    {
      body: [
        leadInList(
          [
            "Make it once, outside.",
            "The styled component belongs at the top of the file, and not inside another one (general). Then the text stayed (tried out).",
          ],
          ["If the look has to change, use a prop,", "and not a new component. See step 2."],
          ["If a value changes all the time, use a CSS variable.", "See step 6."],
          [
            "A linter can find it for you.",
            "There are rules against components inside components (general).",
          ],
          [
            "How do you notice it?",
            "A field loses the cursor after every letter, or an animation starts again and again (general).",
          ],
        ),
      ],
      example: [code("text", "The same field, every time", exampleCode.makeItOnce)],
    },
  ),
};
