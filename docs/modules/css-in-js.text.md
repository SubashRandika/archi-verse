# CSS-in-JS module text (English and Sinhala)

- **Generated** by `npm run docs:module-text` from
  `src/content/modules/css-in-js/text/`. Edit the TypeScript files, not this document.
- **Beginner** is written as if for a five-year-old, with an everyday example.
  **Advanced** keeps the technical depth and adds a worked example.
- **Sinhala** uses a friendly spoken style; technical terms stay in English.
- The learning objectives and scene notes are in
  [css-in-js.md](css-in-js.md).

---

## Main path

## Styles that know the data · Data දන්න styles

### 1. The button and its clothes · Button එකයි, ඒකේ ඇඳුමයි

**Watch:** Kai makes a button (“a button, please”). Its look goes into the same file (“and it should be blue”). The style library reads it (“I’ll sew that for you”), and makes a rule with a new name (“one rule: k7 is blue”). The page puts the name on the button (“blue and round ✓”). Nobody had to look for a second file (“all in one place ✓”).

**බලන්න:** Kai button එකක් හදනවා (“button එකක් දෙන්න”). ඒක පේන්න ඕන විදිහත් ලියන්නේ ඒ file එකේමයි (“ඒක නිල් වෙන්න ඕන”). Style library එක ඒක කියවනවා (“මම ඒක මහලා දෙන්නම්”). ඊට පස්සේ අලුත් නමක් එක්ක rule එකක් හදනවා (“rule එකයි: k7 නිල්”). Page එක ඒ නම button එකට දානවා (“නිල්, රවුම් ✓”). දෙවෙනි file එකක් හොයන්න කාටවත් ඕන වුණේ නැහැ (“ඔක්කොම එක තැනක ✓”).

#### Beginner

**In simple words**

You go to a tailor and say: “I’d like a blue shirt, please.” The tailor sews it for you, and puts a little tag in it: k7. That’s how everybody knows which shirt is yours. And you didn’t have to look for it in a big cupboard.

**Like in real life**

A toy comes with its batteries in the box. You don’t have to go to another shop for them.

**සරලව කිව්වොත්**

ඔයා ටේලර් කෙනෙක් ළඟට ගිහින් කියනවා: “මට නිල් shirt එකක් ඕන.” ටේලර් ඒක මහලා, ඒකේ පොඩි tag එකක් දානවා: k7. ඔයාගේ shirt එක මොකක්ද කියලා හැමෝම දැනගන්නේ ඒකෙන්. ලොකු අල්මාරියක හොයන්න ඕනත් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

සෙල්ලම් බඩුවක් එනකොට battery ටිකත් පෙට්ටියේම තියෙනවා. ඒවට වෙන කඩේකට යන්න ඕන නැහැ.

#### Advanced

**How it works**

- **You write the styles in JavaScript,** right next to the component they belong to (general). Well-known libraries are styled-components and Emotion (Emotion).
- **It’s still real CSS in the end.** The library turns the text into a rule and a class. :hover worked, too (tried out).
- **The names are made for you.** Our button got sc-bdnzsD jXnamB: one name for the component, and one for its look (tried out). So names can’t clash. See CSS Modules.
- **Tidying up is easy.** When you delete the component from your code, you delete its styles with it. Nothing is left over in another file (general).
- **Others can build on it.** With styled(Button), we made a second button. It kept the round corners, and its own colour won (tried out).
- **A spelling mistake stays quiet.** The styles are just text, so TypeScript didn’t complain when we wrote colour instead of color (tried out). You can often write objects instead of text, and then it can (general). See step 7.

**Example**

_The code, and the look it carries_

```
const Button = {
  text: "Buy",
  look: "background: blue",
};

Button.look; // "background: blue"
```

**මෙය වැඩ කරන හැටි**

- **Styles ලියන්නේ JavaScript වලින්:** ඒවා අයිති component එක ළඟමයි ඒවා තියෙන්නේ (general). හැමෝම දන්න libraries දෙකක් තමයි styled-components, Emotion (Emotion).
- **අන්තිමට ඒකත් ඇත්තම CSS:** Library එක ඒ අකුරු ටික rule එකකුයි class එකකුයි කරනවා. :hover ත් වැඩ කළා (try කරලා බැලුවා).
- **නම් හදන්නේ library එක:** අපේ button එකට ලැබුණේ sc-bdnzsD jXnamB: එකක් component එකේ නම, අනික ඒක පේන විදිහේ නම (try කරලා බැලුවා). ඒ නිසා නම් පැටලෙන්නේ නැහැ. CSS Modules බලන්න.
- **අස් කරන එක ලේසියි:** Code එකෙන් component එක මැකුවම, ඒකේ styles ත් ඒ එක්කම යනවා. වෙන file එකක මුකුත් ඉතුරු වෙන්නේ නැහැ (general).
- **ඒක උඩින් තව එකක් හදන්න පුළුවන්:** styled(Button) එකෙන් අපි දෙවෙනි button එකක් හැදුවා. රවුම් මුලු ටික එහෙමම තිබුණා, පාටින් දිනුවේ එයාගේම පාට (try කරලා බැලුවා).
- **අකුරු වැරදුණොත් කවුරුත් කියන්නේ නැහැ:** Styles කියන්නේ නිකම් අකුරු. ඒ නිසා color වෙනුවට colour කියලා ලිව්වම TypeScript මුකුත් කිව්වේ නැහැ (try කරලා බැලුවා). ගොඩක් වෙලාවට අකුරු වෙනුවට objects ලියන්න පුළුවන්, එතකොට ඒක අහු වෙනවා (general). Step 7 බලන්න.

**උදාහරණය**

_Code එකයි, ඒක පේන විදිහයි_

```
const Button = {
  text: "Buy",
  look: "background: blue",
};

Button.look; // "background: blue"
```

_Words to know:_ CSS-in-JS, Component · _Message:_ The button, with its look

---

### 2. Three tickets left · තව tickets තුනයි

**Watch:** There are lots of tickets (“50 left, no hurry”). Kai adds a wish to the button (“under 5? then orange”). Then lots of people come (“only 3 left!”). The library needs one more look (“orange? one more dress”), and adds it (“now there are two rules”). The button changes by itself (“orange, hurry up! ✓”).

**බලන්න:** Tickets ගොඩක් තියෙනවා (“තාම 50ක්, හදිසි නෑ”). Kai button එකට තව ඉල්ලීමක් එකතු කරනවා (“5ට අඩුද? එහෙනම් orange”). ඊට පස්සේ ගොඩක් මිනිස්සු එනවා (“තව 3යි තියෙන්නේ!”). Library එකට තව look එකක් ඕන වෙනවා (“orange? තව ඇඳුමක්”). ඒකත් එකතු කරනවා (“දැන් rules දෙකක්”). Button එක ඉබේම වෙනස් වෙනවා (“orange! ඉක්මන් වෙන්න ✓”).

#### Beginner

**In simple words**

You tell the tailor: “When it’s cold, I’d like the thick jacket.” Then you don’t have to think about it any more. It gets cold, and there’s the thick jacket. The tailor looks at the weather for you.

**Like in real life**

A traffic light knows by itself when to turn red. Nobody has to climb up and paint it.

**සරලව කිව්වොත්**

ඔයා ටේලර්ට කියනවා: “සීතල දවසට මට ඝන jacket එක ඕන.” එතකොට ඔයා ආයේ ඒ ගැන හිතන්න ඕන නැහැ. සීතල වෙනවා, මෙන්න ඝන jacket එක! ඔයා වෙනුවෙන් එළිය බලන්නේ ටේලර්.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

Traffic light එක රතු වෙන්න ඕන වෙලාව ඒකම දන්නවා. කවුරුත් උඩට නැගලා පාට ගාන්න ඕන නැහැ.

#### Advanced

**How it works**

- **A look can depend on props.** Instead of a fixed colour, there’s a function: ${(p) => (p.$left < 5 ? "orange" : "blue")}. With 3 tickets, the button was orange, and with 8 it was blue (tried out).
- **A new value means a new class.** The old rule isn’t changed. There’s a second one, and the button gets the other name (tried out).
- **The dollar sign keeps it private.** A prop called low ended up in the HTML, as low="yes". With $left, that didn’t happen (tried out).
- **A theme works the same way.** The whole page gets values such as a brand colour, and every component can read them. When we changed the theme, the text changed its colour at once (tried out). See Theming.
- **You can do it without a library, too.** Two classes and left < 5 ? "few" : "plenty" are enough for this button (general). It gets interesting when there are many such cases.

**Example**

_The number decides_

```
const look = ({ left }) =>
  left < 5 ? "orange" : "blue";

look({ left: 50 }); // "blue"
look({ left: 3 }); // "orange"
```

**මෙය වැඩ කරන හැටි**

- **Look එකක් props අනුව වෙනස් වෙන්න පුළුවන්:** හැමදාම එකම පාට වෙනුවට function එකක් තියෙනවා: ${(p) => (p.$left < 5 ? "orange" : "blue")}. Tickets 3ක් තියෙද්දී button එක orange, 8ක් තියෙද්දී නිල් (try කරලා බැලුවා).
- **අලුත් value එකක් කියන්නේ අලුත් class එකක්:** පරණ rule එක වෙනස් වෙන්නේ නැහැ. දෙවෙනි එකක් හැදෙනවා, button එකට ලැබෙන්නේ ඒ අනිත් නම (try කරලා බැලුවා).
- **Dollar ලකුණෙන් ඒක එළියට යන්නේ නැහැ:** low කියන prop එක HTML එකටත් ගියා, low="yes" කියලා. $left වලදී එහෙම වුණේ නැහැ (try කරලා බැලුවා).
- **Theme එකක් වැඩ කරන්නෙත් ඒ විදිහටමයි:** මුළු page එකටම brand පාට වගේ values ටිකක් ලැබෙනවා, හැම component එකකටම ඒවා කියවන්න පුළුවන්. අපි theme එක මාරු කළාම අකුරු වල පාට එවෙලේම මාරු වුණා (try කරලා බැලුවා). Theming බලන්න.
- **Library එකක් නැතුවත් ඒක කරන්න පුළුවන්:** මේ button එකට classes දෙකකුයි left < 5 ? "few" : "plenty" එකයි ඇති (general). වාසිය පේන්නේ මේ වගේ ඒවා ගොඩක් තියෙනකොට.

**උදාහරණය**

_තීරණය කරන්නේ අංකය_

```
const look = ({ left }) =>
  left < 5 ? "orange" : "blue";

look({ left: 50 }); // "blue"
look({ left: 3 }); // "orange"
```

_Words to know:_ Props, CSS-in-JS · _Message:_ The button, and when it turns orange

---

### 3. Same order, same clothes · ඉල්ලීම එකමයි, ඇඳුමත් එකමයි

**Watch:** The zoo has more tickets again (“50 new tickets”). The library remembers what it has made (“blue? I’ve got that”). So the button is blue at once (“blue again ✓”). Somebody buys ten tickets (“and now 40”). The number is a new one, but the look isn’t (“still blue? k7, as ever”). The lens shows it (“my button is k7”). Nothing was made twice (“still just two rules ✓”).

**බලන්න:** Zoo එකට ආයෙත් tickets ලැබෙනවා (“අලුත් tickets 50ක්”). Library එකට තමන් හදපු දේවල් මතකයි (“නිල්ද? ඒක තියෙනවා”). ඒ නිසා button එක එවෙලේම නිල් වෙනවා (“ආයෙත් නිල් ✓”). කවුරුහරි tickets දහයක් ගන්නවා (“දැන් 40යි”). අංකය අලුත්, ඒත් look එක අලුත් නැහැ (“තාම නිල්? ඒ k7 ම තමයි”). Lens එකෙන් ඒක පේනවා (“මගේ button එක k7”). මුකුත් දෙපාරක් හැදුවේ නැහැ (“තාම rules දෙකයි ✓”).

#### Beginner

**In simple words**

