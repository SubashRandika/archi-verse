# CSS Architecture module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/css-architecture/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [css-architecture.md](css-architecture.md).

---

## Main path

## Who wins? · දිනන්නේ කවුද?

### 1. A small change, a big surprise · පොඩි වෙනසක්, ලොකු පුදුමයක්

**Watch:** Tomorrow, there’s a party for the penguins (“fish day! orange, please”). Kai finds the note for the buttons, and changes it (“orange, then!”). The browser reads the note and does what it says (“all buttons? all of them”). The penguins’ button is orange (“pretty! ✓”). But so is the lions’ button (“why me, too?!”).

**බලන්න:** හෙට penguins ට party එකක් (“මාළු දවස! orange දෙන්න”). Kai buttons ගැන තියෙන note එක හොයාගෙන වෙනස් කරනවා (“එහෙනම් orange!”). Browser එක note එක කියවලා, ඒ කියන දේම කරනවා (“buttons? ඔක්කොම!”). Penguins ගේ button එක orange (“හරි ලස්සනයි! ✓”). ඒත් lions ගේ button එකත් orange (“ඇයි මාවත්?!”).

#### Beginner

**In simple words**

A painter paints your house. They do exactly what’s on the notes. You only want the door of your room to be orange. But on the note, it says: “All doors: orange.” When you come home, every door is orange. Even the one to the bathroom!

**Like in real life**

You call “Children, come and eat!” Then all the children in the playground come, and not only yours.

**සරලව කිව්වොත්**

කෙනෙක් ඔයාගේ ගෙදර පාට කරනවා. එයා කරන්නේ notes වල තියෙන දේමයි. ඔයාට orange කරගන්න ඕන ඔයාගේ කාමරේ දොර විතරයි. ඒත් note එකේ තියෙන්නේ: “දොරවල් ඔක්කොම: orange.” ගෙදර එනකොට හැම දොරක්ම orange. නාන කාමරේ දොරත් එහෙමයි!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා කෑගහනවා “ළමයි, කන්න එන්න!” කියලා. එතකොට එන්නේ ඔයාගේ ළමයි විතරක් නෙවෙයි, playground එකේ ඉන්න ඔක්කොම.

#### Advanced

**How it works**

- **CSS is global.** A rule counts for everything its selector fits, on every page that loads it (general).
- **One file, two pages.** We changed one word in a shared file, and the button was orange on both pages (tried out).
- **You can’t see it in the rule.** .button doesn’t say who uses it. So people don’t dare to change it, and write a new rule instead (general).
- **That’s how CSS grows.** Every new rule can meet all the others. With 10 rules, there are 45 pairs, and with 1,000 rules, there are 499,500 (worked out). Most pairs never meet, but nobody knows which ones do (general).
- **That’s what CSS architecture is for:** a few agreements about names, places and order, so that you can guess what a change will do (general).

**Example**

_One word, two pages_

```
const css = { button: "blue" };
const pages = ["penguins", "lions"];
css.button = "orange";

pages.map(() => css.button);
// ["orange","orange"]
```

**මෙය වැඩ කරන හැටි**

- **CSS කියන්නේ global දෙයක්:** Rule එකක් load කරන හැම page එකකම, selector එක ගැළපෙන හැමදේටම ඒ rule එක වදිනවා (general).
- **File එකයි, pages දෙකයි:** දෙගොල්ලන්ම පාවිච්චි කරන file එකක එක වචනයක් වෙනස් කළා, pages දෙකේම button එක orange වුණා (try කරලා බැලුවා).
- **Rule එක දැක්කට ඒක පේන්නේ නැහැ:** .button එකෙන් කියන්නේ නැහැ කවුද ඒක පාවිච්චි කරන්නේ කියලා. ඒ නිසා මිනිස්සු ඒක වෙනස් කරන්න බයයි, ඒ වෙනුවට අලුත් rule එකක් ලියනවා (general).
- **CSS ලොකු වෙන්නේ එහෙමයි:** හැම අලුත් rule එකකටම අනිත් ඒවා ඔක්කොම එක්ක හැප්පෙන්න පුළුවන්. Rules 10ක් තියෙනකොට ජෝඩු 45යි, 1,000ක් තියෙනකොට 499,500යි (ගණන් හදලා). ගොඩක් ජෝඩු කවදාවත් හම්බ වෙන්නේ නැහැ, ඒත් හම්බ වෙන්නේ මොනවද කියලා කවුරුත් දන්නේ නැහැ (general).
- **CSS architecture එක තියෙන්නේ ඒකට:** නම්, තැන්, පිළිවෙළ ගැන එකඟ වෙච්ච දේවල් කීපයක්. එතකොට වෙනසකින් මොනවා වෙයිද කියලා කලින්ම හිතාගන්න පුළුවන් (general).

**උදාහරණය**

_වචන එකයි, pages දෙකයි_

```
const css = { button: "blue" };
const pages = ["penguins", "lions"];
css.button = "orange";

pages.map(() => css.button);
// ["orange","orange"]
```

_Words to know:_ Global CSS, Selector · _Message:_ A rule for all buttons: orange

---

### 2. The more exact note wins · හරියටම කියන note එක දිනනවා

**Watch:** All buttons are blue again. This time, Kai writes a second note (“only for the penguins”). Now there are two for the same button (“two notes fit”). Which one counts (“the more exact one wins”)? The penguins get their colour (“orange ✓”), and the lions keep theirs (“still blue ✓”). But Mia has another idea, and writes a note that’s just as exact (“no, teal!”). What now (“equal? the last one!”)? So the button is teal (“teal? well, all right”).

**බලන්න:** Buttons ඔක්කොම ආයෙත් නිල්. මේ පාර Kai දෙවෙනි note එකක් ලියනවා (“penguins ට විතරයි”). දැන් එකම button එකට notes දෙකයි (“notes දෙකක් ගැළපෙනවා”). බලන්නේ කොයි එකද (“හරියටම කියන එක දිනනවා”)? Penguins ට එයාලගේ පාට ලැබෙනවා (“orange ✓”), lions ගේ පාට එහෙමම තියෙනවා (“තාම නිල් ✓”). ඒත් Mia ට වෙන අදහසක්. ඒ තරමටම හරියටම කියන note එකක් ලියනවා (“නැහැ, teal!”). දැන් මොකද වෙන්නේ (“සමානද? අන්තිම එක!”)? ඉතින් button එක teal (“teal? හා, කමක් නැහැ”).

#### Beginner

**In simple words**

On one note, it says: “All doors: blue.” On another one: “The kitchen door: orange.” The painter thinks: the second one is more exact, so the kitchen door will be orange. And if two notes both say “the kitchen door”? Then the painter takes the one they read last.

**Like in real life**

At school, it says “Please walk.” But at the sports hall, it says “You may run here.” In the sports hall, you’re allowed to run.

**සරලව කිව්වොත්**

එක note එකක තියෙනවා: “දොරවල් ඔක්කොම: නිල්.” තව එකක තියෙනවා: “කුස්සියේ දොර: orange.” පාට කරන කෙනා හිතනවා: දෙවෙනි එක තමයි හරියටම කියන්නේ, ඒ නිසා කුස්සියේ දොර orange. Notes දෙකේම “කුස්සියේ දොර” කියලා තිබුණොත්? එතකොට ගන්නේ අන්තිමට කියවපු එක.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඉස්කෝලේ බිත්තියේ තියෙනවා “දුවන්න එපා” කියලා. ඒත් sports hall එකේ තියෙනවා “මෙතන දුවන්න පුළුවන්” කියලා. ඉතින් එතනදී දුවන්න පුළුවන්.

#### Advanced

**How it works**

- **How exact a selector is has a name:** specificity. The browser counts three things: ids, then classes, then tags. Things like :hover count as a class (MDN).
- **The first difference decides.** One id won against ten classes (tried out). It isn’t a sum: the browser compares one column after the other (MDN).
- **The exact one wins from anywhere.** .penguins .button was written before .button, and still won (tried out).
- **Only if it’s a tie, the last rule wins.** The order of the names in class="a b" made no difference (tried out).
- **:where() counts as nothing.** With an id inside, it still lost against one class (tried out). That’s good for CSS that others should be able to change easily (MDN).
- **A style attribute beats every selector.** It even won against an id (tried out).
- **All of this together is the cascade.** Step 3 and step 5 add two more questions, and the browser asks both of them before this one (MDN).

**Example**

_The first difference decides_

```
const a = [0, 2, 0]; // two classes
const b = [0, 1, 0]; // one class
const i = a.findIndex((n, k) =>
  n !== b[k]);

a[i] > b[i]; // true
```

**මෙය වැඩ කරන හැටි**

- **Selector එකක් කොච්චර හරියටම කියනවද කියන එකට නමක් තියෙනවා:** ඒ specificity. Browser එක ගණන් කරන්නේ තුනක්: ids, ඊට පස්සේ classes, ඊට පස්සේ tags. :hover වගේ ඒවා ගණන් ගන්නේ class එකක් විදිහට (MDN).
- **පළවෙනි වෙනසෙන් තීරණය වෙනවා:** එක id එකක් classes 10ක් පැරැද්දුවා (try කරලා බැලුවා). ඒක එකතු කරන ගාණක් නෙවෙයි: browser එක column එකින් එක සසඳනවා (MDN).
- **හරියටම කියන එක කොතන තිබුණත් දිනනවා:** .penguins .button ලියලා තිබුණේ .button වලට කලින්, ඒත් ඒක දිනුවා (try කරලා බැලුවා).
- **අන්තිම rule එක දිනන්නේ සමාන වුණොත් විතරයි:** class="a b" එකේ නම් තියෙන පිළිවෙළෙන් කිසිම වෙනසක් වුණේ නැහැ (try කරලා බැලුවා).
- **:where() ගණන් ගන්නේම නැහැ:** ඇතුළේ id එකක් තිබිලත්, එක class එකකට පැරදුණා (try කරලා බැලුවා). අනිත් අයට ලේසියෙන් වෙනස් කරන්න ඕන CSS වලට ඒක හොඳයි (MDN).
- **Style attribute එකක් හැම selector එකක්ම පරද්දනවා:** ඒක id එකකුත් පැරැද්දුවා (try කරලා බැලුවා).
- **මේ ඔක්කොම එකට cascade එක:** Step 3 යි step 5 යි තව ප්‍රශ්න දෙකක් එකතු කරනවා. Browser එක ඒ දෙකම අහන්නේ මේකට කලින් (MDN).

**උදාහරණය**

_පළවෙනි වෙනස තීරණය කරනවා_

```
const a = [0, 2, 0]; // two classes
const b = [0, 1, 0]; // one class
const i = a.findIndex((n, k) =>
  n !== b[k]);

a[i] > b[i]; // true
```

_Words to know:_ Specificity, Cascade, Source order · _Message:_ A rule only for the penguins’ button

---

### 3. Shouting · කෑගහන එක

**Watch:** Kai still wants orange, and tries a short note (“just make it orange”). But that doesn’t help (“that’s not exact enough”). So Kai gets loud (“ORANGE!!!”). And it works (“shouting wins”)! Then Mia sees the page, and shouts back (“TEAL!!!”). Now the browser is back where it started (“both shout? exact wins”). And the next one will have to shout, too (“it’s so loud in here”).

**බලන්න:** Kai ට තාම ඕන orange. ඉතින් කෙටි note එකක් දාලා බලනවා (“නිකම් orange කරන්නකෝ”). ඒත් ඒකෙන් වැඩක් නැහැ (“ඒක මදි, හරියටම කියන්න”). ඉතින් Kai සද්දෙන් කියනවා (“ORANGE!!!”). ඒක හරි ගියා (“කෑගහන එක දිනනවා”)! ඊට පස්සේ Mia page එක දැකලා ආපහු කෑගහනවා (“TEAL!!!”). දැන් browser එක ආයෙත් හිටපු තැනමයි (“දෙකම? හරියටම කියන එක”). ඊළඟට එන කෙනාටත් කෑගහන්න වෙනවා (“මෙතන මාර සද්දයක්”).

#### Beginner

**In simple words**

