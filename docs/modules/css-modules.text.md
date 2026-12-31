# CSS Modules module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/css-modules/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [css-modules.md](css-modules.md).

---

## Main path

## Names that can’t clash · පැටලෙන්නේ නැති නම්

### 1. Two titles, one name · Titles දෙකයි, නම එකයි

**Watch:** The penguins are happy (“my title is blue ✓”). Then the lions get a title, too. Mia uses the same name for it (“title? orange, please”). The build tool puts both files together (“I just pass it all on”). Now the same name is there twice (“title twice? last wins”). That’s fine for the lions (“pretty! ✓”). But the penguins have lost their colour (“where’s my blue?”).

**බලන්න:** Penguins සතුටින් (“මගේ title එක නිල් ✓”). ඊට පස්සේ lions ටත් title එකක් ලැබෙනවා. Mia ඒකට දාන්නෙත් ඒ නමමයි (“title? orange දෙන්න”). Build tool එක files දෙක එකට දානවා (“මම ඔක්කොම යවනවා”). දැන් එකම නම දෙපාරක් තියෙනවා (“title දෙකක්? අන්තිම එක”). Lions ට නම් ඒක හරි (“හරි ලස්සනයි! ✓”). ඒත් penguins ගේ පාට නැති වුණා (“මගේ නිල් එක කෝ?”).

#### Beginner

**In simple words**

Two children come to a party. Both have a jacket. They throw them on one pile, and both say: “That’s my jacket!” When the first child wants to go home, somebody hands them the jacket on top. But that’s the other child’s!

**Like in real life**

Two families both write “Mum” on a parcel. Now nobody knows which mum it’s for.

**සරලව කිව්වොත්**

ළමයි දෙන්නෙක් party එකකට එනවා. දෙන්නටම jacket එකක් තියෙනවා. දෙන්නම ඒවා එක ගොඩකට දාලා කියනවා: “ඒ මගේ jacket එක!” පළවෙනි ළමයා ගෙදර යන්න හදනකොට, කවුරුහරි උඩම තියෙන එක දෙනවා. ඒත් ඒක අනිත් ළමයාගේ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පවුල් දෙකක් parcel එකක ලියනවා “අම්මා” කියලා. දැන් ඒක කාගේ අම්මටද කියලා කවුරුත් දන්නේ නැහැ.

#### Advanced

**How it works**

- **All class names share one big list.** The browser doesn’t know which file a rule came from (general). We loaded two files that both had .title. Both titles were orange, on every page (tried out).
- **Nobody did anything wrong.** Each file is fine on its own. The mistake only shows up when they’re together (general).
- **The more people, the more likely.** Names such as title, button or header are the first ones everybody thinks of (general).
- **You can agree on longer names,** such as penguins-title. But nobody checks that (general). See CSS Architecture.
- **CSS Modules lets a tool do it.** You write the short name, and the tool makes a longer one that nobody else has (Next.js).

**Example**

_The last one wins, on both pages_

```
const files = [
  { title: "blue" },
  { title: "orange" },
];
const css =
  Object.assign({}, ...files);

css.title; // "orange"
```

**මෙය වැඩ කරන හැටි**

- **Class නම් ඔක්කොම තියෙන්නේ එක ලොකු list එකක:** Rule එකක් ආවේ මොන file එකෙන්ද කියලා browser එක දන්නේ නැහැ (general). .title තියෙන files දෙකක් load කළා. හැම page එකකම titles දෙකම orange වුණා (try කරලා බැලුවා).
- **කවුරුත් වැරැද්දක් කළේ නැහැ:** තනියම ගත්තොත් හැම file එකක්ම හරි. වැරැද්ද පේන්නේ ඒවා එකතු වුණාම විතරයි (general).
- **මිනිස්සු වැඩි වෙන තරමට, මේක වෙන්න ඉඩ වැඩියි:** title, button, header වගේ නම් තමයි හැමෝටම මුලින්ම මතක් වෙන්නේ (general).
- **දිග නම් ගන්න එකඟ වෙන්න පුළුවන්:** උදාහරණ: penguins-title. ඒත් කවුරුත් ඒක check කරන්නේ නැහැ (general). CSS Architecture බලන්න.
- **CSS Modules වලදී ඒක කරන්නේ tool එකක්:** ඔයා කෙටි නම ලියනවා, tool එක වෙන කාටවත් නැති දිග නමක් හදනවා (Next.js).

**උදාහරණය**

_අන්තිම එක දිනනවා, pages දෙකේම_

```
const files = [
  { title: "blue" },
  { title: "orange" },
];
const css =
  Object.assign({}, ...files);

css.title; // "orange"
```

_Words to know:_ Global CSS, CSS Modules · _Message:_ Both rules, with the same name

---

### 2. Everything gets a number · හැමදේටම අංකයක්

**Watch:** This time, the build tool looks after the names (“now I’m a cloakroom”). The penguins hand in theirs (“one title, please”), and it gets a number (“that’s number 17”). The lions have the same name (“I have a title, too”). It gets a different number (“and that’s number 42”). In the finished CSS, there are two names now (“17 and 42 don’t fight ✓”). But the pages still ask for “title”, and nothing is called that any more (“and which one’s mine?”).

**බලන්න:** මේ පාර build tool එක නම් බලාගන්නවා (“දැන් මම cloakroom එකක්”). Penguins තමන්ගේ එක දෙනවා (“title එකක්, please”), ඒකට අංකයක් ලැබෙනවා (“ඒක අංක 17”). Lions ටත් තියෙන්නේ ඒ නමමයි (“මටත් title එකක් තියෙනවා”). ඒත් ඒකට වෙන අංකයක් (“මේක අංක 42”). දැන් finished CSS එකේ නම් දෙකක් තියෙනවා (“17 යි 42 යි රණ්ඩු නැහැ ✓”). ඒත් pages තාම ඉල්ලන්නේ “title” කියලා, දැන් ඒ නම තියෙන දෙයක් නැහැ (“ඉතින් මගේ එක මොකක්ද?”).

#### Beginner

**In simple words**

At the theatre, there’s a cloakroom. You hand in your jacket, and somebody hangs a number on it: 17. The next child has a jacket just like yours. It gets number 42. Now nobody can mix them up, even if they look the same.

**Like in real life**

At the shoe repair shop, every pair gets a number. So it doesn’t matter that ten people bring brown shoes.

**සරලව කිව්වොත්**

Theatre එකේ cloakroom එකක් තියෙනවා, jackets තියන්න. ඔයා jacket එක දෙනවා, කවුරුහරි ඒකේ අංකයක් එල්ලනවා: 17. ඊළඟ ළමයාගෙත් ඔයාගේ වගේම jacket එකක්. ඒකට ලැබෙන්නේ 42. දැන් දෙක එකම වගේ වුණත් කාටවත් මාරු වෙන්නේ නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සපත්තු හදන තැන හැම ජෝඩුවකටම අංකයක් දෙනවා. ඉතින් දහ දෙනෙක් දුඹුරු සපත්තු ගෙනාවත් ප්‍රශ්නයක් නැහැ.

#### Advanced

**How it works**

- **The file’s name turns it on.** A file that ends in .module.css is a CSS module (Next.js). The code in it is normal CSS (general).
- **It happens when the website is built,** and not in the browser. The browser only sees normal class names, so every browser can do it (general).
- **Every tool makes different names.** Our two titles became \_title_1782o_1 and \_title_ac3lz_1 with Vite’s default, and \_2Bsd-a_title and FiIhAa_title with Lightning CSS (tried out).
- **The number isn’t random.** It’s a hash: a short code worked out from something. The same files gave the same names, also in another folder (tried out).
- **What it’s worked out from depends on the tool.** With Vite’s default, the name was a new one when only the colour changed (tried out). Lightning CSS uses the path of the file (Lightning CSS). So the name stayed until the file moved (tried out).
- **On our board, the numbers are made up,** so that they’re short (general).

**Example**

_A number for each file and name_

```
const hash = (text) =>
  [...text].reduce((n, c) =>
    (n * 31 + c.charCodeAt(0))
      % 97, 7);

"title_" + hash("penguins.css");
// "title_16"
"title_" + hash("lions.css");
// "title_66"
```

**මෙය වැඩ කරන හැටි**

- **ඒක පටන් ගන්නේ file එකේ නමෙන්:** .module.css වලින් ඉවර වෙන file එකක් තමයි CSS module එකක් (Next.js). ඒකේ තියෙන්නේ සාමාන්‍ය CSS (general).
- **ඒක වෙන්නේ website එක හදනකොට:** Browser එකේ නෙවෙයි. Browser එකට පේන්නේ සාමාන්‍ය class නම් විතරයි, ඒ නිසා හැම browser එකකම වැඩ (general).
- **හැම tool එකක්ම හදන්නේ වෙන වෙන නම්:** අපේ titles දෙක, Vite එකේ සාමාන්‍ය විදිහට \_title_1782o_1 යි \_title_ac3lz_1 යි වුණා. Lightning CSS එක්ක \_2Bsd-a_title යි FiIhAa_title යි වුණා (try කරලා බැලුවා).
- **අංකය නිකම්ම හිතලා දාපු එකක් නෙවෙයි:** ඒක hash එකක්: දෙයකින් ගණන් හදලා ගන්න කෙටි code එකක්. වෙන folder එකක තිබුණත්, ඒ files වලටම ආවේ ඒ නම්මයි (try කරලා බැලුවා).
- **මොකෙන්ද ගණන් හදන්නේ කියන එක tool එක අනුව වෙනස්:** Vite එකේ සාමාන්‍ය විදිහට, පාට විතරක් වෙනස් කළත් අලුත් නමක් ආවා (try කරලා බැලුවා). Lightning CSS ගන්නේ file එක තියෙන තැන (Lightning CSS). ඒ නිසා file එක වෙන තැනකට යනකම් නම එහෙමම තිබුණා (try කරලා බැලුවා).
- **අපේ board එකේ අංක අපිම හිතලා දාපු ඒවා:** කෙටියෙන් තියාගන්න (general).

**උදාහරණය**

_හැම file එකකටම, හැම නමකටම අංකයක්_

```
const hash = (text) =>
  [...text].reduce((n, c) =>
    (n * 31 + c.charCodeAt(0))
      % 97, 7);

"title_" + hash("penguins.css");
// "title_16"
"title_" + hash("lions.css");
// "title_66"
```

_Words to know:_ CSS Modules, Build tool, Hash · _Message:_ Both rules, each with a number

---

### 3. The ticket · Ticket එක

**Watch:** The penguins’ page only knows the short name. So it asks (“what’s my title called?”). The build tool has a list, and looks it up (“here’s your ticket: 17”). The lens shows what’s on the page now (“so that’s title_17”). With that, the page finds its rule (“blue again ✓”). The lions ask, too (“and mine?”), and get their own number (“42, there you go”). Both have their colour, although both only said “title” (“and mine’s orange ✓”).

**බලන්න:** Penguins page එක දන්නේ කෙටි නම විතරයි. ඉතින් අහනවා (“දැන් මගේ title එකේ නම?”). Build tool එක ළඟ list එකක් තියෙනවා, ඒකෙන් හොයලා දෙනවා (“මෙන්න ticket එක: 17”). දැන් page එකේ තියෙන දේ lens එකෙන් පේනවා (“ආ, ඒක title_17”). ඒකෙන් page එක තමන්ගේ rule එක හොයාගන්නවා (“ආයෙත් නිල් ✓”). Lions ත් අහනවා (“මගේ එක?”), එයාලටම අංකයක් ලැබෙනවා (“42, මෙන්න”). දෙගොල්ලොම කිව්වේ “title” කියලා විතරයි, ඒත් දෙගොල්ලන්ටම තමන්ගේ පාට තියෙනවා (“මගේ එක orange ✓”).

#### Beginner

**In simple words**

You don’t have to remember where your jacket hangs. You’ve got a ticket! You show it, and you get your own jacket back. The other child has a ticket, too, with a different number. Both of you just say: “My jacket, please.”

**Like in real life**

In your phone, you tap on “Grandma”. You don’t know her number by heart. Your phone looks it up, and calls the right one.

**සරලව කිව්වොත්**

