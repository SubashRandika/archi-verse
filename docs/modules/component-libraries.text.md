# Component Libraries module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/component-libraries/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [component-libraries.md](component-libraries.md).

---

## Main path

## More than it looks · පේන දේට වඩා වැඩි දෙයක්

### 1. It looks so easy · පේන්නේ හරිම ලේසියි වගේ

**Watch:** Kai needs a picker for the animals, and builds one from a few boxes (“done in 10 minutes!”). A visitor with a mouse clicks on it, and it opens (“works for me ✓”). The next one only uses keys, and presses Tab. The picker gets left out (“it skips me!”). The third one listens to the page. There’s some text, but nothing says that you can choose something (“is that a button?”). So Kai isn’t finished yet (“not so easy”).

**බලන්න:** Kai ට සත්තු තෝරන්න picker එකක් ඕන, boxes කීපයකින් එකක් හදනවා (“විනාඩි 10න් ඉවරයි!”). Mouse එකක් තියෙන visitor කෙනෙක් ඒක click කරනවා, ඒක ඇරෙනවා (“මට හරි ✓”). ඊළඟ කෙනා පාවිච්චි කරන්නේ keys විතරයි, එයා Tab ඔබනවා. ඒත් picker එක මඟඇරෙනවා (“මාව මඟඇරියා!”). තුන්වෙනි කෙනා page එක අහගෙන ඉන්නවා. මොනවද අකුරු ටිකක් තියෙනවා, ඒත් තෝරන්න පුළුවන් දෙයක් කියලා කවුරුත් කියන්නේ නැහැ (“මේ button එකක්ද?”). ඉතින් Kai ගේ වැඩේ තාම ඉවර නැහැ (“එච්චර ලේසි නැහැ”).

#### Beginner

**In simple words**

You need a crocodile for your puppet show. Easy! You draw one on paper, and stick it on a stick. It looks great! But then it should open its mouth, and it can’t. And your brother, who sits at the side, only sees a stick.

**Like in real life**

A toy phone looks just like a phone. But you can’t call Grandma with it.

**සරලව කිව්වොත්**

ඔයාගේ puppet show එකට කිඹුලෙක් ඕන. ලේසියි! කඩදාසියක අඳිනවා, කූරක අලවනවා. ලස්සනයි! ඒත් දැන් එයා කට අරින්න ඕන, එයාට බැහැ. පැත්තෙන් ඉන්න මල්ලිට පේන්නේ කූරක් විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සෙල්ලම් phone එකක් පේන්නේ ඇත්ත phone එකක් වගේමයි. ඒත් ඒකෙන් ආච්චිට call කරන්න බැහැ.

#### Advanced

**How it works**

- **It only looked like a picker.** It was made of div elements that react to a click. The Tab key went straight past it, and Enter, Space and the arrow keys did nothing (tried out).
- **For a screen reader, it was just text.** The browser reported the words “Choose an animal”, without a role, and without “opened” or “closed” (tried out).
- **It didn’t close properly either.** Once it was open, neither Escape nor a click next to it closed it (tried out).
- **The browser has one already.** \<select> could be reached with Tab, had a role and a name, and jumped to “Penguin” when “p” was pressed (tried out). If its look is good enough, take it.
- **Why doesn’t everybody?** It has always been hard to style. Newer browsers can do much more, but the older ones can’t. If you need full control over the look, MDN suggests a library (MDN).
- **That’s what libraries are for.** Somebody has solved the hard part once, and tested it (general).

**Example**

_Who can use it?_

```
const works = {
  mouse: true,
  keys: false,
  screenReader: false,
};

Object.values(works)
  .filter(Boolean).length; // 1
```

**මෙය වැඩ කරන හැටි**

- **ඒක picker එකක් වගේ පෙනුණා විතරයි:** ඒක හදලා තිබුණේ click එකකට වැඩ කරන div elements වලින්. Tab key එක ඒක පහු කරගෙන ගියා. Enter, Space, arrow keys වලින් මුකුත් වුණේ නැහැ (try කරලා බැලුවා).
- **Screen reader එකකට ඒක නිකන් අකුරු විතරයි:** Browser එක දුන්නේ “Choose an animal” කියන වචන විතරයි. Role එකක් නැහැ, ඇරිලද වැහිලද කියලත් නැහැ (try කරලා බැලුවා).
- **ඒක හරියට වැහුණෙත් නැහැ:** ඇරුණට පස්සේ, Escape එකෙන්වත් එළියේ click කරලාවත් වහන්න බැරි වුණා (try කරලා බැලුවා).
- **Browser එකේ එකක් දැනටමත් තියෙනවා:** \<select> එකට Tab එකෙන් යන්න පුළුවන් වුණා, role එකකුයි නමකුයි තිබුණා, “p” එබුවම “Penguin” ට පැන්නා (try කරලා බැලුවා). ඒකේ පෙනුම ඇති නම්, ඒකම ගන්න.
- **එහෙනම් හැමෝම ඒක ගන්නේ නැත්තේ ඇයි?** ඒක style කරන්න හැමදාම අමාරුයි. අලුත් browsers වලට ගොඩක් දේවල් පුළුවන්, ඒත් පරණ ඒවට බැහැ. පෙනුම සම්පූර්ණයෙන්ම ඔයාට ඕන විදිහට ඕන නම්, MDN එක කියන්නේ library එකක් බලන්න කියලා (MDN).
- **Libraries තියෙන්නේ ඒකටයි:** අමාරු කොටස කවුරුහරි එක පාරක් හදලා, test කරලා තියෙනවා (general).

**උදාහරණය**

_කාටද පාවිච්චි කරන්න පුළුවන්?_

```
const works = {
  mouse: true,
  keys: false,
  screenReader: false,
};

Object.values(works)
  .filter(Boolean).length; // 1
```

_Words to know:_ Component library, Screen reader · _Message:_ What the browser tells a screen reader

---

### 2. What’s inside one part · එක part එකක් ඇතුළේ මොනවද?

**Watch:** This is a picker that works, and you’d think it’s one piece (“looks like one thing”). The lens shows what’s in it (“three things in it!”). There’s the look (“colours and corners”). There’s what it does (“opens, picks, closes”). And there’s what it tells somebody who can’t see it (“says what it is”). When the step has ended, you can take the lens and look around.

**බලන්න:** මේ තියෙන්නේ වැඩ කරන picker එකක්. බැලුවම එක කෑල්ලක් වගේ (“එක දෙයක් වගේ”). Lens එකෙන් ඇතුළේ තියෙන දේ පේනවා (“දේවල් තුනක් තියෙනවා!”). පෙනුම තියෙනවා (“colours, corners”). කරන වැඩේ තියෙනවා (“open, pick, close”). ඒක පේන්නේ නැති කෙනෙක්ට කියන දේත් තියෙනවා (“මොකක්ද කියලා කියනවා”). Step එක ඉවර වුණාම, lens එක අරගෙන ඔයාටම බලන්න පුළුවන්.

#### Beginner

**In simple words**

A real puppet has three things. It has clothes, and that’s what you see. It has a body, so it can wave and open its mouth. And it has a voice. Even with your eyes shut, you know: that’s the crocodile!

**Like in real life**

A light switch has a white cover, something inside that goes click, and a word next to it: “Kitchen”.

**සරලව කිව්වොත්**

ඇත්ත puppet කෙනෙක්ට දේවල් තුනක් තියෙනවා. ඇඳුම් තියෙනවා, අපිට පේන්නේ ඒවා. ඇඟක් තියෙනවා, ඒ නිසා අත වනන්නයි කට අරින්නයි පුළුවන්. කටහඬකුත් තියෙනවා. ඇස් පියාගෙන හිටියත් ඔයා දන්නවා: මේ කිඹුලා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Light switch එකක සුදු කවරයක් තියෙනවා, ඇතුළේ ටක් ගාන දෙයක් තියෙනවා, ළඟින් “කුස්සිය” කියලා ලියලත් තියෙනවා.

#### Advanced

**How it works**

- **The look:** colours, corners, spacing and font. It’s mostly CSS, and it should take its values from your tokens (general). See Design Tokens.
- **The behaviour:** is it open? Which animal is marked, and which one is picked? Where does the keyboard go next? That’s state, and code that reacts to events (general).
- **The words:** a role (“this is a picker”), a name (“Animal”) and a state (“closed”). Base UI’s picker had role="combobox", aria-expanded="false" and a link to its label (tried out). See ARIA.
- **They change for different reasons.** A new brand colour changes the look. A new browser may change the behaviour. If they’re kept apart, one can change without the other (general).
- **All three belong to the part.** If the app has to add the keys or the name itself, somebody forgets it (general).
- **The behaviour is the biggest piece.** Base UI’s picker without any look added 39.9 kB to the page (compressed), and the home-made one 0.1 (tried out).

**Example**

_Three things in one part_

```
const picker = {
  look: { colour: "blue" },
  behaviour: { open: false },
  words: { name: "Animal" },
};

Object.keys(picker).length; // 3
```

**මෙය වැඩ කරන හැටි**

- **The look:** Colours, corners, spacing, font. ගොඩක් දුරට CSS. Values ගන්න ඕන ඔයාගේ tokens වලින් (general). Design Tokens බලන්න.
- **The behaviour:** ඇරිලද? දැන් mark වෙලා ඉන්නේ කොයි සතාද, තෝරලා තියෙන්නේ කොයි සතාද? Keyboard එක ඊළඟට යන්නේ කොහෙටද? ඒ තමයි state එක, events වලට වැඩ කරන code එකත් එක්ක (general).
- **The words:** Role එකක් (“මේ picker එකක්”), නමක් (“Animal”), state එකක් (“වැහිලා”). Base UI එකේ picker එකේ role="combobox", aria-expanded="false", label එකට link එකකුත් තිබුණා (try කරලා බැලුවා). ARIA බලන්න.
- **ඒවා වෙනස් වෙන්නේ වෙන වෙන හේතු වලට:** අලුත් brand colour එකකින් look එක වෙනස් වෙනවා. අලුත් browser එකකින් behaviour එක වෙනස් වෙන්න පුළුවන්. වෙන් කරලා තිබුණොත්, එකක් වෙනස් වුණාට අනිත් එක වෙනස් වෙන්නේ නැහැ (general).
- **තුනම part එකට අයිතියි:** Keys හරි නම හරි app එකෙන් එකතු කරන්න වුණොත්, කාට හරි ඒක අමතක වෙනවා (general).
- **ලොකුම කෑල්ල behaviour එක:** Look එකක් නැති Base UI picker එකෙන් page එකට 39.9 kB (compressed) එකතු වුණා, අතින් හදපු එකෙන් 0.1යි (try කරලා බැලුවා).

**උදාහරණය**

_එක part එකක දේවල් තුනක්_

```
const picker = {
  look: { colour: "blue" },
  behaviour: { open: false },
  words: { name: "Animal" },
};

Object.keys(picker).length; // 3
```

_Words to know:_ State, Role

---

### 3. Everybody can use it · හැමෝටම පාවිච්චි කරන්න පුළුවන්

**Watch:** The same picker, and three visitors. The first one uses the mouse (“click!”), and it opens (“open ✓”). The second one uses keys (“arrow keys, please”), and the mark moves on, animal by animal (“next one, next one ✓”). The third one listens. Each time the mark moves, there are new words (“Penguin, 3 of 3”), and so everybody knows where they are (“now I know, too ✓”). Then somebody presses Enter (“Enter!”). The penguin’s picked, and the list is closed again (“picked and closed ✓”).