Your note says “orange”. The painter doesn’t take it. So you write in huge letters: “ORANGE!!!” Now they do. But then your brother writes: “GREEN!!!” Now there are two huge notes, and nobody reads the small ones any more. That’s no good!

**Like in real life**

When one person in a room gets loud, the others get louder, too. In the end, everybody shouts, and nobody understands anything.

**සරලව කිව්වොත්**

ඔයාගේ note එකේ තියෙනවා “orange” කියලා. පාට කරන කෙනා ඒක ගන්නේ නැහැ. ඉතින් ඔයා ලොකුම ලොකු අකුරින් ලියනවා: “ORANGE!!!” දැන් ගන්නවා. ඒත් මල්ලි ලියනවා: “කොළ!!!” දැන් ලොකු notes දෙකක්, පොඩි ඒවා කවුරුත් කියවන්නේ නැහැ. ඒක හරි නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කාමරේක එක්කෙනෙක් සද්දෙන් කතා කරනකොට අනිත් අයත් සද්දේ වැඩි කරනවා. අන්තිමට හැමෝම කෑගහනවා, කාටවත් මුකුත් තේරෙන්නේ නැහැ.

#### Advanced

**How it works**

- **!important goes first.** The helper with one class lost. With !important, it won against two classes, and even against a style attribute (tried out).
- **If both shout, it’s the same as before.** Then the more exact one won again (tried out). Nothing is solved, and both are harder to change now (general).
- **It’s a sign.** Somebody couldn’t change the other rule, or didn’t dare to (general).
- **Use it sparingly, if ever, and write down why** (MDN). This website uses it to calm down animations for people who want less motion (this app).
- **Helpers are a borderline case.** A rule such as hide should always win. Steps 5 and 6 show how that works without shouting.
- **Count them.** In this website’s finished CSS, !important is there 22 times. Many of those override a finished component (this app). So we’re not perfect, either.

**Example**

_Both shout, and exact wins again_

```
const rules = [
  { by: "Helpers", loud: 1, w: 1 },
  { by: "Parts", loud: 1, w: 2 },
];
const best = rules.toSorted((a, b) =>
  b.loud - a.loud || b.w - a.w)[0];

best.by; // "Parts"
```

**මෙය වැඩ කරන හැටි**

- **!important මුලින්ම බලනවා:** එක class එකක් තියෙන helper එක පැරදුණා. !important දැම්මම classes දෙකකුත්, style attribute එකකුත් පැරැද්දුවා (try කරලා බැලුවා).
- **දෙකම කෑගැහුවොත් කලින් වගේමයි:** එතකොට ආයෙත් දිනුවේ හරියටම කියන එක (try කරලා බැලුවා). මුකුත් විසඳුණේ නැහැ, දැන් දෙකම වෙනස් කරන්න කලින්ට වඩා අමාරුයි (general).
- **ඒක ලකුණක්:** කාටහරි අනිත් rule එක වෙනස් කරන්න බැරි වුණා, නැත්නම් බය හිතුණා (general).
- **පාවිච්චි කරනවා නම් ටිකයි, ඇයි කියලත් ලියන්න:** ඒක MDN එකෙත් කියනවා (MDN). මේ website එක ඒක ගන්නවා, වැඩිය movement ඕන නැති අයට animations අඩු කරන්න (මේ app එක).
- **Helpers කියන්නේ මැද තියෙන ඒවා:** hide වගේ rule එකක් හැමදාම දිනන්න ඕන. කෑගහන්නේ නැතුව ඒක කරන විදිහ step 5 යි 6 යි පෙන්නනවා.
- **ගණන් කරලා බලන්න:** මේ website එකේ හදලා ඉවර CSS වල !important 22 පාරක් තියෙනවා. ඒවා ගොඩක් හදලා දීපු component එකක් වෙනස් කරන ඒවා (මේ app එක). ඉතින් අපිත් perfect නැහැ.

**උදාහරණය**

_දෙන්නම කෑගහනවා, ආයෙත් හරියටම කියන එක_

```
const rules = [
  { by: "Helpers", loud: 1, w: 1 },
  { by: "Parts", loud: 1, w: 2 },
];
const best = rules.toSorted((a, b) =>
  b.loud - a.loud || b.w - a.w)[0];

best.by; // "Parts"
```

_Words to know:_ !important, Specificity · _Message:_ The helper shouts

---

## Rules that don’t fight · රණ්ඩු වෙන්නේ නැති rules

### 4. Names that belong together · එකට යන නම්

**Watch:** Enough! Kai throws the loud notes away, and starts again (“one name for each piece”). The lens shows them on the page (“every piece has a name”). Now, no note is more exact than the others (“all equally exact”). The penguins’ button also has the name for the sale (“sale: orange ✓”). The lions’ button doesn’t (“no sale: blue ✓”).

**බලන්න:** දැන් ඇති! Kai සද්දේ දාන notes අයින් කරලා මුල ඉඳන් පටන් ගන්නවා (“කෑල්ලකට එක නමයි”). Lens එකෙන් page එකේ නම් පේනවා (“හැම කෑල්ලකටම නමක්”). දැන් එක note එකක්වත් අනිත් එකට වඩා හරියටම කියන්නේ නැහැ (“ඔක්කොම සමානයි”). Penguins ගේ button එකට sale එකේ නමත් තියෙනවා (“sale: orange ✓”). Lions ගේ button එකට ඒක නැහැ (“sale නැහැ: නිල් ✓”).

#### Beginner

**In simple words**

You don’t write “the door next to the window behind the sofa” any more. You put a little sign on each door: “Kitchen”. “Bathroom”. And on the notes, you only write that name. Now every note is short, and the painter finds the right door at once.

**Like in real life**

At nursery, every coat hook has a picture. Yours is the duck. So nobody has to say “the third hook from the left”.

**සරලව කිව්වොත්**

“Sofa එක පිටිපස්සේ ජනේලේ ළඟ තියෙන දොර” කියලා ඔයා තවත් ලියන්නේ නැහැ. හැම දොරකම පොඩි board එකක් ගහනවා: “කුස්සිය”. “නාන කාමරේ”. Notes වල ලියන්නේ ඒ නම විතරයි. දැන් හැම note එකක්ම කෙටියි, පාට කරන කෙනාට හරි දොර එවෙලෙම හම්බ වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Nursery එකේ bag එල්ලන හැම තැනකම පින්තූරයක් තියෙනවා. ඔයාගේ එක තාරාවා. “වම් පැත්තෙන් තුන්වෙනි එක” කියලා කවුරුත් කියන්න ඕන නැහැ.

#### Advanced

**How it works**

- **One class for each piece, and one class in each rule.** Then all rules are equally exact, and it’s easy to see which one counts (general).
- **BEM is a well-known way to name them:** block, element, modifier. card is the block, card\_\_button a piece of it, and card\_\_button--sale a special version (general).
- **The special one comes later.** The button has both names. When we wrote the rule for the sale first, the button stayed blue (tried out).
- **Don’t describe the way there.** .note .title also changed the title of a tooltip inside the note. .note\_\_title only changed its own (tried out).
- **It’s only an agreement.** The browser doesn’t check the names. Two teams can still have the same idea. See step 7.
- **Long names have a price.** Some teams use a short list of ready-made classes instead. See Tailwind CSS.

**Example**

_How a BEM name is made_

```
const name = (b, e, m) =>
  b + (e ? "__" + e : "") +
  (m ? "--" + m : "");

name("card", "button");
// "card__button"
name("card", "button", "sale");
// "card__button--sale"
```

**මෙය වැඩ කරන හැටි**

- **හැම කෑල්ලකටම class එකයි, හැම rule එකකම class එකයි:** එතකොට rules ඔක්කොම සමානයි, දිනන්නේ කොයි එකද කියලා ලේසියෙන් පේනවා (general).
- **නම් දාන්න කවුරුත් දන්න විදිහක් තමයි BEM:** ඒ block, element, modifier. card කියන්නේ block එක, card\_\_button කියන්නේ ඒකේ කෑල්ලක්, card\_\_button--sale කියන්නේ විශේෂ එකක් (general).
- **විශේෂ එක පස්සේ එනවා:** Button එකට නම් දෙකම තියෙනවා. Sale එකේ rule එක මුලින් ලිව්වම button එක නිල් පාටටම තිබුණා (try කරලා බැලුවා).
- **එතනට යන පාර ලියන්න එපා:** .note .title එකෙන් note එක ඇතුළේ තිබුණ tooltip එකේ title එකත් වෙනස් වුණා. .note\_\_title වෙනස් කළේ තමන්ගේ එක විතරයි (try කරලා බැලුවා).
- **ඒක එකඟ වෙච්ච දෙයක් විතරයි:** Browser එක නම් check කරන්නේ නැහැ. Teams දෙකකට තාමත් එකම අදහස එන්න පුළුවන්. Step 7 බලන්න.
- **දිග නම් වලට ගාණක් ගෙවන්න වෙනවා:** සමහර teams ඒ වෙනුවට හදලා තියෙන classes වල කෙටි list එකක් ගන්නවා. Tailwind CSS බලන්න.

**උදාහරණය**

_BEM නමක් හැදෙන විදිහ_

```
const name = (b, e, m) =>
  b + (e ? "__" + e : "") +
  (m ? "--" + m : "");

name("card", "button");
// "card__button"
name("card", "button", "sale");
// "card__button--sale"
```

_Words to know:_ BEM, Specificity, Source order · _Message:_ One name for each piece

---

### 5. Boxes with an order · පිළිවෙළක් තියෙන පෙට්ටි

**Watch:** Somebody has written a very exact note for the basics, and it wins (“base is more exact”). The penguins aren’t happy (“where’s my orange?”). Kai doesn’t touch the note. Instead, all notes go into boxes with a number. The basics are number one (“box 1, at the bottom”). The parts are higher up (“box 3”). And the helpers are at the top (“box 4, on top”). From now on, the browser asks something else first (“first: which box?”). How exact a note is only counts inside a box (“only then: how exact?”). Box 3 is higher than box 1 (“orange again ✓”).

**බලන්න:** කවුරුහරි basics වලට ගොඩක් හරියටම කියන note එකක් ලියලා, ඒක දිනනවා (“base එක වඩා හරියටම”). Penguins සතුටින් නෙවෙයි (“මගේ orange එක කෝ?”). Kai ඒ note එක අල්ලන්නේ නැහැ. ඒ වෙනුවට notes ඔක්කොම අංක තියෙන පෙට්ටි වලට දානවා. Basics එක තමයි අංක එක (“පෙට්ටිය 1, යටම”). Parts ඊට උඩින් (“පෙට්ටිය 3”). Helpers උඩම (“පෙට්ටිය 4, උඩම”). දැන් ඉඳන් browser එක මුලින්ම අහන්නේ වෙන දෙයක් (“මුලින්: මොන පෙට්ටියද?”). Note එකක් කොච්චර හරියටම කියනවද කියලා බලන්නේ එකම පෙට්ටියක් ඇතුළේ විතරයි (“පස්සේ: හරියටම කීවද?”). පෙට්ටිය 3 තියෙන්නේ පෙට්ටිය 1 ට උඩින් (“ආයෙත් orange ✓”).

#### Beginner

**In simple words**

You get three boxes for your notes, and put a number on each. The painter always starts with the highest number. Is there a note for this door? Then that one counts, and they don’t even look in the other boxes. It doesn’t matter how long or how exact the notes down there are.

**Like in real life**

Mum says “You can have an ice cream.” Your little brother says “No, you can’t, not a strawberry one in a cone on a Tuesday!” That was very exact. But Mum counts first.

**සරලව කිව්වොත්**

ඔයාගේ notes වලට පෙට්ටි තුනක් ලැබෙනවා, ඔයා හැම එකකම අංකයක් ලියනවා. පාට කරන කෙනා හැමදාම පටන් ගන්නේ ලොකුම අංකෙන්. මේ දොරට note එකක් තියෙනවද? එහෙනම් ඒක තමයි, අනිත් පෙට්ටි බලන්නෙවත් නැහැ. යට තියෙන notes කොච්චර දිග වුණත්, කොච්චර හරියටම කිව්වත් වැඩක් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අම්මා කියනවා “Ice cream එකක් කන්න පුළුවන්” කියලා. මල්ලි කියනවා “බැහැ, අඟහරුවාදා cone එකක strawberry එකක් නම් බැහැ!” කියලා. ඒක හරියටම කිව්වා තමයි. ඒත් මුලින්ම අහන්නේ අම්මා කියන දේ.

