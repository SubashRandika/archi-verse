# Theming module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/theming/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [theming.md](theming.md).

---

## Main path

## Same names, second list · එකම නම්, දෙවෙනි list එකක්

### 1. Too bright at night · රෑට එළිය වැඩියි

**Watch:** Nila’s in bed, and the light is off (“it’s night here”). But the zoo’s page is as white as ever (“ouch, so bright!”). Kai has a quick idea (“flip all the colours!”). Now the page is dark. But the penguin looks like a photo negative (“a ghost penguin?!”). And what’s that in the pool (“mustard water?!”)?

**බලන්න:** Nila ඇඳේ, light එකත් නිවලා (“මෙහේ දැන් රෑ”). ඒත් zoo එකේ page එක තාම සුදුම සුදුයි (“අයියෝ, එළිය වැඩියි!”). Kai ට ඉක්මන් අදහසක් එනවා (“පාට ඔක්කොම පෙරළන්න!”). දැන් page එක dark. ඒත් penguin පේන්නේ photo negative එකක් වගේ (“හොල්මන් penguin?!”). Pool එකේ තියෙන්නේ මොනවද (“අබ පාට වතුර?!”)?

#### Beginner

**In simple words**

It’s late, and you’d like to look at your picture once more. But the paper’s so white that you have to squint! So you say: “Everything the other way round!” Now the white paper is black. But the penguin is white, and the blue pond is yellow. That’s not your picture any more.

**Like in real life**

At night, you turn on the little lamp, and not the big one. You don’t paint the whole room black.

**සරලව කිව්වොත්**

දැන් රෑ වෙලා, ඔයාට පින්තූරේ තව එක පාරක් බලන්න ඕන. ඒත් කොළේ කොච්චර සුදුද කිව්වොත් ඇස් පොඩි කරගන්න වෙනවා! ඉතින් ඔයා කියනවා: “ඔක්කොම අනිත් පැත්ත!” දැන් සුදු කොළේ කළුයි. ඒත් penguin සුදුයි, නිල් පොකුණ කහ පාටයි. ඒක දැන් ඔයාගේ පින්තූරේ නෙවෙයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

රෑට ඔයා දාන්නේ පොඩි lamp එක, ලොකු එක නෙවෙයි. මුළු කාමරේම කළු පාට කරන්නේ නැහැ.

#### Advanced

**How it works**

- **Why a dark theme?** In a dark room, a white page is tiring for many people. Some always prefer dark, and others read dark text on a light page better (general). Some even need colours with less contrast (W3C). So it should be a choice.
- **Turning everything around is one line of CSS:** filter: invert(1). The blue turned into #da9c14, a mustard yellow, and the penguin’s black coat became nearly white (tried out).
- **It doesn’t know what a colour is for.** Photos, logos and the penguin should stay as they are. Some pages turn those back again with a second filter, and so one trick needs another (general).
- **White becomes pure black.** Many dark themes use a dark grey or green instead, because that’s softer (general).
- **What’s missing is a decision for each colour.** The names for that are already there. See Design Tokens.

**Example**

_Every number the other way round_

```
const blue = [37, 99, 235];
const flip = (n) => 255 - n;

blue.map(flip); // [218,156,20]
```

**මෙය වැඩ කරන හැටි**

- **Dark theme එකක් මොකටද?** කළුවරේ සුදු page එකක් බැලුවම ගොඩක් අයගේ ඇස් මහන්සි වෙනවා. සමහරු හැමදාම කැමති dark වලට, තව සමහරුන්ට ලේසි light page එකක තද අකුරු කියවන්න (general). සමහරුන්ට ඕන contrast එක අඩු colours (W3C). ඒ නිසා ඒක තෝරන්න දෙන්න ඕන.
- **ඔක්කොම පෙරළන්න CSS එක පේළියයි:** ඒක filter: invert(1). නිල් එක #da9c14 වුණා, ඒ කියන්නේ අබ කහ. Penguin ගේ කළු කබාය සුදු වගේ වුණා (try කරලා බැලුවා).
- **පාටක් තියෙන්නේ මොකටද කියලා ඒක දන්නේ නැහැ:** Photos, logos, penguin තිබුණ විදිහටම තියෙන්න ඕන. සමහර pages ඒවා තව filter එකකින් ආපහු පෙරළනවා. ඉතින් එක trick එකකට තව එකක් ඕන වෙනවා (general).
- **සුදු එක තනි කළු වෙනවා:** Dark themes ගොඩක් ඒ වෙනුවට තද අළු, තද කොළ වගේ පාටක් ගන්නවා, ඇස් වලට ඒක සනීප නිසා (general).
- **අඩු වෙලා තියෙන්නේ හැම පාටකටම තීරණයක්:** ඒකට ඕන නම් දැනටමත් තියෙනවා. Design Tokens බලන්න.

**උදාහරණය**

_හැම number එකක්ම අනිත් පැත්තට_

```
const blue = [37, 99, 235];
const flip = (n) => 255 - n;

blue.map(flip); // [218,156,20]
```

_Words to know:_ Dark theme · _Message:_ The page by day: white

---

### 2. Two lists, same names · Lists දෙකයි, නම් එකයි

**Watch:** Through the lens, you can see that the page doesn’t know any colours at all (“only names in here”). By day, it asks the Day list (“page? white!”). So Kai writes a second list, with the same names and other colours (“same names, for night”). A single mark on the page says which list counts (“data-theme="dark"”). Now it asks the other list (“page? dark green!”). The page is dark, and the text is light (“soft on the eyes ✓”).

**බලන්න:** Lens එකෙන් බැලුවම පේනවා, page එක පාටක් ගැන මුකුත්ම දන්නේ නැහැ (“මෙතන නම් විතරයි”). දවල්ට ඒක අහන්නේ Day list එකෙන් (“page? සුදු!”). ඉතින් Kai ඒ නම්ම තියෙන, පාට වෙනස් දෙවෙනි list එකක් ලියනවා (“එකම නම්, රෑට”). බලන්න ඕන මොන list එකද කියලා කියන්නේ page එකේ එකම එක mark එකකින් (“data-theme="dark"”). දැන් ඒක අහන්නේ අනිත් list එකෙන් (“page? තද කොළ!”). Page එක dark, අකුරු ලා පාටයි (“ඇස් වලට සනීපයි ✓”).

#### Beginner

**In simple words**

On the wall, there’s your list: “Paper: white. Writing: black.” Next to it, you hang up a second one, with a moon on it: “Paper: dark. Writing: white.” The words on the left are the same on both. When it gets dark, you just look at the list with the moon.

**Like in real life**

Nila has clothes for the day and pyjamas for the night. It’s still Nila. And there’s a top and trousers in both piles.

**සරලව කිව්වොත්**

බිත්තියේ ඔයාගේ list එක තියෙනවා: “කොළේ: සුදු. අකුරු: කළු.” ඒක ළඟින් ඔයා හඳක් ඇඳපු දෙවෙනි එකක් එල්ලනවා: “කොළේ: තද පාට. අකුරු: සුදු.” වම් පැත්තේ වචන දෙකේම එකයි. රෑ වුණාම ඔයා බලන්නේ හඳ තියෙන list එක.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Nila ට දවල්ට ඇඳුමකුයි, රෑට pyjamas එකකුයි තියෙනවා. ඒත් ඒ Nila මයි. දෙකේම උඩට එකකුයි යටට එකකුයි තියෙනවා.

#### Advanced

**How it works**

- **A theme is a set of values for the same names.** With one attribute on \<html>, the page, the card and all 100 buttons changed. Nobody touched the HTML or the CSS of the parts (tried out).
- **The mark can be an attribute or a class.** Under it, the values for the night replace the ones for the day (general). See CSS Variables.
- **The day is the base.** If a name is missing in the night list, it keeps its value from the day (general). On this website, dark is the base, with 70 names. The light list only has the 28 that differ (this app).
- **Only names with a purpose change.** page can be dark, but blue-600 always stays the same blue (general). See Design Tokens.
- **There are other ways.** Each part can carry both colours, for example with dark: in Tailwind CSS (general). Or CSS picks one of two values with light-dark(), which works in all big browsers since May 2024 (MDN).

**Example**

_One name, two answers_

```
const lists = {
  light: { page: "#ffffff" },
  dark: { page: "#13241e" },
};
const colour = (name, mark) =>
  lists[mark][name];

colour("page", "light"); // "#ffffff"
colour("page", "dark"); // "#13241e"
```

**මෙය වැඩ කරන හැටි**

- **Theme එකක් කියන්නේ එකම නම් වලට values කට්ටලයක්:** \<html> එකේ එක attribute එකකින් page එකයි, card එකයි, buttons 100මයි වෙනස් වුණා. HTML වත්, parts වල CSS වත් කවුරුත් ඇල්ලුවේ නැහැ (try කරලා බැලුවා).
- **Mark එක attribute එකක් නැත්නම් class එකක්:** ඒක යටතේ, දවල් values වෙනුවට එන්නේ රෑ values (general). CSS Variables බලන්න.
- **මුල් එක දවල් එක:** Night list එකේ නමක් නැත්නම්, ඒකට තියෙන්නේ දවල් value එකමයි (general). මේ website එකේ මුල් එක dark, නම් 70ක් තියෙනවා. Light list එකේ තියෙන්නේ වෙනස් වෙන 28 විතරයි (මේ app එක).
- **වෙනස් වෙන්නේ වැඩේ කියන නම් විතරයි:** page එකට dark වෙන්න පුළුවන්, ඒත් blue-600 හැමදාම ඒ නිල් එකමයි (general). Design Tokens බලන්න.
- **වෙන විදිහලුත් තියෙනවා:** හැම part එකකටම පාට දෙකම තියාගන්න පුළුවන්. උදාහරණ: Tailwind CSS වල dark: (general). නැත්නම් CSS එකම light-dark() එකෙන් values දෙකෙන් එකක් තෝරනවා. ඒක 2024 මැයි ඉඳන් ලොකු browsers ඔක්කොගෙම වැඩ (MDN).

**උදාහරණය**

_නම එකයි, උත්තර දෙකයි_

```
const lists = {
  light: { page: "#ffffff" },
  dark: { page: "#13241e" },
};
const colour = (name, mark) =>
  lists[mark][name];

colour("page", "light"); // "#ffffff"
colour("page", "dark"); // "#13241e"
```

_Words to know:_ Theme, Semantic token · _Message:_ The page at night: dark green

---

### 3. Night isn’t day turned around · රෑ කියන්නේ පෙරළපු දවල නෙවෙයි

**Watch:** Kai has only changed the page and the text so far, and now it shows. The blue is too dark for a dark page (“can’t read Tickets”). The penguin’s coat has the same colour as the page (“where’s the penguin?”). And the card doesn’t stand out any more (“no shadow at night”). So the night gets colours of its own (“lighter blue, please”). The card gets a lighter green (“and a lighter card”). And there’s the penguin again (“there you are ✓”).

**බලන්න:** Kai මෙච්චර වෙලා වෙනස් කළේ page එකයි අකුරුයි විතරයි, දැන් ඒක පේනවා. Dark page එකකට නිල් එක තද වැඩියි (“Tickets කියවන්න බැහැ”). Penguin ගේ කබායයි page එකයි එකම පාටයි (“penguin කෝ?”). Card එකත් කැපිලා පේන්නේ නැහැ (“රෑට shadow එකක් නැහැ”). ඉතින් රෑටම කියලා පාට එනවා (“ලා නිල් එකක් දෙන්න”). Card එකට ටිකක් ලා කොළ පාටක් (“card එකත් ටිකක් ලා”). දැන් penguin ආයෙත් පේනවා (“ආ, මෙන්න ඉන්නවා ✓”).

