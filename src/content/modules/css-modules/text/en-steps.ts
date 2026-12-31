import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * CSS Modules module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/css-modules.md (approved 2026-12-31).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Names that can’t clash -----
  "two-titles": step(
    "Two titles, one name",
    "The penguins are happy (“my title is blue ✓”). Then the lions get a title, too. Mia uses the same name for it (“title? orange, please”). The build tool puts both files together (“I just pass it all on”). Now the same name is there twice (“title twice? last wins”). That’s fine for the lions (“pretty! ✓”). But the penguins have lost their colour (“where’s my blue?”).",
    {
      body: [
        p(
          "Two children come to a party. Both have a jacket. They throw them on one pile, and both say: “That’s my jacket!” When the first child wants to go home, somebody hands them the jacket on top. But that’s the other child’s!",
        ),
      ],
      example: [
        p("Two families both write “Mum” on a parcel. Now nobody knows which mum it’s for."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "All class names share one big list.",
            "The browser doesn’t know which file a rule came from (general). We loaded two files that both had .title. Both titles were orange, on every page (tried out).",
          ],
          [
            "Nobody did anything wrong.",
            "Each file is fine on its own. The mistake only shows up when they’re together (general).",
          ],
          [
            "The more people, the more likely.",
            "Names such as title, button or header are the first ones everybody thinks of (general).",
          ],
          [
            "You can agree on longer names,",
            "such as penguins-title. But nobody checks that (general). See CSS Architecture.",
          ],
          [
            "CSS Modules lets a tool do it.",
            "You write the short name, and the tool makes a longer one that nobody else has (Next.js).",
          ],
        ),
      ],
      example: [code("text", "The last one wins, on both pages", exampleCode.twoTitles)],
    },
  ),

  "a-number": step(
    "Everything gets a number",
    "This time, the build tool looks after the names (“now I’m a cloakroom”). The penguins hand in theirs (“one title, please”), and it gets a number (“that’s number 17”). The lions have the same name (“I have a title, too”). It gets a different number (“and that’s number 42”). In the finished CSS, there are two names now (“17 and 42 don’t fight ✓”). But the pages still ask for “title”, and nothing is called that any more (“and which one’s mine?”).",
    {
      body: [
        p(
          "At the theatre, there’s a cloakroom. You hand in your jacket, and somebody hangs a number on it: 17. The next child has a jacket just like yours. It gets number 42. Now nobody can mix them up, even if they look the same.",
        ),
      ],
      example: [
        p(
          "At the shoe repair shop, every pair gets a number. So it doesn’t matter that ten people bring brown shoes.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The file’s name turns it on.",
            "A file that ends in .module.css is a CSS module (Next.js). The code in it is normal CSS (general).",
          ],
          [
            "It happens when the website is built,",
            "and not in the browser. The browser only sees normal class names, so every browser can do it (general).",
          ],
          [
            "Every tool makes different names.",
            "Our two titles became _title_1782o_1 and _title_ac3lz_1 with Vite’s default, and _2Bsd-a_title and FiIhAa_title with Lightning CSS (tried out).",
          ],
          [
            "The number isn’t random.",
            "It’s a hash: a short code worked out from something. The same files gave the same names, also in another folder (tried out).",
          ],
          [
            "What it’s worked out from depends on the tool.",
            "With Vite’s default, the name was a new one when only the colour changed (tried out). Lightning CSS uses the path of the file (Lightning CSS). So the name stayed until the file moved (tried out).",
          ],
          ["On our board, the numbers are made up,", "so that they’re short (general)."],
        ),
      ],
      example: [code("text", "A number for each file and name", exampleCode.aNumber)],
    },
  ),

  "the-ticket": step(
    "The ticket",
    "The penguins’ page only knows the short name. So it asks (“what’s my title called?”). The build tool has a list, and looks it up (“here’s your ticket: 17”). The lens shows what’s on the page now (“so that’s title_17”). With that, the page finds its rule (“blue again ✓”). The lions ask, too (“and mine?”), and get their own number (“42, there you go”). Both have their colour, although both only said “title” (“and mine’s orange ✓”).",
    {
      body: [
        p(
          "You don’t have to remember where your jacket hangs. You’ve got a ticket! You show it, and you get your own jacket back. The other child has a ticket, too, with a different number. Both of you just say: “My jacket, please.”",
        ),
      ],
      example: [
        p(
          "In your phone, you tap on “Grandma”. You don’t know her number by heart. Your phone looks it up, and calls the right one.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The import gives you a list",
            'of the short names and the real ones (CSS Modules). import styles from "./penguins.module.css" gave us the object { title: "_title_1782o_1" } (tried out).',
          ],
          [
            "You use it like any object:",
            "className={styles.title} (Next.js). The long name then ends up in the HTML.",
          ],
          [
            "Names with a hyphen need brackets:",
            'styles["big-title"]. That’s why many people write bigTitle (general).',
          ],
          [
            "You can choose with a variable:",
            'styles[size]. But a name put into the page as text, such as class="title", won’t find anything (general).',
          ],
          [
            "This website has such names, too.",
            "We have no CSS module of our own. But for each of our three fonts, Next.js makes one. Look at the start of this page’s HTML: MTfncW_variable is one of them (this app).",
          ],
        ),
      ],
      example: [code("text", "The page asks the list", exampleCode.theTicket)],
    },
  ),

  // ----- Chapter 2: Everyday use -----
  "two-numbers": step(
    "Two numbers on one ticket",
    "Kai has a round, blue button that everybody may use (“one button for all”). The penguins would like it, with a different colour (“that one, but in orange”). The build tool gives them one ticket with two numbers (“sale? that’s 18 and 90”). The lens shows both (“one button, two names”). It’s round because of 90, and orange because of 18 (“round and orange ✓”). The lions take it as it is (“round and blue ✓”).",
    {
      body: [
        p(
          "You hand in your jacket and an umbrella. The umbrella belongs to everybody in your family. You still get only one ticket, with two numbers on it. When you show it, you get both.",
        ),
      ],
      example: [
        p(
          "“One pizza Margherita, with olives, please.” You don’t have to explain what a Margherita is. You only say what’s different.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "composes puts names together:",
            '.sale { composes: button from "./shared.module.css"; background: orange; }. The list then had two names for sale (tried out).',
          ],
          [
            "Nothing is copied.",
            "The rule for the shared button is only there once. The page gets both classes (tried out).",
          ],
          [
            "Your own rule won,",
            "because the shared file came first in the finished CSS (tried out).",
          ],
          [
            "Don’t let two shared rules set the same thing.",
            "We asked for a and then b, and the other way round. Both times, the same one won (tried out). If they come from different files, the order isn’t even defined (CSS Modules).",
          ],
          [
            "It only works in a simple rule",
            "with a single class, and it has to come first in it (CSS Modules). In .card .sale, both tools stopped with an error (tried out). And with Turbopack, the shared file has to be a module, too (Next.js).",
          ],
          [
            "A wrong name can slip through.",
            "We asked another file for a name it didn’t have, and neither tool complained (tried out).",
          ],
          [
            "You can do without it.",
            "Two names in the page do the same: ${shared.button} ${styles.sale} (general). Or make the button a component. See Component Libraries.",
          ],
        ),
      ],
      example: [code("text", "One name brings a second one along", exampleCode.twoNumbers)],
    },
  ),

  "no-number": step(
    "What gets no number",
    "The penguins want green text. Kai writes a rule for every p, which is a paragraph (“p: make it green”). But the build tool only knows names (“p? that’s not a name”). So the rule goes through as it is (“then p stays p”). The penguins like it (“nice and green ✓”). But the lions have paragraphs, too (“why’s my text green?”). So Kai gives it a name (“then I’ll call it text”). Now it gets a number (“text? number 19!”), and nobody else can meet it (“and text_19 stays home”). The lions are happy again (“mine’s black again ✓”).",
    {
      body: [
        p(
          "At the cloakroom, somebody hangs numbers on jackets. But then you hear a loud voice: “Everybody take off your shoes!” There’s no number on that. It’s for everybody in the whole theatre. Even for the people who only wanted to buy a ticket.",
        ),
      ],
      example: [
        p(
          "You close the door of your room, so nobody comes in. But when you play the drums, the whole house can still hear you.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Only names that you make up get a new one:",
            "classes and animations (CSS Modules). In our test, ids did, too (tried out).",
          ],
          [
            "Tags and attributes stay as they are.",
            "p and [data-open] were the same as before, and p turned text red on a page that had never heard of the file (tried out).",
          ],
          [
            "Even with a class in front.",
            ".card p stays in the card. But it also changed a p that belonged to another part inside the card (tried out). A class for each piece is safer (general).",
          ],
          [
            "You can let a name out on purpose:",
            ":global(.dark) .card. Then .dark stayed .dark, and .card got its new name (tried out).",
          ],
          [
            "CSS variables stayed the same, too",
            "(tried out). Lightning CSS can change them if you ask it to. That’s a setting of its own (Lightning CSS).",
          ],
          [
            "Some tools can be strict.",
            "When we switched on Lightning CSS’s pure mode, a rule for only p was an error (tried out). Next.js is strict like that when it builds with webpack (Next.js).",
          ],
          [
            "It’s not a wall.",
            "Things that are inherited, such as the text colour, still get in and out (general). See Shadow DOM.",
          ],
        ),
      ],
      example: [code("text", "Only classes get a number", exampleCode.noNumber)],
    },
  ),

  "from-outside": step(
    "Please change it from outside",
    "The lions use the shared button, too. But today, they’d like a different colour (“an orange one, please?”). They can’t get at its rule from outside. So Kai builds in a setting (“you may choose my colour”). The lions use it (“orange, then!”). From now on, the button looks for a wish first, and otherwise it’s blue (“is a colour set? take it”). The lions have what they wanted (“orange, as I like it ✓”). And nobody else has noticed anything (“mine’s still the same ✓”).",
    {
      body: [
        p(
          "You can’t just go behind the counter at the cloakroom and paint the jackets. But there’s a little box on the counter: “Your wishes, please!” You put in a note: “Orange.” The people at the cloakroom read it, and do it. That way, they always know what’s going on.",
        ),
      ],
      example: [
        p("You don’t open up the lamp to make it darker. It has a switch for that on the outside."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A CSS variable is a good setting:",
            "background: var(--button-color, blue). The page around it says --button-color: orange. It worked in both orders of the files (tried out).",
          ],
          [
            "Handing in a class is common, but tricky:",
            "<Button className={styles.mine} />. Both rules are equally exact. So ours only won when its file came last (tried out).",
          ],
          [
            "The order of the files follows the order of your imports",
            "(Next.js). A tool that sorts imports can change how your page looks (Next.js).",
          ],
          [
            "Layers solve that, too.",
            "Put shared parts in a lower layer (general). See CSS Architecture.",
          ],
          [
            "Only a few settings.",
            "Each one is a promise that you have to keep (general). See Component Libraries and CSS Variables.",
          ],
          [
            "Don’t reach inside.",
            "The scenario “Somebody copied the number” shows why (tried out).",
          ],
        ),
      ],
      example: [code("text", "A setting with a value of its own", exampleCode.fromOutside)],
    },
  ),

  // ----- Chapter 3: In a big project -----
  "in-the-browser": step(
    "What the browser gets",
    "All of this happens before anybody opens the website (“done before you visit”). In the end, there’s only normal CSS (“a file for each page”). The penguins’ page takes its own file and the shared one (“I only load what’s mine”). So does the lions’ page (“me, too ✓”). But there’s a rule in there that no page uses (“who needs banner_20?”). The build tool doesn’t dare to throw it away (“maybe someone does”). Kai looks in the penguins’ code (“nobody! out it goes”). Now it’s a little less (“one less to load ✓”).",
    {
      body: [
        p(
          "When you come to the theatre, everything has been ready for a long time. The numbers are on the hooks, and you don’t have to wait. But there’s an old scarf on hook 20. Whose is it? They leave it there. Maybe somebody will come back for it. You have to tell them: “Nobody. You can throw it away.”",
        ),
      ],
      example: [
        p(
          "You pack your bag the evening before. In the morning, you just pick it up. But if you don’t look, there’s still last week’s apple in it.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The CSS is a normal file.",
            "The browser doesn’t have to work anything out with JavaScript. That’s the big difference to some kinds of CSS-in-JS (general). See CSS-in-JS.",
          ],
          [
            "What’s left in the JavaScript is the list of names.",
            "Ours also had the name that nobody used (tried out).",
          ],
          [
            "Each page gets its own CSS.",
            "We built two pages. Each one loaded its own file and the shared one, and not the other page’s (tried out). Next.js does that as well (Next.js). See Code Splitting.",
          ],
          [
            "Rules that nobody uses stay.",
            "Both tools left .unused in (tried out). After all, styles[name] could still ask for it (general).",
          ],
          [
            "But they’re easy to find.",
            "Only the files that import a module can use its names. So you search there, and not in the whole project (general).",
          ],
          [
            "Look at the finished website.",
            "While you develop, the order of the CSS can be different from the finished version (Next.js).",
          ],
        ),
      ],
      example: [code("text", "Each page loads two files", exampleCode.inTheBrowser)],
    },
  ),

  "moving-in": step(
    "Moving in, file by file",
    "The lions’ page still uses an old file (“I’m the old file”). Its names aren’t in a module (“old names: no numbers”). Kai starts with one of them (“the title moves in here”). To be careful, the page keeps the old name as well. The new colour is there, but something isn’t right (“orange, but so wide?!”). The letters are as far apart as before, because the old rule still counts (“I’m wearing both names”). So the old name goes, and its rule, too (“then the old one goes”). Now everything comes from the new file (“now it’s all mine ✓”). And tomorrow, it’s the next one’s turn (“menu, you’re next”).",
    {
      body: [
        p(
          "You get a new jacket. But you put it on over the old one! Now it’s the new colour, but it’s far too thick. So you take off the old one first. Tomorrow, you do the same with your shoes. You don’t have to change everything on one day.",
        ),
      ],
      example: [
        p(
          "You move house one box at a time. And when you’ve unpacked a box in the new house, you don’t leave the same things in the old one.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Old and new can live side by side.",
            "Files without .module in their name stay global. So you can move over one part at a time (general).",
          ],
          [
            "Two names mean two rules.",
            "With both classes, the new colour won, but the old spacing between the letters stayed. With only the new one, it was gone (tried out).",
          ],
          [
            "A more exact old rule wins.",
            "main .title beat our new class as long as the old name was still on the page. Without it, the new one won (tried out).",
          ],
          [
            "Before you delete an old rule, search for its name",
            "everywhere, also in tests and in texts from a database (general). Then compare pictures from before and after. See Visual Regression Testing.",
          ],
          [
            "What stays global?",
            "Fonts, colours as variables, and simple rules for tags such as body (general).",
          ],
          [
            "Is it the right choice for you?",
            "It is if you like to write normal CSS, and want safe names. If you’d rather not think of names at all, see Tailwind CSS. If styles depend a lot on data, see CSS-in-JS (general).",
          ],
        ),
      ],
      example: [code("text", "Both names, and what’s left of the old one", exampleCode.movingIn)],
    },
  ),

  // ----- Scenario: a ticket for nothing -----
  "one-letter": step(
    "Two letters swapped",
    "Kai is in a hurry, and mixes up two letters (“titel, please!”). The build tool looks at its list. There’s no such name, but it doesn’t say much about it (“not here. oh well”). The page gets nothing (“my ticket’s empty”). And so the title has no colour (“no name, no colour ✗”).",
    {
      body: [
        p(
          "You say: “My jocket, please!” They look, and there’s no jocket. But they don’t ask what you mean. They just give you nothing. And now you’re standing outside, and it’s cold.",
        ),
      ],
      example: [
        p(
          "You type a wrong number into the lift. It doesn’t say “wrong floor”. It just opens the door somewhere, and you stand there.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A name that isn’t there is undefined.",
            "That’s how JavaScript objects work. Our build went through without a word (tried out).",
          ],
          [
            "In React, you see no class at all.",
            'In a text such as class="${styles.titel}", it says undefined in the HTML (tried out).',
          ],
          [
            "It happens when you rename, too.",
            "You change the name in the CSS, and forget one place in the code (general).",
          ],
          ["You only notice it by looking.", "The page works, but a bit of it is plain (general)."],
          ["Search the finished HTML for undefined.", "That’s a quick first check (general)."],
        ),
      ],
      example: [code("text", "Two letters swapped, and no complaint", exampleCode.oneLetter)],
    },
  ),

  "name-list": step(
    "A list of all names",
    "This time, the build tool writes down all its names (“here’s a list of names”). Now the code can be checked before anybody sees the page (“titel isn’t on the list!”). Kai sees it at once (“oh! it’s title”), and asks for the right one (“17, there you go”). The title has its colour back (“blue ✓”).",
    {
      body: [
        p(
          "Now there’s a big sign next to the cloakroom. It shows everything that’s hanging there: jacket, hat, umbrella. Before you say anything, you have a look. “Jocket” isn’t there. Oh, it’s called “jacket”!",
        ),
      ],
      example: [
        p(
          "In a restaurant, you read the menu first. Then you don’t order something they don’t have.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "TypeScript doesn’t help by itself.",
            "The types that come with Vite and Next.js allow every name. So styles.titel was fine (tried out).",
          ],
          [
            "With a list of the real names, it’s an error:",
            "Property 'titel' does not exist, and it even asks Did you mean 'title'? (tried out).",
          ],
          [
            "Tools can write that list for you,",
            "as a file next to the CSS, such as penguins.module.d.css.ts (general). It has to be made again after every change (general).",
          ],
          ["Some editors can do it live.", "Then you get suggestions while you type (general)."],
          [
            "Another way: one stricter setting.",
            "With noUncheckedIndexedAccess, every name counts as “maybe missing”. But then the right names were errors, too (tried out).",
          ],
        ),
      ],
      example: [code("text", "A check before the page is built", exampleCode.nameList)],
    },
  ),

  // ----- Scenario: somebody copied the number -----
  "copied-number": step(
    "Seventeen isn’t seventeen",
    "Mia wants a line under the penguins’ title, for a party. Mia looks at the page, sees the long name, and writes it down (“title_17 gets a line”). It works (“a line for the party ✓”)! The next day, Kai changes the colour (“I’d like green better”). The build tool gives out a new number (“it’s new? then it’s 23”). The title is green, but the line is gone (“where’s my line?”). Mia’s rule is still looking for the old number (“17? nobody there ✗”).",
    {
      body: [
        p(
          "You’ve seen that your friend’s jacket hangs on number 17. So you put some chocolate in the pocket of number 17. The next day, your friend’s jacket is on number 23. And now the chocolate is in somebody else’s pocket. Or in none at all!",
        ),
      ],
      example: [
        p(
          "“Grandpa’s car is in parking space 17.” That was yesterday. Today, somebody else’s car is there.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          ["The long name isn’t a promise.", "It belongs to the tool, and not to you (general)."],
          [
            "When it changes depends on the tool.",
            "With Vite’s default, a new line in the same rule was enough, and the copied rule stopped working. With Lightning CSS, it went on working, but only until the file moved (tried out).",
          ],
          [
            "So it can go well for a long time.",
            "Then somebody updates the tool or tidies up the folders, and it breaks (general).",
          ],
          [
            "Tests do it, too.",
            "A test that looks for .title_17 breaks although the page is fine (general).",
          ],
          ["Nobody tells you.", "A rule that fits nothing isn’t an error (general)."],
        ),
      ],
      example: [code("text", "A copied number gets old", exampleCode.copiedNumber)],
    },
  ),

  "stable-name": step(
    "A name that stays",
    "The penguins put something on their title that’s meant for others (“I’ll wear a sign: title”). Mia uses that from now on (“then I’ll go by the sign”). Then Kai changes the colour once more (“blue after all”). Again, there’s a new number (“new again? then it’s 31”). But this time, that doesn’t matter (“the line’s still there ✓”).",
    {
      body: [
        p(
          "Your friend puts a sign on their jacket. It says: “Tom”. Now you don’t look at the number any more. You look for “Tom”. The jacket can hang wherever it likes, and you’ll always find it.",
        ),
      ],
      example: [
        p(
          "A shop can move to another street. If you look for its name and not for the house number, you’ll still find it.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Give others something that’s meant to last.",
            'For example an attribute: data-part="title". CSS Modules left attributes alone (tried out).',
          ],
          [
            "Then a rule can use it:",
            '[data-part="title"]. It isn’t renamed, so it counts on every page that loads it (tried out).',
          ],
          ["For a single value, a CSS variable is enough.", "See step 6."],
          [
            "For tests, go by what people see,",
            "such as the role and the text of a button (general). See React Testing Library.",
          ],
          [
            "Write down what’s meant for others.",
            "Everything else may change at any time (general).",
          ],
          [
            "You can choose how the names look.",
            "Some teams keep the file’s name in them, which helps when you look for mistakes. Lightning CSS has a pattern for it (Lightning CSS). But that doesn’t make them a promise, either (general).",
          ],
        ),
      ],
      example: [code("text", "The sign stays the same", exampleCode.stableName)],
    },
  ),
};
