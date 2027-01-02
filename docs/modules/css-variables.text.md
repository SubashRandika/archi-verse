# CSS Variables module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/css-variables/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [css-variables.md](css-variables.md).

---

## Main path

## Who do you ask? · ඔයා අහන්නේ කාගෙන්ද?

### 1. One board for everybody · හැමෝටම එක board එකයි

**Watch:** The signs in the zoo have no colour yet (“which colour am I?”). Kai writes one on the board at the entrance (“--sign is blue”). The rule for the signs doesn’t name a colour. It only says where to look (“look at the board”). Every sign looks there (“blue, all of us ✓”). The next day, Kai changes that one line (“today, it’s orange”), and all the signs follow (“one line, all orange ✓”). Nobody touched the rule (“I didn’t change at all”).

**බලන්න:** Zoo එකේ signs වලට තාම පාටක් නැහැ (“මම මොන පාටද?”). Kai ඒක දොරකඩ board එකේ ලියනවා (“--sign කියන්නේ blue”). Signs වල rule එකේ පාටක් ගැන නැහැ. ඒක කියන්නේ බලන්න ඕන තැන විතරයි (“board එක බලන්න”). හැම sign එකක්ම එතන බලනවා (“අපි ඔක්කොම නිල් ✓”). පහුවදා Kai ඒ එක පේළිය මාරු කරනවා (“අද නම් orange”), signs ඔක්කොමත් මාරු වෙනවා (“එක පේළියෙන් orange ✓”). Rule එක අල්ලන්නවත් ඕන වුණේ නැහැ (“මම වෙනස් වුණේම නෑ”).

#### Beginner

**In simple words**

There’s a big board at the entrance of the zoo. It says: “Our signs are blue.” All the signs look at the board, and turn blue. Tomorrow, somebody writes “orange” on it. And look: now they’re all orange! Nobody had to run around with a paintbrush.

**Like in real life**

The board in the kitchen says “Today: pancakes”. Everybody in the family reads it, and nobody has to ask.

**සරලව කිව්වොත්**

Zoo එකේ දොරකඩ ලොකු board එකක් තියෙනවා. ඒකේ ලියලා තියෙනවා: “අපේ signs නිල් පාටයි.” Signs ඔක්කොම board එක බලලා නිල් වෙනවා. හෙට කවුරුහරි ඒකේ “orange” කියලා ලියනවා. බලන්න, දැන් ඔක්කොම orange! පින්සලක් අරන් දුවන්න කාටවත් ඕන වුණේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කුස්සියේ board එකේ ලියලා තියෙනවා “අද pancakes”. ගෙදර හැමෝම ඒක කියවනවා, කවුරුත් අහන්න ඕන නැහැ.

#### Advanced

**How it works**

- **Two parts belong together.** --sign: blue writes a value down, and var(--sign) reads it. The name has to start with two hyphens (MDN). Another word for it is custom property.
- **One change is enough.** On a page with 200 signs, we changed one value. All 200 had the new colour, no sign was touched, and there was no new rule (tried out).
- **:root is the whole page.** What’s written there counts for everything inside it (MDN). For the why, see step 2.
- **It isn’t only for colours.** A size, a piece of a shadow or a list of fonts worked as well (tried out).
- **This website does it, too.** 70 variables are on its :root, and the light theme gives 28 of them another value (this app). See Theming.
- **A good name says what it’s for.** --sign still fits when the signs turn orange. --blue doesn’t (general). See Design Tokens.

**Example**

_One board, two signs_

```
const board = { "--sign": "blue" };
const signs = ["Lions", "Exit"];
const paint = () =>
  signs.map(() => board["--sign"]);

paint(); // ["blue","blue"]
board["--sign"] = "orange";
paint(); // ["orange","orange"]
```

**මෙය වැඩ කරන හැටි**

- **කෑලි දෙකක් එකට යනවා:** --sign: blue එකෙන් value එකක් ලියනවා, var(--sign) එකෙන් ඒක කියවනවා. නම පටන් ගන්න ඕන ඉරි දෙකකින් (MDN). මේකට custom property කියලත් කියනවා.
- **එක වෙනසක් ඇති:** Signs 200ක් තියෙන page එකක අපි එක value එකක් මාරු කළා. 200ටම අලුත් පාට ආවා. Sign එකක්වත් ඇල්ලුවේ නැහැ, අලුත් rule එකක් ආවෙත් නැහැ (try කරලා බැලුවා).
- **:root කියන්නේ මුළු page එකම:** එතන ලියන දේ ඒක ඇතුළේ තියෙන ඔක්කොටම වැඩ (MDN). ඒ ඇයි කියලා step 2 දී බලන්න.
- **පාට වලට විතරක් නෙවෙයි:** Size එකක්, shadow එකක කෑල්ලක්, fonts list එකක් ඔක්කොම වැඩ කළා (try කරලා බැලුවා).
- **මේ website එකත් එහෙමයි:** ඒකේ :root එකේ variables 70ක් තියෙනවා, light theme එක ඒවායින් 28කට වෙන value එකක් දෙනවා (මේ app එක). Theming බලන්න.
- **හොඳ නමකින් කියවෙන්නේ වැඩේ:** Signs orange වුණත් --sign කියන නම හරි. --blue නම් හරි යන්නේ නැහැ (general). Design Tokens බලන්න.

**උදාහරණය**

_එක board එකයි, signs දෙකයි_

```
const board = { "--sign": "blue" };
const signs = ["Lions", "Exit"];
const paint = () =>
  signs.map(() => board["--sign"]);

paint(); // ["blue","blue"]
board["--sign"] = "orange";
paint(); // ["orange","orange"]
```

_Words to know:_ CSS variable, Root element, Design token · _Message:_ The rule for the signs

---

### 2. The nearest board counts · ළඟම තියෙන board එක

**Watch:** The penguins put up a board of their own (“orange in here, please”). Now their sign has two boards to choose from (“who’s nearest?”). It asks the nearest one, and that’s enough (“our own house first ✓”). Look through the lens: near and far only means which box is in which (“a box inside a box”). The signs outside don’t see the penguins’ board. They ask at the entrance, as before (“out here, ask me”), and nothing changes for them (“still blue out here ✓”). The penguins’ board is only for the penguins (“I only count in here”).

**බලන්න:** පෙන්ගුවින්ලා තමන්ගේම board එකක් ගහනවා (“මෙතන නම් orange”). දැන් එයාලගේ sign එකට boards දෙකක් (“ළඟම ඉන්නේ කවුද?”). ඒක අහන්නේ ළඟම එකෙන්, ඒක ඇති (“මුලින්ම අපේ ගෙදර ✓”). Lens එකෙන් බලන්න: ළඟයි දුරයි කියන්නේ මොන පෙට්ටිය මොකක් ඇතුළෙද කියන එක විතරයි (“පෙට්ටිය ඇතුළේ පෙට්ටියක්”). එළියේ තියෙන signs වලට පෙන්ගුවින්ලගේ board එක පේන්නේ නැහැ. ඒවා කලින් වගේම දොරකඩින් අහනවා (“එළියේ නම් මගෙන් අහන්න”), ඒවාට මුකුත් වෙනස් වෙන්නේ නැහැ (“එළියේ තාම නිල් ✓”). පෙන්ගුවින්ලගේ board එක පෙන්ගුවින්ලට විතරයි (“මම මේ ඇතුළට විතරයි”).

#### Beginner

**In simple words**

The penguins have a board of their own, right on their house. It says “orange”. The penguin sign looks at the board that’s closest. So it turns orange. The lion sign is outside. It can’t see into the house, and stays blue.

**Like in real life**

At home, bedtime is at eight. At Grandma’s house, it’s at nine. What counts is the house you’re in.

**සරලව කිව්වොත්**

පෙන්ගුවින්ලගේ ගෙදරම එයාලගේ board එකක් තියෙනවා. ඒකේ තියෙන්නේ “orange”. පෙන්ගුවින් sign එක බලන්නේ ළඟම තියෙන board එක. ඒ නිසා ඒක orange වෙනවා. සිංහයාගේ sign එක එළියේ. ඒකට ගේ ඇතුළ පේන්නේ නැහැ, ඒ නිසා ඒක නිල් පාටමයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගෙදරදී නිදාගන්නේ අටට. ආච්චිලාගේ ගෙදරදී නවයට. වැදගත් ඔයා ඉන්නේ කාගේ ගෙදරද කියන එක.

#### Advanced

**How it works**

- **The values are inherited,** like the colour of text. An element without a value of its own takes the one from the element around it (tried out).
- **Only the way outwards counts.** A value doesn’t reach the element next door, and it doesn’t reach the element around it either (tried out, MDN).
- **What counts is the HTML,** and not where something is on the screen, or which rule comes later in the file (general).
- **On one and the same element, the normal rules decide.** A rule with an id won against a class, even for a variable (tried out). See CSS Architecture.
- **The closest place is the element itself.** With style="--sign: green", only that one sign was green (tried out). See CSS-in-JS, step 6.
- **A condition is fine as well.** Under the mouse, or from 768 pixels on, a board can have another value. Then everything that reads it changes, such as a background and a border at once (tried out).
- **Even a wall lets it through.** A value from outside reached the inside of a Shadow DOM (tried out). See Shadow DOM.

**Example**

_Ask from the inside out_

```
const house = { "--sign": "orange" };
const zoo = { "--sign": "blue" };
const ask = (...boards) => boards
  .map((b) => b["--sign"])
  .find((v) => v);

ask(house, zoo); // "orange"
ask({}, zoo); // "blue"
```

**මෙය වැඩ කරන හැටි**

- **Values උරුම වෙනවා:** අකුරු වල පාට වගේම. තමන්ගේම value එකක් නැති element එකක්, ඒක වටේ තියෙන element එකේ එක ගන්නවා (try කරලා බැලුවා).
- **යන්නේ එළියට විතරයි:** Value එකක් එහා පැත්තේ element එකට යන්නේ නැහැ, වටේ තියෙන එකට යන්නෙත් නැහැ (try කරලා බැලුවා, MDN).
- **වැදගත් HTML එක:** Screen එකේ තියෙන තැන නෙවෙයි, file එකේ පස්සේ එන rule එක මොකක්ද කියන එකත් නෙවෙයි (general).
- **එකම element එකේ නම් සාමාන්‍ය නීති තමයි:** Variable එකකදීත් id එකක් තියෙන rule එක class එකක් පැරැද්දුවා (try කරලා බැලුවා). CSS Architecture බලන්න.
- **ළඟම තැන element එකමයි:** style="--sign: green" දැම්මාම, green වුණේ ඒ sign එක විතරයි (try කරලා බැලුවා). CSS-in-JS, step 6 බලන්න.
- **කොන්දේසියකුත් දාන්න පුළුවන්:** Mouse එක උඩ තියෙනකොට, නැත්නම් pixels 768 ඉඳන්, board එකකට වෙන value එකක් තියෙන්න පුළුවන්. එතකොට ඒක කියවන ඔක්කොම මාරු වෙනවා, background එකයි border එකයි එක පාරටම වගේ (try කරලා බැලුවා).
- **බිත්තියකිනුත් ඇතුළට යනවා:** එළියේ තියෙන value එකක් Shadow DOM එකක් ඇතුළටත් ගියා (try කරලා බැලුවා). Shadow DOM බලන්න.

**උදාහරණය**

_ඇතුළේ ඉඳන් එළියට අහනවා_

```
const house = { "--sign": "orange" };
const zoo = { "--sign": "blue" };
const ask = (...boards) => boards
  .map((b) => b["--sign"])
  .find((v) => v);

ask(house, zoo); // "orange"
ask({}, zoo); // "blue"
```

_Words to know:_ Inheritance, Cascade, CSS variable · _Message:_ The answer: orange

---

### 3. Nobody wrote it down · කවුරුත් ලියලා නැහැ