#### Advanced

**How it works**

- **In CSS, a box is called a layer:** @layer base { … }. If two rules are in different layers, the later layer wins. It works in all big browsers since March 2022 (MDN).
- **The layer beats how exact a rule is.** One class in parts won against main .card button in base, and even against an id (tried out).
- **One line at the top gives the order:** @layer base, library, parts, helpers;. The last one is the strongest (MDN).
- **No layer is the highest place.** A rule outside won against an id in a layer (tried out). See the scenario “The library wins”.
- **With !important, it’s the other way round.** When both shouted, base won against parts (tried out). That way, a lower layer can protect what it really needs (MDN).
- **This website has layers, too:** theme, base, components and utilities, from Tailwind CSS. One rule is outside on purpose: Sinhala needs more space between its lines. It wins over the sizes from the utilities, with 1.8 instead of 1.38 to 1.6 (this app).

**Example**

_First the box, then how exact_

```
const order = ["base", "parts"];
const n = (r) => order.indexOf(r.at);
const rules = [
  { at: "base", w: 3 },
  { at: "parts", w: 1 },
].toSorted((a, b) =>
  n(b) - n(a) || b.w - a.w);

rules[0].at; // "parts"
```

**මෙය වැඩ කරන හැටි**

- **CSS වල පෙට්ටියකට කියන්නේ layer එකක් කියලා:** ලියන්නේ @layer base { … } කියලා. Rules දෙකක් layers දෙකක තියෙනවා නම්, දිනන්නේ පස්සේ එන layer එක. ඒක 2022 මාර්තු ඉඳන් ලොකු browsers ඔක්කොගෙම වැඩ (MDN).
- **කොච්චර හරියටමද කියන එකට වඩා layer එක ලොකුයි:** parts වල එක class එකක්, base වල main .card button එක පැරැද්දුවා, id එකකුත් පැරැද්දුවා (try කරලා බැලුවා).
- **පිළිවෙළ කියන්නේ උඩින්ම තියෙන එක පේළියක:** ඒක @layer base, library, parts, helpers;. බලවත්ම එක අන්තිම එක (MDN).
- **Layer එකක් නැති එක තමයි උඩම තැන:** එළියේ තිබුණ rule එකක්, layer එකක තිබුණ id එකක් පැරැද්දුවා (try කරලා බැලුවා). “Library එක දිනනවා” scenario එක බලන්න.
- **!important එක්ක ඒක අනිත් පැත්තට:** දෙකම කෑගැහුවම, base එක parts පැරැද්දුවා (try කරලා බැලුවා). ඒ නිසා යට layer එකකට ඇත්තටම ඕන දේ බේරගන්න පුළුවන් (MDN).
- **මේ website එකෙත් layers තියෙනවා:** ඒ theme, base, components, utilities. ඒවා එන්නේ Tailwind CSS වලින්. එක rule එකක් ඕනකමින්ම එළියේ තියලා තියෙනවා: සිංහල වලට පේළි අතර වැඩි ඉඩක් ඕන. ඒක utilities වල sizes පරද්දනවා, 1.38 ඉඳන් 1.6 වෙනුවට 1.8 (මේ app එක).

**උදාහරණය**

_මුලින් පෙට්ටිය, ඊට පස්සේ කොච්චර හරියටමද_

```
const order = ["base", "parts"];
const n = (r) => order.indexOf(r.at);
const rules = [
  { at: "base", w: 3 },
  { at: "parts", w: 1 },
].toSorted((a, b) =>
  n(b) - n(a) || b.w - a.w);

rules[0].at; // "parts"
```

_Words to know:_ Cascade layer, Cascade, Specificity · _Message:_ The rule for the sale, in the box for parts

---

### 6. What goes in which box? · මොන පෙට්ටියටද මොනවද දාන්නේ?

**Watch:** Four boxes, and a lot of notes. Where does each one go? At the bottom is what counts everywhere (“text, links, headings”). Then comes what Kai hasn’t written (“what others made”). Then the pieces of the zoo’s pages (“buttons, cards, menus”). And at the top are very small notes (“one little job each”). The penguins would like a wide button, only this once. The helper is in the highest box, so it’s enough to ask (“nobody has to shout”). Only this one button gets wider (“wide, only here ✓”).

**බලන්න:** පෙට්ටි හතරයි, notes ගොඩයි. එකින් එක යන්නේ කොහෙටද? යටම තියෙන්නේ හැමතැනටම වදින දේ (“text, links, headings”). ඊට පස්සේ Kai ලිව්වේ නැති ඒවා (“වෙන අය හදපු දේවල්”). ඊට පස්සේ zoo එකේ pages වල කෑලි (“buttons, cards, menus”). උඩම තියෙන්නේ හරිම පොඩි notes (“එකකට පොඩි වැඩයි”). Penguins ට පළල button එකක් ඕන, මේ පාර විතරයි. Helper එක ඉන්නේ උඩම පෙට්ටියේ, ඒ නිසා ඉල්ලුවම ඇති (“කෑගහන්න ඕන නැහැ”). පළල වෙන්නේ මේ එක button එක විතරයි (“පළලයි, මෙතන විතරයි ✓”).

#### Beginner

**In simple words**

You tidy up your notes. “All walls: white” goes to the bottom, because it’s for the whole house. “Kitchen cupboard: yellow” goes in the middle. And at the very top is a tiny note: “Leave this one open!” You only use it now and then. But when you do, it should really count.

**Like in real life**

You get dressed from the inside out. First the vest, then the jumper, then the jacket. If you put the vest on last, it looks funny.

**සරලව කිව්වොත්**

ඔයා notes අස් කරනවා. “බිත්ති ඔක්කොම: සුදු” යටට යනවා, ඒක මුළු ගෙදරටම නිසා. “කුස්සියේ අල්මාරිය: කහ” මැදට. උඩම තියෙන්නේ පුංචිම note එකක්: “මේක ඇරලා තියන්න!” ඒක ගන්නේ ඉඳලා හිටලා. ඒත් ගත්තම ඒක ඇත්තටම වදින්න ඕන.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා ඇඳුම් අඳින්නේ ඇතුළෙන් එළියට. මුලින් බැනියම, ඊට පස්සේ shirt එක, ඊට පස්සේ jacket එක. බැනියම අන්තිමට ඇන්දොත් හිනා යනවා.

#### Advanced

**How it works**

- **From “everywhere” to “only here”:** base rules for tags, then libraries, then your own parts, then helpers (general). One well-known form of this idea is ITCSS (general).
- **Base rules should be few and simple.** They’re for plain tags such as a or h1 (general).
- **A helper has to win.** Without layers, a card with two classes stayed visible, although it had the class hidden. With layers, it was gone (tried out).
- **Three times the same helpers?** Then it’s probably a new version of the part, such as card\_\_button--wide (general). If you have the same colours or distances again and again, see Design Tokens.
- **Keep the CSS near the part.** The rules for the card can be next to the card’s code. The layer says how strong they are, no matter where the file is (general).
- **You don’t need exactly four.** Three can be enough for a small site (general). What matters is that everybody knows the order.

**Example**

_The last box is the strongest_

```
const boxes = {
  base: "a, h1, p",
  library: "calendar.css",
  parts: ".card, .menu",
  helpers: ".hide, .wide",
};

Object.keys(boxes).at(-1);
// "helpers"
```

**මෙය වැඩ කරන හැටි**

- **“හැමතැනම” ඉඳන් “මෙතන විතරයි” වෙනකම්:** මුලින් tags වල base rules, ඊට පස්සේ libraries, ඔයාගේම parts, අන්තිමට helpers (general). මේ අදහසේ කවුරුත් දන්න විදිහක් තමයි ITCSS (general).
- **Base rules ටිකයි, සරලයි:** ඒවා a, h1 වගේ නිකම් tags වලට (general).
- **Helper එකක් දිනන්නම ඕන:** Layers නැතුව, classes දෙකක් තියෙන card එකක් hidden class එක තිබිලත් පේන්න තිබුණා. Layers එක්ක ඒක නැති වුණා (try කරලා බැලුවා).
- **එකම helpers තුන් පාරක්ද?** එහෙනම් ඒක ඒ part එකේ අලුත් විදිහක් වෙන්න ඇති. උදාහරණ: card\_\_button--wide (general). එකම colours, එකම ඉඩ ආයෙ ආයෙත් එනවා නම් Design Tokens බලන්න.
- **CSS එක part එක ළඟම තියන්න:** Card එකේ rules, card එකේ code එක ළඟම තියෙන්න පුළුවන්. File එක කොහේ තිබුණත්, කොච්චර බලවත්ද කියලා කියන්නේ layer එක (general).
- **හරියටම හතරක් ඕන නැහැ:** පොඩි site එකකට තුනක් ඇති වෙන්න පුළුවන් (general). වැදගත් දේ තමයි හැමෝම පිළිවෙළ දන්න එක.

**උදාහරණය**

_අන්තිම පෙට්ටිය තමයි බලවත්ම_

```
const boxes = {
  base: "a, h1, p",
  library: "calendar.css",
  parts: ".card, .menu",
  helpers: ".hide, .wide",
};

Object.keys(boxes).at(-1);
// "helpers"
```

_Words to know:_ Utility class, Cascade layer · _Message:_ A helper with one little job

---

## In a big project · ලොකු project එකක

### 7. Rules that stay at home · ගෙදරම ඉන්න rules

**Watch:** Two teams work on the zoo’s website now. Both have a header, and both have chosen the same name for it (“two notes for header”). Same box, equally exact (“header? the last one!”). The lions wrote theirs last (“orange, as I like it”). But the penguins have the same name on their page (“that’s not my header!”). So each note gets a fence (“a fence around each”). Now it only counts inside (“whose header? I see!”). The penguins have their colour back (“blue again ✓”), and the lions keep theirs (“still orange ✓”).

**බලන්න:** දැන් zoo එකේ website එකට teams දෙකක් වැඩ. දෙගොල්ලන්ටම header එකක් තියෙනවා, දෙගොල්ලොම ඒකට දීලා තියෙන්නේ එකම නම (“header ට notes දෙකක්”). පෙට්ටිය එකයි, හරියටම කියන තරමත් එකයි (“header? අන්තිම එක!”). අන්තිමට ලිව්වේ lions (“orange, මම කැමති විදිහ”). ඒත් penguins ගේ page එකෙත් තියෙන්නේ ඒ නමම (“ඒ මගේ header නෙවෙයි!”). ඉතින් හැම note එකකටම වැටක් ගහනවා (“එකකට එක වැටක්”). දැන් ඒක වදින්නේ ඇතුළට විතරයි (“කාගේ header එකද? හරි!”). Penguins ට ආපහු එයාලගේ පාට (“ආයෙත් නිල් ✓”), lions ගේ එකත් එහෙමම (“තාම orange ✓”).

#### Beginner

**In simple words**

In your room, there’s a “bed”. In your sister’s room, there’s a “bed”, too. The painter reads “bed: orange”, and paints both. So you write on the note: “Only in my room!” Now the door is like a fence. Your notes stay with you, and your sister’s stay with her.

**Like in real life**

There are two children called Sam in two classes. If the teacher calls “Sam!” in their own classroom, only one looks up.

**සරලව කිව්වොත්**

ඔයාගේ කාමරේ “ඇඳක්” තියෙනවා. අක්කගේ කාමරෙත් “ඇඳක්” තියෙනවා. පාට කරන කෙනා “ඇඳ: orange” කියලා කියවලා දෙකම පාට කරනවා. ඉතින් ඔයා note එකේ ලියනවා: “මගේ කාමරේ විතරයි!” දැන් දොර හරියට වැටක් වගේ. ඔයාගේ notes ඔයා ළඟ, අක්කගේ ඒවා අක්කා ළඟ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පන්ති දෙකක Sam කියලා ළමයි දෙන්නෙක් ඉන්නවා. Teacher තමන්ගේ පන්තියේ ඉඳන් “Sam!” කිව්වම ඔළුව උස්සන්නේ එක්කෙනයි.