**බලන්න:** ඒ picker එකමයි, visitors ලා තුන්දෙනයි. පළවෙනි කෙනා mouse එක පාවිච්චි කරනවා (“click!”), ඒක ඇරෙනවා (“ඇරුණා ✓”). දෙවෙනි කෙනා keys පාවිච්චි කරනවා (“arrow keys ඕන”), mark එක සතාගෙන් සතාට යනවා (“ඊළඟ එක, ඊළඟ එක ✓”). තුන්වෙනි කෙනා අහගෙන ඉන්නවා. Mark එක යන හැම පාරම අලුත් වචන එනවා (“Penguin, 3 of 3”), ඒ නිසා කොතනද ඉන්නේ කියලා හැමෝම දන්නවා (“දැන් මමත් දන්නවා ✓”). ඊට පස්සේ කෙනෙක් Enter ඔබනවා (“Enter!”). Penguin ව තෝරලා, list එක ආයෙත් වැහිලා (“තෝරලා වැහුවා ✓”).

#### Beginner

**In simple words**

At your show, some children sit in front and watch. Some want to hold the puppet and make it wave. And Nila, with both eyes shut, only listens. A good puppet is fun for all of them!

**Like in real life**

In the lift, you can see the numbers, you can feel them with your finger, and a voice says “second floor”.

**සරලව කිව්වොත්**

ඔයාගේ show එකේ සමහර ළමයි ඉස්සරහ වාඩි වෙලා බලනවා. සමහරු puppet ව අතට අරගෙන අත වනවන්න ආසයි. Nila ඇස් පියාගෙන අහගෙන විතරයි ඉන්නේ. හොඳ puppet කෙනෙක් හැමෝටම විනෝදයි!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Lift එකේ අංක පේනවා, ඇඟිල්ලෙන් අල්ලලා දැනගන්නත් පුළුවන්, කටහඬකුත් කියනවා “දෙවෙනි තට්ටුව” කියලා.

#### Advanced

**How it works**

- **There’s a list of what’s expected.** The W3C describes the keys and the roles for a picker like this one (APG). But its example isn’t meant to be copied into a real app, and it warns: no ARIA is better than bad ARIA (APG).
- **Open it:** Enter opened Base UI’s picker, and the mark was on the first animal. So did the arrow down (tried out). In the W3C’s example, that only opens the list (APG). Such details differ.
- **Move on:** the arrows go to the next one, Home and End to the first and the last. Pressing “p” jumped to “Penguin” (tried out).
- **Leave it:** Escape closed it, and the keyboard was back on the picker, not at the top of the page (tried out). The old choice stays (APG).
- **Say it:** for each animal, a screen reader gets a role, a name and a state. How it reads them out is up to the screen reader. “Penguin, 3 of 3” is one way (general).
- **What’s left for you:** a name for the picker, good contrast, and a line around the part that has the focus (Base UI). A library can’t know them. See Accessibility.

**Example**

_The next animal, and the last one_

```
const animals =
  ["Giraffe", "Lion", "Penguin"];
const last = animals.length - 1;
const next = (i) =>
  Math.min(i + 1, last);

animals[next(0)]; // "Lion"
animals[next(2)]; // "Penguin"
```

**මෙය වැඩ කරන හැටි**

- **වෙන්න ඕන දේ ලියපු list එකක් තියෙනවා:** මේ වගේ picker එකකට ඕන keys, roles W3C එක විස්තර කරනවා (APG). ඒත් ඒකේ example එක ඇත්ත app එකකට copy කරන්න හදපු එකක් නෙවෙයි. ඒක කියනවා: වැරදි ARIA වලට වඩා ARIA නැති එක හොඳයි (APG).
- **අරින එක:** Enter එකෙන් Base UI picker එක ඇරුණා, mark එක තිබුණේ පළවෙනි සතාගේ උඩ. Arrow down එකෙනුත් එහෙමයි (try කරලා බැලුවා). W3C example එකේ ඒකෙන් list එක ඇරෙනවා විතරයි (APG). ඒ වගේ පොඩි දේවල් වෙනස් වෙනවා.
- **ඉස්සරහට යන එක:** Arrows වලින් ඊළඟ එකට, Home එකෙන් පළවෙනි එකට, End එකෙන් අන්තිම එකට. “p” එබුවම “Penguin” ට පැන්නා (try කරලා බැලුවා).
- **එළියට යන එක:** Escape එකෙන් වැහුණා, keyboard එක ආයෙත් picker එකට ආවා, page එකේ උඩටම ගියේ නැහැ (try කරලා බැලුවා). කලින් තේරුව එහෙමම තියෙනවා (APG).
- **කියන එක:** හැම සතෙක්ටම screen reader එකට role එකක්, නමක්, state එකක් ලැබෙනවා. ඒක කියවන විදිහ තීරණය කරන්නේ screen reader එක. “Penguin, 3 of 3” කියන්නේ එක විදිහක් (general).
- **ඔයාට ඉතුරු වැඩ:** Picker එකට නමක්, හොඳ contrast එකක්, focus එක තියෙන තැන වටේට ඉරක් (Base UI). ඒවා library එකකට දැනගන්න බැහැ. Accessibility බලන්න.

**උදාහරණය**

_ඊළඟ සතයි, අන්තිම සතයි_

```
const animals =
  ["Giraffe", "Lion", "Penguin"];
const last = animals.length - 1;
const next = (i) =>
  Math.min(i + 1, last);

animals[next(0)]; // "Lion"
animals[next(2)]; // "Penguin"
```

_Words to know:_ Focus, Screen reader, Role · _Message:_ Which animal is marked now

---

## Where do parts come from? · Parts එන්නේ කොහෙන්ද?

### 4. With clothes, without, or a pattern · ඇඳුම් එක්ක, නැතුව, නැත්නම් pattern එකක්

**Watch:** Kai doesn’t have to build it alone. On the shelf, there are three kinds. The first one’s ready (“with clothes on”). It’s quick, but it has the look of its maker (“looks like everybody’s”). The second one can do everything, but has no look at all (“without clothes”), and that’s Kai’s job (“you make the look”). The third one isn’t a finished part. It’s code to copy (“a pattern to copy”). You can change all of it, and you look after all of it (“it’s your code now”).

**බලන්න:** Kai ට තනියම හදන්න ඕන නැහැ. රාක්කේ ජාති තුනක් තියෙනවා. පළවෙනි එක හදලා ඉවරයි (“ඇඳුම් එක්ක”). ඒක ඉක්මන්, ඒත් තියෙන්නේ හදපු කෙනාගේ පෙනුම (“හැමෝගෙම එක වගේ”). දෙවෙනි එකට ඔක්කොම පුළුවන්, ඒත් පෙනුමක් නැහැ (“ඇඳුම් නැතුව”). ඒක Kai ගේ වැඩක් (“look එක ඔයා හදන්න”). තුන්වෙනි එක හදපු part එකක් නෙවෙයි, copy කරන්න තියෙන code (“copy කරන pattern එකක්”). ඔක්කොම වෙනස් කරන්න පුළුවන්, ඔක්කොම බලාගන්නත් ඔයා (“දැන් ඒක ඔයාගේ code”).

#### Beginner

**In simple words**

In the puppet shop, there are three kinds. One has its clothes sewn on. You can play right away, but all the other children have the same one. One has no clothes. It can wave already, and you make the jacket. And there’s a bag with a pattern. You sew everything yourself. And if an arm comes off, you sew that, too!

**Like in real life**

You can buy a birdhouse in bright colours, one made of plain wood, or a plan for building it.

**සරලව කිව්වොත්**

Puppet කඩේ ජාති තුනක් තියෙනවා. එකක ඇඳුම් මහලම තියෙනවා. එවෙලෙම සෙල්ලම් කරන්න පුළුවන්, ඒත් අනිත් ළමයි ඔක්කොටම තියෙන්නෙත් ඒකමයි. තව එකක ඇඳුම් නැහැ. එයාට දැනටමත් අත වනන්න පුළුවන්, jacket එක ඔයා හදනවා. ඊළඟට pattern එකක් තියෙන bag එකක්. ඔක්කොම ඔයාම මහනවා. අතක් ගැලවුණොත්, ඒකත් මහන්න ඕන ඔයාමයි!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

කුරුලු ගෙයක් ගන්න පුළුවන් ලස්සන පාටින්, නැත්නම් නිකන් ලෑලි වලින්, නැත්නම් හදන්න plan එකක් විතරක්.

#### Advanced

**How it works**

- **With a look:** for example MUI’s Material UI, or Ant Design. Good for tools inside a company, where speed counts more than a look of your own (general).
- **Without a look (“headless”):** for example Base UI or Radix. Base UI brings behaviour and words, and no CSS (Base UI). See Headless Components.
- **A pattern to copy:** shadcn/ui says: “This is not a component library. It is how you build your component library.” A tool copies the code into your project, and you change it there (shadcn/ui).
- **You can mix them.** This website copied 13 parts that way, and 12 of them get their behaviour from Base UI (this app).
- **What does it cost later?** With a look, you fight it when the design changes. With a pattern, repairs don’t come by themselves. You have to collect them (general).
- **What to look at before you choose:** keys and screen readers, the last release, open problems, size, licence, and how easily you’d get out again (general). See Build vs Buy Decisions.

**Example**

_Which ones get your own look?_

```
// how many layers are yours?
const kinds = [
  { kind: "with a look", yours: 0 },
  { kind: "without", yours: 1 },
  { kind: "a pattern", yours: 3 },
];
const ownLook = kinds
  .filter((k) => k.yours > 0);

ownLook.length; // 2
```

**මෙය වැඩ කරන හැටි**

- **Look එකක් එක්ක:** උදාහරණ: MUI එකේ Material UI, Ant Design. තමන්ගේම පෙනුමකට වඩා වේගය වටින, company එක ඇතුළේ පාවිච්චි කරන tools වලට හොඳයි (general).
- **Look එකක් නැතුව (“headless”):** උදාහරණ: Base UI, Radix. Base UI එකෙන් behaviour එකයි words උයි ලැබෙනවා, CSS නැහැ (Base UI). Headless Components බලන්න.
- **Copy කරන්න pattern එකක්:** shadcn/ui කියනවා: “This is not a component library. It is how you build your component library.” Tool එකක් code එක ඔයාගේ project එකට copy කරනවා, ඔයා එතන ඒක වෙනස් කරනවා (shadcn/ui).
- **එකතු කරලත් ගන්න පුළුවන්:** මේ website එක parts 13ක් එහෙම copy කළා. ඒවයින් 12කට behaviour එක එන්නේ Base UI එකෙන් (මේ app එක).
- **පස්සේ කීයක් යනවද?** Look එකක් එක්ක ගත්තොත්, design එක වෙනස් වෙනකොට ඒකත් එක්ක රණ්ඩු වෙන්න වෙනවා. Pattern එකක් ගත්තොත්, හැදිලි ඉබේම එන්නේ නැහැ. ඔයා ගිහින් ගේන්න ඕන (general).
- **තෝරන්න කලින් මොනවද බලන්නේ?** Keys සහ screen readers, අන්තිම release එක, තාම තියෙන ප්‍රශ්න, size එක, licence එක, පස්සේ එළියට එන්න කොච්චර ලේසිද කියන එක (general). Build vs Buy Decisions බලන්න.

**උදාහරණය**

_ඔයාගේම look එක දාන්න පුළුවන් මොනවටද?_

