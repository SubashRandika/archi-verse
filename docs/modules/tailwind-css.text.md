# Tailwind CSS module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/tailwind-css/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [tailwind-css.md](tailwind-css.md).

---

## Main path

## Ready-made stickers · ලෑස්ති කරපු stickers

### 1. Blue, round, roomy · නිල්, රවුම්, ඉඩ ඇති

**Watch:** The button has no look yet (“I look so grey”). Kai writes three names on it (“blue, round and roomy”). Tailwind knows them all (“I’ve got all three”), and prints them (“three very small rules”). One after the other, they change the button (“blue, round and roomy ✓”). Look through the lens: there’s nothing else behind it (“just three names”). And Kai didn’t have to think of a name for this button (“no name to invent ✓”).

**බලන්න:** Button එකට තාම look එකක් නැහැ (“මම හරිම අළු පාටයි”). Kai ඒකේ නම් තුනක් ලියනවා (“නිල්, රවුම්, ඉඩ ඇති”). Tailwind ඒ තුනම දන්නවා (“තුනම මගේ ළඟ තියෙනවා”), ඒවා print කරනවා (“හරිම පොඩි rules තුනක්”). එකින් එක button එක වෙනස් වෙනවා (“නිල්, රවුම්, ඉඩ ඇති ✓”). Lens එකෙන් බලන්න: ඊට වඩා දෙයක් ඒකේ පිටිපස්සේ නැහැ (“නම් තුනයි, එච්චරයි”). මේ button එකට නමක් හිතන්න Kai ට ඕන වුණේත් නැහැ (“අලුත් නමක් ඕන නෑ ✓”).

#### Beginner

**In simple words**

You have a box full of stickers. One makes things blue. One makes them round. One makes them roomy. You put three of them on your button, and it’s done! You don’t have to paint anything yourself.

**Like in real life**

Building bricks. Every brick is simple, and you can still build a whole castle with them.

**සරලව කිව්වොත්**

ඔයා ළඟ stickers පිරුණු පෙට්ටියක් තියෙනවා. එකකින් නිල් වෙනවා. එකකින් රවුම් වෙනවා. එකකින් ඉඩ ලැබෙනවා. ඔයා ඒ තුන button එකට අලවනවා, වැඩේ ඉවරයි! ඔයාට මුකුත් පාට කරන්න ඕන නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Lego වගේ. හැම කෑල්ලක්ම හරිම සරලයි, ඒත් ඒවායින් මුළු මාළිගාවක්ම හදන්න පුළුවන්.

#### Advanced

**How it works**

- **One class does one thing.** bg-blue-600 became a rule with a single line: background-color. Classes like that are called utility classes (tried out).
- **You write the look in the HTML,** and not in a CSS file. So you don’t need names such as ticket-button--large, and you see at once what a button looks like (general).
- **The numbers are steps.** px-4 means four steps to the left and right. That was 16 pixels (tried out). See step 3.
- **It isn’t the same as inline styles.** A style attribute can’t say “only under the mouse” or “only on big screens”. These classes can (Tailwind, tried out). See steps 4 and 5. For a value from a database, a style attribute is still the right thing (Tailwind).
- **It starts from zero.** Tailwind first takes away the browser’s own looks. Our heading shrank from 32 to 16 pixels, and a list lost its dots (tried out). That part is called Preflight. So don’t forget the real tags: a heading is still an h1, even if it looks like text (general).

**Example**

_Three names, one look_

```
const classes =
  "bg-blue-600 rounded-full px-4";

classes.split(" ").length; // 3
```

**මෙය වැඩ කරන හැටි**

- **එක class එකක් කරන්නේ එක දෙයයි:** bg-blue-600 එකෙන් ආවේ එක පේළියක් තියෙන rule එකක්: background-color. මේ වගේ classes වලට කියන්නේ utility classes (try කරලා බැලුවා).
- **Look එක ලියන්නේ HTML එකේ:** CSS file එකක නෙවෙයි. ඒ නිසා ticket-button--large වගේ නම් ඕන නැහැ, button එකක් පේන්නේ කොහොමද කියලා එවෙලේම පේනවා (general).
- **අංක කියන්නේ steps:** px-4 කියන්නේ වමටයි දකුණටයි steps හතරක්. ඒක pixels 16ක් වුණා (try කරලා බැලුවා). Step 3 බලන්න.
- **මේක inline styles වගේම නෙවෙයි:** “mouse එක උඩ තියෙනකොට විතරක්”, “ලොකු screens වල විතරක්” කියලා style attribute එකකට කියන්න බැහැ. මේ classes වලට පුළුවන් (Tailwind, try කරලා බැලුවා). Steps 4 සහ 5 බලන්න. Database එකකින් එන value එකකට නම් තාමත් හරි style attribute එක තමයි (Tailwind).
- **පටන් ගන්නේ බිංදුවෙන්:** Tailwind මුලින්ම browser එකේම looks අයින් කරනවා. අපේ heading එක pixels 32 ඉඳන් 16 ට පොඩි වුණා, list එකක තිත් නැති වුණා (try කරලා බැලුවා). ඒ කෑල්ලට කියන්නේ Preflight. ඒ නිසා ඇත්ත tags අමතක කරන්න එපා: heading එකක් නිකම් අකුරු වගේ පෙනුණත්, ඒක තාම h1 එකක් (general).

**උදාහරණය**

_නම් තුනයි, look එකයි_

```
const classes =
  "bg-blue-600 rounded-full px-4";

classes.split(" ").length; // 3
```

_Words to know:_ Utility class, Class, Preflight · _Message:_ Three small rules

---

### 2. Only what’s used gets printed · Print කරන්නේ ඕන ඒවා විතරයි

**Watch:** Now there are ten buttons (“ten buttons now”). Tailwind has nothing to do (“they’re printed already”), and the sheet stays as it is (“still just three ✓”). Then one button turns orange (“and one in orange”). That’s a new name (“orange? one more, then”), so there’s one more rule (“now there are four”). The page has all it needs (“everything’s there ✓”), and the catalogue with its thousands of stickers stays at home (“the rest stays in here ✓”).

**බලන්න:** දැන් buttons දහයක් තියෙනවා (“දැන් buttons දහයක්”). Tailwind ට කරන්න දෙයක් නැහැ (“ඒවා දැනටමත් print කළා”), sheet එකත් තිබුණ විදිහටමයි (“තාම තුනයි ✓”). ඊට පස්සේ එක button එකක් orange වෙනවා (“එකක් orange පාටින්”). ඒක අලුත් නමක් (“orange? එහෙනම් තව එකක්”), ඒ නිසා තව rule එකක් එනවා (“දැන් හතරක්”). Page එකට ඕන ඔක්කොම තියෙනවා (“ඔක්කොම තියෙනවා ✓”). Stickers දහස් ගාණක් තියෙන catalogue එක ගෙදරමයි (“අනිත් ඒවා මෙතනම ✓”).

#### Beginner

**In simple words**

The sticker book is huge. You couldn’t carry it! So the printer asks: “Which ones do you need?” You say: “Blue, round and roomy.” It prints just those three. And if ten children want blue? They all use the same one.

**Like in real life**

You don’t take the whole kitchen to a picnic. You only pack what you’re going to eat.

**සරලව කිව්වොත්**

Sticker පොත හරිම ලොකුයි. ඔයාට ඒක උස්සන්නවත් බැහැ! ඒ නිසා printer එක අහනවා: “ඔයාට ඕන මොනවද?” ඔයා කියනවා: “නිල්, රවුම්, ඉඩ ඇති.” ඒක print කරන්නේ ඒ තුන විතරයි. ළමයි දහ දෙනෙක්ට නිල් ඕන වුණොත්? හැමෝම ගන්නේ ඒ එකමයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Picnic එකකට මුළු කුස්සියම ගෙනියන්නේ නැහැ. ගෙනියන්නේ කන දේවල් විතරයි.

#### Advanced

**How it works**

- **The same rule works for all.** For 1, 10 and 500 buttons, the rules were the same 166 characters (tried out).
- **So the file grows with new looks,** and not with every new page (Tailwind). This website has 73 lessons, and all its CSS is 15 KB, compressed (this app).
- **Tailwind reads your files as plain text.** It doesn’t run the code. It looks for anything that could be a class name, even in code that is broken (Tailwind, tried out). A name in a comment was printed as well, and so was the ordinary word “hidden” (tried out).
- **What’s gone isn’t printed any more.** We took a class out of the code, and its rule was gone from the file (tried out). In normal CSS files, nobody dares to delete old rules.
- **A typing mistake stays quiet.** bg-blu-600 gave no rule, and no message (tried out). An editor plugin can show you the names while you type (general).
- **It happens beforehand.** The printer runs while the website is being built. In the browser, there’s only a CSS file. When we added a new class there with JavaScript, nothing happened (tried out).

**Example**

_Ten buttons, three stickers_

```
const one =
  ["blue", "round", "roomy"];
const ten =
  Array(10).fill(one).flat();

ten.length; // 30
new Set(ten).size; // 3
```

**මෙය වැඩ කරන හැටි**

- **එකම rule එක හැමෝටම වැඩ:** Buttons 1ට, 10ට, 500ට rules වල තිබුණේ එකම අකුරු 166යි (try කරලා බැලුවා).
- **ඒ නිසා file එක ලොකු වෙන්නේ අලුත් looks වලින්:** හැම අලුත් page එකකින්ම නෙවෙයි (Tailwind). මේ website එකේ lessons 73ක් තියෙනවා, ඒකේ CSS ඔක්කොම compress කළාම 15 KB (මේ app එක).
- **Tailwind ඔයාගේ files කියවන්නේ නිකම් අකුරු විදිහට:** Code එක run කරන්නේ නැහැ. Class නමක් වෙන්න පුළුවන් ඕනම දෙයක් හොයනවා, කැඩිච්ච code එකකත් (Tailwind, try කරලා බැලුවා). Comment එකක තිබුණ නමකුත් print වුණා, “hidden” කියන සාමාන්‍ය වචනෙත් print වුණා (try කරලා බැලුවා).
- **නැති දේ ආයේ print වෙන්නේ නැහැ:** අපි code එකෙන් class එකක් අයින් කළා, ඒකේ rule එකත් file එකෙන් ගියා (try කරලා බැලුවා). සාමාන්‍ය CSS files වල පරණ rules මකන්න හැමෝම බයයි.
- **Type කරනකොට වැරදුණොත් කවුරුත් කියන්නේ නැහැ:** bg-blu-600 එකට rule එකක් ආවෙත් නැහැ, message එකක් ආවෙත් නැහැ (try කරලා බැලුවා). Editor plugin එකකට පුළුවන් ඔයා type කරනකොටම නම් පෙන්නන්න (general).
- **මේක වෙන්නේ කලින්:** Printer එක වැඩ කරන්නේ website එක හදන වෙලාවේ. Browser එකේ තියෙන්නේ CSS file එකක් විතරයි. එතන JavaScript වලින් අලුත් class එකක් දැම්මාම මුකුත් වුණේ නැහැ (try කරලා බැලුවා).

**උදාහරණය**

_Buttons දහයයි, stickers තුනයි_

```
const one =
  ["blue", "round", "roomy"];
const ten =
  Array(10).fill(one).flat();

ten.length; // 30
new Set(ten).size; // 3
```

_Words to know:_ Build time, Utility class, Bundle · _Message:_ One more rule, for orange

---

### 3. Sizes from a list · List එකකින් එන sizes

**Watch:** Where do the colours and sizes come from? From a list (“I know colours and steps”). So a small number is enough (“px-4 means four steps”). Now Kai would like the zoo’s own colour (“and the zoo’s orange?”). Nobody has told Tailwind about it (“brand? not on the list”). So it goes on the list (“brand is this orange”), and it works (“now I can print it”). The button wears it (“our very own colour ✓”). If the zoo wants another orange one day, there’s only one place to change (“change it once, in here”).