**Watch:** The board is empty, and a sign asks for its colour (“--sign? never heard”). So Kai gives the rule a plan B (“if not, take grey”), and the signs take it (“grey will do ✓”). Then Mia writes the colour down, but with a capital S (“here: --Sign is blue”). For the browser, that’s another name (“Sign isn’t sign”), and the signs don’t change (“then I’ll stay grey”). Mia corrects the letter (“a small s, got it”), and now it works (“there it is: blue ✓”).

**බලන්න:** Board එක හිස්, sign එකක් ඒකේ පාට අහනවා (“--sign? අහලවත් නෑ”). ඒ නිසා Kai rule එකට plan B එකක් දෙනවා (“නැත්නම් අළු ගන්න”), signs ඒක ගන්නවා (“අළු වුණත් කමක් නෑ ✓”). ඊට පස්සේ Mia පාට ලියනවා, ඒත් ලොකු S එකකින් (“ඔන්න: --Sign එක blue”). Browser එකට ඒක වෙන නමක් (“Sign, sign එකම නෙවෙයි”), ඒ නිසා signs වෙනස් වෙන්නේ නැහැ (“එහෙනම් මම අළුමයි”). Mia අකුර හදනවා (“පොඩි s එකක්, හරි”), දැන් වැඩ (“ඔන්න හම්බුණා: නිල් ✓”).

#### Beginner

**In simple words**

You ask the board: “What colour am I?” But the board is empty. What now? Good thing you have a plan B: “If nobody knows, I’ll be grey.” Then somebody writes “blue” on it, and you’re blue after all.

**Like in real life**

“Get strawberry ice cream. If there isn’t any, get vanilla.” Then nobody comes home with empty hands.

**සරලව කිව්වොත්**

ඔයා board එකෙන් අහනවා: “මම මොන පාටද?” ඒත් board එක හිස්. දැන් මොකද කරන්නේ? හොඳ වෙලාවට ඔයාට plan B එකක් තියෙනවා: “කවුරුත් දන්නේ නැත්නම් මම අළු.” ඊට පස්සේ කවුරුහරි ඒකේ “නිල්” කියලා ලියනවා, ඔයා නිල් වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“Strawberry ice cream ගේන්න. ඒක නැත්නම් vanilla.” එතකොට කවුරුත් හිස් අතින් ගෙදර එන්නේ නැහැ.

#### Advanced

**How it works**

- **The plan B is called a fallback.** It’s what comes after the comma: var(--sign, gray). It’s used when no board has a value (tried out, W3C).
- **A fallback can ask again.** var(--sign, var(--house, red)) first asked for --sign, and then for --house (tried out).
- **Only the first comma separates.** In var(--font, Georgia, serif), both fonts are the fallback (tried out, W3C).
- **Capital letters count.** --Sign and --sign are two variables (tried out, MDN). Normal CSS properties don’t care about that (tried out).
- **Without a fallback, the sign stays bare.** There’s no message, and the background is simply transparent (tried out).
- **An empty value isn’t a missing one.** With --sign: ;, the fallback wasn’t used. With --sign: initial, it was (tried out, W3C).
- **For nonsense, the fallback doesn’t help either.** That’s what happens in the scenario “Nonsense on the board”.

**Example**

_A name with a plan B_

```
const board = { "--Sign": "blue" };
const read = (name, plan) =>
  board[name] ?? plan;

read("--sign", "gray"); // "gray"
read("--Sign", "gray"); // "blue"
```

**මෙය වැඩ කරන හැටි**

- **Plan B එකට කියන්නේ fallback එක:** ඒක කොමාවෙන් පස්සේ එන දේ: var(--sign, gray). ඒක ගන්නේ board එකකවත් value එකක් නැත්නම් (try කරලා බැලුවා, W3C).
- **Fallback එකකටත් ආයෙ අහන්න පුළුවන්:** var(--sign, var(--house, red)) මුලින් --sign ඇහුවා, ඊට පස්සේ --house (try කරලා බැලුවා).
- **වෙන් කරන්නේ පළවෙනි කොමාව විතරයි:** var(--font, Georgia, serif) එකේ fonts දෙකම fallback එකට අයිතියි (try කරලා බැලුවා, W3C).
- **ලොකු අකුරුයි පොඩි අකුරුයි වෙනස්:** --Sign සහ --sign කියන්නේ variables දෙකක් (try කරලා බැලුවා, MDN). සාමාන්‍ය CSS properties වලට ඒක ප්‍රශ්නයක් නැහැ (try කරලා බැලුවා).
- **Fallback එකක් නැත්නම් sign එක හිස්:** Message එකකුත් නැහැ, background එක නිකම්ම විනිවිද පේනවා (try කරලා බැලුවා).
- **හිස් value එකක් කියන්නේ නැති එකක් නෙවෙයි:** --sign: ; දැම්මාම fallback එක ගත්තේ නැහැ. --sign: initial දැම්මාම ගත්තා (try කරලා බැලුවා, W3C).
- **විකාරයකට fallback එකෙනුත් පිහිටක් නැහැ:** “Board එකේ විකාරයක්” කියන scenario එකේ වෙන්නේ ඒක.

**උදාහරණය**

_Plan B එකක් තියෙන නමක්_

```
const board = { "--Sign": "blue" };
const read = (name, plan) =>
  board[name] ?? plan;

read("--sign", "gray"); // "gray"
read("--Sign", "gray"); // "blue"
```

_Words to know:_ Fallback value, CSS variable · _Message:_ The rule, with a plan B

---

## Boards that change · මාරු වෙන boards

### 4. Already filled in · කලින්ම පුරවලා

**Watch:** The board at the entrance has a sum on it (“one gap is two steps”). A step is 4 pixels, so a gap is 8. The penguins like it roomy, and write down a bigger step (“our steps are 10”). Their sign expects 20 (“so my gap is 20 now?”). But their board doesn’t say anything about a gap (“gap? ask further out”). And at the entrance, the 4 has been filled in for a long time (“I’ve put in my 4”). So the sign only gets 8 (“still 8?!”). Kai writes the sum on the penguins’ board as well (“then the sum goes here”), and there, it takes the 10 (“20, nice and roomy ✓”).

**බලන්න:** දොරකඩ board එකේ sum එකක් තියෙනවා (“gap එකක් steps දෙකයි”). Step එකක් pixels 4යි, ඒ නිසා gap එකක් 8යි. පෙන්ගුවින්ලා ඉඩට කැමතියි, ඒ නිසා ලොකු step එකක් ලියනවා (“අපේ step එක 10යි”). එයාලගේ sign එක බලන් ඉන්නේ 20ක් (“දැන් මගේ gap එක 20ද?”). ඒත් එයාලගේ board එකේ gap එකක් ගැන නැහැ (“gap? එළියෙන් අහන්න”). දොරකඩ board එක 4 දාලා ගොඩක් කල් (“මම මගේ 4 දැම්මා”). ඒ නිසා sign එකට එන්නේ 8යි (“තාම 8?!”). Kai ඒ sum එක පෙන්ගුවින්ලගේ board එකෙත් ලියනවා (“එහෙනම් sum එක මෙතනත්”), එතනදී ඒක 10 ගන්නවා (“20, දැන් ඉඩ ඇති ✓”).

#### Beginner

**In simple words**

The big board says: “A gap is two steps.” It has small feet, so that’s a small gap. The penguins have big feet! But the big board has already measured with its own small feet. So the penguins write the same sentence on their board, and measure with their own big feet.

**Like in real life**

Grandpa writes “two hands of rice” in the recipe, and measures it with his big hands. If you want your own amount, you have to measure with your hands.

**සරලව කිව්වොත්**

ලොකු board එක කියනවා: “Gap එකක් අඩි පියවර දෙකයි.” ඒකේ කකුල් පොඩියි, ඒ නිසා gap එකත් පොඩියි. පෙන්ගුවින්ලගේ කකුල් නම් ලොකුයි! ඒත් ලොකු board එක එයාගේ පොඩි කකුල් වලින් කලින්ම මැනලා. ඒ නිසා පෙන්ගුවින්ලා ඒ වාක්‍යයම එයාලගේ board එකේ ලියලා, එයාලගේ ලොකු කකුල් වලින් මනිනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සීයා recipe එකේ ලියනවා “හාල් දෝත් දෙකක්”, මනින්නේ එයාගේ ලොකු අත් වලින්. ඔයාට ඕන තරම ගන්න නම්, මනින්න ඕන ඔයාගේ අත් වලින්.

#### Advanced

**How it works**

- **var() is filled in where the line is written.** --gap: calc(var(--step) \* 2) was on :root, and took the step from there. In the house, the gap stayed 8 pixels, although --step was 10 (tried out).
- **What’s passed on is a finished line.** The house gets calc(4px \* 2). There’s no var() left in it that could ask again (W3C).
- **So write the sum where the number changes.** With the same line on the house, too, it was 20 pixels (tried out).
- **Or put the sum into the rule.** With padding: calc(var(--step) \* 2) on the sign itself, it was 20 as well, and there was no --gap any more (tried out).
- **It’s the same with colours.** In Theming, step 7, a dark corner kept its dark ink, because --card-text had been filled in further out.
- **A rule for everything also works,** but it’s a last resort: with \* { --gap: … }, each element filled in its own step (tried out). Then you can’t set --gap for a whole area any more (worked out).

**Example**

_Filled in too early_

```
const zoo = { step: 4 };
zoo.gap = zoo.step * 2;
const house = { ...zoo, step: 10 };

house.gap; // 8
house.gap = house.step * 2;
house.gap; // 20
```

**මෙය වැඩ කරන හැටි**

- **var() එක පුරවන්නේ ඒ පේළිය ලියපු තැන:** --gap: calc(var(--step) \* 2) තිබුණේ :root එකේ, step එක ගත්තෙත් එතනින්. ගේ ඇතුළේ --step එක 10 වුණත්, gap එක හිටියේ pixels 8 (try කරලා බැලුවා).
- **යවන්නේ ඉවර කරපු පේළියක්:** ගෙදරට එන්නේ calc(4px \* 2). ආයේ අහන්න පුළුවන් var() එකක් ඒකේ නැහැ (W3C).
- **ඒ නිසා sum එක ලියන්න අංකය මාරු වෙන තැන:** ඒ පේළියම ගෙදරටත් දැම්මාම, ඒක pixels 20ක් වුණා (try කරලා බැලුවා).
- **නැත්නම් sum එක rule එකටම දාන්න:** Sign එකේම padding: calc(var(--step) \* 2) දැම්මාමත් 20යි, එතකොට --gap එකක් ඕන වුණෙත් නැහැ (try කරලා බැලුවා).
- **පාට වලටත් එහෙමමයි:** Theming, step 7 දී අඳුරු කොනක් අඳුරු අකුරු පාටම තියාගත්තේ, --card-text එක එළියෙන්ම පුරවලා තිබුණ නිසා.
- **ඔක්කොටම එක rule එකකුත් වැඩ,** ඒත් ඒක අන්තිම විසඳුම: \* { --gap: … } දැම්මාම හැම element එකක්ම තමන්ගේ step එක පිරෙව්වා (try කරලා බැලුවා). එතකොට මුළු කොටසකටම --gap එකක් දෙන්න බැහැ (ගණන් හදලා).

**උදාහරණය**

_කලින් වැඩියි පිරෙව්වේ_

```
const zoo = { step: 4 };
zoo.gap = zoo.step * 2;
const house = { ...zoo, step: 10 };

house.gap; // 8
house.gap = house.step * 2;
house.gap; // 20
```

_Words to know:_ Computed value, Inheritance, CSS variable · _Message:_ The sum, with the 4 filled in

---

### 5. A slider writes on the board · Slider එකක් board එකේ ලියනවා

**Watch:** The letters on the signs are tiny (“too small for me”). Mia moves a slider, and a little program writes on the board (“I’ll write 24 up there”). The board takes it (“24px, all right”), and the letters grow (“that’s bigger”). The rule has nothing to do with it (“nothing new for me ✓”). A little more (“and now 32px”), and it’s just right (“now I can read it ✓”). The program can also read the board (“what does it say now?”), and gets back what’s written there (“32px, as plain text”).