```
// how many layers are yours?
const kinds = [
  { kind: "with a look", yours: 0 },
  { kind: "without", yours: 1 },
  { kind: "a pattern", yours: 3 },
];
const ownLook = kinds
  .filter((k) => k.yours > 0);

ownLook.length; // 2
```

_Words to know:_ Headless component, Component library · _Message:_ A picker without a look

---

### 5. Your own clothes on it · ඒකට ඔයාගේම ඇඳුම්

**Watch:** Kai takes the one without a look. It works, but it’s plain grey (“no colours yet”). So Kai adds the zoo’s colours, by their names (“blue, from our tokens ✓”). The rest stays as it was (“I didn’t change ✓”). Then Kai gives the finished picker a name of its own (“our AnimalPicker”). The pages only ask for that name, and don’t know where it comes from (“12 pages, 1 door ✓”).

**බලන්න:** Kai ගන්නේ look එකක් නැති එක. ඒක වැඩ, ඒත් නිකන් අළු පාටයි (“තාම පාට නැහැ”). ඉතින් Kai zoo එකේ colours දානවා, නම් වලින් (“tokens වලින් නිල් ✓”). අනිත් ඒවා තිබුණා වගේමයි (“මම වෙනස් වුණේ නැහැ ✓”). ඊට පස්සේ Kai හදපු picker එකට තමන්ගේම නමක් දෙනවා (“අපේ AnimalPicker”). Pages ඉල්ලන්නේ ඒ නම විතරයි, ඒක එන්නේ කොහෙන්ද කියලා ඒවා දන්නේ නැහැ (“pages 12ටම දොර 1යි ✓”).

#### Beginner

**In simple words**

You take the puppet without clothes, and sew a blue jacket for it. It still waves, just like before! Then you put it into a box, and write “Croco” on it. When somebody wants to play, they ask for Croco. Nobody needs to know which shop it’s from.

**Like in real life**

On the jar, it says “Grandma’s jam”. She may buy the sugar somewhere else tomorrow, but you still ask for Grandma’s jam.

**සරලව කිව්වොත්**

ඔයා ඇඳුම් නැති puppet ව අරගෙන එයාට නිල් jacket එකක් මහනවා. එයා තාමත් අත වනනවා, කලින් වගේම! ඊට පස්සේ එයාව පෙට්ටියකට දාලා, උඩ “Croco” කියලා ලියනවා. සෙල්ලම් කරන්න ඕන කෙනා ඉල්ලන්නේ Croco ව. ආවේ මොන කඩෙන්ද කියලා කවුරුත් දැනගන්න ඕන නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Jam බෝතලේ ලියලා තියෙන්නේ “ආච්චිගේ jam” කියලා. හෙට ආච්චි සීනි වෙන කඩෙකින් ගනියි, ඒත් ඔයා ඉල්ලන්නේ ආච්චිගේ jam.

#### Advanced

**How it works**

- **A good part has places to hang the look on.** With Base UI, each piece takes a class name, and shows its state in attributes such as data-highlighted (Base UI). So the CSS can say how a marked animal looks.
- **Use your tokens, not numbers.** Then the picker follows when the brand changes (general). See Theming.
- **Wrap it.** Your AnimalPicker is the only file that imports the library. The pages import yours (general). That’s an adapter. See Adapter Pattern.
- **What the wrapper’s good for:** the look, sensible defaults, and your own words for things. And if the library has to go, there’s one file to change. The second scenario shows that (general).
- **Don’t pass everything through.** If your wrapper takes every option of the library, it’s a copy of its door, and you’re tied to it again (general).
- **Not everything needs one.** For a part that’s used once, a wrapper is just one more file (general).

**Example**

_Our own door to the library_

```
// from the library
const bare = (props) =>
  `picker in ${props.colour}`;
// our own door to it
const AnimalPicker = () =>
  bare({ colour: "brand" });

AnimalPicker(); // "picker in brand"
```

**මෙය වැඩ කරන හැටි**

- **හොඳ part එකක look එක එල්ලන්න තැන් තියෙනවා:** Base UI එකේ හැම කෑල්ලක්ම class name එකක් ගන්නවා, state එක පෙන්නන්නේ data-highlighted වගේ attributes වලින් (Base UI). ඒ නිසා mark වුණ සතෙක් පේන විදිහ CSS එකෙන් කියන්න පුළුවන්.
- **Numbers නෙවෙයි, tokens පාවිච්චි කරන්න:** එතකොට brand එක වෙනස් වුණාම picker එකත් වෙනස් වෙනවා (general). Theming බලන්න.
- **ඒක wrap කරන්න:** Library එක import කරන එකම file එක ඔයාගේ AnimalPicker එක. Pages import කරන්නේ ඔයාගේ එක (general). ඒකට කියන්නේ adapter එකක් කියලා. Adapter Pattern බලන්න.
- **Wrapper එකෙන් තියෙන වාසි:** Look එක, හරි defaults, දේවල් වලට ඔයාගේම වචන. Library එක අයින් කරන්න වුණොත්, වෙනස් කරන්න තියෙන්නේ එක file එකයි. දෙවෙනි scenario එකේ ඒක පෙන්නනවා (general).
- **ඔක්කොම එළියට දෙන්න එපා:** Library එකේ හැම option එකක්ම ඔයාගේ wrapper එකත් ගන්නවා නම්, ඒක library එකේ දොරේම copy එකක්. ඔයා ආයෙත් ඒකට බැඳෙනවා (general).
- **හැමදේටම එකක් ඕන නැහැ:** එක පාරක් විතරක් පාවිච්චි කරන part එකකට wrapper එකක් කියන්නේ තව එක file එකක් විතරයි (general).

**උදාහරණය**

_Library එකට අපේම දොරක්_

```
// from the library
const bare = (props) =>
  `picker in ${props.colour}`;
// our own door to it
const AnimalPicker = () =>
  bare({ colour: "brand" });

AnimalPicker(); // "picker in brand"
```

_Words to know:_ Wrapper, Design token · _Message:_ The picker, with a name of its own

---

### 6. What you can tell it from outside · එළියේ ඉඳන් ඒකට කියන්න පුළුවන් දේ

**Watch:** The page and the picker talk to each other. The page says what there is to choose from (“here are 3 animals”), and where to start (“start with the lion”). The picker does that (“lion it is ✓”). Then a visitor picks something else, and the picker reports it (“they picked the penguin”). The page decides what happens next (“then here are penguins ✓”). It never has to look inside.

**බලන්න:** Page එකයි picker එකයි කතා කරනවා. තෝරන්න තියෙන දේ page එක කියනවා (“සත්තු 3ක් මෙන්න”), පටන් ගන්න තැනත් කියනවා (“Lion ගෙන් පටන් ගන්න”). Picker එක ඒක කරනවා (“හරි, Lion ✓”). ඊට පස්සේ visitor කෙනෙක් වෙන සතෙක් තෝරනවා, picker එක ඒක කියනවා (“Penguin ව තෝරගත්තා”). ඊළඟට මොකද වෙන්නේ කියලා තීරණය කරන්නේ page එක (“මෙන්න penguins ✓”). ඇතුළ බලන්න ඕනම නැහැ.

#### Beginner

**In simple words**

Your puppet has two strings. Pull the left one, and it waves. Pull the right one, and it opens its mouth. You don’t have to put your hand in its tummy! And when it’s finished, it nods. Then you know.

**Like in real life**

A washing machine has a few buttons, and it beeps when it’s done. Nobody pulls at the wires inside.

**සරලව කිව්වොත්**

ඔයාගේ puppet ට නූල් දෙකක් තියෙනවා. වම් එක ඇද්දම අත වනනවා. දකුණු එක ඇද්දම කට අරිනවා. එයාගේ බඩට අත දාන්න ඕන නැහැ! ඉවර වුණාම එයා ඔළුවෙන් “ඔව්” කියනවා. එතකොට ඔයා දන්නවා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Washing machine එකක buttons කීපයක් තියෙනවා, ඉවර වුණාම beep ගානවා. ඇතුළේ wires අදින්න කවුරුත් යන්නේ නැහැ.

#### Advanced

**How it works**

- **The outside of a part is a contract:** what goes in (props), what comes out (events), and what you may restyle. Everything else can change at any time (general).
- **Who remembers the choice?** Either the picker does, or the page does. If the page tells it the value, it’s called “controlled”. Most parts are a mix of both (React). See Controlled vs Uncontrolled Components.
- **Then the page has to listen, too.** With the value fixed to “Lion” and nobody listening, picking “Zebra” changed nothing (tried out).
- **Use the names people know:** value, onChange, disabled. The same thing should have the same name in every part of the library (general).
- **Leave a way for special cases:** a class name, extra attributes, or a piece that can be replaced (Base UI). Otherwise, people reach inside. The first scenario shows that.
- **It’s easy to add something, and hard to take it away.** Start small, because somebody will rely on every option there is (general). See Backward Compatibility.

**Example**

_The page decides, the picker reports_

```
const picker = (value, onPick) => ({
  shows: value,
  pick: (animal) => onPick(animal),
});
let animal = "Lion";
const field = picker(animal,
  (picked) => { animal = picked; });

field.pick("Penguin");
animal; // "Penguin"
```

**මෙය වැඩ කරන හැටි**

- **Part එකක එළිය කියන්නේ contract එකක්:** ඇතුළට යන දේ (props), එළියට එන දේ (events), style කරන්න පුළුවන් දේ. අනිත් ඔක්කොම ඕන වෙලාවක වෙනස් වෙන්න පුළුවන් (general).
- **තේරුව මතක තියාගන්නේ කවුද?** එක්කෝ picker එක, නැත්නම් page එක. Page එක value එක කියනවා නම්, ඒකට කියන්නේ “controlled” කියලා. ගොඩක් parts දෙකේම මිශ්‍රණයක් (React). Controlled vs Uncontrolled Components බලන්න.
- **එතකොට page එකත් අහගෙන ඉන්න ඕන:** Value එක “Lion” කියලා හිර කරලා, කවුරුත් අහගෙන නැති වුණාම, “Zebra” තෝරලා මුකුත් වෙනස් වුණේ නැහැ (try කරලා බැලුවා).
- **හැමෝම දන්න නම් පාවිච්චි කරන්න:** value, onChange, disabled. Library එකේ හැම part එකකම එකම දේට එකම නම තියෙන්න ඕන (general).
- **විශේෂ වෙලාවල් වලට පාරක් තියන්න:** Class name එකක්, අමතර attributes, නැත්නම් මාරු කරන්න පුළුවන් කෑල්ලක් (Base UI). නැත්නම් මිනිස්සු ඇතුළට අත දානවා. පළවෙනි scenario එකේ ඒක පෙන්නනවා.
- **එකතු කරන එක ලේසියි, අයින් කරන එක අමාරුයි:** පොඩියට පටන් ගන්න, මොකද තියෙන හැම option එකක්ම කවුරුහරි පාවිච්චි කරනවා (general). Backward Compatibility බලන්න.

**උදාහරණය**

_තීරණය page එකේ, කියන්නේ picker එක_

```
const picker = (value, onPick) => ({
  shows: value,
  pick: (animal) => onPick(animal),
});
let animal = "Lion";
const field = picker(animal,
  (picked) => { animal = picked; });

field.pick("Penguin");
animal; // "Penguin"
```

_Words to know:_ Prop, Event, Controlled component · _Message:_ What the visitor picked

---

## Ready for real apps · ඇත්ත apps වලට ලෑස්තියි

### 7. Test it before it goes out · යවන්න කලින් test කරන්න