ඔයාගේ jacket එක එල්ලලා තියෙන්නේ කොහෙද කියලා මතක තියාගන්න ඕන නැහැ. ඔයා ළඟ ticket එකක් තියෙනවා! ඒක පෙන්නුවම ඔයාගේ jacket එකමයි ලැබෙන්නේ. අනිත් ළමයා ළඟත් ticket එකක් තියෙනවා, වෙන අංකයක් එක්ක. දෙන්නම කියන්නේ: “මගේ jacket එක දෙන්න.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Phone එකේ ඔයා “ආච්චි” කියන එක ඔබනවා. එයාගේ අංකය ඔයාට කටපාඩම් නැහැ. Phone එක ඒක හොයලා හරි කෙනාට call කරනවා.

#### Advanced

**How it works**

- **The import gives you a list** of the short names and the real ones (CSS Modules). import styles from "./penguins.module.css" gave us the object { title: "\_title_1782o_1" } (tried out).
- **You use it like any object:** className={styles.title} (Next.js). The long name then ends up in the HTML.
- **Names with a hyphen need brackets:** styles["big-title"]. That’s why many people write bigTitle (general).
- **You can choose with a variable:** styles[size]. But a name put into the page as text, such as class="title", won’t find anything (general).
- **This website has such names, too.** We have no CSS module of our own. But for each of our three fonts, Next.js makes one. Look at the start of this page’s HTML: MTfncW_variable is one of them (this app).

**Example**

_The page asks the list_

```
const fish = { title: "title_17" };
const lion = { title: "title_42" };

fish.title; // "title_17"
lion.title; // "title_42"
```

**මෙය වැඩ කරන හැටි**

- **Import එකෙන් ලැබෙන්නේ list එකක්:** කෙටි නම් වලයි ඇත්ත නම් වලයි (CSS Modules). import styles from "./penguins.module.css" එකෙන් අපිට ලැබුණේ { title: "\_title_1782o_1" } කියන object එක (try කරලා බැලුවා).
- **ඒක පාවිච්චි කරන්නේ ඕනම object එකක් වගේ:** className={styles.title} (Next.js). එතකොට HTML එකට යන්නේ දිග නම.
- **Hyphen එකක් තියෙන නම් වලට brackets ඕන:** ඒ styles["big-title"] වගේ. ගොඩක් අය bigTitle කියලා ලියන්නේ ඒකයි (general).
- **Variable එකකින් තෝරන්නත් පුළුවන්:** ඒ styles[size] කියලා. ඒත් class="title" වගේ නම කෙලින්ම page එකේ ලිව්වොත් මුකුත් හම්බ වෙන්නේ නැහැ (general).
- **මේ website එකෙත් එහෙම නම් තියෙනවා:** අපි ලියපු CSS module එකක් නැහැ. ඒත් අපේ fonts තුනෙන් හැම එකකටම Next.js එකක් හදනවා. මේ page එකේ HTML එකේ මුල බලන්න: MTfncW_variable කියන්නේ එහෙම එකක් (මේ app එක).

**උදාහරණය**

_Page එක list එකෙන් අහනවා_

```
const fish = { title: "title_17" };
const lion = { title: "title_42" };

fish.title; // "title_17"
lion.title; // "title_42"
```

_Words to know:_ Class map, CSS Modules · _Message:_ The ticket: 17

---

## Everyday use · හැමදාම පාවිච්චියට

### 4. Two numbers on one ticket · එක ticket එකේ අංක දෙකක්

**Watch:** Kai has a round, blue button that everybody may use (“one button for all”). The penguins would like it, with a different colour (“that one, but in orange”). The build tool gives them one ticket with two numbers (“sale? that’s 18 and 90”). The lens shows both (“one button, two names”). It’s round because of 90, and orange because of 18 (“round and orange ✓”). The lions take it as it is (“round and blue ✓”).

**බලන්න:** Kai ළඟ රවුම් නිල් button එකක් තියෙනවා, ඕන කෙනෙක්ට ගන්න පුළුවන් (“හැමෝටම button එකක්”). Penguins ට ඒක ඕන, ඒත් වෙන පාටකින් (“ඒකමයි, ඒත් orange”). Build tool එක එක ticket එකක අංක දෙකක් දෙනවා (“sale? ඒ 18 යි 90 යි”). Lens එකෙන් දෙකම පේනවා (“button එකයි, නම් දෙකයි”). ඒක රවුම් 90 නිසා, orange 18 නිසා (“රවුමුයි, orange ✓”). Lions ඒක තියෙන විදිහටම ගන්නවා (“රවුමුයි, නිල් ✓”).

#### Beginner

**In simple words**

You hand in your jacket and an umbrella. The umbrella belongs to everybody in your family. You still get only one ticket, with two numbers on it. When you show it, you get both.

**Like in real life**

“One pizza Margherita, with olives, please.” You don’t have to explain what a Margherita is. You only say what’s different.

**සරලව කිව්වොත්**

ඔයා jacket එකයි කුඩේකුයි දෙනවා. කුඩේ ගෙදර හැමෝගෙම. ඒත් ඔයාට ලැබෙන්නේ එක ticket එකයි, ඒකේ අංක දෙකක් තියෙනවා. ඒක පෙන්නුවම දෙකම ලැබෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“කොත්තු එකක්, cheese එක්ක.” කොත්තු කියන්නේ මොකක්ද කියලා ඔයා විස්තර කරන්නේ නැහැ. කියන්නේ වෙනස් වෙන දේ විතරයි.

#### Advanced

**How it works**

- **composes puts names together:** .sale { composes: button from "./shared.module.css"; background: orange; }. The list then had two names for sale (tried out).
- **Nothing is copied.** The rule for the shared button is only there once. The page gets both classes (tried out).
- **Your own rule won,** because the shared file came first in the finished CSS (tried out).
- **Don’t let two shared rules set the same thing.** We asked for a and then b, and the other way round. Both times, the same one won (tried out). If they come from different files, the order isn’t even defined (CSS Modules).
- **It only works in a simple rule** with a single class, and it has to come first in it (CSS Modules). In .card .sale, both tools stopped with an error (tried out). And with Turbopack, the shared file has to be a module, too (Next.js).
- **A wrong name can slip through.** We asked another file for a name it didn’t have, and neither tool complained (tried out).
- **You can do without it.** Two names in the page do the same: ${shared.button} ${styles.sale} (general). Or make the button a component. See Component Libraries.

**Example**

_One name brings a second one along_

```
const all = { button: "button_90" };
const penguins = {
  sale: `sale_18 ${all.button}`,
};

penguins.sale.split(" ");
// ["sale_18","button_90"]
```

**මෙය වැඩ කරන හැටි**

- **composes එකෙන් නම් එකතු කරනවා:** ඒ .sale { composes: button from "./shared.module.css"; background: orange; } කියලා. එතකොට list එකේ sale එකට නම් දෙකක් තිබුණා (try කරලා බැලුවා).
- **මුකුත් copy වෙන්නේ නැහැ:** බෙදාගන්න button එකේ rule එක තියෙන්නේ එක පාරයි. Page එකට classes දෙකම ලැබෙනවා (try කරලා බැලුවා).
- **තමන්ගේ rule එක දිනුවා:** ඒ, බෙදාගන්න file එක finished CSS එකේ මුලින්ම ආපු නිසා (try කරලා බැලුවා).
- **බෙදාගන්න rules දෙකකට එකම දේ වෙනස් කරන්න දෙන්න එපා:** a ඊට පස්සේ b කියලා ඉල්ලුවා, අනිත් පැත්තටත් ඉල්ලුවා. දෙපාරම දිනුවේ එකම එක (try කරලා බැලුවා). ඒවා එන්නේ වෙන වෙන files වලින් නම්, පිළිවෙළක් කියලා දෙයක් නියම කරලත් නැහැ (CSS Modules).
- **වැඩ කරන්නේ සරල rule එකක විතරයි:** ඒකේ තියෙන්න ඕන එක class එකයි, composes එක මුලින්ම එන්න ඕන (CSS Modules). .card .sale එකේදී tools දෙකම error එකක් දීලා නැවතුණා (try කරලා බැලුවා). Turbopack එක්ක, බෙදාගන්න file එකත් module එකක් වෙන්න ඕන (Next.js).
- **වැරදි නමක් අහු නොවී යන්න පුළුවන්:** වෙන file එකකින් ඒකේ නැති නමක් ඉල්ලුවා, tools දෙකෙන් එකක්වත් මුකුත් කිව්වේ නැහැ (try කරලා බැලුවා).
- **ඒක නැතුවත් කරන්න පුළුවන්:** Page එකේ නම් දෙකක් දැම්මත් වැඩේ එකමයි: ${shared.button} ${styles.sale} (general). නැත්නම් button එක component එකක් කරන්න. Component Libraries බලන්න.

**උදාහරණය**

_එක නමක් එක්ක තව නමක් එනවා_

```
const all = { button: "button_90" };
const penguins = {
  sale: `sale_18 ${all.button}`,
};

penguins.sale.split(" ");
// ["sale_18","button_90"]
```

_Words to know:_ composes, CSS Modules · _Message:_ One ticket, two numbers

---

### 5. What gets no number · අංකයක් නොලැබෙන දේවල්

**Watch:** The penguins want green text. Kai writes a rule for every p, which is a paragraph (“p: make it green”). But the build tool only knows names (“p? that’s not a name”). So the rule goes through as it is (“then p stays p”). The penguins like it (“nice and green ✓”). But the lions have paragraphs, too (“why’s my text green?”). So Kai gives it a name (“then I’ll call it text”). Now it gets a number (“text? number 19!”), and nobody else can meet it (“and text_19 stays home”). The lions are happy again (“mine’s black again ✓”).

**බලන්න:** Penguins ට අකුරු කොළ පාටින් ඕන. Kai හැම p එකකටම rule එකක් ලියනවා, p කියන්නේ ඡේදයක් (“p: කොළ පාට කරන්න”). ඒත් build tool එක දන්නේ නම් විතරයි (“p? ඒක නමක් නෙවෙයි”). ඉතින් rule එක තියෙන විදිහටම යනවා (“එහෙනම් p, p ම තමයි”). Penguins ඒකට කැමතියි (“ලස්සන කොළ පාටක් ✓”). ඒත් lions ටත් ඡේද තියෙනවා (“මගේ අකුරු ඇයි කොළ?”). ඉතින් Kai ඒකට නමක් දෙනවා (“එහෙනම් නම text”). දැන් ඒකට අංකයක් ලැබෙනවා (“text? අංක 19!”), වෙන කාටවත් ඒක වදින්නේ නැහැ (“text_19 ගෙදරමයි”). Lions ආයෙත් සතුටින් (“මගේ එක ආයෙත් කළු ✓”).

#### Beginner

**In simple words**

At the cloakroom, somebody hangs numbers on jackets. But then you hear a loud voice: “Everybody take off your shoes!” There’s no number on that. It’s for everybody in the whole theatre. Even for the people who only wanted to buy a ticket.

**Like in real life**

You close the door of your room, so nobody comes in. But when you play the drums, the whole house can still hear you.

**සරලව කිව්වොත්**

Cloakroom එකේ jackets වල අංක එල්ලනවා. ඒත් එකපාරටම ලොකු සද්දයක් ඇහෙනවා: “හැමෝම සපත්තු ගලවන්න!” ඒකේ අංකයක් නැහැ. ඒක මුළු theatre එකේම ඉන්න හැමෝටම. Ticket එකක් ගන්න විතරක් ආපු අයටත් එහෙමයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා කාමරේ දොර වහනවා, ඉතින් කවුරුත් ඇතුළට එන්නේ නැහැ. ඒත් ඔයා බෙර ගහනකොට මුළු ගෙදරටම ඇහෙනවා.

#### Advanced

**How it works**