**බලන්න:** Signs වල අකුරු හරිම පොඩියි (“මට මේක පොඩි වැඩියි”). Mia slider එකක් අදිනවා, පොඩි program එකක් board එකේ ලියනවා (“මම උඩ 24 කියලා ලියනවා”). Board එක ඒක ගන්නවා (“24px, හරි හරි”), අකුරු ලොකු වෙනවා (“දැන් ටිකක් ලොකුයි”). Rule එකට ඒකෙන් වැඩක් නැහැ (“මට අලුත් දෙයක් නෑ ✓”). තව ටිකක් (“දැන් 32px”), දැන් හරියටම හරි (“දැන් කියවන්න පුළුවන් ✓”). Program එකට board එක කියවන්නත් පුළුවන් (“දැන් එතන මොකක්ද?”), ලැබෙන්නේ එතන ලියලා තියෙන දේමයි (“32px, නිකම් අකුරු”).

#### Beginner

**In simple words**

The letters are too small for Grandma. So there’s a slider. You push it, and a little helper runs to the board and writes down a bigger number. All the signs look up, and grow. You push it again, and they grow some more!

**Like in real life**

The knob on the radio. You turn it, and everybody in the room hears the music louder.

**සරලව කිව්වොත්**

ආච්චිට අකුරු පොඩි වැඩියි. ඒ නිසා slider එකක් තියෙනවා. ඔයා ඒක තල්ලු කරනකොට, පොඩි උදව්කාරයෙක් board එකට දුවලා ලොකු අංකයක් ලියනවා. Signs ඔක්කොම උඩ බලලා ලොකු වෙනවා. ආයෙත් තල්ලු කළොත්, තව ලොකු වෙනවා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Radio එකේ බොත්තම වගේ. ඔයා ඒක කරකවනකොට, කාමරේ ඉන්න හැමෝටම සින්දුව සද්දෙට ඇහෙනවා.

#### Advanced

**How it works**

- **JavaScript writes with setProperty:** root.style.setProperty("--size", "24px"). Something like root.style["--size"] = … did nothing at all (tried out).
- **It reads with getPropertyValue,** from getComputedStyle(root). What came back was the text as it was written, such as calc( 2px \* 3 ). For a name that isn’t there, it was an empty text (tried out).
- **There’s no new rule.** Only one style attribute changed (tried out). So the look stays in the CSS, and JavaScript only knows one number (general).
- **removeProperty takes it away again,** and then the value from the CSS file was back (tried out).
- **JavaScript doesn’t check it.** setProperty("--size", "blue") is fine for the browser, whereas a wrong normal property is thrown away at once (tried out).
- **Use rem for letters in real life.** Then the size that somebody has set in their browser still counts (general). See Accessibility.
- **In React, it goes into style.** That’s how this website gives the names of the parts in this text their colours (this app).

**Example**

_What comes back is text_

```
const board = { "--size": "16px" };
const write = (name, value) => {
  board[name] = String(value);
};

write("--size", 32);
board["--size"]; // "32"
```

**මෙය වැඩ කරන හැටි**

- **JavaScript ලියන්නේ setProperty එකෙන්:** root.style.setProperty("--size", "24px"). root.style["--size"] = … වගේ එකකින් මුකුත්ම වුණේ නැහැ (try කරලා බැලුවා).
- **කියවන්නේ getPropertyValue එකෙන්:** ඒක ගන්නේ getComputedStyle(root) එකෙන්. ආවේ ලියපු අකුරු එහෙමම, calc( 2px \* 3 ) වගේ. නැති නමකට ආවේ හිස් අකුරු (try කරලා බැලුවා).
- **අලුත් rule එකක් නැහැ:** වෙනස් වුණේ එක style attribute එකක් විතරයි (try කරලා බැලුවා). ඒ නිසා look එක CSS එකේමයි, JavaScript දන්නේ එක අංකයක් විතරයි (general).
- **removeProperty එකෙන් ඒක අයින් වෙනවා:** එතකොට CSS file එකේ තිබුණ value එක ආපහු ආවා (try කරලා බැලුවා).
- **JavaScript ඒක check කරන්නේ නැහැ:** setProperty("--size", "blue") කිව්වත් browser එක ඒක ගන්නවා. වැරදි සාමාන්‍ය property එකක් නම් එවෙලේම අයින් කරනවා (try කරලා බැලුවා).
- **ඇත්ත වැඩ වලදී අකුරු වලට rem ගන්න:** එතකොට කෙනෙක් තමන්ගේ browser එකේ දාලා තියෙන size එක තාමත් වැඩ (general). Accessibility බලන්න.
- **React වලදී ඒක යන්නේ style එකට:** මේ website එක මේ අකුරු අතරේ තියෙන parts වල නම් වලට පාට දෙන්නෙත් එහෙමයි (මේ app එක).

**උදාහරණය**

_ආපහු එන්නේ අකුරු_

```
const board = { "--size": "16px" };
const write = (name, value) => {
  board[name] = String(value);
};

write("--size", 32);
board["--size"]; // "32"
```

_Words to know:_ Custom property API, Inline style, CSS variable · _Message:_ The slider writes 24 pixels

---

### 6. A board with rules · නීති තියෙන board එකක්

**Watch:** The signs should grow slowly this time (“from 16 to 32, please”). But they jump (“hop! that was sudden”). For the browser, what’s on a board is only text, and nobody knows what’s halfway between two texts. So Kai puts up a rule for the board (“--size is a length”). Now the browser knows what it is (“a length? good to know”). The slider tries again (“once more, please”), and the letters grow bit by bit (“nice and smooth ✓”). With lengths, there’s always something in the middle (“I know what’s in between”).

**බලන්න:** මේ පාර signs හෙමින් ලොකු වෙන්න ඕන (“16 ඉඳන් 32ට”). ඒත් ඒවා එක පාරටම පනිනවා (“හොප්! එක පාරටම”). Browser එකට board එකක තියෙන්නේ නිකම් අකුරු. අකුරු දෙකක් අතර මැද මොකක්ද කියලා කවුරුත් දන්නේ නැහැ. ඒ නිසා Kai board එකට නීතියක් ගහනවා (“--size කියන්නේ දිගක්”). දැන් browser එක ඒ මොකක්ද කියලා දන්නවා (“දිගක්ද? හොඳයි”). Slider එක ආයෙත් try කරනවා (“තව එක පාරක්”), අකුරු ටිකෙන් ටික ලොකු වෙනවා (“දැන් ලස්සනට ලොකු වුණා ✓”). දිග වල නම් හැමවෙලේම මැදක් තියෙනවා (“මැද තියෙන දේ මම දන්නවා”).

#### Beginner

**In simple words**

The board doesn’t know what its words mean. “16”, “32”? Just scribbles! So the signs jump. Then somebody hangs a note next to it: “This is how big the letters are.” Aha! Now the board knows: between small and big, there’s medium. And the signs grow slowly, like a balloon.

**Like in real life**

A form at the doctor’s has a box for your height, and it says “cm” next to it. So nobody writes “banana” in there.

**සරලව කිව්වොත්**

Board එක ඒකේ වචන වල තේරුම දන්නේ නැහැ. “16”, “32”? නිකම් කුරුටු! ඒ නිසා signs පනිනවා. ඊට පස්සේ කවුරුහරි ළඟින් කොළයක් එල්ලනවා: “මේ තියෙන්නේ අකුරු වල size එක.” ආ! දැන් board එක දන්නවා: පොඩියි ලොකුයි අතර මැදක් තියෙනවා. දැන් signs බැලුමක් වගේ හෙමින් ලොකු වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Doctor ළඟදී පුරවන form එකේ උස ලියන පෙට්ටිය ළඟ “cm” කියලා තියෙනවා. ඒ නිසා කවුරුත් එතන “කෙසෙල්” කියලා ලියන්නේ නැහැ.

#### Advanced

**How it works**

- **@property gives a variable a type.** It says three things: syntax is the type, inherits says whether it’s passed on, and initial-value is what counts at the start (tried out).
- **Only then can the browser glide.** From 16 to 32 pixels in one second, a plain variable was at 32 at once. With a type, it passed 20, 24 and 28 (tried out). The change needs transition: --size 1s on the element with the board.
- **Nonsense doesn’t get in any more.** See the scenario “Nonsense on the board”.
- **There’s always a value.** So the fallback in var(--size, 12px) wasn’t used any more, even when nobody had written anything (tried out).
- **Sums are worked out.** With a type, calc( 2px \* 3 ) was read back as 6px (tried out). And 2em became a fixed length on the outer board, so that bigger letters further in didn’t change it (tried out).
- **A mistake in the rule is a quiet one.** If the first value didn’t fit the type, or was missing for a type such as \<color>, the whole rule didn’t count (tried out, MDN).
- **You may already have some.** The CSS of this website has 85 such rules, and Tailwind CSS has written every one of them (this app).
- **Browsers learned it later.** W3C’s text about plain variables was ready for browsers in 2015 (W3C). @property has only worked in the newest versions of all major browsers since July 2024 (MDN). An older browser skips the rule, and the variable simply has no type there (general).

**Example**

_What’s in between_

```
const glide = (a, b, t) =>
  a + (b - a) * t;
const steps = [0.25, 0.5, 0.75, 1];

steps.map((t) => glide(16, 32, t));
// [20,24,28,32]
```

**මෙය වැඩ කරන හැටි**

- **@property එකෙන් variable එකකට type එකක් දෙනවා:** ඒක කියන්නේ දේවල් තුනක්: syntax කියන්නේ type එක, inherits කියන්නේ ඒක ඇතුළට යනවද කියන එක, initial-value කියන්නේ මුලින්ම තියෙන value එක (try කරලා බැලුවා).
- **හෙමින් මාරු වෙන්න පුළුවන් එතකොට විතරයි:** තත්පරයකින් pixels 16 ඉඳන් 32 ට: සාමාන්‍ය variable එක එවෙලේම 32. Type එකක් දුන්නාම 20, 24, 28 හරහා ගියා (try කරලා බැලුවා). ඒකට board එක තියෙන element එකට transition: --size 1s ඕන.
- **දැන් විකාර ඇතුළට එන්නේ නැහැ:** “Board එකේ විකාරයක්” scenario එක බලන්න.
- **හැමවෙලේම value එකක් තියෙනවා:** ඒ නිසා කවුරුත් මුකුත් ලියලා නැතත්, var(--size, 12px) එකේ fallback එක ආයේ ගත්තේ නැහැ (try කරලා බැලුවා).
- **Sums ගණන් හදනවා:** Type එකක් දුන්නාම calc( 2px \* 3 ) ආපහු ආවේ 6px විදිහට (try කරලා බැලුවා). 2em එක එළියේ board එකේදීම නියම දිගක් වුණා, ඇතුළේ අකුරු ලොකු වුණත් ඒක මාරු වුණේ නැහැ (try කරලා බැලුවා).
- **නීතියේ වැරැද්දක් නිහඬයි:** මුල් value එක type එකට ගැළපුණේ නැත්නම්, නැත්නම් \<color> වගේ type එකකට මුල් value එකක් තිබුණේම නැත්නම්, මුළු නීතියම ගණන් ගත්තේ නැහැ (try කරලා බැලුවා, MDN).
- **සමහරවිට ඔයාටත් දැනටමත් තියෙනවා:** මේ website එකේ CSS එකේ එහෙම rules 85ක් තියෙනවා, ඒ ඔක්කොම ලිව්වේ Tailwind CSS (මේ app එක).
- **Browsers ඒක ඉගෙන ගත්තේ පස්සේ:** සාමාන්‍ය variables ගැන W3C එකේ විස්තරය browsers වලට ලෑස්ති වුණේ 2015 දී (W3C). @property ලොකු browsers ඔක්කොමගේම අලුත් versions වල වැඩ කරන්නේ 2024 July ඉඳන් විතරයි (MDN). පරණ browser එකක් ඒ rule එක මඟ අරිනවා, එතකොට variable එකට type එකක් නැහැ, එච්චරයි (general).

