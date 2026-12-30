# Design Tokens module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/design-tokens/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [design-tokens.md](design-tokens.md).

---

## Main path

## Names that point · වෙන තැනක් පෙන්නන නම්

### 1. Two blues that look the same · එක වගේ පේන නිල් දෙකක්

**Watch:** On the penguins’ page, the button is blue, and the water is, too (“both are #2563eb”). Mia would like the header and the button in orange (“orange buttons, please!”). So Kai lets the editor swap the number everywhere (“replace all!”). The button’s orange now. But so is the water (“orange water?!”). The number never said what it was for (“which blue was which?”).

**බලන්න:** Penguins ලාගේ page එකේ button එක නිල්, වතුරත් නිල් (“දෙකම #2563eb”). Mia ට header එකයි button එකයි orange වෙන්න ඕන (“orange buttons ඕන!”). ඉතින් Kai editor එකට කියනවා number එක හැම තැනම මාරු කරන්න කියලා (“ඔක්කොම මාරු කරන්න!”). දැන් button එක orange. ඒත් වතුරත් orange (“orange වතුර?!”). ඒ number එක මොකටද තිබුණේ කියලා කොහෙවත් ලියලා තිබුණේ නැහැ (“කොයි නිල් එක මොකටද?”).

#### Beginner

**In simple words**

You’ve painted a ball and a pond, both with the same blue ink. Then you say to your friend: “Please make the blue orange!” And your friend does. Now the ball’s orange, hooray! But the pond is, too. How should your friend know that you only meant the ball?

**Like in real life**

Two keys look just the same. You only know which one’s for the bike when there’s a tag on it.

**සරලව කිව්වොත්**

ඔයා බෝලයකුයි පොකුණකුයි එකම නිල් තීන්තෙන් පාට කරලා තියෙනවා. ඊට පස්සේ යාළුවාට කියනවා: “නිල් පාට orange කරන්නකෝ!” යාළුවා ඒක කරනවා. දැන් බෝලේ orange, හරි ෂෝක්! ඒත් පොකුණත් orange. ඔයා කිව්වේ බෝලේ ගැන විතරයි කියලා යාළුවා දැනගන්නේ කොහොමද?

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එක වගේ පේන යතුරු දෙකක් තියෙනවා. Bicycle එකේ එක කොයි එකද කියලා දන්නේ ඒකේ tag එකක් ගහලා තිබුණොත් විතරයි.

#### Advanced

**How it works**

- **Same value, different meaning.** The button and the water just happen to have the same blue. A number can’t tell you why it’s there (general).
- **“Replace all” took too much.** The header and the button turned orange, and so did the water (tried out).
- **And it took too little.** The same blue was also there as #2563EB and as rgb(37 99 235). A search for the exact text missed both (tried out). One colour can be written in many ways (Style Dictionary).
- **A design token gives the value a name.** A name and a value are the least it needs (DTCG). Design System Architecture shows how a colour gets its first name. This lesson is about what comes after that.
- **When is it worth it?** For one page and one person, maybe never. It starts to pay when the same decision shows up in many places, or on a second platform (general).

**Example**

_“Replace all” hits both_

```
const n = "#2563eb";
const page = { button: n, water: n };
const hit = Object.keys(page)
  .filter((p) => page[p] === n);

hit; // ["button","water"]
```

**මෙය වැඩ කරන හැටි**

- **Value එක එකයි, තේරුම දෙකයි:** Button එකටයි වතුරටයි එකම නිල් එක තියෙන්නේ අහම්බෙන්. ඒක එතන තියෙන්නේ ඇයි කියලා number එකකින් කියන්න බැහැ (general).
- **“Replace all” එකෙන් වැඩියි:** Header එකයි button එකයි orange වුණා, වතුරත් orange වුණා (try කරලා බැලුවා).
- **ඒකෙන් අඩුයි වගේම:** ඒ නිල් එකම #2563EB විදිහටයි rgb(37 99 235) විදිහටයි තිබුණා. හරියටම ඒ අකුරු හොයපු search එකට ඒ දෙකම මඟ ඇරුණා (try කරලා බැලුවා). එක පාටක් විදිහ ගොඩකට ලියන්න පුළුවන් (Style Dictionary).
- **Design token එකකින් value එකට නමක් ලැබෙනවා:** අඩුම තරමේ නමකුයි value එකකුයි තියෙන්න ඕන (DTCG). පාටකට මුලින්ම නමක් ලැබෙන හැටි Design System Architecture එකේ තියෙනවා. මේ පාඩම ඊට පස්සේ වෙන දේ ගැන.
- **ඒක වටින්නේ කවදද?** එක page එකයි එක කෙනයි නම්, සමහරවිට කවදාවත් නැහැ. එකම තීරණය තැන් ගොඩක තියෙනකොට, නැත්නම් දෙවෙනි platform එකක් එනකොට ඒකෙන් වාසියක් එන්න පටන් ගන්නවා (general).

**උදාහරණය**

_“Replace all” දෙකටම වදිනවා_

```
const n = "#2563eb";
const page = { button: n, water: n };
const hit = Object.keys(page)
  .filter((p) => page[p] === n);

hit; // ["button","water"]
```

_Words to know:_ Design token, Hex colour · _Message:_ What Mia would like

---

### 2. Follow the trail · පාර දිගේ යමු

**Watch:** The same page, seen through the lens. There isn’t a single number left in it (“names, no numbers!”). The button asks for brand, and the list knows where that is (“brand? take blue-600”). The real value is in the pot (“#2563eb, here you are”). The water has a name of its own, and only happens to use the same pot (“water: also blue-600”). Now Mia wants orange again. This time, Kai turns one arrow (“brand → orange-400”), and the penguin still swims in blue (“the water stays blue ✓”).

**බලන්න:** ඒ page එකමයි, මේ පාර lens එකෙන්. ඒකේ එක number එකක්වත් ඉතුරු වෙලා නැහැ (“නම් විතරයි, අංක නැහැ!”). Button එක brand ඉල්ලනවා, ඒක තියෙන්නේ කොහෙද කියලා list එක දන්නවා (“brand? blue-600 ගන්න”). ඇත්ත value එක තියෙන්නේ බෝතලේ (“මෙන්න, #2563eb”). වතුරට තමන්ගේම නමක් තියෙනවා, ඒත් පාවිච්චි කරන්නේ ඒ බෝතලේමයි (“water: ඒකත් blue-600”). දැන් Mia ට ආයෙත් orange ඕන. මේ පාර Kai එක ඊතලයක් හරවනවා (“brand → orange-400”), penguin තාමත් පීනන්නේ නිල් වතුරේ (“වතුර තාම නිල් ✓”).

#### Beginner

**In simple words**

The ink pots are on the shelf, and each one has a number. On the wall, there’s a list: “Ball: pot 7. Pond: pot 7.” You’d like an orange ball? Then you cross out one line, and write: “Ball: pot 9”. The pond still says pot 7. And nobody had to touch the pots!

**Like in real life**

In the phone, it says “Grandma”. If she gets a new number, you change it once. And you still press “Grandma”.

**සරලව කිව්වොත්**

තීන්ත බෝතල් රාක්කේ තියෙනවා, හැම එකකම අංකයක් තියෙනවා. බිත්තියේ list එකක් තියෙනවා: “බෝලේ: බෝතල් අංක 7. පොකුණ: බෝතල් අංක 7.” ඔයාට orange බෝලයක් ඕනද? එහෙනම් එක පේළියක් කපලා ලියන්න: “බෝලේ: බෝතල් අංක 9”. පොකුණේ තාම 7. බෝතල් අල්ලන්නවත් ඕන වුණේ නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Phone එකේ “ආච්චි” කියලා තියෙනවා. ආච්චිට අලුත් number එකක් ආවොත්, ඔයා ඒක එක පාරක් වෙනස් කරනවා. ඔබන්නේ තාමත් “ආච්චි” කියන එක.

#### Advanced

**How it works**

- **Two layers:** raw values such as blue-600, and names with a purpose such as brand. They’re often called primitive and semantic tokens (general). In GitHub’s design system, they’re “base” and “functional” (Primer).
- **A token that points to another one is an alias.** In the file, it’s written in curly brackets, with the whole path: {color.blue-600} (DTCG). Style Dictionary does it the same way (Style Dictionary).
- **A trail can have many stops.** A tool has to follow it until it finds a real value (DTCG). On this website, --color-primary leads to --primary, then to --key, and only then to a colour (this app).
- **The layer decides how far a change goes.** With another colour in blue-600, the water changed as well. With another arrow at brand, the header and all 100 buttons changed, and the water didn’t (tried out).
- **Pages and parts use the second layer,** and not the pots. Otherwise, the reason is lost again (general). A linter can watch over that (general).
- **Don’t put another colour into an old pot.** blue-600 that’s orange would be a lie. Add a new raw value, and turn the arrow (general).

**Example**

_From the name to the value_

```
const tokens = {
  "blue-600": "#2563eb",
  brand: "{blue-600}",
};
const find = (name) => {
  const v = tokens[name];
  return v[0] === "{"
    ? find(v.slice(1, -1)) : v;
};

find("brand"); // "#2563eb"
```

**මෙය වැඩ කරන හැටි**

- **Layers දෙකක්:** blue-600 වගේ මුල් values, brand වගේ වැඩේ කියන නම්. ගොඩක් වෙලාවට ඒවට කියන්නේ primitive tokens, semantic tokens කියලා (general). GitHub එකේ design system එකේ ඒවා “base” සහ “functional” (Primer).
- **තව token එකක් පෙන්නන token එකකට කියන්නේ alias කියලා:** File එකේ ඒක ලියන්නේ { } ඇතුළේ, සම්පූර්ණ path එකත් එක්ක: {color.blue-600} (DTCG). Style Dictionary එකෙත් ඒ විදිහමයි (Style Dictionary).
- **පාරේ නවතින තැන් ගොඩක් තියෙන්න පුළුවන්:** ඇත්ත value එකක් හම්බ වෙනකම් tool එකක් ඒ පාර දිගේ යන්න ඕන (DTCG). මේ website එකේ --color-primary එකෙන් --primary එකට, එතනින් --key එකට, පාටක් හම්බ වෙන්නේ ඊට පස්සේ (මේ app එක).
- **වෙනසක් කොච්චර දුර යනවද කියලා තීරණය කරන්නේ layer එක:** blue-600 එකට වෙන පාටක් දැම්මම වතුරත් වෙනස් වුණා. brand එකේ ඊතලේ හැරෙව්වම header එකයි buttons 100ම වෙනස් වුණා, වතුර වෙනස් වුණේ නැහැ (try කරලා බැලුවා).
- **Pages, parts පාවිච්චි කරන්නේ දෙවෙනි layer එක:** බෝතල් වලින් කෙළින්ම ගත්තොත්, හේතුව ආයෙත් නැති වෙනවා (general). Linter එකකට ඒක බලාගන්න පුළුවන් (general).
- **පරණ බෝතලේකට වෙන පාටක් දාන්න එපා:** Orange පාට blue-600 එකක් කියන්නේ බොරුවක්. අලුත් මුල් value එකක් එකතු කරලා, ඊතලේ හරවන්න (general).

**උදාහරණය**

_නමේ ඉඳන් value එකට_

```
const tokens = {
  "blue-600": "#2563eb",
  brand: "{blue-600}",
};
const find = (name) => {
  const v = tokens[name];
  return v[0] === "{"
    ? find(v.slice(1, -1)) : v;
};

find("brand"); // "#2563eb"
```

_Words to know:_ Alias, Primitive token, Semantic token · _Message:_ The purpose points to a pot

---

### 3. A note for each part · හැම part එකකටම note එකක්

**Watch:** The button has a little note of its own, and the note says where to ask (“button-bg asks brand”). So far, nothing looks different (“brand is blue”). But now Mia wants the button to stand out, and nothing else. So only the note gets a new arrow (“I’ll ask for extra now”). The header stays as it was (“just the button ✓”). Under the lens, you can see the name of the note. The header has no note, and doesn’t need one (“no note? then ask me”).

**බලන්න:** Button එකට තමන්ගේම පොඩි note එකක් තියෙනවා, අහන්න ඕන කොහෙන්ද කියලා ඒකේ ලියලා තියෙනවා (“button-bg ට ඕන brand”). තාම වෙනසක් පේන්නේ නැහැ (“brand කියන්නේ නිල්”). ඒත් දැන් Mia ට button එක කැපිලා පේන්න ඕන, වෙන මුකුත් නෙවෙයි. ඉතින් අලුත් ඊතලයක් ලැබෙන්නේ note එකට විතරයි (“දැන් මට ඕන extra”). Header එක තිබුණා වගේමයි (“button එක විතරයි ✓”). Lens එකෙන් බැලුවම note එකේ නම පේනවා. Header එකට note එකක් නැහැ, ඕනත් නැහැ (“note නැද්ද? මගෙන් අහන්න”).

#### Beginner

**In simple words**

The star in your picture gets a little note: “I take the ball’s colour.” Today, only the star should look different. So you write a new note for it: “I take the extra colour.” The list on the wall stays as it is, and so does the ball. But you don’t put a note on everything! Only where something’s different.

**Like in real life**

At the party, everybody gets a cheese sandwich. Only Nila’s plate has a note: “No cheese, please.”

**සරලව කිව්වොත්**

ඔයාගේ පින්තූරේ තරුවට පොඩි note එකක් හම්බ වෙනවා: “මම ගන්නේ බෝලේ පාට.” අද වෙනස් වෙන්න ඕන තරුව විතරයි. ඉතින් ඔයා ඒකට අලුත් note එකක් ලියනවා: “මම ගන්නේ extra පාට.” බිත්තියේ list එක එහෙම්මමයි, බෝලෙත් එහෙමයි. ඒත් හැමදේටම notes ගහන්න එපා! වෙනස් දේවල් වලට විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Party එකේ හැමෝටම cheese sandwich එකක් හම්බ වෙනවා. Nila ගේ plate එකේ විතරක් note එකක් තියෙනවා: “Cheese එපා.”

#### Advanced

**How it works**

- **The third layer belongs to one part.** button-bg is the background of the button. In GitHub’s design system, such names should only be used in the CSS of components (Primer).
- **It’s a place where you can change one part,** and nothing else. With another arrow at button-bg, all 100 buttons changed, and the header didn’t (tried out).
- **Often, two layers are enough.** The third one helps when a part looks different in one brand or theme, or when others should be able to restyle it (general). See Theming.
- **Every name costs something.** Somebody has to find it, explain it and look after it (general). The scenario “A note for everything” shows what happens then.
- **This website has a few.** --sidebar and --background both point to --hull. So the navigation could get another colour, and the page wouldn’t notice (this app).
- **Colours come in pairs.** If the button turns orange, its text has to change as well: white on this orange has a contrast of 2.3, and dark text has 7.1 (worked out). For normal text, 4.5 is the usual minimum (general). See WCAG.

**Example**

_First the note, then the list_

```
const names = {
  brand: "blue", extra: "orange",
};
const notes = { button: "extra" };
const colour = (part) =>
  names[notes[part] ?? "brand"];

colour("button"); // "orange"
colour("header"); // "blue"
```

**මෙය වැඩ කරන හැටි**

- **තුන්වෙනි layer එක එක part එකකට අයිතියි:** button-bg කියන්නේ button එකේ background එක. GitHub එකේ design system එකේ එහෙම නම් පාවිච්චි කරන්න ඕන components වල CSS එකේ විතරයි (Primer).
- **එක part එකක් විතරක් වෙනස් කරන්න පුළුවන් තැනක්:** button-bg එකේ ඊතලේ හැරෙව්වම buttons 100ම වෙනස් වුණා, header එක වෙනස් වුණේ නැහැ (try කරලා බැලුවා).
- **ගොඩක් වෙලාවට layers දෙකක් ඇති:** තුන්වෙනි එකෙන් උදව්වක් තියෙන්නේ part එකක් එක brand එකක, theme එකක වෙනස් විදිහට පේනවා නම්, නැත්නම් අනිත් අයට ඒක restyle කරන්න ඕන නම් (general). Theming බලන්න.
- **හැම නමකටම වියදමක් තියෙනවා:** කවුරුහරි ඒක හොයාගන්න, පැහැදිලි කරන්න, බලාගන්න ඕන (general). එතකොට මොකද වෙන්නේ කියලා “හැමදේටම note එකක්” කියන scenario එකේ තියෙනවා.
- **මේ website එකෙත් කීපයක් තියෙනවා:** --sidebar, --background දෙකම පෙන්නන්නේ --hull එක. ඒ නිසා navigation එකට වෙන පාටක් දෙන්න පුළුවන්, page එකට දැනෙන්නේවත් නැහැ (මේ app එක).
- **Colours එන්නේ ජෝඩු විදිහට:** Button එක orange වුණොත්, ඒකේ අකුරුත් වෙනස් වෙන්න ඕන. මේ orange එක උඩ සුදු අකුරු වල contrast එක 2.3යි, තද පාට අකුරු වල 7.1යි (ගණන් හදලා). සාමාන්‍ය අකුරු වලට ගොඩක් වෙලාවට අඩුම ගාණ 4.5යි (general). WCAG බලන්න.

**උදාහරණය**

_මුලින් note එක, ඊට පස්සේ list එක_

```
const names = {
  brand: "blue", extra: "orange",
};
const notes = { button: "extra" };
const colour = (part) =>
  names[notes[part] ?? "brand"];

colour("button"); // "orange"
colour("header"); // "blue"
```

_Words to know:_ Component token, Contrast · _Message:_ The button asks its note

---

## Good names, and more than colours · හොඳ නම්, colours විතරක් නෙවෙයි

### 4. What’s a good name? · හොඳ නමක් කියන්නේ මොකක්ද?

**Watch:** Some time later, the list looks like this. The name that says blue leads to orange (“blue is orange now?!”). And nobody remembers what another one is for (“kai-new? what for?”). So Kai gives them names that say what they’re for (“brand, extra, water ✓”). A name for a part can say even more (“which part, what, when”). A mouse comes along, and there’s a name for that, too (“button-bg-hover”). So the button gets darker (“darker under the mouse ✓”).

**බලන්න:** ටික කාලෙකට පස්සේ list එක මේ වගේ. blue කියන නමෙන් යන්නේ orange එකට (“blue දැන් orange ද?!”). තව එකක් මොකටද කියලා කාටවත් මතක නැහැ (“kai-new? ඒ මොකටද?”). ඉතින් Kai ඒවාට වැඩේ කියන නම් දෙනවා (“brand, extra, water ✓”). එක part එකක නමකින් ඊටත් වඩා කියන්න පුළුවන් (“මොකේද, මොකක්ද, කවදද”). Mouse එකක් එනවා, ඒකටත් නමක් තියෙනවා (“button-bg-hover”). ඉතින් button එක තද පාට වෙනවා (“mouse එක යටදී තදයි ✓”).

#### Beginner

**In simple words**

On your toy box, it says “red things”. Then you paint your red car green. Now the box tells a lie! If it says “cars”, that’s always right. It doesn’t matter which colour they are.

**Like in real life**

At the kindergarten, the hook says “Nila”, and not “blue jacket”. Tomorrow, it may be a yellow one.

**සරලව කිව්වොත්**

ඔයාගේ සෙල්ලම් බඩු පෙට්ටියේ ලියලා තියෙන්නේ “රතු ඒවා” කියලා. ඊට පස්සේ ඔයා රතු car එක කොළ පාට කරනවා. දැන් පෙට්ටිය බොරු කියනවා! “Cars” කියලා ලිව්වොත් ඒක හැමදාම හරි. මොන පාටද කියන එක වැඩක් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Montessori එකේ කොක්කේ ලියලා තියෙන්නේ “Nila” කියලා, “නිල් jacket එක” කියලා නෙවෙයි. හෙට ඒක කහ පාට එකක් වෙන්න පුළුවන්.

#### Advanced

**How it works**

- **Say what it’s for, not what it looks like.** brand can turn orange, blue can’t. That’s for the second and third layer. In the first one, it’s the other way round: blue-600 has to say what’s in the pot (general).
- **Always the same order.** A name at GitHub is button-primary-bgColor-hover: the part, which kind of it, the property, and the state (Primer). Only the property is a must (Primer).
- **Then you can guess a name.** You don’t have to remember whether it was button_color_error or error_button_color (Style Dictionary).
- **Brand and brand are two tokens** (DTCG), and in CSS, they’re two variables (MDN). A tool may turn both into the same name for another language. Then one of them is lost (DTCG).
- **Three characters are taken.** A name can’t have a full stop or a curly bracket in it, and can’t start with $. The file needs them for itself (DTCG).
- **Let a tool check the names.** With a typed list of names, TypeScript marked brnad as a mistake, and showed the right ones (tried out).

**Example**

_The same order, every time_

```
const name = (...words) =>
  words.join("-");

name("button", "bg");
// "button-bg"
name("button", "bg", "hover");
// "button-bg-hover"
```

**මෙය වැඩ කරන හැටි**

- **ඒක මොකටද කියලා කියන්න, පේන්නේ කොහොමද කියලා නෙවෙයි:** brand එකට orange වෙන්න පුළුවන්, blue එකට බැහැ. ඒ දෙවෙනි, තුන්වෙනි layers වලට. පළවෙනි එකේ අනිත් පැත්ත: blue-600 කියන නමෙන් බෝතලේ තියෙන දේ කියන්න ඕන (general).
- **හැම වෙලාවෙම එකම පිළිවෙළ:** GitHub එකේ නමක් මෙහෙමයි: button-primary-bgColor-hover. ඒ කියන්නේ part එක, ඒකේ ජාතිය, property එක, state එක (Primer). අනිවාර්ය වෙන්නේ property එක විතරයි (Primer).
- **එතකොට නමක් අනුමාන කරන්න පුළුවන්:** ඒක button_color_error ද error_button_color ද කියලා මතක තියාගන්න ඕන නැහැ (Style Dictionary).
- **Brand සහ brand කියන්නේ tokens දෙකක්:** ඒක format එකේ නීතියක් (DTCG). CSS වලත් ඒවා variables දෙකක් (MDN). Tool එකක් වෙන language එකකට හදනකොට ඒ දෙකටම එකම නම දෙන්න පුළුවන්. එතකොට එකක් නැති වෙනවා (DTCG).
- **අකුරු තුනක් ගන්න බැහැ:** නමක තිතක්වත් { } වත් තියෙන්න බැහැ, නමක් $ වලින් පටන් ගන්නත් බැහැ. ඒවා file එකටම ඕන (DTCG).
- **නම් check කරන්න tool එකකට දෙන්න:** නම් list එකට types තිබුණම, TypeScript brnad කියන එක වැරදියි කියලා mark කරලා, හරි නම් පෙන්නුවා (try කරලා බැලුවා).

**උදාහරණය**

_හැම පාරම එකම පිළිවෙළ_

```
const name = (...words) =>
  words.join("-");

name("button", "bg");
// "button-bg"
name("button", "bg", "hover");
// "button-bg-hover"
```

_Words to know:_ Naming convention, State · _Message:_ The value for “under the mouse”

---

### 5. Spacing, corners and letters · ඉඩ, corners, අකුරු

**Watch:** The colours are fine now, but nothing else on this page fits together (“13 here, 17 there”). So the pots move aside for a few fixed sizes (“8, 16, 24: that’s all”). They get names with a purpose, too (“gap is space-4”). And one name can stand for several things that belong together (“title: font and size”). The page uses the names, and everything lines up (“now it all fits ✓”).

**බලන්න:** දැන් colours හරි, ඒත් මේ page එකේ වෙන මුකුත් ගැළපෙන්නේ නැහැ (“මෙතන 13, එතන 17”). ඉතින් බෝතල් අයින් වෙලා, ස්ථිර sizes කීපයක් එනවා (“8, 16, 24: එච්චරයි”). ඒවටත් වැඩේ කියන නම් ලැබෙනවා (“gap කියන්නේ space-4”). එකට යන දේවල් කීපයකට එක නමක් දෙන්නත් පුළුවන් (“title: font සහ size”). Page එක ඒ නම් පාවිච්චි කරනවා, ඔක්කොම පේළියට එනවා (“දැන් ඔක්කොම හරි ✓”).

#### Beginner

**In simple words**

You’re building a tower. If every block has a different size, it wobbles. So you only take three kinds: small, middle and big. Now all of them fit together, no matter who’s building!

**Like in real life**

Shoes come in size 28, 29 or 30. Nobody makes them in 28 and a bit.

**සරලව කිව්වොත්**

ඔයා කුළුණක් හදනවා. හැම block එකක්ම වෙන වෙන size නම්, ඒක හෙලවෙනවා. ඉතින් ඔයා ගන්නේ ජාති තුනයි: පොඩි, මැද, ලොකු. දැන් කවුරු හැදුවත් ඔක්කොම ගැළපෙනවා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සපත්තු එන්නේ size 28, 29, 30 විදිහට. 28යි තව ටිකකුයි කියලා එකක් කවුරුත් හදන්නේ නැහැ.

#### Advanced

**How it works**

- **Colours are only one kind.** The format also knows sizes, fonts, font weights, times, shadows, borders and a few more (DTCG).
- **A scale instead of any number.** Here, space-2, space-4 and space-6 are 8, 16 and 24 pixels, so one step is 4 pixels (worked out). Nobody has to choose between 13 and 14 any more (general).
- **Some values belong together.** A text style has a font, a size, a weight, letter spacing and line height. A token like that is called “composite”, and each piece can point to another token (DTCG).
- **px or rem?** A size needs one of these two units, even if it’s 0 (DTCG). With a bigger base size, 20 instead of 16, 1rem grew to 20 pixels, and 16px didn’t (tried out). So rem is the better one for text, because some people need it bigger (general). See Accessibility.
- **Times are decisions, too.** If all animations use the same few names, it’s easier to calm them down for people who don’t like movement (general).
- **Not everything needs a token.** A number that’s only used once can stay a number (general).

**Example**

_A scale with steps of 4 pixels_

```
const step = 4;
const space = (n) => `${n * step}px`;

space(2); // "8px"
space(4); // "16px"
```

**මෙය වැඩ කරන හැටි**

- **Colours කියන්නේ එක ජාතියක් විතරයි:** Format එක sizes, fonts, font weights, times, shadows, borders, තව කීපයකුත් දන්නවා (DTCG).
- **ඕන number එකක් වෙනුවට scale එකක්:** මෙතන space-2, space-4, space-6 කියන්නේ pixels 8, 16, 24. ඒ නිසා එක පියවරක් pixels 4යි (ගණන් හදලා). දැන් කාටවත් 13ද 14ද කියලා තෝරන්න ඕන නැහැ (general).
- **සමහර values එකට යනවා:** Text style එකක font එකක්, size එකක්, weight එකක්, letter spacing, line height තියෙනවා. එහෙම token එකකට කියන්නේ “composite” කියලා. ඒකේ හැම කෑල්ලකටම වෙන token එකක් පෙන්නන්න පුළුවන් (DTCG).
- **px ද rem ද?** Size එකකට මේ units දෙකෙන් එකක් ඕන, 0 වුණත් (DTCG). Base size එක 16 වෙනුවට 20 කළාම, 1rem එක pixels 20 වුණා, 16px එක වෙනස් වුණේ නැහැ (try කරලා බැලුවා). ඒ නිසා අකුරු වලට rem හොඳයි, සමහරුන්ට ඒවා ලොකුවට ඕන (general). Accessibility බලන්න.
- **වෙලාවලුත් තීරණ:** හැම animation එකක්ම එකම නම් කීපය පාවිච්චි කරනවා නම්, movement වලට අකමැති අයට ඒවා අඩු කරන එක ලේසියි (general).
- **හැමදේටම token එකක් ඕන නැහැ:** එක පාරක් විතරක් පාවිච්චි කරන number එකකට number එකක් විදිහටම ඉන්න පුළුවන් (general).

**උදාහරණය**

_Pixels 4 පියවරෙන් යන scale එකක්_

```
const step = 4;
const space = (n) => `${n * step}px`;

space(2); // "8px"
space(4); // "16px"
```

_Words to know:_ Spacing scale, Composite token, rem · _Message:_ The purpose points to a size

---

## From the file to the screens · File එකේ ඉඳන් screens වලට

### 6. What’s in the file · File එකේ මොනවද තියෙන්නේ?

**Watch:** All three lists are in one file. This is what it says about a pot (“what it is, its value”). A name that points somewhere has curly brackets (“{ } means: look there”). There’s room for a sentence as well (“my job: main colour”). And the note for the button works in the same way (“same with me ✓”). Then Kai types the wrong thing into a pot (“is big a colour?”). The tool looks at the file, and stops (“big isn’t a colour ✗”). Kai puts the number back, and it goes on (“now it fits ✓”).

**බලන්න:** Lists තුනම තියෙන්නේ එක file එකක. බෝතලයක් ගැන ඒකේ ලියලා තියෙන්නේ මෙහෙමයි (“මොකක්ද, value එක කීයද”). වෙන තැනක් පෙන්නන නමක් ලියන්නේ curly brackets ඇතුළේ (“{ } කිව්වොත්: එතන බලන්න”). වාක්‍යයක් ලියන්නත් ඉඩ තියෙනවා (“මගේ වැඩේ: main colour”). Button එකේ note එකත් වැඩ කරන්නේ ඒ විදිහටම (“මාත් ඒ වගේ ✓”). ඊට පස්සේ Kai බෝතලේකට වැරදි දෙයක් type කරනවා (“big කියන්නේ පාටක්ද?”). Tool එක file එක බලලා නවතිනවා (“big පාටක් නෙවෙයි ✗”). Kai number එක ආපහු දානවා, වැඩේ ඉස්සරහට යනවා (“දැන් හරි ✓”).

#### Beginner

**In simple words**

On each pot, there’s a label: “This is ink. It’s blue. We use it for the ball.” Then somebody puts a potato on the shelf. You look at the label, “this is ink”, and you know at once: no, it isn’t!

**Like in real life**

On the jam jar, it says what’s in it, and when it was made. Without a label, you’d have to try it.

**සරලව කිව්වොත්**

හැම බෝතලේකම ලේබලයක් තියෙනවා: “මේක තීන්ත. නිල් පාටයි. බෝලෙට ගන්නවා.” ඊට පස්සේ කවුරුහරි රාක්කේ අලයක් තියනවා. ඔයා “මේක තීන්ත” කියන ලේබලේ බලනවා, එවෙලෙම දන්නවා: නෑ, මේක තීන්ත නෙවෙයි!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Jam බෝතලේ ලියලා තියෙනවා ඇතුළේ මොනවද, හැදුවේ කවදද කියලා. ලේබලයක් නැත්නම් කාලා බලන්න වෙනවා.

#### Advanced

**How it works**

- **It’s a JSON file,** and its name should end in .tokens or .tokens.json. Everything that starts with $ belongs to the format, and all the rest are your own names (DTCG).
- **Every token needs a type.** It’s written at the token, or at the group around it, or it comes from the token it points to. Tools must not guess it (DTCG).
- **A colour is more than six characters.** It has a colour space, and a number for each part of the colour. hex is an extra, for tools that need it (DTCG). The board only shows the short form.
- **$description says what a token is for.** An editor may show that while you’re typing (DTCG).
- **A wrong value stops here, and not at the visitor.** With “big” as a colour, our translator reported the token, and also the one that pointed to it (tried out).
- **How far along is it?** Version 2025.10 counts as stable, but it isn’t a W3C standard (DTCG). Style Dictionary can read the format from version 4 on. Its page still shows colours in the short form, #ffffff (Style Dictionary). So check what your tools can do.

**Example**

_A colour, as the format wants it_

```
const value = {
  colorSpace: "srgb",
  components: [0.145, 0.388, 0.922],
  hex: "#2563eb",
};
const blue = {
  $type: "color", $value: value,
};

blue.$value.components
  .map((c) => Math.round(c * 255));
// [37,99,235]
```

**මෙය වැඩ කරන හැටි**

- **ඒක JSON file එකක්:** ඒකේ නම ඉවර වෙන්න ඕන .tokens හරි .tokens.json හරි වලින්. $ වලින් පටන් ගන්න හැමදේම format එකට අයිතියි, ඉතුරු ඔක්කොම ඔයාගේම නම් (DTCG).
- **හැම token එකකටම type එකක් ඕන:** ඒක ලියලා තියෙන්නේ token එකේම, නැත්නම් ඒක තියෙන group එකේ, නැත්නම් ඒක පෙන්නන token එකෙන් එනවා. Tools වලට ඒක අනුමාන කරන්න බැහැ (DTCG).
- **පාටක් කියන්නේ අකුරු හයකට වඩා වැඩි දෙයක්:** ඒකට colour space එකක් තියෙනවා, පාටේ හැම කෑල්ලකටම number එකකුත් තියෙනවා. hex කියන්නේ ඒක ඕන tools වලට දෙන අමතර එකක් (DTCG). Board එකේ තියෙන්නේ කෙටි විදිහ විතරයි.
- **$description එකෙන් කියන්නේ token එක මොකටද කියලා:** ඔයා type කරනකොට editor එකකට ඒක පෙන්නන්න පුළුවන් (DTCG).
- **වැරදි value එකක් නවතින්නේ මෙතන, visitor ගාව නෙවෙයි:** පාටකට “big” කියලා දැම්මම, අපේ translator එක ඒ token එකයි ඒක පෙන්නපු token එකයි දෙකම වැරදියි කිව්වා (try කරලා බැලුවා).
- **ඒක දැන් කොතනටද ඇවිත් තියෙන්නේ?** 2025.10 version එක stable විදිහට ගණන් ගන්නවා, ඒත් ඒක W3C standard එකක් නෙවෙයි (DTCG). Style Dictionary එකට version 4 ඉඳන් මේ format එක කියවන්න පුළුවන්. ඒකේ page එකේ colours තාම කෙටි විදිහට, #ffffff (Style Dictionary). ඒ නිසා ඔයාගේ tools වලට මොනවද පුළුවන් කියලා බලන්න.

**උදාහරණය**

_Format එකට ඕන විදිහට පාටක්_

```
const value = {
  colorSpace: "srgb",
  components: [0.145, 0.388, 0.922],
  hex: "#2563eb",
};
const blue = {
  $type: "color", $value: value,
};

blue.$value.components
  .map((c) => Math.round(c * 255));
// [37,99,235]
```

_Words to know:_ JSON, Token type · _Message:_ A pot with the wrong thing in it

---

### 7. One file, two languages · එක file එකයි, languages දෙකයි

**Watch:** The website and the app don’t speak the same language. So the file goes into a tool (“one file in”). It follows every arrow to its end (“brand, blue-600, done”). For the website, it writes CSS (“16px, thank you ✓”). The app needs other units (“16dp for me ✓”). Now Kai turns the arrow at brand (“brand is orange now”). The tool runs again (“once more, please”). The website is orange right away (“orange ✓”). The app follows with its next update (“me too, next update ✓”).

**බලන්න:** Website එකයි app එකයි කතා කරන්නේ එකම language එක නෙවෙයි. ඉතින් file එක tool එකකට යනවා (“එක file එකක් ඇතුළට”). ඒක හැම ඊතලයක් දිගේම අන්තිමටම යනවා (“brand, blue-600, ඉවරයි”). Website එකට ඒක CSS ලියනවා (“16px, ස්තූතියි ✓”). App එකට ඕන වෙන units (“මට 16dp ✓”). දැන් Kai brand එකේ ඊතලේ හරවනවා (“brand දැන් orange”). Tool එක ආයෙත් වැඩ කරනවා (“ආයෙත් එක පාරක්”). Website එක එවෙලෙම orange (“orange ✓”). App එක වෙනස් වෙන්නේ ඊළඟ update එකෙන් (“මමත්, ඊළඟ update එකේ ✓”).

#### Beginner

**In simple words**

You’ve written down how to mix your blue. Your cousin would like to know, but speaks another language. So somebody translates it. You only write it once! And if you change it, it gets translated again. Then you both have the same new ink.

**Like in real life**

The same picture book, in two languages. The story’s the same, and only the words are different.

**සරලව කිව්වොත්**

ඔයාගේ නිල් පාට හදන හැටි ඔයා ලියලා තියෙනවා. ඔයාගේ cousin ටත් ඒක දැනගන්න ඕන, ඒත් කතා කරන්නේ වෙන භාෂාවක්. ඉතින් කවුරුහරි ඒක translate කරනවා. ඔයා ලියන්නේ එක පාරයි! ඔයා ඒක වෙනස් කළොත්, ආයෙත් translate කරනවා. එතකොට දෙන්නටම තියෙන්නේ එකම අලුත් තීන්ත.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

එකම පින්තූර පොත, භාෂා දෙකකින්. කතාව එකයි, වෙනස් වචන විතරයි.

#### Advanced

**How it works**

- **A translation tool turns the file into code for each platform.** Style Dictionary and Terrazzo are two of them (DTCG). For the web, that’s mostly CSS variables (general). See CSS Variables.
- **Units get translated, too.** Our small translator made 16dp out of 16px, and 16sp out of 1rem, for Android (tried out). The format suggests the same, and pt for iOS (DTCG).
- **One arrow, two platforms.** After a change at brand, the same two lines were different in both results: brand, and button-bg, which points to it (tried out).
- **The arrows can get lost.** Our translator only wrote finished values, so the app didn’t know any more that button-bg came from brand (tried out). For CSS, some tools can keep the arrows (general).
- **Let the build do it.** Nobody edits the results by hand, because the next run overwrites them (general). See CI/CD.
- **A website is quicker than an app.** People have to install an update first. So for a while, both colours are out there (general).

**Example**

_One size, two languages_

```
const gap = { n: 16, unit: "px" };
const css = (t) => t.n + t.unit;
const android = (t) => t.n + "dp";

css(gap); // "16px"
android(gap); // "16dp"
```

**මෙය වැඩ කරන හැටි**

- **Translation tool එකක් file එක හැම platform එකකටම code කරනවා:** Style Dictionary, Terrazzo කියන්නේ එහෙම tools දෙකක් (DTCG). Web එකට ගොඩක් වෙලාවට ඒ CSS variables (general). CSS Variables බලන්න.
- **Units ත් translate වෙනවා:** අපේ පොඩි translator එක Android වලට 16px එකෙන් 16dp හැදුවා, 1rem එකෙන් 16sp හැදුවා (try කරලා බැලුවා). Format එක කියන්නෙත් ඒකමයි, iOS වලට pt (DTCG).
- **එක ඊතලයයි, platforms දෙකයි:** brand එක වෙනස් කළාම, results දෙකේම වෙනස් වුණේ එකම පේළි දෙක: brand, ඒක පෙන්නන button-bg (try කරලා බැලුවා).
- **ඊතල නැති වෙන්න පුළුවන්:** අපේ translator එක ලිව්වේ අන්තිම values විතරයි. ඒ නිසා button-bg ආවේ brand එකෙන් කියලා app එක දැනගෙන හිටියේ නැහැ (try කරලා බැලුවා). CSS වලට නම් සමහර tools වලට ඊතල තියාගන්න පුළුවන් (general).
- **ඒක build එකට කරන්න දෙන්න:** කවුරුත් results අතින් වෙනස් කරන්නේ නැහැ, ඊළඟ run එකෙන් ඒවා මැකෙනවා (general). CI/CD බලන්න.
- **Website එකක් app එකකට වඩා ඉක්මන්:** App එකේ update එක මිනිස්සු install කරන්න ඕන. ඒ නිසා ටික කාලයක් colours දෙකම එළියේ තියෙනවා (general).

**උදාහරණය**

_එක size එකයි, languages දෙකයි_

```
const gap = { n: 16, unit: "px" };
const css = (t) => t.n + t.unit;
const android = (t) => t.n + "dp";

css(gap); // "16px"
android(gap); // "16dp"
```

_Words to know:_ Translation tool, Platform, dp · _Message:_ For the app: Kotlin

---

### 8. A name is a promise · නමක් කියන්නේ පොරොන්දුවක්

**Watch:** Extra what? That’s not a good name. So Kai calls it action (“extra is action now”). But the button’s note still asks for the old one (“extra? nobody’s there”). So the button has no colour at all (“where’s my colour? ✗”). Kai brings the old name back, and lets it point to the new one (“extra → action”). That’s better (“I’m back ✓”). The old name gets a sign that says when it goes (“extra leaves in 3.0”). Until then, everybody can switch when it suits them (“I ask for action now ✓”).

**බලන්න:** Extra කිව්වේ මොකක්ද? ඒක හොඳ නමක් නෙවෙයි. ඉතින් Kai ඒකට action කියනවා (“extra දැන් action”). ඒත් button එකේ note එක තාම ඉල්ලන්නේ පරණ නම (“extra? කවුරුත් නැහැනේ”). ඒ නිසා button එකට කිසිම පාටක් නැහැ (“මගේ පාට කෝ? ✗”). Kai පරණ නම ආපහු ගෙනල්ලා, ඒකෙන් අලුත් එක පෙන්නනවා (“extra → action”). දැන් හොඳයි (“මම ආයෙත් ආවා ✓”). පරණ නම යන්නේ කවදද කියලා ඒකේ ලියලා තියෙනවා (“extra යනවා 3.0 එකේදී”). එතකම් හැමෝටම තමන්ට හරි වෙලාවක මාරු වෙන්න පුළුවන් (“දැන් මට ඕන action ✓”).

#### Beginner

**In simple words**

Your crocodile’s called Croco. This morning, you gave it a new name: Zilly. Your friend calls “Croco!”, and nobody comes. So for a while, it listens to both names. And you tell everybody: “When summer comes, please only say Zilly.”

**Like in real life**

A street gets a new name. For a year, both signs are up, and the old one’s crossed out.

**සරලව කිව්වොත්**

ඔයාගේ කිඹුලාගේ නම Croco. අද උදේ ඔයා එයාට අලුත් නමක් දුන්නා: Zilly. ඔයාගේ යාළුවා “Croco!” කියලා කතා කරනවා, කවුරුත් එන්නේ නැහැ. ඉතින් ටික කාලයක් එයා නම් දෙකටම ඇහුම්කන් දෙනවා. ඔයා හැමෝටම කියනවා: “නිවාඩුව ආවම Zilly කියලා විතරක් කියන්න.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පාරකට අලුත් නමක් දානවා. අවුරුද්දක් යනකම් boards දෙකම තියෙනවා, පරණ එක කපලා.

#### Advanced

**How it works**

- **A new value is easy, and a new name isn’t.** Everybody who uses the name has to change something. So taking a name away is a breaking change (general). See Component Versioning.
- **The browser doesn’t tell you.** With the name gone, the background was transparent, and the console stayed empty (tried out). The browser takes the property’s initial or inherited value instead (MDN).
- **A second choice only helps a bit.** With var(--extra, #2563eb), the button was blue (tried out). But then there’s a number in the code again (general).
- **Keep the old name as an alias.** Then everything looked right again (tried out). With $deprecated, the file says that it’s going away, and what to use instead. A tool can pass that on to the editor (DTCG).
- **Look before you take it away.** Search for everybody who still uses the old name. In a library, wait for the next big version (general). See Backward Compatibility.
- **Check it in the build.** Our translator reported the missing name, and also who had asked for it (tried out).

**Example**

_Which names are going away?_

```
const tokens = {
  action: { value: "#ff8f45" },
  extra: { gone: "use action" },
};
const old = Object.keys(tokens)
  .filter((n) => tokens[n].gone);

old; // ["extra"]
```

**මෙය වැඩ කරන හැටි**

- **අලුත් value එකක් ලේසියි, අලුත් නමක් ලේසි නැහැ:** ඒ නම පාවිච්චි කරන හැමෝටම මොනවහරි වෙනස් කරන්න වෙනවා. ඒ නිසා නමක් අයින් කරන එක breaking change එකක් (general). Component Versioning බලන්න.
- **Browser එක ඔයාට කියන්නේ නැහැ:** නම නැති වුණාම background එක transparent වුණා, console එකේ මුකුත් තිබුණේ නැහැ (try කරලා බැලුවා). Browser එක ඒ වෙනුවට ගන්නේ property එකේ initial value එක, නැත්නම් inherit වෙන එක (MDN).
- **දෙවෙනි තේරීමකින් උදව්ව ටිකයි:** var(--extra, #2563eb) කියලා දැම්මම button එක නිල් වුණා (try කරලා බැලුවා). ඒත් එතකොට code එකේ ආයෙත් number එකක් (general).
- **පරණ නම alias එකක් විදිහට තියාගන්න:** එතකොට ආයෙත් ඔක්කොම හරියට පෙනුණා (try කරලා බැලුවා). $deprecated එකෙන් file එක කියනවා ඒක යනවා, ඒ වෙනුවට ගන්න ඕන මේක කියලා. Tool එකකට ඒක editor එකටත් දෙන්න පුළුවන් (DTCG).
- **අයින් කරන්න කලින් බලන්න:** පරණ නම තාම පාවිච්චි කරන හැමෝවම හොයන්න. Library එකක නම්, ඊළඟ ලොකු version එක එනකම් ඉන්න (general). Backward Compatibility බලන්න.
- **ඒක build එකේදී check කරන්න:** අපේ translator එක නැති නම මොකක්ද, ඒක ඉල්ලුවේ කවුද කියලත් කිව්වා (try කරලා බැලුවා).

**උදාහරණය**

_යන්න හදන්නේ මොන නම්ද?_

```
const tokens = {
  action: { value: "#ff8f45" },
  extra: { gone: "use action" },
};
const old = Object.keys(tokens)
  .filter((n) => tokens[n].gone);

old; // ["extra"]
```

_Words to know:_ Breaking change, Deprecated · _Message:_ The note points to extra

---

## Scenarios

## Scenario: A note for everything · හැමදේටම note එකක්

If one note helps, do thirty help more? Kai can’t find the right name any more.

එක note එකක් හොඳයි නම්, තිහක් ඊටත් වඩා හොඳද? Kai ට හරි නම හොයාගන්න බැහැ.

### 1. Thirty notes for one button · එක button එකකට notes තිහක්

**Watch:** Notes are great, so everything gets one (“one for everything!”). The button alone has 30 of them (“30 for one button”). Then Kai builds a new page, and looks for the right one (“which one do I take?”). After ten minutes, Kai gives up, and types the number (“#2563eb, and done ✗”).

**බලන්න:** Notes නියමයි, ඉතින් හැමදේටම එකක් හම්බ වෙනවා (“හැමදේටම එකක්!”). Button එකට විතරක් 30ක් තියෙනවා (“එක button එකකට 30ක්”). ඊට පස්සේ Kai අලුත් page එකක් හදනවා, හරි එක හොයනවා (“මම ගන්න ඕන කොයි එකද?”). විනාඩි දහයකට පස්සේ Kai අතාරිනවා, number එකම type කරනවා (“#2563eb, ඉවරයි ✗”).

#### Beginner

**In simple words**

You put a note on everything: on the ball, on the star, and on each tip of the star. Now there are so many notes that you can’t see your picture any more! And the one you’re looking for? You can’t find it.

**Like in real life**

A remote control with 80 buttons. You only need three, and you never find them.

**සරලව කිව්වොත්**

ඔයා හැමදේටම note එකක් ගහනවා: බෝලෙට, තරුවට, තරුවේ හැම කොනකටම. දැන් notes කොච්චරද කිව්වොත් පින්තූරේ පේන්නෙවත් නැහැ! ඔයා හොයන එක? ඒක හොයාගන්න බැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Buttons 80ක් තියෙන remote එකක්. ඔයාට ඕන තුනයි, ඒ තුන කවදාවත් හම්බ වෙන්නේ නැහැ.

#### Advanced

**How it works**

- **Names multiply.** Three looks, five states and two colours (background and text) make 30 names for one button. With 40 parts like that, it’s 1,200 (worked out).
- **Most of them say nothing new.** If a note only repeats the list, and nobody ever changes it, it’s just one more stop on the way (general).
- **People stop looking.** If it takes longer to find the name than to type the number, the number wins (general).
- **They’re hard to get rid of.** Somebody may be using each one of them. Step 8 is about that.
- **How to tell:** nobody can say what a name is for, and most of them are used once, or never (general).

**Example**

_How many names does one button get?_

```
const looks = 3;
const states = 5;
const colours = 2;

looks * states * colours; // 30
```

**මෙය වැඩ කරන හැටි**

- **නම් ගුණ වෙනවා:** Looks තුනක්, states පහක්, colours දෙකක් (background, text). ඒ කියන්නේ එක button එකකට නම් 30ක්. එහෙම parts 40ක් තිබුණොත් 1,200ක් (ගණන් හදලා).
- **ගොඩක් ඒවා අලුත් දෙයක් කියන්නේ නැහැ:** Note එකක් list එකේ තියෙන දේම කියනවා නම්, කවුරුත් ඒක වෙනස් කරන්නෙත් නැත්නම්, ඒක පාරේ නවතින තව එක තැනක් විතරයි (general).
- **මිනිස්සු හොයන එක නවත්තනවා:** Number එක type කරනවට වඩා නම හොයන්න වෙලා යනවා නම්, දිනන්නේ number එක (general).
- **ඒවා අයින් කරන්න අමාරුයි:** හැම එකක්ම කවුරුහරි පාවිච්චි කරනවා වෙන්න පුළුවන්. පියවර 8 තියෙන්නේ ඒ ගැන.
- **ඒක අඳුරගන්නේ කොහොමද?** නමක් මොකටද කියලා කාටවත් කියන්න බැහැ, ගොඩක් ඒවා පාවිච්චි කරන්නේ එක පාරයි, නැත්නම් කවදාවත් නැහැ (general).

**උදාහරණය**

_එක button එකකට නම් කීයද?_

```
const looks = 3;
const states = 5;
const colours = 2;

looks * states * colours; // 30
```

_Words to know:_ Component token, State · _Message:_ Names that all sound right

---

### 2. Only where it’s different · වෙනස් තැන් වලට විතරයි

**Watch:** Kai goes through the notes, one by one (“who needs this one?”). If a note only says the same as the list, it goes (“same as the list? out!”). Those parts ask the list themselves (“just ask me”). There’s one note left, and that one’s really different (“1 note left ✓”). And Kai finds the right name at once (“found it ✓”).

**බලන්න:** Kai notes එකින් එක බලනවා (“මේක ඕන කාටද?”). Note එකක් කියන්නේ list එකේ තියෙන දේම නම්, ඒක යනවා (“list එකේම දේද? එළියට!”). ඒ parts දැන් list එකෙන්ම අහනවා (“මගෙන්ම අහන්න”). ඉතුරු වෙන්නේ එක note එකයි, ඒක ඇත්තටම වෙනස් (“note 1ක් ඉතුරුයි ✓”). Kai ට හරි නම එවෙලෙම හම්බ වෙනවා (“හම්බ වුණා ✓”).

#### Beginner

**In simple words**

You take off all the notes that say the same as the list on the wall. Only the star keeps its note, because the star’s different. Now you can see your picture again!

**Like in real life**

In the kitchen, only the salt and the sugar need a label. Everybody can see that an apple is an apple.

**සරලව කිව්වොත්**

බිත්තියේ list එකේ තියෙන දේම කියන notes ඔක්කොම ඔයා ගලවනවා. Note එක තියාගන්නේ තරුව විතරයි, මොකද තරුව වෙනස්. දැන් ඔයාට පින්තූරේ ආයෙත් පේනවා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කුස්සියේ ලේබල් ඕන ලුණු වලටයි සීනි වලටයි විතරයි. Apple එකක් apple එකක් කියලා හැමෝටම පේනවා.

#### Advanced

**How it works**

- **Start with two layers.** A note comes when a part really has to be different, and not before (general).
- **Good reasons for one:** a part looks different in one theme, or another team has to restyle it from outside (general).
- **One name for a whole family.** GitHub uses control for buttons, input fields and similar things, so it doesn’t need a set for each (Primer).
- **Count before you delete.** In your own code, a search shows who uses a name. If others use your library, warn them first (general).
- **Write down the rule,** so that the shelf doesn’t fill up again (general). See Design System Governance.

**Example**

_Which notes say something new?_

```
const all = {
  "button-bg": "extra",
  "card-bg": "brand",
};
const needed = Object.keys(all)
  .filter((n) => all[n] !== "brand");

needed; // ["button-bg"]
```

**මෙය වැඩ කරන හැටි**

- **Layers දෙකකින් පටන් ගන්න:** Note එකක් එන්නේ part එකක් ඇත්තටම වෙනස් වෙන්න ඕන වුණාම, ඊට කලින් නෙවෙයි (general).
- **ඒකට හොඳ හේතු:** එක theme එකක part එකක් වෙනස් විදිහට පේනවා, නැත්නම් වෙන team එකකට ඒක එළියෙන් restyle කරන්න ඕන (general).
- **මුළු පවුලටම එක නමක්:** GitHub එකේ buttons, input fields, ඒ වගේ දේවල් වලට control කියන නම පාවිච්චි කරනවා. ඒ නිසා එක එකකට වෙන වෙනම set එකක් ඕන නැහැ (Primer).
- **මකන්න කලින් ගණන් කරන්න:** ඔයාගේම code එකේ නම්, නමක් පාවිච්චි කරන්නේ කවුද කියලා search එකකින් පේනවා. වෙන අය ඔයාගේ library එක පාවිච්චි කරනවා නම්, මුලින් එයාලට කියන්න (general).
- **නීතිය ලියලා තියන්න:** එතකොට රාක්කේ ආයෙත් පිරෙන්නේ නැහැ (general). Design System Governance බලන්න.

**උදාහරණය**

_අලුත් දෙයක් කියන්නේ මොන notes ද?_

```
const all = {
  "button-bg": "extra",
  "card-bg": "brand",
};
const needed = Object.keys(all)
  .filter((n) => all[n] !== "brand");

needed; // ["button-bg"]
```

_Words to know:_ Component token, Semantic token · _Message:_ The button asks its note

---

## Scenario: Going round in circles · රවුමේ යනවා

Two names point to each other, and all the colours are gone.

නම් දෙකක් එකිනෙකා පෙන්නනවා, colours ඔක්කොම නැති වෙනවා.

### 1. Round and round · වටේට, වටේට

**Watch:** Kai’s in a hurry, and turns two arrows (“just two arrows”). Now brand points to extra, and extra points to brand (“brand? extra? brand?”). The page asks, and never gets an answer (“no colour at all ✗”). And nobody has told Kai (“and no message”).

**බලන්න:** Kai ඉන්නේ හදිස්සියේ, ඊතල දෙකක් හරවනවා (“ඊතල දෙකක් විතරයි”). දැන් brand පෙන්නන්නේ extra, extra පෙන්නන්නේ brand (“brand? extra? brand?”). Page එක අහනවා, උත්තරයක් කවදාවත් එන්නේ නැහැ (“කිසිම පාටක් නැහැ ✗”). Kai ට කවුරුත් ඒක කියලත් නැහැ (“message එකකුත් නැහැ”).

#### Beginner

**In simple words**

You’d like to know where the ball is. On Mia’s door, there’s a note: “Ask Kai!” On Kai’s door, there’s a note: “Ask Mia!” You run back and forth, and nobody ever tells you.

**Like in real life**

“Where’s the remote control?” “Ask Dad!” “Ask Mum!”

**සරලව කිව්වොත්**

බෝලේ කොහෙද කියලා ඔයාට දැනගන්න ඕන. Mia ගේ දොරේ note එකක්: “Kai ගෙන් අහන්න!” Kai ගේ දොරේ note එකක්: “Mia ගෙන් අහන්න!” ඔයා එහාට මෙහාට දුවනවා, කවුරුත් කියන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“Remote එක කෝ?” “තාත්තාගෙන් අහන්න!” “අම්මාගෙන් අහන්න!”

#### Advanced

**How it works**

- **Each arrow looks fine on its own.** Only together do they make a circle. With more names in between, it’s hard to see (general).
- **The browser gives up quietly.** The background was transparent, and the console stayed empty (tried out). It was just the same as with a missing name.
- **It hits others, too.** button-bg wasn’t part of the circle. It only pointed to brand, and had no value either (tried out).
- **The format doesn’t allow circles.** Nobody can say what the value of such a token is (DTCG).
- **It happens** when the arrows are in different files, or when two people work on them at the same time (general).

**Example**

_Two hops, and back again_

```
const to = {
  brand: "extra",
  extra: "brand",
};

to[to["brand"]]; // "brand"
```

**මෙය වැඩ කරන හැටි**

- **තනි තනියම ගත්තම හැම ඊතලයක්ම හරි වගේ:** රවුමක් හැදෙන්නේ ඒවා එකතු වුණාම. මැද තව නම් තිබුණොත් ඒක දකින්න අමාරුයි (general).
- **Browser එක සද්ද නැතුව අතාරිනවා:** Background එක transparent වුණා, console එකේ මුකුත් තිබුණේ නැහැ (try කරලා බැලුවා). නමක් නැති වුණාම වුණ දේමයි.
- **අනිත් ඒවටත් වදිනවා:** button-bg හිටියේ රවුමේ නෙවෙයි. ඒක පෙන්නුවේ brand විතරයි, ඒත් ඒකටත් value එකක් තිබුණේ නැහැ (try කරලා බැලුවා).
- **Format එක රවුම් වලට ඉඩ දෙන්නේ නැහැ:** එහෙම token එකක value එක මොකක්ද කියලා කාටවත් කියන්න බැහැ (DTCG).
- **ඒක වෙන්නේ කවදද?** ඊතල වෙන වෙන files වල තියෙනකොට, නැත්නම් දෙන්නෙක් එකම වෙලාවේ ඒවා වෙනස් කරනකොට (general).

**උදාහරණය**

_පියවර දෙකයි, ආයෙත් මුලට_

```
const to = {
  brand: "extra",
  extra: "brand",
};

to[to["brand"]]; // "brand"
```

_Words to know:_ Circular reference, Alias · _Message:_ A part asks for a purpose

---

### 2. A check at the door · දොර ගාව check එකක්

**Watch:** This time, the file has to go through the tool first (“I follow every arrow”). The tool remembers where it’s been, and stops when it gets to the same place again (“brand? I was here! ✗”). The broken file doesn’t get out, and so the website still has its colours (“I keep the old one ✓”). Kai turns one arrow back (“brand → blue-600 ✓”). Now every trail has an end (“every arrow ends ✓”).

**බලන්න:** මේ පාර file එක මුලින්ම tool එක හරහා යන්න ඕන (“හැම ඊතලයක් දිගේම යනවා”). Tool එක ගිය තැන් මතක තියාගන්නවා, ආයෙත් ඒ තැනටම ආවම නවතිනවා (“brand? කලිනුත් ආවා! ✗”). කැඩුණ file එක එළියට යන්නේ නැහැ, ඒ නිසා website එකේ colours එහෙම්මම තියෙනවා (“පරණ එක තියාගන්නවා ✓”). Kai එක ඊතලයක් ආපහු හරවනවා (“brand → blue-600 ✓”). දැන් හැම පාරකටම කෙළවරක් තියෙනවා (“හැම පාරම ඉවර වෙනවා ✓”).

#### Beginner

**In simple words**

You take a piece of chalk, and make a cross on every door where you’ve asked. Is there a cross already? Then you stop: “I’m running in circles!” And you tell Mia and Kai.

**Like in real life**

In the forest, you put down little stones. If you come to a stone of your own, you’ve been here before.

**සරලව කිව්වොත්**

ඔයා හුණු කෑල්ලක් අරගෙන, අහපු හැම දොරකම කතිරයක් ගහනවා. දැනටමත් කතිරයක් තියෙනවද? එහෙනම් නවතින්න: “මම යන්නේ වටේට!” ඊට පස්සේ Mia ටයි Kai ටයි ඒක කියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කැලේ යනකොට ඔයා පොඩි ගල් තියාගෙන යනවා. ඔයාගේම ගලක් ආයෙත් හම්බ වුණොත්, ඔයා කලිනුත් මෙතන ඉඳලා තියෙනවා.

#### Advanced

**How it works**

- **Remember where you’ve been.** If a name is already on that list, it’s a circle. Tools have to find it and report it (DTCG).
- **Show the whole way.** Our translator wrote brand > extra > brand (tried out). Then you know which arrows to look at.
- **Stop before anything goes out.** The website keeps the last good file (general). See CI/CD.
- **Check more while you’re there:** missing names, wrong types, and the contrast of colours that belong together (general).
- **It’s an old problem.** Files that import each other can go round in circles, too (general). See Module Resolution.

**Example**

_Remember where you’ve been_

```
const to = {
  brand: "extra", extra: "brand",
};
const walk = (n, seen = []) =>
  seen.includes(n) ? "circle"
    : walk(to[n], [...seen, n]);

walk("brand"); // "circle"
```

**මෙය වැඩ කරන හැටි**

- **ගිය තැන් මතක තියාගන්න:** නමක් දැනටමත් ඒ list එකේ තියෙනවා නම්, ඒක රවුමක්. Tools ඒක හොයාගෙන කියන්න ඕන (DTCG).
- **සම්පූර්ණ පාරම පෙන්නන්න:** අපේ translator එක ලිව්වේ brand > extra > brand කියලා (try කරලා බැලුවා). එතකොට බලන්න ඕන මොන ඊතලද කියලා දන්නවා.
- **මුකුත් එළියට යන්න කලින් නවත්තන්න:** Website එක අන්තිමට හරි ගිය file එක තියාගන්නවා (general). CI/CD බලන්න.
- **ඒ අතරේ තව දේවල් check කරන්න:** නැති නම්, වැරදි types, එකට යන colours වල contrast එක (general).
- **මේක පරණ ප්‍රශ්නයක්:** එකිනෙකා import කරන files වලටත් රවුමේ යන්න පුළුවන් (general). Module Resolution බලන්න.

**උදාහරණය**

_ගිය තැන් මතක තියාගන්න_

```
const to = {
  brand: "extra", extra: "brand",
};
const walk = (n, seen = []) =>
  seen.includes(n) ? "circle"
    : walk(to[n], [...seen, n]);

walk("brand"); // "circle"
```

_Words to know:_ Circular reference, Build · _Message:_ Two names that point to each other

---

## Parts of the scene

### Mia’s designs (designs)

|                   | English                                                                                                                                    | සිංහල                                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Design tool                                                                                                                                | Design tool                                                                                                                  |
| Simple summary    | Here, Mia draws what the zoo should look like.                                                                                             | Zoo එක පේන්න ඕන හැටි Mia අඳින්නේ මෙතන.                                                                                           |
| Like in real life | Like a drawing of your dream room: nothing’s painted yet, but everybody can see it.                                                        | හරියට ඔයා ආසම කාමරේ ඇඳපු පින්තූරයක් වගේ: තාම පාට කරලා නැහැ, ඒත් හැමෝටම පේනවා.                                                       |
| What it does      | Shows what it should look like                                                                                                             | පේන්න ඕන විදිහ පෙන්නනවා                                                                                                          |
| Talks to          | Purpose names                                                                                                                              | Purpose names                                                                                                                |
| Technical summary | The design tool. It uses the same names as the code.                                                                                       | Design tool එක. Code එකේ තියෙන නම්ම මෙතනත් පාවිච්චි කරනවා.                                                                         |
| How it works      | Designs and code share one list of names. So a wish such as “brand turns orange” is clear to everybody, and nobody has to compare numbers. | Designs වලටයි code එකටයි තියෙන්නේ එකම නම් list එක. ඒ නිසා “brand එක orange වෙනවා” කිව්වම හැමෝටම තේරෙනවා, කවුරුත් numbers සසඳන්න ඕන නැහැ. |
| Responsibilities  | Decides what the names should stand for                                                                                                    | නම් වලින් කියවෙන්න ඕන මොකක්ද කියලා තීරණය කරනවා                                                                                       |
| Inputs            | Ideas, and the wishes of the zoo                                                                                                           | අදහස්, zoo එකට ඕන දේවල්                                                                                                        |
| Outputs           | Wishes with a name, such as “brand: orange”                                                                                                | නමක් එක්ක එන ඉල්ලීම්. උදාහරණ: “brand: orange”                                                                                     |
| Examples          | orange buttons, please!                                                                                                                    | orange buttons ඕන!                                                                                                           |
| Advantages        | You can try a colour before anybody builds it                                                                                              | හදන්න කලින් පාටක් දාලා බලන්න පුළුවන්                                                                                                 |
| Limitations       | A picture alone doesn’t say why something is blue                                                                                          | දෙයක් නිල් ඇයි කියලා පින්තූරයකින් විතරක් කියන්න බැහැ                                                                                       |
| Technologies      | Figma, Penpot, Sketch                                                                                                                      |                                                                                                                              |

### Component names (notes)

|                   | English                                                                                                                                | සිංහල                                                                                                                     |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Component tokens                                                                                                                       | Component tokens                                                                                                         |
| Simple summary    | Little notes for single things. “I take the ball’s colour.”                                                                            | තනි දේවල් වලට ගහන පොඩි notes. “මම ගන්නේ බෝලේ පාට.”                                                                           |
| Like in real life | Like the note on Nila’s plate: “No cheese, please.” The other plates don’t need one.                                                   | හරියට Nila ගේ plate එකේ note එක වගේ: “Cheese එපා.” අනිත් plates වලට එකක් ඕන නැහැ.                                            |
| What it does      | Says what’s different about one part                                                                                                   | එක part එකක වෙනස් මොකක්ද කියලා කියනවා                                                                                        |
| Talks to          | Purpose names; Zoo website                                                                                                             | Purpose names; Zoo website                                                                                               |
| Technical summary | The third layer: names for one part, such as button-bg.                                                                                | තුන්වෙනි layer එක: එක part එකකට නම්. උදාහරණ: button-bg.                                                                      |
| How it works      | They point to names with a purpose, and only the CSS of that part uses them. They’re for exceptions, and many systems do without them. | ඒවා වැඩේ කියන නම් පෙන්නනවා, පාවිච්චි කරන්නේ ඒ part එකේ CSS එකේ විතරයි. ඒවා තියෙන්නේ වෙනස් තැන් වලට. ගොඩක් systems වල මේ layer එක නැහැ. |
| Responsibilities  | Keep the look of one part changeable, on its own                                                                                       | එක part එකක පෙනුම තනියම වෙනස් කරන්න ඉඩ තියනවා                                                                                 |
| Inputs            | A question from one part                                                                                                               | එක part එකකින් එන ප්‍රශ්නයක්                                                                                                  |
| Outputs           | The purpose name to ask for                                                                                                            | ඉල්ලන්න ඕන purpose name එක                                                                                                 |
| Examples          | button-bg points to extra                                                                                                              | button-bg පෙන්නන්නේ extra                                                                                                  |
| Advantages        | You can change one part, and nothing else                                                                                              | එක part එකක් විතරක් වෙනස් කරන්න පුළුවන්                                                                                          |
| Limitations       | Each one has to be found, explained and looked after                                                                                   | හැම එකක්ම හොයාගන්න, පැහැදිලි කරන්න, බලාගන්න ඕන                                                                                 |
| Technologies      | CSS variables, JSON, Sass                                                                                                              |                                                                                                                          |

### Purpose names (names)

|                   | English                                                                                                                                                                    | සිංහල                                                                                                                             |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Semantic tokens                                                                                                                                                            | Semantic tokens                                                                                                                  |
| Simple summary    | The list on the wall. It says which pot is for what.                                                                                                                       | බිත්තියේ list එක. මොන බෝතලේ මොකටද කියලා ඒකේ තියෙනවා.                                                                                  |
| Like in real life | Like “Grandma” in the phone: the number can change, and you still press “Grandma”.                                                                                         | හරියට phone එකේ “ආච්චි” වගේ: number එක වෙනස් වුණත්, ඔබන්නේ “ආච්චි” කියන එක.                                                                |
| What it does      | Says what each colour is for                                                                                                                                               | හැම පාටක්ම මොකටද කියලා කියනවා                                                                                                       |
| Talks to          | Raw values; Component names; Translation tool                                                                                                                              | Raw values; Component names; Translation tool                                                                                    |
| Technical summary | The second layer, also called semantic or functional tokens.                                                                                                               | දෙවෙනි layer එක. Semantic tokens, functional tokens කියලත් කියනවා.                                                                   |
| How it works      | Pages and parts ask for these names, and each name points to a raw value. If a decision changes, an arrow gets turned here, and everything that asks for the name follows. | Pages, parts ඉල්ලන්නේ මේ නම්, හැම නමක්ම මුල් value එකක් පෙන්නනවා. තීරණයක් වෙනස් වුණොත් ඊතලේ හරවන්නේ මෙතන, ඒ නම ඉල්ලන හැමදේම ඒකත් එක්ක වෙනස් වෙනවා. |
| Responsibilities  | Keep the reason for a value                                                                                                                                                | Value එකක් එතන තියෙන්නේ ඇයි කියලා තියාගන්නවා                                                                                            |
| Inputs            | Decisions, such as “our main colour is blue”                                                                                                                               | තීරණ. උදාහරණ: “අපේ main colour එක නිල්”                                                                                             |
| Outputs           | The raw value a name points to                                                                                                                                             | නම පෙන්නන මුල් value එක                                                                                                             |
| Examples          | brand points to blue-600                                                                                                                                                   | brand පෙන්නන්නේ blue-600                                                                                                           |
| Advantages        | One arrow changes every place with the same purpose                                                                                                                        | එක ඊතලයකින් එකම වැඩේට තියෙන හැම තැනම වෙනස් වෙනවා                                                                                     |
| Limitations       | Only helps if nobody takes values straight from the pots                                                                                                                   | කවුරුහරි බෝතල් වලින් කෙළින්ම ගත්තොත් වැඩක් නැහැ                                                                                             |
| Technologies      | JSON, CSS variables, Tailwind CSS                                                                                                                                          |                                                                                                                                  |

### Raw values (raw)

|                   | English                                                                                                                                              | සිංහල                                                                                                                    |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Kind              | Primitive tokens                                                                                                                                     | Primitive tokens                                                                                                        |
| Simple summary    | The ink pots on the shelf, each with a number.                                                                                                       | රාක්කේ තියෙන තීන්ත බෝතල්, හැම එකකම අංකයක් තියෙනවා.                                                                             |
| Like in real life | Like a box of crayons: all the colours are in there, but not what you’ll draw.                                                                       | හරියට crayons පෙට්ටියක් වගේ: පාට ඔක්කොම තියෙනවා, ඒත් ඔයා අඳින්නේ මොකක්ද කියලා නැහැ.                                                |
| What it does      | Keeps all the colours and sizes                                                                                                                      | Colours, sizes ඔක්කොම තියාගන්නවා                                                                                           |
| Talks to          | Purpose names                                                                                                                                        | Purpose names                                                                                                           |
| Technical summary | The first layer, also called primitive or base tokens: all the values there are.                                                                     | පළවෙනි layer එක: තියෙන values ඔක්කොම. Primitive tokens, base tokens කියලත් කියනවා.                                            |
| How it works      | Colours, sizes and fonts get a name that says what they are, such as blue-600. They don’t say what they’re for. That’s the job of the purpose names. | Colours, sizes, fonts වලට ඒ මොනවද කියන නම් ලැබෙනවා. උදාහරණ: blue-600. ඒවා මොකටද කියලා මෙතන නැහැ. ඒක purpose names වල වැඩේ. |
| Responsibilities  | Limit the choice to values that go together                                                                                                          | තෝරන්න තියෙන්නේ එකට ගැළපෙන values විතරක් කරනවා                                                                               |
| Inputs            | Colours, sizes and fonts that somebody has picked                                                                                                    | කවුරුහරි තෝරපු colours, sizes, fonts                                                                                        |
| Outputs           | A value, such as #2563eb or 16px                                                                                                                     | Value එකක්. උදාහරණ: #2563eb, 16px                                                                                        |
| Examples          | blue-600 is #2563eb                                                                                                                                  | blue-600 කියන්නේ #2563eb                                                                                                  |
| Advantages        | Nobody has to choose between 13 and 14                                                                                                               | කාටවත් 13ද 14ද කියලා තෝරන්න ඕන නැහැ                                                                                        |
| Limitations       | A change here hits every purpose that points to it                                                                                                   | මෙතන වෙනසක් ඒක පෙන්නන හැම නමකටම වදිනවා                                                                                     |
| Technologies      | JSON, Figma, CSS colours                                                                                                                             |                                                                                                                         |

### Translation tool (translator)

|                   | English                                                                                                                                                       | සිංහල                                                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Build step                                                                                                                                                    | Build step                                                                                                                                       |
| Simple summary    | It reads your list, and writes it down again in two languages.                                                                                                | ඔයාගේ list එක කියවලා, ආයෙත් භාෂා දෙකකින් ලියනවා.                                                                                                      |
| Like in real life | Like somebody who tells Grandpa’s story again, for the cousin from far away.                                                                                  | හරියට සීයාගේ කතාව ඈත ඉන්න cousin ට තේරෙන භාෂාවෙන් ආයෙත් කියන කෙනෙක් වගේ.                                                                                |
| What it does      | Translates the list; Stops if something’s wrong                                                                                                               | List එක translate කරනවා; මොනවහරි වැරදි නම් නවතිනවා                                                                                                   |
| Talks to          | Purpose names; Zoo website; Zoo app                                                                                                                           | Purpose names; Zoo website; Zoo app                                                                                                              |
| Technical summary | A step in the build that turns the token file into code.                                                                                                      | Token file එකෙන් code හදන, build එකේ එක පියවරක්.                                                                                                    |
| How it works      | It reads the token file, follows every alias, checks the values, and writes code for each platform. If something doesn’t fit, it stops, and nothing goes out. | Token file එක කියවලා, හැම alias එකක් දිගේම ගිහින්, values check කරලා, හැම platform එකකටම code ලියනවා. මොනවහරි ගැළපෙන්නේ නැත්නම් නවතිනවා, මුකුත් එළියට යන්නේ නැහැ. |
| Responsibilities  | Follow aliases; Check types, missing names and circles                                                                                                        | Aliases දිගේ යනවා; Types, නැති නම්, රවුම් check කරනවා                                                                                                 |
| Inputs            | The token file                                                                                                                                                | Token file එක                                                                                                                                    |
| Outputs           | CSS for the website; Code for the app                                                                                                                         | Website එකට CSS; App එකට code                                                                                                                    |
| Examples          | 16px turns into 16dp                                                                                                                                          | 16px එක 16dp වෙනවා                                                                                                                               |
| Advantages        | All platforms get the same decisions                                                                                                                          | හැම platform එකකටම ලැබෙන්නේ එකම තීරණ                                                                                                               |
| Limitations       | One more tool to set up and look after                                                                                                                        | Set up කරන්න, බලාගන්න තව එක tool එකක්                                                                                                               |
| Technologies      | Style Dictionary, Terrazzo, CI pipelines                                                                                                                      |                                                                                                                                                  |

### Zoo website (website)

|                   | English                                                                                                                                                                   | සිංහල                                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Website                                                                                                                                                                   | Website                                                                                                                            |
| Simple summary    | The page with the penguin in its pool.                                                                                                                                    | Penguin තමන්ගේ pool එකේ ඉන්න page එක.                                                                                                |
| Like in real life | Like your picture on the fridge: everybody sees it, and nobody sees the ink pots.                                                                                         | හරියට fridge එකේ අලවපු ඔයාගේ පින්තූරේ වගේ: හැමෝටම ඒක පේනවා, තීන්ත බෝතල් පේන්නේ නැහැ.                                                        |
| What it does      | Shows the penguin in the right colours                                                                                                                                    | Penguin ව හරි පාටින් පෙන්නනවා                                                                                                          |
| Talks to          | Component names; Purpose names; Translation tool                                                                                                                          | Component names; Purpose names; Translation tool                                                                                   |
| Technical summary | Kai’s page. It only knows names, and gets the values as CSS variables.                                                                                                    | Kai ගේ page එක. ඒක දන්නේ නම් විතරයි, values එන්නේ CSS variables විදිහට.                                                                   |
| How it works      | The browser looks up each name when it draws the page. If a name leads nowhere, it doesn’t complain. The colour is just missing. Through the lens, you can see the names. | Page එක අඳිනකොට browser එක හැම නමක්ම හොයලා බලනවා. නමකින් කොහේවත් යන්නේ නැත්නම්, ඒක මුකුත් කියන්නේ නැහැ. පාට නැති වෙනවා විතරයි. Lens එකෙන් නම් පේනවා. |
| Responsibilities  | Ask for names, and not for numbers                                                                                                                                        | Numbers නෙවෙයි, නම් ඉල්ලනවා                                                                                                           |
| Inputs            | CSS variables from the translation tool                                                                                                                                   | Translation tool එකෙන් එන CSS variables                                                                                             |
| Outputs           | The page people see                                                                                                                                                       | මිනිස්සුන්ට පේන page එක                                                                                                                 |
| Examples          | The button asks for button-bg                                                                                                                                             | Button එක ඉල්ලන්නේ button-bg                                                                                                         |
| Advantages        | Gets a new colour without any change to the page                                                                                                                          | Page එක වෙනස් කරන්නේ නැතුව අලුත් පාටක් ලැබෙනවා                                                                                           |
| Limitations       | The browser stays quiet when a name is missing                                                                                                                            | නමක් නැති වුණාම browser එක මුකුත් කියන්නේ නැහැ                                                                                             |
| Technologies      | CSS, React, Next.js                                                                                                                                                       |                                                                                                                                    |

### Zoo app (app)

|                   | English                                                                                                                                            | සිංහල                                                                                                                                             |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Native app                                                                                                                                         | Native app                                                                                                                                       |
| Simple summary    | The same penguin, on the phone.                                                                                                                    | ඒ penguin මයි, මේ පාර phone එකේ.                                                                                                                  |
| Like in real life | Like the same picture book in another language: the story’s the same.                                                                              | හරියට එකම පින්තූර පොත වෙන භාෂාවකින් වගේ: කතාව එකයි.                                                                                                     |
| What it does      | Shows the penguin on the phone                                                                                                                     | Phone එකේ penguin ව පෙන්නනවා                                                                                                                      |
| Talks to          | Translation tool                                                                                                                                   | Translation tool                                                                                                                                 |
| Technical summary | A native app, written in another language than the website.                                                                                        | Website එකට වඩා වෙන language එකකින් ලියපු native app එකක්.                                                                                            |
| How it works      | It can’t use the website’s components, but it can use the same tokens. The translation tool writes them in the app’s language, with its own units. | Website එකේ components මේකට පාවිච්චි කරන්න බැහැ, ඒත් ඒ tokens ම පාවිච්චි කරන්න පුළුවන්. Translation tool එක ඒවා app එකේ language එකෙන්, ඒකේම units එක්ක ලියනවා. |
| Responsibilities  | Look like the same zoo                                                                                                                             | ඒ zoo එකම වගේ පේනවා                                                                                                                              |
| Inputs            | Code from the translation tool                                                                                                                     | Translation tool එකෙන් එන code                                                                                                                    |
| Outputs           | The app people install                                                                                                                             | මිනිස්සු install කරන app එක                                                                                                                          |
| Examples          | A gap of 16dp                                                                                                                                      | 16dp ඉඩක්                                                                                                                                         |
| Advantages        | Shares the decisions, without sharing the code                                                                                                     | Code එක share කරන්නේ නැතුව තීරණ share කරනවා                                                                                                         |
| Limitations       | People only see a change after an update                                                                                                           | වෙනසක් පේන්නේ update එකකට පස්සේ විතරයි                                                                                                                |
| Technologies      | Kotlin, Swift, React Native                                                                                                                        |                                                                                                                                                  |

## Words to know

| Term               | English                                                                             | සිංහල                                                                                     |
| ------------------ | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Design token       | A design decision with a name, such as “brand” for the zoo’s main colour.           | නමක් තියෙන design තීරණයක්. උදාහරණ: zoo එකේ main colour එකට “brand”.                          |
| Hex colour         | A colour written as # and six characters: two each for red, green and blue.         | # එකකුයි අකුරු හයකුයි එක්ක ලියන පාටක්: රතු, කොළ, නිල් වලට දෙක ගානේ.                                  |
| Alias              | A token that points to another token, and not to a value.                           | Value එකක් වෙනුවට වෙන token එකක් පෙන්නන token එකක්.                                           |
| Primitive token    | A token that says what a value is, such as “blue-600”, but not what it’s for.       | Value එකක් මොකක්ද කියලා කියන token එකක්. උදාහරණ: “blue-600”. ඒක මොකටද කියලා කියන්නේ නැහැ.        |
| Semantic token     | A token that says what a value is for, such as “brand”.                             | Value එකක් මොකටද කියලා කියන token එකක්. උදාහරණ: “brand”.                                     |
| Component token    | A token for one part only, such as “button-bg”.                                     | එක part එකකට විතරක් තියෙන token එකක්. උදාහරණ: “button-bg”.                                   |
| Contrast           | How far apart two colours are in brightness. With too little, text is hard to read. | එක colour එකක් අනිත් එකට වඩා කොච්චර එළියද කියන එක. ඒක මදි වුණොත් අකුරු කියවන්න අමාරුයි.                 |
| Naming convention  | A rule for how names are built, so that people can guess them.                      | නම් හදන හැටි ගැන නීතියක්. එතකොට නමක් අනුමාන කරන්න පුළුවන්.                                          |
| State              | What’s going on with a part right now, such as “under the mouse” or “switched off”. | Part එකකට දැන් වෙලා තියෙන දේ. උදාහරණ: “mouse එක යට”, “off කරලා”.                           |
| Spacing scale      | A few fixed sizes for gaps, instead of any number you like.                         | ඕන number එකක් වෙනුවට, ඉඩ තියන්න ගන්න ස්ථිර sizes කීපයක්.                                         |
| Composite token    | One token with several values that belong together, such as a font and its size.    | එකට යන values කීපයක් තියෙන එක token එකක්. උදාහරණ: font එකයි ඒකේ size එකයි.                     |
| rem                | A size in CSS that grows with the page’s base font size. Often, 1rem is 16 pixels.  | Page එකේ base font size එකත් එක්ක ලොකු වෙන CSS size එකක්. ගොඩක් වෙලාවට 1rem කියන්නේ pixels 16යි. |
| JSON               | A simple text format for data that nearly every program can read.                   | ඕනෑම program එකකට වගේ කියවන්න පුළුවන්, data ලියන සරල text format එකක්.                          |
| Token type         | Says what kind of value a token has, such as a colour or a size.                    | Token එකක තියෙන්නේ මොන ජාතියේ value එකක්ද කියලා කියනවා. උදාහරණ: පාටක්, size එකක්.                |
| Translation tool   | A program that turns a token file into code for each platform.                      | Token file එකකින් හැම platform එකකටම code හදන program එකක්.                                 |
| Platform           | What a program runs on, such as the web, Android or iOS.                            | Program එකක් වැඩ කරන තැන. උදාහරණ: web, Android, iOS.                                      |
| dp                 | A unit for sizes on Android. It looks about the same size on every screen.          | Android වල sizes වලට තියෙන unit එකක්. හැම screen එකකම පේන්නේ එකම size එකට කිට්ටුවෙන්.           |
| Breaking change    | A change that stops old code from working. It needs a new big version.              | පරණ code වැඩ නැති කරන වෙනසක්. ඒකට අලුත් ලොකු version එකක් ඕන.                                  |
| Deprecated         | It still works, but it’s going away. Better use something else.                     | තාම වැඩ, ඒත් අයින් වෙන්න යනවා. වෙන එකක් පාවිච්චි කරන එක හොඳයි.                                    |
| Circular reference | Names that point to each other, so that you never get to a value.                   | එකිනෙකා පෙන්නන නම්. ඒ නිසා කවදාවත් value එකකට යන්නේ නැහැ.                                      |
| Build              | The step that turns source files into what’s delivered.                             | Source files වලින් එළියට දෙන දේ හදන පියවර.                                                   |

## Message captions

| Message        | English                            | සිංහල                         |
| -------------- | ---------------------------------- | ---------------------------- |
| wish           | What Mia would like                | Mia ට ඕන දේ                  |
| ask-note       | The button asks its note           | Button එක note එකෙන් අහනවා    |
| ask-brand      | A part asks for a purpose          | Part එකක් වැඩේ කියන නමක් ඉල්ලනවා |
| ask-gap        | How much space, please?            | ඉඩ කීයක් තියන්නද?                |
| to-brand       | The note points to brand           | Note එක brand පෙන්නනවා        |
| to-extra       | The note points to extra           | Note එක extra පෙන්නනවා        |
| to-action      | The note points to action          | Note එක action පෙන්නනවා       |
| to-the-pot     | The purpose points to a pot        | වැඩේ කියන නම බෝතලයක් පෙන්නනවා   |
| to-the-size    | The purpose points to a size       | වැඩේ කියන නම size එකක් පෙන්නනවා |
| which-name     | Names that all sound right         | ඔක්කොම හරි වගේ ඇහෙන නම්         |
| value          | The real value                     | ඇත්ත value එක                 |
| new-value      | The new value                      | අලුත් value එක                 |
| hover-value    | The value for “under the mouse”    | “mouse එක යටදී” ගන්න value එක  |
| size           | The real size                      | ඇත්ත size එක                  |
| the-file       | The token file                     | Token file එක                |
| bad-file       | A pot with the wrong thing in it   | වැරදි දෙයක් තියෙන බෝතලයක්        |
| circle-file    | Two names that point to each other | එකිනෙකා පෙන්නන නම් දෙකක්         |
| css            | For the website: CSS               | Website එකට: CSS             |
| android        | For the app: Kotlin                | App එකට: Kotlin              |
| css-orange     | The new line for the website       | Website එකට අලුත් පේළිය         |
| android-orange | The new line for the app           | App එකට අලුත් පේළිය             |
| css-blue       | Back to blue                       | ආයෙත් නිල්                      |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge          | English                  | සිංහල                  |
| -------------- | ------------------------ | --------------------- |
| both-same      | both are #2563eb         | දෙකම #2563eb          |
| orange-please  | orange buttons, please!  | orange buttons ඕන!    |
| replace-all    | replace all!             | ඔක්කොම මාරු කරන්න!       |
| orange-water   | orange water?!           | orange වතුර?!          |
| which-blue     | which blue was which?    | කොයි නිල් එක මොකටද?      |
| names-only     | names, no numbers!       | නම් විතරයි, අංක නැහැ!    |
| see-blue       | brand? take blue-600     | brand? blue-600 ගන්න   |
| here-you-are   | #2563eb, here you are    | මෙන්න, #2563eb         |
| water-too      | water: also blue-600     | water: ඒකත් blue-600   |
| other-pot      | brand → orange-400       | brand → orange-400    |
| water-stays    | the water stays blue ✓   | වතුර තාම නිල් ✓          |
| asks-brand     | button-bg asks brand     | button-bg ට ඕන brand  |
| brand-blue     | brand is blue            | brand කියන්නේ නිල්        |
| my-note        | I’ll ask for extra now   | දැන් මට ඕන extra       |
| just-button    | just the button ✓        | button එක විතරයි ✓      |
| no-note        | no note? then ask me     | note නැද්ද? මගෙන් අහන්න  |
| blue-is-orange | blue is orange now?!     | blue දැන් orange ද?!   |
| what-for       | kai-new? what for?       | kai-new? ඒ මොකටද?     |
| say-what-for   | brand, extra, water ✓    | brand, extra, water ✓ |
| part-what-when | which part, what, when   | මොකේද, මොකක්ද, කවදද    |
| bg-hover       | button-bg-hover          | button-bg-hover       |
| darker         | darker under the mouse ✓ | mouse එක යටදී තදයි ✓    |
| thirteen       | 13 here, 17 there        | මෙතන 13, එතන 17       |
| three-sizes    | 8, 16, 24: that’s all    | 8, 16, 24: එච්චරයි      |
| gap            | gap is space-4           | gap කියන්නේ space-4     |
| title          | title: font and size     | title: font සහ size   |
| all-fits       | now it all fits ✓        | දැන් ඔක්කොම හරි ✓        |
| what-and-value | what it is, its value    | මොකක්ද, value එක කීයද   |
| look-there     | { } means: look there    | { } කිව්වොත්: එතන බලන්න   |
| my-job         | my job: main colour      | මගේ වැඩේ: main colour |
| same-with-me   | same with me ✓           | මාත් ඒ වගේ ✓           |
| is-big         | is big a colour?         | big කියන්නේ පාටක්ද?      |
| not-a-colour   | big isn’t a colour ✗     | big පාටක් නෙවෙයි ✗      |
| now-it-fits    | now it fits ✓            | දැන් හරි ✓              |
| one-file       | one file in              | එක file එකක් ඇතුළට      |
| to-the-end     | brand, blue-600, done    | brand, blue-600, ඉවරයි |
| px             | 16px, thank you ✓        | 16px, ස්තූතියි ✓          |
| dp             | 16dp for me ✓            | මට 16dp ✓             |
| brand-orange   | brand is orange now      | brand දැන් orange      |
| again          | once more, please        | ආයෙත් එක පාරක්          |
| orange         | orange ✓                 | orange ✓              |
| me-too         | me too, next update ✓    | මමත්, ඊළඟ update එකේ ✓ |
| now-action     | extra is action now      | extra දැන් action      |
| nobody         | extra? nobody’s there    | extra? කවුරුත් නැහැනේ    |
| my-colour      | where’s my colour? ✗     | මගේ පාට කෝ? ✗         |
| points-on      | extra → action           | extra → action        |
| im-back        | I’m back ✓               | මම ආයෙත් ආවා ✓         |
| leaves         | extra leaves in 3.0      | extra යනවා 3.0 එකේදී   |
| ask-action     | I ask for action now ✓   | දැන් මට ඕන action ✓    |
| for-everything | one for everything!      | හැමදේටම එකක්!          |
| thirty         | 30 for one button        | එක button එකකට 30ක්    |
| which-one      | which one do I take?     | මම ගන්න ඕන කොයි එකද?    |
| typed-it       | #2563eb, and done ✗      | #2563eb, ඉවරයි ✗       |
| who-needs      | who needs this one?      | මේක ඕන කාටද?          |
| same-out       | same as the list? out!   | list එකේම දේද? එළියට!  |
| just-ask       | just ask me              | මගෙන්ම අහන්න            |
| one-left       | 1 note left ✓            | note 1ක් ඉතුරුයි ✓        |
| found-it       | found it ✓               | හම්බ වුණා ✓             |
| two-arrows     | just two arrows          | ඊතල දෙකක් විතරයි         |
| back-and-forth | brand? extra? brand?     | brand? extra? brand?  |
| no-colour      | no colour at all ✗       | කිසිම පාටක් නැහැ ✗       |
| no-message     | and no message           | message එකකුත් නැහැ     |
| every-arrow    | I follow every arrow     | හැම ඊතලයක් දිගේම යනවා   |
| was-here       | brand? I was here! ✗     | brand? කලිනුත් ආවා! ✗    |
| keep-old       | I keep the old one ✓     | පරණ එක තියාගන්නවා ✓     |
| back-to-blue   | brand → blue-600 ✓       | brand → blue-600 ✓    |
| all-end        | every arrow ends ✓       | හැම පාරම ඉවර වෙනවා ✓  |