#### Advanced

**How it works**

- **There are four kinds of fences.** They differ in who builds them, and how high they are:
- **An agreement.** With BEM, the team puts its name in front, such as lions-header. It costs nothing, but nobody checks it (general).
- **A tool.** CSS Modules makes a new name out of header for each file. Ours became .\_2Bsd-a_header and .FiIhAa_header (tried out). See CSS Modules and CSS-in-JS.
- **The browser, with @scope.** @scope (.penguins) only looks inside. With to (.slot), it even stops before a part that belongs to somebody else (tried out). It works in all big browsers since March 2026, so older ones don’t know it. And things that are inherited, such as a text colour, still get out (MDN). If two fences are inside each other, the nearer one wins. With .light p and .dark p, the last one won instead (tried out).
- **A wall: Shadow DOM.** A rule for p from outside didn’t get in. But the size of the text did, and so did a CSS variable (tried out). See Shadow DOM.
- **Choose the lowest fence that’s enough.** The higher it is, the harder it gets to change something from outside on purpose (general). If several apps share one page, see CSS Isolation.

**Example**

_A name of its own for each file_

```
const own = (file, name) =>
  `${name}_${file}`;

own("penguins", "header");
// "header_penguins"
own("lions", "header");
// "header_lions"
```

**මෙය වැඩ කරන හැටි**

- **වැටවල් වර්ග හතරක් තියෙනවා:** වෙනස තියෙන්නේ හදන්නේ කවුද, කොච්චර උසද කියන එකේ. මෙන්න ඒවා.
- **එකඟ වෙච්ච දෙයක්:** BEM එක්ක, team එක තමන්ගේ නම මුලට දානවා. උදාහරණ: lions-header. වියදමක් නැහැ, ඒත් කවුරුත් check කරන්නෙත් නැහැ (general).
- **Tool එකක්:** CSS Modules හැම file එකකටම header එකෙන් අලුත් නමක් හදනවා. අපේ ඒවා .\_2Bsd-a_header, .FiIhAa_header වුණා (try කරලා බැලුවා). CSS Modules යි CSS-in-JS යි බලන්න.
- **Browser එක, @scope එක්ක:** @scope (.penguins) බලන්නේ ඇතුළ විතරයි. to (.slot) දැම්මම, වෙන කෙනෙක්ගේ part එකකට කලින් නවතිනවා (try කරලා බැලුවා). ඒක 2026 මාර්තු ඉඳන් ලොකු browsers ඔක්කොගෙම වැඩ, ඉතින් පරණ ඒවා ඒක දන්නේ නැහැ. ඒ වගේම, inherit වෙන දේවල් තාමත් එළියට යනවා, උදාහරණ: text color (MDN). වැටක් ඇතුළේ තව වැටක් තිබුණොත් දිනන්නේ ළඟම එක. .light p, .dark p එක්ක නම් දිනුවේ අන්තිම එක (try කරලා බැලුවා).
- **තාප්පයක්, ඒ Shadow DOM:** p වලට එළියෙන් ආපු rule එකක් ඇතුළට ගියේ නැහැ. ඒත් text එකේ size එකයි CSS variable එකකුයි ඇතුළට ගියා (try කරලා බැලුවා). Shadow DOM බලන්න.
- **ඇති වෙන මිටිම වැට තෝරන්න:** උස වැඩි වෙන්න වැඩි වෙන්න, එළියෙන් ඕනකමින්ම දෙයක් වෙනස් කරන එක අමාරු වෙනවා (general). Apps කීපයක් එකම page එකේ නම් CSS Isolation බලන්න.

**උදාහරණය**

_හැම file එකකටම තමන්ගේම නමක්_

```
const own = (file, name) =>
  `${name}_${file}`;

own("penguins", "header");
// "header_penguins"
own("lions", "header");
// "header_lions"
```

_Words to know:_ Scope, CSS Modules, Shadow DOM · _Message:_ The same two rules, each with a fence

---

### 8. Tidying up an old page · පරණ page එකක් අස් කරනවා

**Watch:** The lions’ page is really old (“I’m from 2015”). Kai doesn’t throw it away. All its notes go into one more box, under all the others (“old notes? box 0!”). The page looks exactly the same (“same as ever ✓”). Now it gets its first new button (“a new button for you”). But it doesn’t show up (“an old note shouts!”). When notes shout, the lowest box wins, of all things. So Kai makes the old note quiet (“hush! no shouting”). And then it’s simple again (“box 3 beats box 0”). There it is (“my first new button ✓”). And the old notes for it can go (“72 fewer already ✓”).

**බලන්න:** Lions ගේ page එක ඇත්තටම පරණයි (“මම 2015 ඉඳන්”). Kai ඒක විසි කරන්නේ නැහැ. ඒකේ notes ඔක්කොම යන්නේ තව එක පෙට්ටියකට, අනිත් ඔක්කොටම යටින් (“පරණ notes? පෙට්ටිය 0!”). Page එක පේන්නේ කලින් විදිහටමයි (“කලින් වගේමයි ✓”). දැන් ඒකට පළවෙනි අලුත් button එක ලැබෙනවා (“ඔයාට අලුත් button එකක්”). ඒත් ඒක පේන්නේ නැහැ (“පරණ එකක් කෑගහනවා!”). Notes කෑගහනකොට දිනන්නේ යටම පෙට්ටිය, හිතාගන්න බැහැ නේද? ඉතින් Kai පරණ note එක නිශ්ශබ්ද කරනවා (“ෂ්ෂ්! කෑගහන්න එපා”). එතකොට ආයෙත් ලේසියි (“3 දිනුම්, 0 පැරදුම්”). මෙන්න ඒක (“මගේ පළවෙනි අලුත් එක ✓”). ඒකට තිබුණ පරණ notes දැන් අයින් කරන්න පුළුවන් (“දැනටමත් 72ක් අඩුයි ✓”).

#### Beginner

**In simple words**

Your toy box is a mess. If you tip it all out, you won’t be finished tonight! So you do it differently. The old box goes under the bed, and you put up a new shelf. Every day, you put one toy on the shelf. And one day, the box under the bed is empty.

**Like in real life**

When a road is repaired, they don’t close the whole town. They do one side first, and the cars use the other.

**සරලව කිව්වොත්**

ඔයාගේ toys පෙට්ටිය අවුල් ජාලයක්. ඔක්කොම බිමට දැම්මොත් අද රෑට ඉවර වෙන්නේ නැහැ! ඉතින් ඔයා වෙන විදිහකට කරනවා. පරණ පෙට්ටිය ඇඳ යටට දාලා අලුත් rack එකක් හයි කරනවා. හැමදාම එක toy එකක් rack එකට. දවසක ඇඳ යට පෙට්ටිය හිස් වෙනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

පාරක් හදනකොට මුළු town එකම වහන්නේ නැහැ. මුලින් එක පැත්තක් හදනවා, වාහන අනිත් පැත්තෙන් යනවා.

#### Advanced

**How it works**

- **A layer for everything old, at the very bottom.** The old rules still decide among themselves as before. In our test, nothing changed on the page (tried out). Check that first, before you change anything else.
- **Then every new rule wins,** even with one short class name (tried out). You don’t have to be more exact than the old ones any more.
- **Except against !important.** An old rule that shouted won, even when the new one shouted, too. That’s because the order of the layers turns around (tried out). So take the shouting out of the old rules first. If you can’t, one more layer below the old one can shout even louder (tried out).
- **What can go?** The browser can tell you which rules a page hasn’t used. Ours found the right one. But a rule for :hover was on the list as well, only because nobody had moved the mouse there (tried out). Menus, errors and other pages can be on it, too (general).
- **Small steps, and pictures.** Replace one part, compare it with a picture from before, and delete its old rules at the same time (general). See Visual Regression Testing.
- **Close the old box.** Let a linter complain if somebody adds a rule there, or a new !important (general). See Strangler Fig Pattern.

**Example**

_Shouting turns the order around_

```
const order = ["old", "parts"];
const winner = (loud) =>
  loud ? order[0] : order.at(-1);

winner(false); // "parts"
winner(true); // "old"
```

**මෙය වැඩ කරන හැටි**

- **පරණ ඔක්කොටම යටම layer එකක්:** පරණ rules එයාලා අතරේ තීරණය කරන්නේ කලින් විදිහටමයි. අපේ test එකේ page එකේ මුකුත් වෙනස් වුණේ නැහැ (try කරලා බැලුවා). වෙන දෙයක් වෙනස් කරන්න කලින් ඒක බලන්න.
- **එතකොට හැම අලුත් rule එකක්ම දිනනවා:** එක කෙටි class නමක් තිබුණත් ඇති (try කරලා බැලුවා). පරණ ඒවට වඩා හරියටම කියන්න තවත් ඕන නැහැ.
- **!important තියෙනවා නම් විතරක් නැහැ:** කෑගහපු පරණ rule එකක් දිනුවා, අලුත් එකත් කෑගැහුවත් එහෙමයි. ඒ layers වල පිළිවෙළ අනිත් පැත්තට හැරෙන නිසා (try කරලා බැලුවා). ඉතින් මුලින්ම පරණ rules වල කෑගැහිල්ල අයින් කරන්න. ඒක බැරි නම්, පරණ එකටත් යටින් තව layer එකකට ඊටත් සද්දෙන් කෑගහන්න පුළුවන් (try කරලා බැලුවා).
- **අයින් කරන්න පුළුවන් මොනවද?** Page එකක් පාවිච්චි නොකරපු rules මොනවද කියලා browser එකට කියන්න පුළුවන්. අපේ එක හරි එක හොයාගත්තා. ඒත් :hover rule එකකුත් list එකේ තිබුණා, කවුරුත් mouse එක එතනට ගෙනිච්චේ නැති නිසා විතරයි (try කරලා බැලුවා). Menus, errors, වෙන pages වල ඒවත් එතන තියෙන්න පුළුවන් (general).
- **පොඩි steps, ඒ එක්ක pictures:** එක part එකක් මාරු කරන්න, කලින් ගත්ත picture එකක් එක්ක සසඳන්න, ඒ වෙලාවෙම පරණ rules මකන්න (general). Visual Regression Testing බලන්න.
- **පරණ පෙට්ටිය වහන්න:** කවුරුහරි එතනට rule එකක් හරි, අලුත් !important එකක් හරි දැම්මොත් linter එකකට කියන්න දෙන්න (general). Strangler Fig Pattern බලන්න.

**උදාහරණය**

_කෑගැහුවම පිළිවෙළ අනිත් පැත්තට_

```
const order = ["old", "parts"];
const winner = (loud) =>
  loud ? order[0] : order.at(-1);

winner(false); // "parts"
winner(true); // "old"
```

_Words to know:_ Legacy CSS, Unused CSS, !important · _Message:_ All the old rules, in a box of their own

---

## Scenarios

## Scenario: The library wins · Library එක දිනනවා

Kai’s rules are in boxes, and the library’s aren’t. Guess which ones are stronger.

Kai ගේ rules තියෙන්නේ පෙට්ටි වල, library එකේ ඒවා එහෙම නැහැ. බලවත් කොයි ඒවද කියලා හිතන්න.

### 1. The grey button · අළු පාට button එක

**Watch:** The penguins get a calendar. Kai doesn’t build it, but takes one from a library (“here’s your calendar!”). Only its button should look like the zoo (“its button? orange”). That note is in box 3. But the browser has a surprise (“no box? that wins!”). The button is as grey as before (“why is it grey?”). Kai’s notes are in boxes, and the library’s aren’t (“not in a box ✗”).

