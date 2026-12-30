import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Design Tokens module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/design-tokens.md (approved 2026-12-30).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Names that point -----
  "two-blues": step(
    "Two blues that look the same",
    "On the penguins’ page, the button is blue, and the water is, too (“both are #2563eb”). Mia would like the header and the button in orange (“orange buttons, please!”). So Kai lets the editor swap the number everywhere (“replace all!”). The button’s orange now. But so is the water (“orange water?!”). The number never said what it was for (“which blue was which?”).",
    {
      body: [
        p(
          "You’ve painted a ball and a pond, both with the same blue ink. Then you say to your friend: “Please make the blue orange!” And your friend does. Now the ball’s orange, hooray! But the pond is, too. How should your friend know that you only meant the ball?",
        ),
      ],
      example: [
        p(
          "Two keys look just the same. You only know which one’s for the bike when there’s a tag on it.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Same value, different meaning.",
            "The button and the water just happen to have the same blue. A number can’t tell you why it’s there (general).",
          ],
          [
            "“Replace all” took too much.",
            "The header and the button turned orange, and so did the water (tried out).",
          ],
          [
            "And it took too little.",
            "The same blue was also there as #2563EB and as rgb(37 99 235). A search for the exact text missed both (tried out). One colour can be written in many ways (Style Dictionary).",
          ],
          [
            "A design token gives the value a name.",
            "A name and a value are the least it needs (DTCG). Design System Architecture shows how a colour gets its first name. This lesson is about what comes after that.",
          ],
          [
            "When is it worth it?",
            "For one page and one person, maybe never. It starts to pay when the same decision shows up in many places, or on a second platform (general).",
          ],
        ),
      ],
      example: [code("text", "“Replace all” hits both", exampleCode.twoBlues)],
    },
  ),

  "follow-the-trail": step(
    "Follow the trail",
    "The same page, seen through the lens. There isn’t a single number left in it (“names, no numbers!”). The button asks for brand, and the list knows where that is (“brand? take blue-600”). The real value is in the pot (“#2563eb, here you are”). The water has a name of its own, and only happens to use the same pot (“water: also blue-600”). Now Mia wants orange again. This time, Kai turns one arrow (“brand → orange-400”), and the penguin still swims in blue (“the water stays blue ✓”).",
    {
      body: [
        p(
          "The ink pots are on the shelf, and each one has a number. On the wall, there’s a list: “Ball: pot 7. Pond: pot 7.” You’d like an orange ball? Then you cross out one line, and write: “Ball: pot 9”. The pond still says pot 7. And nobody had to touch the pots!",
        ),
      ],
      example: [
        p(
          "In the phone, it says “Grandma”. If she gets a new number, you change it once. And you still press “Grandma”.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Two layers:",
            "raw values such as blue-600, and names with a purpose such as brand. They’re often called primitive and semantic tokens (general). In GitHub’s design system, they’re “base” and “functional” (Primer).",
          ],
          [
            "A token that points to another one is an alias.",
            "In the file, it’s written in curly brackets, with the whole path: {color.blue-600} (DTCG). Style Dictionary does it the same way (Style Dictionary).",
          ],
          [
            "A trail can have many stops.",
            "A tool has to follow it until it finds a real value (DTCG). On this website, --color-primary leads to --primary, then to --key, and only then to a colour (this app).",
          ],
          [
            "The layer decides how far a change goes.",
            "With another colour in blue-600, the water changed as well. With another arrow at brand, the header and all 100 buttons changed, and the water didn’t (tried out).",
          ],
          [
            "Pages and parts use the second layer,",
            "and not the pots. Otherwise, the reason is lost again (general). A linter can watch over that (general).",
          ],
          [
            "Don’t put another colour into an old pot.",
            "blue-600 that’s orange would be a lie. Add a new raw value, and turn the arrow (general).",
          ],
        ),
      ],
      example: [code("text", "From the name to the value", exampleCode.followTheTrail)],
    },
  ),

  "a-note": step(
    "A note for each part",
    "The button has a little note of its own, and the note says where to ask (“button-bg asks brand”). So far, nothing looks different (“brand is blue”). But now Mia wants the button to stand out, and nothing else. So only the note gets a new arrow (“I’ll ask for extra now”). The header stays as it was (“just the button ✓”). Under the lens, you can see the name of the note. The header has no note, and doesn’t need one (“no note? then ask me”).",
    {
      body: [
        p(
          "The star in your picture gets a little note: “I take the ball’s colour.” Today, only the star should look different. So you write a new note for it: “I take the extra colour.” The list on the wall stays as it is, and so does the ball. But you don’t put a note on everything! Only where something’s different.",
        ),
      ],
      example: [
        p(
          "At the party, everybody gets a cheese sandwich. Only Nila’s plate has a note: “No cheese, please.”",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The third layer belongs to one part.",
            "button-bg is the background of the button. In GitHub’s design system, such names should only be used in the CSS of components (Primer).",
          ],
          [
            "It’s a place where you can change one part,",
            "and nothing else. With another arrow at button-bg, all 100 buttons changed, and the header didn’t (tried out).",
          ],
          [
            "Often, two layers are enough.",
            "The third one helps when a part looks different in one brand or theme, or when others should be able to restyle it (general). See Theming.",
          ],
          [
            "Every name costs something.",
            "Somebody has to find it, explain it and look after it (general). The scenario “A note for everything” shows what happens then.",
          ],
          [
            "This website has a few.",
            "--sidebar and --background both point to --hull. So the navigation could get another colour, and the page wouldn’t notice (this app).",
          ],
          [
            "Colours come in pairs.",
            "If the button turns orange, its text has to change as well: white on this orange has a contrast of 2.3, and dark text has 7.1 (worked out). For normal text, 4.5 is the usual minimum (general). See WCAG.",
          ],
        ),
      ],
      example: [code("text", "First the note, then the list", exampleCode.aNote)],
    },
  ),

  // ----- Chapter 2: Good names, and more than colours -----
  "good-name": step(
    "What’s a good name?",
    "Some time later, the list looks like this. The name that says blue leads to orange (“blue is orange now?!”). And nobody remembers what another one is for (“kai-new? what for?”). So Kai gives them names that say what they’re for (“brand, extra, water ✓”). A name for a part can say even more (“which part, what, when”). A mouse comes along, and there’s a name for that, too (“button-bg-hover”). So the button gets darker (“darker under the mouse ✓”).",
    {
      body: [
        p(
          "On your toy box, it says “red things”. Then you paint your red car green. Now the box tells a lie! If it says “cars”, that’s always right. It doesn’t matter which colour they are.",
        ),
      ],
      example: [
        p(
          "At the kindergarten, the hook says “Nila”, and not “blue jacket”. Tomorrow, it may be a yellow one.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Say what it’s for, not what it looks like.",
            "brand can turn orange, blue can’t. That’s for the second and third layer. In the first one, it’s the other way round: blue-600 has to say what’s in the pot (general).",
          ],
          [
            "Always the same order.",
            "A name at GitHub is button-primary-bgColor-hover: the part, which kind of it, the property, and the state (Primer). Only the property is a must (Primer).",
          ],
          [
            "Then you can guess a name.",
            "You don’t have to remember whether it was button_color_error or error_button_color (Style Dictionary).",
          ],
          [
            "Brand and brand are two tokens",
            "(DTCG), and in CSS, they’re two variables (MDN). A tool may turn both into the same name for another language. Then one of them is lost (DTCG).",
          ],
          [
            "Three characters are taken.",
            "A name can’t have a full stop or a curly bracket in it, and can’t start with $. The file needs them for itself (DTCG).",
          ],
          [
            "Let a tool check the names.",
            "With a typed list of names, TypeScript marked brnad as a mistake, and showed the right ones (tried out).",
          ],
        ),
      ],
      example: [code("text", "The same order, every time", exampleCode.goodName)],
    },
  ),

  "more-than-colours": step(
    "Spacing, corners and letters",
    "The colours are fine now, but nothing else on this page fits together (“13 here, 17 there”). So the pots move aside for a few fixed sizes (“8, 16, 24: that’s all”). They get names with a purpose, too (“gap is space-4”). And one name can stand for several things that belong together (“title: font and size”). The page uses the names, and everything lines up (“now it all fits ✓”).",
    {
      body: [
        p(
          "You’re building a tower. If every block has a different size, it wobbles. So you only take three kinds: small, middle and big. Now all of them fit together, no matter who’s building!",
        ),
      ],
      example: [p("Shoes come in size 28, 29 or 30. Nobody makes them in 28 and a bit.")],
    },
    {
      body: [
        leadInList(
          [
            "Colours are only one kind.",
            "The format also knows sizes, fonts, font weights, times, shadows, borders and a few more (DTCG).",
          ],
          [
            "A scale instead of any number.",
            "Here, space-2, space-4 and space-6 are 8, 16 and 24 pixels, so one step is 4 pixels (worked out). Nobody has to choose between 13 and 14 any more (general).",
          ],
          [
            "Some values belong together.",
            "A text style has a font, a size, a weight, letter spacing and line height. A token like that is called “composite”, and each piece can point to another token (DTCG).",
          ],
          [
            "px or rem?",
            "A size needs one of these two units, even if it’s 0 (DTCG). With a bigger base size, 20 instead of 16, 1rem grew to 20 pixels, and 16px didn’t (tried out). So rem is the better one for text, because some people need it bigger (general). See Accessibility.",
          ],
          [
            "Times are decisions, too.",
            "If all animations use the same few names, it’s easier to calm them down for people who don’t like movement (general).",
          ],
          [
            "Not everything needs a token.",
            "A number that’s only used once can stay a number (general).",
          ],
        ),
      ],
      example: [code("text", "A scale with steps of 4 pixels", exampleCode.moreThanColours)],
    },
  ),

  // ----- Chapter 3: From the file to the screens -----
  "in-the-file": step(
    "What’s in the file",
    "All three lists are in one file. This is what it says about a pot (“what it is, its value”). A name that points somewhere has curly brackets (“{ } means: look there”). There’s room for a sentence as well (“my job: main colour”). And the note for the button works in the same way (“same with me ✓”). Then Kai types the wrong thing into a pot (“is big a colour?”). The tool looks at the file, and stops (“big isn’t a colour ✗”). Kai puts the number back, and it goes on (“now it fits ✓”).",
    {
      body: [
        p(
          "On each pot, there’s a label: “This is ink. It’s blue. We use it for the ball.” Then somebody puts a potato on the shelf. You look at the label, “this is ink”, and you know at once: no, it isn’t!",
        ),
      ],
      example: [
        p(
          "On the jam jar, it says what’s in it, and when it was made. Without a label, you’d have to try it.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "It’s a JSON file,",
            "and its name should end in .tokens or .tokens.json. Everything that starts with $ belongs to the format, and all the rest are your own names (DTCG).",
          ],
          [
            "Every token needs a type.",
            "It’s written at the token, or at the group around it, or it comes from the token it points to. Tools must not guess it (DTCG).",
          ],
          [
            "A colour is more than six characters.",
            "It has a colour space, and a number for each part of the colour. hex is an extra, for tools that need it (DTCG). The board only shows the short form.",
          ],
          [
            "$description says what a token is for.",
            "An editor may show that while you’re typing (DTCG).",
          ],
          [
            "A wrong value stops here, and not at the visitor.",
            "With “big” as a colour, our translator reported the token, and also the one that pointed to it (tried out).",
          ],
          [
            "How far along is it?",
            "Version 2025.10 counts as stable, but it isn’t a W3C standard (DTCG). Style Dictionary can read the format from version 4 on. Its page still shows colours in the short form, #ffffff (Style Dictionary). So check what your tools can do.",
          ],
        ),
      ],
      example: [code("text", "A colour, as the format wants it", exampleCode.inTheFile)],
    },
  ),

  "two-languages": step(
    "One file, two languages",
    "The website and the app don’t speak the same language. So the file goes into a tool (“one file in”). It follows every arrow to its end (“brand, blue-600, done”). For the website, it writes CSS (“16px, thank you ✓”). The app needs other units (“16dp for me ✓”). Now Kai turns the arrow at brand (“brand is orange now”). The tool runs again (“once more, please”). The website is orange right away (“orange ✓”). The app follows with its next update (“me too, next update ✓”).",
    {
      body: [
        p(
          "You’ve written down how to mix your blue. Your cousin would like to know, but speaks another language. So somebody translates it. You only write it once! And if you change it, it gets translated again. Then you both have the same new ink.",
        ),
      ],
      example: [
        p(
          "The same picture book, in two languages. The story’s the same, and only the words are different.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A translation tool turns the file into code for each platform.",
            "Style Dictionary and Terrazzo are two of them (DTCG). For the web, that’s mostly CSS variables (general). See CSS Variables.",
          ],
          [
            "Units get translated, too.",
            "Our small translator made 16dp out of 16px, and 16sp out of 1rem, for Android (tried out). The format suggests the same, and pt for iOS (DTCG).",
          ],
          [
            "One arrow, two platforms.",
            "After a change at brand, the same two lines were different in both results: brand, and button-bg, which points to it (tried out).",
          ],
          [
            "The arrows can get lost.",
            "Our translator only wrote finished values, so the app didn’t know any more that button-bg came from brand (tried out). For CSS, some tools can keep the arrows (general).",
          ],
          [
            "Let the build do it.",
            "Nobody edits the results by hand, because the next run overwrites them (general). See CI/CD.",
          ],
          [
            "A website is quicker than an app.",
            "People have to install an update first. So for a while, both colours are out there (general).",
          ],
        ),
      ],
      example: [code("text", "One size, two languages", exampleCode.twoLanguages)],
    },
  ),

  "a-promise": step(
    "A name is a promise",
    "Extra what? That’s not a good name. So Kai calls it action (“extra is action now”). But the button’s note still asks for the old one (“extra? nobody’s there”). So the button has no colour at all (“where’s my colour? ✗”). Kai brings the old name back, and lets it point to the new one (“extra → action”). That’s better (“I’m back ✓”). The old name gets a sign that says when it goes (“extra leaves in 3.0”). Until then, everybody can switch when it suits them (“I ask for action now ✓”).",
    {
      body: [
        p(
          "Your crocodile’s called Croco. This morning, you gave it a new name: Zilly. Your friend calls “Croco!”, and nobody comes. So for a while, it listens to both names. And you tell everybody: “When summer comes, please only say Zilly.”",
        ),
      ],
      example: [
        p(
          "A street gets a new name. For a year, both signs are up, and the old one’s crossed out.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A new value is easy, and a new name isn’t.",
            "Everybody who uses the name has to change something. So taking a name away is a breaking change (general). See Component Versioning.",
          ],
          [
            "The browser doesn’t tell you.",
            "With the name gone, the background was transparent, and the console stayed empty (tried out). The browser takes the property’s initial or inherited value instead (MDN).",
          ],
          [
            "A second choice only helps a bit.",
            "With var(--extra, #2563eb), the button was blue (tried out). But then there’s a number in the code again (general).",
          ],
          [
            "Keep the old name as an alias.",
            "Then everything looked right again (tried out). With $deprecated, the file says that it’s going away, and what to use instead. A tool can pass that on to the editor (DTCG).",
          ],
          [
            "Look before you take it away.",
            "Search for everybody who still uses the old name. In a library, wait for the next big version (general). See Backward Compatibility.",
          ],
          [
            "Check it in the build.",
            "Our translator reported the missing name, and also who had asked for it (tried out).",
          ],
        ),
      ],
      example: [code("text", "Which names are going away?", exampleCode.aPromise)],
    },
  ),

  // ----- Scenario: a note for everything -----
  "thirty-notes": step(
    "Thirty notes for one button",
    "Notes are great, so everything gets one (“one for everything!”). The button alone has 30 of them (“30 for one button”). Then Kai builds a new page, and looks for the right one (“which one do I take?”). After ten minutes, Kai gives up, and types the number (“#2563eb, and done ✗”).",
    {
      body: [
        p(
          "You put a note on everything: on the ball, on the star, and on each tip of the star. Now there are so many notes that you can’t see your picture any more! And the one you’re looking for? You can’t find it.",
        ),
      ],
      example: [
        p("A remote control with 80 buttons. You only need three, and you never find them."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Names multiply.",
            "Three looks, five states and two colours (background and text) make 30 names for one button. With 40 parts like that, it’s 1,200 (worked out).",
          ],
          [
            "Most of them say nothing new.",
            "If a note only repeats the list, and nobody ever changes it, it’s just one more stop on the way (general).",
          ],
          [
            "People stop looking.",
            "If it takes longer to find the name than to type the number, the number wins (general).",
          ],
          [
            "They’re hard to get rid of.",
            "Somebody may be using each one of them. Step 8 is about that.",
          ],
          [
            "How to tell:",
            "nobody can say what a name is for, and most of them are used once, or never (general).",
          ],
        ),
      ],
      example: [code("text", "How many names does one button get?", exampleCode.thirtyNotes)],
    },
  ),

  "only-where-different": step(
    "Only where it’s different",
    "Kai goes through the notes, one by one (“who needs this one?”). If a note only says the same as the list, it goes (“same as the list? out!”). Those parts ask the list themselves (“just ask me”). There’s one note left, and that one’s really different (“1 note left ✓”). And Kai finds the right name at once (“found it ✓”).",
    {
      body: [
        p(
          "You take off all the notes that say the same as the list on the wall. Only the star keeps its note, because the star’s different. Now you can see your picture again!",
        ),
      ],
      example: [
        p(
          "In the kitchen, only the salt and the sugar need a label. Everybody can see that an apple is an apple.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Start with two layers.",
            "A note comes when a part really has to be different, and not before (general).",
          ],
          [
            "Good reasons for one:",
            "a part looks different in one theme, or another team has to restyle it from outside (general).",
          ],
          [
            "One name for a whole family.",
            "GitHub uses control for buttons, input fields and similar things, so it doesn’t need a set for each (Primer).",
          ],
          [
            "Count before you delete.",
            "In your own code, a search shows who uses a name. If others use your library, warn them first (general).",
          ],
          [
            "Write down the rule,",
            "so that the shelf doesn’t fill up again (general). See Design System Governance.",
          ],
        ),
      ],
      example: [code("text", "Which notes say something new?", exampleCode.onlyWhereDifferent)],
    },
  ),

  // ----- Scenario: going round in circles -----
  "round-and-round": step(
    "Round and round",
    "Kai’s in a hurry, and turns two arrows (“just two arrows”). Now brand points to extra, and extra points to brand (“brand? extra? brand?”). The page asks, and never gets an answer (“no colour at all ✗”). And nobody has told Kai (“and no message”).",
    {
      body: [
        p(
          "You’d like to know where the ball is. On Mia’s door, there’s a note: “Ask Kai!” On Kai’s door, there’s a note: “Ask Mia!” You run back and forth, and nobody ever tells you.",
        ),
      ],
      example: [p("“Where’s the remote control?” “Ask Dad!” “Ask Mum!”")],
    },
    {
      body: [
        leadInList(
          [
            "Each arrow looks fine on its own.",
            "Only together do they make a circle. With more names in between, it’s hard to see (general).",
          ],
          [
            "The browser gives up quietly.",
            "The background was transparent, and the console stayed empty (tried out). It was just the same as with a missing name.",
          ],
          [
            "It hits others, too.",
            "button-bg wasn’t part of the circle. It only pointed to brand, and had no value either (tried out).",
          ],
          [
            "The format doesn’t allow circles.",
            "Nobody can say what the value of such a token is (DTCG).",
          ],
          [
            "It happens",
            "when the arrows are in different files, or when two people work on them at the same time (general).",
          ],
        ),
      ],
      example: [code("text", "Two hops, and back again", exampleCode.roundAndRound)],
    },
  ),

  "check-at-the-door": step(
    "A check at the door",
    "This time, the file has to go through the tool first (“I follow every arrow”). The tool remembers where it’s been, and stops when it gets to the same place again (“brand? I was here! ✗”). The broken file doesn’t get out, and so the website still has its colours (“I keep the old one ✓”). Kai turns one arrow back (“brand → blue-600 ✓”). Now every trail has an end (“every arrow ends ✓”).",
    {
      body: [
        p(
          "You take a piece of chalk, and make a cross on every door where you’ve asked. Is there a cross already? Then you stop: “I’m running in circles!” And you tell Mia and Kai.",
        ),
      ],
      example: [
        p(
          "In the forest, you put down little stones. If you come to a stone of your own, you’ve been here before.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Remember where you’ve been.",
            "If a name is already on that list, it’s a circle. Tools have to find it and report it (DTCG).",
          ],
          [
            "Show the whole way.",
            "Our translator wrote brand > extra > brand (tried out). Then you know which arrows to look at.",
          ],
          [
            "Stop before anything goes out.",
            "The website keeps the last good file (general). See CI/CD.",
          ],
          [
            "Check more while you’re there:",
            "missing names, wrong types, and the contrast of colours that belong together (general).",
          ],
          [
            "It’s an old problem.",
            "Files that import each other can go round in circles, too (general). See Module Resolution.",
          ],
        ),
      ],
      example: [code("text", "Remember where you’ve been", exampleCode.checkAtTheDoor)],
    },
  ),
};