You go back to the tailor: “A blue shirt, please, just like last time.” The tailor opens the cupboard. There it is! It doesn’t have to be sewn again. The tailor only starts sewing when you want something new.

**Like in real life**

You ask a grown-up the same question twice. The second time, they already know the answer.

**සරලව කිව්වොත්**

ඔයා ආයෙත් ටේලර් ළඟට යනවා: “නිල් shirt එකක් දෙන්න, ගිය පාර වගේමයි.” ටේලර් අල්මාරිය අරිනවා. මෙන්න තියෙනවා! ඒක ආයේ මහන්න ඕන නැහැ. ටේලර් මහන්න ගන්නේ ඔයාට අලුත් දෙයක් ඕන වුණාම විතරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා ලොකු කෙනෙක්ගෙන් එකම ප්‍රශ්නේ දෙපාරක් අහනවා. දෙවෙනි පාර අහනකොට එයා උත්තරේ දන්නවා.

#### Advanced

**How it works**

- **The library works out the text first,** with all the values put in. Then it checks whether it has seen exactly this text before (general).
- **The class name comes from that text.** It’s a hash, so in the same component, the same text always gives the same name. The server and the browser came up with the same one, fwEruL (tried out).
- **What counts is the finished text, and not the value.** With 9, 8 and 50 tickets, our three buttons shared one class (tried out).
- **Rules stay once they’re there.** We took the buttons off the page, and their rules were still in it (tried out). That’s good if they come back, and a problem in step 6.
- **Why does the \<style> tag look empty?** In the finished app, the library adds its rules with insertRule. That’s faster, but the text of the tag stayed empty (tried out). You can still see the rules in the browser’s tools, in the styles of the button (general).

**Example**

_Same text, same name_

```
const made = new Map();
const nameOf = (css) => {
  if (!made.has(css))
    made.set(css, "c" + made.size);
  return made.get(css);
};

nameOf("blue"); // "c0"
nameOf("orange"); // "c1"
nameOf("blue"); // "c0"
```

**මෙය වැඩ කරන හැටි**

- **Library එක මුලින්ම හදන්නේ අකුරු ටික:** ඒකට values ඔක්කොම දානවා. ඊට පස්සේ, හරියටම මේ අකුරු ටිකම කලින් දැකලා තියෙනවද කියලා බලනවා (general).
- **Class නම එන්නේ ඒ අකුරු වලින්:** ඒක hash එකක්. ඒ නිසා එකම component එකේ, එකම අකුරු වලට හැමදාම එකම නම එනවා. Server එකටයි browser එකටයි ආවේ එකම නම: fwEruL (try කරලා බැලුවා).
- **වැදගත් අන්තිම අකුරු ටික, value එක නෙවෙයි:** Tickets 9, 8, 50 තියෙන buttons තුනම පාවිච්චි කළේ එකම class එක (try කරලා බැලුවා).
- **Rule එකක් ආවොත්, ඒක එතනම ඉන්නවා:** අපි buttons ටික page එකෙන් අයින් කළා, ඒත් rules ටික තාම තිබුණා (try කරලා බැලුවා). Buttons ආයෙත් ආවොත් ඒක හොඳයි. Step 6 දී නම් ඒක ප්‍රශ්නයක්.
- **\<style> tag එක හිස් වගේ පේන්නේ ඇයි?** ඉවර කරපු app එකේදී library එක rules දාන්නේ insertRule එකෙන්. ඒක වේගවත්, ඒත් tag එකේ අකුරු පෙනුණේ නැහැ (try කරලා බැලුවා). Browser එකේ tools වල, button එකේ styles බැලුවොත් rules ටික පේනවා (general).

**උදාහරණය**

_අකුරු එකමයි, නමත් එකමයි_

```
const made = new Map();
const nameOf = (css) => {
  if (!made.has(css))
    made.set(css, "c" + made.size);
  return made.get(css);
};

nameOf("blue"); // "c0"
nameOf("orange"); // "c1"
nameOf("blue"); // "c0"
```

_Words to know:_ Hash, CSS-in-JS · _Message:_ The button’s name: k7

---

## What it costs · ඒකට යන වියදම

### 4. Sewing while the guest waits · ඔයා බලන් ඉන්නකොට මහනවා

**Watch:** A visitor opens the page, and there’s nothing on it yet (“hello? anybody here?”). The code first has to be loaded (“I’m still on my way”). It isn’t alone (“and I bring 11 KB”). Only then can the work begin (“now I can start sewing”). The first rule is ready (“here’s the first rule”), and the button is there (“there you are! ✓”).

**බලන්න:** කෙනෙක් page එක අරිනවා, ඒත් තාම ඒකේ මුකුත් නැහැ (“හලෝ? කවුරුත් නැද්ද?”). මුලින්ම code එක load වෙන්න ඕන (“මම තාම එන ගමන්”). ඒක එන්නේ තනියම නෙවෙයි (“මම තව 11 KB ගේනවා”). වැඩ පටන් ගන්න පුළුවන් ඊට පස්සේ විතරයි (“දැන් මහන්න පුළුවන්”). පළවෙනි rule එක ලෑස්තියි (“මෙන්න පළවෙනි rule එක”). දැන් button එකත් ආවා (“ඔන්න ආවා! ✓”).

#### Beginner

**In simple words**

You come to the party, but your clothes aren’t ready yet. First the tailor has to arrive, with a big sewing machine. Then the tailor sews, and you wait behind the door. In the end, everything fits. But the others have already started with the cake.

**Like in real life**

Fresh pancakes are great. But you have to wait until they’re done. Bread from yesterday is on the table at once.

**සරලව කිව්වොත්**

ඔයා party එකට එනවා, ඒත් ඇඳුම තාම ලෑස්ති නැහැ. මුලින්ම ටේලර් එන්න ඕන, ලොකු මහන machine එකකුත් අරගෙන. ඊට පස්සේ ටේලර් මහනවා, ඔයා දොර පිටිපස්සේ බලන් ඉන්නවා. අන්තිමට ඔක්කොම හරියටම ගැළපෙනවා. ඒත් අනිත් අය cake එක කන්න පටන් අරන්!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

අලුත හදපු pancakes හරි රසයි. ඒත් ඒවා හැදෙනකම් බලන් ඉන්න ඕන. ඊයේ ගත්ත පාන් නම් එවෙලේම මේසෙට.

#### Advanced

**How it works**

- **This kind works at runtime:** the library is part of your app, and does its work in the visitor’s browser (general).
- **The library has to be loaded, too.** Our tiny page grew from 67.5 to 78.2 KB, so by about 11 KB (tried out). Other libraries have other sizes.
- **The browser can’t start early.** It can load a CSS file while the HTML is still coming in. Here, the rules only exist after the script has run (general).
- **Looks that depend on props need a little work each time:** put the text together, work out the name, and look it up (general). If a look never changes, drawing it again costs nothing (styled-components).
- **New rules mean new work for the browser.** It has to work out the styles again, and more often than with a CSS file. That’s one reason why React’s documentation doesn’t recommend adding \<style> tags at runtime (React).
- **Measure before you worry.** 300 redraws with a new rule each took 42 to 66 milliseconds on our computer, and 11 to 20 without new rules (tried out).

**Example**

_One after the other_

```
// milliseconds, made up
const script = 300;
const sewing = 20;
const cssFile = 80;

script + sewing; // 320
script + sewing - cssFile; // 240
```

**මෙය වැඩ කරන හැටි**

- **මේ ජාතිය වැඩ කරන්නේ runtime එකේදී:** Library එක ඔයාගේ app එකේ කෑල්ලක්. ඒක වැඩේ කරන්නේ visitor ගේ browser එකේ (general).
- **Library එකත් load වෙන්න ඕන:** අපේ පොඩි page එක 67.5 KB ඉඳන් 78.2 KB වෙනකම් ලොකු වුණා, ඒ කියන්නේ 11 KB ක් විතර (try කරලා බැලුවා). අනිත් libraries වල ගාණ වෙනස්.
- **Browser එකට කලින් පටන් ගන්න බැහැ:** HTML එක තාම එන අතරෙම CSS file එකක් load කරන්න පුළුවන්. මෙතනදී rules හැදෙන්නේ script එක වැඩ කළාට පස්සේ (general).
- **Props අනුව වෙනස් වෙන looks වලට හැම පාරම පොඩි වැඩක් තියෙනවා:** අකුරු ටික හදනවා, නම හොයනවා, කලින් තියෙනවද බලනවා (general). කවදාවත් වෙනස් නොවෙන look එකක් නම්, ආයෙත් අඳිනකොට වියදමක් නැහැ (styled-components).
- **අලුත් rules කියන්නේ browser එකට අලුත් වැඩ:** ඒකට styles ආයෙත් ගණන් හදන්න වෙනවා, CSS file එකකට වඩා වැඩි වාර ගාණක්. Runtime එකේදී \<style> tags දාන එක React documentation එකෙන් recommend කරන්නේ නැත්තේ ඒ නිසත් තමයි (React).
- **බය වෙන්න කලින් මැනලා බලන්න:** හැම පාරම අලුත් rule එකක් එක්ක 300 පාරක් ඇන්දම අපේ computer එකේ milliseconds 42ත් 66ත් අතර ගියා. අලුත් rules නැතුව 11ත් 20ත් අතර (try කරලා බැලුවා).

**උදාහරණය**

_එකකට පස්සේ එකක්_

```
// milliseconds, made up
const script = 300;
const sewing = 20;
const cssFile = 80;

script + sewing; // 320
script + sewing - cssFile; // 240
```

_Words to know:_ Runtime, Bundle · _Message:_ The app’s code, with the library

---

### 5. Dressed for the first visit · පළවෙනි පාරම ඇඳගෙන

**Watch:** This time, the server helps (“I’ll sew it beforehand”). It sends the styles that this page needs (“I came with the page”), together with the finished page. The visitor sees the blue button at once (“dressed from the start ✓”). The code arrives later (“sorry, I’m late”). The library sees that the work is done (“k7? it’s already here ✓”).

**බලන්න:** මේ පාර server එක උදව් කරනවා (“මම කලින්ම මහනවා”). මේ page එකට ඕන styles ටික ඒක එවනවා (“මම page එකත් එක්ක ආවා”). ඉවර කරපු page එකත් ඒ එක්කමයි. Visitor ට නිල් button එක එවෙලේම පේනවා (“මුල ඉඳන්ම ඇඳගෙන ✓”). Code එක එන්නේ පස්සේ (“සොරි, මම පරක්කුයි”). වැඩේ ඉවරයි කියලා library එකට පේනවා (“k7? ඒක මෙතන තියෙනවා ✓”).

#### Beginner

**In simple words**

Somebody called the tailor at home: “Tom is coming at three.” So the tailor sewed the shirt at home, and gave it to Tom to wear on the way. Tom arrives, and is dressed already! The tailor comes later, with the sewing machine, in case Tom needs something else.

**Like in real life**

You put on your swimsuit at home, under your clothes. At the pool, you can jump in right away.

**සරලව කිව්වොත්**

කවුරුහරි ටේලර්ගේ ගෙදරට call කරනවා: “Tom තුනට එනවා.” ටේලර් ගෙදරදීම shirt එක මහලා, එන ගමන් අඳින්න Tom ට දෙනවා. Tom එනකොටම ඇඳගෙන! ටේලර් machine එකත් අරගෙන පස්සේ එනවා, Tom ට තව මොනවහරි ඕන වුණොත් කියලා.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා ගෙදරදීම, ඇඳුම යටින් නාන ඇඳුම ඇඳගන්නවා. Pool එකට ගිය ගමන් පනින්න පුළුවන්.

#### Advanced

**How it works**