**බලන්න:** Penguins ට calendar එකක් ලැබෙනවා. Kai ඒක හදන්නේ නැහැ, library එකකින් ගන්නවා (“මෙන්න ඔයාගේ calendar!”). ඒකේ button එක විතරක් zoo එක වගේ වෙන්න ඕන (“button එක? orange”). ඒ note එක තියෙන්නේ පෙට්ටිය 3 ඇතුළේ. ඒත් browser එක පුදුමයක් කරනවා (“පෙට්ටියක් නැද්ද? දිනුම්!”). Button එක කලින් වගේම අළු (“මේක ඇයි අළු?”). Kai ගේ notes තියෙන්නේ පෙට්ටි වල, library එකේ ඒවා එහෙම නැහැ (“පෙට්ටියක නැහැ ✗”).

#### Beginner

**In simple words**

You’ve sorted all your notes into boxes. Then a visitor comes, and puts a note on the table. The painter sees that one first. It’s right there on the table! So they take it, and don’t even open your boxes.

**Like in real life**

Everybody waits in the queue at the baker’s. One person just walks to the counter, and gets their bread first.

**සරලව කිව්වොත්**

ඔයා notes ඔක්කොම පෙට්ටි වලට අස් කරලා. එතකොට අමුත්තෙක් ඇවිත් මේසේ උඩ note එකක් තියනවා. පාට කරන කෙනා මුලින්ම දකින්නේ ඒක. ඒක මේසේ උඩමනේ! ඉතින් ඒක ගන්නවා, ඔයාගේ පෙට්ටි අරින්නෙවත් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bakery එකේ හැමෝම queue එකේ ඉන්නවා. එක්කෙනෙක් කෙළින්ම counter එකට ගිහින් මුලින්ම පාන් ගන්නවා.

#### Advanced

**How it works**

- **A rule without a layer beats every layer.** The library only had a simple rule for buttons, and it still won against our class in parts (tried out).
- **That’s on purpose.** So an old page can start to use layers, and its other rules still count (general). All normal rules in layers are weaker than the ones outside (MDN).
- **It often happens with the first layer.** You sort your own rules, and suddenly the library is stronger than you (general).
- **Shouting would work here,** but that’s how step 3 started.
- **Look it up in the developer tools.** They show which layer a rule comes from, and which ones lost (general).

**Example**

_Without a box, it’s on top_

```
const boxes = ["library", "parts"];
const rank = (box) => box
  ? boxes.indexOf(box)
  : boxes.length;

rank("parts"); // 1
rank(); // 2
```

**මෙය වැඩ කරන හැටි**

- **Layer එකක් නැති rule එකක් හැම layer එකක්ම පරද්දනවා:** Library එකේ තිබුණේ buttons වලට සරල rule එකක් විතරයි, ඒත් ඒක parts වල අපේ class එක පැරැද්දුවා (try කරලා බැලුවා).
- **ඒක ඕනකමින්ම හදලා තියෙන්නේ:** ඒ නිසා පරණ page එකකට layers පටන් ගන්න පුළුවන්, අනිත් rules තාමත් වදිනවා (general). Layers වල තියෙන සාමාන්‍ය rules ඔක්කොම එළියේ ඒවට වඩා දුර්වලයි (MDN).
- **ගොඩක් වෙලාවට ඒක වෙන්නේ පළවෙනි layer එකත් එක්ක:** ඔයා තමන්ගේ rules අස් කරනවා, එකපාරටම library එක ඔයාට වඩා බලවත් (general).
- **කෑගැහුවොත් මෙතන හරි යයි:** ඒත් step 3 පටන් ගත්තෙත් එහෙමයි.
- **Developer tools වලින් බලන්න:** Rule එකක් එන්නේ මොන layer එකෙන්ද, පැරදුණේ මොනවද කියලා ඒවයේ පේනවා (general).

**උදාහරණය**

_පෙට්ටියක් නැත්නම් උඩම_

```
const boxes = ["library", "parts"];
const rank = (box) => box
  ? boxes.indexOf(box)
  : boxes.length;

rank("parts"); // 1
rank(); // 2
```

_Words to know:_ Unlayered rule, Cascade layer · _Message:_ The library’s rule, without a box

---

### 2. A box for the library · Library එකට පෙට්ටියක්

**Watch:** Kai can’t change the library. But Kai can say where its notes go (“me? into box 2”). Now it’s easy for the browser (“box 3 beats box 2”). The calendar looks like a part of the zoo (“now it fits in ✓”).

**බලන්න:** Kai ට library එක වෙනස් කරන්න බැහැ. ඒත් ඒකේ notes යන්නේ කොහෙටද කියලා කියන්න පුළුවන් (“මමද? පෙට්ටිය 2 ට”). දැන් browser එකට ලේසියි (“3 දිනුම්, 2 පැරදුම්”). Calendar එක zoo එකේම කෑල්ලක් වගේ (“දැන් ගැළපෙනවා ✓”).

#### Beginner

**In simple words**

You say to the visitor: “Please put your note in this box here!” Now everything’s in a box again. The painter starts at the top, and your note is above the visitor’s. So yours counts.

**Like in real life**

Guests are welcome. But they take off their shoes at the door, like everybody else.

**සරලව කිව්වොත්**

ඔයා අමුත්තාට කියනවා: “අනේ ඔයාගේ note එක මේ පෙට්ටියට දාන්නකෝ!” දැන් ඔක්කොම ආයෙත් පෙට්ටි වල. පාට කරන කෙනා උඩින් පටන් ගන්නවා, ඔයාගේ note එක තියෙන්නේ අමුත්තාගේ එකට උඩින්. ඉතින් වදින්නේ ඔයාගේ එක.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අමුත්තෝ එනවට අපි කැමතියි. ඒත් අනිත් හැමෝම වගේ එයාලත් දොර ළඟ සපත්තු ගලවනවා.

#### Advanced

**How it works**

- **The layer is given when you load it:** @import url("calendar.css") layer(library);. After that, one class was enough for the orange button (tried out).
- **It has to be at the top.** Only @charset and lines such as @layer library, parts; may come before an @import (MDN).
- **A \<link> can’t do that.** It has no attribute for a layer (general).
- **Libraries can bring their own layers.** Then you only put them in the right order (general).
- **Watch out for its !important.** In a lower layer, it’s stronger than yours (MDN).
- **If there’s an official way, take that first,** such as a CSS variable or a setting (general). See Component Libraries.

**Example**

_Now every rule has a place_

```
const boxes = ["library", "parts"];
const rank = (box) =>
  boxes.indexOf(box);

rank("library"); // 0
rank("parts"); // 1
```

**මෙය වැඩ කරන හැටි**

- **Layer එක කියන්නේ load කරනකොට:** ලියන්නේ @import url("calendar.css") layer(library); කියලා. ඊට පස්සේ orange button එකට එක class එකක් ඇති වුණා (try කරලා බැලුවා).
- **ඒක උඩින්ම තියෙන්න ඕන:** @import එකකට කලින් එන්න පුළුවන් @charset යි @layer library, parts; වගේ පේළියි විතරයි (MDN).
- **\<link> එකකට ඒක බැහැ:** Layer එකකට ඒකේ attribute එකක් නැහැ (general).
- **Libraries වලට තමන්ගේම layers ගේන්න පුළුවන්:** එතකොට ඔයාට තියෙන්නේ ඒවා හරි පිළිවෙළට තියන්න විතරයි (general).
- **ඒකේ !important ගැන පරිස්සම් වෙන්න:** යට layer එකක ඒක ඔයාගේ එකට වඩා බලවත් (MDN).
- **හරියට දීලා තියෙන විදිහක් තියෙනවා නම් මුලින් ඒක:** උදාහරණ: CSS variable එකක්, setting එකක් (general). Component Libraries බලන්න.

**උදාහරණය**

_දැන් හැම rule එකකටම තැනක්_

```
const boxes = ["library", "parts"];
const rank = (box) =>
  boxes.indexOf(box);

rank("library"); // 0
rank("parts"); // 1
```

_Words to know:_ @import, Cascade layer · _Message:_ The library goes into a box

---

## Scenario: In another order · වෙන පිළිවෙළකට

The same two files, but they arrive the other way round. And the button changes.

Files දෙක එකමයි, ඒත් එන්නේ අනිත් පැත්තට. Button එකත් වෙනස් වෙනවා.

### 1. Who came first? · මුලින්ම ආවේ කවුද?

**Watch:** The penguins’ page loads two files. First the parts (“I’m here first”), then the helpers (“and I’m second”). Nobody has given the browser an order, so it goes by when they came (“later means stronger”). That works out well (“orange ✓”). On the lions’ page, the files arrive the other way round. The helpers are quicker (“this time, I’m first”), and the parts come after them (“then I’m second”). So the boxes get other numbers (“so parts are on top”). It’s the same button, and the same notes (“but I should be orange”).

**බලන්න:** Penguins ගේ page එක files දෙකක් load කරනවා. මුලින් parts (“මම තමයි පළවෙනියා”), ඊට පස්සේ helpers (“මම දෙවෙනියා”). කවුරුත් browser එකට පිළිවෙළක් කියලා නැහැ, ඒ නිසා බලන්නේ ආපු වෙලාව (“පස්සේ ආවොත් බලවත්”). ඒක හොඳට හරි යනවා (“orange ✓”). Lions ගේ page එකට files එන්නේ අනිත් පැත්තට. Helpers ඉක්මන් (“මේ පාර මම පළවෙනියා”), parts එන්නේ ඊට පස්සේ (“එහෙනම් මම දෙවෙනියා”). ඉතින් පෙට්ටි වලට ලැබෙන්නේ වෙන අංක (“ඉතින් parts උඩ”). Button එක එකයි, notes ටිකත් එකයි (“ඒත් මම orange වෙන්න ඕන”).

#### Beginner

**In simple words**

Your boxes don’t have numbers yet. The painter says: “I’ll just put them down as they come. The last one goes on top.” On Monday, the small box comes last. On Tuesday, the big one does. And so, on Tuesday, your house looks different. But you didn’t change a single note!

**Like in real life**

If you put your shoes on first and then your socks, it’s the same shoes and the same socks. But it doesn’t work.

**සරලව කිව්වොත්**

ඔයාගේ පෙට්ටි වල තාම අංක නැහැ. පාට කරන කෙනා කියනවා: “එන පිළිවෙළට මම තියන්නම්. අන්තිමට එන එක උඩට.” සඳුදා අන්තිමට එන්නේ පොඩි පෙට්ටිය. අඟහරුවාදා ලොකු එක. ඉතින් අඟහරුවාදා ඔයාගේ ගෙදර වෙනස්. ඒත් ඔයා එක note එකක්වත් වෙනස් කළේ නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා මුලින් සපත්තු දාලා ඊට පස්සේ මේස් දැම්මොත්, සපත්තුත් මේසුත් එකමයි. ඒත් ඒක හරි යන්නේ නැහැ.

#### Advanced

**How it works**

- **Without a given order, a layer’s place depends on when it first appears.** The first one is the weakest (MDN). When helpers came first, parts won (tried out).
- **It’s the same without layers.** Two rules that are equally exact, and the file that comes later wins (tried out).
- **How can the order change?** If each page only loads the CSS it needs, the order may depend on which page you opened first (general). See Code Splitting.
- **It’s hard to find,** because it works on your computer, and only fails on some ways through the website (general).

**Example**

_The last one to arrive wins_

```
const layers = new Set();
["helpers", "parts"].forEach((l) =>
  layers.add(l));

[...layers].at(-1); // "parts"
```

**මෙය වැඩ කරන හැටි**

- **පිළිවෙළක් දීලා නැත්නම්, layer එකක තැන තියෙන්නේ ඒක මුලින්ම ආපු වෙලාව අනුව:** පළවෙනි එක තමයි දුර්වලම එක (MDN). Helpers මුලින් ආවම දිනුවේ parts (try කරලා බැලුවා).
- **Layers නැතුවත් ඒකමයි:** Rules දෙකක් සමාන නම්, දිනන්නේ පස්සේ එන file එක (try කරලා බැලුවා).
- **පිළිවෙළ වෙනස් වෙන්නේ කොහොමද?** හැම page එකක්ම load කරන්නේ තමන්ට ඕන CSS විතරක් නම්, පිළිවෙළ රඳා පවතින්න පුළුවන් ඔයා මුලින්ම open කළේ මොන page එකද කියන එක මත (general). Code Splitting බලන්න.
- **හොයාගන්න අමාරුයි:** ඔයාගේ computer එකේ ඒක වැඩ, වැරදෙන්නේ website එකේ සමහර පාරවල් වලින් ගියොත් විතරයි (general).