- **Only names that you make up get a new one:** classes and animations (CSS Modules). In our test, ids did, too (tried out).
- **Tags and attributes stay as they are.** p and [data-open] were the same as before, and p turned text red on a page that had never heard of the file (tried out).
- **Even with a class in front.** .card p stays in the card. But it also changed a p that belonged to another part inside the card (tried out). A class for each piece is safer (general).
- **You can let a name out on purpose:** :global(.dark) .card. Then .dark stayed .dark, and .card got its new name (tried out).
- **CSS variables stayed the same, too** (tried out). Lightning CSS can change them if you ask it to. That’s a setting of its own (Lightning CSS).
- **Some tools can be strict.** When we switched on Lightning CSS’s pure mode, a rule for only p was an error (tried out). Next.js is strict like that when it builds with webpack (Next.js).
- **It’s not a wall.** Things that are inherited, such as the text colour, still get in and out (general). See Shadow DOM.

**Example**

_Only classes get a number_

```
const rename = (css) =>
  css.replace(/\.(\w+)/g, ".$1_19");

rename(".text"); // ".text_19"
rename("p"); // "p"
```

**මෙය වැඩ කරන හැටි**

- **අලුත් නමක් ලැබෙන්නේ ඔයා හිතලා දාපු නම් වලට විතරයි:** ඒ classes, animations (CSS Modules). අපේ test එකේ ids වලටත් ලැබුණා (try කරලා බැලුවා).
- **Tags, attributes තියෙන විදිහටම තියෙනවා:** p, [data-open] කලින් වගේමයි. File එක ගැන අහලවත් නැති page එකක අකුරුත් p එකෙන් රතු වුණා (try කරලා බැලුවා).
- **ඉස්සරහින් class එකක් තිබුණත් එහෙමයි:** .card p එක card එකෙන් එළියට යන්නේ නැහැ. ඒත් card එක ඇතුළේ තිබුණ වෙන part එකක p එකකුත් වෙනස් වුණා (try කරලා බැලුවා). හැම කෑල්ලකටම class එකක් දෙන එක හොඳයි (general).
- **ඕනකමින්ම නමක් එළියට දෙන්නත් පුළුවන්:** ඒ :global(.dark) .card කියලා. එතකොට .dark, .dark විදිහටම තිබුණා, .card එකට අලුත් නම ලැබුණා (try කරලා බැලුවා).
- **CSS variables වෙනස් වුණේත් නැහැ:** ඒකත් try කරලා බැලුවා. ඔයා ඉල්ලුවොත් Lightning CSS එකට ඒවත් වෙනස් කරන්න පුළුවන්. ඒකට වෙනම setting එකක් තියෙනවා (Lightning CSS).
- **සමහර tools ට තද වෙන්න පුළුවන්:** Lightning CSS එකේ pure mode එක දැම්මම, p එකට විතරක් තියෙන rule එකක් error එකක් වුණා (try කරලා බැලුවා). Webpack එක්ක හදනකොට Next.js ත් ඒ වගේ තදයි (Next.js).
- **ඒක බිත්තියක් නෙවෙයි:** අකුරු වල පාට වගේ උරුම වෙන දේවල් තාමත් ඇතුළට යනවා, එළියට එනවා (general). Shadow DOM බලන්න.

**උදාහරණය**

_අංකයක් ලැබෙන්නේ classes වලට විතරයි_

```
const rename = (css) =>
  css.replace(/\.(\w+)/g, ".$1_19");

rename(".text"); // ".text_19"
rename("p"); // "p"
```

_Words to know:_ Global CSS, Selector, Scope · _Message:_ The rule for p, as it was

---

### 6. Please change it from outside · එළියෙන් වෙනස් කරන්න

**Watch:** The lions use the shared button, too. But today, they’d like a different colour (“an orange one, please?”). They can’t get at its rule from outside. So Kai builds in a setting (“you may choose my colour”). The lions use it (“orange, then!”). From now on, the button looks for a wish first, and otherwise it’s blue (“is a colour set? take it”). The lions have what they wanted (“orange, as I like it ✓”). And nobody else has noticed anything (“mine’s still the same ✓”).

**බලන්න:** බෙදාගන්න button එක lions ත් ගන්නවා. ඒත් අද එයාලට වෙන පාටක් ඕන (“orange එකක් පුළුවන්ද?”). එළියේ ඉඳන් ඒකේ rule එක අල්ලන්න බැහැ. ඉතින් Kai ඒකට setting එකක් හදනවා (“මගේ පාට තෝරන්න”). Lions ඒක ගන්නවා (“එහෙනම් orange!”). දැන් ඉඳන් button එක මුලින්ම බලන්නේ කාගේහරි ඉල්ලීමක් තියෙනවද කියලා, නැත්නම් නිල් (“පාටක් දීලද? ඒක ගන්න”). Lions ට ඕන දේ ලැබුණා (“orange, මම කැමති විදිහ ✓”). වෙන කාටවත් මුකුත් දැනුණෙවත් නැහැ (“මගේ එක එහෙමමයි ✓”).

#### Beginner

**In simple words**

You can’t just go behind the counter at the cloakroom and paint the jackets. But there’s a little box on the counter: “Your wishes, please!” You put in a note: “Orange.” The people at the cloakroom read it, and do it. That way, they always know what’s going on.

**Like in real life**

You don’t open up the lamp to make it darker. It has a switch for that on the outside.

**සරලව කිව්වොත්**

Cloakroom එකේ counter එක පිටිපස්සට ගිහින් jackets පාට කරන්න ඔයාට බැහැ. ඒත් counter එක උඩ පොඩි පෙට්ටියක් තියෙනවා: “ඕන දේ මෙතන ලියලා දාන්න!” ඔයා note එකක් දානවා: “Orange.” එතන ඉන්න අය ඒක කියවලා කරලා දෙනවා. එතකොට වෙන දේ එයාලා හැමදාම දන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Light එක අඩු කරන්න ඔයා ඒක ගලවන්නේ නැහැ. ඒකට එළියේ switch එකක් තියෙනවා.

#### Advanced

**How it works**

- **A CSS variable is a good setting:** background: var(--button-color, blue). The page around it says --button-color: orange. It worked in both orders of the files (tried out).
- **Handing in a class is common, but tricky:** \<Button className={styles.mine} />. Both rules are equally exact. So ours only won when its file came last (tried out).
- **The order of the files follows the order of your imports** (Next.js). A tool that sorts imports can change how your page looks (Next.js).
- **Layers solve that, too.** Put shared parts in a lower layer (general). See CSS Architecture.
- **Only a few settings.** Each one is a promise that you have to keep (general). See Component Libraries and CSS Variables.
- **Don’t reach inside.** The scenario “Somebody copied the number” shows why (tried out).

**Example**

_A setting with a value of its own_

```
const button = (wish = {}) =>
  wish["--button-color"] ?? "blue";

button(); // "blue"
button({
  "--button-color": "orange",
}); // "orange"
```

**මෙය වැඩ කරන හැටි**

- **CSS variable එකක් හොඳ setting එකක්:** ඒ background: var(--button-color, blue). වටේ තියෙන page එක කියනවා --button-color: orange. Files එන පිළිවෙළ මොකක් වුණත් ඒක වැඩ කළා (try කරලා බැලුවා).
- **Class එකක් දෙන එක ගොඩක් අය කරනවා, ඒත් පරිස්සමින්:** ඒ \<Button className={styles.mine} /> කියලා. Rules දෙකම සමානයි. ඒ නිසා අපේ එක දිනුවේ ඒකේ file එක අන්තිමට ආවොත් විතරයි (try කරලා බැලුවා).
- **Files වල පිළිවෙළ එන්නේ ඔයාගේ imports වල පිළිවෙළෙන්:** ඒක Next.js එකේ විදිහ (Next.js). Imports පිළිවෙළට හදන tool එකකින් ඔයාගේ page එකේ පෙනුම වෙනස් වෙන්න පුළුවන් (Next.js).
- **Layers වලිනුත් ඒක විසඳෙනවා:** බෙදාගන්න parts යට layer එකකට දාන්න (general). CSS Architecture බලන්න.
- **Settings ටිකක් විතරයි:** හැම එකක්ම ඔයා තියාගන්න ඕන පොරොන්දුවක් (general). Component Libraries, CSS Variables බලන්න.
- **ඇතුළට අත දාන්න එපා:** ඇයි කියලා “කවුරුහරි අංකය copy කරලා” scenario එකෙන් පේනවා (try කරලා බැලුවා).

**උදාහරණය**

_තමන්ගෙම value එකකුත් තියෙන setting එකක්_

```
const button = (wish = {}) =>
  wish["--button-color"] ?? "blue";

button(); // "blue"
button({
  "--button-color": "orange",
}); // "orange"
```

_Words to know:_ CSS variable, Source order · _Message:_ The button looks for a wish

---

## In a big project · ලොකු project එකක

### 7. What the browser gets · Browser එකට ලැබෙන දේ

**Watch:** All of this happens before anybody opens the website (“done before you visit”). In the end, there’s only normal CSS (“a file for each page”). The penguins’ page takes its own file and the shared one (“I only load what’s mine”). So does the lions’ page (“me, too ✓”). But there’s a rule in there that no page uses (“who needs banner_20?”). The build tool doesn’t dare to throw it away (“maybe someone does”). Kai looks in the penguins’ code (“nobody! out it goes”). Now it’s a little less (“one less to load ✓”).

**බලන්න:** මේ ඔක්කොම වෙන්නේ website එක කවුරුහරි open කරන්න කලින් (“ඔයා එන්න කලින් ඉවරයි”). අන්තිමට තියෙන්නේ සාමාන්‍ය CSS විතරයි (“page එකකට file එකක්”). Penguins page එක ගන්නේ තමන්ගේ file එකයි බෙදාගන්න එකයි (“මම ගන්නේ මගේ ඒවා”). Lions page එකත් එහෙමයි (“මමත් ✓”). ඒත් කිසිම page එකක් ගන්නේ නැති rule එකක් ඒකේ තියෙනවා (“banner_20 කාටද ඕන?”). ඒක විසි කරන්න build tool එක බයයි (“කාටහරි ඕන ඇති”). Kai penguins ගේ code එක බලනවා (“කාටවත් නැහැ! අයින් කරමු”). දැන් ටිකක් අඩුයි (“load කරන්න එකක් අඩුයි ✓”).

#### Beginner

**In simple words**

When you come to the theatre, everything has been ready for a long time. The numbers are on the hooks, and you don’t have to wait. But there’s an old scarf on hook 20. Whose is it? They leave it there. Maybe somebody will come back for it. You have to tell them: “Nobody. You can throw it away.”

**Like in real life**

You pack your bag the evening before. In the morning, you just pick it up. But if you don’t look, there’s still last week’s apple in it.

**සරලව කිව්වොත්**

ඔයා theatre එකට එනකොට ඔක්කොම ලෑස්ති කරලා ඉවරයි. අංක එල්ලලා තියෙනවා, ඔයාට බලන් ඉන්න ඕන නැහැ. ඒත් 20 වෙනි කොක්කේ පරණ scarf එකක් තියෙනවා. ඒක කාගෙද? එතන ඉන්න අය ඒක අයින් කරන්නේ නැහැ. කවුරුහරි ආපහු එයි. ඔයා කියන්න ඕන: “ඒක කාගෙවත් නෙවෙයි. විසි කරන්න.”

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා කලින් දවසේ රෑ bag එක ලෑස්ති කරනවා. උදේට කරන්න තියෙන්නේ අරන් යන එක විතරයි. ඒත් බැලුවේ නැත්නම්, ගිය සතියේ apple එකත් ඒකේ ඇති.

#### Advanced

**How it works**

- **The CSS is a normal file.** The browser doesn’t have to work anything out with JavaScript. That’s the big difference to some kinds of CSS-in-JS (general). See CSS-in-JS.
- **What’s left in the JavaScript is the list of names.** Ours also had the name that nobody used (tried out).
- **Each page gets its own CSS.** We built two pages. Each one loaded its own file and the shared one, and not the other page’s (tried out). Next.js does that as well (Next.js). See Code Splitting.
- **Rules that nobody uses stay.** Both tools left .unused in (tried out). After all, styles[name] could still ask for it (general).
- **But they’re easy to find.** Only the files that import a module can use its names. So you search there, and not in the whole project (general).
- **Look at the finished website.** While you develop, the order of the CSS can be different from the finished version (Next.js).

**Example**

_Each page loads two files_

```
const list =
  ["title", "sale", "banner"];
const code = "s.title s.sale";

list.filter((name) =>
  !code.includes("s." + name));
// ["banner"]
```