**බලන්න:** පාටයි sizes යි එන්නේ කොහෙන්ද? List එකකින් (“මම පාටයි steps යි දන්නවා”). ඒ නිසා පොඩි අංකයක් ඇති (“px-4 කියන්නේ steps 4ක්”). දැන් Kai ට zoo එකේම පාට ඕන (“zoo එකේ orange එක?”). ඒ ගැන කවුරුත් Tailwind ට කියලා නැහැ (“brand? list එකේ නෑ”). ඒ නිසා ඒකත් list එකට දානවා (“brand කියන්නේ මේ orange”), දැන් වැඩ (“දැන් නම් පුළුවන්”). Button එක ඒ පාට ඇඳගන්නවා (“අපේම පාටක් ✓”). දවසක zoo එකට වෙන orange එකක් ඕන වුණොත්, මාරු කරන්න තියෙන්නේ එක තැනයි (“මෙතනින් මාරු කළාම ඇති”).

#### Beginner

**In simple words**

The printer has a list with all its colours. “Zoo orange” isn’t on it. So you write it on the list and paint a dot next to it. Now the printer knows it, and everybody can have zoo orange.

**Like in real life**

At the ice cream shop, you choose from the board. If the owner writes a new flavour on it, everybody can order it.

**සරලව කිව්වොත්**

Printer එක ළඟ පාට ඔක්කොම තියෙන list එකක් තියෙනවා. “Zoo orange” ඒකේ නැහැ. ඒ නිසා ඔයා ඒක list එකේ ලියලා, ළඟින් පාට තිතක් තියනවා. දැන් printer එක ඒක දන්නවා, හැමෝටම zoo orange ගන්න පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Ice cream කඩේදී ඔයා board එක බලලා තෝරනවා. කඩේ අයිති කෙනා අලුත් රසයක් ඒකේ ලිව්වොත්, හැමෝටම ඒක ගන්න පුළුවන්.

#### Advanced

**How it works**