#### Beginner

**In simple words**

You draw a dark blue fish on dark paper. Where is it? You can’t see it! On white paper, it looked so nice. So on dark paper, you take the light blue pencil. It’s still the blue fish, only with a colour that glows a little.

**Like in real life**

At night, you can hardly see somebody in a black coat. That’s why there are bright stripes on your jacket.

**සරලව කිව්වොත්**

ඔයා තද පාට කොළයක තද නිල් මාළුවෙක් අඳිනවා. මාළුවා කොහෙද? පේන්නේ නැහැ! සුදු කොළේ නම් හරිම ලස්සනයි. ඉතින් තද පාට කොළේට ඔයා ගන්නේ ලා නිල් පැන්සල. ඒ තාමත් නිල් මාළුවාමයි, පාට ටිකක් දිලිසෙනවා විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

රෑට කළු කබායක් ඇඳපු කෙනෙක්ව පේන්නෙම නැති තරම්. ඒකයි ඔයාගේ jacket එකේ දිලිසෙන ඉරි තියෙන්නේ.

#### Advanced

**How it works**

- **Work out the contrast again.** The blue has 5.2 to 1 on white, but only 3.1 to 1 on the dark page. The light blue has 9.0 to 1 there, but only 1.8 to 1 on white (worked out). Level AA of WCAG asks for at least 4.5, and 3 for large text. Rounding up doesn’t count (W3C). See WCAG.
- **Colours come in pairs.** White text on the light blue would have 1.8 to 1. So by night, the text in the header and on the button is dark, with 9.0 to 1 (worked out).
- **A shadow needs light.** The same shadow had a contrast of 1.4 to the page by day, 1.1 on the dark page, and none at all on pure black (tried out). So by night, things that lie on top often get a lighter colour (general).
- **Pictures bring their own colours.** The penguin’s coat and the dark page are the same colour. A lighter background, an outline or a second picture helps (general).
- **Test it with real pages.** In a list, every colour looks fine. You only see the penguin’s problem on the page (general).

**Example**

_Good enough to read?_

```
const contrast = {
  day: 5.2, night: 3.1,
};
const ok = (c) => c >= 4.5;

ok(contrast.day); // true
ok(contrast.night); // false
```

**මෙය වැඩ කරන හැටි**

- **Contrast එක ආයෙත් ගණන් හදන්න:** නිල් එකේ contrast එක සුදු උඩ 5.2යි, dark page එකේ 3.1යි විතරයි. ලා නිල් එක එතන 9.0යි, ඒත් සුදු උඩ 1.8යි (ගණන් හදලා). WCAG වල AA level එකට අඩුම තරමේ 4.5ක් ඕන, ලොකු අකුරු වලට 3යි. උඩට round කරන්න බැහැ (W3C). WCAG බලන්න.
- **Colours එන්නේ ජෝඩු විදිහට:** ලා නිල් එක උඩ සුදු අකුරු දැම්මොත් 1.8යි. ඒ නිසා රෑට header එකෙයි button එකෙයි අකුරු තද පාටයි, එතකොට 9.0යි (ගණන් හදලා).
- **Shadow එකකට එළිය ඕන:** එකම shadow එකේ contrast එක දවල්ට page එකත් එක්ක 1.4යි, dark page එකේ 1.1යි, තනි කළු උඩ මුකුත්ම නැහැ (try කරලා බැලුවා). ඒ නිසා රෑට, උඩින් තියෙන දේවල් වලට ගොඩක් වෙලාවට ටිකක් ලා පාටක් දෙනවා (general).
- **Pictures එන්නේ තමන්ගේම පාටත් එක්ක:** Penguin ගේ කබායයි dark page එකයි එකම පාටයි. ලා background එකක්, outline එකක්, නැත්නම් දෙවෙනි picture එකක් උදව් වෙනවා (general).
- **ඇත්ත pages වල දාලා බලන්න:** List එකේ නම් හැම පාටක්ම හොඳයි වගේ. Penguin ගේ ප්‍රශ්නේ පේන්නේ page එකේදී විතරයි (general).

**උදාහරණය**

_කියවන්න ඇතිද?_

```
const contrast = {
  day: 5.2, night: 3.1,
};
const ok = (c) => c >= 4.5;

ok(contrast.day); // true
ok(contrast.night); // false
```

_Words to know:_ Contrast, Elevation · _Message:_ The brand at night: light blue

---

## Who decides? · තීරණය කරන්නේ කවුද?

### 4. The device, or you? · Device එකද, ඔයාද?

**Watch:** It gets dark, and the tablet switches over (“night now!”). The page follows (“the night list, then”). But today, Nila would like to have it bright. The zoo has a menu for that (“three choices”). Nila taps on Light (“bright, please!”). The device still says night, but Nila has said something else (“Nila’s choice wins”). So the page is bright (“bright, as you wish ✓”). And what if Nila doesn’t want to choose (“or: like my device”)? Then the device decides again (“night again ✓”).

**බලන්න:** රෑ වෙනවා, tablet එක මාරු වෙනවා (“දැන් රෑ!”). Page එකත් ඒ විදිහටම යනවා (“එහෙනම් night list එක”). ඒත් අද Nila ට ඕන light. Zoo එකේ ඒකට menu එකක් තියෙනවා (“තෝරන්න තුනක්”). Nila Light එක tap කරනවා (“මට light ඕන!”). Device එක තාම කියන්නේ රෑ කියලා, ඒත් Nila වෙන දෙයක් කිව්වා (“Nila කිව්ව එක තමයි”). ඉතින් page එක light (“ඔයා කිව්ව විදිහට light ✓”). Nila ට තෝරන්න ඕන නැත්නම් (“device එක වගේ”)? එතකොට ආයෙත් තීරණය කරන්නේ device එක (“ආයෙත් රෑ ✓”).

#### Beginner

**In simple words**

In the evening, Mum turns the lamp down. That’s nice! But today, you want to paint, and you say: “Please leave it bright!” Then it stays bright, because you’ve said so. And if you don’t say anything? Then Mum decides.

**Like in real life**

In the car, the light on the dashboard gets darker all by itself in the evening. But there’s also a little wheel, so you can do it yourself.

**සරලව කිව්වොත්**

හවසට අම්මා lamp එකේ එළිය අඩු කරනවා. ඒක හොඳයි! ඒත් අද ඔයාට පාට කරන්න ඕන, ඉතින් ඔයා කියනවා: “අනේ එළිය තියන්නකෝ!” එතකොට එළිය තියෙනවා, ඔයා කිව්ව නිසා. ඔයා මුකුත් කිව්වේ නැත්නම්? එහෙනම් තීරණය කරන්නේ අම්මා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Car එකේ dashboard එකේ light එක හවසට තනියම අඩු වෙනවා. ඒත් පොඩි රෝදයකුත් තියෙනවා, ඔයාටම ඒක කරන්න පුළුවන්.

#### Advanced

**How it works**

- **The device tells the browser, and the browser tells the page.** The setting can also be in the browser itself. If there’s none, it counts as light (MDN). In CSS, it’s @media (prefers-color-scheme: dark), and in JavaScript, matchMedia with the same words. Both knew what the device was set to (tried out).
- **Three choices, but only two themes.** “Like my device” isn’t a theme. It’s a rule that ends in light or dark (general).
- **The visitor’s own choice wins.** Somebody may like a dark device, and still want this one page bright (general).
- **What comes first? It depends.** The device is a good start, because the visitor has already decided there (general). This website starts dark, and offers all three (this app).
- **The choice stays in this browser,** for example in localStorage. On another device, Nila has to choose again, unless it’s saved in an account (general).
- **Pictures may listen to the wrong one.** A \<picture> with a source for dark devices showed the picture for the night, although the choice was light. An SVG that asks for itself followed the page, once that had color-scheme: light (tried out).

**Example**

_Your own choice comes first_

```
const theme = (choice, device) =>
  choice === "device"
    ? device : choice;

theme("light", "dark"); // "light"
theme("device", "dark"); // "dark"
```

**මෙය වැඩ කරන හැටි**

- **Device එක browser එකට කියනවා, browser එක page එකට කියනවා:** Setting එක browser එකේම තියෙන්නත් පුළුවන්. එකක්වත් නැත්නම්, light කියලා ගන්නවා (MDN). CSS වල ඒක @media (prefers-color-scheme: dark), JavaScript වල ඒ වචනම එක්ක matchMedia. Device එකේ තියෙන්නේ මොකක්ද කියලා දෙකම දැනගෙන හිටියා (try කරලා බැලුවා).
- **තෝරන්න තුනක්, ඒත් themes දෙකයි:** “Device එක වගේ” කියන්නේ theme එකක් නෙවෙයි. ඒක light වලින් හරි dark වලින් හරි ඉවර වෙන නීතියක් (general).
- **දිනන්නේ visitor තෝරපු එක:** කෙනෙක් dark device එකකට කැමති වෙලත්, මේ එක page එක විතරක් light ඕන වෙන්න පුළුවන් (general).
- **මුලින්ම මොකක්ද? ඒක තැනේ හැටියට:** Device එකෙන් පටන් ගන්න එක හොඳයි, visitor දැනටමත් එතන තීරණයක් අරන් නිසා (general). මේ website එක පටන් ගන්නේ dark වලින්, තෝරන්න තුනම දෙනවා (මේ app එක).
- **තෝරපු එක තියෙන්නේ මේ browser එකේ:** උදාහරණ: localStorage. වෙන device එකක Nila ආයෙත් තෝරන්න ඕන, account එකක save කරලා නැත්නම් (general).
- **Pictures අහන්නේ වැරදි කෙනාගෙන් වෙන්න පුළුවන්:** තෝරලා තිබුණේ light වුණත්, dark devices වලට source එකක් තියෙන \<picture> එකක් පෙන්නුවේ රෑට දාන picture එක. තමන්ම අහන SVG එකක් page එක පස්සෙන් ගියා, page එකේ color-scheme: light දැම්මට පස්සේ (try කරලා බැලුවා).

**උදාහරණය**

_ඔයා තෝරපු එක මුලින්ම_

```
const theme = (choice, device) =>
  choice === "device"
    ? device : choice;

theme("light", "dark"); // "light"
theme("device", "dark"); // "dark"
```

_Words to know:_ prefers-color-scheme, localStorage · _Message:_ Nila’s choice: light

---

### 5. The white flash · සුදු flash එක

**Watch:** Yesterday, Nila chose Dark. Now the page opens again. But look at the order (“paint first, then choose”). So the page starts out white (“white?! I said dark!”). Only then does the script read what Nila has saved (“oh, dark!”). A moment later, everything’s dark (“dark, but too late”). So Kai turns the order around (“now I choose first”). The page opens once more (“dark right away ✓”).