**උදාහරණය**

_මැද තියෙන දේ_

```
const glide = (a, b, t) =>
  a + (b - a) * t;
const steps = [0.25, 0.5, 0.75, 1];

steps.map((t) => glide(16, 32, t));
// [20,24,28,32]
```

_Words to know:_ Registered custom property, Transition, CSS variable · _Message:_ A rule: the size is a length

---

## Using them well · හරියට පාවිච්චි කරමු

### 7. What a board can’t do · Board එකකට බැරි දේ

**Watch:** Kai has an idea: the width from which the signs get bigger could be on the board, too (“--from is 768px”). The rule tries it (“bigger from --from on?”), but it doesn’t work (“nothing happens here”). Such a question is about the whole window, and not about a sign. So there’s nobody who could look at a board (“nobody asked me”). The next idea: only the number is on the board (“--size is 20”), and the rule sticks the unit to it (“20, and then px”). That doesn’t work either (“20 px isn’t 20px”). But multiplying does (“then 20 times 1px”), and the signs have their size (“now that’s a size ✓”).

**බලන්න:** Kai ට අදහසක් එනවා: signs ලොකු වෙන්න පටන් ගන්න පළලත් board එකේ තිබ්බොත් (“--from කියන්නේ 768px”)? Rule එක ඒක try කරනවා (“--from ඉඳන් ලොකුද?”), ඒත් වැඩ කරන්නේ නැහැ (“මෙතන මුකුත් වෙන්නේ නෑ”). එහෙම ප්‍රශ්නයක් අහන්නේ මුළු window එක ගැන, sign එකක් ගැන නෙවෙයි. ඒ නිසා board එකක් බලන්න කෙනෙක් නැහැ (“මගෙන් ඇහුවේ නෑ”). ඊළඟ අදහස: board එකේ තියෙන්නේ අංකය විතරයි (“--size කියන්නේ 20”), rule එක ඒකට px අලවනවා (“20, ඊට පස්සේ px”). ඒකත් හරි යන්නේ නැහැ (“20 px, 20px නෙවෙයි”). ඒත් වැඩි කළාම හරි (“එහෙනම් 1px, 20 පාරක්”), දැන් signs වලට size එකක් තියෙනවා (“දැන් නම් size එකක් ✓”).

#### Beginner

**In simple words**

The board can do a lot, but not everything. It can’t tell you how big the zoo is. Nobody asks it that! And if you write “20” on one piece of paper and “px” on another, and put them next to each other, it’s still two pieces of paper. You need glue: 20 times 1px.

**Like in real life**

“foot” and “ball” are two words. Only when they’re written together do you know what to play.

**සරලව කිව්වොත්**

Board එකට ගොඩක් දේවල් පුළුවන්, ඒත් ඔක්කොම බැහැ. Zoo එක කොච්චර ලොකුද කියලා ඒකට කියන්න බැහැ. ඒක කවුරුත් ඒකෙන් අහන්නේත් නැහැ! එක කොළයක “20” කියලත්, තව කොළයක “px” කියලත් ලියලා ළඟින් තිබ්බාම, ඒ තාමත් කොළ දෙකක්. ඔයාට ගම් ඕන: 1px, 20 පාරක්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“පොල්” සහ “ගස” කියන්නේ වචන දෙකක්. එකට ලිව්වාම තමයි නගින්න ඕන මොකකටද කියලා දන්නේ.

#### Advanced

**How it works**

- **Not in the condition of a media query.** @media (width >= var(--from)) never applied, and it’s the same with container queries (tried out, MDN). Inside the curly brackets, variables work as usual (tried out).
- **Only in values.** As the name of a property, or in a selector, var() did nothing (tried out, MDN).
- **Nothing gets stuck together.** var(--size)px isn’t a length. calc(var(--size) \* 1px) is (tried out, W3C).
- **The same goes for addresses.** url(var(--picture)) showed nothing. With the whole url(…) in the variable, it worked (tried out).
- **A number can be a switch.** With --on as 0 or 1, calc(10px + var(--on) \* 50px) was 10 or 60 pixels wide (tried out).
- **!important isn’t passed along.** It only decides which value the variable gets. The rule that reads it was still as weak as before (tried out).
- **For the width of a window, use fixed numbers,** or let a build tool fill them in. Tailwind CSS does that with its breakpoints (general). See Tailwind CSS, step 5.

**Example**

_Stuck on, or multiplied_

```
const size = "20";
const glued = [size, "px"].join(" ");
const times = Number(size) * 1;

glued === "20px"; // false
`${times}px` === "20px"; // true
```

**මෙය වැඩ කරන හැටි**

- **Media query එකක කොන්දේසියට බැහැ:** @media (width >= var(--from)) කවදාවත් වැඩ කළේ නැහැ, container queries වලත් එහෙමයි (try කරලා බැලුවා, MDN). සඟල වරහන් ඇතුළේ නම් variables සාමාන්‍ය විදිහටම වැඩ (try කරලා බැලුවා).
- **Values වල විතරයි:** Property එකක නමක් විදිහට, නැත්නම් selector එකක, var() එකෙන් මුකුත් වුණේ නැහැ (try කරලා බැලුවා, MDN).
- **මුකුත් ඇලෙන්නේ නැහැ:** var(--size)px කියන්නේ දිගක් නෙවෙයි. calc(var(--size) \* 1px) නම් දිගක් (try කරලා බැලුවා, W3C).
- **Addresses වලටත් එහෙමයි:** url(var(--picture)) එකෙන් මුකුත් පෙනුණේ නැහැ. මුළු url(…) එකම variable එකට දැම්මාම වැඩ කළා (try කරලා බැලුවා).
- **අංකයක් switch එකක් වෙන්න පුළුවන්:** --on එක 0 නැත්නම් 1 වුණාම, calc(10px + var(--on) \* 50px) එක pixels 10ක් නැත්නම් 60ක් පළල වුණා (try කරලා බැලුවා).
- **!important ඇතුළට යන්නේ නැහැ:** ඒකෙන් තීරණය වෙන්නේ variable එකට එන value එක විතරයි. ඒක කියවන rule එක කලින් වගේම දුර්වලයි (try කරලා බැලුවා).
- **Window එකේ පළලට නියම අංක ගන්න,** නැත්නම් build tool එකකට ඒවා පුරවන්න දෙන්න. Tailwind CSS ඒකේ breakpoints වලට කරන්නේ ඒක (general). Tailwind CSS, step 5 බලන්න.

**උදාහරණය**

_ඇලෙව්වොත්, නැත්නම් වැඩි කළොත්_

```
const size = "20";
const glued = [size, "px"].join(" ");
const times = Number(size) * 1;

glued === "20px"; // false
`${times}px` === "20px"; // true
```

_Words to know:_ Media query, CSS variable · _Message:_ A number, times one pixel

---

### 8. Does it fit? · මේක ගැළපෙනවද?

**Watch:** Everybody says what they’re good at. The board at the entrance (“I’m for what changes”) is for colours and sizes of the whole page. The penguins’ board is for exceptions (“or differs in one place”). The slider can change things at any time (“even while it’s open”). The board rules keep an eye on the values (“I catch the nonsense”). But not everything belongs on a board: the round corners are the same everywhere, and so they’re simply in the rule (“fixed things stay fixed”). Together, that makes a page that can change its clothes (“one page, many looks ✓”).

**බලන්න:** හැමෝම තමන් හොඳ මොනවටද කියලා කියනවා. දොරකඩ board එක (“මාරු වෙන දේවල් මට”) මුළු page එකේම පාට සහ sizes වලට. පෙන්ගුවින්ලගේ board එක වෙනස් තැන් වලට (“වෙනස් තැන් මට”). Slider එකට ඕනම වෙලාවක දේවල් මාරු කරන්න පුළුවන් (“page එක ඇරලා වුණත්”). Board rules, values දිහා බලාගෙන ඉන්නවා (“විකාර මම අල්ලගන්නවා”). ඒත් හැමදේම board එකක තියෙන්න ඕන නැහැ: රවුම් කොන් හැමතැනම එක වගේ, ඒ නිසා ඒවා තියෙන්නේ rule එකේම (“නොවෙනස් දේ මෙතනමයි”). ඔක්කොම එකතු වුණාම, ඇඳුම් මාරු කරන්න පුළුවන් page එකක් (“page එකයි, looks ගොඩයි ✓”).

#### Beginner

**In simple words**

Do you need a board for everything? No! If something changes often, it goes on the board. If it’s different in one house, it goes on the board of that house. And if it always stays the same, just write it on the sign. A zoo full of boards is no fun either.

**Like in real life**

You write the weather on the calendar every day. But nobody writes down every day that the sky is up.

**සරලව කිව්වොත්**

හැමදේටම board එකක් ඕනද? නැහැ! නිතර මාරු වෙන දෙයක් නම්, board එකට දාන්න. එක ගෙදරක විතරක් වෙනස් නම්, ඒ ගෙදර board එකට. හැමදාම එක වගේ නම්, sign එකේම ලියන්න. Boards පිරුණු zoo එකක් කාටවත් එපා නේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Calendar එකේ හැමදාම කාලගුණේ ලියනවා. ඒත් අහස තියෙන්නේ උඩ කියලා හැමදාම කවුරුත් ලියන්නේ නැහැ.

#### Advanced

**How it works**

- **Good for:** themes, settings for a part, values from a program, and numbers that several rules share (general).
- **Not for everything.** A value that’s used once and never changes is easier to read right in the rule (general). See Design Tokens, “Thirty notes for one button”.
- **A Sass variable is something else.** It’s filled in while the website is being built, and isn’t there any more in the browser. So it can’t change later, and doesn’t know any boxes. But it does work in a media query (general).
- **A design token is the decision, and the variable is the way it travels.** The same token can also end up in an app, where there is no CSS (general). See Design Tokens.
- **Write down which ones are meant for others.** As soon as another team sets --sign from outside, the name is a promise (general). See CSS Modules, step 6.
- **Searching gets a little longer.** The rule doesn’t say the colour, and you have to look for the board. The browser’s tools show you where a value comes from (general).
- **Your turn:** look for a value that’s in your CSS more than three times, and that will change one day. That’s a good first variable.

**Example**

_Variable or plain value?_

```
const fits = ({ changes, places }) =>
  changes || places > 3
    ? "variable" : "plain value";

fits({ changes: true, places: 1 });
// "variable"
fits({ changes: false, places: 1 });
// "plain value"
```

**මෙය වැඩ කරන හැටි**

- **හොඳයි මේවාට:** themes, කෑල්ලක settings, program එකකින් එන values, rules කිහිපයක් පාවිච්චි කරන අංක (general).
- **හැමදේටම නෙවෙයි:** එක පාරක් විතරක් පාවිච්චි කරන, කවදාවත් මාරු නොවෙන value එකක් rule එකේම තිබ්බාම කියවන්න ලේසියි (general). Design Tokens වල button එකකට notes තිහක් දාන කොටස බලන්න.
- **Sass variable එකක් කියන්නේ වෙන දෙයක්:** ඒක පුරවන්නේ website එක හදන වෙලාවේ, browser එකේදී ඒක නැහැ. ඒ නිසා පස්සේ මාරු වෙන්න බැහැ, පෙට්ටි ගැන දන්නෙත් නැහැ. ඒත් media query එකක නම් වැඩ (general).
- **Design token එක තීරණය, variable එක ඒක යන පාර:** ඒ token එකම app එකකටත් යන්න පුළුවන්, එතන CSS නැහැ (general). Design Tokens බලන්න.
- **අනිත් අයට තියෙන ඒවා මොනවද කියලා ලියලා තියන්න:** වෙන team එකක් එළියෙන් --sign එක දානකොට, ඒ නම පොරොන්දුවක් වෙනවා (general). CSS Modules, step 6 බලන්න.
- **හොයන්න ටිකක් වැඩිපුර වෙලා යනවා:** Rule එකේ පාට නැහැ, board එක හොයන්න ඕන. Value එකක් එන්නේ කොහෙන්ද කියලා browser එකේ tools පෙන්නනවා (general).
- **දැන් ඔයාගේ වාරේ:** ඔයාගේ CSS එකේ තුන් පාරකට වඩා තියෙන, දවසක මාරු වෙන value එකක් හොයන්න. ඒක හොඳ පළවෙනි variable එකක්.