**මෙය වැඩ කරන හැටි**

- **CSS එක සාමාන්‍ය file එකක්:** Browser එකට JavaScript වලින් මුකුත් හදාගන්න ඕන නැහැ. CSS-in-JS වල සමහර විදිහ එක්ක තියෙන ලොකුම වෙනස ඒක (general). CSS-in-JS බලන්න.
- **JavaScript එකේ ඉතුරු වෙන්නේ නම් තියෙන list එක:** අපේ එකේ කවුරුත් ගන්නේ නැති නමත් තිබුණා (try කරලා බැලුවා).
- **හැම page එකකටම තමන්ගේ CSS:** Pages දෙකක් හැදුවා. හැම එකක්ම load කළේ තමන්ගේ file එකයි බෙදාගන්න එකයි විතරයි, අනිත් page එකේ එක ගත්තේ නැහැ (try කරලා බැලුවා). Next.js කරන්නෙත් ඒක (Next.js). Code Splitting බලන්න.
- **කවුරුත් ගන්නේ නැති rules ඉතුරු වෙනවා:** Tools දෙකම .unused තියලා තිබුණා (try කරලා බැලුවා). styles[name] කියලා තාමත් ඒක ඉල්ලන්න පුළුවන්නේ (general).
- **ඒත් ඒවා හොයාගන්න ලේසියි:** Module එකක නම් ගන්න පුළුවන් ඒක import කරන files වලට විතරයි. ඉතින් මුළු project එකම නෙවෙයි, ඒ files විතරක් බැලුවම ඇති (general).
- **හදලා ඉවර website එක බලන්න:** Develop කරනකොට තියෙන CSS පිළිවෙළ, ඉවර එකේ පිළිවෙළට වඩා වෙනස් වෙන්න පුළුවන් (Next.js).

**උදාහරණය**

_හැම page එකක්ම files දෙකක් ගන්නවා_

```
const list =
  ["title", "sale", "banner"];
const code = "s.title s.sale";

list.filter((name) =>
  !code.includes("s." + name));
// ["banner"]
```

_Words to know:_ Unused CSS, Code splitting, Build tool · _Message:_ One shared file, and one for each page

---

### 8. Moving in, file by file · File එකෙන් file එකට ගෙවදිනවා

**Watch:** The lions’ page still uses an old file (“I’m the old file”). Its names aren’t in a module (“old names: no numbers”). Kai starts with one of them (“the title moves in here”). To be careful, the page keeps the old name as well. The new colour is there, but something isn’t right (“orange, but so wide?!”). The letters are as far apart as before, because the old rule still counts (“I’m wearing both names”). So the old name goes, and its rule, too (“then the old one goes”). Now everything comes from the new file (“now it’s all mine ✓”). And tomorrow, it’s the next one’s turn (“menu, you’re next”).

**බලන්න:** Lions page එක තාම ගන්නේ පරණ file එකක් (“මම තමයි පරණ file එක”). ඒකේ නම් module එකක නැහැ (“පරණ නම්: අංක නැහැ”). Kai එකකින් පටන් ගන්නවා (“title එක මෙතනට එනවා”). පරිස්සමට page එක පරණ නමත් තියාගන්නවා. අලුත් පාට ආවා, ඒත් මොකක්හරි හරි නැහැ (“orange, ඒත් මෙච්චර පළල?!”). අකුරු අතර ඉඩ කලින් වගේමයි, පරණ rule එක තාම වදින නිසා (“මට නම් දෙකම තියෙනවා”). ඉතින් පරණ නමත්, ඒකේ rule එකත් අයින් වෙනවා (“එහෙනම් පරණ එක යනවා”). දැන් ඔක්කොම එන්නේ අලුත් file එකෙන් (“දැන් ඔක්කොම මගේ ✓”). හෙට ඊළඟ එකේ වාරේ (“menu, ඊළඟට ඔයා”).

#### Beginner

**In simple words**

You get a new jacket. But you put it on over the old one! Now it’s the new colour, but it’s far too thick. So you take off the old one first. Tomorrow, you do the same with your shoes. You don’t have to change everything on one day.

**Like in real life**

You move house one box at a time. And when you’ve unpacked a box in the new house, you don’t leave the same things in the old one.

**සරලව කිව්වොත්**

ඔයාට අලුත් jacket එකක් ලැබෙනවා. ඒත් ඔයා ඒක අඳින්නේ පරණ එක උඩින්! දැන් පාට අලුත්, ඒත් හරිම මහතයි. ඉතින් මුලින් පරණ එක ගලවනවා. හෙට සපත්තු වලටත් ඒක කරනවා. ඔක්කොම එක දවසෙන් වෙනස් කරන්න ඕන නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත් ගෙදරකට යනකොට පෙට්ටි ගෙනියන්නේ එකින් එක. පෙට්ටියක බඩු අලුත් ගෙදර තිබ්බට පස්සේ, ඒවම පරණ ගෙදරත් තියාගන්නේ නැහැ.

#### Advanced

**How it works**

- **Old and new can live side by side.** Files without .module in their name stay global. So you can move over one part at a time (general).
- **Two names mean two rules.** With both classes, the new colour won, but the old spacing between the letters stayed. With only the new one, it was gone (tried out).
- **A more exact old rule wins.** main .title beat our new class as long as the old name was still on the page. Without it, the new one won (tried out).
- **Before you delete an old rule, search for its name** everywhere, also in tests and in texts from a database (general). Then compare pictures from before and after. See Visual Regression Testing.
- **What stays global?** Fonts, colours as variables, and simple rules for tags such as body (general).
- **Is it the right choice for you?** It is if you like to write normal CSS, and want safe names. If you’d rather not think of names at all, see Tailwind CSS. If styles depend a lot on data, see CSS-in-JS (general).

**Example**

_Both names, and what’s left of the old one_

```
const old =
  { color: "brown", gap: 8 };
const fresh = { color: "orange" };

({ ...old, ...fresh });
// {"color":"orange","gap":8}
```

**මෙය වැඩ කරන හැටි**

- **පරණයි අලුතුයි එක ළඟ තියෙන්න පුළුවන්:** නමේ .module නැති files global විදිහටම තියෙනවා. ඉතින් එකින් එක ගෙනියන්න පුළුවන් (general).
- **නම් දෙකක් කියන්නේ rules දෙකක්:** Classes දෙකම තිබුණම අලුත් පාට දිනුවා, ඒත් අකුරු අතර පරණ ඉඩ එහෙමම තිබුණා. අලුත් එක විතරක් තිබුණම ඒක නැති වුණා (try කරලා බැලුවා).
- **වඩා හරියටම කියන පරණ rule එකක් දිනනවා:** පරණ නම page එකේ තියෙනකම්, main .title එක අපේ අලුත් class එක පැරැද්දුවා. ඒක නැතුව, අලුත් එක දිනුවා (try කරලා බැලුවා).
- **පරණ rule එකක් මකන්න කලින් ඒකේ නම හොයන්න:** හැමතැනම බලන්න, tests වලත්, database එකකින් එන texts වලත් (general). ඊට පස්සේ කලින් pictures යි පස්සේ pictures යි සසඳන්න. Visual Regression Testing බලන්න.
- **Global විදිහට තියෙන්න ඕන මොනවද?** Fonts, variables විදිහට තියෙන colours, body වගේ tags වලට සරල rules (general).
- **ඔයාට මේක හරිද?** ඔයා සාමාන්‍ය CSS ලියන්න කැමති නම්, නම් පැටලෙන්නෙත් නැති වෙන්න ඕන නම්, ඔව්. නම් ගැන හිතන්නවත් කැමති නැත්නම් Tailwind CSS බලන්න. Styles ගොඩක් වෙලාවට data අනුව වෙනස් වෙනවා නම් CSS-in-JS බලන්න (general).

**උදාහරණය**

_නම් දෙකම, පරණ එකෙන් ඉතුරු වෙන දේත්_

```
const old =
  { color: "brown", gap: 8 };
const fresh = { color: "orange" };

({ ...old, ...fresh });
// {"color":"orange","gap":8}
```

_Words to know:_ Global CSS, Legacy CSS · _Message:_ The old rule and the new one

---

## Scenarios

## Scenario: A ticket for nothing · හිස් ticket එකක්

Two letters are swapped, and nobody says a word. How can you find out?

අකුරු දෙකක් මාරු වෙලා, ඒත් කවුරුත් මුකුත් කියන්නේ නැහැ. ඔයා ඒක හොයාගන්නේ කොහොමද?

### 1. Two letters swapped · අකුරු දෙකක් මාරු වෙලා

**Watch:** Kai is in a hurry, and mixes up two letters (“titel, please!”). The build tool looks at its list. There’s no such name, but it doesn’t say much about it (“not here. oh well”). The page gets nothing (“my ticket’s empty”). And so the title has no colour (“no name, no colour ✗”).

**බලන්න:** Kai හදිස්සියේ අකුරු දෙකක් මාරු කරගන්නවා (“titel එක දෙන්න!”). Build tool එක list එක බලනවා. එහෙම නමක් නැහැ, ඒත් ඒ ගැන වැඩිය මුකුත් කියන්නේ නැහැ (“එහෙම එකක් නැහැ. ඉතින්?”). Page එකට මුකුත් ලැබෙන්නේ නැහැ (“මගේ ticket එක හිස්”). ඒ නිසා title එකට පාටක් නැහැ (“නමක් නැහැ, පාටත් නැහැ ✗”).

#### Beginner

**In simple words**

You say: “My jocket, please!” They look, and there’s no jocket. But they don’t ask what you mean. They just give you nothing. And now you’re standing outside, and it’s cold.

**Like in real life**

You type a wrong number into the lift. It doesn’t say “wrong floor”. It just opens the door somewhere, and you stand there.

**සරලව කිව්වොත්**

ඔයා කියනවා: “මගේ jocket එක දෙන්න!” එයාලා බලනවා, jocket එකක් නැහැ. ඒත් ඔයා කියන්නේ මොකක්ද කියලා අහන්නේ නැහැ. මුකුත් නොදී ඉන්නවා. දැන් ඔයා එළියේ, සීතලත් එක්ක.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා lift එකේ වැරදි අංකයක් ඔබනවා. ඒක “වැරදි තට්ටුවක්” කියලා කියන්නේ නැහැ. කොහේහරි දොර අරිනවා, ඔයා එතන තනියම.

#### Advanced

**How it works**

- **A name that isn’t there is undefined.** That’s how JavaScript objects work. Our build went through without a word (tried out).
- **In React, you see no class at all.** In a text such as class="${styles.titel}", it says undefined in the HTML (tried out).
- **It happens when you rename, too.** You change the name in the CSS, and forget one place in the code (general).
- **You only notice it by looking.** The page works, but a bit of it is plain (general).
- **Search the finished HTML for undefined.** That’s a quick first check (general).

**Example**

_Two letters swapped, and no complaint_

```
const styles = { title: "title_17" };

`class="${styles.title}"`;
// "class=\"title_17\""
`class="${styles.titel}"`;
// "class=\"undefined\""
```

**මෙය වැඩ කරන හැටි**

- **නැති නමක් ඉල්ලුවොත් ලැබෙන්නේ undefined:** JavaScript objects වැඩ කරන්නේ එහෙමයි. අපේ build එක මුකුත් නොකියා ඉවර වුණා (try කරලා බැලුවා).
- **React වල class එකක් පේන්නෙම නැහැ:** class="${styles.titel}" වගේ text එකක නම්, HTML එකේ undefined කියලා ලියවෙනවා (try කරලා බැලුවා).
- **නමක් මාරු කරනකොටත් ඒක වෙනවා:** CSS එකේ නම වෙනස් කරනවා, code එකේ එක තැනක් අමතක වෙනවා (general).
- **ඒක අහුවෙන්නේ බැලුවොත් විතරයි:** Page එක වැඩ, ඒත් ඒකේ කෑල්ලකට පෙනුමක් නැහැ (general).
- **හදලා ඉවර HTML එකේ undefined කියලා search කරන්න:** ඉක්මනට කරන්න පුළුවන් මුල්ම check එක ඒක (general).

**උදාහරණය**