**බලන්න:** ඊයේ Nila තෝරලා තියෙන්නේ Dark. දැන් page එක ආයෙත් open වෙනවා. ඒත් පිළිවෙළ බලන්න (“මුලින් paint, පස්සේ අහමු”). ඉතින් page එක පටන් ගන්නේ සුදු පාටින් (“සුදු?! මම කිව්වේ dark!”). Nila save කරපු එක script එක කියවන්නේ ඊට පස්සේ (“ආ, dark නේ!”). ටිකකින් ඔක්කොම dark (“dark, ඒත් පරක්කුයි”). ඉතින් Kai පිළිවෙළ මාරු කරනවා (“දැන් මුලින්ම තෝරනවා”). Page එක තව පාරක් open වෙනවා (“එවෙලෙම dark ✓”).

#### Beginner

**In simple words**

You open the door at night, and somebody turns on the big light. Ouch! “Oh, sorry,” they say, and turn it off again. If they’d asked you before, your eyes wouldn’t hurt now. So: first ask, then turn on the light.

**Like in real life**

Before you put on your shoes, you put on your socks. The other way round, you have to start again.

**සරලව කිව්වොත්**

ඔයා රෑ දොර අරිනවා, කවුරුහරි ලොකු light එක දානවා. අයියෝ ඇස්! “අනේ sorry,” කියලා ආයෙත් නිවනවා. කලින් ඔයාගෙන් ඇහුවා නම්, දැන් ඇස් රිදෙන්නේ නැහැ. ඉතින් මුලින්ම අහන්න, ඊට පස්සේ light එක දාන්න.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සපත්තු දාන්න කලින් ඔයා මේස් දානවා. අනිත් පැත්තට කළොත්, ආයෙත් මුල ඉඳන් පටන් ගන්න වෙනවා.

#### Advanced

**How it works**

- **Why does it happen?** Everybody gets the same page from the server. What Nila has chosen is only in Nila’s browser, and somebody has to look it up there first (general).
- **A script that comes later is too late.** It was in a file of its own that took 300 milliseconds. In 10 of 10 visits, the page was painted before the theme was set (tried out).
- **A small script in the \<head> comes first.** That way, it was 0 of 10 (tried out). The browser waits for such a script before it goes on. So keep it short (general).
- **It must not fail.** Some browsers don’t let a page save anything. This website catches that, and then stays dark (this app).
- **React may be surprised.** The script has changed the page before React looks at it. This website tells React that this is all right, with suppressHydrationWarning (this app). See Hydration.
- **Do you need a script at all?** If only the device decides, CSS can do it alone, and nothing flashes. For more than that, a small library can help, such as next-themes (Radix). With a cookie, the server knows the choice, but then a cache can’t give everybody the same page (general).
- **On the board, it’s slowed down.** A real flash only lasts a moment.

**Example**

_What Nila gets to see_

```
const saved = "dark";
let theme = "light";
const seen = [];
seen.push(theme); // 1
theme = saved;
seen.push(theme); // 2

seen; // ["light","dark"]
```

**මෙය වැඩ කරන හැටි**

- **ඒක වෙන්නේ ඇයි?** Server එකෙන් හැමෝටම එන්නේ එකම page එක. Nila තෝරපු එක තියෙන්නේ Nila ගේ browser එකේ විතරයි, කවුරුහරි මුලින්ම එතන බලන්න ඕන (general).
- **පස්සේ එන script එකක් පරක්කු වැඩියි:** ඒක තිබුණේ වෙනම file එකක, එන්න milliseconds 300ක් ගියා. 10 පාරෙන් 10ම, theme එක දාන්න කලින් page එක paint වුණා (try කරලා බැලුවා).
- **\<head> එකේ පොඩි script එකක් මුලින්ම එනවා:** එතකොට 10 පාරෙන් එකක්වත් පරක්කු වුණේ නැහැ (try කරලා බැලුවා). එහෙම script එකක් ඉවර වෙනකම් browser එක ඉන්නවා. ඒ නිසා ඒක කෙටියෙන් තියන්න (general).
- **ඒක කැඩෙන්න බැහැ:** සමහර browsers page එකකට මුකුත් save කරන්න දෙන්නේ නැහැ. මේ website එක ඒක අල්ලගෙන, dark විදිහටම ඉන්නවා (මේ app එක).
- **React පුදුම වෙන්න පුළුවන්:** React බලන්න කලින් script එක page එක වෙනස් කරලා. මේ website එක suppressHydrationWarning එකෙන් React ට කියනවා ඒක හරි කියලා (මේ app එක). Hydration බලන්න.
- **Script එකක් ඕනමද?** තීරණය කරන්නේ device එක විතරක් නම්, CSS ට ඒක තනියම කරන්න පුළුවන්, flash එකක් එන්නේ නැහැ. ඊට වඩා ඕන නම්, next-themes වගේ පොඩි library එකක් උදව් වෙනවා (Radix). Cookie එකක් තිබුණොත් server එක තෝරපු එක දන්නවා, ඒත් එතකොට cache එකකට හැමෝටම එකම page එක දෙන්න බැහැ (general).
- **Board එකේ ඒක හෙමින්:** ඇත්ත flash එකක් තියෙන්නේ පොඩි වෙලාවයි.

**උදාහරණය**

_Nila ට පේන දේ_

```
const saved = "dark";
let theme = "light";
const seen = [];
seen.push(theme); // 1
theme = saved;
seen.push(theme); // 2

seen; // ["light","dark"]
```

_Words to know:_ Flash of the wrong theme, Inline script, localStorage · _Message:_ The mark for the night

---

### 6. What the browser paints itself · Browser එකම පාට කරන දේවල්

**Watch:** Did you notice? Something has been white all the time (“a white search field?”). And there’s something at the edge, too (“a white bar, too!”). Kai never gave them a colour, because the browser paints them. And the browser thinks it’s day (“nobody told me”). It only takes one more line on the list (“color-scheme: dark”). Then the browser joins in (“I’m dark now, too ✓”).

**බලන්න:** ඔයා දැක්කද? මෙච්චර වෙලා එක දෙයක් සුදු පාටට තිබුණා (“සුදු search field එකක්?”). අයිනෙත් මොකක්ද තියෙනවා (“bar එකකුත් සුදුයි!”). Kai ඒවට පාටක් දුන්නේම නැහැ, මොකද ඒවා පාට කරන්නේ browser එක. Browser එක හිතන්නේ තාම දවල් කියලා (“මට කවුරුත් කිව්වේ නැහැ”). List එකට තව එක පේළියක් ඇති (“color-scheme: dark”). එතකොට browser එකත් එකතු වෙනවා (“දැන් මමත් dark ✓”).

#### Beginner

**In simple words**

You’ve painted your doll’s house dark for the night. But the window and the door are still white. Of course! You didn’t make them yourself. They came with the house. So you tell the person who made them: “It’s night here!” And then you get dark ones.

**Like in real life**

Everybody at the pyjama party is wearing pyjamas. Only one guest comes in a suit. Nobody had told them.

**සරලව කිව්වොත්**

ඔයා බෝනික්කාගේ ගෙදර රෑට තද පාට කළා. ඒත් ජනේලෙයි දොරයි තාම සුදුයි. ඇත්තනේ! ඒවා හැදුවේ ඔයා නෙවෙයි. ඒවා ආවේ ගෙදරත් එක්ක. ඉතින් ඒවා හදපු කෙනාට ඔයා කියනවා: “මෙහේ දැන් රෑ!” එතකොට තද පාට ඒවා හම්බ වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Pyjama party එකේ හැමෝම pyjamas ඇඳලා. එක්කෙනෙක් විතරක් suit එකක් ඇඳගෙන. එයාට කවුරුත් කියලා නැහැ.

#### Advanced

**How it works**

- **Some parts belong to the browser:** fields, checkboxes, lists to choose from, scroll bars, the line under a spelling mistake, and the background of a page that has none (MDN).
- **A dark device isn’t enough.** We only set our own colours. The field stayed white with black text, and the scroll bar stayed white, too (tried out).
- **color-scheme: dark tells the browser.** Then the field was dark grey, #3b3b3b, with white text, and the scroll bar was dark (tried out).
- **A page without any colours gets dark, too.** Its background went from white to #121212, and its text from black to white (tried out).
- **light dark means: I can do both.** Then the browser follows the device (tried out). There’s also a \<meta> tag for it. It works before any CSS is there, and helps against a flash (MDN). If visitors can choose for themselves, write the line into each list. This website does that (this app).
- **Half of it is worse than nothing.** If you only give a field the light text of the night, it’s light on white, with 1.1 to 1 (worked out).

**Example**

_One line for the browser_

```
const night = {
  "--page": "#13241e",
  "--text": "#f4faf6",
  "color-scheme": "dark",
};

night["color-scheme"]; // "dark"
```

**මෙය වැඩ කරන හැටි**

- **සමහර parts browser එකට අයිතියි:** Fields, checkboxes, තෝරන lists, scroll bars, spelling වැරදුණම එන යට ඉර, පාටක් නැති page එකක background එක (MDN).
- **Dark device එකක් මදි:** අපි දැම්මේ අපේ colours විතරයි. Field එක කළු අකුරු එක්ක සුදුවටම තිබුණා, scroll bar එකත් සුදුයි (try කරලා බැලුවා).
- **color-scheme: dark එකෙන් browser එකට කියනවා:** එතකොට field එක තද අළු, #3b3b3b, අකුරු සුදුයි, scroll bar එකත් dark (try කරලා බැලුවා).
- **කිසිම පාටක් නැති page එකකුත් dark වෙනවා:** Background එක සුදු වල ඉඳන් #121212 වුණා, අකුරු කළු වල ඉඳන් සුදු වුණා (try කරලා බැලුවා).
- **light dark කියන්නේ: මට දෙකම පුළුවන්:** එතකොට browser එක යන්නේ device එක පස්සෙන් (try කරලා බැලුවා). ඒකට \<meta> tag එකකුත් තියෙනවා. ඒක CSS එන්න කලිනුත් වැඩ, flash එකටත් උදව් වෙනවා (MDN). Visitors ලට තෝරන්න පුළුවන් නම්, හැම list එකකම ඒ පේළිය ලියන්න. මේ website එකේ තියෙන්නේ එහෙමයි (මේ app එක).
- **බාගයක් කරනවට වඩා මුකුත් නොකරන එක හොඳයි:** Field එකට රෑට ගන්න ලා අකුරු විතරක් දුන්නොත්, සුදු උඩ ලා පාටයි, 1.1යි (ගණන් හදලා).

**උදාහරණය**

_Browser එකට එක පේළියක්_

```
const night = {
  "--page": "#13241e",
  "--text": "#f4faf6",
  "color-scheme": "dark",
};

night["color-scheme"]; // "dark"
```

_Words to know:_ color-scheme, Contrast · _Message:_ A line for the browser

---

## More than day and night · දවල් රෑ විතරක් නෙවෙයි

### 7. A dark corner on a bright page · Light page එකක dark corner එකක්

**Watch:** The page is bright, but the pool should look like night (“one corner, like night”). So only the card gets the mark, and asks the Night list. It turns dark. But where’s the text (“where’s my Splash!?”)? The lens shows its name, and the Day list knows it (“card-text? ask text”). But it’s day there (“text is dark ink here”). The answer was ready before anybody got to the dark corner. So Kai writes the line on the Night list, too (“card-text? ask me!”). Now it’s asked in the right place (“Splash! ✓”).