**උදාහරණය**

_අන්තිමට ආපු එක දිනනවා_

```
const layers = new Set();
["helpers", "parts"].forEach((l) =>
  layers.add(l));

[...layers].at(-1); // "parts"
```

_Words to know:_ Source order, Code splitting · _Message:_ The file with the helpers

---

### 2. The order comes first · පිළිවෙළ මුලින්ම

**Watch:** This time, the browser asks before it starts (“tell me the order first”). Kai writes it down in one line, and that’s the first one to arrive (“helpers are 4. noted!”). Then the files come, and once again, the helpers are quicker (“I’m first again”). But now that doesn’t matter (“helpers? still 4 ✓”). And the lions have what they wanted (“orange ✓”).

**බලන්න:** මේ පාර browser එක පටන් ගන්න කලින් අහනවා (“මුලින් පිළිවෙළ කියන්න”). Kai ඒක එක පේළියකින් ලියනවා, මුලින්ම එන්නේ ඒ පේළිය (“helpers 4. ලියාගත්තා!”). ඊට පස්සේ files එනවා, මේ පාරත් helpers ඉක්මන් (“ආයෙත් මම පළවෙනියා”). ඒත් දැන් ඒකෙන් වෙනසක් නැහැ (“helpers? තාම 4 ✓”). Lions ට ඕන දේ ලැබුණා (“orange ✓”).

#### Beginner

**In simple words**

Before the painter comes, you write the numbers on the boxes. One, two, three, four. Now they can arrive in any order. The painter looks at the numbers, and puts them in the right place.

**Like in real life**

In the theatre, your seat has a number. It doesn’t matter if you come early or late: you sit in your place.

**සරලව කිව්වොත්**

පාට කරන කෙනා එන්න කලින් ඔයා පෙට්ටි වල අංක ලියනවා. එක, දෙක, තුන, හතර. දැන් ඒවා ඕන පිළිවෙළකට එන්න පුළුවන්. පාට කරන කෙනා අංකේ බලලා හරි තැනින් තියනවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Theatre එකේ ඔයාගේ seat එකට අංකයක් තියෙනවා. කලින් ආවත් පරක්කු වෙලා ආවත් ඔයා ඉඳගන්නේ ඔයාගේ තැන.

#### Advanced

**How it works**

- **One line, before everything else:** @layer base, library, parts, helpers;. After that, both orders gave the same result (tried out).
- **It has to come first.** At the end of the CSS, the same line changed nothing (tried out).
- **On every page.** So put it in the file that every page loads first, or right in the HTML (general).
- **Inside a layer, the order still counts.** Two parts shouldn’t set the same thing on the same piece (general).
- **A test can help.** Open the pages in different orders, and compare the pictures (general). See Visual Regression Testing.

**Example**

_The order was there before_

```
const layers = new Set(
  ["parts", "helpers"]);
["helpers", "parts"].forEach((l) =>
  layers.add(l));

[...layers].at(-1); // "helpers"
```

**මෙය වැඩ කරන හැටි**

- **ඔක්කොටම කලින් එක පේළියක්:** ඒක @layer base, library, parts, helpers;. ඊට පස්සේ පිළිවෙළ දෙකෙන්ම ආවේ එකම උත්තරේ (try කරලා බැලුවා).
- **ඒක මුලින්ම එන්න ඕන:** CSS එකේ අන්තිමට දැම්මම, ඒ පේළියෙන්ම මුකුත් වෙනස් වුණේ නැහැ (try කරලා බැලුවා).
- **හැම page එකකම තියෙන්න ඕන:** ඉතින් හැම page එකක්ම මුලින් load කරන file එකට ඒක දාන්න, නැත්නම් HTML එකටම දාන්න (general).
- **Layer එකක් ඇතුළේ පිළිවෙළ තාමත් වැදගත්:** Parts දෙකක් එකම කෑල්ලේ එකම දේ වෙනස් කරන්න හොඳ නැහැ (general).
- **Test එකක් උදව් වෙනවා:** Pages වෙන වෙන පිළිවෙළට open කරලා pictures සසඳන්න (general). Visual Regression Testing බලන්න.

**උදාහරණය**

_පිළිවෙළ කලින්ම තිබුණා_

```
const layers = new Set(
  ["parts", "helpers"]);
["helpers", "parts"].forEach((l) =>
  layers.add(l));

[...layers].at(-1); // "helpers"
```

_Words to know:_ Cascade layer, Source order · _Message:_ The order of the boxes, in one line

---

## Parts of the scene

### Helper rules (helpers)

|                   | English                                                                                                                                                                   | සිංහල                                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Utility classes                                                                                                                                                           | Utility classes                                                                                                                            |
| Simple summary    | Tiny notes that do one thing: “wide”, or “hide”.                                                                                                                          | එක දෙයක් විතරක් කරන පුංචි notes: “පළල”, නැත්නම් “හංගන්න”.                                                                                          |
| Like in real life | Like the little stickers in a book: one says “here”, and that’s all it does.                                                                                              | හරියට පොතක අලවන පොඩි stickers වගේ: එකක “මෙතන” කියලා තියෙනවා, ඒකේ වැඩේ එච්චරයි.                                                                   |
| What it does      | Changes one thing, in one place                                                                                                                                           | එක දෙයක්, එක තැනක වෙනස් කරනවා                                                                                                                |
| Talks to          | Browser                                                                                                                                                                   | Browser                                                                                                                                    |
| Technical summary | Classes with one job each, also called utilities. They’re in the highest layer.                                                                                           | එක වැඩක් විතරක් කරන classes. Utilities කියලත් කියනවා. ඒවා තියෙන්නේ උඩම layer එකේ.                                                                  |
| How it works      | You put the class on a piece of the page, next to its own name. The layer for helpers comes last, so a helper wins without !important, however exact the other rules are. | Page එකේ කෑල්ලක, ඒකේ නම ළඟින්ම class එක දානවා. Helpers වල layer එක අන්තිමට එන නිසා, අනිත් rules කොච්චර හරියටම කිව්වත්, !important නැතුව helper එක දිනනවා. |
| Responsibilities  | Do one little job each; Win over the parts                                                                                                                                | එකකට එක පොඩි වැඩක් කරනවා; Parts වලට වඩා දිනනවා                                                                                                |
| Inputs            | A class name in the HTML                                                                                                                                                  | HTML එකේ class නමක්                                                                                                                         |
| Outputs           | One property, such as the width                                                                                                                                           | එක property එකක්, උදාහරණ: පළල                                                                                                               |
| Examples          | .wide makes a button as wide as its card                                                                                                                                  | .wide එකෙන් button එකක් එයාගේ card එක තරම්ම පළල වෙනවා                                                                                         |
| Advantages        | No new rule for something you only need once                                                                                                                              | එක පාරක් විතරක් ඕන දේකට අලුත් rule එකක් ඕන නැහැ                                                                                                  |
| Limitations       | If you always use the same ones together, a part is missing                                                                                                               | හැමදාම එකටම ගන්නවා නම්, එතන part එකක් අඩුයි                                                                                                     |
| Technologies      | Tailwind CSS, UnoCSS, Bootstrap utilities                                                                                                                                 |                                                                                                                                            |

### Part rules (parts)

|                   | English                                                                                                                                                                           | සිංහල                                                                                                                                                     |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Component styles                                                                                                                                                                  | Component styles                                                                                                                                         |
| Simple summary    | The notes for buttons, cards and menus.                                                                                                                                           | Buttons, cards, menus ගැන notes.                                                                                                                         |
| Like in real life | Like the signs on the doors at home: “Kitchen”, “Bathroom”.                                                                                                                       | හරියට ගෙදර දොරවල් වල තියෙන boards වගේ: “කුස්සිය”, “නාන කාමරේ”.                                                                                                 |
| What it does      | Says how each piece looks                                                                                                                                                         | හැම කෑල්ලක්ම පේන්න ඕන කොහොමද කියලා කියනවා                                                                                                                     |
| Talks to          | Browser                                                                                                                                                                           | Browser                                                                                                                                                  |
| Technical summary | The rules for the parts of the pages, with one class for each piece.                                                                                                              | Pages වල parts වලට තියෙන rules. හැම කෑල්ලකටම class එකයි.                                                                                                    |
| How it works      | All rules are equally exact, because each has one class. A special version, such as the one for the sale, comes after the normal one. A fence keeps the names of two teams apart. | හැම rule එකකම තියෙන්නේ එක class එකක් නිසා, ඔක්කොම සමානයි. විශේෂ එකක් එන්නේ සාමාන්‍ය එකට පස්සේ, උදාහරණ: sale එකේ එක. Teams දෙකක නම් පැටලෙන්නේ නැති වෙන්න වැටක් උදව් වෙනවා. |
| Responsibilities  | Describe each piece once; Stay inside their own part                                                                                                                              | හැම කෑල්ලක්ම එක පාරක් විස්තර කරනවා; තමන්ගේ part එක ඇතුළේම ඉන්නවා                                                                                                 |
| Inputs            | Class names in the HTML; Values from the design tokens                                                                                                                            | HTML එකේ class නම්; Design tokens වලින් එන values                                                                                                           |
| Outputs           | The look of buttons, cards and menus                                                                                                                                              | Buttons, cards, menus පේන විදිහ                                                                                                                            |
| Examples          | card\_\_button, and card\_\_button--sale for the sale                                                                                                                             | card\_\_button, sale එකට card\_\_button--sale                                                                                                            |
| Advantages        | You can see from the name what a rule is for                                                                                                                                      | Rule එක මොකටද කියලා නමෙන්ම පේනවා                                                                                                                           |
| Limitations       | Without a fence, two teams can choose the same name                                                                                                                               | වැටක් නැත්නම්, teams දෙකකට එකම නම තෝරන්න පුළුවන්                                                                                                                |
| Technologies      | BEM, CSS Modules, Sass                                                                                                                                                            |                                                                                                                                                          |

### Library rules (library)

|                   | English                                                                                                                                                                                   | සිංහල                                                                                                                                                                              |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | CSS from a package                                                                                                                                                                        | CSS from a package                                                                                                                                                                |
| Simple summary    | Notes that came with something you got from somebody else.                                                                                                                                | වෙන කෙනෙක්ගෙන් ගත්ත දෙයක් එක්ක ආපු notes.                                                                                                                                               |
| Like in real life | Like the rules of a game you were given: somebody else wrote them.                                                                                                                        | හරියට ඔයාට තෑගි ලැබුණ game එකක නීති වගේ: ඒවා ලිව්වේ වෙන කෙනෙක්.                                                                                                                           |
| What it does      | Says how the borrowed pieces look                                                                                                                                                         | ඉල්ලගත්ත කෑලි පේන්නේ කොහොමද කියලා කියනවා                                                                                                                                                |
| Talks to          | Browser                                                                                                                                                                                   | Browser                                                                                                                                                                           |
| Technical summary | CSS from a package that you can’t change. You decide which layer it goes in.                                                                                                              | ඔයාට වෙනස් කරන්න බැරි package එකක CSS. ඒක යන layer එක තීරණය කරන්නේ ඔයා.                                                                                                                |
| How it works      | It comes with an update of the package, so you never edit it. If you load it with layer(library), your own parts and helpers win. Without a layer, it’s stronger than all of your layers. | Package එක update වෙනකොට ඒකත් අලුත් වෙනවා, ඒ නිසා ඒක කවදාවත් edit කරන්න එපා. layer(library) එක්ක load කළොත් ඔයාගේ parts, helpers දිනනවා. Layer එකක් නැත්නම්, ඔයාගේ layers ඔක්කොටම වඩා ඒක බලවත්. |
| Responsibilities  | Give a finished look to the borrowed pieces                                                                                                                                               | ඉල්ලගත්ත කෑලි වලට හදලා ඉවර look එකක් දෙනවා                                                                                                                                            |
| Inputs            | A package, such as a calendar                                                                                                                                                             | Package එකක්, උදාහරණ: calendar එකක්                                                                                                                                                 |
| Outputs           | The look of the calendar                                                                                                                                                                  | Calendar එක පේන විදිහ                                                                                                                                                               |
| Examples          | A calendar with a grey button                                                                                                                                                             | අළු button එකක් තියෙන calendar එකක්                                                                                                                                                   |
| Advantages        | It works right away, without any work on your side                                                                                                                                        | ඔයා මුකුත් කරන්නේ නැතුව එවෙලෙම වැඩ                                                                                                                                                     |
| Limitations       | Its !important is hard to beat, even from a higher layer                                                                                                                                  | උඩ layer එකකින් වුණත් ඒකේ !important පරද්දන්න අමාරුයි                                                                                                                                     |
| Technologies      | npm, @import, @layer                                                                                                                                                                      |                                                                                                                                                                                   |