- **The server draws the page once,** and collects the rules it needs on the way. They go into the HTML, in a \<style> tag. Only the look that was used came along: the orange rule was there, and the blue one wasn’t (tried out).
- **You have to set that up.** With styled-components, a ServerStyleSheet collects the rules (tried out). In Next.js, you need a style registry and the hook useServerInsertedHTML for the components that also run in the browser (Next.js, styled-components).
- **It works without JavaScript, too.** With scripts turned off, the button was still orange (tried out).
- **Then the browser takes over.** The names have to be the same on both sides. They were, so nothing changed when the script started (tried out). See Hydration.
- **The visitor still loads the library.** The server only saves the waiting, and not the 11 KB (worked out).
- **A strict security policy can stop it all.** With style-src 'self', Chromium refused the styles, and our little app broke. With a nonce, a secret word for each visit, it worked again (styled-components, tried out). See Content Security Policy.

**Example**

_The server makes the same rule_

```
const css = ".k7{color:blue}";
const html = (styles) =>
  `<style>${styles}</style>` +
  `<button class="k7">`;

html(css).includes(".k7"); // true
html("").includes(".k7"); // false
```

**මෙය වැඩ කරන හැටි**

- **Server එක page එක එක පාරක් අඳිනවා:** ඒ ගමන් ඕන rules ටික එකතු කරගන්නවා. ඒවා HTML එක ඇතුළට යනවා, \<style> tag එකක. ආවේ පාවිච්චි කරපු look එක විතරයි: orange rule එක තිබුණා, නිල් එක තිබුණේ නැහැ (try කරලා බැලුවා).
- **ඒක ඔයා ලෑස්ති කරන්න ඕන:** styled-components වල නම් ServerStyleSheet එකක් rules එකතු කරනවා (try කරලා බැලුවා). Next.js වලදී, browser එකෙත් වැඩ කරන components වලට style registry එකකුයි useServerInsertedHTML කියන hook එකයි ඕන (Next.js, styled-components).
- **JavaScript නැතුවත් වැඩ:** Scripts off කරලා තිබුණත් button එක orange (try කරලා බැලුවා).
- **ඊට පස්සේ browser එක භාර ගන්නවා:** නම් දෙපැත්තේම එකම වෙන්න ඕන. ඒවා එකමයි, ඒ නිසා script එක පටන් ගත්තම මුකුත් වෙනස් වුණේ නැහැ (try කරලා බැලුවා). Hydration බලන්න.
- **Visitor තාමත් library එක load කරනවා:** Server එකෙන් ඉතුරු වෙන්නේ බලන් ඉන්න වෙලාව විතරයි, 11 KB නෙවෙයි (ගණන් හදලා).
- **තද security policy එකකින් මේ ඔක්කොම නවතින්න පුළුවන්:** style-src 'self' දැම්මම Chromium එක styles බාරගත්තේ නැහැ, අපේ පොඩි app එක කැඩුණා. Nonce එකක් කියන්නේ හැම visit එකකටම අලුත් රහස් වචනයක්. ඒක දැම්මම ආයෙත් වැඩ (styled-components, try කරලා බැලුවා). Content Security Policy බලන්න.

**උදාහරණය**

_Server එකත් ඒ rule එකම හදනවා_

```
const css = ".k7{color:blue}";
const html = (styles) =>
  `<style>${styles}</style>` +
  `<button class="k7">`;

html(css).includes(".k7"); // true
html("").includes(".k7"); // false
```

_Words to know:_ Server-side rendering, Hydration · _Message:_ The styles this page needs

---

### 6. A new dress for every number · හැම අංකෙකටම අලුත් ඇඳුමක්

**Watch:** Kai has added a bar (“a bar for what’s left”). Somebody buys tickets (“and now 40”), and the bar gets shorter (“new width? new dress”). And again (“30, by the way”). The library sews and sews (“and another one?!”), and the page fills up (“a rule for each number?!”). Then Kai has an idea (“one dress, with a belt”). That’s easy (“a belt? much better”), and it’s only one rule (“one rule is enough ✓”). Somebody brings tickets back (“40 again”). The number goes straight to the page (“only the belt moves ✓”).

**බලන්න:** Kai bar එකක් එකතු කරලා (“ඉතුරු ගාණට bar එකක්”). කවුරුහරි tickets ගන්නවා (“දැන් 40යි”). Bar එක කොට වෙනවා (“අලුත් පළල? අලුත් ඇඳුම”). ආයෙත් ගන්නවා (“ආ, දැන් නම් 30යි”). Library එක දිගටම මහනවා (“තවත් එකක්?!”). Page එක පිරෙනවා (“අංකයකට rule එක ගානේ?!”). එතකොට Kai ට අදහසක් එනවා (“පටියක් එක්ක ඇඳුමක්”). ඒක නම් ලේසියි (“පටියක්? ඒක නම් හොඳයි”). දැන් එක rule එකයි (“එක rule එකක් ඇති ✓”). කවුරුහරි tickets ආපහු දෙනවා (“ආයෙත් 40යි”). අංකය කෙලින්ම page එකට යනවා (“වෙනස් වෙන්නේ පටියයි ✓”).

#### Beginner

**In simple words**

You eat a biscuit, and your tummy gets a tiny bit bigger. The tailor sews you new trousers. Another biscuit, new trousers again! Soon the whole room is full of trousers. Then somebody says: “Why don’t you just sew a belt on?” Now you only pull the belt, and one pair is enough.

**Like in real life**

A drawer for every shoe size is a lot of drawers. A sandal with a strap fits everybody in the family.

**සරලව කිව්වොත්**

ඔයා biscuit එකක් කනවා, බඩ පොඩ්ඩක් ලොකු වෙනවා. ටේලර් අලුත් කලිසමක් මහනවා. තව biscuit එකක්, ආයෙත් අලුත් කලිසමක්! ටික වෙලාවකින් මුළු කාමරෙම කලිසම්. එතකොට කවුරුහරි කියනවා: “පටියක් දැම්මොත් ඉවරයි නේ?” දැන් ඔයා පටිය ඇද්දම ඇති, එක කලිසමක් ඇති.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හැම සපත්තු size එකකටම ලාච්චුවක් ගත්තොත් ලාච්චු ගොඩයි. පටියක් තියෙන sandal එකක් ගෙදර හැමෝටම හරියනවා.

#### Advanced

**How it works**

- **A new text is a new rule.** We gave a bar 300 different widths, and got 300 new rules (tried out).
- **A CSS variable needs one rule:** width: var(--n). The value is set on the element itself, with style={{ "--n": "40%" }}. After 300 widths, there was no new rule (tried out). See CSS Variables.
- **The library warns you while you’re developing.** After 200 classes for one component, it said: Over 200 classes were generated (styled-components, tried out).
- **What’s a good candidate?** Everything that moves: positions while dragging, progress, sizes, and colours that people pick themselves (general).
- **What can stay a normal prop?** Everything with a handful of values, such as “blue or orange” (general).
- **On the board, the old dresses disappear.** In a real page, they’d stay until it’s loaded again (tried out).

**Example**

_Many rules, or one_

```
const rules = (f) => new Set(
  Array.from({ length: 300 }, f),
).size;

rules((_, n) => `width: ${n}px`);
// 300
rules(() => "width: var(--n)");
// 1
```

**මෙය වැඩ කරන හැටි**

- **අලුත් අකුරු කියන්නේ අලුත් rule එකක්:** අපි bar එකකට පළලවල් 300ක් දුන්නා, අලුත් rules 300ක් ආවා (try කරලා බැලුවා).
- **CSS variable එකකට එක rule එකයි ඕන:** ඒ width: var(--n). Value එක දාන්නේ element එකටමයි, style={{ "--n": "40%" }} කියලා. පළලවල් 300කට පස්සෙත් අලුත් rule එකක් ආවේ නැහැ (try කරලා බැලුවා). CSS Variables බලන්න.
- **ඔයා හදන අතරේ library එකම අනතුරු අඟවනවා:** එක component එකකට classes 200ක් පැන්නම ඒක කිව්වා: Over 200 classes were generated (styled-components, try කරලා බැලුවා).
- **CSS variable එකක් හොඳ මොනවටද?** හෙල්ලෙන හැමදේටම: අදින අතරේ තැන, progress, sizes, මිනිස්සු තමන්ම තෝරන පාට (general).
- **සාමාන්‍ය prop එකක් ඇති මොනවටද?** Values කිහිපයක් විතරක් තියෙන හැමදේටම, “නිල් ද orange ද” වගේ (general).
- **Board එකේදී පරණ ඇඳුම් නැති වෙනවා:** ඇත්ත page එකක නම්, ආයෙත් load කරනකම් ඒවා එතනම ඉන්නවා (try කරලා බැලුවා).

**උදාහරණය**

_Rules ගොඩක්, නැත්නම් එකයි_

```
const rules = (f) => new Set(
  Array.from({ length: 300 }, f),
).size;

rules((_, n) => `width: ${n}px`);
// 300
rules(() => "width: var(--n)");
// 1
```

_Words to know:_ CSS variable, Runtime · _Message:_ One rule for every width

---

## In a big project · ලොකු project එකක

### 7. Sewn the night before · කලින් දවසේ රෑ මහලා

**Watch:** Kai writes down which looks there are (“only these two looks”). Now a different tailor can do it (“I sew the night before”). In the end, there’s a file as always (“a normal CSS file”). The page just loads it (“no sewing today ✓”). Kai would like the bar as well (“and the bar?”). But nobody knows today how many tickets there’ll be tomorrow (“how wide? I can’t know”). The belt helps here, too (“then with a belt!”). That works (“a belt? I can do that ✓”).

**බලන්න:** තියෙන looks මොනවද කියලා Kai ලියලා තියනවා (“looks දෙකයි තියෙන්නේ”). දැන් වෙන ටේලර් කෙනෙක්ට මේක කරන්න පුළුවන් (“මම කලින් රෑ මහනවා”). අන්තිමට හැමදාම වගේ file එකක් එනවා (“සාමාන්‍ය CSS file එකක්”). Page එක ඒක load කරනවා, එච්චරයි (“අද මහන්න දෙයක් නෑ ✓”). Kai ට bar එකත් ඕන (“එතකොට bar එක?”). ඒත් හෙට tickets කීයක් තියෙයිද කියලා අද කවුරුත් දන්නේ නැහැ (“පළල කීයද? මම දන්නේ නෑ”). මෙතනදීත් පටිය උදව් කරනවා (“එහෙනම් පටියක් එක්ක!”). ඒක හරි (“පටියක්? ඒක පුළුවන් ✓”).

#### Beginner

**In simple words**

The other tailor works at night, while you’re asleep. In the morning, your clothes are on the chair: one shirt for warm days, and one for cold days. You only pick one. But the tailor doesn’t know how much you’ll eat at breakfast. That’s why there’s a belt.

**Like in real life**

Your lunch box is packed in the evening. In the morning, you just take it with you. But nobody can pack your hot soup the night before.

**සරලව කිව්වොත්**

අනිත් ටේලර් වැඩ කරන්නේ රෑට, ඔයා නිදාගෙන ඉන්නකොට. උදේට ඔයාගේ ඇඳුම් පුටුව උඩ: රස්නේ දවසට එකයි, සීතල දවසට එකයි. ඔයා එකක් තෝරගන්නවා විතරයි. ඒත් ඔයා උදේට කොච්චර කයිද කියලා ටේලර් දන්නේ නැහැ. පටියක් තියෙන්නේ ඒකයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ lunch box එක හවසම ලෑස්ති කරනවා. උදේට ඒක අරගෙන යන්න විතරයි තියෙන්නේ. ඒත් උණු soup එක කලින් දවසේම දාන්න කාටවත් බැහැ.

#### Advanced

**How it works**