**බලන්න:** Page එක light, ඒත් pool එක රෑ වගේ පේන්න ඕන (“එක corner එකක් රෑ වගේ”). ඉතින් mark එක වැටෙන්නේ card එකට විතරයි, ඒක Night list එකෙන් අහනවා. Card එක dark වෙනවා. ඒත් අකුරු කෝ (“මගේ Splash! එක කෝ?”)? Lens එකෙන් ඒකේ නම පේනවා, Day list එක ඒ නම දන්නවා (“card-text? text බලන්න”). ඒත් එතන දවල් (“මෙතන text තද පාටයි”). කවුරුත් dark corner එකට එන්න කලින් උත්තරේ හැදිලා ඉවරයි. ඉතින් Kai ඒ පේළිය Night list එකෙත් ලියනවා (“card-text? මගෙන් අහන්න!”). දැන් අහන්නේ හරි තැනින් (“Splash! ✓”).

#### Beginner

**In simple words**

In your bright room, you build a cave out of blankets. Inside, it’s night. On your note, it says: “Writing: the same as on the list.” But you copied that down outside: black! In the cave, you can’t read it. So in the cave, you have to look at the list again, at the one with the moon.

**Like in real life**

Grandma lives far away, and it’s already evening there. If you ask “What time is it?”, it matters where you ask.

**සරලව කිව්වොත්**

එළිය තියෙන කාමරේ ඔයා රෙදි වලින් ගුහාවක් හදනවා. ඇතුළේ රෑ. ඔයාගේ note එකේ තියෙනවා: “අකුරු: list එකේ තියෙන පාටම.” ඒත් ඔයා ඒක බලලා ලියාගත්තේ එළියේදී: කළු! ගුහාව ඇතුළේ ඒක කියවන්න බැහැ. ඉතින් ගුහාව ඇතුළේදී ආයෙත් list එක බලන්න ඕන, හඳ තියෙන එක.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ආච්චි ඉන්නේ ගොඩක් ඈත, එහේ දැනටමත් හවස් වෙලා. “දැන් වෙලාව කීයද?” කියලා අහනකොට, අහන්නේ කොහේ ඉඳන්ද කියන එක වැදගත්.

#### Advanced

**How it works**

- **The mark also works on a part of the page.** Everything inside takes the values for the night (tried out). That’s useful for code, videos or a preview (general). But if visitors have a preference, you usually shouldn’t override it (MDN).
- **A name that points to another one gets its answer where it’s written.** --card-text: var(--text) was only at the top of the page, so it became dark ink there. The corner only inherited the finished colour (general). The text had a contrast of 1.5 to 1 on the dark card (tried out).
- **Write the line wherever a mark can be:** :root, [data-theme]. Then it had 10.0 to 1 (tried out).
- **With light-dark(), it worked right away.** Each colour has both values, and the corner says color-scheme: dark. The browser only chooses where the colour is used (tried out).
- **Some things leave the corner.** Menus and dialogs are often put at the end of the page. There, it’s day again, so they need the mark as well (general).

**Example**

_Asked in the wrong place_

```
const page = { text: "dark ink" };
const cardText = page.text;
const corner = {
  text: "light ink", cardText,
};

corner.text; // "light ink"
corner.cardText; // "dark ink"
```

**මෙය වැඩ කරන හැටි**

- **Mark එක page එකේ එක කෑල්ලකටත් වැඩ:** ඒක ඇතුළේ තියෙන ඔක්කොටම එන්නේ රෑ values (try කරලා බැලුවා). Code, videos, preview එකක් වගේ දේවල් වලට ඒක හොඳයි (general). ඒත් visitor කැමති එකක් තෝරලා නම්, සාමාන්‍යයෙන් ඒක වෙනස් කරන්න හොඳ නැහැ (MDN).
- **වෙන නමක් පෙන්නන නමකට උත්තරේ ලැබෙන්නේ ඒක ලියපු තැනදී:** --card-text: var(--text) තිබුණේ page එකේ උඩම විතරයි. ඒ නිසා එතනදී ඒක තද පාට අකුරු වුණා. Corner එකට inherit වුණේ හදලා ඉවර පාට විතරයි (general). Dark card එකේ අකුරු වල contrast එක 1.5යි (try කරලා බැලුවා).
- **Mark එකක් තියෙන්න පුළුවන් හැම තැනකම ඒ පේළිය ලියන්න:** ඒ කියන්නේ :root, [data-theme]. එතකොට 10.0යි (try කරලා බැලුවා).
- **light-dark() එකෙන් එක පාරම හරි ගියා:** හැම පාටකටම values දෙකම තියෙනවා, corner එක කියනවා color-scheme: dark කියලා. Browser එක තෝරන්නේ පාට පාවිච්චි කරන තැනදී (try කරලා බැලුවා).
- **සමහර දේවල් corner එකෙන් එළියට යනවා:** Menus, dialogs ගොඩක් වෙලාවට දාන්නේ page එකේ අන්තිමට. එතන ආයෙත් දවල්. ඒ නිසා ඒවටත් mark එක ඕන (general).

**උදාහරණය**

_වැරදි තැනින් ඇහුවා_

```
const page = { text: "dark ink" };
const cardText = page.text;
const corner = {
  text: "light ink", cardText,
};

corner.text; // "light ink"
corner.cardText; // "dark ink"
```

_Words to know:_ Nested theme, Alias, Inheritance · _Message:_ The card’s text asks for its colour

---

### 8. A second zoo · දෙවෙනි zoo එකක්

**Watch:** Another zoo would like to use Kai’s page (“I’m new here!”). It takes the page and the text from the same lists, and only brings its own colour (“lions: orange”). But that’s hard to read (“orange on white? hard!”). So by day, it gets another orange (“a darker one, by day”). That’s better (“now I can read it ✓”). Then it’s night for both of them (“both zoos, at night”). There, the light orange is just right (“at night, too ✓”). So how many pages does Kai have to look at now (“2 zoos × 2 lists = 4”)?

**බලන්න:** තව zoo එකක් Kai ගේ page එක පාවිච්චි කරන්න කැමතියි (“මම මෙහෙට අලුත්!”). ඒක page එකයි අකුරුයි ගන්නේ ඒ lists වලින්මයි, ගේන්නේ තමන්ගේ පාට විතරයි (“lions: orange”). ඒත් ඒක කියවන්න අමාරුයි (“සුදු උඩ orange? අමාරුයි!”). ඉතින් දවල්ට වෙන orange එකක් එනවා (“දවල්ට තද එකක්”). දැන් හොඳයි (“දැන් කියවන්න පුළුවන් ✓”). ඊට පස්සේ දෙගොල්ලන්ටම රෑ වෙනවා (“zoo දෙකටම රෑ”). එතනට ලා orange එක හරියටම හරි (“රෑටත් හොඳයි ✓”). ඉතින් Kai දැන් pages කීයක් බලන්න ඕනද (“zoos 2 × lists 2 = 4”)?

#### Beginner

**In simple words**

Your friend likes your two lists, and would like to have them, too. But with orange instead of blue! So you only change one line on each list. Now you have blue by day, blue by night, orange by day, and orange by night. That’s four pictures. You look at each one: can I read it?

**Like in real life**

Two football teams, and each has a shirt for home and one for away. That’s four shirts. And you have to be able to read the number on every one of them.

**සරලව කිව්වොත්**

ඔයාගේ lists දෙක යාළුවාටත් ආසයි, එයාටත් ඕන. ඒත් නිල් වෙනුවට orange! ඉතින් ඔයා හැම list එකකම වෙනස් කරන්නේ එක පේළියයි. දැන් තියෙනවා දවල්ට නිල්, රෑට නිල්, දවල්ට orange, රෑට orange. ඒ කියන්නේ පින්තූර හතරක්. ඔයා එකින් එක බලනවා: මේක කියවන්න පුළුවන්ද?

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Football teams දෙකක්, හැම team එකකටම home shirt එකකුයි away shirt එකකුයි. ඒ කියන්නේ shirts හතරක්. හතරේම number එක කියවන්න පුළුවන් වෙන්න ඕන.

#### Advanced

**How it works**

- **Light and dark is only one question.** The brand is another one. Each gets its own mark, such as data-theme and data-zoo. All four combinations had the right colours (tried out).
- **A brand should bring as little as possible.** Here, it’s one name. Page, card and text are the same for both (general).
- **One orange isn’t enough.** #ff8f45 has 2.3 to 1 on white, but 7.1 to 1 on the dark page. By day, #b03a06 has 6.1 to 1 (worked out). “But it’s our brand colour” doesn’t count: only a logo may have less (W3C).
- **It multiplies.** Three brands, two themes, and normal or strong contrast make 12 combinations (worked out). Nobody looks at all of them every time.
- **So let a test work out the contrast.** On this website, one does that for both themes (this app). See Visual Regression Testing.
- **Some people need more contrast.** Devices have a setting for that as well, and some even replace all your colours with their own (general). See Accessibility.

**Example**

_How many looks to check?_

```
const zoos = ["penguins", "lions"];
const lists = ["day", "night"];
const all = zoos.flatMap((z) =>
  lists.map((l) => `${z}, ${l}`));

all.length; // 4
all[3]; // "lions, night"
```

**මෙය වැඩ කරන හැටි**

- **Light ද dark ද කියන්නේ එක ප්‍රශ්නයක් විතරයි:** Brand එක තව එකක්. හැම එකකටම තමන්ගේ mark එකක් තියෙනවා. උදාහරණ: data-theme, data-zoo. Combinations හතරේම පාට හරියට තිබුණා (try කරලා බැලුවා).
- **Brand එකක් ගේන්න ඕන පුළුවන් තරම් අඩුවෙන්:** මෙතන ඒ එක නමයි. page, card, text දෙගොල්ලන්ටම එකයි (general).
- **එක orange එකක් මදි:** #ff8f45 එකේ contrast එක සුදු උඩ 2.3යි, dark page එකේ 7.1යි. දවල්ට #b03a06 එක 6.1යි (ගණන් හදලා). “ඒත් ඒක අපේ brand colour එක” කියන එක හේතුවක් නෙවෙයි: අඩු වෙන්න පුළුවන් logo එකකට විතරයි (W3C).
- **ඒවා ගුණ වෙනවා:** Brands තුනක්, themes දෙකක්, සාමාන්‍ය contrast නැත්නම් වැඩි contrast: ඒ කියන්නේ combinations 12ක් (ගණන් හදලා). හැම පාරම ඒ ඔක්කොම කවුරුත් බලන්නේ නැහැ.
- **ඉතින් contrast එක ගණන් හදන්න test එකකට දෙන්න:** මේ website එකේ themes දෙකටම එහෙම test එකක් තියෙනවා (මේ app එක). Visual Regression Testing බලන්න.
- **සමහරුන්ට contrast එක වැඩියෙන් ඕන:** Devices වල ඒකටත් setting එකක් තියෙනවා. සමහර ඒවා ඔයාගේ colours ඔක්කොම අයින් කරලා තමන්ගේ ඒවා දානවා (general). Accessibility බලන්න.

**උදාහරණය**

_Looks කීයක් බලන්න ඕනද?_

```
const zoos = ["penguins", "lions"];
const lists = ["day", "night"];
const all = zoos.flatMap((z) =>
  lists.map((l) => `${z}, ${l}`));

all.length; // 4
all[3]; // "lions, night"
```

_Words to know:_ Brand theme, Contrast · _Message:_ The darker orange, for the day

---

## Scenarios