_අකුරු දෙකක් මාරුයි, කවුරුත් මුකුත් කියන්නේ නැහැ_

```
const styles = { title: "title_17" };

`class="${styles.title}"`;
// "class=\"title_17\""
`class="${styles.titel}"`;
// "class=\"undefined\""
```

_Words to know:_ Class map, undefined · _Message:_ An empty ticket

---

### 2. A list of all names · නම් ඔක්කොගෙම list එකක්

**Watch:** This time, the build tool writes down all its names (“here’s a list of names”). Now the code can be checked before anybody sees the page (“titel isn’t on the list!”). Kai sees it at once (“oh! it’s title”), and asks for the right one (“17, there you go”). The title has its colour back (“blue ✓”).

**බලන්න:** මේ පාර build tool එක තමන්ගේ නම් ඔක්කොම ලියලා දෙනවා (“මෙන්න නම් list එක”). දැන් page එක කවුරුත් දකින්න කලින් code එක check කරන්න පුළුවන් (“titel, list එකේ නැහැ!”). Kai ට ඒක එවෙලෙම පේනවා (“ආ! ඒක title”), හරි එක ඉල්ලනවා (“17, මෙන්න”). Title එකේ පාට ආපහු ආවා (“නිල් ✓”).

#### Beginner

**In simple words**

Now there’s a big sign next to the cloakroom. It shows everything that’s hanging there: jacket, hat, umbrella. Before you say anything, you have a look. “Jocket” isn’t there. Oh, it’s called “jacket”!

**Like in real life**

In a restaurant, you read the menu first. Then you don’t order something they don’t have.

**සරලව කිව්වොත්**

දැන් cloakroom එක ළඟ ලොකු board එකක් තියෙනවා. එතන එල්ලලා තියෙන ඔක්කොම ඒකේ ලියලා තියෙනවා: jacket, තොප්පිය, කුඩේ. මුකුත් කියන්න කලින් ඔයා ඒක බලනවා. “Jocket” එකේ නැහැ. ආ, ඒකට කියන්නේ “jacket”!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Restaurant එකකදී ඔයා මුලින්ම menu එක කියවනවා. එතකොට එයාලා ළඟ නැති දෙයක් order කරන්නේ නැහැ.

#### Advanced

**How it works**

- **TypeScript doesn’t help by itself.** The types that come with Vite and Next.js allow every name. So styles.titel was fine (tried out).
- **With a list of the real names, it’s an error:** Property 'titel' does not exist, and it even asks Did you mean 'title'? (tried out).
- **Tools can write that list for you,** as a file next to the CSS, such as penguins.module.d.css.ts (general). It has to be made again after every change (general).
- **Some editors can do it live.** Then you get suggestions while you type (general).
- **Another way: one stricter setting.** With noUncheckedIndexedAccess, every name counts as “maybe missing”. But then the right names were errors, too (tried out).

**Example**

_A check before the page is built_

```
const list = ["title", "sale"];
const code = ["title", "titel"];

code.filter((n) =>
  !list.includes(n));
// ["titel"]
```

**මෙය වැඩ කරන හැටි**

- **TypeScript තනියම උදව් කරන්නේ නැහැ:** Vite, Next.js එක්ක එන types ඕනම නමකට ඉඩ දෙනවා. ඒ නිසා styles.titel එකටත් මුකුත් කිව්වේ නැහැ (try කරලා බැලුවා).
- **ඇත්ත නම් වල list එකක් තිබුණොත් ඒක error එකක්:** ඒ Property 'titel' does not exist කියලා. ඒක Did you mean 'title'? කියලත් අහනවා (try කරලා බැලුවා).
- **ඒ list එක tools වලට ලියලා දෙන්න පුළුවන්:** ඒක CSS එක ළඟම තියෙන file එකක්, උදාහරණ: penguins.module.d.css.ts (general). හැම වෙනසකට පස්සෙම ආයෙත් හදන්න ඕන (general).
- **සමහර editors ඒක එවෙලෙම කරනවා:** එතකොට type කරනකොටම නම් යෝජනා කරනවා (general).
- **තව විදිහක්: තද setting එකක්:** noUncheckedIndexedAccess දැම්මම හැම නමක්ම “නැති වෙන්න පුළුවන්” කියලා ගණන් ගන්නවා. ඒත් එතකොට හරි නම් වලටත් errors ආවා (try කරලා බැලුවා).

**උදාහරණය**

_Page එක හදන්න කලින් check එකක්_

```
const list = ["title", "sale"];
const code = ["title", "titel"];

code.filter((n) =>
  !list.includes(n));
// ["titel"]
```

_Words to know:_ Type declarations, Class map · _Message:_ A list of the real names

---

## Scenario: Somebody copied the number · කවුරුහරි අංකය copy කරලා

It works today. Guess what happens when the number changes.

අද ඒක වැඩ. අංකය වෙනස් වුණාම මොකක් වෙයිද කියලා හිතන්න.

### 1. Seventeen isn’t seventeen · දාහත කියන්නේ දාහතම නෙවෙයි

**Watch:** Mia wants a line under the penguins’ title, for a party. Mia looks at the page, sees the long name, and writes it down (“title_17 gets a line”). It works (“a line for the party ✓”)! The next day, Kai changes the colour (“I’d like green better”). The build tool gives out a new number (“it’s new? then it’s 23”). The title is green, but the line is gone (“where’s my line?”). Mia’s rule is still looking for the old number (“17? nobody there ✗”).

**බලන්න:** Party එකකට Mia ට penguins ගේ title එක යටින් ඉරක් ඕන. Mia page එක බලලා, දිග නම දැකලා ඒක ලියාගන්නවා (“title_17 ට ඉරක්”). ඒක වැඩ (“party එකට ඉරක් ✓”)! පහුවදා Kai පාට වෙනස් කරනවා (“මම කොළ වලට කැමතියි”). Build tool එක අලුත් අංකයක් දෙනවා (“අලුත්ද? එහෙනම් 23”). Title එක කොළ, ඒත් ඉර නැහැ (“මගේ ඉර කෝ?”). Mia ගේ rule එක තාම හොයන්නේ පරණ අංකය (“17? කවුරුත් නැහැ ✗”).

#### Beginner

**In simple words**

You’ve seen that your friend’s jacket hangs on number 17. So you put some chocolate in the pocket of number 17. The next day, your friend’s jacket is on number 23. And now the chocolate is in somebody else’s pocket. Or in none at all!

**Like in real life**

“Grandpa’s car is in parking space 17.” That was yesterday. Today, somebody else’s car is there.

**සරලව කිව්වොත්**

ඔයාගේ යාළුවාගේ jacket එක 17 වෙනි කොක්කේ තියෙනවා ඔයා දැක්කා. ඉතින් 17 එකේ සාක්කුවට chocolate එකක් දානවා. පහුවදා යාළුවාගේ jacket එක තියෙන්නේ 23 එකේ. දැන් chocolate එක වෙන කෙනෙක්ගේ සාක්කුවක. නැත්නම් කොහෙවත්ම නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“සීයාගේ car එක තියෙන්නේ parking 17 එකේ.” ඒ ඊයේ. අද එතන තියෙන්නේ වෙන කෙනෙක්ගේ car එකක්.

#### Advanced

**How it works**

- **The long name isn’t a promise.** It belongs to the tool, and not to you (general).
- **When it changes depends on the tool.** With Vite’s default, a new line in the same rule was enough, and the copied rule stopped working. With Lightning CSS, it went on working, but only until the file moved (tried out).
- **So it can go well for a long time.** Then somebody updates the tool or tidies up the folders, and it breaks (general).
- **Tests do it, too.** A test that looks for .title_17 breaks although the page is fine (general).
- **Nobody tells you.** A rule that fits nothing isn’t an error (general).

**Example**

_A copied number gets old_

```
const page = (n) => `title_${n}`;
const copied = "title_17";

page(17) === copied; // true
page(23) === copied; // false
```

**මෙය වැඩ කරන හැටි**

- **දිග නම පොරොන්දුවක් නෙවෙයි:** ඒක අයිති tool එකට, ඔයාට නෙවෙයි (general).
- **ඒක වෙනස් වෙන්නේ කවදාද කියන එක tool එක අනුව:** Vite එකේ සාමාන්‍ය විදිහට, ඒ rule එකටම එක පේළියක් එකතු කළාම ඇති, copy කරපු rule එක නැවතුණා. Lightning CSS එක්ක ඒක දිගටම වැඩ කළා, ඒත් file එක වෙන තැනකට යනකම් විතරයි (try කරලා බැලුවා).
- **ඒ නිසා ගොඩක් කල් හරියට තියෙන්න පුළුවන්:** ඊට පස්සේ කවුරුහරි tool එක update කරනවා, නැත්නම් folders අස් කරනවා, එතකොට කැඩෙනවා (general).
- **Tests වලත් ඒක වෙනවා:** .title_17 හොයන test එකක්, page එක හරියට තිබුණත් කැඩෙනවා (general).
- **කවුරුත් ඔයාට කියන්නේ නැහැ:** මුකුත් එක්ක ගැළපෙන්නේ නැති rule එකක් error එකක් නෙවෙයි (general).

**උදාහරණය**

_Copy කරගත්ත අංකයක් පරණ වෙනවා_

```
const page = (n) => `title_${n}`;
const copied = "title_17";

page(17) === copied; // true
page(23) === copied; // false
```

_Words to know:_ Hash, Global CSS · _Message:_ A rule for a copied name

---

### 2. A name that stays · වෙනස් වෙන්නේ නැති නමක්

**Watch:** The penguins put something on their title that’s meant for others (“I’ll wear a sign: title”). Mia uses that from now on (“then I’ll go by the sign”). Then Kai changes the colour once more (“blue after all”). Again, there’s a new number (“new again? then it’s 31”). But this time, that doesn’t matter (“the line’s still there ✓”).

**බලන්න:** Penguins title එකට දෙයක් දානවා, අනිත් අයට පාවිච්චි කරන්නම හදපු එකක් (“මම board එකක් දාගන්නම්”). දැන් ඉඳන් Mia ගන්නේ ඒක (“එහෙනම් board එක බලමු”). ඊට පස්සේ Kai ආයෙත් පාට වෙනස් කරනවා (“නිල් ම හොඳයි”). ආයෙත් අලුත් අංකයක් (“ආයෙත් අලුත්ද? 31”). ඒත් මේ පාර ඒකෙන් ප්‍රශ්නයක් නැහැ (“ඉර තාම තියෙනවා ✓”).

#### Beginner

**In simple words**

Your friend puts a sign on their jacket. It says: “Tom”. Now you don’t look at the number any more. You look for “Tom”. The jacket can hang wherever it likes, and you’ll always find it.

**Like in real life**

A shop can move to another street. If you look for its name and not for the house number, you’ll still find it.

**සරලව කිව්වොත්**

ඔයාගේ යාළුවා jacket එකේ නමක් ගහනවා: “Tom”. දැන් ඔයා අංකය බලන්නේ නැහැ. හොයන්නේ “Tom”. Jacket එක කොහේ එල්ලලා තිබුණත් ඔයාට හැමදාම හම්බ වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කඩයක් වෙන පාරකට යන්න පුළුවන්. අංකෙන් නෙවෙයි නමෙන් හෙව්වොත් ඔයාට ඒක තාමත් හම්බ වෙනවා.

#### Advanced

**How it works**

- **Give others something that’s meant to last.** For example an attribute: data-part="title". CSS Modules left attributes alone (tried out).
- **Then a rule can use it:** [data-part="title"]. It isn’t renamed, so it counts on every page that loads it (tried out).
- **For a single value, a CSS variable is enough.** See step 6.
- **For tests, go by what people see,** such as the role and the text of a button (general). See React Testing Library.
- **Write down what’s meant for others.** Everything else may change at any time (general).
- **You can choose how the names look.** Some teams keep the file’s name in them, which helps when you look for mistakes. Lightning CSS has a pattern for it (Lightning CSS). But that doesn’t make them a promise, either (general).

**Example**

_The sign stays the same_

```
const title = (number) => ({
  class: `title_${number}`,
  part: "title",
});

title(23).part === title(31).part;
// true
```