- **You write the styles in TypeScript, and the build tool runs that code.** Out comes a CSS file. In your app, only the names are left (vanilla-extract, tried out).
- **The visitor loads no tailor.** Nothing from our style file ended up in the JavaScript, except for the names (tried out).
- **Everything has to be known beforehand.** We asked for the width of the window, and the build stopped: window is not defined (tried out).
- **For the rest, there are CSS variables.** We set 300 widths, and there wasn’t one new rule (tried out).
- **The types help.** When we wrote colour instead of color, TypeScript stopped us at once (tried out).
- **Some libraries are strict on purpose.** vanilla-extract refused & p, because a style may only be about its own element (tried out). Compare step 5 of CSS Modules, where such a rule reached other parts.
- **Not everything gets better.** A look that nobody used was still in the CSS file (tried out). And you need a build tool that’s set up for it (vanilla-extract). Another library of this kind is StyleX: it writes a CSS file at build time, too (StyleX).

**Example**

_Only the names are left_

```
const look = {
  plenty: "k7",
  few: "m4",
};
const pick = (left) =>
  look[left < 5 ? "few" : "plenty"];

pick(50); // "k7"
pick(3); // "m4"
```

**මෙය වැඩ කරන හැටි**

- **Styles ලියන්නේ TypeScript වලින්, ඒ code එක run කරන්නේ build tool එක:** එළියට එන්නේ CSS file එකක්. ඔයාගේ app එකේ ඉතුරු වෙන්නේ නම් විතරයි (vanilla-extract, try කරලා බැලුවා).
- **Visitor ට ටේලර් කෙනෙක් load කරන්න ඕන නැහැ:** අපේ style file එකේ මුකුත් JavaScript එකට ගියේ නැහැ, නම් ටික ඇරෙන්න (try කරලා බැලුවා).
- **ඔක්කොම කලින් දැනගන්න ඕන:** අපි window එකේ පළල ඇහුවා, build එක නැවතුණා: window is not defined (try කරලා බැලුවා).
- **ඉතුරු ටිකට CSS variables තියෙනවා:** අපි පළලවල් 300ක් දැම්මා, අලුත් rule එකක්වත් ආවේ නැහැ (try කරලා බැලුවා).
- **Types වලින් උදව්වක් ලැබෙනවා:** color වෙනුවට colour කියලා ලිව්වම TypeScript අපිව එවෙලේම නැවැත්තුවා (try කරලා බැලුවා).
- **සමහර libraries ඕනකමින්ම තදයි:** vanilla-extract & p එක බාරගත්තේ නැහැ, මොකද style එකක් වදින්න ඕන තමන්ගේම element එකට විතරයි (try කරලා බැලුවා). CSS Modules වල step 5 එක්ක සසඳලා බලන්න, එතනදී එහෙම rule එකක් අනිත් කෑලි වලටත් ගියා.
- **හැමදේම හොඳ අතට හැරෙන්නේ නැහැ:** කවුරුත් ගත්තේ නැති look එකක් තාම CSS file එකේ තිබුණා (try කරලා බැලුවා). ඒ වගේම මේකට ලෑස්ති කරපු build tool එකක් ඕන (vanilla-extract). මේ ජාතියේ තව library එකක් තමයි StyleX: ඒකත් CSS file එක ලියන්නේ build time එකේදී (StyleX).

**උදාහරණය**

_ඉතුරු වෙන්නේ නම් විතරයි_

```
const look = {
  plenty: "k7",
  few: "m4",
};
const pick = (left) =>
  look[left < 5 ? "few" : "plenty"];

pick(50); // "k7"
pick(3); // "m4"
```

_Words to know:_ Build time, CSS variable, Type check · _Message:_ The two looks, written down

---

### 8. Which one fits? · හරියන්නේ මොන එකද?

**Watch:** Kai has to decide (“two tailors: which one?”). The first one likes looks that nobody knows in advance (“surprises? ask me”). The second one likes lists (“known looks? ask me”). The server has something to say, too (“I don’t know any theme”). The button only has two looks (“then the button moves”). For a while, both kinds are in the page (“old and new together”). The visitors don’t notice (“looks the same ✓”). And the rest can wait (“the bar stays with me”).

**බලන්න:** Kai ට තීරණයක් ගන්න වෙනවා (“ටේලර්ලා දෙන්නයි: කවුද?”). පළවෙනි එක්කෙනා කැමති කවුරුත් කලින් නොදන්න looks වලට (“අලුත් looks? මට කියන්න”). දෙවෙනි එක්කෙනා කැමති lists වලට (“දන්න looks? මට කියන්න”). Server එකටත් කියන්න දෙයක් තියෙනවා (“මම themes දන්නේ නෑ”). Button එකට තියෙන්නේ looks දෙකයි (“button එක යනවා”). ටික කාලයක් page එකේ ජාති දෙකම තියෙනවා (“පරණයි අලුතුයි එකට”). Visitors ලට ඒක දැනෙන්නේ නැහැ (“පේන්නේ කලින් වගේමයි ✓”). ඉතුරු ටික පස්සේ කරන්න පුළුවන් (“bar එක මගේ ළඟයි”).

#### Beginner

**In simple words**

Which tailor is better? That depends! For a costume that nobody has ever seen, you want somebody next to you. For ten white T-shirts, you want them ready in the morning. And you don’t have to throw your old clothes away today. One piece at a time is fine.

**Like in real life**

For your birthday, somebody bakes a cake just for you. For every other day, you buy bread.

**සරලව කිව්වොත්**

වඩා හොඳ මොන ටේලර්ද? ඒක තීරණය වෙන්නේ ඔයාට ඕන දේ අනුව! කවුරුත් කවදාවත් දැකලා නැති costume එකකට නම්, ටේලර් ඔයා ළඟ ඉන්න ඕන. සුදු T-shirts දහයක් නම්, උදේට ලෑස්ති වෙලා තියෙන්න ඕන. පරණ ඇඳුම් අදම විසි කරන්නත් ඕන නැහැ. එකින් එක මාරු කළාම ඇති.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ birthday එකට ඔයාටම කියලා cake එකක් හදනවා. අනිත් දවස් වලට පාන් ගන්නවා.

#### Advanced

**How it works**

- **First question: how many looks are there?** If you can write them all down, sew them beforehand. If only a few values are open, add CSS variables. React’s documentation recommends the same mix: CSS files for what’s fixed, and inline styles for what changes (React).
- **Second question: do you use server components?** They run on the server, and there’s no context there (general). styled-components 6.7.0 did work in one, also with a prop. But ThemeProvider does nothing there, so our theme was missing and the page stopped with an error (styled-components, tried out). Next.js has a list of the libraries that it supports in client components. styled-components is on it, and Emotion is still working on it (Next.js).
- **Third question: how is the library doing?** In 2025, the maintainer of styled-components wrote that it’s in “maintenance mode”, and advised against it for new projects. New versions have come out since then, with support for server components (styled-components). So an old project is no reason to panic, but look at the latest news before you start a new one (general).
- **For themes, take CSS variables.** They work with both kinds (general). In a server component, a colour such as var(--sc-brand, red) was fine, too (styled-components, tried out). See Theming.
- **You can move over piece by piece.** Both kinds only produce classes, so they can live on the same page (general). Start with parts that have few looks, and compare pictures. See Visual Regression Testing.
- **You may not need either.** If you like normal CSS files, see CSS Modules. If you’d rather not think of names, see Tailwind CSS (general).

**Example**

_How many looks are there?_

```
const tailor = ({ values }) =>
  values === "a few"
    ? "build time"
    : "CSS variable";

tailor({ values: "a few" });
// "build time"
tailor({ values: "endless" });
// "CSS variable"
```

**මෙය වැඩ කරන හැටි**

- **පළවෙනි ප්‍රශ්නේ: looks කීයක් තියෙනවද?** ඔක්කොම ලියලා තියන්න පුළුවන් නම්, කලින්ම මහන්න. Values කිහිපයක් විතරක් කලින් දන්නේ නැත්නම්, CSS variables එකතු කරන්න. React documentation එකෙන් recommend කරන්නෙත් ඒ විදිහමයි: වෙනස් නොවෙන ඒවට CSS files, වෙනස් වෙන ඒවට inline styles (React).
- **දෙවෙනි ප්‍රශ්නේ: ඔයා server components පාවිච්චි කරනවද?** ඒවා වැඩ කරන්නේ server එකේ, එතන context එකක් නැහැ (general). styled-components 6.7.0 එතනත් වැඩ කළා, prop එකක් එක්කත්. ඒත් එතනදී ThemeProvider එකෙන් මුකුත් වෙන්නේ නැහැ. ඒ නිසා අපේ theme එක තිබුණේ නැහැ, page එක error එකකින් නැවතුණා (styled-components, try කරලා බැලුවා). Client components වලට support කරන libraries වල list එකක් Next.js එකේ තියෙනවා. styled-components ඒකේ තියෙනවා, Emotion තාම ඒකට වැඩ කරනවා (Next.js).
- **තුන්වෙනි ප්‍රශ්නේ: library එකට දැන් කොහොමද?** 2025 දී styled-components බලාගන්න කෙනා ලිව්වා, ඒක “maintenance mode” එකේ කියලා, අලුත් projects වලට ඒක ගන්න එපා කියලත් කිව්වා. ඊට පස්සේ අලුත් versions ඇවිත් තියෙනවා, server components වල වැඩ කරන විදිහටත් (styled-components). ඒ නිසා පරණ project එකක් ගැන බය වෙන්න ඕන නැහැ, ඒත් අලුත් එකක් පටන් ගන්න කලින් අලුත්ම විස්තර බලන්න (general).
- **Themes වලට CSS variables ගන්න:** ඒවා ජාති දෙකත් එක්කම වැඩ (general). Server component එකකදීත් var(--sc-brand, red) වගේ පාටක් හරියට වැඩ කළා (styled-components, try කරලා බැලුවා). Theming බලන්න.
- **ටිකෙන් ටික මාරු වෙන්න පුළුවන්:** ජාති දෙකෙන්ම එන්නේ classes, ඒ නිසා දෙකම එකම page එකේ ඉන්න පුළුවන් (general). Looks ටිකක් විතරක් තියෙන parts වලින් පටන් අරගෙන, පින්තූර සසඳලා බලන්න. Visual Regression Testing බලන්න.
- **සමහරවිට ඔයාට දෙකම ඕන නැහැ:** සාමාන්‍ය CSS files වලට කැමති නම් CSS Modules බලන්න. නම් ගැන හිතන්න කැමති නැත්නම් Tailwind CSS බලන්න (general).

**උදාහරණය**

_Looks කීයක් තියෙනවද?_

```
const tailor = ({ values }) =>
  values === "a few"
    ? "build time"
    : "CSS variable";

tailor({ values: "a few" });
// "build time"
tailor({ values: "endless" });
// "CSS variable"
```

_Words to know:_ Server component, Theme, Build time · _Message:_ The finished CSS file

---

## Scenarios

## Scenario: Undressed for a moment · මොහොතකට ඇඳුම් නැතුව

The page is fast, but its clothes are late. What does the visitor see?

Page එක වේගවත්, ඒත් ඒකේ ඇඳුම් පරක්කුයි. Visitor ට පේන්නේ මොකක්ද?

### 1. The forgotten clothes · අමතක වුණු ඇඳුම්

**Watch:** The server is in a hurry (“here’s the page, quick!”). The page is there, but its styles aren’t (“brr, I’m not dressed!”). The code comes running (“coming, coming!”). The library sews as fast as it can (“quick, the blue one!”). Now the button is blue, but the visitor has seen it jump (“everybody saw that! ✗”).

**බලන්න:** Server එක හදිස්සියේ (“මෙන්න page එක, ඉක්මනට!”). Page එක ආවා, ඒත් ඒකේ styles ආවේ නැහැ (“අනේ, මම ඇඳගෙන නෑ!”). Code එක දුවගෙන එනවා (“එනවා, එනවා!”). Library එක පුළුවන් තරම් ඉක්මනට මහනවා (“ඉක්මනට, නිල් එක!”). දැන් button එක නිල්, ඒත් ඒක එක පාරටම වෙනස් වෙනවා visitor දැක්කා (“හැමෝම ඒක දැක්කා! ✗”).

#### Beginner

**In simple words**