## Scenario: The forgotten colour · අමතක වුණ පාට

One text has a fixed colour. By day it’s fine, and at night nobody can see it.

එක text එකක පාට number එකක්. දවල්ට හොඳයි, රෑට කාටවත් පේන්නේ නැහැ.

### 1. Words nobody can see · කාටවත් පේන්නේ නැති වචන

**Watch:** By day, Kai looks at the page, and it’s fine (“all readable ✓”). Then it gets dark (“it’s night here”). Nila would like to know when the zoo opens (“when are you open?”). The lens shows why there’s nothing there (“a number, not a name”). The dark ink stayed dark (“dark on dark ✗”).

**බලන්න:** දවල්ට Kai page එක බලනවා, ඔක්කොම හොඳයි (“ඔක්කොම පේනවා ✓”). ඊට පස්සේ රෑ වෙනවා (“මෙහේ දැන් රෑ”). Nila ට දැනගන්න ඕන zoo එක අරින්නේ කීයටද කියලා (“open කීයටද?”). එතන මුකුත් නැත්තේ ඇයි කියලා lens එකෙන් පේනවා (“නමක් නෙවෙයි, අංකයක්”). තද පාට අකුරු තද පාටටම තිබිලා (“තද පාට උඩ තද පාට ✗”).

#### Beginner

**In simple words**

You’ve swapped the pencils for the night. But for one word, you’d used your own black pen. Now there’s black writing on dark paper. The word’s still there, but nobody can see it!

**Like in real life**

You write with chalk on the pavement. When it snows, you can’t find it any more.

**සරලව කිව්වොත්**

රෑට ඔයා පැන්සල් මාරු කළා. ඒත් එක වචනයක් ඔයා ලියලා තිබුණේ ඔයාගේම කළු පෑනෙන්. දැන් තද පාට කොළේ කළු අකුරු. වචනේ තාම එතන, ඒත් කාටවත් පේන්නේ නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා හුණු කෑල්ලකින් පාරේ ලියනවා. Snow වැටුණම ඒක හොයාගන්නම බැහැ.

#### Advanced

**How it works**

- **A fixed colour isn’t on any list.** So it doesn’t change. The text had a contrast of 1.0 to 1 by night, which means none at all (tried out).
- **By day, nobody notices.** The number happens to be the same as text, so it looks right (tried out).
- **It’s often in places like these:** icons, shadows, borders, charts, and widgets from somebody else (general).
- **The other way round, too.** A fixed white box with the light text of the night can’t be read either (general).
- **It comes back.** Everybody who works by day can add a new one without seeing it (general).

**Example**

_Only names change at night_

```
const night = { text: "#f4faf6" };
const show = (c) => night[c] ?? c;

show("text"); // "#f4faf6"
show("#13241e"); // "#13241e"
```

**මෙය වැඩ කරන හැටි**

- **කෙළින්ම ලියපු පාටක් කොයි list එකේවත් නැහැ:** ඒ නිසා ඒක වෙනස් වෙන්නේ නැහැ. රෑට ඒ අකුරු වල contrast එක 1.0යි, ඒ කියන්නේ මුකුත්ම නැහැ (try කරලා බැලුවා).
- **දවල්ට කාටවත් තේරෙන්නේ නැහැ:** Number එක අහම්බෙන් text එකේ එකමයි, ඒ නිසා හරි වගේ පේනවා (try කරලා බැලුවා).
- **ගොඩක් වෙලාවට තියෙන්නේ මේ වගේ තැන් වල:** Icons, shadows, borders, charts, වෙන කෙනෙක් හදපු widgets (general).
- **අනිත් පැත්තටත් වෙනවා:** හැමදාම සුදු box එකක, රෑට ගන්න ලා අකුරු කියවන්නත් බැහැ (general).
- **ඒක ආයෙත් එනවා:** දවල්ට වැඩ කරන ඕන කෙනෙක්ට, දකින්නෙවත් නැතුව අලුත් එකක් දාන්න පුළුවන් (general).

**උදාහරණය**

_රෑට වෙනස් වෙන්නේ නම් විතරයි_

```
const night = { text: "#f4faf6" };
const show = (c) => night[c] ?? c;

show("text"); // "#f4faf6"
show("#13241e"); // "#13241e"
```

_Words to know:_ Hard-coded value, Contrast · _Message:_ The page at night: dark green

---

### 2. Find them all · ඔක්කොම හොයාගමු

**Watch:** Kai doesn’t want to search for it by eye, and lets a test look at every text (“can I read every text?”). First with the Day list (“by day: yes ✓”). Then with the Night list (“by night: one is lost ✗”). The text gets a name instead of the number (“a name, not a number”). And now there it is (“open 9 to 5 ✓”). From now on, the test runs with both lists, every time (“both lists checked ✓”).

**බලන්න:** Kai ට ඒක ඇහෙන් හොයන්න ඕන නැහැ, ඉතින් හැම text එකක්ම බලන්න test එකකට දෙනවා (“හැම text එකම පේනවද?”). මුලින්ම Day list එකෙන් (“දවල්ට: ඔව් ✓”). ඊට පස්සේ Night list එකෙන් (“රෑට: එකක් නැති වෙලා ✗”). Number එක වෙනුවට text එකට නමක් ලැබෙනවා (“number එකට නමක් දානවා”). දැන් ඒක පේනවා (“open 9 to 5 ✓”). මෙතන ඉඳන් test එක හැම පාරම lists දෙකෙන්ම බලනවා (“lists දෙකම බැලුවා ✓”).

#### Beginner

**In simple words**

You go through the whole picture with your finger, word by word. Once with the lamp on, and once with the lamp off. Can I read this? And this? There, that one! You write it again, with the pencil from the list.

**Like in real life**

Before you go on a trip, you check the bicycle lamps at home, in the dark cellar.

**සරලව කිව්වොත්**

ඔයා ඇඟිල්ල තියලා මුළු පින්තූරෙම වචනෙන් වචනේ බලනවා. එක පාරක් lamp එක දාලා, එක පාරක් නිවලා. මේක කියවන්න පුළුවන්ද? මේක? ආ, අන්න ඒක! ඔයා ඒක ආයෙත් ලියනවා, list එකේ තියෙන පැන්සලෙන්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Trip එකක් යන්න කලින්, ඔයා bicycle එකේ lights ගෙදරදීම බලනවා, කළුවර කාමරේක.

#### Advanced

**How it works**

- **Work out the contrast of every text, in each theme.** By day, our check found nothing. By night, it found exactly the one (tried out).
- **Search the code for fixed colours.** That found it as well, without opening the page (tried out). A linter can do this while you’re typing (general).
- **Take a picture of both themes,** and compare them with the last ones. See Visual Regression Testing.
- **Let everybody see both.** In a catalogue of parts, each one can be shown light and dark, side by side (general). See Storybook.
- **A tool can’t do everything.** For text on a photo, somebody has to look (general).

**Example**

_Which line has a number in it?_

```
const css = [
  "color: var(--text)",
  "color: #13241e",
];
const fixed = /#[0-9a-f]{3,8}/;

css.filter((l) => fixed.test(l));
// ["color: #13241e"]
```

**මෙය වැඩ කරන හැටි**

- **හැම theme එකකම, හැම text එකකම contrast එක ගණන් හදන්න:** දවල්ට අපේ check එකට මුකුත් හම්බ වුණේ නැහැ. රෑට හරියටම ඒ එක හම්බ වුණා (try කරලා බැලුවා).
- **Code එකේ කෙළින්ම ලියපු පාට හොයන්න:** Page එක open කරන්නේ නැතුව, ඒකටත් ඒ එකම හම්බ වුණා (try කරලා බැලුවා). ඔයා type කරනකොටම linter එකකට ඒක කරන්න පුළුවන් (general).
- **Themes දෙකේම picture එකක් ගන්න:** ඊට පස්සේ කලින් ඒවත් එක්ක සසඳන්න. Visual Regression Testing බලන්න.
- **හැමෝටම දෙකම පෙන්නන්න:** Parts catalogue එකක, හැම එකක්ම light, dark දෙකම ළඟින් ළඟින් පෙන්නන්න පුළුවන් (general). Storybook බලන්න.
- **Tool එකකට හැමදේම බැහැ:** Photo එකක් උඩ තියෙන අකුරු නම් කවුරුහරි බලන්නම ඕන (general).

**උදාහරණය**

_Number එකක් තියෙන්නේ මොන පේළියේද?_

```
const css = [
  "color: var(--text)",
  "color: #13241e",
];
const fixed = /#[0-9a-f]{3,8}/;

css.filter((l) => fixed.test(l));
// ["color: #13241e"]
```

_Words to know:_ Hard-coded value, Linter · _Message:_ A text asks for its colour

---

## Scenario: Evening comes · හවස් වෙනවා

The page stays open, and it gets dark outside. Does the page notice?

Page එක open කරලා තියෙද්දී එළියේ රෑ වෙනවා. Page එකට ඒක තේරෙනවද?

### 1. Asked only once · එක පාරයි ඇහුවේ

**Watch:** It’s the afternoon, and Nila opens the page (“it’s day here”). The script asks the device, and the page is bright (“day? the day list!”). Nila reads and reads. Then it gets dark, and the tablet switches over (“it’s evening now”). But nothing happens to the page (“why am I still bright?”). The script only asked once, a long time ago (“I asked this afternoon”).

**බලන්න:** දවල් වෙලාවේ Nila page එක open කරනවා (“මෙහේ දවල්”). Script එක device එකෙන් අහනවා, page එක light (“දවල්ද? day list එක!”). Nila කියවනවා, කියවනවා. ඊට පස්සේ රෑ වෙනවා, tablet එක මාරු වෙනවා (“දැන් හවස් වුණා”). ඒත් page එකට මුකුත් වෙන්නේ නැහැ (“ඇයි මම තාම light?”). Script එක ඇහුවේ එක පාරයි, ඒ ගොඩක් කලින් (“මම ඇහුවේ දවල්”).

#### Beginner

**In simple words**

In the afternoon, you look out of the window: “It’s bright!” Then you play in your cave for a long time. Somebody asks: “Is it dark yet?” You say: “No, it’s bright!” But you haven’t looked for hours.

**Like in real life**

In the morning, you ask what the weather’s like, and go out without a jacket. In the afternoon, it rains.

**සරලව කිව්වොත්**

දවල් ඔයා ජනේලෙන් එළිය බලනවා: “එළියයි!” ඊට පස්සේ ගොඩක් වෙලා ගුහාව ඇතුළේ සෙල්ලම් කරනවා. කවුරුහරි අහනවා: “දැන් රෑ වෙලාද?” ඔයා කියනවා: “නැහැ, එළියයි!” ඒත් ඔයා පැය ගාණකින් බලලා නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

උදේ ඔයා අහනවා weather එක කොහොමද කියලා, jacket එක නැතුව යනවා. දවල් වෙනකොට වහිනවා.

#### Advanced

**How it works**

- **Pages stay open for a long time,** and many devices switch over by themselves in the evening (general).
- **An answer isn’t a wire.** matchMedia was asked once by day. After the device had switched, the saved answer was still “not dark” (tried out).
- **CSS had already changed.** The rule with prefers-color-scheme followed at once (tried out). If a page uses both, half of it is dark, and half is bright (general).
- **Loading the page again helps,** but nobody thinks of that (general).

**Example**

_An answer gets old_