**Watch:** Kai’s first picker is on the test table, the one from the beginning. A program looks for mistakes (“a machine looks at it”), and finds none (“0 problems found”). Then somebody tries it with keys only (“but Tab skips it!”). So looking isn’t enough. The new picker gets the whole programme: somebody presses the keys, checks the words, and compares the look with a picture (“keys, words, look ✓”). Now it can go to all the pages (“ready for everybody ✓”).

**බලන්න:** Test table එකේ තියෙන්නේ Kai මුලින්ම හදපු picker එක. Program එකක් වැරදි හොයනවා (“machine එකක් බලනවා”), එකක්වත් හම්බ වෙන්නේ නැහැ (“ප්‍රශ්න 0යි”). ඊට පස්සේ කෙනෙක් keys විතරක් අරගෙන බලනවා (“ඒත් Tab එකෙන් බැහැ!”). ඒ කියන්නේ බැලුවට විතරක් මදි. අලුත් picker එකට ඔක්කොම tests කරනවා: keys ඔබලා බලනවා, words බලනවා, look එක පින්තූරයක් එක්ක සසඳනවා (“keys, words, look ✓”). දැන් ඒක හැම page එකකටම යවන්න පුළුවන් (“හැමෝටම ලෑස්තියි ✓”).

#### Beginner

**In simple words**

Before the show, you test your puppet. You look at it: very nice! But then you try its mouth, and it’s stuck. You only notice that when you play with it. So you open the mouth, pull at the jacket, and ask Nila in the last row if the voice is loud enough.

**Like in real life**

A bike can look shiny and new. If the brakes work, you only know when you pull them.

**සරලව කිව්වොත්**

Show එකට කලින් ඔයා puppet ව test කරනවා. බලනවා: හරිම ලස්සනයි! ඒත් කට අරින්න හැදුවම, හිරවෙලා. ඒක දැනගන්නේ සෙල්ලම් කළාම විතරයි. ඉතින් කට ඇරලා බලනවා, jacket එක ඇදලා බලනවා, අන්තිම පේළියේ ඉන්න Nila ගෙන් අහනවා කටහඬ ඇහෙනවද කියලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bicycle එකක් අලුත්ම එකක් වගේ දිලිසෙන්න පුළුවන්. Brakes වැඩද කියලා දැනගන්නේ ඒවා ඇද්දම විතරයි.

#### Advanced

**How it works**

- **An automatic check isn’t enough.** axe-core found 0 problems in the home-made picker, closed and open. But the keyboard couldn’t even reach it (tried out). For the checker, it was just text, and text is fine.
- **What it’s good at:** things that are there and wrong. It reported a real picker without a name at once, as “critical” (tried out). So use it, but don’t stop there. See Accessibility Testing.
- **Test like a visitor.** Open it with Enter, go to “Penguin”, press Enter, and check what the page got. Don’t test the inside, because that may change (general). See React Testing Library.
- **Take a picture of each look,** and compare it with the last one (general). See Visual Regression Testing.
- **Listen to it yourself.** Try it with a real screen reader and a real phone, at least for new parts (general).
- **In a library, tests pay off more.** A mistake here is a mistake in every app (general). See Component Testing.

**Example**

_One test isn’t enough_

```
const homeMade = {
  "a machine looks": true,
  "only with keys": false,
  "with a screen reader": false,
};

Object.values(homeMade)
  .every(Boolean); // false
```

**මෙය වැඩ කරන හැටි**

- **Automatic check එකක් විතරක් මදි:** axe-core එකට අතින් හදපු picker එකේ ප්‍රශ්න 0ක් හම්බ වුණා, වහලා තියෙද්දිත් ඇරලා තියෙද්දිත්. ඒත් keyboard එකෙන් ඒකට යන්නවත් බැරි වුණා (try කරලා බැලුවා). Checker එකට ඒක නිකන් අකුරු විතරයි, අකුරු වල වරදක් නැහැ.
- **ඒක හොඳ මොනවටද?** තියෙන, ඒත් වැරදි දේවල් වලට. නමක් නැති ඇත්ත picker එකක් ඒක එවෙලෙම කිව්වා, “critical” කියලා (try කරලා බැලුවා). ඒ නිසා පාවිච්චි කරන්න, ඒත් එතනින් නවතින්න එපා. Accessibility Testing බලන්න.
- **Visitor කෙනෙක් වගේ test කරන්න:** Enter එකෙන් අරින්න, “Penguin” ට යන්න, Enter ඔබන්න, page එකට ලැබුණේ මොකක්ද කියලා බලන්න. ඇතුළ test කරන්න එපා, ඒක වෙනස් වෙන්න පුළුවන් (general). React Testing Library බලන්න.
- **හැම look එකකම පින්තූරයක් ගන්න:** ඒක කලින් එකත් එක්ක සසඳන්න (general). Visual Regression Testing බලන්න.
- **ඔයාම අහලා බලන්න:** අඩුම තරමේ අලුත් parts වලට, ඇත්ත screen reader එකකුයි ඇත්ත phone එකකුයි අරගෙන බලන්න (general).
- **Library එකක tests වල වාසිය වැඩියි:** මෙතන වැරැද්දක් කියන්නේ හැම app එකකම වැරැද්දක් (general). Component Testing බලන්න.

**උදාහරණය**

_එක test එකක් මදි_

```
const homeMade = {
  "a machine looks": true,
  "only with keys": false,
  "with a screen reader": false,
};

Object.values(homeMade)
  .every(Boolean); // false
```

_Words to know:_ Automated accessibility check, Regression · _Message:_ Kai’s first picker

---

### 8. What’s in the parcel · Parcel එකේ මොනවද?

**Watch:** The picker’s going on the shelf, so that others can have it. In the parcel, there’s what an app needs (“code, types, styles”). Tests and secrets stay at home (“the rest stays here”). The website collects it (“just the picker, please”). It comes in through the front door (“one front door ✓”). Then Kai tries to take a piece from the inside, and can’t (“the inside is locked”). That’s on purpose. Now the inside can change without breaking anybody’s page (“I can still change ✓”).

**බලන්න:** අනිත් අයටත් ගන්න, picker එක රාක්කෙට යනවා. Parcel එකේ තියෙන්නේ app එකකට ඕන දේ (“code, types, styles”). Tests උයි රහස් උයි ගෙදර තියෙනවා (“ඉතුරු ඒවා මෙතනම”). Website එක ඒක ගන්න එනවා (“picker එක විතරක්”). එන්නේ ඉස්සරහා දොරෙන් (“ඉස්සරහා දොර එකයි ✓”). ඊට පස්සේ Kai ඇතුළෙන් කෑල්ලක් ගන්න හදනවා, ඒත් බැහැ (“ඇතුළ lock කරලා”). ඒක හිතලම කරපු දෙයක්. දැන් කාගේවත් page එකක් කැඩෙන්නේ නැතුව ඇතුළ වෙනස් කරන්න පුළුවන් (“වෙනස් වෙන්න පුළුවන් ✓”).

#### Beginner

**In simple words**

Your cousin would like to have the puppet, so you send a parcel. In it, there’s the puppet, its jacket, and a note about how to hold it. Your scissors stay at home. And you don’t send a stage, because your cousin has one!

**Like in real life**

In the box of a board game, there’s the game and the rules. There’s no table in it.

**සරලව කිව්වොත්**

ඔයාගේ නෑදෑ මල්ලිටත් puppet ව ඕන, ඉතින් parcel එකක් යවනවා. ඒකේ puppet ඉන්නවා, jacket එක තියෙනවා, අල්ලන විදිහ ලියපු කොළයකුත් තියෙනවා. ඔයාගේ කතුර ගෙදර තියෙනවා. Stage එකක් යවන්නේ නැහැ, මොකද මල්ලිට එකක් තියෙනවා!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Board game පෙට්ටියක තියෙන්නේ game එකයි rules උයි. මේසයක් නැහැ.

#### Advanced

**How it works**

- **Write down what goes in.** Without a files list, the parcel had the tests in it, and even a .env file with a key. With the list, only the finished files were left (tried out).
- **Send the types along.** Then the editor shows which options there are, and marks a wrong one before anybody starts the app (general).
- **One front door.** With exports, the package says what may be imported. An import from the inside stopped with ERR_PACKAGE_PATH_NOT_EXPORTED. Without it, it just worked (tried out), and then every file is part of your contract. Adding exports later can break somebody’s app (Node.js).
- **How do the styles get there?** As a CSS file that the app imports, or as class names that the app’s own tool turns into CSS (general). Say it in the first lines of your guide. See CSS Architecture.
- **Don’t pack what the app has already.** React is asked for, and not brought along (general). See Design System Architecture.
- **Say what’s new, and what breaks,** in every version (general). See Component Versioning.

**Example**

_What the front door lets through_

```
const parcel = {
  exports: { ".": "./index.js" },
};
const mayTake = (path) =>
  path in parcel.exports;

mayTake("."); // true
mayTake("./inside/list.js"); // false
```

**මෙය වැඩ කරන හැටි**

- **ඇතුළට දාන දේ ලියන්න:** files list එකක් නැති වුණාම, parcel එකේ tests තිබුණා, key එකක් තියෙන .env file එකකුත් තිබුණා. List එක දැම්මම, හදලා ඉවර files විතරක් ඉතුරු වුණා (try කරලා බැලුවා).
- **Types උත් යවන්න:** එතකොට තියෙන options මොනවද කියලා editor එක පෙන්නනවා, app එක start කරන්න කලින්ම වැරදි එකක් පෙන්නනවා (general).
- **එක ඉස්සරහා දොරයි:** exports වලින් package එක කියනවා import කරන්න පුළුවන් මොනවද කියලා. ඇතුළෙන් කරපු import එකක් ERR_PACKAGE_PATH_NOT_EXPORTED කියලා නැවතුණා. ඒක නැති වුණාම වැඩ කළා (try කරලා බැලුවා), එතකොට හැම file එකක්ම ඔයාගේ contract එකේ කොටසක්. exports පස්සේ එකතු කළොත් කාගේ හරි app එකක් කැඩෙන්න පුළුවන් (Node.js).
- **Styles එතනට යන්නේ කොහොමද?** App එක import කරන CSS file එකක් විදිහට, නැත්නම් app එකේම tool එක CSS කරන class names විදිහට (general). ඒක ඔයාගේ guide එකේ මුල් lines වල කියන්න. CSS Architecture බලන්න.
- **App එකේ තියෙන දේ pack කරන්න එපා:** React ඉල්ලනවා විතරයි, අරගෙන එන්නේ නැහැ (general). Design System Architecture බලන්න.
- **අලුත් මොනවද, කැඩෙන්නේ මොනවද කියලා කියන්න:** හැම version එකකම ඒක කියන්න (general). Component Versioning බලන්න.

**උදාහරණය**

_ඉස්සරහා දොරෙන් එන්න පුළුවන් මොනවටද?_

```
const parcel = {
  exports: { ".": "./index.js" },
};
const mayTake = (path) =>
  path in parcel.exports;

mayTake("."); // true
mayTake("./inside/list.js"); // false
```

_Words to know:_ Package, Entry point, Type definitions · _Message:_ Through the front door

---

## Scenarios

## Scenario: Pulling at the inside · ඇතුළෙන් අදිනවා

A quick trick makes the picker orange, until a small repair comes along.

ඉක්මන් trick එකකින් picker එක orange වෙනවා, පොඩි හැදිල්ලක් එනකම් විතරයි.

### 1. A quick trick · ඉක්මන් trick එකක්