Tom runs to the party in underpants! Tom is there first, but all the others laugh. Then the tailor comes running with a shirt. Too late. Everybody has seen it.

**Like in real life**

The furniture arrives before the paint is dry. For a while, everything stands around in the wrong place.

**සරලව කිව්වොත්**

Tom යට ඇඳුම පිටින්ම party එකට දුවගෙන එනවා! Tom තමයි මුලින්ම ආවේ, ඒත් අනිත් හැමෝම හිනා වෙනවා. ඊට පස්සේ ටේලර් shirt එකක් අරගෙන දුවගෙන එනවා. පරක්කුයි! හැමෝම දැකලා ඉවරයි.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

බිත්ති වල තීන්ත වේලෙන්න කලින් මේස පුටු එනවා. ටික වෙලාවක් ඔක්කොම වැරදි තැන් වල.

#### Advanced

**How it works**

- **The names are there, but no rules.** The server’s HTML said class="sc-bdnzsD fwEruL", and nothing in the page said what that means (tried out).
- **Then it jumps.** Before the script, the button was grey. After it, the button was orange (tried out).
- **It has a name:** flash of unstyled content, or FOUC (general).
- **You often don’t see it yourself.** Your computer is fast, and the script is in the cache. Try a slow connection, or turn JavaScript off (general).
- **Without JavaScript, it never got better.** The button stayed grey (tried out).
- **And nobody complained.** There was no message in the browser (tried out).

**Example**

_A name without a rule_

```
const rules = [];
const styled = (name) =>
  rules.includes(name);

styled("k7"); // false
rules.push("k7"); // 1
styled("k7"); // true
```

**මෙය වැඩ කරන හැටි**

- **නම් තියෙනවා, ඒත් rules නැහැ:** Server එකෙන් ආපු HTML එකේ තිබුණා class="sc-bdnzsD fwEruL" කියලා. ඒකේ තේරුම මොකක්ද කියලා page එකේ කොහෙවත් තිබුණේ නැහැ (try කරලා බැලුවා).
- **ඊට පස්සේ ඒක එක පාරටම වෙනස් වෙනවා:** Script එකට කලින් button එක අළු පාටයි. ඊට පස්සේ orange (try කරලා බැලුවා).
- **ඒකට නමක් තියෙනවා:** Flash of unstyled content, කෙටියෙන් FOUC (general).
- **ගොඩක් වෙලාවට ඔයාටම මේක පේන්නේ නැහැ:** ඔයාගේ computer එක වේගවත්, script එකත් cache එකේ තියෙනවා. හෙමින් යන connection එකකින් බලන්න, නැත්නම් JavaScript off කරලා බලන්න (general).
- **JavaScript නැත්නම් ඒක හරි ගියෙම නැහැ:** Button එක දිගටම අළු පාටින් හිටියා (try කරලා බැලුවා).
- **කවුරුත් මුකුත් කිව්වෙත් නැහැ:** Browser එකේ message එකක්වත් ආවේ නැහැ (try කරලා බැලුවා).

**උදාහරණය**

_නම තියෙනවා, rule එක නැහැ_

```
const rules = [];
const styled = (name) =>
  rules.includes(name);

styled("k7"); // false
rules.push("k7"); // 1
styled("k7"); // true
```

_Words to know:_ Flash of unstyled content, Server-side rendering · _Message:_ The finished page, without its styles

---

### 2. Everything in one bag · ඔක්කොම එක bag එකක

**Watch:** The server has noticed it (“I forgot the styles”). This time, they come along (“styles: into the bag!”). They arrive with the page (“I came with the page”), and the button is blue at once (“dressed from the start ✓”). Now it doesn’t matter when the code gets there (“then I can take my time”).

**බලන්න:** Server එකට ඒක තේරුණා (“styles අමතක වුණා”). මේ පාර styles ත් එනවා (“styles: bag එකට!”). ඒවා page එකත් එක්කම එනවා (“මම page එකත් එක්ක ආවා”). Button එක එවෙලේම නිල් (“මුල ඉඳන්ම ඇඳගෙන ✓”). දැන් code එක එන්නේ කවදා වුණත් කමක් නැහැ (“එහෙනම් හෙමින් එන්නම්”).

#### Beginner

**In simple words**

Now there’s a rule at home: nobody leaves without a bag, and the shirt is in the bag. Tom puts it on, and only then rings the bell. Now it doesn’t matter when the tailor comes.

**Like in real life**

A model kit has the glue in the box. You can start right away.

**සරලව කිව්වොත්**

දැන් ගෙදර නීතියක් තියෙනවා: bag එකක් නැතුව කවුරුත් යන්නේ නැහැ, shirt එක තියෙන්නේ bag එකේ. Tom ඒක ඇඳගෙනමයි bell එක ගහන්නේ. දැන් ටේලර් පරක්කු වුණත් කමක් නැහැ.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

හදන සෙල්ලම් බඩුවක පෙට්ටියේම gum එකත් තියෙනවා. එවෙලේම පටන් ගන්න පුළුවන්.

#### Advanced

**How it works**

- **Collect, then send.** collectStyles draws the page and remembers the rules. getStyleTags gives you the \<style> tag for the HTML (tried out).
- **After that, nothing jumped.** The button was orange before and after the script (tried out).
- **If the page comes in pieces, the styles have to as well.** Next.js collects the rules of each piece and sends them along (Next.js). See Streaming SSR.
- **Test it like this:** turn JavaScript off, and look at the page. It should look finished (general).
- **Styles made at build time don’t have this problem.** The CSS file is linked in the HTML, and the browser waits for it (general).

**Example**

_Page and styles together_

```
const dressed = ({ html, css }) =>
  css.includes(html);

dressed({ html: "k7", css: [] });
// false
dressed({ html: "k7",
  css: ["k7"] });
// true
```

**මෙය වැඩ කරන හැටි**

- **එකතු කරලා යවන්න:** collectStyles එකෙන් page එක ඇඳලා rules මතක තියාගන්නවා. getStyleTags එකෙන් HTML එකට \<style> tag එක ලැබෙනවා (try කරලා බැලුවා).
- **ඊට පස්සේ මුකුත් එක පාරටම වෙනස් වුණේ නැහැ:** Script එකට කලිනුත් පස්සෙත් button එක orange (try කරලා බැලුවා).
- **Page එක කෑලි වලින් එනවා නම්, styles ත් එහෙම එන්න ඕන:** Next.js එක හැම කෑල්ලකම rules එකතු කරලා ඒ එක්කම යවනවා (Next.js). Streaming SSR බලන්න.
- **Test කරන්න ලේසි විදිහක්:** JavaScript off කරලා page එක බලන්න. ඒක ඉවර කරපු එකක් වගේ පේන්න ඕන (general).
- **Build time එකේදී හදන styles වලට මේ ප්‍රශ්නේ නැහැ:** CSS file එකට link එකක් HTML එකේ තියෙනවා, browser එක ඒක එනකම් ඉන්නවා (general).

**උදාහරණය**

_Page එකයි styles ටිකයි එකට_

```
const dressed = ({ html, css }) =>
  css.includes(html);

dressed({ html: "k7", css: [] });
// false
dressed({ html: "k7",
  css: ["k7"] });
// true
```

_Words to know:_ Server-side rendering, Hydration · _Message:_ The styles this page needs

---

## Scenario: Where did my name go? · මගේ නම කෝ?

You type your name, and suddenly it’s gone. The reason is one line in the wrong place.

ඔයා නම type කරනවා, එක පාරටම ඒක නැහැ. හේතුව වැරදි තැනක තියෙන එක පේළියක්.

### 1. A new field every time · හැම පාරම අලුත් field එකක්

**Watch:** Mia writes the name field into the middle of the page (“I make the field in here”). A visitor types a name (“T… o… m…”). The page draws itself again, and the library gets an order it doesn’t know (“another new field?!”). It’s a new field, and a new field is empty (“where’s my name? ✗”).

**බලන්න:** Mia නම ලියන field එක page එක මැද්දෙම හදනවා (“field එක මෙතනම හදනවා”). කෙනෙක් නමක් type කරනවා (“T… o… m…”). Page එක ආයෙත් ඇඳෙනවා, library එකට එන්නේ දන්නේ නැති order එකක් (“තව අලුත් field එකක්?!”). ඒක අලුත් field එකක්, අලුත් field එකක් හිස් (“මගේ නම කෝ? ✗”).

#### Beginner

**In simple words**

You’re painting a picture. After every line, somebody takes the paper away and gives you a new one. It looks just the same. But your picture is gone!

**Like in real life**

You’ve saved your place with a towel. Then somebody swaps the whole deckchair, and the towel is gone.

**සරලව කිව්වොත්**

ඔයා පින්තූරයක් අඳිනවා. හැම ඉරකටම පස්සේ කවුරුහරි කොළේ අරගෙන අලුත් එකක් දෙනවා. පේන්නේ එකම වගේ. ඒත් ඔයාගේ පින්තූරේ නැහැ!

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයා towel එකක් දාලා පුටුවක් අල්ලගන්නවා. ඊට පස්සේ කවුරුහරි පුටුවම මාරු කරනවා. දැන් towel එකත් නැහැ.

#### Advanced

**How it works**

- **The component is made again each time.** styled.input is inside another component. So every time that one is drawn, there’s a new kind of field (general).
- **For React, that’s something different.** It takes the old field away and puts a new one in. The text and the cursor were gone (styled-components, tried out).
- **“Same order, same clothes” doesn’t help here.** Each new component also got a name of its own. After four times, there were four rules for the same look (tried out).
- **The library does warn you:** has been created dynamically. But only while you’re developing (tried out).
- **It isn’t only about styles.** Any component made inside another one has this problem (general).

**Example**

_A new field is never the old one_

```
const make = () => () => "field";

make()() === make()(); // true
make() === make(); // false
```

**මෙය වැඩ කරන හැටි**

- **Component එක හැම පාරම අලුතින් හැදෙනවා:** styled.input එක තියෙන්නේ තව component එකක් ඇතුළේ. ඒ නිසා ඒක අඳින හැම පාරම අලුත් ජාතියක field එකක් හැදෙනවා (general).
- **React එකට ඒක වෙනම දෙයක්:** පරණ field එක අයින් කරලා අලුත් එකක් දානවා. ලියපු අකුරුයි cursor එකයි දෙකම නැති වුණා (styled-components, try කරලා බැලුවා).
- **“ඉල්ලීම එකමයි, ඇඳුමත් එකමයි” කියන එක මෙතන වැඩ නැහැ:** හැම අලුත් component එකකටම තමන්ගේම නමකුත් ලැබුණා. හතර පාරකට පස්සේ එකම look එකට rules හතරක් තිබුණා (try කරලා බැලුවා).
- **Library එක ඔයාට අනතුරු අඟවනවා:** ඒක කියනවා has been created dynamically කියලා. ඒත් ඒ ඔයා හදන අතරේ විතරයි (try කරලා බැලුවා).
- **මේක styles වලට විතරක් නෙවෙයි:** Component එකක් තව එකක් ඇතුළේ හැදුවොත් හැම වෙලාවෙම මේ ප්‍රශ්නේ එනවා (general).

**උදාහරණය**

_අලුත් field එකක් කවදාවත් පරණ එක නෙවෙයි_

```
const make = () => () => "field";

make()() === make()(); // true
make() === make(); // false
```

_Words to know:_ Component, State · _Message:_ The field, made inside the page

---

### 2. Make it only once · එක පාරක් විතරක් හදන්න

**Watch:** Mia moves one line up (“field first, then page”). Now there’s only one kind of field (“one field will do”). The visitor types again (“T… o… m…”). The page draws itself again, and the field stays (“Tom is still there ✓”).

**බලන්න:** Mia එක පේළියක් උඩට ගන්නවා (“කලින් field, පස්සේ page”). දැන් තියෙන්නේ එකම ජාතියක field එකක් (“එක field එකක් ඇති”). Visitor ආයෙත් type කරනවා (“T… o… m…”). Page එක ආයෙත් ඇඳෙනවා, ඒත් field එක එතනමයි (“Tom තාම ඉන්නවා ✓”).

