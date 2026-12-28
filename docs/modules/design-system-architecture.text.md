# Design System Architecture module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/design-system-architecture/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [design-system-architecture.md](design-system-architecture.md).

---

## Main path

## Everybody makes their own · හැමෝම තමන්ගේ එකක් හදනවා

### 1. Four different buttons · වෙනස් buttons හතරක්

**Watch:** Mia has drawn a button for the zoo (“one blue button”). There’s no box yet, so everybody builds it from the picture. Kai’s looks a bit different (“square and green”), and the app’s team likes another colour (“purple, for us”). There’s a Feed button and a Map button on each, so that’s four, and none of them is Mia’s (“that’s not my button!”). Then a visitor says that the buttons are too small for fingers. Now somebody has to repair every single one (“4 buttons, 4 repairs”).

**බලන්න:** Mia zoo එකට button එකක් ඇඳලා තියෙනවා (“නිල් button එකක්”). තාම පෙට්ටියක් නැහැ, ඉතින් හැමෝම පින්තූරේ බලාගෙන තමන්ගේ එකක් හදනවා. Kai හදපු එක ටිකක් වෙනස් (“හතරැස්, කොළ පාට”). App එකේ team එක කැමති වෙන පාටකට (“අපිට දම් පාට”). දෙගොල්ලන්ටම Feed button එකකුයි Map button එකකුයි තියෙනවා, ඒ කියන්නේ හතරක්. ඒත් එකක්වත් Mia ඇඳපු එක වගේ නැහැ (“ඒ මගේ එක නෙවෙයි!”). ඊට පස්සේ කෙනෙක් කියනවා buttons ඇඟිලිවලට පොඩි වැඩියි කියලා. දැන් එකින් එක හදන්න වෙනවා (“හතරම හදන්න ඕන”).

#### Beginner

**In simple words**

You and your friends want to draw the same star on all your birthday cards. Everybody draws one. Yours has five points, Tom’s has six, and Lena’s looks like a potato! They’re all nice. But nobody can tell that they belong to the same party.

**Like in real life**

Everybody at home draws a sign for the bathroom door. Now there are four signs, and Grandma can’t find the bathroom.

**සරලව කිව්වොත්**

ඔයයි යාළුවොයි birthday cards ඔක්කොගෙම එකම තරුව අඳින්න හදනවා. හැමෝම එකක් අඳිනවා. ඔයාගේ එකේ මුලු පහයි, Tom ගේ එකේ හයයි, Lena ගේ එක අලයක් වගේ! ඔක්කොම ලස්සනයි. ඒත් ඒවා එකම party එකේ කියලා කාටවත් කියන්න බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ගෙදර හැමෝම bathroom දොරට board එකක් අඳිනවා. දැන් boards හතරක් තියෙනවා, ආච්චිට bathroom එක හොයාගන්න බැහැ.

#### Advanced

**How it works**

- **Copies drift apart.** Two teams read the same picture, and build two buttons. Nobody does that on purpose (general).
- **The colour is the small problem.** A button also needs a state for the mouse, the keyboard, “switched off” and “please wait”. Each team forgets something else (general). See Accessibility.
- **Each repair has to be made many times.** Four buttons in two apps need four repairs, four tests and two releases (worked out). And somebody has to find them all first.
- **Visitors notice.** If the same thing looks different everywhere, they have to learn it again each time (general).
- **Count before you build.** Collect all the buttons there are, and put them next to each other. That’s called an interface inventory, and it’s often the best argument for a design system (general).
- **One small app doesn’t need one.** A folder with shared parts is enough. A design system pays off when several teams or apps need the same things (general).

**Example**

_Four buttons, four colours_

```
const buttons = [
  { at: "website", colour: "green" },
  { at: "website", colour: "brown" },
  { at: "app", colour: "purple" },
  { at: "app", colour: "grey" },
];
const colours = new Set(
  buttons.map((b) => b.colour));

colours.size; // 4, and none is blue
```

**මෙය වැඩ කරන හැටි**

- **Copies එකිනෙකින් ඈත් වෙනවා:** Teams දෙකක් එකම පින්තූරේ බලලා buttons දෙකක් හදනවා. කවුරුත් ඒක හිතලා කරන්නේ නැහැ (general).
- **Colour එක කියන්නේ පොඩි ප්‍රශ්නේ:** Button එකකට mouse එකට, keyboard එකට, “off” එකට, “පොඩ්ඩක් ඉන්න” එකට states ඕන. හැම team එකකටම වෙන වෙන දේවල් අමතක වෙනවා (general). Accessibility බලන්න.
- **හැම හැදිල්ලක්ම ගොඩක් පාරවල් කරන්න වෙනවා:** Apps දෙකක buttons හතරකට හැදිලි හතරක්, tests හතරක්, releases දෙකක් ඕන (ගණන් හදලා). ඊට කලින් කවුරුහරි ඒ ඔක්කොම හොයාගන්නත් ඕන.
- **Visitors ලට ඒක පේනවා:** එකම දේ හැම තැනම වෙනස් විදිහට පේනවා නම්, හැම පාරම අලුතෙන් ඉගෙනගන්න වෙනවා (general).
- **හදන්න කලින් ගණන් කරන්න:** තියෙන buttons ඔක්කොම එකතු කරලා, එක ළඟ එක තියන්න. ඒකට කියන්නේ interface inventory කියලා. Design system එකක් ඕන ඇයි කියලා පෙන්නන්න ගොඩක් වෙලාවට හොඳම දේ ඒකයි (general).
- **එක පොඩි app එකකට ඒක ඕන නැහැ:** Share කරන parts තියෙන folder එකක් ඇති. Teams හරි apps හරි කීපයකට එකම දේවල් ඕන වුණාම තමයි design system එකක් වටින්නේ (general).

**උදාහරණය**

_Buttons හතරක්, පාටවල් හතරක්_

```
const buttons = [
  { at: "website", colour: "green" },
  { at: "website", colour: "brown" },
  { at: "app", colour: "purple" },
  { at: "app", colour: "grey" },
];
const colours = new Set(
  buttons.map((b) => b.colour));

colours.size; // 4, and none is blue
```

_Words to know:_ Interface inventory, Component · _Message:_ Mia’s drawing of the button

---

### 2. One box for everybody · හැමෝටම එක පෙට්ටියයි

**Watch:** From now on, the button is built once, and it’s built well (“one button for all”). It goes on the shelf as a parcel (“version 1.0.0”). Kai collects it for the website (“I’ll take it!”), and the app’s team does the same (“me, too!”). Now they all look like the one in the picture (“that’s my button ✓”). And if something has to be repaired, it’s only in one place (“4 buttons, 1 repair ✓”).

**බලන්න:** දැන් ඉඳන් button එක හදන්නේ එක පාරයි, ඒත් හොඳට හදනවා (“හැමෝටම එක button එකයි”). ඒක parcel එකක් විදිහට රාක්කයට යනවා (“version 1.0.0”). Kai website එකට ඒක ගන්නවා (“මම ගන්නවා!”), app එකේ team එකත් එහෙමයි (“මමත්!”). දැන් ඔක්කොම පින්තූරේ එක වගේ (“මේ තමයි මගේ එක ✓”). මොකක් හරි හදන්න වුණොත්, ඒකත් එකම තැනකයි (“හදන්නේ එකයි, හරි 4ම ✓”).

#### Beginner

**In simple words**

Then Lena has an idea: a box of stamps! There’s a star in it, a heart and a line. Now you press the star on your card, plop! Tom presses it on his, plop! And all the stars look the same. If the star has a scratch, you only repair one stamp.

**Like in real life**

At the bakery, all the gingerbread hearts are the same size, because there’s one cutter for them.

**සරලව කිව්වොත්**

Lena ට අදහසක් එනවා: stamps පෙට්ටියක්! ඒකේ තරුවක්, හදවතක්, ඉරක් තියෙනවා. දැන් ඔයා තරුව ඔයාගේ card එකට ඔබනවා, ටක්! Tom එයාගේ එකට ඔබනවා, ටක්! තරු ඔක්කොම එක වගේ. තරුවේ සීරීමක් තිබුණොත්, හදන්න තියෙන්නේ එක stamp එකයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bakery එකේ biscuit හදවත් ඔක්කොම එකම size, මොකද ඒවා කපන්නේ එකම අච්චුවෙන්.

#### Advanced

**How it works**

- **A design system is more than a library.** It’s the decisions (tokens), the parts (components), the explanations (samples and rules), and the people who look after it (general).
- **A component library is the part made of code.** Without the rules, everybody uses it differently (general). See Component Libraries.
- **The team is a supplier now.** The apps are its customers. It needs a roadmap, support and releases (general). See Design System Governance.
- **One repair, but not one release.** The library is repaired once, but each app still has to collect the new version. Step 7 shows that (general).
- **The other side of it:** a mistake is now in every app as well. So the parts in the box need better tests than the ones in an app (general). See Visual Regression Testing.
- **You don’t have to start from zero.** There are libraries with the behaviour but no look, and you add your own. shadcn/ui, which this website uses, copies the parts into your own code instead (general). See Headless Components.

**Example**

_One repair, four places_

```
const makeButton = (height) =>
  ({ height, usedIn: 4 });

let button = makeButton(32);
// too small for a finger
button = makeButton(44);

button.height; // 44, in all 4 places
```

**මෙය වැඩ කරන හැටි**

- **Design system එකක් කියන්නේ library එකකට වඩා වැඩි දෙයක්:** ඒකේ තීරණ (tokens), parts (components), විස්තර (samples, rules), ඒවා බලාගන්න මිනිස්සු ඔක්කොම ඉන්නවා (general).
- **Component library එක කියන්නේ ඒකේ code කොටස:** Rules නැත්නම් හැමෝම ඒක වෙන වෙන විදිහට පාවිච්චි කරනවා (general). Component Libraries බලන්න.
- **දැන් ඒ team එක බඩු දෙන කෙනෙක් වගේ:** Apps තමයි customers ලා. ඒ නිසා roadmap එකක්, support, releases ඕන (general). Design System Governance බලන්න.
- **හැදිල්ල එකයි, ඒත් release එක එකක් නෙවෙයි:** Library එක හදන්නේ එක පාරයි. ඒත් හැම app එකක්ම අලුත් version එක ගන්න ඕන. 7 වෙනි step එකේ ඒක පෙන්නනවා (general).
- **අනිත් පැත්තත් තියෙනවා:** වැරැද්දක් වුණොත් ඒකත් හැම app එකකටම යනවා. ඒ නිසා පෙට්ටියේ parts වලට app එකක ඒවට වඩා හොඳ tests ඕන (general). Visual Regression Testing බලන්න.
- **බිංදුවෙන් පටන් ගන්න ඕන නැහැ:** වැඩේ විතරක් කරන, පෙනුමක් නැති libraries තියෙනවා. පෙනුම ඔයා දානවා. මේ website එකේ තියෙන shadcn/ui කරන්නේ parts ඔයාගේම code එකට copy කරන එක (general). Headless Components බලන්න.

**උදාහරණය**

_එක හැදිල්ලක්, තැන් හතරක්_

```
const makeButton = (height) =>
  ({ height, usedIn: 4 });

let button = makeButton(32);
// too small for a finger
button = makeButton(44);

button.height; // 44, in all 4 places
```

_Words to know:_ Design system, Component library · _Message:_ The parcel with version 1.0.0

---

## What’s in the box · පෙට්ටියේ මොනවද?

### 3. Colours with names · නම් තියෙන colours