**උදාහරණය**

_Variable එකක්ද, නිකම් value එකක්ද?_

```
const fits = ({ changes, places }) =>
  changes || places > 3
    ? "variable" : "plain value";

fits({ changes: true, places: 1 });
// "variable"
fits({ changes: false, places: 1 });
// "plain value"
```

_Words to know:_ Build time, Design token, Theme

---

## Scenarios

## Scenario: Nonsense on the board · Board එකේ විකාරයක්

Somebody writes a size where a colour should be. The sign is left with no colour at all.

පාටක් තියෙන්න ඕන තැනක කවුරුහරි size එකක් ලියනවා. Sign එකට පාටක්ම නැති වෙනවා.

### 1. Twenty pixels of blue · නිල් pixels විස්සක්

**Watch:** Somebody mixes up two lines on the penguins’ board (“--sign is 20px. oops!”). The sign asks, gets an answer, and can’t do anything with it (“that’s no colour! ✗”). And the plan B? It’s only for when nobody answers (“an answer? then no grey”). A perfectly good blue is on the board at the entrance, and isn’t used either (“nobody asks for my blue”).

**බලන්න:** කවුරුහරි පෙන්ගුවින්ලගේ board එකේ පේළි දෙකක් පටලවගන්නවා (“--sign 20px. අයියෝ!”). Sign එක අහනවා, උත්තරයක් එනවා, ඒත් ඒකෙන් වැඩක් නැහැ (“ඒක පාටක් නෙවෙයි! ✗”). Plan B එක? ඒක තියෙන්නේ කවුරුත් උත්තර දෙන්නේ නැති වෙලාවට විතරයි (“උත්තරයක් නේ, අළු නෑ”). දොරකඩ board එකේ හොඳ නිල් එකක් තියෙනවා, ඒත් ඒකත් ගන්නේ නැහැ (“මගේ නිල් එක කාටවත් එපා”).

#### Beginner

**In simple words**

You ask the board for a colour. It says: “Twenty!” Twenty? That’s not a colour! But you did get an answer, so you don’t ask anyone else. And now you’ve got no colour at all.

**Like in real life**

You ask what’s for lunch, and somebody says “Tuesday”. You did get an answer, but you’re still hungry.

**සරලව කිව්වොත්**

ඔයා board එකෙන් පාටක් අහනවා. ඒක කියනවා: “විස්සයි!” විස්සයි? ඒක පාටක් නෙවෙයි නේ! ඒත් ඔයාට උත්තරයක් ලැබුණා, ඒ නිසා වෙන කාගෙන්වත් අහන්නේ නැහැ. දැන් ඔයාට පාටක්ම නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා අහනවා දවල්ට කන්න මොනවද කියලා, කවුරුහරි කියනවා “අඟහරුවාදා”. උත්තරයක් නම් ලැබුණා, ඒත් බඩගිනියි.

#### Advanced

**How it works**

- **A fallback is for missing values, and not for wrong ones.** With --sign: 20px, var(--sign, gray) wasn’t grey, but transparent (tried out).
- **The browser notices it too late.** When it reads the rule, it can’t know yet what will be on the board. So it keeps the line, and throws away the ones before it (tried out, W3C).
- **That’s different from a normal mistake.** With background-color: 20px, the line before it counted, and the sign was blue. With the variable, that line before it didn’t help (tried out).
- **What’s left is the value without any rule.** For a background, that’s transparent. Text takes the colour from the element around it (tried out, W3C).
- **The name for it** is “invalid at computed-value time” (W3C).

**Example**

_An answer that isn’t a colour_

```
const isColour = (v) =>
  ["blue", "gray"].includes(v);
const paint = (found, plan) => {
  const v = found ?? plan;
  return isColour(v) ? v : "none";
};

paint(undefined, "gray"); // "gray"
paint("20px", "gray"); // "none"
```

**මෙය වැඩ කරන හැටි**

- **Fallback එකක් තියෙන්නේ නැති values වලට, වැරදි ඒවාට නෙවෙයි:** --sign: 20px තියෙනකොට, var(--sign, gray) අළු වුණේ නැහැ, විනිවිද පෙනුණා (try කරලා බැලුවා, W3C).
- **Browser එකට ඒක තේරෙන්නේ පරක්කු වෙලා:** Rule එක කියවනකොට, board එකේ මොනවා තියෙයිද කියලා ඒක තාම දන්නේ නැහැ. ඒ නිසා ඒ පේළිය තියාගෙන, ඊට කලින් තිබුණ ඒවා අයින් කරනවා (try කරලා බැලුවා, W3C).
- **සාමාන්‍ය වැරැද්දක් වෙනස්:** background-color: 20px දැම්මාම, ඊට කලින් තිබුණ පේළිය වැඩ කළා, sign එක නිල් වුණා. Variable එකත් එක්ක නම් ඒ කලින් පේළියෙන් වැඩක් වුණේ නැහැ (try කරලා බැලුවා).
- **ඉතුරු වෙන්නේ rule එකක්වත් නැති වෙලාවේ තියෙන value එක:** Background එකකට ඒක විනිවිද පේන එක. අකුරු නම් වටේ තියෙන element එකේ පාට ගන්නවා (try කරලා බැලුවා, W3C).
- **මේකට කියන නම:** “invalid at computed-value time” (W3C).

**උදාහරණය**

_පාටක් නොවෙන උත්තරයක්_

```
const isColour = (v) =>
  ["blue", "gray"].includes(v);
const paint = (found, plan) => {
  const v = found ?? plan;
  return isColour(v) ? v : "none";
};

paint(undefined, "gray"); // "gray"
paint("20px", "gray"); // "none"
```

_Words to know:_ Fallback value, Computed value · _Message:_ The answer: 20 pixels

---

### 2. Checked before it counts · ගණන් ගන්න කලින් check කරනවා

**Watch:** Kai puts up a rule (“--sign must be a colour”). Now the nonsense on the penguins’ board is crossed out (“20px? doesn’t count”). So it’s as if nothing were there, and the question goes on to the entrance (“then take my blue”). The sign has a colour again (“blue, and not bare ✓”).

**බලන්න:** Kai නීතියක් ගහනවා (“--sign පාටක්ම වෙන්න ඕන”). දැන් පෙන්ගුවින්ලගේ board එකේ විකාරෙට ඉරක් ගහලා (“20px? ගණන් ගන්නේ නෑ”). ඒ කියන්නේ එතන මුකුත් නැහැ වගේ, ඒ නිසා ප්‍රශ්නය දොරකඩට යනවා (“එහෙනම් මගේ නිල් එක”). Sign එකට ආයෙත් පාටක් තියෙනවා (“හිස් නෑ, නිල් ✓”).

#### Beginner

**In simple words**

Now a guard stands next to every board. The guard says: “Only colours here!” “Twenty” is crossed out. So you walk on to the big board, and it says “blue”. Phew!

**Like in real life**

A coin machine gives you back a button. It only takes real coins.

**සරලව කිව්වොත්**

දැන් හැම board එකක් ළඟම මුරකාරයෙක් ඉන්නවා. එයා කියනවා: “මෙතන පාට විතරයි!” “විස්සයි” එකට ඉරක් ගහනවා. ඒ නිසා ඔයා ලොකු board එකට යනවා, ඒකේ තියෙනවා “නිල්”. හප්පා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කාසි දාන machine එකකට බොත්තමක් දැම්මොත්, ඒක ආපහු එනවා. ඒක ගන්නේ ඇත්ත කාසි විතරයි.

#### Advanced

**How it works**

- **With a type, the browser checks the value on the board.** Nonsense in the house didn’t count, and the value from further out stayed (tried out).
- **If there’s nothing further out,** the first value from the rule counts. With inherits: false, that’s always so (tried out).
- **It doesn’t get louder.** There’s still no message, but the page stays usable (tried out).
- **Where is it worth it?** For values that come from outside: from a program, from another team, or from a theme that somebody else writes (general).
- **You can also check in JavaScript.** CSS.supports("color", value) says whether something is a colour, before you write it on the board (tried out).

**Example**

_Only a real colour counts_

```
const ok = (v) => v === "blue";
const house = "20px";
const zoo = "blue";

[house, zoo].find(ok) ?? "gray";
// "blue"
```

**මෙය වැඩ කරන හැටි**

- **Type එකක් තියෙනකොට browser එක board එකේ value එක check කරනවා:** ගේ ඇතුළේ විකාරය ගණන් ගත්තේ නැහැ, එළියේ තිබුණ value එක එහෙමම තිබුණා (try කරලා බැලුවා).
- **එළියෙත් මුකුත් නැත්නම්,** වැඩ කරන්නේ නීතියේ මුල් value එක. inherits: false දැම්මොත්, හැමවෙලේම එහෙමයි (try කරලා බැලුවා).
- **සද්දයක් නම් එන්නේ නැහැ:** තාමත් message එකක් නැහැ, ඒත් page එක පාවිච්චි කරන්න පුළුවන් (try කරලා බැලුවා).
- **මේක වටින්නේ කොහෙද?** එළියෙන් එන values වලට: program එකකින්, වෙන team එකකින්, නැත්නම් වෙන කෙනෙක් ලියන theme එකකින් (general).
- **JavaScript වලිනුත් check කරන්න පුළුවන්:** Board එකේ ලියන්න කලින්, CSS.supports("color", value) එකෙන් ඒක පාටක්ද කියලා කියනවා (try කරලා බැලුවා).

**උදාහරණය**

_ගණන් ගන්නේ ඇත්ත පාටක් විතරයි_

```
const ok = (v) => v === "blue";
const house = "20px";
const zoo = "blue";

[house, zoo].find(ok) ?? "gray";
// "blue"
```

_Words to know:_ Registered custom property, Inheritance · _Message:_ A rule: the sign is a colour

---

## Scenario: The whole zoo looks up · මුළු zoo එකම උඩ බලනවා

A slider is meant for one sign. But 10,000 have to check, again and again.

Slider එක තියෙන්නේ එක sign එකකට. ඒත් 10,000කට බලන්න වෙනවා, ආයෙ ආයෙත්.

### 1. Everybody looks up · හැමෝම උඩ බලනවා

**Watch:** The page has become huge. Mia drags a slider that only belongs to one sign (“it’s just for one sign”). But it writes on the board at the entrance, again and again (“then I tell everybody”). And because everybody could need it, everybody has to check (“10,000 of us look up!”). That takes a moment each time, and the slider can’t keep up (“so I’m stuttering”).

**බලන්න:** Page එක දැන් හරිම ලොකුයි. Mia අදින slider එක එක sign එකකට විතරයි (“මේක එක sign එකකට”). ඒත් ඒක ලියන්නේ දොරකඩ board එකේ, ආයෙ ආයෙත් (“මම හැමෝටම කියනවා”). ඒක ඕනම කෙනෙකුට ඕන වෙන්න පුළුවන් නිසා, හැමෝටම බලන්න වෙනවා (“10,000ක්ම උඩ බලනවා!”). ඒකට හැම පාරම ටිකක් වෙලා යනවා, slider එකට ඒ වේගෙන් යන්න බැහැ (“මම හිර වෙවී යන්නේ”).

#### Beginner

**In simple words**

You want to tell one penguin something. But you shout it through the loudspeaker. Now the whole zoo stops and listens: the lions, the monkeys, and everybody else. And you shout again, and again. Phew, that’s tiring!

**Like in real life**

A phone call for one person, but it rings in the whole house.

**සරලව කිව්වොත්**