**Watch:** The zoo has a party, and Kai would like an orange picker for it (“orange for the party!”). There’s no option for that. So Kai looks inside, and paints whatever comes first (“the first thing in it ✓”). It works. Then there’s a small repair (“small repair: 1.0.1”), and now there’s a picture in front of the field (“a picture comes first”). The paint lands on the picture (“it’s blue again ✗”).

**බලන්න:** Zoo එකේ party එකක්, Kai ට ඒකට orange picker එකක් ඕන (“party එකට orange!”). ඒකට option එකක් නැහැ. ඉතින් Kai ඇතුළ බලලා, මුලින්ම තියෙන දේ පාට කරනවා (“මුලින්ම තියෙන එක ✓”). ඒක හරි ගියා. ඊට පස්සේ පොඩි හැදිල්ලක් එනවා (“පොඩි හැදිල්ලක්: 1.0.1”), දැන් field එකට ඉස්සරහින් පින්තූරයක් තියෙනවා (“මුලින් පින්තූරයක්”). පාට යන්නේ පින්තූරෙට (“ආයෙත් නිල් ✗”).

#### Beginner

**In simple words**

You want an orange jacket for the puppet. You paint the first thing from the top, and that’s the jacket. Hooray! Then the puppet gets a hat. Next time, you paint the first thing from the top again. Now there’s an orange hat and a blue jacket.

**Like in real life**

“Our flat is the third door on the left.” Then they build a new door, and the pizza goes to the neighbours.

**සරලව කිව්වොත්**

ඔයාට puppet ට orange jacket එකක් ඕන. උඩ ඉඳන් පළවෙනි දේ පාට කරනවා, ඒ jacket එක. හුරේ! ඊට පස්සේ puppet ට තොප්පියක් ලැබෙනවා. ඊළඟ පාරත් ඔයා උඩ ඉඳන් පළවෙනි දේ පාට කරනවා. දැන් තොප්පිය orange, jacket එක නිල්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

“අපේ ගෙදර වම් පැත්තේ තුන්වෙනි දොර.” ඊට පස්සේ අලුත් දොරක් හදනවා, pizza එක යන්නේ අල්ලපු ගෙදරට.

#### Advanced

**How it works**

- **What happened?** The CSS said “the first thing in the picker”. After the update, that was something else, and the colour was gone (tried out).
- **Nobody did anything wrong in the library.** The order inside was never promised, so 1.0.1 was right (general).
- **How to tell:** selectors such as .picker > div > span, class names with random letters in them, and !important (general).
- **It breaks quietly.** There’s no error message. Only a picture test or a visitor notices (general).
- **Ask why they do it.** If many people pull at the same place, something’s missing on the outside (general).

**Example**

_The first thing isn’t the same any more_

```
const first = (parts) => parts[0];

first(["field", "list"]);
// "field"
first(["image", "field", "list"]);
// "image"
```

**මෙය වැඩ කරන හැටි**

- **මොකද වුණේ?** CSS එකේ කිව්වේ “picker එකේ පළවෙනි දේ” කියලා. Update එකෙන් පස්සේ ඒක වෙන දෙයක්, පාට නැති වුණා (try කරලා බැලුවා).
- **Library එකේ කවුරුත් වැරැද්දක් කළේ නැහැ:** ඇතුළේ පිළිවෙළ ගැන කවුරුත් පොරොන්දුවක් දුන්නේ නැහැ, ඒ නිසා 1.0.1 හරි (general).
- **අඳුරගන්නේ කොහොමද?** .picker > div > span වගේ selectors, තේරුමක් නැති අකුරු තියෙන class names, !important (general).
- **ඒක කැඩෙන්නේ හොරෙන්:** Error message එකක් නැහැ. දැනගන්නේ පින්තූර test එකකින් හරි visitor කෙනෙක්ගෙන් හරි විතරයි (general).
- **එහෙම කරන්නේ ඇයි කියලා අහන්න:** ගොඩක් අය එකම තැනින් අදිනවා නම්, එළියෙන් දෙයක් අඩුයි (general).

**උදාහරණය**

_පළවෙනි එක දැන් වෙන එකක්_

```
const first = (parts) => parts[0];

first(["field", "list"]);
// "field"
first(["image", "field", "list"]);
// "image"
```

_Words to know:_ Implementation detail, Regression · _Message:_ Paint for whatever comes first

---

### 2. Ask at the door · දොරෙන් ඉල්ලන්න

**Watch:** Now each piece gets a name that stays the same (“a name for each piece”). Kai asks for the piece by its name (“the field in orange ✓”). The inside changes once more (“new inside: 1.0.2”), and the party goes on (“still orange ✓”).

**බලන්න:** දැන් හැම කෑල්ලකටම වෙනස් වෙන්නේ නැති නමක් ලැබෙනවා (“හැම කෑල්ලකටම නමක්”). Kai ඒ කෑල්ල ඉල්ලන්නේ නමින් (“field එක orange ✓”). ඇතුළ ආයෙත් වෙනස් වෙනවා (“ඇතුළ අලුත්: 1.0.2”), ඒත් party එක දිගටම යනවා (“තාමත් orange ✓”).

#### Beginner

**In simple words**

You sew little name tags into the clothes: “hat”, “jacket”, “shoes”. Then you say: “The jacket in orange, please!” It doesn’t matter how many hats there are.

**Like in real life**

Every child has a hook with a name on it. It doesn’t matter if there’s a new hook at the front.

**සරලව කිව්වොත්**

ඔයා ඇඳුම් වල පොඩි නම් ලේබල් මහනවා: “තොප්පිය”, “jacket”, “සපත්තු”. ඊට පස්සේ කියනවා: “Jacket එක orange කරන්න!” තොප්පි කීයක් තිබුණත් කමක් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම ළමයෙක්ටම නම ගහපු කොක්කක් තියෙනවා. ඉස්සරහට අලුත් කොක්කක් ආවත් කමක් නැහැ.

#### Advanced

**How it works**

- **A name is a promise.** With a fixed name on the field, the colour was still there after the same update (tried out).
- **Several ways to offer it:** an attribute such as data-slot="field", a class name for each piece, or a CSS variable such as --picker-colour (general). This website’s parts have such a data-slot (this app).
- **Even better:** an option with a name, such as look="party". Then the library knows about it, and tests it (general).
- **Now it’s part of the contract.** To rename it, you need a new big version (general). See Component Versioning.
- **Web Components go further.** There, the browser itself keeps the inside closed. See Shadow DOM.

**Example**

_The name stays the same_

```
const byName = (all, name) =>
  all.find((part) => part === name);

byName(["field", "list"], "field");
// "field"
byName(["image", "field"], "field");
// "field"
```

**මෙය වැඩ කරන හැටි**

- **නමක් කියන්නේ පොරොන්දුවක්:** Field එකට ස්ථිර නමක් තිබුණාම, ඒ update එකෙන්ම පස්සෙත් පාට තිබුණා (try කරලා බැලුවා).
- **ඒක දෙන්න විදිහ කීපයක් තියෙනවා:** data-slot="field" වගේ attribute එකක්, හැම කෑල්ලකටම class name එකක්, නැත්නම් --picker-colour වගේ CSS variable එකක් (general). මේ website එකේ parts වලත් එහෙම data-slot එකක් තියෙනවා (මේ app එක).
- **ඊටත් වඩා හොඳයි:** look="party" වගේ නමක් තියෙන option එකක්. එතකොට library එක ඒක දන්නවා, test කරනවා (general).
- **දැන් ඒක contract එකේ කොටසක්:** නම වෙනස් කරන්න අලුත් ලොකු version එකක් ඕන (general). Component Versioning බලන්න.
- **Web Components තව ඉස්සරහට යනවා:** එතන ඇතුළ වහගෙන ඉන්නේ browser එකම. Shadow DOM බලන්න.

**උදාහරණය**

_නම වෙනස් වෙන්නේ නැහැ_

```
const byName = (all, name) =>
  all.find((part) => part === name);

byName(["field", "list"], "field");
// "field"
byName(["image", "field"], "field");
// "field"
```

_Words to know:_ Styling hook, Breaking change · _Message:_ Paint for the piece called “field”

---

## Scenario: Nobody looks after it any more · දැන් ඒක බලාගන්න කවුරුත් නැහැ

The library is old and has to go. How many pages have to change?

Library එක පරණයි, අයින් කරන්න වෙනවා. Pages කීයක් වෙනස් කරන්න ඕනද?

### 1. Dust on the box · පෙට්ටියේ දූවිලි

**Watch:** Three years later, nobody repairs the library any more (“last repair: 3 years ago”). The website would like the new React, and the picker can’t do that (“I don’t know that one”). It has to go. But the pages took it straight from the shelf, without a wrapper (“it’s on 12 pages ✗”).

**බලන්න:** අවුරුදු තුනකට පස්සේ, library එක හදන්න කවුරුත් නැහැ (“හැදුවේ අවුරුදු 3කට කලින්”). Website එකට අලුත් React එක ඕන, picker එකට ඒක බැහැ (“මම ඒක දන්නේ නැහැ”). ඒක අයින් කරන්න වෙනවා. ඒත් pages ඒක අරගෙන තියෙන්නේ රාක්කෙන්මයි, wrapper එකක් නැතුව (“pages 12ක තියෙනවා ✗”).

#### Beginner

**In simple words**

The puppet shop has closed. The puppet’s string breaks, and nobody sells that kind any more. And you need the puppet in twelve shows!

**Like in real life**

The printer still works, but nobody sells the ink for it.

**සරලව කිව්වොත්**

Puppet කඩේ වහලා. Puppet ගේ නූල කැඩෙනවා, ඒ ජාතියේ ඒවා විකුණන්න දැන් කවුරුත් නැහැ. ඔයාට shows දොළහකටම puppet ව ඕන!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Printer එක තාම වැඩ, ඒත් ඒකට ink විකුණන්නේ කවුරුත් නැහැ.

#### Advanced

**How it works**

- **It happens.** People change jobs, and companies change plans. A library that you don’t pay for doesn’t owe you anything (general).
- **Signs:** no release for a long time, questions that nobody answers, and a warning when you install it (general).
- **The first thing that breaks is often an update of something else:** the library says which React it fits, and the new one isn’t among them (general).
- **The real problem is the 12 places,** and not the library. Each page knows its names, its options and its habits (general).
- **Don’t wait too long.** The security of an old library is your problem, too. See Software Supply Chain Security.

**Example**

_Days since the last repair_

```
const days = (from, to) =>
  (new Date(to) - new Date(from))
    / 864e5;

days("2023-12-28", "2026-12-28");
// 1096
```

**මෙය වැඩ කරන හැටි**

- **ඒක වෙන දෙයක්:** මිනිස්සු jobs මාරු කරනවා, companies plans වෙනස් කරනවා. ඔයා සල්ලි නොගෙවන library එකක් ඔයාට මුකුත් දෙන්න බැඳිලා නැහැ (general).
- **ලකුණු මොනවද?** ගොඩක් කල් release එකක් නැති එක, කවුරුත් උත්තර නොදෙන ප්‍රශ්න, install කරනකොට එන warning එකක් (general).
- **මුලින්ම කැඩෙන්නේ ගොඩක් වෙලාවට වෙන දේක update එකක්:** ගැළපෙන්නේ මොන React එකද කියලා library එක කියනවා, අලුත් එක ඒකේ නැහැ (general).
- **ඇත්ත ප්‍රශ්නේ තැන් 12:** Library එක නෙවෙයි. ඒකේ නම්, options, පුරුදු හැම page එකක්ම දන්නවා (general).
- **ගොඩක් කල් ඉන්න එපා:** පරණ library එකක security එකත් ඔයාගේ ප්‍රශ්නයක්. Software Supply Chain Security බලන්න.