#### Beginner

**In simple words**

Now you get one sheet of paper, and you keep it. You can paint for as long as you like. In the end, it says: “Tom”.

**Like in real life**

Your own cup has your name on it. You don’t get a new one for every sip.

**සරලව කිව්වොත්**

දැන් ඔයාට ලැබෙන්නේ එක කොළයයි, ඒක ඔයා ළඟම තියෙනවා. කැමති වෙලාවක් අඳින්න පුළුවන්. අන්තිමට ඒකේ තියෙනවා: “Tom”.

**සැබෑ ජීවිතයෙන් උදාහරණයක්**

ඔයාගේ cup එකේ ඔයාගේ නම තියෙනවා. හැම උගුරකටම අලුත් එකක් දෙන්නේ නැහැ.

#### Advanced

**How it works**

- **Make it once, outside.** The styled component belongs at the top of the file, and not inside another one (general). Then the text stayed (tried out).
- **If the look has to change, use a prop,** and not a new component. See step 2.
- **If a value changes all the time, use a CSS variable.** See step 6.
- **A linter can find it for you.** There are rules against components inside components (general).
- **How do you notice it?** A field loses the cursor after every letter, or an animation starts again and again (general).

**Example**

_The same field, every time_

```
const Field = () => "field";
const page = () => Field;

page() === page(); // true
```

**මෙය වැඩ කරන හැටි**

- **එක පාරක් හදන්න, එළියෙන්:** Styled component එකක් තියෙන්න ඕන file එකේ උඩ, තව එකක් ඇතුළේ නෙවෙයි (general). එතකොට ලියපු අකුරු එහෙමම තිබුණා (try කරලා බැලුවා).
- **Look එක වෙනස් වෙන්න ඕන නම් prop එකක් ගන්න:** අලුත් component එකක් ඕන නැහැ. Step 2 බලන්න.
- **Value එකක් හැම වෙලාවෙම වෙනස් වෙනවා නම් CSS variable එකක් ගන්න:** Step 6 බලන්න.
- **Linter එකකට මේක හොයාගන්න පුළුවන්:** Components ඇතුළේ components හදන එකට විරුද්ධව rules තියෙනවා (general).
- **ඔයාට මේක දැනෙන්නේ කොහොමද?** හැම අකුරකටම පස්සේ field එකෙන් cursor එක යනවා, නැත්නම් animation එකක් ආයෙ ආයෙත් මුල ඉඳන් පටන් ගන්නවා (general).

**උදාහරණය**

_හැම පාරම එකම field එක_

```
const Field = () => "field";
const page = () => Field;

page() === page(); // true
```

_Words to know:_ Component, State · _Message:_ The field, made only once

---

## Parts of the scene

### Button code (code)

|                   | English                                                                                                                                                                                                                                                                  | සිංහල                                                                                                                                                                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kind              | Code and look                                                                                                                                                                                                                                                            | Code එකයි look එකයි                                                                                                                                                                                                                    |
| Simple summary    | Here it says what the button is, and what it looks like.                                                                                                                                                                                                                 | Button එක මොකක්ද, ඒක පේන්නේ කොහොමද කියලා මෙතන ලියලා තියෙනවා.                                                                                                                                                                              |
| Like in real life | Like a toy with its batteries in the box: everything you need comes together.                                                                                                                                                                                            | හරියට battery ටිකත් පෙට්ටියේම තියෙන සෙල්ලම් බඩුවක් වගේ: ඕන ඔක්කොම එකට එනවා.                                                                                                                                                                     |
| What it does      | Says what the button does; Says what the button looks like                                                                                                                                                                                                               | Button එක කරන දේ කියනවා; Button එක පේන විදිහ කියනවා                                                                                                                                                                                      |
| Talks to          | Style library; Build tool                                                                                                                                                                                                                                                | Style library; Build tool                                                                                                                                                                                                            |
| Technical summary | A component, with its styles in the same file.                                                                                                                                                                                                                           | Component එකක්, ඒකේ styles ත් ඒ file එකේමයි.                                                                                                                                                                                            |
| How it works      | The styles are written in JavaScript. For the style library, they’re read in the visitor’s browser. For the build tool, they’re in a file of their own, and only the build tool runs that file. In one scenario, a field is made in the wrong place, and loses its text. | Styles ලියන්නේ JavaScript වලින්. Style library එකට ඕන styles කියවන්නේ visitor ගේ browser එකේ. Build tool එකට ඕන styles තියෙන්නේ වෙනම file එකක, ඒක run කරන්නේ build tool එක විතරයි. එක scenario එකක field එකක් වැරදි තැනක හදලා, ලියපු අකුරු නැති වෙනවා. |
| Responsibilities  | Describe the button and its look; Say what the look depends on                                                                                                                                                                                                           | Button එකයි ඒක පේන විදිහයි කියනවා; Look එක වෙනස් වෙන්නේ මොකක් අනුවද කියලා කියනවා                                                                                                                                                                |
| Inputs            | Props, such as the number of tickets                                                                                                                                                                                                                                     | Props, tickets ගාණ වගේ                                                                                                                                                                                                               |
| Outputs           | Styles for one of the two tailors                                                                                                                                                                                                                                        | ටේලර්ලා දෙන්නගෙන් එක්කෙනෙක්ට styles                                                                                                                                                                                                       |
| Examples          | under 5? then orange                                                                                                                                                                                                                                                     | 5ට අඩුද? එහෙනම් orange                                                                                                                                                                                                                 |
| Advantages        | The look and the code are in one place                                                                                                                                                                                                                                   | Look එකයි code එකයි තියෙන්නේ එක තැනක                                                                                                                                                                                                     |
| Limitations       | Looks that depend on endless values make endless rules                                                                                                                                                                                                                   | ඉවරයක් නැති values අනුව වෙනස් වෙන looks වලින් ඉවරයක් නැති rules එනවා                                                                                                                                                                         |
| Technologies      | React, styled-components, Emotion, vanilla-extract                                                                                                                                                                                                                       |                                                                                                                                                                                                                                      |

### Ticket data (data)

|                   | English                                                                                                                                                                                                     | සිංහල                                                                                                                                                              |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Changes all the time                                                                                                                                                                                        | හැම වෙලාවෙම වෙනස් වෙනවා                                                                                                                                            |
| Simple summary    | A number that changes all the time: how many tickets are left.                                                                                                                                              | හැම වෙලාවෙම වෙනස් වෙන අංකයක්: තව tickets කීයක් තියෙනවද කියලා.                                                                                                           |
| Like in real life | Like the number on a queue display: it’s a new one every few minutes.                                                                                                                                       | හරියට පෝලිමේ අංකය පෙන්නන board එක වගේ: විනාඩි කිහිපයකින් අලුත් එකක්.                                                                                                          |
| What it does      | Counts the tickets; Tells the others when the number changes                                                                                                                                                | Tickets ගණන් කරනවා; අංකය වෙනස් වුණාම අනිත් අයට කියනවා                                                                                                                   |
| Talks to          | Style library; Zoo page                                                                                                                                                                                     | Style library; Zoo page                                                                                                                                           |
| Technical summary | The props and the state that a look can depend on.                                                                                                                                                          | Look එකක් වෙනස් වෙන්න පුළුවන් props සහ state.                                                                                                                           |
| How it works      | When the number changes, the page draws itself again. The library gets the new number and works out the look. In step 6, the number goes straight to the page as a CSS variable, and no new rule is needed. | අංකය වෙනස් වුණාම page එක ආයෙත් ඇඳෙනවා. Library එක අලුත් අංකය අරගෙන look එක හදනවා. Step 6 දී අංකය CSS variable එකක් විදිහට කෙලින්ම page එකට යනවා, එතකොට අලුත් rule එකක් ඕන නැහැ. |
| Responsibilities  | Keep the number of tickets                                                                                                                                                                                  | Tickets ගාණ තියාගන්නවා                                                                                                                                              |
| Inputs            | Visitors who buy tickets                                                                                                                                                                                    | Tickets ගන්න visitors ලා                                                                                                                                           |
| Outputs           | The number of tickets that are left                                                                                                                                                                         | ඉතුරු tickets ගාණ                                                                                                                                                   |
| Examples          | 50, 40, 30, and suddenly only 3                                                                                                                                                                             | 50, 40, 30, එක පාරටම 3යි                                                                                                                                           |
| Advantages        | The look is never out of date                                                                                                                                                                               | Look එක කවදාවත් පරණ වෙන්නේ නැහැ                                                                                                                                     |
| Limitations       | Each new value can mean a new rule                                                                                                                                                                          | හැම අලුත් value එකකටම අලුත් rule එකක් එන්න පුළුවන්                                                                                                                         |
| Technologies      | props, state, TanStack Query                                                                                                                                                                                |                                                                                                                                                                   |

### Server (server)

|                   | English                                                                                                                                                                                            | සිංහල                                                                                                                                                              |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Sends the first page                                                                                                                                                                               | පළවෙනි page එක යවනවා                                                                                                                                               |
| Simple summary    | It packs a bag for the visitor: the page, and its clothes.                                                                                                                                         | Visitor ට bag එකක් ලෑස්ති කරනවා: page එකයි, ඒකේ ඇඳුමුයි.                                                                                                                 |
| Like in real life | Like somebody who puts your swimsuit in your bag before you leave for the pool.                                                                                                                    | හරියට pool එකට යන්න කලින් ඔයාගේ නාන ඇඳුම bag එකට දාන කෙනෙක් වගේ.                                                                                                        |
| What it does      | Draws the page once; Packs the styles that belong to it                                                                                                                                            | Page එක එක පාරක් අඳිනවා; ඒකට අයිති styles ලෑස්ති කරනවා                                                                                                                  |
| Talks to          | Zoo page; Styles in the page                                                                                                                                                                       | Zoo page; Styles in the page                                                                                                                                      |
| Technical summary | It draws the page before the visitor’s code has arrived, collects the rules, and sends both.                                                                                                       | Visitor ගේ code එක එන්න කලින් page එක ඇඳලා, rules එකතු කරලා, දෙකම යවනවා.                                                                                              |
| How it works      | While it draws the page, it writes down which rules are needed. They go into the HTML in a \<style> tag. If you forget that, the page arrives without a look, and changes in front of the visitor. | Page එක අඳින අතරේ ඕන rules මොනවද කියලා ලියාගන්නවා. ඒවා HTML එක ඇතුළට යනවා, \<style> tag එකක. ඒක අමතක වුණොත් page එක එන්නේ look එකක් නැතුව, visitor ගේ ඇස් ඉස්සරහම වෙනස් වෙනවා. |
| Responsibilities  | Send the finished HTML; Send the rules that this page needs                                                                                                                                        | ඉවර කරපු HTML යවනවා; මේ page එකට ඕන rules යවනවා                                                                                                                    |
| Inputs            | The code of the app                                                                                                                                                                                | App එකේ code එක                                                                                                                                                   |
| Outputs           | HTML; A \<style> tag with the rules                                                                                                                                                                | HTML; Rules තියෙන \<style> tag එකක්                                                                                                                                 |
| Examples          | \<style>.k7 { background: blue; }\</style>                                                                                                                                                         | \<style>.k7 { background: blue; }\</style>                                                                                                                        |
| Advantages        | The visitor sees the finished page at once                                                                                                                                                         | ඉවර කරපු page එක visitor ට එවෙලේම පේනවා                                                                                                                            |
| Limitations       | Has to be set up for the library; ThemeProvider doesn’t reach server components                                                                                                                    | Library එකට ගැළපෙන විදිහට ලෑස්ති කරන්න ඕන; ThemeProvider එක server components වලට එන්නේ නැහැ                                                                            |
| Technologies      | Next.js, Node.js, React                                                                                                                                                                            |                                                                                                                                                                   |