ඔයාට එක පෙන්ගුවින් කෙනෙකුට දෙයක් කියන්න ඕන. ඒත් ඔයා ඒක කියන්නේ loudspeaker එකෙන්. දැන් මුළු zoo එකම නැවතිලා අහනවා: සිංහයෝ, වඳුරෝ, අනිත් ඔක්කොම. ඔයා ආයෙත් කෑ ගහනවා, ආයෙත්. හප්පේ, මහන්සියි!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක්කෙනෙකුට එන call එකක්, ඒත් මුළු ගෙදරම ring වෙනවා.

#### Advanced

**How it works**

- **The value is passed on to everybody.** On a page with 10,000 signs, one change on :root took 8 to 10 milliseconds, although only one sign used it (tried out).
- **That adds up while dragging.** At 60 pictures a second, there are about 16.7 milliseconds for everything (worked out). On a slow phone, it takes longer (general).
- **For a single change, it doesn’t matter.** Nobody notices 10 milliseconds when the theme changes (general).
- **The numbers depend on the computer.** What counts is the comparison with the next step.

**Example**

_Milliseconds in one picture_

```
const frame = 1000 / 60;
const write = 10;

Math.round(frame); // 17
Math.round(frame - write); // 7
```

**මෙය වැඩ කරන හැටි**

- **Value එක හැමෝටම යනවා:** Signs 10,000ක් තියෙන page එකක, ඒක පාවිච්චි කළේ එක sign එකක් වුණත්, :root එකේ එක වෙනසකට milliseconds 8ක් 10ක් ගියා (try කරලා බැලුවා).
- **අදිනකොට ඒක එකතු වෙනවා:** තත්පරේකට පින්තූර 60ක් නම්, එකකට හැමදේටම තියෙන්නේ milliseconds 16.7ක් විතර (ගණන් හදලා). Slow phone එකක ඊට වඩා වෙලා යනවා (general).
- **එක වෙනසකට නම් ප්‍රශ්නයක් නැහැ:** Theme එක මාරු වෙනකොට milliseconds 10ක් කාටවත් දැනෙන්නේ නැහැ (general).
- **අංක computer එකෙන් computer එකට වෙනස්:** වැදගත් ඊළඟ step එකත් එක්ක සංසන්දනය කරන එක.

**උදාහරණය**

_එක පින්තූරෙකට milliseconds_

```
const frame = 1000 / 60;
const write = 10;

Math.round(frame); // 17
Math.round(frame - write); // 7
```

_Words to know:_ Inheritance, Frame · _Message:_ The slider writes, again and again

---

### 2. Write it close by · ළඟින්ම ලියන්න

**Watch:** This time, the slider writes on the board right next to the sign (“I’ll write it close by”). That board is only for the penguin house (“just for us in here”). So the others don’t have to check (“only one looks up ✓”). At the entrance, it’s peaceful again (“nice and quiet up here”), and the slider runs smoothly (“no more stutter ✓”).

**බලන්න:** මේ පාර slider එක ලියන්නේ sign එක ළඟම තියෙන board එකේ (“මම ළඟින්ම ලියනවා”). ඒ board එක පෙන්ගුවින්ලගේ ගෙදරට විතරයි (“මේක අපිට විතරයි”). ඒ නිසා අනිත් අයට බලන්න ඕන නැහැ (“බලන්නේ එක්කෙනයි ✓”). දොරකඩ ආයෙත් නිස්කලංකයි (“දැන් උඩ නිස්කලංකයි”), slider එක ලස්සනට යනවා (“දැන් හිර වෙන්නේ නෑ ✓”).

#### Beginner

**In simple words**

You walk over to the penguin and whisper it into its ear. Only the penguin looks up. The lions keep on sleeping. And you can whisper as often as you like.

**Like in real life**

You put a note on one desk, and not on the notice board of the whole school.

**සරලව කිව්වොත්**

ඔයා පෙන්ගුවින් ළඟටම ගිහින් එයාගේ කනට කොඳුරනවා. උඩ බලන්නේ ඒ පෙන්ගුවින් විතරයි. සිංහයෝ දිගටම නිදි. ඔයාට ඕන තරම් කොඳුරන්නත් පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා කොළයක් තියන්නේ එක මේසයක් උඩ, මුළු ඉස්කෝලෙම notice board එකේ නෙවෙයි.

#### Advanced

**How it works**

- **Write a value as close as possible to where it’s used.** On the penguin house, or right on the sign, the same change took less than 0.1 milliseconds. We couldn’t measure it any more (tried out).
- **Or don’t pass it on.** With inherits: false in an @property rule, a change on :root was just as fast. But then the signs only get the first value from the rule, unless they ask for it with inherit (tried out).
- **This is for values that change all the time:** while dragging, scrolling, or following the mouse (general).
- **For whole-page settings, :root is still right** (general).
- **Measure before you move anything.** The browser’s tools show how long the styles take (general). See CSS-in-JS, step 6, for a bar that does this.

**Example**

_How many have to look up_

```
const root = 10000;
const house = 1;
const moves = 60;

root * moves; // 600000
house * moves; // 60
```

**මෙය වැඩ කරන හැටි**

- **Value එකක් ලියන්න ඒක පාවිච්චි කරන තැනට පුළුවන් තරම් ළඟින්:** පෙන්ගුවින් ගෙදරට, නැත්නම් sign එකටම ලිව්වාම, ඒ වෙනසටම ගියේ milliseconds 0.1කටත් අඩුවෙන්. අපිට ඒක මනින්නවත් බැරි වුණා (try කරලා බැලුවා).
- **නැත්නම් ඒක ඇතුළට යවන්න එපා:** @property rule එකක inherits: false දැම්මාම, :root එකේ වෙනසකුත් ඒ වගේම ඉක්මනයි. ඒත් එතකොට signs වලට එන්නේ නීතියේ මුල් value එක විතරයි, ඒවා inherit කියලා ඉල්ලුවේ නැත්නම් (try කරලා බැලුවා).
- **මේක හැමවෙලේම මාරු වෙන values වලට:** අදිනකොට, scroll කරනකොට, නැත්නම් mouse එක පස්සේ යනකොට (general).
- **මුළු page එකේම settings වලට නම්:** :root එක තාමත් හරිම තැන (general).
- **මුකුත් මාරු කරන්න කලින් මනින්න:** Styles වලට කොච්චර වෙලා යනවද කියලා browser එකේ tools පෙන්නනවා (general). මේක කරන bar එකක් CSS-in-JS, step 6 එකේ තියෙනවා.

**උදාහරණය**

_කී දෙනෙක් උඩ බලනවද_

```
const root = 10000;
const house = 1;
const moves = 60;

root * moves; // 600000
house * moves; // 60
```

_Words to know:_ Registered custom property, Frame · _Message:_ The slider writes close to the sign

---

## Parts of the scene

### Zoo board (zoo)

|                   | English                                                                                                                                                                                                                | සිංහල                                                                                                                                                                      |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | For the whole zoo                                                                                                                                                                                                      | මුළු zoo එකටම                                                                                                                                                               |
| Simple summary    | The big board at the entrance. What’s on it counts for the whole zoo.                                                                                                                                                  | දොරකඩ තියෙන ලොකු board එක. ඒකේ තියෙන දේ මුළු zoo එකටම වැඩ.                                                                                                                     |
| Like in real life | Like the board in the kitchen: everybody in the family can read it.                                                                                                                                                    | හරියට කුස්සියේ board එක වගේ: ගෙදර හැමෝටම ඒක කියවන්න පුළුවන්.                                                                                                                       |
| What it does      | Says which colour the signs have; Answers everybody who has no board closer by                                                                                                                                         | Signs මොන පාටද කියලා කියනවා; ළඟින් board එකක් නැති හැමෝටම උත්තර දෙනවා                                                                                                            |
| Talks to          | Zoo page; Penguin house board                                                                                                                                                                                          | Zoo page; Penguin house board                                                                                                                                             |
| Technical summary | The variables on :root. Every element inherits them, unless there’s a value closer by.                                                                                                                                 | :root එකේ තියෙන variables. ළඟින් value එකක් නැත්නම්, හැම element එකකටම උරුම වෙන්නේ මේවා.                                                                                          |
| How it works      | An element without a value of its own takes the one from the element around it, and so on, up to :root. When a value has var() in it, that’s filled in right here, before it’s passed on. That’s what step 4 is about. | තමන්ගේම value එකක් නැති element එකක් ඒක වටේ තියෙන element එකෙන් ගන්නවා, එහෙම :root එක වෙනකම්ම. Value එකක var() එකක් තිබ්බොත්, ඒක පුරවන්නේ මෙතනදීමයි, ඇතුළට යවන්න කලින්. Step 4 එකේ තියෙන්නේ ඒක. |
| Responsibilities  | Keep the values for the whole page; Pass them on to everything inside                                                                                                                                                  | මුළු page එකේම values තියාගන්නවා; ඇතුළේ තියෙන ඔක්කොටම ඒවා යවනවා                                                                                                                  |
| Inputs            | Values from the CSS file; Values from a program                                                                                                                                                                        | CSS file එකෙන් එන values; Program එකකින් එන values                                                                                                                           |
| Outputs           | Values for the signs                                                                                                                                                                                                   | Signs වලට values                                                                                                                                                          |
| Examples          | --sign: blue                                                                                                                                                                                                           | --sign: blue                                                                                                                                                              |
| Advantages        | One line changes the whole page                                                                                                                                                                                        | එක පේළියකින් මුළු page එකම මාරු වෙනවා                                                                                                                                           |
| Limitations       | A change that comes again and again makes everybody check                                                                                                                                                              | ආයෙ ආයෙත් එන වෙනසකදී හැමෝටම බලන්න වෙනවා                                                                                                                                      |
| Technologies      | CSS custom properties, :root                                                                                                                                                                                           |                                                                                                                                                                           |

### Penguin house board (house)

|                   | English                                                                                                                                           | සිංහල                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Only in there                                                                                                                                     | ඒ ඇතුළට විතරයි                                                                                                               |
| Simple summary    | A small board on the penguins’ house. It only counts in there.                                                                                    | පෙන්ගුවින්ලගේ ගෙදර තියෙන පොඩි board එකක්. ඒක වැඩ ඒ ඇතුළට විතරයි.                                                                    |
| Like in real life | Like bedtime at Grandma’s: in her house, her rules count.                                                                                         | හරියට ආච්චිලාගේ ගෙදර නිදාගන්න වෙලාව වගේ: එයාගේ ගෙදර එයාගේ නීති.                                                                  |
| What it does      | Has its own colour for the penguins; Passes a question on when it has no answer                                                                   | පෙන්ගුවින්ලට වෙනම පාටක් තියාගන්නවා; උත්තරයක් නැති ප්‍රශ්න එළියට යවනවා                                                                  |
| Talks to          | Zoo page; Zoo board                                                                                                                               | Zoo page; Zoo board                                                                                                       |
| Technical summary | The same variables with other values, on an element further in. They count for that element, and for everything inside it.                        | ඒ variables ම, වෙන values එක්ක, ඇතුළේ තියෙන element එකක. ඒවා වැඩ ඒ element එකටයි, ඒක ඇතුළේ තියෙන ඔක්කොටයි.                        |
| How it works      | It only needs the values that are different. For all the others, the value from further out counts. Signs outside the house don’t see this board. | ඒකේ තියෙන්න ඕන වෙනස් values විතරයි. අනිත් ඔක්කොටම වැඩ කරන්නේ එළියේ තියෙන value එක. ගෙදරට එළියේ තියෙන signs වලට මේ board එක පේන්නේ නැහැ. |
| Responsibilities  | Keep what’s different in here                                                                                                                     | මේ ඇතුළේ වෙනස් දේ තියාගන්නවා                                                                                                  |
| Inputs            | Values from the CSS file; Values from a program                                                                                                   | CSS file එකෙන් එන values; Program එකකින් එන values                                                                           |
| Outputs           | Values for the signs in the house                                                                                                                 | ගෙදර ඇතුළේ signs වලට values                                                                                                |
| Examples          | .house { --sign: orange }                                                                                                                         | .house { --sign: orange }                                                                                                 |
| Advantages        | One place can look different, and the rules stay the same                                                                                         | එක තැනක් වෙනස් විදිහට පේන්න පුළුවන්, rules එහෙමමයි                                                                                 |
| Limitations       | A sum from further out doesn’t notice the new number in here                                                                                      | එළියේ තියෙන sum එකකට මෙතන අලුත් අංකය තේරෙන්නේ නැහැ                                                                             |
| Technologies      | CSS custom properties, Inheritance                                                                                                                |                                                                                                                           |

