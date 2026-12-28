import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Design System Architecture module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/design-system-architecture.md (approved 2026-12-28).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: Everybody makes their own -----
  "four-buttons": step(
    "Four different buttons",
    "Mia has drawn a button for the zoo (“one blue button”). There’s no box yet, so everybody builds it from the picture. Kai’s looks a bit different (“square and green”), and the app’s team likes another colour (“purple, for us”). There’s a Feed button and a Map button on each, so that’s four, and none of them is Mia’s (“that’s not my button!”). Then a visitor says that the buttons are too small for fingers. Now somebody has to repair every single one (“4 buttons, 4 repairs”).",
    {
      body: [
        p(
          "You and your friends want to draw the same star on all your birthday cards. Everybody draws one. Yours has five points, Tom’s has six, and Lena’s looks like a potato! They’re all nice. But nobody can tell that they belong to the same party.",
        ),
      ],
      example: [
        p(
          "Everybody at home draws a sign for the bathroom door. Now there are four signs, and Grandma can’t find the bathroom.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Copies drift apart.",
            "Two teams read the same picture, and build two buttons. Nobody does that on purpose (general).",
          ],
          [
            "The colour is the small problem.",
            "A button also needs a state for the mouse, the keyboard, “switched off” and “please wait”. Each team forgets something else (general). See Accessibility.",
          ],
          [
            "Each repair has to be made many times.",
            "Four buttons in two apps need four repairs, four tests and two releases (worked out). And somebody has to find them all first.",
          ],
          [
            "Visitors notice.",
            "If the same thing looks different everywhere, they have to learn it again each time (general).",
          ],
          [
            "Count before you build.",
            "Collect all the buttons there are, and put them next to each other. That’s called an interface inventory, and it’s often the best argument for a design system (general).",
          ],
          [
            "One small app doesn’t need one.",
            "A folder with shared parts is enough. A design system pays off when several teams or apps need the same things (general).",
          ],
        ),
      ],
      example: [code("text", "Four buttons, four colours", exampleCode.fourButtons)],
    },
  ),

  "one-box": step(
    "One box for everybody",
    "From now on, the button is built once, and it’s built well (“one button for all”). It goes on the shelf as a parcel (“version 1.0.0”). Kai collects it for the website (“I’ll take it!”), and the app’s team does the same (“me, too!”). Now they all look like the one in the picture (“that’s my button ✓”). And if something has to be repaired, it’s only in one place (“4 buttons, 1 repair ✓”).",
    {
      body: [
        p(
          "Then Lena has an idea: a box of stamps! There’s a star in it, a heart and a line. Now you press the star on your card, plop! Tom presses it on his, plop! And all the stars look the same. If the star has a scratch, you only repair one stamp.",
        ),
      ],
      example: [
        p(
          "At the bakery, all the gingerbread hearts are the same size, because there’s one cutter for them.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A design system is more than a library.",
            "It’s the decisions (tokens), the parts (components), the explanations (samples and rules), and the people who look after it (general).",
          ],
          [
            "A component library is the part made of code.",
            "Without the rules, everybody uses it differently (general). See Component Libraries.",
          ],
          [
            "The team is a supplier now.",
            "The apps are its customers. It needs a roadmap, support and releases (general). See Design System Governance.",
          ],
          [
            "One repair, but not one release.",
            "The library is repaired once, but each app still has to collect the new version. Step 7 shows that (general).",
          ],
          [
            "The other side of it:",
            "a mistake is now in every app as well. So the parts in the box need better tests than the ones in an app (general). See Visual Regression Testing.",
          ],
          [
            "You don’t have to start from zero.",
            "There are libraries with the behaviour but no look, and you add your own. shadcn/ui, which this website uses, copies the parts into your own code instead (general). See Headless Components.",
          ],
        ),
      ],
      example: [code("text", "One repair, four places", exampleCode.oneBox)],
    },
  ),

  // ----- Chapter 2: What’s in the box -----
  "named-colours": step(
    "Colours with names",
    "Inside the box, the blue is written into every single part (“#2563eb in 3 places”). So it gets a pot of its own, with a name on it (“I’ll call it brand”). The text on it gets one, too (“text on it: on-brand”). From now on, no part knows a number any more (“button asks for brand ✓”). Mia uses the same names in the design tool (“same names here ✓”).",
    {
      body: [
        p(
          "For the stamps, you need ink. “The one that’s a bit like the sky, but darker!” Hm, which one’s that? So you stick names on the pots: “party colour”, “writing colour”. Now everybody dips the star into “party colour”. Nobody has to guess.",
        ),
      ],
      example: [
        p("On the tap, there’s a red dot for hot. Nobody has to know how many degrees that is."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A design token is a value with a name",
            "that people can read: color.brand instead of #2563eb (DTCG). It stands for a design decision. Sizes, fonts and shadows can be tokens, too (DTCG). See Design Tokens.",
          ],
          [
            "Name what it’s for, not what it looks like.",
            "color.brand can turn orange. color.blue can’t, or it’d be a lie (general).",
          ],
          [
            "Two layers are often enough:",
            "raw values (blue-600), and names with a purpose that point to them (brand). A token that points to another one is called an alias (DTCG). Parts only use the second kind (general).",
          ],
          [
            "Colours come in pairs.",
            "Whoever changes the background has to think of the text. So on-brand belongs to brand (general).",
          ],
          [
            "In the browser, they’re often CSS variables.",
            "Changing one value recoloured all 200 parts on a page, without touching a single one (tried out). See CSS Variables.",
          ],
          [
            "One source for all of them.",
            "The tokens are kept in a JSON file, and a translation tool turns them into code for each platform (DTCG). There’s a common format for that file. It comes from a community group, and it isn’t a W3C standard (DTCG).",
          ],
          [
            "It’s also how you get a dark theme:",
            "the same names, and other values (general). See Theming.",
          ],
        ),
      ],
      example: [code("text", "Names in CSS", exampleCode.namedColours)],
    },
  ),

  "small-parts": step(
    "Small parts make big parts",
    "The page of the zoo looks finished, as if somebody had painted it in one go (“looks like one page”). But the lens shows what’s behind it. There’s a card (“one card”), and in it, there’s a label (“with a label”) and something to press (“and two buttons”). They all come from the box (“they all live here”). When the step has ended, the learner can take the lens and look around.",
    {
      body: [
        p(
          "With the star and the line, you can make a shooting star. With three hearts, you can make a flower! You don’t need a new stamp for that. You just put small ones together. Take the magnifying glass, and look closely: which stamps are hiding in the big picture?",
        ),
      ],
      example: [
        p(
          "A burger is a bun, a slice of cheese and some salad. If the bakery makes new buns, every burger gets one.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "There are layers:",
            "tokens, then small parts (button, label), then big ones (card), then the page. Each layer only uses the ones below it (general).",
          ],
          [
            "The card doesn’t draw a button of its own.",
            "It uses the one from the library, twice. So a repair of the button repairs the card as well (general). That’s called composition.",
          ],
          [
            "Small parts know nothing about the zoo.",
            "A button knows “main” or “quiet”, but not “penguins”. Then it fits everywhere (general).",
          ],
          [
            "What belongs to the zoo stays in the app.",
            "The card with the feeding times uses the library’s card, and lives on the website (general).",
          ],
          [
            "A part keeps its distance.",
            "It doesn’t set its own outer margin. Whoever puts it somewhere decides about the space around it (general).",
          ],
          [
            "Some call the layers atoms, molecules and organisms",
            "(Atomic Design). The names don’t matter, but the direction does (general).",
          ],
        ),
      ],
      example: [code("text", "A card made of smaller parts", exampleCode.smallParts)],
    },
  ),

  "sample-book": step(
    "The sample book",
    "Kai needs a sign for the new animals, and nearly builds it (“is there a label yet?”). But there’s a book that shows everything in the box. Kai looks it up (“page 2: the label”). It also says what it’s for (“use it for what’s new”). And it’s never out of date, because there are no photos in it, only the real parts (“same parts as the apps ✓”). So nothing has to be built (“found it ✓”).",
    {
      body: [
        p(
          "There are so many stamps in the box now! Is there a moon? You’d have to take them all out. But there’s a little book on top. Every stamp has been pressed into it once, and next to it, there’s a note: “The star is for birthdays.” You find the moon on page two.",
        ),
      ],
      example: [
        p(
          "The ice cream shop has a picture of every sundae. You point at one, and you know what you’ll get.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "If nobody finds a part, it gets built again.",
            "So the documentation is a part of the system, and not an extra (general).",
          ],
          [
            "What belongs on a page:",
            "the live part, all its looks, when to use it, how it works, and the code to copy. GOV.UK’s page about the button also has the research behind it, and a list of changes (GOV.UK).",
          ],
          [
            "“When not to” is very useful as well.",
            "For example: a warning button is only for things that can’t easily be undone, such as deleting an account (GOV.UK).",
          ],
          [
            "It’s built from the same code.",
            "A picture gets old, but a live part can’t (general). Tools such as Storybook do that. See Storybook.",
          ],
          [
            "Each example can be a test as well.",
            "A computer opens it, takes a picture, and compares it with the last one (general). See Visual Regression Testing.",
          ],
          [
            "Let the build check it.",
            "If a part has no page, the build says so. Then the book is always complete (general).",
          ],
        ),
      ],
      example: [code("text", "Which part has no page?", exampleCode.sampleBook)],
    },
  ),

  // ----- Chapter 3: Out to the apps -----
  "into-an-app": step(
    "How it gets into an app",
    "The box gets packed, with a number on it (“packed up: 1.0.0”), and goes on the shelf. What’s in this parcel stays the same for ever (“1.0.0 never changes”). Kai says which ones would be fine (“^1.0.0, please”), and writes down which one it was (“noted down: 1.0.0 ✓”). The app’s team collects the same parcel, and only unpacks what it needs (“only button and label ✓”).",
    {
      body: [
        p(
          "Your friend in the next town wants the stamps, too. So you pack them into a parcel, and write a big 1 on it. If you make a new star later, it goes into a parcel with another number. Then everybody knows exactly what’s inside, without opening it!",
        ),
      ],
      example: [
        p("On the yoghurt, it says what’s in it. If they change it, they have to print a new lid."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The library is a package",
            "with a name and a version. Both together are meant to be unique (npm).",
          ],
          [
            "A version can only be used once.",
            "Even if it’s deleted, the same number can’t be published again (npm). So a repair is always a new version.",
          ],
          [
            "^1.0.0 means “1.0.0 or newer, but not 2.0.0”",
            "(semver). When 1.1.0 and 2.0.0 were out, npm update took 1.1.0 (tried out).",
          ],
          [
            "The lock file writes down the exact versions,",
            "so that everybody installs the same (npm). When 1.1.0 came out, npm ci still installed 1.0.0 (tried out).",
          ],
          [
            "The library doesn’t bring its own React.",
            "It says which one fits, as a peerDependency, and uses the app’s (npm). With a React of its own, it crashed as soon as a button used state (tried out). React’s documentation names that as a common mistake (React).",
          ],
          [
            "Only take what you use.",
            "With 3 of 40 parts, the page got 2.4 kB from the library, and with all 40, it was 45.2 (tried out). For that, the package has to allow it. See Tree Shaking.",
          ],
          [
            "In one repository, it works without a registry.",
            "Then every app always has the newest version, and the library’s team has to repair all the apps along with it (general). See Monorepos.",
          ],
        ),
      ],
      example: [code("text", "What ^1.0.0 lets in", exampleCode.intoAnApp)],
    },
  ),

  "one-change": step(
    "One change, every app",
    "Mia would like a new colour for the zoo (“orange, please!”). Only one pot has to be filled again (“brand is orange now”), and the whole box follows (“every part has it ✓”). It goes on the shelf as a new parcel (“new version: 1.1.0”). Kai collects it straight away (“updated ✓”). The app’s team is busy (“still on 1.0.0”). For a while, the zoo has two colours. Then the app’s ready as well (“updated, too ✓”).",
    {
      body: [
        p(
          "The party colour’s going to be orange! So you pour orange ink into the pot. From now on, all the stamps print in orange. But look at the fridge: the cards you made yesterday are still blue! They only turn orange when somebody stamps them again.",
        ),
      ],
      example: [
        p(
          "Your team gets new shirts. Everybody has to pick theirs up, so on Saturday, one or two still play in the old ones.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The value changes, and the parts don’t.",
            "color.brand gets another value, and no component is touched (general).",
          ],
          [
            "The text has to change along with it.",
            "White on the blue has a contrast of 5.2 to 1. White on the orange would only have 2.3 to 1, and dark text has 7.1 to 1 (worked out). It needs at least 4.5 to 1, for level AA of WCAG (GOV.UK).",
          ],
          [
            "It doesn’t arrive by itself.",
            "After the website’s update, its button was orange, and the app’s was still blue (tried out).",
          ],
          [
            "So plan for a mix.",
            "For a while, there are always two versions out there. Announce a big change, and agree on a day (general).",
          ],
          [
            "Let a robot ask.",
            "Tools such as Renovate or Dependabot open a pull request in each app when there’s a new version (general).",
          ],
          [
            "There’s a faster way:",
            "the apps load the tokens as a CSS file from one address. Then a new colour is everywhere at once. But a mistake is, too, and nobody has tested it with their app (general).",
          ],
          [
            "Which number?",
            "A new look can be 1.1.0, if nobody has to change their code. Others do it in a big version: GOV.UK’s buttons got the new brand colours in 6.0.0 (GOV.UK). Write down your rule (general). See Component Versioning.",
          ],
        ),
      ],
      example: [code("text", "New values, the same button", exampleCode.oneChange)],
    },
  ),

  "something-missing": step(
    "Something’s missing",
    "The website should show when the penguins are fed. Kai looks into the box (“no clock in the box!”). Waiting would take too long, so Kai builds one, with the names from the pots (“made with our tokens ✓”). Soon, somebody else asks for it (“we need one, too!”). So Kai’s clock is checked, and put into the box (“checked, and in ✓”). It gets a page in the book (“page 4: the clock”) and a place in the next parcel (“new version: 1.2.0”). Now the app has it as well (“got the clock ✓”).",
    {
      body: [
        p(
          "You’d like to stamp a clock, but there isn’t one in the box. So you make one yourself, and dip it into the party colour. It fits! Then Tom says, “Oh, I want that one, too!” So you put your clock into the box, for everybody. But first, you check that it doesn’t smudge.",
        ),
      ],
      example: [
        p(
          "Dad makes up a new soup. Everybody wants it again, so it goes into the family cookbook. The one with the bananas doesn’t.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A gap in the box mustn’t stop anybody.",
            "A team builds it in its own app first, with the tokens. Then it already fits (general).",
          ],
          [
            "Not everything belongs in the box.",
            "GOV.UK asks two questions: is it useful for many teams, and is it unique? If something like it is there already, the new one has to be better (GOV.UK).",
          ],
          [
            "“In” means more than copying it.",
            "It has to be tested with real people, including people with disabilities, and in different browsers. It has to use the parts that are there, and fit more than one app (GOV.UK). And somebody has to look after it (general).",
          ],
          [
            "Two ways to run it:",
            "one team builds everything, or all the teams contribute, and a small one checks. Many mix the two (general). See Design System Governance.",
          ],
          [
            "A new part is a small step:",
            "1.2.0, because nothing that’s there changes. Apps with ^1.0.0 can take it (semver).",
          ],
          [
            "Look at how it’s used.",
            "If many teams build their own version of a part, or change its looks from outside, something’s missing in the box (general).",
          ],
        ),
      ],
      example: [code("text", "What belongs in the box?", exampleCode.somethingMissing)],
    },
  ),

  // ----- Scenario: a button with 20 switches -----
  "one-more-switch": step(
    "One more switch",
    "Everybody loves the button, and everybody wants something extra (“with a fish, please”, “and one without text”). For each wish, the button gets another switch (“20 switches now”). Nobody knows any more which ones go together (“which ones work?”). And nobody can test them all (“1,048,576 buttons ✗”).",
    {
      body: [
        p(
          "Tom wants a star with a face. Lena wants one with a hat. So you build a stamp with little levers: face, hat, beard, glasses... Now it’s as big as a toaster! And when you pull “hat” and “crown” at the same time, it gets stuck.",
        ),
      ],
      example: [
        p(
          "A pocket knife with 80 tools. It can do everything, but it doesn’t fit into any pocket.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Each switch doubles the number of buttons.",
            "20 on-off switches make 2 to the power of 20, and that’s 1,048,576 (worked out).",
          ],
          [
            "Many of them make no sense:",
            "isMain and isDanger at the same time, for example. Which one wins (general)?",
          ],
          [
            "It starts harmlessly.",
            "Each wish on its own is small, and saying no is unpleasant (general).",
          ],
          [
            "It costs everybody something:",
            "all the apps load the code for all the wishes (general).",
          ],
          [
            "How to tell:",
            "switches such as showIconLeft, isInMapHeader or noMarginOnPhone. The button knows too much about where it is (general).",
          ],
        ),
      ],
      example: [code("text", "Each switch doubles it", exampleCode.oneMoreSwitch)],
    },
  ),

  "small-parts-instead": step(
    "Small parts instead",
    "The button gets smaller again. There’s only one choice left, with a name for each look (“3 looks, no more”). What’s inside is up to the one who uses it (“put in what you like ✓”). Kai puts in a picture and a word (“a fish and Feed ✓”), and the app’s team only a word (“just Map, quiet look ✓”). All of it fits on one page of the book (“3 looks on one page ✓”).",
    {
      body: [
        p(
          "You take all the levers off again. The star’s just a star! And if Tom wants a face, he takes the face stamp, and presses it on top. If Lena wants a hat, she takes the hat stamp. Small stamps, and a thousand pictures.",
        ),
      ],
      example: [p("A sandwich bar. There are three kinds of bread, and you choose what goes in.")],
    },
    {
      body: [
        leadInList(
          [
            "One choice instead of many switches.",
            'look="quiet" can only have one value. Three looks are three buttons, and not eight (worked out). GOV.UK’s button also has a few looks with names: default, secondary and warning. The default one is for the most important button, so there shouldn’t be several of them on a page (GOV.UK).',
          ],
          [
            "What’s inside comes from outside.",
            "In React, that’s called children. It’s like a hole that the app can fill with anything (React).",
          ],
          [
            "Bigger parts are offered in pieces,",
            "such as Card, Card.Title and Card.Actions (general). See Compound Components.",
          ],
          [
            "For special cases, one layer deeper:",
            "a team takes the parts below, and puts them together in its own app (general).",
          ],
          [
            "Say no, and offer a way.",
            "“That doesn’t go into the button, but here’s how you can build it” (general). See Composition vs Inheritance.",
          ],
        ),
      ],
      example: [code("text", "One choice, and anything inside", exampleCode.smallPartsInstead)],
    },
  ),

  // ----- Scenario: two boxes at once -----
  "two-versions": step(
    "Two versions on one page",
    "There’s a big new version with other corners (“new version: 2.0.0”). Kai takes it for the website (“2.0.0 for the page”). But the zoo map on the page comes from another team, and it still needs the old one (“the map still needs 1.x”). So now, both are on the same page. It’s twice as heavy, and the buttons don’t match (“two boxes, two looks ✗”). The app hasn’t changed anything (“I’m staying on 1.0.0”).",
    {
      body: [
        p(
          "Now there’s a new box, with pointed stars. You take that one. But Tom brings his round stars from the old box, and you both stamp the same poster. One star’s pointed, and one’s round. And you had to carry two boxes!",
        ),
      ],
      example: [
        p(
          "Two people lay the table, each with their own plates. There’s hardly any room for the food.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "How does that happen?",
            "The page wants ^2.0.0, and the map wants ^1.0.0. No version fits both, so npm installed two copies (tried out).",
          ],
          ["It’s heavier:", "90.6 kB from the library instead of 47.1 (tried out)."],
          [
            "The styles get in each other’s way.",
            "Both versions had a class called zoo-button, and the one that was loaded last won. So the new button got the old round corners (tried out).",
          ],
          [
            "Two copies of React can be worse.",
            "If the part uses another copy than the react-dom that draws it, hooks don’t work (React), and the button didn’t show up at all (tried out). If each has its own react-dom, it works (React), but the page is heavier.",
          ],
          [
            "It often happens in micro-frontends,",
            "because each team brings its own parts (general). See Shared Dependencies.",
          ],
        ),
      ],
      example: [code("text", "The last one wins", exampleCode.twoVersions)],
    },
  ),

  "back-to-one": step(
    "Back to one box",
    "The library’s team makes it easy to move. The old version still works, but it says that it’s going away (“1.x: please move on”). And there’s a guide (“here’s how to change ✓”). The map’s team follows it, and brings a new map (“new map, wants 2.x ✓”). Now one box is enough again (“one box again ✓”). The app has a bit more time (“our turn next week”).",
    {
      body: [
        p(
          "You don’t throw the old box away, or Tom would cry. You put a note on it: “Only until the holidays!” And you show Tom how the new stars work. Then he puts his old ones away all by himself.",
        ),
      ],
      example: [
        p(
          "The old bridge stays open until the new one’s finished. Then there’s a sign, and after that, it’s taken down.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "First warn, then remove.",
            "npm deprecate shows a message to everybody who installs the old version (npm). It still works.",
          ],
          [
            "Say what to do instead,",
            "in the warning itself, and offer a script that changes the code (a codemod) (general).",
          ],
          [
            "Tokens can say it, too:",
            "$deprecated marks one that’s going away, with a hint about what to use instead (DTCG).",
          ],
          ["Find the copies:", "npm ls zoo-ui shows who brought which version (tried out)."],
          [
            "Parts for other teams should say it as a peerDependency.",
            "Then npm doesn’t install a second copy, but stops with ERESOLVE (tried out). You see the problem before your visitors do.",
          ],
          [
            "After the map’s update,",
            "there was one copy, and all the corners were the same (tried out).",
          ],
          [
            "Make big versions rare.",
            "Collect the changes that break something, and give everybody time (general). See Backward Compatibility.",
          ],
        ),
      ],
      example: [code("text", "How many boxes?", exampleCode.backToOne)],
    },
  ),
};
