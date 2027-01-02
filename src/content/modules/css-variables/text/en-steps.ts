import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * CSS Variables module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/css-variables.md (approved 2027-01-02).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Who do you ask? -----
  "one-board": step(
    "One board for everybody",
    "The signs in the zoo have no colour yet (“which colour am I?”). Kai writes one on the board at the entrance (“--sign is blue”). The rule for the signs doesn’t name a colour. It only says where to look (“look at the board”). Every sign looks there (“blue, all of us ✓”). The next day, Kai changes that one line (“today, it’s orange”), and all the signs follow (“one line, all orange ✓”). Nobody touched the rule (“I didn’t change at all”).",
    {
      body: [
        p(
          "There’s a big board at the entrance of the zoo. It says: “Our signs are blue.” All the signs look at the board, and turn blue. Tomorrow, somebody writes “orange” on it. And look: now they’re all orange! Nobody had to run around with a paintbrush.",
        ),
      ],
      example: [
        p(
          "The board in the kitchen says “Today: pancakes”. Everybody in the family reads it, and nobody has to ask.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Two parts belong together.",
            "--sign: blue writes a value down, and var(--sign) reads it. The name has to start with two hyphens (MDN). Another word for it is custom property.",
          ],
          [
            "One change is enough.",
            "On a page with 200 signs, we changed one value. All 200 had the new colour, no sign was touched, and there was no new rule (tried out).",
          ],
          [
            ":root is the whole page.",
            "What’s written there counts for everything inside it (MDN). For the why, see step 2.",
          ],
          [
            "It isn’t only for colours.",
            "A size, a piece of a shadow or a list of fonts worked as well (tried out).",
          ],
          [
            "This website does it, too.",
            "70 variables are on its :root, and the light theme gives 28 of them another value (this app). See Theming.",
          ],
          [
            "A good name says what it’s for.",
            "--sign still fits when the signs turn orange. --blue doesn’t (general). See Design Tokens.",
          ],
        ),
      ],
      example: [code("text", "One board, two signs", exampleCode.oneBoard)],
    },
  ),

  "the-nearest": step(
    "The nearest board counts",
    "The penguins put up a board of their own (“orange in here, please”). Now their sign has two boards to choose from (“who’s nearest?”). It asks the nearest one, and that’s enough (“our own house first ✓”). Look through the lens: near and far only means which box is in which (“a box inside a box”). The signs outside don’t see the penguins’ board. They ask at the entrance, as before (“out here, ask me”), and nothing changes for them (“still blue out here ✓”). The penguins’ board is only for the penguins (“I only count in here”).",
    {
      body: [
        p(
          "The penguins have a board of their own, right on their house. It says “orange”. The penguin sign looks at the board that’s closest. So it turns orange. The lion sign is outside. It can’t see into the house, and stays blue.",
        ),
      ],
      example: [
        p(
          "At home, bedtime is at eight. At Grandma’s house, it’s at nine. What counts is the house you’re in.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The values are inherited,",
            "like the colour of text. An element without a value of its own takes the one from the element around it (tried out).",
          ],
          [
            "Only the way outwards counts.",
            "A value doesn’t reach the element next door, and it doesn’t reach the element around it either (tried out, MDN).",
          ],
          [
            "What counts is the HTML,",
            "and not where something is on the screen, or which rule comes later in the file (general).",
          ],
          [
            "On one and the same element, the normal rules decide.",
            "A rule with an id won against a class, even for a variable (tried out). See CSS Architecture.",
          ],
          [
            "The closest place is the element itself.",
            'With style="--sign: green", only that one sign was green (tried out). See CSS-in-JS, step 6.',
          ],
          [
            "A condition is fine as well.",
            "Under the mouse, or from 768 pixels on, a board can have another value. Then everything that reads it changes, such as a background and a border at once (tried out).",
          ],
          [
            "Even a wall lets it through.",
            "A value from outside reached the inside of a Shadow DOM (tried out). See Shadow DOM.",
          ],
        ),
      ],
      example: [code("text", "Ask from the inside out", exampleCode.theNearest)],
    },
  ),

  "nobody-wrote-it": step(
    "Nobody wrote it down",
    "The board is empty, and a sign asks for its colour (“--sign? never heard”). So Kai gives the rule a plan B (“if not, take grey”), and the signs take it (“grey will do ✓”). Then Mia writes the colour down, but with a capital S (“here: --Sign is blue”). For the browser, that’s another name (“Sign isn’t sign”), and the signs don’t change (“then I’ll stay grey”). Mia corrects the letter (“a small s, got it”), and now it works (“there it is: blue ✓”).",
    {
      body: [
        p(
          "You ask the board: “What colour am I?” But the board is empty. What now? Good thing you have a plan B: “If nobody knows, I’ll be grey.” Then somebody writes “blue” on it, and you’re blue after all.",
        ),
      ],
      example: [
        p(
          "“Get strawberry ice cream. If there isn’t any, get vanilla.” Then nobody comes home with empty hands.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The plan B is called a fallback.",
            "It’s what comes after the comma: var(--sign, gray). It’s used when no board has a value (tried out, W3C).",
          ],
          [
            "A fallback can ask again.",
            "var(--sign, var(--house, red)) first asked for --sign, and then for --house (tried out).",
          ],
          [
            "Only the first comma separates.",
            "In var(--font, Georgia, serif), both fonts are the fallback (tried out, W3C).",
          ],
          [
            "Capital letters count.",
            "--Sign and --sign are two variables (tried out, MDN). Normal CSS properties don’t care about that (tried out).",
          ],
          [
            "Without a fallback, the sign stays bare.",
            "There’s no message, and the background is simply transparent (tried out).",
          ],
          [
            "An empty value isn’t a missing one.",
            "With --sign: ;, the fallback wasn’t used. With --sign: initial, it was (tried out, W3C).",
          ],
          [
            "For nonsense, the fallback doesn’t help either.",
            "That’s what happens in the scenario “Nonsense on the board”.",
          ],
        ),
      ],
      example: [code("text", "A name with a plan B", exampleCode.nobodyWroteIt)],
    },
  ),

  // ----- Chapter 2: Boards that change -----
  "already-filled-in": step(
    "Already filled in",
    "The board at the entrance has a sum on it (“one gap is two steps”). A step is 4 pixels, so a gap is 8. The penguins like it roomy, and write down a bigger step (“our steps are 10”). Their sign expects 20 (“so my gap is 20 now?”). But their board doesn’t say anything about a gap (“gap? ask further out”). And at the entrance, the 4 has been filled in for a long time (“I’ve put in my 4”). So the sign only gets 8 (“still 8?!”). Kai writes the sum on the penguins’ board as well (“then the sum goes here”), and there, it takes the 10 (“20, nice and roomy ✓”).",
    {
      body: [
        p(
          "The big board says: “A gap is two steps.” It has small feet, so that’s a small gap. The penguins have big feet! But the big board has already measured with its own small feet. So the penguins write the same sentence on their board, and measure with their own big feet.",
        ),
      ],
      example: [
        p(
          "Grandpa writes “two hands of rice” in the recipe, and measures it with his big hands. If you want your own amount, you have to measure with your hands.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "var() is filled in where the line is written.",
            "--gap: calc(var(--step) * 2) was on :root, and took the step from there. In the house, the gap stayed 8 pixels, although --step was 10 (tried out).",
          ],
          [
            "What’s passed on is a finished line.",
            "The house gets calc(4px * 2). There’s no var() left in it that could ask again (W3C).",
          ],
          [
            "So write the sum where the number changes.",
            "With the same line on the house, too, it was 20 pixels (tried out).",
          ],
          [
            "Or put the sum into the rule.",
            "With padding: calc(var(--step) * 2) on the sign itself, it was 20 as well, and there was no --gap any more (tried out).",
          ],
          [
            "It’s the same with colours.",
            "In Theming, step 7, a dark corner kept its dark ink, because --card-text had been filled in further out.",
          ],
          [
            "A rule for everything also works,",
            "but it’s a last resort: with * { --gap: … }, each element filled in its own step (tried out). Then you can’t set --gap for a whole area any more (worked out).",
          ],
        ),
      ],
      example: [code("text", "Filled in too early", exampleCode.alreadyFilledIn)],
    },
  ),

  "a-slider-writes": step(
    "A slider writes on the board",
    "The letters on the signs are tiny (“too small for me”). Mia moves a slider, and a little program writes on the board (“I’ll write 24 up there”). The board takes it (“24px, all right”), and the letters grow (“that’s bigger”). The rule has nothing to do with it (“nothing new for me ✓”). A little more (“and now 32px”), and it’s just right (“now I can read it ✓”). The program can also read the board (“what does it say now?”), and gets back what’s written there (“32px, as plain text”).",
    {
      body: [
        p(
          "The letters are too small for Grandma. So there’s a slider. You push it, and a little helper runs to the board and writes down a bigger number. All the signs look up, and grow. You push it again, and they grow some more!",
        ),
      ],
      example: [
        p("The knob on the radio. You turn it, and everybody in the room hears the music louder."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "JavaScript writes with setProperty:",
            'root.style.setProperty("--size", "24px"). Something like root.style["--size"] = … did nothing at all (tried out).',
          ],
          [
            "It reads with getPropertyValue,",
            "from getComputedStyle(root). What came back was the text as it was written, such as calc( 2px * 3 ). For a name that isn’t there, it was an empty text (tried out).",
          ],
          [
            "There’s no new rule.",
            "Only one style attribute changed (tried out). So the look stays in the CSS, and JavaScript only knows one number (general).",
          ],
          [
            "removeProperty takes it away again,",
            "and then the value from the CSS file was back (tried out).",
          ],
          [
            "JavaScript doesn’t check it.",
            'setProperty("--size", "blue") is fine for the browser, whereas a wrong normal property is thrown away at once (tried out).',
          ],
          [
            "Use rem for letters in real life.",
            "Then the size that somebody has set in their browser still counts (general). See Accessibility.",
          ],
          [
            "In React, it goes into style.",
            "That’s how this website gives the names of the parts in this text their colours (this app).",
          ],
        ),
      ],
      example: [code("text", "What comes back is text", exampleCode.aSliderWrites)],
    },
  ),

  "a-board-with-rules": step(
    "A board with rules",
    "The signs should grow slowly this time (“from 16 to 32, please”). But they jump (“hop! that was sudden”). For the browser, what’s on a board is only text, and nobody knows what’s halfway between two texts. So Kai puts up a rule for the board (“--size is a length”). Now the browser knows what it is (“a length? good to know”). The slider tries again (“once more, please”), and the letters grow bit by bit (“nice and smooth ✓”). With lengths, there’s always something in the middle (“I know what’s in between”).",
    {
      body: [
        p(
          "The board doesn’t know what its words mean. “16”, “32”? Just scribbles! So the signs jump. Then somebody hangs a note next to it: “This is how big the letters are.” Aha! Now the board knows: between small and big, there’s medium. And the signs grow slowly, like a balloon.",
        ),
      ],
      example: [
        p(
          "A form at the doctor’s has a box for your height, and it says “cm” next to it. So nobody writes “banana” in there.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "@property gives a variable a type.",
            "It says three things: syntax is the type, inherits says whether it’s passed on, and initial-value is what counts at the start (tried out).",
          ],
          [
            "Only then can the browser glide.",
            "From 16 to 32 pixels in one second, a plain variable was at 32 at once. With a type, it passed 20, 24 and 28 (tried out). The change needs transition: --size 1s on the element with the board.",
          ],
          ["Nonsense doesn’t get in any more.", "See the scenario “Nonsense on the board”."],
          [
            "There’s always a value.",
            "So the fallback in var(--size, 12px) wasn’t used any more, even when nobody had written anything (tried out).",
          ],
          [
            "Sums are worked out.",
            "With a type, calc( 2px * 3 ) was read back as 6px (tried out). And 2em became a fixed length on the outer board, so that bigger letters further in didn’t change it (tried out).",
          ],
          [
            "A mistake in the rule is a quiet one.",
            "If the first value didn’t fit the type, or was missing for a type such as <color>, the whole rule didn’t count (tried out, MDN).",
          ],
          [
            "You may already have some.",
            "The CSS of this website has 85 such rules, and Tailwind CSS has written every one of them (this app).",
          ],
          [
            "Browsers learned it later.",
            "W3C’s text about plain variables was ready for browsers in 2015 (W3C). @property has only worked in the newest versions of all major browsers since July 2024 (MDN). An older browser skips the rule, and the variable simply has no type there (general).",
          ],
        ),
      ],
      example: [code("text", "What’s in between", exampleCode.aBoardWithRules)],
    },
  ),

  // ----- Chapter 3: Using them well -----
  "what-it-cant-do": step(
    "What a board can’t do",
    "Kai has an idea: the width from which the signs get bigger could be on the board, too (“--from is 768px”). The rule tries it (“bigger from --from on?”), but it doesn’t work (“nothing happens here”). Such a question is about the whole window, and not about a sign. So there’s nobody who could look at a board (“nobody asked me”). The next idea: only the number is on the board (“--size is 20”), and the rule sticks the unit to it (“20, and then px”). That doesn’t work either (“20 px isn’t 20px”). But multiplying does (“then 20 times 1px”), and the signs have their size (“now that’s a size ✓”).",
    {
      body: [
        p(
          "The board can do a lot, but not everything. It can’t tell you how big the zoo is. Nobody asks it that! And if you write “20” on one piece of paper and “px” on another, and put them next to each other, it’s still two pieces of paper. You need glue: 20 times 1px.",
        ),
      ],
      example: [
        p(
          "“foot” and “ball” are two words. Only when they’re written together do you know what to play.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Not in the condition of a media query.",
            "@media (width >= var(--from)) never applied, and it’s the same with container queries (tried out, MDN). Inside the curly brackets, variables work as usual (tried out).",
          ],
          [
            "Only in values.",
            "As the name of a property, or in a selector, var() did nothing (tried out, MDN).",
          ],
          [
            "Nothing gets stuck together.",
            "var(--size)px isn’t a length. calc(var(--size) * 1px) is (tried out, W3C).",
          ],
          [
            "The same goes for addresses.",
            "url(var(--picture)) showed nothing. With the whole url(…) in the variable, it worked (tried out).",
          ],
          [
            "A number can be a switch.",
            "With --on as 0 or 1, calc(10px + var(--on) * 50px) was 10 or 60 pixels wide (tried out).",
          ],
          [
            "!important isn’t passed along.",
            "It only decides which value the variable gets. The rule that reads it was still as weak as before (tried out).",
          ],
          [
            "For the width of a window, use fixed numbers,",
            "or let a build tool fill them in. Tailwind CSS does that with its breakpoints (general). See Tailwind CSS, step 5.",
          ],
        ),
      ],
      example: [code("text", "Stuck on, or multiplied", exampleCode.whatItCantDo)],
    },
  ),

  "does-it-fit": step(
    "Does it fit?",
    "Everybody says what they’re good at. The board at the entrance (“I’m for what changes”) is for colours and sizes of the whole page. The penguins’ board is for exceptions (“or differs in one place”). The slider can change things at any time (“even while it’s open”). The board rules keep an eye on the values (“I catch the nonsense”). But not everything belongs on a board: the round corners are the same everywhere, and so they’re simply in the rule (“fixed things stay fixed”). Together, that makes a page that can change its clothes (“one page, many looks ✓”).",
    {
      body: [
        p(
          "Do you need a board for everything? No! If something changes often, it goes on the board. If it’s different in one house, it goes on the board of that house. And if it always stays the same, just write it on the sign. A zoo full of boards is no fun either.",
        ),
      ],
      example: [
        p(
          "You write the weather on the calendar every day. But nobody writes down every day that the sky is up.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Good for:",
            "themes, settings for a part, values from a program, and numbers that several rules share (general).",
          ],
          [
            "Not for everything.",
            "A value that’s used once and never changes is easier to read right in the rule (general). See Design Tokens, “Thirty notes for one button”.",
          ],
          [
            "A Sass variable is something else.",
            "It’s filled in while the website is being built, and isn’t there any more in the browser. So it can’t change later, and doesn’t know any boxes. But it does work in a media query (general).",
          ],
          [
            "A design token is the decision, and the variable is the way it travels.",
            "The same token can also end up in an app, where there is no CSS (general). See Design Tokens.",
          ],
          [
            "Write down which ones are meant for others.",
            "As soon as another team sets --sign from outside, the name is a promise (general). See CSS Modules, step 6.",
          ],
          [
            "Searching gets a little longer.",
            "The rule doesn’t say the colour, and you have to look for the board. The browser’s tools show you where a value comes from (general).",
          ],
          [
            "Your turn:",
            "look for a value that’s in your CSS more than three times, and that will change one day. That’s a good first variable.",
          ],
        ),
      ],
      example: [code("text", "Variable or plain value?", exampleCode.doesItFit)],
    },
  ),

  // ----- Scenario: nonsense on the board -----
  "twenty-pixels-of-blue": step(
    "Twenty pixels of blue",
    "Somebody mixes up two lines on the penguins’ board (“--sign is 20px. oops!”). The sign asks, gets an answer, and can’t do anything with it (“that’s no colour! ✗”). And the plan B? It’s only for when nobody answers (“an answer? then no grey”). A perfectly good blue is on the board at the entrance, and isn’t used either (“nobody asks for my blue”).",
    {
      body: [
        p(
          "You ask the board for a colour. It says: “Twenty!” Twenty? That’s not a colour! But you did get an answer, so you don’t ask anyone else. And now you’ve got no colour at all.",
        ),
      ],
      example: [
        p(
          "You ask what’s for lunch, and somebody says “Tuesday”. You did get an answer, but you’re still hungry.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A fallback is for missing values, and not for wrong ones.",
            "With --sign: 20px, var(--sign, gray) wasn’t grey, but transparent (tried out).",
          ],
          [
            "The browser notices it too late.",
            "When it reads the rule, it can’t know yet what will be on the board. So it keeps the line, and throws away the ones before it (tried out, W3C).",
          ],
          [
            "That’s different from a normal mistake.",
            "With background-color: 20px, the line before it counted, and the sign was blue. With the variable, that line before it didn’t help (tried out).",
          ],
          [
            "What’s left is the value without any rule.",
            "For a background, that’s transparent. Text takes the colour from the element around it (tried out, W3C).",
          ],
          ["The name for it", "is “invalid at computed-value time” (W3C)."],
        ),
      ],
      example: [code("text", "An answer that isn’t a colour", exampleCode.twentyPixels)],
    },
  ),

  "checked-first": step(
    "Checked before it counts",
    "Kai puts up a rule (“--sign must be a colour”). Now the nonsense on the penguins’ board is crossed out (“20px? doesn’t count”). So it’s as if nothing were there, and the question goes on to the entrance (“then take my blue”). The sign has a colour again (“blue, and not bare ✓”).",
    {
      body: [
        p(
          "Now a guard stands next to every board. The guard says: “Only colours here!” “Twenty” is crossed out. So you walk on to the big board, and it says “blue”. Phew!",
        ),
      ],
      example: [p("A coin machine gives you back a button. It only takes real coins.")],
    },
    {
      body: [
        leadInList(
          [
            "With a type, the browser checks the value on the board.",
            "Nonsense in the house didn’t count, and the value from further out stayed (tried out).",
          ],
          [
            "If there’s nothing further out,",
            "the first value from the rule counts. With inherits: false, that’s always so (tried out).",
          ],
          [
            "It doesn’t get louder.",
            "There’s still no message, but the page stays usable (tried out).",
          ],
          [
            "Where is it worth it?",
            "For values that come from outside: from a program, from another team, or from a theme that somebody else writes (general).",
          ],
          [
            "You can also check in JavaScript.",
            'CSS.supports("color", value) says whether something is a colour, before you write it on the board (tried out).',
          ],
        ),
      ],
      example: [code("text", "Only a real colour counts", exampleCode.checkedFirst)],
    },
  ),

  // ----- Scenario: the whole zoo looks up -----
  "everybody-looks-up": step(
    "Everybody looks up",
    "The page has become huge. Mia drags a slider that only belongs to one sign (“it’s just for one sign”). But it writes on the board at the entrance, again and again (“then I tell everybody”). And because everybody could need it, everybody has to check (“10,000 of us look up!”). That takes a moment each time, and the slider can’t keep up (“so I’m stuttering”).",
    {
      body: [
        p(
          "You want to tell one penguin something. But you shout it through the loudspeaker. Now the whole zoo stops and listens: the lions, the monkeys, and everybody else. And you shout again, and again. Phew, that’s tiring!",
        ),
      ],
      example: [p("A phone call for one person, but it rings in the whole house.")],
    },
    {
      body: [
        leadInList(
          [
            "The value is passed on to everybody.",
            "On a page with 10,000 signs, one change on :root took 8 to 10 milliseconds, although only one sign used it (tried out).",
          ],
          [
            "That adds up while dragging.",
            "At 60 pictures a second, there are about 16.7 milliseconds for everything (worked out). On a slow phone, it takes longer (general).",
          ],
          [
            "For a single change, it doesn’t matter.",
            "Nobody notices 10 milliseconds when the theme changes (general).",
          ],
          [
            "The numbers depend on the computer.",
            "What counts is the comparison with the next step.",
          ],
        ),
      ],
      example: [code("text", "Milliseconds in one picture", exampleCode.everybodyLooksUp)],
    },
  ),

  "write-it-close": step(
    "Write it close by",
    "This time, the slider writes on the board right next to the sign (“I’ll write it close by”). That board is only for the penguin house (“just for us in here”). So the others don’t have to check (“only one looks up ✓”). At the entrance, it’s peaceful again (“nice and quiet up here”), and the slider runs smoothly (“no more stutter ✓”).",
    {
      body: [
        p(
          "You walk over to the penguin and whisper it into its ear. Only the penguin looks up. The lions keep on sleeping. And you can whisper as often as you like.",
        ),
      ],
      example: [p("You put a note on one desk, and not on the notice board of the whole school.")],
    },
    {
      body: [
        leadInList(
          [
            "Write a value as close as possible to where it’s used.",
            "On the penguin house, or right on the sign, the same change took less than 0.1 milliseconds. We couldn’t measure it any more (tried out).",
          ],
          [
            "Or don’t pass it on.",
            "With inherits: false in an @property rule, a change on :root was just as fast. But then the signs only get the first value from the rule, unless they ask for it with inherit (tried out).",
          ],
          [
            "This is for values that change all the time:",
            "while dragging, scrolling, or following the mouse (general).",
          ],
          ["For whole-page settings, :root is still right", "(general)."],
          [
            "Measure before you move anything.",
            "The browser’s tools show how long the styles take (general). See CSS-in-JS, step 6, for a bar that does this.",
          ],
        ),
      ],
      example: [code("text", "How many have to look up", exampleCode.writeItClose)],
    },
  ),
};