**උදාහරණය**

_අන්තිම හැදිල්ලේ ඉඳන් දවස් කීයද?_

```
const days = (from, to) =>
  (new Date(to) - new Date(from))
    / 864e5;

days("2023-12-28", "2026-12-28");
// 1096
```

_Words to know:_ Maintenance, Peer dependency · _Message:_ Which React the old library fits

---

### 2. One door to change · වෙනස් කරන්න එක දොරයි

**Watch:** This time, the pages only know the zoo’s own picker (“we ask for AnimalPicker”). Kai takes another library from the shelf (“a new one, please”), and connects it behind the same name (“new body, same jobs ✓”). The same tests as before say whether it’s right (“same tests, all fine ✓”). The pages don’t notice anything (“12 pages, 1 change ✓”).

**බලන්න:** මේ පාර pages දන්නේ zoo එකේම picker එක විතරයි (“අපිට ඕන AnimalPicker”). Kai රාක්කෙන් වෙන library එකක් ගන්නවා (“අලුත් එකක් දෙන්න”), ඒක ඒ නමටම පිටිපස්සෙන් සම්බන්ධ කරනවා (“අලුත් body, වැඩ ඒවාම ✓”). හරිද කියලා කියන්නේ කලින් තිබුණ tests ම (“ඒ tests ම, ඔක්කොම හරි ✓”). Pages වලට මුකුත් දැනෙන්නේ නැහැ (“pages 12, වෙනස් කළේ 1 ✓”).

#### Beginner

**In simple words**

You get a new puppet, put the blue jacket on it, and lay it in the box called “Croco”. In all twelve shows, they ask for Croco, just like before. You only try its mouth once more, to be sure.

**Like in real life**

If the light bulb breaks, you change the bulb. The lamp stays, and so does the switch.

**සරලව කිව්වොත්**

අලුත් puppet කෙනෙක් ලැබෙනවා. ඔයා එයාට නිල් jacket එක අන්දලා, “Croco” කියන පෙට්ටියට දානවා. Shows දොළහේම ඉල්ලන්නේ Croco ව, කලින් වගේම. ඔයා කට විතරක් ආයෙත් ඇරලා බලනවා, හරිද කියලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Bulb එක පිච්චුණොත් මාරු කරන්නේ bulb එක. Lamp එක එහෙමම තියෙනවා, switch එකත් එහෙමයි.

#### Advanced

**How it works**

- **One file instead of 12.** Only the wrapper knows the library, so only the wrapper changes (worked out).
- **The tests are the safety net.** They ask for what a visitor sees, and so they fit the new one as well (general).
- **Small differences stay:** another animation, other keys, or another order in the page. Go through them with a list (general).
- **Move step by step.** If there’s no wrapper yet, build one first, around the old library. Move the pages to it, and then change the inside (general). See Strangler Fig Pattern.
- **If it’s a pattern that you copied,** nobody can take it away from you. But nobody repairs it for you either (general).

**Example**

_How many files have to change?_

```
const pages = 12;
const changes = (wrapped) =>
  wrapped ? 1 : pages;

changes(false); // 12
changes(true); // 1
```

**මෙය වැඩ කරන හැටි**

- **12ක් වෙනුවට එක file එකයි:** Library එක දන්නේ wrapper එක විතරයි, ඒ නිසා වෙනස් වෙන්නේ wrapper එක විතරයි (ගණන් හදලා).
- **Tests තමයි safety net එක:** ඒවා අහන්නේ visitor කෙනෙක්ට පේන දේ ගැන, ඒ නිසා අලුත් එකටත් ගැළපෙනවා (general).
- **පොඩි වෙනස්කම් ඉතුරු වෙනවා:** වෙන animation එකක්, වෙන keys, page එකේ වෙන පිළිවෙළක්. List එකක් අරගෙන එකින් එක බලන්න (general).
- **පියවරෙන් පියවර යන්න:** තාම wrapper එකක් නැත්නම්, මුලින් එකක් හදන්න, පරණ library එක වටේට. Pages ඒකට ගේන්න, ඊට පස්සේ ඇතුළ මාරු කරන්න (general). Strangler Fig Pattern බලන්න.
- **ඔයා copy කරපු pattern එකක් නම්:** ඒක ඔයාගෙන් කාටවත් ගන්න බැහැ. ඒත් ඔයා වෙනුවෙන් හදන්නත් කවුරුත් නැහැ (general).

**උදාහරණය**

_වෙනස් කරන්න files කීයද?_

```
const pages = 12;
const changes = (wrapped) =>
  wrapped ? 1 : pages;

changes(false); // 12
changes(true); // 1
```

_Words to know:_ Wrapper, Regression · _Message:_ The same name as before

---

## Parts of the scene

### Visitors (visitors)

|                   | English                                                                                                                                                                                      | සිංහල                                                                                                                                                                                            |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | People                                                                                                                                                                                       | People                                                                                                                                                                                          |
| Simple summary    | The children at your show: one watches, one plays, and one listens.                                                                                                                          | ඔයාගේ show එකේ ළමයි: එක්කෙනෙක් බලනවා, එක්කෙනෙක් සෙල්ලම් කරනවා, එක්කෙනෙක් අහගෙන ඉන්නවා.                                                                                                                    |
| Like in real life | Like friends at a party: some dance, some sing, and some just like the music.                                                                                                                | හරියට party එකක යාළුවෝ වගේ: සමහරු නටනවා, සමහරු සිංදු කියනවා, සමහරු music අහනවා විතරයි.                                                                                                                    |
| What it does      | Pick an animal                                                                                                                                                                               | සතෙක් තෝරනවා                                                                                                                                                                                     |
| Talks to          | The look; The behaviour; The words                                                                                                                                                           | The look; The behaviour; The words                                                                                                                                                              |
| Technical summary | People use the same page in different ways: with a mouse or a finger, with keys only, or with a screen reader.                                                                               | මිනිස්සු එකම page එක වෙන වෙන විදිහට පාවිච්චි කරනවා: mouse එකෙන් හරි ඇඟිල්ලෙන්, keys වලින් විතරක්, නැත්නම් screen reader එකකින්.                                                                                       |
| How it works      | Many mix them. Somebody with a broken arm uses keys for a few weeks, and somebody with a screen reader often uses keys, too. So a picker has to work for all of them, not for one at a time. | ගොඩක් අය ඒවා එකතු කරලා පාවිච්චි කරනවා. අත කැඩුණ කෙනෙක් සති කීපයක් keys පාවිච්චි කරනවා, screen reader එකක් තියෙන කෙනෙකුත් ගොඩක් වෙලාවට keys පාවිච්චි කරනවා. ඒ නිසා picker එකක් හැමෝටම වැඩ කරන්න ඕන, එක්කෙනෙක්ට විතරක් නෙවෙයි. |
| Responsibilities  | Use the page                                                                                                                                                                                 | Page එක පාවිච්චි කරනවා                                                                                                                                                                             |
| Inputs            | What they see, hear or feel                                                                                                                                                                  | පේන, ඇහෙන, දැනෙන දේවල්                                                                                                                                                                           |
| Outputs           | Clicks, taps and keys                                                                                                                                                                        | Clicks, taps, keys                                                                                                                                                                              |
| Examples          | arrow keys, please                                                                                                                                                                           | arrow keys ඕන                                                                                                                                                                                   |
| Advantages        | They notice what a machine can’t                                                                                                                                                             | Machine එකකට පේන්නේ නැති දේ එයාලට පේනවා                                                                                                                                                           |
| Limitations       | You can’t tell from the code who comes                                                                                                                                                       | එන්නේ කවුද කියලා code එකෙන් කියන්න බැහැ                                                                                                                                                               |
| Technologies      | Mouse and touch, Keyboard, NVDA, JAWS, VoiceOver                                                                                                                                             |                                                                                                                                                                                                 |

### The look (look)

|                   | English                                                                                                                                                      | සිංහල                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Styles                                                                                                                                                       | Styles                                                                                                                     |
| Simple summary    | The puppet’s clothes. You can change them, and it’s still the same puppet.                                                                                   | Puppet ගේ ඇඳුම්. මාරු කරන්න පුළුවන්, ඒත් ඉන්නේ ඒ puppet මයි.                                                                         |
| Like in real life | Like a raincoat or pyjamas: you look different, but it’s still you.                                                                                          | හරියට වැහි කබායක් හරි pyjamas හරි වගේ: පේන්නේ වෙනස් විදිහට, ඒත් ඒ ඔයාමයි.                                                             |
| What it does      | Makes it pretty                                                                                                                                              | ලස්සන කරනවා                                                                                                                 |
| Talks to          | The behaviour                                                                                                                                                | The behaviour                                                                                                              |
| Technical summary | Colours, corners, spacing, font, and how each state looks.                                                                                                   | Colours, corners, spacing, font, හැම state එකක්ම පේන විදිහ.                                                                   |
| How it works      | It takes its values from the design tokens, and hangs on the places that the behaviour offers: a class name for each piece, and an attribute for each state. | Values ගන්නේ design tokens වලින්. එල්ලෙන්නේ behaviour එක දෙන තැන් වල: හැම කෑල්ලකටම class name එකක්, හැම state එකකටම attribute එකක්. |
| Responsibilities  | Show what can be used, and what’s marked                                                                                                                     | පාවිච්චි කරන්න පුළුවන් දේයි, mark වෙලා තියෙන දේයි පෙන්නනවා                                                                            |
| Inputs            | Values from the design tokens                                                                                                                                | Design tokens වල values                                                                                                    |
| Outputs           | What people see                                                                                                                                              | මිනිස්සුන්ට පේන දේ                                                                                                              |
| Examples          | blue, from our tokens                                                                                                                                        | tokens වලින් නිල්                                                                                                              |
| Advantages        | Can change without the behaviour                                                                                                                             | Behaviour එක නැතුව වෙනස් කරන්න පුළුවන්                                                                                           |
| Limitations       | Doesn’t make anything work                                                                                                                                   | මේකෙන් මුකුත් වැඩ කරන්නේ නැහැ                                                                                                   |
| Technologies      | CSS, CSS variables, Tailwind CSS                                                                                                                             |                                                                                                                            |

### The behaviour (behaviour)