### Zoo page (page)

|                   | English                                                                                                                                             | සිංහල                                                                                                  |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Kind              | The signs that ask                                                                                                                                  | අහන signs                                                                                             |
| Simple summary    | The page with the signs. Each one looks at the nearest board.                                                                                       | Signs තියෙන page එක. හැම එකක්ම බලන්නේ ළඟම තියෙන board එක.                                                 |
| Like in real life | Like children who first ask at home, and only then next door.                                                                                       | හරියට මුලින්ම ගෙදරින් අහලා, ඊට පස්සේ එහා ගෙදරින් අහන ළමයි වගේ.                                                  |
| What it does      | Shows the signs; Asks the nearest board                                                                                                             | Signs පෙන්නනවා; ළඟම board එකෙන් අහනවා                                                                   |
| Talks to          | Zoo board; Penguin house board                                                                                                                      | Zoo board; Penguin house board                                                                        |
| Technical summary | The elements of the page. Which box is inside which decides where a value comes from.                                                               | Page එකේ elements. Value එකක් එන්නේ කොහෙන්ද කියලා තීරණය වෙන්නේ මොන පෙට්ටිය මොකක් ඇතුළෙද කියන එකෙන්.               |
| How it works      | Through the lens in step 2, you can see the boxes: the page, the penguin house and the sign in it. Where something is on the screen doesn’t matter. | Step 2 දී lens එකෙන් පෙට්ටි පේනවා: page එක, පෙන්ගුවින් ගෙදර, ඒක ඇතුළේ sign එක. Screen එකේ තියෙන තැන වැදගත් නැහැ. |
| Responsibilities  | Show the signs with their look                                                                                                                      | Signs, look එකත් එක්ක පෙන්නනවා                                                                           |
| Inputs            | The rule for the signs; Values from the nearest board                                                                                               | Signs වල rule එක; ළඟම board එකෙන් එන values                                                            |
| Outputs           | What visitors see                                                                                                                                   | Visitors ලට පේන දේ                                                                                    |
| Examples          | \<section class="house">                                                                                                                            | \<section class="house">                                                                              |
| Advantages        | Can change its look while it’s open                                                                                                                 | ඇරලා තියෙද්දීම look එක මාරු කරන්න පුළුවන්                                                                     |
| Limitations       | Doesn’t say anything when a value is wrong                                                                                                          | Value එකක් වැරදුණාම මුකුත් කියන්නේ නැහැ                                                                      |
| Technologies      | HTML, CSS                                                                                                                                           |                                                                                                       |

### Board rules (rules)

|                   | English                                                                                                                                   | සිංහල                                                                                                                       |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Kind              | What may be on a board                                                                                                                    | Board එකේ ලියන්න පුළුවන් දේ                                                                                                     |
| Simple summary    | A note that says what may be written on a board.                                                                                          | Board එකක ලියන්න පුළුවන් මොනවද කියලා කියන කොළයක්.                                                                                  |
| Like in real life | Like a form that says “cm” next to the box for your height.                                                                               | හරියට උස ලියන පෙට්ටිය ළඟ “cm” කියලා තියෙන form එකක් වගේ.                                                                          |
| What it does      | Says what kind of thing a value is; Keeps nonsense away                                                                                   | Value එක මොන වගේ දෙයක්ද කියලා කියනවා; විකාර ඈත් කරලා තියනවා                                                                      |
| Talks to          | Zoo board                                                                                                                                 | Zoo board                                                                                                                  |
| Technical summary | An @property rule. It gives a variable a type and a first value, and says whether it’s inherited.                                         | @property rule එකක්. ඒකෙන් variable එකකට type එකකුයි මුල් value එකකුයි දෙනවා, ඒක උරුම වෙනවද කියලත් කියනවා.                             |
| How it works      | Without it, a value is only a row of characters. With a type, the browser can check a value, work it out, and glide from one to the next. | මේක නැත්නම් value එකක් කියන්නේ නිකම් අකුරු පේළියක්. Type එකක් තියෙනකොට browser එකට ඒක check කරන්නත්, ගණන් හදන්නත්, එකකින් අනිකට හෙමින් යන්නත් පුළුවන්. |
| Responsibilities  | Give the type; Give the first value; Say whether it’s inherited                                                                           | Type එක දෙනවා; මුල් value එක දෙනවා; උරුම වෙනවද කියලා කියනවා                                                                     |
| Inputs            | A decision by the people who build the page                                                                                               | Page එක හදන අයගේ තීරණයක්                                                                                                     |
| Outputs           | Checked values                                                                                                                            | Check කරපු values                                                                                                           |
| Examples          | syntax: "\<length>"                                                                                                                       | syntax: "\<length>"                                                                                                        |
| Advantages        | Nonsense doesn’t count any more; Values can change smoothly                                                                               | විකාර ආයේ ගණන් ගන්නේ නැහැ; Values හෙමින් මාරු වෙන්න පුළුවන්                                                                          |
| Limitations       | Older browsers skip it; A fallback in var() isn’t used any more                                                                           | පරණ browsers මේක මඟ අරිනවා; var() එකේ fallback එක ආයේ ගන්නේ නැහැ                                                             |
| Technologies      | @property, CSS.registerProperty()                                                                                                         |                                                                                                                            |

### Slider (slider)

|                   | English                                                                                                                                                         | සිංහල                                                                                                                                            |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Writes on a board                                                                                                                                               | Board එකක ලියනවා                                                                                                                                 |
| Simple summary    | You push it, and it writes a new number on a board.                                                                                                             | ඔයා ඒක තල්ලු කරනවා, ඒක board එකක අලුත් අංකයක් ලියනවා.                                                                                                 |
| Like in real life | Like the knob on the radio: you turn it, and everybody hears it.                                                                                                | හරියට radio එකේ බොත්තම වගේ: ඔයා ඒක කරකවනවා, හැමෝටම ඒක ඇහෙනවා.                                                                                     |
| What it does      | Writes a new size on a board; Can read what’s on it                                                                                                             | Board එකක අලුත් size එකක් ලියනවා; ඒකේ තියෙන දේ කියවන්නත් පුළුවන්                                                                                           |
| Talks to          | Zoo board; Penguin house board                                                                                                                                  | Zoo board; Penguin house board                                                                                                                  |
| Technical summary | A little JavaScript that sets a variable while the page is open, and can read it back.                                                                          | Page එක ඇරලා තියෙද්දී variable එකක් දාන, ආපහු කියවන්නත් පුළුවන් පොඩි JavaScript එකක්.                                                                        |
| How it works      | It calls setProperty on the element with the board. The rules in the CSS file stay as they are. Which element it chooses decides how many others have to check. | Board එක තියෙන element එකේ setProperty call කරනවා. CSS file එකේ rules තිබුණ විදිහටමයි. තව කී දෙනෙක්ට බලන්න වෙනවද කියලා තීරණය වෙන්නේ ඒක තෝරගන්න element එකෙන්. |
| Responsibilities  | Set a value; Read a value                                                                                                                                       | Value එකක් දානවා; Value එකක් කියවනවා                                                                                                               |
| Inputs            | What somebody does with the mouse or a finger                                                                                                                   | කෙනෙක් mouse එකෙන් නැත්නම් ඇඟිල්ලෙන් කරන දේ                                                                                                            |
| Outputs           | A new value on a board                                                                                                                                          | Board එකකට අලුත් value එකක්                                                                                                                        |
| Examples          | setProperty("--size", "24px")                                                                                                                                   | setProperty("--size", "24px")                                                                                                                   |
| Advantages        | The look stays in the CSS                                                                                                                                       | Look එක CSS එකේමයි                                                                                                                               |
| Limitations       | Nobody checks what it writes                                                                                                                                    | ඒක ලියන දේ කවුරුත් check කරන්නේ නැහැ                                                                                                                 |
| Technologies      | setProperty(), getComputedStyle(), React’s style                                                                                                                |                                                                                                                                                 |

### Sign rule (rule)

|                   | English                                                                                                                                                                                        | සිංහල                                                                                                                                                                               |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Where to look                                                                                                                                                                                  | බලන්න ඕන තැන                                                                                                                                                                        |
| Simple summary    | The sentence for all signs: “Look at the board!”                                                                                                                                               | Signs ඔක්කොටම තියෙන වාක්‍යය: “Board එක බලන්න!”                                                                                                                                         |
| Like in real life | Like “wear what fits the weather”: the sentence stays the same, and the weather changes.                                                                                                       | හරියට “කාලගුණේට හරියන විදිහට අඳින්න” වගේ: වාක්‍යය එකමයි, කාලගුණේ මාරු වෙනවා.                                                                                                                  |
| What it does      | Tells the signs where to look; Can have a plan B                                                                                                                                               | බලන්න ඕන තැන signs වලට කියනවා; Plan B එකක් තියෙන්නත් පුළුවන්                                                                                                                                |
| Talks to          | Zoo page                                                                                                                                                                                       | Zoo page                                                                                                                                                                           |
| Technical summary | A normal CSS rule with var(). It names a variable, and can give a fallback.                                                                                                                    | var() තියෙන සාමාන්‍ය CSS rule එකක්. ඒක variable එකක නම කියනවා, fallback එකක් දෙන්නත් පුළුවන්.                                                                                                |
| How it works      | The browser only fills in the value when it knows which element it’s for. So one rule can give every sign another colour. If the value doesn’t fit then, the whole line is lost for that sign. | Browser එක value එක පුරවන්නේ ඒක මොන element එකටද කියලා දන්නකොට. ඒ නිසා එකම rule එකෙන් හැම sign එකකටම වෙන වෙන පාටක් දෙන්න පුළුවන්. එතකොට value එක ගැළපුණේ නැත්නම්, ඒ sign එකට මුළු පේළියම නැති වෙනවා. |
| Responsibilities  | Name the variable; Give a fallback; Do the sum, if there is one                                                                                                                                | Variable එකේ නම කියනවා; Fallback එකක් දෙනවා; Sum එකක් තියෙනවා නම් ඒක හදනවා                                                                                                              |
| Inputs            | Values from the boards                                                                                                                                                                         | Boards වලින් එන values                                                                                                                                                               |
| Outputs           | The look of the signs                                                                                                                                                                          | Signs පේන විදිහ                                                                                                                                                                      |
| Examples          | background: var(--sign, gray)                                                                                                                                                                  | background: var(--sign, gray)                                                                                                                                                      |
| Advantages        | Stays the same when the colours change                                                                                                                                                         | පාට මාරු වුණත් මේක එහෙමමයි                                                                                                                                                             |
| Limitations       | You can’t see the colour in the rule itself; Doesn’t work in the condition of a media query                                                                                                    | Rule එකේම පාට පේන්නේ නැහැ; Media query එකක කොන්දේසියේ වැඩ කරන්නේ නැහැ                                                                                                                  |
| Technologies      | var(), calc()                                                                                                                                                                                  |                                                                                                                                                                                    |

## Words to know

