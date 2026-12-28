import { code, leadInList, p, step } from "../../text-blocks";
import type { StepCopy } from "../../types";
import { exampleCode } from "./shared";

/**
 * Component Libraries module, English step text. SERVER ONLY.
 * Beginner: explained as if to a five-year-old, with an everyday example.
 * Advanced: the technical detail, with a worked example.
 * Source: docs/modules/component-libraries.md (approved 2026-12-28).
 */
export const enSteps: Readonly<Record<string, StepCopy>> = {
  // ----- Chapter 1: More than it looks -----
  "so-easy": step(
    "It looks so easy",
    "Kai needs a picker for the animals, and builds one from a few boxes (“done in 10 minutes!”). A visitor with a mouse clicks on it, and it opens (“works for me ✓”). The next one only uses keys, and presses Tab. The picker gets left out (“it skips me!”). The third one listens to the page. There’s some text, but nothing says that you can choose something (“is that a button?”). So Kai isn’t finished yet (“not so easy”).",
    {
      body: [
        p(
          "You need a crocodile for your puppet show. Easy! You draw one on paper, and stick it on a stick. It looks great! But then it should open its mouth, and it can’t. And your brother, who sits at the side, only sees a stick.",
        ),
      ],
      example: [p("A toy phone looks just like a phone. But you can’t call Grandma with it.")],
    },
    {
      body: [
        leadInList(
          [
            "It only looked like a picker.",
            "It was made of div elements that react to a click. The Tab key went straight past it, and Enter, Space and the arrow keys did nothing (tried out).",
          ],
          [
            "For a screen reader, it was just text.",
            "The browser reported the words “Choose an animal”, without a role, and without “opened” or “closed” (tried out).",
          ],
          [
            "It didn’t close properly either.",
            "Once it was open, neither Escape nor a click next to it closed it (tried out).",
          ],
          [
            "The browser has one already.",
            "<select> could be reached with Tab, had a role and a name, and jumped to “Penguin” when “p” was pressed (tried out). If its look is good enough, take it.",
          ],
          [
            "Why doesn’t everybody?",
            "It has always been hard to style. Newer browsers can do much more, but the older ones can’t. If you need full control over the look, MDN suggests a library (MDN).",
          ],
          [
            "That’s what libraries are for.",
            "Somebody has solved the hard part once, and tested it (general).",
          ],
        ),
      ],
      example: [code("text", "Who can use it?", exampleCode.soEasy)],
    },
  ),

  "whats-inside": step(
    "What’s inside one part",
    "This is a picker that works, and you’d think it’s one piece (“looks like one thing”). The lens shows what’s in it (“three things in it!”). There’s the look (“colours and corners”). There’s what it does (“opens, picks, closes”). And there’s what it tells somebody who can’t see it (“says what it is”). When the step has ended, you can take the lens and look around.",
    {
      body: [
        p(
          "A real puppet has three things. It has clothes, and that’s what you see. It has a body, so it can wave and open its mouth. And it has a voice. Even with your eyes shut, you know: that’s the crocodile!",
        ),
      ],
      example: [
        p(
          "A light switch has a white cover, something inside that goes click, and a word next to it: “Kitchen”.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The look:",
            "colours, corners, spacing and font. It’s mostly CSS, and it should take its values from your tokens (general). See Design Tokens.",
          ],
          [
            "The behaviour:",
            "is it open? Which animal is marked, and which one is picked? Where does the keyboard go next? That’s state, and code that reacts to events (general).",
          ],
          [
            "The words:",
            'a role (“this is a picker”), a name (“Animal”) and a state (“closed”). Base UI’s picker had role="combobox", aria-expanded="false" and a link to its label (tried out). See ARIA.',
          ],
          [
            "They change for different reasons.",
            "A new brand colour changes the look. A new browser may change the behaviour. If they’re kept apart, one can change without the other (general).",
          ],
          [
            "All three belong to the part.",
            "If the app has to add the keys or the name itself, somebody forgets it (general).",
          ],
          [
            "The behaviour is the biggest piece.",
            "Base UI’s picker without any look added 39.9 kB to the page (compressed), and the home-made one 0.1 (tried out).",
          ],
        ),
      ],
      example: [code("text", "Three things in one part", exampleCode.whatsInside)],
    },
  ),

  everybody: step(
    "Everybody can use it",
    "The same picker, and three visitors. The first one uses the mouse (“click!”), and it opens (“open ✓”). The second one uses keys (“arrow keys, please”), and the mark moves on, animal by animal (“next one, next one ✓”). The third one listens. Each time the mark moves, there are new words (“Penguin, 3 of 3”), and so everybody knows where they are (“now I know, too ✓”). Then somebody presses Enter (“Enter!”). The penguin’s picked, and the list is closed again (“picked and closed ✓”).",
    {
      body: [
        p(
          "At your show, some children sit in front and watch. Some want to hold the puppet and make it wave. And Nila, with both eyes shut, only listens. A good puppet is fun for all of them!",
        ),
      ],
      example: [
        p(
          "In the lift, you can see the numbers, you can feel them with your finger, and a voice says “second floor”.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "There’s a list of what’s expected.",
            "The W3C describes the keys and the roles for a picker like this one (APG). But its example isn’t meant to be copied into a real app, and it warns: no ARIA is better than bad ARIA (APG).",
          ],
          [
            "Open it:",
            "Enter opened Base UI’s picker, and the mark was on the first animal. So did the arrow down (tried out). In the W3C’s example, that only opens the list (APG). Such details differ.",
          ],
          [
            "Move on:",
            "the arrows go to the next one, Home and End to the first and the last. Pressing “p” jumped to “Penguin” (tried out).",
          ],
          [
            "Leave it:",
            "Escape closed it, and the keyboard was back on the picker, not at the top of the page (tried out). The old choice stays (APG).",
          ],
          [
            "Say it:",
            "for each animal, a screen reader gets a role, a name and a state. How it reads them out is up to the screen reader. “Penguin, 3 of 3” is one way (general).",
          ],
          [
            "What’s left for you:",
            "a name for the picker, good contrast, and a line around the part that has the focus (Base UI). A library can’t know them. See Accessibility.",
          ],
        ),
      ],
      example: [code("text", "The next animal, and the last one", exampleCode.everybody)],
    },
  ),

  // ----- Chapter 2: Where do parts come from? -----
  "three-kinds": step(
    "With clothes, without, or a pattern",
    "Kai doesn’t have to build it alone. On the shelf, there are three kinds. The first one’s ready (“with clothes on”). It’s quick, but it has the look of its maker (“looks like everybody’s”). The second one can do everything, but has no look at all (“without clothes”), and that’s Kai’s job (“you make the look”). The third one isn’t a finished part. It’s code to copy (“a pattern to copy”). You can change all of it, and you look after all of it (“it’s your code now”).",
    {
      body: [
        p(
          "In the puppet shop, there are three kinds. One has its clothes sewn on. You can play right away, but all the other children have the same one. One has no clothes. It can wave already, and you make the jacket. And there’s a bag with a pattern. You sew everything yourself. And if an arm comes off, you sew that, too!",
        ),
      ],
      example: [
        p(
          "You can buy a birdhouse in bright colours, one made of plain wood, or a plan for building it.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "With a look:",
            "for example MUI’s Material UI, or Ant Design. Good for tools inside a company, where speed counts more than a look of your own (general).",
          ],
          [
            "Without a look (“headless”):",
            "for example Base UI or Radix. Base UI brings behaviour and words, and no CSS (Base UI). See Headless Components.",
          ],
          [
            "A pattern to copy:",
            "shadcn/ui says: “This is not a component library. It is how you build your component library.” A tool copies the code into your project, and you change it there (shadcn/ui).",
          ],
          [
            "You can mix them.",
            "This website copied 13 parts that way, and 12 of them get their behaviour from Base UI (this app).",
          ],
          [
            "What does it cost later?",
            "With a look, you fight it when the design changes. With a pattern, repairs don’t come by themselves. You have to collect them (general).",
          ],
          [
            "What to look at before you choose:",
            "keys and screen readers, the last release, open problems, size, licence, and how easily you’d get out again (general). See Build vs Buy Decisions.",
          ],
        ),
      ],
      example: [code("text", "Which ones get your own look?", exampleCode.threeKinds)],
    },
  ),

  "own-clothes": step(
    "Your own clothes on it",
    "Kai takes the one without a look. It works, but it’s plain grey (“no colours yet”). So Kai adds the zoo’s colours, by their names (“blue, from our tokens ✓”). The rest stays as it was (“I didn’t change ✓”). Then Kai gives the finished picker a name of its own (“our AnimalPicker”). The pages only ask for that name, and don’t know where it comes from (“12 pages, 1 door ✓”).",
    {
      body: [
        p(
          "You take the puppet without clothes, and sew a blue jacket for it. It still waves, just like before! Then you put it into a box, and write “Croco” on it. When somebody wants to play, they ask for Croco. Nobody needs to know which shop it’s from.",
        ),
      ],
      example: [
        p(
          "On the jar, it says “Grandma’s jam”. She may buy the sugar somewhere else tomorrow, but you still ask for Grandma’s jam.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A good part has places to hang the look on.",
            "With Base UI, each piece takes a class name, and shows its state in attributes such as data-highlighted (Base UI). So the CSS can say how a marked animal looks.",
          ],
          [
            "Use your tokens, not numbers.",
            "Then the picker follows when the brand changes (general). See Theming.",
          ],
          [
            "Wrap it.",
            "Your AnimalPicker is the only file that imports the library. The pages import yours (general). That’s an adapter. See Adapter Pattern.",
          ],
          [
            "What the wrapper’s good for:",
            "the look, sensible defaults, and your own words for things. And if the library has to go, there’s one file to change. The second scenario shows that (general).",
          ],
          [
            "Don’t pass everything through.",
            "If your wrapper takes every option of the library, it’s a copy of its door, and you’re tied to it again (general).",
          ],
          [
            "Not everything needs one.",
            "For a part that’s used once, a wrapper is just one more file (general).",
          ],
        ),
      ],
      example: [code("text", "Our own door to the library", exampleCode.ownClothes)],
    },
  ),

  "from-outside": step(
    "What you can tell it from outside",
    "The page and the picker talk to each other. The page says what there is to choose from (“here are 3 animals”), and where to start (“start with the lion”). The picker does that (“lion it is ✓”). Then a visitor picks something else, and the picker reports it (“they picked the penguin”). The page decides what happens next (“then here are penguins ✓”). It never has to look inside.",
    {
      body: [
        p(
          "Your puppet has two strings. Pull the left one, and it waves. Pull the right one, and it opens its mouth. You don’t have to put your hand in its tummy! And when it’s finished, it nods. Then you know.",
        ),
      ],
      example: [
        p(
          "A washing machine has a few buttons, and it beeps when it’s done. Nobody pulls at the wires inside.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "The outside of a part is a contract:",
            "what goes in (props), what comes out (events), and what you may restyle. Everything else can change at any time (general).",
          ],
          [
            "Who remembers the choice?",
            "Either the picker does, or the page does. If the page tells it the value, it’s called “controlled”. Most parts are a mix of both (React). See Controlled vs Uncontrolled Components.",
          ],
          [
            "Then the page has to listen, too.",
            "With the value fixed to “Lion” and nobody listening, picking “Zebra” changed nothing (tried out).",
          ],
          [
            "Use the names people know:",
            "value, onChange, disabled. The same thing should have the same name in every part of the library (general).",
          ],
          [
            "Leave a way for special cases:",
            "a class name, extra attributes, or a piece that can be replaced (Base UI). Otherwise, people reach inside. The first scenario shows that.",
          ],
          [
            "It’s easy to add something, and hard to take it away.",
            "Start small, because somebody will rely on every option there is (general). See Backward Compatibility.",
          ],
        ),
      ],
      example: [code("text", "The page decides, the picker reports", exampleCode.fromOutside)],
    },
  ),

  // ----- Chapter 3: Ready for real apps -----
  "test-it": step(
    "Test it before it goes out",
    "Kai’s first picker is on the test table, the one from the beginning. A program looks for mistakes (“a machine looks at it”), and finds none (“0 problems found”). Then somebody tries it with keys only (“but Tab skips it!”). So looking isn’t enough. The new picker gets the whole programme: somebody presses the keys, checks the words, and compares the look with a picture (“keys, words, look ✓”). Now it can go to all the pages (“ready for everybody ✓”).",
    {
      body: [
        p(
          "Before the show, you test your puppet. You look at it: very nice! But then you try its mouth, and it’s stuck. You only notice that when you play with it. So you open the mouth, pull at the jacket, and ask Nila in the last row if the voice is loud enough.",
        ),
      ],
      example: [
        p("A bike can look shiny and new. If the brakes work, you only know when you pull them."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "An automatic check isn’t enough.",
            "axe-core found 0 problems in the home-made picker, closed and open. But the keyboard couldn’t even reach it (tried out). For the checker, it was just text, and text is fine.",
          ],
          [
            "What it’s good at:",
            "things that are there and wrong. It reported a real picker without a name at once, as “critical” (tried out). So use it, but don’t stop there. See Accessibility Testing.",
          ],
          [
            "Test like a visitor.",
            "Open it with Enter, go to “Penguin”, press Enter, and check what the page got. Don’t test the inside, because that may change (general). See React Testing Library.",
          ],
          [
            "Take a picture of each look,",
            "and compare it with the last one (general). See Visual Regression Testing.",
          ],
          [
            "Listen to it yourself.",
            "Try it with a real screen reader and a real phone, at least for new parts (general).",
          ],
          [
            "In a library, tests pay off more.",
            "A mistake here is a mistake in every app (general). See Component Testing.",
          ],
        ),
      ],
      example: [code("text", "One test isn’t enough", exampleCode.testIt)],
    },
  ),

  "the-parcel": step(
    "What’s in the parcel",
    "The picker’s going on the shelf, so that others can have it. In the parcel, there’s what an app needs (“code, types, styles”). Tests and secrets stay at home (“the rest stays here”). The website collects it (“just the picker, please”). It comes in through the front door (“one front door ✓”). Then Kai tries to take a piece from the inside, and can’t (“the inside is locked”). That’s on purpose. Now the inside can change without breaking anybody’s page (“I can still change ✓”).",
    {
      body: [
        p(
          "Your cousin would like to have the puppet, so you send a parcel. In it, there’s the puppet, its jacket, and a note about how to hold it. Your scissors stay at home. And you don’t send a stage, because your cousin has one!",
        ),
      ],
      example: [
        p("In the box of a board game, there’s the game and the rules. There’s no table in it."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "Write down what goes in.",
            "Without a files list, the parcel had the tests in it, and even a .env file with a key. With the list, only the finished files were left (tried out).",
          ],
          [
            "Send the types along.",
            "Then the editor shows which options there are, and marks a wrong one before anybody starts the app (general).",
          ],
          [
            "One front door.",
            "With exports, the package says what may be imported. An import from the inside stopped with ERR_PACKAGE_PATH_NOT_EXPORTED. Without it, it just worked (tried out), and then every file is part of your contract. Adding exports later can break somebody’s app (Node.js).",
          ],
          [
            "How do the styles get there?",
            "As a CSS file that the app imports, or as class names that the app’s own tool turns into CSS (general). Say it in the first lines of your guide. See CSS Architecture.",
          ],
          [
            "Don’t pack what the app has already.",
            "React is asked for, and not brought along (general). See Design System Architecture.",
          ],
          [
            "Say what’s new, and what breaks,",
            "in every version (general). See Component Versioning.",
          ],
        ),
      ],
      example: [code("text", "What the front door lets through", exampleCode.theParcel)],
    },
  ),

  // ----- Scenario: pulling at the inside -----
  "quick-trick": step(
    "A quick trick",
    "The zoo has a party, and Kai would like an orange picker for it (“orange for the party!”). There’s no option for that. So Kai looks inside, and paints whatever comes first (“the first thing in it ✓”). It works. Then there’s a small repair (“small repair: 1.0.1”), and now there’s a picture in front of the field (“a picture comes first”). The paint lands on the picture (“it’s blue again ✗”).",
    {
      body: [
        p(
          "You want an orange jacket for the puppet. You paint the first thing from the top, and that’s the jacket. Hooray! Then the puppet gets a hat. Next time, you paint the first thing from the top again. Now there’s an orange hat and a blue jacket.",
        ),
      ],
      example: [
        p(
          "“Our flat is the third door on the left.” Then they build a new door, and the pizza goes to the neighbours.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "What happened?",
            "The CSS said “the first thing in the picker”. After the update, that was something else, and the colour was gone (tried out).",
          ],
          [
            "Nobody did anything wrong in the library.",
            "The order inside was never promised, so 1.0.1 was right (general).",
          ],
          [
            "How to tell:",
            "selectors such as .picker > div > span, class names with random letters in them, and !important (general).",
          ],
          [
            "It breaks quietly.",
            "There’s no error message. Only a picture test or a visitor notices (general).",
          ],
          [
            "Ask why they do it.",
            "If many people pull at the same place, something’s missing on the outside (general).",
          ],
        ),
      ],
      example: [code("text", "The first thing isn’t the same any more", exampleCode.quickTrick)],
    },
  ),

  "ask-at-the-door": step(
    "Ask at the door",
    "Now each piece gets a name that stays the same (“a name for each piece”). Kai asks for the piece by its name (“the field in orange ✓”). The inside changes once more (“new inside: 1.0.2”), and the party goes on (“still orange ✓”).",
    {
      body: [
        p(
          "You sew little name tags into the clothes: “hat”, “jacket”, “shoes”. Then you say: “The jacket in orange, please!” It doesn’t matter how many hats there are.",
        ),
      ],
      example: [
        p(
          "Every child has a hook with a name on it. It doesn’t matter if there’s a new hook at the front.",
        ),
      ],
    },
    {
      body: [
        leadInList(
          [
            "A name is a promise.",
            "With a fixed name on the field, the colour was still there after the same update (tried out).",
          ],
          [
            "Several ways to offer it:",
            'an attribute such as data-slot="field", a class name for each piece, or a CSS variable such as --picker-colour (general). This website’s parts have such a data-slot (this app).',
          ],
          [
            "Even better:",
            'an option with a name, such as look="party". Then the library knows about it, and tests it (general).',
          ],
          [
            "Now it’s part of the contract.",
            "To rename it, you need a new big version (general). See Component Versioning.",
          ],
          [
            "Web Components go further.",
            "There, the browser itself keeps the inside closed. See Shadow DOM.",
          ],
        ),
      ],
      example: [code("text", "The name stays the same", exampleCode.askAtTheDoor)],
    },
  ),

  // ----- Scenario: nobody looks after it any more -----
  "dust-on-the-box": step(
    "Dust on the box",
    "Three years later, nobody repairs the library any more (“last repair: 3 years ago”). The website would like the new React, and the picker can’t do that (“I don’t know that one”). It has to go. But the pages took it straight from the shelf, without a wrapper (“it’s on 12 pages ✗”).",
    {
      body: [
        p(
          "The puppet shop has closed. The puppet’s string breaks, and nobody sells that kind any more. And you need the puppet in twelve shows!",
        ),
      ],
      example: [p("The printer still works, but nobody sells the ink for it.")],
    },
    {
      body: [
        leadInList(
          [
            "It happens.",
            "People change jobs, and companies change plans. A library that you don’t pay for doesn’t owe you anything (general).",
          ],
          [
            "Signs:",
            "no release for a long time, questions that nobody answers, and a warning when you install it (general).",
          ],
          [
            "The first thing that breaks is often an update of something else:",
            "the library says which React it fits, and the new one isn’t among them (general).",
          ],
          [
            "The real problem is the 12 places,",
            "and not the library. Each page knows its names, its options and its habits (general).",
          ],
          [
            "Don’t wait too long.",
            "The security of an old library is your problem, too. See Software Supply Chain Security.",
          ],
        ),
      ],
      example: [code("text", "Days since the last repair", exampleCode.dustOnTheBox)],
    },
  ),

  "one-door": step(
    "One door to change",
    "This time, the pages only know the zoo’s own picker (“we ask for AnimalPicker”). Kai takes another library from the shelf (“a new one, please”), and connects it behind the same name (“new body, same jobs ✓”). The same tests as before say whether it’s right (“same tests, all fine ✓”). The pages don’t notice anything (“12 pages, 1 change ✓”).",
    {
      body: [
        p(
          "You get a new puppet, put the blue jacket on it, and lay it in the box called “Croco”. In all twelve shows, they ask for Croco, just like before. You only try its mouth once more, to be sure.",
        ),
      ],
      example: [
        p("If the light bulb breaks, you change the bulb. The lamp stays, and so does the switch."),
      ],
    },
    {
      body: [
        leadInList(
          [
            "One file instead of 12.",
            "Only the wrapper knows the library, so only the wrapper changes (worked out).",
          ],
          [
            "The tests are the safety net.",
            "They ask for what a visitor sees, and so they fit the new one as well (general).",
          ],
          [
            "Small differences stay:",
            "another animation, other keys, or another order in the page. Go through them with a list (general).",
          ],
          [
            "Move step by step.",
            "If there’s no wrapper yet, build one first, around the old library. Move the pages to it, and then change the inside (general). See Strangler Fig Pattern.",
          ],
          [
            "If it’s a pattern that you copied,",
            "nobody can take it away from you. But nobody repairs it for you either (general).",
          ],
        ),
      ],
      example: [code("text", "How many files have to change?", exampleCode.oneDoor)],
    },
  ),
};