**Watch:** Inside the box, the blue is written into every single part (“#2563eb in 3 places”). So it gets a pot of its own, with a name on it (“I’ll call it brand”). The text on it gets one, too (“text on it: on-brand”). From now on, no part knows a number any more (“button asks for brand ✓”). Mia uses the same names in the design tool (“same names here ✓”).

**බලන්න:** පෙට්ටිය ඇතුළේ, හැම part එකකම නිල් පාට number එකෙන් ලියලා තියෙනවා (“#2563eb තැන් 3ක”). ඉතින් ඒකට තමන්ගේම බෝතලයක් දෙනවා, නමකුත් ගහනවා (“මේකේ නම brand”). ඒක උඩ තියෙන අකුරු වලටත් එකක් (“අකුරු: on-brand”). දැන් කිසිම part එකක් numbers දන්නේ නැහැ (“button එකට ඕන brand ✓”). Mia design tool එකෙත් ඒ නම්ම පාවිච්චි කරනවා (“මෙහෙත් ඒ නම්ම ✓”).

#### Beginner

**In simple words**

For the stamps, you need ink. “The one that’s a bit like the sky, but darker!” Hm, which one’s that? So you stick names on the pots: “party colour”, “writing colour”. Now everybody dips the star into “party colour”. Nobody has to guess.

**Like in real life**

On the tap, there’s a red dot for hot. Nobody has to know how many degrees that is.

**සරලව කිව්වොත්**

Stamps වලට තීන්ත ඕන. “අහස වගේ, ඒත් ටිකක් තද එක!” ම්ම්, ඒ මොකක්ද? ඉතින් ඔයා බෝතල් වල නම් අලවනවා: “party පාට”, “ලියන පාට”. දැන් හැමෝම තරුව “party පාට” එකේ ඔබනවා. කාටවත් හිතලා හොයන්න ඕන නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Tap එකේ රතු තිතක් තියෙනවා, ඒ කියන්නේ උණු වතුර. Degrees කීයද කියලා කවුරුත් දැනගන්න ඕන නැහැ.

#### Advanced

**How it works**

- **A design token is a value with a name** that people can read: color.brand instead of #2563eb (DTCG). It stands for a design decision. Sizes, fonts and shadows can be tokens, too (DTCG). See Design Tokens.
- **Name what it’s for, not what it looks like.** color.brand can turn orange. color.blue can’t, or it’d be a lie (general).
- **Two layers are often enough:** raw values (blue-600), and names with a purpose that point to them (brand). A token that points to another one is called an alias (DTCG). Parts only use the second kind (general).
- **Colours come in pairs.** Whoever changes the background has to think of the text. So on-brand belongs to brand (general).
- **In the browser, they’re often CSS variables.** Changing one value recoloured all 200 parts on a page, without touching a single one (tried out). See CSS Variables.
- **One source for all of them.** The tokens are kept in a JSON file, and a translation tool turns them into code for each platform (DTCG). There’s a common format for that file. It comes from a community group, and it isn’t a W3C standard (DTCG).
- **It’s also how you get a dark theme:** the same names, and other values (general). See Theming.

**Example**

_Names in CSS_

```
:root {
  --color-brand: #2563eb;
  --color-on-brand: #ffffff;
}

.button {
  background: var(--color-brand);
  color: var(--color-on-brand);
}
```

**මෙය වැඩ කරන හැටි**

- **Design token එකක් කියන්නේ මිනිස්සුන්ට කියවන්න පුළුවන් නමක් තියෙන value එකක්:** #2563eb වෙනුවට color.brand (DTCG). ඒකෙන් කියන්නේ design තීරණයක්. Sizes, fonts, shadows වලටත් tokens තියෙන්න පුළුවන් (DTCG). Design Tokens බලන්න.
- **නම දාන්න ඕන මොකටද කියලා, පේන්නේ කොහොමද කියලා නෙවෙයි:** color.brand එකට orange වෙන්න පුළුවන්. color.blue එකට බැහැ, එහෙම වුණොත් ඒක බොරුවක් (general).
- **Layers දෙකක් ගොඩක් වෙලාවට ඇති:** මුල් values (blue-600), ඊට පස්සේ ඒවා පෙන්නන, වැඩේ කියන නම් (brand). තව token එකක් පෙන්නන token එකකට කියන්නේ alias කියලා (DTCG). Parts පාවිච්චි කරන්නේ දෙවෙනි ජාතිය විතරයි (general).
- **Colours එන්නේ ජෝඩු විදිහට:** Background එක වෙනස් කරන කෙනා text එක ගැනත් හිතන්න ඕන. ඒ නිසා brand එක්ක on-brand එකත් තියෙනවා (general).
- **Browser එකේ ඒවා ගොඩක් වෙලාවට CSS variables:** එක value එකක් වෙනස් කළාම page එකක parts 200ම පාට වෙනස් වුණා, එකක්වත් අල්ලන්නේ නැතුව (try කරලා බැලුවා). CSS Variables බලන්න.
- **ඔක්කොටම එකම තැනයි:** Tokens තියෙන්නේ JSON file එකක. Translation tool එකක් ඒවා හැම platform එකකටම code කරනවා (DTCG). ඒ file එකට හැමෝටම පොදු format එකකුත් තියෙනවා. ඒක හදලා තියෙන්නේ community group එකක්, W3C standard එකක් නෙවෙයි (DTCG).
- **Dark theme එකක් හදන්නෙත් මෙහෙමයි:** නම් ඒවාමයි, values වෙනස් (general). Theming බලන්න.

**උදාහරණය**

_CSS වල නම්_

```
:root {
  --color-brand: #2563eb;
  --color-on-brand: #ffffff;
}

.button {
  background: var(--color-brand);
  color: var(--color-on-brand);
}
```

_Words to know:_ Design token, CSS variable · _Message:_ Colours with names

---

### 4. Small parts make big parts · පොඩි parts වලින් ලොකු ඒවා

**Watch:** The page of the zoo looks finished, as if somebody had painted it in one go (“looks like one page”). But the lens shows what’s behind it. There’s a card (“one card”), and in it, there’s a label (“with a label”) and something to press (“and two buttons”). They all come from the box (“they all live here”). When the step has ended, the learner can take the lens and look around.

**බලන්න:** Zoo එකේ page එක පේන්නේ එකපාර ඇඳපු එකක් වගේ (“එක page එකක් වගේ”). ඒත් lens එකෙන් පිටිපස්සේ තියෙන දේ පේනවා. Card එකක් තියෙනවා (“card එකක්”), ඒක ඇතුළේ label එකක් (“label එකක් එක්ක”), ඔබන්න දේවලුත් (“buttons දෙකකුත්”). ඒ ඔක්කොම එන්නේ පෙට්ටියෙන් (“ඔක්කොම මෙතන”). Step එක ඉවර වුණාම, lens එක අරගෙන ඔයාටම බලන්න පුළුවන්.

#### Beginner

**In simple words**

With the star and the line, you can make a shooting star. With three hearts, you can make a flower! You don’t need a new stamp for that. You just put small ones together. Take the magnifying glass, and look closely: which stamps are hiding in the big picture?

**Like in real life**

A burger is a bun, a slice of cheese and some salad. If the bakery makes new buns, every burger gets one.

**සරලව කිව්වොත්**

තරුවයි ඉරයි එකතු කළාම වල්ගා තරුවක්. හදවත් තුනකින් මලක් හදන්න පුළුවන්! ඒකට අලුත් stamp එකක් ඕන නැහැ. පොඩි ඒවා එකතු කරනවා විතරයි. Lens එක අරගෙන හොඳට බලන්න: ලොකු පින්තූරේ හැංගිලා ඉන්නේ මොන stamps ද?

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Burger එකක් කියන්නේ bun එකක්, cheese කෑල්ලක්, salad ටිකක්. Bakery එක අලුත් buns හැදුවොත්, හැම burger එකකටම අලුත් එකක් ලැබෙනවා.

#### Advanced

**How it works**

- **There are layers:** tokens, then small parts (button, label), then big ones (card), then the page. Each layer only uses the ones below it (general).
- **The card doesn’t draw a button of its own.** It uses the one from the library, twice. So a repair of the button repairs the card as well (general). That’s called composition.
- **Small parts know nothing about the zoo.** A button knows “main” or “quiet”, but not “penguins”. Then it fits everywhere (general).
- **What belongs to the zoo stays in the app.** The card with the feeding times uses the library’s card, and lives on the website (general).
- **A part keeps its distance.** It doesn’t set its own outer margin. Whoever puts it somewhere decides about the space around it (general).
- **Some call the layers atoms, molecules and organisms** (Atomic Design). The names don’t matter, but the direction does (general).

**Example**

_A card made of smaller parts_

```
const button = (text) => `[${text}]`;
const label = (text) => `(${text})`;

// made of smaller parts
const card = (name) =>
  [name, label("new"),
    button("Feed"), button("Map")]
    .join(" ");

card("Penguins");
// "Penguins (new) [Feed] [Map]"
```

**මෙය වැඩ කරන හැටි**

- **Layers තියෙනවා:** මුලින් tokens, ඊට පස්සේ පොඩි parts (button, label), ඊට පස්සේ ලොකු ඒවා (card), අන්තිමට page එක. හැම layer එකක්ම පාවිච්චි කරන්නේ ඊට යටින් තියෙන ඒවා විතරයි (general).
- **Card එක තමන්ගේම button එකක් අඳින්නේ නැහැ:** Library එකේ එක දෙපාරක් පාවිච්චි කරනවා. ඒ නිසා button එක හැදුවම card එකත් හැදෙනවා (general). ඒකට කියන්නේ composition කියලා.
- **පොඩි parts zoo එක ගැන මුකුත් දන්නේ නැහැ:** Button එකක් “main”, “quiet” දන්නවා, ඒත් “penguins” දන්නේ නැහැ. එතකොට ඒක හැම තැනටම ගැළපෙනවා (general).
- **Zoo එකට අයිති දේ app එකේම තියෙනවා:** කෑම දෙන වෙලාවල් තියෙන card එක library එකේ card එක පාවිච්චි කරනවා, ඒත් ඒක තියෙන්නේ website එකේ (general).
- **Part එකක් තමන් වටේ ඉඩ තියන්නේ නැහැ:** ඒකට outer margin එකක් නැහැ. වටේ ඉඩ කීයද කියලා තීරණය කරන්නේ ඒක තියන කෙනා (general).
- **සමහරු මේ layers වලට කියන්නේ atoms, molecules, organisms කියලා:** ඒ Atomic Design. නම් වැදගත් නැහැ, ඒත් දිශාව වැදගත් (general).

**උදාහරණය**

_පොඩි parts වලින් හදපු card එකක්_

```
const button = (text) => `[${text}]`;
const label = (text) => `(${text})`;

// made of smaller parts
const card = (name) =>
  [name, label("new"),
    button("Feed"), button("Map")]
    .join(" ");

card("Penguins");
// "Penguins (new) [Feed] [Map]"
```

_Words to know:_ Component, Composition

---

### 5. The sample book · Sample book එක

**Watch:** Kai needs a sign for the new animals, and nearly builds it (“is there a label yet?”). But there’s a book that shows everything in the box. Kai looks it up (“page 2: the label”). It also says what it’s for (“use it for what’s new”). And it’s never out of date, because there are no photos in it, only the real parts (“same parts as the apps ✓”). So nothing has to be built (“found it ✓”).

**බලන්න:** Kai ට අලුත් සත්තුන්ට පොඩි ලේබලයක් ඕන, ඒක හදන්නත් යනවා (“label එකක් තියෙනවද?”). ඒත් පෙට්ටියේ තියෙන හැමදේම පෙන්නන පොතක් තියෙනවා. Kai ඒකෙන් හොයලා බලනවා (“page 2: label”). ඒක මොකටද කියලත් ලියලා තියෙනවා (“අලුත් දේට”). මේ පොත පරණ වෙන්නේ නැහැ, මොකද ඒකේ photos නැහැ, ඇත්ත parts විතරයි (“apps වල තියෙන ඒවාම ✓”). ඉතින් මුකුත් හදන්න ඕන නැහැ (“හම්බ වුණා ✓”).

#### Beginner

**In simple words**

There are so many stamps in the box now! Is there a moon? You’d have to take them all out. But there’s a little book on top. Every stamp has been pressed into it once, and next to it, there’s a note: “The star is for birthdays.” You find the moon on page two.

**Like in real life**

The ice cream shop has a picture of every sundae. You point at one, and you know what you’ll get.

**සරලව කිව්වොත්**

දැන් පෙට්ටියේ stamps ගොඩක්! හඳක් තියෙනවද? ඒක බලන්න ඔක්කොම එළියට ගන්න වෙනවා. ඒත් උඩින්ම පොඩි පොතක් තියෙනවා. හැම stamp එකක්ම ඒකේ එක පාරක් ඔබලා, ළඟින් note එකක් ලියලා: “තරුව birthdays වලට.” හඳ තියෙන්නේ දෙවෙනි page එකේ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Ice cream කඩේ හැම ice cream එකකම පින්තූරයක් තියෙනවා. ඔයා එකක් පෙන්නනවා, ලැබෙන්නේ මොකක්ද කියලා ඔයා දන්නවා.

#### Advanced

**How it works**

- **If nobody finds a part, it gets built again.** So the documentation is a part of the system, and not an extra (general).
- **What belongs on a page:** the live part, all its looks, when to use it, how it works, and the code to copy. GOV.UK’s page about the button also has the research behind it, and a list of changes (GOV.UK).
- **“When not to” is very useful as well.** For example: a warning button is only for things that can’t easily be undone, such as deleting an account (GOV.UK).
- **It’s built from the same code.** A picture gets old, but a live part can’t (general). Tools such as Storybook do that. See Storybook.
- **Each example can be a test as well.** A computer opens it, takes a picture, and compares it with the last one (general). See Visual Regression Testing.
- **Let the build check it.** If a part has no page, the build says so. Then the book is always complete (general).

**Example**

_Which part has no page?_

```
const parts = [
  "button", "label", "card"];
const pages = {
  button: "it does something",
  label: "for what's new",
};

// which one has no page yet?
parts.filter((p) => !(p in pages));
// ["card"]
```

**මෙය වැඩ කරන හැටි**

- **Part එකක් හොයාගන්න බැරි වුණොත්, ඒක ආයෙත් හදනවා:** ඒ නිසා documentation එක system එකේම කොටසක්, අමතර දෙයක් නෙවෙයි (general).
- **Page එකක තියෙන්න ඕන දේවල්:** ඇත්ත part එක, ඒකේ looks ඔක්කොම, පාවිච්චි කරන්නේ කවදද, වැඩ කරන්නේ කොහොමද, copy කරන්න code එක. GOV.UK එකේ button page එකේ research එකයි, වෙනස් කරපු දේවල් list එකයි තියෙනවා (GOV.UK).
- **“පාවිච්චි කරන්න එපා” කියන කොටසත් ගොඩක් වැදගත්:** උදාහරණයක් විදිහට, warning button එකක් දාන්නේ ලේසියෙන් ආපහු හරවන්න බැරි දේවල් වලට විතරයි. Account එකක් delete කරනවා වගේ (GOV.UK).
- **ඒක හදන්නේ ඒ code එකෙන්මයි:** පින්තූරයක් පරණ වෙනවා, ඇත්ත part එකක් පරණ වෙන්නේ නැහැ (general). Storybook වගේ tools ඒක කරනවා. Storybook බලන්න.
- **හැම උදාහරණයක්ම test එකක් වෙන්නත් පුළුවන්:** Computer එකක් ඒක open කරලා, පින්තූරයක් අරගෙන, කලින් එකත් එක්ක සසඳලා බලනවා (general). Visual Regression Testing බලන්න.
- **ඒක check කරන එක build එකට දෙන්න:** Part එකකට page එකක් නැත්නම් build එක ඒක කියනවා. එතකොට පොත හැමදාම සම්පූර්ණයි (general).

**උදාහරණය**

_Page එකක් නැති part එක මොකක්ද?_

```
const parts = [
  "button", "label", "card"];
const pages = {
  button: "it does something",
  label: "for what's new",
};

// which one has no page yet?
parts.filter((p) => !(p in pages));
// ["card"]
```

_Words to know:_ Sample page, Component · _Message:_ The code to copy

---

## Out to the apps · Apps වලට

### 6. How it gets into an app · ඒක app එකකට යන්නේ කොහොමද?

**Watch:** The box gets packed, with a number on it (“packed up: 1.0.0”), and goes on the shelf. What’s in this parcel stays the same for ever (“1.0.0 never changes”). Kai says which ones would be fine (“^1.0.0, please”), and writes down which one it was (“noted down: 1.0.0 ✓”). The app’s team collects the same parcel, and only unpacks what it needs (“only button and label ✓”).

**බලන්න:** පෙට්ටිය pack කරලා, උඩ number එකක් ගහනවා (“pack කළා: 1.0.0”), ඊට පස්සේ රාක්කයට දානවා. මේ parcel එකේ තියෙන දේ කවදාවත් වෙනස් වෙන්නේ නැහැ (“1.0.0 වෙනස් වෙන්නේ නැහැ”). Kai කියනවා මොන versions ද හරි කියලා (“^1.0.0 දෙන්න”), ලැබුණේ මොකක්ද කියලත් ලියාගන්නවා (“ලියාගත්තා: 1.0.0 ✓”). App එකේ team එක ගන්නෙත් ඒ parcel එකමයි, ඒත් එළියට ගන්නේ ඕන දේ විතරයි (“button, label විතරයි ✓”).

#### Beginner

**In simple words**

Your friend in the next town wants the stamps, too. So you pack them into a parcel, and write a big 1 on it. If you make a new star later, it goes into a parcel with another number. Then everybody knows exactly what’s inside, without opening it!

**Like in real life**

On the yoghurt, it says what’s in it. If they change it, they have to print a new lid.

**සරලව කිව්වොත්**

එහා ගමේ ඉන්න යාළුවටත් stamps ඕන. ඉතින් ඔයා ඒවා parcel එකකට දාලා, උඩ ලොකුවට 1 කියලා ලියනවා. පස්සේ අලුත් තරුවක් හැදුවොත්, ඒක යන්නේ වෙන number එකක් තියෙන parcel එකකට. එතකොට open කරන්නේ නැතුවම ඇතුළේ මොනවද කියලා හැමෝම දන්නවා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Yoghurt එකේ ලියලා තියෙනවා ඇතුළේ මොනවද කියලා. ඒක වෙනස් කළොත්, අලුත් පියනක් print කරන්න වෙනවා.

#### Advanced

**How it works**

- **The library is a package** with a name and a version. Both together are meant to be unique (npm).
- **A version can only be used once.** Even if it’s deleted, the same number can’t be published again (npm). So a repair is always a new version.
- **^1.0.0 means “1.0.0 or newer, but not 2.0.0”** (semver). When 1.1.0 and 2.0.0 were out, npm update took 1.1.0 (tried out).
- **The lock file writes down the exact versions,** so that everybody installs the same (npm). When 1.1.0 came out, npm ci still installed 1.0.0 (tried out).
- **The library doesn’t bring its own React.** It says which one fits, as a peerDependency, and uses the app’s (npm). With a React of its own, it crashed as soon as a button used state (tried out). React’s documentation names that as a common mistake (React).
- **Only take what you use.** With 3 of 40 parts, the page got 2.4 kB from the library, and with all 40, it was 45.2 (tried out). For that, the package has to allow it. See Tree Shaking.
- **In one repository, it works without a registry.** Then every app always has the newest version, and the library’s team has to repair all the apps along with it (general). See Monorepos.

**Example**

_What ^1.0.0 lets in_

```
// ^1.0.0, as a simple check
const fits = (version) =>
  version.split(".")[0] === "1";

["1.0.0", "1.1.0", "2.0.0"]
  .filter(fits);
// ["1.0.0", "1.1.0"]
```

**මෙය වැඩ කරන හැටි**

- **Library එක කියන්නේ package එකක්:** ඒකට නමකුයි version එකකුයි තියෙනවා. ඒ දෙක එකට ගත්තම තව එකක් තියෙන්න බැහැ (npm).
- **Version එකක් පාවිච්චි කරන්න පුළුවන් එක පාරයි:** Delete කළත්, ඒ number එකම ආයෙත් publish කරන්න බැහැ (npm). ඒ නිසා හැම හැදිල්ලක්ම අලුත් version එකක්.
- **^1.0.0 කියන්නේ “1.0.0 හරි ඊට අලුත් එකක් හරි, ඒත් 2.0.0 නෙවෙයි”:** (semver). 1.1.0යි 2.0.0යි දෙකම තියෙද්දී npm update ගත්තේ 1.1.0 (try කරලා බැලුවා).
- **Lock file එක හරියටම versions ලියාගන්නවා:** එතකොට හැමෝම install කරන්නේ එකම ඒවා (npm). 1.1.0 ආවට පස්සෙත් npm ci install කළේ 1.0.0 (try කරලා බැලුවා).
- **Library එක තමන්ගේ React එකක් ගේන්නේ නැහැ:** ගැළපෙන්නේ මොකක්ද කියලා peerDependency එකකින් කියලා, app එකේ එක පාවිච්චි කරනවා (npm). තමන්ගේම React එකක් තිබුණාම, button එකක් state පාවිච්චි කරපු ගමන් crash වුණා (try කරලා බැලුවා). React docs වලත් ඒක ගොඩක් වෙන වැරැද්දක් විදිහට කියනවා (React).
- **ගන්න ඕන පාවිච්චි කරන දේ විතරයි:** Parts 40න් 3ක් විතරක් ගත්තම library එකෙන් page එකට ආවේ 2.4 kB, 40ම ගත්තම 45.2 (try කරලා බැලුවා). ඒකට package එකෙන් ඉඩ දෙන්නත් ඕන. Tree Shaking බලන්න.
- **එකම repository එකේ නම් registry එකක් නැතුවත් පුළුවන්:** එතකොට හැම app එකකටම තියෙන්නේ අලුත්ම version එක. ඒත් library එකේ team එකට apps ඔක්කොමත් ඒ එක්කම හදන්න වෙනවා (general). Monorepos බලන්න.

**උදාහරණය**

_^1.0.0 එකට ගැළපෙන්නේ මොනවද?_

```
// ^1.0.0, as a simple check
const fits = (version) =>
  version.split(".")[0] === "1";

["1.0.0", "1.1.0", "2.0.0"]
  .filter(fits);
// ["1.0.0", "1.1.0"]
```

_Words to know:_ Package, Package registry, Version range, Lock file, Peer dependency · _Message:_ Any version from 1.0.0 on, but not 2.0.0

---

### 7. One change, every app · එක වෙනසක්, හැම app එකකටම

**Watch:** Mia would like a new colour for the zoo (“orange, please!”). Only one pot has to be filled again (“brand is orange now”), and the whole box follows (“every part has it ✓”). It goes on the shelf as a new parcel (“new version: 1.1.0”). Kai collects it straight away (“updated ✓”). The app’s team is busy (“still on 1.0.0”). For a while, the zoo has two colours. Then the app’s ready as well (“updated, too ✓”).

**බලන්න:** Mia ට zoo එකට අලුත් colour එකක් ඕන (“orange කරමු!”). ආයෙත් පුරවන්න තියෙන්නේ එක බෝතලයයි (“දැන් brand = orange”), මුළු පෙට්ටියම ඒ පාට වෙනවා (“හැම part එකකම ✓”). ඒක අලුත් parcel එකක් විදිහට රාක්කයට යනවා (“අලුත් version: 1.1.0”). Kai ඒක ඒ වෙලාවෙම ගන්නවා (“update කළා ✓”). App එකේ team එකට වැඩ වැඩියි (“තාම 1.0.0”). ටික කාලයක් zoo එකට පාටවල් දෙකයි. ඊට පස්සේ app එකත් ලෑස්තියි (“මේකත් update කළා ✓”).

#### Beginner

**In simple words**

The party colour’s going to be orange! So you pour orange ink into the pot. From now on, all the stamps print in orange. But look at the fridge: the cards you made yesterday are still blue! They only turn orange when somebody stamps them again.

**Like in real life**

Your team gets new shirts. Everybody has to pick theirs up, so on Saturday, one or two still play in the old ones.

**සරලව කිව්වොත්**

Party පාට දැන් orange! ඉතින් ඔයා බෝතලේට orange තීන්ත දානවා. දැන් ඉඳන් stamps ඔක්කොම වදින්නේ orange පාටින්. ඒත් fridge එක බලන්න: ඊයේ හදපු cards තාම නිල්! ඒවා orange වෙන්නේ කවුරුහරි ආයෙත් stamp කළොත් විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Team එකට අලුත් shirts ආවම හැමෝම තමන්ගේ එක ගන්න යන්න ඕන. ඒ නිසා සෙනසුරාදා එක්කෙනෙක් දෙන්නෙක් තාම සෙල්ලම් කරන්නේ පරණ එකෙන්.

#### Advanced

**How it works**

- **The value changes, and the parts don’t.** color.brand gets another value, and no component is touched (general).
- **The text has to change along with it.** White on the blue has a contrast of 5.2 to 1. White on the orange would only have 2.3 to 1, and dark text has 7.1 to 1 (worked out). It needs at least 4.5 to 1, for level AA of WCAG (GOV.UK).
- **It doesn’t arrive by itself.** After the website’s update, its button was orange, and the app’s was still blue (tried out).
- **So plan for a mix.** For a while, there are always two versions out there. Announce a big change, and agree on a day (general).
- **Let a robot ask.** Tools such as Renovate or Dependabot open a pull request in each app when there’s a new version (general).
- **There’s a faster way:** the apps load the tokens as a CSS file from one address. Then a new colour is everywhere at once. But a mistake is, too, and nobody has tested it with their app (general).
- **Which number?** A new look can be 1.1.0, if nobody has to change their code. Others do it in a big version: GOV.UK’s buttons got the new brand colours in 6.0.0 (GOV.UK). Write down your rule (general). See Component Versioning.

**Example**

_New values, the same button_

```
const ink = {
  brand: "blue", onBrand: "white" };
const button = () =>
  `${ink.onBrand}, ${ink.brand}`;

button(); // "white, blue"
ink.brand = "orange";
ink.onBrand = "black";
button(); // "black, orange"
```

**මෙය වැඩ කරන හැටි**

- **වෙනස් වෙන්නේ value එක, parts නෙවෙයි:** color.brand එකට වෙන value එකක් එනවා, එක component එකක්වත් අල්ලන්නේ නැහැ (general).
- **Text එකත් ඒ එක්කම වෙනස් වෙන්න ඕන:** නිල් උඩ සුදු අකුරු වල contrast එක 5.2 to 1. Orange උඩ සුදු නම් 2.3 to 1 විතරයි, තද පාට අකුරු 7.1 to 1 (ගණන් හදලා). WCAG එකේ level AA වලට අඩුම 4.5 to 1 ඕන (GOV.UK).
- **ඒක ඉබේම එන්නේ නැහැ:** Website එක update කළාට පස්සේ ඒකේ button එක orange, app එකේ එක තාම නිල් (try කරලා බැලුවා).
- **ඒ නිසා දෙකම තියෙන කාලයකට ලෑස්ති වෙන්න:** ටික කාලයක් හැමදාම versions දෙකක් තියෙනවා. ලොකු වෙනසක් නම් කලින් කියලා, දවසක් දාගන්න (general).
- **අහන වැඩේ robot කෙනෙක්ට දෙන්න:** Renovate, Dependabot වගේ tools අලුත් version එකක් ආවම හැම app එකකම pull request එකක් open කරනවා (general).
- **ඊට ඉක්මන් විදිහකුත් තියෙනවා:** Apps tokens ගන්නේ එක address එකකින් CSS file එකක් විදිහට. එතකොට අලුත් colour එක එකපාර හැම තැනම. ඒත් වැරැද්දකුත් එහෙමයි, කවුරුත් තමන්ගේ app එකත් එක්ක test කරලත් නැහැ (general).
- **Number එක මොකක්ද?** කාටවත් code වෙනස් කරන්න ඕන නැත්නම්, අලුත් පෙනුමක් 1.1.0 වෙන්න පුළුවන්. තව අය ඒක කරන්නේ ලොකු version එකකින්: GOV.UK එකේ buttons වලට අලුත් brand colours ආවේ 6.0.0 එකේ (GOV.UK). ඔයාලගේ rule එක ලියලා තියන්න (general). Component Versioning බලන්න.

**උදාහරණය**

_අලුත් values, button එක ඒකමයි_

```
const ink = {
  brand: "blue", onBrand: "white" };
const button = () =>
  `${ink.onBrand}, ${ink.brand}`;

button(); // "white, blue"
ink.brand = "orange";
ink.onBrand = "black";
button(); // "black, orange"
```

_Words to know:_ Design token, Contrast, Package · _Message:_ The zoo’s new colour

---

### 8. Something’s missing · මොකක් හරි අඩුයි

**Watch:** The website should show when the penguins are fed. Kai looks into the box (“no clock in the box!”). Waiting would take too long, so Kai builds one, with the names from the pots (“made with our tokens ✓”). Soon, somebody else asks for it (“we need one, too!”). So Kai’s clock is checked, and put into the box (“checked, and in ✓”). It gets a page in the book (“page 4: the clock”) and a place in the next parcel (“new version: 1.2.0”). Now the app has it as well (“got the clock ✓”).

**බලන්න:** Penguins ලට කෑම දෙන්නේ කීයටද කියලා website එකේ පෙන්නන්න ඕන. Kai පෙට්ටිය බලනවා (“clock එකක් නැහැ!”). බලාගෙන ඉන්න ගියොත් පරක්කුයි, ඉතින් Kai එකක් හදනවා, බෝතල් වල නම් පාවිච්චි කරලා (“අපේ tokens වලින් ✓”). ටික දවසකින් තව අයත් ඒක ඉල්ලනවා (“අපිටත් එකක් ඕන!”). ඉතින් Kai හදපු clock එක හොඳට බලලා පෙට්ටියට දානවා (“බලලා ඇතුළට දැම්මා ✓”). ඒකට පොතේ page එකක් (“page 4: clock”), ඊළඟ parcel එකේ තැනක් ලැබෙනවා (“අලුත් version: 1.2.0”). දැන් app එකටත් ඒක තියෙනවා (“clock එක ලැබුණා ✓”).

#### Beginner

**In simple words**

You’d like to stamp a clock, but there isn’t one in the box. So you make one yourself, and dip it into the party colour. It fits! Then Tom says, “Oh, I want that one, too!” So you put your clock into the box, for everybody. But first, you check that it doesn’t smudge.

**Like in real life**

Dad makes up a new soup. Everybody wants it again, so it goes into the family cookbook. The one with the bananas doesn’t.

**සරලව කිව්වොත්**

ඔයාට clock එකක් stamp කරන්න ඕන, ඒත් පෙට්ටියේ එකක් නැහැ. ඉතින් ඔයාම එකක් හදලා, party පාට එකේ ඔබනවා. හරියටම ගැළපෙනවා! එතකොට Tom කියනවා, “අනේ, මටත් ඒක ඕන!” ඉතින් ඔයා ඒක හැමෝටම කියලා පෙට්ටියට දානවා. ඒත් මුලින් බලනවා ඒකෙන් තීන්ත බොඳ වෙනවද කියලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

තාත්තා අලුත් soup එකක් හදනවා. හැමෝම ආයෙත් ඉල්ලනවා, ඉතින් ඒක ගෙදර cookbook එකට යනවා. කෙසෙල් දාපු එක යන්නේ නැහැ.

#### Advanced

**How it works**

- **A gap in the box mustn’t stop anybody.** A team builds it in its own app first, with the tokens. Then it already fits (general).
- **Not everything belongs in the box.** GOV.UK asks two questions: is it useful for many teams, and is it unique? If something like it is there already, the new one has to be better (GOV.UK).
- **“In” means more than copying it.** It has to be tested with real people, including people with disabilities, and in different browsers. It has to use the parts that are there, and fit more than one app (GOV.UK). And somebody has to look after it (general).
- **Two ways to run it:** one team builds everything, or all the teams contribute, and a small one checks. Many mix the two (general). See Design System Governance.
- **A new part is a small step:** 1.2.0, because nothing that’s there changes. Apps with ^1.0.0 can take it (semver).
- **Look at how it’s used.** If many teams build their own version of a part, or change its looks from outside, something’s missing in the box (general).

**Example**

_What belongs in the box?_

```
const neededBy = {
  clock: ["website", "app"],
  penguinQuiz: ["website"],
};

Object.keys(neededBy)
  .filter((p) =>
    neededBy[p].length > 1);
// ["clock"]
```

**මෙය වැඩ කරන හැටි**

- **පෙට්ටියේ අඩුවක් නිසා කවුරුත් නවතින්න ඕන නැහැ:** Team එකක් මුලින් ඒක තමන්ගේ app එකේ හදනවා, tokens පාවිච්චි කරලා. එතකොට ඒක දැනටමත් ගැළපෙනවා (general).
- **හැමදේම පෙට්ටියට අයිති නැහැ:** GOV.UK ප්‍රශ්න දෙකක් අහනවා: teams ගොඩකට ඒකෙන් වැඩක් තියෙනවද, ඒ වගේ එකක් දැනටමත් නැද්ද? ඒ වගේ එකක් තියෙනවා නම්, අලුත් එක ඊට වඩා හොඳ වෙන්න ඕන (GOV.UK).
- **“ඇතුළට” කියන්නේ copy කරනවට වඩා වැඩි දෙයක්:** ආබාධ තියෙන අයත් ඇතුළුව ඇත්ත මිනිස්සු එක්ක, වෙන වෙන browsers වල test කරන්න ඕන. තියෙන parts පාවිච්චි කරන්නත් ඕන, app එකකට වඩා ගැළපෙන්නත් ඕන (GOV.UK). ඒක බලාගන්න කෙනෙකුත් ඕන (general).
- **ඒක කරන විදි දෙකක් තියෙනවා:** එක team එකක් ඔක්කොම හදනවා, නැත්නම් teams ඔක්කොම දේවල් දෙනවා, පොඩි team එකක් check කරනවා. ගොඩක් අය දෙකම කරනවා (general). Design System Governance බලන්න.
- **අලුත් part එකක් කියන්නේ පොඩි පියවරක්:** 1.2.0, මොකද දැනට තියෙන මුකුත් වෙනස් වෙන්නේ නැහැ. ^1.0.0 තියෙන apps වලට ඒක ගන්න පුළුවන් (semver).
- **ඒක පාවිච්චි කරන විදිහ බලන්න:** Teams ගොඩක් එකම part එකේ තමන්ගේ එකක් හදනවා නම්, නැත්නම් පිටින් ඉඳන් පෙනුම වෙනස් කරනවා නම්, පෙට්ටියේ මොකක් හරි අඩුයි (general).

**උදාහරණය**

_පෙට්ටියට අයිති මොනවද?_

```
const neededBy = {
  clock: ["website", "app"],
  penguinQuiz: ["website"],
};

Object.keys(neededBy)
  .filter((p) =>
    neededBy[p].length > 1);
// ["clock"]
```

_Words to know:_ Contribution, Sample page · _Message:_ Kai’s clock, with a colour by its name

---

## Scenarios

## Scenario: A button with 20 switches · Switches 20ක් තියෙන button එකක්

Everybody gets their wish, and in the end, nobody can test the button any more.

හැමෝටම ඕන දේ ලැබෙනවා, අන්තිමට button එක test කරන්න කාටවත් බැහැ.

### 1. One more switch · තව එක switch එකක්

**Watch:** Everybody loves the button, and everybody wants something extra (“with a fish, please”, “and one without text”). For each wish, the button gets another switch (“20 switches now”). Nobody knows any more which ones go together (“which ones work?”). And nobody can test them all (“1,048,576 buttons ✗”).

**බලන්න:** හැමෝම button එකට කැමතියි, හැමෝටම අමතර දෙයක් ඕන (“මාළුවෙක් එක්ක එකක්”, “අකුරු නැති එකකුත්”). හැම ඉල්ලීමකටම button එකට තව switch එකක් එනවා (“දැන් switches 20ක්”). එකට යන්නේ මොනවද කියලා දැන් කවුරුත් දන්නේ නැහැ (“වැඩ කරන්නේ කොයි ඒවද?”). ඔක්කොම test කරන්නත් කාටවත් බැහැ (“buttons 1,048,576ක් ✗”).

#### Beginner

**In simple words**

Tom wants a star with a face. Lena wants one with a hat. So you build a stamp with little levers: face, hat, beard, glasses... Now it’s as big as a toaster! And when you pull “hat” and “crown” at the same time, it gets stuck.

**Like in real life**

A pocket knife with 80 tools. It can do everything, but it doesn’t fit into any pocket.

**සරලව කිව්වොත්**

Tom ට ඕන මූණක් තියෙන තරුවක්. Lena ට ඕන තොප්පියක් තියෙන එකක්. ඉතින් ඔයා පොඩි levers තියෙන stamp එකක් හදනවා: මූණ, තොප්පිය, රැවුල, කණ්ණාඩි... දැන් ඒක toaster එකක් තරම් ලොකුයි! “තොප්පිය” එකයි “ඔටුන්න” එකයි එකපාර ඇද්දොත්, ඒක හිර වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Tools 80ක් තියෙන පිහියක්. ඒකට හැමදේම පුළුවන්, ඒත් කිසිම සාක්කුවකට දාන්න බැහැ.

#### Advanced

**How it works**

- **Each switch doubles the number of buttons.** 20 on-off switches make 2 to the power of 20, and that’s 1,048,576 (worked out).
- **Many of them make no sense:** isMain and isDanger at the same time, for example. Which one wins (general)?
- **It starts harmlessly.** Each wish on its own is small, and saying no is unpleasant (general).
- **It costs everybody something:** all the apps load the code for all the wishes (general).
- **How to tell:** switches such as showIconLeft, isInMapHeader or noMarginOnPhone. The button knows too much about where it is (general).

**Example**

_Each switch doubles it_

```
const buttons = (switches) =>
  2 ** switches;

buttons(3); // 8
buttons(10); // 1024
buttons(20); // 1048576
```

**මෙය වැඩ කරන හැටි**

- **හැම switch එකකින්ම buttons ගාණ දෙගුණ වෙනවා:** On-off switches 20ක් කියන්නේ 2 එකම එකෙන් 20 පාරක් වැඩි කළා වගේ, ඒ කියන්නේ 1,048,576 (ගණන් හදලා).
- **ගොඩක් ඒවායේ තේරුමක් නැහැ:** උදාහරණයක් විදිහට isMain එකයි isDanger එකයි එකපාර. දිනන්නේ කොයි එකද (general)?
- **පටන් ගන්නේ පොඩියට:** හැම ඉල්ලීමක්ම තනියම ගත්තම පොඩියි, බැහැ කියන්නත් අමාරුයි (general).
- **හැමෝටම ඒකෙන් ගාණක් යනවා:** ඔක්කොගෙම ඉල්ලීම් වලට තියෙන code එක apps ඔක්කොටම load වෙනවා (general).
- **අඳුරගන්නේ මෙහෙමයි:** showIconLeft, isInMapHeader, noMarginOnPhone වගේ switches. Button එක තමන් ඉන්න තැන ගැන වැඩියෙන් දන්නවා (general).

**උදාහරණය**

_හැම switch එකකින්ම දෙගුණයක්_

```
const buttons = (switches) =>
  2 ** switches;

buttons(3); // 8
buttons(10); // 1024
buttons(20); // 1048576
```

_Words to know:_ Prop, Component

---

### 2. Small parts instead · ඒ වෙනුවට පොඩි parts

**Watch:** The button gets smaller again. There’s only one choice left, with a name for each look (“3 looks, no more”). What’s inside is up to the one who uses it (“put in what you like ✓”). Kai puts in a picture and a word (“a fish and Feed ✓”), and the app’s team only a word (“just Map, quiet look ✓”). All of it fits on one page of the book (“3 looks on one page ✓”).

**බලන්න:** Button එක ආයෙත් පොඩි වෙනවා. දැන් තියෙන්නේ එක තේරීමයි, හැම look එකකටම නමක් තියෙනවා (“looks 3යි, එච්චරයි”). ඇතුළේ තියෙන දේ තීරණය කරන්නේ ඒක පාවිච්චි කරන කෙනා (“ඇතුළට ඕන දෙයක් දාන්න ✓”). Kai පින්තූරයකුයි වචනයකුයි දානවා (“මාළුවයි Feed එකයි ✓”), app එකේ team එක වචනයක් විතරයි (“Map විතරයි, quiet ✓”). ඒ ඔක්කොම පොතේ එක page එකකට ඇති (“looks 3ම එක page එකක ✓”).

#### Beginner

**In simple words**

You take all the levers off again. The star’s just a star! And if Tom wants a face, he takes the face stamp, and presses it on top. If Lena wants a hat, she takes the hat stamp. Small stamps, and a thousand pictures.

**Like in real life**

A sandwich bar. There are three kinds of bread, and you choose what goes in.

**සරලව කිව්වොත්**

ඔයා levers ඔක්කොම ගලවනවා. තරුව ආයෙත් තරුවක් විතරයි! Tom ට මූණක් ඕන නම්, මූණේ stamp එක අරගෙන උඩින් ඔබනවා. Lena ට තොප්පියක් ඕන නම්, තොප්පියේ stamp එක ගන්නවා. පොඩි stamps, පින්තූර දාහක්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Sandwich කඩයක්. පාන් ජාති තුනයි, ඇතුළට දාන දේ තෝරන්නේ ඔයා.

#### Advanced

**How it works**

- **One choice instead of many switches.** look="quiet" can only have one value. Three looks are three buttons, and not eight (worked out). GOV.UK’s button also has a few looks with names: default, secondary and warning. The default one is for the most important button, so there shouldn’t be several of them on a page (GOV.UK).
- **What’s inside comes from outside.** In React, that’s called children. It’s like a hole that the app can fill with anything (React).
- **Bigger parts are offered in pieces,** such as Card, Card.Title and Card.Actions (general). See Compound Components.
- **For special cases, one layer deeper:** a team takes the parts below, and puts them together in its own app (general).
- **Say no, and offer a way.** “That doesn’t go into the button, but here’s how you can build it” (general). See Composition vs Inheritance.

**Example**

_One choice, and anything inside_

```
const button = (look, ...inside) =>
  `${look}: ${inside.join(" ")}`;

button("main", "(fish)", "Feed");
// "main: (fish) Feed"
button("quiet", "Map");
// "quiet: Map"
```

**මෙය වැඩ කරන හැටි**

- **Switches ගොඩක් වෙනුවට එක තේරීමයි:** look="quiet" එකකට තියෙන්න පුළුවන් එක value එකයි. Looks තුනක් කියන්නේ buttons තුනයි, අටක් නෙවෙයි (ගණන් හදලා). GOV.UK එකේ button එකටත් නම් තියෙන looks කීපයක් තියෙනවා: default, secondary, warning. Default එක වැදගත්ම button එකට, ඒ නිසා එක page එකක ඒවා කීපයක් දාන්නේ නැහැ (GOV.UK).
- **ඇතුළේ තියෙන දේ එන්නේ පිටින්:** React වල ඒකට කියන්නේ children කියලා. ඒක හිලක් වගේ, app එකට ඕන දෙයක් ඒකට දාන්න පුළුවන් (React).
- **ලොකු parts දෙන්නේ කෑලි විදිහට:** Card, Card.Title, Card.Actions වගේ (general). Compound Components බලන්න.
- **විශේෂ දේකට එක layer එකක් යටට:** Team එකක් යට තියෙන parts අරගෙන, තමන්ගේ app එකේ එකතු කරගන්නවා (general).
- **බැහැ කියන්න, ඒත් විදිහකුත් පෙන්නන්න:** “ඒක button එකට දාන්නේ නැහැ, ඒත් මෙහෙම හදාගන්න පුළුවන්” (general). Composition vs Inheritance බලන්න.

**උදාහරණය**

_එක තේරීමයි, ඇතුළට ඕන දෙයක්_

```
const button = (look, ...inside) =>
  `${look}: ${inside.join(" ")}`;

button("main", "(fish)", "Feed");
// "main: (fish) Feed"
button("quiet", "Map");
// "quiet: Map"
```

_Words to know:_ Composition, Prop · _Message:_ One button, three looks

---

## Scenario: Two boxes at once · එකපාර පෙට්ටි දෙකක්

One page with two versions of the library: twice as heavy, and nothing matches.

එක page එකක library එකේ versions දෙකක්: බර දෙගුණයි, මුකුත් ගැළපෙන්නේ නැහැ.

### 1. Two versions on one page · එක page එකක versions දෙකක්

**Watch:** There’s a big new version with other corners (“new version: 2.0.0”). Kai takes it for the website (“2.0.0 for the page”). But the zoo map on the page comes from another team, and it still needs the old one (“the map still needs 1.x”). So now, both are on the same page. It’s twice as heavy, and the buttons don’t match (“two boxes, two looks ✗”). The app hasn’t changed anything (“I’m staying on 1.0.0”).

**බලන්න:** වෙනස් මුලු තියෙන ලොකු අලුත් version එකක් එනවා (“අලුත් version: 2.0.0”). Kai website එකට ඒක ගන්නවා (“page එකට 2.0.0”). ඒත් page එකේ තියෙන zoo map එක හදන්නේ වෙන team එකක්, ඒකට තාම ඕන පරණ එක (“map එකට තාම 1.x ඕන”). දැන් එකම page එකේ දෙකම තියෙනවා. ඒක දෙගුණයක් බරයි, buttons ගැළපෙන්නෙත් නැහැ (“පෙට්ටි 2ක්, looks 2ක් ✗”). App එක මුකුත් වෙනස් කරලා නැහැ (“මම 1.0.0 එකේම ඉන්නවා”).

#### Beginner

**In simple words**

Now there’s a new box, with pointed stars. You take that one. But Tom brings his round stars from the old box, and you both stamp the same poster. One star’s pointed, and one’s round. And you had to carry two boxes!

**Like in real life**

Two people lay the table, each with their own plates. There’s hardly any room for the food.

**සරලව කිව්වොත්**

දැන් අලුත් පෙට්ටියක්, උල් තරු එක්ක. ඔයා ගන්නේ ඒක. ඒත් Tom පරණ පෙට්ටියේ රවුම් තරු ගේනවා, දෙන්නම එකම poster එකට stamp කරනවා. එක තරුවක් උල්, එකක් රවුම්. ඒ මදිවට පෙට්ටි දෙකකුත් උස්සන්න වුණා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

දෙන්නෙක් කෑම මේසේ ලෑස්ති කරනවා, දෙන්නම තමන්ගේ පිඟන් තියනවා. දැන් කෑම වලට ඉඩක් නැති තරම්.

#### Advanced

**How it works**

- **How does that happen?** The page wants ^2.0.0, and the map wants ^1.0.0. No version fits both, so npm installed two copies (tried out).
- **It’s heavier:** 90.6 kB from the library instead of 47.1 (tried out).
- **The styles get in each other’s way.** Both versions had a class called zoo-button, and the one that was loaded last won. So the new button got the old round corners (tried out).
- **Two copies of React can be worse.** If the part uses another copy than the react-dom that draws it, hooks don’t work (React), and the button didn’t show up at all (tried out). If each has its own react-dom, it works (React), but the page is heavier.
- **It often happens in micro-frontends,** because each team brings its own parts (general). See Shared Dependencies.

**Example**

_The last one wins_

```
const loaded = [
  { from: "2.0.0", corner: 4 },
  { from: "1.0.0", corner: 18 },
];

// same class name: the last one wins
loaded.at(-1).corner; // 18, the old
```

**මෙය වැඩ කරන හැටි**

- **ඒක වෙන්නේ කොහොමද?** Page එකට ඕන ^2.0.0, map එකට ඕන ^1.0.0. දෙකටම ගැළපෙන version එකක් නැහැ, ඒ නිසා npm copies දෙකක් install කළා (try කරලා බැලුවා).
- **ඒක බරයි:** Library එකෙන් 47.1 kB වෙනුවට 90.6 kB (try කරලා බැලුවා).
- **Styles එකිනෙකට බාධා කරනවා:** Versions දෙකේම zoo-button කියලා class එකක් තිබුණා, දිනුවේ අන්තිමට load වුණ එක. ඒ නිසා අලුත් button එකට පරණ රවුම් මුලු ආවා (try කරලා බැලුවා).
- **React copies දෙකක් ඊටත් නරක වෙන්න පුළුවන්:** Part එක පාවිච්චි කරන copy එක, ඒක අඳින react-dom එකේ එක නෙවෙයි නම්, hooks වැඩ කරන්නේ නැහැ (React). Button එක පෙනුණෙවත් නැහැ (try කරලා බැලුවා). හැම එකකටම තමන්ගේම react-dom එකක් තියෙනවා නම් වැඩ කරනවා (React), ඒත් page එක බරයි.
- **Micro-frontends වල මේක ගොඩක් වෙනවා:** හැම team එකක්ම තමන්ගේ parts ගේන නිසා (general). Shared Dependencies බලන්න.

**උදාහරණය**

_දිනන්නේ අන්තිම එක_

```
const loaded = [
  { from: "2.0.0", corner: 4 },
  { from: "1.0.0", corner: 18 },
];

// same class name: the last one wins
loaded.at(-1).corner; // 18, the old
```

_Words to know:_ Breaking change, Version range · _Message:_ Any version from 1.0.0 on, but not 2.0.0

---

### 2. Back to one box · ආයෙත් එක පෙට්ටියක්

**Watch:** The library’s team makes it easy to move. The old version still works, but it says that it’s going away (“1.x: please move on”). And there’s a guide (“here’s how to change ✓”). The map’s team follows it, and brings a new map (“new map, wants 2.x ✓”). Now one box is enough again (“one box again ✓”). The app has a bit more time (“our turn next week”).

**බලන්න:** Library එකේ team එක මාරු වෙන එක ලේසි කරනවා. පරණ version එක තාම වැඩ, ඒත් ඒක ඉක්මනට අයින් කරනවා කියලා කියනවා (“1.x: අලුත් එකට යන්න”). කරන විදිහත් ලියලා තියෙනවා (“වෙනස් කරන හැටි ✓”). Map එකේ team එක ඒ විදිහට කරලා අලුත් map එකක් දෙනවා (“අලුත් map එකට 2.x ඕන ✓”). දැන් ආයෙත් එක පෙට්ටියක් ඇති (“ආයෙත් එක පෙට්ටියයි ✓”). App එකට තව ටිකක් වෙලා තියෙනවා (“අපි ලබන සතියේ”).

#### Beginner

**In simple words**

You don’t throw the old box away, or Tom would cry. You put a note on it: “Only until the holidays!” And you show Tom how the new stars work. Then he puts his old ones away all by himself.

**Like in real life**

The old bridge stays open until the new one’s finished. Then there’s a sign, and after that, it’s taken down.

**සරලව කිව්වොත්**

ඔයා පරණ පෙට්ටිය විසි කරන්නේ නැහැ, එහෙම කළොත් Tom අඬනවා. ඒකේ note එකක් අලවනවා: “නිවාඩුව වෙනකම් විතරයි!” අලුත් තරු වැඩ කරන හැටිත් Tom ට පෙන්නනවා. එතකොට එයාම පරණ ඒවා අයින් කරනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් පාලම ඉවර වෙනකම් පරණ එක ඇරලා තියෙනවා. ඊට පස්සේ board එකක් ගහනවා, අන්තිමට තමයි ඒක කඩන්නේ.

#### Advanced

**How it works**

- **First warn, then remove.** npm deprecate shows a message to everybody who installs the old version (npm). It still works.
- **Say what to do instead,** in the warning itself, and offer a script that changes the code (a codemod) (general).
- **Tokens can say it, too:** $deprecated marks one that’s going away, with a hint about what to use instead (DTCG).
- **Find the copies:** npm ls zoo-ui shows who brought which version (tried out).
- **Parts for other teams should say it as a peerDependency.** Then npm doesn’t install a second copy, but stops with ERESOLVE (tried out). You see the problem before your visitors do.
- **After the map’s update,** there was one copy, and all the corners were the same (tried out).
- **Make big versions rare.** Collect the changes that break something, and give everybody time (general). See Backward Compatibility.

**Example**

_How many boxes?_

```
const wants = {
  page: "2", map: "1" };
const boxes = () =>
  new Set(Object.values(wants)).size;

boxes(); // 2
wants.map = "2";
boxes(); // 1
```

**මෙය වැඩ කරන හැටි**

- **මුලින් කියන්න, පස්සේ අයින් කරන්න:** npm deprecate පරණ version එක install කරන හැමෝටම message එකක් පෙන්නනවා (npm). ඒක තාම වැඩ.
- **ඒ වෙනුවට කරන්න ඕන දේ කියන්න:** Warning එකේම ඒක ලියන්න, code එක වෙනස් කරන script එකකුත් (codemod) දෙන්න (general).
- **Tokens වලටත් ඒක කියන්න පුළුවන්:** අයින් කරන්න යන එකක් $deprecated වලින් mark කරලා, ඒ වෙනුවට ගන්න ඕන දේ කියනවා (DTCG).
- **Copies හොයාගන්න:** මොන version එක ගෙනාවේ කවුද කියලා npm ls zoo-ui පෙන්නනවා (try කරලා බැලුවා).
- **වෙන teams වලට දෙන parts ඒක peerDependency එකක් විදිහට කියන්න ඕන:** එතකොට npm දෙවෙනි copy එකක් install කරන්නේ නැහැ, ERESOLVE කියලා නවතිනවා (try කරලා බැලුවා). Visitors ලට කලින් ප්‍රශ්නේ ඔයාට පේනවා.
- **Map එක update කළාට පස්සේ:** තිබුණේ එක copy එකයි, මුලු ඔක්කොම එක වගේ (try කරලා බැලුවා).
- **ලොකු versions අඩුවෙන් කරන්න:** මොනවා හරි කැඩෙන වෙනස්කම් එකතු කරලා, හැමෝටම වෙලාව දෙන්න (general). Backward Compatibility බලන්න.

**උදාහරණය**

_පෙට්ටි කීයද?_

```
const wants = {
  page: "2", map: "1" };
const boxes = () =>
  new Set(Object.values(wants)).size;

boxes(); // 2
wants.map = "2";
boxes(); // 1
```

_Words to know:_ Deprecation, Breaking change, Peer dependency · _Message:_ A note on all the old parcels

---

## Parts of the scene

### Mia’s designs (designs)

|                   | English                                                                                                                       | සිංහල                                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Kind              | Design                                                                                                                        | Design                                                                                                        |
| Simple summary    | The picture that shows how the cards for the party should look.                                                               | Party එකේ cards පේන්න ඕන විදිහ පෙන්නන පින්තූරේ.                                                                      |
| Like in real life | Like the picture on the lid of a box of building bricks.                                                                      | හරියට building bricks පෙට්ටියේ උඩ තියෙන පින්තූරෙ වගේ.                                                                |
| What it does      | Shows how things should look                                                                                                  | පේන්න ඕන විදිහ පෙන්නනවා                                                                                           |
| Talks to          | Design tokens                                                                                                                 | Design tokens                                                                                                 |
| Technical summary | The agreed look, before anybody writes code. It uses the same names as the tokens.                                            | Code ලියන්න කලින්, හැමෝම එකඟ වුණ පෙනුම. Tokens වල නම්ම පාවිච්චි කරනවා.                                                  |
| How it works      | The design tool knows the tokens by the same names as the code. So if Mia says “brand”, everybody knows which colour that is. | Design tool එක tokens දන්නේ code එකේ තියෙන නම් වලින්මයි. ඒ නිසා Mia “brand” කිව්වම, ඒ මොන colour එකද කියලා හැමෝම දන්නවා. |
| Responsibilities  | Decide how things look                                                                                                        | පෙනුම තීරණය කරනවා                                                                                               |
| Inputs            | Ideas                                                                                                                         | අදහස්                                                                                                          |
| Outputs           | Colours, sizes and shapes                                                                                                     | Colours, sizes, shapes                                                                                        |
| Examples          | orange, please!                                                                                                               | orange කරමු!                                                                                                   |
| Advantages        | Quick to change                                                                                                               | ඉක්මනට වෙනස් කරන්න පුළුවන්                                                                                          |
| Limitations       | A picture isn’t a finished button                                                                                             | පින්තූරයක් කියන්නේ හදලා ඉවර button එකක් නෙවෙයි                                                                        |
| Technologies      | Figma, Penpot                                                                                                                 |                                                                                                               |

### Design tokens (tokens)

|                   | English                                                                                                       | සිංහල                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Kind              | Named design decisions                                                                                        | Named design decisions                                                                                  |
| Simple summary    | Pots of ink with names on them. “brand” is the party colour.                                                  | නම් ගහපු තීන්ත බෝතල්. “brand” කියන්නේ party පාට.                                                               |
| Like in real life | Like the paint pots at nursery: you say “the red one”, not a number.                                          | හරියට නර්සරියේ paint බෝතල් වගේ: “රතු එක” කියනවා මිසක් number එකක් කියන්නේ නැහැ.                                    |
| What it does      | Gives every colour a name                                                                                     | හැම colour එකකටම නමක් දෙනවා                                                                              |
| Talks to          | Mia’s designs; Component library                                                                              | Mia’s designs; Component library                                                                        |
| Technical summary | Design decisions with a name, kept in one place: colours, spacing, font sizes and corners.                    | නමක් තියෙන design තීරණ, එකම තැනක: colours, spacing, font sizes, corners.                                   |
| How it works      | A part doesn’t ask for #ff8f45. It asks for color.brand, so one change reaches every part that uses the name. | Part එකක් #ff8f45 ඉල්ලන්නේ නැහැ. ඒක ඉල්ලන්නේ color.brand. ඒ නිසා එක වෙනසක් ඒ නම පාවිච්චි කරන හැම part එකකටම යනවා. |
| Responsibilities  | Hold the values                                                                                               | Values තියාගන්නවා                                                                                         |
| Inputs            | Decisions from the designs                                                                                    | Designs වලින් එන තීරණ                                                                                      |
| Outputs           | Names and values for the library                                                                              | Library එකට නම් සහ values                                                                                |
| Examples          | brand is orange now                                                                                           | දැන් brand කියන්නේ orange                                                                                  |
| Advantages        | One place to change                                                                                           | වෙනස් කරන්න එක තැනයි                                                                                       |
| Limitations       | Too many names are hard to remember                                                                           | නම් වැඩි වුණොත් මතක තියාගන්න අමාරුයි                                                                            |
| Technologies      | JSON, CSS variables, Style Dictionary                                                                         |                                                                                                         |

### Component library (library)

|                   | English                                                                                                                                                                                                    | සිංහල                                                                                                                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Library                                                                                                                                                                                                    | Library                                                                                                                                                                                    |
| Simple summary    | The box of stamps. A button, a label, and a card made of both.                                                                                                                                             | Stamps පෙට්ටිය. Button එකක්, label එකක්, ඒ දෙකෙන් හදපු card එකක්.                                                                                                                                 |
| Like in real life | Like a box of stamps: everybody’s star looks the same.                                                                                                                                                     | හරියට stamps පෙට්ටියක් වගේ: හැමෝගෙම තරුව එක වගේ.                                                                                                                                                |
| What it does      | Holds the parts for everybody                                                                                                                                                                              | හැමෝටම parts තියාගෙන ඉන්නවා                                                                                                                                                                  |
| Talks to          | Design tokens; Sample book; Package registry                                                                                                                                                               | Design tokens; Sample book; Package registry                                                                                                                                               |
| Technical summary | Tested interface parts that take their colours from the tokens.                                                                                                                                            | Tokens වලින් colours ගන්න, test කරපු interface parts.                                                                                                                                          |
| How it works      | Small parts are put together to make bigger ones: the card uses the label and the button. If the button changes, the card changes, too. No part knows anything about penguins, so they all fit everywhere. | පොඩි parts එකතු කරලා ලොකු ඒවා හදනවා: card එක label එකයි button එකයි පාවිච්චි කරනවා. Button එක වෙනස් වුණොත් card එකත් වෙනස් වෙනවා. කිසිම part එකක් penguins ලා ගැන දන්නේ නැහැ, ඒ නිසා ඒවා හැම තැනටම ගැළපෙනවා. |
| Responsibilities  | Offer parts that work well                                                                                                                                                                                 | හොඳට වැඩ කරන parts දෙනවා                                                                                                                                                                   |
| Inputs            | Token names                                                                                                                                                                                                | Token නම්                                                                                                                                                                                   |
| Outputs           | Parts for the apps                                                                                                                                                                                         | Apps වලට parts                                                                                                                                                                             |
| Examples          | every part has it                                                                                                                                                                                          | හැම part එකකම තියෙනවා                                                                                                                                                                       |
| Advantages        | Built once, used often                                                                                                                                                                                     | එක පාරක් හදලා ගොඩක් පාවිච්චි කරනවා                                                                                                                                                              |
| Limitations       | Somebody has to look after it                                                                                                                                                                              | කවුරුහරි බලාගන්න ඕන                                                                                                                                                                            |
| Technologies      | React, Web Components, TypeScript                                                                                                                                                                          |                                                                                                                                                                                            |

### Sample book (samples)

|                   | English                                                                                 | සිංහල                                                                          |
| ----------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Kind              | Documentation                                                                           | Documentation                                                                 |
| Simple summary    | A little book where every stamp has been pressed once, with a note about what it’s for. | හැම stamp එකක්ම එක පාරක් ඔබපු පොඩි පොතක්. මොකටද කියලා note එකකුත් තියෙනවා.             |
| Like in real life | Like the sticker album that shows which stickers there are.                             | හරියට තියෙන stickers ඔක්කොම පෙන්නන sticker album එක වගේ.                          |
| What it does      | Shows what’s in the box                                                                 | පෙට්ටියේ තියෙන දේ පෙන්නනවා                                                        |
| Talks to          | Component library                                                                       | Component library                                                             |
| Technical summary | The real parts with all their looks, and when to use them, and when not to.             | ඇත්ත parts, ඒවායේ looks ඔක්කොම එක්ක. පාවිච්චි කරන්නේ කවදද, කරන්න එපා කවදද කියලත් කියනවා. |
| How it works      | It’s made from the same parts as the apps, so it can’t show an old button.              | මේක හදන්නේ apps වල තියෙන parts වලින්මයි. ඒ නිසා පරණ button එකක් පෙන්නන්න බැහැ.         |
| Responsibilities  | Show and explain                                                                        | පෙන්නලා තේරුම් කරනවා                                                             |
| Inputs            | Parts from the library                                                                  | Library එකේ parts                                                             |
| Outputs           | Examples                                                                                | උදාහරණ                                                                        |
| Examples          | a page for each part                                                                    | part එකකට page එකක්                                                            |
| Advantages        | Easy to find things                                                                     | දේවල් හොයාගන්න ලේසියි                                                             |
| Limitations       | Has to be kept up to date                                                               | අලුත් කර කර තියාගන්න ඕන                                                           |
| Technologies      | Storybook, A website of your own                                                        |                                                                               |

### Package registry (registry)

|                   | English                                                                                                              | සිංහල                                                                                                         |
| ----------------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Kind              | Registry                                                                                                             | Registry                                                                                                     |
| Simple summary    | The shelf with the parcels. Each parcel has a number.                                                                | Parcels තියෙන රාක්කය. හැම parcel එකකම number එකක් තියෙනවා.                                                       |
| Like in real life | Like the shelf at the post office, where you collect your parcel.                                                    | හරියට post office එකේ parcel එක ගන්න යන රාක්කය වගේ.                                                             |
| What it does      | Keeps every version                                                                                                  | හැම version එකක්ම තියාගන්නවා                                                                                    |
| Talks to          | Component library; Zoo website; Zoo app                                                                              | Component library; Zoo website; Zoo app                                                                      |
| Technical summary | Keeps the published versions of the library.                                                                         | Library එකේ publish කරපු versions තියාගන්නවා.                                                                   |
| How it works      | A version never changes once it’s there. Each app says which versions would be fine, and collects one that suits it. | Version එකක් දැම්මට පස්සේ වෙනස් වෙන්නේ නැහැ. හැම app එකක්ම කියනවා හරි versions මොනවද කියලා, ඊට පස්සේ ගැළපෙන එකක් ගන්නවා. |
| Responsibilities  | Keep versions                                                                                                        | Versions තියාගන්නවා                                                                                            |
| Inputs            | A new version of the library                                                                                         | Library එකේ අලුත් version එකක්                                                                                  |
| Outputs           | Versions for the apps                                                                                                | Apps වලට versions                                                                                            |
| Examples          | version 1.1.0                                                                                                        | version 1.1.0                                                                                                |
| Advantages        | Every app updates when it’s ready                                                                                    | හැම app එකක්ම ලෑස්ති වුණාම update වෙනවා                                                                          |
| Limitations       | Old versions stay in use for a long time                                                                             | පරණ versions ගොඩක් කල් පාවිච්චි වෙනවා                                                                             |
| Technologies      | npm, GitHub Packages, Verdaccio                                                                                      |                                                                                                              |

### Zoo website (website)

|                   | English                                                                                                                               | සිංහල                                                                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Website                                                                                                                               | Website                                                                                                                              |
| Simple summary    | Your picture, made with the stamps from the box.                                                                                      | පෙට්ටියේ stamps වලින් හදපු ඔයාගේ පින්තූරේ.                                                                                                   |
| Like in real life | Like a birthday card you made yourself, with stamps that everybody has.                                                               | හරියට හැමෝටම තියෙන stamps වලින් ඔයාම හදපු birthday card එකක් වගේ.                                                                          |
| What it does      | Shows the animals                                                                                                                     | සත්තු පෙන්නනවා                                                                                                                          |
| Talks to          | Package registry                                                                                                                      | Package registry                                                                                                                     |
| Technical summary | Kai’s website. It uses one version of the library.                                                                                    | Kai හදන website එක. Library එකේ එක version එකක් පාවිච්චි කරනවා.                                                                          |
| How it works      | It’s built with one version of the library, and adds what only the zoo needs. Through the lens, you can see which parts it’s made of. | මේක හදන්නේ library එකේ එක version එකකින්. Zoo එකට විතරක් ඕන දේවලුත් මෙතන එකතු කරනවා. Lens එකෙන් බැලුවම, හදලා තියෙන්නේ මොන parts වලින්ද කියලා පේනවා. |
| Responsibilities  | Use the parts                                                                                                                         | Parts පාවිච්චි කරනවා                                                                                                                    |
| Inputs            | Parts from the parcel                                                                                                                 | Parcel එකේ parts                                                                                                                     |
| Outputs           | Pages for the visitors                                                                                                                | Visitors ලට pages                                                                                                                    |
| Examples          | updated ✓                                                                                                                             | update කළා ✓                                                                                                                         |
| Advantages        | No need to build a button                                                                                                             | Button එකක් හදන්න ඕන නැහැ                                                                                                              |
| Limitations       | Has to update to get what’s new                                                                                                       | අලුත් දේ ගන්න update වෙන්න ඕන                                                                                                            |
| Technologies      | React, Next.js, Vite                                                                                                                  |                                                                                                                                      |

### Zoo app (app)

|                   | English                                                                                                                                                    | සිංහල                                                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | App                                                                                                                                                        | App                                                                                                                                                   |
| Simple summary    | Your friend’s picture, made with the same stamps.                                                                                                          | ඒ stamps වලින්ම හදපු යාළුවගේ පින්තූරේ.                                                                                                                       |
| Like in real life | Like a friend with the same box of building bricks, who builds in their own time.                                                                          | හරියට ඔයාට තියෙන building bricks ම තියෙන, ඒත් තමන්ට ඕන වෙලාවට හදන යාළුවෙක් වගේ.                                                                              |
| What it does      | Shows the animals on a phone                                                                                                                               | Phone එකේ සත්තු පෙන්නනවා                                                                                                                                 |
| Talks to          | Package registry                                                                                                                                           | Package registry                                                                                                                                      |
| Technical summary | A second app with the same library, and its own pace.                                                                                                      | ඒ library එකම පාවිච්චි කරන දෙවෙනි app එක, තමන්ගේ වේගෙන්.                                                                                                    |
| How it works      | It can stay on an older version until its team has time to update. It’s a web app, so it can use the same parts. A native app could only share the tokens. | Team එකට update කරන්න වෙලාව එනකම් පරණ version එකක ඉන්න පුළුවන්. මේක web app එකක් නිසා ඒ parts ම පාවිච්චි කරන්න පුළුවන්. Native app එකකට share කරන්න පුළුවන් tokens විතරයි. |
| Responsibilities  | Use the parts                                                                                                                                              | Parts පාවිච්චි කරනවා                                                                                                                                     |
| Inputs            | Parts from the parcel                                                                                                                                      | Parcel එකේ parts                                                                                                                                      |
| Outputs           | Screens for the visitors                                                                                                                                   | Visitors ලට screens                                                                                                                                   |
| Examples          | still on 1.0.0                                                                                                                                             | තාම 1.0.0                                                                                                                                             |
| Advantages        | Looks like the website, with no extra work                                                                                                                 | අමුතු වැඩක් නැතුව website එක වගේ පේනවා                                                                                                                    |
| Limitations       | May look different until it updates                                                                                                                        | Update වෙනකම් වෙනස් විදිහට පේන්න පුළුවන්                                                                                                                      |
| Technologies      | React, A web app that can be installed                                                                                                                     |                                                                                                                                                       |

## Words to know

| Term                | English                                                                                           | සිංහල                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Design system       | Decisions, parts and explanations that several teams share, and the people who look after them.   | Teams කීපයක් share කරන තීරණ, parts, විස්තර, ඒවා බලාගන්න මිනිස්සුත් එක්ක.                  |
| Component           | A part of an interface that can be used again and again, such as a button.                        | ආයෙ ආයෙත් පාවිච්චි කරන්න පුළුවන් interface කෑල්ලක්. උදාහරණයක් විදිහට button එකක්.           |
| Component library   | The parts of a design system as code, ready for the apps.                                         | Design system එකක parts, apps වලට ගන්න ලෑස්ති code විදිහට.                         |
| Interface inventory | A collection of everything there is, such as all the buttons of all the apps, next to each other. | තියෙන හැමදේම එක ළඟ එක තියපු එකතුවක්. Apps ඔක්කොගෙම buttons වගේ.                     |
| Design token        | A design decision with a name, such as “color.brand” for the zoo’s colour.                        | නමක් තියෙන design තීරණයක්. Zoo එකේ colour එකට “color.brand” වගේ.                  |
| CSS variable        | A value with a name in CSS. If it changes, everything that uses the name changes, too.            | CSS වල නමක් තියෙන value එකක්. ඒක වෙනස් වුණොත්, ඒ නම පාවිච්චි කරන හැමදේම වෙනස් වෙනවා.    |
| Contrast            | How much brighter one colour is than the other. Text needs enough of it, or nobody can read it.   | එක colour එකක් අනිත් එකට වඩා කොච්චර එළියද කියන එක. ඒක මදි වුණොත් අකුරු කියවන්න බැහැ.       |
| Composition         | Making something big by putting small parts together.                                             | පොඩි parts එකතු කරලා ලොකු දෙයක් හදන එක.                                           |
| Prop                | A setting that a component gets from outside, such as its look.                                   | Component එකකට පිටින් ලැබෙන setting එකක්. ඒකේ look එක වගේ.                        |
| Sample page         | A page that shows one part, live, and says when to use it.                                        | එක part එකක් ඇත්තටම පෙන්නලා, පාවිච්චි කරන්නේ කවදද කියන page එකක්.                      |
| Contribution        | Something that an app’s team gives to the design system, for everybody.                           | App එකක team එකක් හැමෝටම කියලා design system එකට දෙන දෙයක්.                      |
| Package             | Code that’s packed up with a name and a version, so others can use it.                            | අනිත් අයට පාවිච්චි කරන්න, නමකුයි version එකකුයි එක්ක pack කරපු code.                      |
| Package registry    | A place that keeps all the published versions of packages.                                        | Publish කරපු package versions ඔක්කොම තියාගන්න තැනක්.                               |
| Version range       | Says which versions are fine, such as ^1.0.0: from 1.0.0 on, but not 2.0.0.                       | හරි versions මොනවද කියලා කියනවා. ^1.0.0 කියන්නේ 1.0.0 ඉඳන්, ඒත් 2.0.0 නෙවෙයි.         |
| Lock file           | Writes down exactly which versions were installed, so that everybody gets the same ones.          | Install වුණේ හරියටම මොන versions ද කියලා ලියාගන්නවා. එතකොට හැමෝටම එකම ඒවා ලැබෙනවා. |
| Peer dependency     | Something a package needs, but doesn’t bring along, because the app has it already.               | Package එකකට ඕන, ඒත් ඒකම ගේන්නේ නැති දෙයක්. App එකේ ඒක දැනටමත් තියෙන නිසා.           |
| Breaking change     | A change that makes old code stop working. It needs a new big version.                            | පරණ code වැඩ නොකරන විදිහේ වෙනසක්. ඒකට අලුත් ලොකු version එකක් ඕන.                    |
| Deprecation         | A note that something still works, but is going away.                                             | මොකක් හරි තාම වැඩ, ඒත් ඉක්මනට අයින් කරනවා කියන note එකක්.                             |

## Message captions

| Message    | English                                  | සිංහල                                     |
| ---------- | ---------------------------------------- | ---------------------------------------- |
| drawing    | Mia’s drawing of the button              | Mia ඇඳපු button එක                        |
| names      | Colours with names                       | නම් තියෙන colours                          |
| new-colour | The zoo’s new colour                     | Zoo එකේ අලුත් colour එක                    |
| new-1-0    | The first parcel for the shelf           | රාක්කයට පළවෙනි parcel එක                   |
| new-1-1    | A new parcel, in orange                  | අලුත් parcel එකක්, orange පාටින්              |
| new-1-2    | A new parcel, with a clock               | Clock එකක් තියෙන අලුත් parcel එකක්            |
| new-2-0    | The next big version                     | ඊළඟ ලොකු version එක                       |
| deprecate  | A note on all the old parcels            | පරණ parcels ඔක්කොගෙම note එකක්             |
| ask-1      | Any version from 1.0.0 on, but not 2.0.0 | 1.0.0 ඉඳන් ඕන version එකක්, ඒත් 2.0.0 නෙවෙයි |
| ask-2      | Any version from 2.0.0 on, but not 3.0.0 | 2.0.0 ඉඳන් ඕන version එකක්, ඒත් 3.0.0 නෙවෙයි |
| newer      | Is there anything newer that fits?       | ගැළපෙන අලුත් එකක් තියෙනවද?                   |
| parcel-1-0 | The parcel with version 1.0.0            | Version 1.0.0 තියෙන parcel එක             |
| parcel-1-1 | The parcel with version 1.1.0            | Version 1.1.0 තියෙන parcel එක             |
| parcel-1-2 | The parcel with version 1.2.0            | Version 1.2.0 තියෙන parcel එක             |
| parcel-2-0 | The parcel with version 2.0.0            | Version 2.0.0 තියෙන parcel එක             |
| look-up    | Kai looks something up                   | Kai පොතෙන් හොයනවා                         |
| label-code | The code to copy                         | Copy කරන්න code එක                        |
| live-label | The real label, not a photo              | ඇත්ත label එක, photo එකක් නෙවෙයි            |
| live-clock | The real clock, not a photo              | ඇත්ත clock එක, photo එකක් නෙවෙයි            |
| live-looks | One button, three looks                  | එක button එකයි, looks තුනයි                 |
| clock-code | Kai’s clock, with a colour by its name   | Kai හදපු clock එක, colour එක නමින්          |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge             | English                  | සිංහල                   |
| ----------------- | ------------------------ | ---------------------- |
| one-button        | one blue button          | නිල් button එකක්          |
| square-green      | square and green         | හතරැස්, කොළ පාට         |
| purple            | purple, for us           | අපිට දම් පාට             |
| not-mine          | that’s not my button!    | ඒ මගේ එක නෙවෙයි!        |
| 4-repairs         | 4 buttons, 4 repairs     | හතරම හදන්න ඕන           |
| one-for-all       | one button for all       | හැමෝටම එක button එකයි   |
| version-1         | version 1.0.0            | version 1.0.0          |
| take-it           | I’ll take it!            | මම ගන්නවා!              |
| me-too            | me, too!                 | මමත්!                   |
| my-button         | that’s my button ✓       | මේ තමයි මගේ එක ✓        |
| 1-repair          | 4 buttons, 1 repair ✓    | හදන්නේ එකයි, හරි 4ම ✓     |
| in-3-places       | #2563eb in 3 places      | #2563eb තැන් 3ක         |
| call-it-brand     | I’ll call it brand       | මේකේ නම brand          |
| on-brand          | text on it: on-brand     | අකුරු: on-brand          |
| asks-brand        | button asks for brand ✓  | button එකට ඕන brand ✓  |
| same-names        | same names here ✓        | මෙහෙත් ඒ නම්ම ✓          |
| just-a-page       | looks like one page      | එක page එකක් වගේ        |
| one-card          | one card                 | card එකක්               |
| a-label-in-it     | with a label             | label එකක් එක්ක          |
| two-buttons-in-it | and two buttons          | buttons දෙකකුත්          |
| all-from-here     | they all live here       | ඔක්කොම මෙතන             |
| label-yet         | is there a label yet?    | label එකක් තියෙනවද?      |
| page-2            | page 2: the label        | page 2: label          |
| use-it-for        | use it for what’s new    | අලුත් දේට                |
| same-parts        | same parts as the apps ✓ | apps වල තියෙන ඒවාම ✓    |
| found-it          | found it ✓               | හම්බ වුණා ✓              |
| packed-up         | packed up: 1.0.0         | pack කළා: 1.0.0        |
| never-changes     | 1.0.0 never changes      | 1.0.0 වෙනස් වෙන්නේ නැහැ  |
| please-1          | ^1.0.0, please           | ^1.0.0 දෙන්න            |
| noted-down        | noted down: 1.0.0 ✓      | ලියාගත්තා: 1.0.0 ✓       |
| only-two          | only button and label ✓  | button, label විතරයි ✓   |
| orange-please     | orange, please!          | orange කරමු!            |
| brand-is-orange   | brand is orange now      | දැන් brand = orange     |
| every-part-has-it | every part has it ✓      | හැම part එකකම ✓        |
| new-1-1           | new version: 1.1.0       | අලුත් version: 1.1.0     |
| updated           | updated ✓                | update කළා ✓           |
| still-old         | still on 1.0.0           | තාම 1.0.0              |
| updated-too       | updated, too ✓           | මේකත් update කළා ✓      |
| no-clock          | no clock in the box!     | clock එකක් නැහැ!        |
| our-tokens        | made with our tokens ✓   | අපේ tokens වලින් ✓       |
| need-one-too      | we need one, too!        | අපිටත් එකක් ඕන!           |
| checked           | checked, and in ✓        | බලලා ඇතුළට දැම්මා ✓      |
| page-4            | page 4: the clock        | page 4: clock          |
| new-1-2           | new version: 1.2.0       | අලුත් version: 1.2.0     |
| got-clock         | got the clock ✓          | clock එක ලැබුණා ✓       |
| with-a-fish       | with a fish, please      | මාළුවෙක් එක්ක එකක්         |
| without-text      | and one without text     | අකුරු නැති එකකුත්           |
| 20-switches       | 20 switches now          | දැන් switches 20ක්       |
| which-work        | which ones work?         | වැඩ කරන්නේ කොයි ඒවද?     |
| a-million         | 1,048,576 buttons ✗      | buttons 1,048,576ක් ✗   |
| 3-looks           | 3 looks, no more         | looks 3යි, එච්චරයි        |
| put-in            | put in what you like ✓   | ඇතුළට ඕන දෙයක් දාන්න ✓    |
| fish-and-feed     | a fish and Feed ✓        | මාළුවයි Feed එකයි ✓       |
| just-map          | just Map, quiet look ✓   | Map විතරයි, quiet ✓      |
| one-page          | 3 looks on one page ✓    | looks 3ම එක page එකක ✓ |
| new-2-0           | new version: 2.0.0       | අලුත් version: 2.0.0     |
| 2-for-page        | 2.0.0 for the page       | page එකට 2.0.0         |
| map-needs-1       | the map still needs 1.x  | map එකට තාම 1.x ඕන     |
| two-looks         | two boxes, two looks ✗   | පෙට්ටි 2ක්, looks 2ක් ✗    |
| staying           | I’m staying on 1.0.0     | මම 1.0.0 එකේම ඉන්නවා    |
| please-move       | 1.x: please move on      | 1.x: අලුත් එකට යන්න       |
| how-to            | here’s how to change ✓   | වෙනස් කරන හැටි ✓         |
| new-map           | new map, wants 2.x ✓     | අලුත් map එකට 2.x ඕන ✓   |
| one-box-again     | one box again ✓          | ආයෙත් එක පෙට්ටියයි ✓       |
| next-week         | our turn next week       | අපි ලබන සතියේ            |