### Base rules (base)

|                   | English                                                                                                                                                     | සිංහල                                                                                                                                                  |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Global styles                                                                                                                                               | Global styles                                                                                                                                         |
| Simple summary    | The notes for the whole house: “All walls: white.”                                                                                                          | මුළු ගෙදරටම තියෙන notes: “බිත්ති ඔක්කොම: සුදු.”                                                                                                                |
| Like in real life | Like the rules for everybody at school: “Please walk.”                                                                                                      | හරියට ඉස්කෝලේ හැමෝටම තියෙන නීති වගේ: “දුවන්න එපා.”                                                                                                           |
| What it does      | Says what counts everywhere                                                                                                                                 | හැමතැනටම වදින දේ කියනවා                                                                                                                                 |
| Talks to          | Browser                                                                                                                                                     | Browser                                                                                                                                               |
| Technical summary | Simple rules for plain tags. They’re in the lowest layer of the new CSS.                                                                                    | නිකම් tags වලට සරල rules. අලුත් CSS වල ඒවා තියෙන්නේ යටම layer එකේ.                                                                                          |
| How it works      | They give text, links and headings a common look. Everything else can change that easily. In step 8, all the old rules get a layer of their own below them. | Text, links, headings වලට එකම look එකක් දෙන්නේ ඒවා. අනිත් ඔක්කොටම ඒක ලේසියෙන් වෙනස් කරන්න පුළුවන්. Step 8 දී, පරණ rules ඔක්කොටම මේකටත් යටින් තමන්ගේම layer එකක් ලැබෙනවා. |
| Responsibilities  | Set a common start for all pages                                                                                                                            | Pages ඔක්කොටම එකම පටන් ගැන්මක් දෙනවා                                                                                                                      |
| Inputs            | Plain tags, such as a or h1                                                                                                                                 | නිකම් tags, උදාහරණ: a, h1                                                                                                                               |
| Outputs           | The look of text, links and headings                                                                                                                        | Text, links, headings පේන විදිහ                                                                                                                         |
| Examples          | All links are blue                                                                                                                                          | Links ඔක්කොම නිල්                                                                                                                                        |
| Advantages        | You only write it once                                                                                                                                      | ලියන්න ඕන එක පාරයි                                                                                                                                       |
| Limitations       | A change here shows up on every page                                                                                                                        | මෙතන වෙනසක් හැම page එකකම පේනවා                                                                                                                        |
| Technologies      | CSS, normalize.css, Tailwind’s Preflight                                                                                                                    |                                                                                                                                                       |

### Browser (browser)

|                   | English                                                                                                                                                                                    | සිංහල                                                                                                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | The cascade                                                                                                                                                                                | The cascade                                                                                                                                                                       |
| Simple summary    | The painter. They read all the notes, and decide which one counts.                                                                                                                         | පාට කරන කෙනා. Notes ඔක්කොම කියවලා, බලන්න ඕන කොයි එකද කියලා තීරණය කරනවා.                                                                                                                 |
| Like in real life | Like the referee in a game: they know the rules, and everybody listens to them.                                                                                                            | හරියට match එකක referee වගේ: එයා නීති දන්නවා, හැමෝම එයා කියන දේ අහනවා.                                                                                                                 |
| What it does      | Finds the notes that fit; Decides which one wins; Paints the page                                                                                                                          | ගැළපෙන notes හොයනවා; දිනන්නේ කොයි එකද කියලා තීරණය කරනවා; Page එක පාට කරනවා                                                                                                             |
| Talks to          | Penguins page; Lions page                                                                                                                                                                  | Penguins page; Lions page                                                                                                                                                         |
| Technical summary | It collects all rules that fit a piece of the page, and sorts them.                                                                                                                        | Page එකේ කෑල්ලකට ගැළපෙන rules ඔක්කොම එකතු කරලා පිළිවෙළට දානවා.                                                                                                                         |
| How it works      | It compares !important first, then the layer, then how exact the selector is, and last the order. The first difference decides. In step 7, a fence can also decide which rules fit at all. | මුලින්ම !important, ඊට පස්සේ layer එක, ඊට පස්සේ selector එක කොච්චර හරියටමද කියලා සසඳනවා, අන්තිමට පිළිවෙළ. පළවෙනි වෙනසෙන් තීරණය වෙනවා. Step 7 දී, rules වලින් ගැළපෙන්නේ මොනවද කියලා වැටකිනුත් තීරණය වෙනවා. |
| Responsibilities  | Find the winner for each property                                                                                                                                                          | හැම property එකකටම දිනන එක හොයනවා                                                                                                                                                  |
| Inputs            | All the rules that the page has loaded                                                                                                                                                     | Page එක load කරපු rules ඔක්කොම                                                                                                                                                      |
| Outputs           | One value for each property                                                                                                                                                                | හැම property එකකටම එක value එකක්                                                                                                                                                   |
| Examples          | 3 Parts wins over 1 Base                                                                                                                                                                   | 3 Parts දිනනවා, 1 Base පරදිනවා                                                                                                                                                      |
| Advantages        | It always decides the same way, so you can predict it                                                                                                                                      | හැමදාම තීරණය කරන්නේ එකම විදිහට, ඉතින් කලින්ම කියන්න පුළුවන්                                                                                                                                    |
| Limitations       | It doesn’t know which rule you meant                                                                                                                                                       | ඔයා හිතුවේ මොන rule එකද කියලා ඒක දන්නේ නැහැ                                                                                                                                           |
| Technologies      | Chrome, Firefox, Safari                                                                                                                                                                    |                                                                                                                                                                                   |

### Penguins page (penguins)

|                   | English                                                                                                                                                                       | සිංහල                                                                                                                                      |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Website                                                                                                                                                                       | Website                                                                                                                                   |
| Simple summary    | The page with the penguin. It’s having a party, and wants an orange button.                                                                                                   | Penguin ඉන්න page එක. එතන party එකක්, orange button එකක් ඕන.                                                                                 |
| Like in real life | Like your room: you’d like to choose the colours yourself.                                                                                                                    | හරියට ඔයාගේ කාමරේ වගේ: පාට තෝරන්න ඔයා කැමති ඔයාටම.                                                                                           |
| What it does      | Shows the penguin and the button for the tickets                                                                                                                              | Penguin වයි tickets ගන්න button එකයි පෙන්නනවා                                                                                                 |
| Talks to          | Browser                                                                                                                                                                       | Browser                                                                                                                                   |
| Technical summary | A page that shares its CSS with others.                                                                                                                                       | තමන්ගේ CSS අනිත් අයත් එක්ක බෙදාගන්න page එකක්.                                                                                                   |
| How it works      | Its pieces have class names, and the browser finds the rules for them. Through the lens in step 4, you can see the names. In one scenario, it gets a calendar from a library. | ඒකේ කෑලි වලට class නම් තියෙනවා, browser එක ඒවට rules හොයනවා. Step 4 දී lens එකෙන් නම් පේනවා. එක scenario එකක library එකකින් calendar එකක් ලැබෙනවා. |
| Responsibilities  | Give each piece the right class names                                                                                                                                         | හැම කෑල්ලකටම හරි class නම් දෙනවා                                                                                                             |
| Inputs            | The values that the browser has chosen                                                                                                                                        | Browser එක තෝරපු values                                                                                                                    |
| Outputs           | The page that visitors see                                                                                                                                                    | Visitors ලට පේන page එක                                                                                                                   |
| Examples          | class="card\_\_button card\_\_button--sale"                                                                                                                                   | class="card\_\_button card\_\_button--sale"                                                                                               |
| Advantages        | It doesn’t need any CSS of its own                                                                                                                                            | තමන්ගේම CSS මුකුත් ඕන නැහැ                                                                                                                    |
| Limitations       | What it changes in the shared CSS changes other pages, too                                                                                                                    | බෙදාගන්න CSS වල කරන වෙනසක් අනිත් pages වලටත් වදිනවා                                                                                             |
| Technologies      | HTML, React, Next.js                                                                                                                                                          |                                                                                                                                           |

### Lions page (lions)

|                   | English                                                                                                                                   | සිංහල                                                                                                       |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Kind              | Website                                                                                                                                   | Website                                                                                                    |
| Simple summary    | The page next door. It often gets something it didn’t ask for.                                                                            | අල්ලපු page එක. ඉල්ලුවේ නැති දේවල් ඒකට ගොඩක් වෙලාවට ලැබෙනවා.                                                      |
| Like in real life | Like a neighbour who hears your music, whether they want to or not.                                                                       | හරියට ඔයාගේ music ඇහෙන අල්ලපු ගෙදර කෙනා වගේ: ඕන වුණත් නැතත් ඇහෙනවා.                                              |
| What it does      | Shows the lion and the button for the tickets                                                                                             | Lion වයි tickets ගන්න button එකයි පෙන්නනවා                                                                     |
| Talks to          | Browser                                                                                                                                   | Browser                                                                                                    |
| Technical summary | The second page with the same CSS. It shows what a change does somewhere else.                                                            | ඒ CSS එකම තියෙන දෙවෙනි page එක. වෙනසකින් වෙන තැනකට වෙන දේ මේකෙන් පේනවා.                                         |
| How it works      | It loads the same rules as the Penguins page, but not always in the same order. In step 8, it’s an old page that gets renewed bit by bit. | Penguins page එකේ rules ම load කරනවා, ඒත් හැමදාම ඒ පිළිවෙළට නෙවෙයි. Step 8 දී මේක ටිකෙන් ටික අලුත් කරන පරණ page එකක්. |
| Responsibilities  | Stay as it is when others change something                                                                                                | අනිත් අය දෙයක් වෙනස් කරද්දී තිබුණ විදිහටම ඉන්නවා                                                                      |
| Inputs            | The values that the browser has chosen                                                                                                    | Browser එක තෝරපු values                                                                                     |
| Outputs           | The page that visitors see                                                                                                                | Visitors ලට පේන page එක                                                                                    |
| Examples          | class="card\_\_button"                                                                                                                    | class="card\_\_button"                                                                                     |
| Advantages        | It gets every improvement of the shared CSS                                                                                               | බෙදාගන්න CSS වල හැම හොඳ වෙනසක්ම ලැබෙනවා                                                                      |
| Limitations       | It gets every mistake as well                                                                                                             | හැම වැරැද්දකුත් ලැබෙනවා                                                                                       |
| Technologies      | HTML, React, Next.js                                                                                                                      |                                                                                                            |

## Words to know