```
let device = "light";
const asked = device;
device = "dark";

asked; // "light"
device; // "dark"
```

**මෙය වැඩ කරන හැටි**

- **Pages ගොඩක් වෙලා open කරලා තියෙනවා:** Devices ගොඩක් හවසට තනියම මාරු වෙනවා (general).
- **උත්තරයක් කියන්නේ wire එකක් නෙවෙයි:** දවල් එක පාරක් matchMedia ගෙන් ඇහුවා. Device එක මාරු වුණාට පස්සෙත්, save කරපු උත්තරේ තාම “dark නැහැ” (try කරලා බැලුවා).
- **CSS එක දැනටමත් මාරු වෙලා:** prefers-color-scheme තියෙන rule එක එවෙලෙම වෙනස් වුණා (try කරලා බැලුවා). Page එකක් දෙකම පාවිච්චි කරනවා නම්, බාගයක් dark, බාගයක් light (general).
- **Page එක ආයෙත් load කළොත් හරි යනවා:** ඒත් ඒක කාටවත් මතක් වෙන්නේ නැහැ (general).

**උදාහරණය**

_උත්තරයක් පරණ වෙනවා_

```
let device = "light";
const asked = device;
device = "dark";

asked; // "light"
device; // "dark"
```

_Words to know:_ prefers-color-scheme, matchMedia · _Message:_ The device says: light

---

### 2. Tell me when it changes · වෙනස් වුණාම මට කියන්න

**Watch:** This time, the script asks for something else (“tell me if it changes”). In the evening, the tablet switches over (“it’s evening now”), and tells the script at once (“thanks! the night list”). Nila doesn’t have to do anything (“dark, all by itself ✓”).

**බලන්න:** මේ පාර script එක ඉල්ලන්නේ වෙන දෙයක් (“වෙනස් වුණොත් කියන්න”). හවසට tablet එක මාරු වෙනවා (“දැන් හවස් වුණා”), එවෙලෙම script එකට කියනවා (“ස්තූතියි! night list එක”). Nila ට මුකුත් කරන්න ඕන නැහැ (“තනියම dark වුණා ✓”).

#### Beginner

**In simple words**

You don’t have to run to the window all the time. You tell Grandpa: “Please call me when it gets dark!” Then you go on playing. And when it’s time, he calls.

**Like in real life**

You don’t stand at the oven for an hour. It rings when the cake’s ready.

**සරලව කිව්වොත්**

හැම තිස්සෙම ජනේලෙට දුවන්න ඕන නැහැ. ඔයා සීයාට කියනවා: “රෑ වුණාම මට කතා කරන්නකෝ!” ඊට පස්සේ ඔයා සෙල්ලම් කරනවා. වෙලාව හරි ගියාම සීයා කතා කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා පැයක් oven එක ළඟ හිටගෙන ඉන්නේ නැහැ. Cake එක හරි ගියාම ඒක ring වෙනවා.

#### Advanced

**How it works**

- **Listen for the change.** matchMedia can report it with a change event. After the device had switched, one message came, with the new answer (tried out).
- **Only if the device decides.** If Nila has chosen Light, the message changes nothing (general).
- **CSS doesn’t need this.** If only the device counts, a media query follows by itself (tried out).
- **Tell the other tabs, too.** When a new choice was saved in one tab, the other one got a storage event. The tab itself didn’t get one (tried out).
- **Clean up.** If a part of the page isn’t there any more, it should stop listening (general). See Observer Pattern.

**Example**

_A call when it changes_

```
let page = "light";
const calls = [];
calls.push((t) => { page = t; });
calls.forEach((c) => c("dark"));

page; // "dark"
```

**මෙය වැඩ කරන හැටි**

- **වෙනස අහගෙන ඉන්න:** matchMedia ට change event එකකින් ඒක කියන්න පුළුවන්. Device එක මාරු වුණාට පස්සේ අලුත් උත්තරේ එක්ක message එකක් ආවා (try කරලා බැලුවා).
- **තීරණය කරන්නේ device එක නම් විතරයි:** Nila තෝරලා තියෙන්නේ Light නම්, ඒ message එකෙන් මුකුත් වෙනස් වෙන්නේ නැහැ (general).
- **CSS වලට මේක ඕන නැහැ:** බලන්නේ device එක විතරක් නම්, media query එකක් තනියම මාරු වෙනවා (try කරලා බැලුවා).
- **අනිත් tabs වලටත් කියන්න:** එක tab එකක අලුත් choice එකක් save කළාම, අනිත් එකට storage event එකක් ආවා. ඒක save කරපු tab එකට ආවේ නැහැ (try කරලා බැලුවා).
- **අස් කරන්න:** Page එකේ කෑල්ලක් තවත් නැත්නම්, ඒක අහගෙන ඉන්න එකත් නවත්තන්න ඕන (general). Observer Pattern බලන්න.

**උදාහරණය**

_වෙනස් වුණාම call එකක්_

```
let page = "light";
const calls = [];
calls.push((t) => { page = t; });
calls.forEach((c) => c("dark"));

page; // "dark"
```

_Words to know:_ matchMedia, Event · _Message:_ The device calls: it’s dark now

---

## Parts of the scene

### Nila’s device (device)

|                   | English                                                                                                                                                          | සිංහල                                                                                                                                        |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Operating system                                                                                                                                                 | Operating system                                                                                                                            |
| Simple summary    | Nila’s tablet. It knows whether it’s set to day or night.                                                                                                        | Nila ගේ tablet එක. දවල්ටද රෑටද දාලා තියෙන්නේ කියලා ඒක දන්නවා.                                                                                    |
| Like in real life | Like the street lamps: they come on in the evening, and nobody has to ask them.                                                                                  | හරියට පාරේ lights වගේ: හවසට පත්තු වෙනවා, කවුරුත් කියන්න ඕන නැහැ.                                                                                    |
| What it does      | Knows whether it’s set to light or dark                                                                                                                          | Light ද dark ද දාලා තියෙන්නේ කියලා දන්නවා                                                                                                       |
| Talks to          | Start script                                                                                                                                                     | Start script                                                                                                                                |
| Technical summary | The operating system has a setting for light and dark, and the browser passes it on.                                                                             | Operating system එකේ light, dark තෝරන setting එකක් තියෙනවා, browser එක ඒක page එකට කියනවා.                                                     |
| How it works      | Every page can ask for it with prefers-color-scheme, in CSS and in JavaScript. Many devices switch over by themselves in the evening, even while a page is open. | ඕනම page එකකට CSS වලිනුයි JavaScript වලිනුයි prefers-color-scheme කියලා ඒක අහන්න පුළුවන්. Devices ගොඩක් හවසට තනියම මාරු වෙනවා, page එකක් open කරලා තියෙද්දිත්. |
| Responsibilities  | Tell every page what its owner prefers                                                                                                                           | අයිතිකාරයා කැමති මොකටද කියලා හැම page එකටම කියනවා                                                                                                |
| Inputs            | A setting, or the time of day                                                                                                                                    | Setting එකක්, නැත්නම් වෙලාව                                                                                                                    |
| Outputs           | prefers-color-scheme: light or dark                                                                                                                              | prefers-color-scheme: light නැත්නම් dark                                                                                                      |
| Examples          | Dark from sunset to sunrise                                                                                                                                      | ඉර බැස්සම ඉඳන් ඉර පායනකම් dark                                                                                                                 |
| Advantages        | Nila only has to choose once, for all pages                                                                                                                      | Nila තෝරන්න ඕන එක පාරයි, හැම page එකටම                                                                                                        |
| Limitations       | It doesn’t know that one page should be different                                                                                                                | එක page එකක් විතරක් වෙනස් වෙන්න ඕන කියලා ඒක දන්නේ නැහැ                                                                                             |
| Technologies      | iPadOS, Android, Windows                                                                                                                                         |                                                                                                                                             |

### Nila’s choice (choice)

|                   | English                                                                                                                             | සිංහල                                                                                                                    |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Kind              | Saved setting                                                                                                                       | Saved setting                                                                                                           |
| Simple summary    | A little menu on the page. Nila can say: bright, dark, or like my tablet.                                                           | Page එකේ පොඩි menu එකක්. Nila ට කියන්න පුළුවන්: light, dark, නැත්නම් මගේ tablet එක වගේ.                                          |
| Like in real life | Like the switch on your bedside lamp: only you decide about this one.                                                               | හරියට ඔයාගේ ඇඳ ළඟ lamp එකේ switch එක වගේ: ඒක ගැන තීරණය කරන්නේ ඔයා විතරයි.                                                    |
| What it does      | Asks Nila; Remembers the answer                                                                                                     | Nila ගෙන් අහනවා; උත්තරේ මතක තියාගන්නවා                                                                                      |
| Talks to          | Start script                                                                                                                        | Start script                                                                                                            |
| Technical summary | The visitor’s own setting for this one website. It wins over the device.                                                            | Visitor මේ website එකට විතරක් දාගත්ත setting එක. Device එකට වඩා ඒක ලොකුයි.                                                   |
| How it works      | The menu saves one of three words in the browser: light, dark or device. With “device”, the setting of the operating system counts. | Menu එක වචන තුනෙන් එකක් browser එකේ save කරනවා: light, dark, device. “device” තිබුණොත් බලන්නේ operating system එකේ setting එක. |
| Responsibilities  | Keep the choice until the next visit                                                                                                | ඊළඟ පාර එනකම් තෝරපු එක තියාගන්නවා                                                                                           |
| Inputs            | A tap on the menu                                                                                                                   | Menu එක tap කරන එක                                                                                                      |
| Outputs           | light, dark or device                                                                                                               | light, dark, නැත්නම් device                                                                                               |
| Examples          | theme = light                                                                                                                       | theme = light                                                                                                           |
| Advantages        | Nila can have one page bright on a dark device                                                                                      | Dark device එකක උනත් එක page එකක් light තියාගන්න පුළුවන්                                                                       |
| Limitations       | Without an account, it stays in this one browser                                                                                    | Account එකක් නැත්නම්, ඒක තියෙන්නේ මේ browser එකේ විතරයි                                                                        |
| Technologies      | localStorage, Cookies, User accounts                                                                                                |                                                                                                                         |

### Day list (day)

|                   | English                                                                                                               | සිංහල                                                                                           |
| ----------------- | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Kind              | Light theme                                                                                                           | Light theme                                                                                    |
| Simple summary    | The list on the wall for the day. “Paper: white.”                                                                     | බිත්තියේ තියෙන, දවල්ට ගන්න list එක. “කොළේ: සුදු.”                                                      |
| Like in real life | Like the clothes you wear by day: bright, and made for playing outside.                                               | හරියට දවල්ට අඳින ඇඳුම් වගේ: එළියයි, එළියේ සෙල්ලම් කරන්න හොඳයි.                                             |
| What it does      | Says which colour each name has by day                                                                                | දවල්ට හැම නමකම පාට මොකක්ද කියලා කියනවා                                                             |
| Talks to          | Zoo website; Second zoo                                                                                               | Zoo website; Second zoo                                                                        |
| Technical summary | The values of the light theme. Here, it’s the base.                                                                   | Light theme එකේ values. මෙතන මුල් එක මේක.                                                        |
| How it works      | Each name with a purpose gets a value. If a name is missing in the Night list, the value from here counts there, too. | වැඩේ කියන හැම නමකටම value එකක් ලැබෙනවා. Night list එකේ නමක් නැත්නම්, එතනටත් ගන්නේ මෙතන තියෙන value එක. |
| Responsibilities  | Give every name a value                                                                                               | හැම නමකටම value එකක් දෙනවා                                                                      |
| Inputs            | Decisions about colours                                                                                               | Colours ගැන තීරණ                                                                                |
| Outputs           | A value for each name                                                                                                 | හැම නමකටම value එකක්                                                                            |
| Examples          | page is #ffffff                                                                                                       | page කියන්නේ #ffffff                                                                             |
| Advantages        | One place for all the colours of the day                                                                              | දවල්ට ඕන colours ඔක්කොම එක තැනක                                                                  |
| Limitations       | What looks good here can get lost at night                                                                            | මෙතන ලස්සනට පේන දේ රෑට නැති වෙන්න පුළුවන්                                                            |
| Technologies      | CSS variables, Design tokens, Tailwind CSS                                                                            |                                                                                                |