- **The list is called the theme,** and it’s written in CSS: @theme { --color-brand: #ff8f45; }. After that, bg-brand, text-brand and border-brand all worked. Without the line, there was nothing (tried out).
- **The first word matters.** --color-… makes colours, --breakpoint-… makes screen sizes, and --container-… makes widths (tried out).
- **Spacing is a multiplication.** One step is 0.25rem, so p-4 is 1rem, or 16 pixels. We made a step 5 pixels, and p-4 became 20 pixels (tried out).
- **The values are CSS variables.** When we changed --color-brand in the browser, everything changed its colour at once (tried out). See CSS Variables and Theming.
- **A short list keeps a page tidy.** With --color-\*: initial, all the ready-made colours were gone, and only our own worked (tried out). See Design Tokens.
- **Older projects have a config file.** Until version 3, the theme was in tailwind.config.js (general). Version 4 only reads that file if you point to it with @config (tried out).

**Example**

_Steps and pixels_

```
const STEP = 4;
const px = (steps) => steps * STEP;

px(4); // 16
px(13); // 52
```

**මෙය වැඩ කරන හැටි**

- **ඒ list එකට කියන්නේ theme එක:** ඒක ලියන්නේ CSS වලින්: @theme { --color-brand: #ff8f45; }. ඊට පස්සේ bg-brand, text-brand, border-brand තුනම වැඩ කළා. ඒ පේළිය නැතුව මුකුත් ආවේ නැහැ (try කරලා බැලුවා).
- **මුල් වචනේ වැදගත්:** --color-… වලින් පාට, --breakpoint-… වලින් screen sizes, --container-… වලින් පළලවල් (try කරලා බැලුවා).
- **ඉඩ කියන්නේ වැඩි කිරීමක්:** එක step එකක් 0.25rem. ඒ නිසා p-4 කියන්නේ 1rem, නැත්නම් pixels 16ක්. අපි step එකක් pixels 5ක් කළා, එතකොට p-4 එක pixels 20ක් වුණා (try කරලා බැලුවා).
- **මේ values කියන්නේ CSS variables:** අපි browser එකේ --color-brand මාරු කළාම, එවෙලේම ඔක්කොම පාට මාරු වුණා (try කරලා බැලුවා). CSS Variables සහ Theming බලන්න.
- **කෙටි list එකක් තිබ්බොත් page එක පිළිවෙළයි:** --color-\*: initial දැම්මාම, ලෑස්ති කරලා තිබුණ පාට ඔක්කොම නැති වුණා, වැඩ කළේ අපේම පාට විතරයි (try කරලා බැලුවා). Design Tokens බලන්න.
- **පරණ projects වල config file එකක් තියෙනවා:** Version 3 වෙනකම් theme එක තිබුණේ tailwind.config.js එකේ (general). Version 4 ඒ file එක කියවන්නේ ඔයා @config එකෙන් ඒක පෙන්නුවොත් විතරයි (try කරලා බැලුවා).

**උදාහරණය**

_Steps සහ pixels_

```
const STEP = 4;
const px = (steps) => steps * STEP;

px(4); // 16
px(13); // 52
```

_Words to know:_ Theme, CSS variable, Design token · _Message:_ The theme, with the zoo’s colour

---

## Stickers that wait · බලන් ඉන්න stickers

### 4. Only under the mouse · Mouse එක ආවොත් විතරයි

**Watch:** The button should turn blue when the mouse is over it (“blue under the mouse”). Tailwind knows such stickers, too (“a sticker that waits”). The rule comes with a condition (“only if a mouse is there”). At first, nothing happens (“nobody here yet”). Then there’s a mouse (“a mouse! now I’m blue ✓”)! The page gets a sticker like that as well (“and black at night”). It waits for the night (“only when it’s dark”), and then the whole page turns black (“good night ✓”).

**බලන්න:** Mouse එක උඩට ආවම button එක නිල් වෙන්න ඕන (“mouse එක ආවම නිල්”). එහෙම stickers ත් Tailwind දන්නවා (“බලන් ඉන්න sticker එකක්”). Rule එක එන්නේ කොන්දේසියක් එක්ක (“mouse එකක් ආවොත් විතරයි”). මුලින් මුකුත් වෙන්නේ නැහැ (“තාම කවුරුත් නෑ”). ඔන්න mouse එකක් (“mouse එකක්! දැන් නිල් ✓”)! Page එකටත් එහෙම sticker එකක් ලැබෙනවා (“රෑට කළු පාටයි”). ඒක රෑ වෙනකම් බලන් ඉන්නවා (“කළුවර වුණොත් විතරයි”), ඊට පස්සේ මුළු page එකම කළු වෙනවා (“සුබ රාත්‍රියක් ✓”).

#### Beginner

**In simple words**

There are magic stickers that wait. One says: “I only turn blue when somebody tickles me.” Another one says: “I only turn black at night.” You put them on once, and then they wait for their moment.

**Like in real life**

Glow-in-the-dark stars on the ceiling. During the day, you hardly see them. At night, they shine.

**සරලව කිව්වොත්**

බලන් ඉන්න magic stickers තියෙනවා. එකක් කියනවා: “මාව කිති කැව්වොත් විතරයි මම නිල් වෙන්නේ.” තව එකක් කියනවා: “මම කළු වෙන්නේ රෑට විතරයි.” ඔයා ඒවා එක පාරක් අලවනවා, ඊට පස්සේ ඒවා තමන්ගේ වෙලාව එනකම් බලන් ඉන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සිවිලිමේ අලවන, කළුවරේ දිලිසෙන තරු වගේ. දවල්ට ඒවා පේන්නෙත් නැති තරම්. රෑට දිලිසෙනවා.

#### Advanced

**How it works**

- **The word in front is a condition.** hover:bg-blue-600 means: this background, but only under the mouse. Words like that are called variants (Tailwind).
- **You can put several together.** dark:hover:bg-blue-600 only worked in the dark, and under the mouse (tried out). For people who use the keyboard, there’s focus-visible: (general).
- **On a phone, hover stays off.** The rule is wrapped in @media (hover: hover). After a tap on a phone screen, our button kept its first colour (tried out). So never hide something important behind it.
- **dark: asks the device.** By default, it goes by the setting of the computer or phone (tried out).
- **You can change that with one line.** With @custom-variant dark, it goes by a mark on the page. This website does it that way, because you can choose the theme yourself (this app). See Theming.
- **The order doesn’t matter here.** hover: worked at the front of the list, and at the end (tried out). Names with a prefix come last in the file. See step 7.

**Example**

_One button, two looks_

```
const colour = ({ mouse }) =>
  mouse ? "blue" : "orange";

colour({ mouse: false }); // "orange"
colour({ mouse: true }); // "blue"
```

**මෙය වැඩ කරන හැටි**

- **ඉස්සරහින් තියෙන වචනේ කොන්දේසියක්:** hover:bg-blue-600 කියන්නේ: මේ background එක, ඒත් mouse එක උඩ තියෙනකොට විතරයි. එහෙම වචන වලට කියන්නේ variants (Tailwind).
- **කිහිපයක් එකට දාන්න පුළුවන්:** dark:hover:bg-blue-600 වැඩ කළේ කළුවරෙයි, mouse එක උඩ තියෙනකොටයි විතරයි (try කරලා බැලුවා). Keyboard එක පාවිච්චි කරන අයට focus-visible: තියෙනවා (general).
- **Phone එකක hover වැඩ කරන්නේ නැහැ:** Rule එක තියෙන්නේ @media (hover: hover) එකක් ඇතුළේ. Phone screen එකක් tap කළාට පස්සෙත් අපේ button එක හිටියේ මුල් පාටින්මයි (try කරලා බැලුවා). ඒ නිසා වැදගත් දෙයක් ඒක පිටිපස්සේ හංගන්න එපා.
- **dark: අහන්නේ device එකෙන්:** මුකුත් කිව්වේ නැත්නම්, ඒක බලන්නේ computer එකේ නැත්නම් phone එකේ setting එක (try කරලා බැලුවා).
- **එක පේළියකින් ඒක මාරු කරන්න පුළුවන්:** @custom-variant dark දැම්මාම, ඒක බලන්නේ page එකේ තියෙන ලකුණක්. මේ website එක කරන්නේ එහෙමයි, theme එක ඔයාටම තෝරන්න පුළුවන් නිසා (මේ app එක). Theming බලන්න.
- **මෙතනදී පිළිවෙළ වැදගත් නැහැ:** hover: එක list එකේ මුලට දැම්මත්, අගට දැම්මත් වැඩ කළා (try කරලා බැලුවා). Prefix එකක් තියෙන නම් file එකේ එන්නේ අන්තිමට. Step 7 බලන්න.

**උදාහරණය**

_Button එකයි, looks දෙකයි_

```
const colour = ({ mouse }) =>
  mouse ? "blue" : "orange";

colour({ mouse: false }); // "orange"
colour({ mouse: true }); // "blue"
```

_Words to know:_ Variant, Media query, Theme · _Message:_ A rule that waits for the mouse

---

### 5. Small screen, big screen · පොඩි screen එකයි, ලොකු screen එකයි

**Watch:** The button is as wide as the screen. On a phone, that’s just right (“as wide as I am ✓”). On a computer, it looks silly (“far too wide for me!”). So Kai adds a name (“from 768 pixels: small”). Tailwind knows what md: is (“md: from there on”), and prints a rule with a question (“this one asks for space”). The computer has enough space (“much better ✓”). The phone doesn’t, and nothing changes there (“I stay as I am ✓”).

**බලන්න:** Button එක screen එක තරමටම පළලයි. Phone එකකට ඒක හරියටම හරි (“මගේ පළලටම හරි ✓”). Computer එකකට නම් විහිළුවක් වගේ (“මට නම් පළල වැඩියි!”). ඒ නිසා Kai තව නමක් දානවා (“768 pixels ඉඳන් පොඩියි”). Tailwind md: කියන එක දන්නවා (“md: එතනින් එහාට”), ප්‍රශ්නයක් තියෙන rule එකක් print කරනවා (“මේක ඉඩ තියෙනවද අහනවා”). Computer එකේ ඉඩ තියෙනවා (“දැන් නම් හොඳයි ✓”). Phone එකේ නැහැ, ඒ නිසා එතන මුකුත් වෙනස් වෙන්නේ නැහැ (“මම හිටපු විදිහටම ✓”).

#### Beginner

**In simple words**

A sticker says: “I only count in big rooms.” In a small room, it does nothing at all. In a big room, it says: “Now it’s my turn!” So the same button fits in the small room, and in the big one.

**Like in real life**

A folding table. In a small kitchen, it stays folded. In a big one, you open it up.

**සරලව කිව්වොත්**

Sticker එකක් කියනවා: “මම වැඩ කරන්නේ ලොකු කාමර වල විතරයි.” පොඩි කාමරේක ඒක මුකුත් කරන්නේ නැහැ. ලොකු කාමරේකදී කියනවා: “දැන් මගේ වාරේ!” ඒ නිසා එකම button එක පොඩි කාමරෙටත් හරි, ලොකු එකටත් හරි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

නවන්න පුළුවන් මේසයක් වගේ. පොඩි කුස්සියක ඒක නවලා තියනවා. ලොකු එකකදී දිග අරිනවා.

#### Advanced

**How it works**

- **Without a prefix, a class counts everywhere.** md: means: from 768 pixels upwards. It doesn’t mean “only on medium screens” (tried out).
- **So start with the phone,** and then add what’s different on big screens. This is called mobile-first. sm: for “small screens” is a common mistake: on a phone, it does nothing (Tailwind).
- **The change is exact.** At 767 pixels, our button was as wide as the page. At 768, it was small (tried out).
- **There are five sizes to begin with:** 640, 768, 1024, 1280 and 1536 pixels. They’re written in rem (Tailwind’s theme file). With --breakpoint-tablet: 50rem, we added one of our own, and tablet: worked (tried out).
- **max-md: goes the other way:** everything below that width (tried out).
- **A part can also ask for its own space.** With @container and @md:, it’s not the screen that counts, but the box around it (tried out). See Responsive Design.

**Example**

_From 768 pixels on_

```
const button = (width) =>
  width >= 768 ? "auto" : "full";

button(390); // "full"
button(768); // "auto"
button(1200); // "auto"
```

**මෙය වැඩ කරන හැටි**

- **Prefix එකක් නැති class එකක් හැම තැනම වැඩ:** md: කියන්නේ: pixels 768 ඉඳන් උඩට. “මැද sizes වල screens වල විතරක්” කියන එක නෙවෙයි (try කරලා බැලුවා).
- **ඒ නිසා phone එකෙන් පටන් ගන්න:** ඊට පස්සේ ලොකු screens වල වෙනස් වෙන දේ එකතු කරන්න. මේකට කියන්නේ mobile-first. “පොඩි screens” වලට sm: දාන එක හුඟ දෙනෙක් කරන වැරැද්දක්: phone එකකදී ඒක මුකුත් කරන්නේ නැහැ (Tailwind).
- **මාරු වෙන්නේ හරියටම ඒ තැනදී:** Pixels 767 දී අපේ button එක page එක තරමටම පළලයි. 768 දී පොඩියි (try කරලා බැලුවා).
- **මුලින්ම sizes පහක් තියෙනවා:** Pixels 640, 768, 1024, 1280, 1536. ඒවා ලියලා තියෙන්නේ rem වලින් (Tailwind එකේ theme file එක). --breakpoint-tablet: 50rem දාලා අපි අපේම එකක් හැදුවා, tablet: වැඩ කළා (try කරලා බැලුවා).
- **max-md: යන්නේ අනික් පැත්තට:** ඒ පළලට අඩු ඔක්කොම (try කරලා බැලුවා).
- **කෑල්ලකට තමන්ගේ ඉඩ ගැනත් අහන්න පුළුවන්:** @container සහ @md: දැම්මාම, ගණන් ගන්නේ screen එක නෙවෙයි, ඒක වටේ තියෙන පෙට්ටිය (try කරලා බැලුවා). Responsive Design බලන්න.

**උදාහරණය**

_Pixels 768 ඉඳන් එහාට_

```
const button = (width) =>
  width >= 768 ? "auto" : "full";

button(390); // "full"
button(768); // "auto"
button(1200); // "auto"
```

_Words to know:_ Breakpoint, Mobile-first, Media query · _Message:_ A rule that asks for space

---

### 6. The same list ten times · එකම list එක දහ පාරක්

**Watch:** Ten buttons, and every one has the same long list (“the same list, ten times”). Changing it ten times would be no fun. So the list moves into a part (“I’ll keep it for you”), and the page gets short (“now I just say Button”). Then the zoo wants orange (“orange from now on”). Tailwind already knows it (“brand? no problem”), and every button on the page changes (“all ten at once ✓”).

**බලන්න:** Buttons දහයක්, හැම එකේම එකම දිග list එක (“එකම list එක, දහ පාරක්”). ඒක දහ පාරක් මාරු කරන එක එච්චර විනෝදයක් නෙවෙයි. ඒ නිසා list එක part එකකට යනවා (“මම ඒක තියාගන්නම්”), page එක කෙටි වෙනවා (“දැන් Button කිව්වම ඇති”). ඊට පස්සේ zoo එකට orange ඕන වෙනවා (“දැන් ඉඳන් orange”). Tailwind ඒක දැනටමත් දන්නවා (“brand? ලේසියි”), page එකේ buttons ඔක්කොම මාරු වෙනවා (“දහයම එක පාරට ✓”).

#### Beginner

**In simple words**

You put the same three stickers on ten cars. Phew! Then you have an idea. You make a stamp with all three on it. Now it’s just stamp, stamp, stamp! And if you want another colour, you only change the stamp.

**Like in real life**

A cookie cutter. You only make the shape once, and then every cookie looks the same.

**සරලව කිව්වොත්**

ඔයා එකම stickers තුන cars දහයක අලවනවා. හම්මේ, මහන්සියි! එතකොට ඔයාට අදහසක් එනවා. ඔයා ඒ තුනම තියෙන seal එකක් හදනවා. දැන් ටක්, ටක්, ටක්! වෙන පාටක් ඕන වුණොත් මාරු කරන්න තියෙන්නේ seal එක විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Cookie cutter එකක් වගේ. හැඩේ හදන්නේ එක පාරයි, ඊට පස්සේ cookies ඔක්කොම එක වගේ.

#### Advanced

**How it works**

- **Put the list into a component.** If you need it in several files, that’s the best way (Tailwind). The list is in one file, and the page says \<Button>. See Component Libraries.
- **This website does it, too.** Its Button has a long list for all buttons, and a short one for each kind, such as “outline” (this app).
- **A loop is often enough.** If ten tickets come from a list, the classes are only in your code once anyway (Tailwind).
- **@apply is the other way.** .btn { @apply px-4 bg-blue-600; } makes a normal class out of them, and it worked (tried out). Then you have to find names again. If you have no components, that’s fine for a small thing such as a button (Tailwind).
- **The long HTML is hardly heavier.** Our ten buttons had 590 characters. Compressed, that was 82 bytes, and 54 with one short class. The same words again and again are easy to compress (tried out).
- **Don’t do it too early.** Two buttons that look alike today may be different tomorrow (general).

**Example**

_The list in one place_

```
const LIST = "bg-brand";
const Button = (text) =>
  `<button class="${LIST}">${text}`;

Button("Buy");
// '<button class="bg-brand">Buy'
```

**මෙය වැඩ කරන හැටි**

- **List එක component එකකට දාන්න:** Files කිහිපයක ඒක ඕන නම්, හොඳම විදිහ ඒක (Tailwind). List එක තියෙන්නේ එක file එකක, page එක කියන්නේ \<Button> කියලා විතරයි. Component Libraries බලන්න.
- **මේ website එක කරන්නෙත් ඒක:** මෙහේ Button එකට, buttons ඔක්කොටම දිග list එකක් තියෙනවා, “outline” වගේ හැම වර්ගෙකටම කෙටි එකකුත් තියෙනවා (මේ app එක).
- **ගොඩක් වෙලාවට loop එකක් ඇති:** Tickets දහය එන්නේ list එකකින් නම්, code එකේ classes ලියලා තියෙන්නේ කොහොමත් එක පාරයි (Tailwind).
- **අනික් විදිහ තමයි @apply:** .btn { @apply px-4 bg-blue-600; } එකෙන් ඒවා සාමාන්‍ය class එකක් වෙනවා, ඒක වැඩ කළා (try කරලා බැලුවා). එතකොට ආයෙත් නම් හොයන්න වෙනවා. Components නැත්නම්, button එකක් වගේ පොඩි දෙයකට ඒක කමක් නැහැ (Tailwind).
- **දිග HTML එකේ බර එච්චර වැඩි නැහැ:** අපේ buttons දහයේ අකුරු 590ක් තිබුණා. Compress කළාම bytes 82යි, කෙටි class එකක් එක්ක 54යි. එකම වචන ආයෙ ආයෙත් එනවා නම් compress කරන්න ලේසියි (try කරලා බැලුවා).
- **ඕනවට වඩා කලින් කරන්න එපා:** අද එක වගේ පේන buttons දෙකක් හෙට වෙනස් වෙන්න පුළුවන් (general).

**උදාහරණය**

_List එක එක තැනක_

```
const LIST = "bg-brand";
const Button = (text) =>
  `<button class="${LIST}">${text}`;

Button("Buy");
// '<button class="bg-brand">Buy'
```

_Words to know:_ Component, Utility class, Compression · _Message:_ The list, now in one place

---

## Living with it · ඒකත් එක්ක ජීවත් වෙනවා

### 7. Two stickers on one spot · එකම තැනට stickers දෙකක්

**Watch:** The button is orange, and Mia puts a blue sticker on top (“blue goes on last”). Nothing changes (“I’m still orange?!”). Perhaps in another order (“and the other way round?”)? No (“orange again!”). What counts is the order on the printed sheet (“orange comes last in me”). So the Button part helps. Mia tries again (“blue goes on last”), and the part takes the other one off (“only the last one stays”). Now there’s nothing left to argue about (“no more orange in here”), and the button is blue (“now I’m blue ✓”).

**බලන්න:** Button එක orange. Mia ඒක උඩින් නිල් sticker එකක් දානවා (“නිල් එක අන්තිමට දානවා”). මුකුත් වෙනස් වෙන්නේ නැහැ (“මම තාම orange?!”). පිළිවෙළ මාරු කළොත් (“අනික් පැත්තට දැම්මොත්?”)? නැහැ (“ආයෙත් orange!”). වැදගත් වෙන්නේ print කරපු sheet එකේ පිළිවෙළ (“මගේ අන්තිමට orange”). ඒ නිසා Button part එක උදව් කරනවා. Mia ආයෙත් බලනවා (“නිල් එක අන්තිමට දානවා”), part එක අනික් එක ගලවනවා (“අන්තිම එක විතරයි ඉතුරු”). දැන් රණ්ඩු වෙන්න දෙයක් නැහැ (“දැන් මෙතන orange නෑ”), button එක නිල් (“දැන් මම නිල් ✓”).

#### Beginner

**In simple words**

You put an orange sticker on a spot, and then a blue one. Which one do you see? The printer has a rule: whatever comes last on its sheet is on top. It doesn’t matter which one you put on last! So take the orange one off first. Then it’s blue, for sure.

**Like in real life**

Two people give you two different answers. It’s better to agree on one before you ask.

**සරලව කිව්වොත්**

ඔයා එක තැනක orange sticker එකක් අලවනවා, ඊට පස්සේ නිල් එකක්. ඔයාට පේන්නේ මොකක්ද? Printer එකට rule එකක් තියෙනවා: ඒකේ sheet එකේ අන්තිමට එන එක තමයි උඩින් පේන්නේ. ඔයා අන්තිමට ඇලෙව්වේ මොකක්ද කියන එක වැදගත් නැහැ! ඒ නිසා මුලින්ම orange එක ගලවන්න. එතකොට ෂුවර් එකටම නිල්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දෙන්නෙක් ඔයාට වෙනස් උත්තර දෙකක් දෙනවා. ඊට කලින් එක උත්තරයකට කතා වෙලා ඉන්න එක හොඳයි.

#### Advanced

**How it works**

- **The order in the HTML doesn’t count.** With bg-blue-600 bg-orange-500, the button was orange, and the other way round as well (tried out). Both rules are equally strong, and then the later one in the CSS file wins. See CSS Architecture.
- **Tailwind decides that order.** Here, the colours were sorted by name. With amber, blue won (tried out). Don’t rely on it: write only one of the two.
- **Different sizes do work together.** p-2 px-4 gave 8 pixels at the top, and 16 at the sides, in either order (tried out).
- **Best of all, don’t let it happen.** Only ever write the one you want. And give your button a prop such as colour, instead of letting everybody add classes from outside (Tailwind).
- **If you do allow it, a helper can tidy up.** Here it’s called cn, and a well-known one is tailwind-merge. From bg-orange-500 and bg-blue-600, only the last one was left (this app, tried out). It has to know your own names, too: this website gives it a table with its text sizes (this app).
- **There’s ! for emergencies.** bg-blue-600! won against orange (tried out). But then the next one needs it, too.

**Example**

_The order on the sheet decides_

```
const sheet = ["blue", "orange"];
const wins = (a, b) =>
  sheet.indexOf(a) > sheet.indexOf(b)
    ? a : b;

wins("orange", "blue"); // "orange"
wins("blue", "orange"); // "orange"
```

**මෙය වැඩ කරන හැටි**

- **HTML එකේ පිළිවෙළ ගණන් ගන්නේ නැහැ:** bg-blue-600 bg-orange-500 කියලා දැම්මාම button එක orange, අනික් පැත්තට දැම්මත් orange (try කරලා බැලුවා). Rules දෙකටම තියෙන්නේ එකම බලයක්, ඒ නිසා දිනන්නේ CSS file එකේ පස්සේ එන එක. CSS Architecture බලන්න.
- **ඒ පිළිවෙළ තීරණය කරන්නේ Tailwind:** මෙතනදී පාට තිබුණේ නම අනුව පිළිවෙළට. amber එක්ක දැම්මාම දිනුවේ නිල් (try කරලා බැලුවා). ඒක විශ්වාස කරන්න එපා: දෙකෙන් එකක් විතරක් ලියන්න.
- **වෙනස් sizes නම් එකට වැඩ:** p-2 px-4 එකෙන් උඩට pixels 8යි, දෙපැත්තට 16යි, මොන පිළිවෙළට දැම්මත් (try කරලා බැලුවා).
- **හොඳම දේ, එහෙම වෙන්න නොදී ඉන්න එක:** ඔයාට ඕන එක විතරක් ලියන්න. හැමෝටම එළියෙන් classes දාන්න දෙනවා වෙනුවට, button එකට colour වගේ prop එකක් දෙන්න (Tailwind).
- **ඔයා ඒකට ඉඩ දෙනවා නම්, helper එකකට අස් කරන්න පුළුවන්:** මෙහේ ඒකේ නම cn, හැමෝම දන්න එකක් තමයි tailwind-merge. bg-orange-500 සහ bg-blue-600 දුන්නම, ඉතුරු වුණේ අන්තිම එක විතරයි (මේ app එක, try කරලා බැලුවා). ඒක ඔයාගේම නම් ත් දැනගන්න ඕන: මේ website එක ඒකට අකුරු sizes තියෙන table එකක් දෙනවා (මේ app එක).
- **හදිසියකට ! තියෙනවා:** bg-blue-600! එක orange එකෙන් දිනුවා (try කරලා බැලුවා). ඒත් එතකොට ඊළඟ එකටත් ඒක ඕන වෙනවා.

**උදාහරණය**

_තීරණය කරන්නේ sheet එකේ පිළිවෙළ_

```
const sheet = ["blue", "orange"];
const wins = (a, b) =>
  sheet.indexOf(a) > sheet.indexOf(b)
    ? a : b;

wins("orange", "blue"); // "orange"
wins("blue", "orange"); // "orange"
```

_Words to know:_ Cascade, Component, Utility class · _Message:_ Two colours, blue last

---

### 8. Does it fit you? · මේක ඔයාට ගැළපෙනවද?

**Watch:** Everybody says what they think. The code is longer, but you see everything (“long, but all in here”). The whole team picks from the same colours (“one list for everybody”). It works best with parts (“parts keep it tidy”). And there’s something to learn (“you have to learn names”). You don’t have to move over in one day (“old and new together”). But look out (“but the old rule wins!”)! The button has its stickers, and you can’t see them (“so I’m still grey”). Once Kai has taken the old rule away (“the old rule is gone ✓”), the button shows its new look (“blue at last ✓”).

**බලන්න:** හැමෝම තමන්ට හිතෙන දේ කියනවා. Code එක දිගයි, ඒත් ඔක්කොම පේනවා (“දිගයි, ඒත් ඔක්කොම මෙතන”). මුළු team එකම තෝරන්නේ එකම පාට වලින් (“හැමෝටම එක list එකයි”). Parts එක්ක තමයි මේක හොඳටම වැඩ (“parts තිබ්බොත් පිළිවෙළයි”). ඉගෙන ගන්න දේකුත් තියෙනවා (“නම් ඉගෙන ගන්න ඕන”). එක දවසින් මාරු වෙන්න ඕන නැහැ (“පරණයි අලුතුයි එකට”). ඒත් බලාගෙන (“ඒත් දිනන්නේ පරණ rule එක”)! Button එකේ stickers තියෙනවා, ඒත් ඒවා පේන්නේ නැහැ (“ඉතින් මම තාම අළු”). Kai පරණ rule එක අයින් කළාම (“පරණ rule එක දැන් නෑ ✓”), button එකේ අලුත් look එක පේනවා (“අන්තිමට නිල් වුණා ✓”).

#### Beginner

**In simple words**

Do you like stickers, or would you rather paint? Both are fine! Stickers are quick, and everything matches. Painting takes longer, and you can do anything. You can also start with one wall and leave the others as they are.

**Like in real life**

A new language. At first, you look up every word. After a few weeks, you just talk.

**සරලව කිව්වොත්**

ඔයා කැමති stickers වලටද, පාට කරන්නද? දෙකම හොඳයි! Stickers ඉක්මන්, ඔක්කොම ගැළපෙනවා. පාට කරන්න වෙලාව යනවා, ඒත් ඕනම දෙයක් කරන්න පුළුවන්. එක බිත්තියකින් පටන් අරගෙන, අනිත් ඒවා එහෙම්ම තියන්නත් පුළුවන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් භාෂාවක් වගේ. මුලදී හැම වචනයක්ම හොයලා බලනවා. සති කිහිපයකින් නිකම්ම කතා කරනවා.

#### Advanced

**How it works**

- **It fits well** if you build with components, and a team wants the same colours and sizes everywhere. Nobody has to invent names, and no old rules pile up (general).
- **It fits less well** if your HTML comes from somewhere else, such as texts from an editor. Or if your team likes to keep HTML and CSS apart (general).
- **What it costs:** you learn the names, the lines get long, and you need a build step (general). A tool can at least sort the names: this website uses a plugin for Prettier (this app).
- **Old CSS wins at first.** Tailwind’s rules are in layers, and a normal rule without a layer beat them. In @layer base, the old rule lost (tried out). So put your old CSS into a layer first. Or import Tailwind with the word important, and its classes win (Tailwind, tried out). See CSS Architecture.
- **Move over bit by bit.** Without Preflight, old headings kept their look. And with prefix(tw), the classes are called tw:bg-blue-600, so they can’t get mixed up with yours (tried out).
- **There are other good ways.** If you like normal CSS files, see CSS Modules. If a look depends on data, see CSS-in-JS (general). You can also mix: this website has a few normal rules next to its classes (this app).

**Example**

_Old rule or sticker?_

```
const old = { layer: null };
const sticker = { layer: "utility" };
const wins = (a, b) =>
  a.layer ? b : a;

wins(old, sticker) === old; // true
```

**මෙය වැඩ කරන හැටි**

- **හොඳට ගැළපෙන්නේ:** ඔයා components වලින් හදනවා නම්, team එකකට හැම තැනම එකම පාටයි sizes යි ඕන නම්. කාටවත් නම් හිතන්න ඕන නැහැ, පරණ rules ගොඩ ගැහෙන්නෙත් නැහැ (general).
- **එච්චර ගැළපෙන්නේ නැත්තේ:** ඔයාගේ HTML එන්නේ වෙන තැනකින් නම්, editor එකක ලියන ලිපි වගේ. නැත්නම් ඔයාගේ team එක HTML සහ CSS වෙන වෙනම තියාගන්න කැමති නම් (general).
- **ඒකට යන වියදම:** නම් ඉගෙන ගන්න ඕන, පේළි දිග වෙනවා, build step එකක් ඕන (general). අඩු ගානේ නම් පිළිවෙළට දාන්න tool එකකට පුළුවන්: මේ website එක ඒකට Prettier plugin එකක් පාවිච්චි කරනවා (මේ app එක).
- **මුලදී දිනන්නේ පරණ CSS:** Tailwind එකේ rules තියෙන්නේ layers වල. Layer එකක් නැති සාමාන්‍ය rule එකක් ඒවායින් දිනුවා. @layer base එකේ දැම්මාම පරණ rule එක පැරදුණා (try කරලා බැලුවා). ඒ නිසා මුලින්ම පරණ CSS ටික layer එකකට දාන්න. නැත්නම් important කියන වචනෙත් එක්ක Tailwind import කරන්න, එතකොට දිනන්නේ ඒකේ classes (Tailwind, try කරලා බැලුවා). CSS Architecture බලන්න.
- **ටිකෙන් ටික මාරු වෙන්න:** Preflight නැතුව දැම්මාම පරණ headings වල look එක එහෙමම තිබුණා. prefix(tw) දැම්මාම classes වලට කියන්නේ tw:bg-blue-600 කියලා, ඒ නිසා ඔයාගේ ඒවා එක්ක පැටලෙන්නේ නැහැ (try කරලා බැලුවා).
- **තව හොඳ විදිහ තියෙනවා:** සාමාන්‍ය CSS files වලට කැමති නම් CSS Modules බලන්න. Look එක data අනුව වෙනස් වෙනවා නම් CSS-in-JS බලන්න (general). කලවම් කරන්නත් පුළුවන්: මේ website එකේ classes එක්ක සාමාන්‍ය rules කිහිපයකුත් තියෙනවා (මේ app එක).

**උදාහරණය**

_පරණ rule එකද, sticker එකද?_

```
const old = { layer: null };
const sticker = { layer: "utility" };
const wins = (a, b) =>
  a.layer ? b : a;

wins(old, sticker) === old; // true
```

_Words to know:_ Cascade layer, Build time, Preflight · _Message:_ The page loads the finished CSS

---

## Scenarios

## Scenario: The sticker nobody printed · කවුරුත් print නොකරපු sticker එක

The name is on the button, but the button stays grey. And nobody says why.

නම button එකේ තියෙනවා, ඒත් button එක අළු පාටමයි. ඒ ඇයි කියලා කවුරුත් කියන්නෙත් නැහැ.

### 1. Put together from pieces · කෑලි වලින් හදපු නමක්

**Watch:** Mia wants a button in any colour, and has an idea (“I build the name myself”). Tailwind reads the code, and only finds pieces (“not a whole name”). So the sheet stays as it was (“nothing new for me”). The button has its name, but there’s no rule for it (“where’s my blue? ✗”). Tailwind doesn’t know that anything is wrong (“nobody asked for blue”).

**බලන්න:** Mia ට ඕනම පාටක button එකක් ඕන, හොඳ අදහසකුත් තියෙනවා (“නම මමම හදාගන්නම්”). Tailwind code එක කියවනවා, ඒත් හම්බ වෙන්නේ කෑලි විතරයි (“මේක මුළු නම නෙවෙයි”). ඒ නිසා sheet එක තිබුණ විදිහටමයි (“මට අලුත් දෙයක් නෑ”). Button එකට නම තියෙනවා, ඒත් ඒකට rule එකක් නැහැ (“මගේ නිල් පාට කෝ? ✗”). වැරැද්දක් වුණා කියලා Tailwind දන්නේවත් නැහැ (“නිල් ඉල්ලුවේ කවුරුත් නෑ”).

#### Beginner

**In simple words**

You tell the printer: “The name starts with a B. I’ll tell you the rest later.” The printer shakes its head. It only prints whole words. Later, you want your blue sticker, and it isn’t there.

**Like in real life**

A shopping list that says “something for the cake”. Nobody knows what to buy.

**සරලව කිව්වොත්**

ඔයා printer එකට කියනවා: “නම පටන් ගන්නේ B අකුරෙන්. ඉතුරු ටික පස්සේ කියන්නම්.” Printer එක ඔළුව වනනවා. ඒක print කරන්නේ මුළු වචන විතරයි. පස්සේ ඔයා නිල් sticker එක හොයනවා, ඒක නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Shopping list එකක ලියලා තියෙනවා “cake එකට මොකක් හරි”. මොනවා ගන්නද කියලා කවුරුත් දන්නේ නැහැ.

#### Advanced

**How it works**

- **Tailwind reads, but it doesn’t calculate.** In the file, it says bg-${colour}-600. The name bg-blue-600 isn’t in there anywhere, so there was no rule (tried out).
- **The HTML looks right.** In the browser, the button had the class bg-blue-600, and the background was transparent (tried out).
- **Nobody tells you.** There was no message, neither while building nor in the browser (tried out).
- **Sometimes it works by luck.** When another file had the whole name, the button was blue (tried out). Then somebody tidies up that file, and your button is bare.
- **Some folders aren’t read at all.** Tailwind leaves out node_modules, and everything in .gitignore. For a library with its own classes, you add the folder with @source (Tailwind).

**Example**

_What the printer finds_

```
const code = "`bg-${colour}-600`";
const found = (name) =>
  code.includes(name);

found("bg-blue-600"); // false
```

**මෙය වැඩ කරන හැටි**

- **Tailwind කියවනවා, ඒත් ගණන් හදන්නේ නැහැ:** File එකේ තියෙන්නේ bg-${colour}-600. bg-blue-600 කියන නම ඒකේ කොහේවත් නැහැ, ඒ නිසා rule එකක් ආවේ නැහැ (try කරලා බැලුවා).
- **HTML එක බැලුවම හරි වගේ:** Browser එකේදී button එකට bg-blue-600 කියන class එක තිබුණා, ඒත් background එක transparent (try කරලා බැලුවා).
- **කවුරුත් ඔයාට කියන්නේ නැහැ:** Message එකක් ආවේ නැහැ, build කරනකොටත් නැහැ, browser එකෙත් නැහැ (try කරලා බැලුවා).
- **සමහර වෙලාවට වාසනාවට වැඩ කරනවා:** වෙන file එකක මුළු නම තිබුණාම button එක නිල් වුණා (try කරලා බැලුවා). දවසක කවුරුහරි ඒ file එක අස් කරනවා, එතකොට ඔයාගේ button එකේ පාට නැහැ.
- **සමහර folders කියවන්නෙම නැහැ:** node_modules එකයි, .gitignore එකේ තියෙන ඔක්කොමයි Tailwind මග අරිනවා. තමන්ගේම classes තියෙන library එකක් නම්, ඒ folder එක @source එකෙන් එකතු කරන්න (Tailwind).

**උදාහරණය**

_Printer එකට හම්බ වෙන දේ_

```
const code = "`bg-${colour}-600`";
const found = (name) =>
  code.includes(name);

found("bg-blue-600"); // false
```

_Words to know:_ Build time, Utility class · _Message:_ A name put together from pieces

---

### 2. Write whole names · මුළු නම් ලියන්න

**Watch:** Mia writes a small list (“two whole names”). Tailwind finds both (“those I can read”), and prints both (“blue and orange”). Which one the button needs is decided later. Now it’s there (“there’s my blue ✓”).

**බලන්න:** Mia පොඩි list එකක් ලියනවා (“මුළු නම් දෙකක්”). Tailwind ට දෙකම හම්බ වෙනවා (“ඒවා නම් කියවන්න පුළුවන්”), දෙකම print කරනවා (“නිල් එකයි orange එකයි”). Button එකට ඕන මොකක්ද කියලා තීරණය කරන්නේ පස්සේ. දැන් ඒක තියෙනවා (“මෙන්න මගේ නිල් පාට ✓”).

#### Beginner

**In simple words**

Now your note says: “blue” and “orange”. The printer can read that, and prints them both. Later you choose one. It’s already in your box!

**Like in real life**

You tick what you want on a menu. The kitchen can read that at once.

**සරලව කිව්වොත්**

දැන් ඔයාගේ කොළේ තියෙන්නේ: “නිල්” සහ “orange”. Printer එකට ඒක කියවන්න පුළුවන්, දෙකම print කරනවා. පස්සේ ඔයා එකක් තෝරනවා. ඒක දැනටමත් ඔයාගේ පෙට්ටියේ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Menu එකක ඔයාට ඕන දේ හරි දානවා වගේ. කුස්සියට ඒක එවෙලේම කියවන්න පුළුවන්.

#### Advanced

**How it works**

- **Write a table.** The documentation recommends it as well (Tailwind). plenty stands for bg-blue-600, and few for bg-orange-500. Both names are in the code as a whole, and both rules were printed (tried out).
- **This website does it like that, too.** Its Button has a whole list of names for every kind (this app).
- **For a value from a database, use a CSS variable.** The page sets it in a style attribute (Tailwind), and w-(--n) became width: var(--n) (tried out). See CSS-in-JS, step 6.
- **You can also order a class.** @source inline("bg-green-700") printed it, although nobody used it (tried out). That’s for names that really come from somewhere else.
- **How do you notice it?** The class is there in the browser’s tools, but no rule belongs to it (general).

**Example**

_A table with whole names_

```
const LOOK = {
  plenty: "bg-blue-600",
  few: "bg-orange-500",
};
const left = 3;

LOOK[left < 5 ? "few" : "plenty"];
// "bg-orange-500"
```

**මෙය වැඩ කරන හැටි**

- **Table එකක් ලියන්න:** Documentation එකත් කියන්නේ ඒක (Tailwind). plenty කියන්නේ bg-blue-600, few කියන්නේ bg-orange-500. නම් දෙකම code එකේ සම්පූර්ණයෙන්ම තියෙනවා, rules දෙකම print වුණා (try කරලා බැලුවා).
- **මේ website එක කරන්නෙත් එහෙමයි:** මෙහේ Button එකට හැම වර්ගෙකටම නම් තියෙන මුළු list එකක් තියෙනවා (මේ app එක).
- **Database එකකින් එන value එකකට CSS variable එකක් ගන්න:** Page එක ඒක දාන්නේ style attribute එකක (Tailwind), w-(--n) එක width: var(--n) වුණා (try කරලා බැලුවා). CSS-in-JS, step 6 බලන්න.
- **Class එකක් order කරන්නත් පුළුවන්:** @source inline("bg-green-700") දැම්මාම, කවුරුත් පාවිච්චි කළේ නැති වුණත් ඒක print වුණා (try කරලා බැලුවා). ඒක ඇත්තටම වෙන තැනකින් එන නම් වලට.
- **ඔයාට මේක දැනෙන්නේ කොහොමද?** Browser එකේ tools වල class එක තියෙනවා, ඒත් ඒකට අයිති rule එකක් නැහැ (general).

**උදාහරණය**

_මුළු නම් තියෙන table එකක්_

```
const LOOK = {
  plenty: "bg-blue-600",
  few: "bg-orange-500",
};
const left = 3;

LOOK[left < 5 ? "few" : "plenty"];
// "bg-orange-500"
```

_Words to know:_ Utility class, CSS variable · _Message:_ A table with whole names

---

## Scenario: No sticker fits · ගැළපෙන sticker එකක් නැහැ

You need a purple that isn’t on the list. Once, that’s easy. And the tenth time?

ඔයාට list එකේ නැති දම් පාටක් ඕන. එක පාරක් නම් ලේසියි. දහවෙනි පාරත් එහෙමද?

### 1. Cut your own · ඔයාම එකක් කපාගන්න

**Watch:** The zoo is having a party (“purple, for the party”). That purple isn’t on the list (“I don’t have that one”). Kai writes the colour into the name (“then I cut my own”), and Tailwind makes the sticker (“cut to order!”). The button is ready for the party (“purple, just this once ✓”).

**බලන්න:** Zoo එකේ party එකක් තියෙනවා (“party එකට දම් පාටක්”). ඒ දම් පාට list එකේ නැහැ (“ඒ පාට මගේ ළඟ නෑ”). Kai පාට නම ඇතුළෙම ලියනවා (“එහෙනම් මමම කපාගන්නම්”), Tailwind ඒ sticker එක හදනවා (“කිව්ව විදිහටම කැපුවා!”). Button එක party එකට ලෑස්තියි (“දම් පාට, මේ පාර විතරයි ✓”).

#### Beginner

**In simple words**

There’s no sticker in party purple. Never mind! You take a pair of scissors and cut one yourself. That’s fine for one party.

**Like in real life**

A shelf with one odd corner. You saw one board to fit, and not all of them.

**සරලව කිව්වොත්**

Party එකේ දම් පාටට sticker එකක් නැහැ. කමක් නැහැ! ඔයා කතුරක් අරගෙන ඔයාම එකක් කපනවා. එක party එකකට ඒක හොඳටම ඇති.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක අමුතු මුල්ලක් තියෙන රාක්කයක් වගේ. ඒකට හරියන්න එක ලෑල්ලක් කපනවා, ලෑලි ඔක්කොම නෙවෙයි.

#### Advanced

**How it works**

- **Square brackets take any value.** bg-[#7e3f8f], w-[37px] and even top-[calc(50%-4px)] worked (tried out).
- **It’s a normal class,** so hover: and md: work with it as well (tried out).
- **It’s for exceptions:** a picture that has to sit in one exact place, or a value from another program (general).
- **Check the steps first.** p-13 and p-4.5 worked without any brackets. Only p-4.3 didn’t (tried out).
- **Each value makes a rule of its own.** Five different widths gave five rules, so that the file grew with each one (tried out).

**Example**

_What’s inside the brackets_

```
const inside = /\[(.+)\]/;
const name = "bg-[#7e3f8f]";

name.match(inside)[1]; // "#7e3f8f"
```

**මෙය වැඩ කරන හැටි**

- **හතරැස් වරහන් ඇතුළට ඕනම value එකක් දාන්න පුළුවන්:** bg-[#7e3f8f], w-[37px], top-[calc(50%-4px)] පවා වැඩ කළා (try කරලා බැලුවා).
- **ඒකත් සාමාන්‍ය class එකක්:** ඒ නිසා hover: සහ md: ඒකත් එක්කත් වැඩ (try කරලා බැලුවා).
- **ඒක තියෙන්නේ විශේෂ දේවල් වලට:** හරියටම එක තැනක තියෙන්න ඕන පින්තූරයක්, නැත්නම් වෙන program එකකින් එන value එකක් වගේ (general).
- **මුලින්ම steps බලන්න:** p-13 සහ p-4.5 වරහන් නැතුවම වැඩ කළා. වැඩ කළේ නැත්තේ p-4.3 විතරයි (try කරලා බැලුවා).
- **හැම value එකකින්ම තමන්ගේම rule එකක් හැදෙනවා:** වෙනස් පළලවල් පහකින් rules පහක් ආවා, ඒ නිසා එකින් එකට file එක ලොකු වුණා (try කරලා බැලුවා).

**උදාහරණය**

_වරහන් ඇතුළේ තියෙන දේ_

```
const inside = /\[(.+)\]/;
const name = "bg-[#7e3f8f]";

name.match(inside)[1]; // "#7e3f8f"
```

_Words to know:_ Arbitrary value, Utility class · _Message:_ A colour of your own, in brackets

---

### 2. Three purples · දම් පාට තුනක්

**Watch:** The party is over, but the purple has stayed. And now there are more of them (“three kinds of purple?!”). How did that happen? (“typed again each time”). So the colour gets a name and a place on the list (“I call it party”). Now one sticker is enough (“one will do”), and all the buttons match (“one purple for all ✓”).

**බලන්න:** Party එක ඉවරයි, ඒත් දම් පාට තාම තියෙනවා. දැන් ඒවා ගොඩයි (“දම් පාට තුනක්?!”). ඒක වුණේ කොහොමද? (“හැම පාරම ආයෙත් type කළා”). ඒ නිසා ඒ පාටට නමකුයි, list එකේ තැනකුයි ලැබෙනවා (“මම ඒකට කියන්නේ party”). දැන් එක sticker එකක් ඇති (“එකක් ඇති”), buttons ඔක්කොම ගැළපෙනවා (“හැමෝටම එකම දම් පාට ✓”).

#### Beginner

**In simple words**

Three children cut their own purple stickers. One is dark, one is light, and one is a bit pink. Oh dear! So you write “party purple” on the list. Now the printer makes them, and they’re all the same.

**Like in real life**

Everybody mixes their own orange squash, and every glass tastes different. With one jug for all, it’s the same.

**සරලව කිව්වොත්**

ළමයි තුන් දෙනෙක් තමන්ගේම දම් පාට stickers කපනවා. එකක් තද පාටයි, එකක් ලා පාටයි, එකක් ටිකක් රෝස. අපොයි! ඒ නිසා ඔයා list එකේ “party දම්” කියලා ලියනවා. දැන් ඒවා හදන්නේ printer එක, ඔක්කොම එක වගේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැමෝම තමන්ගේ දොඩම් බීම එක තමන්ම හදාගන්නවා, හැම වීදුරුවකම රස වෙනස්. හැමෝටම එක jug එකක් තිබ්බොත්, රස එකයි.

#### Advanced

**How it works**

- **Once is an exception, three times is a rule.** When the same value is there again and again, it belongs in the theme (general).
- **One line is enough.** --color-party: #7e3f8f makes bg-party, text-party and border-party (tried out).
- **It works for sizes, too.** With --container-ticket: 37px, there was w-ticket and max-w-ticket. With --spacing-ticket, it also worked for padding (tried out).
- **Name it after its job,** and not after its colour. Then the party can be green next year (general). See Design Tokens.
- **Look for brackets now and then.** Search your code for -[#, and you’ll find the colours that aren’t on the list (general).

**Example**

_Three colours, or one name_

```
const cut = ["#7e3f8f", "#8a4a7f",
  "#6a3a9a"];
const named = cut.map(() => "party");

new Set(cut).size; // 3
new Set(named).size; // 1
```

**මෙය වැඩ කරන හැටි**

- **එක පාරක් නම් විශේෂ දෙයක්, තුන් පාරක් නම් rule එකක්:** එකම value එක ආයෙ ආයෙත් එනවා නම්, ඒක තියෙන්න ඕන theme එකේ (general).
- **එක පේළියක් ඇති:** --color-party: #7e3f8f එකෙන් bg-party, text-party, border-party හැදෙනවා (try කරලා බැලුවා).
- **Sizes වලටත් වැඩ:** --container-ticket: 37px දැම්මාම w-ticket සහ max-w-ticket ආවා. --spacing-ticket දැම්මාම padding වලටත් වැඩ කළා (try කරලා බැලුවා).
- **නම දාන්න ඒක කරන වැඩේට:** පාටට නෙවෙයි. එතකොට ලබන අවුරුද්දේ party එක කොළ පාට වෙන්නත් පුළුවන් (general). Design Tokens බලන්න.
- **ඉඳහිට වරහන් හොයලා බලන්න:** ඔයාගේ code එකේ -[# කියලා හොයන්න, එතකොට list එකේ නැති පාට අහු වෙනවා (general).

**උදාහරණය**

_පාට තුනක්, නැත්නම් එක නමක්_

```
const cut = ["#7e3f8f", "#8a4a7f",
  "#6a3a9a"];
const named = cut.map(() => "party");

new Set(cut).size; // 3
new Set(named).size; // 1
```

_Words to know:_ Theme, Design token, Arbitrary value · _Message:_ The theme, with party purple

---

## Parts of the scene

### Page code (code)

|                   | English                                                                                                                                                                                                                       | සිංහල                                                                                                                                                                                 |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Names the stickers                                                                                                                                                                                                            | Stickers වල නම් කියනවා                                                                                                                                                                 |
| Simple summary    | Here you write down which stickers go on the button.                                                                                                                                                                          | Button එකට අලවන්න ඕන stickers මොනවද කියලා මෙතන ලියලා තියෙනවා.                                                                                                                            |
| Like in real life | Like a shopping list: you write down what you need, and somebody else gets it.                                                                                                                                                | හරියට කඩේට යන list එකක් වගේ: ඔයා ඕන දේ ලියනවා, ගේන්නේ වෙන කෙනෙක්.                                                                                                                         |
| What it does      | Says what’s on the page; Names the stickers for each piece                                                                                                                                                                    | Page එකේ මොනවද තියෙන්නේ කියලා කියනවා; හැම කෑල්ලකටම stickers වල නම් කියනවා                                                                                                                   |
| Talks to          | Tailwind CSS; Button part                                                                                                                                                                                                     | Tailwind CSS; Button part                                                                                                                                                            |
| Technical summary | The HTML or the components of a page, with their class names.                                                                                                                                                                 | Page එකක HTML එක නැත්නම් components, ඒවායේ class නමුත් එක්ක.                                                                                                                              |
| How it works      | Tailwind reads these files as plain text, and looks for class names. It doesn’t run the code. So a name has to be in there as a whole. In the first scenario, it’s put together from pieces, and then there’s no rule for it. | Tailwind මේ files කියවන්නේ නිකම් අකුරු විදිහට, class නම් හොයාගෙන. Code එක run කරන්නේ නැහැ. ඒ නිසා නමක් එතන තියෙන්න ඕන මුළු නමක් විදිහටමයි. පළවෙනි scenario එකේ ඒක කෑලි වලින් හදනවා, එතකොට ඒකට rule එකක් නැහැ. |
| Responsibilities  | Describe the page; Name the classes of each piece                                                                                                                                                                             | Page එක විස්තර කරනවා; හැම කෑල්ලකම classes කියනවා                                                                                                                                         |
| Inputs            | What the zoo wants                                                                                                                                                                                                            | Zoo එකට ඕන දේ                                                                                                                                                                        |
| Outputs           | Class names, such as bg-blue-600                                                                                                                                                                                              | Class නම්, bg-blue-600 වගේ                                                                                                                                                            |
| Examples          | bg-blue-600 rounded-full px-4                                                                                                                                                                                                 | bg-blue-600 rounded-full px-4                                                                                                                                                        |
| Advantages        | You see at once what a piece looks like; No names to invent                                                                                                                                                                   | කෑල්ලක් පේන්නේ කොහොමද කියලා එවෙලේම පේනවා; නම් හිතන්න ඕන නැහැ                                                                                                                                |
| Limitations       | The lists can get long                                                                                                                                                                                                        | Lists දිග වෙන්න පුළුවන්                                                                                                                                                                   |
| Technologies      | HTML, React, Vue                                                                                                                                                                                                              |                                                                                                                                                                                      |

### Button part (part)

|                   | English                                                                                                                                                                        | සිංහල                                                                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Keeps the list                                                                                                                                                                 | List එක තියාගන්නවා                                                                                                                                             |
| Simple summary    | A stamp with all the stickers on it. You use it again and again.                                                                                                               | Stickers ඔක්කොම තියෙන සීල් එකක්. ඔයා ඒක ආයෙ ආයෙත් ගහනවා.                                                                                                           |
| Like in real life | Like a cookie cutter: you make the shape once, and every cookie looks the same.                                                                                                | හරියට cookie cutter එකක් වගේ: හැඩේ හදන්නේ එක පාරයි, හැම cookie එකම එක වගේ.                                                                                       |
| What it does      | Keeps the list in one place; Makes every button look the same                                                                                                                  | List එක එක තැනක තියාගන්නවා; හැම button එකක්ම එක වගේ කරනවා                                                                                                       |
| Talks to          | Tailwind CSS                                                                                                                                                                   | Tailwind CSS                                                                                                                                                 |
| Technical summary | A component that keeps the list of classes in one place.                                                                                                                       | Classes list එක එක තැනක තියාගන්න component එකක්.                                                                                                                |
| How it works      | The page only says Button. If the zoo wants another colour, only this part changes. In step 7, it also tidies up: when two classes want the same thing, it keeps the last one. | Page එක කියන්නේ Button කියලා විතරයි. Zoo එකට වෙන පාටක් ඕන වුණොත්, වෙනස් වෙන්නේ මේ කෑල්ල විතරයි. Step 7 දී ඒක පිළිවෙළකුත් කරනවා: classes දෙකකට එකම දේ ඕන වුණොත්, තියාගන්නේ අන්තිම එක. |
| Responsibilities  | Keep the list of classes; Leave out classes that clash                                                                                                                         | Classes list එක තියාගන්නවා; එකිනෙක හැප්පෙන classes අයින් කරනවා                                                                                                     |
| Inputs            | Class names from the page                                                                                                                                                      | Page එකෙන් එන class නම්                                                                                                                                        |
| Outputs           | One tidy list of classes                                                                                                                                                       | පිළිවෙළ කරපු classes list එකක්                                                                                                                                   |
| Examples          | \<Button>Buy\</Button>                                                                                                                                                         | \<Button>Buy\</Button>                                                                                                                                       |
| Advantages        | One change reaches every button                                                                                                                                                | එක වෙනසක් හැම button එකකටම යනවා                                                                                                                               |
| Limitations       | A part that’s made too early has to be taken apart again                                                                                                                       | ඕනවට වඩා කලින් හදපු කෑල්ලක් ආයෙත් ගලවන්න වෙනවා                                                                                                                      |
| Technologies      | React, class-variance-authority, tailwind-merge                                                                                                                                |                                                                                                                                                              |

### Theme (theme)

|                   | English                                                                                                                                                                                     | සිංහල                                                                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Colours and steps                                                                                                                                                                           | පාටයි steps යි                                                                                                                                                       |
| Simple summary    | The list with all the colours and sizes that the printer knows.                                                                                                                             | Printer එක දන්න පාට සහ sizes ඔක්කොම තියෙන list එක.                                                                                                                    |
| Like in real life | Like the board in an ice cream shop: what’s on it, you can order.                                                                                                                           | හරියට ice cream කඩේ board එක වගේ: ඒකේ තියෙන දේ ඔයාට ඉල්ලන්න පුළුවන්.                                                                                                      |
| What it does      | Knows all the colours; Knows how big a step is                                                                                                                                              | පාට ඔක්කොම දන්නවා; Step එකක් කොච්චර ලොකුද කියලා දන්නවා                                                                                                                    |
| Talks to          | Tailwind CSS                                                                                                                                                                                | Tailwind CSS                                                                                                                                                       |
| Technical summary | CSS variables inside @theme. They decide which classes there are, and what they mean.                                                                                                       | @theme ඇතුළේ තියෙන CSS variables. මොන classes තියෙනවද, ඒවායේ තේරුම මොකක්ද කියලා තීරණය කරන්නේ ඒවා.                                                                          |
| How it works      | One line in the theme is enough for a whole family of classes. --color-brand makes bg-brand, text-brand and border-brand. The values are also in the finished CSS, as normal CSS variables. | Theme එකේ එක පේළියක් ඇති classes පවුලකටම. --color-brand එකෙන් bg-brand, text-brand, border-brand හැදෙනවා. ඒ values ඉවර කරපු CSS එකෙත් තියෙනවා, සාමාන්‍ය CSS variables විදිහට. |
| Responsibilities  | Name the colours, sizes and breakpoints                                                                                                                                                     | පාට, sizes, breakpoints වලට නම් දෙනවා                                                                                                                               |
| Inputs            | Decisions by the designers                                                                                                                                                                  | Designers ලාගේ තීරණ                                                                                                                                                 |
| Outputs           | Values that the classes use                                                                                                                                                                 | Classes පාවිච්චි කරන values                                                                                                                                           |
| Examples          | --color-brand: #ff8f45                                                                                                                                                                      | --color-brand: #ff8f45                                                                                                                                             |
| Advantages        | Everybody uses the same colours; One place to change them                                                                                                                                   | හැමෝම එකම පාට පාවිච්චි කරනවා; වෙනස් කරන්න තියෙන්නේ එක තැනයි                                                                                                                |
| Limitations       | A new value has to be added before anybody can use it                                                                                                                                       | අලුත් value එකක් පාවිච්චි කරන්න කලින් ඒක list එකට දාන්න ඕන                                                                                                                   |
| Technologies      | @theme, CSS variables, Design tokens                                                                                                                                                        |                                                                                                                                                                    |

### Tailwind CSS (printer)

|                   | English                                                                                                                                                                         | සිංහල                                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Prints what’s used                                                                                                                                                              | ඕන ඒවා print කරනවා                                                                                                                        |
| Simple summary    | The printer with the huge sticker book. It only prints what you need.                                                                                                           | ලොකු sticker පොතක් තියෙන printer එක. ඒක print කරන්නේ ඔයාට ඕන ඒවා විතරයි.                                                                        |
| Like in real life | Like somebody who packs for a picnic: only what you’re going to eat comes along.                                                                                                | හරියට picnic එකකට බඩු ලෑස්ති කරන කෙනෙක් වගේ: ගෙනියන්නේ කන දේවල් විතරයි.                                                                             |
| What it does      | Looks for names of stickers; Prints each one just once                                                                                                                          | Stickers වල නම් හොයනවා; එකක් print කරන්නේ එක පාරයි                                                                                            |
| Talks to          | Finished CSS                                                                                                                                                                    | Finished CSS                                                                                                                              |
| Technical summary | A build tool. It looks for class names in your files, and writes a rule for each one that it knows.                                                                             | Build tool එකක්. ඔයාගේ files වල class නම් හොයලා, දන්න හැම එකකටම rule එකක් ලියනවා.                                                              |
| How it works      | It runs while the website is being built. Names that it doesn’t know are simply left out, without a message. Names with a prefix, such as hover: or md:, come last in the file. | ඒක වැඩ කරන්නේ website එක හදන වෙලාවේ. දන්නේ නැති නම් නිකම්ම අතාරිනවා, message එකක්වත් නැහැ. hover:, md: වගේ prefix එකක් තියෙන නම් file එකේ එන්නේ අන්තිමට. |
| Responsibilities  | Find the class names; Write one rule for each; Put the rules in order                                                                                                           | Class නම් හොයනවා; හැම එකකටම rule එකක් ලියනවා; Rules පිළිවෙළකට දානවා                                                                            |
| Inputs            | Your files, as plain text; The theme                                                                                                                                            | ඔයාගේ files, නිකම් අකුරු විදිහට; Theme එක                                                                                                       |
| Outputs           | A normal CSS file                                                                                                                                                               | සාමාන්‍ය CSS file එකක්                                                                                                                      |
| Examples          | Ten buttons, three rules                                                                                                                                                        | Buttons දහයයි, rules තුනයි                                                                                                                   |
| Advantages        | The file only has what’s used                                                                                                                                                   | File එකේ තියෙන්නේ පාවිච්චි කරන දේ විතරයි                                                                                                         |
| Limitations       | Can’t find names that are put together from pieces; Doesn’t tell you about typing mistakes                                                                                      | කෑලි වලින් හදපු නම් හොයාගන්න බැහැ; Type කරනකොට වැරදුණොත් කියන්නේ නැහැ                                                                               |
| Technologies      | Tailwind CSS, Vite, PostCSS, Turbopack                                                                                                                                          |                                                                                                                                           |

### Finished CSS (sheet)

|                   | English                                                                                                                                                                                             | සිංහල                                                                                                                                                                                            |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | What the browser reads                                                                                                                                                                              | Browser එක කියවන දේ                                                                                                                                                                              |
| Simple summary    | The printed sheet. Every sticker is on it just once.                                                                                                                                                | Print කරපු sheet එක. හැම sticker එකක්ම ඒකේ තියෙන්නේ එක පාරයි.                                                                                                                                        |
| Like in real life | Like a sheet of stickers from the printer: ten children can use it.                                                                                                                                 | හරියට printer එකෙන් එන sticker sheet එකක් වගේ: ළමයි දහ දෙනෙක්ට ඒක පාවිච්චි කරන්න පුළුවන්.                                                                                                                   |
| What it does      | Keeps the rules that are needed                                                                                                                                                                     | ඕන rules තියාගන්නවා                                                                                                                                                                               |
| Talks to          | Zoo page; Zoo on a phone                                                                                                                                                                            | Zoo page; Zoo on a phone                                                                                                                                                                        |
| Technical summary | A normal CSS file, with layers for the theme, the base and the utilities.                                                                                                                           | සාමාන්‍ය CSS file එකක්. Theme එකට, base එකට, utilities වලට වෙන වෙනම layers තියෙනවා.                                                                                                                |
| How it works      | The order in this file decides which of two equally strong rules wins. The order in the HTML doesn’t matter. A rule without a layer beats all the normal rules in layers, as you can see in step 8. | එක සමාන හයියක් තියෙන rules දෙකකින් දිනන්නේ මොකක්ද කියලා තීරණය වෙන්නේ මේ file එකේ පිළිවෙළෙන්. HTML එකේ පිළිවෙළ වැදගත් නැහැ. Layer එකක නැති rule එකක් layers වල තියෙන සාමාන්‍ය rules ඔක්කොම පරද්දනවා, step 8 දී ඒක පේනවා. |
| Responsibilities  | Have a rule ready for each class                                                                                                                                                                    | හැම class එකකටම rule එකක් ලෑස්ති කරගෙන ඉන්නවා                                                                                                                                                       |
| Inputs            | Rules from Tailwind CSS; Your own CSS                                                                                                                                                               | Tailwind CSS වලින් එන rules; ඔයාගේම CSS                                                                                                                                                           |
| Outputs           | The look of the page                                                                                                                                                                                | Page එක පේන විදිහ                                                                                                                                                                                 |
| Examples          | .bg-blue-600 { … }                                                                                                                                                                                  | .bg-blue-600 { … }                                                                                                                                                                              |
| Advantages        | Hardly grows when the page does                                                                                                                                                                     | Page එක ලොකු වුණත් මේක ලොකු වෙන්නේ නැති තරම්                                                                                                                                                           |
| Limitations       | Old rules can win against the new ones                                                                                                                                                              | පරණ rules අලුත් ඒවා පරද්දන්න පුළුවන්                                                                                                                                                                   |
| Technologies      | CSS, Cascade layers                                                                                                                                                                                 |                                                                                                                                                                                                 |

### Zoo page (page)

|                   | English                                                                                                                                                                      | සිංහල                                                                                                                                        |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | On a computer                                                                                                                                                                | Computer එකක                                                                                                                                |
| Simple summary    | The page where you buy tickets, on a computer.                                                                                                                               | ඔයා tickets ගන්න page එක, computer එකක.                                                                                                      |
| Like in real life | Like a toy car with stickers on it: you can see what was put on.                                                                                                             | හරියට stickers අලවපු සෙල්ලම් කාර් එකක් වගේ: අලවපු දේ බැලුවම පේනවා.                                                                                  |
| What it does      | Shows the button; Wears the stickers                                                                                                                                         | Button එක පෙන්නනවා; Stickers ඇඳගෙන ඉන්නවා                                                                                                     |
| Talks to          | Finished CSS                                                                                                                                                                 | Finished CSS                                                                                                                                |
| Technical summary | The browser only sees classes and a CSS file. It doesn’t know that Tailwind made them.                                                                                       | Browser එකට පේන්නේ classes යි CSS file එකයි විතරයි. ඒවා හැදුවේ Tailwind කියලා ඒක දන්නේ නැහැ.                                                        |
| How it works      | Through the lens in step 1, you can see the three names behind the button. When a name has no rule, the button simply stays bare. That’s what happens in the first scenario. | Step 1 දී lens එකෙන් බැලුවම button එක පිටිපස්සේ තියෙන නම් තුන පේනවා. නමකට rule එකක් නැත්නම්, button එක නිකම්ම නිකම් ඉන්නවා. පළවෙනි scenario එකේ වෙන්නේ ඒක තමයි. |
| Responsibilities  | Show the page with its look                                                                                                                                                  | Page එක look එකත් එක්ක පෙන්නනවා                                                                                                                |
| Inputs            | HTML with class names; The finished CSS                                                                                                                                      | Class නම් තියෙන HTML; ඉවර කරපු CSS එක                                                                                                          |
| Outputs           | What visitors see                                                                                                                                                            | Visitors ලට පේන දේ                                                                                                                          |
| Examples          | class="bg-blue-600 …"                                                                                                                                                        | class="bg-blue-600 …"                                                                                                                       |
| Advantages        | No Tailwind code in the visitor’s browser                                                                                                                                    | Visitor ගේ browser එකේ Tailwind code නැහැ                                                                                                   |
| Limitations       | A class that’s only added in the browser has no rule                                                                                                                         | Browser එකේදී විතරක් දාන class එකකට rule එකක් නැහැ                                                                                              |
| Technologies      | HTML, CSS, Next.js                                                                                                                                                           |                                                                                                                                             |

### Zoo on a phone (phone)

|                   | English                                                                                                                                                                                       | සිංහල                                                                                                                                                                   |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | The same page                                                                                                                                                                                 | ඒ page එකමයි                                                                                                                                                            |
| Simple summary    | The same page on a small screen.                                                                                                                                                              | ඒ page එකම, පොඩි screen එකක.                                                                                                                                            |
| Like in real life | Like a folding table in a small kitchen: it stays folded.                                                                                                                                     | හරියට පොඩි කුස්සියක තියෙන නවන මේසයක් වගේ: ඒක නවලාම තියනවා.                                                                                                                     |
| What it does      | Shows the same page, only narrower                                                                                                                                                            | ඒ page එකම පෙන්නනවා, පළල අඩුයි විතරයි                                                                                                                                       |
| Talks to          | Finished CSS                                                                                                                                                                                  | Finished CSS                                                                                                                                                           |
| Technical summary | The same HTML and the same CSS, on a narrow screen.                                                                                                                                           | ඒ HTML එකමයි, ඒ CSS එකමයි, පටු screen එකක.                                                                                                                                |
| How it works      | Classes without a prefix count here. Rules that start with md: don’t, because the screen is too narrow for them. The page needs the viewport meta tag, so that the phone uses its real width. | මෙතන වැඩ කරන්නේ prefix එකක් නැති classes. md: වලින් පටන් ගන්න rules වැඩ කරන්නේ නැහැ, ඒවාට මේ screen එක පටු වැඩියි. Phone එක ඒකේ ඇත්ත පළල ගන්න නම්, page එකට viewport meta tag එක ඕන. |
| Responsibilities  | Show the page on a narrow screen                                                                                                                                                              | පටු screen එකක page එක පෙන්නනවා                                                                                                                                          |
| Inputs            | HTML with class names; The finished CSS                                                                                                                                                       | Class නම් තියෙන HTML; ඉවර කරපු CSS එක                                                                                                                                     |
| Outputs           | What visitors see on the way                                                                                                                                                                  | Visitors ලට යන ගමන් පේන දේ                                                                                                                                              |
| Examples          | 390 pixels: full width                                                                                                                                                                        | Pixels 390: මුළු පළලටම                                                                                                                                                   |
| Advantages        | One page for all screens                                                                                                                                                                      | හැම screen එකකටම එක page එකයි                                                                                                                                           |
| Limitations       | Shows mistakes that you don’t see on a big screen                                                                                                                                             | ලොකු screen එකක පේන්නේ නැති වැරදි මෙතන පේනවා                                                                                                                               |
| Technologies      | Media queries, Viewport meta tag                                                                                                                                                              |                                                                                                                                                                        |

## Words to know

| Term            | English                                                                                                  | සිංහල                                                                                         |
| --------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Arbitrary value | A value of your own in square brackets, such as w-[37px]. It doesn’t have to be in the theme.            | කොටු වරහන් ඇතුළේ ලියන ඔයාගේම value එකක්, w-[37px] වගේ. ඒක theme එකේ තියෙන්න ඕන නැහැ.                |
| Breakpoint      | The width from which a page looks different, such as 768 pixels.                                         | Page එක වෙනස් විදිහකට පේන්න පටන් ගන්න පළල, pixels 768 වගේ.                                         |
| Build time      | The moment when your code is turned into the finished website, before anybody visits it.                 | කවුරුවත් website එකට එන්න කලින්, ඔයාගේ code එක ඉවර website එකක් කරන වෙලාව.                          |
| Bundle          | The code that a visitor has to load, packed into one or a few files.                                     | Visitor කෙනෙක්ට load කරන්න වෙන code එක, file එකකට නැත්නම් කිහිපයකට ඇසුරුම් කරලා.                      |
| Cascade         | How the browser decides which rule wins when several want the same thing.                                | Rules කිහිපයකට එකම දේ ඕන වුණාම, දිනන්නේ මොකක්ද කියලා browser එක තීරණය කරන විදිහ.                       |
| Cascade layer   | A group of CSS rules with a name. Which layer wins is decided by their order.                            | නමක් තියෙන CSS rules කණ්ඩායමක්. මොන layer එකද දිනන්නේ කියලා තීරණය වෙන්නේ ඒවායේ පිළිවෙළෙන්.               |
| Class           | A name on a piece of the page. CSS rules can look for it.                                                | Page එකේ කෑල්ලකට දාන නමක්. CSS rules වලට ඒක හොයන්න පුළුවන්.                                        |
| Component       | A piece of a page with its own code, such as a button.                                                   | තමන්ගේම code එකක් තියෙන page එකේ කෑල්ලක්, button එකක් වගේ.                                         |
| Compression     | Making a file smaller for the journey. It works best when things repeat.                                 | යවන්න කලින් file එකක් පොඩි කරන එක. එකම දේවල් ආයෙ ආයෙත් එනකොට තමයි ඒක හොඳටම වැඩ.                      |
| CSS variable    | A value with a name, such as --color-brand. Rules can read it with var().                                | නමක් තියෙන value එකක්, --color-brand වගේ. Rules ඒක කියවන්නේ var() එකෙන්.                           |
| Design token    | A design decision with a name, such as the brand colour.                                                 | නමක් තියෙන design තීරණයක්, brand එකේ පාට වගේ.                                                    |
| Media query     | A question in CSS, such as: is the screen wide enough? The rules inside only count if the answer is yes. | CSS එකේ අහන ප්‍රශ්නයක්, screen එක පළල ඇතිද වගේ. උත්තරේ “ඔව්” නම් විතරයි ඒක ඇතුළේ තියෙන rules වැඩ කරන්නේ. |
| Mobile-first    | You start with the small screen, and then add what’s different on bigger ones.                           | පොඩි screen එකෙන් පටන් අරගෙන, ලොකු ඒවායේ වෙනස් වෙන දේ පස්සේ එකතු කරන එක.                            |
| Preflight       | The part of Tailwind that first takes away the browser’s own looks.                                      | Browser එකේම looks මුලින්ම අයින් කරන Tailwind කෑල්ල.                                               |
| Theme           | The list of colours, sizes and other values that the classes are made from.                              | Classes හදන්න ගන්න පාට, sizes සහ අනිත් values තියෙන list එක.                                      |
| Utility class   | A class that does just one small thing, such as making the background blue.                              | එක පොඩි දෙයක් විතරක් කරන class එකක්, background එක නිල් කරනවා වගේ.                                  |
| Variant         | A word in front of a class that says when it counts, such as hover: or md:.                              | Class එකක් වැඩ කරන්නේ කවද්ද කියලා කියන, ඒකේ ඉස්සරහින් තියෙන වචනයක්, hover: නැත්නම් md: වගේ.              |

## Message captions

| Message          | English                                           | සිංහල                                     |
| ---------------- | ------------------------------------------------- | ---------------------------------------- |
| classes          | The button, with three class names                | Button එකයි, class නම් තුනයි                 |
| classes-10       | Ten buttons, always the same names                | Buttons දහයයි, හැම එකේම එකම නම්            |
| class-orange     | One button, now in orange                         | එක button එකක්, දැන් orange පාටින්           |
| class-brand      | The button, in the zoo’s colour                   | Button එක, zoo එකේ පාටින්                  |
| class-hover      | The button, and what it does under the mouse      | Button එකයි, mouse එක ආවම ඒක කරන දේයි      |
| class-dark       | The whole page, black in the dark                 | මුළු page එකම, කළුවරේදී කළු පාටින්              |
| class-md         | The button: full width, and small from 768 pixels | Button එක: මුළු පළලටම, pixels 768 ඉඳන් පොඩියි |
| both-blue-last   | Two colours, blue last                            | පාට දෙකක්, නිල් එක අන්තිමට                    |
| both-orange-last | Two colours, orange last                          | පාට දෙකක්, orange එක අන්තිමට                |
| one-left         | Only the last colour is left                      | ඉතුරු අන්තිම පාට විතරයි                        |
| pieces           | A name put together from pieces                   | කෑලි වලින් හදපු නමක්                          |
| table            | A table with whole names                          | මුළු නම් තියෙන table එකක්                     |
| class-cut        | A colour of your own, in brackets                 | ඔයාගේම පාටක්, කොටු වරහන් ඇතුළේ               |
| class-party      | The button, in party purple                       | Button එක, party දම් පාටින්                 |
| list             | The list, now in one place                        | List එක, දැන් එක තැනක                     |
| list-brand       | The list, with the zoo’s colour                   | List එක, zoo එකේ පාටත් එක්ක                |
| theme-brand      | The theme, with the zoo’s colour                  | Theme එක, zoo එකේ පාටත් එක්ක               |
| theme-party      | The theme, with party purple                      | Theme එක, party දම් පාටත් එක්ක              |
| rules-3          | Three small rules                                 | පොඩි rules තුනක්                            |
| rule-orange      | One more rule, for orange                         | Orange එකට තව rule එකක්                   |
| rule-brand       | The rule for the zoo’s colour                     | Zoo එකේ පාටට rule එක                     |
| rule-hover       | A rule that waits for the mouse                   | Mouse එක එනකම් බලන් ඉන්න rule එකක්           |
| rule-dark        | A rule that waits for the dark                    | කළුවර වෙනකම් බලන් ඉන්න rule එකක්              |
| rule-md          | A rule that asks for space                        | ඉඩ තියෙනවද අහන rule එකක්                   |
| rules-blue       | The rule for blue                                 | නිල් පාටට rule එක                          |
| rules-two        | The rules for blue and orange                     | නිල් එකටයි orange එකටයි rules                |
| rule-cut         | The rule for your own colour                      | ඔයාගේම පාටට rule එක                      |
| rule-party       | One rule for party purple                         | Party දම් පාටට එක rule එකයි                |
| load-css         | The page loads the finished CSS                   | Page එක ඉවර කරපු CSS එක load කරනවා        |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English                  | සිංහල                   |
| --------------- | ------------------------ | ---------------------- |
| so-grey         | I look so grey           | මම හරිම අළු පාටයි         |
| three-names     | blue, round and roomy    | නිල්, රවුම්, ඉඩ ඇති         |
| have-those      | I’ve got all three       | තුනම මගේ ළඟ තියෙනවා      |
| small-rules     | three very small rules   | හරිම පොඩි rules තුනක්      |
| dressed         | blue, round and roomy ✓  | නිල්, රවුම්, ඉඩ ඇති ✓       |
| three-classes   | just three names         | නම් තුනයි, එච්චරයි          |
| no-name         | no name to invent ✓      | අලුත් නමක් ඕන නෑ ✓        |
| ten-buttons     | ten buttons now          | දැන් buttons දහයක්       |
| printed-already | they’re printed already  | ඒවා දැනටමත් print කළා   |
| still-three     | still just three ✓       | තාම තුනයි ✓              |
| one-orange      | and one in orange        | එකක් orange පාටින්        |
| one-more        | orange? one more, then   | orange? එහෙනම් තව එකක්   |
| now-four        | now there are four       | දැන් හතරක්               |
| all-there       | everything’s there ✓     | ඔක්කොම තියෙනවා ✓         |
| rest-stays      | the rest stays in here ✓ | අනිත් ඒවා මෙතනම ✓        |
| colours-steps   | I know colours and steps | මම පාටයි steps යි දන්නවා  |
| four-steps      | px-4 means four steps    | px-4 කියන්නේ steps 4ක්    |
| own-orange      | and the zoo’s orange?    | zoo එකේ orange එක?     |
| never-heard     | brand? not on the list   | brand? list එකේ නෑ     |
| this-orange     | brand is this orange     | brand කියන්නේ මේ orange  |
| now-i-can       | now I can print it       | දැන් නම් පුළුවන්            |
| own-colour      | our very own colour ✓    | අපේම පාටක් ✓            |
| change-here     | change it once, in here  | මෙතනින් මාරු කළාම ඇති      |
| blue-if-mouse   | blue under the mouse     | mouse එක ආවම නිල්        |
| waits           | a sticker that waits     | බලන් ඉන්න sticker එකක්    |
| only-if         | only if a mouse is there | mouse එකක් ආවොත් විතරයි    |
| nobody-here     | nobody here yet          | තාම කවුරුත් නෑ            |
| a-mouse         | a mouse! now I’m blue ✓  | mouse එකක්! දැන් නිල් ✓    |
| black-at-night  | and black at night       | රෑට කළු පාටයි            |
| only-dark       | only when it’s dark      | කළුවර වුණොත් විතරයි         |
| good-night      | good night ✓             | සුබ රාත්‍රියක් ✓           |
| fits-me         | as wide as I am ✓        | මගේ පළලටම හරි ✓         |
| too-wide        | far too wide for me!     | මට නම් පළල වැඩියි!        |
| from-768        | from 768 pixels: small   | 768 pixels ඉඳන් පොඩියි    |
| md-means        | md: from there on        | md: එතනින් එහාට          |
| one-rule-asks   | this one asks for space  | මේක ඉඩ තියෙනවද අහනවා    |
| much-better     | much better ✓            | දැන් නම් හොඳයි ✓          |
| i-stay          | I stay as I am ✓         | මම හිටපු විදිහටම ✓         |
| same-list       | the same list, ten times | එකම list එක, දහ පාරක්   |
| keep-it         | I’ll keep it for you     | මම ඒක තියාගන්නම්          |
| just-button     | now I just say Button    | දැන් Button කිව්වම ඇති     |
| orange-please   | orange from now on       | දැන් ඉඳන් orange         |
| brand-again     | brand? no problem        | brand? ලේසියි            |
| all-ten         | all ten at once ✓        | දහයම එක පාරට ✓         |
| blue-on-top     | blue goes on last        | නිල් එක අන්තිමට දානවා      |
| still-orange    | I’m still orange?!       | මම තාම orange?!        |
| other-way       | and the other way round? | අනික් පැත්තට දැම්මොත්?      |
| orange-again    | orange again!            | ආයෙත් orange!           |
| lower-wins      | orange comes last in me  | මගේ අන්තිමට orange       |
| one-goes        | only the last one stays  | අන්තිම එක විතරයි ඉතුරු       |
| orange-gone     | no more orange in here   | දැන් මෙතන orange නෑ     |
| blue-now        | now I’m blue ✓           | දැන් මම නිල් ✓            |
| long-but-here   | long, but all in here    | දිගයි, ඒත් ඔක්කොම මෙතන     |
| one-list        | one list for everybody   | හැමෝටම එක list එකයි     |
| need-parts      | parts keep it tidy       | parts තිබ්බොත් පිළිවෙළයි     |
| learn-names     | you have to learn names  | නම් ඉගෙන ගන්න ඕන         |
| old-and-new     | old and new together     | පරණයි අලුතුයි එකට          |
| old-wins        | but the old rule wins!   | ඒත් දිනන්නේ පරණ rule එක   |
| still-grey      | so I’m still grey        | ඉතින් මම තාම අළු          |
| old-gone        | the old rule is gone ✓   | පරණ rule එක දැන් නෑ ✓   |
| blue-at-last    | blue at last ✓           | අන්තිමට නිල් වුණා ✓         |
| i-build-it      | I build the name myself  | නම මමම හදාගන්නම්         |
| no-such         | not a whole name         | මේක මුළු නම නෙවෙයි        |
| nothing-new     | nothing new for me       | මට අලුත් දෙයක් නෑ         |
| no-blue         | where’s my blue? ✗       | මගේ නිල් පාට කෝ? ✗       |
| nobody-asked    | nobody asked for blue    | නිල් ඉල්ලුවේ කවුරුත් නෑ       |
| whole-list      | two whole names          | මුළු නම් දෙකක්             |
| can-read        | those I can read         | ඒවා නම් කියවන්න පුළුවන්      |
| blue-orange     | blue and orange          | නිල් එකයි orange එකයි      |
| there-it-is     | there’s my blue ✓        | මෙන්න මගේ නිල් පාට ✓      |
| purple-party    | purple, for the party    | party එකට දම් පාටක්      |
| no-purple       | I don’t have that one    | ඒ පාට මගේ ළඟ නෑ        |
| in-brackets     | then I cut my own        | එහෙනම් මමම කපාගන්නම්      |
| cut-to-order    | cut to order!            | කිව්ව විදිහටම කැපුවා!       |
| purple          | purple, just this once ✓ | දම් පාට, මේ පාර විතරයි ✓  |
| which-purple    | three kinds of purple?!  | දම් පාට තුනක්?!           |
| typed-again     | typed again each time    | හැම පාරම ආයෙත් type කළා |
| call-it-party   | I call it party          | මම ඒකට කියන්නේ party     |
| one-will-do     | one will do              | එකක් ඇති                 |
| one-purple      | one purple for all ✓     | හැමෝටම එකම දම් පාට ✓    |