### Style library (tailor)

|                   | English                                                                                                                                                                       | සිංහල                                                                                                                      |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Sews while you wait                                                                                                                                                           | ඔයා බලන් ඉන්නකොට මහනවා                                                                                                      |
| Simple summary    | The tailor who comes to your house and sews while you wait.                                                                                                                   | ඔයාගේ ගෙදරට ඇවිත්, ඔයා බලන් ඉන්නකොට මහන ටේලර්.                                                                                 |
| Like in real life | Like fresh pancakes: just as you like them, but you have to wait.                                                                                                             | හරියට අලුත හදන pancakes වගේ: ඔයා කැමති විදිහටම, ඒත් බලන් ඉන්න ඕන.                                                                 |
| What it does      | Sews what the code asks for; Puts a name on every dress; Remembers what’s already there                                                                                       | Code එක ඉල්ලන දේ මහනවා; හැම ඇඳුමකටම නමක් දානවා; දැනටමත් තියෙන දේවල් මතක තියාගන්නවා                                                |
| Talks to          | Styles in the page; Zoo page                                                                                                                                                  | Styles in the page; Zoo page                                                                                              |
| Technical summary | A runtime library: a part of your app that makes CSS in the visitor’s browser.                                                                                                | Runtime library එකක්: visitor ගේ browser එකේ CSS හදන, ඔයාගේ app එකේ කෑල්ලක්.                                                 |
| How it works      | It works out the text of the styles, and makes a name from it. If it has seen the same text before, it takes the name it already has. If not, it adds a new rule to the page. | Styles වල අකුරු ටික හදලා, ඒකෙන් නමක් හදනවා. ඒ අකුරුම කලින් දැකලා තියෙනවා නම්, තියෙන නමම ගන්නවා. නැත්නම් page එකට අලුත් rule එකක් එකතු කරනවා. |
| Responsibilities  | Turn styles into rules; Give the rules names that don’t clash; Not make the same rule twice                                                                                   | Styles rules කරනවා; Rules වලට පැටලෙන්නේ නැති නම් දෙනවා; එකම rule එක දෙපාරක් හදන්නේ නැහැ                                        |
| Inputs            | Styles from the code; The current values                                                                                                                                      | Code එකෙන් එන styles; දැන් තියෙන values                                                                                      |
| Outputs           | Rules for the page; Class names for the button                                                                                                                                | Page එකට rules; Button එකට class නම්                                                                                       |
| Examples          | k7 for blue, m4 for orange                                                                                                                                                    | නිල් එකට k7, orange එකට m4                                                                                                  |
| Advantages        | Can deal with values that nobody knew in advance                                                                                                                              | කවුරුත් කලින් නොදන්න values එක්කත් වැඩ                                                                                            |
| Limitations       | Has to be loaded; Can only start when the code is there                                                                                                                       | Load වෙන්න ඕන; පටන් ගන්න පුළුවන් code එක ආවට පස්සේ විතරයි                                                                          |
| Technologies      | styled-components, Emotion                                                                                                                                                    |                                                                                                                           |

### Build tool (night)

|                   | English                                                                                                                                                                      | සිංහල                                                                                                                               |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Sews the night before                                                                                                                                                        | කලින් දවසේ රෑ මහනවා                                                                                                                  |
| Simple summary    | The tailor who sews at night. In the morning, everything is ready.                                                                                                           | රෑට මහන ටේලර්. උදේ වෙනකොට ඔක්කොම ලෑස්තියි.                                                                                              |
| Like in real life | Like a lunch box that’s packed in the evening: you just take it with you.                                                                                                    | හරියට හවසම ලෑස්ති කරපු lunch box එකක් වගේ: අරගෙන යන්න විතරයි තියෙන්නේ.                                                                       |
| What it does      | Sews all the looks that are written down; Puts them into a file                                                                                                              | ලියලා තියෙන looks ඔක්කොම මහනවා; ඒවා file එකකට දානවා                                                                                   |
| Talks to          | Styles in the page                                                                                                                                                           | Styles in the page                                                                                                                 |
| Technical summary | It runs the style code while the website is being built, and writes a CSS file.                                                                                              | Website එක හදන වෙලාවේ style code එක run කරලා CSS file එකක් ලියනවා.                                                                   |
| How it works      | It has to know all the looks beforehand. It doesn’t know anything about the visitor, and not how many tickets are left. For values like that, it leaves a CSS variable open. | Looks ඔක්කොම කලින් දැනගෙන ඉන්න ඕන. Visitor ගැනවත්, ඉතුරු tickets ගාණ ගැනවත් මුකුත් දන්නේ නැහැ. එහෙම values වලට CSS variable එකක් ඉඩ තියලා තියනවා. |
| Responsibilities  | Run the style files; Write the CSS file; Leave only the names in the app                                                                                                     | Style files run කරනවා; CSS file එක ලියනවා; App එකේ නම් විතරක් ඉතුරු කරනවා                                                                |
| Inputs            | Style files, such as button.css.ts                                                                                                                                           | Style files, button.css.ts වගේ                                                                                                     |
| Outputs           | A normal CSS file; Class names                                                                                                                                               | සාමාන්‍ය CSS file එකක්; Class නම්                                                                                                     |
| Examples          | plenty is k7, few is m4                                                                                                                                                      | plenty එකට k7, few එකට m4                                                                                                          |
| Advantages        | The visitor’s browser doesn’t have to make any styles                                                                                                                        | Visitor ගේ browser එකට styles හදන්න ඕන නැහැ                                                                                         |
| Limitations       | Can’t know values from the visitor’s browser                                                                                                                                 | Visitor ගේ browser එකේ තියෙන values දැනගන්න බැහැ                                                                                     |
| Technologies      | vanilla-extract, StyleX                                                                                                                                                      |                                                                                                                                    |

### Zoo page (page)

|                   | English                                                                                                                                                                                 | සිංහල                                                                                                                                                 |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | Website                                                                                                                                                                                 | Website                                                                                                                                              |
| Simple summary    | The page where you buy tickets. It wears what the tailor sews.                                                                                                                          | ඔයා tickets ගන්න page එක. ටේලර් මහන දේ තමයි ඒක අඳින්නේ.                                                                                                   |
| Like in real life | Like a child who gets dressed: it only has to know which shirt is its own.                                                                                                              | හරියට ඇඳුම් අඳින ළමයෙක් වගේ: දැනගන්න ඕන තමන්ගේ shirt එක මොකක්ද කියලා විතරයි.                                                                                    |
| What it does      | Shows the button and the bar; Shows how many tickets are left                                                                                                                           | Button එකයි bar එකයි පෙන්නනවා; තව tickets කීයක් තියෙනවද කියලා පෙන්නනවා                                                                                       |
| Talks to          | Styles in the page                                                                                                                                                                      | Styles in the page                                                                                                                                   |
| Technical summary | The page that the visitor sees. It only gets class names.                                                                                                                               | Visitor ට පේන page එක. ඒකට ලැබෙන්නේ class නම් විතරයි.                                                                                                    |
| How it works      | It doesn’t matter to the page which tailor made the names. Through the lens in step 3, you can see that the button is only called k7. In step 6, the bar also gets a number of its own. | ඒ නම් හැදුවේ මොන ටේලර්ද කියන එක page එකට වැදගත් නැහැ. Step 3 දී lens එකෙන් බැලුවම, button එකේ නම k7 විතරයි කියලා පේනවා. Step 6 දී bar එකට තමන්ගේම අංකයකුත් ලැබෙනවා. |
| Responsibilities  | Put the right names on its pieces                                                                                                                                                       | කෑලි වලට හරි නම් දානවා                                                                                                                                  |
| Inputs            | Class names; Rules from the styles in the page; The value of a CSS variable                                                                                                             | Class නම්; Styles in the page වලින් එන rules; CSS variable එකක value එක                                                                                 |
| Outputs           | What visitors see                                                                                                                                                                       | Visitors ලට පේන දේ                                                                                                                                   |
| Examples          | class="k7"                                                                                                                                                                              | class="k7"                                                                                                                                           |
| Advantages        | Works with both tailors, even at the same time                                                                                                                                          | ටේලර්ලා දෙන්නම එක්ක වැඩ, එකම වෙලාවෙත්                                                                                                                    |
| Limitations       | Looks bare as long as its rules aren’t there                                                                                                                                            | Rules එනකම් පේන්නේ නිකම්ම නිකම්                                                                                                                            |
| Technologies      | HTML, React, Next.js                                                                                                                                                                    |                                                                                                                                                      |

### Styles in the page (styles)

|                   | English                                                                                                                                                                                                                      | සිංහල                                                                                                                                                                              |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kind              | What the browser reads                                                                                                                                                                                                       | Browser එක කියවන දේ                                                                                                                                                                |
| Simple summary    | The cupboard with all the clothes that the page can wear.                                                                                                                                                                    | Page එකට අඳින්න පුළුවන් ඇඳුම් ඔක්කොම තියෙන අල්මාරිය.                                                                                                                                         |
| Like in real life | Like your wardrobe: what’s in it, you can put on straight away.                                                                                                                                                              | හරියට ඔයාගේ අල්මාරිය වගේ: ඒකේ තියෙන දෙයක් එවෙලේම අඳින්න පුළුවන්.                                                                                                                            |
| What it does      | Keeps all the rules                                                                                                                                                                                                          | Rules ඔක්කොම තියාගන්නවා                                                                                                                                                              |
| Talks to          | Zoo page                                                                                                                                                                                                                     | Zoo page                                                                                                                                                                          |
| Technical summary | All the rules that the browser knows, from \<style> tags and from CSS files.                                                                                                                                                 | Browser එක දන්න rules ඔක්කොම, \<style> tags වලිනුයි CSS files වලිනුයි එන ඒවා.                                                                                                             |
| How it works      | New rules can come from the library, from the server, or from a file. The browser looks for the rule that fits a name. Rules from the library stay there until the page is loaded again, even if nobody needs them any more. | අලුත් rules එන්න පුළුවන් library එකෙන්, server එකෙන්, නැත්නම් file එකකින්. Browser එක නමට ගැළපෙන rule එක හොයනවා. Library එකෙන් එන rules, කාටවත් ඕන නැති වුණත්, page එක ආයෙත් load කරනකම් එතනම ඉන්නවා. |
| Responsibilities  | Have a rule ready for each name                                                                                                                                                                                              | හැම නමකටම rule එකක් ලෑස්ති කරගෙන ඉන්නවා                                                                                                                                               |
| Inputs            | Rules from the library; Rules from the server; The finished CSS file                                                                                                                                                         | Library එකෙන් එන rules; Server එකෙන් එන rules; ඉවර කරපු CSS file එක                                                                                                                  |
| Outputs           | The look of the page                                                                                                                                                                                                         | Page එක පේන විදිහ                                                                                                                                                                   |
| Examples          | .k7 { background: blue; }                                                                                                                                                                                                    | .k7 { background: blue; }                                                                                                                                                         |
| Advantages        | The browser only has to look a name up                                                                                                                                                                                       | Browser එකට තියෙන්නේ නමක් හොයන්න විතරයි                                                                                                                                                 |
| Limitations       | Fills up when every number gets its own rule                                                                                                                                                                                 | හැම අංකෙකටම rule එකක් ආවොත් පිරෙනවා                                                                                                                                                  |
| Technologies      | CSS, style tags, CSS files                                                                                                                                                                                                   |                                                                                                                                                                                   |

## Words to know