### Start script (script)

|                   | English                                                                                                                                                       | සිංහල                                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Inline script                                                                                                                                                 | Inline script                                                                                                                             |
| Simple summary    | It asks first: “Bright or dark?” Only then is the page painted.                                                                                               | ඒක මුලින්ම අහනවා: “Light ද dark ද?” Page එක පාට කරන්නේ ඊට පස්සේ.                                                                               |
| Like in real life | Like knocking on the door before you turn on the light.                                                                                                       | හරියට light එක දාන්න කලින් දොරට තට්ටු කරනවා වගේ.                                                                                                |
| What it does      | Asks before the page is painted                                                                                                                               | Page එක පාට කරන්න කලින් අහනවා                                                                                                                |
| Talks to          | Nila’s device; Nila’s choice; Zoo website                                                                                                                     | Nila’s device; Nila’s choice; Zoo website                                                                                                 |
| Technical summary | A few lines in the \<head> that set the mark before the first paint.                                                                                          | පළවෙනි paint එකට කලින් mark එක දාන, \<head> එකේ තියෙන පේළි කීපයක්.                                                                               |
| How it works      | It reads the saved choice, and asks the device if there’s none. Then it writes data-theme on the \<html> element. The browser waits for it before it goes on. | Save කරපු choice එක කියවනවා, එහෙම එකක් නැත්නම් device එකෙන් අහනවා. ඊට පස්සේ \<html> element එකේ data-theme ලියනවා. ඒක ඉවර වෙනකම් browser එක ඉන්නවා. |
| Responsibilities  | Choose the theme; Set the mark on the page                                                                                                                    | Theme එක තෝරනවා; Page එකට mark එක දානවා                                                                                                   |
| Inputs            | Nila’s choice; The setting of the device                                                                                                                      | Nila’s choice; Device එකේ setting එක                                                                                                      |
| Outputs           | data-theme="dark" or data-theme="light"                                                                                                                       | data-theme="dark" නැත්නම් data-theme="light"                                                                                                |
| Examples          | Nila’s choice is dark, so the mark is dark                                                                                                                    | Nila තෝරලා තියෙන්නේ dark, ඒ නිසා mark එකත් dark                                                                                               |
| Advantages        | No white flash                                                                                                                                                | සුදු flash එකක් එන්නේ නැහැ                                                                                                                    |
| Limitations       | The page waits for it, so it has to be short                                                                                                                  | Page එක ඒක ඉවර වෙනකම් ඉන්නවා, ඒ නිසා කෙටි වෙන්න ඕන                                                                                             |
| Technologies      | JavaScript, matchMedia, next-themes                                                                                                                           |                                                                                                                                           |

### Night list (night)

|                   | English                                                                                                                                             | සිංහල                                                                                                                             |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Dark theme                                                                                                                                          | Dark theme                                                                                                                       |
| Simple summary    | The list with the moon. The same words, with other colours.                                                                                         | හඳ ඇඳලා තියෙන list එක. වචන එකමයි, පාට වෙනස්.                                                                                        |
| Like in real life | Like your pyjamas: it’s still you, only dressed for the night.                                                                                      | හරියට ඔයාගේ pyjamas වගේ: ඒ ඔයාමයි, ඇඳලා ඉන්නේ රෑට.                                                                                  |
| What it does      | Says which colour each name has at night                                                                                                            | රෑට හැම නමකම පාට මොකක්ද කියලා කියනවා                                                                                                |
| Talks to          | Zoo website; Second zoo                                                                                                                             | Zoo website; Second zoo                                                                                                          |
| Technical summary | The values of the dark theme, for the same names.                                                                                                   | Dark theme එකේ values, ඒ නම් වලටම.                                                                                                |
| How it works      | They count wherever the mark data-theme="dark" is: on the whole page, or on one part of it. A line for the browser belongs here, too: color-scheme. | data-theme="dark" කියන mark එක තියෙන හැම තැනකටම ඒවා වදිනවා: මුළු page එකටම, නැත්නම් එක කෑල්ලකට. Browser එකට ඕන පේළියත් මෙතන: color-scheme. |
| Responsibilities  | Give names a value that can be read on dark                                                                                                         | Dark එකක් උඩ කියවන්න පුළුවන් values දෙනවා                                                                                              |
| Inputs            | The names from the Day list                                                                                                                         | Day list එකේ නම්                                                                                                                  |
| Outputs           | A value for each name that’s different at night                                                                                                     | රෑට වෙනස් වෙන හැම නමකටම value එකක්                                                                                                 |
| Examples          | page is #13241e                                                                                                                                     | page කියන්නේ #13241e                                                                                                               |
| Advantages        | The page itself doesn’t have to change                                                                                                              | Page එක වෙනස් කරන්න ඕන නැහැ                                                                                                        |
| Limitations       | Every new colour has to be checked twice                                                                                                            | හැම අලුත් පාටක්ම දෙපාරක් බලන්න ඕන                                                                                                     |
| Technologies      | CSS variables, Design tokens, light-dark()                                                                                                          |                                                                                                                                  |

### Zoo website (website)

|                   | English                                                                                                                                                                                      | සිංහල                                                                                                                                                            |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Website                                                                                                                                                                                      | Website                                                                                                                                                         |
| Simple summary    | The page with the penguin in its pool.                                                                                                                                                       | Penguin තමන්ගේ pool එකේ ඉන්න page එක.                                                                                                                             |
| Like in real life | Like your picture: you see the colours, and not the list they come from.                                                                                                                     | හරියට ඔයාගේ පින්තූරේ වගේ: පේන්නේ පාට, ඒවා ආපු list එක නෙවෙයි.                                                                                                          |
| What it does      | Shows the penguin, by day and at night                                                                                                                                                       | දවල්ටයි රෑටයි penguin ව පෙන්නනවා                                                                                                                                    |
| Talks to          | Start script; Day list; Night list                                                                                                                                                           | Start script; Day list; Night list                                                                                                                              |
| Technical summary | Kai’s page. It only uses names for its colours.                                                                                                                                              | Kai ගේ page එක. ඒකේ colours වලට පාවිච්චි කරන්නේ නම් විතරයි.                                                                                                            |
| How it works      | The mark on the page says which list counts, and the browser looks up each name there. The browser also paints the search field and the scroll bar. Through the lens, you can see the names. | බලන්න ඕන මොන list එකද කියලා page එකේ mark එකෙන් කියනවා, browser එක හැම නමක්ම එතනින් හොයනවා. Search field එකයි scroll bar එකයි පාට කරන්නෙත් browser එක. Lens එකෙන් නම් පේනවා. |
| Responsibilities  | Ask for names, and not for numbers                                                                                                                                                           | Numbers නෙවෙයි, නම් ඉල්ලනවා                                                                                                                                        |
| Inputs            | The mark; The values from the lists                                                                                                                                                          | Mark එක; Lists වලින් එන values                                                                                                                                    |
| Outputs           | The page Nila sees                                                                                                                                                                           | Nila ට පේන page එක                                                                                                                                              |
| Examples          | background: var(--page)                                                                                                                                                                      | background: var(--page)                                                                                                                                         |
| Advantages        | A new theme needs no change here                                                                                                                                                             | අලුත් theme එකකට මෙතන මුකුත් වෙනස් කරන්න ඕන නැහැ                                                                                                                       |
| Limitations       | One fixed colour is enough to lose a text at night                                                                                                                                           | රෑට text එකක් නැති වෙන්න number එකක් තිබුණත් ඇති                                                                                                                        |
| Technologies      | CSS, React, Next.js                                                                                                                                                                          |                                                                                                                                                                 |

### Second zoo (lions)

|                   | English                                                                                                                                             | සිංහල                                                                                                                                       |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Another brand                                                                                                                                       | Another brand                                                                                                                              |
| Simple summary    | Another zoo, with a lion and a lot of orange.                                                                                                       | තව zoo එකක්. සිංහයෙකුයි, orange පාට ගොඩකුයි තියෙනවා.                                                                                              |
| Like in real life | Like your friend’s bike: the same as yours, but in another colour.                                                                                  | හරියට යාළුවාගේ bicycle එක වගේ: ඔයාගේ එක වගේමයි, පාට විතරක් වෙනස්.                                                                                |
| What it does      | Shows the lion in its own colour                                                                                                                    | සිංහයාව තමන්ගේම පාටින් පෙන්නනවා                                                                                                                 |
| Talks to          | Day list; Night list                                                                                                                                | Day list; Night list                                                                                                                       |
| Technical summary | The same page for another brand. It only brings its own brand colour.                                                                               | වෙන brand එකකට ඒ page එකම. ගේන්නේ තමන්ගේ brand colour එක විතරයි.                                                                               |
| How it works      | A second mark on the page says which zoo it is. It shares all the other values of both lists, and has one orange for the day and one for the night. | මේ මොන zoo එකද කියලා page එකේ දෙවෙනි mark එකකින් කියනවා. Lists දෙකේ අනිත් values ඔක්කොම දෙගොල්ලන්ටම එකයි. තමන්ගේම තියෙන්නේ දවල්ට එක orange එකකුයි රෑට එකකුයි. |
| Responsibilities  | Bring as little of its own as possible                                                                                                              | තමන්ගේම දේවල් පුළුවන් තරම් අඩුවෙන් ගේනවා                                                                                                           |
| Inputs            | The shared lists; Its own brand colour                                                                                                              | දෙගොල්ලන්ටම තියෙන lists; තමන්ගේ brand colour එක                                                                                                |
| Outputs           | The page of the second zoo                                                                                                                          | දෙවෙනි zoo එකේ page එක                                                                                                                      |
| Examples          | brand is #b03a06 by day, and #ff8f45 at night                                                                                                       | brand කියන්නේ දවල්ට #b03a06, රෑට #ff8f45                                                                                                      |
| Advantages        | A new customer without a new website                                                                                                                | අලුත් website එකක් නැතුව අලුත් customer කෙනෙක්                                                                                                    |
| Limitations       | Each new brand adds two more looks to check                                                                                                         | අලුත් brand එකක් ගානේ බලන්න ඕන looks දෙකක් වැඩි වෙනවා                                                                                            |
| Technologies      | CSS variables, React, White-label products                                                                                                          |                                                                                                                                            |

## Words to know

