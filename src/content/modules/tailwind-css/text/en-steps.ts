import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Tailwind CSS module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/tailwind-css.md (approved 2027-01-02).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Ready-made stickers -----
  "ready-made": step(
    "Blue, round, roomy",
    "The button has no look yet (“I look so grey”). Kai writes three names on it (“blue, round and roomy”). Tailwind knows them all (“I’ve got all three”), and prints them (“three very small rules”). One after the other, they change the button (“blue, round and roomy ✓”). Look through the lens: there’s nothing else behind it (“just three names”). And Kai didn’t have to think of a name for this button (“no name to invent ✓”).",
    {
      body: [
        p(
          "You have a box full of stickers. One makes things blue. One makes them round. One makes them roomy. You put three of them on your button, and it’s done! You don’t have to paint anything yourself.",
        ),
      ],
      example: [
        p(
          "Building bricks. Every brick is simple, and you can still build a whole castle with them.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "One class does one thing.",
            "bg-blue-600 became a rule with a single line: background-color. Classes like that are called utility classes (tried out).",
          ],
          [
            "You write the look in the HTML,",
            "and not in a CSS file. So you don’t need names such as ticket-button--large, and you see at once what a button looks like (general).",
          ],
          [
            "The numbers are steps.",
            "px-4 means four steps to the left and right. That was 16 pixels (tried out). See step 3.",
          ],
          [
            "It isn’t the same as inline styles.",
            "A style attribute can’t say “only under the mouse” or “only on big screens”. These classes can (Tailwind, tried out). See steps 4 and 5. For a value from a database, a style attribute is still the right thing (Tailwind).",
          ],
          [
            "It starts from zero.",
            "Tailwind first takes away the browser’s own looks. Our heading shrank from 32 to 16 pixels, and a list lost its dots (tried out). That part is called Preflight. So don’t forget the real tags: a heading is still an h1, even if it looks like text (general).",
          ],
        ),
      ],
      example: [code("text", "Three names, one look", exampleCode.readyMade)],
    },
  ),

  "only-used": step(
    "Only what’s used gets printed",
    "Now there are ten buttons (“ten buttons now”). Tailwind has nothing to do (“they’re printed already”), and the sheet stays as it is (“still just three ✓”). Then one button turns orange (“and one in orange”). That’s a new name (“orange? one more, then”), so there’s one more rule (“now there are four”). The page has all it needs (“everything’s there ✓”), and the catalogue with its thousands of stickers stays at home (“the rest stays in here ✓”).",
    {
      body: [
        p(
          "The sticker book is huge. You couldn’t carry it! So the printer asks: “Which ones do you need?” You say: “Blue, round and roomy.” It prints just those three. And if ten children want blue? They all use the same one.",
        ),
      ],
      example: [
        p("You don’t take the whole kitchen to a picnic. You only pack what you’re going to eat."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The same rule works for all.",
            "For 1, 10 and 500 buttons, the rules were the same 166 characters (tried out).",
          ],
          [
            "So the file grows with new looks,",
            "and not with every new page (Tailwind). This website has 73 lessons, and all its CSS is 15 KB, compressed (this app).",
          ],
          [
            "Tailwind reads your files as plain text.",
            "It doesn’t run the code. It looks for anything that could be a class name, even in code that is broken (Tailwind, tried out). A name in a comment was printed as well, and so was the ordinary word “hidden” (tried out).",
          ],
          [
            "What’s gone isn’t printed any more.",
            "We took a class out of the code, and its rule was gone from the file (tried out). In normal CSS files, nobody dares to delete old rules.",
          ],
          [
            "A typing mistake stays quiet.",
            "bg-blu-600 gave no rule, and no message (tried out). An editor plugin can show you the names while you type (general).",
          ],
          [
            "It happens beforehand.",
            "The printer runs while the website is being built. In the browser, there’s only a CSS file. When we added a new class there with JavaScript, nothing happened (tried out).",
          ],
        ),
      ],
      example: [code("text", "Ten buttons, three stickers", exampleCode.onlyUsed)],
    },
  ),

  "from-a-list": step(
    "Sizes from a list",
    "Where do the colours and sizes come from? From a list (“I know colours and steps”). So a small number is enough (“px-4 means four steps”). Now Kai would like the zoo’s own colour (“and the zoo’s orange?”). Nobody has told Tailwind about it (“brand? not on the list”). So it goes on the list (“brand is this orange”), and it works (“now I can print it”). The button wears it (“our very own colour ✓”). If the zoo wants another orange one day, there’s only one place to change (“change it once, in here”).",
    {
      body: [
        p(
          "The printer has a list with all its colours. “Zoo orange” isn’t on it. So you write it on the list and paint a dot next to it. Now the printer knows it, and everybody can have zoo orange.",
        ),
      ],
      example: [
        p(
          "At the ice cream shop, you choose from the board. If the owner writes a new flavour on it, everybody can order it.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The list is called the theme,",
            "and it’s written in CSS: @theme { --color-brand: #ff8f45; }. After that, bg-brand, text-brand and border-brand all worked. Without the line, there was nothing (tried out).",
          ],
          [
            "The first word matters.",
            "--color-… makes colours, --breakpoint-… makes screen sizes, and --container-… makes widths (tried out).",
          ],
          [
            "Spacing is a multiplication.",
            "One step is 0.25rem, so p-4 is 1rem, or 16 pixels. We made a step 5 pixels, and p-4 became 20 pixels (tried out).",
          ],
          [
            "The values are CSS variables.",
            "When we changed --color-brand in the browser, everything changed its colour at once (tried out). See CSS Variables and Theming.",
          ],
          [
            "A short list keeps a page tidy.",
            "With --color-*: initial, all the ready-made colours were gone, and only our own worked (tried out). See Design Tokens.",
          ],
          [
            "Older projects have a config file.",
            "Until version 3, the theme was in tailwind.config.js (general). Version 4 only reads that file if you point to it with @config (tried out).",
          ],
        ),
      ],
      example: [code("text", "Steps and pixels", exampleCode.fromAList)],
    },
  ),

  // ----- Chapter 2: Stickers that wait -----
  "under-the-mouse": step(
    "Only under the mouse",
    "The button should turn blue when the mouse is over it (“blue under the mouse”). Tailwind knows such stickers, too (“a sticker that waits”). The rule comes with a condition (“only if a mouse is there”). At first, nothing happens (“nobody here yet”). Then there’s a mouse (“a mouse! now I’m blue ✓”)! The page gets a sticker like that as well (“and black at night”). It waits for the night (“only when it’s dark”), and then the whole page turns black (“good night ✓”).",
    {
      body: [
        p(
          "There are magic stickers that wait. One says: “I only turn blue when somebody tickles me.” Another one says: “I only turn black at night.” You put them on once, and then they wait for their moment.",
        ),
      ],
      example: [
        p(
          "Glow-in-the-dark stars on the ceiling. During the day, you hardly see them. At night, they shine.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The word in front is a condition.",
            "hover:bg-blue-600 means: this background, but only under the mouse. Words like that are called variants (Tailwind).",
          ],
          [
            "You can put several together.",
            "dark:hover:bg-blue-600 only worked in the dark, and under the mouse (tried out). For people who use the keyboard, there’s focus-visible: (general).",
          ],
          [
            "On a phone, hover stays off.",
            "The rule is wrapped in @media (hover: hover). After a tap on a phone screen, our button kept its first colour (tried out). So never hide something important behind it.",
          ],
          [
            "dark: asks the device.",
            "By default, it goes by the setting of the computer or phone (tried out).",
          ],
          [
            "You can change that with one line.",
            "With @custom-variant dark, it goes by a mark on the page. This website does it that way, because you can choose the theme yourself (this app). See Theming.",
          ],
          [
            "The order doesn’t matter here.",
            "hover: worked at the front of the list, and at the end (tried out). Names with a prefix come last in the file. See step 7.",
          ],
        ),
      ],
      example: [code("text", "One button, two looks", exampleCode.underTheMouse)],
    },
  ),

  "small-and-big": step(
    "Small screen, big screen",
    "The button is as wide as the screen. On a phone, that’s just right (“as wide as I am ✓”). On a computer, it looks silly (“far too wide for me!”). So Kai adds a name (“from 768 pixels: small”). Tailwind knows what md: is (“md: from there on”), and prints a rule with a question (“this one asks for space”). The computer has enough space (“much better ✓”). The phone doesn’t, and nothing changes there (“I stay as I am ✓”).",
    {
      body: [
        p(
          "A sticker says: “I only count in big rooms.” In a small room, it does nothing at all. In a big room, it says: “Now it’s my turn!” So the same button fits in the small room, and in the big one.",
        ),
      ],
      example: [
        p("A folding table. In a small kitchen, it stays folded. In a big one, you open it up."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Without a prefix, a class counts everywhere.",
            "md: means: from 768 pixels upwards. It doesn’t mean “only on medium screens” (tried out).",
          ],
          [
            "So start with the phone,",
            "and then add what’s different on big screens. This is called mobile-first. sm: for “small screens” is a common mistake: on a phone, it does nothing (Tailwind).",
          ],
          [
            "The change is exact.",
            "At 767 pixels, our button was as wide as the page. At 768, it was small (tried out).",
          ],
          [
            "There are five sizes to begin with:",
            "640, 768, 1024, 1280 and 1536 pixels. They’re written in rem (Tailwind’s theme file). With --breakpoint-tablet: 50rem, we added one of our own, and tablet: worked (tried out).",
          ],
          ["max-md: goes the other way:", "everything below that width (tried out)."],
          [
            "A part can also ask for its own space.",
            "With @container and @md:, it’s not the screen that counts, but the box around it (tried out). See Responsive Design.",
          ],
        ),
      ],
      example: [code("text", "From 768 pixels on", exampleCode.smallAndBig)],
    },
  ),

  "same-list": step(
    "The same list ten times",
    "Ten buttons, and every one has the same long list (“the same list, ten times”). Changing it ten times would be no fun. So the list moves into a part (“I’ll keep it for you”), and the page gets short (“now I just say Button”). Then the zoo wants orange (“orange from now on”). Tailwind already knows it (“brand? no problem”), and every button on the page changes (“all ten at once ✓”).",
    {
      body: [
        p(
          "You put the same three stickers on ten cars. Phew! Then you have an idea. You make a stamp with all three on it. Now it’s just stamp, stamp, stamp! And if you want another colour, you only change the stamp.",
        ),
      ],
      example: [
        p("A cookie cutter. You only make the shape once, and then every cookie looks the same."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Put the list into a component.",
            "If you need it in several files, that’s the best way (Tailwind). The list is in one file, and the page says <Button>. See Component Libraries.",
          ],
          [
            "This website does it, too.",
            "Its Button has a long list for all buttons, and a short one for each kind, such as “outline” (this app).",
          ],
          [
            "A loop is often enough.",
            "If ten tickets come from a list, the classes are only in your code once anyway (Tailwind).",
          ],
          [
            "@apply is the other way.",
            ".btn { @apply px-4 bg-blue-600; } makes a normal class out of them, and it worked (tried out). Then you have to find names again. If you have no components, that’s fine for a small thing such as a button (Tailwind).",
          ],
          [
            "The long HTML is hardly heavier.",
            "Our ten buttons had 590 characters. Compressed, that was 82 bytes, and 54 with one short class. The same words again and again are easy to compress (tried out).",
          ],
          [
            "Don’t do it too early.",
            "Two buttons that look alike today may be different tomorrow (general).",
          ],
        ),
      ],
      example: [code("text", "The list in one place", exampleCode.sameList)],
    },
  ),

  // ----- Chapter 3: Living with it -----
  "same-spot": step(
    "Two stickers on one spot",
    "The button is orange, and Mia puts a blue sticker on top (“blue goes on last”). Nothing changes (“I’m still orange?!”). Perhaps in another order (“and the other way round?”)? No (“orange again!”). What counts is the order on the printed sheet (“orange comes last in me”). So the Button part helps. Mia tries again (“blue goes on last”), and the part takes the other one off (“only the last one stays”). Now there’s nothing left to argue about (“no more orange in here”), and the button is blue (“now I’m blue ✓”).",
    {
      body: [
        p(
          "You put an orange sticker on a spot, and then a blue one. Which one do you see? The printer has a rule: whatever comes last on its sheet is on top. It doesn’t matter which one you put on last! So take the orange one off first. Then it’s blue, for sure.",
        ),
      ],
      example: [
        p("Two people give you two different answers. It’s better to agree on one before you ask."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The order in the HTML doesn’t count.",
            "With bg-blue-600 bg-orange-500, the button was orange, and the other way round as well (tried out). Both rules are equally strong, and then the later one in the CSS file wins. See CSS Architecture.",
          ],
          [
            "Tailwind decides that order.",
            "Here, the colours were sorted by name. With amber, blue won (tried out). Don’t rely on it: write only one of the two.",
          ],
          [
            "Different sizes do work together.",
            "p-2 px-4 gave 8 pixels at the top, and 16 at the sides, in either order (tried out).",
          ],
          [
            "Best of all, don’t let it happen.",
            "Only ever write the one you want. And give your button a prop such as colour, instead of letting everybody add classes from outside (Tailwind).",
          ],
          [
            "If you do allow it, a helper can tidy up.",
            "Here it’s called cn, and a well-known one is tailwind-merge. From bg-orange-500 and bg-blue-600, only the last one was left (this app, tried out). It has to know your own names, too: this website gives it a table with its text sizes (this app).",
          ],
          [
            "There’s ! for emergencies.",
            "bg-blue-600! won against orange (tried out). But then the next one needs it, too.",
          ],
        ),
      ],
      example: [code("text", "The order on the sheet decides", exampleCode.sameSpot)],
    },
  ),

  "does-it-fit": step(
    "Does it fit you?",
    "Everybody says what they think. The code is longer, but you see everything (“long, but all in here”). The whole team picks from the same colours (“one list for everybody”). It works best with parts (“parts keep it tidy”). And there’s something to learn (“you have to learn names”). You don’t have to move over in one day (“old and new together”). But look out (“but the old rule wins!”)! The button has its stickers, and you can’t see them (“so I’m still grey”). Once Kai has taken the old rule away (“the old rule is gone ✓”), the button shows its new look (“blue at last ✓”).",
    {
      body: [
        p(
          "Do you like stickers, or would you rather paint? Both are fine! Stickers are quick, and everything matches. Painting takes longer, and you can do anything. You can also start with one wall and leave the others as they are.",
        ),
      ],
      example: [
        p("A new language. At first, you look up every word. After a few weeks, you just talk."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "It fits well",
            "if you build with components, and a team wants the same colours and sizes everywhere. Nobody has to invent names, and no old rules pile up (general).",
          ],
          [
            "It fits less well",
            "if your HTML comes from somewhere else, such as texts from an editor. Or if your team likes to keep HTML and CSS apart (general).",
          ],
          [
            "What it costs:",
            "you learn the names, the lines get long, and you need a build step (general). A tool can at least sort the names: this website uses a plugin for Prettier (this app).",
          ],
          [
            "Old CSS wins at first.",
            "Tailwind’s rules are in layers, and a normal rule without a layer beat them. In @layer base, the old rule lost (tried out). So put your old CSS into a layer first. Or import Tailwind with the word important, and its classes win (Tailwind, tried out). See CSS Architecture.",
          ],
          [
            "Move over bit by bit.",
            "Without Preflight, old headings kept their look. And with prefix(tw), the classes are called tw:bg-blue-600, so they can’t get mixed up with yours (tried out).",
          ],
          [
            "There are other good ways.",
            "If you like normal CSS files, see CSS Modules. If a look depends on data, see CSS-in-JS (general). You can also mix: this website has a few normal rules next to its classes (this app).",
          ],
        ),
      ],
      example: [code("text", "Old rule or sticker?", exampleCode.doesItFit)],
    },
  ),

  // ----- Scenario: the sticker nobody printed -----
  "put-together": step(
    "Put together from pieces",
    "Mia wants a button in any colour, and has an idea (“I build the name myself”). Tailwind reads the code, and only finds pieces (“not a whole name”). So the sheet stays as it was (“nothing new for me”). The button has its name, but there’s no rule for it (“where’s my blue? ✗”). Tailwind doesn’t know that anything is wrong (“nobody asked for blue”).",
    {
      body: [
        p(
          "You tell the printer: “The name starts with a B. I’ll tell you the rest later.” The printer shakes its head. It only prints whole words. Later, you want your blue sticker, and it isn’t there.",
        ),
      ],
      example: [p("A shopping list that says “something for the cake”. Nobody knows what to buy.")],
    },
    {
      body: [
        leadInList(
          [
            "Tailwind reads, but it doesn’t calculate.",
            "In the file, it says bg-${colour}-600. The name bg-blue-600 isn’t in there anywhere, so there was no rule (tried out).",
          ],
          [
            "The HTML looks right.",
            "In the browser, the button had the class bg-blue-600, and the background was transparent (tried out).",
          ],
          [
            "Nobody tells you.",
            "There was no message, neither while building nor in the browser (tried out).",
          ],
          [
            "Sometimes it works by luck.",
            "When another file had the whole name, the button was blue (tried out). Then somebody tidies up that file, and your button is bare.",
          ],
          [
            "Some folders aren’t read at all.",
            "Tailwind leaves out node_modules, and everything in .gitignore. For a library with its own classes, you add the folder with @source (Tailwind).",
          ],
        ),
      ],
      example: [code("text", "What the printer finds", exampleCode.putTogether)],
    },
  ),

  "whole-names": step(
    "Write whole names",
    "Mia writes a small list (“two whole names”). Tailwind finds both (“those I can read”), and prints both (“blue and orange”). Which one the button needs is decided later. Now it’s there (“there’s my blue ✓”).",
    {
      body: [
        p(
          "Now your note says: “blue” and “orange”. The printer can read that, and prints them both. Later you choose one. It’s already in your box!",
        ),
      ],
      example: [p("You tick what you want on a menu. The kitchen can read that at once.")],
    },
    {
      body: [
        leadInList(
          [
            "Write a table.",
            "The documentation recommends it as well (Tailwind). plenty stands for bg-blue-600, and few for bg-orange-500. Both names are in the code as a whole, and both rules were printed (tried out).",
          ],
          [
            "This website does it like that, too.",
            "Its Button has a whole list of names for every kind (this app).",
          ],
          [
            "For a value from a database, use a CSS variable.",
            "The page sets it in a style attribute (Tailwind), and w-(--n) became width: var(--n) (tried out). See CSS-in-JS, step 6.",
          ],
          [
            "You can also order a class.",
            '@source inline("bg-green-700") printed it, although nobody used it (tried out). That’s for names that really come from somewhere else.',
          ],
          [
            "How do you notice it?",
            "The class is there in the browser’s tools, but no rule belongs to it (general).",
          ],
        ),
      ],
      example: [code("text", "A table with whole names", exampleCode.wholeNames)],
    },
  ),

  // ----- Scenario: no sticker fits -----
  "cut-your-own": step(
    "Cut your own",
    "The zoo is having a party (“purple, for the party”). That purple isn’t on the list (“I don’t have that one”). Kai writes the colour into the name (“then I cut my own”), and Tailwind makes the sticker (“cut to order!”). The button is ready for the party (“purple, just this once ✓”).",
    {
      body: [
        p(
          "There’s no sticker in party purple. Never mind! You take a pair of scissors and cut one yourself. That’s fine for one party.",
        ),
      ],
      example: [p("A shelf with one odd corner. You saw one board to fit, and not all of them.")],
    },
    {
      body: [
        leadInList(
          [
            "Square brackets take any value.",
            "bg-[#7e3f8f], w-[37px] and even top-[calc(50%-4px)] worked (tried out).",
          ],
          ["It’s a normal class,", "so hover: and md: work with it as well (tried out)."],
          [
            "It’s for exceptions:",
            "a picture that has to sit in one exact place, or a value from another program (general).",
          ],
          [
            "Check the steps first.",
            "p-13 and p-4.5 worked without any brackets. Only p-4.3 didn’t (tried out).",
          ],
          [
            "Each value makes a rule of its own.",
            "Five different widths gave five rules, so that the file grew with each one (tried out).",
          ],
        ),
      ],
      example: [code("text", "What’s inside the brackets", exampleCode.cutYourOwn)],
    },
  ),

  "three-purples": step(
    "Three purples",
    "The party is over, but the purple has stayed. And now there are more of them (“three kinds of purple?!”). How did that happen? (“typed again each time”). So the colour gets a name and a place on the list (“I call it party”). Now one sticker is enough (“one will do”), and all the buttons match (“one purple for all ✓”).",
    {
      body: [
        p(
          "Three children cut their own purple stickers. One is dark, one is light, and one is a bit pink. Oh dear! So you write “party purple” on the list. Now the printer makes them, and they’re all the same.",
        ),
      ],
      example: [
        p(
          "Everybody mixes their own orange squash, and every glass tastes different. With one jug for all, it’s the same.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Once is an exception, three times is a rule.",
            "When the same value is there again and again, it belongs in the theme (general).",
          ],
          [
            "One line is enough.",
            "--color-party: #7e3f8f makes bg-party, text-party and border-party (tried out).",
          ],
          [
            "It works for sizes, too.",
            "With --container-ticket: 37px, there was w-ticket and max-w-ticket. With --spacing-ticket, it also worked for padding (tried out).",
          ],
          [
            "Name it after its job,",
            "and not after its colour. Then the party can be green next year (general). See Design Tokens.",
          ],
          [
            "Look for brackets now and then.",
            "Search your code for -[#, and you’ll find the colours that aren’t on the list (general).",
          ],
        ),
      ],
      example: [code("text", "Three colours, or one name", exampleCode.threePurples)],
    },
  ),
};