| Term                      | English                                                                                   | සිංහල                                                                             |
| ------------------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Build time                | The moment when your code is turned into the finished website, before anybody visits it.  | කවුරුවත් website එකට එන්න කලින්, ඔයාගේ code එක ඉවර website එකක් කරන වෙලාව.              |
| Bundle                    | The JavaScript that a visitor has to load, packed into one or a few files.                | Visitor කෙනෙක්ට load කරන්න වෙන JavaScript, files එකකට නැත්නම් කිහිපයකට ඇසුරුම් කරලා.      |
| Component                 | A piece of a page with its own code, such as a button.                                    | තමන්ගේම code එකක් තියෙන page එකේ කෑල්ලක්, button එකක් වගේ.                             |
| CSS-in-JS                 | Writing styles in JavaScript, next to the component they belong to.                       | Styles ටික JavaScript වලින්, ඒවා අයිති component එක ළඟම ලියන එක.                       |
| CSS variable              | A value with a name, such as --n. Rules can read it with var().                           | නමක් තියෙන value එකක්, --n වගේ. Rules ඒක කියවන්නේ var() එකෙන්.                         |
| Flash of unstyled content | For a moment, you see the page without its styles. FOUC for short.                        | මොහොතකට page එක styles නැතුව පේන එක. කෙටියෙන් FOUC.                                 |
| Hash                      | A short code worked out from something longer. The same thing always gives the same code. | දිග දෙයකින් ගණන් හදලා ගන්න කෙටි code එකක්. එකම දේ දුන්නොත් හැමදාම එන්නේ එකම code එක.        |
| Hydration                 | The browser takes over a page that the server has drawn, and makes it work.               | Server එක ඇඳපු page එක browser එක භාර අරගෙන, ඒක වැඩ කරන විදිහට හදන එක.              |
| Props                     | What you give a component from outside, such as the number of tickets.                    | Component එකකට එළියෙන් දෙන දේවල්, tickets ගාණ වගේ.                                  |
| Runtime                   | The time when the page is running in the visitor’s browser.                               | Visitor ගේ browser එකේ page එක වැඩ කරන වෙලාව.                                    |
| Server component          | A React component that only runs on the server. Its code isn’t sent to the browser.       | Server එකේ විතරක් වැඩ කරන React component එකක්. ඒකේ code එක browser එකට යවන්නේ නැහැ. |
| Server-side rendering     | The server draws the page and sends finished HTML.                                        | Server එක page එක ඇඳලා, ඉවර කරපු HTML යවන එක.                                     |
| State                     | What a component remembers, such as the text you’ve typed.                                | Component එකක් මතක තියාගන්න දේ, ඔයා type කරපු අකුරු වගේ.                               |
| Theme                     | A set of values for the whole page, such as its colours.                                  | මුළු page එකටම තියෙන values ටිකක්, පාට වගේ.                                           |
| Type check                | TypeScript looks for mistakes in your code before it runs.                                | Code එක run වෙන්න කලින් TypeScript ඒකේ වැරදි හොයන එක.                                |

## Message captions

| Message       | English                                   | සිංහල                             |
| ------------- | ----------------------------------------- | -------------------------------- |
| own-look      | The button, with its look                 | Button එකයි, ඒක පේන විදිහයි          |
| rule-few      | The button, and when it turns orange      | Button එකයි, orange වෙන වෙලාවයි    |
| rule-blue     | The rule for blue                         | නිල් පාටට rule එක                  |
| rule-orange   | The rule for orange                       | Orange පාටට rule එක              |
| name-k7       | The button’s name: k7                     | Button එකේ නම: k7                |
| name-m4       | The button’s name: m4                     | Button එකේ නම: m4                |
| count-3       | 3 tickets left                            | Tickets 3ක් ඉතුරුයි                  |
| count-50      | 50 tickets left                           | Tickets 50ක් ඉතුරුයි                 |
| count-40      | 40 tickets left                           | Tickets 40ක් ඉතුරුයි                 |
| count-30      | 30 tickets left                           | Tickets 30ක් ඉතුරුයි                 |
| first-code    | The app’s code, with the library          | App එකේ code එකයි, library එකයි    |
| bag-styles    | The styles this page needs                | මේ page එකට ඕන styles            |
| bag-html      | The finished page                         | ඉවර කරපු page එක                  |
| html-only     | The finished page, without its styles     | ඉවර කරපු page එක, styles නැතුව     |
| rule-w40      | A rule for 40%                            | 40% ට rule එකක්                   |
| rule-w30      | A rule for 30%                            | 30% ට rule එකක්                   |
| name-w40      | The bar’s name: w40                       | Bar එකේ නම: w40                  |
| name-w30      | The bar’s name: w30                       | Bar එකේ නම: w30                  |
| rule-belt     | The bar, with a CSS variable              | Bar එක, CSS variable එකක් එක්ක     |
| rule-v1       | One rule for every width                  | හැම පළලකටම එක rule එකයි           |
| set-n         | The number, straight to the bar           | අංකය, කෙලින්ම bar එකට              |
| two-looks     | The two looks, written down               | Looks දෙකම, ලියලා තියලා            |
| css-file      | The finished CSS file                     | ඉවර කරපු CSS file එක              |
| load-file     | The page loads the CSS file               | Page එක CSS file එක load කරනවා   |
| ask-width     | The bar, as wide as the number of tickets | Bar එක, tickets ගාණ තරමටම පළල    |
| night-belt    | The bar, with a CSS variable              | Bar එක, CSS variable එකක් එක්ක     |
| css-file-belt | The finished CSS file, with the bar       | ඉවර කරපු CSS file එක, bar එකත් එක්ක |
| made-inside   | The field, made inside the page           | Field එක, page එක ඇතුළේ හදලා      |
| made-outside  | The field, made only once                 | Field එක, එක පාරක් විතරක් හදලා      |
| rule-fields   | The same rule, under new names            | ඒ rule එකමයි, අලුත් නම් වලින්          |
| rule-field    | One rule for the field                    | Field එකට එක rule එකයි            |
| name-f3       | The field’s name: now f3                  | Field එකේ නම: දැන් f3             |
| name-f1       | The field’s name: f1                      | Field එකේ නම: f1                 |

## Scene badges

`{count}` is replaced by a number in the scene.

| Badge          | English                  | සිංහල                  |
| -------------- | ------------------------ | --------------------- |
| a-button       | a button, please         | button එකක් දෙන්න       |
| and-blue       | and it should be blue    | ඒක නිල් වෙන්න ඕන         |
| sew-it         | I’ll sew that for you    | මම ඒක මහලා දෙන්නම්      |
| one-rule       | one rule: k7 is blue     | rule එකයි: k7 නිල්       |
| blue-round     | blue and round ✓         | නිල්, රවුම් ✓             |
| all-in-one     | all in one place ✓       | ඔක්කොම එක තැනක ✓       |
| no-hurry       | 50 left, no hurry        | තාම 50ක්, හදිසි නෑ       |
| under-5        | under 5? then orange     | 5ට අඩුද? එහෙනම් orange  |
| only-3         | only 3 left!             | තව 3යි තියෙන්නේ!         |
| one-more       | orange? one more dress   | orange? තව ඇඳුමක්       |
| two-rules      | now there are two rules  | දැන් rules දෙකක්        |
| hurry          | orange, hurry up! ✓      | orange! ඉක්මන් වෙන්න ✓   |
| new-tickets    | 50 new tickets           | අලුත් tickets 50ක්       |
| got-that       | blue? I’ve got that      | නිල්ද? ඒක තියෙනවා        |
| blue-again     | blue again ✓             | ආයෙත් නිල් ✓             |
| forty          | and now 40               | දැන් 40යි               |
| as-ever        | still blue? k7, as ever  | තාම නිල්? ඒ k7 ම තමයි    |
| i-am-k7        | my button is k7          | මගේ button එක k7      |
| still-two      | still just two rules ✓   | තාම rules දෙකයි ✓      |
| hello          | hello? anybody here?     | හලෝ? කවුරුත් නැද්ද?       |
| on-my-way      | I’m still on my way      | මම තාම එන ගමන්         |
| bring-11       | and I bring 11 KB        | මම තව 11 KB ගේනවා     |
| can-start      | now I can start sewing   | දැන් මහන්න පුළුවන්         |
| first-rule     | here’s the first rule    | මෙන්න පළවෙනි rule එක    |
| there-you-are  | there you are! ✓         | ඔන්න ආවා! ✓            |
| beforehand     | I’ll sew it beforehand   | මම කලින්ම මහනවා         |
| came-along     | I came with the page     | මම page එකත් එක්ක ආවා   |
| from-the-start | dressed from the start ✓ | මුල ඉඳන්ම ඇඳගෙන ✓       |
| late           | sorry, I’m late          | සොරි, මම පරක්කුයි         |
| already-here   | k7? it’s already here ✓  | k7? ඒක මෙතන තියෙනවා ✓  |
| a-bar          | a bar for what’s left    | ඉතුරු ගාණට bar එකක්      |
| new-width      | new width? new dress     | අලුත් පළල? අලුත් ඇඳුම      |
| thirty         | 30, by the way           | ආ, දැන් නම් 30යි         |
| another-one    | and another one?!        | තවත් එකක්?!             |
| each-number    | a rule for each number?! | අංකයකට rule එක ගානේ?! |
| with-belt      | one dress, with a belt   | පටියක් එක්ක ඇඳුමක්         |
| better         | a belt? much better      | පටියක්? ඒක නම් හොඳයි      |
| one-is-enough  | one rule is enough ✓     | එක rule එකක් ඇති ✓      |
| forty-again    | 40 again                 | ආයෙත් 40යි              |
| belt-moves     | only the belt moves ✓    | වෙනස් වෙන්නේ පටියයි ✓     |
| only-two       | only these two looks     | looks දෙකයි තියෙන්නේ     |
| night-before   | I sew the night before   | මම කලින් රෑ මහනවා       |
| normal-file    | a normal CSS file        | සාමාන්‍ය CSS file එකක්  |
| no-sewing      | no sewing today ✓        | අද මහන්න දෙයක් නෑ ✓     |
| and-the-bar    | and the bar?             | එතකොට bar එක?         |
| how-wide       | how wide? I can’t know   | පළල කීයද? මම දන්නේ නෑ   |
| then-a-belt    | then with a belt!        | එහෙනම් පටියක් එක්ක!       |
| can-do         | a belt? I can do that ✓  | පටියක්? ඒක පුළුවන් ✓       |
| which-tailor   | two tailors: which one?  | ටේලර්ලා දෙන්නයි: කවුද?    |
| surprises      | surprises? ask me        | අලුත් looks? මට කියන්න    |
| known-looks    | known looks? ask me      | දන්න looks? මට කියන්න    |
| no-theme       | I don’t know any theme   | මම themes දන්නේ නෑ     |
| button-moves   | then the button moves    | button එක යනවා        |
| together       | old and new together     | පරණයි අලුතුයි එකට         |
| looks-same     | looks the same ✓         | පේන්නේ කලින් වගේමයි ✓     |
| bar-stays      | the bar stays with me    | bar එක මගේ ළඟයි        |
| quick-page     | here’s the page, quick!  | මෙන්න page එක, ඉක්මනට!  |
| not-dressed    | brr, I’m not dressed!    | අනේ, මම ඇඳගෙන නෑ!     |
| coming         | coming, coming!          | එනවා, එනවා!           |
| quick-blue     | quick, the blue one!     | ඉක්මනට, නිල් එක!         |
| saw-that       | everybody saw that! ✗    | හැමෝම ඒක දැක්කා! ✗     |
| forgot         | I forgot the styles      | styles අමතක වුණා       |
| into-the-bag   | styles: into the bag!    | styles: bag එකට!      |
| take-my-time   | then I can take my time  | එහෙනම් හෙමින් එන්නම්       |
| in-here        | I make the field in here | field එක මෙතනම හදනවා  |
| tom            | T… o… m…                 | T… o… m…              |
| another-field  | another new field?!      | තව අලුත් field එකක්?!    |
| name-gone      | where’s my name? ✗       | මගේ නම කෝ? ✗          |
| field-first    | field first, then page   | කලින් field, පස්සේ page  |
| one-field      | one field will do        | එක field එකක් ඇති       |
| still-tom      | Tom is still there ✓     | Tom තාම ඉන්නවා ✓       |