**මෙය වැඩ කරන හැටි**

- **අනිත් අයට දෙන්නේ දිගටම තියෙන දෙයක්:** උදාහරණ: attribute එකක්, data-part="title" වගේ. CSS Modules attributes අල්ලන්නේ නැහැ (try කරලා බැලුවා).
- **එතකොට rule එකකට ඒක ගන්න පුළුවන්:** ඒ [data-part="title"] කියලා. ඒකේ නම වෙනස් වෙන්නේ නැහැ, ඒ නිසා load කරන හැම page එකකටම වදිනවා (try කරලා බැලුවා).
- **එක value එකකට නම් CSS variable එකක් ඇති:** Step 6 බලන්න.
- **Tests වලදී මිනිස්සුන්ට පේන දේ බලන්න:** උදාහරණ: button එකක role එකයි ඒකේ text එකයි (general). React Testing Library බලන්න.
- **අනිත් අයට තියෙන්නේ මොනවද කියලා ලියලා තියන්න:** අනිත් ඔක්කොම ඕන වෙලාවක වෙනස් වෙන්න පුළුවන් (general).
- **නම් පේන විදිහ ඔයාට තෝරන්න පුළුවන්:** සමහර teams නමේ file එකේ නමත් තියාගන්නවා, වැරදි හොයනකොට ඒක උදව්වක්. Lightning CSS වල ඒකට pattern එකක් තියෙනවා (Lightning CSS). ඒත් ඒකෙන් ඒවා පොරොන්දුවක් වෙන්නේ නැහැ (general).

**උදාහරණය**

_Board එක එහෙමමයි_

```
const title = (number) => ({
  class: `title_${number}`,
  part: "title",
});

title(23).part === title(31).part;
// true
```

_Words to know:_ Data attribute, Global CSS · _Message:_ A rule that goes by the sign

---

## Parts of the scene

### Penguins CSS (penguins-css)

|                   | English                                                                                                                                                                                                       | සිංහල                                                                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | CSS module                                                                                                                                                                                                    | CSS module                                                                                                                                                                             |
| Simple summary    | A list of wishes for the penguins’ page: “title: blue”.                                                                                                                                                       | Penguins page එකට ඕන දේවල් ලියපු list එකක්: “title: නිල්”.                                                                                                                                   |
| Like in real life | Like the note you give the hairdresser: it only counts for your hair.                                                                                                                                         | හරියට salon එකේදී ඔයා දෙන note එක වගේ: ඒක ඔයාගේ කොණ්ඩෙට විතරයි.                                                                                                                             |
| What it does      | Says how the pieces of the penguins’ page look                                                                                                                                                                | Penguins page එකේ කෑලි පේන්න ඕන විදිහ කියනවා                                                                                                                                                |
| Talks to          | Build tool                                                                                                                                                                                                    | Build tool                                                                                                                                                                             |
| Technical summary | A CSS module: normal CSS in a file that ends in .module.css.                                                                                                                                                  | CSS module එකක්. ඒ කියන්නේ .module.css වලින් ඉවර වෙන file එකක තියෙන සාමාන්‍ය CSS.                                                                                                             |
| How it works      | The build tool reads it and gives each class a new name. Only code that imports the file gets to know these names, so they can’t clash with the lions’ names. A rule for a plain tag still counts everywhere. | Build tool එක ඒක කියවලා හැම class එකකටම අලුත් නමක් දෙනවා. ඒ නම් දැනගන්නේ file එක import කරන code එක විතරයි. ඒ නිසා lions ගේ නම් එක්ක පැටලෙන්නේ නැහැ. Tag එකකට ලියපු rule එකක් නම් තාමත් හැමතැනටම වදිනවා. |
| Responsibilities  | Describe the penguins’ page; Use one class for each piece                                                                                                                                                     | Penguins page එක පේන විදිහ කියනවා; එක කෑල්ලකට එක class එකක් ගන්නවා                                                                                                                           |
| Inputs            | The shared button, with composes                                                                                                                                                                              | composes එකෙන් එන, බෙදාගන්න button එක                                                                                                                                                    |
| Outputs           | Rules for the finished CSS; Names for the list                                                                                                                                                                | Finished CSS එකට rules; List එකට නම්                                                                                                                                                    |
| Examples          | title, and sale with the shared button                                                                                                                                                                        | title, බෙදාගන්න button එකත් එක්ක sale                                                                                                                                                     |
| Advantages        | Short names, without a thought for other files                                                                                                                                                                | කෙටි නම් දාන්න පුළුවන්, අනිත් files ගැන හිතන්න ඕන නැහැ                                                                                                                                           |
| Limitations       | Only names are safe, and not rules for tags such as p                                                                                                                                                         | ආරක්ෂා වෙන්නේ නම් විතරයි, p වගේ tags වල rules නෙවෙයි                                                                                                                                         |
| Technologies      | CSS, Sass, PostCSS                                                                                                                                                                                            |                                                                                                                                                                                        |

### Lions CSS (lions-css)

|                   | English                                                                                                                                                                                      | සිංහල                                                                                                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | CSS module                                                                                                                                                                                   | CSS module                                                                                                                                                                    |
| Simple summary    | The lions’ own wishes. They may use the same words as the penguins.                                                                                                                          | Lions ගේම ඉල්ලීම්. Penguins පාවිච්චි කරපු වචන ම වුණත් ප්‍රශ්නයක් නැහැ.                                                                                                                    |
| Like in real life | Like a second child called Tom: at home, everybody knows who’s meant.                                                                                                                        | හරියට Tom කියලා තව ළමයෙක් ඉන්නවා වගේ: තමන්ගේ ගෙදරදී, කවුද කියලා හැමෝම දන්නවා.                                                                                                          |
| What it does      | Says how the pieces of the lions’ page look                                                                                                                                                  | Lions page එකේ කෑලි පේන්න ඕන විදිහ කියනවා                                                                                                                                          |
| Talks to          | Build tool                                                                                                                                                                                   | Build tool                                                                                                                                                                    |
| Technical summary | A second module. It can have the same names as the first one.                                                                                                                                | දෙවෙනි module එක. පළවෙනි එකේ තියෙන නම් ම මේකෙත් තියෙන්න පුළුවන්.                                                                                                                        |
| How it works      | Each file gets names of its own, so both can have a title. In step 6, it also sets a CSS variable for the shared button. In one scenario, it uses a name it has copied, and that goes wrong. | හැම file එකකටම තමන්ගෙම නම් ලැබෙනවා, ඒ නිසා දෙකේම title එකක් තියෙන්න පුළුවන්. Step 6 දී බෙදාගන්න button එකට CSS variable එකකුත් දෙනවා. එක scenario එකක copy කරපු නමක් පාවිච්චි කරනවා, ඒක වරදිනවා. |
| Responsibilities  | Describe the lions’ page; Stay out of other files                                                                                                                                            | Lions page එක පේන විදිහ කියනවා; අනිත් files වලට අත දාන්නේ නැහැ                                                                                                                      |
| Inputs            | The settings that the shared button offers                                                                                                                                                   | බෙදාගන්න button එකේ තියෙන settings                                                                                                                                              |
| Outputs           | Rules for the finished CSS; Names for the list                                                                                                                                               | Finished CSS එකට rules; List එකට නම්                                                                                                                                           |
| Examples          | --button-color: orange                                                                                                                                                                       | --button-color: orange                                                                                                                                                        |
| Advantages        | Nobody has to agree on names with the other team                                                                                                                                             | නම් ගැන අනිත් team එකත් එක්ක කතා කරගන්න ඕන නැහැ                                                                                                                                     |
| Limitations       | It can still reach other files with :global                                                                                                                                                  | :global එකෙන් තාමත් අනිත් files වලට අත දාන්න පුළුවන්                                                                                                                                  |
| Technologies      | CSS, Sass, PostCSS                                                                                                                                                                           |                                                                                                                                                                               |

### Shared CSS (shared-css)

|                   | English                                                                                                                                                                            | සිංහල                                                                                                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | CSS for both pages                                                                                                                                                                 | Pages දෙකටම CSS                                                                                                                                                        |
| Simple summary    | Things that everybody may use, such as the round button.                                                                                                                           | හැමෝටම ගන්න පුළුවන් දේවල්, රවුම් button එක වගේ.                                                                                                                               |
| Like in real life | Like the crayons in the middle of the table: everybody may take one.                                                                                                               | හරියට මේසේ මැද තියෙන crayons වගේ: ඕන කෙනෙක්ට එකක් ගන්න පුළුවන්.                                                                                                                |
| What it does      | Keeps what both pages need                                                                                                                                                         | Pages දෙකටම ඕන දේවල් තියාගන්නවා                                                                                                                                           |
| Talks to          | Build tool                                                                                                                                                                         | Build tool                                                                                                                                                             |
| Technical summary | A module that others import, or take names from with composes.                                                                                                                     | අනිත් අය import කරන, නැත්නම් composes එකෙන් නම් ගන්න module එකක්.                                                                                                              |
| How it works      | It comes before the files that use it, so they can change something. With a CSS variable, it offers a setting on purpose. In step 8, an old file without a module is in its place. | මේක එන්නේ මේක පාවිච්චි කරන files වලට කලින්, ඒ නිසා ඒවට දෙයක් වෙනස් කරන්න පුළුවන්. CSS variable එකකින්, ඕනකමින්ම setting එකක් දෙනවා. Step 8 දී මේ තැන තියෙන්නේ module එකක් නොවන පරණ file එකක්. |
| Responsibilities  | Offer parts for everybody; Keep the settings small and clear                                                                                                                       | හැමෝටම parts දෙනවා; Settings ටිකක් විතරක්, තේරෙන විදිහට තියාගන්නවා                                                                                                             |
| Inputs            | Wishes, as CSS variables                                                                                                                                                           | CSS variables විදිහට එන ඉල්ලීම්                                                                                                                                             |
| Outputs           | The shared button                                                                                                                                                                  | බෙදාගන්න button එක                                                                                                                                                      |
| Examples          | A round, blue button                                                                                                                                                               | රවුම් නිල් button එකක්                                                                                                                                                      |
| Advantages        | A change is only needed in one place                                                                                                                                               | වෙනසක් කරන්න ඕන එක තැනකයි                                                                                                                                                 |
| Limitations       | A change shows up on both pages                                                                                                                                                    | වෙනසක් pages දෙකේම පේනවා                                                                                                                                                |
| Technologies      | CSS, composes, CSS variables                                                                                                                                                       |                                                                                                                                                                        |

### Build tool (tool)

|                   | English                                                                                                                                                                                       | සිංහල                                                                                                                                                                     |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Makes the finished files                                                                                                                                                                      | ඉවර files හදනවා                                                                                                                                                          |
| Simple summary    | The cloakroom. It hangs a number on every name, and gives you a ticket.                                                                                                                       | Cloakroom එක. හැම නමකටම අංකයක් එල්ලලා ඔයාට ticket එකක් දෙනවා.                                                                                                               |
| Like in real life | Like the cloakroom at the theatre: your jacket is safe, as long as you have your ticket.                                                                                                      | හරියට theatre එකේ cloakroom එක වගේ: ticket එක තියෙනකම් ඔයාගේ jacket එකට මුකුත් වෙන්නේ නැහැ.                                                                                     |
| What it does      | Gives each name a number; Writes down which name has which number; Hands out tickets                                                                                                          | හැම නමකටම අංකයක් දෙනවා; මොන නමට මොන අංකයද කියලා ලියාගන්නවා; Tickets දෙනවා                                                                                                    |
| Talks to          | Finished CSS; Penguins page; Lions page                                                                                                                                                       | Finished CSS; Penguins page; Lions page                                                                                                                                  |
| Technical summary | It reads each module, makes new names for the classes, and writes the CSS.                                                                                                                    | හැම module එකක්ම කියවලා, classes වලට අලුත් නම් හදලා, CSS එක ලියනවා.                                                                                                            |
| How it works      | It runs before anybody visits the website. The import in your code becomes an object with the short names and the real ones. How a real name looks, and when it changes, depends on the tool. | මේක වැඩ කරන්නේ website එකට කවුරුවත් එන්න කලින්. Code එකේ import එක, කෙටි නමුයි ඇත්ත නමුයි තියෙන object එකක් වෙනවා. ඇත්ත නම පේන විදිහත්, ඒක වෙනස් වෙන්නේ කවදාද කියන එකත් තීරණය වෙන්නේ tool එක අනුව. |
| Responsibilities  | Make names that don’t clash; Give the code a list of the names                                                                                                                                | පැටලෙන්නේ නැති නම් හදනවා; Code එකට නම් list එක දෙනවා                                                                                                                         |
| Inputs            | CSS modules; The code that imports them                                                                                                                                                       | CSS modules; ඒවා import කරන code                                                                                                                                         |
| Outputs           | The finished CSS; An object with the names                                                                                                                                                    | Finished CSS එක; නම් තියෙන object එකක්                                                                                                                                      |
| Examples          | { title: "title_17" }                                                                                                                                                                         | { title: "title_17" }                                                                                                                                                    |
| Advantages        | The browser doesn’t have to do anything for it                                                                                                                                                | Browser එකට ඒ වෙනුවෙන් මුකුත් කරන්න ඕන නැහැ                                                                                                                                    |
| Limitations       | It doesn’t say anything if you ask for a name that isn’t there                                                                                                                                | නැති නමක් ඉල්ලුවොත් මුකුත් කියන්නේ නැහැ                                                                                                                                            |
| Technologies      | Vite, webpack, Turbopack, Lightning CSS                                                                                                                                                       |                                                                                                                                                                          |