| Term                     | English                                                                             | සිංහල                                                                            |
| ------------------------ | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Alias                    | A name that points to another name, and not to a value.                             | Value එකක් වෙනුවට වෙන නමක් පෙන්නන නමක්.                                              |
| Brand theme              | The colours of one brand, for a page that several brands use.                       | Brands කීපයක් එකම page එක පාවිච්චි කරනකොට, එක brand එකක colours.                     |
| color-scheme             | A line of CSS that tells the browser to paint its own parts light or dark.          | තමන්ගේ parts light ද dark ද පාට කරන්න ඕන කියලා browser එකට කියන CSS පේළියක්.          |
| Contrast                 | How far apart two colours are in brightness. With too little, text is hard to read. | එක colour එකක් අනිත් එකට වඩා කොච්චර එළියද කියන එක. ඒක මදි වුණොත් අකුරු කියවන්න අමාරුයි.        |
| Dark theme               | Light text on a dark page. Also called dark mode.                                   | තද පාට page එකක් උඩ ලා පාට අකුරු. Dark mode කියලත් කියනවා.                            |
| Elevation                | How far something seems to lie above the page, shown by a shadow or a colour.       | දෙයක් page එකට වඩා කොච්චර උඩින් වගේ පේනවද කියන එක. පෙන්නන්නේ shadow එකකින්, නැත්නම් පාටකින්. |
| Event                    | A message that something has just happened, such as a tap or a change.              | දැන් මොනවහරි වුණා කියලා එන message එකක්. උදාහරණ: tap එකක්, වෙනසක්.                     |
| Flash of the wrong theme | For a moment, the page shows the wrong colours, and then it switches over.          | Page එක පොඩි වෙලාවක් වැරදි colours පෙන්නලා, ඊට පස්සේ මාරු වෙන එක.                     |
| Hard-coded value         | A number written straight into the code, where a name should be.                    | නමක් තියෙන්න ඕන තැන, code එකේ කෙළින්ම ලියපු number එකක්.                                |
| Inheritance              | In CSS, a part gets a finished value from the part around it.                       | CSS වල, part එකකට වටේ තියෙන part එකෙන් හදලා ඉවර value එකක් ලැබෙන එක.               |
| Inline script            | A script written into the page itself, and not in a file of its own.                | වෙනම file එකක නැතුව, page එකේම ලියපු script එකක්.                                   |
| Linter                   | A tool that reads your code and points out likely mistakes.                         | Code එක කියවලා, වැරදි වෙන්න පුළුවන් තැන් පෙන්නන tool එකක්.                               |
| localStorage             | A small store in the browser, where a website can remember things.                  | Website එකකට දේවල් මතක තියාගන්න, browser එකේ තියෙන පොඩි තැනක්.                        |
| matchMedia               | With this, JavaScript asks the same questions as a media query in CSS.              | CSS media query එකක් අහන ප්‍රශ්නම JavaScript වලින් අහන විදිහ.                          |
| Nested theme             | One part of a page has another theme than the rest.                                 | Page එකේ එක කෑල්ලකට විතරක් අනිත් ඒවට වඩා වෙන theme එකක්.                              |
| prefers-color-scheme     | The question to the browser: would the visitor like it light or dark?               | Browser එකෙන් අහන ප්‍රශ්නය: visitor කැමති light ද dark ද?                           |
| Semantic token           | A name that says what a colour is for, such as “page” or “text”.                    | පාටක් මොකටද කියලා කියන නමක්. උදාහරණ: “page”, “text”.                                |
| Theme                    | A set of values for the same names, such as one for the day and one for the night.  | එකම නම් වලට values කට්ටලයක්. උදාහරණ: දවල්ට එකක්, රෑට එකක්.                            |

## Message captions

| Message       | English                                | සිංහල                             |
| ------------- | -------------------------------------- | -------------------------------- |
| ask-page      | A part asks: which colour is page?     | Part එකක් අහනවා: page මොන පාටද?   |
| ask-brand     | A part asks: which colour is brand?    | Part එකක් අහනවා: brand මොන පාටද?  |
| ask-card      | The corner asks: which colour is card? | Corner එක අහනවා: card මොන පාටද?  |
| ask-text      | A text asks for its colour             | Text එකක් තමන්ගේ පාට අහනවා         |
| ask-card-text | The card’s text asks for its colour    | Card එකේ text එක තමන්ගේ පාට අහනවා |
| white         | The page by day: white                 | දවල්ට page එක: සුදු                 |
| dark-green    | The page at night: dark green          | රෑට page එක: තද කොළ              |
| light-blue    | The brand at night: light blue         | රෑට brand එක: ලා නිල්              |
| dark-card     | The card at night: a lighter green     | රෑට card එක: ටිකක් ලා කොළ          |
| dark-ink      | The text by day: dark ink              | දවල්ට අකුරු: තද පාට                 |
| light-ink     | The text at night: light ink           | රෑට අකුරු: ලා පාට                  |
| orange        | The second zoo’s orange                | දෙවෙනි zoo එකේ orange එක          |
| dark-orange   | The darker orange, for the day         | දවල්ට, තද orange එක               |
| browser-dark  | A line for the browser                 | Browser එකට පේළියක්                |
| device-light  | The device says: light                 | Device එක කියනවා: light           |
| device-dark   | The device says: dark                  | Device එක කියනවා: dark            |
| listen        | Please call me when it changes         | වෙනස් වුණාම මට කියන්න                |
| it-changed    | The device calls: it’s dark now        | Device එක කියනවා: දැන් dark        |
| choice-light  | Nila’s choice: light                   | Nila තෝරපු එක: light              |
| choice-dark   | Nila’s choice: dark                    | Nila තෝරපු එක: dark               |
| choice-device | Nila’s choice: like my device          | Nila තෝරපු එක: device එක වගේ      |
| no-mark       | A page without a mark                  | Mark එකක් නැති page එකක්            |
| mark-light    | The mark for the day                   | දවල්ට mark එක                     |
| mark-dark     | The mark for the night                 | රෑට mark එක                      |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge           | English                  | සිංහල                  |
| --------------- | ------------------------ | --------------------- |
| its-night       | it’s night here          | මෙහේ දැන් රෑ           |
| so-bright       | ouch, so bright!         | අයියෝ, එළිය වැඩියි!       |
| flip            | flip all the colours!    | පාට ඔක්කොම පෙරළන්න!     |
| ghost-penguin   | a ghost penguin?!        | හොල්මන් penguin?!       |
| mustard-water   | mustard water?!          | අබ පාට වතුර?!          |
| only-names      | only names in here       | මෙතන නම් විතරයි          |
| page-white      | page? white!             | page? සුදු!             |
| same-names      | same names, for night    | එකම නම්, රෑට           |
| one-mark        | data-theme="dark"        | data-theme="dark"     |
| page-dark       | page? dark green!        | page? තද කොළ!         |
| soft            | soft on the eyes ✓       | ඇස් වලට සනීපයි ✓         |
| cant-read       | can’t read Tickets       | Tickets කියවන්න බැහැ    |
| wheres-penguin  | where’s the penguin?     | penguin කෝ?           |
| no-shadow       | no shadow at night       | රෑට shadow එකක් නැහැ   |
| lighter-blue    | lighter blue, please     | ලා නිල් එකක් දෙන්න        |
| lighter-card    | and a lighter card       | card එකත් ටිකක් ලා       |
| there-you-are   | there you are ✓          | ආ, මෙන්න ඉන්නවා ✓       |
| night-now       | night now!               | දැන් රෑ!               |
| night-then      | the night list, then     | එහෙනම් night list එක   |
| three-choices   | three choices            | තෝරන්න තුනක්             |
| bright-please   | bright, please!          | මට light ඕන!          |
| choice-wins     | Nila’s choice wins       | Nila කිව්ව එක තමයි       |
| as-you-wish     | bright, as you wish ✓    | ඔයා කිව්ව විදිහට light ✓  |
| like-device     | or: like my device       | device එක වගේ         |
| night-again     | night again ✓            | ආයෙත් රෑ ✓             |
| paint-first     | paint first, then choose | මුලින් paint, පස්සේ අහමු   |
| white           | white?! I said dark!     | සුදු?! මම කිව්වේ dark!    |
| oh-dark         | oh, dark!                | ආ, dark නේ!           |
| too-late        | dark, but too late       | dark, ඒත් පරක්කුයි        |
| choose-first    | now I choose first       | දැන් මුලින්ම තෝරනවා       |
| right-away      | dark right away ✓        | එවෙලෙම dark ✓         |
| white-field     | a white search field?    | සුදු search field එකක්?  |
| white-bar       | a white bar, too!        | bar එකකුත් සුදුයි!         |
| nobody-told     | nobody told me           | මට කවුරුත් කිව්වේ නැහැ     |
| one-more-line   | color-scheme: dark       | color-scheme: dark    |
| dark-too        | I’m dark now, too ✓      | දැන් මමත් dark ✓        |
| one-corner      | one corner, like night   | එක corner එකක් රෑ වගේ  |
| where-splash    | where’s my Splash!?      | මගේ Splash! එක කෝ?    |
| ask-text        | card-text? ask text      | card-text? text බලන්න  |
| ink-here        | text is dark ink here    | මෙතන text තද පාටයි     |
| ask-me          | card-text? ask me!       | card-text? මගෙන් අහන්න! |
| splash          | Splash! ✓                | Splash! ✓             |
| new-here        | I’m new here!            | මම මෙහෙට අලුත්!         |
| bring-brand     | lions: orange            | lions: orange         |
| orange-on-white | orange on white? hard!   | සුදු උඩ orange? අමාරුයි!  |
| darker          | a darker one, by day     | දවල්ට තද එකක්           |
| better          | now I can read it ✓      | දැන් කියවන්න පුළුවන් ✓      |
| both-zoos       | both zoos, at night      | zoo දෙකටම රෑ          |
| at-night-too    | at night, too ✓          | රෑටත් හොඳයි ✓           |
| four            | 2 zoos × 2 lists = 4     | zoos 2 × lists 2 = 4  |
| all-readable    | all readable ✓           | ඔක්කොම පේනවා ✓         |
| when-open       | when are you open?       | open කීයටද?            |
| a-number        | a number, not a name     | නමක් නෙවෙයි, අංකයක්      |
| dark-on-dark    | dark on dark ✗           | තද පාට උඩ තද පාට ✗    |
| read-every      | can I read every text?   | හැම text එකම පේනවද?   |
| by-day          | by day: yes ✓            | දවල්ට: ඔව් ✓            |
| by-night        | by night: one is lost ✗  | රෑට: එකක් නැති වෙලා ✗   |
| a-name          | a name, not a number     | number එකට නමක් දානවා  |
| open            | open 9 to 5 ✓            | open 9 to 5 ✓         |
| both-checked    | both lists checked ✓     | lists දෙකම බැලුවා ✓    |
| its-day         | it’s day here            | මෙහේ දවල්              |
| day-list        | day? the day list!       | දවල්ද? day list එක!    |
| evening-now     | it’s evening now         | දැන් හවස් වුණා           |
| still-bright    | why am I still bright?   | ඇයි මම තාම light?      |
| this-afternoon  | I asked this afternoon   | මම ඇහුවේ දවල්           |
| tell-me         | tell me if it changes    | වෙනස් වුණොත් කියන්න        |
| thanks          | thanks! the night list   | ස්තූතියි! night list එක   |
| by-itself       | dark, all by itself ✓    | තනියම dark වුණා ✓       |