| Term                       | English                                                                                                       | සිංහල                                                                                         |
| -------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Build time                 | The moment when your code is turned into the finished website, before anybody visits it.                      | කවුරුවත් website එකට එන්න කලින්, ඔයාගේ code එක ඉවර website එකක් කරන වෙලාව.                          |
| Cascade                    | How the browser decides which rule wins when several want the same thing.                                     | Rules කිහිපයකට එකම දේ ඕන වුණාම, දිනන්නේ මොකක්ද කියලා browser එක තීරණය කරන විදිහ.                       |
| Computed value             | What’s left of a value once the browser has filled everything in for one element. That’s what gets passed on. | එක element එකකට browser එක ඔක්කොම පිරෙව්වට පස්සේ ඉතුරු වෙන value එක. ඇතුළට යන්නේ ඒක.                 |
| CSS variable               | A value with a name, such as --sign. Rules read it with var(). It’s also called a custom property.            | නමක් තියෙන value එකක්, --sign වගේ. Rules ඒක කියවන්නේ var() එකෙන්. Custom property කියලත් කියනවා.      |
| Custom property API        | The JavaScript functions that write and read CSS variables, such as setProperty and getPropertyValue.         | CSS variables ලියන්නයි කියවන්නයි තියෙන JavaScript functions, setProperty සහ getPropertyValue වගේ.   |
| Design token               | A design decision with a name, such as the brand colour.                                                      | නමක් තියෙන design තීරණයක්, brand එකේ පාට වගේ.                                                    |
| Fallback value             | The value after the comma in var(). It’s used when the variable has no value.                                 | var() එකේ කොමාවෙන් පස්සේ තියෙන value එක. ඒක ගන්නේ variable එකට value එකක් නැති වෙලාවට.             |
| Frame                      | One of the many still pictures that make up a movement on the screen. Often, there are 60 a second.           | Screen එකේ චලනයක් හැදෙන නිශ්චල පින්තූර ගොඩෙන් එකක්. ගොඩක් වෙලාවට තත්පරේකට 60ක්.                         |
| Inheritance                | An element takes over a value from the element around it, if it has none of its own.                          | තමන්ගේම value එකක් නැති element එකක්, ඒක වටේ තියෙන element එකේ value එක ගන්න එක.                   |
| Inline style               | CSS that’s written right on one element, in its style attribute.                                              | එක element එකකම, ඒකේ style attribute එකේ ලියන CSS.                                            |
| Media query                | A question in CSS, such as: is the screen wide enough? The rules inside only count if the answer is yes.      | CSS එකේ අහන ප්‍රශ්නයක්, screen එක පළල ඇතිද වගේ. උත්තරේ “ඔව්” නම් විතරයි ඒක ඇතුළේ තියෙන rules වැඩ කරන්නේ. |
| Registered custom property | A CSS variable with a type and a first value, made with @property.                                            | @property එකෙන් හදපු, type එකකුයි මුල් value එකකුයි තියෙන CSS variable එකක්.                           |
| Root element               | The outermost element of a page. In CSS, it’s called :root.                                                   | Page එකේ එළියෙන්ම තියෙන element එක. CSS වලදී ඒකට කියන්නේ :root.                                    |
| Theme                      | A set of colours and other values that gives the whole page its look, such as light or dark.                  | මුළු page එකටම ඒකේ look එක දෙන පාට සහ අනිත් values ටික, light නැත්නම් dark වගේ.                     |
| Transition                 | A change from one value to the next that takes a little time, instead of happening at once.                   | Value එකක් එක පාරටම නෙවෙයි, ටික වෙලාවක් අරන් ඊළඟ එකට මාරු වෙන එක.                                  |

## Message captions

| Message       | English                             | සිංහල                           |
| ------------- | ----------------------------------- | ------------------------------ |
| ask-sign      | A sign asks for its colour          | Sign එකක් එයාගේ පාට අහනවා       |
| say-blue      | The answer: blue                    | උත්තරේ: blue                    |
| say-orange    | The answer: orange                  | උත්තරේ: orange                  |
| rule-reads    | The rule for the signs              | Signs වල rule එක               |
| rule-fallback | The rule, with a plan B             | Rule එක, plan B එකත් එක්ක        |
| ask-gap       | A sign asks for its gap             | Sign එකක් එයාගේ gap එක අහනවා    |
| say-gap       | The sum, with the 4 filled in       | Sum එක, 4 දාලා                 |
| say-gap-10    | The sum, with the 10 filled in      | Sum එක, 10 දාලා                |
| write-24      | The slider writes 24 pixels         | Slider එක pixels 24 ලියනවා      |
| write-32      | The slider writes 32 pixels         | Slider එක pixels 32 ලියනවා      |
| say-24        | The new size: 24 pixels             | අලුත් size එක: pixels 24         |
| say-32        | The new size: 32 pixels             | අලුත් size එක: pixels 32         |
| read-size     | The slider reads the board          | Slider එක board එක කියවනවා      |
| register-size | A rule: the size is a length        | නීතියක්: size එක දිගක්              |
| register-sign | A rule: the sign is a colour        | නීතියක්: sign එක පාටක්             |
| rule-media    | A media query that asks the board   | Board එකෙන් අහන media query එකක් |
| rule-glued    | A number with the unit stuck on     | අංකයක්, unit එක අලවලා           |
| rule-times    | A number, times one pixel           | අංකයක්, එක pixel එකකින් වැඩි කරලා  |
| say-nonsense  | The answer: 20 pixels               | උත්තරේ: pixels 20               |
| write-many    | The slider writes, again and again  | Slider එක ලියනවා, ආයෙ ආයෙත්      |
| say-many      | A new size, again and again         | අලුත් size එකක්, ආයෙ ආයෙත්         |
| write-near    | The slider writes close to the sign | Slider එක sign එක ළඟින්ම ලියනවා   |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English                  | සිංහල                   |
| --------------- | ------------------------ | ---------------------- |
| which-colour    | which colour am I?       | මම මොන පාටද?           |
| is-blue         | --sign is blue           | --sign කියන්නේ blue      |
| look-there      | look at the board        | board එක බලන්න          |
| all-blue        | blue, all of us ✓        | අපි ඔක්කොම නිල් ✓          |
| today-orange    | today, it’s orange       | අද නම් orange           |
| all-orange      | one line, all orange ✓   | එක පේළියෙන් orange ✓     |
| no-change       | I didn’t change at all   | මම වෙනස් වුණේම නෑ        |
| orange-here     | orange in here, please   | මෙතන නම් orange         |
| who-is-nearest  | who’s nearest?           | ළඟම ඉන්නේ කවුද?          |
| house-first     | our own house first ✓    | මුලින්ම අපේ ගෙදර ✓        |
| box-in-box      | a box inside a box       | පෙට්ටිය ඇතුළේ පෙට්ටියක්      |
| ask-me          | out here, ask me         | එළියේ නම් මගෙන් අහන්න      |
| blue-outside    | still blue out here ✓    | එළියේ තාම නිල් ✓          |
| only-here       | I only count in here     | මම මේ ඇතුළට විතරයි        |
| never-heard     | --sign? never heard      | --sign? අහලවත් නෑ       |
| take-grey       | if not, take grey        | නැත්නම් අළු ගන්න           |
| grey-will-do    | grey will do ✓           | අළු වුණත් කමක් නෑ ✓        |
| capital-s       | here: --Sign is blue     | ඔන්න: --Sign එක blue    |
| not-the-same    | Sign isn’t sign          | Sign, sign එකම නෙවෙයි   |
| stay-grey       | then I’ll stay grey      | එහෙනම් මම අළුමයි          |
| small-s         | a small s, got it        | පොඩි s එකක්, හරි          |
| found-blue      | there it is: blue ✓      | ඔන්න හම්බුණා: නිල් ✓        |
| two-steps       | one gap is two steps     | gap එකක් steps දෙකයි     |
| our-steps       | our steps are 10         | අපේ step එක 10යි        |
| then-20         | so my gap is 20 now?     | දැන් මගේ gap එක 20ද?    |
| ask-further     | gap? ask further out     | gap? එළියෙන් අහන්න        |
| filled-in       | I’ve put in my 4         | මම මගේ 4 දැම්මා         |
| still-8         | still 8?!                | තාම 8?!                |
| do-it-here      | then the sum goes here   | එහෙනම් sum එක මෙතනත්     |
| roomy           | 20, nice and roomy ✓     | 20, දැන් ඉඩ ඇති ✓        |
| too-small       | too small for me         | මට මේක පොඩි වැඩියි        |
| i-write         | I’ll write 24 up there   | මම උඩ 24 කියලා ලියනවා    |
| got-24          | 24px, all right          | 24px, හරි හරි            |
| bigger          | that’s bigger            | දැන් ටිකක් ලොකුයි           |
| nothing-new     | nothing new for me ✓     | මට අලුත් දෙයක් නෑ ✓       |
| got-32          | and now 32px             | දැන් 32px               |
| can-read        | now I can read it ✓      | දැන් කියවන්න පුළුවන් ✓       |
| what-now        | what does it say now?    | දැන් එතන මොකක්ද?         |
| plain-text      | 32px, as plain text      | 32px, නිකම් අකුරු          |
| from-16         | from 16 to 32, please    | 16 ඉඳන් 32ට             |
| hop             | hop! that was sudden     | හොප්! එක පාරටම          |
| a-length        | --size is a length       | --size කියන්නේ දිගක්       |
| good-to-know    | a length? good to know   | දිගක්ද? හොඳයි             |
| once-more       | once more, please        | තව එක පාරක්             |
| smoothly        | nice and smooth ✓        | දැන් ලස්සනට ලොකු වුණා ✓    |
| in-between      | I know what’s in between | මැද තියෙන දේ මම දන්නවා   |
| from-768        | --from is 768px          | --from කියන්නේ 768px     |
| bigger-from     | bigger from --from on?   | --from ඉඳන් ලොකුද?       |
| nothing-happens | nothing happens here     | මෙතන මුකුත් වෙන්නේ නෑ      |
| nobody-asked    | nobody asked me          | මගෙන් ඇහුවේ නෑ           |
| just-20         | --size is 20             | --size කියන්නේ 20        |
| and-then-px     | 20, and then px          | 20, ඊට පස්සේ px         |
| not-20px        | 20 px isn’t 20px         | 20 px, 20px නෙවෙයි      |
| times-1px       | then 20 times 1px        | එහෙනම් 1px, 20 පාරක්     |
| a-real-size     | now that’s a size ✓      | දැන් නම් size එකක් ✓      |
| what-changes    | I’m for what changes     | මාරු වෙන දේවල් මට        |
| in-one-place    | or differs in one place  | වෙනස් තැන් මට            |
| while-open      | even while it’s open     | page එක ඇරලා වුණත්       |
| catch-nonsense  | I catch the nonsense     | විකාර මම අල්ලගන්නවා       |
| fixed-stays     | fixed things stay fixed  | නොවෙනස් දේ මෙතනමයි       |
| one-page        | one page, many looks ✓   | page එකයි, looks ගොඩයි ✓ |
| oops            | --sign is 20px. oops!    | --sign 20px. අයියෝ!     |
| no-colour       | that’s no colour! ✗      | ඒක පාටක් නෙවෙයි! ✗       |
| an-answer       | an answer? then no grey  | උත්තරයක් නේ, අළු නෑ       |
| i-have-blue     | nobody asks for my blue  | මගේ නිල් එක කාටවත් එපා    |
| a-colour        | --sign must be a colour  | --sign පාටක්ම වෙන්න ඕන   |
| doesnt-count    | 20px? doesn’t count      | 20px? ගණන් ගන්නේ නෑ      |
| take-mine       | then take my blue        | එහෙනම් මගේ නිල් එක        |
| blue-not-bare   | blue, and not bare ✓     | හිස් නෑ, නිල් ✓            |
| for-one-sign    | it’s just for one sign   | මේක එක sign එකකට       |
| i-tell-all      | then I tell everybody    | මම හැමෝටම කියනවා        |
| we-all-look     | 10,000 of us look up!    | 10,000ක්ම උඩ බලනවා!     |
| stutter         | so I’m stuttering        | මම හිර වෙවී යන්නේ         |
| close-by        | I’ll write it close by   | මම ළඟින්ම ලියනවා          |
| just-for-us     | just for us in here      | මේක අපිට විතරයි           |
| only-one        | only one looks up ✓      | බලන්නේ එක්කෙනයි ✓         |
| quiet-at-last   | nice and quiet up here   | දැන් උඩ නිස්කලංකයි         |
| smooth-again    | no more stutter ✓        | දැන් හිර වෙන්නේ නෑ ✓      |