|                   | English                                                                                                                                                    | සිංහල                                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | State and events                                                                                                                                           | State and events                                                                                                                      |
| Simple summary    | The puppet’s body: it can wave and open its mouth.                                                                                                         | Puppet ගේ ඇඟ: අත වනන්නයි කට අරින්නයි පුළුවන්.                                                                                                 |
| Like in real life | Like the wheels under a toy car: without them, it only looks fast.                                                                                         | හරියට සෙල්ලම් car එකක යට තියෙන රෝද වගේ: ඒවා නැත්නම් වේගයි වගේ පේනවා විතරයි.                                                                    |
| What it does      | Opens, picks and closes                                                                                                                                    | අරිනවා, තෝරනවා, වහනවා                                                                                                                  |
| Talks to          | The look; The words; Zoo website                                                                                                                           | The look; The words; Zoo website                                                                                                      |
| Technical summary | The state (open, marked, picked), the keys, and where the focus goes.                                                                                      | State එක (open, marked, picked), keys, focus එක යන තැන.                                                                               |
| How it works      | It waits for clicks and keys, changes its state, and then tells the look and the words. It’s the hardest part to build, and the best reason for a library. | Clicks, keys එනකම් ඉඳලා state එක වෙනස් කරනවා, ඊට පස්සේ look එකටයි words වලටයි කියනවා. හදන්න අමාරුම කොටස මේක. Library එකක් ගන්න හොඳම හේතුවත් මේකයි. |
| Responsibilities  | Remember what’s open, marked and picked                                                                                                                    | ඇරිලද, mark වෙලා මොකක්ද, තෝරලා මොකක්ද කියලා මතක තියාගන්නවා                                                                                  |
| Inputs            | Clicks, keys, and what the page tells it                                                                                                                   | Clicks, keys, page එක කියන දේ                                                                                                          |
| Outputs           | A new state, and events for the page                                                                                                                       | අලුත් state එකක්, page එකට events                                                                                                        |
| Examples          | picked and closed                                                                                                                                          | තෝරලා වැහුවා                                                                                                                           |
| Advantages        | Solved once, for everybody                                                                                                                                 | එක පාරක් හැදුවම හැමෝටම ඇති                                                                                                               |
| Limitations       | Often the biggest piece to download                                                                                                                        | ගොඩක් වෙලාවට download කරන ලොකුම කෑල්ල                                                                                                    |
| Technologies      | React, Base UI, Radix                                                                                                                                      |                                                                                                                                       |

### The words (words)

|                   | English                                                                                                                          | සිංහල                                                                                            |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Kind              | Name, role and state                                                                                                             | Name, role and state                                                                            |
| Simple summary    | The puppet’s voice. You know who it is, even with your eyes shut.                                                                | Puppet ගේ කටහඬ. ඇස් පියාගෙන හිටියත් කවුද කියලා ඔයා දන්නවා.                                              |
| Like in real life | Like Grandma on the phone: one “hello”, and you know who’s there.                                                                | හරියට phone එකේ ආච්චි වගේ: “හෙලෝ” කිව්ව ගමන් කවුද කියලා ඔයා දන්නවා.                                      |
| What it does      | Says what it is                                                                                                                  | මොකක්ද කියලා කියනවා                                                                                |
| Talks to          | The behaviour                                                                                                                    | The behaviour                                                                                   |
| Technical summary | The role, the name and the state that the browser passes on to screen readers.                                                   | Browser එක screen readers වලට දෙන role එක, නම, state එක.                                        |
| How it works      | The library knows the role and the state. The name has to come from the app, because only the app knows that it’s about animals. | Role එකයි state එකයි library එක දන්නවා. නම එන්න ඕන app එකෙන්, මොකද මේ සත්තු ගැන කියලා දන්නේ app එක විතරයි. |
| Responsibilities  | Say what it is, what it’s called, and how it is right now                                                                        | මොකක්ද, නම මොකක්ද, දැන් කොහොමද කියලා කියනවා                                                          |
| Inputs            | The state, and a name from the app                                                                                               | State එක, app එකෙන් නමක්                                                                          |
| Outputs           | What a screen reader can say                                                                                                     | Screen reader එකකට කියන්න පුළුවන් දේ                                                                 |
| Examples          | Penguin, 3 of 3                                                                                                                  | Penguin, 3 of 3                                                                                 |
| Advantages        | Helps tests to find the part, too                                                                                                | Tests වලටත් part එක හොයාගන්න ලේසියි                                                                 |
| Limitations       | Nobody sees it on the screen, so mistakes stay hidden                                                                            | Screen එකේ පේන්නේ නැහැ, ඒ නිසා වැරදි හැංගිලා තියෙනවා                                                 |
| Technologies      | HTML, ARIA, The accessibility tree                                                                                               |                                                                                                 |

### Library shelf (shelf)

|                   | English                                                                                                                                      | සිංහල                                                                                                                                     |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Component libraries                                                                                                                          | Component libraries                                                                                                                      |
| Simple summary    | The puppet shop: with clothes, without clothes, or as a pattern.                                                                             | Puppet කඩේ: ඇඳුම් එක්ක, ඇඳුම් නැතුව, නැත්නම් pattern එකක් විදිහට.                                                                                   |
| Like in real life | Like the shop for cakes: a finished one, a plain one, or a recipe.                                                                           | හරියට cake කඩේ වගේ: හදලා ඉවර එකක්, icing නැති එකක්, නැත්නම් recipe එකක්.                                                                        |
| What it does      | Has ready-made parts                                                                                                                         | හදපු parts තියාගෙන ඉන්නවා                                                                                                                   |
| Talks to          | The behaviour; Zoo website                                                                                                                   | The behaviour; Zoo website                                                                                                               |
| Technical summary | Component libraries that others have built. They come with a look, without one, or as code that you copy into your project.                  | අනිත් අය හදපු component libraries. Look එකක් එක්ක, නැතුව, නැත්නම් ඔයාගේ project එකට copy කරන code විදිහට එනවා.                                     |
| How it works      | You install a version, or copy the code. What you may use is what comes through the front door. Everything behind it can change at any time. | ඔයා version එකක් install කරනවා, නැත්නම් code එක copy කරනවා. පාවිච්චි කරන්න පුළුවන් ඉස්සරහා දොරෙන් එන දේ. පිටිපස්සේ තියෙන ඔක්කොම ඕන වෙලාවක වෙනස් වෙන්න පුළුවන්. |
| Responsibilities  | Offer tested parts                                                                                                                           | Test කරපු parts දෙනවා                                                                                                                     |
| Inputs            | Parts that are packed up                                                                                                                     | Pack කරපු parts                                                                                                                           |
| Outputs           | Parts for your app                                                                                                                           | ඔයාගේ app එකට parts                                                                                                                      |
| Examples          | one front door                                                                                                                               | ඉස්සරහා දොර එකයි                                                                                                                           |
| Advantages        | The hard part is done already                                                                                                                | අමාරු කොටස දැනටමත් ඉවරයි                                                                                                                    |
| Limitations       | One day, somebody may stop looking after it                                                                                                  | දවසක ඒක බලාගන්න කවුරුත් නැති වෙන්න පුළුවන්                                                                                                        |
| Technologies      | MUI, Base UI, shadcn/ui                                                                                                                      |                                                                                                                                          |

### Test table (tests)

|                   | English                                                                                                                                  | සිංහල                                                                                             |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Kind              | Tests                                                                                                                                    | Tests                                                                                            |
| Simple summary    | Here, you try out whether the mouth opens, before the show starts.                                                                       | Show එක පටන් ගන්න කලින්, කට ඇරෙනවද කියලා බලන තැන.                                                     |
| Like in real life | Like pulling the brakes of your bike before you ride down the hill.                                                                      | හරියට කන්දෙන් පහළට යන්න කලින් bicycle එකේ brakes අල්ලලා බලනවා වගේ.                                      |
| What it does      | Finds what’s broken                                                                                                                      | කැඩුණ දේ හොයාගන්නවා                                                                                |
| Talks to          | Zoo website                                                                                                                              | Zoo website                                                                                      |
| Technical summary | Tests that use the part like a visitor, a check for common mistakes, and pictures of each look.                                          | Visitor කෙනෙක් වගේ part එක පාවිච්චි කරන tests, සාමාන්‍ය වැරදි හොයන check එකක්, හැම look එකකම පින්තූර.      |
| How it works      | They press the keys, read the words, and compare pictures. They don’t look at the inside, so they stay the same when the inside changes. | Keys ඔබනවා, words කියවනවා, පින්තූර සසඳනවා. ඇතුළ බලන්නේ නැහැ, ඒ නිසා ඇතුළ වෙනස් වුණත් tests වෙනස් වෙන්නේ නැහැ. |
| Responsibilities  | Stop a broken part before it goes out                                                                                                    | කැඩුණ part එකක් යන්න කලින් නවත්තනවා                                                                    |
| Inputs            | The finished part                                                                                                                        | හදලා ඉවර part එක                                                                                 |
| Outputs           | Passed, or what went wrong                                                                                                               | හරි, නැත්නම් වැරදුණේ මොකක්ද කියලා                                                                      |
| Examples          | but Tab skips it!                                                                                                                        | ඒත් Tab එකෙන් බැහැ!                                                                                |
| Advantages        | You can change the inside without fear                                                                                                   | බය නැතුව ඇතුළ වෙනස් කරන්න පුළුවන්                                                                       |
| Limitations       | They only find what somebody thought of                                                                                                  | හොයාගන්නේ කවුරුහරි හිතපු දේවල් විතරයි                                                                     |
| Technologies      | Playwright, Testing Library, axe-core                                                                                                    |                                                                                                  |

### Zoo website (website)

|                   | English                                                                                                 | සිංහල                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Kind              | Website                                                                                                 | Website                                                                                 |
| Simple summary    | Your show, with the finished puppet in it.                                                              | හදලා ඉවර puppet ඉන්න ඔයාගේ show එක.                                                      |
| Like in real life | Like a stage: the puppet comes from the box, and you make up the story.                                 | හරියට stage එකක් වගේ: puppet එන්නේ පෙට්ටියෙන්, කතාව හදන්නේ ඔයා.                                |
| What it does      | Asks which animal you’d like to see                                                                     | බලන්න ඕන කොයි සතාවද කියලා අහනවා                                                            |
| Talks to          | The behaviour; Library shelf; Test table                                                                | The behaviour; Library shelf; Test table                                                |
| Technical summary | Kai’s page. It tells the picker what there is to choose from, and gets told what was picked.            | Kai හදන page එක. තෝරන්න තියෙන දේ picker එකට කියනවා, තේරුවේ මොකක්ද කියලා picker එකෙන් දැනගන්නවා. |
| How it works      | It uses the picker by its name, and never looks inside. Through the lens, you can see the three layers. | Picker එක පාවිච්චි කරන්නේ නමින්, ඇතුළ බලන්නේ නැහැ. Lens එකෙන් බැලුවම layers තුනම පේනවා.            |
| Responsibilities  | Decide what happens with the choice                                                                     | තේරුව එක්ක මොකද කරන්නේ කියලා තීරණය කරනවා                                                     |
| Inputs            | What the visitor picked                                                                                 | Visitor තෝරපු දේ                                                                         |
| Outputs           | The animals, and where to start                                                                         | සත්තු ටික, පටන් ගන්න තැන                                                                     |
| Examples          | start with the lion                                                                                     | Lion ගෙන් පටන් ගන්න                                                                        |
| Advantages        | Doesn’t have to know the library                                                                        | Library එක දැනගන්න ඕන නැහැ                                                               |
| Limitations       | Has to give the picker its name                                                                         | Picker එකට නම දෙන්න ඕන                                                                   |
| Technologies      | React, Next.js, Vite                                                                                    |                                                                                         |

## Words to know