### Finished CSS (finished)

|                   | English                                                                                                                                                                                           | සිංහල                                                                                                                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | What the browser loads                                                                                                                                                                            | Browser එක load කරන දේ                                                                                                                                                               |
| Simple summary    | What’s really hanging on the hooks in the end, with all the numbers.                                                                                                                              | අන්තිමට ඇත්තටම කොකු වල එල්ලලා තියෙන දේ, අංක ඔක්කොමත් එක්ක.                                                                                                                                    |
| Like in real life | Like a packed bag: everything’s in it before you go.                                                                                                                                              | හරියට ලෑස්ති කරපු bag එකක් වගේ: යන්න කලින් ඔක්කොම ඇතුළේ.                                                                                                                                       |
| What it does      | Has all the rules, with their new names                                                                                                                                                           | Rules ඔක්කොම තියාගන්නවා, අලුත් නම් එක්ක                                                                                                                                                     |
| Talks to          | Penguins page; Lions page                                                                                                                                                                         | Penguins page; Lions page                                                                                                                                                            |
| Technical summary | Normal CSS files with the new names.                                                                                                                                                              | අලුත් නම් තියෙන සාමාන්‍ය CSS files.                                                                                                                                                       |
| How it works      | They can be split up, so that each page only loads its own rules and the shared ones. The order still counts: if two rules are equally exact, the later one wins. Rules that nobody uses stay in. | මේවා කඩන්න පුළුවන්, එතකොට හැම page එකක්ම load කරන්නේ තමන්ගේ rules යි බෙදාගන්න ඒවයි විතරයි. පිළිවෙළ තාමත් වැදගත්: rules දෙකක් එක තරමටම හරියටම නම්, පස්සේ එන එක දිනනවා. කවුරුත් ගන්නේ නැති rules ඒකේම ඉතුරු වෙනවා. |
| Responsibilities  | Give the browser all the rules it needs                                                                                                                                                           | Browser එකට ඕන rules ඔක්කොම දෙනවා                                                                                                                                                     |
| Inputs            | Rules from the build tool                                                                                                                                                                         | Build tool එකෙන් එන rules                                                                                                                                                             |
| Outputs           | The look of the pages                                                                                                                                                                             | Pages පේන විදිහ                                                                                                                                                                        |
| Examples          | title_17 is blue, title_42 is orange                                                                                                                                                              | title_17 නිල්, title_42 orange                                                                                                                                                         |
| Advantages        | Works in every browser                                                                                                                                                                            | හැම browser එකකම වැඩ                                                                                                                                                                 |
| Limitations       | Nobody throws away unused rules for you                                                                                                                                                           | කවුරුත් ගන්නේ නැති rules අයින් කරන්නේ නැහැ                                                                                                                                                   |
| Technologies      | CSS, CDN, browser cache                                                                                                                                                                           |                                                                                                                                                                                      |

### Penguins page (penguins)

|                   | English                                                                                                                                                                             | සිංහල                                                                                                                  |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Kind              | Website                                                                                                                                                                             | Website                                                                                                               |
| Simple summary    | The page with the penguin. It wants a blue title.                                                                                                                                   | Penguin ඉන්න page එක. ඒකට ඕන නිල් title එකක්.                                                                             |
| Like in real life | Like a child with a ticket in its hand: it knows exactly which jacket to ask for.                                                                                                   | හරියට අතේ ticket එකක් තියෙන ළමයෙක් වගේ: ඉල්ලන්න ඕන මොන jacket එකද කියලා හොඳටම දන්නවා.                                         |
| What it does      | Asks for its names; Shows the penguin and the title                                                                                                                                 | තමන්ගේ නම් ඉල්ලනවා; Penguin වයි title එකයි පෙන්නනවා                                                                         |
| Talks to          | Build tool; Finished CSS                                                                                                                                                            | Build tool; Finished CSS                                                                                              |
| Technical summary | A page whose code imports a module, and puts the names from its list into the HTML.                                                                                                 | Module එකක් import කරලා, ඒ list එකේ නම් HTML එකට දාන page එකක්.                                                          |
| How it works      | It only knows the short names. Through the lens in steps 3 and 4, you can see the real ones. If it asks for a name that isn’t there, it gets undefined, and that piece stays plain. | මේක දන්නේ කෙටි නම් විතරයි. Steps 3, 4 වලදී lens එකෙන් ඇත්ත නම් පේනවා. නැති නමක් ඉල්ලුවොත් ලැබෙන්නේ undefined, ඒ කෑල්ල නිකම්ම ඉතුරු වෙනවා. |
| Responsibilities  | Import its module; Put the right names on its pieces                                                                                                                                | තමන්ගේ module එක import කරනවා; කෑලි වලට හරි නම් දානවා                                                                     |
| Inputs            | Names from the build tool; The finished CSS                                                                                                                                         | Build tool එකෙන් එන නම්; Finished CSS එක                                                                                |
| Outputs           | The page that visitors see                                                                                                                                                          | Visitors ලට පේන page එක                                                                                               |
| Examples          | className={styles.title}                                                                                                                                                            | className={styles.title}                                                                                              |
| Advantages        | The code says which CSS it uses                                                                                                                                                     | මොන CSS එකද පාවිච්චි කරන්නේ කියලා code එකේම තියෙනවා                                                                         |
| Limitations       | A wrong name is easy to miss                                                                                                                                                        | වැරදි නමක් ලේසියෙන් අහු වෙන්නේ නැහැ                                                                                         |
| Technologies      | React, Vue, Next.js                                                                                                                                                                 |                                                                                                                       |

### Lions page (lions)

|                   | English                                                                                                                                                  | සිංහල                                                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Website                                                                                                                                                  | Website                                                                                                                       |
| Simple summary    | The page next door. It also has a title, but in orange.                                                                                                  | අල්ලපු page එක. ඒකෙත් title එකක් තියෙනවා, ඒත් orange.                                                                               |
| Like in real life | Like the child next to you, with the same jacket and a different ticket.                                                                                 | හරියට ඔයා ළඟ ඉන්න ළමයා වගේ: jacket එක ඒකමයි, ticket එක වෙන එකක්.                                                                  |
| What it does      | Asks for its names; Shows the lion and the title                                                                                                         | තමන්ගේ නම් ඉල්ලනවා; Lion වයි title එකයි පෙන්නනවා                                                                                    |
| Talks to          | Build tool; Finished CSS                                                                                                                                 | Build tool; Finished CSS                                                                                                      |
| Technical summary | The second page. It shows that the same short name is safe now.                                                                                          | දෙවෙනි page එක. එකම කෙටි නම වුණත් දැන් ප්‍රශ්නයක් නැහැ කියලා මේකෙන් පේනවා.                                                              |
| How it works      | It asks for “title” as well, but it imports another module, so it gets another name. In step 8, it’s an old page that moves over to a module bit by bit. | මේකත් “title” ඉල්ලනවා, ඒත් import කරන්නේ වෙන module එකක්, ඒ නිසා ලැබෙන්නේ වෙන නමක්. Step 8 දී මේක ටිකෙන් ටික module එකකට යන පරණ page එකක්. |
| Responsibilities  | Import its module; Put the right names on its pieces                                                                                                     | තමන්ගේ module එක import කරනවා; කෑලි වලට හරි නම් දානවා                                                                             |
| Inputs            | Names from the build tool; The finished CSS                                                                                                              | Build tool එකෙන් එන නම්; Finished CSS එක                                                                                        |
| Outputs           | The page that visitors see                                                                                                                               | Visitors ලට පේන page එක                                                                                                       |
| Examples          | class="title title_42", while it’s moving in                                                                                                             | class="title title_42", ගෙවදින අතරේ                                                                                            |
| Advantages        | Doesn’t notice when the penguins change something                                                                                                        | Penguins දෙයක් වෙනස් කළාට මේකට දැනෙන්නේ නැහැ                                                                                     |
| Limitations       | Plain tags such as p still get rules from everywhere                                                                                                     | p වගේ tags වලට තාමත් හැමතැනින්ම rules එනවා                                                                                       |
| Technologies      | React, Vue, Next.js                                                                                                                                      |                                                                                                                               |

## Words to know

| Term              | English                                                                                   | සිංහල                                                                      |
| ----------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Build tool        | A program that turns your code into the files that the browser loads.                     | ඔයාගේ code එකෙන් browser එක load කරන files හදන program එකක්.                |
| Class map         | The object you get from importing a CSS module: short names, and the real ones.           | CSS module එකක් import කළාම ලැබෙන object එක: කෙටි නමුයි, ඇත්ත නමුයි.             |
| Code splitting    | Each page only loads the code and the CSS that it needs.                                  | හැම page එකක්ම load කරන්නේ තමන්ට ඕන code එකයි CSS එකයි විතරයි.                   |
| composes          | A line in a CSS module that adds another class to this one.                               | CSS module එකක class එකකට තව class එකක් එකතු කරන පේළියක්.                     |
| CSS Modules       | A tool makes a name of its own out of each class name, for each file.                     | Tool එකක් හැම file එකකටම, හැම class නමකින්ම අලුත් නමක් හදන එක.                  |
| CSS variable      | A value with a name, such as --button-color. Rules can read it with var().                | නමක් තියෙන value එකක්, --button-color වගේ. Rules ඒක කියවන්නේ var() එකෙන්.       |
| Data attribute    | A note of your own on a piece of the page, such as data-part="title".                     | Page එකේ කෑල්ලකට ඔයාම දාන note එකක්, data-part="title" වගේ.                 |
| Global CSS        | Rules that count on every page that loads them, wherever the selector fits.               | Load කරන හැම page එකකම, selector එක ගැළපෙන හැමතැනටම වදින rules.            |
| Hash              | A short code worked out from something longer. The same thing always gives the same code. | දිග දෙයකින් ගණන් හදලා ගන්න කෙටි code එකක්. එකම දේ දුන්නොත් හැමදාම එන්නේ එකම code එක. |
| Legacy CSS        | Old rules that still work, but that nobody dares to touch.                                | තාම වැඩ කරන, ඒත් අල්ලන්න හැමෝම බය පරණ rules.                                 |
| Scope             | The part of the project or the page where a name or a rule counts.                        | නමක් නැත්නම් rule එකක් වදින, project එකේ හරි page එකේ හරි කෑල්ල.                  |
| Selector          | The beginning of a rule. It says which pieces of the page the rule is for.                | Rule එකක මුල් කෑල්ල. Page එකේ මොන කෑලි වලටද කියලා කියන්නේ ඒකෙන්.                  |
| Source order      | Which rule comes later in the CSS. It decides if everything else is equal.                | CSS එකේ පස්සේ එන්නේ මොන rule එකද කියන එක. අනිත් ඔක්කොම සමාන නම් තීරණය කරන්නේ ඒකෙන්. |
| Type declarations | A file that tells TypeScript which names there are. It isn’t part of the website.         | මොන නම් තියෙනවද කියලා TypeScript එකට කියන file එකක්. ඒක website එකට යන්නේ නැහැ. |
| undefined         | What JavaScript gives you when you ask for something that isn’t there.                    | නැති දෙයක් ඉල්ලුවම JavaScript එකෙන් ලැබෙන දේ.                                  |
| Unused CSS        | Rules that don’t fit anything on the pages any more.                                      | Pages වල තවත් මුකුත් එක්ක ගැළපෙන්නේ නැති rules.                                  |

