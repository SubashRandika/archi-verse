import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * CSS Architecture module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/css-architecture.md (approved 2026-12-30).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Who wins? -----
  "big-surprise": step(
    "A small change, a big surprise",
    "Tomorrow, there’s a party for the penguins (“fish day! orange, please”). Kai finds the note for the buttons, and changes it (“orange, then!”). The browser reads the note and does what it says (“all buttons? all of them”). The penguins’ button is orange (“pretty! ✓”). But so is the lions’ button (“why me, too?!”).",
    {
      body: [
        p(
          "A painter paints your house. They do exactly what’s on the notes. You only want the door of your room to be orange. But on the note, it says: “All doors: orange.” When you come home, every door is orange. Even the one to the bathroom!",
        ),
      ],
      example: [
        p(
          "You call “Children, come and eat!” Then all the children in the playground come, and not only yours.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "CSS is global.",
            "A rule counts for everything its selector fits, on every page that loads it (general).",
          ],
          [
            "One file, two pages.",
            "We changed one word in a shared file, and the button was orange on both pages (tried out).",
          ],
          [
            "You can’t see it in the rule.",
            ".button doesn’t say who uses it. So people don’t dare to change it, and write a new rule instead (general).",
          ],
          [
            "That’s how CSS grows.",
            "Every new rule can meet all the others. With 10 rules, there are 45 pairs, and with 1,000 rules, there are 499,500 (worked out). Most pairs never meet, but nobody knows which ones do (general).",
          ],
          [
            "That’s what CSS architecture is for:",
            "a few agreements about names, places and order, so that you can guess what a change will do (general).",
          ],
        ),
      ],
      example: [code("text", "One word, two pages", exampleCode.bigSurprise)],
    },
  ),

  "more-exact": step(
    "The more exact note wins",
    "All buttons are blue again. This time, Kai writes a second note (“only for the penguins”). Now there are two for the same button (“two notes fit”). Which one counts (“the more exact one wins”)? The penguins get their colour (“orange ✓”), and the lions keep theirs (“still blue ✓”). But Mia has another idea, and writes a note that’s just as exact (“no, teal!”). What now (“equal? the last one!”)? So the button is teal (“teal? well, all right”).",
    {
      body: [
        p(
          "On one note, it says: “All doors: blue.” On another one: “The kitchen door: orange.” The painter thinks: the second one is more exact, so the kitchen door will be orange. And if two notes both say “the kitchen door”? Then the painter takes the one they read last.",
        ),
      ],
      example: [
        p(
          "At school, it says “Please walk.” But at the sports hall, it says “You may run here.” In the sports hall, you’re allowed to run.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "How exact a selector is has a name:",
            "specificity. The browser counts three things: ids, then classes, then tags. Things like :hover count as a class (MDN).",
          ],
          [
            "The first difference decides.",
            "One id won against ten classes (tried out). It isn’t a sum: the browser compares one column after the other (MDN).",
          ],
          [
            "The exact one wins from anywhere.",
            ".penguins .button was written before .button, and still won (tried out).",
          ],
          [
            "Only if it’s a tie, the last rule wins.",
            'The order of the names in class="a b" made no difference (tried out).',
          ],
          [
            ":where() counts as nothing.",
            "With an id inside, it still lost against one class (tried out). That’s good for CSS that others should be able to change easily (MDN).",
          ],
          ["A style attribute beats every selector.", "It even won against an id (tried out)."],
          [
            "All of this together is the cascade.",
            "Step 3 and step 5 add two more questions, and the browser asks both of them before this one (MDN).",
          ],
        ),
      ],
      example: [code("text", "The first difference decides", exampleCode.moreExact)],
    },
  ),

  shouting: step(
    "Shouting",
    "Kai still wants orange, and tries a short note (“just make it orange”). But that doesn’t help (“that’s not exact enough”). So Kai gets loud (“ORANGE!!!”). And it works (“shouting wins”)! Then Mia sees the page, and shouts back (“TEAL!!!”). Now the browser is back where it started (“both shout? exact wins”). And the next one will have to shout, too (“it’s so loud in here”).",
    {
      body: [
        p(
          "Your note says “orange”. The painter doesn’t take it. So you write in huge letters: “ORANGE!!!” Now they do. But then your brother writes: “GREEN!!!” Now there are two huge notes, and nobody reads the small ones any more. That’s no good!",
        ),
      ],
      example: [
        p(
          "When one person in a room gets loud, the others get louder, too. In the end, everybody shouts, and nobody understands anything.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "!important goes first.",
            "The helper with one class lost. With !important, it won against two classes, and even against a style attribute (tried out).",
          ],
          [
            "If both shout, it’s the same as before.",
            "Then the more exact one won again (tried out). Nothing is solved, and both are harder to change now (general).",
          ],
          ["It’s a sign.", "Somebody couldn’t change the other rule, or didn’t dare to (general)."],
          [
            "Use it sparingly, if ever, and write down why",
            "(MDN). This website uses it to calm down animations for people who want less motion (this app).",
          ],
          [
            "Helpers are a borderline case.",
            "A rule such as hide should always win. Steps 5 and 6 show how that works without shouting.",
          ],
          [
            "Count them.",
            "In this website’s finished CSS, !important is there 22 times. Many of those override a finished component (this app). So we’re not perfect, either.",
          ],
        ),
      ],
      example: [code("text", "Both shout, and exact wins again", exampleCode.shouting)],
    },
  ),

  // ----- Chapter 2: Rules that don’t fight -----
  "own-names": step(
    "Names that belong together",
    "Enough! Kai throws the loud notes away, and starts again (“one name for each piece”). The lens shows them on the page (“every piece has a name”). Now, no note is more exact than the others (“all equally exact”). The penguins’ button also has the name for the sale (“sale: orange ✓”). The lions’ button doesn’t (“no sale: blue ✓”).",
    {
      body: [
        p(
          "You don’t write “the door next to the window behind the sofa” any more. You put a little sign on each door: “Kitchen”. “Bathroom”. And on the notes, you only write that name. Now every note is short, and the painter finds the right door at once.",
        ),
      ],
      example: [
        p(
          "At nursery, every coat hook has a picture. Yours is the duck. So nobody has to say “the third hook from the left”.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "One class for each piece, and one class in each rule.",
            "Then all rules are equally exact, and it’s easy to see which one counts (general).",
          ],
          [
            "BEM is a well-known way to name them:",
            "block, element, modifier. card is the block, card__button a piece of it, and card__button--sale a special version (general).",
          ],
          [
            "The special one comes later.",
            "The button has both names. When we wrote the rule for the sale first, the button stayed blue (tried out).",
          ],
          [
            "Don’t describe the way there.",
            ".note .title also changed the title of a tooltip inside the note. .note__title only changed its own (tried out).",
          ],
          [
            "It’s only an agreement.",
            "The browser doesn’t check the names. Two teams can still have the same idea. See step 7.",
          ],
          [
            "Long names have a price.",
            "Some teams use a short list of ready-made classes instead. See Tailwind CSS.",
          ],
        ),
      ],
      example: [code("text", "How a BEM name is made", exampleCode.ownNames)],
    },
  ),

  boxes: step(
    "Boxes with an order",
    "Somebody has written a very exact note for the basics, and it wins (“base is more exact”). The penguins aren’t happy (“where’s my orange?”). Kai doesn’t touch the note. Instead, all notes go into boxes with a number. The basics are number one (“box 1, at the bottom”). The parts are higher up (“box 3”). And the helpers are at the top (“box 4, on top”). From now on, the browser asks something else first (“first: which box?”). How exact a note is only counts inside a box (“only then: how exact?”). Box 3 is higher than box 1 (“orange again ✓”).",
    {
      body: [
        p(
          "You get three boxes for your notes, and put a number on each. The painter always starts with the highest number. Is there a note for this door? Then that one counts, and they don’t even look in the other boxes. It doesn’t matter how long or how exact the notes down there are.",
        ),
      ],
      example: [
        p(
          "Mum says “You can have an ice cream.” Your little brother says “No, you can’t, not a strawberry one in a cone on a Tuesday!” That was very exact. But Mum counts first.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "In CSS, a box is called a layer:",
            "@layer base { … }. If two rules are in different layers, the later layer wins. It works in all big browsers since March 2022 (MDN).",
          ],
          [
            "The layer beats how exact a rule is.",
            "One class in parts won against main .card button in base, and even against an id (tried out).",
          ],
          [
            "One line at the top gives the order:",
            "@layer base, library, parts, helpers;. The last one is the strongest (MDN).",
          ],
          [
            "No layer is the highest place.",
            "A rule outside won against an id in a layer (tried out). See the scenario “The library wins”.",
          ],
          [
            "With !important, it’s the other way round.",
            "When both shouted, base won against parts (tried out). That way, a lower layer can protect what it really needs (MDN).",
          ],
          [
            "This website has layers, too:",
            "theme, base, components and utilities, from Tailwind CSS. One rule is outside on purpose: Sinhala needs more space between its lines. It wins over the sizes from the utilities, with 1.8 instead of 1.38 to 1.6 (this app).",
          ],
        ),
      ],
      example: [code("text", "First the box, then how exact", exampleCode.boxes)],
    },
  ),

  "which-box": step(
    "What goes in which box?",
    "Four boxes, and a lot of notes. Where does each one go? At the bottom is what counts everywhere (“text, links, headings”). Then comes what Kai hasn’t written (“what others made”). Then the pieces of the zoo’s pages (“buttons, cards, menus”). And at the top are very small notes (“one little job each”). The penguins would like a wide button, only this once. The helper is in the highest box, so it’s enough to ask (“nobody has to shout”). Only this one button gets wider (“wide, only here ✓”).",
    {
      body: [
        p(
          "You tidy up your notes. “All walls: white” goes to the bottom, because it’s for the whole house. “Kitchen cupboard: yellow” goes in the middle. And at the very top is a tiny note: “Leave this one open!” You only use it now and then. But when you do, it should really count.",
        ),
      ],
      example: [
        p(
          "You get dressed from the inside out. First the vest, then the jumper, then the jacket. If you put the vest on last, it looks funny.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "From “everywhere” to “only here”:",
            "base rules for tags, then libraries, then your own parts, then helpers (general). One well-known form of this idea is ITCSS (general).",
          ],
          [
            "Base rules should be few and simple.",
            "They’re for plain tags such as a or h1 (general).",
          ],
          [
            "A helper has to win.",
            "Without layers, a card with two classes stayed visible, although it had the class hidden. With layers, it was gone (tried out).",
          ],
          [
            "Three times the same helpers?",
            "Then it’s probably a new version of the part, such as card__button--wide (general). If you have the same colours or distances again and again, see Design Tokens.",
          ],
          [
            "Keep the CSS near the part.",
            "The rules for the card can be next to the card’s code. The layer says how strong they are, no matter where the file is (general).",
          ],
          [
            "You don’t need exactly four.",
            "Three can be enough for a small site (general). What matters is that everybody knows the order.",
          ],
        ),
      ],
      example: [code("text", "The last box is the strongest", exampleCode.whichBox)],
    },
  ),

  // ----- Chapter 3: In a big project -----
  "at-home": step(
    "Rules that stay at home",
    "Two teams work on the zoo’s website now. Both have a header, and both have chosen the same name for it (“two notes for header”). Same box, equally exact (“header? the last one!”). The lions wrote theirs last (“orange, as I like it”). But the penguins have the same name on their page (“that’s not my header!”). So each note gets a fence (“a fence around each”). Now it only counts inside (“whose header? I see!”). The penguins have their colour back (“blue again ✓”), and the lions keep theirs (“still orange ✓”).",
    {
      body: [
        p(
          "In your room, there’s a “bed”. In your sister’s room, there’s a “bed”, too. The painter reads “bed: orange”, and paints both. So you write on the note: “Only in my room!” Now the door is like a fence. Your notes stay with you, and your sister’s stay with her.",
        ),
      ],
      example: [
        p(
          "There are two children called Sam in two classes. If the teacher calls “Sam!” in their own classroom, only one looks up.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "There are four kinds of fences.",
            "They differ in who builds them, and how high they are:",
          ],
          [
            "An agreement.",
            "With BEM, the team puts its name in front, such as lions-header. It costs nothing, but nobody checks it (general).",
          ],
          [
            "A tool.",
            "CSS Modules makes a new name out of header for each file. Ours became ._2Bsd-a_header and .FiIhAa_header (tried out). See CSS Modules and CSS-in-JS.",
          ],
          [
            "The browser, with @scope.",
            "@scope (.penguins) only looks inside. With to (.slot), it even stops before a part that belongs to somebody else (tried out). It works in all big browsers since March 2026, so older ones don’t know it. And things that are inherited, such as a text colour, still get out (MDN). If two fences are inside each other, the nearer one wins. With .light p and .dark p, the last one won instead (tried out).",
          ],
          [
            "A wall: Shadow DOM.",
            "A rule for p from outside didn’t get in. But the size of the text did, and so did a CSS variable (tried out). See Shadow DOM.",
          ],
          [
            "Choose the lowest fence that’s enough.",
            "The higher it is, the harder it gets to change something from outside on purpose (general). If several apps share one page, see CSS Isolation.",
          ],
        ),
      ],
      example: [code("text", "A name of its own for each file", exampleCode.atHome)],
    },
  ),

  "old-page": step(
    "Tidying up an old page",
    "The lions’ page is really old (“I’m from 2015”). Kai doesn’t throw it away. All its notes go into one more box, under all the others (“old notes? box 0!”). The page looks exactly the same (“same as ever ✓”). Now it gets its first new button (“a new button for you”). But it doesn’t show up (“an old note shouts!”). When notes shout, the lowest box wins, of all things. So Kai makes the old note quiet (“hush! no shouting”). And then it’s simple again (“box 3 beats box 0”). There it is (“my first new button ✓”). And the old notes for it can go (“72 fewer already ✓”).",
    {
      body: [
        p(
          "Your toy box is a mess. If you tip it all out, you won’t be finished tonight! So you do it differently. The old box goes under the bed, and you put up a new shelf. Every day, you put one toy on the shelf. And one day, the box under the bed is empty.",
        ),
      ],
      example: [
        p(
          "When a road is repaired, they don’t close the whole town. They do one side first, and the cars use the other.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A layer for everything old, at the very bottom.",
            "The old rules still decide among themselves as before. In our test, nothing changed on the page (tried out). Check that first, before you change anything else.",
          ],
          [
            "Then every new rule wins,",
            "even with one short class name (tried out). You don’t have to be more exact than the old ones any more.",
          ],
          [
            "Except against !important.",
            "An old rule that shouted won, even when the new one shouted, too. That’s because the order of the layers turns around (tried out). So take the shouting out of the old rules first. If you can’t, one more layer below the old one can shout even louder (tried out).",
          ],
          [
            "What can go?",
            "The browser can tell you which rules a page hasn’t used. Ours found the right one. But a rule for :hover was on the list as well, only because nobody had moved the mouse there (tried out). Menus, errors and other pages can be on it, too (general).",
          ],
          [
            "Small steps, and pictures.",
            "Replace one part, compare it with a picture from before, and delete its old rules at the same time (general). See Visual Regression Testing.",
          ],
          [
            "Close the old box.",
            "Let a linter complain if somebody adds a rule there, or a new !important (general). See Strangler Fig Pattern.",
          ],
        ),
      ],
      example: [code("text", "Shouting turns the order around", exampleCode.oldPage)],
    },
  ),

  // ----- Scenario: the library wins -----
  "grey-calendar": step(
    "The grey button",
    "The penguins get a calendar. Kai doesn’t build it, but takes one from a library (“here’s your calendar!”). Only its button should look like the zoo (“its button? orange”). That note is in box 3. But the browser has a surprise (“no box? that wins!”). The button is as grey as before (“why is it grey?”). Kai’s notes are in boxes, and the library’s aren’t (“not in a box ✗”).",
    {
      body: [
        p(
          "You’ve sorted all your notes into boxes. Then a visitor comes, and puts a note on the table. The painter sees that one first. It’s right there on the table! So they take it, and don’t even open your boxes.",
        ),
      ],
      example: [
        p(
          "Everybody waits in the queue at the baker’s. One person just walks to the counter, and gets their bread first.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A rule without a layer beats every layer.",
            "The library only had a simple rule for buttons, and it still won against our class in parts (tried out).",
          ],
          [
            "That’s on purpose.",
            "So an old page can start to use layers, and its other rules still count (general). All normal rules in layers are weaker than the ones outside (MDN).",
          ],
          [
            "It often happens with the first layer.",
            "You sort your own rules, and suddenly the library is stronger than you (general).",
          ],
          ["Shouting would work here,", "but that’s how step 3 started."],
          [
            "Look it up in the developer tools.",
            "They show which layer a rule comes from, and which ones lost (general).",
          ],
        ),
      ],
      example: [code("text", "Without a box, it’s on top", exampleCode.greyCalendar)],
    },
  ),

  "box-for-library": step(
    "A box for the library",
    "Kai can’t change the library. But Kai can say where its notes go (“me? into box 2”). Now it’s easy for the browser (“box 3 beats box 2”). The calendar looks like a part of the zoo (“now it fits in ✓”).",
    {
      body: [
        p(
          "You say to the visitor: “Please put your note in this box here!” Now everything’s in a box again. The painter starts at the top, and your note is above the visitor’s. So yours counts.",
        ),
      ],
      example: [
        p("Guests are welcome. But they take off their shoes at the door, like everybody else."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The layer is given when you load it:",
            '@import url("calendar.css") layer(library);. After that, one class was enough for the orange button (tried out).',
          ],
          [
            "It has to be at the top.",
            "Only @charset and lines such as @layer library, parts; may come before an @import (MDN).",
          ],
          ["A <link> can’t do that.", "It has no attribute for a layer (general)."],
          [
            "Libraries can bring their own layers.",
            "Then you only put them in the right order (general).",
          ],
          ["Watch out for its !important.", "In a lower layer, it’s stronger than yours (MDN)."],
          [
            "If there’s an official way, take that first,",
            "such as a CSS variable or a setting (general). See Component Libraries.",
          ],
        ),
      ],
      example: [code("text", "Now every rule has a place", exampleCode.boxForLibrary)],
    },
  ),

  // ----- Scenario: in another order -----
  "helpers-first": step(
    "Who came first?",
    "The penguins’ page loads two files. First the parts (“I’m here first”), then the helpers (“and I’m second”). Nobody has given the browser an order, so it goes by when they came (“later means stronger”). That works out well (“orange ✓”). On the lions’ page, the files arrive the other way round. The helpers are quicker (“this time, I’m first”), and the parts come after them (“then I’m second”). So the boxes get other numbers (“so parts are on top”). It’s the same button, and the same notes (“but I should be orange”).",
    {
      body: [
        p(
          "Your boxes don’t have numbers yet. The painter says: “I’ll just put them down as they come. The last one goes on top.” On Monday, the small box comes last. On Tuesday, the big one does. And so, on Tuesday, your house looks different. But you didn’t change a single note!",
        ),
      ],
      example: [
        p(
          "If you put your shoes on first and then your socks, it’s the same shoes and the same socks. But it doesn’t work.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Without a given order, a layer’s place depends on when it first appears.",
            "The first one is the weakest (MDN). When helpers came first, parts won (tried out).",
          ],
          [
            "It’s the same without layers.",
            "Two rules that are equally exact, and the file that comes later wins (tried out).",
          ],
          [
            "How can the order change?",
            "If each page only loads the CSS it needs, the order may depend on which page you opened first (general). See Code Splitting.",
          ],
          [
            "It’s hard to find,",
            "because it works on your computer, and only fails on some ways through the website (general).",
          ],
        ),
      ],
      example: [code("text", "The last one to arrive wins", exampleCode.helpersFirst)],
    },
  ),

  "order-first": step(
    "The order comes first",
    "This time, the browser asks before it starts (“tell me the order first”). Kai writes it down in one line, and that’s the first one to arrive (“helpers are 4. noted!”). Then the files come, and once again, the helpers are quicker (“I’m first again”). But now that doesn’t matter (“helpers? still 4 ✓”). And the lions have what they wanted (“orange ✓”).",
    {
      body: [
        p(
          "Before the painter comes, you write the numbers on the boxes. One, two, three, four. Now they can arrive in any order. The painter looks at the numbers, and puts them in the right place.",
        ),
      ],
      example: [
        p(
          "In the theatre, your seat has a number. It doesn’t matter if you come early or late: you sit in your place.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "One line, before everything else:",
            "@layer base, library, parts, helpers;. After that, both orders gave the same result (tried out).",
          ],
          [
            "It has to come first.",
            "At the end of the CSS, the same line changed nothing (tried out).",
          ],
          [
            "On every page.",
            "So put it in the file that every page loads first, or right in the HTML (general).",
          ],
          [
            "Inside a layer, the order still counts.",
            "Two parts shouldn’t set the same thing on the same piece (general).",
          ],
          [
            "A test can help.",
            "Open the pages in different orders, and compare the pictures (general). See Visual Regression Testing.",
          ],
        ),
      ],
      example: [code("text", "The order was there before", exampleCode.orderFirst)],
    },
  ),
};