| Term                          | English                                                                             | සිංහල                                                                         |
| ----------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Component library             | A collection of tested interface parts that apps can use.                           | Apps වලට පාවිච්චි කරන්න පුළුවන්, test කරපු interface parts එකතුවක්.                    |
| Screen reader                 | A program that reads out what’s on the screen, or shows it in Braille.              | Screen එකේ තියෙන දේ කියවන, නැත්නම් Braille වලින් පෙන්නන program එකක්.                |
| State                         | What a part remembers right now, such as “open” or “Penguin is picked”.             | Part එකක් දැන් මතක තියාගෙන ඉන්න දේ. උදාහරණ: “ඇරිලා”, “Penguin ව තෝරලා”.           |
| Role                          | Says what kind of thing a part is, such as a button or a picker.                    | Part එකක් මොන ජාතියේ දෙයක්ද කියලා කියනවා. උදාහරණ: button එකක්, picker එකක්.         |
| Focus                         | The place on the page that the keyboard works on right now.                         | Page එකේ දැන් keyboard එක වැඩ කරන තැන.                                        |
| Headless component            | A part with behaviour and words, but without a look. You add the look yourself.     | Behaviour එකයි words උයි තියෙන, ඒත් look එකක් නැති part එකක්. Look එක දාන්නේ ඔයා.    |
| Wrapper                       | A small part of your own around somebody else’s. The app only knows yours.          | වෙන කෙනෙක් හදපු part එකක් වටේට ඔයා හදන පොඩි part එකක්. App එක දන්නේ ඔයාගේ එක විතරයි. |
| Design token                  | A design decision with a name, such as “color.brand” for the zoo’s colour.          | නමක් තියෙන design තීරණයක්. උදාහරණ: zoo එකේ පාටට “color.brand”.                   |
| Prop                          | A setting that a component gets from outside, such as its value.                    | Component එකකට එළියෙන් ලැබෙන setting එකක්. උදාහරණ: ඒකේ value එක.                |
| Event                         | A message from a part that something has happened, such as “picked: Penguin”.       | මොනවහරි වුණා කියලා part එකකින් එන message එකක්. උදාහරණ: “picked: Penguin”.         |
| Controlled component          | A part whose value is remembered outside. It shows what it’s told to show.          | Value එක එළියේ මතක තියාගෙන ඉන්න part එකක්. ඒක පෙන්නන්නේ පෙන්නන්න කියපු දේ.             |
| Automated accessibility check | A program that looks for common mistakes that shut people out.                      | සමහර අයට page එක පාවිච්චි කරන්න බැරි කරන, සාමාන්‍ය වැරදි හොයන program එකක්.          |
| Regression                    | Something that used to work, and doesn’t after a change.                            | කලින් වැඩ කරපු, වෙනසකට පස්සේ වැඩ නැති වුණ දෙයක්.                                    |
| Package                       | Code that’s packed up with a name and a version, so others can use it.              | අනිත් අයටත් පාවිච්චි කරන්න, නමකුයි version එකකුයි එක්ක pack කරපු code.                    |
| Entry point                   | A file of a package that others may import: its front door.                         | Package එකක අනිත් අයට import කරන්න පුළුවන් file එකක්. ඒකේ ඉස්සරහා දොර.               |
| Type definitions              | A description of what a part can be told, which the editor can read.                | Part එකකට කියන්න පුළුවන් මොනවද කියන විස්තරයක්. Editor එකට ඒක කියවන්න පුළුවන්.              |
| Implementation detail         | How something is done inside. It can change without a warning.                      | ඇතුළේ දෙයක් කරන විදිහ. කලින් නොකියා වෙනස් වෙන්න පුළුවන්.                                 |
| Styling hook                  | A name on a piece of a part that’s there so you can style it.                       | Style කරන්න පුළුවන් වෙන්න, part එකක කෑල්ලකට දීලා තියෙන නමක්.                          |
| Breaking change               | A change that makes old code stop working. It needs a new big version.              | පරණ code වැඩ නැති කරන වෙනසක්. ඒකට අලුත් ලොකු version එකක් ඕන.                      |
| Maintenance                   | Looking after something: repairs, updates, and answers to questions.                | දෙයක් බලාගන්න එක: හැදිලි, updates, ප්‍රශ්න වලට උත්තර.                               |
| Peer dependency               | Something a package needs, but doesn’t bring along, because the app has it already. | Package එකකට ඕන, ඒත් අරගෙන එන්නේ නැති දෙයක්, මොකද app එකේ ඒක දැනටමත් තියෙනවා.      |

## Message captions

| Message       | English                                | සිංහල                                    |
| ------------- | -------------------------------------- | --------------------------------------- |
| a-click       | A click with the mouse                 | Mouse එකෙන් click එකක්                    |
| tab           | The Tab key                            | Tab key එක                              |
| just-text     | What the browser tells a screen reader | Browser එක screen reader එකට කියන දේ     |
| arrow-down    | The arrow down                         | Arrow down key එක                       |
| enter-key     | The Enter key                          | Enter key එක                            |
| marked        | Which animal is marked now             | දැන් mark වෙලා ඉන්න සතා                   |
| spoken        | What a screen reader says              | Screen reader එක කියන දේ                 |
| with-look     | Everything ready-made                  | ඔක්කොම හදලා ඉවරයි                         |
| bare-parts    | A picker without a look                | Look එකක් නැති picker එකක්                 |
| copied        | Code that’s yours now                  | දැන් ඔයාගේම වුණ code එක                   |
| other-parts   | A picker from another library          | වෙන library එකක picker එකක්              |
| wrapper       | The picker, with a name of its own     | තමන්ගේම නමක් තියෙන picker එක               |
| same-name     | The same name as before                | කලින් තිබුණ නමම                             |
| animals       | What there is to choose from           | තෝරන්න තියෙන දේවල්                         |
| start-at      | Where to start                         | පටන් ගන්න තැන                             |
| reported      | What the visitor picked                | Visitor තෝරපු දේ                         |
| home-made     | Kai’s first picker                     | Kai මුලින්ම හදපු picker එක                  |
| new-picker    | The new picker                         | අලුත් picker එක                           |
| packed        | The parcel for the shelf               | රාක්කෙට යන parcel එක                     |
| front-door    | Through the front door                 | ඉස්සරහා දොරෙන්                            |
| the-picker    | What’s allowed out                     | එළියට දෙන දේ                             |
| inside        | A piece from the inside                | ඇතුළෙන් කෑල්ලක්                             |
| not-exported  | This door is locked                    | මේ දොර lock කරලා                        |
| paint-first   | Paint for whatever comes first         | මුලින්ම තියෙන දේට පාට                       |
| paint-by-name | Paint for the piece called “field”     | “field” කියන කෑල්ලට පාට                   |
| parcel-1-0-1  | The small repair                       | පොඩි හැදිල්ල                               |
| parcel-1-0-2  | The next change inside                 | ඇතුළේ ඊළඟ වෙනස                           |
| which-react   | Which React the old library fits       | පරණ library එක ගැළපෙන්නේ මොන React එකටද? |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge             | English                  | සිංහල                   |
| ----------------- | ------------------------ | ---------------------- |
| ten-minutes       | done in 10 minutes!      | විනාඩි 10න් ඉවරයි!         |
| works-for-me      | works for me ✓           | මට හරි ✓                |
| skips-me          | it skips me!             | මාව මඟඇරියා!            |
| a-button          | is that a button?        | මේ button එකක්ද?        |
| not-so-easy       | not so easy              | එච්චර ලේසි නැහැ          |
| one-thing         | looks like one thing     | එක දෙයක් වගේ            |
| three-things      | three things in it!      | දේවල් තුනක් තියෙනවා!       |
| colours-corners   | colours and corners      | colours, corners       |
| opens-closes      | opens, picks, closes     | open, pick, close      |
| says-what         | says what it is          | මොකක්ද කියලා කියනවා       |
| click             | click!                   | click!                 |
| open              | open ✓                   | ඇරුණා ✓                 |
| arrow-keys        | arrow keys, please       | arrow keys ඕන          |
| next-one          | next one, next one ✓     | ඊළඟ එක, ඊළඟ එක ✓       |
| reads-it          | Penguin, 3 of 3          | Penguin, 3 of 3        |
| i-know            | now I know, too ✓        | දැන් මමත් දන්නවා ✓        |
| enter             | Enter!                   | Enter!                 |
| picked            | picked and closed ✓      | තෝරලා වැහුවා ✓          |
| with-a-look       | with clothes on          | ඇඳුම් එක්ක                |
| their-look        | looks like everybody’s   | හැමෝගෙම එක වගේ         |
| without-a-look    | without clothes          | ඇඳුම් නැතුව               |
| you-make-it       | you make the look        | look එක ඔයා හදන්න       |
| a-pattern         | a pattern to copy        | copy කරන pattern එකක්   |
| your-code         | it’s your code now       | දැන් ඒක ඔයාගේ code      |
| no-colours        | no colours yet           | තාම පාට නැහැ           |
| from-tokens       | blue, from our tokens ✓  | tokens වලින් නිල් ✓        |
| didnt-change      | I didn’t change ✓        | මම වෙනස් වුණේ නැහැ ✓     |
| our-picker        | our AnimalPicker         | අපේ AnimalPicker       |
| one-door          | 12 pages, 1 door ✓       | pages 12ටම දොර 1යි ✓    |
| three-animals     | here are 3 animals       | සත්තු 3ක් මෙන්න            |
| start-lion        | start with the lion      | Lion ගෙන් පටන් ගන්න       |
| lion-it-is        | lion it is ✓             | හරි, Lion ✓             |
| they-picked       | they picked the penguin  | Penguin ව තෝරගත්තා      |
| here-are-penguins | then here are penguins ✓ | මෙන්න penguins ✓        |
| machine-looks     | a machine looks at it    | machine එකක් බලනවා      |
| no-problems       | 0 problems found         | ප්‍රශ්න 0යි               |
| tab-skips         | but Tab skips it!        | ඒත් Tab එකෙන් බැහැ!      |
| keys-words-look   | keys, words, look ✓      | keys, words, look ✓    |
| for-everybody     | ready for everybody ✓    | හැමෝටම ලෑස්තියි ✓         |
| whats-in-it       | code, types, styles      | code, types, styles    |
| stays-here        | the rest stays here      | ඉතුරු ඒවා මෙතනම          |
| just-the-picker   | just the picker, please  | picker එක විතරක්         |
| one-front-door    | one front door ✓         | ඉස්සරහා දොර එකයි ✓       |
| locked            | the inside is locked     | ඇතුළ lock කරලා          |
| can-change        | I can still change ✓     | වෙනස් වෙන්න පුළුවන් ✓       |
| orange-party      | orange for the party!    | party එකට orange!      |
| first-thing       | the first thing in it ✓  | මුලින්ම තියෙන එක ✓         |
| small-repair      | small repair: 1.0.1      | පොඩි හැදිල්ලක්: 1.0.1      |
| picture-first     | a picture comes first    | මුලින් පින්තූරයක්             |
| blue-again        | it’s blue again ✗        | ආයෙත් නිල් ✗              |
| names             | a name for each piece    | හැම කෑල්ලකටම නමක්        |
| field-in-orange   | the field in orange ✓    | field එක orange ✓      |
| new-inside        | new inside: 1.0.2        | ඇතුළ අලුත්: 1.0.2         |
| still-orange      | still orange ✓           | තාමත් orange ✓          |
| last-repair       | last repair: 3 years ago | හැදුවේ අවුරුදු 3කට කලින්     |
| dont-know         | I don’t know that one    | මම ඒක දන්නේ නැහැ        |
| on-12-pages       | it’s on 12 pages ✗       | pages 12ක තියෙනවා ✗     |
| we-ask-for        | we ask for AnimalPicker  | අපිට ඕන AnimalPicker    |
| a-new-one         | a new one, please        | අලුත් එකක් දෙන්න           |
| new-body          | new body, same jobs ✓    | අලුත් body, වැඩ ඒවාම ✓   |
| same-tests        | same tests, all fine ✓   | ඒ tests ම, ඔක්කොම හරි ✓  |
| one-change        | 12 pages, 1 change ✓     | pages 12, වෙනස් කළේ 1 ✓ |