## Message captions

| Message          | English                                    | සිංහල                                   |
| ---------------- | ------------------------------------------ | -------------------------------------- |
| plain-orange     | The lions’ rule: orange                    | Lions ගේ rule එක: orange               |
| both-plain       | Both rules, with the same name             | Rules දෙකම, නම එකයි                     |
| local-blue       | The penguins’ rule: blue                   | Penguins ගේ rule එක: නිල්                |
| local-orange     | The lions’ rule: orange                    | Lions ගේ rule එක: orange               |
| local-teal       | The penguins’ rule: green now              | Penguins ගේ rule එක: දැන් කොළ           |
| numbered         | Both rules, each with a number             | Rules දෙකම, එකකට අංකයක් ගානේ            |
| ask-penguins     | The penguins’ page asks for “title”        | Penguins page එක “title” ඉල්ලනවා        |
| ask-lions        | The lions’ page asks for “title”           | Lions page එක “title” ඉල්ලනවා           |
| ask-sale         | The penguins’ page asks for “sale”         | Penguins page එක “sale” ඉල්ලනවා         |
| ask-button       | The lions’ page asks for the shared button | Lions page එක බෙදාගන්න button එක ඉල්ලනවා |
| ask-titel        | The page asks for “titel”                  | Page එක “titel” ඉල්ලනවා                 |
| ticket-17        | The ticket: 17                             | Ticket එක: 17                          |
| ticket-42        | The ticket: 42                             | Ticket එක: 42                          |
| ticket-23        | The ticket: 23 now                         | Ticket එක: දැන් 23                      |
| ticket-31        | The ticket: 31 now                         | Ticket එක: දැන් 31                      |
| ticket-two       | One ticket, two numbers                    | එක ticket එකයි, අංක දෙකයි                |
| ticket-90        | The ticket: 90                             | Ticket එක: 90                          |
| ticket-nothing   | An empty ticket                            | හිස් ticket එකක්                          |
| ticket-both      | The old name and the new one               | පරණ නමයි අලුත් නමයි                        |
| shared-button    | The shared button: round and blue          | බෙදාගන්න button එක: රවුමුයි, නිල්            |
| composes         | The shared button, but in orange           | බෙදාගන්න button එකමයි, ඒත් orange         |
| shared-out       | The shared button first, then the sale     | මුලින් බෙදාගන්න button එක, පස්සේ sale       |
| tag-rule         | A rule for every paragraph                 | හැම ඡේදෙකටම rule එකක්                   |
| tag-out          | The rule for p, as it was                  | p එකේ rule එක, තිබුණ විදිහටම               |
| text-rule        | The same rule, with a name                 | ඒ rule එකමයි, ඒත් නමක් එක්ක                |
| text-out         | The rule, with its number                  | Rule එක, අංකයත් එක්ක                     |
| setting-use      | The button looks for a wish                | Button එක ඉල්ලීමක් තියෙනවද බලනවා           |
| setting-set      | The lions’ wish: orange                    | Lions ගේ ඉල්ලීම: orange                  |
| setting-out      | The button, with its setting               | Button එක, setting එකත් එක්ක             |
| split            | One shared file, and one for each page     | බෙදාගන්න file එකයි, page එකකට file එකකුයි  |
| split-clean      | The same files, without the banner         | ඒ files ම, banner එක නැතුව              |
| file-penguins    | What the penguins’ page loads              | Penguins page එක load කරන දේ           |
| file-lions       | What the lions’ page loads                 | Lions page එක load කරන දේ              |
| without-banner   | The rule for the banner is gone            | Banner එකේ rule එක අයින් වුණා             |
| half-out         | The old rule and the new one               | පරණ rule එකයි අලුත් එකයි                   |
| old-rest         | What’s left in the old file                | පරණ file එකේ ඉතුරු ටික                    |
| moved-out        | Only the new title now                     | දැන් අලුත් title එක විතරයි                  |
| types            | A list of the real names                   | ඇත්ත නම් වල list එකක්                     |
| copied           | A rule for a copied name                   | Copy කරපු නමකට rule එකක්                 |
| copied-out       | The title, and the line for it             | Title එකයි, ඒකට ඉරයි                     |
| new-out          | A new number, and a rule for the old one   | අලුත් අංකයකුයි, පරණ එකට rule එකකුයි          |
| hook             | A rule that goes by the sign               | Board එක බලන rule එකක්                  |
| hook-out         | A new number, and the sign as before       | අලුත් අංකයක්, board එක කලින් වගේමයි          |
| paint-blue       | The title is blue                          | Title එක නිල්                            |
| paint-orange     | The browser paints it orange               | Browser එක ඒක orange කරනවා             |
| paint-sale       | The button is round and orange             | Button එක රවුමුයි, orange                 |
| paint-round      | The button is round and blue               | Button එක රවුමුයි, නිල්                     |
| paint-teal       | The text is green                          | අකුරු කොළයි                               |
| paint-teal-title | The title is green                         | Title එක කොළයි                          |
| paint-ink        | The text is black again                    | අකුරු ආයෙත් කළුයි                           |
| paint-line       | The title gets a line                      | Title එකට ඉරක් වැටෙනවා                  |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge          | English                  | සිංහල                   |
| -------------- | ------------------------ | ---------------------- |
| my-title       | my title is blue ✓       | මගේ title එක නිල් ✓      |
| title-orange   | title? orange, please    | title? orange දෙන්න     |
| pass-on        | I just pass it all on    | මම ඔක්කොම යවනවා         |
| last-wins      | title twice? last wins   | title දෙකක්? අන්තිම එක    |
| pretty         | pretty! ✓                | හරි ලස්සනයි! ✓            |
| where-blue     | where’s my blue?         | මගේ නිල් එක කෝ?          |
| cloakroom      | now I’m a cloakroom      | දැන් මම cloakroom එකක්   |
| one-title      | one title, please        | title එකක්, please      |
| is-17          | that’s number 17         | ඒක අංක 17              |
| title-too      | I have a title, too      | මටත් title එකක් තියෙනවා   |
| is-42          | and that’s number 42     | මේක අංක 42             |
| no-fight       | 17 and 42 don’t fight ✓  | 17 යි 42 යි රණ්ඩු නැහැ ✓   |
| who-am-i       | and which one’s mine?    | ඉතින් මගේ එක මොකක්ද?      |
| ask-title      | what’s my title called?  | දැන් මගේ title එකේ නම?  |
| your-ticket    | here’s your ticket: 17   | මෙන්න ticket එක: 17     |
| i-am-17        | so that’s title_17       | ආ, ඒක title_17         |
| blue-again     | blue again ✓             | ආයෙත් නිල් ✓              |
| mine-too       | and mine?                | මගේ එක?                |
| ticket-42      | 42, there you go         | 42, මෙන්න               |
| still-orange   | and mine’s orange ✓      | මගේ එක orange ✓        |
| for-all        | one button for all       | හැමෝටම button එකක්      |
| but-orange     | that one, but in orange  | ඒකමයි, ඒත් orange        |
| both-numbers   | sale? that’s 18 and 90   | sale? ඒ 18 යි 90 යි      |
| two-names      | one button, two names    | button එකයි, නම් දෙකයි    |
| round-orange   | round and orange ✓       | රවුමුයි, orange ✓         |
| round-blue     | round and blue ✓         | රවුමුයි, නිල් ✓             |
| every-p        | p: make it green         | p: කොළ පාට කරන්න        |
| not-a-name     | p? that’s not a name     | p? ඒක නමක් නෙවෙයි        |
| p-stays        | then p stays p           | එහෙනම් p, p ම තමයි       |
| nice-green     | nice and green ✓         | ලස්සන කොළ පාටක් ✓        |
| why-green      | why’s my text green?     | මගේ අකුරු ඇයි කොළ?        |
| call-it-text   | then I’ll call it text   | එහෙනම් නම text          |
| is-19          | text? number 19!         | text? අංක 19!          |
| text-19        | and text_19 stays home   | text_19 ගෙදරමයි         |
| mine-again     | mine’s black again ✓     | මගේ එක ආයෙත් කළු ✓       |
| want-orange    | an orange one, please?   | orange එකක් පුළුවන්ද?      |
| you-choose     | you may choose my colour | මගේ පාට තෝරන්න          |
| choose-orange  | orange, then!            | එහෙනම් orange!          |
| asks-first     | is a colour set? take it | පාටක් දීලද? ඒක ගන්න       |
| as-i-like      | orange, as I like it ✓   | orange, මම කැමති විදිහ ✓  |
| not-touched    | mine’s still the same ✓  | මගේ එක එහෙමමයි ✓        |
| done-early     | done before you visit    | ඔයා එන්න කලින් ඉවරයි       |
| own-file       | a file for each page     | page එකකට file එකක්     |
| only-mine      | I only load what’s mine  | මම ගන්නේ මගේ ඒවා        |
| me-too         | me, too ✓                | මමත් ✓                  |
| who-needs      | who needs banner_20?     | banner_20 කාටද ඕන?     |
| might-need     | maybe someone does       | කාටහරි ඕන ඇති            |
| out-it-goes    | nobody! out it goes      | කාටවත් නැහැ! අයින් කරමු    |
| one-less       | one less to load ✓       | load කරන්න එකක් අඩුයි ✓    |
| old-file       | I’m the old file         | මම තමයි පරණ file එක     |
| old-no-numbers | old names: no numbers    | පරණ නම්: අංක නැහැ       |
| moving-in      | the title moves in here  | title එක මෙතනට එනවා    |
| still-wide     | orange, but so wide?!    | orange, ඒත් මෙච්චර පළල?! |
| both-names     | I’m wearing both names   | මට නම් දෙකම තියෙනවා      |
| title-gone     | then the old one goes    | එහෙනම් පරණ එක යනවා      |
| all-mine       | now it’s all mine ✓      | දැන් ඔක්කොම මගේ ✓        |
| menu-next      | menu, you’re next        | menu, ඊළඟට ඔයා         |
| ask-titel      | titel, please!           | titel එක දෙන්න!         |
| not-here       | not here. oh well        | එහෙම එකක් නැහැ. ඉතින්?    |
| no-ticket      | my ticket’s empty        | මගේ ticket එක හිස්       |
| no-class       | no name, no colour ✗     | නමක් නැහැ, පාටත් නැහැ ✗  |
| a-list         | here’s a list of names   | මෙන්න නම් list එක        |
| not-listed     | titel isn’t on the list! | titel, list එකේ නැහැ!  |
| oh-title       | oh! it’s title           | ආ! ඒක title            |
| gladly         | 17, there you go         | 17, මෙන්න               |
| blue-ok        | blue ✓                   | නිල් ✓                   |
| line-for-17    | title_17 gets a line     | title_17 ට ඉරක්         |
| party-line     | a line for the party ✓   | party එකට ඉරක් ✓        |
| now-green      | I’d like green better    | මම කොළ වලට කැමතියි       |
| is-23          | it’s new? then it’s 23   | අලුත්ද? එහෙනම් 23         |
| where-line     | where’s my line?         | මගේ ඉර කෝ?             |
| no-17          | 17? nobody there ✗       | 17? කවුරුත් නැහැ ✗        |
| a-sign         | I’ll wear a sign: title  | මම board එකක් දාගන්නම්    |
| by-sign        | then I’ll go by the sign | එහෙනම් board එක බලමු     |
| blue-after-all | blue after all           | නිල් ම හොඳයි              |
| is-31          | new again? then it’s 31  | ආයෙත් අලුත්ද? 31          |
| line-stays     | the line’s still there ✓ | ඉර තාම තියෙනවා ✓        |