| Term           | English                                                                            | සිංහල                                                                             |
| -------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| BEM            | A way to name classes: block, element, modifier. For example card\_\_button--sale. | Classes වලට නම් දාන විදිහක්: block, element, modifier. උදාහරණ: card\_\_button--sale. |
| Cascade        | The order in which the browser asks its questions to find the rule that wins.      | දිනන rule එක හොයාගන්න browser එක ප්‍රශ්න අහන පිළිවෙළ.                                  |
| Cascade layer  | A box for CSS rules, made with @layer. Later boxes win over earlier ones.          | CSS rules දාන පෙට්ටියක්, හදන්නේ @layer එකෙන්. පස්සේ එන පෙට්ටි කලින් ඒවා පරද්දනවා.           |
| Code splitting | Each page only loads the code and the CSS that it needs.                           | හැම page එකක්ම load කරන්නේ තමන්ට ඕන code එකයි CSS එකයි විතරයි.                          |
| CSS Modules    | A tool makes a name of its own out of each class name, for each file.              | Tool එකක් හැම file එකකටම, හැම class නමකින්ම අලුත් නමක් හදන එක.                         |
| Global CSS     | Rules that count on every page that loads them, wherever the selector fits.        | Load කරන හැම page එකකම, selector එක ගැළපෙන හැමතැනටම වදින rules.                   |
| @import        | A line that loads another CSS file. It can also say which layer it goes in.        | තව CSS file එකක් load කරන පේළියක්. ඒක යන layer එකත් කියන්න පුළුවන්.                       |
| !important     | A mark on a rule that lets it win over all rules without that mark.                | Rule එකක දාන ලකුණක්. ඒ ලකුණ නැති rules ඔක්කොම ඒක පරද්දනවා.                             |
| Legacy CSS     | Old rules that still work, but that nobody dares to touch.                         | තාම වැඩ කරන, ඒත් අල්ලන්න හැමෝම බය පරණ rules.                                        |
| Scope          | The part of the page where a rule counts. In CSS, @scope sets it.                  | Rule එකක් වදින, page එකේ කෑල්ල. CSS වල ඒක කියන්නේ @scope එකෙන්.                        |
| Selector       | The beginning of a rule. It says which pieces of the page the rule is for.         | Rule එකක මුල් කෑල්ල. Page එකේ මොන කෑලි වලටද කියලා කියන්නේ ඒකෙන්.                         |
| Shadow DOM     | A closed part of the page. Rules from outside don’t get in.                        | Page එකේ වහලා තියෙන කෑල්ලක්. එළියේ rules ඇතුළට යන්නේ නැහැ.                             |
| Source order   | Which rule comes later in the CSS. It decides if everything else is equal.         | CSS එකේ පස්සේ එන්නේ මොන rule එකද කියන එක. අනිත් ඔක්කොම සමාන නම් තීරණය කරන්නේ ඒකෙන්.        |
| Specificity    | How exact a selector is: how many ids, classes and tags it has, in this order.     | Selector එකක් කොච්චර හරියටම කියනවද කියන එක: ids, classes, tags කීයක්ද, ඒ පිළිවෙළටම.       |
| Unlayered rule | A rule that isn’t in any layer. It wins over all layers.                           | මොනම layer එකකවත් නැති rule එකක්. ඒක layers ඔක්කොම පරද්දනවා.                          |
| Unused CSS     | Rules that don’t fit anything on the pages any more.                               | Pages වල තවත් මුකුත් එක්ක ගැළපෙන්නේ නැති rules.                                         |
| Utility class  | A class with one little job, such as “wide” or “hide”. Also called a helper.       | එක පොඩි වැඩක් තියෙන class එකක්. උදාහරණ: “පළල”, “හංගන්න”. Helper කියලත් කියනවා.           |

## Message captions

| Message         | English                                        | සිංහල                                   |
| --------------- | ---------------------------------------------- | -------------------------------------- |
| all-blue        | A rule for all buttons: blue                   | Buttons ඔක්කොටම rule එකක්: නිල්            |
| all-orange      | A rule for all buttons: orange                 | Buttons ඔක්කොටම rule එකක්: orange        |
| penguins-orange | A rule only for the penguins’ button           | Penguins ගේ button එකට විතරක් rule එකක්   |
| penguins-teal   | Mia’s rule, just as exact                      | Mia ගේ rule එක, ඒකත් ඒ තරමටම හරියටම      |
| helper-orange   | A helper: orange                               | Helper එකක්: orange                     |
| helper-loud     | The helper shouts                              | Helper එක කෑගහනවා                      |
| parts-loud      | Mia’s rule shouts back                         | Mia ගේ rule එක ආපහු කෑගහනවා             |
| card-names      | One name for each piece                        | හැම කෑල්ලකටම එක නමක්                     |
| base-exact      | A very exact rule for the basics               | Basics වලට, ගොඩක් හරියටම කියන rule එකක්    |
| in-parts        | The rule for the sale, in the box for parts    | Sale එකේ rule එක, parts පෙට්ටියේ         |
| in-base         | The very exact rule, in the box for the basics | ගොඩක් හරියටම කියන rule එක, basics පෙට්ටියේ  |
| wide            | A helper with one little job                   | එක පොඩි වැඩක් තියෙන helper එකක්            |
| two-headers     | Two rules with the same name                   | එකම නම තියෙන rules දෙකක්                 |
| scoped          | The same two rules, each with a fence          | ඒ rules දෙකම, එකකට එක වැටක් එක්ක         |
| old-layer       | All the old rules, in a box of their own       | පරණ rules ඔක්කොම තමන්ගේම පෙට්ටියක          |
| new-button      | The rule for the new button                    | අලුත් button එකේ rule එක                 |
| dates           | Kai’s rule for the calendar’s button           | Calendar එකේ button එකට Kai ගේ rule එක |
| library-loose   | The library’s rule, without a box              | Library එකේ rule එක, පෙට්ටියක් නැතුව       |
| library-layer   | The library goes into a box                    | Library එක පෙට්ටියකට යනවා                |
| parts-file      | The file with the parts                        | Parts තියෙන file එක                     |
| helpers-file    | The file with the helpers                      | Helpers තියෙන file එක                   |
| order           | The order of the boxes, in one line            | පෙට්ටි වල පිළිවෙළ, එක පේළියකින්               |
| paint-blue      | The browser paints it blue                     | Browser එක නිල් පාට කරනවා                |
| paint-orange    | The browser paints it orange                   | Browser එක orange පාට කරනවා            |
| paint-teal      | The browser paints it teal                     | Browser එක teal පාට කරනවා              |
| paint-grey      | The browser paints it grey                     | Browser එක අළු පාට කරනවා                |
| paint-brown     | The browser paints it brown, as before         | Browser එක කලින් වගේම දුඹුරු පාට කරනවා      |
| paint-wide      | The browser makes it wide                      | Browser එක ඒක පළල කරනවා                |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge            | English                  | සිංහල                  |
| ---------------- | ------------------------ | --------------------- |
| fish-day         | fish day! orange, please | මාළු දවස! orange දෙන්න  |
| orange-then      | orange, then!            | එහෙනම් orange!         |
| who-is-meant     | all buttons? all of them | buttons? ඔක්කොම!       |
| pretty           | pretty! ✓                | හරි ලස්සනයි! ✓           |
| why-me           | why me, too?!            | ඇයි මාවත්?!             |
| only-penguins    | only for the penguins    | penguins ට විතරයි       |
| two-fit          | two notes fit            | notes දෙකක් ගැළපෙනවා   |
| exact-wins       | the more exact one wins  | හරියටම කියන එක දිනනවා    |
| orange-ok        | orange ✓                 | orange ✓              |
| still-blue       | still blue ✓             | තාම නිල් ✓              |
| teal-please      | no, teal!                | නැහැ, teal!           |
| last-wins        | equal? the last one!     | සමානද? අන්තිම එක!       |
| teal-now         | teal? well, all right    | teal? හා, කමක් නැහැ    |
| quick-one        | just make it orange      | නිකම් orange කරන්නකෝ     |
| not-exact        | that’s not exact enough  | ඒක මදි, හරියටම කියන්න     |
| loud-orange      | ORANGE!!!                | ORANGE!!!             |
| shouting-wins    | shouting wins            | කෑගහන එක දිනනවා        |
| loud-teal        | TEAL!!!                  | TEAL!!!               |
| both-shout       | both shout? exact wins   | දෙකම? හරියටම කියන එක    |
| so-loud          | it’s so loud in here     | මෙතන මාර සද්දයක්        |
| one-name         | one name for each piece  | කෑල්ලකට එක නමයි         |
| has-names        | every piece has a name   | හැම කෑල්ලකටම නමක්       |
| equal-names      | all equally exact        | ඔක්කොම සමානයි           |
| sale             | sale: orange ✓           | sale: orange ✓        |
| no-sale          | no sale: blue ✓          | sale නැහැ: නිල් ✓       |
| base-more-exact  | base is more exact       | base එක වඩා හරියටම     |
| where-orange     | where’s my orange?       | මගේ orange එක කෝ?     |
| box-1            | box 1, at the bottom     | පෙට්ටිය 1, යටම          |
| box-3            | box 3                    | පෙට්ටිය 3               |
| box-4            | box 4, on top            | පෙට්ටිය 4, උඩම          |
| which-box        | first: which box?        | මුලින්: මොන පෙට්ටියද?      |
| then-exact       | only then: how exact?    | පස්සේ: හරියටම කීවද?      |
| orange-again     | orange again ✓           | ආයෙත් orange ✓         |
| for-tags         | text, links, headings    | text, links, headings |
| from-others      | what others made         | වෙන අය හදපු දේවල්       |
| for-pieces       | buttons, cards, menus    | buttons, cards, menus |
| one-job          | one little job each      | එකකට පොඩි වැඩයි         |
| nobody-shouts    | nobody has to shout      | කෑගහන්න ඕන නැහැ        |
| wide-here        | wide, only here ✓        | පළලයි, මෙතන විතරයි ✓     |
| two-headers      | two notes for header     | header ට notes දෙකක්   |
| last-header      | header? the last one!    | header? අන්තිම එක!      |
| as-i-like        | orange, as I like it     | orange, මම කැමති විදිහ   |
| not-mine         | that’s not my header!    | ඒ මගේ header නෙවෙයි!   |
| a-fence          | a fence around each      | එකකට එක වැටක්          |
| whose-header     | whose header? I see!     | කාගේ header එකද? හරි!  |
| blue-again       | blue again ✓             | ආයෙත් නිල් ✓             |
| still-orange     | still orange ✓           | තාම orange ✓          |
| from-2015        | I’m from 2015            | මම 2015 ඉඳන්           |
| box-0            | old notes? box 0!        | පරණ notes? පෙට්ටිය 0!   |
| same-as-ever     | same as ever ✓           | කලින් වගේමයි ✓           |
| new-button       | a new button for you     | ඔයාට අලුත් button එකක්   |
| old-shouts       | an old note shouts!      | පරණ එකක් කෑගහනවා!      |
| hush             | hush! no shouting        | ෂ්ෂ්! කෑගහන්න එපා        |
| three-beats-zero | box 3 beats box 0        | 3 දිනුම්, 0 පැරදුම්        |
| first-new        | my first new button ✓    | මගේ පළවෙනි අලුත් එක ✓    |
| piece-by-piece   | 72 fewer already ✓       | දැනටමත් 72ක් අඩුයි ✓      |
| your-calendar    | here’s your calendar!    | මෙන්න ඔයාගේ calendar!  |
| dates-orange     | its button? orange       | button එක? orange     |
| loose-wins       | no box? that wins!       | පෙට්ටියක් නැද්ද? දිනුම්!     |
| why-grey         | why is it grey?          | මේක ඇයි අළු?            |
| no-box           | not in a box ✗           | පෙට්ටියක නැහැ ✗         |
| into-box-2       | me? into box 2           | මමද? පෙට්ටිය 2 ට        |
| three-beats-two  | box 3 beats box 2        | 3 දිනුම්, 2 පැරදුම්        |
| fits-now         | now it fits in ✓         | දැන් ගැළපෙනවා ✓        |
| i-was-first      | I’m here first           | මම තමයි පළවෙනියා        |
| i-was-second     | and I’m second           | මම දෙවෙනියා            |
| later-stronger   | later means stronger     | පස්සේ ආවොත් බලවත්        |
| first-today      | this time, I’m first     | මේ පාර මම පළවෙනියා     |
| second-today     | then I’m second          | එහෙනම් මම දෙවෙනියා      |
| parts-on-top     | so parts are on top      | ඉතින් parts උඩ          |
| not-orange       | but I should be orange   | ඒත් මම orange වෙන්න ඕන  |
| tell-me-first    | tell me the order first  | මුලින් පිළිවෙළ කියන්න        |
| four-is-four     | helpers are 4. noted!    | helpers 4. ලියාගත්තා!   |
| first-again      | I’m first again          | ආයෙත් මම පළවෙනියා       |
| still-four       | helpers? still 4 ✓       | helpers? තාම 4 ✓      |
